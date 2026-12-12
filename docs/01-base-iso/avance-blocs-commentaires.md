# Avance F, numéros de bloc, commentaires et messages

[← Fonctions M](fonctions-m.md) · Suivant : [02 — Langage SINUMERIK →](../02-sinumerik/README.md)

> ⚠️ **Sécurité** : les extraits ci-dessous déplacent des axes. Ce sont des exemples
> pédagogiques **non testés sur machine**. Validez-les en simulation, puis à vide.

---

### F — Avance

- **Rôle** : fixer la vitesse de déplacement **le long de la trajectoire** pour
  `G1`, `G2`, `G3`.
- **Syntaxe** :
  ```gcode
  F valeur              ; modal
  G94                   ; F en mm/min (ou pouce/min) - cas usuel
  ```
- **Paramètres** :

  | Fonction | Unité de `F` | Usage |
  |---|---|---|
  | `G94` | mm/min | Avance linéaire, cas standard sur une machine laser |
  | `G95` | mm/tour de broche | Usinage avec broche. Sans objet sur une machine laser. |
  | `G93` | inverse du temps (1/min) | Le bloc dure `1/F` minute. Usage rare. |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G94                     ; F en mm/min
  N20 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 F3000   ; 3000 mm/min
  N60 X100.000 Y50.000 Z1.000   ; toujours 3000 mm/min (modal)
  N70 X0.000 Y50.000 Z1.000 F1500   ; nouvelle avance a partir de ce bloc
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X0.000 Y50.000 Z20.000   ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G94                     ; F en mm/min
  N15 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F3000   ; la tete pivote en coupant (B change)
  N70 X100.000 Y50.000 Z1.000 B20.000 C90.000 F1500   ; la tete pivote en coupant (C change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y50.000 Z20.000 B20.000 C90.000   ; degagement
  N90 G0 X100.000 Y50.000 Z20.000 B0.000 C0.000   ; tete verticale
  ```
- **Où l'insérer** : dans le premier bloc d'usinage (`G1`/`G2`/`G3`) de chaque
  contour, ou plus tôt avec les états initiaux. On la modifie là où la vitesse doit
  changer (petits rayons, angles vifs).
- **Pièges** :
  - Sur une machine laser, l'avance de coupe fait partie de la **technologie**
    (matière, épaisseur, gaz). ⚠️ Avec les cycles TRUMPF, vérifier si le `F` du
    programme est utilisé, remplacé ou plafonné par la technologie.
  - L'avance réelle est modulée par le **potentiomètre d'avance** (override) de
    l'opérateur, et limitée par la dynamique des axes dans les petits rayons (voir
    [Conduite de trajectoire](../02-sinumerik/trajectoire-vitesse.md)).
  - `F` n'agit pas en `G0`.
  - Quand `B` ou `C` bougent dans le même bloc que `X`/`Y`/`Z`, `F` porte sur les axes
    du groupe d'avance : par défaut (réglage machine), les axes géométriques ; les axes
    rotatifs suivent et arrivent en même temps. `FGROUP` change ce groupe (*Notions de
    base*, §7.1).
  - Un axe rotatif programmé seul dans un bloc avance en degrés/min. Pour une vitesse en
    mm/min à la surface d'un tube tourné par `C1` pendant la coupe : `FGREF[C1]=…` avec
    `C1` dans `FGROUP` (§7.1). ⚠️ Usage sur la machine TRUMPF.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ interaction avec la technologie TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base*, §7.1 (`G93`, `G94`, `G95`, `F`, `FGROUP`).

---

### N — Numéro de bloc

- **Rôle** : repérer un bloc, pour la lecture, la recherche de bloc et les
  messages d'alarme.
- **Syntaxe** :
  ```gcode
  N10 …                 ; bloc secondaire
  :10 …                 ; bloc principal
  ```
- **Paramètres** : un nombre entier positif.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G17 G90 G71
  N20 G54
  N30 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G17 G90 G71
  N20 G54
  N25 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N30 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N60 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N70 G1 X50.000 Y0.000 Z1.000 B15.000 C0.000 F2000   ; la tete pivote en coupant : bloc facile a retrouver
  ```
- **Où l'insérer** : en début de bloc. Facultatif, mais recommandé dans les
  programmes écrits à la main. Numérotez de 10 en 10 pour pouvoir insérer des blocs.
- **Pièges** :
  - La CN n'exige ni l'ordre croissant ni l'unicité des numéros. Des doublons
    rendent pourtant la recherche de bloc et la lecture des alarmes trompeuses.
  - Pour les sauts (`GOTOF`/`GOTOB`), préférer des **étiquettes** (`DEBUT:`) aux
    numéros de bloc (voir [Structures de contrôle](../02-sinumerik/structures-controle.md)).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, structure d'un programme
  §2.2.1 (blocs et numéros de bloc).

---

### ; — Commentaire

- **Rôle** : annoter le programme. La CN ignore tout ce qui suit `;` jusqu'à la fin
  de la ligne.
- **Syntaxe** :
  ```gcode
  ; ligne entiere de commentaire
  N10 G1 X10 ; commentaire en fin de bloc
  ```
- **Paramètres** : aucun.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; PROGRAMME : PLAQUE_2D - plaque 100 x 50, tole a plat
  N10 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000   ; coin bas gauche
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N40 G1 X100.000 Y0.000 Z1.000 F3000   ; cote bas
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; PROGRAMME : BISEAU_3D - bord en biseau, la tete pivote
  N5 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N50 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; biseau : B passe de 0 a 20 deg en coupant
  ```
- **Où l'insérer** : partout. En particulier : en-tête du programme (but, auteur,
  prérequis), avant chaque contour, à côté de chaque appel de cycle.
- **Pièges** :
  - Les commentaires s'affichent sur l'IHM pendant l'exécution. Faites-les courts et utiles.
  - Évitez les accents dans les fichiers CN (risque d'encodage lors des transferts).
  - En 3D, commenter à chaque étape la position attendue de la tête (verticale,
    inclinée) et du vireur `C1` : c'est ce que l'opérateur vérifie avant de relancer.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, structure d'un programme §2.2.4 (commentaires).

---

### / — Saut de bloc

- **Rôle** : marquer un bloc que la CN **saute** si l'opérateur active la fonction
  *saut de bloc* sur l'IHM.
- **Syntaxe** :
  ```gcode
  /N50 …                ; bloc sautable (niveau par defaut)
  /1 N60 …              ; bloc sautable du niveau 1 (si configure)
  ```
- **Paramètres** : niveau de saut facultatif, si la machine en propose plusieurs.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N40 G0 X=IC(0) Y=IC(0) Z20.000   ; degagement (valeur d'exemple)
  /N50 M1                     ; arret de controle, saute en production
  N60 G0 X120.000 Y0.000 Z20.000   ; contour suivant
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N40 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degager (tete encore inclinee)
  N50 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000    ; tete verticale : bloc jamais sautable
  /N60 M1                     ; arret de controle, saute en production
  N70 G0 X120.000 Y0.000 Z20.000 B0.000 C0.000    ; contour suivant
  N80 G0 X120.000 Y0.000 Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N90 G1 X170.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ```
- **Où l'insérer** : sur des opérations optionnelles, par exemple un contour de test
  ou un arrêt de contrôle.
- **Pièges** :
  - **10 niveaux de saut au plus**, notés `/` ou `/0` (1er niveau) à `/9`. Un seul
    niveau par bloc (*Notions de base*, §2.2.5). Les niveaux réellement activables
    depuis l'IHM dépendent de la configuration.
  - Un bloc sauté peut contenir une instruction dont dépendent les blocs suivants
    (une avance, un `G90`). Ne mettez dans un bloc sautable que des opérations
    vraiment indépendantes.
  - En 3D, ne jamais rendre sautable un bloc qui fait pivoter la tête, la remet
    verticale ou tourne le vireur `C1` : la suite du programme dépend de cette position.
- **Disponibilité** : Siemens standard (niveaux multiples selon la configuration).
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, structure d'un programme §2.2.5 (saut de blocs).

---

### MSG — Message opérateur

- **Rôle** : afficher un texte sur l'écran de la commande pendant l'exécution.
- **Syntaxe** :
  ```gcode
  MSG("texte")          ; affiche le message
  MSG()                 ; efface le message
  ```
- **Paramètres** :

  | Paramètre | Type | Signification |
  |---|---|---|
  | texte | chaîne | Message à afficher. Peut être construit avec `<<` (voir [Chaînes](../02-sinumerik/chaines-fichiers.md)). |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 MSG("Contour 1 sur 3")
  N20 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 G0 X0.000 Y0.000 Z20.000
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 MSG("Biseau 20 deg - contour 1 sur 3")
  N15 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  N60 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ```
- **Où l'insérer** : avant un `M0` pour guider l'opérateur, ou au début des grandes
  étapes du programme pour suivre son avancement.
- **Pièges** :
  - Un message reste affiché tant qu'il n'est pas effacé par `MSG()` ou par un
    autre message.
  - Ne pas en abuser dans les contours : chaque message est un bloc de plus à
    traiter.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §14.1 (`MSG`).
