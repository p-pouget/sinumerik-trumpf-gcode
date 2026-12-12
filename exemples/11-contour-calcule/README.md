# Exemple 11 — Contour calculé (`SIN`, `COS`)

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (biseau, 5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Découper une **ellipse**, une forme qui n'existe pas en G-code de base (il n'y a que
des droites et des arcs de cercle). La CN **calcule chaque point** avec `COS` et `SIN`
dans une boucle, puis les relie par de petits segments `G1`.

```
 X = CENTRE_X + DEMI_A × COS(angle)
 Y = CENTRE_Y + DEMI_B × SIN(angle)        angle de 0 à 360°, par pas de 360 / NB_SEG
```

## Fichiers

| Fichier | Rôle |
|---|---|
| [`ELLIPSE_2D.MPF`](ELLIPSE_2D.MPF) | Paramètres, amorce, boucle de calcul, sortie |
| [`ELLIPSE_3D.MPF`](ELLIPSE_3D.MPF) | **Version 3D** — même ellipse en biseau : la CN calcule position **et** orientation à chaque point (5 axes) |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Fonctions `COS` / `SIN` (en degrés) | N220 | [Variables](../../docs/02-sinumerik/variables.md) |
| Cote calculée dans un bloc : `X=expression` | N220 | [Variables](../../docs/02-sinumerik/variables.md) |
| Boucle `FOR` | N200–N230 | [Structures de contrôle](../../docs/02-sinumerik/structures-controle.md) |
| Correction de saignée sur un contour calculé | N110, N300 | [Correction de saignée](../../docs/02-sinumerik/correction-saignee.md) |

## Points clés

```gcode
N200 FOR NUM = 1 TO NB_SEG
N210   ANGLE = 360 * NUM / NB_SEG
N220 G1 X=CENTRE_X+DEMI_A*COS(ANGLE) Y=CENTRE_Y+DEMI_B*SIN(ANGLE) Z=HAUT_COUPE
N230 ENDFOR
```

- **Les angles sont en degrés** (*Notions complémentaires* 03/2013, §1.3).
- La boucle part de `NUM = 1` : le point d'angle 0 est déjà atteint par l'amorce, et le
  dernier point (360°) referme le contour.
- **La même méthode sert pour toute courbe** définie par une équation : sinusoïde,
  spirale, came…
- **Sens de parcours** : l'angle croît, donc le contour est parcouru dans le sens
  trigonométrique. C'est un contour extérieur, d'où `G42`.

## Risques et limites

- **Précision** : l'ellipse est approchée par `NB_SEG` segments. Plus il y en a, plus
  la forme est fidèle, mais plus la CN a de blocs à traiter.
- **Calcul dans le contour** : chaque point est calculé pendant le prétraitement. Avec
  beaucoup de segments très courts, la vitesse peut chuter. Le compresseur (`COMPCAD`,
  voir [Conduite de trajectoire](../../docs/02-sinumerik/trajectoire-vitesse.md))
  lisse ce type de contour. ⚠️ Sa disponibilité sur la machine est à vérifier.
- Le demi-petit axe doit rester nettement supérieur à la saignée.
- Correction de saignée et cycles TRUMPF : mêmes réserves qu'à l'[exemple 01](../01-contour-simple/).

## Hauteur `Z` (version 2D)

La version 2D pilote toujours `Z` (tôle à plat, `Z0` sur le dessus de la tôle) : montée à
`HAUT_SECU` avant tout déplacement, descente à `HAUT_COUPE` au-dessus du point de perçage,
remontée après chaque contour. Ces deux hauteurs sont des **valeurs d'exemple**
(`DEF REAL` en tête de programme). Après chaque descente, la ligne
`; >>> TRUMPF : regulation de hauteur` rappelle que, sur la machine, la hauteur réelle
vient de la régulation de hauteur ⚠️. `G0 B0 C0` (tête verticale) est aussi une valeur
d'exemple ⚠️. Voir les [conventions communes](../README.md#conventions-communes).

## Version 3D — ellipse en biseau, tête qui pivote en coupant (5 axes)

La même ellipse, coupée en **biseau** : la tête reste inclinée de `BIS_ANG` (30°, valeur
d'exemple) **vers l'extérieur, perpendiculairement au contour**. Comme la normale de
l'ellipse change à chaque point, la tête pivote en continu et fait un tour complet.

> ⚠️ **5 axes** : la tête pivote pendant la coupe. Risque de collision tête / pièce /
> montage : simuler avec la pièce et le montage réels, puis marche à vide
> (`OVRRAP=25` dans le programme).

```gcode
N220   NX = DEMI_B * COS(ANGLE)
N230   NY = DEMI_A * SIN(ANGLE)
N240   C_ANG = ATAN2(NY, NX)
N255   G1 X=CENTRE_X+DEMI_A*COS(ANGLE) Y=CENTRE_Y+DEMI_B*SIN(ANGLE) Z=HAUT_COUPE B=BIS_ANG C=C_ANG F2000
```

- **La boucle calcule `X Y Z B C` à chaque point** : `B` reste à `BIS_ANG`, `C` suit la
  normale de l'ellipse.
- **Normale de l'ellipse** : au point d'angle `t`, `(DEMI_B·cos t, DEMI_A·sin t)` est
  perpendiculaire au contour, vers l'extérieur ; `ATAN2` en donne la direction, ramenée
  entre 0 et 360° pour que `C` tourne dans un seul sens.
- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris. `F`
  n'est écrit que quand il change (modal, *Notions de base* §7.1) ; sur la machine,
  l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche (`C0` vers +X, `C90` vers +Y). ⚠️ À vérifier sur la machine.
- **Cotes** : ce sont celles du contour. Sur la machine, la FAO calcule les cotes qui
  vont avec chaque angle de tête (compensation de la tête).
- **L'amorce et la sortie** font pivoter la tête de la verticale au biseau, en coupant.
- ⚠️ **Axe `C`** : un tour complet sur l'ellipse (de 0 à 360°) ; vérifier sa course et
  son modulo.
- ⚠️ **Biseau sans correction de saignée** (`G41`/`G42`) : la compensation avec une tête
  inclinée n'est pas établie.
- La même ellipse écrite avec la transformation `TRAORI` (vecteur `A3`/`B3`/`C3`) est le
  principe de l'[exemple 15](../15-transformation-traori/).

## Statut des instructions utilisées

✅ `COS`, `SIN`, `FOR`, `G41`/`G42`/`G40` (*Notions complémentaires* 03/2013, §1.3, §1.12.3 ; *Notions de base*, §10.1)
⚠️ cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ `FOR`, `IF`, `SIN`/`COS`/`ATAN2`, axes rotatifs dans un `G1`, `F` modal (*Notions complémentaires* §1.3 ; *Notions de base* §7.1)
⚠️ convention et course des axes `B`/`C` ; cotes réelles calculées par la FAO ;
correction de saignée en biseau ; hauteurs ; cycles TRUMPF non écrits ; version 3D non
testée en simulation.