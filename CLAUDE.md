# CLAUDE.md — règles du projet

Référentiel public, **en français**, du langage CN SINUMERIK (basé sur la doc 840D sl) et des cycles
Trumpf `TC_…`, contexte : une machine laser 5 axes TRUMPF (découpe 2D/3D,
soudage, mesure), dont le modèle n'est volontairement pas cité. Sert de référence personnelle et de démonstration professionnelle.

## Règles non négociables

1. **Exactitude avant tout.** N'invente aucune instruction, variable système,
   paramètre machine, argument de cycle ou valeur par défaut. En cas de doute :
   statut ⚠️ **et** une ligne dans `etat-des-verifications.md` (racine du dépôt).
2. **Statut sur chaque fiche** : `✅ vérifié dans la doc officielle` (avec source
   précise : manuel, chapitre, édition) ou `⚠️ à vérifier sur machine`. Jamais de ✅
   sans source.
3. **Pas de copie des manuels.** Les documentations Siemens et TRUMPF sont sous droit
   d'auteur : reformuler avec ses propres mots, ne pas reproduire de tableaux, de
   textes ni d'exemples, renvoyer à la source.
4. **Cycles Trumpf** : uniquement le **nom**, un **rôle résumé** avec nos mots et la
   **source**. Ne pas inventer ni lister leurs paramètres ; ne pas écrire d'appel de
   cycle TC_ avec des arguments supposés (utiliser un commentaire du type
   `; appel TC_… : paramètres selon la doc Trumpf de la machine`).
5. **Aucune donnée confidentielle** : pas de programmes clients réels, de tables de
   technologie, de numéros de série/machine, de paramètres machine (`$MN_`, `$MC_`,
   `$MA_` avec valeurs réelles), d'adresses IP, de noms de clients.
   **Anonymat de la machine** : ne jamais citer le modèle exact de la machine
   (désignation commerciale, numéro de modèle), sa date d'achat ni son site. Écrire
   « machine laser 5 axes TRUMPF ». Pour la FAO, écrire « FAO TRUMPF » (pas de nom de module TruTops qui trahirait la
   famille de machine).
6. **Sécurité** : tout exemple qui déplace des axes ou allume le laser commence par
   l'en-tête d'avertissement ci-dessous, dans le fichier CN **et** dans son README.
7. **Ne pas modifier** cette liste de règles sans demande explicite de l'utilisateur.

### En-tête de sécurité obligatoire (fichiers .MPF / .SPF)

```gcode
; ============================================================
; AVERTISSEMENT : programme d'exemple NON TESTE sur machine.
; A valider en simulation, puis a vide (laser eteint, avance
; reduite), par une personne habilitee, avant tout usage reel.
; ============================================================
```

(Sans accents dans les fichiers CN pour éviter les problèmes d'encodage sur la
commande.)

## État du projet et reprise du travail

