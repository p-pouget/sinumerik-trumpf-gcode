# Fonctions M de déroulement

[← Plans, cotation, unités](plans-cotes-unites.md) · Suivant : [Avance, blocs, commentaires →](avance-blocs-commentaires.md)

Les **fonctions M** (fonctions auxiliaires, *miscellaneous*) sont transmises à
l'automate de la machine. Certaines sont normalisées par Siemens et décrites ici.
Les autres sont **définies par le constructeur de la machine**.

> ⚠️ **Fonctions M TRUMPF** : sur une machine TRUMPF, beaucoup de fonctions M ont une
> signification propre au constructeur. Ce dépôt ne les liste pas : elles ne sont
> pas publiques et varient selon la machine. En règle générale, on utilise les
> cycles `TC_…` (voir [Cycles TC_](../03-trumpf/decoupe/1-sources-publiques/cycles-tc-2d.md)) plutôt que des M
> codes « en dur ». Les fonctions broche (`M3`/`M4`/`M5`) n'ont pas de sens sur une
> machine laser.

---

### M0 — Arrêt programmé

- **Rôle** : arrêter l'exécution du programme. L'opérateur relance avec *Départ cycle*.
- **Syntaxe** :
  ```gcode
  M0
  ```
- **Paramètres** : aucun.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 Z20.000   ; degager (valeur d'exemple)
  N100 MSG("Retourner la piece puis Depart cycle")
  N110 M0                      ; attente de l'operateur
  N120 MSG()                   ; efface le message
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N80  G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90  G0 X100.000 Y0.000 Z20.000 B20.000 C0.000  ; degager AVANT de remettre la tete droite
  N100 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale pour l'intervention
  N110 MSG("Controle du tube - C1 tourne a la reprise")
  N120 M0                      ; attente de l'operateur
  N130 MSG()
  ```
- **Où l'insérer** : entre deux opérations qui demandent une intervention : retourner
  ou contrôler une pièce, vérifier un réglage. **Jamais au milieu d'un contour laser
  allumé.**
  ```gcode
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 Z20.000   ; degager en Z (valeur d'exemple)
  N95 G0 X0.000 Y0.000 Z20.000   ; position sure
  N100 MSG("Controle visuel")
  N110 M0
  ```
- **Pièges** :
  - ⚠️ L'état du laser, du gaz et de la régulation de hauteur pendant un `M0`
    dépend de l'automate TRUMPF. Éteindre et dégager **avant** l'arrêt.
  - Toujours accompagner `M0` d'un message (`MSG`) qui dit à l'opérateur quoi faire.
  - En 3D, l'opérateur intervient près d'une tête qui peut être inclinée et d'un tube
    que le vireur `C1` peut faire tourner : avant `M0`, éteindre, dégager, remettre la
    tête verticale, et dire dans le message ce qui bougera à la reprise.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ comportement laser pendant l'arrêt.
- **Source** : SIEMENS, *840D sl — Notions de base*, §13.1 (fonctions M).

---

### M1 — Arrêt facultatif

- **Rôle** : comme `M0`, mais l'arrêt n'a lieu que si l'opérateur a activé
  l'**arrêt programmé facultatif** sur l'IHM.
- **Syntaxe** :
  ```gcode
  M1
  ```
- **Paramètres** : aucun.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; extinction laser : cycle TC_, selon doc Trumpf
  N190 G0 Z20.000   ; degager (valeur d'exemple)
  N200 M1                      ; s'arrete seulement si l'arret facultatif est active
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N180 G0 X50.000 Y0.000 Z20.000 B20.000 C0.000   ; angles de tete du contour suivant, laser eteint
  N190 M1                      ; mise au point : controler la tete AVANT d'allumer
  N200 G0 X50.000 Y0.000 Z1.000 B20.000 C0.000    ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N210 G1 X100.000 Y0.000 Z1.000 B30.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N220 G0 X100.000 Y0.000 Z20.000 B30.000 C0.000  ; degager, angles repetes
  ```
- **Où l'insérer** : aux points de contrôle utiles lors de la **mise au point**
  d'un programme (après le premier contour, après la première pièce). En
  production, l'opérateur désactive l'option et le programme ne s'arrête plus.
- **Pièges** :
  - Si l'opérateur ne sait pas que l'option est active, il peut croire à une panne.
  - Mêmes précautions que pour `M0` concernant l'état du laser.
  - En mise au point 3D, un `M1` placé avant l'allumage permet de contrôler la position
    de la tête avant de couper.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §13.1 (fonctions M).

---

### M2 / M30 — Fin de programme principal

- **Rôle** : terminer le programme principal. La CN revient en début de programme,
  prête à le relancer.
- **Syntaxe** :
  ```gcode
  M30     ; (ou M2)
  ```
- **Paramètres** : aucun.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; extinction laser : cycle TC_, selon doc Trumpf
  N900 G0 Z20.000   ; degagement en Z (valeur d'exemple)
  N910 G0 X0.000 Y0.000 Z20.000   ; position de fin
  N920 M30                     ; fin du programme principal
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N880 G1 X100.000 Y0.000 Z1.000 B0.000 C0.000 F2000   ; fin du contour : B revient a 0 en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N890 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; degager, tete verticale (valeur d'exemple)
  N920 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000     ; position de fin, etat connu
  N930 M30                     ; fin du programme principal
  ```
- **Où l'insérer** : dernier bloc d'un `.MPF`, après l'extinction du laser, le
  dégagement et un éventuel log de fin de pièce (voir
  [exemple 03](../../exemples/03-log-fin-de-piece/)).
- **Pièges** :
  - Sur la 840D sl, `M2` et `M30` ont le même effet par défaut. Le constructeur peut
    leur associer des actions automate différentes. ⚠️ À vérifier sur la machine TRUMPF.
  - Ne pas utiliser `M30` dans un sous-programme : il terminerait tout le programme.
  - En 3D, avant `M30` : dégager, remettre la tête dans une position connue et annuler
    tout repère programmable (`TRANS`). Ce que la CN garde ou remet à zéro en fin de
    programme dépend des paramètres machine (⚠️).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ actions associées par TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base*, §13.1 (fonctions M).

---

### M17 — Fin de sous-programme

- **Rôle** : terminer un sous-programme et revenir au programme appelant.
- **Syntaxe** :
  ```gcode
  M17     ; (ou RET, voir Sous-programmes)
  ```
- **Paramètres** : aucun.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; CONTOUR_A.SPF - appele au-dessus du depart, laser eteint
  N10 G0 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N20 G1 X20.000 Y=IC(0) Z1.000 F2000
  N30 X20.000 Y20.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N40 G0 X20.000 Y20.000 Z20.000   ; degager avant de rendre la main
  N50 M17                      ; retour au programme appelant
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; CONTOUR_B.SPF - laser eteint, tete au-dessus du depart
  N10 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000       ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N20 G1 X20.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  N30 G1 X20.000 Y20.000 Z1.000 B20.000 C90.000       ; la tete pivote en coupant (C change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N40 G0 X20.000 Y20.000 Z20.000 B20.000 C90.000      ; degager
  N50 G0 X20.000 Y20.000 Z20.000 B0.000 C0.000        ; rendre la main tete verticale
  N60 M17                      ; retour au programme appelant
  ```
- **Où l'insérer** : dernier bloc d'un `.SPF`.
- **Pièges** :
  - `M17` est transmis à l'automate, ce qui peut interrompre le contournage continu.
    `RET` évite ce problème (voir [Sous-programmes](../02-sinumerik/sous-programmes.md)).
  - En 3D, un sous-programme qui fait pivoter la tête la rend dégagée et dans une
    position connue : l'appelant peut alors se déplacer ou tourner `C1` sans risque.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base* (fonctions M) et
  *Notions complémentaires* (sous-programmes).

---

## Règles générales des fonctions M

- **Cinq fonctions M au plus** dans un même bloc (*Notions de base*, §13.1).
- Le **moment de leur émission** vers l'automate (avant, pendant ou après le
  déplacement du bloc) dépend des paramètres machine.
- Une fonction M inconnue de l'automate peut bloquer le programme, ou ne rien
  faire du tout. **N'utilisez que des fonctions M documentées pour votre machine.**
