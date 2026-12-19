# Orientation de la tête

[← Interruptions](interruptions.md) · Suivant : [03 — Surcouches Trumpf →](../03-trumpf/README.md)

Voir aussi : [Outils et correcteurs](outils-correcteurs.md) · [Frames 3D](frames-3d.md) ·
[Parcours 5 axes](../parcours-5-axes.md) ·
exemples [15](../../exemples/15-transformation-traori/), [18](../../exemples/18-plan-incline/), [10](../../exemples/10-arc-espace/)

Cette fiche regroupe les instructions **propres à l'orientation de la tête**. Les autres
fiches (`G1`, `G2`/`G3`, `IC()`, `F`, frames, variables…) s'utilisent aussi en 5 axes.

> ⚠️ **Sécurité** : une erreur d'orientation fait pivoter la tête, ce qui entraîne un
> **risque de collision immédiat** avec la pièce, le montage ou la machine. Sur une
> machine laser 5 axes TRUMPF, les programmes 3D sont générés par la FAO et la
> transformation est configurée par TRUMPF. Cette fiche sert à **comprendre** ces
> programmes, pas à en écrire de zéro. Extraits **non testés sur machine**.

## Le principe

Sans transformation, on programme directement les **positions des axes** (X, Y, Z,
B, C). Avec la **transformation 5 axes** (TCP / RTCP), on programme la **position de
la pointe de l'outil** (ici le point focal) et **l'orientation de l'outil** dans le
repère pièce. La CN calcule seule les mouvements des axes rotatifs et la compensation
linéaire qui va avec.

Sur la machine de référence du dépôt, la tête porte les axes rotatifs `B` et `C`, et le
vireur l'axe rotatif `C1` (voir [cinématique](../00-introduction/machine-laser-5-axes.md)).

## Les façons de programmer l'orientation

| Écriture | Principe | Section |
|---|---|---|
| Axes rotatifs directs | positions des axes rotatifs (dépend de la machine) | §6.2.4 |
| `A2= B2= C2=` | angles d'Euler ou RPY | §6.2.4, §6.2.7 |
| `A3= B3= C3=` | **vecteur de direction**, de la pointe de l'outil vers le porte-outil | §6.2.4 |
| `A4…C4` / `A5…C5` | vecteur normal à la surface, en début et en fin de bloc | §6.2.4 |
| `LEAD=` / `TILT=` | angles d'avance et d'inclinaison par rapport à la trajectoire | §6.2.4, §6.5.2 |

Le vecteur `A3`/`B3`/`C3` a un avantage : le programme ne dépend pas de la cinématique de
la machine (§6.2.4).

