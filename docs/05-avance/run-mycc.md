# Run MyCC

[← Run MyHMI](run-myhmi.md) · Suivant : [Run MyVirtual Machine →](run-myvirtual-machine.md)

## À quoi ça sert

**Run MyCC** désigne les **cycles compilés** (*compile cycles*) : des fonctions écrites
en langage compilé et chargées **dans le noyau temps réel de la CN**. Elles ajoutent
des fonctions que le langage CN ne permet pas : transformations cinématiques
spéciales, régulations, fonctions technologiques.

Les constructeurs de machines s'en servent pour leurs fonctions propres. ⚠️ Il est
possible que TRUMPF en utilise pour certaines fonctions laser : non confirmé.

## Points d'attention

- **Ce n'est pas un sujet utilisateur.** Le développement demande des outils Siemens
  spécifiques et une connaissance approfondie du noyau CN.
- Un cycle compilé défectueux peut compromettre le **comportement temps réel et la
  sécurité** de la machine.
- ⚠️ Liste des cycles compilés présents sur la machine (visible dans le diagnostic
  de la commande) : à relever, sans les modifier.

**Statut** : ⚠️
**Source** : SIEMENS, documentation *SINUMERIK — Run MyCC* (SIOS).
