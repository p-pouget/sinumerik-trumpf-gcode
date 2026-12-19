# Exemple 22 — Sortie de zone interdite

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Avant de couper, **limiter la zone de travail** autour de la tôle (`G25`/`G26`) et
activer la surveillance (`WALIMON`) : si une erreur de programme envoyait la tête hors de
la zone, la CN refuserait le déplacement.

## Fichiers

| Fichier | Rôle |
|---|---|
| [`ZONE_TRAVAIL_2D.MPF`](ZONE_TRAVAIL_2D.MPF) | `G25`/`G26`, `WALIMON`, contour dans la zone |
| [`ZONE_TRAVAIL_3D.MPF`](ZONE_TRAVAIL_3D.MPF) | **Version 3D** — même zone, contour coupé tête inclinée qui pivote |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Limites basses et hautes : `G25`, `G26` | N30, N40 | [Zones de travail](../../docs/02-sinumerik/zones-travail.md) |
| Surveillance active : `WALIMON` | N50 | [Zones de travail](../../docs/02-sinumerik/zones-travail.md) |

## Points clés

- **Les limites sont en repère de base** (pas dans le repère de la pièce) : les valeurs
  dépendent de la position de la tôle sur la machine.
- La zone protège **en plus** des fins de course logiciels ; elle ne les remplace pas.
- Pour tester la surveillance, augmenter une cote **en simulation seulement**.

## Risques et limites

- Limites d'exemple : à adapter, sinon la CN refusera des mouvements normaux.
- ⚠️ Zones déjà réglées par TRUMPF : ne pas les élargir.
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

La zone est la même ; le contour est coupé tête inclinée, qui pivote d'un côté à l'autre.

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris ; `F`
  n'est écrit que quand il change. Sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche. ⚠️ À vérifier sur la machine. Les cotes sont celles du contour : la FAO
  calcule les cotes réelles.
- Dégagement : une ligne qui ne change que `Z` (angles répétés), puis une ligne qui remet
  la tête droite.
- ⚠️ La limitation porte sur les axes `X Y Z` : quand la tête pivote, la buse peut
  dépasser la position programmée selon la cinématique (à vérifier).

## Statut des instructions utilisées

✅ `G25`, `G26`, `WALIMON` (*Notions de base* 03/2013, §14.3.1)
⚠️ limites d'exemple ; réglages TRUMPF ; cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ axes rotatifs dans un `G1`, `F` modal (*Notions de base* §7.1, §8.3)
⚠️ convention `B`/`C` ; cotes réelles calculées par la FAO ; version 3D non testée en simulation.
