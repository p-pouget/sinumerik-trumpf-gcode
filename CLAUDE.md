# CLAUDE.md — règles du projet

Référentiel public, **en français**, du langage CN SINUMERIK 840D sl et des cycles
Trumpf `TC_…`, contexte : une machine laser 5 axes TRUMPF (découpe 2D/3D et
soudage), dont le modèle n'est volontairement pas cité. Sert de référence personnelle et de démonstration professionnelle.

## Règles non négociables

1. **Exactitude avant tout.** N'invente aucune instruction, variable système,
   paramètre machine, argument de cycle ou valeur par défaut. En cas de doute :
   statut ⚠️ **et** une ligne dans `docs/03-trumpf/a-verifier.md`.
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

- Tout en **français** (docs, commentaires CN, docstrings, messages de commit).
  Les identifiants Python peuvent rester en anglais ou en français, mais un seul
  choix par module.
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
  adresse CN (`I`, `J`, `R`, `T`, `X0`…) : `POS_X`, `COL`, `NB_PIECES`.
- **Références aux manuels** : citer la section, par exemple « *Notions de base*, §9.4 ».
  Les numéros renvoient aux éditions anglaises 03/2013 (voir `references/sources.md`).
- **Python** : modules `snake_case.py`, tests dans `outils/tests/test_*.py`.

## Code CN (exemples)

- Syntaxe SINUMERIK 840D sl : commentaires `;`, fichiers `.MPF`/`.SPF`.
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
  quand le tube tourne), approche et dégagement compris ; pas de `G0 Z…` ni de
  `G0 B0 C0` seuls. **Une ligne = un mouvement** : ne jamais fusionner une montée ou une
  descente en `Z` avec un déplacement en `X`/`Y` (pas de diagonale vers la tôle). Premier
  mouvement d'un programme : monter sur place (`G0 X=IC(0) Y=IC(0) Z…`, et
  `B=IC(0) C=IC(0)` en 3D). Position inconnue (début de sous-programme) : `IC(0)`.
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

## Code Python (outils/)

- Python ≥ 3.11, entièrement **typé** (annotations partout, compatible `mypy --strict`).
- **Testé avec pytest** ; chaque fonction publique a au moins un test.
- Docstrings en français.
- Pas de dépendance superflue ; dépendances déclarées dans `pyproject.toml`.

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

- `docs/README.md` : index de toute la documentation, à tenir à jour avec le README
  principal quand une fiche ou une section est ajoutée.
- `docs/00` à `docs/02` : langage SINUMERIK, valable pour toute 840D sl. Une
  instruction Siemens standard (ex. `CIP`, `IC()`) se documente ici, même si elle sert
  surtout en 5 axes.
- `docs/03-trumpf/` : organisé **par procédé**, un sous-dossier chacun avec son
  `README.md` : `decoupe/` (seul procédé traité pour l'instant), `soudage/`, `mesure/`.
  La liste centrale `a-verifier.md` reste à la racine de `03-trumpf/`.
- `docs/parcours-5-axes.md` : ordre de lecture pour le 5 axes ; il **renvoie** aux
  fiches, il ne les remplace pas. Ne pas y présenter une instruction standard comme
  propre au 5 axes.
- Les exemples sont numérotés selon `feuille-de-route.md` (les numéros manquants sont
  prévus, pas oubliés).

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
- Ce qu'on ne trouve pas dans une source publique reste ⚠️ (et une ligne dans
  `docs/03-trumpf/a-verifier.md`) ; les essais que l'utilisateur fait lui-même sur la
  machine et confirme restent notés 🔧 avec le mois.

## Méthode de travail

1. Arborescence, README, CLAUDE.md, licences. ✅ fait. `LICENSE` = MIT (code,
   texte seul pour que GitHub la détecte), `LICENSE-DOCS` = CC BY 4.0 (documentation).
2. Remplir `docs/` dossier par dossier, dans l'ordre (00 → 06). ✅ fait (première
   version, à relire par l'utilisateur)
3. Exemples ✅ : 01–05, 10, 11, 13, 15, 17–20, 23, 26 (26 ajouté en décembre 2026), refondus en décembre 2026 selon les
   définitions ci-dessus (2D avec `Z` ; 3D = 5 axes simultanés, au format FAO `X Y Z B C`
   sans `TRAORI`, sauf l'exemple 15 : biseau pour 01, 11, 13, 15, 18, 19 ; tube, tête
   normale à la surface, pour 02, 04, 17, 20, 23 avec `C1` indexé). Aucun exemple ne fait tourner `C1` pendant la coupe (6 axes) tant que la
   configuration TRUMPF n'est pas connue. `TRACYL` non utilisé tant que sa présence
   n'est pas confirmée. Non testés en simulation. Les
   suivants sont listés dans `feuille-de-route.md`. Outils Python : 🚧 à faire. La liste et les priorités sont dans
   `outils/README.md`. Le format CSV écrit par
   `exemples/03-log-fin-de-piece/LOG_PIECE.SPF` est celui que lit le parseur Python.
   Dans les fichiers CN, éviter les sauts (`GOTOF`, `RET`) qui sortent d'un bloc
   `IF`/`FOR` : leur validité n'est pas confirmée.
