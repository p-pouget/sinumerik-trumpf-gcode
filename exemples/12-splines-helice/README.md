# Exemple 12 — Splines et hélice

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Découper un **contour de came lisse** décrit par quelques points : spline qui passe par
les points (`CSPLINE`) et raccord polynomial (`POLY`) en 2D ; spline B avec la tête qui
pivote, puis un **trou en hélice** (`TURN`) en 3D.

## Fichiers

| Fichier | Rôle |
|---|---|
| [`SPLINES_2D.MPF`](SPLINES_2D.MPF) | `CSPLINE` sur 4 points, `POLY`, retour en `G1` |
| [`SPLINES_3D.MPF`](SPLINES_3D.MPF) | **Version 3D** — `BSPLINE` avec `B` qui varie le long de la courbe, hélice `G2 … TURN=1` |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Spline qui passe par les points : `CSPLINE` | N130–N160 (2D) | [Splines, polynômes, hélice](../../docs/02-sinumerik/splines-polynomes-helice.md) |
| Polynôme : `POLY`, `PO[…]`, `PL` | N170 (2D) | [Splines, polynômes, hélice](../../docs/02-sinumerik/splines-polynomes-helice.md) |
| Spline B (passe près des points) | N130–N160 (3D) | [Splines, polynômes, hélice](../../docs/02-sinumerik/splines-polynomes-helice.md) |
| Hélice : `G2 … TURN=` | N220 (3D) | [Splines, polynômes, hélice](../../docs/02-sinumerik/splines-polynomes-helice.md) |

## Points clés

- **Une spline est modale** : les blocs suivants restent en spline jusqu'à un `G1`
  (N180 en 2D, N170 en 3D).
- `CSPLINE` passe **par** les points ; `BSPLINE` passe **près** des points, sans
  oscillation : sur une came, la forme réelle diffère un peu des points.
- Les coefficients du `POLY` sont des **valeurs d'exemple** : sur une vraie pièce, la FAO
  les calcule.

## Risques et limites

- ⚠️ Splines et `POLY` sont des **options sous licence** : à vérifier sur la machine.
- Une spline peut onduler là où la pente change beaucoup : vérifier la forme en
  simulation.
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

La came est reprise en **spline B**, coupée avec un biseau qui varie le long de la
courbe (`B` de 0 à 15°), puis un **trou en hélice** : la buse fait deux tours en montant de
3 mm pendant que la tête s'incline.

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris ; `F`
  n'est écrit que quand il change. Sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche. ⚠️ À vérifier sur la machine. Les cotes sont celles du contour : la FAO
  calcule les cotes réelles.
- Dégagement : une ligne qui ne change que `Z` (angles répétés), puis une ligne qui remet
  la tête droite.
- ⚠️ Spline et hélice avec `B`/`C` programmés directement : comportement à confirmer en simulation.

## Statut des instructions utilisées

✅ `CSPLINE`, `POLY`, `G1` (*Notions complémentaires* 03/2013, §4.2, §4.5)
⚠️ options sous licence ; coefficients d'exemple ; cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ `BSPLINE`, `G2 … TURN=` (*Notions complémentaires* §4.2 ; *Notions de base* §9.7)
⚠️ convention `B`/`C` ; spline et hélice avec `B`/`C` directs ; version 3D non testée en simulation.
