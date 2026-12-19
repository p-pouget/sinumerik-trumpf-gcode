# Correction de saignée (correction de rayon d'outil)

[← Origines et frames](origines-frames.md) · Suivant : [Éléments de contour →](elements-contour.md)

> ⚠️ **Sécurité** : extraits **non testés sur machine**. Simulation, puis marche à vide.

## Le principe sur un laser

Le faisceau enlève une bande de matière : la **saignée**. Si l'on programme la
géométrie exacte de la pièce, la CN doit décaler la trajectoire de la **moitié de
la saignée**, du bon côté : à l'extérieur pour un contour extérieur, à l'intérieur
pour un trou. C'est la **correction de rayon d'outil** de SINUMERIK, où le rayon
d'outil vaut la demi-saignée.

> ⚠️ **TRUMPF** : sur les machines TRUMPF, la correction est en général pilotée par
> les cycles `TC_LASERCORR_ON` / `TC_LASERCORR_OFF`, qui prennent la valeur de
> saignée dans la technologie (voir [Cycles TC_](../03-trumpf/decoupe/1-sources-publiques/cycles-tc-2d.md)).
> Avant d'utiliser `G41`/`G42` directement, vérifier ce que font ces cycles
> ([état des vérifications](../../etat-des-verifications.md)).

---

### G40 / G41 / G42 — Activation de la correction

- **Rôle** : `G41` décale la trajectoire **à gauche** du contour, `G42` **à droite**,
  vu dans le sens de déplacement. `G40` annule la correction.
- **Syntaxe** :
  ```gcode
  G41 G1 X… Y…      ; activation sur un deplacement lineaire
  G42 G1 X… Y…
  G40 G1 X… Y…      ; desactivation sur un deplacement lineaire
  ```
- **Paramètres** :

  | Élément | Signification |
  |---|---|
  | `G41` / `G42` | Côté de la correction |
  | `D…` | Numéro de correcteur qui contient le rayon, quand la correction est gérée par les données d'outil |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G17 G90
  N15 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X-5.000 Y0.000 Z20.000   ; au-dessus du point d'amorce hors piece
  N25 G0 X-5.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N30 G41 G1 X0.000 Y0.000 Z1.000 F2000   ; activation pendant l'approche
  N40 X0.000 Y50.000 Z1.000
  N50 X80.000 Y50.000 Z1.000
  N60 X80.000 Y0.000 Z1.000
  N70 X0.000 Y0.000 Z1.000
  N80 G40 G1 X-5.000 Y-5.000 Z1.000   ; desactivation pendant le degagement
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X-5.000 Y-5.000 Z20.000   ; degagement
  ```
  Contour extérieur parcouru en sens horaire, matière à droite → `G41`.
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G17 G90
  N10 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N15 G0 X-5.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N25 G0 X-5.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N30 G41 G1 X0.000 Y0.000 Z1.000 B0.000 C0.000 F2000   ; activation pendant l'approche, tete verticale
  N40 X0.000 Y50.000 Z1.000 B20.000 C0.000   ; la tete pivote en coupant (correction : a confirmer)
  N50 X80.000 Y50.000 Z1.000 B20.000 C0.000
  N60 G40 G1 X85.000 Y55.000 Z1.000 B0.000 C0.000   ; desactivation, la tete revient
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X85.000 Y55.000 Z20.000 B0.000 C0.000   ; degagement
  ```
- **Où l'insérer** : sur le bloc d'**amorce** (entrée dans la matière) pour
  l'activation, sur le bloc de **sortie** pour la désactivation. Ces blocs doivent
  être des droites (`G0`/`G1`).
- **Pièges** :
  - **Activation sur un arc impossible** : `G0` ou `G1` doit être actif dans le bloc
    de `G40`/`G41`/`G42` (*Notions de base*, §10.1).
  - **Mauvais côté** = pièce trop petite ou trop grande d'une saignée entière.
    Contrôler le côté avec le sens de parcours : contour extérieur horaire → `G41`,
    trou horaire → `G42`.
  - **Rayon intérieur plus petit que la demi-saignée** : la CN ne peut pas suivre
    l'angle (alarme « goulet » / détection de collision). Voir `CDON`/`CDOF` dans le
    manuel.
  - Changer de plan (`G17`…) avec la correction active est interdit.
  - Trop de blocs sans déplacement dans le plan pendant la correction (calculs,
    `M`, messages) perturbe l'anticipation du contour.
  - ⚠️ En 3D, la correction 2D agit dans le plan de travail et ne tient pas compte de
    l'inclinaison de la tête. Siemens prévoit `CUT2D`/`CUT2DF` (*Notions de base*,
    §10.6) et des corrections d'outil 3D (`CUT3DC`…, *Notions complémentaires*, §9.5),
    pensées pour le fraisage : leur intérêt sur un laser n'est pas établi. À vérifier
    sur un programme FAO 5 axes : trajectoire déjà corrigée ou correction par la CN.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ articulation avec `TC_LASERCORR_ON`.
