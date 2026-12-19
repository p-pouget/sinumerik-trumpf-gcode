# Variables système

[← Chaînes et fichiers](chaines-fichiers.md) · Suivant : [Actions synchrones →](actions-synchrones.md)

Les **variables système** donnent accès à l'état de la CN : positions, vitesses,
date, compteurs, entrées et sorties. La liste complète figure dans le *Manuel de
listes, variables système* de Siemens.

## La règle à comprendre absolument : prétraitement et temps réel

La CN **prépare les blocs à l'avance** (prétraitement), pendant que les axes
exécutent les blocs précédents (exécution principale).

| Préfixe | Valeur lue | Effet sur le programme |
|---|---|---|
| `$P_…` | Valeur **programmée** (au prétraitement) | Aucun arrêt |
| `$A_…`, `$AA_…`, `$AC_…` | Valeur **actuelle** (temps réel) | **Arrêt implicite du prétraitement** quand on la lit dans le programme |
| `$M…`, `$S…` | Paramètres machine / de réglage | **Ne pas modifier.** |

Lire une variable temps réel dans un bloc normal oblige la CN à **attendre que les
axes aient fini** tous les blocs précédents. **En plein contour, l'avance tombe à
zéro**, et sur un laser cela laisse une marque. C'est pourquoi ces lectures se font
**hors contour**, ou dans une [action synchrone](actions-synchrones.md).

---

### STOPRE — Arrêt du prétraitement

- **Rôle** : forcer la CN à terminer tous les blocs précédents avant de préparer la
  suite. Les valeurs lues ensuite sont alors à jour.
- **Syntaxe** : `STOPRE` (seul dans son bloc).
- **Paramètres** : aucun.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000   ; degagement
  N60 STOPRE                  ; attend la fin reelle des deplacements, hors contour
  N70 R10 = $AA_IW[X]         ; position reellement atteinte
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N55 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  N60 STOPRE                  ; attend la fin reelle des deplacements, hors contour
  N70 R11 = $AA_IM[B]         ; angle de B reellement atteint
  ```
- **Où l'insérer** : **en dehors des contours**, avant une lecture de variable
  temps réel ou un traitement qui exige que la machine soit à l'arrêt.
- **Pièges** :
  - **`STOPRE` en plein contour = arrêt de la machine au milieu de la coupe.** C'est
    l'un des pièges majeurs (voir [sécurité](../06-securite-bonnes-pratiques.md)).
  - Les lectures de `$A…`/`$AA…`/`$AC…` provoquent le même effet **sans `STOPRE`
    écrit** : elles sont implicites.
  - En 3D, un arrêt en plein contour immobilise la tête **inclinée** près de la pièce :
    jamais de `STOPRE` entre l'allumage et l'extinction.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, arrêt du prétraitement (`STOPRE`) ; *Notions de base*, §14.8 (arrêt interne du prétraitement).

---

### Positions : $AA_IM, $AA_IW

- **Rôle** : position de **consigne** actuelle d'un axe (calculée par la CN), dans le
  repère **machine** (`$AA_IM`) ou **pièce** (`$AA_IW`). La position réelle mesurée par le
  codeur est `$VA_IM` (*Manuel de listes, variables NC* 06/2019).
- **Syntaxe** : `$AA_IM[axe]`, `$AA_IW[axe]`
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000   ; degagement
  N60 STOPRE
  N70 R1 = $AA_IM[Z]          ; Z machine actuel
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N55 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  N60 STOPRE
  N70 R2 = $AA_IM[B]          ; angle de B actuel (repere machine)
  ```
- **Où l'insérer** : hors contour, ou dans une action synchrone.
- **Pièges** :
  - il existe aussi les variables `$AA_IB` (repère de base) et `$AA_IEN`
  (repère de réglage). Choisir le bon repère.
  - ⚠️ Avec la transformation 5 axes active, ce que renvoie `$AA_IW[X]` (position de
    l'axe ou de la pointe) n'est pas précisé dans les sections lues. Les axes `B`, `C`
    et `C1` se lisent comme les autres axes.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Manuel de listes, variables système*.

---

### Position programmée : $P_EP

- **Rôle** : lire la position **programmée** d'un axe (position de fin du dernier bloc
  traité), sans attendre la fin réelle des mouvements.
- **Syntaxe** :
  ```gcode
  $P_EP[axe]           ; par exemple $P_EP[C1], $P_EP[X]
  ```
