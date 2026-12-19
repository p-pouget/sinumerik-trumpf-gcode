# Run MyVirtual Machine et SinuTrain

[← Run MyCC](run-mycc.md) · Suivant : [SINUMERIK Operate →](sinumerik-operate.md)

## Run MyVirtual Machine

Plateforme de **jumeau numérique** pour les commandes SINUMERIK : elle fait tourner, sur
un PC de bureau, une machine-outil virtuelle fondée sur le **logiciel CN et automate
d'origine** de Siemens, avec une **simulation 3D** de la cinématique et de l'enlèvement de
matière. Usages annoncés : préparer des programmes hors machine, **détecter des
collisions**, former les opérateurs sur l'interface d'origine, calculer des temps de cycle.

- Prix et licences : sur demande commerciale (pas de prix public).
- ⚠️ Pour représenter **votre** machine, le jumeau a besoin de son modèle (cinématique,
  configuration) : cela dépend du constructeur, ici TRUMPF.

## SinuTrain

**SinuTrain for SINUMERIK Operate** est la version **formation** : la commande d'origine
sur PC, pour apprendre à utiliser et programmer une SINUMERIK. Le site Siemens propose en
téléchargement plusieurs versions (V4.95 Ed.2, V4.93, V4.8 Ed.2) ; des paquets formation
et des versions complètes commerciales sont vendus par un revendeur. La gratuité et les
limites de la version téléchargeable ne sont pas précisées sur la page consultée.

## Pour ce dépôt

Ces outils servent à tester la **syntaxe** d'un programme. Ils ne valident pas un
programme pour la machine TRUMPF sans sa configuration (cinématique, vireur `C1`, cycles
`TC_`) : voir la note de l'[index des exemples](../../exemples/README.md).

**Statut** : ✅ description et usages (pages produit Siemens) / ⚠️ modèle de la machine
TRUMPF, licences, limites de SinuTrain.
**Source** : SIEMENS, page [Run MyVirtual Machine](https://www.siemens.com/en-gb/products/sinumerik/run-my-virtual-machine/), fiche
[SinuTrain / Run MyVirtual Machine](https://resources.sw.siemens.com/en-US/fact-sheet-sinutrain-run-myvirtual-machine/), page [CNC4you](https://www.siemens.com/global/en/products/automation/topic-areas/solutions-for-machine-tools/cnc4you.html) (consultées en décembre
2026).
