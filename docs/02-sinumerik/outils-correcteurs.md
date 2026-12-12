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
  N20 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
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
  N15 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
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
  N20 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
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
  N15 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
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
  N20 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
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
  N15 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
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
  - Ces corrections sont **effacées à la fin du programme** (§5.8).
  - ⚠️ Sur la machine TRUMPF, l'usage de ces corrections et leur interaction avec la
    technologie sont à vérifier.
  - ⚠️ En 3D, une correction de longueur programmée change le point autour duquel la
    tête pivote : usage TRUMPF à vérifier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ usage TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base*, §5.8.