Programmer une **orientation** demande une transformation d'orientation active : sans
elle, elle est refusée (*Notions complémentaires* 03/2013, §6.2.4). Hors transformation,
on programme seulement les positions des axes rotatifs (voir
[Axes rotatifs hors transformation](#axes-rotatifs-hors-transformation)).

---

### TRAORI / TRAFOOF — Transformation d'orientation

- **Rôle** : `TRAORI` active la transformation 5 axes, `TRAFOOF` désactive toute
  transformation.
- **Syntaxe** :
  ```gcode
  TRAORI            ; (ou TRAORI(n) pour la transformation n)
  TRAFOOF
  ```
- **Paramètres** : numéro de la transformation, quand plusieurs sont configurées.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G17 G90 G54
  N20 G0 Z20.000   ; monter AVANT d'activer la transformation (valeur d'exemple)
  N30 TRAORI                  ; a partir d'ici, X Y Z = pointe de l'outil
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X100.000 Y0.000 Z1.000 A3=0 B3=0 C3=1 F2000   ; tete verticale : tole a plat
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X100.000 Y0.000 Z20.000   ; degagement
  N80 TRAFOOF                 ; transformation desactivee avant la fin
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G17 G90 G54
  N20 G0 Z20.000   ; monter AVANT d'activer la transformation (valeur d'exemple)
  N30 TRAORI                  ; a partir d'ici, X Y Z = pointe de l'outil
  N40 ORIWKS                  ; orientation dans le repere piece
  N50 G0 X0.000 Y0.000 Z20.000
  N60 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N70 G1 X50.000 Y0.000 Z1.000 A3=-1 B3=0 C3=1 F1500   ; la tete s'incline EN COUPANT (0 -> 45 deg)
  N80 G1 X100.000 Y0.000 Z1.000   ; biseau constant
  N90 G1 A3=0 B3=0 C3=1 F1000        ; retour vertical, pointe immobile
  ; extinction laser : cycle TC_, selon doc Trumpf
  N100 G0 X100.000 Y0.000 Z20.000   ; degagement
  N110 TRAFOOF                ; transformation desactivee avant la fin
  ```
- **Où l'insérer** : avant le contour 3D, après l'origine pièce. Désactiver à la fin.
- **Pièges** :
  - **Option sous licence** (transformation 5 axes) : elle est présente sur une machine
    5 axes, mais sa configuration (cinématique) est faite par le constructeur.
  - ⚠️ Sur une machine TRUMPF, l'activation peut être faite par un cycle constructeur
    plutôt que par un `TRAORI` explicite. À vérifier dans un programme FAO TRUMPF.
  - La longueur d'outil et la position du point focal doivent être correctes, sinon
    toute la trajectoire est fausse.
  - Monter en `Z` **avant** d'activer la transformation, et la désactiver (`TRAFOOF`)
    avant `M30`.
  - **Tête verticale = position singulière** (*Notions complémentaires*, §6.2.6) : près
    de la verticale, un petit changement d'orientation peut demander un grand mouvement
    de l'axe `C`, et la CN réduit la vitesse. Surveiller l'axe `C` en simulation.
  - ⚠️ Tourner `C1` (tête dégagée) sans désactiver la transformation : à confirmer sur
    la machine.
- **Disponibilité** : option sous licence (« orientation transformation »).
- **Statut** : ✅ instruction / ⚠️ usage TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §6.1 et §6.2 (`TRAORI`).

---

### A3= B3= C3= — Orientation par vecteur

- **Rôle** : donner l'orientation de l'outil par les composantes d'un **vecteur de
  direction**, dans le repère pièce.
- **Syntaxe** :
  ```gcode
  G1 X… Y… Z… A3=… B3=… C3=…
  ```
- **Paramètres** : `A3`, `B3`, `C3` sont les composantes du vecteur en X, Y et Z. Le
  vecteur n'a pas besoin d'être normé.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 A3=0 B3=0 C3=1 F2000   ; vecteur vertical : tete droite
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X100.000 Y0.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 A3=0 B3=-1 C3=1 F2000   ; la tete s'incline a 45 deg (plan YZ) en coupant
  N60 G1 X100.000 Y0.000 Z1.000 A3=0.5 B3=-1 C3=1   ; le vecteur change encore : la tete pivote
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X100.000 Y0.000 Z20.000   ; degagement
  ```
- **Où l'insérer** : dans les blocs d'un contour 3D sous `TRAORI`.
- **Pièges** :
  - Plusieurs positions d'axes peuvent donner la même orientation. La CN choisit
    selon ses réglages, ce qui peut provoquer de grands mouvements de la tête.
  - Autres façons de programmer l'orientation : angles d'Euler / RPY (`A2`, `B2`,
    `C2` avec `ORIEULER` / `ORIRPY`), ou positions d'axes rotatifs directes.
  - Le vecteur va de la pointe vers le porte-outil (§6.2.4). Vertical, `A3=0 B3=0 C3=1`,
    est aussi une position singulière (§6.2.6).