- **Source** : SIEMENS, *840D sl — Notions de base*, §10.1 (`G40`, `G41`, `G42`) ; détection de collision : §10.5.

---

### G450 / G451 — Comportement aux angles extérieurs

- **Rôle** : choisir comment la trajectoire corrigée contourne un **angle
  extérieur**. `G450` insère un **arc de raccordement**, `G451` prolonge les deux
  trajectoires jusqu'à leur **intersection** (angle vif).
- **Syntaxe** :
  ```gcode
  G450 [DISC=valeur]
  G451
  ```
- **Paramètres** :

  | Paramètre | Signification |
  |---|---|
  | `DISC=` | Avec `G450` : déforme le cercle de raccordement vers une intersection (0 = cercle) |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G450                     ; arcs de raccordement aux angles exterieurs
  N15 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X-5.000 Y0.000 Z20.000
  N25 G0 X-5.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N30 G41 G1 X0.000 Y0.000 Z1.000 F2000
  N40 X0.000 Y50.000 Z1.000   ; angle exterieur en (0,50) : arc de raccordement
  N50 X80.000 Y50.000 Z1.000
  N60 G40 G1 X85.000 Y55.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X85.000 Y55.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G450                     ; arcs de raccordement aux angles exterieurs
  N10 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N15 G0 X-5.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N25 G0 X-5.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N30 G41 G1 X0.000 Y0.000 Z1.000 B0.000 C0.000 F2000
  N40 X0.000 Y50.000 Z1.000 B20.000 C0.000   ; la tete pivote en coupant (correction : a confirmer)
  N50 X80.000 Y50.000 Z1.000 B20.000 C0.000
  N60 G40 G1 X85.000 Y55.000 Z1.000 B0.000 C0.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X85.000 Y55.000 Z20.000 B0.000 C0.000   ; degagement
  ```
- **Où l'insérer** : avant l'activation de la correction, avec les états initiaux.
- **Pièges** :
  - Sur un laser, `G450` fait **tourner le faisceau autour de l'angle**, sans
    déplacement de la matière. Le temps passé à l'angle peut brûler l'arête. C'est
    souvent géré par la technologie TRUMPF (réduction de puissance aux angles). ⚠️
  - `G451` peut créer des trajectoires très longues sur des angles aigus.
  - En 3D, sans correction de rayon, `G450`/`G451` n'ont pas d'effet. À un angle, la
    tête peut aussi pivoter sur place, laser allumé (⚠️ effet thermique, réglage
    technologique).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ réglage recommandé par TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base*, §10.3 (`G450`, `G451`, `DISC`).

---

### Approche et retrait en douceur (G147, G247, G347…)

- **Rôle** : générer automatiquement une approche et un retrait **tangentiels**
  (droite, quart ou demi-cercle) autour du point de début du contour.
- **Syntaxe** (principe) :
  ```gcode
  G147 / G247 / G347   ; approche : droite / quart de cercle / demi-cercle
  G148 / G248 / G348   ; retrait correspondant
  DISR=…               ; distance ou rayon d'approche
  ```
- **Paramètres** : voir le manuel. Il en existe d'autres (`DISCL`, `G140`…`G143`, `G340`/`G341`).
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X-10.000 Y-10.000 Z20.000
  N30 G0 X-10.000 Y-10.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G41 G247 X0.000 Y0.000 Z1.000 DISR=3 F2000   ; approche en quart de cercle
  N50 G1 X0.000 Y50.000 Z1.000
  N60 X80.000 Y50.000 Z1.000
  N70 G40 G1 X85.000 Y55.000 Z1.000   ; desactivation
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X85.000 Y55.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X-10.000 Y-10.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X-10.000 Y-10.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G41 G247 X0.000 Y0.000 Z1.000 B0.000 C0.000 DISR=3 F2000   ; approche en quart de cercle, tete verticale
  N50 G1 X0.000 Y50.000 Z1.000 B20.000 C0.000   ; ensuite seulement : la tete pivote en coupant
  N60 X80.000 Y50.000 Z1.000 B20.000 C0.000
  N70 G40 G1 X85.000 Y55.000 Z1.000 B0.000 C0.000   ; desactivation, la tete revient
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X85.000 Y55.000 Z20.000 B0.000 C0.000   ; degagement
  ```
