# Run MyScreens

[← SINUMERIK Edge](sinumerik-edge.md) · Suivant : [Run MyHMI →](run-myhmi.md)

## À quoi ça sert

**Run MyScreens** permet de créer des **écrans personnalisés** dans SINUMERIK
Operate, **sans programmation compilée** : les écrans (champs de saisie, boutons,
affichage de variables) sont décrits dans des **fichiers de configuration texte**
interprétés par l'IHM.

Exemples : masque de saisie des paramètres d'un programme paramétré (voir
[exemple 02](../../exemples/02-grille-trous-parametree/)), écran de suivi de
production qui affiche des variables utilisateur.

## Points d'attention

- ⚠️ Fonction intégrée à SINUMERIK Operate. Au-delà d'un certain périmètre, elle
  peut nécessiter une licence : à vérifier.
- ⚠️ Sur une machine TRUMPF, l'IHM est personnalisée par le constructeur. Ajouter
  des écrans peut entrer en conflit avec les siens. Accord de TRUMPF requis.
- Les fichiers de configuration se placent dans des répertoires précis de l'IHM.
  Une erreur peut empêcher l'IHM de démarrer correctement : **sauvegarder avant**.

**Statut** : ⚠️
**Source** : SIEMENS, *SINUMERIK Operate — Run MyScreens*, manuel de programmation (SIOS).
