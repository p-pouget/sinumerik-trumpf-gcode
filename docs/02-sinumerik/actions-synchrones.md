# Actions synchrones

[← Variables système](variables-systeme.md) · Suivant : [Interruptions →](interruptions.md)

> ⚠️ **Sécurité** : une action synchrone tourne **en temps réel, en parallèle** du
> programme, et peut agir sur la vitesse et les sorties. Une erreur peut avoir des
> effets immédiats. Sur une machine TRUMPF, les cycles constructeur utilisent eux-mêmes
> des actions synchrones. **Risque de conflit.** Simulation obligatoire, et vérification
> avec TRUMPF avant tout usage sur la machine.

## Le principe

Une action synchrone est une règle **« si condition alors action »** évaluée par la
CN **à chaque cycle d'interpolation** (quelques millisecondes), pendant le
déplacement des axes. Elle permet de réagir **sans arrêter le prétraitement**, par
opposition à un `IF` dans le programme.

---

### WHEN / WHENEVER / FROM / EVERY … DO

- **Rôle** : déclarer une action synchrone.
- **Syntaxe** :
  ```gcode
  [ID=n | IDS=n] [WHEN | WHENEVER | FROM | EVERY] condition DO action [action…]
  ```
- **Paramètres** :

  | Mot-clé | Quand l'action est exécutée |
  |---|---|
  | `WHEN` | **Une seule fois**, la première fois que la condition est vraie |
  | `WHENEVER` | **À chaque cycle** tant que la condition est vraie |
  | `FROM` | Dès que la condition est vraie, puis **à chaque cycle**, même si elle redevient fausse |
  | `EVERY` | À chaque **passage de faux à vrai** de la condition |
  | (aucun) | L'action est exécutée à chaque cycle, sans condition |

  | Portée | Signification |
  |---|---|
  | sans `ID` | **Non modale** : active seulement pendant le bloc de déplacement qui suit |
  | `ID=n` | **Modale** : active jusqu'à la fin du programme ou un `CANCEL(n)` |
  | `IDS=n` | **Statique** : reste active hors programme, dans tous les modes |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; marqueur leve quand la vitesse reelle tombe sous 500 (unite a verifier)
  N05 ID=1 WHENEVER $AC_VACTW < 500 DO $AC_MARKER[1]=1
  N10 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000   ; degagement
  N90 CANCEL(1)               ; desactive l'action synchrone ID=1
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; marqueur leve quand la vitesse reelle tombe sous 500 (unite a verifier)
  N05 ID=1 WHENEVER $AC_VACTW < 500 DO $AC_MARKER[1]=1
  N5 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N55 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  N90 CANCEL(1)               ; desactive l'action synchrone ID=1
  ```
- **Où l'insérer** : **avant le contour** concerné (ou dans le bloc de déplacement
  lui-même pour une action non modale). L'annuler par `CANCEL` à la fin.
- **Pièges** :
  - La **condition doit porter sur des variables temps réel** (`$A…`, `$AA…`,
    `$AC…`). Les variables du programme (`R`, `DEF`) sont figées au moment de la
    déclaration.
  - Les numéros `ID` / `IDS` peuvent **entrer en conflit** avec ceux des cycles
    TRUMPF. ⚠️ Plage de numéros libres à vérifier.
  - Une action `IDS` survit à la fin du programme : à réserver aux cas maîtrisés.
  - Toutes les variables ne sont pas accessibles en écriture dans une action
    synchrone.
  - ⚠️ En 3D, les conditions sur des positions ou des vitesses (`$AA_IW`, `$AC_VACTW`)
    n'ont pas forcément le même sens quand la tête pivote (voir [Variables
    système](variables-systeme.md)).
- **Disponibilité** : Siemens standard. ⚠️ Certaines fonctions étendues (nombre
  d'actions, appels de cycles technologiques) peuvent dépendre d'options.
- **Statut** : ✅ / ⚠️ options et plage d'ID.
- **Source** : SIEMENS, *840D sl — Description fonctionnelle, Actions synchrones*
  (FBSY). Dans l'édition 03/2013 du manuel *Notions complémentaires*, le chapitre 12
  renvoie seulement vers ce manuel, qui n'a pas encore été consulté pour ce dépôt.

---

### CANCEL / LOCK / UNLOCK — Gestion des actions modales

- **Rôle** : `CANCEL(n)` supprime l'action `n`. `LOCK(n)` la suspend, `UNLOCK(n)` la
  réactive.
- **Syntaxe** : `CANCEL(1)`, `LOCK(1)`, `UNLOCK(1)`
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N05 ID=2 WHENEVER $AC_VACTW < 500 DO $AC_MARKER[2]=1
  N10 G0 X=IC(0) Y=IC(0) Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000   ; degagement
  N90 CANCEL(2)               ; fin de l'action ID=2, et d'elle seule
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N05 ID=2 WHENEVER $AC_VACTW < 500 DO $AC_MARKER[2]=1
  N5 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N55 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  N90 CANCEL(2)               ; fin de l'action ID=2, et d'elle seule
  ```