- **Paramètres** : le nom de l'axe entre crochets.
- **Exemple 2D** (tube indexé, tête verticale) :
  ```gcode
  DEF REAL ANGLE_LU
  N10 G0 Z50.000                ; monter sur place (valeur d'exemple)
  N20 G0 X40.000 Y0.000 Z50.000 C1=DC(90)       ; C1 programme a 90 deg
  N30 ANGLE_LU = $P_EP[C1]     ; 90 : position programmee au bloc precedent
  N40 MSG("Tube a " << ANGLE_LU << " deg")
  N50 G0 X40.000 Y0.000 Z31.000                 ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N60 G1 X60.000 Y0.000 Z31.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X60.000 Y0.000 Z50.000                 ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF REAL ANGLE_LU
  N10 G0 Z50.000    ; monter sur place
  N20 G0 X40.000 Y0.000 Z50.000 B0.000 C90.000 C1=DC(90)   ; C1 programme a 90 deg
  N30 ANGLE_LU = $P_EP[C1]     ; 90
  N40 G0 X40.000 Y0.000 Z31.000 B0.000 C90.000      ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X60.000 Y0.000 Z31.000 B15.000 C90.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X60.000 Y0.000 Z50.000 B15.000 C90.000     ; degager
  N70 G0 X60.000 Y0.000 Z50.000 B0.000 C90.000      ; tete verticale
  ```
- **Où l'insérer** : dans un calcul qui dépend d'une position déjà programmée, par
  exemple un correctif selon l'angle de `C1` (voir le cas pratique de
  [Macros](macros.md)).
- **Pièges** :
  - C'est la position **programmée**, pas la position réelle de l'axe (pour celle-ci :
    `$AA_IM`, `$AA_IW`, qui arrêtent le prétraitement).
  - La valeur vient du **bloc précédent** : programmer l'axe dans un bloc **avant**
    celui qui lit `$P_EP`.
  - La position est donnée dans le **repère pièce** (*Fonctions de base*, §2.7).
    ⚠️ Comportement avec un axe modulo : à vérifier.
- **Disponibilité** : Siemens standard.
- **Statut** : 🔧 testé sur machine par l'auteur (décembre 2026) pour `$P_EP[C1]` /
  ⚠️ axe modulo.
- **Source** : SIEMENS, *840D sl — Notions de base*, §8.3 (mention) ; *Fonctions
  de base* 06/2019, §2.7.

---

### Vitesse : $AC_VACTB, $AC_VACTW

- **Rôle** : vitesse réelle sur la trajectoire, dans le repère de base (`$AC_VACTB`)
  ou dans le repère pièce (`$AC_VACTW`).
- **Syntaxe** : `$AC_VACTB`, `$AC_VACTW`
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N05 ID=1 WHENEVER $AC_VACTW < 500 DO $AC_MARKER[1]=1   ; unite a verifier
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000   ; degagement
  N90 CANCEL(1)
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N05 ID=1 WHENEVER $AC_VACTW < 500 DO $AC_MARKER[1]=1   ; unite a verifier
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N55 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  N90 CANCEL(1)
  ```
- **Où l'insérer** : essentiellement dans les **actions synchrones**. La lire dans un
  bloc normal n'a pas de sens, puisque la machine y est arrêtée.
- **Pièges** :
  - ⚠️ unités (mm/min ou mm/s) à vérifier dans le manuel de listes.
  - ⚠️ En 3D, la vitesse de la buse et celle des axes machine diffèrent quand la tête
    pivote : quelle vitesse ces variables donnent est à vérifier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ unité.
- **Source** : SIEMENS, *840D sl — Manuel de listes, variables système*.

---

### Temps et compteurs : $AC_CYCLE_TIME, $AC_TIME, compteurs de pièces

- **Rôle** : mesurer les temps et compter les pièces.
- **Syntaxe et paramètres** :

  | Variable | Contenu |
  |---|---|
  | `$AC_CYCLE_TIME` | Temps d'exécution du programme sélectionné depuis son démarrage (s) |
| `$AC_ACT_PROG_NET_TIME` | Temps net du programme en cours (s), **toujours actif** |
| `$AC_OLD_PROG_NET_TIME` | Temps net du dernier programme terminé par `M30` (s) |
  | `$AC_OPERATING_TIME` | Temps total d'exécution de programmes en AUTO |
  | `$AC_TIME` | Temps écoulé depuis le début du bloc |
  | `$AC_TOTAL_PARTS`, `$AC_ACTUAL_PARTS`, `$AC_REQUIRED_PARTS` | Compteurs de pièces |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000   ; degagement
  N60 STOPRE
  N70 R20 = $AC_ACT_PROG_NET_TIME   ; duree nette de la piece (s)
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N55 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  N60 STOPRE
  N70 R20 = $AC_ACT_PROG_NET_TIME   ; duree nette de la piece (s)
  ```
