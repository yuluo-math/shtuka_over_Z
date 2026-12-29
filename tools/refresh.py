#!/usr/bin/env python3
"""Content hashes for the HTML shell. Run after changing any local JS or CSS."""
from pathlib import Path
import hashlib,re
root=Path(__file__).resolve().parents[1]
def fresh(m):
    path=root/m[2]
    digest=hashlib.sha256(path.read_bytes()).hexdigest()[:12]
    return m[1]+'"'+m[2]+'?v='+digest+'"'
p=root/'index.html'
p.write_text(re.sub(r'((?:href|src)=)"([A-Za-z0-9_./-]+\.(?:css|js))(?:\?v=[0-9a-f]+)?"',fresh,p.read_text()))
