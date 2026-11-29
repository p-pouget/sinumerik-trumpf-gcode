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

- **Exemple** :
  ```gcode
  N10 G1 X0 Y0 F2000
  N20 X50 CHR=5            ; angle en (50,0) chanfreine de 5 mm de chaque cote
  N30 Y30
  ```
- **Où l'insérer** : sur le bloc **qui arrive à l'angle** à chanfreiner.
- **Pièges** :
  - Le chanfrein n'est pas réalisé si le bloc suivant n'est pas un élément du plan
    (par exemple un bloc sans déplacement). La CN peut alors le reporter ou émettre
    une alarme.
  - Si les éléments sont trop courts, la CN réduit le chanfrein ou émet une alarme.
  - `CHF` et `CHR` ne donnent pas le même résultat : vérifier sur le plan quelle
    cote est donnée.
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
- **Exemple** :
  ```gcode
  N10 G1 X0 Y0 F2000
  N20 X50 RND=8            ; coin arrondi R8 en (50,0)
  N30 Y30
  ```
- **Où l'insérer** : sur le bloc qui arrive à l'angle.
- **Pièges** : mêmes limites que les chanfreins. L'arrondi s'ajoute **avant** la
  correction de saignée : le rayon réellement suivi par le faisceau diffère d'une
  demi-saignée.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : idem `CHF`.

---

### RNDM= — Arrondi modal

- **Rôle** : arrondir **tous les angles suivants** avec le même rayon.
- **Syntaxe** :
  ```gcode
  RNDM=rayon      ; active
  RNDM=0          ; desactive
  ```
- **Paramètres** : `RNDM=` rayon ; `FRCM=` avance modale facultative.
- **Exemple** :
  ```gcode
  N10 G1 X0 Y0 F2000
  N20 RNDM=3               ; tous les coins suivants en R3
  N30 X50
  N40 Y30
  N50 X0
  N60 Y0
  N70 RNDM=0               ; fin des arrondis automatiques
  ```
- **Où l'insérer** : juste avant le premier angle à arrondir. **Toujours le
  désactiver** à la fin du contour.
- **Pièges** : oublier `RNDM=0` arrondit aussi les contours suivants.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : idem `CHF`.

---

### ANG= — Droite définie par un angle

- **Rôle** : définir une droite par son **angle** dans le plan et **une seule cote**
  de son point final. La CN calcule l'autre cote.
- **Syntaxe** :
  ```gcode
  G1 X… ANG=angle      ; (ou Y… ANG=…)
  ```
- **Paramètres** : `ANG=` angle en degrés, mesuré depuis l'abscisse positive du plan.
- **Exemple** :
  ```gcode
  N10 G1 X0 Y0 F2000
  N20 X40 ANG=30           ; droite a 30 deg jusqu'a X=40 (Y calcule)
  ```
- **Où l'insérer** : dans un contour coté par angles (plans de tôlerie).
- **Pièges** :
  - Un angle de 90° avec une cote `X`, ou de 0° avec une cote `Y`, n'a pas de
    solution.
  - `ANG` sert aussi dans les **définitions de contour** sur plusieurs blocs (droite
    + droite, droite + arc…), où la CN calcule les intersections. ⚠️ Combinaisons
    détaillées à vérifier dans le manuel avant usage.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ définitions de contour multi-blocs.
- **Source** : SIEMENS, *840D sl — Notions de base*, §9.9 (définitions de contour).
