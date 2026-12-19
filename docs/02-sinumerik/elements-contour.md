# Éléments de contour : CHF, CHR, RND, RNDM, ANG

[← Correction de saignée](correction-saignee.md) · Suivant : [Conduite de trajectoire →](trajectoire-vitesse.md)

> ⚠️ **Sécurité** : extraits **non testés sur machine**. Simulation, puis marche à vide.

Ces adresses insèrent automatiquement un **chanfrein** ou un **arrondi** entre deux
éléments de contour (droites ou arcs). Elles évitent de calculer les points de
raccordement. Elles agissent **dans le plan actif**.

---

### CHF= / CHR= — Chanfrein

- **Rôle** : insérer un chanfrein entre le bloc courant et le suivant.
- **Syntaxe** :
  ```gcode
  G1 X… Y… CHF=longueur     ; longueur du chanfrein lui-meme
  G1 X… Y… CHR=longueur     ; longueur du cote coupe (le long du contour)
  ```
- **Paramètres** :

  | Paramètre | Signification |
  |---|---|
  | `CHF=` | Longueur de l'**hypoténuse** du chanfrein |
  | `CHR=` | Longueur des **jambes** du chanfrein, mesurée sur les éléments |
  | `FRC=` | (facultatif) Avance spécifique pour le chanfrein |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X50.000 Y0.000 Z1.000 CHR=5 F2000   ; angle en (50,0) chanfreine de 5 mm de chaque cote
  N50 X50.000 Y30.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y30.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X50.000 Y0.000 Z1.000 B20.000 C0.000 CHR=5 F2000   ; la tete pivote jusqu'a l'angle (B change)
  N50 X50.000 Y30.000 Z1.000 B20.000 C0.000   ; B reste a 20
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y30.000 Z20.000 B20.000 C0.000   ; degagement
  N95 G0 X50.000 Y30.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : sur le bloc **qui arrive à l'angle** à chanfreiner.
- **Pièges** :
  - Le chanfrein n'est pas réalisé si le bloc suivant n'est pas un élément du plan
    (par exemple un bloc sans déplacement). La CN peut alors le reporter ou émettre
    une alarme.
  - Si les éléments sont trop courts, la CN réduit le chanfrein ou émet une alarme.
  - `CHF` et `CHR` ne donnent pas le même résultat : vérifier sur le plan quelle
    cote est donnée.
  - ⚠️ En 3D, la position de `B`/`C` pendant l'élément que la CN insère n'est pas
    décrite : si la tête doit pivoter dans l'angle, écrire cet élément explicitement.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §9.12 (`CHF`, `CHR`, `RND`, `RNDM`, `FRC`, `FRCM`).

---

### RND= — Arrondi

- **Rôle** : insérer un **arc tangent** de rayon donné à l'angle formé par le bloc
  courant et le suivant.
- **Syntaxe** :
  ```gcode
  G1 X… Y… RND=rayon
  ```
- **Paramètres** : `RND=` rayon de l'arrondi ; `FRC=` avance facultative.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X50.000 Y0.000 Z1.000 RND=8 F2000   ; coin arrondi R8 en (50,0)
  N50 X50.000 Y30.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y30.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X50.000 Y0.000 Z1.000 B20.000 C0.000 RND=8 F2000   ; la tete pivote jusqu'a l'angle (B change)
  N50 X50.000 Y30.000 Z1.000 B20.000 C0.000   ; B reste a 20
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y30.000 Z20.000 B20.000 C0.000   ; degagement
  N95 G0 X50.000 Y30.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : sur le bloc qui arrive à l'angle.
- **Pièges** :
  - mêmes limites que les chanfreins. L'arrondi s'ajoute **avant** la
  correction de saignée : le rayon réellement suivi par le faisceau diffère d'une
  demi-saignée.
  - ⚠️ En 3D, la position de `B`/`C` pendant l'élément que la CN insère n'est pas
    décrite : si la tête doit pivoter dans l'angle, écrire cet élément explicitement.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §9.12 (`CHF`, `CHR`, `RND`, `RNDM`, `FRC`, `FRCM`).

---

### RNDM= — Arrondi modal

- **Rôle** : arrondir **tous les angles suivants** avec le même rayon.
- **Syntaxe** :
  ```gcode
  RNDM=rayon      ; active
  RNDM=0          ; desactive
  ```
- **Paramètres** : `RNDM=` rayon ; `FRCM=` avance modale facultative.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 RNDM=3                  ; arrondis R3 entre les blocs suivants (pas au point de depart)
  N50 G1 X50.000 Y0.000 Z1.000 F2000
  N60 X50.000 Y30.000 Z1.000
  N70 X0.000 Y30.000 Z1.000
  N80 X0.000 Y0.000 Z1.000
  N85 RNDM=0                  ; fin des arrondis automatiques
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X0.000 Y0.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 RNDM=3                  ; arrondis R3 entre les blocs suivants (pas au point de depart)
  N50 G1 X50.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  N60 X50.000 Y30.000 Z1.000 B20.000 C0.000   ; B reste a 20 dans les arrondis
  N70 X0.000 Y30.000 Z1.000 B20.000 C0.000
  N80 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; la tete revient en coupant
  N85 RNDM=0                  ; fin des arrondis automatiques
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; degagement
  ```
- **Où l'insérer** : juste avant le premier angle à arrondir. **Toujours le
  désactiver** à la fin du contour.
- **Pièges** :
  - oublier `RNDM=0` arrondit aussi les contours suivants.
  - ⚠️ En 3D, la position de `B`/`C` pendant l'élément que la CN insère n'est pas
    décrite : si la tête doit pivoter dans l'angle, écrire cet élément explicitement. À
    éviter sur un contour où la tête pivote à chaque angle.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §9.12 (`CHF`, `CHR`, `RND`, `RNDM`, `FRC`, `FRCM`).

---

### ANG= — Droite définie par un angle

- **Rôle** : définir une droite par son **angle** dans le plan et **une seule cote**
  de son point final. La CN calcule l'autre cote.
- **Syntaxe** :
  ```gcode
  G1 X… ANG=angle      ; (ou Y… ANG=…)
  ```
- **Paramètres** : `ANG=` angle en degrés, mesuré depuis l'abscisse positive du plan.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X40.000 Z1.000 ANG=30 F2000   ; droite a 30 deg jusqu'a X=40 : la CN calcule Y = 23.094
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 Z20.000                   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X40.000 Z1.000 B20.000 C0.000 ANG=30 F2000   ; droite a 30 deg, la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 Z20.000                   ; degagement, angles inchanges
  N95 G0 B0.000 C0.000             ; tete verticale
  ```
- **Où l'insérer** : dans un contour coté par angles (plans de tôlerie).
- **Pièges** :
  - **Ne pas écrire les deux cotes** : donner `X` ou `Y`, jamais les deux. C'est une exception
    au format « tous les axes dans chaque bloc » des exemples de ce dépôt.
  - Un angle de 90° avec une cote `X`, ou de 0° avec une cote `Y`, n'a pas de
    solution.
  - `ANG` sert aussi dans les **définitions de contour** sur plusieurs blocs (droite
    + droite, droite + arc…), où la CN calcule les intersections. ⚠️ Combinaisons
    détaillées à vérifier dans le manuel avant usage.
  - ⚠️ En 3D, un axe `B`/`C` dans un bloc `ANG=` n'est pas décrit par le manuel : à
    confirmer en simulation.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ définitions de contour multi-blocs.
- **Source** : SIEMENS, *840D sl — Notions de base*, §9.9.2 (droite avec un angle).
