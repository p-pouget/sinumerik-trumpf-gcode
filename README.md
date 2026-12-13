# SINUMERIK & Trumpf — référentiel G-code en français

> [!NOTE]
> 🚧 **Projet en cours de construction et de vérification.**
> La documentation et les exemples sont rédigés, mais leur vérification est en cours :
> confrontation aux manuels officiels, tests en simulation, puis validation sur
> machine. Les éléments non confirmés sont signalés ⚠️ et regroupés dans
> [la liste des points à vérifier](docs/03-trumpf/a-verifier.md). Le reste à faire est
> dans la [feuille de route](feuille-de-route.md).

Documentation en français du G-code **SINUMERIK 840D sl** pour machine laser :

- **fiches par instruction** : rôle, syntaxe, insertion dans un programme, pièges, source ;
- **[aide-mémoire](references/aide-memoire.md)** d'une page ;
- **[exemples](exemples/README.md)** `.MPF` / `.SPF` commentés.

Une partie est dédiée aux machines **TRUMPF**, dont le **5 axes** (découpe 2D : tôle à plat ; 3D : la tête pivote en coupant) :
cycles `TC_…`, spécificités 3D et un [parcours de lecture 5 axes](docs/parcours-5-axes.md).
Les exemples utilisent les axes d'une machine de référence : `X`, `Y`, `Z`, tête `B`/`C`
et vireur `C1` ([cinématique](docs/00-introduction/machine-laser-5-axes.md)). Ils sont
proposés en 2D (tôle à plat, avec `Z`) et en 3D (5 axes simultanés, 6 avec `C1`).
Le format est structuré pour être exploitable par des outils et des IA.

> [!WARNING]
> **Ce dépôt n'est ni officiel, ni exhaustif, ni garanti.**
> - Il n'est affilié ni à Siemens ni à TRUMPF. La référence reste **toujours** la
>   documentation livrée avec votre machine et votre version logicielle.
> - Les exemples de programmes **n'ont pas été testés sur machine**. Avant toute
>   utilisation : simulation, puis passage à vide (laser éteint, avance réduite),
>   sous la responsabilité d'une personne habilitée.
> - Un laser de découpe et des axes en mouvement peuvent blesser gravement.
>   Respectez les consignes de sécurité du constructeur et de votre entreprise.
> - Modifier des paramètres machine ou des cycles constructeur peut annuler la
>   garantie et rendre la machine dangereuse. Ce dépôt n'en contient aucun.

## Légende des statuts

Chaque fiche d'instruction porte un statut :

| Statut | Signification |
|---|---|
| ✅ | Vérifié dans une documentation officielle (source citée) |
| ⚠️ | Non confirmé, ou dépendant de la machine — listé dans [à vérifier](docs/03-trumpf/a-verifier.md) |
| 🔧 | Testé sur machine (en complément du statut ✅) |

Et une disponibilité : *Siemens standard*, *option sous licence*, *spécifique Trumpf*
ou *spécifique modèle*.

## Sommaire

Organisé du plus simple au plus avancé. Vue d'ensemble : [index de la documentation](docs/README.md).

Chaque fiche des sections 01 et 02 a un **Exemple 2D** (tôle à plat, avec `Z`) et un
**Exemple 3D** (la tête pivote en coupant), de même niveau.

> **Travail en 5 axes** : suivre le [parcours de lecture 5 axes](docs/parcours-5-axes.md),
> qui donne l'ordre des fiches utiles.