4. Passe de vérification finale : liens internes, cohérence des fiches, liste ⚠️ à jour.
5. Toute nouvelle fiche est **vérifiée dans le manuel avant d'être écrite** (section citée).
   Ce qui n'est pas dans le manuel reste ⚠️. Le reste à faire est dans `feuille-de-route.md`,
   qui ne liste **que ce qui reste à faire** : une tâche finie en sort (elle est alors
   visible dans les index `docs/README.md` et `exemples/README.md`).
   Les manuels Siemens se rangent dans `manuel-siemens/` à la racine (exclu du dépôt) ;
   la procédure de téléchargement est dans `references/sources.md`.
6. Fiches des sections 01 et 02 : **Exemple 2D** et **Exemple 3D** au même niveau
   (décembre 2026), à la place de l'ancien champ « En 3D », supprimé. `TRAORI` n'apparaît
   dans les exemples que dans sa fiche ([Orientation de la tête](docs/02-sinumerik/orientation-tete.md)).
7. **Chantier de décembre 2026** ✅ : fiches D1–D5 (*Description fonctionnelle* Siemens :
   *Fonctions de base* 06/2019, *Actions synchrones* 01/2015) et M1–M18 (manuels
   03/2013) faites, doc vérifiée (README, index, CLAUDE.md). **Étape suivante : les
   exemples** prévus dans `feuille-de-route.md`. Format des exemples des fiches : on garde les petits programmes complets
   (décision de l'utilisateur, décembre 2026).

## Cohérence 2D / 3D et contrôle avant de dire « fini »

Ces règles existent parce qu'une définition floue de la 3D et des bilans trop optimistes
ont déjà obligé à refaire tous les exemples et toute la doc (décembre 2026).

- **Une seule définition** de 2D et de 3D, celle de la section « Machine de référence »
  ci-dessus. Elle s'applique aux exemples, aux fiches (Exemple 2D / Exemple 3D), aux README, au
  parcours 5 axes, au glossaire et à la feuille de route. Le 3+2 seul et le tube indexé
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
  fiches, README, `parcours-5-axes.md`, glossaire, aide-mémoire, feuille de route.
- **Citer une section** seulement après avoir vérifié qu'elle parle bien de
  l'instruction citée, et dans quel manuel (*Notions de base* ou *Notions
  complémentaires* : les numéros se recoupent).
- **Avant d'annoncer une tâche terminée** :
  1. compter ce qui est fait par rapport à ce qui était demandé (par exemple « 15 fiches
     sur 96 ») et le dire tel quel dans le bilan ; une tâche partielle reste dans
     `feuille-de-route.md` (🚧, avec ce qui manque), seule une tâche finie en sort ;
  2. lancer les contrôles automatiques : ASCII et en-tête de sécurité des fichiers CN,
     `IF`/`ENDIF` et `FOR`/`ENDFOR` équilibrés, `TRAORI`/`TRAFOOF` appariés, arguments
     conformes aux `EXTERN`, chaque `_2D.MPF` pilote `Z`, chaque `_3D.MPF` fait pivoter
     `B`/`C` pendant une coupe, `TRAORI` seulement dans l'exemple 15, chaque fiche des
     sections 01 et 02 a un Exemple 2D et un Exemple 3D, chaque bloc de déplacement d'un
     Exemple 3D donne `X Y Z B C`, aucun `TRAORI` dans les exemples des fiches hors de
     sa fiche, **aucun `G0` qui change `Z` en même temps que `X`/`Y`** (pas de descente
     ou de montée en diagonale ; en coupe 3D, `Z` peut changer avec `X`/`Y`), **en `G91`
     un axe immobile vaut `0`** (jamais une cote absolue recopiée), aucun lien interne
     cassé ;
  2 bis. après toute **conversion automatique** (script qui réécrit des blocs), relire le
     résultat : un script peut abîmer un `MSG(...)`, prendre `C1` pour l'axe `C`, ou
     recopier une cote absolue dans un bloc `G91` (erreurs déjà commises, décembre 2026) ;
  3. relire le **contenu** (pas seulement les liens) des README touchés, dont celui de
     la racine, des index (`docs/README.md`, `exemples/README.md`) et de
     `parcours-5-axes.md` ;
  4. ajouter à `docs/03-trumpf/a-verifier.md` chaque nouveau ⚠️.

Les fichiers encore vides contiennent le bandeau `🚧 À rédiger`.
