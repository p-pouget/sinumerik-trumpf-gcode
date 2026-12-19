# Exemple 07 — Contrôles avant usinage

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : — (exemple de logique, non géométrique) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Avant de couper, **vérifier** l'origine active, la cohérence des paramètres et la
présence d'une variable ; en cas de problème, déclencher une **alarme utilisateur** et
ne pas couper.

## Fichiers

| Fichier | Rôle |
|---|---|
| [`CONTROLES_2D.MPF`](CONTROLES_2D.MPF) | Contrôles en tête de programme, alarmes `SETAL`, découpe seulement si tout est bon |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Numéro de l'origine active : `$P_UIFRNUM` | N30 | [Variables système](../../docs/02-sinumerik/variables-systeme.md) |
| Décalage de `G54` : `$P_UIFR[1,X,TR]` | N62 | [Origines et frames](../../docs/02-sinumerik/origines-frames.md) |
| Alarme utilisateur : `SETAL` | N50, N80, N110, N150 | [Alarmes et messages](../../docs/02-sinumerik/alarmes-messages.md) |
| Existence d'une variable : `ISVAR` | N130 | [Variables](../../docs/02-sinumerik/variables.md) |
| Conditions combinées `OR` | N70, N100 | [Structures de contrôle](../../docs/02-sinumerik/structures-controle.md) |

## Points clés

- **Contrôler avant le premier mouvement** : toutes les vérifications sont faites avant N220.
- **Le programme ne choisit pas `G54` lui-même** (N20) : sinon le contrôle de l'origine
  active passerait toujours. Il vérifie aussi que `G54` n'est pas restée à zéro (N62).
- `$P_UIFRNUM` donne l'index de l'origine réglable active : 0 pour `G500`, 1 pour `G54`, 2
  pour `G55`… (*Manuel de listes, variables NC* 06/2019).
- **Un drapeau `OK`** plutôt qu'un saut : la découpe est dans un `IF OK == TRUE`, sans
  `GOTOF` qui sortirait d'un bloc `IF` (règle du dépôt).
- Les numéros 65000 à 65004 sont dans la plage utilisateur ; leurs textes se configurent
  sur la commande ⚠️.

## Risques et limites

- La réaction exacte de la commande à une alarme utilisateur dépend de sa configuration ⚠️ ;
  le drapeau `OK` empêche de toute façon la découpe.
- Les bornes (largeur maximale, hauteur entre 0,3 et 5 mm) sont des valeurs d'exemple.
- Cycles TRUMPF non écrits.

## Hauteur `Z`

Chaque programme pilote `Z` (`Z0` sur le dessus de la pièce) : montée sur place au
début, montée à `HAUT_SECU` avant tout déplacement, descente verticale à `HAUT_COUPE`,
remontée après chaque contour. Ces hauteurs sont des **valeurs d'exemple** ; la ligne
`; >>> TRUMPF : regulation de hauteur` rappelle que la hauteur réelle vient de la
régulation de hauteur ⚠️. Voir les [conventions communes](../README.md#conventions-communes).

## Statut des instructions utilisées

✅ `IF`/`ENDIF`, `OR`, `AND`, `SETAL`, `ISVAR`, `MSG`, `$P_UIFR` (*Notions complémentaires* 03/2013, §1.1.15, §1.12, §5.2, §16.10) ; `$P_UIFRNUM` (*Manuel de listes* 06/2019)
⚠️ textes et réaction des alarmes 65000–65004 ; cycles TRUMPF non écrits ; exemple non testé en simulation.
