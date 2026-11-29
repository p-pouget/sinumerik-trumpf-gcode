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
- **Exemple** :
  ```gcode
  N10 R1=100 R2=50          ; largeur, hauteur
  N20 G1 X=R1 Y=R2 F2000
  ```
- **Où l'insérer** : n'importe où dans le programme.
- **Pièges** :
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

- **Exemple** :
  ```gcode
  DEF INT NB_X=5, NB_Y=3
  DEF REAL PAS=20.0
  DEF STRING[60] LIGNE
  ```
- **Où l'insérer** : **obligatoirement en tête** du programme ou du sous-programme,
  avant tout bloc exécutable.
- **Pièges** :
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
- **Exemple** :
  ```gcode
  DEF REAL DIAM[4]
  N10 DIAM[0] = SET(5, 8, 10, 12)
  N20 R1 = DIAM[2]          ; R1 = 10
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

- **Exemple** :
  ```gcode
  DEF REAL R_TROU=5, ANGLE=30
  N10 R1 = R_TROU * COS(ANGLE)       ; angles en degres
  N20 R2 = SQRT(POT(R1) + POT(10))
  N30 R3 = 17 MOD 5                  ; 2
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
