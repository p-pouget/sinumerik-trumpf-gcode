# Exemple 21 — Imbrication simple

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (biseau, 5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Placer **3 pièces identiques** (rectangles 50 × 30) sur la tôle, chacune à sa position
et à son angle. Le contour est écrit **une seule fois**, dans le repère de la pièce ; le
frame programmable (`TRANS`, `AROT`) le place.

## Fichiers

| Fichier | Rôle |
|---|---|
| [`IMBRICATION_2D.MPF`](IMBRICATION_2D.MPF) | Tableaux de positions et d'angles, boucle, `TRANS` + `AROT RPL=` |
| [`IMBRICATION_3D.MPF`](IMBRICATION_3D.MPF) | **Version 3D** — mêmes pièces, coupées en biseau, la tête pivote à chaque angle |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Décalage programmable : `TRANS` | N110, N210 | [Origines et frames](../../docs/02-sinumerik/origines-frames.md) |
| Rotation dans le plan : `AROT RPL=` | N120 | [Origines et frames](../../docs/02-sinumerik/origines-frames.md) |
| Tableaux initialisés : `SET(…)` | en-tête | [Variables](../../docs/02-sinumerik/variables.md) |

## Points clés

- **`TRANS` remplace** le décalage précédent : chaque pièce part de l'origine `G54`, sans
  cumul. `AROT` tourne le repère autour de l'origine de la pièce.
- `TRANS` et `AROT` sont **chacun seuls dans leur bloc** ; `TRANS` sans valeur (N210)
  annule le frame programmable à la fin.
- Les positions et angles sont des **valeurs d'exemple** : sur la machine, l'imbrication
  vient de la FAO TRUMPF.

## Risques et limites

- Vérifier que les pièces tournées ne se chevauchent pas.
- Cycles TRUMPF non écrits.

## Hauteur `Z`

Chaque programme pilote `Z` (`Z0` sur le dessus de la pièce) : montée sur place au
début, montée à `HAUT_SECU` avant tout déplacement, descente verticale à `HAUT_COUPE`,
remontée après chaque contour. Ces hauteurs sont des **valeurs d'exemple** ; la ligne
`; >>> TRUMPF : regulation de hauteur` rappelle que la hauteur réelle vient de la
régulation de hauteur ⚠️. Voir les [conventions communes](../README.md#conventions-communes).

## Version 3D — tête qui pivote en coupant (5 axes)

> ⚠️ **5 axes** : la tête pivote pendant la coupe. Risque de collision tête / pièce /
> montage : simuler avec la pièce et le montage réels, puis marche à vide
> (`OVRRAP=25` dans le programme).

Les mêmes pièces, coupées en **biseau** (`BIS_ANG`, 15°) : la tête pivote sur place à chaque
angle.

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris ; `F`
  n'est écrit que quand il change. Sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche. ⚠️ À vérifier sur la machine. Les cotes sont celles du contour : la FAO
  calcule les cotes réelles.
- Dégagement : une ligne qui ne change que `Z` (angles répétés), puis une ligne qui remet
  la tête droite.
- ⚠️ La rotation `AROT` tourne `X`/`Y` ; son effet sur les angles `B`/`C` programmés
  directement (sans transformation) est à vérifier : la direction `C` du biseau ne suit pas
  forcément la pièce tournée.

## Statut des instructions utilisées

✅ `TRANS`, `AROT RPL=`, tableaux `SET`, `FOR` (*Notions de base* 03/2013, §12.3, §12.4 ; *Notions complémentaires* §1.1, §1.12)
⚠️ cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ axes rotatifs dans un `G1`, `F` modal (*Notions de base* §7.1, §8.3)
⚠️ effet de `AROT` sur `B`/`C` directs ; convention `B`/`C` ; version 3D non testée en simulation.
