'use strict';
// Run with node tools/test_contribute.cjs. The temporary clone uses the real
// tools and reader with a tiny fixed book, independent of editorial progress.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {spawnSync} = require('node:child_process');
const {createHash} = require('node:crypto');
const {gzipSync} = require('node:zlib');

const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'contribute-'));
const root = path.join(temp, 'clone');
const pack = path.join(temp, 'export');
const tag = 'X000000N00002', published = 'X000000N00001';
const draft = 'contributions/' + tag + '.json';
const hash = data => createHash('sha256').update(data).digest('base64');

function write(file, data) {
  const dest = path.join(root, file);
  fs.mkdirSync(path.dirname(dest), {recursive: true});
  if (file.endsWith('.pack')) data = gzipSync(JSON.stringify(data));
  if (file.endsWith('.json')) data = JSON.stringify(data);
  fs.writeFileSync(dest, data);
}

function fixture() {
  for (const file of ['tools/contribute.cjs', 'tools/queue.py', 'reader/parse.js',
    'reader/tex.js', 'vendor/katex/katex.min.js']) {
    write(file, fs.readFileSync(path.join(__dirname, '..', file)));
  }
  const revision = 'a'.repeat(40);
  const source = [
    'import Mathlib', 'namespace Example', 'def twice (n : ℕ) := n + n',
    'theorem twice_zero : twice 0 = 0 := by', '  rfl -- by definition', 'end Example', ''
  ].join('\n');
  const headers = [[3, 0, 'twice'], [4, 1, 'twice_zero']];
  write('library/index.json', {revision, batch: 1, last: 0, kinds: ['def', 'theorem'], aliases: {A001: published}});
  write('library/archive.json', {revision, batch: 1, files: 1, parts: 1});
  write('library/source.lock.json', {revision, upstream: 'https://example.org/book', sha256: {}});
  write('library/modules/0.pack', [['Example', 6, 1, [], [], 0, hash(source), headers]]);
  write('library/lean/0.pack', [source]);
  write('library/notes/000000.json', [{id: 'A001', title: 'Doubling', body: '<p>Add the number to itself.</p>'}]);
  const edition = {revision, notes: {A001: [0, 'Doubling', 'Definition', [tag, tag, 'A001']]}, mentions: {extras: {}}, exampleNotes: {}};
  write('edition.js', 'const edition = ' + JSON.stringify(edition) + ';');
  const section = '11.1.1';
  write('library/book/coverage.json', {revision, byVolume: {11: {untouched: 1}}, bySection: {[section]: {untouched: 1}}});
  write('content/independent-reviews.json', {});
  write('library/book/11.pack', {reviews:{[published]:[1,'Statement compared']}, sections: {[section]: {files: [0], steps: [["First",published,0,[[0,0,1]]],["Second",tag,1,[[0,1,2]]]]}}});
  write('library/book/where.pack', [[section]]);
  write('content/reviews.json', {});
  return source;
}

// Catch modifications, additions and removals anywhere except the draft folder.
function snapshot(dir = root) {
  return fs.readdirSync(dir).sort().filter(name => dir !== root || name !== 'contributions').map(name => {
    const file = path.join(dir, name);
    return [name, fs.statSync(file).isDirectory() ? snapshot(file) : hash(fs.readFileSync(file))];
  });
}

function run(expected, command, ...args) {
  const [program, ...argv] = command === 'queue'
    ? [process.env.PYTHON || 'python3', '-B', 'tools/queue.py', '--json', ...args]
    : [process.execPath, 'tools/contribute.cjs', command, ...args];
  const result = spawnSync(program, argv, {cwd: root, encoding: 'utf8'});
  if (result.error) throw result.error;
  assert.equal(result.status, expected, [command, ...args, result.stdout, result.stderr].join(' '));
  if (expected) assert.match(result.stderr, /^contribute: /);
  return result.stdout;
}
const ok = (...args) => run(0, ...args);
const reject = (...args) => run(1, ...args);
const queue = (...args) => JSON.parse(ok('queue', ...args));

