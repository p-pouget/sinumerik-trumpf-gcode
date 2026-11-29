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
- **Exemple** : bloc de code commenté
- **Où l'insérer** : début de programme / avant le contour / après… avec un mini-programme
- **Pièges** : liste
- **Disponibilité** : Siemens standard / option sous licence / spécifique Trumpf / spécifique modèle
- **Statut** : ✅ vérifié dans la doc officielle | ⚠️ à vérifier sur machine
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
  **deux lettres**, 31 caractères au plus (règle Siemens) ; extension `.MPF` (programme principal) ou `.SPF` (sous-programme).
  Ex. : `MAIN.MPF`, `LOG_PIECE.SPF`.
- **Variables CN** : deux lettres (ou `_`) en tête, 31 caractères au plus, jamais une
  adresse CN (`I`, `J`, `R`, `T`, `X0`…) : `POS_X`, `COL`, `NB_PIECES`.
- **Références aux manuels** : citer la section, par exemple « *Notions de base*, §9.4 ».
  Les numéros renvoient aux éditions anglaises 03/2013 (voir `references/sources.md`).
- **Python** : modules `snake_case.py`, tests dans `outils/tests/test_*.py`.

## Code CN (exemples)

- Syntaxe SINUMERIK 840D sl : commentaires `;`, fichiers `.MPF`/`.SPF`.
- Commenter chaque bloc significatif ; en-tête avec but, auteur, date, prérequis
  (origine, outil/technologie, plan de travail).
- Chaque exemple : fichiers CN + `README.md` (but, où/comment l'insérer, risques,
  statut ✅/⚠️ des instructions utilisées).

## Code Python (outils/)

- Python ≥ 3.11, entièrement **typé** (annotations partout, compatible `mypy --strict`).
- **Testé avec pytest** ; chaque fonction publique a au moins un test.
- Docstrings en français.
- Pas de dépendance superflue ; dépendances déclarées dans `pyproject.toml`.

## Méthode de travail

1. Arborescence, README, CLAUDE.md, licences. ✅ fait. `LICENSE` = MIT (code,
   texte seul pour que GitHub la détecte), `LICENSE-DOCS` = CC BY 4.0 (documentation).
2. Remplir `docs/` dossier par dossier, dans l'ordre (00 → 06). ✅ fait (première
   version, à relire par l'utilisateur)
3. Exemples ✅ fait. Outils Python : 🚧 à faire. La liste et les priorités sont dans
   `outils/README.md`. Le format CSV écrit par
   `exemples/03-log-fin-de-piece/LOG_PIECE.SPF` est celui que lit le parseur Python.
   Dans les fichiers CN, éviter les sauts (`GOTOF`, `RET`) qui sortent d'un bloc
   `IF`/`FOR` : leur validité n'est pas confirmée.
4. Passe de vérification finale : liens internes, cohérence des fiches, liste ⚠️ à jour.

Les fichiers encore vides contiennent le bandeau `🚧 À rédiger`.
