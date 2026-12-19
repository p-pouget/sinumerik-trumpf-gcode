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

| Fiche | En une phrase | Statut |
|---|---|---|
| [OPC UA](opc-ua.md) | Lire des données de la CN depuis un logiciel tiers, avec un protocole standard | ✅ manuel 08/2019 |
| [SINUMERIK Edge](sinumerik-edge.md) | Un calculateur à côté de la CN pour analyser les données à haute fréquence | ⚠️ pas de doc lisible |
| [Run MyScreens](run-myscreens.md) | Créer ses propres écrans dans SINUMERIK Operate, par configuration | ⚠️ pas de doc lisible |
| [Run MyHMI](run-myhmi.md) | Développer des extensions de l'IHM par programmation | ⚠️ pas de doc lisible |
| [Run MyCC](run-mycc.md) | Ajouter des fonctions temps réel compilées dans le noyau CN (cycles compilés) | ✅ *Fonctions spéciales* |
| [Run MyVirtual Machine et SinuTrain](run-myvirtual-machine.md) | Jumeau numérique et commande de formation, sur PC | ✅ pages produit Siemens |
| [SINUMERIK Operate : écrans utiles](sinumerik-operate.md) | Simulation, recherche de bloc, contrôle du déroulement, gestion des programmes | ✅ manuel 07/2021 |
| [Récupérer des données : comparatif](recuperer-donnees.md) | Journal CN, actions synchrones, OPC UA, Edge : lequel choisir | ✅ / ⚠️ Edge |
| [Sauvegarder et transférer](sauvegarde-transfert.md) | Clé USB, réseau, `EXTCALL`, archives, et confidentialité des archives | ✅ manuel 07/2021 |
| [Cybersécurité de la commande](cybersecurite.md) | Défense en profondeur et mesures propres à SINUMERIK | ✅ manuel 02/2020 |

> **Décision (décembre 2026)** : Run MyScreens, Run MyHMI et SINUMERIK Edge restent ⚠️ en
> l'état. Aucun manuel lisible n'est en accès libre, et ces produits relèvent de l'ouverture
> de la commande, pas de la programmation CN. Elles seront revues si un manuel devient
> disponible.
