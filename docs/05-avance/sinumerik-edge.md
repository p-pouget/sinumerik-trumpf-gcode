# SINUMERIK Edge

[← OPC UA](opc-ua.md) · Suivant : [Run MyScreens →](run-myscreens.md)

## À quoi ça sert

**SINUMERIK Edge** est une **plateforme matérielle et logicielle** installée à côté
de la commande. Elle collecte les données de la CN **à haute fréquence** (de l'ordre
du cycle d'interpolation), puis les traite sur place grâce à des **applications**
(Siemens ou développées par l'utilisateur), avant éventuellement de les envoyer vers
un système central.

Exemples d'usages : surveillance de la qualité d'usinage, analyse de la dynamique
des axes, maintenance prédictive.

## Différence avec OPC UA

| | OPC UA | SINUMERIK Edge |
|---|---|---|
| Fréquence des données | faible à moyenne | élevée (proche du temps réel) |
| Traitement | dans le logiciel client | sur place, dans des applications Edge |
| Matériel | aucun (serveur dans la CN) | un calculateur dédié |

## Points d'attention

- ⚠️ Produit sous licence, avec matériel dédié. Son intégration à l'écosystème
  Siemens Industrial Edge est à vérifier selon la version.
- ⚠️ Compatibilité avec la version de la CN et accord de TRUMPF requis.

**Statut** : ⚠️
**Source** : SIEMENS, documentation *SINUMERIK Edge* (SIOS).
