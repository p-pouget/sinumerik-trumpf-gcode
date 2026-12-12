# Exemple 01 — Contour simple

[← Exemples](../README.md) · Suivant : [Exemple 02 →](../02-grille-trous-parametree/)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (biseau, 5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Découper une plaque de **100 × 60 mm** avec des **coins arrondis R5** et un **trou
Ø20** au centre. C'est le programme minimal qui montre l'ordre type : états
initiaux, tête en position sûre, technologie, contours intérieurs, contour extérieur,
fin.

```
   Y
 60 ┌───────────────────────┐   coins R5
    │                       │
 30 ●→      ( Ø20 )         │   ● amorce exterieure en (-5,30)
    │                       │
  0 └───────────────────────┘
    0                      100  X
```

## Fichiers

| Fichier | Rôle |
|---|---|
| [`CONTOUR_SIMPLE_2D.MPF`](CONTOUR_SIMPLE_2D.MPF) | **Version 2D** — tôle à plat, tête verticale, `X` `Y` `Z` |
| [`CONTOUR_SIMPLE_3D.MPF`](CONTOUR_SIMPLE_3D.MPF) | **Version 3D** — même plaque, contour extérieur en biseau : la tête pivote en coupant (5 axes simultanés) |

## Version 2D — tôle à plat

### Ce qu'elle illustre

| Notion | Blocs | Fiche |
|---|---|---|
| États initiaux explicites | N10–N50 | [Structure](../../docs/00-introduction/structure-programme.md) |
| Hauteur `Z` : sécurité, coupe, dégagement | N60, N110, N150, N210, N290 | [Déplacements](../../docs/01-base-iso/deplacements.md) |
| Cercle complet par `I`/`J` | N130 | [Déplacements](../../docs/01-base-iso/deplacements.md) |
| Correction de saignée `G41`/`G42`/`G40` | N120, N140, N220, N280 | [Correction de saignée](../../docs/02-sinumerik/correction-saignee.md) |
| Arrondis `RND=` | N230–N260 | [Éléments de contour](../../docs/02-sinumerik/elements-contour.md) |
| Contournage `G64`, angles `G450` | N40–N50 | [Trajectoire](../../docs/02-sinumerik/trajectoire-vitesse.md) |

### Points clés

```gcode
DEF REAL HAUT_COUPE = 1.0    ; VALEUR D'EXEMPLE
N60 G0 X=IC(0) Y=IC(0) Z=HAUT_SECU   ; monter AVANT tout autre mouvement
N100 G0 X50.000 Y30.000 Z=HAUT_SECU   ; au-dessus du percage, a la hauteur de securite
N110 G0 X50.000 Y30.000 Z=HAUT_COUPE   ; descente a la hauteur de coupe (valeur d'exemple)
; >>> TRUMPF : regulation de hauteur, selon doc
...
N150 G0 X50.000 Y30.000 Z=HAUT_SECU   ; remonter avant de se deplacer
```

- **Z est toujours piloté** : on monte à `HAUT_SECU` avant tout déplacement, on
  descend à `HAUT_COUPE` au-dessus du point de perçage, on remonte après chaque contour.
  L'origine `Z0` est sur le **dessus** de la tôle.
- **Les hauteurs sont des valeurs d'exemple** (`DEF REAL` en tête, faciles à changer).
  Sur la machine, la hauteur réelle de la buse pendant la coupe vient de la
  **régulation de hauteur** et de la technologie TRUMPF : d'où la ligne
  `>>> TRUMPF : regulation de hauteur` juste après la descente. ⚠️
- **Tête verticale** : `G0 B0 C0` suppose que `B0 C0` met la tête verticale. C'est une
  **valeur d'exemple** ⚠️, à confirmer sur la machine (ligne `>>> TRUMPF` associée).
- **Les trous d'abord, l'extérieur en dernier** : si l'on découpait l'extérieur en
  premier, la pièce libérée pourrait bouger avant la découpe des trous.
- **Le côté de correction suit le sens de parcours** : un contour extérieur horaire
  se corrige en `G41`, un trou horaire en `G42`.
- **Les amorces** se font hors de la matière utile : au centre du trou, et à
  gauche de la pièce pour l'extérieur.

## Version 3D — biseau, la tête pivote en coupant (5 axes simultanés)

La même plaque, mais le **contour extérieur est coupé en biseau** : la tête reste
inclinée de 30° (`B30.000`, valeur d'exemple) et l'axe `C` tourne pour qu'elle penche
toujours vers l'extérieur de la pièce. Le trou reste coupé droit, tête verticale.

> ⚠️ **5 axes** : la tête pivote pendant la coupe, et l'axe `C` fait environ un tour
> complet sur le contour extérieur. Simuler avec la pièce et le montage réels, puis
> marche à vide (`OVRRAP=25` dans le programme).

```gcode
N220 G1 X0.000 Y30.000 Z1.000 B30.000 C180.000 F1000   ; entree : la tete s'incline en coupant
N230 G1 X0.000 Y55.000 Z1.000 B30.000 C180.000 F2000   ; cote gauche, tete vers -X
N240 G2 X1.464 Y58.536 Z1.000 B30.000 C135.000 I5.000 J0.000
N250 G2 X5.000 Y60.000 Z1.000 B30.000 C90.000 I3.536 J-3.536
```

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris, comme
  un programme 5 axes sorti de la FAO. `F` n'est écrit que quand il change (il est
  modal, *Notions de base* §7.1) ; sur la machine, l'avance vient de la technologie
  TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche (`C0` vers +X, `C90` vers +Y). ⚠️ À vérifier sur la machine.
- **Cotes** : ce sont celles du contour. Sur la machine, la FAO calcule les cotes qui
  vont avec chaque angle de tête : les valeurs du programme ne sont pas à usiner telles
  quelles.
- **Les coins sont coupés en deux arcs** : `C` passe par une valeur intermédiaire
  (135°, 45°…) au milieu de chaque coin.
- **Le pivotement se fait en coupant** : dans l'amorce (N220), les quatre coins et la
  sortie (N360), position et angles changent dans le même bloc. C'est ce qui fait de
  cet exemple un vrai 5 axes simultané.
- **Pas de `RND`** : les coins sont écrits en arcs `G2` explicites, pour pouvoir donner
  les angles à chaque point.

## Où et comment l'utiliser

1. Copier le fichier dans le répertoire des programmes (`MPF.DIR` ou une pièce `WKS.DIR`).
2. Compléter les lignes `>>> TRUMPF` avec les cycles et paramètres de **votre**
   documentation TRUMPF : technologie, régulation de hauteur, allumage, extinction, et
   éventuellement correction de saignée.
3. Remplacer les **valeurs d'exemple** : en 2D `HAUT_COUPE`, `HAUT_SECU`, `B0 C0` ; en 3D
   les hauteurs `Z1.000` / `Z20.000` et les angles `B` / `C`.
4. Régler l'origine `G54` au coin inférieur gauche de la tôle, `Z0` sur le dessus.
5. Simuler, puis faire la marche à vide.

## Risques et limites

- ⚠️ **Hauteur de coupe** : `HAUT_COUPE` (2D) et `Z1.000` (3D) sont arbitraires ; la régulation de hauteur
  TRUMPF fixe la hauteur réelle. Son activation et son interaction avec un `Z`
  programmé sont à confirmer ([a-verifier](../../docs/03-trumpf/a-verifier.md)).
- ⚠️ **Tête verticale en 2D** : `B0 C0` est une hypothèse.
- ⚠️ **Correction de saignée** : sur la machine, elle est peut-être gérée par
  `TC_LASERCORR_ON`/`OFF` plutôt que par `G41`/`G42` directement. En 3D, le biseau est
  programmé **sans correction** : la compensation de saignée avec une tête inclinée
  n'est pas établie.
- ⚠️ **Avance `F`** : elle est probablement remplacée par la technologie TRUMPF.
- ⚠️ **Angles de tête** : rôle exact de `B` et `C`, sens et modulo de `C` (il passe de
  180 à -180).
- ⚠️ **Course de l'axe `C`** : le contour extérieur lui fait faire environ un tour ;
  vérifier que la course de `C` le permet.
- La position de dégagement N900 est arbitraire. À adapter à la machine.
- Sur la sortie, le faisceau repasse sur le point d'entrée : le recouvrement exact est
  un réglage technologique.

## Statut des instructions utilisées

**Version 2D** : ✅ `DEF`, `G17 G90 G71 G94 G40 G41 G42 G54 G64 G450 G0 G1 G2 RND M30`
(Siemens standard) ; ⚠️ cycles TRUMPF non écrits, hauteur de coupe, tête verticale,
correction de saignée sur machine TRUMPF.

**Version 3D** : ✅ `G0`, `G1`, `G2` avec axes rotatifs dans le bloc, `F` modal
(*Notions de base* §7.1) ; ⚠️ convention et course des axes `B`/`C`, `B`/`C` dans un arc
`G2`, cotes réelles calculées par la FAO, hauteur de coupe ; version 3D non testée en
simulation.