- **Où l'insérer** : à la fin de la zone de programme où l'action doit agir.
- **Pièges** :
  - un `CANCEL` sans argument supprime **toutes** les actions modales du
  programme, y compris d'éventuelles actions constructeur. ⚠️
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ effet sur les actions TRUMPF.
- **Source** : idem.

---

## Actions typiques

| Action | Exemple | Remarque |
|---|---|---|
| Écrire une sortie | `DO $A_OUT[1]=1` | ⚠️ Uniquement une sortie libre documentée |
| Modifier l'avance | `DO $AC_OVR=50` | Correction d'avance en temps réel |
| Mettre un marqueur | `DO $AC_MARKER[1]=1` | Communication entre actions ou avec le programme |
| Mémoriser une valeur | `DO $AC_PARAM[1]=$AA_IW[X]` | Variable d'échange temps réel |

## Puissance laser et vitesse

Adapter la **puissance laser à la vitesse réelle** (dans les angles, la vitesse
chute et le laser doit baisser pour ne pas brûler) est l'usage typique des actions
synchrones sur un laser. **Sur une machine TRUMPF, cette fonction est assurée par la
technologie et les cycles constructeur.** L'[exemple 05](../../exemples/05-action-synchrone-puissance/)
illustre le **principe** avec une variable d'échange, **sans piloter la puissance réelle**.

Pour une sortie qui suit vraiment la vitesse, voir `FCTDEF` / `SYNFCT` dans
[Piloter un laser sans cycles constructeur](laser-sans-cycles.md).

---

### $AC_MARKER / $AC_PARAM / $AC_TIMER — Variables des actions synchrones

- **Rôle** : disposer, dans les actions synchrones, de **compteurs et marqueurs**
  (`$AC_MARKER`, entiers), de **mémoires de calcul** (`$AC_PARAM`, réels) et de
  **chronomètres** (`$AC_TIMER`, en secondes), lus et écrits pendant le mouvement.
- **Syntaxe** :
  ```gcode
  $AC_MARKER[i]        ; entier, compteur ou marqueur
  $AC_PARAM[i]         ; reel, memoire de calcul
  $AC_TIMER[i]=0       ; demarre le chronometre i (valeur >= 0)
  $AC_TIMER[i]=-1      ; l'arrete (valeur < 0)
  ```
- **Paramètres** :

  | Variable | Type | Remarque |
  |---|---|---|
  | `$AC_MARKER[i]` | `INT` | Nombre par canal fixé par paramètre machine (MD28256) |
  | `$AC_PARAM[i]` | `REAL` | Nombre par canal fixé par paramètre machine (MD28254) |
  | `$AC_TIMER[i]` | `REAL`, secondes | Augmente à chaque cycle d'interpolation tant qu'il est démarré |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 $AC_MARKER[1]=0                           ; compteur a zero
  N20 ID=1 WHENEVER $AC_VACTW < 500 DO $AC_MARKER[1]=$AC_MARKER[1]+1   ; cycles a vitesse basse (unite a verifier)
  N30 G0 X=IC(0) Y=IC(0) Z20.000                ; monter sur place (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N60 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X100.000 Y0.000 Z20.000                ; degagement
  N80 CANCEL(1)
  N90 MSG("Cycles a vitesse basse : " << $AC_MARKER[1])
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 $AC_TIMER[1]=0                            ; chronometre demarre
  N20 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; monter sur place
  N30 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000     ; degager
  N70 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000      ; tete verticale
  N80 $AC_PARAM[1]=$AC_TIMER[1]                 ; duree du contour (s)
  N90 $AC_TIMER[1]=-1                           ; chronometre arrete
  ```
- **Où l'insérer** : initialiser avant le contour, lire après (ou dans une action
  synchrone pendant le contour).
- **Pièges** :
  - Dans les actions synchrones, les variables sont lues et écrites **pendant le
    mouvement**, sauf les variables utilisateur (`DEF`), les paramètres `R`, les
    paramètres machine et les données de réglage, lus dès le **prétraitement** : une
    condition sur `R1` est figée (*Actions synchrones* 01/2015, §3.3.1).
  - Le nombre de variables et leur zone de mémoire (dynamique ou statique) sont réglés
    par paramètres machine (MD28254 à MD28258) (§3.3.4, §3.3.5, §3.3.8).
  - ⚠️ Numéros déjà utilisés par les cycles TRUMPF : à vérifier avant d'en choisir.
- **Disponibilité** : Siemens (actions synchrones).
- **Statut** : ✅ / ⚠️ numéros libres sur la machine.
- **Source** : SIEMENS, *840D sl — Actions synchrones*, Function Manual 01/2015, §3.3.1,
  §3.3.4, §3.3.5, §3.3.8.
