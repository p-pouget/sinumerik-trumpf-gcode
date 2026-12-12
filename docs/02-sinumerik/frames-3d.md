# Frames 3D et plans inclinés

[← Langage SINUMERIK](README.md) · Voir aussi : [Origines et frames](origines-frames.md) · [Orientation de la tête](orientation-tete.md)

> ⚠️ **Sécurité** : un frame incliné change le sens de **tous** les axes du repère pièce.
> Une erreur d'angle envoie la tête dans une mauvaise direction : risque de collision.
> Extraits **non testés sur machine**.

Les frames de la fiche [Origines et frames](origines-frames.md) tournent le repère dans
un plan. Les instructions ci-dessous **inclinent le repère dans l'espace** : on décrit
ensuite un contour 2D « à plat » dans le plan incliné.

---

### ROTS / AROTS / CROTS — Rotation par angles solides

- **Rôle** : incliner le repère pièce pour que son plan de travail soit parallèle à un
  plan incliné, défini par **deux angles solides**.
- **Syntaxe** :
  ```gcode
  ROTS X… Y…        ; plan G17 aligne sur le plan incline (absolu)
  AROTS X… Y…       ; idem, additif
  CROTS X… Y…       ; idem, par rapport au frame enregistre
  ```
  Paires possibles : `X… Y…`, `Z… X…` ou `Y… Z…`.
- **Paramètres** :

  | Écriture | Effet |
  |---|---|
  | `ROTS` | Rotation absolue du frame programmable |
  | `AROTS` | Rotation ajoutée au frame programmable existant |
  | `CROTS` | Comme `ROTS`, mais par rapport au frame enregistré dans la CN |
  | Angles | Angles formés par le plan incliné avec les plans principaux du repère non tourné |

- **Exemple 2D** (face inclinée, tête fixe) :
  ```gcode
  N10 G17 G54
  N20 G0 X=IC(0) Y=IC(0) Z50.000   ; hauteur de securite (valeur d'exemple)
  N30 TRANS X50 Y0 Z20        ; origine sur l'arete de la face inclinee
  N40 AROTS X0 Y30            ; plan G17 incline (angles a adapter)
  N45 G0 X=IC(0) Y=IC(0) Z=IC(0) B30.000 C0.000   ; tete inclinee fixe, sur place (valeurs d'exemple)
  N50 G0 X10.000 Y10.000 Z50.000   ; au-dessus du depart, dans le repere incline
  N60 G0 X10.000 Y10.000 Z1.000   ; hauteur de coupe au-dessus de la face (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N70 G1 X40.000 Y10.000 Z1.000 F2000   ; contour a plat dans le plan incline, tete fixe
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X40.000 Y10.000 Z20.000   ; degagement
  N90 TRANS                   ; annule decalage et rotation
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G17 G54
  N15 G0 X=IC(0) Y=IC(0) Z50.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N20 G0 X50.000 Y0.000 Z50.000 B0.000 C90.000    ; hauteur de securite (valeur d'exemple)
  N30 TRANS X50 Y0 Z20        ; origine sur l'arete de la face inclinee
  N40 AROTS X30 Y0            ; plan G17 incline (angles a adapter)
  N50 G0 X10.000 Y10.000 Z50.000 B30.000 C90.000  ; au-dessus du depart, tete perpendiculaire a la face
  N60 G0 X10.000 Y10.000 Z1.000 B30.000 C90.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N70 G1 X40.000 Y10.000 Z1.000 B45.000 C90.000 F2000   ; biseau sur la face : la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X40.000 Y10.000 Z20.000 B45.000 C90.000  ; degagement
  N85 G0 X40.000 Y10.000 Z20.000 B0.000 C90.000   ; tete verticale
  N90 TRANS                   ; annule decalage et rotation
  ```
- **Où l'insérer** : après le décalage qui place l'origine sur le plan incliné, avant
  le contour. Annuler ensuite (`TRANS` sans argument).
- **Pièges** :
  - **Deux angles au plus** : un troisième « sur-définirait » le plan, ce qui est
    interdit. Avec un seul angle, l'effet est celui de `ROT`/`AROT` (§12.5).
  - L'origine du repère n'est pas déplacée par `ROTS` : la placer avant avec
    `TRANS`/`ATRANS`.
  - Le sens des angles se lit sur les figures du manuel (§12.5). Vérifier en simulation
    avant tout essai.
  - Incliner le repère seul, tête fixe, donne du 3+2 : ce n'est pas une version 3D. La
    3D commence quand la tête pivote pendant la coupe. ⚠️ Sens d'inclinaison et angles
    de tête à confirmer en simulation.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base* 03/2013, §12.5.