- **Disponibilité** : avec la transformation 5 axes.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §6.2.4 et §6.2.7 (programmation de l'orientation).

---

### ORIWKS / ORIMKS — Référence de l'orientation

- **Rôle** : choisir dans quel repère l'orientation est interpolée : pièce
  (`ORIWKS`) ou machine (`ORIMKS`).
- **Syntaxe** : `ORIWKS` / `ORIMKS` (modal)
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N10 ORIWKS                  ; orientation dans le repere piece
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 A3=0 B3=0 C3=1 F2000   ; tete verticale
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X100.000 Y0.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N10 ORIWKS                  ; orientation dans le repere piece
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 A3=-1 B3=0 C3=1 F2000   ; la tete pivote en coupant, dans le repere piece
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X100.000 Y0.000 Z20.000   ; degagement
  ```
- **Où l'insérer** : avec l'activation de la transformation.
- **Pièges** :
  - Avec `ORIMKS`, l'orientation entre deux blocs suit le mouvement des axes : la
    trajectoire de l'outil est moins prévisible dans le repère pièce.
  - Les modes d'interpolation (`ORIAXES`, `ORIVECT`, `ORIPATH`…) agissent aussi sur
    le comportement. Voir le manuel.
  - Le manuel recommande `ORIWKS` quand on ne sait pas sur quelle machine le programme
    tournera ; avec `ORIWKS`, un changement d'orientation pointe fixe se fait dans le
    plan des deux vecteurs, indépendamment de la cinématique (§6.2.6). ⚠️ Réglage
    MD21104.
- **Disponibilité** : avec la transformation 5 axes.
- **Statut** : ✅ / ⚠️ réglage par défaut (paramètre machine MD21104, §6.2.6).
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §6.2.6 (`ORIWKS`, `ORIMKS`).

---

### ORIAXES / ORIVECT / ORIPLANE — Interpolation de l'orientation

- **Rôle** : choisir **comment l'orientation change** entre le début et la fin d'un bloc.
- **Syntaxe** :
  ```gcode
  ORIAXES           ; interpolation lineaire des axes
  ORIVECT           ; interpolation sur un grand cercle (identique a ORIPLANE)
  ```
- **Paramètres** :

  | Instruction | Mouvement de l'orientation |
  |---|---|
  | `ORIAXES` | Les axes (machine ou d'orientation) varient linéairement |
  | `ORIVECT` / `ORIPLANE` | Le vecteur outil tourne dans un plan, sur un grand cercle |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N10 ORIVECT                 ; rotation du vecteur outil sur un grand cercle
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 A3=0 B3=0 C3=1 F2000   ; tete verticale : rien ne tourne
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X100.000 Y0.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N10 ORIVECT                 ; rotation du vecteur outil sur un grand cercle
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 A3=0 B3=-1 C3=1 F2000   ; le vecteur tourne dans un plan en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y0.000 Z20.000   ; degagement
  ```
- **Où l'insérer** : après `TRAORI`, avant les blocs avec changement d'orientation.
- **Pièges** :
  - Un paramètre machine (MD21104) décide si la référence d'interpolation vient de
    `ORIWKS`/`ORIMKS` ou de ce groupe (`ORIAXES`, `ORIVECT`…) (§6.2.6, §6.2.7).
  - `ORIEULER` / `ORIRPY` choisissent comment lire `A2`/`B2`/`C2`, selon le paramétrage
    machine (MD21100, MD21102) (§6.2.7).
  - Sur un long changement d'orientation (coin de 90° avec biseau), le grand cercle fait
    baisser l'inclinaison au milieu du bloc : découper le changement en plusieurs blocs.
- **Disponibilité** : avec la transformation 5 axes (option).
- **Statut** : ✅ / ⚠️ paramétrage de la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, §6.2.6 et §6.2.7.

---

### ORIPATH / ORIPATHS, LEAD / TILT — Orientation relative à la trajectoire

- **Rôle** : définir l'orientation **par rapport à la trajectoire** (sa tangente et la
  surface) plutôt que dans le repère pièce. L'orientation suit alors le contour.
