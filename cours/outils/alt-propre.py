#!/usr/bin/env python3
"""Retire les crochets [ ] du texte alternatif des images (ils cassent le Markdown). Usage : python3 outils/alt-propre.py NN-slug"""
import re, sys, os
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', sys.argv[1], 'cours-et-exercices.md')
s = open(p, encoding='utf-8').read(); n = 0
def fix(m):
    global n
    alt = m.group(1); new = re.sub(r'\[([^;\]]+) ; ([^\]]+)\]', r'l’intervalle de \1 à \2', alt); new = re.sub(r'\[([^\]]*)\]', r'\1', new)
    if new != alt: n += 1
    return f'![{new}]({m.group(2)})'
s = re.sub(r'^!\[(.*)\]\((figures/[^)]+\.svg)\)$', fix, s, flags=re.M)
open(p, 'w', encoding='utf-8').write(s); print(f'{n} texte(s) alternatif(s) corrigé(s)')
