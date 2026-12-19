# Ce que le programme peut régler

[← Découpe](../README.md)

Sur une machine laser TRUMPF, les **cycles `TC_…`** et la **table de technologie**
fixent les paramètres de coupe : vitesse, puissance, gaz, hauteur, perçage. Cette page
dit ce qui reste réglable **dans le programme CN**, par-dessus la technologie.

> Statut : ⚠️ la répartition exacte entre technologie et programme est à confirmer
> dans la documentation TRUMPF de la machine ([état des vérifications](../../../../etat-des-verifications.md)).

## Ce qui vient de la technologie TRUMPF

| Paramètre | Où il est fixé | Statut |
|---|---|---|
| Vitesse de coupe | Table de technologie, appliquée par les cycles `TC_…` | ⚠️ |
| Puissance, fréquence, gaz, pression | Table de technologie | ⚠️ |
| Hauteur de coupe (distance buse-tôle) | Régulation de hauteur et technologie | ⚠️ |
| Perçage, amorce | Cycles `TC_…` et technologie | ⚠️ |

Le programme **ne réécrit pas** ces valeurs : il appelle les cycles (voir
[Cycles TC_](cycles-tc-2d.md)), dont les paramètres ne sont pas décrits dans ce dépôt.

**Changer de table de technologie en cours de programme** : non documenté publiquement ⚠️.
À relever dans la doc de la machine, avec le
[modèle de technologie](../2-doc-machine/modele-technologie-coupe.md).

## Ce que le programme peut régler par-dessus

| Instruction | Effet | Fiche | Statut |
|---|---|---|---|
| `OVR=…` | Ralentit (ou accélère jusqu'à 200 %) les déplacements de coupe ; se combine avec le potentiomètre | [Trajectoire et vitesse](../../../02-sinumerik/trajectoire-vitesse.md) | ✅ *Notions de base* §7.6 / ⚠️ effet sur la technologie |
| `OVRRAP=…` | Ralentit les rapides (mise au point d'un programme) | [Trajectoire et vitesse](../../../02-sinumerik/trajectoire-vitesse.md) | ✅ §7.6 |
| `ACC[axe]=…` | Réduit l'accélération d'un axe (passage délicat, tôle fragile) | [Trajectoire et vitesse](../../../02-sinumerik/trajectoire-vitesse.md) | ✅ §7.7, 🔧 testé sur axes linéaires (décembre 2026) |
| Potentiomètres du pupitre | Avance et rapide, réglés par l'opérateur | — | ✅ |

## Et `F` dans les exemples ?

Un `G1` exige une avance déjà définie, sinon la CN déclenche une alarme (voir la fiche
[G1](../../../01-base-iso/deplacements.md)). Les exemples du dépôt écrivent donc un `F`,
une seule fois puisqu'il est modal (*Notions de base* §7.1), avec le commentaire
`; avance : technologie TRUMPF, F d'exemple`. Sur la machine, ce `F` est
probablement remplacé ou plafonné par la technologie (⚠️).

## Pièges

- Réduire la vitesse avec `OVR` sans adapter la technologie change la qualité de coupe
  (puissance prévue pour une autre vitesse). ⚠️ Comportement TRUMPF à vérifier.
- Toujours revenir à `OVR=100`, `OVRRAP=100` et `ACC[axe]=100` après le passage concerné.
- Ne pas modifier une table de technologie TRUMPF sans connaître son effet : c'est un
  réglage constructeur.
