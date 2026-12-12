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
  N40 G0 X=IC(0) Y=IC(0) Z20.000                ; monter sur place (valeur d'exemple)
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
  N40 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; monter sur place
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
  N50 G0 X=IC(0) Y=IC(0) Z20.000                ; monter sur place (valeur d'exemple)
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
  N50 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; monter sur place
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