**Projet terminé pour le moment (décembre 2026).** Reste à faire : la section « À faire » du
`README.md` (publication du serveur MCP sur npm, par l'utilisateur).

| Partie | État |
|---|---|
| `docs/` | 148 fiches dans 01 et 02, introduction, TRUMPF, Fanuc, sujets avancés, sécurité |
| `exemples/` | 34 exemples, 71 programmes ; aucun testé en simulation ni sur machine |
| `mcp/` | Serveur MCP, cinq outils, testé avec un client automatique et deux IA locales |
| `test-mcp/` | Tests automatiques (`npm test`), essais avec des IA, bilan des relectures |
| `etat-des-verifications.md` | Points ⚠️ à confirmer, par thème |

**Pour reprendre** :

1. Lire ce fichier, puis `README.md` et, pour le serveur, `mcp/README.md`.
2. `npm install` (une fois), puis `npm test` : tout doit passer **avant** de commencer.
3. Faire un récapitulatif court et attendre l'accord de l'utilisateur avant un gros chantier.
4. `npm test` de nouveau à la fin, puis la liste de contrôle en bas de ce fichier.

**Entretien courant** :

| Situation | À faire |
|---|---|
| Un point ⚠️ est confirmé | Statut ✅ avec la source, ou 🔧 avec le mois ; déplacer sa ligne dans « Confirmé » |
| Nouvelle fiche | Vérifier **d'abord** dans le manuel ; modèle ci-dessous ; l'ajouter au README de sa section et à `docs/README.md` |
| Nouvel exemple | Numéro suivant ; `_2D` et `_3D` ; README ; l'ajouter à `exemples/README.md` |
| Section de manuel citée | `python -I -X utf8 test-mcp/controle-sections.py` (demande les manuels en texte dans `manuel-siemens/`) |
| Nouvelle relecture indépendante | Ajouter un « 4.2 » dans `test-mcp/README.md`, sans modifier le 4.1 |
| Fausse alerte du vérificateur | Corriger la règle et ajouter un test qui ne doit pas la déclencher |
| Dépendances du serveur | `npm outdated`, mettre à jour, `npm test` |
| Publication sur npm (à faire plus tard) | Retirer « pas encore publié » de `mcp/README.md` et la ligne « À faire » du `README.md`. Changer `version` dans `package.json` ; l'utilisateur lance `npm publish` |

## Modèle de fiche

Chaque instruction documentée dans `docs/` suit ce modèle :

```markdown
### NOM_INSTRUCTION
- **Rôle** : une phrase
- **Syntaxe** : bloc de code
- **Paramètres** : tableau
- **Exemple 2D** (tôle à plat) : bloc de code commenté, qui pilote `Z` s'il déplace des axes
- **Exemple 3D** (la tête pivote en coupant) : bloc de code commenté, au même niveau que
  l'exemple 2D ; `B`/`C` changent pendant la coupe. Pas de `TRAORI`, sauf dans la fiche
  `TRAORI` elle-même. Pas de renvoi vers `exemples/`
- **Où l'insérer** : début de programme / avant le contour / après… avec un mini-programme
  (qui pilote `Z` s'il découpe)
- **Pièges** : liste (2D et 3D)
- **Disponibilité** : Siemens standard / option sous licence / spécifique Trumpf / spécifique modèle
- **Statut** : ✅ vérifié dans la doc officielle | ⚠️ à vérifier sur machine
  (+ 🔧 testé sur machine, avec le mois, quand l'utilisateur l'a confirmé)
- **Source** : lien ou référence du manuel
```

Pour les cycles Trumpf, la fiche est réduite : Rôle, Où l'insérer (en termes
généraux), Disponibilité, Statut, Source. Pas de section Paramètres inventée.

## Langue et style

- Tout en **français** (docs, commentaires CN, messages de commit).
- Termes techniques : la première occurrence est expliquée et ajoutée à
  `references/glossaire.md`.
- Organisation du plus simple au plus avancé ; liens relatifs entre fiches.

## Conventions de nommage

- **Dossiers et fichiers Markdown** : minuscules, kebab-case, sans accents ni
  espaces (`correction-saignee.md`). Préfixe numérique `NN-` pour imposer l'ordre
  (`02-sinumerik/`, `03-log-fin-de-piece/`).
- Chaque dossier de `docs/` et chaque exemple a un `README.md` (index / explication).
- **Programmes CN** : nom en MAJUSCULES, lettres/chiffres/underscore, commençant par
  **deux lettres**, 31 caractères au plus (règle Siemens). Dans `exemples/`, chaque
  programme principal se termine par **`_2D`** ou **`_3D`** ; les sous-programmes
  (`.SPF`) gardent un nom sans suffixe, car ils servent aux deux versions ; extension `.MPF` (programme principal) ou `.SPF` (sous-programme).
  Ex. : `MAIN_2D.MPF`, `LOG_PIECE.SPF`.
- **Variables CN** : deux lettres (ou `_`) en tête, 31 caractères au plus, jamais une
  adresse CN (`I`, `J`, `R`, `T`, `X0`…) ni une instruction (`ANG`, `THETA`) : `POS_X`, `COL`, `NB_PIECES`.
- **Références aux manuels** : citer la section, par exemple « *Notions de base*, §9.4 ».
  Les numéros renvoient aux éditions anglaises 03/2013 (voir `references/sources.md`).

## Code CN (exemples)

- Syntaxe SINUMERIK (telle que décrite dans la doc 840D sl) : commentaires `;`, fichiers `.MPF`/`.SPF`.
- Commenter chaque bloc significatif ; en-tête avec programme, but, prérequis
  (origine, outil/technologie, plan de travail), axes utilisés et, en 3D, un
  avertissement renforcé (risque de collision, tête qui pivote, vireur qui tourne).
- **Hauteur Z** : tout programme pilote Z explicitement (approche au-dessus du point de
  perçage, hauteur de coupe, dégagement entre deux contours et en fin de programme).
  La valeur de hauteur de coupe est une **valeur d'exemple**, déclarée en variable en
  tête de programme et signalée comme telle, **et** suivie d'une ligne
  `; >>> TRUMPF : regulation de hauteur, selon doc` : sur la machine, la hauteur de
  coupe vient de la régulation de hauteur et de la technologie (⚠️).
