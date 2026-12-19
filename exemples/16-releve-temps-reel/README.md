# Exemple 16 — Relevé de données en temps réel

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : — (exemple de mesure, non géométrique) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Pendant un contour, **relever** trois grandeurs avec des actions synchrones : la durée de
coupe (`$AC_TIMER`), le nombre de cycles passés sous un seuil de vitesse (`$AC_MARKER`) et
la vitesse maxi (`$AC_PARAM`) ; afficher le bilan à la fin. Suite de l'[exemple 05](../05-action-synchrone-puissance/).

## Fichiers

| Fichier | Rôle |
|---|---|
| [`RELEVE_2D.MPF`](RELEVE_2D.MPF) | Deux actions synchrones, un chronomètre, bilan après `STOPRE` |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Chronomètre : `$AC_TIMER` | N115, N155, N310 | [Actions synchrones](../../docs/02-sinumerik/actions-synchrones.md) |
| Compteur et maximum : `$AC_MARKER`, `$AC_PARAM` | N30, N40, N122, N124 | [Actions synchrones](../../docs/02-sinumerik/actions-synchrones.md) |
| Vitesse sur la trajectoire : `$AC_VACTW` | N122, N124 | [Variables système](../../docs/02-sinumerik/variables-systeme.md) |
| Lire après le mouvement : `STOPRE` | N300 | [Variables système](../../docs/02-sinumerik/variables-systeme.md) |

## Points clés

- **Les actions synchrones relèvent pendant le mouvement** ; le programme lit les valeurs
  seulement après `STOPRE`.
- Le compteur `$AC_MARKER[1]` augmente **à chaque cycle d'interpolation** passé sous le
  seuil : c'est une durée en cycles, pas un nombre de passages.
- Les actions sont **supprimées** (`CANCEL`) dès que le relevé est fini.
- Méthode générale : [Analyse des données en temps réel](../../docs/02-sinumerik/donnees-temps-reel.md).

## Risques et limites

- ⚠️ Les numéros 1 et 2 (`ID`, variables) peuvent déjà servir à un cycle TRUMPF : à vérifier.
- `$AC_VACTW` n'est lisible qu'en action synchrone.
- Cycles TRUMPF non écrits.

## Hauteur `Z`

Chaque programme pilote `Z` (`Z0` sur le dessus de la pièce) : montée sur place au
début, montée à `HAUT_SECU` avant tout déplacement, descente verticale à `HAUT_COUPE`,
remontée après chaque contour. Ces hauteurs sont des **valeurs d'exemple** ; la ligne
`; >>> TRUMPF : regulation de hauteur` rappelle que la hauteur réelle vient de la
régulation de hauteur ⚠️. Voir les [conventions communes](../README.md#conventions-communes).

## Statut des instructions utilisées

✅ `ID=`, `WHENEVER … DO`, `$AC_TIMER`, `$AC_MARKER`, `$AC_PARAM`, `$AC_VACTW`, `CANCEL`, `STOPRE` (*Actions synchrones* 01/2015, §3.2, §3.3, §3.10 ; *Notions complémentaires* §10.6)
⚠️ numéros libres sur la machine ; cycles TRUMPF non écrits ; exemple non testé en simulation.
