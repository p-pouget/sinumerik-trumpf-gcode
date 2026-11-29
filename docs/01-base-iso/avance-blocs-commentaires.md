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

- **Exemple** :
  ```gcode
  N10 G94               ; avance en mm/min
  N20 G1 X100 F3000     ; 3000 mm/min
  N30 Y50               ; toujours 3000 mm/min (modal)
  N40 X0 F1500          ; nouvelle avance a partir de ce bloc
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
  - En 5 axes, l'instruction `FGROUP` choisit quels axes entrent dans le calcul de
    la vitesse sur trajectoire. Voir [5 axes](../02-sinumerik/5-axes.md).
  - `F` n'agit pas en `G0`.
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
- **Exemple** :
  ```gcode
  N10 G17 G90 G71
  N20 G54
  N30 G0 X0 Y0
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
- **Exemple** : voir le [squelette de programme](../00-introduction/structure-programme.md#squelette-commenté).
- **Où l'insérer** : partout. En particulier : en-tête du programme (but, auteur,
  prérequis), avant chaque contour, à côté de chaque appel de cycle.
- **Pièges** :
  - Les commentaires s'affichent sur l'IHM pendant l'exécution. Faites-les courts et utiles.
  - Évitez les accents dans les fichiers CN (risque d'encodage lors des transferts).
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
- **Exemple** :
  ```gcode
  /N50 M1               ; controle facultatif, saute en production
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

- **Exemple** :
  ```gcode
  N10 MSG("Contour 1 sur 3")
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
