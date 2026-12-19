# Zones de travail

[← Langage SINUMERIK](README.md) · Voir aussi : [Points fixes et référence](points-fixes.md) ·
[Origines et frames](origines-frames.md)

> ⚠️ **Sécurité** : une limite de zone de travail **ne remplace pas** les protections de
> la machine (butées logicielles, zones de protection réglées par TRUMPF). Ne jamais
> désactiver une limite réglée par le constructeur. Extraits **non testés sur machine**.

---

### G25 / G26, WALIMON / WALIMOF — Limitation de la zone de travail

- **Rôle** : interdire à l'outil de sortir d'une zone, définie par une limite basse
  (`G25`) et une limite haute (`G26`) par axe, dans le repère de base.
- **Syntaxe** :
  ```gcode
  G25 X… Y… Z…         ; limites basses (repere de base)
  G26 X… Y… Z…         ; limites hautes (repere de base)
  WALIMON              ; limitation active (reglage par defaut)
  WALIMOF              ; limitation coupee pour tous les axes
  ```
- **Paramètres** :

  | Élément | Signification |
  |---|---|
  | `G25 X… Y… Z…` | Limite basse de chaque axe cité, dans le repère de base |
  | `G26 X… Y… Z…` | Limite haute de chaque axe cité |
  | `WALIMON` / `WALIMOF` | Active / coupe la limitation pour tous les axes |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G25 X0 Y0 Z-5            ; limites basses (valeurs d'exemple, repere de base)
  N20 G26 X1500 Y1000 Z100     ; limites hautes (valeurs d'exemple)
  N30 WALIMON                  ; limitation active
  N40 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N50 G0 X100.000 Y100.000 Z20.000
  N60 G0 X100.000 Y100.000 Z1.000               ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N70 G1 X300.000 Y100.000 Z1.000 F2000         ; reste dans la zone
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X300.000 Y100.000 Z20.000              ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G25 X0 Y0 Z-5            ; limites basses (valeurs d'exemple, repere de base)
  N20 G26 X1500 Y1000 Z100     ; limites hautes (valeurs d'exemple)
  N30 WALIMON
  N40 G0 Z20.000    ; monter sur place
  N50 G0 X100.000 Y100.000 Z20.000 B0.000 C0.000
  N60 G0 X100.000 Y100.000 Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N70 G1 X300.000 Y100.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote : point surveille a confirmer
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X300.000 Y100.000 Z20.000 B20.000 C0.000   ; degager
  N90 G0 X300.000 Y100.000 Z20.000 B0.000 C0.000    ; tete verticale
  ```
- **Où l'insérer** : en début de programme, avant les déplacements, pour protéger un
  montage ou une zone de la table.
- **Pièges** :
  - Les limites sont exprimées dans le **repère de base**, pas dans le repère pièce
    (*Notions de base*, §14.3.1).
  - Avec une correction de longueur active, c'est la **pointe de l'outil** qui est
    surveillée ; sinon le point de référence du porte-outil. Le rayon n'est pris en
    compte que si un paramètre machine le demande (MD21020) (§14.3.1).
  - Si le point surveillé sort de la zone, le programme s'arrête (§14.3.1).
  - ⚠️ Avec une transformation active, la prise en compte des données d'outil peut
    différer (§14.3.1) ; avec `B`/`C` programmés directement, point surveillé à vérifier.
  - Les valeurs de `G25`/`G26` remplacent celles des données de réglage SD43420/SD43430,
    et peuvent rester actives après un RESET selon un paramètre machine (MD10710)
    (§14.3.1).
  - `G25`/`G26` servent aussi à limiter la vitesse de broche avec l'adresse `S` :
    sans objet sur un laser.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ point surveillé tête inclinée, limites réglées par TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base*, §14.3.1.

---

### WALCS0 … WALCS10 — Limitation dans le repère pièce

- **Rôle** : choisir un groupe de limites de zone exprimées dans le **repère pièce**
  (ou le repère de réglage), au lieu du repère de base.
- **Syntaxe** :
  ```gcode
  WALCS1               ; active le groupe de limites 1 (jusqu'a WALCS10)
  WALCS0               ; desactive le groupe actif
  ```
- **Paramètres** : les limites se règlent par des variables système du canal, par
  groupe et par axe : `$P_WORKAREA_CS_LIMIT_PLUS[groupe, axe]`,
  `$P_WORKAREA_CS_LIMIT_MINUS[…]`, leurs validations `…_PLUS_ENABLE` /
  `…_MINUS_ENABLE`, et le repère `$P_WORKAREA_CS_COORD_SYSTEM[groupe]` (1 = repère pièce,
  3 = repère de réglage).
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 $P_WORKAREA_CS_COORD_SYSTEM[1]=1          ; groupe 1 : repere piece
  N20 $P_WORKAREA_CS_PLUS_ENABLE[1,X]=TRUE
  N30 $P_WORKAREA_CS_LIMIT_PLUS[1,X]=500        ; X ne depasse pas 500 (valeur d'exemple)
  N40 WALCS1                   ; groupe 1 actif
  N50 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N60 G0 X100.000 Y100.000 Z20.000
  N70 G0 X100.000 Y100.000 Z1.000               ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N80 G1 X400.000 Y100.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X400.000 Y100.000 Z20.000              ; degagement
  N100 WALCS0                  ; groupe desactive
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 $P_WORKAREA_CS_COORD_SYSTEM[1]=1          ; groupe 1 : repere piece
  N20 $P_WORKAREA_CS_PLUS_ENABLE[1,X]=TRUE
  N30 $P_WORKAREA_CS_LIMIT_PLUS[1,X]=500        ; valeur d'exemple
  N40 WALCS1
  N50 G0 Z20.000    ; monter sur place
  N60 G0 X100.000 Y100.000 Z20.000 B0.000 C0.000
  N70 G0 X100.000 Y100.000 Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N80 G1 X400.000 Y100.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X400.000 Y100.000 Z20.000 B20.000 C0.000   ; degager
  N100 G0 X400.000 Y100.000 Z20.000 B0.000 C0.000   ; tete verticale
  N110 WALCS0
  ```
- **Où l'insérer** : en début de programme, après l'origine pièce.
- **Pièges** :
  - Le manuel présente cette limitation surtout pour les tours conventionnels
    (*Notions de base*, §14.3.2) : utilité sur un laser à évaluer.
  - Une limite n'agit que si sa validation `…_ENABLE` est à `TRUE`.
  - ⚠️ Écriture de ces variables et usage sur la machine TRUMPF : à vérifier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ usage sur la machine.
- **Source** : SIEMENS, *840D sl — Notions de base*, §14.3.2.

---

### CPROTDEF / NPROTDEF / CPROT / NPROT — Zones de protection

- **Rôle** : définir une zone (par exemple un montage) décrite par un contour, puis l'activer : la CN interdit à l'outil d'y entrer.
- **Syntaxe** :
  ```gcode
  CPROTDEF(n, t, limite3D, plus, moins)   ; debut de definition (zone du canal)
  G0/G1 X… Y…                          ; contour de la zone (non execute)
  EXECUTE(VAR_ERR)                      ; fin de definition
  CPROT(n, etat, dx, dy, dz)            ; activation (NPROT : zone machine)
  ```
- **Paramètres** :

| Paramètre | Signification |
|---|---|
| `n` | Numéro de la zone |
| `t` | `TRUE` : zone liée à l'outil ; `FALSE` : zone liée à la pièce |
| `limite3D`, `plus`, `moins` | Limite dans la 3e dimension : 0 aucune, 1 en plus, 2 en moins, 3 les deux, et ses valeurs |
| `etat` | 0 désactivée, 1 préactivée (par l'automate), 2 activée, 3 préactivée avec arrêt conditionnel |
| `dx`, `dy`, `dz` | Décalage de la zone à l'activation |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEF INT ERR_ZONE
  N05 G17
  N06 CPROTDEF(1, FALSE, 3, 80, -10)          ; zone piece : montage (valeurs d'exemple)
  N07 G0 X200 Y0                              ; contour de la zone, non execute
  N08 G1 X260 Y0
  N09 G1 X260 Y60
  N11 G1 X200 Y60
  N12 G1 X200 Y0
  N13 EXECUTE(ERR_ZONE)
  N14 CPROT(1, 2, 0, 0, 0)                    ; zone active
  N30 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N60 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000                ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF INT ERR_ZONE
  N05 G17
  N06 CPROTDEF(1, FALSE, 3, 80, -10)          ; zone piece : montage (valeurs d'exemple)
  N07 G0 X200 Y0
  N08 G1 X260 Y0
  N09 G1 X260 Y60
  N11 G1 X200 Y60
  N12 G1 X200 Y0
  N13 EXECUTE(ERR_ZONE)
  N14 CPROT(1, 2, 0, 0, 0)                    ; zone active : la tete ne peut pas y entrer
  N30 G0 Z20.000    ; monter sur place
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000     ; degager
  N85 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000      ; tete verticale
  ```
- **Où l'insérer** : en début de programme, avant les mouvements ; la définition avant toute correction, transformation ou frame.
- **Pièges** :
  - Pendant la **définition** : pas de correction de rayon, **pas de transformation**, pas de frame actifs ; pas de `G74`, `G75`, arrêt du prétraitement ni fin de programme (*Notions complémentaires*, §3.1).
  - Les déplacements écrits entre `CPROTDEF` et `EXECUTE` **ne sont pas exécutés** : ils décrivent seulement la zone (§3.1).
  - Entre `CPROTDEF` et `EXECUTE`, ne pas programmer l'axe perpendiculaire au plan (`Z` en `G17`) : le contour se donne en `X Y` seulement (§3.1).
  - Le dernier point du contour doit rejoindre le premier ; un cercle complet se décrit en deux demi-cercles (§3.1).
  - Une zone liée à l'outil doit être **convexe** (§3.1).
  - ⚠️ Zones de protection déjà définies par TRUMPF (tête, montages) : à vérifier avant d'en ajouter.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ zones déjà réglées sur la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §3.1, §3.2.

---

### COLLPAIR / PROTA / PROTS / PROTD — Évitement de collision

- **Rôle** : interroger et piloter, depuis le programme, la surveillance de collision
  de la CN entre des zones de protection décrites dans un modèle de la machine (tête,
  table, montage…).
- **Syntaxe** :
  ```gcode
  RES=COLLPAIR("ZONE_1","ZONE_2")         ; les deux zones forment-elles une paire surveillee ?
  PROTA                                   ; recalculer le modele de collision
  PROTA("R")                              ; idem, et remettre l'etat initial des zones
  PROTS("A","ZONE_1")                     ; etat d'une ou plusieurs zones (bloc seul)
  DIST=PROTD("ZONE_1","ZONE_2",VECT)      ; distance entre deux zones (bloc seul)
  ```
- **Paramètres** :

  | Fonction | Effet (*Notions complémentaires* chapitre 8) |
  |---|---|
  | `COLLPAIR` | Renvoie l'index de la paire si les deux zones sont surveillées ensemble ; une valeur négative sinon (`-2` à `-4` : zone introuvable, `-5` : zones trouvées mais pas en paire) |
  | `PROTA` | Recalcule le modèle après une modification ; avec `"R"`, remet toutes les zones dans leur état initial |
  | `PROTS(état, zones…)` | État : `"A"` active, `"I"` inactive, `"P"` préactivée (activation par l'automate), `"R"` état initial ; sans nom de zone : toutes les zones |
  | `PROTD` | Distance entre deux zones (0 en cas de collision), vecteur distance en retour ; sans nom : plus petite distance entre toutes les zones actives et préactivées |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEF INT PAIRE
  DEF REAL DIST, VECT[3]
  N10 PAIRE=COLLPAIR("TETE","MONTAGE")          ; noms de zones d'exemple
  N20 IF PAIRE < 0
  N30   SETAL(65010)                            ; pas de surveillance tete/montage : alarme
  N40 ELSE                       ; decoupe seulement si le controle est bon
  N50 PROTS("A","MONTAGE")                      ; activer la zone du montage
  N60 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N70 G0 X0.000 Y0.000 Z20.000
  N80 STOPRE                                    ; PROTD lit la position de fin du bloc precedent
  N90 DIST=PROTD("TETE","MONTAGE",VECT)         ; distance avant de descendre
  N92 IF DIST < 5                               ; seuil d'exemple (mm)
  N94   MSG("Montage trop pres : verifier avant de continuer")
  N96   M0
  N98 ENDIF
  N100 G0 X0.000 Y0.000 Z1.000                  ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N110 G1 X100.000 Y0.000 Z1.000 F2000          ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N120 G0 X100.000 Y0.000 Z20.000               ; degager
  ENDIF
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF INT PAIRE
  N10 PAIRE=COLLPAIR("TETE","MONTAGE")          ; noms de zones d'exemple
  N20 IF PAIRE < 0
  N30   SETAL(65010)
  N40 ELSE                       ; decoupe seulement si le controle est bon
  N50 PROTS("A","MONTAGE")                      ; la tete va pivoter pres du montage
  N60 G0 Z20.000   ; monter sur place
  N70 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N80 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N90 G1 X100.000 Y0.000 Z1.000 B30.000 C0.000 F1500   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N100 G0 X100.000 Y0.000 Z20.000 B30.000 C0.000   ; degager, angles repetes
  N110 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000    ; tete verticale
  N120 PROTS("R","MONTAGE")                     ; retour a l'etat initial
  ENDIF
  ```
- **Où l'insérer** : en début de programme, avant le premier mouvement près de la zone ;
  `PROTS` et `PROTD` seuls dans leur bloc :
  ```gcode
  N10 PROTS("A","MONTAGE")                      ; nom de zone d'exemple
  N20 G0 Z20.000                ; valeur d'exemple
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000                   ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 F2000           ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X100.000 Y0.000 Z20.000
  N70 PROTS("R","MONTAGE")
  N80 M30
  ```
- **Pièges** :
  - **Tout dépend du modèle de la machine** (fonction « modélisation géométrique de la
    machine ») : les zones, leurs noms et les paires surveillées sont définis à la mise
    en service. Les noms `TETE` et `MONTAGE` sont des exemples. ⚠️ Présence de cette
    option et noms des zones sur la machine TRUMPF : à vérifier.
  - `PROTD` calcule avec les positions de **fin du bloc précédent** ; synchroniser avec
    `STOPRE` si besoin, c'est à la charge du programme (§8.4).
  - Ne pas appeler `PROTA` en simulation (simNCK) : le manuel le conditionne à
    `$P_SIM == FALSE` (§8.2).
  - Ne jamais désactiver (`"I"`) une zone de protection réglée par le constructeur.
  - En 3D, la tête qui pivote est justement le cas où la surveillance compte : elle ne
    remplace pas la vérification du programme.
- **Disponibilité** : fonction Siemens à configurer par le constructeur (évitement de
  collision avec chaînes cinématiques) ; ⚠️ option sous licence : à vérifier.
- **Statut** : ✅ fonctions / ⚠️ présence de l'option et modèle de la machine TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, chapitre 8 (§8.1 à
  §8.4).
