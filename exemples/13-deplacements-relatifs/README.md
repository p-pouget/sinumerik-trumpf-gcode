# Exemple 13 — Déplacements relatifs avec `IC()`

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (biseau, 5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Découper **4 lumières rectangulaires** de 20 × 10 mm. Chaque contour est décrit en
**cotes relatives**, à partir du centre de la lumière, avec `X=IC(…)` et `Y=IC(…)`.
Le programme reste en `G90` du début à la fin.

```
 Y
 25 ┌──┐   ┌──┐   ┌──┐   ┌──┐
 20 │● │   │● │   │● │   │● │     ● = centre et perçage
 15 └──┘   └──┘   └──┘   └──┘
    30     60     90     120   X
```

## Fichiers

| Fichier | Rôle |
|---|---|
| [`MOTIF_RELATIF_2D.MPF`](MOTIF_RELATIF_2D.MPF) | Boucle `FOR` sur 4 positions, contour en `IC()` |
| [`MOTIF_RELATIF_3D.MPF`](MOTIF_RELATIF_3D.MPF) | **Version 3D** — mêmes lumières en `IC()`, coupées en biseau, la tête pivote à chaque angle (5 axes) |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Cote relative sur un axe, pour un bloc : `X=IC(…)` | N130–N180 | [Cotation](../../docs/01-base-iso/plans-cotes-unites.md) |
| Position absolue du motif, calculée dans une boucle | N100–N120 | [Structures de contrôle](../../docs/02-sinumerik/structures-controle.md) |
| Correction de saignée sur un contour intérieur (`G42`) | N130, N180 | [Correction de saignée](../../docs/02-sinumerik/correction-saignee.md) |

## Points clés

```gcode
N120 G0 X=POS_X Y20.000 Z=HAUT_SECU   ; au-dessus du centre (absolu)
N130 G42 G1 X=IC(-10) Y=IC(-5) Z=HAUT_COUPE F1500   ; amorce vers le coin bas gauche
N140 X=IC(0) Y=IC(10) Z=HAUT_COUPE
```

- **`IC()` plutôt que `G91`** : `IC()` ne vaut que pour l'axe et le bloc où il est
  écrit. On évite ainsi le piège le plus dangereux de la cotation relative, oublier de
  revenir en `G90` (voir [sécurité](../../docs/06-securite-bonnes-pratiques.md)).
- **Le motif ne dépend que de son point de départ** : pour le déplacer, il suffit de
  changer le centre (N110–N120).
- Contour intérieur parcouru en sens horaire : correction `G42`.
- **`IC()` marche aussi en rapide** : on aurait pu passer d'une lumière à la suivante
  avec `G0 X=IC(30)`. On a gardé une position absolue calculée (N110–N120) : si une
  lumière est sautée ou si le programme reprend en cours, la position reste juste.

## Risques et limites

- Avec des cotes relatives, **une erreur se propage** à tous les points suivants du
  contour. Vérifier que la somme des déplacements ramène bien au point de départ (ici
  `-10 +20 -20 +10 = 0` en X et `-5 +10 -10 +5 = 0` en Y).
- La taille de la lumière doit rester nettement supérieure à la saignée.
- Correction de saignée et cycles TRUMPF : mêmes réserves qu'à l'[exemple 01](../01-contour-simple/).

## Hauteur `Z` (version 2D)

La version 2D pilote toujours `Z` (tôle à plat, `Z0` sur le dessus de la tôle) : montée à
`HAUT_SECU` avant tout déplacement, descente à `HAUT_COUPE` au-dessus du point de perçage,
remontée après chaque contour. Ces deux hauteurs sont des **valeurs d'exemple**
(`DEF REAL` en tête de programme). Après chaque descente, la ligne
`; >>> TRUMPF : regulation de hauteur` rappelle que, sur la machine, la hauteur réelle
vient de la régulation de hauteur ⚠️. `G0 B0 C0` (tête verticale) est aussi une valeur
d'exemple ⚠️. Voir les [conventions communes](../README.md#conventions-communes).

## Version 3D — lumières en biseau, tête qui pivote en coupant (5 axes)

Les mêmes 4 lumières, décrites en **cotes relatives `IC()`**, coupées en **biseau** : la
tête penche de `BIS_ANG` (15°, valeur d'exemple) vers l'intérieur de la lumière (côté
chute) et **pivote à chaque angle**.

> ⚠️ **5 axes** : la tête pivote pendant la coupe. Risque de collision tête / pièce /
> montage : simuler avec la pièce et le montage réels, puis marche à vide
> (`OVRRAP=25` dans le programme).

```gcode
N130   G1 X=IC(-10) Y=IC(-5) Z=HAUT_COUPE B=BIS_ANG C0.000 F1000  ; amorce, la tete s'incline
N140   G1 X=IC(0) Y=IC(10) Z=HAUT_COUPE B=BIS_ANG C0.000 F1500    ; cote gauche, vers le haut
N145   G1 X=IC(0) Y=IC(0) Z=HAUT_COUPE B=BIS_ANG C-90.000 F1000   ; angle : pivot sur place
N150   G1 X=IC(20) Y=IC(0) Z=HAUT_COUPE B=BIS_ANG C-90.000 F1500  ; cote haut, vers la droite
```

- **`IC()` agit sur les cotes, pas sur les angles** : `X` et `Y` restent en relatif ;
  `B` et `C` sont donnés en absolu dans chaque bloc.
- **Pivot à l'angle, sur place** : un bloc où seul `C` change (`X=IC(0) Y=IC(0)`) fait
  tourner la tête sans avancer.
- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris. `F`
  n'est écrit que quand il change (modal, *Notions de base* §7.1) ; sur la machine,
  l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche (`C0` vers +X, `C90` vers +Y). ⚠️ À vérifier sur la machine.
- **Cotes** : ce sont celles du contour. Sur la machine, la FAO calcule les cotes qui
  vont avec chaque angle de tête (compensation de la tête).
- **Amorce et sortie** : la tête s'incline pendant l'amorce et revient verticale pendant
  la sortie, en coupant.
- ⚠️ **Pivot laser allumé** : l'effet sur la coupe (surchauffe de l'angle) est un réglage
  technologique.
- ⚠️ **Biseau sans correction de saignée** (`G41`/`G42`) : la compensation avec une tête
  inclinée n'est pas établie.

## Statut des instructions utilisées

✅ `IC()`, `G90`, `FOR`, `G41`/`G42`/`G40` (*Notions de base* 03/2013, §8.3, §10.1 ; *Notions complémentaires*, §1.12.3)
⚠️ cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ `IC()` en `G1` et en `G0`, axes rotatifs dans un `G1`, `F` modal (*Notions de base* §7.1, §8.3)
⚠️ convention des axes `B`/`C` ; cotes réelles calculées par la FAO ; pivot laser
allumé ; correction de saignée en biseau ; hauteurs ; cycles TRUMPF non écrits ;
version 3D non testée en simulation.