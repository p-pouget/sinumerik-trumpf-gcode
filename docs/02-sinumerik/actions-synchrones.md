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
  | sans `ID` | **Non modale** : active seulement pendant le bloc de déplacement qui suit, en mode AUTOMATIQUE |
  | `ID=n` | **Modale** : active jusqu'à la fin du programme ou un `CANCEL(n)`, en mode AUTOMATIQUE |
  | `IDS=n` | **Statique** : active dans tous les modes, sans limite de durée |

  | Plage d'`ID` / `IDS` | Réservée à (*Actions synchrones* §3.2.1) |
  |---|---|
  | 1 à 999 | Utilisateur final |
  | 1000 à 1199 | Constructeur de la machine |
  | 1200 à 1399 | Siemens |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; marqueur leve quand la vitesse reelle tombe sous 500 (unite a verifier)
  N05 ID=1 WHENEVER $AC_VACTW < 500 DO $AC_MARKER[1]=1
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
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
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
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
  - Les variables utilisateur (`DEF`), les paramètres `R` écrits sans `$` et les
    paramètres machine sont lus **au prétraitement**, donc figés au moment où le bloc
    est préparé. Dans une condition, utiliser des variables temps réel (`$A…`, `$AA…`,
    `$AC…`) ou `$R[n]` (§3.3.1, §3.3.6).
  - Rester dans la plage **1 à 999** : 1000 à 1199 est réservé au constructeur (ici
    TRUMPF). Deux actions de même numéro se **remplacent** : un `ID` déjà pris par une
    autre action du programme l'écrase (§3.2.1).
  - Les actions modales et statiques s'exécutent dans l'ordre de leur numéro, puis les
    actions non modales dans l'ordre d'écriture (§3.2.1).
  - ⚠️ L'automate peut bloquer les actions `ID` 1 à 64 (§3.11) : à vérifier sur la
    machine TRUMPF.
  - Une action `IDS` survit à la fin du programme : à réserver aux cas maîtrisés.
  - Toutes les variables ne sont pas accessibles en écriture dans une action
    synchrone.
  - ⚠️ En 3D, les conditions sur des positions ou des vitesses (`$AA_IW`, `$AC_VACTW`)
    n'ont pas forcément le même sens quand la tête pivote (voir [Variables
    système](variables-systeme.md)).
- **Disponibilité** : Siemens standard. Le nombre d'actions possibles dépend d'un
  paramètre machine (MD28250, §3.12).
- **Statut** : ✅ mots-clés, portée, plages d'`ID` / ⚠️ blocage par l'automate TRUMPF,
  sens des positions et vitesses quand la tête pivote.
- **Source** : SIEMENS, *SINUMERIK 840D sl — Actions synchrones*, Description
  fonctionnelle 01/2015, §3.2.1 (portée, numéros), §3.2.2 (fréquence), §3.2.4
  (condition), §3.3.1 et §3.3.6 (lecture des variables), §3.11 (automate).

---

### CANCEL / LOCK / UNLOCK / RESET — Gérer les actions modales

- **Rôle** : `CANCEL(n)` supprime l'action `n` depuis le programme ; `LOCK(n)`,
  `UNLOCK(n)` et `RESET(n)` la suspendent, la reprennent ou la relancent **depuis une
  autre action synchrone**.
- **Syntaxe** :
  ```gcode
  CANCEL(<n>)                  ; dans le programme
  ID=<m> <condition> DO LOCK(<n>)     ; dans une action synchrone
  ID=<m> <condition> DO UNLOCK(<n>)
  ID=<m> <condition> DO RESET(<n>)
  ```
- **Paramètres** :

  | Instruction | Effet (*Actions synchrones* §3.10) | Où l'écrire |
  |---|---|---|
  | `CANCEL(n)` | Supprime l'action `n` ; un positionnement en cours est terminé | Programme seulement |
  | `LOCK(n)` | Suspend l'action `n` ; un positionnement en cours est interrompu | Action synchrone seulement |
  | `UNLOCK(n)` | Reprend l'action suspendue ; le positionnement interrompu continue | Action synchrone seulement |
  | `RESET(n)` | Relance l'action `n` (un cycle technologique repart de son 1er bloc) ; une action `WHEN` déjà exécutée ne l'est plus | Action synchrone seulement |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N05 ID=1 WHENEVER $AC_VACTW < 500 DO $AC_MARKER[1]=$AC_MARKER[1]+1   ; compte les cycles lents
  N06 ID=2 WHEN $AA_IW[X] > 50 DO LOCK(1)    ; apres X50, l'action 1 est suspendue
  N10 G0 Z20.000             ; monter sur place (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000                ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 F2000        ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000             ; degagement
  N90 CANCEL(1)                              ; suppression depuis le programme
  N95 CANCEL(2)
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N05 ID=1 WHENEVER $AC_VACTW < 500 DO $AC_MARKER[1]=$AC_MARKER[1]+1
  N06 ID=2 WHEN $AA_IW[X] > 50 DO LOCK(1)    ; suspendre l'action 1 a mi-contour
  N10 G0 Z20.000   ; monter sur place
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000  ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degager, angles repetes
  N55 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000    ; tete verticale
  N90 CANCEL(1)
  N95 CANCEL(2)
  ```
- **Où l'insérer** : `CANCEL` dans le programme, après le dernier contour où l'action
  doit agir ; `LOCK` / `UNLOCK` / `RESET` dans la partie `DO` d'une autre action :
  ```gcode
  N10 G0 Z20.000             ; valeur d'exemple
  N15 ID=1 WHENEVER $AC_VACTW < 500 DO $AC_MARKER[1]=1   ; avant le contour
  N20 G0 X10.000 Y10.000 Z20.000
  N30 G0 X10.000 Y10.000 Z1.000              ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X60.000 Y10.000 Z1.000 F2000        ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X60.000 Y10.000 Z20.000
  N60 CANCEL(1)                              ; apres le contour
  N70 M30
  ```
- **Pièges** :
  - **`LOCK(1)` seul dans le programme n'est pas permis** : `LOCK`, `UNLOCK` et
    `RESET` ne s'écrivent que dans une action synchrone ; à l'inverse, `CANCEL` ne
    s'écrit que dans le programme (*Notions complémentaires*, liste des instructions,
    colonnes « programme » / « action synchrone »).
  - Le manuel ne décrit que la forme `CANCEL(<n>)` : ⚠️ ne pas compter sur un `CANCEL`
    sans numéro.
  - Le constructeur peut **protéger** ses actions (MD11500 / MD21240, §3.9) : elles ne
    peuvent alors être ni écrasées, ni supprimées, ni suspendues. Ne jamais viser un
    numéro de la plage constructeur (1000 à 1199).
  - En 3D, suspendre une action au milieu d'un contour qui pivote change son effet en
    cours de trajectoire : la condition (`$AA_IW[X] > 50`) porte sur un axe, pas sur
    l'orientation de la tête.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ instructions et lieu d'écriture / ⚠️ actions protégées par TRUMPF.
- **Source** : SIEMENS, *SINUMERIK 840D sl — Actions synchrones*, Description
  fonctionnelle 01/2015, §3.9 (actions protégées), §3.10 (`LOCK`, `UNLOCK`, `RESET`,
  `CANCEL`) ; *Notions complémentaires* 03/2013, liste des instructions.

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
  N30 G0 Z20.000                ; monter sur place (valeur d'exemple)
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
  N20 G0 Z20.000    ; monter sur place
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