### 00 — Introduction
- [Qu'est-ce qu'une commande numérique ?](docs/00-introduction/qu-est-ce-qu-une-cn.md)
- [La SINUMERIK 840D sl](docs/00-introduction/sinumerik-840d-sl.md)
- [La machine laser 5 axes](docs/00-introduction/machine-laser-5-axes.md)
- [Structure d'un programme (.MPF / .SPF)](docs/00-introduction/structure-programme.md)

### 01 — Base ISO
- [Déplacements G0, G1, G2, G3](docs/01-base-iso/deplacements.md)
- [Plans, cotation et unités — G17…G19, G90/G91, G70/G71](docs/01-base-iso/plans-cotes-unites.md)
- [Fonctions M de déroulement — M0, M1, M30…](docs/01-base-iso/fonctions-m.md)
- [Avance F, numéros de bloc N, commentaires](docs/01-base-iso/avance-blocs-commentaires.md)
- [Adresses (`=`, `C1=`) et fonctions H](docs/01-base-iso/adresses-fonctions-h.md)

### 02 — Langage SINUMERIK
- [Arcs avancés — CR=, AR=, CIP, CT, coordonnées polaires](docs/02-sinumerik/arcs-avances.md)
- [Origines et frames — G54…G599, G500, G53, TRANS, ROT, SCALE, MIRROR](docs/02-sinumerik/origines-frames.md)
- [Correction de saignée — G40/G41/G42, G450/G451, CUT3DC](docs/02-sinumerik/correction-saignee.md)
- [Éléments de contour — CHF, CHR, RND, RNDM, ANG](docs/02-sinumerik/elements-contour.md)
- [Conduite de trajectoire et vitesse — G60, G9, G64, G641/G642/G645, ACC, OVR, CFC, FFWON, COMPCAD, G4](docs/02-sinumerik/trajectoire-vitesse.md)
- [Variables utilisateur — R, DEF, tableaux, fonctions mathématiques](docs/02-sinumerik/variables.md)
- [Structures de contrôle — IF, FOR, WHILE, REPEAT, LOOP, CASE, GOTOF/GOTOB](docs/02-sinumerik/structures-controle.md)
- [Sous-programmes — appel par nom, PROC, MCALL, RET, EXTCALL](docs/02-sinumerik/sous-programmes.md)
- [Chaînes et fichiers — <<, SPRINT, SUBSTR, WRITE, READ, ISFILE, DELETE, EXECSTRING](docs/02-sinumerik/chaines-fichiers.md)
- [Variables système — $AA_IM, $AA_IW, $AC_…, $A_YEAR…, STOPRE](docs/02-sinumerik/variables-systeme.md)
- [Actions synchrones — WHEN/WHENEVER … DO, ID=, $A_OUT](docs/02-sinumerik/actions-synchrones.md)
- [Interruptions — SETINT](docs/02-sinumerik/interruptions.md)
- [Orientation de la tête — TRAORI, A3/B3/C3, ORIWKS, ORIVECT, ORIPATH, ORISON, CYCLE800](docs/02-sinumerik/orientation-tete.md)
- [Outils et correcteurs — T, D, longueur d'outil, TOFFL](docs/02-sinumerik/outils-correcteurs.md)
- [Frames 3D et plans inclinés — ROTS, TOFRAME, TOROT, PAROT](docs/02-sinumerik/frames-3d.md)
- [Points fixes et référence — G74, G75](docs/02-sinumerik/points-fixes.md)
- [Tube et vireur C1 — DC, ACP, ACN, IC(), FGREF, TRACYL](docs/02-sinumerik/tube-vireur.md)
- [Régulation de distance — CLC, CLC_LIM, CLC_GAIN (option Siemens)](docs/02-sinumerik/regulation-distance.md)
- [Splines, polynômes, hélice — ASPLINE, BSPLINE, CSPLINE, POLY, TURN](docs/02-sinumerik/splines-polynomes-helice.md)
- [Zones de travail — G25/G26, WALIMON, WALCS](docs/02-sinumerik/zones-travail.md)
- [Macros — DEFINE … AS](docs/02-sinumerik/macros.md)
- [Alarmes et messages — SETAL, méthode de diagnostic](docs/02-sinumerik/alarmes-messages.md)
- [Piloter un laser sans cycles constructeur — principes, FCTDEF, SYNFCT](docs/02-sinumerik/laser-sans-cycles.md)
- [Mesure par palpeur — MEAS, MEAW](docs/02-sinumerik/mesure-palpeur.md)
- [Recherche de bloc — reprise en cours de programme](docs/02-sinumerik/recherche-bloc.md)
- [État au démarrage et au reset](docs/02-sinumerik/etat-demarrage-reset.md)
- [Analyse des données en temps réel](docs/02-sinumerik/donnees-temps-reel.md)

### 03 — Surcouches Trumpf
- [Index TRUMPF](docs/03-trumpf/README.md), organisé par procédé :
  - **Découpe** : [cycles TC_ 2D et tubes](docs/03-trumpf/decoupe/cycles-tc-2d.md) ·
    [spécificités d'une machine laser 5 axes (3D, FAO TRUMPF)](docs/03-trumpf/decoupe/specificites-5-axes.md) ·
    [ce que le programme peut régler (`OVR`, `ACC`)](docs/03-trumpf/decoupe/reglages-programme.md)
  - **Soudage** : [🚧 à rédiger](docs/03-trumpf/soudage/README.md)
  - **Mesure** : [🚧 à rédiger](docs/03-trumpf/mesure/README.md)
- [⚠️ Liste des points à vérifier sur machine](docs/03-trumpf/a-verifier.md)
- [Parcours de lecture 5 axes](docs/parcours-5-axes.md)

### 04 à 06
- [Comparaison SINUMERIK / Fanuc, mode ISO Dialect](docs/04-comparaison-fanuc.md)
- Sujets avancés : [OPC UA](docs/05-avance/opc-ua.md) ·
  [SINUMERIK Edge](docs/05-avance/sinumerik-edge.md) ·
  [Run MyScreens](docs/05-avance/run-myscreens.md) ·
  [Run MyHMI](docs/05-avance/run-myhmi.md) ·
  [Run MyCC](docs/05-avance/run-mycc.md) ·
  [Run MyVirtual Machine](docs/05-avance/run-myvirtual-machine.md)
- [Sécurité et bonnes pratiques](docs/06-securite-bonnes-pratiques.md)

### Exemples de programmes
Chaque exemple contient ses fichiers `.MPF`/`.SPF` et un README (but, insertion,
risques). Les exemples géométriques existent en **2D et en 3D** (`…_2D.MPF`,
`…_3D.MPF`), avec les axes de la machine de référence. Voir l'[index des exemples](exemples/README.md).

**Versions** : *tôle à plat* = 2D (`X`, `Y`, `Z`, tête verticale) ; *tête qui pivote en coupant* = 3D, 5 axes simultanés ; *tête qui pivote, tube qui tourne* = 3D, 6 axes avec le vireur `C1`. Programmes : `…_2D.MPF` et `…_3D.MPF`.

> **Refonte de décembre 2026** : toutes les versions 2D pilotent maintenant `Z`, et toutes les
> versions 3D sont du 5 axes simultané. Les tubes restent **indexés** (`C1` tourné tête
> dégagée, entre deux découpes) : aucun exemple ne fait tourner `C1` pendant la coupe (6 axes),
> car la configuration TRUMPF de cette transformation n'est pas connue (⚠️). Aucun programme
> n'est encore testé en simulation.

| # | Exemple | Version 2D | Version 3D | Notions |
|---|---|---|---|---|
| 01 | [Contour simple](exemples/01-contour-simple/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | ordre d'un programme, hauteur `Z`, `G41`/`G42`, `RND` ; biseau : `X Y Z B C` dans chaque bloc, `C` qui tourne |
| 02 | [Grille de trous paramétrée](exemples/02-grille-trous-parametree/) | ✅ tôle à plat | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | `DEF`, contrôle des paramètres, double `FOR`, `PROC` ; 3D : trou calculé sur tube (`TROU_TUBE`) |
| 03 | [Log de fin de pièce](exemples/03-log-fin-de-piece/) | ✅ tôle à plat | — (non géométrique) | `LOG_PIECE.SPF`, `STOPRE`, date/heure, `WRITE` |
| 04 | [Sous-programme PROC](exemples/04-sous-programme-proc/) | ✅ tôle à plat | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | `PROC` à paramètres, `ATRANS`/`AROT` ; 3D : oblong calculé sur tube (`OBLONG_TUBE`) |
| 05 | [Action synchrone (principe puissance / vitesse)](exemples/05-action-synchrone-puissance/) | ✅ tôle à plat | — (non géométrique) | `WHENEVER … DO`, `$AC_VACTW` |
| 10 | [Arc dans l'espace](exemples/10-arc-espace/) | — | ✅ tête qui pivote en coupant (`ARC_ESPACE_3D`) | `CIP`, la tête pivote pendant l'arc (5 axes simultanés) |
| 11 | [Contour calculé](exemples/11-contour-calcule/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | ellipse par `COS`/`SIN` ; 3D : `X Y Z B C` calculés à chaque point |
| 13 | [Déplacements relatifs](exemples/13-deplacements-relatifs/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | `X=IC(…)`, motif répété ; 3D : `IC()` sur les cotes, angles `B`/`C` en absolu, pivot aux angles |
| 15 | [Transformation TRAORI (biseau)](exemples/15-transformation-traori/) | — | ✅ tête qui pivote en coupant | **seul exemple avec `TRAORI`** : pointe et orientation `A3`/`B3`/`C3` |
| 17 | [Trous sur un cercle](exemples/17-trous-sur-cercle/) | ✅ tôle à plat | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | coordonnées polaires `G111`, `AP=`, `RP=` ; 3D : trous autour d'un tube |
| 18 | [Plan incliné](exemples/18-plan-incline/) | — | ✅ tête qui pivote en coupant, sur face inclinée (biseau) | repère incliné `AROTS` + biseau 5 axes |
| 19 | [Pièces symétriques](exemples/19-pieces-symetriques/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | `AMIRROR` ; 3D : biseau et symétrie (⚠️ angles de tête) |
| 20 | [Série avec `MCALL`](exemples/20-serie-mcall/) | ✅ tôle à plat | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | appel modal ; 3D : `MCALL` d'un trou sur tube |
| 23 | [Répétition de section](exemples/23-repetition-section/) | ✅ tôle à plat | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | `REPEAT` ; 3D : `CIP` autour du tube, `C1=IC(90)` |
| 26 | [Correctif X selon `C1`](exemples/26-correctif-x-c1/) | ✅ tube indexé, tête verticale | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | macro calculée `DEFINE`, `$P_EP[C1]`, correctif en cosinus |

### Outils Python — 🚧 à faire
Aucun outil n'est encore développé. Les outils envisagés sont décrits dans
[outils/](outils/README.md) :

| Outil | Priorité |
|---|---|
| Vérificateur de programmes CN (pièges de la doc : `G91` non refermé, `STOPRE` en contour…) | haute |
| Anonymiseur de programmes (partager sans données confidentielles) | haute |
| Parseur des logs de production de l'[exemple 03](exemples/03-log-fin-de-piece/) | moyenne |
| Générateur de programmes paramétrés | moyenne |
| Estimateur de longueur et de temps de coupe | basse |
| Contrôle automatique de la documentation (CI) | basse |

### Références
- [Aide-mémoire d'une page](references/aide-memoire.md) : les instructions les plus utiles, en une ligne chacune
- [Sources officielles et ressources liées](references/sources.md)
- [Glossaire](references/glossaire.md)

## Feuille de route

Ce qui reste à faire (tests en simulation, partie TRUMPF, outils Python…) est listé
dans [feuille-de-route.md](feuille-de-route.md).

## Structure du dépôt

```
sinumerik-trumpf-gcode/
├── docs/          index : docs/README.md
│   ├── 00-introduction/ … 02-sinumerik/   langage SINUMERIK, du simple à l'avancé
│   ├── 03-trumpf/
│   │   ├── decoupe/       découpe laser (cycles TC_, 3D 5 axes)
│   │   ├── soudage/       à rédiger
│   │   ├── mesure/        à rédiger
│   │   └── a-verifier.md  liste centrale des points ⚠️
│   ├── 04 … 06            Fanuc, sujets avancés, sécurité
│   └── parcours-5-axes.md ordre de lecture pour le 5 axes
├── exemples/      programmes complets et commentés (.MPF / .SPF)
├── outils/        outils Python + tests (à faire)
├── references/    aide-mémoire, sources, glossaire
└── feuille-de-route.md   reste à faire
```

## Contribuer

Les contributions sont les bienvenues, à condition de respecter ces règles :

1. **Exactitude avant tout** : pas d'instruction, de variable ou de paramètre
   inventé. En cas de doute, statut ⚠️ et ajout dans
   [a-verifier.md](docs/03-trumpf/a-verifier.md).
2. **Citer ses sources** (manuel, chapitre, version) pour tout statut ✅.
3. **Ne rien recopier** des manuels Siemens ou TRUMPF (ils sont protégés par le
   droit d'auteur) : reformuler avec ses propres mots et renvoyer à la source.
4. **Aucune donnée confidentielle** : pas de programmes clients, de tables de
   technologie, de numéros de série ou de paramètres machine.
5. **Avertissement de sécurité** en tête de tout exemple qui déplace des axes ou
   allume le laser.
6. Respecter le [modèle de fiche](CLAUDE.md#modèle-de-fiche) et les
   [conventions de nommage](CLAUDE.md#conventions-de-nommage).

Pour proposer une correction : ouvrez une *issue* en indiquant la fiche concernée,
ce qui est faux et la source qui le montre, ou une *pull request* directement.

## Licence

- **Code** (outils Python, programmes `.MPF`/`.SPF` d'exemple) : [MIT](LICENSE)
- **Documentation** (fichiers Markdown) : [CC BY 4.0](LICENSE-DOCS)

SINUMERIK est une marque de Siemens AG. TRUMPF est une marque de TRUMPF SE + Co. KG. Fanuc est une marque de FANUC Corporation. Ces marques sont
citées uniquement à des fins d'identification.
