# Tube et vireur `C1`

[← Langage SINUMERIK](README.md) · Voir aussi : [Orientation de la tête](orientation-tete.md) ·
[Plans, cotation, unités](../01-base-iso/plans-cotes-unites.md)

> ⚠️ **Sécurité** : le vireur fait **tourner la pièce**. Une rotation tête basse peut
> accrocher la buse ou arracher le tube du montage. Toujours dégager la tête avant de
> tourner `C1`. Extraits **non testés sur machine**.

## Le principe

Sur la machine de référence, le **vireur** porte l'axe rotatif `C1` : il fait tourner la
pièce, par exemple un tube, autour de son axe. Deux façons de découper autour d'un tube :

- **Indexation** : la tête dégagée, on tourne `C1` jusqu'à amener la zone à découper
  sur le dessus, puis on découpe. C'est ce que font les versions 3D des exemples 02, 04,
  17, 20 et 23.
- **`C1` qui tourne pendant la coupe** (6 axes avec la tête) : la pièce tourne en même
  temps que la tête se déplace. Aucun exemple du dépôt ne le fait tant que la
  configuration TRUMPF n'est pas connue (⚠️).

Hypothèses des exemples (⚠️ à adapter) : tube posé selon `X`, `C1` tourne autour de
l'axe du tube, origine `G54` sur l'axe du tube (dessus du tube en `Y0 Z=rayon`).
Nom de programmation du vireur, course et réglage modulo de `C1` : ⚠️ à relever sur la
machine ([état des vérifications](../../etat-des-verifications.md)).

---

## Axe rotatif sans fin : modulo 360°

Un vireur qui fait tourner un tube peut être réglé en axe rotatif **sans fin**
(« modulo ») ou en axe rotatif **à course limitée**. Ce réglage est fait par le
constructeur (paramètre machine MD30310) ; il change la façon d'écrire les positions de
`C1`.

