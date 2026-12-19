# Exemple 05 — Action synchrone (principe puissance / vitesse)

[← Exemple 04](../04-sous-programme-proc/) · [Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : — (non géométrique) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.
>
> **Ce programme ne pilote pas la puissance laser.** Il se contente d'**observer** la
> vitesse réelle. Sur une machine TRUMPF, l'adaptation de la puissance à la vitesse
> est assurée par la technologie et les cycles du constructeur. Il ne faut pas la
> réécrire.

## Pourquoi cet exemple ?

Dans un angle vif, les axes doivent ralentir. Si le laser garde la même puissance
pendant que la tête ralentit, il **brûle** l'angle. Une commande laser adapte donc la
puissance à la **vitesse réelle**, en temps réel. C'est le domaine des **actions
synchrones**.

L'exemple montre la mécanique sans aucun risque : deux actions synchrones
**mesurent** la vitesse pendant un contour, et le programme affiche un bilan à la fin.

```
vitesse  ▲   ___________      ___________
         │  /           \    /           \        seuil (500)
  seuil ─┼─/─────────────\──/─────────────\──────  ← $AC_MARKER[1] = 1
         │/               \/               \
         └───────────────────────────────────▶ temps
                  angle       angle
```

## Fichier

| Fichier | Rôle |
|---|---|
| [`SURV_VITESSE_2D.MPF`](SURV_VITESSE_2D.MPF) | Contour rectangulaire + deux actions synchrones de mesure + bilan |

## Ce qu'il illustre

| Notion | Où | Fiche |
|---|---|---|
| `ID=n WHENEVER … DO …` (action modale) | N112–N114 | [Actions synchrones](../../docs/02-sinumerik/actions-synchrones.md) |
| `$AC_VACTW` (vitesse réelle) | N112–N114 | [Variables système](../../docs/02-sinumerik/variables-systeme.md) |
| `$AC_MARKER[]`, `$AC_PARAM[]` (échange temps réel) | N30–N40, N112–N114, N310–N320 | [Actions synchrones](../../docs/02-sinumerik/actions-synchrones.md) |
| `CANCEL(n)` | N152–N154 | [Actions synchrones](../../docs/02-sinumerik/actions-synchrones.md) |
| `STOPRE` **hors contour** pour lire le résultat | N300 | [Variables système](../../docs/02-sinumerik/variables-systeme.md) |

## Points clés

```gcode
N112 ID=1 WHENEVER $AC_VACTW < 500 DO $AC_MARKER[1] = 1
N114 ID=2 WHENEVER $AC_VACTW > $AC_PARAM[2] DO $AC_PARAM[2] = $AC_VACTW
```

- Les deux règles sont évaluées **à chaque cycle d'interpolation**, pendant que les
  axes bougent, **sans arrêter le prétraitement** : le contour reste fluide.
- `ID=2` est un « maximum glissant » : tant que la vitesse dépasse le maximum mémorisé,
  on le remplace.
- On **lit** le résultat **après** le contour, avec `STOPRE`, car lire `$AC_…` dans un
  bloc normal arrête le prétraitement (voir
  [Variables système](../../docs/02-sinumerik/variables-systeme.md)).
- Les actions sont déclarées **après l'amorce** et annulées **avant la sortie** : sinon, la
  vitesse maxi serait celle du `G0`, et le seuil serait toujours franchi au démarrage.
- On **annule** les actions modales (`CANCEL`) dès qu'elles ne servent plus.

## Où et comment l'utiliser

- Comme **outil de diagnostic** : vérifier en simulation, ou en marche à vide, à
  quelle vitesse la machine passe réellement un contour donné.
- Placer la déclaration des actions **juste avant** le contour à observer, et les
  `CANCEL` **juste après**.

## Risques et limites

- ⚠️ **Conflit de numéros** : `ID=1`/`ID=2`, `$AC_MARKER[1]` et `$AC_PARAM[2]` sont
  peut-être déjà utilisés par les cycles TRUMPF. Trouver une plage libre avant tout
  essai sur la machine.
- ⚠️ **Unité de `$AC_VACTW`** (mm/min ou mm/s) : à vérifier. Le seuil de 500 n'a de
  sens qu'une fois l'unité connue.
- ⚠️ Écrire `$AC_MARKER`/`$AC_PARAM` dans un bloc normal (N30–N40) : vérifier
  l'effet sur le prétraitement. C'est sans conséquence ici, puisqu'on est avant le
  contour.
- **Ne pas transformer cet exemple en pilotage réel** (sorties `$A_OUT`/`$A_OUTA`,
  `$AC_OVR`) sur une machine TRUMPF.

## Hauteur `Z` (version 2D)

La version 2D pilote toujours `Z` (tôle à plat, `Z0` sur le dessus de la tôle) : montée à
`HAUT_SECU` avant tout déplacement, descente à `HAUT_COUPE` au-dessus du point de perçage,
remontée après chaque contour. Ces deux hauteurs sont des **valeurs d'exemple**
(`DEF REAL` en tête de programme). Après chaque descente, la ligne
`; >>> TRUMPF : regulation de hauteur` rappelle que, sur la machine, la hauteur réelle
vient de la régulation de hauteur ⚠️. `G0 B0 C0` (tête verticale) est aussi une valeur
d'exemple ⚠️. Voir les [conventions communes](../README.md#conventions-communes).

## Statut des instructions utilisées

✅ `ID=`, `WHENEVER … DO`, `CANCEL`, `$AC_MARKER`, `$AC_PARAM`, `$AC_VACTW`, `STOPRE`, `MSG`, `<<`
⚠️ plages libres sur la machine, unité de vitesse, options d'actions synchrones.
