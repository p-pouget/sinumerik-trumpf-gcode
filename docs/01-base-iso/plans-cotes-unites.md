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

- **Exemple** :
  ```gcode
  N10 G17               ; travail dans le plan XY (cas de la decoupe a plat)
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
    être incliné (voir [5 axes](../02-sinumerik/5-axes.md)).
  - Le plan actif par défaut au démarrage dépend des paramètres machine. Ne pas
    s'y fier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §8.2 (G17/G18/G19).

---

### G90 / G91 — Cotation absolue / relative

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

- **Exemple** :
  ```gcode
  N10 G90 G0 X10 Y10     ; position absolue (10,10)
  N20 G91 G1 X20 F2000   ; avance de +20 en X -> X = 30
  N30 G90                ; retour en absolu
  N40 G1 X50 Y=IC(5)     ; X absolu 50, Y relatif +5
  N50 G2 X60 Y25 I=AC(60) J=AC(15) ; quart de cercle, centre (60,15) en absolu
  ```
- **Où l'insérer** : `G90` en début de programme. `G91` localement, typiquement
  dans un sous-programme qui découpe un motif répétable, et alors revenir en `G90`
  à la sortie.
  ```gcode
  N10 G90 G0 X100 Y100   ; position du motif
  N20 G91                ; motif decrit en relatif
  N30 G1 X10 F2000
  N40 Y10
  N50 X-10
  N60 Y-10
  N70 G90                ; retour en absolu
  ```
- **Pièges** :
  - **Oublier de revenir en `G90`** après un passage en `G91` : tous les blocs
    suivants sont décalés. C'est l'une des erreurs les plus dangereuses.
  - Les centres d'arc `I`, `J`, `K` restent **relatifs** par défaut, même en `G90`.
  - Pour les **axes rotatifs**, il existe des écritures spécifiques (`DC`, `ACP`,
    `ACN`) pour choisir le sens de rotation. Voir [5 axes](../02-sinumerik/5-axes.md).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, indications de cotes
  §8.3.1 à §8.3.3 ; axes rotatifs `DC`/`ACP`/`ACN` : §8.3.4.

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

- **Exemple** :
  ```gcode
  N10 G71               ; programme en millimetres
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
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ unité de base de la machine.
- **Source** : SIEMENS, *840D sl — Notions de base*, indications de cotes (cotation
  en pouces ou en millimètres), §8.3.5.