try {
  const source = fixture();
  const before = snapshot();
  assert.deepEqual(queue().map(row => row.tag), [tag]);
  const cited = (...extra) => queue('--cited-by','11',...extra);
  assert.deepEqual(cited().map(r => [r.tag,r.subsection,r.count,r.citedBy]), [[tag,2,1,[published]]]);
  assert.deepEqual(cited('--inventory').map(r => [r.tag,r.task]), [[tag,'Available']]);
  const range = selection => queue('--section','11.1.1','--subsections',selection);
  const inventory = selection =>
    queue('--section','11.1.1','--subsections',selection,'--inventory')
      .map(row => [row.tag, row.subsection, row.task]);
  assert.deepEqual(inventory('1-2'), [[published, 1, 'Published'], [tag, 2, 'Available']]);
  const checks=queue('--section','11.1.1','--subsections','1-2','--inventory').map(r=>r.checks);
  assert.deepEqual(checks,[
    {statement:true,proof:false,comparisonNote:true,independent:false},
    {statement:false,proof:false,comparisonNote:false,independent:false}
  ]);
  assert.deepEqual(range('1'), []);
  assert.deepEqual(range('1-2').map(row => [row.tag,row.subsection]), [[tag,2]]);
  assert.deepEqual(range('2'), range('1-2'));
  assert.match(ok('show', 'A001'), /Add the number to itself/);
  assert.match(ok('show', tag), /import Mathlib[\s\S]*theorem twice_zero : twice 0 = 0 := by\n  rfl -- by definition/);
  reject('start', published);
  ok('start', tag);
  assert.deepEqual(inventory('2'), [[tag, 2, 'Local proposal']]);
  assert.deepEqual(cited(), []);
  assert.deepEqual(cited('--inventory').map(r => [r.tag,r.task]), [[tag,'Local proposal']]);
  write('content/reviews.json', {[tag]: ['digest', 1, 'Statement only']});
  assert.equal(cited('--inventory').length, 1);
  write('content/reviews.json', {[tag]: ['digest', 3, 'Both comparisons']});
  assert.deepEqual(cited('--inventory'), []);
  write('content/reviews.json', {});
  reject('start', tag);
  assert.deepEqual(queue('--section', '11.1.1'), []);
  assert.deepEqual(range('1-2'), []);
  assert.deepEqual(queue('--stats'), [{volume: 11, unannotated: 1, available: 0}]);
  reject('check', draft);

  const note = JSON.parse(fs.readFileSync(path.join(root, draft), 'utf8'));
  assert.equal(note.tag, tag);
  note.title = 'Doubling zero';
  note.statement = ['For \\(n=0\\), [doubling](A001) gives', '\\[0+0=0.\\]'];
  note.proof = ['The equality holds by definition.'];
  for (const invalid of [
    {statement: ['\\(\\frac{1}\\)']}, {statement: ['\\[x\\)']}, {statement: ['[unknown](X000000N00003)']},
    {statement: ['First.~Second.']}, {statement: ['Hence \\[x=0.\\]']},
    {proof: ['\\[x=0.\\] More text.']},
    {title: '<b>Markup</b>'}, {reviewed: true}, {proof: []}
  ]) {
    write(draft, {...note, ...invalid});
    reject('check');
  }
  reject('stage', pack);
  assert(!fs.existsSync(pack));
  write(draft, note);
  ok('check');
  ok('check', draft);
  reject('check', draft, draft);
  reject('stage', 'library/output');
  ok('stage', pack);
  reject('stage', pack);
  const rows = JSON.parse(fs.readFileSync(path.join(pack, 'community/content/000000.json'), 'utf8'));
  assert.deepEqual(rows, [{
    id: tag, start: 4, end: 5, name: 'Example.twice_zero', kind: 'Theorem', title: note.title,
    body: '<p>For \\(n=0\\), <a href="#A001">doubling</a> gives</p><div class="formula">\\[0+0=0.\\]</div>',
    proof: '<p>The equality holds by definition.</p>', file: 'Example.lean', status: 'draft'
  }]);
  assert.deepEqual(snapshot(), before);
  write('library/lean/0.pack', [source + '-- changed after indexing\n']);
  reject('show', tag);
  // Interleave an anonymous example before the first named declaration and
  // another at the end. The first example already has an editorial note.
  const edition = JSON.parse(fs.readFileSync(path.join(root, 'edition.js'), 'utf8')
    .split(' = ')[1].slice(0, -1));
  edition.mentions.extras = {0: [2, [2, '', 'example'], [6, '', 'example']]};
  edition.exampleNotes = {E000000L000002: 'U000000L000002'};
  write('edition.js', 'const edition = ' + JSON.stringify(edition) + ';');
  write('library/book/11.pack', {reviews:{}, sections: {'11.1.1': {files: [0], steps: [
    ['First',published,0,[[0,0,2]]],['Second',tag,2,[[0,2,4]]]
  ]}}});
  assert.deepEqual(inventory('1-2'), [
    ['E000000L000002', 1, 'Published'], [published, 1, 'Published'],
    [tag, 2, 'Local proposal'], ['E000000L000006', 2, 'Editorial work']
  ]);
  assert.deepEqual(range('1-2'), []);
  fs.unlinkSync(path.join(root, draft));
  assert.deepEqual(range('2').map(row => row.tag), [tag]);
  console.log('Contribution and queue regression tests passed.');
} finally {
  fs.rmSync(temp, {recursive: true, force: true});
}
