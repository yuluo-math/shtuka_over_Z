#!/usr/bin/env node
'use strict';
// Offline authoring against the same frozen inventory and parser as the reader.
// The only publication input accepted from contributors is plain JSON data.
const fs = require('node:fs');
const path = require('node:path');
const {gunzipSync} = require('node:zlib');
const {createHash} = require('node:crypto');
const {runInNewContext} = require('node:vm');

const root = path.resolve(__dirname, '..');
const drafts = path.join(root, 'contributions');
const site = 'https://yuluo-math.github.io/shtuka_over_Z/#';
const address = /^X(\d{6})N(\d{5})$/;
const kinds = {
  theorem: 'Theorem', lemma: 'Lemma', alias: 'Notation', abbrev: 'Notation',
  instance: 'Instance', axiom: 'Axiom', def: 'Definition', opaque: 'Definition',
  class: 'Definition', 'class inductive': 'Definition', structure: 'Definition', inductive: 'Definition'
};
const usage = [
  'node tools/contribute.cjs show TAG          Read the pinned Lean text and any published note.',
  'node tools/contribute.cjs start TAG         Create contributions/XnnnnnnNnnnnn.json.',
  'node tools/contribute.cjs check [paths...]  Check specified JSON files or all contributions.',
  'node tools/contribute.cjs stage FOLDER      Check all and export drafts outside the clone.',
  '',
  'Use a canonical X tag for start. In show and citations you can also use aliases like G008.',
  'Give a title and arrays of paragraphs named statement and proof. Use [] for no proof.',
  'Write \\\\(x\\\\) and \\\\[x=y\\\\] in JSON, and [plain label](TAG) for citations.',
  'Checks validate the format, source coordinates and rendering. Mathematical review is separate.'
].join('\n');

function ensure(ok, message) {
  if (!ok) throw new Error(message);
}
const filename = i => String(i).padStart(6, '0') + '.json';
const library = name => path.join(root, 'library', name);
const read = name => JSON.parse(fs.readFileSync(library(name), 'utf8'));
const unpack = name => JSON.parse(gunzipSync(fs.readFileSync(library(name + '.pack'))));
const write = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', {flag: 'wx'});

let metadata, archive, lock, aliases, parser, math, katex;
function load() {
  metadata = read('index.json');
  archive = read('archive.json');
  lock = read('source.lock.json');
  ensure(archive.revision === metadata.revision && lock.revision === metadata.revision &&
    archive.files === metadata.last + 1 && archive.batch > 0 && metadata.batch > 0 &&
    archive.parts === Math.ceil(archive.files / archive.batch),
    'The source lock, Lean archive and declaration index disagree. Restore a consistent clone.');
  aliases = new Map(Object.entries(metadata.aliases).map(([id, tag]) => [tag, id]));
  // parse.js is the local browser script. Never load a contribution as code.
  const script = fs.readFileSync(path.join(root, 'reader/parse.js'), 'utf8');
  parser = runInNewContext(script + '\nLeanText', {}, {filename: 'reader/parse.js'});
  math = require('../reader/tex.js');
  katex = require('../vendor/katex/katex.min.js');
}

const canonical = id => Object.hasOwn(metadata.aliases, id) ? metadata.aliases[id] : id;
const preferred = tag => aliases.get(tag) || tag;
const blocks = new Map();
function block(folder, batch, i) {
  const key = folder + '/' + Math.floor(i / batch);
  if (!blocks.has(key)) {
    if (blocks.size >= 5) blocks.delete(blocks.keys().next().value);
    blocks.set(key, unpack(key));
  }
  return blocks.get(key)[i % batch];
}

function lookup(id) {
  const tag = canonical(id);
  const match = address.exec(tag);
  ensure(match, 'Expected a declaration tag such as X000001N00004 or G008.');
  const i = Number(match[1]), n = Number(match[2]);
  ensure(i <= metadata.last, 'Unknown module in ' + tag);
  const [path, lines, div, imports, users, depth, sha, headers] = block('modules', metadata.batch, i);
  ensure(n > 0 && n <= headers.length, 'Unknown declaration ' + tag);
  return {tag, n, i, path, lines, div, imports, users, depth, sha, headers};
}