- **Syntaxe** :
  ```gcode
  ORIPATH           ; orientation relative a la trajectoire
  ORIPATHS          ; idem, avec lissage des a-coups d'orientation aux angles
  LEAD=angle        ; angle d'avance (dans le plan tangente / normale)
  TILT=angle        ; angle d'inclinaison
  ```
- **Paramètres** :

  | Élément | Signification |
  |---|---|
  | `LEAD=` | Angle par rapport à la normale à la surface, dans le plan défini par la tangente à la trajectoire et cette normale |
  | `TILT=` | Rotation de l'orientation autour de la tangente à la trajectoire |
  | `THETA=` | Angle de rotation supplémentaire de l'outil |
  | `A8= B8= C8=` | Avec `ORIPATHS` : direction et longueur d'un mouvement de retrait |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N10 ORIPATH                 ; orientation relative a la trajectoire
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 LEAD=0 TILT=0 F2000   ; outil normal a la tole
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X100.000 Y0.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N10 ORIPATH                 ; orientation relative a la trajectoire
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 LEAD=0 TILT=20 F2000   ; biseau : la tete s'incline en coupant (sens : voir manuel)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X100.000 Y0.000 Z20.000   ; degagement
  ```
- **Où l'insérer** : sur un contour où l'outil doit garder la même inclinaison par
  rapport au sens d'avance.
- **Pièges** :
  - `ORIPATHS` lisse le « coup » d'orientation causé par un angle vif de la
    trajectoire (§6.5.1).
  - L'interpolation de `LEAD` et `TILT` se règle par paramètres machine : se reporter à
    la documentation du constructeur (§6.5.2).
  - C'est l'autre façon d'écrire un **biseau** : avec `TILT=`, l'inclinaison est donnée
    par rapport à la trajectoire et suit le contour sans calcul de vecteur. ⚠️ Usage
    TRUMPF à vérifier dans un programme FAO biseau.
- **Disponibilité** : avec la transformation 5 axes (option).
- **Statut** : ✅ / ⚠️ paramétrage et usage TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, §6.5.1 et §6.5.2.

---

### ORISON / ORISOF — Lissage de l'orientation

- **Rôle** : lisser les **oscillations de l'orientation** sur plusieurs blocs, pour un
  mouvement régulier de l'orientation et du contour.
- **Syntaxe** :
  ```gcode
  ORISON            ; lissage active (modal)
  ...
  ORISOF            ; lissage desactive (modal)
  ```
- **Paramètres** : la tolérance angulaire et la distance de lissage sont des données de
  réglage (SD42678, SD42680) (§6.7).
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N10 ORISON                  ; lissage de l'orientation
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X10.000 Y0.000 Z1.000 A3=0 B3=0 C3=1 F2000   ; petits blocs FAO, tete verticale
  N60 X20.000 Y0.000 Z1.000
  N70 X30.000 Y0.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X30.000 Y0.000 Z20.000   ; degagement
  N90 ORISOF
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N10 ORISON                  ; lissage de l'orientation
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X10.000 Y0.000 Z1.000 A3=0.10 B3=0 C3=1 F2000   ; petits blocs FAO : l'orientation oscille
  N60 X20.000 Y0.000 Z1.000 A3=0.14
  N70 X30.000 Y0.000 Z1.000 A3=0.12
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X30.000 Y0.000 Z20.000   ; degagement
  N90 ORISOF
  ```
- **Où l'insérer** : autour d'une suite de petits blocs dont l'orientation varie
  irrégulièrement.
- **Pièges** :
  - Le lissage **réduit les orientations extrêmes** : un angle programmé peut ne pas
    être atteint exactement (§6.7).
  - Il faut assez de mémoire de blocs (MD28590 ≥ 4), sinon une alarme est déclenchée.
    Les blocs plus longs qu'une limite (MD20178) interrompent le lissage (§6.7).
  - Disponible seulement avec une transformation 5/6 axes.
  - Sert sur les suites de petits blocs FAO dont l'orientation oscille. Tolérance
    d'orientation : `OTOL` (*Notions complémentaires*, §10.11).
