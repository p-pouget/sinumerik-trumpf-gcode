# Outils et correcteurs

[← Langage SINUMERIK](README.md) · Voir aussi : [Orientation de la tête](orientation-tete.md) · [Correction de saignée](correction-saignee.md)

> ⚠️ **Sécurité** : une longueur d'outil fausse décale **toute** la trajectoire. En
> 5 axes, l'erreur se reporte sur chaque changement d'orientation : risque de
> collision. Extraits **non testés sur machine**.

## Le principe

On programme la **géométrie de la pièce**, pas celle de l'outil. La CN corrige la
trajectoire avec les données de l'outil (longueur, rayon) enregistrées dans sa
**mémoire de correcteurs**. Le programme ne fait qu'appeler l'outil (`T`) et le jeu de
correcteurs (`D`) (*Notions de base* 03/2013, §5.1).

| Donnée | Rôle | Fiche |
|---|---|---|
| **Longueur d'outil** | Distance entre le point de référence du porte-outil et la pointe de l'outil | ci-dessous |
| **Rayon d'outil** | Décalage de la trajectoire à côté du contour | [Correction de saignée](correction-saignee.md) |

**En 5 axes**, quand la transformation `TRAORI` est active, les cotes `X`, `Y`, `Z`
désignent la **pointe de l'outil**. La CN déduit la position des axes de la longueur
d'outil et de l'orientation (*Notions complémentaires* 03/2013, §6.2.2). Une longueur
fausse fausse donc toute la trajectoire.

> ⚠️ **Sur un laser**, ce qui joue le rôle d'« outil » (tête, buse, point focal) et la
> façon dont TRUMPF renseigne la longueur sont à vérifier dans la documentation TRUMPF.
> Ne jamais modifier les données d'outil de la machine sans habilitation.

---

### T — Sélection d'outil

- **Rôle** : sélectionner un outil par son numéro.
- **Syntaxe** :
  ```gcode
  T<numero>        ; ou T=<numero>
  T0               ; desactive l'outil actif
  M6               ; change l'outil (machines configurees "T puis M6")
  ```
- **Paramètres** : numéro d'outil, de 0 à 32000.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 T1 D1                   ; outil 1, jeu de correcteurs 1
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X100.000 Y0.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 T1 D1                   ; outil 1, jeu de correcteurs 1
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N65 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : en début de programme, avant le premier déplacement qui utilise
  l'outil.
- **Pièges** :
  - Selon la configuration, `T` change l'outil directement (§4.1.1), ou seulement le
    sélectionne, le changement se faisant avec `M6` (§4.1.2).
  - Avec la gestion d'outils (option), la programmation change (§4.2).
  - En 3D, quand la tête pivote, la position de la buse dépend de la longueur d'outil.
    ⚠️ Ce qui tient lieu d'outil sur le laser (buse, point focal) est à établir dans la
    doc TRUMPF.
- **Disponibilité** : Siemens standard ; gestion d'outils en option.
- **Statut** : ✅ / ⚠️ usage sur la machine TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base*, §4.1 et §4.2.

---

### D — Appel du jeu de correcteurs

- **Rôle** : activer les correcteurs (longueur, rayon) d'un tranchant de l'outil actif.
- **Syntaxe** :
  ```gcode
  D<numero>        ; active le jeu de correcteurs
  D0               ; desactive les correcteurs de l'outil
  ```
- **Paramètres** : numéro de 0 à 32000.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 T1 D1                   ; correction de longueur active des ce bloc
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X100.000 Y0.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 T1 D1                   ; correction de longueur active des ce bloc
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N65 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : avec `T`, en début de programme.
- **Pièges** :
  - La **correction de longueur agit dès que `D` est programmé**. La correction de
    rayon, elle, demande en plus `G41`/`G42` (§5.6).
  - Sans `D` programmé, c'est le réglage par défaut des paramètres machine qui
    s'applique au changement d'outil. Une correction de longueur peut donc être active
    sans `D` écrit (§5.6).
  - La correction de longueur dépend de l'**orientation de l'outil** dans l'espace
    (§5.2). En 5 axes, elle suit l'orientation programmée.
  - En 3D, une longueur d'outil fausse décale **toute** la trajectoire et fausse chaque
    pivot de la tête. ⚠️ Renseignement de la longueur par TRUMPF.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ comportement par défaut sur la machine.
- **Source** : SIEMENS, *840D sl — Notions de base*, §5.2 et §5.6.

---

### TOFFL / TOFF / TOFFR — Correction d'outil programmée

- **Rôle** : modifier dans le programme la longueur ou le rayon **effectif** de l'outil,
  **sans changer** les valeurs enregistrées dans la mémoire de correcteurs.
- **Syntaxe** :
  ```gcode
  TOFFL=valeur               ; longueur (ou TOFFL[1], TOFFL[2], TOFFL[3])
  TOFF[axe]=valeur           ; longueur, rapportee a un axe geometrique
  TOFFR=valeur               ; rayon
  ```
