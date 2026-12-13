# Splines, polynômes, hélice

[← Langage SINUMERIK](README.md) · Voir aussi : [Arcs avancés](arcs-avances.md) ·
[Conduite de trajectoire](trajectoire-vitesse.md)

> ⚠️ **Sécurité** : extraits **non testés sur machine**. Sur un laser, splines et
> polynômes se rencontrent surtout dans des programmes **générés par une FAO** : cette
> page sert d'abord à les lire. Disponibilité (licence) sur la machine à vérifier.

---

### ASPLINE / BSPLINE / CSPLINE — Interpolation spline

- **Rôle** : relier une suite de points par une **courbe lisse** au lieu de segments
  droits ; moins de blocs et des transitions plus douces pour la mécanique.
- **Syntaxe** :
  ```gcode
  ASPLINE X… Y… Z…     ; spline A (modal)
  BSPLINE X… Y… Z…     ; spline B (modal)
  CSPLINE X… Y… Z…     ; spline C (modal)
  ```
- **Paramètres** :

  | Type | Passe par les points ? | Comportement | Usage indiqué par le manuel |
  |---|---|---|---|
  | `ASPLINE` | Oui | Tangente continue, courbure non continue ; peu d'oscillations | Courbes à fortes variations de pente |
  | `BSPLINE` | Non, passe **près** des points | Courbure continue, pas d'oscillations ; poids des points `PW=` | Interface avec les systèmes de CAO |
  | `CSPLINE` | Oui | Courbure continue ; oscillations possibles où la pente change beaucoup | — |
  | `BAUTO`/`BNAT`/`BTAN`, `EAUTO`/`ENAT`/`ETAN` | — | Raccord au début / à la fin (splines A et C) | — |
  | `PW=`, `SD=2`, `PL=` | — | Poids d'un point, degré 2, longueur d'intervalle (spline B) | — |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 X=IC(0) Y=IC(0) Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N40 G1 X0.000 Y0.000 Z1.000 F2000 G64
  N50 ASPLINE X20.000 Y10.000 Z1.000            ; courbe lisse passant par les points
  N60 X40.000 Y5.000 Z1.000
  N70 X60.000 Y15.000 Z1.000
  N80 G1 X70.000 Y15.000 Z1.000                 ; retour en droite
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X70.000 Y15.000 Z20.000                ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; monter sur place
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000        ; au-dessus du depart, tete verticale
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X0.000 Y0.000 Z1.000 B0.000 C0.000 F2000 G64
  N50 BSPLINE X20.000 Y10.000 Z1.000 B10.000 C90.000   ; spline B : la tete pivote en coupant
  N60 X40.000 Y5.000 Z1.000 B15.000 C90.000
  N70 X60.000 Y15.000 Z1.000 B20.000 C90.000
  N80 G1 X70.000 Y15.000 Z1.000 B20.000 C90.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X70.000 Y15.000 Z20.000 B20.000 C90.000    ; degager
  N100 G0 X70.000 Y15.000 Z20.000 B0.000 C0.000     ; tete verticale
  ```
- **Où l'insérer** : dans un contour, après un bloc `G1` de départ ; repasser en `G1`
  (ou `G2`/`G3`) après le dernier point de la spline.
- **Pièges** :
  - Les splines sont **modales** et font partie du groupe des commandes de
    déplacement : penser à revenir en `G1` (*Notions complémentaires*, §4.2).
  - Avec `BSPLINE`, le contour **ne passe pas** par les points programmés : sur une
    pièce cotée, l'écart peut sortir de la tolérance.
  - `CSPLINE` peut onduler là où la pente change beaucoup : vérifier en simulation.
  - La syntaxe admet des axes rotatifs dans les points d'une spline (§4.2). ⚠️ Effet
    réel de `B`/`C` dans une spline sur la machine à vérifier en simulation.
  - La correction de rayon (`G41`/`G42`) est utilisable avec les splines (§4.2).
- **Disponibilité** : Siemens ; ⚠️ option sous licence possible, à vérifier.
- **Statut** : ✅ instruction / ⚠️ disponibilité et usage sur la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §4.2.

---

### POLY — Interpolation polynomiale

- **Rôle** : décrire chaque morceau de trajectoire par un **polynôme** (jusqu'au
  degré 5) dont la FAO ou le post-processeur fournit les coefficients.
- **Syntaxe** :
  ```gcode
  POLY X=PO(xe,a2,a3,a4,a5) Y=PO(ye,b2,b3,b4,b5) Z=PO(ze,c2,c3,c4,c5) PL=n
  POLY PO[X]=(xe,a2,a3) PO[Y]=(ye,b2,b3) PL=n   ; ancienne ecriture, degre 3
  ```
- **Paramètres** :

  | Élément | Signification |
  |---|---|
  | `xe`, `ye`, `ze` | Position de fin de l'axe |
  | `a2` … `a5` | Coefficients ; le dernier peut être omis s'il vaut 0 |
  | `PL=` | Longueur de l'intervalle du paramètre (de 0 à `PL`) |
  | `PO[]=(…)` | Polynôme dénominateur commun aux axes géométriques (coniques exactes) |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 X=IC(0) Y=IC(0) Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X0.000 Y0.000 Z1.000 F2000
  N50 POLY X=PO(40) Y=PO(20,10) Z=PO(1) PL=1    ; X lineaire, Y courbe (coefficients d'exemple)
  N60 G1 X60.000 Y20.000 Z1.000                 ; retour en droite
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X60.000 Y20.000 Z20.000                ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; monter sur place
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X0.000 Y0.000 Z1.000 B0.000 C0.000 F2000
  N50 POLY X=PO(40) Y=PO(20,10) Z=PO(1) B=PO(20) C=PO(90) PL=1   ; la tete pivote (a confirmer)
  N60 G1 X60.000 Y20.000 Z1.000 B20.000 C90.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X60.000 Y20.000 Z20.000 B20.000 C90.000    ; degager
  N80 G0 X60.000 Y20.000 Z20.000 B0.000 C0.000      ; tete verticale
  ```
