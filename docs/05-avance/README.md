# 05 — Sujets avancés

[← 04 — Comparaison Fanuc](../04-comparaison-fanuc.md) · [Sommaire](../../README.md) · Suivant : [06 — Sécurité →](../06-securite-bonnes-pratiques.md)

Ces sujets ne concernent pas l'écriture des programmes CN, mais **l'ouverture de la
commande** : collecte de données, personnalisation de l'IHM, extensions, simulation.

> ⚠️ **Avertissement général**
> - Ce sont presque toutes des **options sous licence Siemens**. Leur présence sur la
>   machine n'est pas garantie.
> - Sur une machine TRUMPF, toute installation ou modification de la commande doit
>   être **validée par TRUMPF** : risque de perte de garantie, et risque de conflit avec
>   les fonctions constructeur.
> - Ces pages décrivent **à quoi sert** chaque produit. Les noms commerciaux exacts et
>   le contenu des offres évoluent : vérifier sur le site Siemens.

| Fiche | En une phrase |
|---|---|
| [OPC UA](opc-ua.md) | Lire des données de la CN depuis un logiciel tiers, avec un protocole standard |
| [SINUMERIK Edge](sinumerik-edge.md) | Un calculateur à côté de la CN pour analyser les données à haute fréquence |
| [Run MyScreens](run-myscreens.md) | Créer ses propres écrans dans SINUMERIK Operate, par configuration |
| [Run MyHMI](run-myhmi.md) | Développer des extensions de l'IHM par programmation |
| [Run MyCC](run-mycc.md) | Ajouter des fonctions temps réel compilées dans le noyau CN (cycles compilés) |
| [Run MyVirtual Machine](run-myvirtual-machine.md) | Un jumeau numérique de la commande et de la machine pour simuler hors ligne |
