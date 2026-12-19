# SINUMERIK Operate : les écrans utiles au programmeur

[← Sujets avancés](README.md)

**SINUMERIK Operate** est l'interface opérateur standard de la 840D sl. Cette page
résume, avec nos mots, les écrans qui servent le plus à qui écrit ou retouche des
programmes : simulation, recherche de bloc, contrôle du déroulement, gestion des
programmes.

> ⚠️ Sur une machine TRUMPF, l'opérateur travaille en grande partie dans une interface
> propre à TRUMPF. Les écrans décrits ici peuvent être absents, renommés ou réservés à
> certains niveaux d'accès. Tout ce qui suit est à vérifier sur la machine.

## Simuler un programme

- La simulation **calcule tout le programme** et affiche le résultat en graphique,
  **sans déplacer les axes** (§8.1).
- Les déplacements en rapide sont affichés en rouge, les déplacements en avance en vert.
- Tous les frames et toutes les origines sont pris en compte. Le brut (pièce de départ)
  est placé dans l'origine active au moment où il est défini.
- **Limite** : la simulation est une simulation de **pièce**. Les références à la machine
  (position de dégagement, pivotement de la tête) peuvent faire apparaître des collisions
  qui n'existent pas, ou en cacher qui existent, selon l'origine utilisée (§8.1). Elle ne
  remplace pas une marche à vide.
- On peut aussi ralentir la simulation, la faire bloc par bloc (§8.7) et choisir la vue :
  dessus, 3D, côté (§8.5).

## Reprendre en cours de programme (recherche de bloc)

Les modes proposés à l'écran (§7.7.7) correspondent aux types décrits dans la page
[Recherche de bloc](../02-sinumerik/recherche-bloc.md) :

| Mode à l'écran | En bref |
|---|---|
| Avec calcul, sans approche | Va à la position de fin du bloc cible, avec l'interpolation du bloc cible |
| Avec calcul, avec approche | Retrouve le contour : position de fin du bloc qui précède le bloc cible |
| Avec calcul, sans `EXTCALL` | Plus rapide, mais ignore le contenu des programmes appelés par `EXTCALL` (dont leurs fonctions modales) |
| Sans calcul | Recherche rapide ; tous les réglages (avance…) doivent être programmés à partir du bloc cible |
| Avec test de programme (SERUPRO) | Tous les blocs sont calculés **et les fonctions auxiliaires sont émises**, sans mouvement d'axe |

Le mode choisi reste réglé après un arrêt de la commande.

## Contrôler le déroulement

Options réglables en AUTO et en MDA (§7.8.1) :

| Option | Effet |
|---|---|
| PRT (test de programme) | Le programme s'exécute **sans mouvement d'axe**, mais avec les fonctions auxiliaires et les temporisations |
| DRY (avance d'essai) | Les avances de `G1`, `G2`, `G3`, `CIP`, `CT` sont remplacées par une avance d'essai ; **ne jamais usiner avec** |
| RG0 | Rapide réduit au pourcentage réglé |
| M01 | Arrêt à chaque `M1` programmé |
| SB (bloc à bloc) | Arrêt après chaque bloc (selon le réglage : grossier, bloc de données, fin) |
| SKP | Blocs masqués (`/`) sautés |
| DRF | Décalage supplémentaire à la manivelle pendant l'exécution |

## Gérer les programmes

- Le gestionnaire de programmes donne accès à la mémoire CN, à un lecteur local, aux
  clés USB et, selon la configuration, à un lecteur FTP (§13.1).
- On y crée des répertoires, des pièces (dossiers de pièce), des programmes, des listes
  de travaux (§13.4) ; les règles de noms sont celles de la page
  [Structure d'un programme](../00-introduction/structure-programme.md).

## Pièges pour un laser

- ⚠️ **Test de programme et recherche avec test de programme émettent les fonctions
  auxiliaires** (fonctions M, H…) : sur un laser, une fonction auxiliaire peut agir sur
  le gaz, la source ou les cycles TRUMPF. Ne pas les utiliser sans savoir comment la
  machine TRUMPF traite ces fonctions dans ce mode.
- L'**avance d'essai** (DRY) change les vitesses : jamais avec le laser allumé.
- La simulation montre la trajectoire de la **buse**, pas la saignée ni l'effet de la
  régulation de hauteur.

**Statut** : ✅ fonctions décrites dans le manuel d'utilisation SINUMERIK Operate 07/2021
/ ⚠️ présence de ces écrans dans l'interface TRUMPF, traitement des fonctions
auxiliaires en test de programme.
**Source** : SIEMENS, *SINUMERIK 840D sl — Universal*, Operating Manual 07/2021
(SINUMERIK Operate 4.95), §7.7.7 (modes de recherche), §7.8.1 (contrôle du programme),
§8.1, §8.5, §8.7 (simulation), §13.1, §13.4 (gestion des programmes).
