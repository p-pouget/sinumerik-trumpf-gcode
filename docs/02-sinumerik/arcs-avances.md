# Arcs avancés : CR=, AR=, CIP, CT, coordonnées polaires

[← Langage SINUMERIK](README.md) · Suivant : [Origines et frames →](origines-frames.md)

> ⚠️ **Sécurité** : extraits pédagogiques **non testés sur machine**. Simulation, puis
> marche à vide, avant tout usage réel.

En plus de la définition par le centre (`I`/`J`/`K`, voir
[Déplacements](../01-base-iso/deplacements.md)), SINUMERIK propose plusieurs façons
plus pratiques de définir un arc.

---

### CR= — Arc défini par son rayon

- **Rôle** : définir un arc par son **point final** et son **rayon**, sans calculer
  le centre.
- **Syntaxe** :
  ```gcode
  G2/G3 X… Y… CR=rayon
  ```
- **Paramètres** :

  | Paramètre | Signification |
  |---|---|
  | `CR=+r` | Arc de **180° au plus** |
  | `CR=-r` | Arc de **plus de 180°** |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G17 G90                 ; plan XY
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G2 X20.000 Y0.000 Z1.000 CR=10 F1500   ; demi-cercle de rayon 10
  N60 G3 X40.000 Y0.000 Z1.000 CR=-15   ; arc > 180 deg de rayon 15
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X40.000 Y0.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G17 G90                 ; plan XY
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G2 X20.000 Y0.000 Z1.000 B15.000 C0.000 CR=10 F1500   ; demi-cercle, la tete pivote en coupant (B change)
  N60 G3 X40.000 Y0.000 Z1.000 B15.000 C90.000 CR=-15   ; arc > 180 deg, la tete pivote (C change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X40.000 Y0.000 Z20.000 B15.000 C90.000   ; degagement
  N80 G0 X40.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : dans un contour, à la place d'un `G2`/`G3` avec `I`/`J`, quand
  on connaît le rayon (cas courant sur un plan coté).
- **Pièges** :
  - **Impossible de programmer un cercle complet** avec `CR=`. Utiliser `I`/`J`.
  - Le signe de `CR` choisit entre deux arcs. Un signe faux donne l'arc
    complémentaire, sans alarme.
  - Si la distance entre départ et arrivée dépasse `2 × CR`, la CN déclenche une alarme.
  - En 3D, `B`/`C` dans un bloc `CR=` se comportent comme dans un `G2`/`G3` (voir [G2 /
    G3](../01-base-iso/deplacements.md)). ⚠️ À confirmer en simulation.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §9.6.3 (rayon et point final).

---

### AR= — Arc défini par son angle d'ouverture

- **Rôle** : définir un arc par son **angle d'ouverture**, combiné soit au centre,
  soit au point final.
- **Syntaxe** :
  ```gcode
  G2/G3 I… J… AR=angle          ; centre + angle
  G2/G3 X… Y… AR=angle          ; point final + angle
  ```
- **Paramètres** :

  | Paramètre | Signification |
  |---|---|
  | `AR=` | Angle d'ouverture en degrés, strictement entre 0 et 360 |
  | `I`, `J` / `X`, `Y` | Centre (relatif au départ) ou point final |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G17 G90                 ; plan XY
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X30.000 Y20.000 Z20.000
  N40 G0 X30.000 Y20.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G3 I-10 J0 AR=90 Z1.000 F1500   ; quart de cercle autour de (20,20)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X20.000 Y30.000 Z20.000   ; degagement, au bout de l'arc
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G17 G90                 ; plan XY
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X30.000 Y20.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X30.000 Y20.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G3 I-10 J0 AR=90 Z1.000 B15.000 C0.000 F1500   ; quart de cercle, la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X20.000 Y30.000 Z20.000 B15.000 C0.000   ; degagement
  N70 G0 X20.000 Y30.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : pour les motifs angulaires (secteurs, oblongs), où l'angle est
  la donnée du plan.
- **Pièges** :
  - Donner **le centre** (`I`, `J`) **ou** le point final, pas les deux : ici, la CN calcule le
    point final (20, 30).
  - Comme avec `CR=`, pas de cercle complet.
  - Le sens (`G2`/`G3`) reste déterminant.
  - En 3D, `B`/`C` dans un bloc `AR=` : même remarque que pour `CR=` (⚠️ à confirmer en
    simulation).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §9.6.4 (angle d'ouverture).

---

### CIP — Arc passant par un point intermédiaire

> `CIP` est une instruction Siemens **standard**, utilisable en 2D, en 3 axes et en
> 5 axes. Le 5 axes ajoute seulement la possibilité de programmer une orientation dans
> le même bloc.

- **Rôle** : définir un arc par **trois points** : le départ, un point
  intermédiaire et l'arrivée. Le sens se déduit des points. Cet arc peut se trouver
  dans un **plan quelconque de l'espace**.
- **Syntaxe** :
  ```gcode
  CIP X… Y… Z… I1=… J1=… K1=…
  ```
- **Paramètres** :

  | Paramètre | Signification |
  |---|---|
  | `X`, `Y`, `Z` | Point final |
  | `I1=`, `J1=`, `K1=` | Point intermédiaire (en X, Y, Z) |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 CIP X20.000 Y0.000 Z1.000 I1=10 J1=10 F1500   ; demi-cercle par (10,10), dans le plan de la tole
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X20.000 Y0.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 CIP X40.000 Y0.000 Z1.000 B20.000 C0.000 I1=20 J1=15 K1=11 F1500   ; arc qui monte au milieu (piece formee), B change
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X40.000 Y0.000 Z30.000 B20.000 C0.000   ; degagement au-dessus de la piece
  N70 G0 X40.000 Y0.000 Z30.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : utile en 3D, quand l'arc n'est dans aucun des plans
  `G17`/`G18`/`G19`. Les programmes FAO l'utilisent parfois.
- **Pièges** :
  - Les trois points ne doivent pas être alignés.
  - `CIP` est **modal**, comme `G2`/`G3`. Repasser en `G1` pour les droites suivantes.
  - En `G91`, le point intermédiaire **et** le point final sont relatifs au **point de
    départ de l'arc**. On peut aussi forcer chaque cote avec `AC()` / `IC()` (§9.6.6).
    Voir l'[exemple 10](../../exemples/10-arc-espace/).
  - **En 5 axes**, avec `TRAORI` actif, un bloc `CIP` peut aussi porter l'orientation
    finale (`A3`/`B3`/`C3`) : la CN interpole la position et l'orientation le long de
    l'arc (*Notions complémentaires* 03/2013, §6.2.3). Voir
    `ARC_ESPACE_3D.MPF` dans l'[exemple 10](../../exemples/10-arc-espace/).
  - En 3D, `B`/`C` programmés dans un bloc `CIP` : ⚠️ comportement à confirmer en
    simulation.
- **Disponibilité** : Siemens standard (orientation : avec la transformation 5 axes).
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §9.6.6 (point intermédiaire, `CIP`).

---

### CT — Arc tangent au contour précédent

- **Rôle** : tracer un arc qui **raccorde tangentiellement** l'élément précédent
  au point final programmé.
- **Syntaxe** :
  ```gcode
  CT X… Y…
  ```
- **Paramètres** : `X`, `Y` (point final, dans le plan actif).
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X20.000 Y0.000 Z1.000 F2000
  N50 CT X30.000 Y10.000 Z1.000   ; arc tangent a la droite precedente
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X30.000 Y10.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X20.000 Y0.000 Z1.000 B10.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  N60 CT X30.000 Y10.000 Z1.000 B20.000 C0.000   ; arc tangent, B continue de changer (a confirmer)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X30.000 Y10.000 Z20.000 B20.000 C0.000   ; degagement
  N80 G0 X30.000 Y10.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : pour des raccords lisses, sans calcul de centre. Sur un laser,
  par exemple pour une amorce en arc.
- **Pièges** :
  - Le rayon dépend entièrement de la tangente précédente. Si cet élément change,
    l'arc change aussi.
  - `CT` est modal.
  - ⚠️ `CT` n'est pas dans la liste des interpolations que le manuel associe à
    l'orientation (*Notions complémentaires*, §6.2.3 : `G1`, `G2`, `G3`, `CIP`, `POLY`)
    : un axe `B`/`C` dans un bloc `CT` est à confirmer en simulation.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §9.6.7 (raccordement tangentiel, `CT`).

---

### G110 / G111 / G112, AP=, RP= — Coordonnées polaires

- **Rôle** : programmer des points par **angle et rayon** autour d'un **pôle**.
  Idéal pour les perçages et découpes sur un cercle.
- **Syntaxe** :
  ```gcode
  G111 X… Y…        ; pole en absolu, par rapport a l'origine piece
  G110 X… Y…        ; pole par rapport a la derniere position programmee
  G112 X… Y…        ; pole par rapport au dernier pole
  G1 AP=angle RP=rayon       ; deplacement en polaire
  G2/G3 AP=angle RP=rayon    ; arc autour du pole
  ```
- **Paramètres** :

  | Paramètre | Signification |
  |---|---|
  | `AP=` | Angle polaire en degrés, compté depuis l'abscisse du plan actif |
  | `RP=` | Rayon polaire (distance au pôle) |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G17 G90 G111 X50 Y50    ; pole au centre (50,50)
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 AP=0 RP=30 Z20.000   ; point a 0 deg, rayon 30 -> (80,50)
  N40 G0 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G3 AP=90 Z1.000 F1500   ; arc autour du pole jusqu'a 90 deg -> (50,80)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 Z20.000   ; degagement
  N70 G0 AP=180 Z20.000       ; meme rayon, 180 deg (AP/RP modaux)
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G17 G90 G111 X50 Y50    ; pole au centre (50,50)
  N20 G0 AP=0 RP=30 Z20.000 B0.000 C0.000   ; point a 0 deg, rayon 30 -> (80,50)
  N40 G0 AP=0 RP=30 Z1.000 B0.000 C0.000    ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G3 AP=90 RP=30 Z1.000 B15.000 C0.000 F1500   ; arc autour du pole, la tete pivote (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 AP=90 RP=30 Z20.000 B15.000 C0.000  ; degagement
  N70 G0 AP=90 RP=30 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : définir le pôle juste avant la série de points, puis
  programmer en `AP=`/`RP=`.
  ```gcode
  N10 G111 X100 Y100
  N20 G0 AP=0 RP=40
  ; percage / petit contour (cycles TC_)
  N30 G0 AP=60
  ; ...
  ```
- **Pièges** :
  - `AP` et `RP` sont **mémorisés** : un bloc qui ne programme que `AP` garde le
    dernier `RP`.
  - Le pôle est lié au **plan actif**. Changer de plan change l'interprétation.
  - Ne pas mélanger cotes cartésiennes et polaires dans un même bloc.
  - ⚠️ Un axe `B`/`C` dans un bloc en coordonnées polaires n'est pas décrit par le
    manuel : à confirmer en simulation.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §9.3 et §9.6.5 (coordonnées polaires).

---

### CALCDAT — Calculer un cercle à partir de 3 ou 4 points

- **Rôle** : calculer le centre et le rayon d'un cercle qui passe par trois (ou quatre)
  points connus, par exemple pour retrouver le centre d'un trou.
- **Syntaxe** :
  ```gcode
  <etat>=CALCDAT(<points>,<nombre>,<resultat>)
  ```
- **Paramètres** :

  | Élément | Signification (*Notions complémentaires* §17.6) |
  |---|---|
  | `<points>` | Tableau `REAL[3,2]` ou `REAL[4,2]` : les points, en deux coordonnées (abscisse, ordonnée) |
  | `<nombre>` | Nombre de points utilisés : 3 ou 4 |
  | `<resultat>` | Tableau `REAL[3]` : `[0]` abscisse du centre, `[1]` ordonnée du centre, `[2]` rayon |
  | `<etat>` | `BOOL` : `TRUE` si les points sont sur un cercle, `FALSE` sinon |

  Avec quatre points qui ne sont pas exactement sur un cercle, le centre et le rayon
  sont des moyennes.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEF REAL PTS[3,2]=SET(20,50, 50,40, 65,20)    ; trois points du trou (valeurs d'exemple)
  DEF REAL RES[3]
  DEF BOOL OK
  N10 OK=CALCDAT(PTS,3,RES)
  N20 IF OK == FALSE
  N30   SETAL(65020)                            ; points non situes sur un cercle
  N40 ELSE                       ; decoupe seulement si le controle est bon
  N50 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N60 G0 X=RES[0]+RES[2] Y=RES[1] Z20.000       ; au-dessus du bord du trou
  N70 G0 X=RES[0]+RES[2] Y=RES[1] Z1.000        ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N80 G2 X=RES[0]+RES[2] Y=RES[1] Z1.000 I=-RES[2] J0 F2000   ; cercle complet recalcule
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X=RES[0]+RES[2] Y=RES[1] Z20.000       ; degager
  ENDIF
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF REAL PTS[3,2]=SET(20,50, 50,40, 65,20)    ; valeurs d'exemple
  DEF REAL RES[3]
  DEF BOOL OK
  N10 OK=CALCDAT(PTS,3,RES)
  N20 IF OK == FALSE
  N30   SETAL(65020)
  N40 ELSE                       ; decoupe seulement si le controle est bon
  N50 G0 Z20.000   ; monter sur place
  N60 G0 X=RES[0]+RES[2] Y=RES[1] Z20.000 B0.000 C0.000
  N70 G0 X=RES[0]+RES[2] Y=RES[1] Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N80 G1 X=RES[0]+RES[2] Y=RES[1]+5 Z1.000 B15.000 C0.000 F1500   ; la tete pivote en coupant (biseau d'entree)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X=RES[0]+RES[2] Y=RES[1]+5 Z20.000 B15.000 C0.000   ; degager, angles repetes
  N100 G0 X=RES[0]+RES[2] Y=RES[1]+5 Z20.000 B0.000 C0.000   ; tete verticale
  ENDIF
  ```
- **Où l'insérer** : en début de programme, après avoir obtenu les points (mesure ou
  calcul), avant le contour ; les `DEF` en tête :
  ```gcode
  DEF REAL PTS[3,2], RES[3]
  DEF BOOL OK
  ; ... remplir PTS (mesure ou calcul) ...
  N10 OK=CALCDAT(PTS,3,RES)
  N20 G0 Z20.000                ; valeur d'exemple
  N30 G0 X=RES[0] Y=RES[1] Z20.000
  N40 G0 X=RES[0] Y=RES[1] Z1.000               ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X=RES[0]+5 Y=RES[1] Z1.000 F2000       ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X=RES[0]+5 Y=RES[1] Z20.000
  N70 M30
  ```
- **Pièges** :
  - **Tester l'état** avant d'utiliser le résultat : si les points ne sont pas sur un
    cercle, le centre et le rayon n'ont pas de sens.
  - Les points doivent être différents ; les variables doivent être déclarées avant
    l'appel (§17.6).
  - Le calcul se fait dans le plan (deux coordonnées) : en 3D, il ne tient pas compte de
    l'inclinaison de la tête.
  - `INTERSEC` (§17.4), cité dans le même chapitre, calcule l'intersection de deux
    éléments de contour, mais seulement à partir de tables préparées par `CONTPRON`
    (programmes d'enlèvement de matière) : il n'est pas détaillé ici.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, §17.6 (et §17.4
  pour `INTERSEC`).
