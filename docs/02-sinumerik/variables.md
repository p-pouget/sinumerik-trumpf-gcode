# Variables utilisateur

[← Conduite de trajectoire](trajectoire-vitesse.md) · Suivant : [Structures de contrôle →](structures-controle.md)

Les variables rendent un programme **paramétrable** : dimensions, nombre de pièces,
pas d'une grille…

## Familles de variables

| Famille | Déclaration | Portée | Durée de vie |
|---|---|---|---|
| **Paramètres R** | aucune (`R0`, `R1`…) | canal | conservés (mémoire CN) |
| **LUD** (*Local User Data*) | `DEF` dans le programme | programme ou sous-programme qui les déclare | durée du programme |
| **PUD** (*Program global User Data*) | `DEF` dans le programme principal (selon la configuration) | programme principal et sous-programmes | durée du programme |
| **GUD** (*Global User Data*) | fichiers de définition (`DEF NCK` / `DEF CHAN`) | toute la CN ou le canal | conservées |

> ⚠️ Les GUD sont souvent utilisées par le constructeur (TRUMPF). **Ne pas créer ni
> modifier de fichier de définition GUD** sur la machine sans accord.

---

### R — Paramètres de calcul

- **Rôle** : variables réelles prédéfinies, utilisables sans déclaration.
- **Syntaxe** :
  ```gcode
  R1 = 10.5
  R[R2] = 0          ; adressage indirect
  X=R1               ; utilisation dans une cote
  ```