// Keep the current module for adjacent drafts, even when citations look up
// other headers. Archive batch sizes differ from declaration index batch sizes.
let current;
function declaration(id) {
  const m = lookup(id);
  if (current?.i !== m.i) {
    const source = block('lean', archive.batch, m.i);
    const file = m.path + '.lean';
    const digest = typeof source === 'string' && createHash('sha256').update(source).digest();
    ensure(digest && digest.toString('base64') === m.sha &&
      (!lock.sha256[file] || digest.toString('hex') === lock.sha256[file]),
      'Lean source digest mismatch for ' + file);
    const {items} = parser.parse(m, source, metadata.kinds);
    const notes = 'notes/' + filename(m.i);
    const rows = fs.existsSync(library(notes)) ? read(notes) : [];
    const published = new Map(rows.map(r => [canonical(r.id), r]));
    const parallel = m.i === 2911 ? unpack('parallel-notes') : {};
    current = {i: m.i, file, source, items, published, parallel};
  }
  const e = current.items[m.n - 1];
  ensure(e && e.ln === m.headers[m.n - 1][0] && e.ln <= e.end && e.end <= m.lines,
    'Cannot match the source lines for ' + m.tag);
  const name = e.qualified || e.name || 'Instance at ' + e.ln;
  const note = current.published.get(m.tag) || current.parallel[m.n];
  return {m, e, name, note, source: current.source, file: current.file};
}

function unannotated(tag) {
  ensure(typeof tag === 'string' && address.test(tag), 'Use a canonical tag such as X000001N00004.');
  const entry = declaration(tag);
  ensure(!entry.note, tag + ' already has an English note. Use show to read it.');
  ensure(kinds[entry.e.kind], 'Unsupported declaration kind ' + entry.e.kind);
  return entry;
}