- **Où l'insérer** : sur le bloc d'activation de la correction.
- **Pièges** :
  - ⚠️ sur un laser, l'amorce est une **opération technologique**
  (perçage puis entrée dans le contour), en général générée par la FAO ou les cycles
  TRUMPF. Ne pas mélanger les deux mécanismes sans vérification.
  - ⚠️ En 3D, une approche en douceur avec un axe `B`/`C` qui change dans le même bloc
    n'est pas décrite : faire pivoter la tête dans les blocs suivants.
- **Disponibilité** : Siemens standard.
- **Statut** : ⚠️ syntaxe détaillée à vérifier dans le manuel avant usage.
- **Source** : SIEMENS, *840D sl — Notions de base*, §10.4 (approche et retrait en douceur).

---

### CUT3DC — Correction de rayon 3D

- **Rôle** : faire tenir compte à la correction de rayon (`G41`/`G42`) des changements
  d'orientation de l'outil ; pensée pour le **fraisage** (fraisage en roulant et en
  bout).
- **Syntaxe** :
  ```gcode
  CUT3DC               ; correction 3D, fraisage en roulant (modal)
  CUT3DF / CUT3DFS / CUT3DFF   ; variantes pour le fraisage en bout
  ISD=valeur           ; profondeur d'insertion (avec CUT3DC)
  ```
- **Paramètres** :

  | Instruction | Effet |
  |---|---|
  | `CUT3DC` | Correction 3D le long du contour, orientation variable |
  | `CUT3DFS`, `CUT3DFF` | Fraisage en bout, orientation constante (définie par `G17`…`G19`, avec ou sans frame) |
  | `CUT3DF` | Fraisage en bout avec orientation variable (transformation 5 axes active) |
  | `ISD=` | Profondeur d'insertion de l'outil, prise en compte seulement avec la correction 3D |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI) : CUT3DC n'agit qu'avec elle
  ; tete verticale : la correction 3D revient a la correction 2D habituelle
  N10 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X-5.000 Y0.000 Z20.000
  N30 G0 X-5.000 Y0.000 Z1.000                  ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N40 CUT3DC                   ; correction de rayon 3D choisie
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G41 G1 X0.000 Y0.000 Z1.000 F2000         ; activation sur une droite
  N60 X0.000 Y50.000 Z1.000
  N70 G40 G1 X-5.000 Y55.000 Z1.000             ; desactivation
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X-5.000 Y55.000 Z20.000                ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI) : CUT3DC n'agit qu'avec elle
  N10 G0 Z20.000    ; monter sur place
  N20 G0 X-5.000 Y0.000 Z20.000 B0.000 C0.000
  N30 G0 X-5.000 Y0.000 Z1.000 B0.000 C0.000        ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N40 CUT3DC                   ; correction de rayon 3D choisie
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G41 G1 X0.000 Y0.000 Z1.000 B0.000 C0.000 F2000
  N60 X0.000 Y50.000 Z1.000 B20.000 C180.000    ; la tete pivote en coupant (correction suivie)
  N70 G40 G1 X-5.000 Y55.000 Z1.000 B0.000 C180.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X-5.000 Y55.000 Z20.000 B0.000 C180.000    ; degagement
  ```
- **Où l'insérer** : après l'activation de la transformation et avant `G41`/`G42`, sur
  un contour où l'orientation change.
- **Pièges** :
  - La correction 3D n'agit **que si une transformation 5 axes est sélectionnée**
    (*Notions complémentaires*, §9.5.1). Avec `B`/`C` programmés directement, sans
    transformation, elle ne s'applique pas.
  - Aux angles extérieurs, un arc est toujours inséré : `G450`/`G451` et `DISC` n'ont
    pas d'effet (§9.5.1).
  - La courbure de la trajectoire n'est pas surveillée (§9.5.4).
  - **Sur un laser** : ces corrections sont décrites pour des fraises (rayon d'outil,
    profondeur d'insertion). Leur intérêt pour une saignée laser **n'est pas établi** ;
    en 5 axes, la trajectoire vient en général déjà compensée de la FAO (⚠️ à vérifier
    sur un programme FAO TRUMPF).
- **Disponibilité** : Siemens, avec la transformation 5 axes (option).
- **Statut** : ✅ instruction / ⚠️ intérêt et usage sur un laser TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §9.5.1 et §9.5.4.

---

### NORM / KONT / KONTC / KONTT — Approche et sortie du contour

- **Rôle** : choisir comment l'outil **entre** sur le contour et **en sort** quand la
  correction de rayon (`G41`/`G42`) s'active ou se coupe.
- **Syntaxe** :
  ```gcode
  G41/G42 NORM/KONT/KONTC/KONTT X… Y… Z…
  G40 X… Y… Z…
  ```
- **Paramètres** :

  | Instruction | Approche / sortie |
  |---|---|
  | `NORM` | En droite, outil perpendiculaire au point du contour |
  | `KONT` | En contournant le point de départ ou de fin, selon `G450`/`G451` |
  | `KONTC` | Avec courbure continue (option « interpolation polynomiale ») |
  | `KONTT` | Avec tangente continue (même option) |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X-5.000 Y0.000 Z20.000                 ; amorce hors piece
  N30 G0 X-5.000 Y0.000 Z1.000                  ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G41 NORM G1 X0.000 Y0.000 Z1.000 F2000    ; entree en droite, perpendiculaire
  N50 X0.000 Y50.000 Z1.000
  N60 G40 G1 X-5.000 Y55.000 Z1.000             ; sortie
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X-5.000 Y55.000 Z20.000                ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 Z20.000    ; monter sur place
  N20 G0 X-5.000 Y0.000 Z20.000 B0.000 C0.000
  N30 G0 X-5.000 Y0.000 Z1.000 B0.000 C0.000        ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G41 NORM G1 X0.000 Y0.000 Z1.000 B0.000 C0.000 F2000   ; entree, tete verticale
  N50 X0.000 Y50.000 Z1.000 B20.000 C180.000    ; la tete pivote en coupant (correction : a confirmer)
  N60 G40 G1 X-5.000 Y55.000 Z1.000 B0.000 C180.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X-5.000 Y55.000 Z20.000 B0.000 C180.000    ; degagement
  ```
