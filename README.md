# SINUMERIK & Trumpf — référentiel G-code en français

> [!NOTE]
> 🚧 **Projet en cours de construction et de vérification.**
> La documentation et les exemples sont rédigés, mais leur vérification est en cours :
> confrontation aux manuels officiels, tests en simulation, puis validation sur
> machine. Les éléments non confirmés sont signalés ⚠️ et regroupés dans
> [la liste des points à vérifier](docs/03-trumpf/a-verifier.md). Le reste à faire est
> dans la [feuille de route](feuille-de-route.md).

Référentiel public et commenté du langage CN **Siemens SINUMERIK 840D sl** et des
surcouches **Trumpf** (cycles `TC_…`) utilisées sur les machines laser, avec un
objectif concret : savoir **à quoi sert** chaque instruction, **comment l'écrire**
et **où l'insérer** dans un programme.

Le contexte de travail est une **machine laser 5 axes TRUMPF** (découpe 2D/3D
et soudage) pilotée par une SINUMERIK 840D sl, mais l'essentiel du
contenu Siemens s'applique à toute machine sous 840D sl.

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

Et une disponibilité : *Siemens standard*, *option sous licence*, *spécifique Trumpf*
ou *spécifique modèle*.

## Sommaire

Organisé du plus simple au plus avancé.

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

### 02 — Langage SINUMERIK
- [Arcs avancés — CR=, AR=, CIP, CT, coordonnées polaires](docs/02-sinumerik/arcs-avances.md)
- [Origines et frames — G54…G599, G500, G53, TRANS, ROT, SCALE, MIRROR](docs/02-sinumerik/origines-frames.md)
- [Correction de saignée — G40/G41/G42, G450/G451](docs/02-sinumerik/correction-saignee.md)
- [Éléments de contour — CHF, CHR, RND, RNDM, ANG](docs/02-sinumerik/elements-contour.md)
- [Conduite de trajectoire et vitesse — G60, G9, G64, G641/G642/G645, ACC, FFWON, COMPCAD, G4](docs/02-sinumerik/trajectoire-vitesse.md)
- [Variables utilisateur — R, DEF, tableaux, fonctions mathématiques](docs/02-sinumerik/variables.md)
- [Structures de contrôle — IF, FOR, WHILE, REPEAT, LOOP, CASE, GOTOF/GOTOB](docs/02-sinumerik/structures-controle.md)
- [Sous-programmes — appel par nom, PROC, MCALL, RET, EXTCALL](docs/02-sinumerik/sous-programmes.md)
- [Chaînes et fichiers — <<, SPRINT, SUBSTR, WRITE, READ, ISFILE, DELETE, EXECSTRING](docs/02-sinumerik/chaines-fichiers.md)
- [Variables système — $AA_IM, $AA_IW, $AC_…, $A_YEAR…, STOPRE](docs/02-sinumerik/variables-systeme.md)
- [Actions synchrones — WHEN/WHENEVER … DO, ID=, $A_OUT](docs/02-sinumerik/actions-synchrones.md)
- [Interruptions — SETINT](docs/02-sinumerik/interruptions.md)
- [5 axes — TRAORI/TRAFOOF, A3/B3/C3, ORIWKS/ORIMKS, CYCLE800](docs/02-sinumerik/5-axes.md)

### 03 — Surcouches Trumpf
- [Cycles TC_ 2D et tubes](docs/03-trumpf/cycles-tc-2d.md)
- [Spécificités d'une machine laser 5 axes (3D, FAO TRUMPF)](docs/03-trumpf/specificites-5-axes.md)
- [⚠️ Liste des points à vérifier sur machine](docs/03-trumpf/a-verifier.md)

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
risques). Voir l'[index des exemples](exemples/README.md).

| # | Exemple | Notions |
|---|---|---|
| 01 | [Contour simple](exemples/01-contour-simple/) | ordre d'un programme, `G41`/`G42`, cercle complet, `RND` |
| 02 | [Grille de trous paramétrée](exemples/02-grille-trous-parametree/) | `DEF`, contrôle des paramètres, double `FOR`, `PROC` |
| 03 | [Log de fin de pièce](exemples/03-log-fin-de-piece/) | `LOG_PIECE.SPF`, `STOPRE`, date/heure, `WRITE` |
| 04 | [Sous-programme PROC](exemples/04-sous-programme-proc/) | `PROC` à paramètres, `ATRANS`/`AROT` |
| 05 | [Action synchrone (principe puissance / vitesse)](exemples/05-action-synchrone-puissance/) | `WHENEVER … DO`, `$AC_VACTW` |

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
├── docs/          documentation, du plus simple au plus avancé
├── exemples/      programmes complets et commentés (.MPF / .SPF)
├── outils/        outils Python + tests (à faire)
├── feuille-de-route.md   reste à faire
└── references/    sources et glossaire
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

SINUMERIK est une marque de Siemens AG. TRUMPF, TruLaser et TruTops sont des marques
de TRUMPF SE + Co. KG. Fanuc est une marque de FANUC Corporation. Ces marques sont
citées uniquement à des fins d'identification.