function plain(html) {
  return html.replace(/<a href="#([\w.-]+)">(.*?)<\/a>/gs, '[$2]($1)')
    .replace(/<\/(?:p|li|div)>/g, '\n').replace(/<[^>]*>/g, '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'").replace(/&amp;/g, '&').trim();
}

function show(tag) {
  const {m, e, name, note, source, file} = declaration(tag);
  const url = lock.upstream + '/blob/' + metadata.revision + '/' +
    file.split('/').map(encodeURIComponent).join('/') + '#L' + e.ln + '-L' + e.end;
  const id = preferred(m.tag);
  console.log(m.tag + (m.tag === id ? '' : ' (' + id + ')') + '  ' + e.kind + ' ' + name);
  console.log(file + '  lines ' + e.ln + '–' + e.end);
  console.log(site + id + '\n' + url);
  const imports = parser.comments(source).split(/\r?\n/).map(s => s.trim())
    .filter(s => /^(?:(?:public|private|meta|all)\s+)*import\s+/.test(s));
  if (imports.length) console.log('\nDirect imports\n' + imports.join('\n'));
  if (e.namespace) console.log('Namespace  ' + e.namespace);
  if (e.opened.length) console.log('Open  ' + e.opened.join(' '));
  if (e.context.length) console.log('Inferred context  ' + e.context.map(b => b.raw).join(' '));
  // e.raw has comments removed. Slice the original text instead.
  console.log('\nLean\n' + source.split('\n').slice(e.ln - 1, e.end).join('\n'));
  if (!note) return console.log('\nNo published English note.');
  console.log('\nPublished English note  ' + note.id + '  ' + note.title);
  console.log(plain(note.body));
  if (note.proof) console.log('\nArgument\n' + plain(note.proof));
  if (canonical(note.id) !== m.tag) console.log(site + note.id);
}

function directory(create) {
  const stat = fs.lstatSync(drafts, {throwIfNoEntry: false});
  if (stat) ensure(stat.isDirectory(), 'contributions must be a directory, never a symlink.');
  else if (create) fs.mkdirSync(drafts);
  return !!stat || create;
}

const needsProof = e => e.kind === 'theorem' || e.kind === 'lemma';
function start(tag) {
  const {e} = unannotated(tag);
  directory(true);
  const target = path.join(drafts, tag + '.json');
  ensure(!fs.lstatSync(target, {throwIfNoEntry: false}), 'A draft already exists for ' + tag);
  write(target, {tag, title: '', statement: [''], proof: needsProof(e) ? [''] : []});
  console.log('Created ' + path.relative(process.cwd(), target));
  console.log('Read the source with node tools/contribute.cjs show ' + tag);
}

const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const controls = /[\p{Cc}\p{Cs}\p{Bidi_Control}\u2028\u2029]/u;
function render(part) {
  const options = math.options(part);
  const trusted = options.trust;
  // KaTeX can otherwise show forbidden commands in red without throwing.
  options.trust = ctx => {
    ensure(trusted(ctx), 'Unsupported TeX command ' + ctx.command);
    return true;
  };
  const result = katex.renderToString(math.visual(part), options);
  ensure(!result.includes('class="katex-error"'), 'KaTeX could not render a formula.');
}

function paragraph(value, field) {
  try {
    ensure(typeof value === 'string' && value.trim(), 'Expected a nonempty string.');
    ensure(!controls.test(value) && !value.includes('~P~'),
      'Use one string per paragraph and double all TeX backslashes in JSON.');
    ensure(!value.includes('$'), 'Use \\\\(…\\\\) or \\\\[...\\\\] in JSON instead of dollar signs.');
    const title = field === 'title';
    let html = '', display = false;
    // Parse only the three authoring constructs. Escape everything else,
    // including inequalities inside formulas, before generating any HTML.
    const tokens = /\\\((.*?)\\\)|\\\[(.*?)\\\]|\[([^\[\]\\<>]+)\]\(([A-Z0-9]+)\)|[\\\[\]<>~]/gu;
    let offset = 0;
    for (const token of value.matchAll(tokens)) {
      const [raw, inline, block, label, target] = token;
      ensure(raw !== '~', 'Use a separate array element for each paragraph. Keep TeX spacing inside math.');
      html += escape(value.slice(offset, token.index));
      if (label !== undefined) {
        ensure(!title && label.trim(), 'Citations need a plain label in a statement or proof.');
        const {tag} = lookup(target);
        html += '<a href="#' + preferred(tag) + '">' + escape(label) + '</a>';
      } else if (inline !== undefined || block !== undefined) {
        const tex = inline ?? block;
        ensure(tex.trim() && !/\\[()[\]]|\]\((?:X\d{6}N\d{5}|[A-Z]\d{3})\)/.test(tex),
          'Check the formula delimiters and move citations outside math.');
        ensure(!/<(?:[!?/]|[a-z][a-z0-9:-]*(?:\s+[^<>]*)?\/?>)/i.test(tex),
          'Do not use HTML in math. Use \\lt and \\gt for inequalities if needed.');
        ensure(!/\\(?:[egx]?def|let|futurelet|global|newcommand|renewcommand|providecommand|href|url|includegraphics|html\w+)\b/.test(tex),
          'Use ordinary KaTeX without macros, links or HTML commands.');
        ensure(!title || block === undefined, 'Use only inline math in the title.');
        ensure(block === undefined || value.trim() === raw,
          'A displayed equation must occupy a separate paragraph.');
        display = block !== undefined;
        html += escape(raw);
      } else {
        throw new Error('Use text without HTML, \\\\(…\\\\) or \\\\[...\\\\] for math, and [label](TAG) for citations.');
      }
      offset = token.index + raw.length;
    }
    html += escape(value.slice(offset));
    // Run the same conversion as the site, including automatically detected
    // mathematics and any internal links generated by the reader.
    const parts = math.plan(html, display);
    if (!display) math.inProse(parts);
    for (const p of parts) if (p.tex) render(p);
    if (title) return value;
    return display ? '<div class="formula">' + html + '</div>' : '<p>' + html + '</p>';
  } catch (e) {
    throw new Error(field + ' — ' + e.message);
  }
}

