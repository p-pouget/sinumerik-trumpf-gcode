# Déplacements G0, G1, G2, G3

[← Base ISO](README.md) · Suivant : [Plans, cotation, unités →](plans-cotes-unites.md)

> ⚠️ **Sécurité** : les extraits ci-dessous déplacent des axes. Ce sont des exemples
> pédagogiques **non testés sur machine**. Validez-les en simulation, puis à vide
> (laser éteint, avance réduite), avant tout usage réel.

Les quatre fonctions de déplacement de base appartiennent au même **groupe modal**.
Une seule est active à la fois, et elle reste active jusqu'à ce qu'une autre la
remplace.

---

### G0 — Déplacement en rapide

- **Rôle** : déplacer les axes à leur vitesse maximale pour se positionner, **sans
  découper**.
- **Syntaxe** :
  ```gcode
  G0 X… Y… Z…
  ```
- **Paramètres** :

  | Adresse | Signification |
  |---|---|
  | `X`, `Y`, `Z` | Cotes du point d'arrivée (absolues ou relatives selon `G90`/`G91`) |
  | axes rotatifs | Sur la machine de référence : `B`, `C` (tête), `C1` (vireur) |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 X=IC(0) Y=IC(0) Z20.000   ; monter a la hauteur de securite (valeur d'exemple)
  N20 G0 X10.000 Y10.000 Z20.000   ; rapide au-dessus du point de percage
  N30 G0 X10.000 Y10.000 Z1.000   ; descente a la hauteur de coupe (valeur d'exemple)
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N10 G0 X10.000 Y10.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X10.000 Y10.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X60.000 Y10.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X60.000 Y10.000 Z20.000 B20.000 C0.000   ; remonter AVANT de remettre la tete droite
  N70 G0 X60.000 Y10.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : entre deux contours, pour l'approche du point de perçage, et pour
  le dégagement en fin de programme. **Toujours laser éteint.** Les hauteurs sont des
  valeurs d'exemple : sur la machine, la régulation de hauteur TRUMPF fixe la hauteur
  réelle (⚠️).
  ```gcode
  N05 G90 G0 X=IC(0) Y=IC(0) Z20.000   ; monter a la hauteur de securite (valeur d'exemple)
  N10 G0 X10.000 Y10.000 Z20.000   ; approche au-dessus du point de percage
  N15 G0 X10.000 Y10.000 Z1.000   ; descente a la hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N20 G1 X50.000 Y10.000 Z1.000 F2000   ; decoupe
  ; extinction laser : cycle TC_, selon doc Trumpf
  N25 G0 X50.000 Y10.000 Z20.000   ; remonter AVANT de se deplacer
  N30 G0 X100.000 Y100.000 Z20.000   ; deplacement vers le contour suivant
  ```
- **Pièges** :
  - L'avance `F` programmée n'agit pas en `G0`. La vitesse est fixée par les
    paramètres machine, et elle reste réglable au potentiomètre de rapide.
  - Selon la configuration de la machine, la trajectoire en rapide n'est pas
    forcément une droite : chaque axe peut aller à sa vitesse maximale
    (interpolation non linéaire, `RTLIOF` / `RTLION`). ⚠️ Comportement à vérifier
    sur la machine.
  - En 5 axes, un rapide avec changement d'orientation de la tête peut balayer un
    grand volume. **Risque de collision** avec la pièce ou le montage.
  - En 3D : monter en `Z` **avant** de faire pivoter la tête, faire les rapides tête
    dégagée, dégager avant de tourner le vireur `C1`.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ (`G0`) / ⚠️ interpolation du rapide propre à la machine.
- **Source** : SIEMENS, *840D sl — Notions de base*, §9.4 (G0, RTLION, RTLIOF).

---

### G1 — Interpolation linéaire

- **Rôle** : déplacer l'outil en **ligne droite** à l'avance `F`. C'est le
  mouvement de découpe de base.
- **Syntaxe** :
  ```gcode
  G1 X… Y… Z… F…
  ```
- **Paramètres** :

  | Adresse | Signification |
  |---|---|
  | `X`, `Y`, `Z` | Cotes du point d'arrivée |
  | `F` | Avance sur la trajectoire (mm/min par défaut, voir [Avance F](avance-blocs-commentaires.md)) |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X10.000 Y10.000 Z20.000
  N30 G0 X10.000 Y10.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X50.000 Y10.000 Z1.000 F2000   ; droite jusqu'a (50,10) a 2000 mm/min
  N50 X50.000 Y40.000 Z1.000   ; G1 et F restent actifs (modaux)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X50.000 Y40.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N10 G0 X10.000 Y10.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X10.000 Y10.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y10.000 Z1.000 B20.000 C0.000 F2000   ; droite en X, la tete pivote en coupant (B : 0 -> 20)
  N60 X100.000 Y10.000 Z1.000 B20.000 C0.000   ; B reste a 20 : biseau constant
  N70 X100.000 Y40.000 Z1.000 B20.000 C90.000   ; la tete pivote en coupant (C change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y40.000 Z20.000 B20.000 C90.000   ; degagement
  N90 G0 X100.000 Y40.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : dans le contour, laser allumé, à la hauteur de coupe.
  ```gcode
  N10 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N15 G0 X10.000 Y10.000 Z20.000
  N20 G0 X10.000 Y10.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N30 G1 X50.000 Y10.000 Z1.000 F2000
  N40 X50.000 Y40.000 Z1.000
  N50 X10.000 Y40.000 Z1.000
  N60 X10.000 Y10.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X10.000 Y10.000 Z20.000   ; degagement
  ```
- **Pièges** :
  - Un premier `G1` sans avance `F` déjà définie déclenche une alarme.
  - Sur une machine laser, l'avance de coupe est en général fournie par la
    **technologie TRUMPF**. ⚠️ Vérifier si un `F` programmé à la main est pris en
    compte ou remplacé par la technologie.
  - Les axes non programmés dans le bloc ne bougent pas : `G1 X50` garde Y et Z
    inchangés.
  - En 3D, `B` et `C` se programment dans le même `G1` que `X`, `Y`, `Z` : ils arrivent
    en même temps à leur valeur de fin de bloc (exemple avec un axe rotatif, *Notions de
    base*, §7.1, `FGROUP`).
  - En 3D, sans transformation, `X`, `Y`, `Z` sont les positions des axes : quand `B` ou
    `C` bougent, la buse se déplace avec la tête. Les angles et les cotes qui vont avec
    viennent de la FAO : les exemples ci-dessus sont des valeurs d'exemple, ne pas
    retoucher un programme FAO à la main (risque de collision).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ interaction avec la technologie TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base*, §9.5 (G1).

---

### G2 / G3 — Interpolation circulaire

- **Rôle** : décrire un arc de cercle. `G2` tourne dans le **sens horaire**, `G3`
  dans le **sens trigonométrique** (antihoraire).
- **Syntaxe** (centre + point final) :
  ```gcode
  G2 X… Y… I… J… F…
  G3 X… Y… I… J… F…
  ```
- **Paramètres** :

  | Adresse | Signification |
  |---|---|
  | `X`, `Y` (`Z`) | Point d'arrivée de l'arc, dans le plan actif |
  | `I`, `J`, `K` | Position du **centre**, par défaut **relative au point de départ** (I sur X, J sur Y, K sur Z) |
  | `F` | Avance |

  D'autres façons de définir un arc existent : rayon `CR=`, angle `AR=`, point
  intermédiaire `CIP`, arc tangent `CT`. Elles sont présentées dans
  [Arcs avancés](../02-sinumerik/arcs-avances.md).

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G17 G90                 ; plan XY indispensable pour I/J
  N20 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X40.000 Y20.000 Z20.000
  N40 G0 X40.000 Y20.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G3 X60.000 Y40.000 Z1.000 I0 J20 F1500   ; quart de cercle antihoraire, centre (40,40)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X60.000 Y40.000 Z20.000   ; degagement
  N70 G0 X40.000 Y50.000 Z20.000   ; depart du cercle de centre (50,50)
  N80 G0 X40.000 Y50.000 Z1.000
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N90 G2 X40.000 Y50.000 Z1.000 I10 J0   ; cercle complet de rayon 10
  ; extinction laser : cycle TC_, selon doc Trumpf
  N100 G0 X40.000 Y50.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G17 G90                 ; plan XY
  N15 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N20 G0 X40.000 Y20.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N50 G0 X40.000 Y20.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G3 X60.000 Y40.000 Z1.000 B15.000 C0.000 I0 J20 F1500   ; arc, la tete pivote en coupant (B change)
  N70 G3 X40.000 Y60.000 Z1.000 B15.000 C90.000 I-20 J0   ; suite de l'arc, C change
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X40.000 Y60.000 Z20.000 B15.000 C90.000   ; degagement
  N90 G0 X40.000 Y60.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : dans un contour, comme `G1`, laser allumé.
  ```gcode
  N10 G17 G90            ; plan XY indispensable pour I/J
  N15 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X40.000 Y20.000 Z20.000
  N25 G0 X40.000 Y20.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N30 G3 X60.000 Y40.000 Z1.000 I0 J20 F1500
  N40 G1 X60.000 Y60.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X60.000 Y60.000 Z20.000   ; degagement
  ```
- **Pièges** :
  - **I, J, K sont relatifs au point de départ**, même en `G90`. Pour une cote de
    centre absolue, écrire `I=AC(…)` (voir [cotation](plans-cotes-unites.md)).
  - Le sens horaire ou antihoraire se juge **en regardant le plan depuis le côté
    positif de l'axe perpendiculaire** (en `G17`, depuis +Z vers le bas).
  - Si le point final n'est pas exactement sur le cercle défini par le centre, la
    CN déclenche une alarme au-delà d'une tolérance fixée par paramètre machine.
    Attention aux arrondis quand on calcule les cotes à la main.
  - L'arc se trace dans le **plan actif** (`G17`/`G18`/`G19`). Un mauvais plan donne
    un arc dans la mauvaise direction ou une alarme.
  - En 3D, l'arc reste tracé dans le **plan actif** ; `B`/`C` programmés dans le bloc
    changent pendant l'arc. ⚠️ Le manuel montre un axe linéaire ajouté à un arc (hélice,
    *Notions de base*, §9.7) : pour un axe rotatif de la tête, comportement à confirmer
    en simulation.
  - `RND` insère un arc qui n'est pas écrit dans le programme : on ne peut pas y donner
    d'angle de tête. Si la tête doit pivoter dans l'arrondi, écrire l'arc explicitement.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, commandes de déplacement
  §9.6.2 (centre et point final).

---

**Voir aussi** : [Plans et cotation](plans-cotes-unites.md) ·
[Arcs avancés](../02-sinumerik/arcs-avances.md) ·
[Correction de saignée](../02-sinumerik/correction-saignee.md)
