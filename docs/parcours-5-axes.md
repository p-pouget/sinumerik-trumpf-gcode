# Parcours de lecture 5 axes

[← Sommaire](../README.md)

Ordre de lecture des fiches utiles pour travailler sur une machine laser 5 axes TRUMPF
sous SINUMERIK. Les fiches restent valables seules ; ce parcours indique
seulement ce qu'il faut maîtriser, et dans quel ordre.

Chaque fiche des sections [01 — Base ISO](01-base-iso/README.md) et
[02 — Langage SINUMERIK](02-sinumerik/README.md) a un **Exemple 2D** et un **Exemple 3D**
(la tête pivote en coupant). Ce qui change en 3D est dans les **Pièges** ; les points
non confirmés y sont marqués ⚠️.

> ⚠️ En 5 axes, une erreur d'orientation ou d'origine provoque une collision entre la
> tête et la pièce ou le montage. Simulation et marche à vide sont obligatoires
> ([sécurité](06-securite-bonnes-pratiques.md)).

## Étape 1 — Comprendre la machine et le programme

| Fiche | Ce qu'on y retient pour le 5 axes |
|---|---|
| [La machine laser 5 axes](00-introduction/machine-laser-5-axes.md) | Cinématique, chaîne FAO → CN, ce qu'on retouche ou non à la main |
| [Structure d'un programme](00-introduction/structure-programme.md) | États initiaux explicites, ordre type d'un programme |
| [Spécificités d'une machine 5 axes](03-trumpf/decoupe/1-sources-publiques/specificites-5-axes.md) | Programmes FAO, méthode de retouche sûre |
| [Outils et correcteurs](02-sinumerik/outils-correcteurs.md) | Longueur d'outil : en 5 axes, toute la trajectoire en dépend |

## Étape 2 — Repères et coordonnées

| Fiche | Ce qu'on y retient pour le 5 axes |
|---|---|
| [Déplacements](01-base-iso/deplacements.md) | Exemple 3D : monter en `Z` avant de faire pivoter la tête, rapides tête dégagée |
| [Plans, cotation, unités](01-base-iso/plans-cotes-unites.md) | `G90`/`G91`, `AC`/`IC`, axes rotatifs `DC`/`ACP`/`ACN` ; les plans tournent avec le repère |
| [Origines et frames](02-sinumerik/origines-frames.md) | Pile des frames, `TRANS`/`ROT`, sauvegarde et restauration d'un frame |
| [Frames 3D et plans inclinés](02-sinumerik/frames-3d.md) | `ROTS`/`AROTS` pour incliner le repère, `TOFRAME` pour dégager le long de l'outil |

## Étape 3 — Programmer l'orientation

| Fiche | Ce qu'on y retient pour le 5 axes |
|---|---|
| [Orientation de la tête](02-sinumerik/orientation-tete.md) | `TRAORI`/`TRAFOOF`, orientation `A3`/`B3`/`C3`, `ORIWKS`/`ORIMKS`, `FGROUP` ; `ORIVECT`, `ORIPATH`, `LEAD`/`TILT`, `ORISON` : ce qu'on lit dans les programmes FAO ; lissage d'orientation `OST` |

## Trajectoires utiles en 3D

Ces instructions ne sont **pas propres au 5 axes** : ce sont des instructions Siemens
standard, utilisables aussi en 2D et en 3 axes. Elles reviennent souvent dans les
programmes 3D.

| Fiche | Ce qu'on y retient |
|---|---|
| [Arcs avancés](02-sinumerik/arcs-avances.md) | `CIP` : arc par trois points, dans n'importe quel plan de l'espace |
| [Plans, cotation, unités](01-base-iso/plans-cotes-unites.md) | `IC()` : déplacement relatif ponctuel, en rapide comme en usinage |

## Étape 4 — Vitesse et qualité de trajectoire

| Fiche | Ce qu'on y retient pour le 5 axes |
|---|---|
| [Conduite de trajectoire et vitesse](02-sinumerik/trajectoire-vitesse.md) | Contournage `G64`/`G642`, compresseur `COMPCAD`, `ACC` 🔧, `OVR` 🔧, avance sur les courbes `CFC` ; `STOPFIFO`/`FIFOCTRL` pour les petits blocs FAO ; `STOLF` : garder la montée et le déplacement séparés en `G0` |
| [Avance F](01-base-iso/avance-blocs-commentaires.md) | Pièges : `F` quand `B`/`C` bougent dans le bloc ; `FGREF` pour une avance en mm/min à la surface du tube quand `C1` tourne |
| [Variables système](02-sinumerik/variables-systeme.md) | Prétraitement et temps réel : pas de `STOPRE` en plein contour |

## Étape 5 — Sécurité

| Fiche | Ce qu'on y retient pour le 5 axes |
|---|---|
| [Sécurité et bonnes pratiques](06-securite-bonnes-pratiques.md) | Chaîne de validation, pièges dangereux |
| [Tube et vireur `C1`](02-sinumerik/tube-vireur.md) | Indexation du tube (`DC`, `ACP`, `ACN`, `IC()`), `FGREF` quand `C1` tourne en coupant, `TRACYL` ; axe modulo : `ACP`/`ACN` seulement si `C1` est réglé en modulo ; `FINEA` avant de descendre vers le tube |
| [Zones de travail](02-sinumerik/zones-travail.md) | Zones de protection et évitement de collision (option) : la tête qui pivote près d'un montage |
| [Régulation de distance](02-sinumerik/regulation-distance.md) | `CLC` : direction de correction en 3D (selon l'outil sous transformation, sinon selon le plan actif) |
| [Points fixes et référence](02-sinumerik/points-fixes.md) | `G75` : dégagement vers une position machine connue (sans `TRAORI` actif) |

## Exemples 5 axes

| Exemple | Notions |
|---|---|
| [15 — Transformation TRAORI (biseau)](../exemples/15-transformation-traori/) | `TRAORI`, vecteur `A3`/`B3`/`C3`, pointe immobile pendant la réorientation |
| [01 — Contour simple, version 3D](../exemples/01-contour-simple/) | Biseau : la tête reste inclinée de 30° et pivote dans les coins pendant la coupe |
| [10 — Arc dans l'espace](../exemples/10-arc-espace/) | `CIP` avec la tête qui pivote de -30° à +30° pendant l'arc |
| [18 — Plan incliné](../exemples/18-plan-incline/) | Repère incliné (`AROTS`), puis fenêtre en biseau dans ce repère |

Dans ce dépôt, **3D = 5 axes simultanés** : la tête pivote pendant la coupe (6 axes si
le vireur `C1` tourne en même temps : aucun exemple pour l'instant, ⚠️). Toutes les
versions `…_3D.MPF` suivent cette règle :

| Famille | Exemples |
|---|---|
| Biseau sur tôle (tête inclinée par rapport au contour, pivot dans les angles ou en continu) | [01](../exemples/01-contour-simple/), [11](../exemples/11-contour-calcule/), [13](../exemples/13-deplacements-relatifs/), [15](../exemples/15-transformation-traori/), [18](../exemples/18-plan-incline/), [19](../exemples/19-pieces-symetriques/), [09](../exemples/09-choix-variante/), [21](../exemples/21-imbrication/), [24](../exemples/24-macros/) |
| Tube, tête normale à la surface courbe (`C1` indexé entre deux découpes) | [02](../exemples/02-grille-trous-parametree/), [04](../exemples/04-sous-programme-proc/), [17](../exemples/17-trous-sur-cercle/), [20](../exemples/20-serie-mcall/), [23](../exemples/23-repetition-section/), [29](../exemples/29-tube-c1-positionnement/) |
| Trajectoire et sécurité en 5 axes (tête qui pivote en coupant) | [12](../exemples/12-splines-helice/), [14](../exemples/14-vitesse-programmee/), [22](../exemples/22-zone-interdite/), [25](../exemples/25-laser-sans-cycles/), [27](../exemples/27-zones-protection/), [28](../exemples/28-mesure-palpeur/), [30](../exemples/30-tolerances-5-axes/), [31](../exemples/31-degagement-interruption/), [32](../exemples/32-tole-de-travers/), [33](../exemples/33-coins-precis-contournage/), [34](../exemples/34-programme-reprise/) |