- **Où l'insérer** : là où la FAO l'a écrit ; à la main, seulement pour reproduire une
  courbe dont on connaît les coefficients.
- **Pièges** :
  - Sans `POLY` actif, les polynômes programmés ne sont pas interpolés : les axes vont
    **en ligne droite** à leur point de fin (*Notions complémentaires*, §4.5).
  - Le nombre total d'axes et de coefficients d'un bloc est limité au nombre d'axes
    autorisé par bloc (§4.5).
  - Un dénominateur qui s'annule dans l'intervalle provoque une alarme (§4.5).
  - La correction de rayon (`G41`/`G42`) est utilisable avec `POLY` (§4.5).
  - ⚠️ `PO()` sur un axe rotatif de tête (`B`, `C`) programmé directement : non décrit
    ici (le manuel prévoit des polynômes d'orientation sous transformation) ; à
    confirmer en simulation.
- **Disponibilité** : Siemens ; ⚠️ option sous licence possible, à vérifier.
- **Statut** : ✅ instruction / ⚠️ disponibilité, `PO()` sur `B`/`C`.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §4.5.

---

### TURN — Hélice

- **Rôle** : combiner un arc `G2`/`G3` dans le plan actif avec un déplacement linéaire
  de l'axe perpendiculaire, et ajouter des tours complets avec `TURN=`.
- **Syntaxe** :
  ```gcode
  G2/G3 X… Y… Z… I… J… K… TURN=n
  G2/G3 AR=… I… J… K… TURN=n
  ```
- **Paramètres** :

  | Paramètre | Signification |
  |---|---|
  | `TURN=` | Nombre de tours complets **en plus** de l'arc, de 0 à 999 |
  | `X`, `Y` / `I`, `J` | Arc dans le plan actif (`G17`) |
  | `Z` | Point final sur l'axe perpendiculaire, atteint en même temps |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; Sur une tole a plat, Z ne bouge pas pendant la coupe : TURN repasse
  ; sur le meme cercle (valeur pedagogique, rarement utile en decoupe)
  N10 G17 G90
  N20 G0 X=IC(0) Y=IC(0) Z20.000                ; monter sur place (valeur d'exemple)
  N30 G0 X40.000 Y50.000 Z20.000                ; depart du cercle de centre (50,50)
  N40 G0 X40.000 Y50.000 Z1.000                 ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G2 X40.000 Y50.000 Z1.000 I10 J0 TURN=1 F1500   ; un cercle, plus un tour
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X40.000 Y50.000 Z20.000                ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G17 G90
  N20 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; monter sur place
  N30 G0 X40.000 Y50.000 Z20.000 B0.000 C0.000
  N40 G0 X40.000 Y50.000 Z1.000 B0.000 C0.000       ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G2 X40.000 Y50.000 Z6.000 B15.000 C0.000 I10 J0 TURN=1 F1500   ; helice montante, B change
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X40.000 Y50.000 Z30.000 B15.000 C0.000     ; degager
  N70 G0 X40.000 Y50.000 Z30.000 B0.000 C0.000      ; tete verticale
  ```
- **Où l'insérer** : dans un contour, à la place d'un arc, quand un axe doit monter ou
  descendre pendant le cercle.
- **Pièges** :
  - Le cercle se fait dans les axes du **plan actif** (`G17`/`G18`/`G19`) (*Notions de
    base*, §9.7).
  - `TURN` compte les tours **en plus** de l'arc programmé.
  - Sur un tube, une hélice se fait plutôt en faisant tourner `C1` pendant que `X`
    avance (voir [Tube et vireur](tube-vireur.md), `FGREF`).
  - ⚠️ `B`/`C` dans un bloc hélice : non décrit par le manuel, à confirmer en
    simulation.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ `B`/`C` dans un bloc hélice.
- **Source** : SIEMENS, *840D sl — Notions de base*, §9.7.

---

### SPATH / UPATH — Référence de trajectoire

- **Rôle** : pendant une interpolation polynomiale, choisir si les axes hors du groupe d'avance suivent la **longueur de trajectoire** (`SPATH`) ou le **paramètre de la courbe** (`UPATH`).
- **Syntaxe** :
  ```gcode
  SPATH                ; reference = longueur de trajectoire (modal)
  UPATH                ; reference = parametre de la courbe (modal)
  ```
- **Paramètres** : aucun.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 SPATH
  N30 G0 X=IC(0) Y=IC(0) Z20.000                ; monter sur place (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N60 POLY X=PO(40) Y=PO(20,10) Z=PO(1) PL=1 F2000   ; coefficients d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000                ; degagement
  N90 G1
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 UPATH                    ; B suit le parametre de la courbe
  N30 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; monter sur place
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 POLY X=PO(40) Y=PO(20,10) Z=PO(1) B=PO(20) C=PO(0) PL=1 F2000   ; a confirmer
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000     ; degager
  N85 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000      ; tete verticale
  N90 G1
  ```
- **Où l'insérer** : avant une suite de blocs `POLY` générée par la FAO.
- **Pièges** :
  - Sans effet en interpolation linéaire ou circulaire, ni si tous les axes sont dans `FGROUP` (*Notions complémentaires*, §4.6).
  - ⚠️ Effet sur `B`/`C` programmés directement : à confirmer en simulation.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ effet sur les axes de la tête.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §4.6.