- **Disponibilité** : avec la transformation 5 axes.
- **Statut** : ✅ / ⚠️ réglages de la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, §6.7.

---

### FGROUP — Axes de référence de l'avance

- **Rôle** : définir quels axes déterminent l'avance sur la trajectoire. Cela compte
  quand des axes rotatifs bougent.
- **Syntaxe** : `FGROUP(X, Y, Z)`
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 FGROUP(X, Y, Z)         ; F porte sur X, Y, Z
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X100.000 Y0.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 FGROUP(X, Y, Z)         ; F porte sur X, Y, Z ; B suit et arrive en meme temps
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N95 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : avant le contour, laser éteint, en même temps que l'avance `F`.
- **Pièges** :
  - ⚠️ sous `TRAORI`, l'avance porte sur la pointe de l'outil. Le
  comportement exact est à vérifier dans le manuel.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ interaction avec `TRAORI`.
- **Source** : SIEMENS, *840D sl — Notions de base*, §7.1 (`FGROUP`).

---

### CYCLE800 — Plan incliné (3+2 axes)

- **Rôle** : cycle standard Siemens qui **oriente le plan de travail** (rotation de
  la tête ou de la table), puis permet de travailler en 2D ou 3 axes dans ce plan
  incliné.
- **Syntaxe** : `CYCLE800(…)`. Les paramètres sont nombreux. On le programme en
  général via le **masque de saisie** de SINUMERIK Operate, qui génère l'appel.
- **Paramètres** : ⚠️ ne pas les écrire à la main. Utiliser le masque, et le
  manuel *Cycles* pour la signification de chaque paramètre.
- **Exemple 2D** (plan incliné, tête fixe) :
  ```gcode
  ; CYCLE800(...)   genere par le masque de saisie : ne pas ecrire a la main
  N20 G0 Z20.000   ; hauteur de securite dans le plan incline (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 F2000   ; contour dans le plan incline, tete fixe
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X100.000 Y0.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; CYCLE800(...)   genere par le masque de saisie : ne pas ecrire a la main
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; puis la tete pivote en coupant (valeurs d'exemple)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  ```
- **Où l'insérer** : avant l'usinage dans un plan incliné.
- **Pièges** :
  - Nécessite des **données de porte-outil orientable** (`TCARR`) configurées par le
    constructeur.
  - ⚠️ L'usage de `CYCLE800` sur une machine laser TRUMPF n'est pas garanti. Les
    programmes de la FAO TRUMPF font en général du 5 axes simultané.
  - `CYCLE800` oriente un plan puis laisse la tête **fixe** : c'est du 3+2, pas une
    version 3D. Il peut servir d'étape avant une coupe où la tête pivote. ⚠️
    Disponibilité sur la machine.
- **Disponibilité** : cycle standard Siemens, selon la configuration de la machine.
- **Statut** : ⚠️ disponibilité sur la machine.
- **Source** : SIEMENS, *SINUMERIK 840D sl — Cycles / Cycles de mesure*, pivotement (`CYCLE800`).

---

## Axes rotatifs hors transformation

Pour positionner un axe rotatif directement, par exemple le vireur `C1`, le sens se
choisit par (*Notions de base* 03/2013, §8.3.4) :

| Écriture | Effet |
|---|---|
| `C1=DC(90)` | Aller à 90° par le **chemin le plus court** |
| `C1=ACP(90)` | Aller à 90° en tournant dans le **sens positif** |
| `C1=ACN(90)` | Aller à 90° en tournant dans le **sens négatif** |
| `C1=IC(30)` | Tourner de 30° de plus, depuis la position actuelle |

Pour faire tourner un axe rotatif modulo de **plus de 360°** dans un bloc, il faut
`G91` ou `IC()` (§8.3.4).