| | Avec conversion modulo (axe sans fin) | Sans conversion modulo |
|---|---|---|
| Positions absolues | De 0 à 359,999° | Valeurs signées, au-delà de 360° possibles (ex. `AC(1500)` = plus de 4 tours) |
| `ACP` / `ACN` (sens imposé) | Permis : sens de rotation imposé, quelle que soit la position actuelle | **Refusés** : alarme 16810 / 16820 |
| `AC` ou `G90` seuls | Le sens dépend de la position actuelle (ou plus court chemin, selon un réglage constructeur, MD30455) | Le sens découle du signe de la position actuelle |
| `DC` (plus court chemin) | Permis, de 0 à 359,999° (au plus 180° de rotation) | Permis aussi, même comportement |
| Fins de course logiciels | Inactifs (l'automate peut les réactiver) | Actifs |

L'affichage en 0 à 360° est un **autre** réglage (MD30320) : un affichage qui revient à
0 après 360° ne prouve donc pas que la conversion modulo est active.

Conséquences pour les programmes :
- avec un tube non symétrique ou un montage qui dépasse, imposer le sens avec `ACP` /
  `ACN` (si l'axe est modulo) évite qu'il tourne du mauvais côté ;
- un programme écrit pour un axe modulo (`ACP`, `ACN`) s'arrête en alarme sur un axe non
  modulo, et inversement une position comme `C1=720` n'a de sens que sans modulo.

⚠️ Réglage de `C1` sur la machine TRUMPF (modulo ou non, affichage, plus court chemin
par défaut) : à vérifier.

**Statut** : ✅ comportement des axes rotatifs (*Fonctions d'extension* 09/2011, R2) /
⚠️ réglage de `C1` sur la machine.
**Source** : SIEMENS, *SINUMERIK 840D sl / 828D — Extended Functions*, Function Manual
09/2011, chapitre R2 (§13.1, §13.3.2, §13.3.3).

---

### DC / ACP / ACN — Position absolue d'un axe rotatif

- **Rôle** : amener un axe rotatif à une position absolue en choisissant le sens de
  rotation : chemin le plus court, sens positif ou sens négatif.
- **Syntaxe** :
  ```gcode
  C1=DC(valeur)        ; chemin le plus court (180 deg au plus)
  C1=ACP(valeur)       ; sens positif
  C1=ACN(valeur)       ; sens negatif
  ```
- **Paramètres** :

  | Écriture | Effet |
  |---|---|
  | `DC(valeur)` | Position absolue atteinte par le chemin le plus court |
  | `ACP(valeur)` | Position absolue atteinte en tournant dans le sens positif |
  | `ACN(valeur)` | Position absolue atteinte en tournant dans le sens négatif |
  | `valeur` | Position en degrés, de 0 à 360 |

- **Exemple 2D** (tube indexé, tête verticale) :
  ```gcode
  N10 G0 Z50.000                ; monter sur place (valeur d'exemple)
  N20 G0 X40.000 Y0.000 Z50.000                 ; au-dessus du tube
  N30 G0 X40.000 Y0.000 Z50.000 C1=DC(90)       ; tube a 90 deg, chemin le plus court
  N40 G0 X40.000 Y0.000 Z31.000                 ; hauteur de coupe sur le dessus (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N50 G1 X60.000 Y0.000 Z31.000 F2000           ; fente le long du tube
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X60.000 Y0.000 Z50.000                 ; degager AVANT de tourner
  N70 G0 X60.000 Y0.000 Z50.000 C1=ACP(270)     ; tube a 270 deg, en tournant dans le sens positif
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 Z50.000    ; monter sur place
  N20 G0 X40.000 Y0.000 Z50.000 B0.000 C90.000      ; au-dessus du tube, tete verticale
  N30 G0 X40.000 Y0.000 Z50.000 B0.000 C90.000 C1=DC(90)   ; tube a 90 deg
  N40 G0 X40.000 Y0.000 Z31.000 B0.000 C90.000      ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X60.000 Y0.000 Z31.000 B20.000 C90.000 F2000   ; la tete s'incline en coupant (biseau)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X60.000 Y0.000 Z50.000 B20.000 C90.000     ; degager
  N70 G0 X60.000 Y0.000 Z50.000 B0.000 C90.000      ; tete verticale
  N80 G0 X60.000 Y0.000 Z50.000 B0.000 C90.000 C1=ACP(270) ; puis tourner le tube
  ```
- **Où l'insérer** : dans le bloc qui tourne le tube, une fois la tête dégagée et
  verticale, entre deux découpes.
  ```gcode
  ; extinction laser : cycle TC_, selon doc Trumpf
  N100 G0 X60.000 Y0.000 Z50.000               ; degager
  N110 G0 X60.000 Y0.000 Z50.000 C1=DC(180)    ; tourner le tube
  N120 G0 X60.000 Y0.000 Z31.000               ; redescendre (valeur d'exemple)
  ```
- **Pièges** :
  - `DC`, `ACP` et `ACN` sont **non modaux** et ne dépendent pas de `G90`/`G91`
    (*Notions de base*, §8.3.4).
  - `ACP` et `ACN` exigent un axe réglé en **modulo** (plage 0 à 360°) dans les
    paramètres machine. ⚠️ Réglage de `C1` à vérifier.
  - Le sens positif (horaire ou antihoraire) est fixé par paramètre machine : vérifier
    sur la machine avant de compter sur `ACP`/`ACN` pour éviter un obstacle.
  - Avec `DC`, la rotation fait 180° au plus : le sens peut changer d'une position à
    l'autre.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ modulo et sens positif de `C1` sur la machine.
- **Source** : SIEMENS, *840D sl — Notions de base*, §8.3.4 (`DC`, `ACP`, `ACN`).

---

### IC() sur un axe rotatif — Rotation relative

- **Rôle** : tourner un axe rotatif d'un angle donné à partir de sa position actuelle,
  y compris de plus de 360°. `IC()` marche aussi sur les axes linéaires (`X`, `Y`, `Z`) :
  voir [`G90` / `G91` / `IC()`](../01-base-iso/plans-cotes-unites.md#g90--g91--ac--ic--cotation-absolue--relative).
- **Syntaxe** :
  ```gcode
  C1=IC(angle)         ; rotation relative, sans quitter G90
  ```
- **Paramètres** : `angle` en degrés, positif ou négatif.
- **Exemple 2D** (tube indexé, tête verticale) :
  ```gcode
  N10 G0 Z50.000                ; monter sur place (valeur d'exemple)
  N20 G0 X30.000 Y0.000 Z50.000 C1=DC(0)        ; au-dessus du tube, tube a 0 deg
  N30 G0 X30.000 Y0.000 Z31.000                 ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X40.000 Y0.000 Z31.000 F2000           ; fente sur le dessus
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X40.000 Y0.000 Z50.000                 ; degager
  N60 G0 X40.000 Y0.000 Z50.000 C1=IC(90)       ; +90 deg depuis la position actuelle
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 Z50.000    ; monter sur place
  N20 G0 X30.000 Y0.000 Z50.000 B0.000 C90.000 C1=DC(0)   ; au-dessus du tube
  N30 G0 X30.000 Y0.000 Z31.000 B0.000 C90.000      ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X40.000 Y0.000 Z31.000 B15.000 C90.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X40.000 Y0.000 Z50.000 B15.000 C90.000     ; degager
  N60 G0 X40.000 Y0.000 Z50.000 B0.000 C90.000      ; tete verticale
  N70 G0 X40.000 Y0.000 Z50.000 B0.000 C90.000 C1=IC(90)   ; tube +90 deg
  ```
- **Où l'insérer** : pour répéter une découpe à intervalle régulier autour du tube, par
  exemple dans une boucle ou une section répétée (`REPEAT`, voir
  [Structures de contrôle](structures-controle.md)).
- **Pièges** :
  - Avant de tourner le tube : **laser éteint et tête remontée en `Z`**, sinon risque de
    collision (surtout avec un tube carré ou rectangulaire).
  - Pour tourner un axe modulo de **plus de 360°** dans un bloc, il faut `G91` ou `IC()`
    (*Notions de base*, §8.3.4).
  - Après plusieurs `IC()`, la position affichée dépend du réglage modulo. Reprendre une
    position absolue avec `DC` si le programme doit repartir d'un angle connu.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ modulo de `C1` sur la machine.
- **Source** : SIEMENS, *840D sl — Notions de base*, §8.3.4.

---

### FGREF — Rayon de référence d'un axe rotatif

- **Rôle** : donner le rayon qui sert à convertir la rotation d'un axe rotatif en
  vitesse sur la trajectoire, pour que `F` reste une avance en mm/min quand cet axe
  bouge dans le même bloc.
- **Syntaxe** :
  ```gcode
  FGROUP(X, Y, Z, C1)  ; axes qui entrent dans le calcul de l'avance
  FGREF[C1]=rayon      ; rayon de reference de C1 (mm)
  ```
- **Paramètres** :

  | Élément | Signification |
  |---|---|
  | `FGROUP(…)` | Axes pris en compte dans l'avance ; l'axe rotatif doit y figurer |
  | `FGREF[axe]=rayon` | Rayon effectif de l'axe rotatif, dans l'unité de longueur active |

- **Exemple 2D** (tube, tête verticale, `C1` qui tourne en coupant) :
  ```gcode
  N10 FGROUP(X, Y, Z, C1)
  N20 FGREF[C1]=30             ; rayon du tube (valeur d'exemple)
  N30 G0 Z50.000                ; monter sur place
  N40 G0 X20.000 Y0.000 Z50.000 C1=DC(0)        ; au-dessus du tube
  N50 G0 X20.000 Y0.000 Z31.000                 ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X40.000 Y0.000 Z31.000 C1=IC(90) F2000   ; helice : X avance, le tube tourne
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X40.000 Y0.000 Z50.000                 ; degager
  N80 FGROUP()                 ; retour au reglage machine
  ```
- **Exemple 3D** (la tête pivote en coupant, 6 axes) :
  ```gcode
  N10 FGROUP(X, Y, Z, C1)
  N20 FGREF[C1]=30             ; rayon du tube (valeur d'exemple)
  N30 G0 Z50.000    ; monter sur place
  N40 G0 X20.000 Y0.000 Z50.000 B0.000 C90.000 C1=DC(0)   ; au-dessus du tube
  N50 G0 X20.000 Y0.000 Z31.000 B0.000 C90.000      ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X40.000 Y0.000 Z31.000 B15.000 C90.000 C1=IC(90) F2000   ; la tete pivote, le tube tourne
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X40.000 Y0.000 Z50.000 B15.000 C90.000     ; degager
  N80 G0 X40.000 Y0.000 Z50.000 B0.000 C90.000      ; tete verticale
  N90 FGROUP()                 ; retour au reglage machine
  ```
- **Où l'insérer** : avant le premier bloc de coupe où `C1` tourne avec les autres axes ;
  `FGROUP()` sans argument après la coupe.
- **Pièges** :
  - Tous les axes concernés doivent être dans `FGROUP` pour compter dans l'avance
    (*Notions de base*, §7.1).
  - Sans `FGREF`, la CN prend 1° = 1 mm au démarrage et au RESET, soit un rayon de
    référence d'environ 57,3 mm (§7.1) : sur un tube plus petit, la vitesse réelle à la
    surface serait fausse.
  - L'unité du rayon suit `G70`/`G71`/`G700`/`G710` (§7.1).
  - ⚠️ `C1` qui tourne pendant la coupe (6 axes) : la configuration TRUMPF n'est pas
    connue. Aucun exemple complet du dépôt ne le fait.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ usage de `C1` pendant la coupe sur la machine TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base*, §7.1 (`FGROUP`, `FGREF`).

---

### TRACYL — Transformation de surface cylindrique

- **Rôle** : programmer une découpe sur un cylindre comme si sa surface était
  **déroulée à plat** ; la CN convertit en mouvements de l'axe rotatif.
- **Syntaxe** :
  ```gcode
  TRACYL(d)            ; active, avec le diametre de travail d
  TRACYL(d, n)         ; idem, jeu de donnees TRACYL n (1 ou 2)
  TRAFOOF              ; desactive
  ```
- **Paramètres** :

  | Paramètre | Signification |
  |---|---|
  | `d` | Diamètre de référence (de travail), supérieur à 1 |
  | `n` | Numéro du jeu de données `TRACYL` (facultatif) |

- **Exemple 2D** (tube, tête radiale) :
  ```gcode
  ; TRACYL : transformation configuree par le constructeur (presence a verifier)
  N10 G0 Z50.000                ; monter sur place (valeur d'exemple)
  N20 TRACYL(60)               ; tube de diametre 60 : surface deroulee
  N30 G0 X20.000 Y0.000 Z50.000                 ; X le long du tube, Y sur le developpe
  N40 G0 X20.000 Y0.000 Z31.000                 ; hauteur de coupe ; Z radial (a verifier)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X40.000 Y30.000 Z31.000 F2000          ; trait en diagonale sur le developpe
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X40.000 Y30.000 Z50.000                ; degager
  N70 TRAFOOF
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; TRACYL se desactive si une autre transformation (TRAORI...) est activee :
  ; une tete qui pivote se programme alors SANS TRACYL, en lignes completes
  N10 G0 Z50.000    ; monter sur place
  N20 G0 X20.000 Y0.000 Z50.000 B0.000 C90.000 C1=DC(0)   ; au-dessus du tube
  N30 G0 X20.000 Y0.000 Z31.000 B0.000 C90.000      ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X40.000 Y0.000 Z31.000 B15.000 C90.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X40.000 Y0.000 Z50.000 B15.000 C90.000     ; degager
  N60 G0 X40.000 Y0.000 Z50.000 B0.000 C90.000      ; tete verticale
  ```
- **Où l'insérer** : autour d'une découpe qui suit la circonférence du tube, après le
  positionnement au-dessus du tube ; `TRAFOOF` à la fin.
- **Pièges** :
  - Une transformation `TRACYL` active est **désactivée** si une autre transformation
    est activée dans le canal (`TRANSMIT`, `TRAANG`, `TRAORI`…) (*Notions
    complémentaires*, §6.8.2).
  - Il existe trois types (sans correction de paroi de rainure, avec, et avec correction
    programmable), choisis par le constructeur : pensés pour le fraisage de rainures.
  - Certains axes ne peuvent pas servir d'axe de positionnement pendant `TRACYL`
    (§6.8.2).
  - ⚠️ Présence et configuration de `TRACYL` sur la machine TRUMPF : à vérifier ; les
    exemples du dépôt ne l'utilisent pas.
- **Disponibilité** : option, transformation configurée par le constructeur.
- **Statut** : ✅ instruction / ⚠️ présence sur la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §6.8.2 (`TRACYL`).

---

### POS / POSA / FA / WAITP — Axe de positionnement

- **Rôle** : déplacer un axe **indépendamment de la trajectoire**, à sa propre avance,
  par exemple le vireur `C1` pendant que la tête se déplace tête dégagée.
- **Syntaxe** :
  ```gcode
  POS[C1]=position     ; le bloc suivant attend que C1 soit arrive
  POSA[C1]=position    ; le programme continue sans attendre
  FA[C1]=avance        ; avance propre de l'axe (mm/min ou deg/min)
  WAITP(C1)            ; attendre la fin d'un POSA (bloc seul)
  ```
- **Paramètres** :

  | Élément | Signification |
  |---|---|
  | `POS[axe]=` | Position à atteindre ; le bloc suivant n'est exécuté qu'une fois l'axe arrivé |
  | `POSA[axe]=` | Même chose, mais le programme continue pendant le déplacement |
  | `FA[axe]=` | Avance de l'axe de positionnement |
  | `WAITP(axe)` | Attend que l'axe programmé en `POSA` soit arrivé |

- **Exemple 2D** (tube indexé, tête verticale) :
  ```gcode
  N10 FA[C1]=3000              ; avance du vireur (valeur d'exemple)
  N20 G0 Z50.000                ; monter sur place (valeur d'exemple)
  N30 G0 X40.000 Y0.000 Z50.000 POS[C1]=90      ; la tete se place, le tube tourne ; on attend C1
  N40 G0 X40.000 Y0.000 Z31.000                 ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N50 G1 X60.000 Y0.000 Z31.000 F2000           ; fente sur le dessus
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X60.000 Y0.000 Z50.000                 ; degager AVANT de tourner
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 FA[C1]=3000              ; avance du vireur (valeur d'exemple)
  N20 G0 Z50.000    ; monter sur place
  N30 G0 X40.000 Y0.000 Z50.000 B0.000 C90.000 POSA[C1]=90   ; le tube tourne pendant l'approche
  N35 WAITP(C1)                ; attendre C1 AVANT de descendre
  N40 G0 X40.000 Y0.000 Z31.000 B0.000 C90.000      ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X60.000 Y0.000 Z31.000 B15.000 C90.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X60.000 Y0.000 Z50.000 B15.000 C90.000     ; degager
  N70 G0 X60.000 Y0.000 Z50.000 B0.000 C90.000      ; tete verticale
  ```
- **Où l'insérer** : sur les blocs où `C1` doit tourner pendant que la tête se déplace
  au-dessus de la pièce ; `WAITP` avant tout bloc qui suppose `C1` arrivé.
- **Pièges** :
  - `POSA` : si un bloc suivant provoque un **arrêt du prétraitement** (lecture d'une
    variable `$A…`, par exemple), il n'est exécuté qu'après tous les blocs déjà prêts, et
    le bloc précédent s'arrête en arrêt précis (*Notions de base*, §7.2).
  - Après `WAITP`, l'axe n'appartient plus au programme jusqu'à sa prochaine
    programmation (§7.2).
  - Toujours **attendre `C1`** (`POS` ou `WAITP`) avant de descendre à la hauteur de
    coupe : un tube qui tourne sous la buse peut l'accrocher.
  - ⚠️ `C1` déplacé comme axe de positionnement sur la machine TRUMPF : à vérifier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ usage de `C1` en axe de positionnement sur la machine.
- **Source** : SIEMENS, *840D sl — Notions de base*, §7.2.

---

### FINEA / COARSEA / IPOENDA — Critère de fin de mouvement d'un axe

- **Rôle** : choisir quand un mouvement d'axe seul (par exemple le vireur `C1` en
  `POS`) est considéré comme terminé, donc quand le bloc suivant peut démarrer.
- **Syntaxe** :
  ```gcode
  FINEA[<axe>]              ; arret precis fin
  COARSEA[<axe>]            ; arret precis grossier
  IPOENDA[<axe>]            ; fin de l'interpolation (consigne arrivee)
  ```
- **Paramètres** :

  | Instruction | Le mouvement est fini quand… (*Notions complémentaires* §4.11) |
  |---|---|
  | `FINEA[axe]` | l'axe est dans la fenêtre d'arrêt précis **fin** |
  | `COARSEA[axe]` | l'axe est dans la fenêtre d'arrêt précis **grossier** (plus tôt) |
  | `IPOENDA[axe]` | la consigne a fini de bouger (« arrêt de l'interpolateur »), sans attendre l'axe réel |

  Les trois sont **modales**. Le manuel décrit aussi `IPOBRKA` (changement de bloc sur
  la rampe de freinage) et `ADISPOSA` (fenêtre de tolérance). Le critère actif se lit
  dans `$AA_MOTEND`.
- **Exemple 2D** (tube indexé, tête verticale) :
  ```gcode
  N10 FA[C1]=3000 FINEA[C1]                     ; C1 : arret precis fin (valeur d'exemple pour FA)
  N20 G0 Z50.000                ; monter sur place (valeur d'exemple)
  N30 G0 X40.000 Y0.000 Z50.000 POS[C1]=90      ; le bloc suivant attend C1 bien arrive
  N40 G0 X40.000 Y0.000 Z31.000                 ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X60.000 Y0.000 Z31.000 F2000           ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X60.000 Y0.000 Z50.000                 ; degager
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 FA[C1]=3000 FINEA[C1]                     ; C1 : arret precis fin
  N20 G0 Z50.000   ; monter sur place
  N30 G0 X40.000 Y0.000 Z50.000 B0.000 C90.000 POS[C1]=90   ; attendre C1 arrive
  N40 G0 X40.000 Y0.000 Z31.000 B0.000 C90.000  ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X60.000 Y0.000 Z31.000 B15.000 C90.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X60.000 Y0.000 Z50.000 B15.000 C90.000 ; degager, angles repetes
  N70 G0 X60.000 Y0.000 Z50.000 B0.000 C90.000  ; tete verticale
  ```
- **Où l'insérer** : avant les mouvements `POS` / `POSA` de l'axe, en début de
  programme ou avant la portion concernée :
  ```gcode
  N10 FINEA[C1]                                 ; avant le premier POS[C1]
  N20 G0 Z50.000                ; valeur d'exemple
  N30 G0 X40.000 Y0.000 Z50.000 POS[C1]=90
  N40 G0 X40.000 Y0.000 Z31.000                 ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X60.000 Y0.000 Z31.000 F2000           ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X60.000 Y0.000 Z50.000
  N70 M30
  ```
- **Pièges** :
  - Ces critères valent pour les **mouvements d'un axe seul** (axe de positionnement,
    axe commandé par action synchrone ou par l'automate), pas pour la trajectoire `X Y Z
    B C`, qui suit `G601`/`G602`/`G603` (§4.11).
  - `IPOENDA` ou `COARSEA` font démarrer le bloc suivant plus tôt : le tube peut encore
    bouger un peu quand la buse descend. Avant une descente vers le tube, préférer
    `FINEA`.
  - Ils s'écrivent aussi dans une action synchrone (exemple du §4.11).
  - ⚠️ Critère par défaut de `C1` sur la machine TRUMPF : à vérifier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ réglage de `C1` sur la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, §4.11.
