# La SINUMERIK 840D sl

[← Qu'est-ce qu'une CN](qu-est-ce-qu-une-cn.md) · Suivant : [La machine laser 5 axes →](machine-laser-5-axes.md)

## Présentation

La **SINUMERIK 840D sl** est la CN haut de gamme de Siemens pour les machines
complexes : multi-axes, multi-canaux, 5 axes, machines spéciales. *sl* signifie
*solution line*, la génération qui a succédé à la 840D « powerline ». Son
successeur est la **SINUMERIK ONE**. Le langage de programmation est en très grande
partie commun aux deux, mais ce dépôt s'appuie sur la documentation du 840D sl.

## Architecture matérielle

| Élément | Rôle |
|---|---|
| **NCU** (*Numerical Control Unit*) | Module central. Il héberge le noyau CN (NCK), l'automate (PLC) et la communication. |
| **PLC intégré** | Automate de la famille SIMATIC S7, programmé par le constructeur de la machine (ici TRUMPF) |
| **SINAMICS S120** | Variateurs des moteurs d'axes |
| **DRIVE-CLiQ** | Liaison numérique entre la NCU, les variateurs et les codeurs |
| **PCU / IPC + écran** | Calculateur et écran de l'interface opérateur (selon la configuration) |
| **MCP** (*Machine Control Panel*) | Pupitre machine : boutons de mode, départ/arrêt cycle, potentiomètres d'avance |

## Interface opérateur : SINUMERIK Operate

**SINUMERIK Operate** est l'IHM standard de la 840D sl. Elle sert à gérer les
programmes, à éditer, à simuler, à régler les origines et à afficher les alarmes.
Les constructeurs peuvent la **personnaliser ou l'enrichir**, par exemple avec
[Run MyScreens](../05-avance/run-myscreens.md) ou
[Run MyHMI](../05-avance/run-myhmi.md).

> ⚠️ Sur les machines TRUMPF, l'opérateur travaille en général dans une interface
> propre à TRUMPF, qui fonctionne par-dessus ou à côté de SINUMERIK Operate. Ce que
> vous voyez à l'écran peut donc différer des manuels Siemens. Voir
> [état des vérifications](../../etat-des-verifications.md).

## Notions d'organisation

| Notion | Explication |
|---|---|
| **Canal** | Unité qui exécute **un** programme à la fois avec ses axes. Une machine peut avoir plusieurs canaux en parallèle. |
| **BAG / groupe à mode de fonctionnement** | Ensemble de canaux qui changent de mode ensemble |
| **Modes** | **JOG** (déplacements manuels), **MDA** (saisie et exécution de quelques blocs à la main), **AUTO** (exécution d'un programme) |
| **Niveaux de protection** | Niveaux d'accès (de 0 à 7, par mot de passe ou commutateur à clé) qui limitent qui peut modifier quoi : Siemens, constructeur, utilisateur, opérateur… (*Fonctions de base* 06/2019, §11.2.4). Voir [sécurité](../06-securite-bonnes-pratiques.md). |
| **Paramètres machine** | Réglages de la CN (`$MN_…`, `$MC_…`, `$MA_…`) faits par le constructeur. **Ne jamais les modifier** sans habilitation. Ce dépôt n'en contient aucune valeur. |

## Système de fichiers CN

Les programmes sont rangés dans des répertoires fixes :

| Répertoire | Contenu |
|---|---|
| `MPF.DIR` | Programmes principaux (`.MPF`) |
| `SPF.DIR` | Sous-programmes (`.SPF`) |
| `WKS.DIR` | « Pièces » : dossiers qui regroupent les programmes d'une même pièce |
| `CST.DIR` | Cycles standard Siemens |
| `CMA.DIR` | Cycles du constructeur de la machine (ici TRUMPF) |
| `CUS.DIR` | Cycles de l'utilisateur |

> **Règle d'or** : ne modifiez jamais le contenu de `CST.DIR` ni de `CMA.DIR`. Ces
> cycles appartiennent à Siemens et à TRUMPF. Les modifier peut rendre la machine
> dangereuse et faire perdre la garantie.

La structure d'un programme est détaillée dans
[Structure d'un programme](structure-programme.md).

## Documentation officielle

Les manuels de référence se téléchargent sur le portail **Siemens Industry Online
Support** (voir [sources](../../references/sources.md)). Les plus utiles ici :

- *Manuel de programmation — Notions de base* : G-code, origines, correction de rayon…
- *Manuel de programmation — Notions complémentaires* (préparation du travail) :
  variables, structures de contrôle, sous-programmes, actions synchrones, 5 axes…
- *Manuel de listes* : listes des variables système et des paramètres machine (non
  consulté pour ce dépôt).
- *Fonctions de base*, *Actions synchrones*, *Fonctions spéciales* (descriptions
  fonctionnelles) : recherche de bloc, état au reset, actions synchrones, régulation de
  distance `CLC`…

---

**Statut** : ✅ modes, canaux, niveaux de protection (*Fonctions de base* 06/2019, chapitre 2 « K1 » et §11.2.4), répertoires CN (*Notions complémentaires* 03/2013, §2.1) / ⚠️ détail de l'architecture matérielle (NCU, SINAMICS, DRIVE-CLiQ) : non vérifié dans un manuel du dépôt.
⚠️ L'interface opérateur réellement présente sur la machine TRUMPF reste à vérifier.
**Source** : SIEMENS, *SINUMERIK 840D sl — Manuel de programmation, Notions de base* ;
*SINUMERIK Operate — Manuel d'utilisation*.
