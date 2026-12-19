# Cybersécurité de la commande

[← Sujets avancés](README.md)

Dès qu'on relie la machine à un réseau (OPC UA, Edge, lecteur réseau, FTP), la commande
devient une cible. Siemens décrit une démarche générale dans son manuel *Industrial
Security* ; en voici les grandes lignes, avec nos mots.

## La défense en profondeur

Protéger **à tous les niveaux à la fois**, de l'atelier au réseau de l'entreprise,
selon la norme de sécurité de l'automatisation industrielle **CEI 62443** (§6.1) :

| Niveau | Mesures (§6.2 à §6.4) |
|---|---|
| **Sécurité de l'installation** | Protection physique des zones de production et de la commande |
| **Sécurité des réseaux** | Séparer le réseau de production du réseau de bureautique, segmenter, pare-feu et accès à distance protégé |
| **Intégrité du système** | Durcir : couper les services et ports inutiles, comptes et mots de passe propres, antivirus ou liste blanche, correctifs de sécurité, sauvegardes |

## Mesures propres à SINUMERIK (§7.1)

Pare-feu et mise en réseau, protection physique de la NCU, désactivation des interfaces
matérielles inutiles, gestion des comptes et des **niveaux d'accès**, suppression de la
clé SSH préinstallée, protection du savoir-faire, réglages de sécurité d'OPC UA,
**sauvegarde des données** (§7.1.1 à §7.1.9).

Pour OPC UA en particulier : communication **chiffrée** en production, droits limités
par utilisateur (voir [OPC UA](opc-ua.md)).

## Pour l'utilisateur d'une machine TRUMPF

- La sécurité réseau de la commande se décide **avec TRUMPF et le service informatique** :
  ne rien ouvrir (port, partage, accès à distance) de sa propre initiative.
- Ne jamais relier le réseau de l'atelier à Internet sans protection.
- Ne jamais publier d'adresse réseau, de mot de passe ni d'archive de la machine.

**Statut** : ✅ démarche et mesures (manuel *Industrial Security* 02/2020) / ⚠️ réglages
de sécurité de la machine TRUMPF.
**Source** : SIEMENS, [*SINUMERIK / SIMOTION / SINAMICS — Industrial Security*, manuel de
configuration 02/2020](https://cache.industry.siemens.com/dl/files/708/108862708/att_1021499/v1/IndustrialSecurity_config_man_0220_fr-FR.pdf) (édition française), §6.1–§6.4, §7.1 ; manuel OPC UA 08/2019,
§1.2, §3.1.
