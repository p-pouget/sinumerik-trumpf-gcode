# Exemple 25 — Laser sans cycles constructeur

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Montrer le **principe** d'une valeur qui suit la vitesse sur la trajectoire, comme une
puissance laser adaptée à la vitesse dans les angles : une fonction (`FCTDEF`) appliquée
en temps réel par une action synchrone (`SYNFCT`) à une sortie analogique d'exemple.

> ⚠️ **Ne pilote pas la puissance réelle.** Sur une machine TRUMPF, la puissance est gérée
> par la technologie et les cycles constructeur. `$A_OUTA[1]` est une sortie d'exemple : ne
> jamais l'utiliser si elle est câblée à la source laser.

## Fichiers

| Fichier | Rôle |
|---|---|
| [`SORTIE_VITESSE_2D.MPF`](SORTIE_VITESSE_2D.MPF) | `FCTDEF`, action synchrone sans condition `ID=1 DO SYNFCT(…)`, contour avec angles |
| [`SORTIE_VITESSE_3D.MPF`](SORTIE_VITESSE_3D.MPF) | **Version 3D** — même principe, la tête pivote en coupant : la vitesse sur la trajectoire baisse aussi pendant les pivots |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Fonction polynomiale : `FCTDEF` | N30 | [Piloter un laser sans cycles constructeur](../../docs/02-sinumerik/laser-sans-cycles.md) |
| Application en temps réel : `SYNFCT` | N40 | [Piloter un laser sans cycles constructeur](../../docs/02-sinumerik/laser-sans-cycles.md) |
| Action synchrone sans condition, suppression | N40, N170 | [Actions synchrones](../../docs/02-sinumerik/actions-synchrones.md) |

## Points clés

- **Sortie = 0,002 × vitesse**, bornée entre 0 et 10 (valeurs d'exemple) : à 3000 mm/min,
  la sortie vaut 6 ; dans un angle, elle baisse avec la vitesse.
- `FCTDEF` s'écrit dans le programme ; `SYNFCT` dans l'action synchrone.
- L'action est **sans condition** (`ID=1 DO …`) : elle agit à chaque cycle, jusqu'au `CANCEL`.

## Risques et limites

- ⚠️ Principe seulement : sur la machine, c'est la technologie TRUMPF qui adapte la puissance.
- ⚠️ Numéro d'action et sortie libres sur la machine : à vérifier.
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

Le même principe pendant une coupe où la tête pivote : `$AC_VACTW` est la vitesse sur la
trajectoire ; quand la tête pivote dans un angle, elle baisse et la sortie suit.

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris ; `F`
  n'est écrit que quand il change. Sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche. ⚠️ À vérifier sur la machine. Les cotes sont celles du contour : la FAO
  calcule les cotes réelles.
- Dégagement : une ligne qui ne change que `Z` (angles répétés), puis une ligne qui remet
  la tête droite.
- ⚠️ Vitesse sur la trajectoire quand seule la tête bouge : définition à vérifier.

## Statut des instructions utilisées

✅ `FCTDEF`, `SYNFCT`, `ID=… DO`, `CANCEL`, `$AC_VACTW` (*Actions synchrones* 01/2015, §3.3.16, §3.7.3, §3.10)
⚠️ sortie et numéro d'exemple ; puissance réelle gérée par TRUMPF ; exemple non testé en simulation.

**Version 3D** : ✅ axes rotatifs dans un `G1`, `F` modal (*Notions de base* §7.1, §8.3)
⚠️ convention `B`/`C` ; cotes réelles calculées par la FAO ; version 3D non testée en simulation.
