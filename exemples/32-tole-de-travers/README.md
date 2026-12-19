# Exemple 32 — Tôle posée de travers

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Une tôle est posée **de travers** : son bord bas passe par deux points connus (valeurs
d'exemple, ou mesurées comme dans l'[exemple 28](../28-mesure-palpeur/)). Le programme calcule
l'angle, **décale et tourne** le repère (`ATRANS`, `AROT`), puis découpe la pièce comme si la
tôle était droite.

## Fichiers

| Fichier | Rôle |
|---|---|
| [`TOLE_TRAVERS_2D.MPF`](TOLE_TRAVERS_2D.MPF) | `ATAN2`, `ATRANS`, `AROT RPL=`, pièce dans le repère de la tôle |
| [`TOLE_TRAVERS_3D.MPF`](TOLE_TRAVERS_3D.MPF) | **Version 3D** — même correction, pièce coupée tête inclinée qui pivote |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Angle à partir de deux points : `ATAN2` | N30 | [Variables](../../docs/02-sinumerik/variables.md) |
| Décalage additif : `ATRANS` | N40 | [Origines et frames](../../docs/02-sinumerik/origines-frames.md) |
| Rotation additive : `AROT RPL=` | N50 | [Origines et frames](../../docs/02-sinumerik/origines-frames.md) |
| Annulation : `TRANS` sans valeur | N900 | [Origines et frames](../../docs/02-sinumerik/origines-frames.md) |

## Points clés

- **L'ordre compte** : on décale d'abord (`ATRANS` sur le coin réel), puis on tourne autour
  de ce coin (`AROT`).
- `ATRANS` et `AROT` **s'ajoutent** au frame programmable existant ; chacun est seul dans
  son bloc. `TRANS` sans valeur remet tout à zéro à la fin.
- **On monte avant de poser le frame** (N28) : le premier déplacement après `ATRANS` et
  `AROT` parcourt aussi le décalage.
- Si le coin réel n'est pas connu, l'[exemple 28](../28-mesure-palpeur/) le calcule à partir
  de trois points des bords.

## Risques et limites

- Les deux points doivent être assez éloignés : une petite erreur de mesure sur des points
  proches donne une grosse erreur d'angle.
- Vérifier que la pièce tournée reste dans la tôle.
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

La même correction ; la pièce est coupée tête inclinée, qui pivote à chaque côté.

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris ; `F`
  n'est écrit que quand il change. Sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche. ⚠️ À vérifier sur la machine. Les cotes sont celles du contour : la FAO
  calcule les cotes réelles.
- Dégagement : une ligne qui ne change que `Z` (angles répétés), puis une ligne qui remet
  la tête droite.
- ⚠️ `AROT` tourne `X`/`Y` ; la direction `C` du biseau ne suit pas forcément la tôle tournée
  quand `B`/`C` sont programmés directement (à vérifier).

## Statut des instructions utilisées

✅ `ATAN2`, `ATRANS`, `AROT RPL=`, `TRANS` (*Notions de base* 03/2013, §12.3, §12.4 ; *Notions complémentaires* §1.3)
⚠️ points d'exemple ; cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ axes rotatifs dans un `G1`, `F` modal (*Notions de base* §7.1, §8.3)
⚠️ effet de `AROT` sur `B`/`C` directs ; convention `B`/`C` ; version 3D non testée en simulation.
