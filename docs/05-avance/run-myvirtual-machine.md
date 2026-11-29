# Run MyVirtual Machine

[← Run MyCC](run-mycc.md) · Suivant : [06 — Sécurité →](../06-securite-bonnes-pratiques.md)

## À quoi ça sert

**Run MyVirtual Machine** fait partie de l'offre de **jumeau numérique** de Siemens.
Une **CN virtuelle**, qui reproduit le comportement de la commande réelle, tourne sur
un PC. Selon la variante, elle s'accompagne d'un modèle 3D de la machine pour
détecter les collisions. On y teste les programmes **hors ligne**, sans
immobiliser la machine.

Pour être fidèle, la CN virtuelle doit être configurée avec les **données de la
machine réelle** (archive de mise en service).

## Alternative pour apprendre : SinuTrain

**SinuTrain for SINUMERIK Operate** est un logiciel de formation Siemens, qui existe
en version gratuite limitée. Il permet de **tester la syntaxe des programmes de ce
dépôt** (variables, boucles, sous-programmes, fichiers) sur un PC. ⚠️ Il ne contient
**ni les cycles TRUMPF, ni la cinématique de la machine**. Il ne remplace donc pas
une simulation sur la machine.

## Points d'attention

- ⚠️ Produits sous licence (sauf SinuTrain en version limitée).
- L'archive de la machine contient des **paramètres machine et des données TRUMPF
  confidentiels** : elle ne doit jamais être publiée.
- La simulation ne vaut que si le modèle est fidèle (cycles constructeur, montages).

**Statut** : ⚠️
**Source** : SIEMENS, documentation *Run MyVirtual Machine* et *SinuTrain* (site Siemens).