- **Où l'insérer** : dans le bloc qui active la correction (`G41`/`G42`), en général
  le bloc d'amorce.
- **Pièges** :
  - `KONTC` et `KONTT` demandent l'option « interpolation polynomiale » et n'acceptent
    que des blocs `G1` d'approche et de sortie (*Notions de base*, §10.2).
  - Avec une correction 3D (`CUT3DC`…), `KONTC`/`KONTT` sont remplacés par `NORM` sans
    message d'erreur (§10.2).
  - ⚠️ Sur un laser, l'amorce est une opération technologique (perçage, entrée) gérée par
    la FAO ou les cycles TRUMPF : vérifier avant de changer le mode d'approche.
- **Disponibilité** : Siemens standard (`KONTC`/`KONTT` : option).
- **Statut** : ✅ / ⚠️ usage avec la technologie TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base*, §10.2.

---

### G460 / G461 / G462 — Retrait étendu

- **Rôle** : choisir ce que fait la correction de rayon à l'activation et à la
  désactivation quand la géométrie empêche une intersection normale (contour qui
  risquerait de ne pas être découpé jusqu'au bout).
- **Syntaxe** :
  ```gcode
  G460                 ; detection de collision sur les blocs d'approche et de retrait
  G461                 ; arc auxiliaire autour du point de fin du contour
  G462                 ; prolongement par la tangente de fin (reglage par defaut)
  ```
- **Paramètres** : aucun.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G462                     ; prolongement par la tangente (reglage par defaut)
  N20 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N30 G0 X-5.000 Y0.000 Z20.000
  N40 G0 X-5.000 Y0.000 Z1.000                  ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G41 G1 X0.000 Y0.000 Z1.000 F2000
  N60 X0.000 Y50.000 Z1.000
  N70 G40 G1 X-5.000 Y55.000 Z1.000             ; retrait selon G462
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X-5.000 Y55.000 Z20.000                ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G461                     ; arc auxiliaire autour du point de fin
  N20 G0 Z20.000    ; monter sur place
  N30 G0 X-5.000 Y0.000 Z20.000 B0.000 C0.000
  N40 G0 X-5.000 Y0.000 Z1.000 B0.000 C0.000        ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G41 G1 X0.000 Y0.000 Z1.000 B0.000 C0.000 F2000
  N60 X0.000 Y50.000 Z1.000 B20.000 C180.000    ; la tete pivote en coupant (correction : a confirmer)
  N70 G40 G1 X-5.000 Y55.000 Z1.000 B0.000 C180.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X-5.000 Y55.000 Z20.000 B0.000 C180.000    ; degagement
  ```
- **Où l'insérer** : avant l'activation de la correction, avec les états initiaux.
- **Pièges** :
  - Le comportement à l'approche est **symétrique** de celui au retrait (*Notions de
    base*, §10.4.2).
  - `G462` est le réglage par défaut indiqué par le manuel (§10.4.2) ; ⚠️ réglage réel de
    la machine à vérifier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ réglage par défaut sur la machine.
- **Source** : SIEMENS, *840D sl — Notions de base*, §10.4.2.

---

### CUTCONON / CUTCONOF — Garder la correction de rayon constante

- **Rôle** : suspendre le calcul de la correction de rayon sur quelques blocs, en
  gardant le décalage atteint au dernier bloc corrigé, pour éviter les contours de
  raccordement que la correction ajouterait.
- **Syntaxe** :
  ```gcode
  CUTCONON      ; garder le decalage actuel, sans recalculer
  CUTCONOF      ; reprendre la correction normale
  ```
- **Paramètres** : aucun.

  Au dernier bloc avant `CUTCONON`, l'outil va au point décalé de la fin du bloc. Les
  blocs suivants sont parcourus **sans correction**, mais décalés du vecteur atteint à ce
  point. Le bloc qui contient `CUTCONOF` est corrigé normalement (*Notions de base*
  §10.7).
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X20.000 Y0.000 Z1.000 G42 NORM F2000   ; avance : technologie TRUMPF, F d'exemple
  N50 G1 X30.000 Y0.000 Z1.000
  N60 G1 X30.000 Y20.000 Z1.000
  N70 G1 X10.000 Y20.000 Z1.000 CUTCONON        ; decalage garde a partir d'ici
  N80 G1 X10.000 Y30.000 Z1.000 KONT
  N90 G1 X-10.000 Y30.000 Z1.000 CUTCONOF       ; correction normale reprise
  N100 G1 X-10.000 Y20.000 Z1.000 NORM
  N110 G1 X0.000 Y0.000 Z1.000 G40
  ; extinction laser : cycle TC_, selon doc Trumpf
  N120 G0 X0.000 Y0.000 Z20.000                 ; degager
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 Z20.000   ; monter sur place
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X20.000 Y0.000 Z1.000 B0.000 C0.000 G42 NORM F1500
  N50 G1 X30.000 Y0.000 Z1.000 B10.000 C0.000           ; la tete pivote en coupant
  N60 G1 X30.000 Y20.000 Z1.000 B10.000 C90.000 CUTCONON  ; decalage garde
  N70 G1 X10.000 Y20.000 Z1.000 B15.000 C90.000 CUTCONOF  ; correction reprise
  N80 G1 X0.000 Y0.000 Z1.000 B0.000 C0.000 G40
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000    ; degager
  ```
- **Où l'insérer** : à l'intérieur d'un contour corrigé (`G41`/`G42` actif), autour des
  blocs où la correction ne doit pas être recalculée :
  ```gcode
  N10 G0 Z20.000                ; valeur d'exemple
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000                   ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X20.000 Y0.000 Z1.000 G41 F2000        ; avance : technologie TRUMPF, F d'exemple
  N50 G1 X20.000 Y10.000 Z1.000 CUTCONON
  N60 G1 X25.000 Y10.000 Z1.000 CUTCONOF
  N70 G1 X40.000 Y0.000 Z1.000 G40
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X40.000 Y0.000 Z20.000
  N90 M30
  ```
- **Pièges** :
  - La correction de rayon doit être active avant `CUTCONON` et le reste après
    `CUTCONOF`.
  - Au retour (`CUTCONOF`), la CN insère un bloc droit pour rejoindre le contour corrigé,
    ou un arc de contournement selon `NORM` / `KONT` (voir la fiche
    `NORM`/`KONT`/`KONTC`/`KONTT` ci-dessus).
  - Sur un laser, la saignée est petite : la portion non corrigée garde un décalage
    figé, qui peut être faux si le contour tourne beaucoup.
  - ⚠️ En 3D, la correction avec orientation variable demande la correction d'outil 3D
    (`CUT3DC`) et une transformation ; avec `B`/`C` programmés directement, l'effet est à
    vérifier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ usage en 3D et sur la machine TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base* 03/2013, §10.7.
