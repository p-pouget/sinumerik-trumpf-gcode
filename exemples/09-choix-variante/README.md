# Exemple 09 — Choix de variante

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (biseau, 5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Une **famille de pièces** dans un seul programme : la variante (1 = carré 40 × 40,
2 = rectangle 80 × 30) est choisie par `CASE`, qui règle les dimensions ; la découpe
est commune.

## Fichiers

| Fichier | Rôle |
|---|---|
| [`VARIANTE_2D.MPF`](VARIANTE_2D.MPF) | `CASE` sur la variante, dimensions, découpe commune |
| [`VARIANTE_3D.MPF`](VARIANTE_3D.MPF) | **Version 3D** — même choix, contour coupé en biseau, la tête pivote à chaque angle |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Branchement multiple : `CASE … OF … DEFAULT` | N30 | [Structures de contrôle](../../docs/02-sinumerik/structures-controle.md) |
| Étiquettes et `GOTOF` | N30–N110 | [Structures de contrôle](../../docs/02-sinumerik/structures-controle.md) |
| Alarme pour une valeur inconnue | N100 | [Alarmes et messages](../../docs/02-sinumerik/alarmes-messages.md) |

## Points clés

- **`CASE` saute et ne revient pas** : chaque branche se termine par `GOTOF DECOUPE` (ou
  `GOTOF FIN` pour l'erreur).
- Le `CASE` et les sauts sont **hors de tout `IF` / `FOR`** (règle du dépôt).
- Seules les dimensions changent d'une variante à l'autre : le contour est écrit une fois.

## Risques et limites

- Une variante inconnue déclenche l'alarme 65020 (numéro d'exemple) et ne coupe rien.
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

Le même choix de variante, avec un contour coupé en **biseau** vers l'extérieur
(`BIS_ANG`, 15°, valeur d'exemple) : la tête pivote sur place à chaque angle.

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris ; `F`
  n'est écrit que quand il change. Sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche. ⚠️ À vérifier sur la machine. Les cotes sont celles du contour : la FAO
  calcule les cotes réelles.
- Dégagement : une ligne qui ne change que `Z` (angles répétés), puis une ligne qui remet
  la tête droite.
- ⚠️ Pivot laser allumé et biseau sans correction de saignée : réglages technologiques.

## Statut des instructions utilisées

✅ `CASE`, `GOTOF`, étiquettes, `SETAL` (*Notions complémentaires* 03/2013, §1.10, §1.11, §16.10)
⚠️ cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ axes rotatifs dans un `G1`, `F` modal (*Notions de base* §7.1, §8.3)
⚠️ convention `B`/`C` ; cotes réelles calculées par la FAO ; pivot laser allumé ; version 3D non testée en simulation.
