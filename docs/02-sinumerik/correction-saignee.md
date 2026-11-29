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
> saignée dans la technologie (voir [Cycles TC_](../03-trumpf/cycles-tc-2d.md)).
> Avant d'utiliser `G41`/`G42` directement, vérifier ce que font ces cycles
> ([a-verifier.md](../03-trumpf/a-verifier.md)).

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

- **Exemple** (contour extérieur parcouru en sens horaire, matière à droite → `G41`) :
  ```gcode
  N10 G17 G90
  N20 G0 X-5 Y0                ; point d'amorce hors piece
  ; allumage laser (cycle TC_)
  N30 G41 G1 X0 Y0 F2000       ; activation pendant l'approche
  N40 Y50
  N50 X80
  N60 Y0
  N70 X0
  N80 G40 G1 X-5 Y-5           ; desactivation pendant le degagement
  ; extinction laser (cycle TC_)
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

- **Exemple** :
  ```gcode
  N10 G450                 ; arcs de raccordement aux angles exterieurs
  N20 G41 G1 X0 Y0 F2000
  ```
- **Où l'insérer** : avant l'activation de la correction, avec les états initiaux.
- **Pièges** :
  - Sur un laser, `G450` fait **tourner le faisceau autour de l'angle**, sans
    déplacement de la matière. Le temps passé à l'angle peut brûler l'arête. C'est
    souvent géré par la technologie TRUMPF (réduction de puissance aux angles). ⚠️
  - `G451` peut créer des trajectoires très longues sur des angles aigus.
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
- **Exemple** :
  ```gcode
  N10 G41 G247 X0 Y0 DISR=3 F2000   ; approche en quart de cercle
  ```
- **Où l'insérer** : sur le bloc d'activation de la correction.
- **Pièges** : ⚠️ sur un laser, l'amorce est une **opération technologique**
  (perçage puis entrée dans le contour), en général générée par la FAO ou les cycles
  TRUMPF. Ne pas mélanger les deux mécanismes sans vérification.
- **Disponibilité** : Siemens standard.
- **Statut** : ⚠️ syntaxe détaillée à vérifier dans le manuel avant usage.
- **Source** : SIEMENS, *840D sl — Notions de base*, §10.4 (approche et retrait en douceur).
