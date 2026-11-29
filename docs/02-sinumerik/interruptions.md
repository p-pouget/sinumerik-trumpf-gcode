# Interruptions (SETINT)

[← Actions synchrones](actions-synchrones.md) · Suivant : [5 axes →](5-axes.md)

> ⚠️ **Sécurité** : une routine d'interruption s'exécute **à l'improviste**, au milieu
> du programme. Sur une machine TRUMPF, les entrées d'interruption peuvent être
> utilisées par le constructeur. **Ne rien configurer sans vérification.**

---

### SETINT — Associer une entrée à une routine

- **Rôle** : déclarer qu'un **front sur une entrée rapide** de la CN interrompt le
  programme et lance un sous-programme (routine d'interruption, ou ASUP).
- **Syntaxe** :
  ```gcode
  SETINT(n) PRIO=p NOM_ROUTINE [BLSYNC] [LIFTFAST]
  ```
- **Paramètres** :

  | Paramètre | Signification |
  |---|---|
  | `n` | Numéro de l'entrée d'interruption |
  | `PRIO=` | Priorité (1 = la plus haute) si plusieurs interruptions |
  | `NOM_ROUTINE` | Sous-programme à exécuter |
  | `BLSYNC` | Attendre la fin du bloc en cours avant d'interrompre |
  | `LIFTFAST` | Dégagement rapide de l'outil avant la routine (voir `ALF`) |

- **Exemple** :
  ```gcode
  N10 SETINT(3) PRIO=1 ARRET_PROPRE    ; entree 3 -> routine ARRET_PROPRE.SPF
  N20 ... programme ...
  N900 CLRINT(3)                       ; supprime l'association
  ```
- **Où l'insérer** : en début de programme. Supprimer l'association en fin de
  programme.
- **Pièges** :
  - La routine doit sauvegarder et restaurer ce qu'elle modifie. Le retour au contour
    se fait avec `REPOSA` / `REPOSL`, ou par une fin de programme.
  - ⚠️ Le nombre d'entrées disponibles et leur câblage sont propres à la machine.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ syntaxe / ⚠️ usage sur la machine TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.14 (`SETINT` §1.14.3, `DISABLE`/`ENABLE` §1.14.4, `CLRINT` §1.14.5, `LIFTFAST`/`ALF` §1.14.6).

---

### ENABLE / DISABLE / CLRINT

- **Rôle** : `DISABLE(n)` neutralise l'interruption `n` temporairement, `ENABLE(n)`
  la réactive, `CLRINT(n)` supprime l'association.
- **Syntaxe** : `ENABLE(3)`, `DISABLE(3)`, `CLRINT(3)`
- **Exemple** :
  ```gcode
  N100 DISABLE(3)          ; pas d'interruption pendant cette phase critique
  N110 ...
  N120 ENABLE(3)
  ```
- **Où l'insérer** : autour d'une phase qui ne doit pas être interrompue.
- **Pièges** : oublier de réactiver l'interruption.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : idem.

---

### Retour au contour : REPOSA, REPOSL…

- **Rôle** : depuis la routine d'interruption, revenir sur le contour interrompu :
  `REPOSA` revient au début du bloc interrompu, `REPOSL` au point d'interruption, et
  il existe d'autres variantes.
- **Syntaxe** : `REPOSL`, `REPOSA` (avec options d'approche, voir le manuel).
- **Pièges** : ⚠️ sur un laser, revenir sur le contour exige de **rallumer le laser
  proprement** (perçage, technologie). C'est le travail des cycles TRUMPF : ne pas
  improviser.
- **Disponibilité** : Siemens standard.
- **Statut** : ⚠️ options d'approche à vérifier dans le manuel.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, repositionnement sur le contour.
