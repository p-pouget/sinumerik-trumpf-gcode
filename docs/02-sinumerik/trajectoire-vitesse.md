# Conduite de trajectoire et vitesse

[← Éléments de contour](elements-contour.md) · Suivant : [Variables →](variables.md)

> ⚠️ **Sécurité** : extraits **non testés sur machine**. Ces réglages influencent
> directement la précision et la qualité de coupe. Sur une machine TRUMPF, ils sont
> souvent fixés par la technologie ou la FAO : **ne les modifiez pas sans savoir ce
> qu'ils remplacent**.

## Arrêt précis ou contournage ?

- En **arrêt précis**, les axes s'arrêtent à la fin de chaque bloc. Les angles sont
  vifs, mais la vitesse chute à chaque bloc. Sur un laser, cela crée des points
  chauds et des bavures.
- En **contournage continu**, la CN enchaîne les blocs sans s'arrêter, en anticipant
  (*look-ahead*). La vitesse est fluide et les angles légèrement arrondis.

---

### G60 / G9 — Arrêt précis

- **Rôle** : `G60` active l'arrêt précis de façon **modale**. `G9` le fait pour
  **un seul bloc**.
- **Syntaxe** :
  ```gcode
  G60 [G601 | G602 | G603]
  G1 X… G9
  ```
- **Paramètres** :

  | Fonction | Critère de fin de bloc |
  |---|---|
  | `G601` | Fenêtre d'arrêt précis fine |
  | `G602` | Fenêtre d'arrêt précis grossière |
  | `G603` | Fin d'interpolation (sans attendre l'arrivée des axes) |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G64 G1 X50.000 Y0.000 Z1.000 F3000
  N60 G9 X50.000 Y30.000 Z1.000   ; angle vif en (50,30), arret precis ici seulement
  N70 X0.000 Y30.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X0.000 Y30.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G64 G1 X50.000 Y0.000 Z1.000 B20.000 C0.000 F3000   ; la tete pivote en coupant (B change)
  N60 G9 X50.000 Y30.000 Z1.000 B20.000 C0.000   ; arret precis a l'angle
  N70 X0.000 Y30.000 Z1.000 B20.000 C90.000   ; la tete pivote en coupant (C change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X0.000 Y30.000 Z20.000 B20.000 C90.000   ; degagement
  N95 G0 X0.000 Y30.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : `G9` sur un bloc qui doit finir exactement à sa cote (angle vif
  exigé). `G60` pour des positionnements précis.
- **Pièges** :
  - `G60` sur tout un contour laser ralentit fortement et dégrade la
  coupe aux jonctions.
  - En 3D, un arrêt précis à l'angle n'empêche pas la tête de pivoter : c'est la
    position de la tête programmée à l'angle qui fait la qualité de l'arête.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §11.1 (`G60`, `G9`, `G601`, `G602`, `G603`).

---

### G64, G641, G642, G645 — Contournage continu

- **Rôle** : enchaîner les blocs sans arrêt. Les variantes définissent **comment**
  la CN arrondit les transitions.
- **Syntaxe** :
  ```gcode
  G64                    ; contournage avec reduction de vitesse aux angles
  G641 ADIS=…            ; arrondi avec distance programmee (ADISPOS en G0)
  G642                   ; arrondi respectant des tolerances axiales
  G645                   ; arrondi aux angles et transitions tangentes, avec tolerance
  ```
- **Paramètres** :

  | Paramètre | Signification |
  |---|---|
  | `ADIS=` | Distance d'arrondi pour les blocs d'usinage (`G641`) |
  | `ADISPOS=` | Distance d'arrondi pour les rapides (`G641`) |
  | Tolérances | Pour `G642`/`G645` : paramètres machine ou `CTOL`/`OTOL` |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G642                    ; contournage avec tolerance
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 F3000
  N60 X50.000 Y30.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y30.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G642                    ; contournage avec tolerance
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 B20.000 C0.000 F3000   ; la tete pivote en coupant (B change)
  N60 X50.000 Y30.000 Z1.000 B20.000 C90.000   ; transition arrondie, C change
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y30.000 Z20.000 B20.000 C90.000   ; degagement
  N95 G0 X50.000 Y30.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : en tête de programme ou de contour. C'est le mode normal de
  découpe.
- **Pièges** :
  - **Un arrêt de prétraitement (`STOPRE`, lecture de variables système en temps
    réel, certaines fonctions M) casse le contournage** : la CN s'arrête au milieu
    du contour. Voir [Variables système](variables-systeme.md).
  - ⚠️ Les tolérances par défaut sont fixées par les paramètres machine
    (constructeur).
  - Il existe aussi `G643` et `G644`. Voir le manuel.
  - En 3D, l'arrondi des transitions porte aussi sur l'orientation : `OTOL` fixe la
    tolérance d'orientation pour `G642`, `G643`, `G645` (et pour le compresseur et
    `ORISON`), à côté de `CTOL` pour le contour (*Notions complémentaires*, §10.11). Ces
    valeurs sont effacées en fin de programme et au reset. ⚠️ Réglages TRUMPF.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ tolérances réglées par TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base*, §11.2 (`G64`, `G641`…`G645`, `ADIS`, `ADISPOS`).