---

### TOFRAME / TOROT — Repère aligné sur l'outil

- **Rôle** : créer un repère dont l'axe Z suit l'**orientation actuelle de l'outil**.
  On peut alors dégager l'outil le long de son axe, par un simple déplacement en Z.
- **Syntaxe** :
  ```gcode
  TOFRAME           ; Z du repere = orientation de l'outil (ou TOFRAMEZ)
  TOFRAMEX          ; X du repere = orientation de l'outil
  TOFRAMEY          ; Y du repere = orientation de l'outil
  TOROT             ; meme rotation, sans toucher au reste du frame
  TOROTOF           ; desactive l'alignement sur l'outil
  ```
- **Paramètres** :

  | Instruction | Effet sur le frame programmable (`$P_PFRAME`) |
  |---|---|
  | `TOFRAME` | Écrit un frame dont l'axe Z suit l'outil |
  | `TOROT` | Remplace **seulement la rotation** ; décalages et autres composantes conservés |
  | `TOROTOF` | Désactive l'alignement |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N20 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf

  N100 TOFRAME                ; repere aligne sur l'outil (vertical : comme Z)
  N110 G91 G0 X0.000 Y0.000 Z20.000   ; en G91 : recul de 20 mm le long de l'outil, X et Y a 0
  N120 G90
  N130 TOROTOF                ; fin de l'alignement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N15 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N100 TOFRAME                ; repere aligne sur l'outil incline
  N110 G91 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; en G91 : recul de 20 mm le long de l'outil (sens a confirmer)
  N120 G90
  N130 TOROTOF                ; fin de l'alignement
  N140 G0 X=IC(0) Y=IC(0) Z=IC(0) B0.000 C0.000   ; tete verticale sur place, une fois degagee
  ```
- **Où l'insérer** : là où il faut dégager ou travailler dans l'axe de l'outil, par
  exemple après un arrêt en plein programme 5 axes.
- **Pièges** :
  - L'orientation des axes X et Y du nouveau repère dépend d'un paramètre machine
    (MD21110) (§12.8).
  - `TOFRAME` écrit dans le frame programmable : il remplace un frame programmé avant.
    Le sauvegarder si besoin (voir [exemple 04](../../exemples/04-sous-programme-proc/)).
  - ⚠️ Usage dans les programmes TRUMPF à vérifier.
  - ⚠️ `TOFRAME` prend l'orientation de l'outil dans la cinématique (transformation ou
    porte-outil orientable) : fonctionnement sur la machine TRUMPF, quand `B`/`C` sont
    programmés directement, à vérifier.
- **Disponibilité** : Siemens standard (avec une orientation d'outil, donc en 5 axes).
- **Statut** : ✅ / ⚠️ usage TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base* 03/2013, §12.8.

---

### PAROT / PAROTOF — Repère aligné sur la pièce

- **Rôle** : tourner le repère pour l'**aligner sur la pièce**. Les décalages, mises à
  l'échelle et symétries du frame actif sont conservés.
- **Syntaxe** :
  ```gcode
  PAROT
  ...
  PAROTOF
  ```
- **Paramètres** : aucun.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 PAROT                   ; repere aligne sur la piece
  N20 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X100.000 Y0.000 Z20.000   ; degagement
  N90 PAROTOF
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 PAROT                   ; repere aligne sur la piece
  N15 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N65 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  N90 PAROTOF
  ```
- **Où l'insérer** : avant l'usinage d'une pièce posée sur un porte-pièce orientable.
- **Pièges** :
  - ⚠️ dépend d'une cinématique avec porte-pièce orientable, configurée par
  le constructeur. Utilité sur une machine laser TRUMPF à vérifier.
  - ⚠️ Pensé pour un porte-pièce orientable ; son intérêt avec le vireur `C1` n'est pas
    établi.
- **Disponibilité** : Siemens standard, selon la cinématique.
- **Statut** : ✅ / ⚠️ utilité sur la machine.
- **Source** : SIEMENS, *840D sl — Notions de base* 03/2013, §12.8.