- **Paramètres** :

  | Instruction | Rapportée à |
  |---|---|
  | `TOFFL` | aux composantes de longueur L1, L2, L3 de l'outil (suit un changement de plan) |
  | `TOFF[axe]` | à un axe géométrique (ne suit pas un changement de plan) |
  | `TOFFR` | au rayon |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 TOFFL=0.2               ; longueur effective +0.2 mm pour ce programme
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X100.000 Y0.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 TOFFL=0.2               ; longueur effective +0.2 mm pour ce programme
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N65 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : après l'appel `T`/`D`, avant les déplacements concernés.
- **Pièges** :
  - `TOFFL` et `TOFF` ne vont pas dans le même bloc, et passer de l'un à l'autre **efface** la
    correction précédente (§5.8).
  - Ces corrections **restent actives après un changement d'outil** : les remettre à 0 (§5.8).
  - Ces corrections sont **effacées à la fin du programme** (§5.8).
  - ⚠️ Sur la machine TRUMPF, l'usage de ces corrections et leur interaction avec la
    technologie sont à vérifier.
  - ⚠️ En 3D, une correction de longueur programmée change le point autour duquel la
    tête pivote : usage TRUMPF à vérifier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ usage TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base*, §5.8.

---

### TOFFON / TOFFOF — Correction de longueur en ligne

- **Rôle** : superposer en temps réel, pendant le mouvement, une correction de longueur
  d'outil dans une direction de l'outil, par exemple depuis une action synchrone.
- **Syntaxe** :
  ```gcode
  TOFFON(<direction>[,<valeur>])            ; activer dans la direction X, Y ou Z de l'outil
  WHEN TRUE DO $AA_TOFF[<direction>]=<valeur>   ; correction ecrite en action synchrone
  TOFFOF(<direction>)                       ; remettre a zero (arret du pretraitement)
  ```
- **Paramètres** :

  | Élément | Signification (*Notions complémentaires* §9.10) |
  |---|---|
  | `<direction>` | Direction de l'outil (`X`, `Y`, `Z`) où la correction agit |
  | `<valeur>` | Valeur de départ facultative, appliquée tout de suite |
  | `$AA_TOFF[dir]` | Correction en cours, écrite en action synchrone |
  | `TOFFOF(dir)` | Efface la correction de cette direction et provoque un arrêt du prétraitement |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI) - TOFFON ne sert qu'avec elle
  N10 TOFFON(Z)                                 ; correction en ligne selon l'axe de l'outil
  N20 G0 Z20.000                  ; monter sur place (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000                  ; tete verticale
  N40 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N50 WHEN TRUE DO $AA_TOFF[Z]=0.2              ; correction d'exemple : 0,2 mm
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X100.000 Y0.000 Z1.000 F2000   ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X100.000 Y0.000 Z20.000                ; degager
  N80 TOFFOF(Z)
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N10 TOFFON(Z)
  N20 G0 Z20.000   ; monter sur place
  N30 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N50 WHEN TRUE DO $AA_TOFF[Z]=0.2              ; agit le long de l'outil, meme incline
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X100.000 Y0.000 Z1.000 B25.000 C0.000 F1500   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X100.000 Y0.000 Z20.000 B25.000 C0.000 ; degager, angles repetes
  N80 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000  ; tete verticale
  N90 TOFFOF(Z)
  ```
- **Où l'insérer** : après l'activation de la transformation, avant le contour ;
  `TOFFOF` après le dégagement :
  ```gcode
  ; transformation 5 axes active (voir TRAORI)
  N10 TOFFON(Z)
  N20 G0 Z20.000   ; valeur d'exemple
  N30 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000     ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 B10.000 C0.000 F1500   ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X50.000 Y0.000 Z20.000 B10.000 C0.000
  N70 G0 X50.000 Y0.000 Z20.000 B0.000 C0.000
  N80 TOFFOF(Z)
  N90 M30
  ```
- **Pièges** :
  - **Option sous licence**, utile seulement avec une transformation d'orientation
    (`TRAORI`) ou un porte-outil orientable (`TCARR`) actifs (§9.10).
  - La vitesse et l'accélération de la correction, et son mode (valeurs absolues ou
    non), viennent de paramètres machine (MD21190 à MD21196) : réglage constructeur.
  - `TOFFOF` efface la correction **sans déplacer d'axe** : la position affichée change.
  - ⚠️ Sur un laser, la distance buse-tôle est tenue par la régulation de hauteur
    TRUMPF ; superposer une correction de longueur peut entrer en conflit avec elle. À
    ne pas utiliser sans confirmation.
- **Disponibilité** : option Siemens (avec transformation 5 axes ou `TCARR`).
- **Statut** : ✅ / ⚠️ option et interaction avec la régulation de hauteur.
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, §9.10.
