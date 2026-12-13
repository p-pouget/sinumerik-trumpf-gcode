# Adresses et fonctions H

[← Avance, blocs, commentaires](avance-blocs-commentaires.md) · Suivant : [02 — Langage SINUMERIK →](../02-sinumerik/README.md)

Un bloc CN est une suite de **mots** : une **adresse** (lettre ou mot-clé) suivie d'une
valeur. Cette page précise comment écrire une valeur derrière une adresse, quand le `=`
est obligatoire (c'est le cas pour `C1`, l'axe du vireur), et ce que sont les
**fonctions H**, qui passent à l'automate comme les fonctions M.

---

### Adresses et affectation de valeurs

- **Rôle** : écrire une valeur, une expression ou une variable derrière une adresse
  (axe, avance, fonction), avec ou sans `=` selon la forme de l'adresse.
- **Syntaxe** :
  ```gcode
  X10                 ; adresse d'une lettre + une constante : "=" facultatif
  X=10                ; meme chose, avec "="
  C1=90               ; adresse avec extension numerique : "=" obligatoire
  CR=7.5              ; adresse de plusieurs lettres : "=" obligatoire
  X=POS_X+5           ; expression ou variable : "=" obligatoire
  FA[C1]=3000         ; adresse avec extension d'axe, entre crochets
  ```
