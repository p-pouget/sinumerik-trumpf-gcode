# Exemple 29 — Tube : `C1` en axe de positionnement

[← Exemples](../README.md)

**Versions** : 2D : tube indexé, tête verticale · 3D : tête qui pivote en coupant (5 axes, `C1` indexé) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Découper **2 fentes** sur un tube, à 90° et 180°. Le vireur `C1` tourne comme **axe de
positionnement** (`POSA`) pendant que la tête se place au-dessus du tube ; on **attend**
`C1` (`WAITP`, critère `FINEA`) avant de descendre.

## Fichiers

| Fichier | Rôle |
|---|---|
| [`TUBE_POSA_2D.MPF`](TUBE_POSA_2D.MPF) | `FA[C1]`, `FINEA[C1]`, `POSA[C1]=ACP(…)` pendant l'approche, `WAITP`, fente tête verticale |
| [`TUBE_POSA_3D.MPF`](TUBE_POSA_3D.MPF) | **Version 3D** — même indexation, fente coupée avec la tête qui s'incline puis se redresse |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Axe de positionnement : `POSA`, `WAITP`, `FA` | N30, N120, N130 | [Tube et vireur](../../docs/02-sinumerik/tube-vireur.md) |
| Critère de fin de mouvement : `FINEA` | N30 | [Tube et vireur](../../docs/02-sinumerik/tube-vireur.md) |
| Sens imposé : `ACP` (axe modulo) | N120 | [Tube et vireur](../../docs/02-sinumerik/tube-vireur.md) |

## Points clés

- **Gagner du temps sans risque** : `C1` tourne pendant que la tête se place, **tête
  dégagée** ; la descente n'a lieu qu'après `WAITP(C1)`.
- `FINEA[C1]` : le mouvement de `C1` n'est fini qu'une fois l'axe dans la fenêtre d'arrêt
  précis fin ; le tube ne bouge plus quand la buse descend.
- `ACP` impose le sens positif : utile si le tube ou le montage n'est pas symétrique.

## Risques et limites

- ⚠️ `ACP` n'est permis que si `C1` est réglé en **axe modulo** ; sinon alarme. Réglage à
  vérifier ([axe modulo](../../docs/02-sinumerik/tube-vireur.md#axe-rotatif-sans-fin--modulo-360)).
- ⚠️ `C1` utilisé comme axe de positionnement sur la machine TRUMPF : à vérifier.
- Hypothèses de tube (posé selon `X`, origine sur son axe) : à adapter.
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

La même indexation ; la fente est coupée avec la tête qui s'incline puis se redresse.
`C1` ne tourne jamais pendant la coupe (configuration 6 axes TRUMPF inconnue).

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris ; `F`
  n'est écrit que quand il change. Sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche. ⚠️ À vérifier sur la machine. Les cotes sont celles du contour : la FAO
  calcule les cotes réelles.
- Dégagement : une ligne qui ne change que `Z` (angles répétés), puis une ligne qui remet
  la tête droite.

## Statut des instructions utilisées

✅ `POSA`, `WAITP`, `FA`, `FINEA`, `ACP` (*Notions de base* 03/2013, §7.2, §7.5, §8.3.4 ; *Notions complémentaires* §4.11 ; *Fonctions d'extension* 09/2011, §13.3.2)
⚠️ réglage modulo de `C1` ; `C1` en axe de positionnement ; cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ axes rotatifs dans un `G1`, `F` modal (*Notions de base* §7.1, §8.3)
⚠️ convention `B`/`C` ; cotes réelles calculées par la FAO ; version 3D non testée en simulation.
