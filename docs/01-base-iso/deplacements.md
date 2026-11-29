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
  | axes rotatifs | Ex. `B`, `C` selon la machine |

- **Exemple** :
  ```gcode
  N10 G0 X10 Y10        ; positionnement rapide au point de percage
  ```
- **Où l'insérer** : entre deux contours, pour l'approche du point de perçage, et
  pour le dégagement en fin de programme. **Toujours laser éteint.**
  ```gcode
  N10 G90 G0 X10 Y10    ; approche
  ; allumage laser (cycle TC_, parametres selon doc Trumpf)
  N20 G1 X50 F2000      ; decoupe
  ; extinction laser (cycle TC_)
  N30 G0 X100 Y100      ; deplacement vers le contour suivant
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

- **Exemple** :
  ```gcode
  N20 G1 X50 Y10 F2000  ; droite jusqu'a (50,10) a 2000 mm/min
  N30 Y40               ; G1 et F restent actifs (modaux)
  ```
- **Où l'insérer** : dans le contour, une fois le laser allumé.
  ```gcode
  N10 G0 X10 Y10
  ; allumage laser (cycle TC_)
  N20 G1 X50 F2000
  N30 Y40
  N40 X10
  N50 Y10
  ; extinction laser (cycle TC_)
  ```
- **Pièges** :
  - Un premier `G1` sans avance `F` déjà définie déclenche une alarme.
  - Sur une machine laser, l'avance de coupe est en général fournie par la
    **technologie TRUMPF**. ⚠️ Vérifier si un `F` programmé à la main est pris en
    compte ou remplacé par la technologie.
  - Les axes non programmés dans le bloc ne bougent pas : `G1 X50` garde Y et Z
    inchangés.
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

- **Exemple** :
  ```gcode
  ; depart en (40,20) ; quart de cercle antihoraire jusqu'a (60,40), centre (40,40)
  N40 G3 X60 Y40 I0 J20 F1500
  ; cercle complet de rayon 10 centre en (50,50), depart en (40,50)
  N50 G0 X40 Y50
  N60 G2 X40 Y50 I10 J0 F1500
  ```
- **Où l'insérer** : dans un contour, comme `G1`, laser allumé.
  ```gcode
  N10 G17 G90            ; plan XY indispensable pour I/J
  N20 G0 X40 Y20
  ; allumage laser (cycle TC_)
  N30 G3 X60 Y40 I0 J20 F1500
  N40 G1 X60 Y60
  ; extinction laser (cycle TC_)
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
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, commandes de déplacement
  §9.6.2 (centre et point final).

---

**Voir aussi** : [Plans et cotation](plans-cotes-unites.md) ·
[Arcs avancés](../02-sinumerik/arcs-avances.md) ·
[Correction de saignée](../02-sinumerik/correction-saignee.md)