**Découpe sur tube avec le vireur** : les versions 3D des exemples utilisent l'**indexation**
(dégager, tourner `C1`, découper sur le dessus du tube). Pour une forme qui suit la
circonférence, Siemens propose `TRACYL` (programmation sur le cylindre déroulé,
*Notions complémentaires* 03/2013, §6.8.2) : transformation paramétrée par le
constructeur, désactivée si une autre transformation (`TRAORI`…) est active.
⚠️ Présence sur la machine à vérifier.

⚠️ Courses et butées de `B`, `C` et `C1`, et le fait que `C1` soit configuré en axe
modulo, sont à relever sur la machine.

## Compression avec orientation

Le compresseur (`COMPON`, `COMPCURV`, `COMPCAD`, voir [Conduite de trajectoire](trajectoire-vitesse.md))
peut aussi lisser l'orientation, avec une tolérance d'orientation réglable
(*Notions complémentaires*, §6.6).

---

### ORIRESET — Orientation initiale

- **Rôle** : ramener les axes d'orientation à une position initiale donnée, en mouvement linéaire et synchrone, quelle que soit la cinématique.
- **Syntaxe** :
  ```gcode
  ORIRESET(a, b, c)    ; positions initiales des axes d'orientation (facultatives)
  ```
- **Paramètres** : jusqu'à 3 valeurs, attribuées aux axes rotatifs dans l'ordre défini par la transformation.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N10 ORIRESET(0, 0)           ; axes d'orientation a 0 (tete verticale supposee)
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
  ; transformation 5 axes active (voir TRAORI)
  N10 ORIRESET(0, 0)           ; axes d'orientation a 0 avant de pivoter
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
- **Où l'insérer** : au début d'un contour 5 axes, tête dégagée, pour partir d'une orientation connue.
- **Pièges** :
  - N'agit qu'avec une transformation d'orientation active (*Notions complémentaires*, §6.1, §6.2.3).
  - L'ordre des valeurs suit l'ordre des axes d'orientation de la transformation : ⚠️ à vérifier sur la machine.
  - Les axes bougent en ligne droite et en même temps : **dégager** avant (risque de collision).
- **Disponibilité** : Avec la transformation 5 axes (option).
- **Statut** : ✅ / ⚠️ ordre des axes sur la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §6.1, §6.2.3.

---

### PTP / CP — Déplacement point à point cartésien

- **Rôle** : programmer une position en coordonnées cartésiennes mais laisser la machine s'y rendre **axe par axe** (`PTP`), par exemple pour traverser une position singulière ; `CP` revient à la trajectoire normale.
- **Syntaxe** :
  ```gcode
  PTP                  ; point a point (avec G0 ou G1)
  CP                   ; retour a la trajectoire cartesienne
  ```
