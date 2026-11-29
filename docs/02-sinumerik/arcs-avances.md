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

- **Exemple** :
  ```gcode
  N10 G0 X0 Y0
  N20 G2 X20 Y0 CR=10 F1500    ; demi-cercle de rayon 10
  N30 G3 X40 Y0 CR=-15         ; arc > 180 deg de rayon 15
  ```
- **Où l'insérer** : dans un contour, à la place d'un `G2`/`G3` avec `I`/`J`, quand
  on connaît le rayon (cas courant sur un plan coté).
- **Pièges** :
  - **Impossible de programmer un cercle complet** avec `CR=`. Utiliser `I`/`J`.
  - Le signe de `CR` choisit entre deux arcs. Un signe faux donne l'arc
    complémentaire, sans alarme.
  - Si la distance entre départ et arrivée dépasse `2 × CR`, la CN déclenche une alarme.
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

- **Exemple** :
  ```gcode
  N10 G0 X30 Y20
  N20 G3 I-10 J0 AR=90 F1500   ; quart de cercle autour de (20,20)
  ```
- **Où l'insérer** : pour les motifs angulaires (secteurs, oblongs), où l'angle est
  la donnée du plan.
- **Pièges** :
  - Comme avec `CR=`, pas de cercle complet.
  - Le sens (`G2`/`G3`) reste déterminant.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §9.6.4 (angle d'ouverture).

---

### CIP — Arc passant par un point intermédiaire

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

- **Exemple** :
  ```gcode
  N10 G0 X0 Y0 Z0
  N20 CIP X20 Y0 Z0 I1=10 J1=10 K1=0 F1500  ; demi-cercle par (10,10)
  ```
- **Où l'insérer** : utile en 3D, quand l'arc n'est dans aucun des plans
  `G17`/`G18`/`G19`. Les programmes FAO l'utilisent parfois.
- **Pièges** :
  - Les trois points ne doivent pas être alignés.
  - `CIP` est **modal**, comme `G2`/`G3`. Repasser en `G1` pour les droites suivantes.
  - ⚠️ L'interprétation du point intermédiaire en cotation relative (`G91`) est à
    vérifier dans le manuel avant usage.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ comportement en `G91`.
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
- **Exemple** :
  ```gcode
  N10 G1 X20 Y0 F2000
  N20 CT X30 Y10               ; arc tangent a la droite precedente
  ```
- **Où l'insérer** : pour des raccords lisses, sans calcul de centre. Sur un laser,
  par exemple pour une amorce en arc.
- **Pièges** :
  - Le rayon dépend entièrement de la tangente précédente. Si cet élément change,
    l'arc change aussi.
  - `CT` est modal.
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

- **Exemple** :
  ```gcode
  N10 G17 G90 G111 X50 Y50     ; pole au centre (50,50)
  N20 G0 AP=0 RP=30            ; point a 0 deg, rayon 30 -> (80,50)
  N30 G0 AP=45                 ; meme rayon, 45 deg (AP/RP modaux)
  N40 G0 AP=90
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
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §9.3 et §9.6.5 (coordonnées polaires).
