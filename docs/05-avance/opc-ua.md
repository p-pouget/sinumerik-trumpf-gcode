# OPC UA

[← Sujets avancés](README.md) · Suivant : [SINUMERIK Edge →](sinumerik-edge.md)

## À quoi ça sert

**OPC UA** est un protocole industriel standard, indépendant des fabricants, pour
échanger des données entre machines et logiciels. Sur la SINUMERIK 840D sl, un
**serveur OPC UA** permet à un logiciel externe (supervision, MES, script Python…)
de :

- **lire des variables** de la CN : état du programme, positions, compteurs,
  variables utilisateur ;
- éventuellement **écrire** certaines variables, selon les droits accordés ;
- recevoir des **alarmes** ;
- **transférer des fichiers** (programmes), selon la version.

## Cas d'usage dans ce dépôt

Collecter automatiquement les temps de cycle ou le nombre de pièces, plutôt que
d'écrire un log sur la CN (comparer avec l'[exemple 03](../../exemples/03-log-fin-de-piece/)).

## Points d'attention

- ⚠️ **Option sous licence**, commercialisée sous le nom « SINUMERIK Access
  MyMachine /OPC UA » (nom à vérifier selon la version).
- Ouvrir la CN au réseau est un **sujet de cybersécurité** : réseau séparé, comptes
  dédiés, droits en lecture seule, chiffrement. À valider avec le service
  informatique et TRUMPF.
- Ne jamais donner de droits en **écriture** sans analyse de risque.

**Statut** : ⚠️ disponibilité sur la machine.
**Source** : SIEMENS, documentation *SINUMERIK Access MyMachine /OPC UA* (SIOS).
