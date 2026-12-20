"""Régénère app.js et index.html à partir de source/app.src.js et source/shell.tpl."""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
sh = (root / 'source/shell.tpl').read_text(encoding='utf-8')
src = (root / 'source/app.src.js').read_text(encoding='utf-8')
(root / 'app.js').write_text(src.replace('__SHELL__', json.dumps(sh), 1), encoding='utf-8')
(root / 'index.html').write_text(sh.replace('__STATE__', '{}'), encoding='utf-8')
print('app.js et index.html régénérés')