- **Paramètres** : indice de 0 jusqu'au maximum configuré.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 R1=100 R2=50            ; largeur, hauteur
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X=R1 Y0.000 Z1.000 F2000   ; cote largeur
  N60 X=R1 Y=R2 Z1.000   ; cote hauteur
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X=R1 Y=R2 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 R1=100 R3=20            ; longueur, angle de B (valeurs d'exemple)
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X=R1 Y0.000 Z1.000 B=R3 C0.000 F2000   ; la tete pivote jusqu'a B = R3 en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X=R1 Y0.000 Z20.000 B=R3 C0.000   ; degagement
  N75 G0 X=R1 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : n'importe où dans le programme.
- **Pièges** :
  - **Habitude Fanuc** : le signe `#` n'existe pas ici. `#100=5` s'écrit `R100=5`
    (ou une variable `DEF`) ; voir [comparaison SINUMERIK / Fanuc](../04-comparaison-fanuc.md#tableau-déquivalences).
  - **Les R sont partagés** par tous les programmes du canal. Un cycle constructeur
    peut utiliser les mêmes. ⚠️ Vérifier quels R TRUMPF utilise avant d'en choisir.
  - Dans une cote, il faut le `=` : `X=R1`, et non `XR1`.
  - Le nombre de R disponibles dépend de la configuration.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ R utilisés par TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.1.2 (paramètres R).

---

### DEF — Variables typées

- **Rôle** : déclarer une variable locale nommée et typée.
- **Syntaxe** :
  ```gcode
  DEF type NOM [= valeur]
  DEF type NOM1, NOM2
  ```
- **Paramètres** :

  | Type | Contenu | Exemple |
  |---|---|---|
  | `INT` | entier signé | `DEF INT NB=0` |
  | `REAL` | réel | `DEF REAL LARG=120.5` |
  | `BOOL` | `TRUE` / `FALSE` (1 / 0) | `DEF BOOL OK=TRUE` |
  | `CHAR` | un caractère | `DEF CHAR CAR="A"` |
  | `STRING[n]` | chaîne de `n` caractères au plus | `DEF STRING[40] TXT` |
  | `AXIS` | nom d'axe | `DEF AXIS AXE_1=X` |
  | `FRAME` | frame complet | `DEF FRAME F_SAUVE` |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEF REAL HAUT_COUPE=1.0     ; hauteur de coupe (valeur d'exemple)
  DEF REAL HAUT_SECU=20.0     ; hauteur de securite (valeur d'exemple)
  DEF REAL LARG=100
  N10 G0 Z=HAUT_SECU
  N20 G0 X0.000 Y0.000 Z=HAUT_SECU
  N30 G0 X0.000 Y0.000 Z=HAUT_COUPE
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X=LARG Y0.000 Z=HAUT_COUPE F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X=LARG Y0.000 Z=HAUT_SECU   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF REAL HAUT_COUPE=1.0     ; hauteur de coupe (valeur d'exemple)
  DEF REAL HAUT_SECU=20.0     ; hauteur de securite (valeur d'exemple)
  DEF REAL LARG=100
  DEF REAL ANG_BIS=20         ; angle de biseau (valeur d'exemple)
  N5 G0 Z=HAUT_SECU   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z=HAUT_SECU B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z=HAUT_COUPE B0.000 C0.000
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X=LARG Y0.000 Z=HAUT_COUPE B=ANG_BIS C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X=LARG Y0.000 Z=HAUT_SECU B=ANG_BIS C0.000   ; degagement
  N55 G0 X=LARG Y0.000 Z=HAUT_SECU B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : **obligatoirement en tête** du programme ou du sous-programme,
  avant tout bloc exécutable.
- **Pièges** :
  - **Habitude Fanuc** : `#100` n'est pas un nom valide. Écrire `R100=5`, ou
    `DEF REAL POS_A = 5` ; voir [comparaison SINUMERIK / Fanuc](../04-comparaison-fanuc.md#tableau-déquivalences).
  - Une `DEF` après un bloc exécutable provoque une alarme.
  - **Noms** : 31 caractères au plus, les deux premiers étant des lettres ou `_`
    (*Notions complémentaires*, §1.1.4). Ne jamais reprendre une adresse ou un mot-clé
    CN : `I`, `J`, `X0`, `R`, `T`, `AX`, `RT`… sont à proscrire. Préférer des noms
    explicites (`POS_X`, `COL`, `NB_PIECES`).
  - Ne pas comparer deux `REAL` avec `==` : utiliser une tolérance
    (`ABS(A-B) < 0.001`).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.1.4 (`DEF`) et §1.1.13 (types de données).

---

### Tableaux

- **Rôle** : stocker plusieurs valeurs sous un même nom (liste de cotes, de diamètres…).
- **Syntaxe** :
  ```gcode
  DEF REAL TAB[n]          ; 1 dimension
  DEF REAL TAB[n,m]        ; 2 dimensions (jusqu'a 3)
  TAB[0] = SET(1, 2, 3)    ; initialisation de valeurs successives
  TAB[0] = REP(0)          ; meme valeur partout a partir de l'indice
  ```
- **Paramètres** : taille par dimension. **Les indices commencent à 0.**
- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEF REAL POS_X[3]
  N10 POS_X[0] = SET(20, 50, 80)
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X=POS_X[1] Y0.000 Z20.000   ; X = 50
  N40 G0 X=POS_X[1] Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X=POS_X[1] Y30.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X=POS_X[1] Y30.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF REAL ANG_B[3]
  N10 ANG_B[0] = SET(0, 15, 30)   ; angles de B (valeurs d'exemple)
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B=ANG_B[0] C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B=ANG_B[0] C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 B=ANG_B[1] C0.000 F2000   ; la tete pivote jusqu'a 15 deg en coupant
  N60 X100.000 Y0.000 Z1.000 B=ANG_B[2] C0.000   ; puis jusqu'a 30 deg
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X100.000 Y0.000 Z20.000 B=ANG_B[2] C0.000   ; degagement
  N75 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : déclaration en tête, initialisation au début du code.
- **Pièges** :
  - `DEF REAL TABL[4]` a les indices **0 à 3** : `TABL[4]` déclenche une alarme.
  - 3 dimensions au plus, et 2 pour les `STRING` (*Notions complémentaires*, §1.1.11).
  - ⚠️ La taille maximale dépend de la mémoire configurée.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.1.11 et §1.1.12 (`DEF`, `SET`, `REP`).

---

### Opérateurs et fonctions de calcul

- **Rôle** : faire des calculs dans le programme.
- **Syntaxe et paramètres** :

  | Catégorie | Éléments |
  |---|---|
  | Arithmétique | `+ - * /`, `DIV` (division entière), `MOD` (reste) |
  | Comparaison | `==  <>  >  <  >=  <=` |
  | Logique | `AND OR NOT XOR` ; sur bits : `B_AND B_OR B_NOT B_XOR` |
  | Trigonométrie (degrés) | `SIN COS TAN ASIN ACOS ATAN2(y,x)` |
  | Divers | `SQRT` (racine), `POT` (carré), `ABS`, `TRUNC` (partie entière), `ROUND`, `EXP`, `LN` |
  | Min / max | `MINVAL(a,b)`, `MAXVAL(a,b)`, `BOUND(min,max,val)` |
  | Chaînes | `<<` (concaténation, voir [Chaînes et fichiers](chaines-fichiers.md)) |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEF REAL R_CERCLE=30, ANGLE=30
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X=R_CERCLE*COS(ANGLE) Y=R_CERCLE*SIN(ANGLE) Z20.000   ; point a 30 deg
  N30 G0 X=R_CERCLE*COS(ANGLE) Y=R_CERCLE*SIN(ANGLE) Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X=R_CERCLE*COS(ANGLE+20) Y=R_CERCLE*SIN(ANGLE+20) Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X=R_CERCLE*COS(ANGLE+20) Y=R_CERCLE*SIN(ANGLE+20) Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF REAL EP=10, DECAL=3, ANG_B   ; epaisseur, decalage du biseau (valeurs d'exemple)
  N10 ANG_B = ATAN2(DECAL, EP)     ; angle du biseau en degres (environ 16,7)
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 B=ANG_B C0.000 F2000   ; la tete pivote jusqu'a l'angle calcule
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X100.000 Y0.000 Z20.000 B=ANG_B C0.000   ; degagement
  N65 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : partout. Garder les calculs **hors des contours** si possible,
  pour ne pas charger le traitement des blocs.
- **Pièges** :
  - Les fonctions trigonométriques travaillent en **degrés**.
  - Utiliser des parenthèses pour imposer l'ordre des calculs.
  - `MINVAL`, `MAXVAL`, `BOUND` (§1.6) et `ROUNDUP` (§1.23) existent dès la version
    CNC 4.5 SP2.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.3 à §1.7 et
  §1.23 (`ROUNDUP`).

---

### ISVAR — Tester si une variable existe

- **Rôle** : vérifier qu'une variable (système, utilisateur, paramètre machine) est **connue** de la CN avant de s'en servir.
- **Syntaxe** :
  ```gcode
  resultat = ISVAR("$NOM")         ; variable simple
  resultat = ISVAR("$NOM[n]")      ; tableau, avec indice
  ```
- **Paramètres** : le nom de la variable en chaîne ; résultat `BOOL` (1 connue, 0 inconnue).
- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEF BOOL EXISTE
  N05 EXISTE = ISVAR("$AC_MARKER[1]")
  N06 IF NOT EXISTE
  N07   SETAL(65002)           ; variable absente : alarme, et pas de decoupe
  N08 ELSE                       ; decoupe seulement si le controle est bon
  N30 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N60 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000                ; degagement
  ENDIF
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF BOOL EXISTE
  N05 EXISTE = ISVAR("$AC_MARKER[1]")
  N06 IF NOT EXISTE
  N07   SETAL(65002)
  N08 ELSE                       ; decoupe seulement si le controle est bon
  N30 G0 Z20.000    ; monter sur place
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000     ; degager
  N85 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000      ; tete verticale
  ENDIF
  ```
- **Où l'insérer** : en début de programme ou de sous-programme, avant d'utiliser une variable qui dépend de la configuration.
- **Pièges** :
  - Le nom se passe **en chaîne de caractères** (*Notions complémentaires*, §1.1.15).
  - `ISVAR` dit si la variable est **connue**, pas si sa valeur est valable.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.1.15.
