# Exemple 30 — Tolérances en 5 axes

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Couper un contour fait de **nombreux petits blocs**, comme une sortie FAO, de façon fluide :
lissage `G642`, compresseur `COMPCAD`, tolérance de contour `CTOL` (et d'orientation `OTOL`
en 3D), mémoire de prétraitement gérée par `FIFOCTRL`, rapides sans arrondi (`STOLF`, `G9`).

## Fichiers

| Fichier | Rôle |
|---|---|
| [`TOLERANCES_2D.MPF`](TOLERANCES_2D.MPF) | 10 petits blocs, `G642 COMPCAD`, `CTOL`, `FIFOCTRL`, `STOLF` |
| [`TOLERANCES_3D.MPF`](TOLERANCES_3D.MPF) | **Version 3D** — mêmes réglages plus `OTOL` ; la tête pivote un peu à chaque bloc |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Lissage et compresseur : `G642`, `COMPCAD`, `COMPOF` | N30, N800 | [Conduite de trajectoire](../../docs/02-sinumerik/trajectoire-vitesse.md) |
| Tolérances : `CTOL`, `OTOL` | N40, N810 | [Conduite de trajectoire](../../docs/02-sinumerik/trajectoire-vitesse.md) |
| Mémoire de prétraitement : `FIFOCTRL` | N120 | [Conduite de trajectoire](../../docs/02-sinumerik/trajectoire-vitesse.md) |
| Tolérance en rapide : `STOLF`, arrêt précis `G9` | N50, N100 | [Conduite de trajectoire](../../docs/02-sinumerik/trajectoire-vitesse.md) |

## Points clés

- **`STOLF=1.0` et `G9` sur la montée** : avec un lissage actif, deux `G0` qui se suivent
  (monter, puis se déplacer) pourraient être arrondis et partir en diagonale.
- `FIFOCTRL` est placé **avant l'allumage** : au départ, il arrête l'exécution le temps de
  remplir la mémoire (comme `STOPFIFO`) ; laser allumé, la buse resterait immobile sur la
  tôle. Ensuite, la vitesse baisse seulement si la mémoire se vide.
- Tout est remis par défaut à la fin : `COMPOF`, `CTOL=-1` (paramètres machine).
- Les tolérances (0,05 mm, 0,5°) sont des **valeurs d'exemple**.

## Risques et limites

- ⚠️ Compresseur et tolérances programmées : options et réglages de la machine à vérifier.
- Une tolérance trop large déforme le contour ; trop serrée, elle ralentit.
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

Les mêmes petits blocs, avec la tête qui pivote un peu à chaque bloc ; `OTOL` fixe la
tolérance sur l'orientation.

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris ; `F`
  n'est écrit que quand il change. Sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche. ⚠️ À vérifier sur la machine. Les cotes sont celles du contour : la FAO
  calcule les cotes réelles.
- Dégagement : une ligne qui ne change que `Z` (angles répétés), puis une ligne qui remet
  la tête droite.
- ⚠️ `OTOL` avec `B`/`C` programmés directement (sans transformation) : effet à vérifier.
- Le lissage d'orientation `OST` n'est pas utilisé : le manuel le décrit sous transformation.

## Statut des instructions utilisées

✅ `G642`, `COMPCAD`, `COMPOF`, `CTOL`, `FIFOCTRL`, `STOLF`, `G9` (*Notions complémentaires* 03/2013, §10.6, §10.11, §10.12 ; *Notions de base* §11.1)
⚠️ options et réglages ; tolérances d'exemple ; cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ `OTOL` (*Notions complémentaires* §10.11), axes rotatifs dans un `G1`
⚠️ `OTOL` sans transformation ; convention `B`/`C` ; version 3D non testée en simulation.