- **Format des lignes (comme un programme FAO), en 2D et en 3D** : dans les programmes
  et dans les exemples des fiches (Exemple 2D, Exemple 3D, Où l'insérer), **chaque bloc
  de déplacement donne tous les axes** : `X Y Z` en 2D, `X Y Z B C` en 3D (et `C1`
  quand le tube tourne), approche et dégagement compris. **Une ligne = un mouvement** : ne jamais fusionner une montée ou une
  descente en `Z` avec un déplacement en `X`/`Y` (pas de diagonale vers la tôle). Premier
  mouvement d'un programme, ou position inconnue (sous-programme) : **`G0 Z…` seul**, jamais
  `X=IC(0) Y=IC(0)` (après `G54` ou un frame, `IC(0)` peut parcourir le décalage, `SD42440`).
  Monter **avant** de poser un frame (`TRANS`, `AROT`, `ROTS`). Tête à remettre droite sur
  place : `G0 B… C…` seuls. Ce sont les seules exceptions, avec `ANG=` (une seule cote).
  **Biseau 3D** : incliner la tête laser éteint, garder `B`/`C` le long d'un côté, pivoter
  **sur place** dans l'angle. **Contrôle raté** : la découpe est dans la branche `ELSE`,
  jamais après un `SETAL` seul.
  Pour dégager en 3D : une ligne qui ne change que `Z` (angles répétés), puis une ligne
  qui remet la tête droite. Cotes à **3 décimales** (`X120.512`) quand ce sont des
  nombres.
  Angles : `B` et `C` seulement (jamais `A3`/`B3`/`C3`, sauf exemple 15 et fiche
  [Orientation de la tête](docs/02-sinumerik/orientation-tete.md)). Convention supposée,
  à signaler ⚠️ : `B` = inclinaison de la tête, `C` = direction vers laquelle elle
  penche. Les cotes sont celles du contour : dire que la FAO calcule les cotes réelles.
- **Avance `F`** : `F` est modal (*Notions de base* §7.1) : l'écrire une fois, ne le
  répéter que s'il change. Sur la machine, la vitesse vient de la technologie TRUMPF :
  `F` est une valeur d'exemple (`; avance : technologie TRUMPF, F d'exemple`).
- **`TRAORI`** : un seul exemple l'utilise, l'exemple 15
  (`exemples/15-transformation-traori/`). Les autres programmes n'en contiennent pas.
- Chaque exemple : fichiers CN + `README.md` (but, où/comment l'insérer, risques,
  statut ✅/⚠️ des instructions utilisées).

## Machine de référence : axes et priorité

- **Axes** (🔧 relevés sur la machine par l'utilisateur, décembre 2026) : `X`, `Y`, `Z`
  linéaires ; `B`, `C` rotatifs sur la tête (5 axes) ; `C1` rotatif du **vireur**
  (rotation de la pièce, par exemple un tube). Utiliser **ces noms** dans les exemples,
  jamais `A`, `A1` ou un nom générique. Courses, butées et rôle exact du vireur restent ⚠️.
- **Priorité au 5 axes** : l'utilisateur travaille surtout en 5 axes. Chaque exemple
  géométrique a une version **2D** et une version **3D**, dans le même dossier :
  `NOM_2D.MPF` et `NOM_3D.MPF`. Les exemples non géométriques (log, action synchrone)
  restent en un seul exemplaire.
- **Définitions (à respecter strictement)** :
  - **2D = tôle à plat** : `X`, `Y` **et `Z`** (approche, hauteur de coupe, dégagement),
    tête verticale, sans pivoter pendant la coupe.
  - **3D = 5 axes simultanés** : la tête (`B`, `C`) **pivote pendant la coupe**,
    l'orientation changeant d'un bloc à l'autre. **6 axes** quand le vireur `C1` tourne
    en même temps. La façon de programmer la tête (axes `B`/`C` directs, transformation
    `TRAORI`…) est un choix du programme, pas une partie de la définition : ne jamais
    supposer `TRAORI`.
  - Ne sont **pas** des versions 3D : le 3+2 (tête inclinée fixe, repère incliné), le
    tube par indexation (tête verticale, `C1` tourné entre deux découpes), le 3 axes
    (`X`, `Y`, `Z` sans pivoter). Ces techniques peuvent apparaître **à l'intérieur**
    d'un exemple ou d'une fiche (étape d'approche, comparaison), jamais comme sa
    version 3D.
- Les versions de chaque exemple figurent dans les index (colonnes « Version 2D » /
  « Version 3D ») et en tête de son README (ligne « Versions »), avec des termes
  simples : *tôle à plat* (2D), *tête qui pivote en coupant* (3D, 5 axes), *tête qui
  pivote, tube qui tourne* (3D, 6 axes avec `C1`).

## Organisation de la documentation

- `docs/README.md` : index de toute la documentation, à tenir à jour quand une fiche est
  ajoutée (et le README principal si c'est une section).
- `docs/00` à `docs/02` : langage SINUMERIK. **Tout le contenu vient de la documentation
  Siemens du 840D sl** (manuels cités dans `references/sources.md`) ; il vaut pour
  les autres SINUMERIK seulement dans la mesure où leur langage est le même. Une
  instruction Siemens standard (ex. `CIP`, `IC()`) se documente ici, même si elle sert
  surtout en 5 axes.
- `docs/03-trumpf/` : organisé **par procédé** (`decoupe/`, `soudage/`, `mesure/`), chacun
  en deux parties : `1-sources-publiques/` (fiches publiées, source publique citée) et
  `2-doc-machine/` (modèles vides + `espace-reserve.md`). Communs : `securite-laser.md`,
  `guide-extraction-doc-machine.md`. Voir la section « Partie TRUMPF » ci-dessous.
  La liste centrale des points ⚠️ est `etat-des-verifications.md`, à la racine du
  dépôt (regroupée par thème : « À confirmer » / « Confirmé »).
- `docs/parcours-5-axes.md` : ordre de lecture pour le 5 axes ; il **renvoie** aux
  fiches, il ne les remplace pas. Ne pas y présenter une instruction standard comme
  propre au 5 axes.
- Les exemples sont numérotés de 01 à 34, sans trou (index : `exemples/README.md`).

## Partie TRUMPF : sources publiques et doc machine privée (décembre 2026)

- **Partie 1 (`1-sources-publiques/`)** : seulement des sources publiques et officielles
  (pages TRUMPF, normes, presse technique), citées dans la fiche et dans
  `references/sources.md`. Ne citer **aucune page ni brochure qui nomme des modèles de
  machines 3D** (anonymat, règle 5) : préférer les pages générales sur les procédés.
- **Partie 2 (`2-doc-machine/`)** : le dépôt ne contient que des **modèles vides**, un
  exemple rempli **uniquement de valeurs fictives** (`XX_CYCLE_FICTIF`, `<PARAM_1>`), et une
  fiche `espace-reserve.md` qui dit à l'IA du MCP que ce contenu est confidentiel et absent.
  Les fiches remplies par un utilisateur avec la doc de sa machine vont dans
  `prive/03-trumpf/<procede>/` (exclu par le `.gitignore`) : ne jamais les lire pour les
  publier, ni les copier dans `docs/`.
- La règle 4 (cycles TC_ : nom, rôle, source, pas de paramètres inventés) s'applique
  toujours à la partie 1.

## Serveur MCP (`mcp/`, décembre 2026)

- JavaScript (modules ES, sans compilation), SDK officiel `@modelcontextprotocol/sdk`.
  Identifiants et commentaires en français. Lecture seule, sans accès réseau. Rien sur la
  sortie standard : elle est réservée au protocole.
- **Les métadonnées sont lues dans les fiches** (Rôle, Disponibilité, Statut, Source) : ne
  pas ajouter d'en-tête aux pages publiques. Garder ces champs tels quels, sinon la fiche
  n'est plus reconnue.
- **`npm test` après toute modification d'une fiche, d'un exemple ou du serveur.** Les tests
  passent aussi le vérificateur sur les 71 programmes et sur les extraits des fiches. Une
  alerte sur un extrait est à examiner pour de vrai : en décembre 2026, 6 diagonales
  réelles avaient été prises pour de fausses alertes.
- Une nouvelle règle du vérificateur (`mcp/src/verificateur.js`) renvoie vers une fiche
  existante et a un test qui la déclenche et un test qui ne doit pas la déclencher.
- **Diagonale en `G0`** : erreur probable seulement tête verticale (`B` à 0). Tête inclinée,
  l'approche dans l'axe de la buse change `X`, `Y` et `Z` ensemble : simple information. La
  règle « une ligne = un mouvement » vaut pour **nos exemples**, pas pour juger un
  programme FAO.
- Les remarques du vérificateur sont des **indications, pas des verdicts** : garder ce ton
  (« Erreur probable », « À regarder ») et le rappel envoyé à l'IA.
- **Essais avec de vraies IA** : `test-mcp/README.md` (protocole et résultats) et
  `test-mcp/essais-ia/`. Noter les échecs tels quels ; une question qui a servi à régler le serveur ne
  prouve plus rien : en ajouter de nouvelles.
- Le paquet publié est une liste fermée (`files` de `package.json`) : jamais `prive/`,
  `manuel-siemens/` ni `CLAUDE.md`. Contrôler avec `npm pack --dry-run`. C'est
  l'utilisateur qui publie sur npm.

## Outils du poste de travail

Si le fichier `CLAUDE-TOOLS.md` existe à la racine, le lire avant de lancer une
commande ou d'installer quoi que ce soit : il liste les outils déjà disponibles sur le
poste (Python, extraction PDF, qualité de code, Context7…) et leurs règles d'usage.
Ce fichier est **local** : il est exclu du dépôt par le `.gitignore` et peut être absent.

## Sources disponibles (décembre 2026)

- **Pas de documentation TRUMPF ni de matière de l'utilisateur** : l'utilisateur ne peut
  pas sortir de documentation TRUMPF (manuels, cycles `TC_…`, tables de technologie) ni
  de programmes de sa machine. Ne pas les lui demander.
- **Sources utilisables** : uniquement des sources **publiques et officielles** trouvées
  sur Internet : manuels Siemens (site Siemens), pages publiques de TRUMPF, normes.
  Jamais de copie non autorisée d'un manuel TRUMPF trouvée en ligne. Citer chaque source
  (titre, édition, lien) dans `references/sources.md` et dans la fiche.
- **Interface OPC UA de TRUMPF** : source officielle publique, le dépôt GitHub
  `TRUMPF-IoT/OpcUaMachineTools`. C'est une autre interface que le serveur OPC UA de Siemens :
  ne pas les confondre. Projet lié de l'utilisateur : `p-pouget/opc-ua-laser-monitoring`
  (un lien suffit, ne rien recopier ; testé au simulateur, pas sur une machine).
- Ce qu'on ne trouve pas dans une source publique reste ⚠️ (et une ligne dans
  `etat-des-verifications.md`) ; les essais que l'utilisateur fait lui-même sur la
  machine et confirme restent notés 🔧 avec le mois.

## Méthode et décisions prises

Ne pas revenir sur ces décisions sans demande de l'utilisateur.

- **Vérifier avant d'écrire** : toute fiche est vérifiée dans le manuel (section citée). Les
  manuels Siemens se rangent dans `manuel-siemens/` (exclu du dépôt) ; téléchargement :
  `references/sources.md`.
- **Source complète dans chaque fiche**, jamais « idem » : le serveur MCP renvoie les fiches
  une par une.
- **Exemples des fiches** : petits programmes complets, Exemple 2D et Exemple 3D au même niveau.
- **Programmes 3D** : biseau (tête inclinée par rapport au contour) ou tube (tête normale à
  la surface, `C1` indexé). Aucun exemple ne fait tourner `C1` pendant la coupe (6 axes) ni
  n'utilise `TRACYL` tant que la configuration TRUMPF n'est pas connue. Les exemples de
  logique ou de mesure (03, 05, 06, 07, 08, 16) n'ont qu'une version `_2D`.
- **Exactitude des exemples** : une relecture indépendante (décembre 2026, bilan dans
  `test-mcp/README.md`) a montré que les textes étaient justes mais pas tous les programmes.
  Vérifier les calculs numériquement, et relire le programme bloc par bloc, pas seulement
  `npm test`.
- **Sauts** : dans les fichiers CN, éviter `GOTOF` ou `RET` qui sortent d'un bloc `IF`/`FOR`,
  leur validité n'est pas confirmée.
- **Laissées ⚠️ volontairement** : Run MyScreens, Run MyHMI et SINUMERIK Edge (pas de manuel
  lisible en accès libre) ; gaz, perçage, capteur de hauteur et table de technologie TRUMPF
  (pas de source publique), avec renvoi vers la doc machine.
- **Abandonnés, ne pas les reproposer** : recul à l'approche, ordre de découpe, micro-attaches
  (au-delà du cycle déjà cité), joints de soudage, « Notions de découpe laser », « Lire un
  programme FAO », fiche `INTERSEC`, fiche « Perçage » séparée, liste « Limites connues »,
  feuille de route séparée, SinuTrain et GitHub Actions pour les tests.
- **README principal** : court (but, sommaire vers les index, statuts), avertissements complets
  **en bas** avec un renvoi en haut. Ne pas y remettre la liste des fiches ni des exemples.
- **Périmètre** : les **machines laser** (découpe, soudage, mesure), pas seulement la découpe.
  Un nouveau procédé s'ajoute dans `docs/03-trumpf/<procede>/`, sur le même modèle en deux
  parties ; ne pas l'annoncer avant qu'il existe.
- **Rôle de l'IA** : un **assistant** de programmation, le programmeur garde la main. Ne pas
  annoncer d'outils qui n'existent pas. Les cycles `TC_` sont « nommés », pas « documentés ».
- **Licences** : `LICENSE` = MIT (programmes, extraits de code, serveur MCP ; texte seul, pour
  que GitHub la détecte), `LICENSE-DOCS` = CC BY 4.0 (textes, tableaux, schémas). Les fiches
  de `prive/` ne sont couvertes par aucune des deux.
- **Git et publication** : c'est l'utilisateur qui gère les commits, GitHub et npm.

## Cohérence 2D / 3D et contrôle avant de dire « fini »

Ces règles existent parce qu'une définition floue de la 3D et des bilans trop optimistes
ont déjà obligé à refaire tous les exemples et toute la doc (décembre 2026).

- **Une seule définition** de 2D et de 3D, celle de la section « Machine de référence »
  ci-dessus. Elle s'applique aux exemples, aux fiches (Exemple 2D / Exemple 3D), aux README, au
  parcours 5 axes et au glossaire. Le 3+2 seul et le tube indexé
  seul ne sont jamais présentés comme « la 3D ».
- **`Z` partout** : tout programme CN **et** tout mini-programme de la doc qui montre un
  allumage laser monte en `Z` avant de se déplacer, descend à la hauteur de coupe (valeur
  d'exemple + ligne `>>> TRUMPF : regulation de hauteur`) et remonte après.
- **Exemple 2D / Exemple 3D des fiches** : deux exemples de même niveau ; le 3D fait
  pivoter la tête pendant la coupe. **Ne pas mettre `TRAORI`** (ni `A3`/`B3`/`C3`) dans
  un exemple, sauf dans la fiche de l'instruction concernée ; ne jamais supposer qu'une
  instruction est « utile partout » en 3D. Ce que le manuel ne dit pas reste ⚠️.
- **Changer une définition ou une convention** = chercher dans **tout** le dépôt
  (`rg`) les anciennes formulations et les corriger dans le même passage : exemples,
  fiches, README, `parcours-5-axes.md`, glossaire, aide-mémoire.
- **Citer une section** seulement après avoir vérifié qu'elle parle bien de
  l'instruction citée, et dans quel manuel (*Notions de base* ou *Notions
  complémentaires* : les numéros se recoupent).
- **Avant d'annoncer une tâche terminée** :
  1. compter ce qui est fait par rapport à ce qui était demandé (par exemple « 15 fiches
     sur 96 ») et le dire tel quel dans le bilan ; une tâche partielle reste dans
     la section « À faire » du `README.md` (🚧, avec ce qui manque), seule une tâche finie en sort ;
  2. lancer **`npm test`** (`test-mcp/automatiques/depot.test.js` pour la doc et les exemples). Il contrôle
     les liens internes, les champs des fiches (Exemple 2D, Exemple 3D, Où l'insérer, Source),
     l'en-tête de sécurité, l'ASCII, le nommage, le format FAO, les blocs `IF`/`FOR`,
     `TRAORI`, les arguments des `EXTERN`, les `G0` en diagonale, l'anonymat de la machine et
     les index. **Il ne contrôle pas** : l'exactitude technique, les sections de manuel citées,
     ni, en `G91`, qu'un axe immobile vaut bien `0` (jamais une cote absolue recopiée) ;
  2 bis. après toute **conversion automatique** (script qui réécrit des blocs), relire le
     résultat : un script peut abîmer un `MSG(...)`, prendre `C1` pour l'axe `C`, ou
     recopier une cote absolue dans un bloc `G91` (erreurs déjà commises, décembre 2026) ;
  3. relire le **contenu** (pas seulement les liens) des README touchés, dont celui de
     la racine, des index (`docs/README.md`, `exemples/README.md`) et de
     `parcours-5-axes.md` ;
  4. ajouter à `etat-des-verifications.md` chaque nouveau ⚠️, dans le bon thème.
