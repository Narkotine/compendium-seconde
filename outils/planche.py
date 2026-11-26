#!/usr/bin/env python3
"""Planche de relecture : toutes les figures d’un chapitre sur une seule image PNG (Chrome headless).
Usage : python3 outils/planche.py 02-arithmetique /tmp/planche.png"""
import sys, os, re, subprocess, tempfile, base64
ch, out = sys.argv[1], os.path.abspath(sys.argv[2])
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', ch, 'figures')
files = sorted(f for f in os.listdir(root) if f.endswith('.svg'))
html = ['<!doctype html><html><body style="margin:0;background:#bbb;font:12px Arial;width:1460px;columns:2;column-gap:6px">']
H = 0; row = 0; x = 0
for f in files:
    s = open(os.path.join(root, f), encoding='utf-8').read()
    w, h = re.search(r'width="([\d.]+)" height="([\d.]+)"', s).groups()
    html.append(f'<div style="background:#fff;break-inside:avoid;margin-bottom:6px;display:inline-block"><div>{f}</div><img src="data:image/svg+xml;base64,{base64.b64encode(s.encode()).decode()}" width="{w}" height="{h}"></div>')
html.append('</body></html>')
d = tempfile.mkdtemp(); p = os.path.join(d, 'p.html'); open(p, 'w').write('\n'.join(html))
subprocess.run(['google-chrome', '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
                '--window-size=1460,2600', '--virtual-time-budget=3000', f'--screenshot={out}', 'file://' + p], capture_output=True)
print(out)
