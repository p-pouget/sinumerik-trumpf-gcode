# Récupérer des données de la machine : comparatif

[← Sujets avancés](README.md)

Plusieurs moyens permettent de récupérer temps de cycle, compteurs, vitesses ou
alarmes. Du plus simple au plus lourd :

| Moyen | Ce qu'il donne | Ce qu'il demande | Où en lire plus |
|---|---|---|---|
| **Journal écrit par le programme** (`WRITE`) | Une ligne par pièce : date, programme, durée, statut | Rien de plus que le programme ; fichier relu ensuite (clé USB, réseau) | [Exemple 03](../../exemples/03-log-fin-de-piece/), [Chaînes et fichiers](../02-sinumerik/chaines-fichiers.md) |
| **Relevé par actions synchrones** | Grandeurs **pendant** le mouvement (vitesse, durée, dépassements) | Variables d'échange libres ; bilan lu après `STOPRE` | [Exemple 16](../../exemples/16-releve-temps-reel/), [Analyse des données en temps réel](../02-sinumerik/donnees-temps-reel.md) |
| **OPC UA de Siemens** | Lecture continue de variables, alarmes, transfert de programmes, par un logiciel extérieur | Licence OPC UA, réseau, gestion des droits et du chiffrement | [OPC UA](opc-ua.md) |
| **OPC UA de TRUMPF** | État, programmes, temps de faisceau, alarmes, vus par le constructeur | Options sous licence TRUMPF, réseau, client autorisé sur la machine | [Interface TRUMPF](opc-ua.md#sur-une-machine-trumpf--une-autre-interface), [exemple d'application](https://github.com/p-pouget/opc-ua-laser-monitoring) |
| **Edge** | Données à haute fréquence traitées par des applications (qualité, maintenance) | Matériel, applications et licences en plus | [SINUMERIK Edge](sinumerik-edge.md) ⚠️ |

## Comment choisir

- **Quelques informations par pièce** : le journal écrit par le programme suffit, sans
  option ni réseau.
- **Comprendre ce qui se passe pendant une coupe** : actions synchrones, puis bilan.
- **Suivre plusieurs machines en continu** depuis un poste : OPC UA, celui de
  TRUMPF si la machine en est équipée.
- **Analyses lourdes à haute fréquence** : Edge, en projet avec Siemens et TRUMPF.

Dans tous les cas : accord de TRUMPF avant toute modification ou connexion, et
[cybersécurité](cybersecurite.md) dès qu'on relie la machine à un réseau.

**Statut** : ✅ pour les moyens décrits dans les fiches et le manuel OPC UA cités / ⚠️ Edge.
**Source** : voir les fiches liées.
