# Exemple 19 — Pièces symétriques (`MIRROR`)

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (biseau, 5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Découper une **équerre droite et une équerre gauche** avec **un seul contour**. La
pièce gauche est obtenue par **symétrie** du repère : c'est le cas classique des pièces
« main droite / main gauche ».

```
  pièce droite            pièce gauche (symétrie en X)
  ┌┐                                  ┌┐
  ││                                  ││
  │└───┐                          ┌───┘│
  └────┘                          └────┘
  origine X20 Y20                 origine X120 Y20
```

## Fichiers

| Fichier | Rôle |
|---|---|
| [`PIECES_SYMETRIQUES_2D.MPF`](PIECES_SYMETRIQUES_2D.MPF) | Place la pièce droite, puis la pièce gauche par symétrie |
| [`PIECE_L.SPF`](PIECE_L.SPF) | Contour de l'équerre, décrit autour de l'origine locale |
| [`PIECES_SYMETRIQUES_3D.MPF`](PIECES_SYMETRIQUES_3D.MPF) | **Version 3D** — équerres droite et gauche en biseau, la tête pivote à chaque angle (5 axes) |
| [`PIECE_L_BIS.SPF`](PIECE_L_BIS.SPF) | Même équerre que `PIECE_L.SPF`, en biseau |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Placement par `TRANS` | N100, N200 | [Origines et frames](../../docs/02-sinumerik/origines-frames.md) |
| Symétrie additive `AMIRROR X0` | N210 | [Origines et frames](../../docs/02-sinumerik/origines-frames.md) |
| Un contour réutilisable en sous-programme | SPF | [Sous-programmes](../../docs/02-sinumerik/sous-programmes.md) |

## Points clés

```gcode
N200 TRANS X120 Y20          ; origine locale de la piece gauche
N210 AMIRROR X0              ; symetrie : le sens de X est inverse
N220 PIECE_L(HAUT_COUPE, HAUT_SECU)   ; meme contour, retourne
```

- **L'ordre compte** : `TRANS` remplace tout le frame programmable. Il faut donc le
  programmer **avant** la symétrie, et ajouter la symétrie avec `AMIRROR`.
- **La CN inverse automatiquement** le sens des arcs (`G2`↔`G3`) et la correction
  (`G41`↔`G42`) : le contour reste correctement corrigé sans toucher au
  sous-programme (*Notions de base* 03/2013, §12.7).
- **Chaque instruction de frame est seule dans son bloc** (§12.2).
- La valeur dans `AMIRROR X0` n'est pas utilisée : seul l'axe compte.

## Risques et limites

- Sur un laser, la symétrie **inverse le sens de découpe** de la pièce gauche, ce qui
  peut changer la qualité de coupe. À contrôler sur une première pièce.
- Oublier le `TRANS` final laisse la symétrie active pour la suite.
- Correction de saignée et cycles TRUMPF : mêmes réserves qu'à l'[exemple 01](../01-contour-simple/).

## Hauteur `Z` (version 2D)

La version 2D pilote toujours `Z` (tôle à plat, `Z0` sur le dessus de la tôle) : montée à
`HAUT_SECU` avant tout déplacement, descente à `HAUT_COUPE` au-dessus du point de perçage,
remontée après chaque contour. Ces deux hauteurs sont des **valeurs d'exemple**
(`DEF REAL` en tête de programme). Après chaque descente, la ligne
`; >>> TRUMPF : regulation de hauteur` rappelle que, sur la machine, la hauteur réelle
vient de la régulation de hauteur ⚠️. `G0 B0 C0` (tête verticale) est aussi une valeur
d'exemple ⚠️. Voir les [conventions communes](../README.md#conventions-communes).

`PIECE_L.SPF` reçoit les deux hauteurs en paramètres (`HT_COUPE`, `HT_SECU`) : il descend
lui-même avant d'allumer et remonte après avoir éteint.

## Version 3D — équerres en biseau, tête qui pivote en coupant (5 axes)

Les mêmes équerres droite et gauche, coupées en **biseau** : la tête penche de `BIS_ANG`
(20°, valeur d'exemple) vers l'extérieur de la pièce et **pivote à chaque angle**, y
compris l'angle rentrant de l'équerre. La pièce gauche est toujours obtenue par
`AMIRROR X0`.

> ⚠️ **5 axes** : la tête pivote pendant la coupe. Risque de collision tête / pièce /
> montage : simuler avec la pièce et le montage réels, puis marche à vide
> (`OVRRAP=25` dans le programme).

```gcode
N110 PIECE_L_BIS(HAUT_COUPE, HAUT_SECU, BIS_ANG, 1)
N210 AMIRROR X0              ; symetrie : le sens de X est inverse
N220 PIECE_L_BIS(HAUT_COUPE, HAUT_SECU, BIS_ANG, SENS_GAUCHE)
```

- ⚠️ **Symétrie et angles de tête** : `MIRROR` retourne les positions, `G2`/`G3` et
  `G41`/`G42` (*Notions de base* 03/2013, §12.7). Le manuel 03/2013 **ne dit pas** s'il
  retourne aussi les angles `B`/`C`. Le paramètre `SENS_X` de `PIECE_L_BIS.SPF` permet
  de corriger : avec `-1`, chaque angle `C` devient `180 - C`. `SENS_GAUCHE = 1` si la
  CN retourne aussi les angles, `-1` sinon. **À fixer en simulation** : sur la pièce
  gauche, la tête doit pencher vers l'extérieur de la pièce.
- **Format FAO** : chaque bloc donne `X Y Z B C` ; `F` modal. Convention supposée :
  `B` = inclinaison, `C` = direction vers laquelle la tête penche (`C0` vers +X, `C90`
  vers +Y). ⚠️ À vérifier. Sur la machine, la FAO calcule les cotes qui vont avec chaque
  angle.
- **Pivot à l'angle, sur place** : un bloc où seul `C` change fait tourner la tête sans
  avancer.
- ⚠️ **Pivot laser allumé** : réglage technologique.
- ⚠️ **Biseau sans correction de saignée** (`G41`/`G42`) : la compensation avec une tête
  inclinée n'est pas établie.

## Statut des instructions utilisées

✅ `TRANS`, `AMIRROR`, `PROC … SAVE`, `G41`/`G40` (*Notions de base* 03/2013, §12.2, §12.3.1, §12.7, §10.1)
⚠️ cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ `TRANS`, `AMIRROR`, `PROC`, `EXTERN`, axes rotatifs dans un `G1`, `F` modal (*Notions de base* §7.1, §12.2, §12.7 ; *Notions complémentaires* §1.24)
⚠️ effet de `MIRROR` sur les angles `B`/`C` ; convention des axes ; pivot laser allumé ;
correction de saignée en biseau ; hauteurs ; cycles TRUMPF non écrits ; version 3D non testée en simulation.