- **Où l'insérer** : en fin de pièce, pour un log (voir
  [exemple 03](../../exemples/03-log-fin-de-piece/)).
- **Pièges** :
  - Les temps sont en **secondes** (*Notions complémentaires*, §16.8).
  - `$AC_CYCLE_TIME` et `$AC_OPERATING_TIME` ne comptent qu'en mode AUTOMATIQUE, et
    doivent être **activés** par le constructeur (MD27860). ⚠️ Sur la machine, ils
    peuvent rester à 0.
  - **`$AC_ACT_PROG_NET_TIME` est toujours actif** : c'est le plus sûr pour un log.
  - `$AC_OLD_PROG_NET_TIME` ne provoque pas d'arrêt implicite du prétraitement
    (§16.8).
  - Les compteurs de pièces (`$AC_…_PARTS`) dépendent eux aussi du paramétrage.
- **Disponibilité** : Siemens standard, selon la configuration.
- **Statut** : ✅ (§16.8) / ⚠️ activation sur la machine.
- **Source** : SIEMENS, *840D sl — Manuel de listes, variables système* ; *Notions complémentaires*,
  §16.8 (temps d'exécution et compteurs de pièces).

---

### Date et heure : $A_YEAR, $A_MONTH, $A_DAY, $A_HOUR, $A_MINUTE, $A_SECOND

- **Rôle** : date et heure actuelles de la CN.
- **Syntaxe** : `$A_YEAR`, `$A_MONTH`, `$A_DAY`, `$A_HOUR`, `$A_MINUTE`,
  `$A_SECOND` (et `$A_MSECOND`)
- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEF STRING[40] TXT
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000   ; degagement
  N60 TXT = SPRINT("%D-%D-%D %D:%D", $A_YEAR, $A_MONTH, $A_DAY, $A_HOUR, $A_MINUTE)
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF STRING[40] TXT
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N55 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  N60 TXT = SPRINT("%D-%D-%D %D:%D", $A_YEAR, $A_MONTH, $A_DAY, $A_HOUR, $A_MINUTE)
  ```
- **Où l'insérer** : en fin de pièce, pour horodater un log.
- **Pièges** :
  - lecture temps réel, donc arrêt du prétraitement. L'horloge de la CN
  doit être à l'heure.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Manuel de listes, variables système*.

---

### Entrées / sorties : $A_IN, $A_OUT, $A_INA, $A_OUTA

- **Rôle** : lire les entrées et écrire les sorties de la CN, TOR (`$A_IN`,
  `$A_OUT`) ou analogiques (`$A_INA`, `$A_OUTA`).
- **Syntaxe** :
  ```gcode
  R1=$A_IN[n]          $A_OUT[n]=1         ; tout ou rien
  R1=$A_INA[n]         $A_OUTA[n]=valeur   ; analogique
  ```
- **Paramètres** : `n` = 1 à 4 et 9 à 40 en tout ou rien, 1 à 8 en analogique. L'unité d'une
  valeur analogique dépend du réglage de la machine ; dans l'exemple du manuel, `9500` donne
  9,5 V.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000   ; degagement
  N60 $A_OUT[1] = 1           ; exemple : numero de sortie a adapter (plan de cablage)
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N55 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  N60 $A_OUT[1] = 1           ; exemple : numero de sortie a adapter (plan de cablage)
  ```
- **Où l'insérer** : voir les [actions synchrones](actions-synchrones.md).
- **Pièges** :
  - ⚠️ **Les entrées/sorties CN d'une machine TRUMPF sont câblées et utilisées par le
    constructeur.** Écrire une sortie au hasard peut déclencher un organe de la
    machine. **Ne jamais écrire une sortie sans le plan de câblage TRUMPF.**
  - **Lire** une entrée ou une sortie dans le programme **arrête le prétraitement** : jamais en
    plein contour. Dans une action synchrone, la lecture se fait sans arrêt.
  - Le nombre d'E/S réellement câblées dépend de la configuration.
- **Disponibilité** : Siemens standard (affectation spécifique à la machine).
- **Statut** : ✅ syntaxe / ⚠️ affectation sur la machine.
- **Source** : SIEMENS, *840D sl — Manuel de listes, variables système* ; *Fonctions de base*
  06/2019, chapitre des E/S (`$A_IN`, `$A_OUT`, `$A_INA`, `$A_OUTA`).

---

## Variables système les plus utiles

Tableau de repérage, vérifié dans le *Manuel de listes, variables NC* 06/2019 (logiciel
CNC 4.92), sauf mention contraire. Pour l'usage détaillé, voir les fiches ci-dessus.

| Variable | Contenu (*Manuel de listes*) | Fiche |
|---|---|---|
| `$AA_IM[axe]` | Position de **consigne** de l'axe, repère machine | [Positions](#positions--aa_im-aa_iw) |
| `$VA_IM[axe]` | Position **réelle** de l'axe (mesurée par le codeur), repère machine | — |
| `$AA_IW[axe]` | Position de consigne de l'axe, repère pièce | [Positions](#positions--aa_im-aa_iw) |
| `$AC_VACTW` | Vitesse sur la trajectoire, repère pièce (actions synchrones seulement) | [Vitesse](#vitesse--ac_vactb-ac_vactw) |
| `$AC_VACTB` | Vitesse sur la trajectoire, repère de base | [Vitesse](#vitesse--ac_vactb-ac_vactw) |
| `$AC_DTEW` | Distance jusqu'à la fin du bloc, repère pièce | — |
| `$AA_DTEW[axe]` | Distance d'un axe jusqu'à la fin du bloc, repère pièce | — |
| `$AC_PATHN` | Avancement normalisé sur le bloc (paramètre de trajectoire) | — |
| `$AC_TIME` | Temps écoulé depuis le début du bloc, en secondes | [Temps et compteurs](#temps-et-compteurs--ac_cycle_time-ac_time-compteurs-de-pièces) |
| `$AC_CYCLE_TIME`, `$AC_ACT_PROG_NET_TIME` | Durée du programme sélectionné | [Temps et compteurs](#temps-et-compteurs--ac_cycle_time-ac_time-compteurs-de-pièces) |
| `$AC_ACTUAL_PARTS`, `$AC_REQUIRED_PARTS`, `$AC_TOTAL_PARTS`, `$AC_SPECIAL_PARTS` | Pièces réalisées, pièces demandées, total des pièces, pièces spéciales (définies par l'utilisateur) | [Temps et compteurs](#temps-et-compteurs--ac_cycle_time-ac_time-compteurs-de-pièces) |
| `$AC_OVR` | Correction d'avance sur la trajectoire, pour les actions synchrones | [Actions synchrones](actions-synchrones.md) |
| `$AC_STAT`, `$AC_PROG` | État du canal, état du programme | — |
| `$AA_MOTEND[axe]` | Critère de fin de mouvement d'un axe seul | [Tube et vireur](tube-vireur.md) |
| `$AC_STOLF` | Facteur de tolérance `G0` actif | [Conduite de trajectoire](trajectoire-vitesse.md) |
| `$A_IN[n]`, `$A_OUT[n]` | Entrée et sortie TOR (tout ou rien) de la CN | [Entrées / sorties](#entrées--sorties--a_in-a_out-a_ina-a_outa) |
| `$A_INA[n]`, `$A_OUTA[n]` | Entrée et sortie analogiques de la CN | [Entrées / sorties](#entrées--sorties--a_in-a_out-a_ina-a_outa) |
| `$P_F` | Avance programmée (*Notions de base* 03/2013) | — |
| `$AC_MARKER[n]`, `$AC_PARAM[n]` | Variables d'échange des actions synchrones (*Actions synchrones* 01/2015) | [Actions synchrones](actions-synchrones.md) |
| `$P_PROGPATH` | Chemin du programme en cours (⚠️ non trouvée dans les manuels du dépôt) | — |

⚠️ Le *Manuel de listes* utilisé décrit les variables vues de l'extérieur de la CN ; il
ne dit pas si une variable peut être **écrite** dans un programme ou une action
synchrone. Avant d'en écrire une, vérifier dans le manuel *Variables système* de sa
version de logiciel. Les variables disponibles changent aussi avec la version.

**Source** : SIEMENS, *SINUMERIK 840D sl — NC variables*, List Manual 06/2019
(logiciel CNC 4.92).
