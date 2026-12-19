# Plans, cotation et unités

[← Déplacements](deplacements.md) · Suivant : [Fonctions M →](fonctions-m.md)

> ⚠️ **Sécurité** : les extraits ci-dessous déplacent des axes. Ce sont des exemples
> pédagogiques **non testés sur machine**. Validez-les en simulation, puis à vide.

Ces fonctions ne déplacent rien par elles-mêmes. Elles fixent **comment la CN
interprète les cotes** des blocs suivants. Elles sont **modales**. Programmez-les
toujours explicitement en tête de programme.

---

### G17 / G18 / G19 — Choix du plan de travail

- **Rôle** : choisir le plan dans lequel se font les arcs et la correction de rayon,
  et donc l'axe perpendiculaire (direction de l'outil).
- **Syntaxe** :
  ```gcode
  G17    ; plan XY, axe perpendiculaire Z
  G18    ; plan ZX, axe perpendiculaire Y
  G19    ; plan YZ, axe perpendiculaire X
  ```
- **Paramètres** : aucun.

  | Fonction | Plan | Axe perpendiculaire | Centre d'arc |
  |---|---|---|---|
  | `G17` | X / Y | Z | `I`, `J` |
  | `G18` | Z / X | Y | `K`, `I` |
  | `G19` | Y / Z | X | `J`, `K` |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G17 G90 G71             ; plan XY (decoupe a plat), cotation, unite
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X40.000 Y20.000 Z20.000
  N40 G0 X40.000 Y20.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N50 G3 X60.000 Y40.000 Z1.000 I0 J20 F1500   ; arc dans le plan XY
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G17 G90 G71             ; plan XY : les arcs restent dans XY
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X40.000 Y20.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N50 G0 X40.000 Y20.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N60 G3 X60.000 Y40.000 Z1.000 B15.000 C0.000 I0 J20 F1500   ; arc dans XY, la tete pivote en coupant (B change)
  ```
- **Où l'insérer** : en début de programme, avec les autres états initiaux, et
  avant toute correction de saignée ou tout arc.
  ```gcode
  N10 G17 G90 G71       ; plan, cotation, unite
  N20 G54
  ```
- **Pièges** :
  - Changer de plan pendant que la correction de rayon est active (`G41`/`G42`)
    n'est pas autorisé. Annuler d'abord avec `G40`.
  - En 5 axes avec transformation, le « plan » suit le repère de travail, qui peut
    être incliné (voir [Orientation de la tête](../02-sinumerik/orientation-tete.md)).
  - Le plan actif par défaut au démarrage dépend des paramètres machine. Ne pas
    s'y fier.
  - Repère tourné (`ROT`, `AROTS`) : les plans tournent avec le repère ; la correction
    de longueur reste, par défaut, liée au plan **non tourné** (*Notions de base*, §8.2
    et §10.6).
  - Avec la transformation 5 axes ([Orientation de la
    tête](../02-sinumerik/orientation-tete.md)), choisir le plan avant de l'activer :
    `G17` pour un outil dont l'orientation de base est selon Z (*Notions
    complémentaires*, §6.2.2).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §8.2 (G17/G18/G19).

---

### G90 / G91 / AC() / IC() — Cotation absolue / relative

- **Rôle** : `G90` interprète les cotes **par rapport à l'origine active** (absolu).
  `G91` les interprète **par rapport à la position précédente** (relatif, ou
  incrémental).
- **Syntaxe** :
  ```gcode
  G90                   ; cotation absolue (modale)
  G91                   ; cotation relative (modale)
  X=AC(valeur)          ; absolu pour cet axe, dans ce bloc seulement
  X=IC(valeur)          ; relatif pour cet axe, dans ce bloc seulement
  ```
- **Paramètres** :

  | Écriture | Portée |
  |---|---|
  | `G90` / `G91` | Tous les axes, modal |
  | `AC(…)` | Un seul axe (ou un centre `I`/`J`/`K`), non modal, absolu |
  | `IC(…)` | Un seul axe, non modal, relatif |

  `AC()` et `IC()` s'écrivent sur la **cote de l'axe**, quel que soit le déplacement :
  ils marchent aussi bien en **rapide `G0`** qu'en `G1`, `G2`/`G3` ou `CIP`.

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G90 G0 Z20.000   ; hauteur de securite, en absolu (valeur d'exemple)
  N20 G0 X10.000 Y10.000 Z20.000   ; position absolue (10,10)
  N30 G0 X10.000 Y10.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G91 G1 X20.000 Y0.000 Z0.000 F2000   ; en G91 : +20 en X, 0 en Y et Z -> X = 30
  N50 G90                     ; retour en absolu
  N60 G1 X50.000 Y=IC(5) Z1.000   ; X absolu 50, Y relatif +5
  N70 G2 X60.000 Y25.000 Z1.000 I=AC(60) J=AC(15)   ; quart de cercle, centre (60,15) en absolu
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X60.000 Y25.000 Z=IC(19)   ; degagement relatif de 19 mm -> Z = 20
  N90 G0 X=IC(30) Y=IC(-10) Z=IC(0)   ; rapide relatif, sans quitter G90
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G90 G0 X10.000 Y10.000 Z20.000 B0.000 C0.000   ; approche, en absolu (valeurs d'exemple)
  N40 G0 X10.000 Y10.000 Z1.000 B0.000 C0.000        ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X=IC(20) Y=IC(0) Z1.000 B20.000 C0.000 F2000 ; X relatif +20 (X = 30), B absolu 20
  N60 G1 X=IC(30) Y=IC(0) Z1.000 B=IC(-10) C0.000     ; X +30 (X = 60), B relatif -10 -> B = 10
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X60.000 Y10.000 Z=IC(19) B10.000 C0.000      ; degagement relatif -> Z = 20
  N80 G0 X60.000 Y10.000 Z20.000 B0.000 C0.000        ; tete verticale
  N90 G0 X60.000 Y10.000 Z20.000 B0.000 C0.000 C1=IC(90)   ; (tube) vireur +90 deg, tete degagee
  ```
