#!/usr/bin/env python3
"""Marque un chapitre comme rédigé : statut du PLAN.md, lien dans Sommaire.md, statut dans le tableau du README (§ 2).
Usage : python3 outils/marquer-redige.py 02-arithmetique v0.1"""
import sys, os, re
ch, ver = sys.argv[1], sys.argv[2]
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
p = os.path.join(R, ch, 'PLAN.md'); s = open(p, encoding='utf-8').read()
s = re.sub(r'- Statut : \*\*[^*]+\*\*\.?', f'- Statut : **RÉDIGÉ ({ver}) — voir cours-et-exercices.md**.', s, count=1)
open(p, 'w', encoding='utf-8').write(s)
num = int(ch[:2])
p = os.path.join(R, 'Sommaire.md'); s = open(p, encoding='utf-8').read()
s = re.sub(rf'^{num}\. (.+?) \*\(à rédiger\)\*$', lambda m: f'{num}. [{m.group(1)}]({ch}/cours-et-exercices.md)', s, flags=re.M)
open(p, 'w', encoding='utf-8').write(s)
p = os.path.join(R, 'README.md'); s = open(p, encoding='utf-8').read()
s = re.sub(rf'^(\|[^|\n]*\| `{ch}/` \|[^|\n]*\| )plan( \|)$', rf'\1**{ver}**\2', s, flags=re.M)
open(p, 'w', encoding='utf-8').write(s)
print('marqué', ch, ver)