function readDraft(file) {
  const info = fs.lstatSync(file);
  ensure(info.isFile(), 'Expected a regular JSON file, never a symlink.');
  ensure(info.size <= 1024 * 1024, 'A single declaration draft must fit within 1 MiB.');
  const raw = new TextDecoder('utf-8', {fatal: true}).decode(fs.readFileSync(file));
  const data = JSON.parse(raw);
  ensure(data && typeof data === 'object' && !Array.isArray(data) && Object.keys(data).length === 4 &&
    ['tag', 'title', 'statement', 'proof'].every(key => Object.hasOwn(data, key)),
    'Expected exactly the fields tag, title, statement and proof.');
  // JSON.parse silently keeps only the last occurrence. This schema is flat,
  // so every key token must be one of four distinct root fields.
  const keys = new Set();
  for (const token of raw.matchAll(/"(?:[^"\\]|\\.)*"(\s*:)?/gu)) {
    if (!token[1]) continue;
    const key = JSON.parse(token[0].slice(0, -token[1].length));
    ensure(!keys.has(key), 'Repeated JSON field ' + key);
    keys.add(key);
  }
  ensure(typeof data.tag === 'string' && address.test(data.tag) && path.basename(file) === data.tag + '.json',
    'The canonical X tag must match the JSON filename.');
  ensure(Array.isArray(data.statement) && data.statement.length && Array.isArray(data.proof),
    'Expected an array of statement paragraphs and an array of proof paragraphs.');
  return data;
}

function compile(file) {
  const {tag, title, statement, proof} = readDraft(file);
  const {m, e, name, file: leanFile} = unannotated(tag);
  ensure(!needsProof(e) || proof.length, 'A ' + e.kind + ' requires a proof.');
  const format = (parts, name) => parts.map((v, i) => paragraph(v, name + '[' + i + ']')).join('');
  return [m.i, {
    id: preferred(tag), start: e.ln, end: e.end, name, kind: kinds[e.kind],
    title: paragraph(title, 'title'), body: format(statement, 'statement'), proof: format(proof, 'proof'),
    file: leanFile, status: 'draft'
  }];
}

function check(paths) {
  if (!paths.length && directory(false)) {
    paths = fs.readdirSync(drafts).filter(name => name.endsWith('.json')).sort().map(name => path.join(drafts, name));
  }
  const groups = new Map(), seen = new Set(), errors = [];
  for (const file of paths) {
    try {
      const [i, row] = compile(file);
      ensure(!seen.has(row.id), 'Duplicate contribution for ' + row.id);
      seen.add(row.id);
      if (!groups.has(i)) groups.set(i, []);
      groups.get(i).push(row);
    } catch (e) {
      errors.push(file + ' — ' + e.message);
    }
  }
  ensure(!errors.length, errors.join('\n'));
  console.log('Checked ' + seen.size + ' contribution(s) in ' + groups.size + ' module(s).');
  return groups;
}

function stage(folder) {
  const groups = check([]);
  ensure(groups.size, 'There are no contributions to stage.');
  ensure(folder && folder.trim(), 'Choose a fresh or empty folder outside the clone.');
  const target = path.resolve(folder);
  // Resolve even a symlinked parent before creating the export directory.
  let ancestor = target;
  while (!fs.lstatSync(ancestor, {throwIfNoEntry: false})) ancestor = path.dirname(ancestor);
  const destination = path.resolve(fs.realpathSync(ancestor), path.relative(ancestor, target));
  const relative = path.relative(fs.realpathSync(root), destination);
  ensure(relative.startsWith('..' + path.sep) || path.isAbsolute(relative), 'Stage outside the clone.');
  if (ancestor === target) {
    ensure(fs.lstatSync(target).isDirectory() && !fs.readdirSync(target).length,
      'Choose a fresh or empty staging directory without symlinks.');
  } else {
    fs.mkdirSync(destination, {recursive: true});
  }
  const author = path.join(destination, 'community');
  fs.mkdirSync(author);
  const content = path.join(author, 'content');
  fs.mkdirSync(content);
  for (const [i, rows] of groups) {
    rows.sort((a, b) => a.start - b.start || a.id.localeCompare(b.id));
    write(path.join(content, filename(i)), rows);
  }
  console.log('Staged unreviewed drafts in ' + content);
}

function main([command, ...args]) {
  if (!command || command === '--help' || command === '-h') return console.log(usage);
  ensure(['show', 'start', 'check', 'stage'].includes(command) &&
    (command === 'check' || args.length === 1), usage);
  load();
  if (command === 'show') show(args[0]);
  if (command === 'start') start(args[0]);
  if (command === 'check') check(args);
  if (command === 'stage') stage(args[0]);
}

try {
  main(process.argv.slice(2));
} catch (e) {
  console.error('contribute: ' + e.message.split('\n').map(line =>
    line.replace(/[\p{Cc}\p{Bidi_Control}]/gu, '').slice(0, 500)).join('\n'));
  process.exitCode = 1;
}