- **Paramètres** : aucun ; options `STAT=` et `TU=` pour la position articulaire (voir le manuel).
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N10 PTP                      ; approche point a point
  N30 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N55 CP                       ; trajectoire normale pour couper
  N60 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000                ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N10 PTP                      ; approche point a point (passage pres de la verticale)
  N30 G0 Z20.000    ; monter sur place
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N55 CP                       ; trajectoire normale pour couper
  N60 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000     ; degager
  N85 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000      ; tete verticale
  ```
- **Où l'insérer** : pour une approche ou un dégagement qui passe près d'une position singulière (tête verticale) ; `CP` avant de couper.
- **Pièges** :
  - N'a de sens qu'avec une transformation active ; seulement avec `G0` et `G1` (*Notions complémentaires*, §6.9).
  - Avec `PTP` : pas de correction de rayon, pas d'approche en douceur, chanfreins et arrondis ignorés, compresseur désactivé (§6.9).
  - La trajectoire entre deux points n'est **pas une droite** : risque de collision, simuler.
  - ⚠️ Disponibilité sur la machine : à vérifier.
- **Disponibilité** : Avec la transformation 5 axes (option).
- **Statut** : ✅ / ⚠️ disponibilité sur la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §6.9.

---

### ORIC / ORID / OSOF / OSC / OSS / OSSE / OSD / OST — Changement et lissage d'orientation

- **Rôle** : régler comment la tête change d'orientation aux angles du contour
  (`ORIC`, `ORID`) et comment la CN lisse les variations d'orientation d'un bloc à
  l'autre (`OSOF` … `OST`).
- **Syntaxe** :
  ```gcode
  ORIC        ; orientation et trajectoire en meme temps (angle exterieur)
  ORID        ; orientation puis trajectoire, l'une apres l'autre
  OSOF        ; pas de lissage d'orientation
  OSC         ; orientation constante
  OSS         ; lissage au debut du bloc
  OSSE        ; lissage au debut et a la fin du bloc
  OSD         ; lissage sur une distance (donnee de reglage SD42674)
  OST         ; lissage avec une tolerance d'angle (donnee de reglage SD42676)
  ```
- **Paramètres** :

  | Instruction | Effet (*Notions complémentaires* §9.6) |
  |---|---|
  | `ORIC` | À un angle extérieur, le changement d'orientation se fait **pendant** l'arc inséré |
  | `ORID` | Les blocs d'orientation s'exécutent **à la fin** du premier bloc, sans mouvement de trajectoire ; l'arc est ensuite parcouru à orientation constante |
  | `OSOF` / `OSC` / `OSS` / `OSSE` | Pas de lissage, orientation constante, lissage au début, au début et à la fin |
  | `ORIS` | Vitesse de changement d'orientation, en degrés par mm, pour `OSS` et `OSSE` |
  | `OSD` / `OST` | Lissage selon une distance ou une tolérance d'angle (réglées par données de réglage) |

  `OSOF`, `OSC`, `OSS`, `OSSE`, `OSD` et `OST` forment un même groupe G (34) : un seul
  est actif à la fois, et il est modal.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 OSOF                                      ; tete verticale : aucun lissage a faire
  N20 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 F2000           ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X100.000 Y0.000 Z20.000                ; degager
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N10 OST                                       ; lissage d'orientation par tolerance d'angle
  N20 G0 Z20.000   ; monter sur place
  N30 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X30.000 Y0.000 Z1.000 B10.000 C0.000 F1500   ; la tete pivote en coupant
  N60 G1 X60.000 Y0.000 Z1.000 B11.000 C2.000         ; petits ecarts d'orientation lisses
  N70 G1 X90.000 Y0.000 Z1.000 B20.000 C0.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X90.000 Y0.000 Z20.000 B20.000 C0.000  ; degager, angles repetes
  N90 G0 X90.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  N100 OSOF                                     ; fin du lissage
  ```
- **Où l'insérer** : avant la portion 5 axes concernée ; revenir à `OSOF` après :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N10 G0 Z20.000   ; valeur d'exemple
  N20 OST                                       ; avant la portion 5 axes
  N30 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000     ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 B15.000 C0.000 F1500   ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X50.000 Y0.000 Z20.000 B15.000 C0.000
  N70 G0 X50.000 Y0.000 Z20.000 B0.000 C0.000
  N80 OSOF                                      ; apres la portion
  N90 M30
  ```
- **Pièges** :
  - `ORIC` / `ORID` concernent l'**arc inséré aux angles extérieurs** par la correction
    d'outil 3D (voir la fiche `CUT3DC`) ; sans elle, ils n'ont pas d'objet.
  - `OSD` / `OST` ajoutent le lissage aux blocs d'origine, sans créer de bloc à part ;
    ils ne lissent pas un passage entre interpolation vectorielle et interpolation des
    axes rotatifs : utiliser alors `G641`/`G642` (§9.6).
  - Les tolérances de `OSD` / `OST` viennent de données de réglage : ⚠️ valeurs sur la
    machine à vérifier.
  - ⚠️ Le manuel décrit ces instructions pour une orientation programmée sous
    transformation 5 axes ; leur effet avec `B`/`C` programmés directement, sans
    transformation, n'est pas décrit.
- **Disponibilité** : avec la transformation 5 axes (option).
- **Statut** : ✅ instructions / ⚠️ effet sans transformation, réglages de la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, §9.6.
