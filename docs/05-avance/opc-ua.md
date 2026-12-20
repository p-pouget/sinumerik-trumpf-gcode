# OPC UA (SINUMERIK Access MyMachine /OPC UA)

[← Sujets avancés](README.md) · Suivant : [SINUMERIK Edge →](sinumerik-edge.md)

## À quoi ça sert

**OPC UA** est un standard d'échange de données industrielles, indépendant des
fabricants et des systèmes d'exploitation. Sur la 840D sl, le **serveur OPC UA** de
SINUMERIK permet à un logiciel extérieur (supervision, MES, script…) de (§1.2) :

- **lire, écrire et surveiller** des variables de la CN et de l'automate ;
- **transférer des programmes** et parcourir des fichiers et répertoires ;
- recevoir les **alarmes et messages** de l'interface, de la CN et de l'automate, en
  plusieurs langues ;
- **sélectionner un programme** à exécuter et gérer des outils, par des méthodes ;
- exposer un **modèle de données propre au client** (CSOM).

## Ce qu'il faut

- **SINUMERIK Operate** et la **licence OPC UA** (option « Access MyMachine / OPC UA »,
  activée dans *Mise en service > Licences*) (§3.1, §3.2).
- L'**heure de l'interface** juste : elle conditionne le certificat et donc la
  communication chiffrée (§3.3).
- La configuration se fait dans *Mise en service > Réseau > OPC UA* (§3.3).

## Sécurité

- Le serveur peut communiquer **sans chiffrement** ou **chiffré** (128 ou 256 bits) :
  en production, toujours **chiffré** (§1.2).
- L'accès en lecture et en écriture peut toucher des données sensibles : le limiter
  **par utilisateur et par droit** (gestion des utilisateurs, §5).
- Appliquer la **défense en profondeur** et ne jamais relier le réseau de l'atelier à
  Internet sans protection (§3.1) ; voir [Cybersécurité](cybersecurite.md).

## Cas d'usage dans ce dépôt

Relever automatiquement temps de cycle et nombre de pièces, plutôt que d'écrire un
journal sur la CN : voir le [comparatif](recuperer-donnees.md) et l'[exemple 03](../../exemples/03-log-fin-de-piece/).

## Sur une machine TRUMPF : une autre interface

TRUMPF propose **sa propre interface OPC UA**, distincte du serveur Siemens décrit ci-dessus.
D'après les pages publiques de TRUMPF :

- les données portent sur la **production** : état de la machine, programme en cours, temps de
  faisceau, pièces de la tôle, alarmes ;
- elles sont réparties en **paquets d'options sous licence**, et leur présence dépend du type
  de machine, de son âge et de sa version logicielle ;
- la connexion est **chiffrée** (`Basic256Sha256`), et le client doit être autorisé côté
  machine ;
- un **simulateur officiel** permet d'essayer sans machine.

**Exemple d'utilisation** : [opc-ua-laser-monitoring](https://github.com/p-pouget/opc-ua-laser-monitoring),
projet de l'auteur, collecte et affiche ces données (état, programmes, alarmes) sans rien
écrire sur la machine. Il est testé avec le simulateur de TRUMPF, pas sur une machine réelle.

## Points d'attention

- ⚠️ Option présente sur la machine, et accord de TRUMPF avant toute connexion : à vérifier.
- Ne jamais donner de droit en **écriture** sans analyse de risque.

**Statut** : ✅ fonctions, prérequis et sécurité (manuel de configuration 08/2019, serveur
OPC UA V3.0 SP1) / ✅ interface TRUMPF (pages
publiques, sans édition datée) / ⚠️ présence des options sur la machine.
**Source** : SIEMENS, [*SINUMERIK 840D sl / 828D — Access MyMachine /OPC UA*, Configuration
Manual 08/2019](https://cache.industry.siemens.com/dl/files/643/109772643/att_1001368/v1/840Dsl_828D_OPCUA_config_man_0819_en-US.pdf), §1.2, §3.1–§3.3, §5 ;
TRUMPF, [*OpcUaMachineTools*](https://github.com/TRUMPF-IoT/OpcUaMachineTools) (guides et
simulateur, consultés en décembre 2026).
