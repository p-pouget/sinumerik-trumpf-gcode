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
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; PAS_X.SPF - appele au-dessus du depart, laser eteint
  N10 G0 X=IC(0) Y=IC(0) Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N20 G1 X=IC(20) Y=IC(0) Z1.000 F2000   ; motif
  ; extinction laser : cycle TC_, selon doc Trumpf
  N30 G0 X=IC(0) Y=IC(0) Z20.000   ; degagement
  N40 G0 X=IC(10) Y=IC(0) Z20.000   ; vers le motif suivant
  N50 RET
  ; programme principal
  N10 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 PAS_X P5                ; motif refait 5 fois
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; BISEAU_X.SPF - appele au-dessus du depart, laser eteint
  N10 G0 X=IC(0) Y=IC(0) Z1.000 B0.000 C0.000    ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N20 G1 X=IC(20) Y=IC(0) Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N30 G0 X=IC(0) Y=IC(0) Z20.000 B20.000 C0.000   ; degagement
  N40 G0 X=IC(0) Y=IC(0) Z20.000 B0.000 C0.000    ; tete verticale
  N50 G0 X=IC(10) Y=IC(0) Z20.000 B0.000 C0.000   ; vers le motif suivant
  N60 RET
  ; programme principal
  N5 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000      ; approche (valeurs d'exemple)
  N30 BISEAU_X P5             ; motif refait 5 fois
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
  - ⚠️ En 3D, un sous-programme hérite de l'état de l'appelant ; que la transformation 5
    axes active en fasse partie n'est pas décrit dans les sections lues : à vérifier en
    simulation.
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

- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; RECTANGLE.SPF - appele au-dessus du coin, laser eteint
  PROC RECTANGLE(REAL LARG, REAL HAUT) SAVE
  G0 X=IC(0) Y=IC(0) Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  G91 G1 X=LARG Y0 Z0 F2000   ; en G91 : 0 = l'axe ne bouge pas
  X0 Y=HAUT Z0
  X=-LARG Y0 Z0
  X0 Y=-HAUT Z0
  ; extinction laser : cycle TC_, selon doc Trumpf
  G0 X0 Y0 Z19                ; encore en G91 : remonte de 19 mm -> Z = 20
  RET                         ; G90 restaure grace a SAVE
  ; programme principal
  EXTERN RECTANGLE(REAL, REAL)
  N10 G0 X=IC(0) Y=IC(0) Z20.000   ; monter sur place, hauteur de securite (valeur d'exemple)
  N20 G0 X10.000 Y10.000 Z20.000
  N30 RECTANGLE(80, 40)
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; COTE_BISEAU.SPF - appele au-dessus du depart, laser eteint, tete verticale
  PROC COTE_BISEAU(REAL LONG, REAL ANG) SAVE
  G0 X=IC(0) Y=IC(0) Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  G1 X=IC(LONG) Y=IC(0) Z1.000 B=ANG C0.000 F2000 ; la tete pivote en coupant jusqu'a ANG
  ; extinction laser : cycle TC_, selon doc Trumpf
  G0 X=IC(0) Y=IC(0) Z20.000 B=ANG C0.000         ; degagement
  G0 X=IC(0) Y=IC(0) Z20.000 B0.000 C0.000        ; rendre la main tete verticale
  RET
  ; programme principal
  EXTERN COTE_BISEAU(REAL, REAL)
  N5 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N10 G0 X10.000 Y10.000 Z20.000 B0.000 C0.000    ; approche (valeurs d'exemple)
  N30 COTE_BISEAU(80, 20)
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
  - En 3D, écrire dans l'en-tête du sous-programme dans quel état il doit être appelé
    (hauteur, position de la tête) et dans quel état il rend la main (dégagé, tête
    verticale).
  - ⚠️ Effet de `SAVE` sur l'état d'une transformation 5 axes non décrit (§1.24.2.4 ne
    parle que des fonctions G et des frames).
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
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; TROU.SPF - appele au-dessus du centre du trou, laser eteint
  N10 G0 X=IC(3) Y=IC(0) Z=IC(0)   ; bord du trou (rayon 3)
  N20 G0 X=IC(0) Y=IC(0) Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N30 G2 X=IC(0) Y=IC(0) Z1.000 I-3 J0 F1500   ; cercle complet
  ; extinction laser : cycle TC_, selon doc Trumpf
  N40 G0 X=IC(0) Y=IC(0) Z20.000   ; degagement
  N50 G0 X=IC(-3) Y=IC(0) Z20.000   ; retour au centre
  N60 RET
  ; programme principal
  N10 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 MCALL TROU              ; TROU.SPF appele apres chaque position
  N30 G0 X10.000 Y10.000 Z20.000
  N40 X30.000 Y10.000 Z20.000
  N50 X50.000 Y10.000 Z20.000
  N60 MCALL                   ; fin de l'appel modal
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; TROU_BISEAU.SPF - appele au-dessus du centre du trou, laser eteint
  N10 G0 X=IC(3) Y=IC(0) Z20.000 B0.000 C0.000    ; bord du trou (rayon 3)
  N20 G0 X=IC(0) Y=IC(0) Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N30 G2 X=IC(-6) Y=IC(0) Z1.000 B10.000 C0.000 I-3 J0 F1500   ; demi-cercle, la tete pivote
  N40 G2 X=IC(6) Y=IC(0) Z1.000 B0.000 C0.000 I3 J0            ; second demi-cercle, la tete revient
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X=IC(0) Y=IC(0) Z20.000 B0.000 C0.000    ; degagement
  N60 G0 X=IC(-3) Y=IC(0) Z20.000 B0.000 C0.000   ; retour au centre
  N70 RET
  ; programme principal
  N5 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y10.000 Z20.000 B0.000 C0.000     ; approche (valeurs d'exemple)
  N20 MCALL TROU_BISEAU       ; appele apres chaque position
  N30 G0 X10.000 Y10.000 Z20.000 B0.000 C0.000
  N40 G0 X30.000 Y10.000 Z20.000 B0.000 C0.000
  N50 G0 X50.000 Y10.000 Z20.000 B0.000 C0.000
  N60 MCALL                   ; fin de l'appel modal
  ```
- **Où l'insérer** : avant une série de positions qui reçoivent toutes la même
  opération.
- **Pièges** :
  - **oublier `MCALL` seul** pour l'annuler appelle le sous-programme sur
  tous les déplacements suivants.
  - L'appel suit chaque bloc qui contient un déplacement sur trajectoire (*Notions
    complémentaires*, §1.24.3.4). ⚠️ En 3D, un bloc qui ne tourne que `C1` ou la tête ne
    déclenche sans doute pas l'appel : à confirmer.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.24.3.4 (`MCALL`).

---

### RET — Retour de sous-programme

- **Rôle** : terminer le sous-programme et revenir à l'appelant **sans émettre de
  fonction M** vers l'automate. Le contournage continu n'est donc pas interrompu.
- **Syntaxe** : `RET`
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; COUPE_A.SPF - appele au-dessus du depart, laser eteint
  N10 G0 X=IC(0) Y=IC(0) Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N20 G1 X=IC(50) Y=IC(0) Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N30 G0 X=IC(0) Y=IC(0) Z20.000   ; degagement
  N40 RET                     ; retour au programme appelant
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; COUPE_B.SPF - appele au-dessus du depart, laser eteint
  N10 G0 X=IC(0) Y=IC(0) Z1.000 B0.000 C0.000    ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N20 G1 X=IC(50) Y=IC(0) Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N30 G0 X=IC(0) Y=IC(0) Z20.000 B20.000 C0.000   ; degagement
  N40 G0 X=IC(0) Y=IC(0) Z20.000 B0.000 C0.000    ; tete verticale
  N50 RET                     ; retour au programme appelant
  ```
- **Où l'insérer** : dernière ligne du `.SPF`, ou sortie anticipée dans un `IF`.
- **Pièges** :
  - ⚠️ `RET` accepte aussi des arguments (retour vers un bloc ou une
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
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; CONTOUR_A.SPF - appele au-dessus du depart, laser eteint
  N10 G0 X=IC(0) Y=IC(0) Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N20 G1 X=IC(50) Y=IC(0) Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N30 G0 X=IC(0) Y=IC(0) Z20.000   ; degagement
  N40 RET
  ; programme principal
  DEF STRING[32] NOM_SP = "CONTOUR_A"
  N10 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 CALL NOM_SP             ; appelle CONTOUR_A
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; BISEAU_A.SPF - appele au-dessus du depart, laser eteint
  N10 G0 X=IC(0) Y=IC(0) Z1.000 B0.000 C0.000    ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N20 G1 X=IC(50) Y=IC(0) Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N30 G0 X=IC(0) Y=IC(0) Z20.000 B20.000 C0.000   ; degagement
  N40 G0 X=IC(0) Y=IC(0) Z20.000 B0.000 C0.000    ; tete verticale
  N50 RET
  ; programme principal
  DEF STRING[32] NOM_SP = "BISEAU_A"
  N5 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000      ; approche (valeurs d'exemple)
  N30 CALL NOM_SP             ; appelle BISEAU_A
  ```
- **Pièges** :
  - ⚠️ la syntaxe exacte des chemins pour `PCALL` est à vérifier.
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
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G17 G90 G71
  N20 G54
  N30 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N40 EXTCALL "PIECE_GROS.SPF"   ; programme FAO long, chemin relatif au repertoire configure
  N50 G0 X=IC(0) Y=IC(0) Z20.000   ; degagement
  N60 M30
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G17 G90 G71
  N20 G54
  N25 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N30 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000      ; approche (valeurs d'exemple)
  N40 EXTCALL "PIECE_3D_GROS.SPF"   ; programme FAO 5 axes long
  N50 G0 X0.000 Y0.000 Z50.000 B0.000 C0.000      ; degagement, tete verticale
  N60 M30
  ; extrait de PIECE_3D_GROS.SPF (valeurs d'exemple) :
  N1000 G1 X10.200 Y5.100 Z1.000 B12.400 C0.000 F2000   ; la tete pivote a chaque bloc
  N1010 X10.500 Y5.600 Z1.000 B12.900 C3.500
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
  - ⚠️ En 3D, une coupure pendant l'exécution d'un programme 5 axes externe arrête la
    machine tête inclinée, près de la pièce : prévoir le dégagement manuel.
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

---

### SBLOF / SBLON — Supprimer le bloc par bloc

- **Rôle** : faire exécuter une portion de programme (ou tout un sous-programme) **d'un seul tenant** quand l'opérateur est en mode bloc par bloc.
- **Syntaxe** :
  ```gcode
  PROC NOM … SBLOF     ; tout le sous-programme d'un seul tenant
  SBLOF                ; debut de la portion (bloc seul)
  SBLON                ; fin de la portion
  ```
- **Paramètres** : aucun.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 SBLOF                    ; approche d'un seul tenant en bloc par bloc
  N30 G0 X=IC(0) Y=IC(0) Z20.000                ; monter sur place (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N60 SBLON                    ; la coupe repasse en bloc par bloc
  N65 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000                ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 SBLOF
  N30 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; monter sur place
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 SBLON
  N65 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000     ; degager
  N85 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000      ; tete verticale
  ```
- **Où l'insérer** : autour d'une séquence qui ne doit pas s'arrêter au milieu (approche, cycle) ; `SBLON` ensuite.
- **Pièges** :
  - `SBLOF` doit être **seul dans son bloc** ; la suppression dure jusqu'à `SBLON` ou la fin du sous-programme (*Notions complémentaires*, §1.24.2.5).
  - Dans la ligne `PROC`, le retour par `M17` s'arrête en fin de sous-programme, le retour par `RET` non (§1.24.2.5).
  - En mise au point d'un programme 5 axes, le bloc par bloc sert à contrôler chaque pivot : ne pas le supprimer sur les blocs de coupe.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.24.2.5.
