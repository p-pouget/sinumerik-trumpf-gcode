# Fonctions M de déroulement

[← Plans, cotation, unités](plans-cotes-unites.md) · Suivant : [Avance, blocs, commentaires →](avance-blocs-commentaires.md)

Les **fonctions M** (fonctions auxiliaires, *miscellaneous*) sont transmises à
l'automate de la machine. Certaines sont normalisées par Siemens et décrites ici.
Les autres sont **définies par le constructeur de la machine**.

> ⚠️ **Fonctions M TRUMPF** : sur une machine TRUMPF, beaucoup de fonctions M ont une
> signification propre au constructeur. Ce dépôt ne les liste pas : elles ne sont
> pas publiques et varient selon la machine. En règle générale, on utilise les
> cycles `TC_…` (voir [Cycles TC_](../03-trumpf/cycles-tc-2d.md)) plutôt que des M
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
- **Exemple** :
  ```gcode
  N100 MSG("Retourner la piece puis Depart cycle")
  N110 M0                ; attente de l'operateur
  N120 MSG()             ; efface le message
  ```
- **Où l'insérer** : entre deux opérations qui demandent une intervention :
  retourner ou contrôler une pièce, vérifier un réglage. **Jamais au milieu d'un
  contour laser allumé.**
  ```gcode
  ; extinction laser (cycle TC_)
  N90  G0 X0 Y0           ; degagement en position sure
  N100 MSG("Controle visuel")
  N110 M0
  ```
- **Pièges** :
  - ⚠️ L'état du laser, du gaz et de la régulation de hauteur pendant un `M0`
    dépend de l'automate TRUMPF. Éteindre et dégager **avant** l'arrêt.
  - Toujours accompagner `M0` d'un message (`MSG`) qui dit à l'opérateur quoi faire.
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
- **Exemple** :
  ```gcode
  N200 M1               ; s'arrete seulement si l'arret facultatif est active
  ```
- **Où l'insérer** : aux points de contrôle utiles lors de la **mise au point**
  d'un programme (après le premier contour, après la première pièce). En
  production, l'opérateur désactive l'option et le programme ne s'arrête plus.
- **Pièges** :
  - Si l'opérateur ne sait pas que l'option est active, il peut croire à une panne.
  - Mêmes précautions que pour `M0` concernant l'état du laser.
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
- **Exemple** :
  ```gcode
  N900 G0 X0 Y0         ; degagement
  N910 M30              ; fin du programme principal
  ```
- **Où l'insérer** : dernier bloc d'un `.MPF`, après l'extinction du laser, le
  dégagement et un éventuel log de fin de pièce (voir
  [exemple 03](../../exemples/03-log-fin-de-piece/)).
- **Pièges** :
  - Sur la 840D sl, `M2` et `M30` ont le même effet par défaut. Le constructeur peut
    leur associer des actions automate différentes. ⚠️ À vérifier sur la machine TRUMPF.
  - Ne pas utiliser `M30` dans un sous-programme : il terminerait tout le programme.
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
- **Exemple** :
  ```gcode
  ; CONTOUR_A.SPF
  N10 G1 X20 F2000
  N20 Y20
  N30 M17               ; retour au programme appelant
  ```
- **Où l'insérer** : dernier bloc d'un `.SPF`.
- **Pièges** :
  - `M17` est transmis à l'automate, ce qui peut interrompre le contournage continu.
    `RET` évite ce problème (voir [Sous-programmes](../02-sinumerik/sous-programmes.md)).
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
