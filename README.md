# SINUMERIK & Trumpf — référentiel G-code en français

> [!NOTE]
> **Documentation et exemples rédigés** à partir des manuels officiels cités. Les
> programmes d'exemple ne sont testés **ni en simulation, ni sur machine**. Les éléments
> non confirmés sont signalés ⚠️ et regroupés dans
> l'[état des vérifications](etat-des-verifications.md). Un [serveur MCP](mcp/README.md)
> donne accès à tout ce contenu depuis une IA.

Documentation en français du G-code **SINUMERIK** (basée sur la documentation du 840D sl) pour machine laser :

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
| ⚠️ | Non confirmé, ou dépendant de la machine — listé dans [état des vérifications](etat-des-verifications.md) |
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
- [Arcs avancés — CR=, AR=, CIP, CT, coordonnées polaires, CALCDAT](docs/02-sinumerik/arcs-avances.md)
- [Origines et frames — G54…G599, G500, G53, TRANS, ROT, SCALE, MIRROR, G58/G59](docs/02-sinumerik/origines-frames.md)
- [Correction de saignée — G40/G41/G42, G450/G451, CUT3DC, CUTCONON](docs/02-sinumerik/correction-saignee.md)
- [Éléments de contour — CHF, CHR, RND, RNDM, ANG](docs/02-sinumerik/elements-contour.md)
- [Conduite de trajectoire et vitesse — G60, G9, G64, G641/G642/G645, ACC, OVR, CFC, FFWON, COMPCAD, G4, STOPFIFO, STOLF](docs/02-sinumerik/trajectoire-vitesse.md)
- [Variables utilisateur — R, DEF, tableaux, fonctions mathématiques](docs/02-sinumerik/variables.md)
- [Structures de contrôle — IF, FOR, WHILE, REPEAT, LOOP, CASE, GOTOF/GOTOB, GOTOS](docs/02-sinumerik/structures-controle.md)
- [Sous-programmes — appel par nom, PROC, MCALL, RET, EXTCALL](docs/02-sinumerik/sous-programmes.md)
- [Chaînes et fichiers — <<, SPRINT, SUBSTR, WRITE, READ, ISFILE, DELETE, EXECSTRING](docs/02-sinumerik/chaines-fichiers.md)
- [Variables système — $AA_IM, $AA_IW, $AC_…, $A_YEAR…, STOPRE, tableau des plus utiles](docs/02-sinumerik/variables-systeme.md)
- [Actions synchrones — WHEN/WHENEVER … DO, ID=, CANCEL, LOCK, $A_OUT](docs/02-sinumerik/actions-synchrones.md)
- [Interruptions — SETINT, LIFTFAST, ESR, DELAYFSTON](docs/02-sinumerik/interruptions.md)
- [Orientation de la tête — TRAORI, A3/B3/C3, ORIWKS, ORIVECT, ORIPATH, ORISON, CYCLE800, ORIC/ORID, OST](docs/02-sinumerik/orientation-tete.md)
- [Outils et correcteurs — T, D, longueur d'outil, TOFFL, TOFFON](docs/02-sinumerik/outils-correcteurs.md)
- [Frames 3D et plans inclinés — ROTS, TOFRAME, TOROT, PAROT](docs/02-sinumerik/frames-3d.md)
- [Points fixes et référence — G74, G75](docs/02-sinumerik/points-fixes.md)
- [Tube et vireur C1 — DC, ACP, ACN, IC(), FGREF, TRACYL, POS/POSA, FINEA, axe modulo](docs/02-sinumerik/tube-vireur.md)
- [Régulation de distance — CLC, CLC_LIM, CLC_GAIN (option Siemens)](docs/02-sinumerik/regulation-distance.md)
- [Splines, polynômes, hélice — ASPLINE, BSPLINE, CSPLINE, POLY, TURN](docs/02-sinumerik/splines-polynomes-helice.md)
- [Zones de travail — G25/G26, WALIMON, WALCS, zones de protection, évitement de collision](docs/02-sinumerik/zones-travail.md)
- [Macros — DEFINE … AS](docs/02-sinumerik/macros.md)
- [Alarmes et messages — SETAL, lire une alarme, méthode de diagnostic, MMC](docs/02-sinumerik/alarmes-messages.md)
- [Piloter un laser sans cycles constructeur — principes, FCTDEF, SYNFCT](docs/02-sinumerik/laser-sans-cycles.md)
- [Mesure par palpeur — MEAS, MEAW, MEAFRAME](docs/02-sinumerik/mesure-palpeur.md)
- [Recherche de bloc — reprise en cours de programme, IPTRLOCK](docs/02-sinumerik/recherche-bloc.md)
- [État au démarrage et au reset](docs/02-sinumerik/etat-demarrage-reset.md)
- [Analyse des données en temps réel](docs/02-sinumerik/donnees-temps-reel.md)

### 03 — Surcouches Trumpf
- [Index TRUMPF](docs/03-trumpf/README.md), organisé par procédé :
  chaque procédé en deux parties : **1 — sources publiques** (fiches publiées) et
  **2 — doc machine** (modèles à remplir avec la doc TRUMPF de sa machine, fiches gardées
  dans `prive/`, jamais publiées).
  - **Découpe** : [procédés et gaz](docs/03-trumpf/decoupe/1-sources-publiques/procedes-et-gaz.md) ·
    [régulation de hauteur](docs/03-trumpf/decoupe/1-sources-publiques/regulation-hauteur.md) ·
    [qualité de coupe (ISO 9013)](docs/03-trumpf/decoupe/1-sources-publiques/qualite-coupe.md) ·
    [cycles TC_ 2D et tubes](docs/03-trumpf/decoupe/1-sources-publiques/cycles-tc-2d.md) ·
    [spécificités d'une machine laser 5 axes (3D, FAO TRUMPF)](docs/03-trumpf/decoupe/1-sources-publiques/specificites-5-axes.md) ·
    [ce que le programme peut régler (`OVR`, `ACC`)](docs/03-trumpf/decoupe/1-sources-publiques/reglages-programme.md) ·
    [doc machine](docs/03-trumpf/decoupe/2-doc-machine/README.md)
  - **Soudage** : [conduction et soudage profond](docs/03-trumpf/soudage/1-sources-publiques/procedes-soudage.md) ·
    [qualité des soudures (ISO 13919)](docs/03-trumpf/soudage/1-sources-publiques/qualite-soudure.md) ·
    [doc machine](docs/03-trumpf/soudage/2-doc-machine/README.md)
  - **Mesure** : [capteurs et mesure](docs/03-trumpf/mesure/1-sources-publiques/capteurs-et-mesure.md) ·
    [doc machine](docs/03-trumpf/mesure/2-doc-machine/README.md)
  - Commun : [sécurité laser](docs/03-trumpf/securite-laser.md) ·
    [guide d'extraction de la doc machine](docs/03-trumpf/guide-extraction-doc-machine.md)
- [⚠️ Liste des points à vérifier sur machine](etat-des-verifications.md)
- [Parcours de lecture 5 axes](docs/parcours-5-axes.md)

### 04 à 06
- [Comparaison SINUMERIK / Fanuc, mode ISO Dialect](docs/04-comparaison-fanuc.md)
- Sujets avancés : [OPC UA](docs/05-avance/opc-ua.md) ·
  [SINUMERIK Edge](docs/05-avance/sinumerik-edge.md) ·
  [Run MyScreens](docs/05-avance/run-myscreens.md) ·
  [Run MyHMI](docs/05-avance/run-myhmi.md) ·
  [Run MyCC](docs/05-avance/run-mycc.md) ·
  [Run MyVirtual Machine et SinuTrain](docs/05-avance/run-myvirtual-machine.md) ·
  [SINUMERIK Operate : écrans utiles](docs/05-avance/sinumerik-operate.md) ·
  [récupérer des données (comparatif)](docs/05-avance/recuperer-donnees.md) ·
  [sauvegarder et transférer](docs/05-avance/sauvegarde-transfert.md) ·
  [cybersécurité](docs/05-avance/cybersecurite.md)
- [Sécurité et bonnes pratiques](docs/06-securite-bonnes-pratiques.md)

### Exemples de programmes
Chaque exemple contient ses fichiers `.MPF`/`.SPF` et un README (but, insertion,
risques). Les exemples géométriques existent en **2D et en 3D** (`…_2D.MPF`,
`…_3D.MPF`), avec les axes de la machine de référence. Voir l'[index des exemples](exemples/README.md).

**Versions** : *tôle à plat* = 2D (`X`, `Y`, `Z`, tête verticale) ; *tête qui pivote en coupant* = 3D, 5 axes simultanés ; *tête qui pivote, tube qui tourne* = 3D, 6 axes avec le vireur `C1`. Programmes : `…_2D.MPF` et `…_3D.MPF`.

> **Limites actuelles** : aucun programme n'est testé en simulation ni sur machine. Les tubes
> sont **indexés** (`C1` tourné tête dégagée, entre deux découpes) : aucun exemple ne fait
> tourner `C1` pendant la coupe (6 axes), car la configuration TRUMPF de cette
> transformation n'est pas connue (⚠️).

| # | Exemple | Version 2D | Version 3D | Notions |
|---|---|---|---|---|
| 01 | [Contour simple](exemples/01-contour-simple/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | ordre d'un programme, hauteur `Z`, `G41`/`G42`, `RND` ; biseau : `X Y Z B C` dans chaque bloc, `C` qui tourne |
| 02 | [Grille de trous paramétrée](exemples/02-grille-trous-parametree/) | ✅ tôle à plat | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | `DEF`, contrôle des paramètres, double `FOR`, `PROC` ; 3D : trou calculé sur tube (`TROU_TUBE`) |
| 03 | [Log de fin de pièce](exemples/03-log-fin-de-piece/) | ✅ tôle à plat | — (non géométrique) | `LOG_PIECE.SPF`, `STOPRE`, date/heure, `WRITE` |
| 04 | [Sous-programme PROC](exemples/04-sous-programme-proc/) | ✅ tôle à plat | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | `PROC` à paramètres, `ATRANS`/`AROT` ; 3D : oblong calculé sur tube (`OBLONG_TUBE`) |
| 05 | [Action synchrone (principe puissance / vitesse)](exemples/05-action-synchrone-puissance/) | ✅ tôle à plat | — (non géométrique) | `WHENEVER … DO`, `$AC_VACTW` |
| 06 | [Lot de pièces](exemples/06-lot-de-pieces/) | ✅ tôle à plat | — (non géométrique) | boucle `FOR` sur le lot, `MOD`, arrêt de contrôle `M0`, limite de `GOTOS` |
| 07 | [Contrôles avant usinage](exemples/07-controles-avant-usinage/) | ✅ tôle à plat | — (non géométrique) | `$P_UIFRNUM`, `SETAL`, `ISVAR`, drapeau `OK` sans saut |
| 08 | [Paramètres lus dans un fichier](exemples/08-parametres-fichier/) | ✅ tôle à plat | — (non géométrique) | `ISFILE`, `READ`, `ISNUMBER`/`NUMBER`, contrôles imbriqués |
| 09 | [Choix de variante](exemples/09-choix-variante/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | `CASE … OF … DEFAULT`, étiquettes, découpe commune |
| 10 | [Arc dans l'espace](exemples/10-arc-espace/) | — | ✅ tête qui pivote en coupant (`ARC_ESPACE_3D`) | `CIP`, la tête pivote pendant l'arc (5 axes simultanés) |
| 11 | [Contour calculé](exemples/11-contour-calcule/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | ellipse par `COS`/`SIN` ; 3D : `X Y Z B C` calculés à chaque point |
| 12 | [Splines et hélice](exemples/12-splines-helice/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `CSPLINE`, `POLY` ; 3D : `BSPLINE` avec `B` qui varie, hélice `TURN` |
| 13 | [Déplacements relatifs](exemples/13-deplacements-relatifs/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | `X=IC(…)`, motif répété ; 3D : `IC()` sur les cotes, angles `B`/`C` en absolu, pivot aux angles |
| 14 | [Vitesse programmée](exemples/14-vitesse-programmee/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `OVR`, `ACC`, `JERKLIM`/`VELOLIM` ; 3D : pivots adoucis |
| 15 | [Transformation TRAORI (biseau)](exemples/15-transformation-traori/) | — | ✅ tête qui pivote en coupant | **seul exemple avec `TRAORI`** : pointe et orientation `A3`/`B3`/`C3` |
| 16 | [Relevé de données en temps réel](exemples/16-releve-temps-reel/) | ✅ tôle à plat | — (mesure, non géométrique) | `$AC_TIMER`, `$AC_MARKER`, `$AC_PARAM`, bilan après `STOPRE` |
| 17 | [Trous sur un cercle](exemples/17-trous-sur-cercle/) | ✅ tôle à plat | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | coordonnées polaires `G111`, `AP=`, `RP=` ; 3D : trous autour d'un tube |
| 18 | [Plan incliné](exemples/18-plan-incline/) | — | ✅ tête qui pivote en coupant, sur face inclinée (biseau) | repère incliné `AROTS` + biseau 5 axes |
| 19 | [Pièces symétriques](exemples/19-pieces-symetriques/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | `AMIRROR` ; 3D : biseau et symétrie (⚠️ angles de tête) |
| 20 | [Série avec `MCALL`](exemples/20-serie-mcall/) | ✅ tôle à plat | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | appel modal ; 3D : `MCALL` d'un trou sur tube |
| 21 | [Imbrication simple](exemples/21-imbrication/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | `TRANS` + `AROT RPL=` par pièce, tableaux `SET` |
| 22 | [Sortie de zone interdite](exemples/22-zone-interdite/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `G25`/`G26`, `WALIMON` |
| 23 | [Répétition de section](exemples/23-repetition-section/) | ✅ tôle à plat | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | `REPEAT` ; 3D : `CIP` autour du tube, `C1=IC(90)` |
| 24 | [Macros](exemples/24-macros/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `DEFINE … AS` : mots nommés, valeur calculée |
| 25 | [Laser sans cycles constructeur](exemples/25-laser-sans-cycles/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | principe `FCTDEF` + `SYNFCT` (sortie selon la vitesse), sans piloter la puissance réelle |
| 26 | [Correctif X selon `C1`](exemples/26-correctif-x-c1/) | ✅ tube indexé, tête verticale | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | macro calculée `DEFINE`, `$P_EP[C1]`, correctif en cosinus |
| 27 | [Zones de protection](exemples/27-zones-protection/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `CPROTDEF` … `EXECUTE`, `CPROT` |
| 28 | [Mesure par palpeur](exemples/28-mesure-palpeur/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | 3 mesures `MEAS`, `$AA_MW`, `$AC_MEA` ; angle et coin calculés, `TRANS` + `AROT` |
| 29 | [Tube : `C1` en axe de positionnement](exemples/29-tube-c1-positionnement/) | ✅ tube indexé, tête verticale | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | `POSA[C1]=ACP(…)`, `WAITP`, `FINEA`, `FA` |
| 30 | [Tolérances en 5 axes](exemples/30-tolerances-5-axes/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | petits blocs, `G642 COMPCAD`, `CTOL`/`OTOL`, `FIFOCTRL`, `STOLF` |
| 31 | [Dégagement rapide sur interruption](exemples/31-degagement-interruption/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `SETINT … LIFTFAST`, routine en `Z=IC(…)`, `CLRINT` |
| 32 | [Tôle posée de travers](exemples/32-tole-de-travers/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `ATAN2`, `ATRANS` + `AROT RPL=` |
| 33 | [Coins : arrêt précis ou contournage](exemples/33-coins-precis-contournage/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `G60` contre `G641 ADIS=`, `STOLF` + `G9` |
| 34 | [Programme prêt pour la reprise](exemples/34-programme-reprise/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | état complet par contour, `IPTRLOCK`, `DELAYFSTON` |

### Références
- [Aide-mémoire d'une page](references/aide-memoire.md) : les instructions les plus utiles, en une ligne chacune
- [Sources officielles et ressources liées](references/sources.md)
- [Glossaire](references/glossaire.md)

## Utiliser la documentation depuis une IA

Le [serveur MCP](mcp/README.md) permet à Claude, ou à un autre client compatible, de
chercher dans les fiches, de les citer avec leur statut et leur source, de lire les
exemples et de **repérer des pièges connus dans un programme**. Il est en lecture seule.

## À faire

- [ ] Publier le [serveur MCP](mcp/README.md) sur npm (puis retirer la mention « pas encore
  publié » de `mcp/README.md`).

Ce qui est confirmé ou non dans la documentation est suivi dans
[etat-des-verifications.md](etat-des-verifications.md).

## Structure du dépôt

```
sinumerik-trumpf-gcode/
├── docs/          index : docs/README.md
│   ├── 00-introduction/ … 02-sinumerik/   langage SINUMERIK, du simple à l'avancé
│   ├── 03-trumpf/
│   │   ├── decoupe/ soudage/ mesure/   chacun : 1-sources-publiques/ et 2-doc-machine/
│   │   ├── securite-laser.md
│   │   └── guide-extraction-doc-machine.md
│   ├── 04 … 06            Fanuc, sujets avancés, sécurité
│   └── parcours-5-axes.md ordre de lecture pour le 5 axes
├── exemples/      programmes complets et commentés (.MPF / .SPF)
├── references/    aide-mémoire, sources, glossaire
├── mcp/           serveur MCP : recherche, lecture, vérificateur de programmes
├── test-mcp/      tests automatiques (npm test) et essais avec des IA
├── package.json   paquet Node.js du serveur MCP
├── prive/         fiches personnelles (doc machine), exclu du dépôt
└── etat-des-verifications.md ce qui est confirmé ou non (points ⚠️)
```

## Contribuer

Les contributions sont les bienvenues, à condition de respecter ces règles :

1. **Exactitude avant tout** : pas d'instruction, de variable ou de paramètre
   inventé. En cas de doute, statut ⚠️ et ajout dans
   [état des vérifications](etat-des-verifications.md).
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

- **Code** (programmes `.MPF`/`.SPF`, extraits de code des fiches, serveur MCP) : [MIT](LICENSE)
- **Documentation** (textes, tableaux et schémas) : [CC BY 4.0](LICENSE-DOCS)

**Code, en bref (licence MIT)** : vous pouvez utiliser, copier, modifier, distribuer et
vendre ce code librement, à condition de conserver la mention de copyright et le texte de
la licence. Il est fourni sans aucune garantie, et l'auteur n'est pas responsable de son
utilisation.

*Résumé en français, à titre d'information : seul le texte anglais du fichier
[LICENSE](LICENSE) fait foi.*

SINUMERIK est une marque de Siemens AG. TRUMPF est une marque de TRUMPF SE + Co. KG. Fanuc est une marque de FANUC Corporation. Ces marques sont
citées uniquement à des fins d'identification.
