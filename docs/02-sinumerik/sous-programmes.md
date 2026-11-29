# Sous-programmes

[← Structures de contrôle](structures-controle.md) · Suivant : [Chaînes et fichiers →](chaines-fichiers.md)

> ⚠️ **Sécurité** : extraits **non testés sur machine**. Simulation, puis marche à vide.

Un sous-programme (`.SPF`) contient une séquence réutilisable : un contour, un
motif, un log. Voir aussi [Structure d'un programme](../00-introduction/structure-programme.md).

---

### Appel par nom (et répétition P)

- **Rôle** : exécuter un sous-programme, éventuellement **plusieurs fois de suite**.
- **Syntaxe** :
  ```gcode
  NOM_SP              ; appel simple
  NOM_SP P3           ; appel repete 3 fois
  ```
- **Paramètres** : `P` est le nombre de répétitions.
- **Exemple** :
  ```gcode
  N10 G0 X0 Y0
  N20 PAS_X P5          ; PAS_X.SPF decoupe un motif puis avance en G91
  ```
- **Où l'insérer** : dans le programme principal, à l'endroit où le motif doit
  être réalisé.
- **Pièges** :
  - Le sous-programme hérite des états modaux (`G90`/`G91`, plan, avance…), et ses
    propres modifications **restent actives au retour** (sauf avec `SAVE`, voir
    ci-dessous).
  - Ordre de recherche : répertoire du programme appelant, puis `SPF.DIR`,
    `CUS.DIR`, `CMA.DIR`, `CST.DIR`. Un sous-programme qui porte le même nom qu'un
    cycle constructeur peut **masquer** ce cycle, ou être masqué par lui. Choisir des
    noms distinctifs.
  - L'ancien format numéroté (`L123`) existe encore. Préférer les noms explicites.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.24.1 (généralités, noms, imbrication, chemin de recherche), §1.24.3.1 et §1.24.3.3 (`P`).

---

### PROC — Sous-programme avec paramètres

- **Rôle** : déclarer un sous-programme qui **reçoit des paramètres**, par valeur ou
  par référence.
- **Syntaxe** :
  ```gcode
  PROC NOM(type PARAM1, type PARAM2) [SAVE] [DISPLOF]
  PROC NOM(VAR type RESULTAT)        ; VAR = passage par reference
  ```
- **Paramètres** :

  | Élément | Signification |
  |---|---|
  | `type NOM` | Paramètre passé **par valeur** (copie) |
  | `VAR type NOM` | Paramètre passé **par référence** : le sous-programme peut le modifier |
  | `SAVE` | Restaure les fonctions G modales et le frame à la sortie |
  | `DISPLOF` | Masque les blocs du sous-programme dans l'affichage |

- **Exemple** :
  ```gcode
  ; RECTANGLE.SPF
  PROC RECTANGLE(REAL LARG, REAL HAUT) SAVE
  G91 G1 X=LARG F2000
  Y=HAUT
  X=-LARG
  Y=-HAUT
  RET                      ; G90 restaure grace a SAVE
  ```
  ```gcode
  ; appel depuis MAIN.MPF
  N20 G0 X10 Y10
  N30 RECTANGLE(80, 40)
  ```
- **Où l'insérer** : la ligne `PROC` est la **première ligne** du `.SPF`. L'appel se
  place dans le programme appelant.
- **Pièges** :
  - **`EXTERN NOM(REAL, REAL)` est obligatoire** dans le programme appelant, avant
    l'appel, quand le sous-programme se trouve dans le répertoire de la pièce ou dans
    `SPF.DIR`. Les cycles n'en ont pas besoin (*Notions complémentaires*, §1.24.3.2).
  - L'appel d'un sous-programme à paramètres doit être **seul dans son bloc** (§1.24.3.2).
  - **`SAVE` interrompt le contournage continu** au retour, et son effet sur les frames
    est réglé par paramètre machine (§1.24.2.4).
  - Un paramètre `VAR` doit recevoir une **variable** à l'appel, pas une constante.
  - Le nombre et le type des paramètres doivent correspondre exactement.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.24.2.2 à §1.24.2.4 (`PROC`, `VAR`, `SAVE`), §1.24.2.6 (`DISPLOF`), §1.24.3.2 (`EXTERN`).

---

### MCALL — Appel modal

- **Rôle** : appeler automatiquement un sous-programme **après chaque bloc de
  déplacement**, jusqu'à annulation.
- **Syntaxe** :
  ```gcode
  MCALL NOM_SP        ; active
  MCALL               ; desactive
  ```
- **Exemple** :
  ```gcode
  N10 MCALL PERCAGE         ; PERCAGE.SPF appele a chaque position
  N20 G0 X10 Y10
  N30 X30
  N40 X50
  N50 MCALL                 ; fin de l'appel modal
  ```
- **Où l'insérer** : avant une série de positions qui reçoivent toutes la même
  opération.
- **Pièges** : **oublier `MCALL` seul** pour l'annuler appelle le sous-programme sur
  tous les déplacements suivants.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.24.3.4 (`MCALL`).

---

### RET — Retour de sous-programme

- **Rôle** : terminer le sous-programme et revenir à l'appelant **sans émettre de
  fonction M** vers l'automate. Le contournage continu n'est donc pas interrompu.
- **Syntaxe** : `RET`
- **Exemple** : voir `RECTANGLE.SPF` ci-dessus.
- **Où l'insérer** : dernière ligne du `.SPF`, ou sortie anticipée dans un `IF`.
- **Pièges** : ⚠️ `RET` accepte aussi des arguments (retour vers un bloc ou une
  étiquette donnés). Usage avancé, à vérifier dans le manuel.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.24.2.8 à §1.24.2.10 (`M17`, `RET`).

---

### CALL / PCALL — Appels indirects

- **Rôle** : `CALL` appelle un sous-programme dont le **nom est dans une variable**
  chaîne. `PCALL` appelle un sous-programme en donnant son **chemin**.
- **Syntaxe** :
  ```gcode
  CALL nom_en_chaine
  PCALL chemin/NOM_SP(parametres)
  ```
- **Exemple** :
  ```gcode
  DEF STRING[32] NOM_SP = "CONTOUR_A"
  N10 CALL NOM_SP
  ```
- **Pièges** : ⚠️ la syntaxe exacte des chemins pour `PCALL` est à vérifier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ `CALL` / ⚠️ chemins `PCALL`.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.24.3.5 (`CALL`), §1.24.3.8 (`PCALL`).

---

### EXTCALL — Exécution depuis une mémoire externe

- **Rôle** : exécuter un sous-programme qui se trouve **hors de la mémoire CN**
  (disque de l'IHM, clé USB, lecteur réseau). La CN le lit au fur et à mesure.
  C'est utile pour les très gros programmes FAO.
- **Syntaxe** :
  ```gcode
  EXTCALL "chemin/NOM_SP"
  ```
- **Exemple** :
  ```gcode
  N10 EXTCALL "PIECE_3D_GROS.SPF"    ; chemin relatif au repertoire configure
  ```
- **Où l'insérer** : dans un programme principal court qui prépare la machine puis
  lance le gros programme.
- **Pièges** :
  - ⚠️ Le répertoire de recherche par défaut et les lecteurs autorisés dépendent de
    la configuration (paramètres machine, réglages IHM).
  - Les sauts en arrière dans un programme `EXTCALL` sont limités par la taille du
    tampon de rechargement.
  - Un débranchement de la clé ou une coupure réseau pendant l'exécution arrête la
    machine en plein contour.
- **Disponibilité** : Siemens standard (configuration requise).
- **Statut** : ✅ / ⚠️ chemins et configuration.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.24.3.10 (`EXTCALL`).

---

## Règle commune

**Profondeur d'imbrication** : 16 niveaux de programme (0 = programme principal, 1 à
15 = sous-programmes), plus 2 niveaux réservés aux interruptions. Un cycle Siemens
consomme lui-même 3 niveaux (*Notions complémentaires*, §1.24.1.3). Les cycles TRUMPF
en consomment aussi : ⚠️ nombre inconnu.

**Noms** : les deux premiers caractères sont des lettres, puis des lettres, chiffres ou
`_`, 31 caractères au plus. Si un `.MPF` et un `.SPF` portent le même nom, il faut
préciser le suffixe à l'appel (§1.24.1.2).
