# Structures de contrôle

[← Variables](variables.md) · Suivant : [Sous-programmes →](sous-programmes.md)

> ⚠️ **Sécurité** : une boucle mal écrite peut répéter une découpe à l'infini, ou au
> mauvais endroit. Extraits **non testés sur machine**. Simulation obligatoire.

Les structures de contrôle sont interprétées **pendant le prétraitement** des blocs,
et non en temps réel. Pour réagir en temps réel, voir les
[Actions synchrones](actions-synchrones.md).

---

### IF … ELSE … ENDIF

- **Rôle** : exécuter des blocs selon une condition.
- **Syntaxe** :
  ```gcode
  IF condition
    ...
  ELSE
    ...
  ENDIF
  ```
- **Paramètres** : une expression booléenne (`R1>0`, `NB==3 AND OK`…).
- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEF BOOL AVEC_TROU=TRUE
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X50.000 Y25.000 Z20.000
  IF AVEC_TROU
    N30 G0 X50.000 Y25.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
    ; >>> TRUMPF : regulation de hauteur, selon doc
    ; allumage laser : cycle TC_, parametres selon doc Trumpf
    N40 G2 X50.000 Y25.000 Z1.000 I5 J0 F1500   ; trou de diametre 10
    ; extinction laser : cycle TC_, selon doc Trumpf
    N50 G0 X50.000 Y25.000 Z20.000   ; degagement
  ENDIF
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF BOOL BISEAU=TRUE
  DEF REAL ANG_B=0
  IF BISEAU
    ANG_B = 20                ; angle de biseau (valeur d'exemple)
  ENDIF
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 B=ANG_B C0.000 F2000   ; la tete pivote en coupant si BISEAU
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X100.000 Y0.000 Z20.000 B=ANG_B C0.000   ; degagement
  N95 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : autour des blocs optionnels (une variante de pièce, une option de log).
- **Pièges** :
  - `ELSE` est facultatif. Chaque `IF` doit avoir son `ENDIF`.
  - En 3D, contrôler les paramètres dans un `IF` (angle trop grand, diamètre trop petit)
    **avant** tout mouvement de la tête.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.12 (appelées *check structures*) : `IF` §1.12.1, `LOOP` §1.12.2, `FOR` §1.12.3, `WHILE` §1.12.4, `REPEAT` §1.12.5.

---

### FOR … ENDFOR

- **Rôle** : répéter un nombre de fois connu.
- **Syntaxe** :
  ```gcode
  FOR variable = debut TO fin
    ...
  ENDFOR
  ```
- **Paramètres** : la variable de comptage, en principe une `INT` déclarée, avec une
  valeur de début et une valeur de fin. Le pas vaut 1.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEF INT NUM
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  FOR NUM = 0 TO 4
    G0 X=10+NUM*20 Y10.000 Z20.000   ; au-dessus du trou suivant
    G0 X=10+NUM*20 Y10.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
    ; >>> TRUMPF : regulation de hauteur, selon doc
    ; allumage laser : cycle TC_, parametres selon doc Trumpf
    G2 X=10+NUM*20 Y10.000 Z1.000 I3 J0 F1500   ; trou de diametre 6
    ; extinction laser : cycle TC_, selon doc Trumpf
    G0 X=10+NUM*20 Y10.000 Z20.000   ; degagement
  ENDFOR
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF INT NUM
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  FOR NUM = 1 TO 5
    G1 X=NUM*20 Y0.000 Z1.000 B=NUM*4 C0.000 F2000   ; un tour de boucle = un point et un angle de tete
  ENDFOR
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement (dernier point : X100, B20)
  N95 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000    ; tete verticale
  ```
- **Où l'insérer** : pour une rangée de trous ou de pièces identiques (voir
  [exemple 02](../../exemples/02-grille-trous-parametree/)).
- **Pièges** :
  - **La valeur de départ doit être inférieure à la valeur finale**
    (*Notions complémentaires*, §1.12.3) : `FOR NUM = 0 TO 0` n'est pas valable.
    Prévoir le cas d'une seule itération (voir l'[exemple 02](../../exemples/02-grille-trous-parametree/)).
  - Pas de pas négatif ou différent de 1. Calculer la position à partir du compteur.
  - Le compteur peut être `INT` ou `REAL` (un paramètre R, par exemple). Un `REAL`
    est arrondi à l'entier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.12.3 (`FOR`).

---

### WHILE … ENDWHILE

- **Rôle** : répéter **tant qu'une condition est vraie**. La condition est testée
  avant chaque passage.
- **Syntaxe** :
  ```gcode
  WHILE condition
    ...
  ENDWHILE
  ```
- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEF REAL POS=0
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  WHILE POS < 100
    POS = POS + 25
    G0 X=POS Y10.000 Z20.000   ; au-dessus du trou suivant
    G0 X=POS Y10.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
    ; >>> TRUMPF : regulation de hauteur, selon doc
    ; allumage laser : cycle TC_, parametres selon doc Trumpf
    G2 X=POS Y10.000 Z1.000 I3 J0 F1500   ; trou de diametre 6
    ; extinction laser : cycle TC_, selon doc Trumpf
    G0 X=POS Y10.000 Z20.000   ; degagement
  ENDWHILE
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF REAL ANG_B=0
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000      ; approche (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000       ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  WHILE ANG_B < 20
    ANG_B = ANG_B + 5
    G1 X=IC(10) Y0.000 Z1.000 B=ANG_B C0.000 F2000  ; la tete pivote par pas de 5 deg en coupant
  ENDWHILE
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X40.000 Y0.000 Z20.000 B20.000 C0.000    ; degagement
  N95 G0 X40.000 Y0.000 Z20.000 B0.000 C0.000     ; tete verticale
  ```
- **Où l'insérer** : quand le nombre de répétitions dépend d'un calcul.
- **Pièges** :
  - **boucle infinie** si la condition ne devient jamais fausse.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.12.4 (`WHILE`).

---

### REPEAT … UNTIL

- **Rôle** : répéter **jusqu'à** ce qu'une condition soit vraie. Le corps est
  exécuté **au moins une fois**.
- **Syntaxe** :
  ```gcode
  REPEAT
    ...
  UNTIL condition
  ```
- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEF REAL POS=0
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  REPEAT
    POS = POS + 25
    G0 X=POS Y10.000 Z20.000   ; au-dessus du trou suivant
    G0 X=POS Y10.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
    ; >>> TRUMPF : regulation de hauteur, selon doc
    ; allumage laser : cycle TC_, parametres selon doc Trumpf
    G2 X=POS Y10.000 Z1.000 I3 J0 F1500   ; trou de diametre 6
    ; extinction laser : cycle TC_, selon doc Trumpf
    G0 X=POS Y10.000 Z20.000   ; degagement
  UNTIL POS >= 100
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF REAL ANG_B=0
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000      ; approche (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000       ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  REPEAT
    ANG_B = ANG_B + 5
    G1 X=IC(10) Y0.000 Z1.000 B=ANG_B C0.000 F2000  ; la tete pivote par pas de 5 deg en coupant
  UNTIL ANG_B >= 20
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X40.000 Y0.000 Z20.000 B20.000 C0.000    ; degagement
  N95 G0 X40.000 Y0.000 Z20.000 B0.000 C0.000     ; tete verticale
  ```
- **Où l'insérer** : autour d'une suite de découpes dont le nombre dépend d'un calcul. Préparer la
  variable de la condition **avant** la boucle et la faire évoluer dedans.
- **Pièges** :
  - même risque de boucle infinie que `WHILE`.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.12.5 (`REPEAT … UNTIL`).

---

### LOOP … ENDLOOP

- **Rôle** : boucle **sans fin**. On en sort par un saut (`GOTOF`) ou par la fin du
  programme.
- **Syntaxe** :
  ```gcode
  LOOP
    ...
  ENDLOOP
  ```
- **Exemple 2D** (tôle à plat) :
  ```gcode
  LOOP
    IF $A_IN[1] == 1 GOTOF COUPE   ; entree configuree par la machine (exemple)
  ENDLOOP
  COUPE:
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  LOOP
    IF $A_IN[1] == 1 GOTOF COUPE   ; entree configuree par la machine (exemple)
  ENDLOOP
  COUPE:
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N95 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : laser éteint, hors de tout contour, par exemple pour attendre une pièce. Pour un
  nombre de pièces connu, préférer `FOR`.
- **Pièges** :
  - à n'utiliser qu'avec une sortie claire. ⚠️ La lecture d'une entrée
  (`$A_IN`) provoque un arrêt du prétraitement (voir
  [Variables système](variables-systeme.md)).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.12.2 (`LOOP`).

---

### CASE … OF … DEFAULT

- **Rôle** : sauter vers une étiquette selon la valeur d'une expression.
- **Syntaxe** :
  ```gcode
  CASE (expression) OF valeur1 GOTOF ETIQ1 valeur2 GOTOF ETIQ2 DEFAULT GOTOF ETIQ3
  ```
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N05 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  CASE (R1) OF 1 GOTOF PIECE_A 2 GOTOF PIECE_B DEFAULT GOTOF ERREUR
  PIECE_A:
    CONTOUR_A                 ; descente, coupe, remontee dans le sous-programme
    GOTOF FIN
  PIECE_B:
    CONTOUR_B
    GOTOF FIN
  ERREUR:
    MSG("Variante inconnue")
    M0
  FIN:
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF REAL ANG_B
  CASE (R1) OF 1 GOTOF DROIT 2 GOTOF BISEAU DEFAULT GOTOF ERREUR
  DROIT:
    ANG_B = 0
    GOTOF COUPE
  BISEAU:
    ANG_B = 20                ; angle de biseau (valeur d'exemple)
    GOTOF COUPE
  ERREUR:
    MSG("Variante inconnue")
    M0
    GOTOF FIN
  COUPE:
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 B=ANG_B C0.000 F2000   ; la tete pivote en coupant selon la variante
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X100.000 Y0.000 Z20.000 B=ANG_B C0.000   ; degagement
  N95 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  FIN:
  ```
- **Où l'insérer** : pour choisir une variante de pièce selon un paramètre.
- **Pièges** :
  - le `CASE` saute, mais ne revient pas. Chaque branche doit se terminer
  par un saut vers la suite.
  - Dans une boucle de contour, préférer des `IF` successifs à un `CASE … GOTOF` : pas
    de saut qui sort d'un `FOR`.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.10.3 (`CASE`).

---

### GOTOF / GOTOB / GOTO / GOTOC — Sauts

- **Rôle** : sauter vers une étiquette (ou un numéro de bloc). `GOTOF` cherche **en
  avant**, `GOTOB` **en arrière**, `GOTO` dans les deux sens, `GOTOC` comme `GOTO`
  mais **sans alarme** si la cible n'existe pas.
- **Syntaxe** :
  ```gcode
  GOTOF ETIQUETTE
  IF condition GOTOB ETIQUETTE      ; saut conditionnel
  ETIQUETTE:                          ; definition de l'etiquette
  ```
- **Exemple 2D** (tôle à plat) :
  ```gcode
  R1 = 0
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  DEBUT:
    R1 = R1 + 1
    G0 X=R1*20 Y10.000 Z20.000   ; au-dessus du trou suivant
    G0 X=R1*20 Y10.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
    ; >>> TRUMPF : regulation de hauteur, selon doc
    ; allumage laser : cycle TC_, parametres selon doc Trumpf
    G2 X=R1*20 Y10.000 Z1.000 I3 J0 F1500   ; trou de diametre 6
    ; extinction laser : cycle TC_, selon doc Trumpf
    G0 X=R1*20 Y10.000 Z20.000   ; degagement
  IF R1 < 3 GOTOB DEBUT
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  R1 = 0
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  DEBUT:
    R1 = R1 + 1
    G1 X=R1*30 Y0.000 Z1.000 B=R1*10 C0.000 F2000   ; la tete pivote un peu plus a chaque passage
  IF R1 < 3 GOTOB DEBUT
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X=R1*30 Y0.000 Z20.000 B=R1*10 C0.000   ; degagement
  N95 G0 X=R1*30 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : de préférence remplacé par `IF`/`FOR`/`WHILE`, plus lisibles.
  Les sauts restent utiles pour sortir d'une boucle ou traiter une erreur.
- **Pièges** :
  - `GOTOC` masque les erreurs de nom d'étiquette : à éviter.
  - On ne peut pas sauter **dans** une structure de contrôle depuis l'extérieur.
  - En 3D, ne jamais sauter par-dessus un bloc qui remet la tête verticale ou la fait
    pivoter avant une coupe : la suite du programme dépend de cette position.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.10.2 (`GOTOB`, `GOTOF`, `GOTO`, `GOTOC`).

---

### REPEAT / REPEATB / ENDLABEL — Répétition de section

- **Rôle** : **répéter une partie du programme déjà écrite**, repérée par des
  étiquettes, sans boucle `FOR` ni sous-programme.
- **Syntaxe** :
  ```gcode
  REPEATB ETIQ P=n            ; repete la seule ligne ETIQ:
  REPEAT ETIQ P=n             ; repete de ETIQ: jusqu'a la ligne REPEAT
  REPEAT DEBUT FIN P=n        ; repete de DEBUT: a FIN:
  REPEAT ETIQ P=n             ; ... ou de ETIQ: a ENDLABEL:
  ```
- **Paramètres** :

  | Élément | Signification |
  |---|---|
  | `ETIQ:` | Étiquette de 2 à 32 caractères, les deux premiers étant des lettres ou `_`, suivie de `:` |
  | `ENDLABEL:` | Marque de fin d'une section ; utilisable plusieurs fois dans le programme |
  | `P=n` | Nombre de répétitions (entier), **en plus** du premier passage : pour 5 découpes en tout, écrire `P=4`. Sans `P`, la section est répétée **une fois** |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N05 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N10 DEBUT: G0 X10.000 Y10.000 Z20.000
  N15 G0 X10.000 Y10.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N20 G1 X30.000 Y10.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N30 FIN: G0 X30.000 Y10.000 Z20.000   ; degagement
  N40 G0 X0.000 Y0.000 Z20.000
  N50 REPEAT DEBUT FIN P=2    ; N10 a N30 refaits 2 fois, puis suite a N60
  N60 M30
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N1 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N05 G0 X10.000 Y10.000 Z20.000 B0.000 C0.000    ; approche (valeurs d'exemple)
  N10 DEBUT: G0 X10.000 Y10.000 Z20.000 B0.000 C0.000
  N15 G0 X10.000 Y10.000 Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N20 G1 X30.000 Y10.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N30 G0 X30.000 Y10.000 Z20.000 B20.000 C0.000   ; degagement
  N35 G0 X30.000 Y10.000 Z20.000 B0.000 C0.000    ; tete verticale
  N38 FIN: G0 X30.000 Y10.000 Z20.000 B0.000 C0.000 C1=IC(90)   ; (tube) +90 deg, tete degagee
  N40 G0 X10.000 Y10.000 Z20.000 B0.000 C0.000
  N50 REPEAT DEBUT FIN P=3    ; 3 faces de plus
  N60 M30
  ```
- **Où l'insérer** : après la section à répéter. Le programme reprend à la ligne qui
  suit le `REPEAT`.
- **Pièges** :
  - Les instructions écrites **sur la même ligne** que l'étiquette ou que `ENDLABEL`
    sont, elles aussi, exécutées à chaque répétition.
  - Pour `REPEAT ETIQ` (section entre l'étiquette et le `REPEAT`), l'étiquette doit se
    trouver **avant** le `REPEAT`.
  - Une section répétée et une structure de contrôle (`IF`, `FOR`…) ne doivent pas se
    chevaucher : l'une doit être entièrement contenue dans l'autre.
  - `REPEAT` doit suivre un bloc de déplacement.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, §1.11.

---

## Règles communes

- **Profondeur d'imbrication** : 16 structures au plus par niveau de sous-programme
  (*Notions complémentaires*, §1.12).
- **Pas d'étiquette** dans un bloc qui contient `IF`, `FOR`, `ENDIF`…, et ces blocs ne
  peuvent pas être sautés avec `/` (§1.12).
- ⚠️ **Sauts hors d'une structure** : le manuel déconseille de mélanger structures de
  contrôle et sauts (§1.12), sans dire clairement si un `GOTOF` peut sortir d'un `IF`.
  Les exemples du dépôt l'évitent.
- Une structure doit commencer et finir **dans le même programme**.
- Les structures de contrôle ralentissent le traitement des blocs quand elles se
  trouvent au milieu d'un contour à grande vitesse. Préparer les calculs avant.

---

### GOTOS — Retour au début du programme

- **Rôle** : revenir au début du programme principal ou du sous-programme pour le
  répéter, si l'automate l'autorise.
- **Syntaxe** :
  ```gcode
  GOTOS
  ```
- **Paramètres** : aucun.

  Le saut dépend d'un signal de l'automate (interface NC/PLC) : à `1`, le programme
  repart au début ; à `0`, l'exécution continue au bloc qui suit `GOTOS`. Un paramètre
  machine peut remettre le temps de programme à 0 et ajouter 1 au compteur de pièces à
  chaque retour (*Notions complémentaires* §1.10.1).
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X50.000 Y0.000 Z1.000 F2000            ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X50.000 Y0.000 Z20.000                 ; degager
  N60 GOTOS                                     ; recommencer si l'automate le demande
  N70 M30                                       ; sinon, fin du programme
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 Z20.000   ; monter sur place
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X50.000 Y0.000 Z1.000 B20.000 C0.000 F1500   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X50.000 Y0.000 Z20.000 B20.000 C0.000  ; degager, angles repetes
  N60 G0 X50.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale AVANT de recommencer
  N70 GOTOS
  N80 M30
  ```
- **Où l'insérer** : à la fin du programme, après le dégagement et le retour à une
  position sûre, avant `M30` :
  ```gcode
  N10 G0 Z20.000                ; valeur d'exemple
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000                   ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X50.000 Y0.000 Z1.000 F2000            ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X50.000 Y0.000 Z20.000
  N60 GOTOS
  N70 M30
  ```
- **Pièges** :
  - **Le saut dépend de l'automate** : sans le signal à `1`, `GOTOS` ne fait rien et le
    programme continue. ⚠️ Usage de ce signal par l'automate TRUMPF : à vérifier. Pour
    répéter un nombre de fois connu, une boucle (`FOR`, `REPEAT`) est plus sûre.
  - `GOTOS` provoque un arrêt du prétraitement (`STOPRE`).
  - Dans un sous-programme avec variables locales, le saut revient **après** les `DEF` :
    les variables gardent leur valeur au lieu d'être réinitialisées.
  - Pas dans une action synchrone ni un cycle technologique.
  - En 3D, le début du programme suppose souvent la tête droite : la remettre droite et
    dégagée avant `GOTOS`.
- **Disponibilité** : Siemens standard (le saut dépend de l'automate).
- **Statut** : ✅ / ⚠️ signal de l'automate TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, §1.10.1.
