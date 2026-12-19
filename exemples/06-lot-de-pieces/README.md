# Exemple 06 — Lot de pièces

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : — (exemple de logique, non géométrique) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Découper un **lot** de `NB_PIECES` pièces identiques (carrés de 40 × 40 mm, une tous les
60 mm), avec un **compteur affiché** et un **arrêt de contrôle** toutes les `ARRET_CTRL`
pièces.

## Fichiers

| Fichier | Rôle |
|---|---|
| [`LOT_PIECES_2D.MPF`](LOT_PIECES_2D.MPF) | Boucle `FOR` sur le lot, message de suivi, arrêt de contrôle avec `MOD` et `M0` |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Boucle sur un nombre connu de pièces | N100–N240 | [Structures de contrôle](../../docs/02-sinumerik/structures-controle.md) |
| Reste de la division : `MOD` | N200 | [Variables](../../docs/02-sinumerik/variables.md) |
| Message avec valeurs : `MSG` et `<<` | N120, N210 | [Chaînes et fichiers](../../docs/02-sinumerik/chaines-fichiers.md) |
| Arrêt programmé `M0`, tête dégagée | N220 | [Fonctions M](../../docs/01-base-iso/fonctions-m.md) |

## Points clés

- **Un nombre de pièces connu → une boucle `FOR`**. `GOTOS` (retour au début du programme)
  existe aussi, mais il ne saute que si l'automate le demande : sans ce signal, le
  programme continue après `GOTOS` ([fiche `GOTOS`](../../docs/02-sinumerik/structures-controle.md)).
- **`M0` seulement tête dégagée et laser éteint** : la ligne N190 remonte avant le test.
- Le journal de fin de pièce de l'[exemple 03](../03-log-fin-de-piece/) peut être appelé en
  N195 (ligne en commentaire) : il faut alors charger `LOG_PIECE.SPF` dans la CN.
- Les compteurs de pièces de la commande (`$AC_ACTUAL_PARTS`…) ne sont pas utilisés : leur
  mise à jour dépend de réglages de la machine ⚠️.

## Risques et limites

- Les pièces sont posées en ligne sur 6 × 60 = 360 mm : vérifier la place sur la tôle.
- Toutes les pièces sont identiques : pour placer des pièces différentes, voir l'exemple 21
  (imbrication).
- Cycles TRUMPF non écrits (commentaires `>>> TRUMPF`).

## Hauteur `Z`

Chaque programme pilote `Z` (`Z0` sur le dessus de la pièce) : montée sur place au
début, montée à `HAUT_SECU` avant tout déplacement, descente verticale à `HAUT_COUPE`,
remontée après chaque contour. Ces hauteurs sont des **valeurs d'exemple** ; la ligne
`; >>> TRUMPF : regulation de hauteur` rappelle que la hauteur réelle vient de la
régulation de hauteur ⚠️. Voir les [conventions communes](../README.md#conventions-communes).

## Statut des instructions utilisées

✅ `FOR`, `IF`, `MOD`, `MSG`, `<<`, `M0` (*Notions complémentaires* 03/2013, §1.3, §1.9, §1.12 ; *Notions de base* §13.1, §14.1)
⚠️ cycles TRUMPF non écrits ; état laser et gaz pendant `M0` ; exemple non testé en simulation.