---

### ACC[axe]= — Accélération programmable

- **Rôle** : réduire (ou augmenter, dans les limites autorisées) l'accélération d'un
  axe, en pourcentage de sa valeur maximale.
- **Syntaxe** :
  ```gcode
  ACC[X]=pourcentage
  ```
- **Paramètres** : axe et pourcentage, de 1 à 200 % (entier). `ACC[X]=100` revient à la valeur normale.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 ACC[X]=50 ACC[Y]=50     ; dynamique reduite pour une tole fragile
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 F2000
  N60 X50.000 Y30.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X50.000 Y30.000 Z20.000   ; degagement
  N80 ACC[X]=100 ACC[Y]=100   ; retour a la normale
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 ACC[B]=50 ACC[C]=50     ; pivots de la tete adoucis
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  N60 X50.000 Y30.000 Z1.000 B20.000 C90.000   ; la tete pivote en coupant (C change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X50.000 Y30.000 Z20.000 B20.000 C90.000   ; degagement
  N75 G0 X50.000 Y30.000 Z20.000 B0.000 C0.000   ; tete verticale
  N80 ACC[B]=100 ACC[C]=100   ; retour a la normale
  ```
- **Où l'insérer** : avant le passage à adoucir. Revenir à 100 % ensuite.
- **Pièges** :
  - le maintien de la valeur après un reset ou une fin de programme
  est réglé par paramètre machine (*Notions de base*, §7.7). Toujours revenir à 100 % explicitement.
  - ⚠️ `ACC` sur les axes rotatifs de la tête (`ACC[B]`, `ACC[C]`) ou du vireur
    (`ACC[C1]`) : non testé sur la machine (le test 🔧 portait sur les axes linéaires).
- **Disponibilité** : **option sous licence** (*Notions de base*, §7.7), présente sur
  la machine de référence du dépôt.
- **Statut** : ✅ 🔧 testé sur machine (décembre 2026)
- **Source** : SIEMENS, *840D sl — Notions de base*, §7.7 (`ACC`, option).

---

### OVR / OVRRAP / OVRA — Correction de vitesse programmée

- **Rôle** : faire, depuis le programme, ce que fait l'opérateur avec les
  potentiomètres du pupitre : ralentir (ou accélérer jusqu'à 200 %) un type de
  déplacement. Il y a trois instructions, une par type de déplacement.
- **Syntaxe** :
  ```gcode
  OVR=pourcentage            ; deplacements d'usinage (G1, G2, G3) a l'avance F
  OVRRAP=pourcentage         ; deplacements en rapide (G0)
  OVRA[axe]=pourcentage      ; un axe de positionnement, deplace seul (avance FA)
  ```
- **Les trois instructions** :

  | | `OVR` | `OVRRAP` | `OVRA[axe]` |
  |---|---|---|---|
  | **Ralentit** | les déplacements d'usinage `G1`, `G2`, `G3` | les déplacements en rapide `G0` | un **axe de positionnement**, c'est-à-dire un axe déplacé seul, en dehors de la trajectoire, à sa propre avance `FA` |
  | **Sur un laser** | la **coupe** : la tête avance laser allumé | les **positionnements** entre deux contours, laser éteint | un axe qui bouge indépendamment de la tête, par exemple un axe rotatif ou un axe d'automatisation, selon la machine |
  | **N'agit pas sur** | les rapides | la coupe | les axes de la trajectoire |
  | **Équivalent pupitre** | potentiomètre d'avance | potentiomètre de rapide | — |
  | **Usage typique** | ralentir un passage délicat | marche à vide d'un nouveau programme | ralentir un axe auxiliaire |
  | **Valeur** | pourcentage entier, jusqu'à 200 % | idem | idem, avec le nom de l'axe entre crochets |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 OVRRAP=25              ; mise au point : rapides a 25 %
  N15 G0 Z20.000   ; hauteur de securite (valeur d'exemple), a 25 %
  N20 G0 X10.000 Y10.000 Z20.000   ; rapide ralenti (OVRRAP), coupe non concernee
  N25 G0 X10.000 Y10.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N30 G1 X100.000 Y10.000 Z1.000 F2000   ; coupe a 2000 mm/min (OVR = 100 %)
  N40 OVR=50                 ; passage delicat : coupe a 50 %
  N50 X100.000 Y50.000 Z1.000   ; 1000 mm/min si le potentiometre est a 100 %
  N60 OVR=100                ; retour a la normale pour la coupe
  ; extinction laser : cycle TC_, selon doc Trumpf
  N65 G0 X100.000 Y50.000 Z20.000   ; remonter (valeur d'exemple)
  N70 G0 X0.000 Y0.000 Z20.000   ; rapide, toujours a 25 %
  N80 OVRRAP=100             ; retour a la normale pour les rapides
  ```
  Exemple `OVRA` : `OVRA[C1]=70` ramènerait le vireur `C1` à 70 % de son avance, **si**
  `C1` est déplacé comme axe de positionnement (⚠️ à confirmer sur la machine).
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 OVRRAP=25              ; mise au point : rapides a 25 %
  N10 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N15 G0 X10.000 Y10.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N25 G0 X10.000 Y10.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N30 G1 X100.000 Y10.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant, OVR = 100 %
  N40 OVR=50                 ; pivot important : coupe a 50 %
  N50 X100.000 Y50.000 Z1.000 B20.000 C90.000   ; la tete pivote en coupant (C change), a 50 %
  N60 OVR=100                ; retour a la normale pour la coupe
  ; extinction laser : cycle TC_, selon doc Trumpf
  N65 G0 X100.000 Y50.000 Z20.000 B20.000 C90.000   ; remonter (valeur d'exemple)
  N68 G0 X100.000 Y50.000 Z20.000 B0.000 C0.000   ; tete verticale, a 25 %
  N80 OVRRAP=100             ; retour a la normale pour les rapides
  ```
- **Où l'insérer** :
  - `OVR` : juste avant le passage de coupe à ralentir, et `OVR=100` juste après ;
  - `OVRRAP` : en tête d'un programme en cours de mise au point, et `OVRRAP=100` à la
    fin (ou on supprime la ligne une fois le programme validé) ;
  - `OVRA` : avant le déplacement de l'axe concerné.
- **Pièges** :
  - La valeur **se combine** avec le potentiomètre de l'opérateur : avec `F1000`, le
    potentiomètre à 80 % et `OVR=50`, l'avance réelle est de 400 mm/min (*Notions de
    base*, §7.6).
  - Les vitesses maximales des paramètres machine ne sont **jamais dépassées**, même à
    200 %.
  - Toujours revenir à `OVR=100` / `OVRRAP=100` : sinon les blocs suivants restent
    ralentis.
  - Sur un laser, réduire l'avance sans adapter la technologie change la qualité de
    coupe. ⚠️ Interaction avec la technologie TRUMPF à vérifier.
  - ⚠️ Valeur minimale autorisée : non lisible dans l'extraction du manuel, à confirmer.
  - ⚠️ `OVRA` : quels axes sont des axes de positionnement sur la machine TRUMPF, et
    leurs noms, est à relever. Les axes de la trajectoire, y compris les axes rotatifs
    de la tête en 5 axes, suivent `OVR`, pas `OVRA`.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ 🔧 `OVR` testé sur machine (décembre 2026)
- **Source** : SIEMENS, *840D sl — Notions de base*, §7.6 (`OVR`, `OVRRAP`, `OVRA`).

---

### CFC / CFTCP / CFIN — Avance sur les courbes

- **Rôle** : choisir **où s'applique l'avance `F`** quand la correction de rayon est
  active (`G41`/`G42`) : sur le contour, ou sur le centre de l'outil. Dans un arc, ces
  deux trajectoires n'ont pas la même longueur, donc pas la même vitesse.
- **Syntaxe** :
  ```gcode
  CFC          ; avance constante sur le contour (reglage par defaut)
  CFTCP        ; avance constante sur la trajectoire du centre de l'outil
  CFIN         ; avance constante sur le contour seulement dans les rayons interieurs
  ```
- **Paramètres** :

  | Instruction | L'avance `F` est tenue… | Effet dans les rayons |
  |---|---|---|
  | `CFC` | sur le **contour** (bord de l'outil) | vitesse sur le contour constante (réglage par défaut) |
  | `CFTCP` | sur la trajectoire du **centre de l'outil** | pas de correction d'avance |
  | `CFIN` | sur le contour dans les **rayons intérieurs** (concaves), sinon au centre | avance réduite dans les rayons intérieurs |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X-5.000 Y0.000 Z20.000
  N30 G0 X-5.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G41 G1 X0.000 Y0.000 Z1.000 CFC F2000   ; 2000 mm/min tenus sur le contour
  N50 G2 X20.000 Y20.000 Z1.000 I20 J0   ; rayon : l'avance reste tenue sur le contour
  N60 G40 G1 X25.000 Y25.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X25.000 Y25.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X-5.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X-5.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G41 G1 X0.000 Y0.000 Z1.000 B0.000 C0.000 CFC F2000   ; 2000 mm/min tenus sur le contour
  N50 G2 X20.000 Y20.000 Z1.000 B20.000 C0.000 I20 J0   ; la tete pivote dans le rayon (B change)
  N60 G40 G1 X25.000 Y25.000 Z1.000 B0.000 C0.000   ; la tete revient en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X25.000 Y25.000 Z20.000 B0.000 C0.000   ; degagement
  ```
- **Où l'insérer** : avec l'activation de la correction de rayon, avant le contour.
- **Pièges** :
  - Sans correction de rayon, contour et centre de l'outil sont confondus : ces
    instructions n'ont pas d'effet visible.
  - Sur un laser, le « rayon d'outil » est la demi-saignée : petit. L'écart de vitesse
    reste faible, sauf dans les très petits rayons. ⚠️ Réglage utilisé par la
    technologie TRUMPF à vérifier.
  - Le manuel s'appuie sur l'exemple du fraisage : avec `CFTCP`, un petit rayon
    extérieur fait baisser la vitesse réelle sur le contour (§7.9).
  - ⚠️ En 3D, l'effet de `CFC`/`CFIN` quand la tête pivote dans un rayon n'est pas
    décrit : à vérifier en simulation.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ réglage TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base* 03/2013, §7.9 (`CFTCP`, `CFC`, `CFIN`).

---

### SOFT / BRISK — Profil d'accélération

- **Rôle** : `BRISK` accélère par paliers (rapide, mais avec des à-coups). `SOFT`
  limite les à-coups (*jerk*) pour un mouvement plus doux.
- **Syntaxe** : `SOFT` ou `BRISK` (modal).
- **Paramètres** : aucun.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 SOFT                    ; profil d'acceleration doux
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 F2000
  N60 X50.000 Y30.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y30.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 SOFT                    ; profil doux : moins d'a-coups pendant les pivots
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  N60 X50.000 Y30.000 Z1.000 B20.000 C90.000   ; la tete pivote en coupant (C change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y30.000 Z20.000 B20.000 C90.000   ; degagement
  N95 G0 X50.000 Y30.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : en tête de programme.
- **Pièges** :
  - ⚠️ le profil par défaut est choisi par le constructeur.
  - ⚠️ En 3D, effet de `SOFT` sur les axes de la tête à confirmer sur la machine.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §10.3.1 (`BRISK`, `SOFT`, `DRIVE`).

---

### FFWON / FFWOF — Commande anticipatrice

- **Rôle** : activer (`FFWON`) ou désactiver (`FFWOF`) la **commande anticipatrice**
  des axes, qui réduit l'écart de traînage, donc l'erreur de contour à grande vitesse.
- **Syntaxe** : `FFWON` / `FFWOF`
- **Paramètres** : aucun.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 FFWON                   ; commande anticipatrice active
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 F2000
  N60 X50.000 Y30.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y30.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 FFWON                   ; commande anticipatrice active
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  N60 X50.000 Y30.000 Z1.000 B20.000 C90.000   ; la tete pivote en coupant (C change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y30.000 Z20.000 B20.000 C90.000   ; degagement
  N95 G0 X50.000 Y30.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : en tête de programme.
- **Pièges** :
  - ⚠️ une anticipation mal réglée (réglage du constructeur) peut créer
  des oscillations. Ne pas l'activer si TRUMPF ne l'utilise pas.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ usage recommandé par TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §10.4 (`FFWON`, `FFWOF`).

---

### COMPON / COMPCURV / COMPCAD / COMPOF — Compresseur de blocs

- **Rôle** : regrouper de nombreux petits segments `G1` (typiques de la FAO) en
  courbes lisses, pour gagner en vitesse et en qualité de surface.
- **Syntaxe** :
  ```gcode
  COMPCAD      ; (ou COMPON, COMPCURV) active
  COMPOF       ; desactive
  ```
- **Paramètres** : tolérances par paramètres machine ou `CTOL`.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G642 COMPCAD            ; contournage avec tolerance + compresseur
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X10.000 Y0.500 Z1.000 F3000   ; nombreux petits G1 issus de la FAO...
  N60 X10.500 Y1.200 Z1.000
  N70 X11.000 Y2.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X11.000 Y2.000 Z20.000   ; degagement
  N900 COMPOF
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G642 COMPCAD            ; contournage avec tolerance + compresseur
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X10.000 Y0.500 Z1.000 B1.000 C0.000 F3000   ; petits blocs FAO : la tete pivote un peu a chaque bloc
  N60 X10.500 Y1.200 Z1.000 B1.500 C0.000
  N70 X11.000 Y2.000 Z1.000 B2.000 C0.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X11.000 Y2.000 Z20.000 B2.000 C0.000   ; degagement
  N85 G0 X11.000 Y2.000 Z20.000 B0.000 C0.000   ; tete verticale
  N900 COMPOF
  ```
- **Où l'insérer** : autour d'une suite de petits segments `G1`.
- **Pièges** :
  - Sur un laser, la qualité des **arêtes** est souvent plus importante que la
    fluidité de surface. Le compresseur peut arrondir des détails.
  - ⚠️ Disponibilité selon la configuration ou la licence. À vérifier.
  - En 3D, le compresseur peut aussi lisser l'orientation, avec une tolérance `OTOL`
    (*Notions complémentaires*, §6.6 et §10.11) : c'est le cas typique des programmes
    FAO 5 axes faits de nombreux petits blocs.
- **Disponibilité** : ⚠️ selon la configuration.
- **Statut** : ⚠️ à vérifier sur la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §4.4 (`COMPON`, `COMPCURV`, `COMPCAD`, `COMPOF`).

---

### G4 — Temporisation

- **Rôle** : attendre un temps donné avant de passer au bloc suivant.
- **Syntaxe** :
  ```gcode
  G4 F…        ; temps en secondes
  G4 S…        ; nombre de tours de broche (sans objet sur un laser)
  ```
- **Paramètres** : `F` durée en secondes, dans le bloc `G4` uniquement.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N50 G4 F0.5                 ; attente 0,5 s, laser eteint
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X50.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y0.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N50 G4 F0.5                 ; attente 0,5 s, laser eteint
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X50.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N95 G0 X50.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : dans un **bloc à part**. Par exemple, attendre la stabilisation
  d'un organe.
- **Pièges** :
  - `G4` est non modal, et doit être **seul dans son bloc**.
  - Le `F` de `G4` **ne modifie pas l'avance** programmée.
  - Sur un laser, une temporisation laser allumé perce la tôle. Les temps de
    perçage sont gérés par la technologie TRUMPF (voir aussi `TC_WAIT`).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §14.7 (`G4`, seul dans son bloc, temps en secondes sous `F`).

---

### CTOL / OTOL / ATOL — Tolérances programmées

- **Rôle** : adapter, dans le programme, les tolérances de contour, d'orientation et d'axe utilisées par le compresseur et les arrondis.
- **Syntaxe** :
  ```gcode
  CTOL=valeur          ; tolerance de contour (mm)
  OTOL=valeur          ; tolerance d'orientation (degres)
  ATOL[axe]=valeur     ; tolerance d'un axe
  CTOL=-1              ; valeur negative : retour aux parametres machine
  ```
- **Paramètres** :

| Instruction | Agit sur |
|---|---|
| `CTOL=` | Le compresseur (`COMPON`, `COMPCURV`, `COMPCAD`) et les arrondis, sauf `G641` et `G644` |
| `OTOL=` | La tolérance d'orientation (compresseur, arrondis, `ORISON`) |
| `ATOL[axe]=` | La tolérance d'un axe |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G642 COMPCAD             ; arrondi avec tolerance + compresseur
  N20 CTOL=0.02                ; tolerance de contour (valeur d'exemple)
  N30 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N60 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000                ; degagement
  N90 CTOL=-1                  ; retour aux parametres machine
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G642 COMPCAD             ; arrondi avec tolerance + compresseur
  N20 CTOL=0.02 OTOL=0.5       ; contour et orientation (valeurs d'exemple)
  N30 G0 Z20.000    ; monter sur place
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000     ; degager
  N85 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000      ; tete verticale
  N90 CTOL=-1 OTOL=-1          ; retour aux parametres machine
  ```
- **Où l'insérer** : avant la portion de contour concernée, avec le mode d'arrondi et le compresseur.
- **Pièges** :
  - Les valeurs restent actives jusqu'à une nouvelle valeur ou une valeur **négative** ; elles sont aussi effacées en fin de programme, au RESET du canal et à la remise sous tension (*Notions complémentaires*, §10.11).
  - `CTOL` n'agit pas sur `G641` ni `G644` (§10.11).
  - Les valeurs programmées se lisent sans arrêt du prétraitement avec `$P_CTOL`, `$P_OTOL`, `$PA_ATOL` (−1 si rien n'est programmé) (§10.11).
  - ⚠️ Tolérances réglées par TRUMPF dans la technologie : vérifier avant de les changer.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ réglages TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §10.11.

---

### CPRECON / CPRECOF — Précision de contour programmable

- **Rôle** : réduire automatiquement la vitesse dans les courbes pour tenir une précision de contour donnée.
- **Syntaxe** :
  ```gcode
  CPRECON              ; precision de contour active (modal)
  CPRECOF              ; desactivee
  ```
- **Paramètres** : aucun ; la précision à tenir vient d'une donnée de réglage ou de `CTOL`, selon la configuration (MD20470).
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 CPRECON                  ; la vitesse baisse dans les courbes si besoin
  N30 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N60 G1 X50.000 Y0.000 Z1.000 F2000 G64
  N65 G3 X50.000 Y20.000 Z1.000 I0 J10   ; demi-cercle : vitesse limitee automatiquement
  N70 G1 X100.000 Y20.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y20.000 Z20.000                ; degagement
  N90 CPRECOF
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 CPRECON
  N30 G0 Z20.000    ; monter sur place
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X50.000 Y0.000 Z1.000 B10.000 C0.000 F2000 G64   ; la tete pivote en coupant
  N65 G3 X50.000 Y20.000 Z1.000 B20.000 C0.000 I0 J10
  N70 G1 X100.000 Y20.000 Z1.000 B20.000 C0.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y20.000 Z20.000 B20.000 C0.000     ; degager
  N85 G0 X100.000 Y20.000 Z20.000 B0.000 C0.000      ; tete verticale
  N90 CPRECOF
  ```
- **Où l'insérer** : avant les contours courbes à vitesse élevée ; `CPRECOF` ensuite.
- **Pièges** :
  - Ne tient compte que des **axes géométriques** de la trajectoire, pas des axes de positionnement (*Notions complémentaires*, §10.5) ; ⚠️ effet sur `B`/`C` à vérifier.
  - Une vitesse minimale peut être fixée par la donnée de réglage `$SC_MINFEED` (§10.5).
  - Plus la précision demandée est petite, plus la vitesse baisse dans les courbes (§10.5) : effet sur la qualité de coupe à vérifier avec la technologie (⚠️).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ effet sur la technologie TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §10.5.

---

### FENDNORM / G62 / G621 — Réduction d'avance aux angles

- **Rôle** : ralentir automatiquement avant un angle quand la correction de rayon est active.
- **Syntaxe** :
  ```gcode
  FENDNORM             ; reduction automatique coupee (reglage de base)
  G62                  ; reduction aux angles interieurs
  G621                 ; reduction a tous les angles
  ```
- **Paramètres** : aucun ; début, fin et importance de la réduction sont des données de réglage.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G62                      ; ralentir aux angles interieurs
  N30 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N60 G41 G1 X50.000 Y0.000 Z1.000 F2000 G64
  N65 X50.000 Y30.000 Z1.000                    ; angle : vitesse reduite avant le changement de direction
  N70 G40 G1 X55.000 Y35.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X55.000 Y35.000 Z20.000                ; degagement
  N90 FENDNORM
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G62
  N30 G0 Z20.000    ; monter sur place
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G41 G1 X50.000 Y0.000 Z1.000 B0.000 C0.000 F2000 G64
  N65 X50.000 Y30.000 Z1.000 B20.000 C0.000     ; la tete pivote en coupant
  N70 G40 G1 X55.000 Y35.000 Z1.000 B20.000 C0.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X55.000 Y35.000 Z20.000 B20.000 C0.000     ; degager
  N85 G0 X55.000 Y35.000 Z20.000 B0.000 C0.000      ; tete verticale
  N90 FENDNORM
  ```
- **Où l'insérer** : avec l'activation de la correction de rayon, sur un contour à angles vifs.
- **Pièges** :
  - `G62` n'agit qu'aux angles **intérieurs**, avec correction de rayon (`G41`/`G42`) et contournage continu (`G64`, `G641`) actifs (*Notions complémentaires*, §4.10).
  - La vitesse à l'angle vaut l'avance × la correction de réduction × la correction de l'opérateur (§4.10).
  - Sur un laser, la technologie TRUMPF gère souvent déjà la puissance aux angles (⚠️).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ interaction avec la technologie TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §4.10.

---

### FNORM / FLIN / FCUB — Profil d'avance

- **Rôle** : choisir comment l'avance passe d'une valeur à l'autre : par paliers (réglage de base), linéairement sur le bloc, ou en courbe lisse sur plusieurs blocs.
- **Syntaxe** :
  ```gcode
  F… FNORM             ; avance constante sur le bloc (reglage de base)
  F… FLIN              ; avance qui varie lineairement sur le bloc
  F… FCUB              ; avances reliees par une courbe lisse
  ```
- **Paramètres** :

| Instruction | L'avance… |
|---|---|
| `FNORM` | vaut `F` sur tout le bloc |
| `FLIN` | passe linéairement de l'avance du début à `F` en fin de bloc |
| `FCUB` | suit une courbe lisse reliant les `F` programmés en fin de bloc |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N30 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N60 G1 X50.000 Y0.000 Z1.000 F1000 FLIN      ; l'avance monte vers 1000 sur le bloc
  N70 G1 X100.000 Y0.000 Z1.000 F2000          ; puis vers 2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000                ; degagement
  N90 FNORM
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N30 G0 Z20.000    ; monter sur place
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X50.000 Y0.000 Z1.000 B10.000 C0.000 F1000 FLIN   ; la tete pivote, l'avance monte
  N70 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000     ; degager
  N85 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000      ; tete verticale
  N90 FNORM
  ```
- **Où l'insérer** : sur une portion où l'avance doit changer progressivement ; revenir à `FNORM` ensuite.
- **Pièges** :
  - Le profil d'avance est **absolu**, quel que soit `G90`/`G91` (*Notions complémentaires*, §10.2).
  - `FLIN` et `FCUB` agissent avec `G93` et `G94`, pas avec `G95` (§10.2).
  - Sur un laser, l'avance vient de la technologie TRUMPF (⚠️) : ces profils servent surtout à lire des programmes FAO.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ interaction avec la technologie TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §10.2.

---

### JERKLIM / VELOLIM — Limites d'à-coup et de vitesse

- **Rôle** : réduire (ou augmenter) en pourcentage l'à-coup maximal (`JERKLIM`) ou la vitesse maximale (`VELOLIM`) d'un axe sur un passage critique.
- **Syntaxe** :
  ```gcode
  JERKLIM[axe]=pourcentage   ; a-coup maximal, 1 a 200 %
  VELOLIM[axe]=pourcentage   ; vitesse maximale
  ```
- **Paramètres** :

| Instruction | Agit sur | Remarque |
|---|---|---|
| `JERKLIM[axe]=` | l'à-coup maximal de l'axe sur la trajectoire | demande `SOFT` ; 100 = sans effet |
| `VELOLIM[axe]=` | la vitesse maximale de l'axe | axes de trajectoire et de positionnement |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 SOFT                     ; JERKLIM demande SOFT
  N20 JERKLIM[X]=50 VELOLIM[X]=80   ; passage doux (valeurs d'exemple)
  N30 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N60 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000                ; degagement
  N90 JERKLIM[X]=100 VELOLIM[X]=100
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 SOFT
  N20 JERKLIM[B]=50 VELOLIM[B]=50   ; pivots de la tete adoucis (valeurs d'exemple)
  N30 G0 Z20.000    ; monter sur place
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000     ; degager
  N85 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000      ; tete verticale
  N90 JERKLIM[B]=100 VELOLIM[B]=100
  ```
- **Où l'insérer** : avant le passage critique ; revenir à 100 % ensuite.
- **Pièges** :
  - `JERKLIM` n'agit qu'avec `SOFT`, en mode automatique, sur les axes de trajectoire (*Notions complémentaires*, §10.10.1).
  - Le maintien des valeurs après `M30` ou un RESET est réglé par paramètre machine (MD32320) (§10.10.1).
  - Pour les axes **asservis** à un autre (couplages), il existe `VELOLIMA`, `ACCLIMA`, `JERKLIMA` (§10.3.2) : sans objet sans couplage.
  - ⚠️ Sur les axes de la tête (`B`, `C`) : non testé sur la machine.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ axes de la tête sur la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §10.10.1, §10.10.2, §10.3.2.

---

### BRISKA / SOFTA / DRIVE / DRIVEA — Profil d'accélération par axe

- **Rôle** : choisir le profil d'accélération des axes déplacés seuls (`…A`) ou un profil `DRIVE` (accélération maximale jusqu'à une vitesse limite, puis réduite).
- **Syntaxe** :
  ```gcode
  BRISKA(axe)          ; axe seul : acceleration sans limite d'a-coup
  SOFTA(axe)           ; axe seul : acceleration avec limite d'a-coup
  DRIVE                ; axes de trajectoire : profil DRIVE
  DRIVEA(axe)          ; axe seul : profil DRIVE
  ```
- **Paramètres** :

| Instruction | Profil |
|---|---|
| `BRISK` / `BRISKA` | Accélération maximale jusqu'à l'avance, sans limite d'à-coup |
| `SOFT` / `SOFTA` | Accélération limitée en à-coup (ménage la mécanique) |
| `DRIVE` / `DRIVEA` | Accélération maximale jusqu'à une vitesse limite (paramètre machine), puis réduite |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 SOFTA(C1)                ; vireur : acceleration douce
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
  N10 SOFT SOFTA(C1)           ; trajectoire et vireur en profil doux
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
- **Où l'insérer** : en tête de programme ou avant un mouvement d'axe seul (vireur).
- **Pièges** :
  - Le profil `DRIVE` dépend de paramètres machine (vitesse limite, réduction) (*Notions complémentaires*, §10.3.1) : réglage constructeur.
  - ⚠️ Profil par défaut et profils autorisés sur la machine TRUMPF : à vérifier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ réglages TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §10.3.1.

---

### STOPFIFO / STARTFIFO / FIFOCTRL — Remplir la mémoire de prétraitement

- **Rôle** : faire préparer d'avance une suite de blocs courts, puis les exécuter d'un
  trait à grande vitesse, sans que la trajectoire attende la préparation des blocs.
- **Syntaxe** :
  ```gcode
  STOPFIFO        ; debut de la portion a mettre en memoire (bloc seul)
  ...
  STARTFIFO       ; lance l'execution rapide de la portion (bloc seul)

  FIFOCTRL        ; gestion automatique de la memoire (bloc seul)
  ```
- **Paramètres** :

  | Instruction | Effet (*Notions complémentaires* §10.6) |
  |---|---|
  | `STOPFIFO` | Arrête l'exécution et remplit la mémoire, jusqu'à `STARTFIFO`, `STOPRE`, mémoire pleine ou fin de programme |
  | `STARTFIFO` | Lance l'exécution rapide de la portion ; la mémoire continue à se remplir en parallèle |
  | `FIFOCTRL` | Comme `STOPFIFO` au départ ; ensuite, la vitesse baisse progressivement dès que la mémoire se vide sous les 2/3, pour éviter l'arrêt complet |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N40 STOPFIFO                                  ; preparer les petits blocs d'abord
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X2.000 Y0.500 Z1.000 F2000             ; avance : technologie TRUMPF, F d'exemple
  N60 G1 X4.000 Y1.200 Z1.000                   ; suite de petits blocs (FAO)
  N70 G1 X6.000 Y1.500 Z1.000
  N80 G1 X8.000 Y1.200 Z1.000
  N90 STARTFIFO                                 ; execution rapide de la portion
  ; extinction laser : cycle TC_, selon doc Trumpf
  N100 G0 X8.000 Y1.200 Z20.000                 ; degager
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 Z20.000   ; monter sur place
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N40 FIFOCTRL                                  ; gestion automatique de la memoire
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X2.000 Y0.500 Z1.000 B2.000 C0.000 F1500   ; petits blocs 5 axes (FAO)
  N60 G1 X4.000 Y1.200 Z1.000 B4.000 C5.000         ; la tete pivote en coupant
  N70 G1 X6.000 Y1.500 Z1.000 B6.000 C10.000
  N80 G1 X8.000 Y1.200 Z1.000 B8.000 C15.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X8.000 Y1.200 Z20.000 B8.000 C15.000   ; degager, angles repetes
  N100 G0 X8.000 Y1.200 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : autour d'une portion faite de nombreux petits blocs, chaque
  instruction **seule dans son bloc** ; `STOPFIFO` avant l'allumage, pour que l'attente
  de remplissage se fasse laser éteint :
  ```gcode
  N10 G0 Z20.000                ; valeur d'exemple
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000                   ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N40 STOPFIFO
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X5.000 Y1.000 Z1.000 F2000             ; avance : technologie TRUMPF, F d'exemple
  N60 G1 X10.000 Y0.000 Z1.000
  N70 STARTFIFO
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X10.000 Y0.000 Z20.000
  N90 M30
  ```
- **Pièges** :
  - **`STOPFIFO` arrête l'exécution** le temps du remplissage : laser allumé, la buse
    resterait immobile sur la tôle. Placer `STOPFIFO` laser éteint.
  - La mémoire ne se remplit pas, ou cesse de se remplir, si la portion contient une
    commande qui demande un fonctionnement sans mémoire (prise de référence, mesure…),
    ou une lecture de variable d'état `$SA…`, qui provoque un arrêt du prétraitement.
    ⚠️ Un cycle TRUMPF dans la portion peut en contenir.
  - Ne pas programmer `STOPRE` avec la correction de rayon ou une spline active : la
    suite de blocs est interrompue (avertissement du §10.6).
  - En 3D, la FAO produit souvent de très petits blocs : c'est le cas où la mémoire
    compte le plus, mais aussi celui où le compresseur (`COMPCAD`) et les tolérances
    (`CTOL`/`OTOL`) jouent ; voir les fiches ci-dessus.
- **Disponibilité** : Siemens standard (la taille de la mémoire dépend de la commande).
- **Statut** : ✅ / ⚠️ effet des cycles TRUMPF sur le remplissage.
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, §10.6.

---

### STOLF — Tolérance des mouvements en rapide

- **Rôle** : changer, pour le programme en cours, le facteur de tolérance des
  mouvements `G0` : une tolérance plus large raccourcit les déplacements en rapide.
- **Syntaxe** :
  ```gcode
  STOLF=<facteur>
  ```
- **Paramètres** :

  | Élément | Signification (*Notions complémentaires* §10.12) |
  |---|---|
  | `<facteur>` | Facteur appliqué à la tolérance en `G0` ; `1.0` = même tolérance que pour l'usinage ; peut être plus grand ou plus petit que 1 |
  | `$P_STOLF` | Facteur programmé (lecture sans arrêt du prétraitement) |
  | `$AC_STOLF` | Facteur actif dans le bloc en cours (action synchrone ou après arrêt du prétraitement) |

  Le facteur n'agit que si un lissage est actif (compresseur `COMPON`/`COMPCURV`/
  `COMPCAD`, `G642`, `G645`, `OST`, `ORISON`, `ORIPATH`) et seulement entre **au moins
  deux** blocs `G0` qui se suivent. Il revient à la valeur du paramètre machine
  (MD20560) après un RESET ou en fin de programme.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G642                                      ; lissage actif (sinon STOLF est sans effet)
  N20 STOLF=1.0                                 ; meme tolerance qu'en coupe pour les G0
  N30 G0 Z20.000 G9             ; monter sur place, arret precis
  N40 G0 X0.000 Y0.000 Z20.000 G9               ; deplacement, arret precis avant la descente
  N50 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X100.000 Y0.000 Z1.000 F2000           ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X100.000 Y0.000 Z20.000 G9             ; degager, arret precis
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G642                                      ; lissage actif
  N20 STOLF=1.0                                 ; tolerance des G0 = tolerance de coupe
  N30 G0 Z20.000 G9   ; monter sur place, arret precis
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000 G9
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000 G9    ; degager, arret precis
  N80 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000        ; tete verticale
  ```
- **Où l'insérer** : en début de programme, avec les réglages de trajectoire :
  ```gcode
  N10 G17 G90 G71
  N20 G642
  N30 STOLF=1.0                                 ; avant le premier G0
  N40 G0 Z20.000 G9             ; valeur d'exemple
  N50 G0 X10.000 Y10.000 Z20.000 G9
  N60 G0 X10.000 Y10.000 Z1.000                 ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N70 G1 X60.000 Y10.000 Z1.000 F2000           ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X60.000 Y10.000 Z20.000
  N90 M30
  ```
- **Pièges** :
  - **Risque de diagonale** : « monter » puis « se déplacer » sont deux `G0` qui se
    suivent. Avec un lissage actif et un facteur supérieur à 1, la CN peut **arrondir
    l'angle** entre la montée et le déplacement : la buse part en biais près de la tôle.
    C'est l'inverse de la règle « une ligne = un mouvement ». ⚠️ L'ampleur de l'arrondi
    sur la machine est à vérifier ; `G9` (arrêt précis du bloc) garde l'angle vif.
  - Un `G0` isolé, ou le passage d'un `G1` à un `G0`, garde toujours la tolérance
    d'usinage (§10.12).
  - En 3D, `OST`, `ORISON` et `ORIPATH` lissent aussi l'orientation : une tolérance
    large en rapide peut faire pivoter la tête plus tôt que prévu près de la pièce.
- **Disponibilité** : Siemens standard (valeur par défaut fixée par le constructeur,
  MD20560).
- **Statut** : ✅ / ⚠️ réglage TRUMPF et ampleur de l'arrondi en rapide.
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, §10.12.
