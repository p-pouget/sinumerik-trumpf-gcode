# Exemple 33 — Coins : arrêt précis ou contournage

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Couper **deux fois le même carré** : une fois en **arrêt précis** (`G60`, angles vifs, la
machine s'arrête à chaque coin), une fois en **contournage** avec arrondi programmé
(`G641 ADIS=0.5`, angles arrondis, vitesse plus régulière), pour comparer.

## Fichiers

| Fichier | Rôle |
|---|---|
| [`COINS_2D.MPF`](COINS_2D.MPF) | Carré en `G60`, carré en `G641 ADIS`, rapides `STOLF` + `G9` |
| [`COINS_3D.MPF`](COINS_3D.MPF) | **Version 3D** — mêmes carrés, coupés tête inclinée qui pivote à chaque coin |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Arrêt précis : `G60`, `G9` | N100, N110 | [Conduite de trajectoire](../../docs/02-sinumerik/trajectoire-vitesse.md) |
| Contournage avec arrondi : `G641 ADIS=` | N200 | [Conduite de trajectoire](../../docs/02-sinumerik/trajectoire-vitesse.md) |
| Tolérance en rapide : `STOLF` | N30 | [Conduite de trajectoire](../../docs/02-sinumerik/trajectoire-vitesse.md) |

## Points clés

- **`G60`** : angles vifs, mais arrêt à chaque coin (risque de brûlure laser au coin, réglé par
  la technologie).
- **`G641 ADIS=0.5`** : la CN arrondit chaque coin sur 0,5 mm au plus (valeur d'exemple) ; la
  vitesse reste plus régulière.
- **Rapides** : `STOLF=1.0` et `G9` sur la ligne avant chaque descente gardent l'angle vif entre
  « se déplacer » et « descendre » (pas de diagonale).

## Risques et limites

- Le bon choix dépend de la pièce et de la technologie TRUMPF ⚠️.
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

Les mêmes carrés, coupés tête inclinée : en `G60`, la tête s'arrête à chaque coin avant de
pivoter ; en `G641`, l'arrondi porte aussi sur la transition de l'orientation.

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris ; `F`
  n'est écrit que quand il change. Sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche. ⚠️ À vérifier sur la machine. Les cotes sont celles du contour : la FAO
  calcule les cotes réelles.
- Dégagement : une ligne qui ne change que `Z` (angles répétés), puis une ligne qui remet
  la tête droite.

## Statut des instructions utilisées

✅ `G60`, `G9`, `G64`, `G641`, `ADIS`, `STOLF` (*Notions de base* 03/2013, §11.1, §11.2 ; *Notions complémentaires* §10.12)
⚠️ choix selon la technologie ; cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ axes rotatifs dans un `G1`, `F` modal (*Notions de base* §7.1, §8.3)
⚠️ convention `B`/`C` ; cotes réelles calculées par la FAO ; version 3D non testée en simulation.
