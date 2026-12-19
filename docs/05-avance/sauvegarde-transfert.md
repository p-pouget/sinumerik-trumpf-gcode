# Sauvegarder et transférer des programmes

[← Sujets avancés](README.md)

## Transférer

| Moyen | Ce qu'il permet (manuel d'utilisation, §13) |
|---|---|
| **Clé USB** (façade du pupitre) | Échanger des données, copier dans la CN des programmes faits ailleurs (§13.1.3) |
| **Lecteur FTP** | Échanger des programmes avec un serveur FTP extérieur, selon la configuration (§13.1.4) |
| **Lecteurs réseau ou local** | Configurés dans l'interface (§13.12) |
| **`EXTCALL`** | Appeler depuis un programme un sous-programme rangé sur un lecteur local, USB ou réseau ; seulement des fichiers `.MPF` ou `.SPF` ; nom de 25 caractères au plus ; chemin réglé par la donnée de réglage SD42700 ou donné en entier (§13.14) |
| **Exécution depuis une mémoire externe (EES)** | Exécuter directement un programme de toute taille depuis un lecteur configuré, sans les limites d'`EXTCALL` ; option logicielle (§13.15) |

⚠️ **Ne pas exécuter directement depuis une clé USB** : le manuel le déconseille, car
l'usinage peut s'interrompre et abîmer la pièce (§13.1.3). Copier d'abord dans la CN.

## Sauvegarder

- **Archives** : on peut archiver des fichiers choisis de la mémoire CN et du lecteur
  local, au format binaire ou « bande perforée », vers le dossier d'archives des données
  système, une clé USB ou un lecteur réseau (§13.16.1).
- **Archives des données système** : on choisit les fichiers dans l'arborescence des
  données ; les droits nécessaires vont du niveau de protection 7 au niveau 2 selon les
  zones (§13.16.2).
- **Paramètres** : les paramètres `R` et les variables globales utilisées par un programme
  peuvent être sauvegardés avec lui, s'il est rangé dans le répertoire des pièces (§13.19).
- **Quand sauvegarder** (manuel *Industrial Security*, §7.1.9) : après une mise en
  service, après une modification de paramètres propres à la machine, après le changement
  d'un composant, avant et après une mise à jour logicielle.

## Confidentialité

Une archive de la commande peut contenir des **paramètres machine** et des données du
constructeur. **Ne jamais la publier** : ce dépôt exclut les archives `.ARC` et le dossier
`prive/` (voir le `.gitignore` et les règles du [CLAUDE.md](../../CLAUDE.md)).

**Statut** : ✅ moyens de transfert et de sauvegarde (manuel d'utilisation 07/2021, §13 ;
*Industrial Security* 02/2020, §7.1.9) / ⚠️ lecteurs, options et droits configurés sur la
machine TRUMPF.
**Source** : SIEMENS, [*SINUMERIK 840D sl — Universal*, Operating Manual 07/2021](https://cache.industry.siemens.com/dl/files/188/109801188/att_1077306/v1/840Dsl_universal_op_man_0721_en-US.pdf),
§13.1.3, §13.1.4, §13.12, §13.14–§13.16, §13.19 ; [*Industrial Security*, manuel de
configuration 02/2020](https://cache.industry.siemens.com/dl/files/708/108862708/att_1021499/v1/IndustrialSecurity_config_man_0220_fr-FR.pdf), §7.1.9.