- **Paramètres** :

  | Forme | Quand l'utiliser | `=` |
  |---|---|---|
  | Lettre + constante (`X10`) | Une seule lettre, une seule constante | Facultatif |
  | Extension numérique (`C1=…`, `X1=…`) | Adresse suivie d'un chiffre (1 ou 2 chiffres) | Obligatoire |
  | Plusieurs lettres (`CR=…`, `AR=…`) | Mot-clé de plus d'une lettre | Obligatoire |
  | Expression (`X=POS_X+5`, `X=IC(0)`) | Calcul, variable, fonction | Obligatoire |
  | Extension d'axe (`FA[C1]=…`) | Valeur rattachée à un axe nommé entre crochets | Obligatoire |

  Adresses **fixes** et adresses **réglables** : certaines lettres (`G`, `M`, `H`, `F`,
  `N`, `L`, `P`…) ont un sens fixe ; les autres (`X`, `Y`, `Z`, `B`, `C`…) sont des
  identifiants réglables : le constructeur peut renommer les axes par paramètre machine.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEF REAL POS_X=120.000, POS_Y=40.000   ; position du trou (valeur d'exemple)
  DEF REAL HAUT_COUPE=1.000              ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N10 G0 X=IC(0) Y=IC(0) Z20.000         ; monter sur place : expression IC(0), "=" obligatoire
  N20 G0 X=POS_X Y=POS_Y Z20.000         ; variables : "=" obligatoire
  N30 G0 X=POS_X Y=POS_Y Z=HAUT_COUPE    ; descente verticale
  ; allumage laser : cycle TC_, selon doc Trumpf
  N40 G1 X=POS_X+30 Y=POS_Y Z=HAUT_COUPE F2000   ; expression ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X=POS_X+30 Y=POS_Y Z20.000      ; degager
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF REAL ANGLE_C1=90.000               ; position du tube (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N10 G0 X=IC(0) Y=IC(0) Z50.000 B=IC(0) C=IC(0)    ; monter sur place
  N20 G0 X0.000 Y0.000 Z50.000 B0.000 C0.000 C1=ANGLE_C1   ; tete droite, C1 avec "=" (extension numerique)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; descente verticale (hauteur d'exemple)
  ; allumage laser : cycle TC_, selon doc Trumpf
  N40 G1 X30.000 Y0.000 Z1.000 B=10.000 C=0.000 F1500   ; la tete pivote en coupant
  N50 G1 X60.000 Y0.000 Z1.000 B=20.000 C=0.000         ; B continue a changer
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X60.000 Y0.000 Z50.000 B20.000 C0.000   ; degager, angles repetes
  N70 G0 X60.000 Y0.000 Z50.000 B0.000 C0.000    ; remettre la tete droite
  ```
  Les cotes sont celles du contour : la FAO calcule les cotes réelles. Convention
  supposée ⚠️ : `B` = inclinaison de la tête, `C` = direction vers laquelle elle penche.
- **Où l'insérer** : partout ; c'est la grammaire de chaque bloc. Les variables se
  déclarent en tête de programme, puis s'écrivent avec `=` dans les blocs :
  ```gcode
  DEF REAL HAUT_SECU=20.000, HAUT_COUPE=1.000   ; valeurs d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N10 G17 G90 G71
  N20 G0 X=IC(0) Y=IC(0) Z=HAUT_SECU
  N30 G0 X10.000 Y10.000 Z=HAUT_SECU
  N40 G0 X10.000 Y10.000 Z=HAUT_COUPE
  ; allumage laser : cycle TC_, selon doc Trumpf
  N50 G1 X50.000 Y10.000 Z=HAUT_COUPE F2000   ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X50.000 Y10.000 Z=HAUT_SECU
  N70 M30
  ```
- **Pièges** :
  - **`C1` s'écrit toujours `C1=…`** : sans `=`, `C190` ne peut pas se lire comme
    « axe `C1` à 90 » (le manuel impose un `=`, un opérateur ou une parenthèse après
    une extension numérique).
  - Une variable ou une expression sans `=` (`XPOS_X`) n'est pas comprise : toujours
    `X=POS_X`.
  - Un nom de variable ne doit pas ressembler à une adresse avec extension (`X1`, `C1`,
    `R10`) : voir les règles de nommage dans [CLAUDE.md](../../CLAUDE.md) et
    [Variables](../02-sinumerik/variables.md).
  - En 3D, les noms `B`, `C`, `C1` sont ceux de la machine de référence (🔧 relevés,
    décembre 2026) ; sur une autre machine, le constructeur peut avoir choisi d'autres
    noms.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ règles d'écriture / ⚠️ convention `B`/`C` de la tête.
- **Source** : SIEMENS, *840D sl — Notions de base* 03/2013, §2.2.3 (affectation de
  valeurs), §15.4 (adresses), §16.3.1 (lettres d'adresse).

---

### H — Fonctions auxiliaires H

- **Rôle** : envoyer une valeur à l'automate ; la CN ne fait rien elle-même, c'est le
  programme de l'automate du constructeur qui lui donne un sens.
- **Syntaxe** :
  ```gcode
  H<valeur>
  H<extension>=<valeur>
  ```
- **Paramètres** :

  | Élément | Plage (*Notions de base* §13) |
  |---|---|
  | Extension d'adresse | 0 à 99 |
  | Valeur | Entier ou réel |
  | Nombre par bloc | 3 au plus |

  Le sens de chaque fonction H est **défini par le constructeur** de la machine.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N10 G0 X=IC(0) Y=IC(0) Z20.000         ; monter sur place (valeur d'exemple)
  N20 G0 X10.000 Y10.000 Z20.000
  N30 G0 X10.000 Y10.000 Z1.000          ; hauteur de coupe (valeur d'exemple)
  ; allumage laser : cycle TC_, selon doc Trumpf
  N40 G1 X60.000 Y10.000 Z1.000 F2000    ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X60.000 Y10.000 Z20.000
  N60 H1=5                               ; H d'exemple : sens defini par le constructeur (a verifier)
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N10 G0 X=IC(0) Y=IC(0) Z50.000 B=IC(0) C=IC(0)    ; monter sur place
  N20 G0 X0.000 Y0.000 Z50.000 B0.000 C0.000
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000      ; hauteur de coupe (valeur d'exemple)
  ; allumage laser : cycle TC_, selon doc Trumpf
  N40 G1 X40.000 Y0.000 Z1.000 B15.000 C0.000 F1500   ; la tete pivote en coupant
  N50 G1 X80.000 Y0.000 Z1.000 B30.000 C0.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X80.000 Y0.000 Z50.000 B30.000 C0.000   ; degager, angles repetes
  N70 G0 X80.000 Y0.000 Z50.000 B0.000 C0.000    ; tete droite
  N80 H1=5                                       ; H d'exemple : sens defini par le constructeur
  ```
- **Où l'insérer** : dans un bloc à part, hors contour, laser éteint et tête dégagée,
  tant que son effet n'est pas connu :
  ```gcode
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N10 G0 X=IC(0) Y=IC(0) Z20.000         ; valeur d'exemple
  N20 H1=5                               ; H d'exemple, avant le contour
  N30 G0 X10.000 Y10.000 Z20.000
  N40 G0 X10.000 Y10.000 Z1.000          ; valeur d'exemple
  ; allumage laser : cycle TC_, selon doc Trumpf
  N50 G1 X60.000 Y10.000 Z1.000 F2000    ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X60.000 Y10.000 Z20.000
  N70 M30
  ```
- **Pièges** :
  - ⚠️ **Ne jamais programmer une fonction H dont on ne connaît pas l'effet** : sur la
    machine TRUMPF, une valeur H peut déjà avoir un rôle (technologie, gaz…) ou n'en
    avoir aucun. Le `H1=5` des exemples ne sert qu'à montrer l'écriture.
  - Une sortie de fonction auxiliaire **avant** ou **après** le déplacement interrompt
    le contournage (`G64`) et crée un arrêt précis : en 3D, la tête ralentit au milieu
    d'un contour qui pivote. Le moment de la sortie est fixé par paramètre machine.
  - L'attente de l'acquittement de l'automate peut aussi ralentir le contour. Le
    mot-clé `QU` (sortie rapide, sans attendre l'acquittement) existe, mais demande un
    réglage du constructeur (syntaxe : *Notions de base* §13).
  - Une fonction H peut aussi être émise depuis une
    [action synchrone](../02-sinumerik/actions-synchrones.md).
- **Disponibilité** : Siemens standard (l'adresse) ; spécifique constructeur (le sens).
- **Statut** : ✅ adresse, plages, nombre par bloc / ⚠️ sens des fonctions H sur la
  machine TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base* 03/2013, chapitre 13 (sorties de
  fonctions auxiliaires) et §15.4 (adresses étendues).
