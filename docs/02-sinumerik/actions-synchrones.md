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

- **Exemple** :
  ```gcode
  ; marqueur leve quand la vitesse reelle tombe sous 500 (unite a verifier)
  N10 ID=1 WHENEVER $AC_VACTW < 500 DO $AC_MARKER[1]=1
  N20 ... contour ...
  N90 CANCEL(1)                ; desactive l'action synchrone ID=1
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
- **Exemple** : voir ci-dessus.
- **Où l'insérer** : à la fin de la zone de programme où l'action doit agir.
- **Pièges** : un `CANCEL` sans argument supprime **toutes** les actions modales du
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
