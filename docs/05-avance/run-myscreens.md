# Run MyScreens

[← SINUMERIK Edge](sinumerik-edge.md) · Suivant : [Run MyHMI →](run-myhmi.md)

## À quoi ça sert

**Run MyScreens** permet d'ajouter des **écrans personnalisés** dans SINUMERIK Operate en
les décrivant dans des **fichiers de configuration texte**, interprétés par l'interface,
sans programme compilé. Exemples : masque de saisie des paramètres d'un programme
paramétré (voir [exemple 02](../../exemples/02-grille-trous-parametree/)), écran de suivi
qui affiche des variables utilisateur.

## Points d'attention

- ⚠️ Sur une machine TRUMPF, l'interface est personnalisée par le constructeur : ajouter
  des écrans peut entrer en conflit avec les siens. Accord de TRUMPF requis.
- Les fichiers se placent dans des répertoires précis de l'interface : une erreur peut
  l'empêcher de démarrer correctement. **Sauvegarder avant** (voir
  [Sauvegarder et transférer](sauvegarde-transfert.md)).
- Pour un simple message à l'opérateur, `MSG` ou `MMC` suffisent (voir
  [Alarmes et messages](../02-sinumerik/alarmes-messages.md)).

**Statut** : ⚠️ — le manuel de programmation (*SINUMERIK Integrate Run MyScreens*) n'a pas
été trouvé en accès libre en anglais sur le site Siemens (seulement une édition chinoise,
07/2023) : contenu non vérifié dans un manuel.
**Source** : SIEMENS, *SINUMERIK Integrate Run MyScreens*, manuel de programmation (non
consulté).