- **Où l'insérer** : `G90` en début de programme. `G91` localement, typiquement dans
  un sous-programme qui découpe un motif répétable, et alors revenir en `G90` à la
  sortie. Pour un seul déplacement relatif, `IC()` évite de basculer en `G91` : par
  exemple `G0 X=IC(30)` pour passer au motif suivant, ou `G0 Z=IC(20)` pour dégager.
  ```gcode
  N10 G90 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N15 G0 X100.000 Y100.000 Z20.000   ; position du motif
  N20 G0 X100.000 Y100.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N30 G91 G1 X10.000 Y0.000 Z0.000 F2000   ; motif en relatif : 0 = l'axe ne bouge pas
  N40 X0.000 Y10.000 Z0.000
  N50 X-10.000 Y0.000 Z0.000
  N60 X0.000 Y-10.000 Z0.000
  N70 G90                ; retour en absolu
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y100.000 Z20.000   ; degagement (retour au point de depart du motif)
  ```
- **Pièges** :
  - **Oublier de revenir en `G90`** après un passage en `G91` : tous les blocs
    suivants sont décalés. C'est l'une des erreurs les plus dangereuses.
  - **`X=IC(0)` ne veut pas toujours dire « ne pas bouger ».** Juste après un changement
    d'origine ou de frame (`G54`, `TRANS`…), une cote relative parcourt **aussi** le décalage,
    selon la donnée de réglage `SD42440` ; le manuel *Fonctions de base* (chapitre K2) donne
    ce comportement comme réglage par défaut. Pour monter sur place, écrire `G0 Z…` **seul** :
    les axes non écrits ne sont pas programmés. ⚠️ Réglage de la machine à vérifier.
  - Les centres d'arc `I`, `J`, `K` restent **relatifs** par défaut, même en `G90`.
  - Pour les **axes rotatifs**, il existe des écritures spécifiques (`DC`, `ACP`,
    `ACN`) pour choisir le sens de rotation. Voir [Orientation de la tête](../02-sinumerik/orientation-tete.md).
  - Axes rotatifs : pour tourner de plus de 360° dans un bloc, il faut `G91` ou `IC()`
    (*Notions de base*, §8.3.4). ⚠️ `C1` configuré en axe modulo, à vérifier sur la
    machine.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, indications de cotes
  §8.3.1 à §8.3.3 (dont `SD42440`, §8.3.2) ; axes rotatifs `DC`/`ACP`/`ACN` : §8.3.4.

---

### G70 / G71 / G700 / G710 — Unités pouce / métrique

- **Rôle** : choisir l'unité des cotes programmées. `G70` correspond aux pouces,
  `G71` aux millimètres. `G700` et `G710` font la même chose, mais **convertissent
  aussi l'avance `F`**.
- **Syntaxe** :
  ```gcode
  G71     ; cotes en mm
  G70     ; cotes en pouces
  G710    ; cotes ET avance en mm (mm/min)
  G700    ; cotes ET avance en pouces (pouce/min)
  ```
- **Paramètres** : aucun.

  | Fonction | Cotes géométriques | Avance `F` |
  |---|---|---|
  | `G71` / `G70` | mm / pouce | **non convertie** : reste dans l'unité de base de la machine |
  | `G710` / `G700` | mm / pouce | convertie : mm/min / pouce/min |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G17 G90 G71             ; programme en millimetres
  N20 G0 Z20.000   ; 20 mm (valeur d'exemple)
  N30 G0 X100.000 Y50.000 Z20.000   ; cotes en mm
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G17 G90 G71             ; millimetres pour X, Y, Z
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X100.000 Y50.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N50 G0 X100.000 Y50.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N60 G1 X150.000 Y50.000 Z1.000 B20.000 C0.000 F2000   ; X en mm, B en degres : la tete pivote en coupant
  ```
- **Où l'insérer** : en tête de programme, avec `G17 G90`.
- **Pièges** :
  - **`G70` ne convertit pas l'avance.** Un programme en pouces écrit avec `G70`
    garde son `F` dans l'unité de base de la machine (en général des mm/min).
    Utiliser `G700` pour que `F` soit aussi en pouces.
  - L'unité de base de la machine est fixée par paramètre machine. Sur une machine
    européenne, c'est presque toujours le millimètre. ⚠️ À confirmer.
  - Ne correspond pas aux `G20`/`G21` de Fanuc (voir
    [Comparaison Fanuc](../04-comparaison-fanuc.md)).
  - Les axes rotatifs (`B`, `C`, `C1`) restent en degrés quelle que soit l'unité : dans
    l'exemple `FGROUP` du *Notions de base* §7.1, après `G700`, un `F100` vaut 100
    pouces/min sur l'axe linéaire et 100 degrés/min sur l'axe rotatif.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ unité de base de la machine.
- **Source** : SIEMENS, *840D sl — Notions de base*, indications de cotes (cotation
  en pouces ou en millimètres), §8.3.5.
