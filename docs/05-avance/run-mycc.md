# Run MyCC (cycles compilés)

[← Run MyHMI](run-myhmi.md) · Suivant : [Run MyVirtual Machine →](run-myvirtual-machine.md)

## À quoi ça sert

Les **cycles compilés** (*compile cycles*) sont des **extensions du logiciel système de la
CN** (le noyau temps réel), créées par Siemens ou par le constructeur de la machine, puis
chargées dans la commande. Ils ont un accès étendu aux données et aux fonctions du noyau,
et ajoutent des fonctions que le langage CN seul ne permet pas (*Fonctions spéciales*, §13).
**Run MyCC** est le nom commercial de leur exécution sur la commande.

- Les cycles compilés **de Siemens** sont des **options** à activer et à licencier ; on
  reçoit un fichier chargeable (extension `.ELF`).
- La **régulation de distance `CLC`** est un exemple de fonction technologique livrée de
  cette façon : voir [Régulation de distance](../02-sinumerik/regulation-distance.md).
- Charger, mettre à jour ou supprimer un cycle compilé demande le **niveau d'accès du
  constructeur** (§13.1).

## Points d'attention

- **Ce n'est pas un sujet utilisateur** : le développement demande des outils Siemens et
  une connaissance du noyau CN. Un cycle compilé défectueux peut compromettre le temps réel
  et la sécurité de la machine.
- ⚠️ TRUMPF utilise-t-il des cycles compilés pour ses fonctions laser ? Non confirmé. La
  liste des cycles présents se lit dans le diagnostic de la commande : la relever, sans
  rien modifier.

**Statut** : ✅ principe, options, niveau d'accès (*Fonctions spéciales* 01/2015, §13) /
⚠️ cycles compilés présents sur la machine.
**Source** : SIEMENS, [*SINUMERIK 840D sl / 828D — Special Functions*, Function Manual
01/2015](https://cache.industry.siemens.com/dl/files/441/109476441/att_844568/v1/FB3sl_0115_en_en-US.pdf), chapitre 13 (TE01, installation des cycles compilés).
