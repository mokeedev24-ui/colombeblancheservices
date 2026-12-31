"""Régénère app.js et index.html à partir de source/app.src.js et source/shell.tpl."""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
import time
V = time.strftime('%Y%m%d%H%M')
sh = (root / 'source/shell.tpl').read_text(encoding='utf-8').replace('__V__', V)
src = (root / 'source/app.src.js').read_text(encoding='utf-8')
(root / 'app.js').write_text(src.replace('__SHELL__', json.dumps(sh), 1), encoding='utf-8')
(root / 'index.html').write_text(sh.replace('__STATE__', '{}'), encoding='utf-8')
sw = (root / 'sw.js').read_text(encoding='utf-8')
import re
sw = re.sub(r"const VERSION = '[^']*';", f"const VERSION = 'cb-{V}';", sw)
(root / 'sw.js').write_text(sw, encoding='utf-8')
print('app.js, index.html et sw.js régénérés, version', V)
