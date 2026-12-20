# SINUMERIK & TRUMPF : référentiel G-code en français

Documentation en français du G-code **SINUMERIK** (basée sur la doc du 840D sl), pensée pour
les **machines laser** 2D et 5 axes : découpe, soudage et mesure. Les programmes d'exemple,
commentés, portent surtout sur la découpe.

_Programmes non testés sur machine : lire les [avertissements](#avertissements) en bas de page._

## Objectif

Un outil de travail pour les **programmeurs et opérateurs CN** :

- **retrouver vite** une instruction : syntaxe, pièges, source dans le manuel ;
- **comprendre** avec des exemples commentés, en 2D et en 5 axes ;
- **se faire assister par une IA** qui s'appuie sur ces fiches au lieu de répondre de
  mémoire, via le [serveur MCP](mcp/README.md).

L'IA joue ici un rôle d'**assistant** : elle cherche, explique, cite ses sources et signale
des pièges connus dans un programme. Le programmeur garde la main.

## Sommaire

| Section                                                                 | Contenu                                                                                                              |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| [Introduction](docs/00-introduction/README.md)                          | Commande numérique, 840D sl, machine laser 5 axes, structure d'un programme                                          |
| [Base ISO](docs/01-base-iso/README.md)                                  | Déplacements, plans, cotation, avance, fonctions M et H                                                              |
| [Langage SINUMERIK](docs/02-sinumerik/README.md)                        | Variables, structures de contrôle, sous-programmes, frames, trajectoire, 5 axes, tube, actions synchrones…           |
| [TRUMPF](docs/03-trumpf/README.md)                                      | Par procédé (découpe, soudage, mesure) : sources publiques, et modèles de fiches à remplir avec la doc de sa machine |
| [Comparaison Fanuc](docs/04-comparaison-fanuc.md)                       | Équivalences entre les deux langages                                                                                 |
| [Sujets avancés](docs/05-avance/README.md)                              | OPC UA, interface opérateur, récupération de données, sauvegarde, cybersécurité                                      |
| [Sécurité](docs/06-securite-bonnes-pratiques.md)                        | Validation d'un programme, pièges dangereux                                                                          |
| [Parcours 5 axes](docs/parcours-5-axes.md)                              | Ordre de lecture conseillé pour le 5 axes                                                                            |
| [Exemples](exemples/README.md)                                          | 34 exemples commentés : tôle à plat (2D), tête qui pivote en coupant (3D)                                            |
| [Serveur MCP](mcp/README.md)                                            | Installation et utilisation avec une IA                                                                              |
| [Aide-mémoire](references/aide-memoire.md)                              | Les instructions les plus utiles, en une ligne chacune                                                               |
| [Glossaire](references/glossaire.md) · [Sources](references/sources.md) | Termes techniques ; manuels et pages officielles utilisés                                                            |

**Cycles TRUMPF `TC_…`** : ils sont nommés, avec un rôle déduit de leur nom. Leurs paramètres
ne sont pas publics : ils se trouvent dans la documentation de votre machine.

## Statuts

| Statut | Signification                                                                      |
| ------ | ---------------------------------------------------------------------------------- |
| ✅     | Vérifié dans une documentation officielle (source citée)                           |
| ⚠️     | À confirmer, ou dépend de la machine ([liste complète](etat-des-verifications.md)) |
| 🔧     | Testé sur machine                                                                  |

## Projet lié

[opc-ua-laser-monitoring](https://github.com/p-pouget/opc-ua-laser-monitoring) : collecter et
consulter les données d'une machine laser TRUMPF par son interface OPC UA (état, programmes,
alarmes), en lecture seule. Testé avec le simulateur officiel de TRUMPF, pas sur une machine
réelle.

## Contribuer

Corrections, améliorations et compléments sont les bienvenus :

- **une erreur** : ouvrez une _issue_ avec la fiche concernée, ce qui est faux et la source
  qui le montre ;
- **une amélioration ou un complément** (fiche, exemple, règle du vérificateur) : une _issue_
  pour en parler, ou directement une _pull request_, en suivant le
  [modèle de fiche](CLAUDE.md#modèle-de-fiche) et les
  [conventions](CLAUDE.md#conventions-de-nommage).

Dans tous les cas : citer ses sources, ne rien recopier des manuels, et ne publier aucune
donnée confidentielle (programme client, paramètre machine, table de technologie).

## Essayer sans rien installer

Dans Claude par exemple, ajouter un connecteur personnalisé avec cette adresse :

https://public-mcp-sinumerik-trumpf-gcode.pouget-p.com/mcp

Service gratuit, sans garantie de disponibilité. **Ne pas y envoyer de programme client ni de
donnée confidentielle.** Pour l'héberger soi-même :
[dockermcp-sinumerik-trumpf-gcode](https://github.com/p-pouget/dockermcp-sinumerik-trumpf-gcode).

## À faire

- [ ] Publier le [serveur MCP](mcp/README.md) sur npm. En attendant, il s'utilise depuis une
      copie du dépôt.

## Avertissements

**Ce dépôt n'est ni officiel, ni exhaustif, ni garanti.**

- Il n'est affilié ni à Siemens ni à TRUMPF. La référence reste **toujours** la documentation
  livrée avec votre machine et votre version logicielle.
- Les programmes d'exemple n'ont été testés **ni en simulation, ni sur machine**. Avant toute
  utilisation : simulation, puis passage à vide (laser éteint, avance réduite), sous la
  responsabilité d'une personne habilitée.
- Un laser de découpe et des axes en mouvement peuvent blesser gravement. Respectez les
  consignes de sécurité du constructeur et de votre entreprise.
- Modifier des paramètres machine ou des cycles constructeur peut annuler la garantie et
  rendre la machine dangereuse. Ce dépôt n'en contient aucun.

## Licence

- **Code** (programmes, extraits de code des fiches, serveur MCP) : [MIT](LICENSE). Vous pouvez
  l'utiliser, le modifier et le distribuer librement, en conservant la mention de copyright et
  la licence ; il est fourni sans aucune garantie.
- **Documentation** (textes, tableaux, schémas) : [CC BY 4.0](LICENSE-DOCS).

_Résumé à titre d'information : les textes des licences font foi._ SINUMERIK, TRUMPF et Fanuc
sont des marques de leurs propriétaires (Siemens AG, TRUMPF SE + Co. KG, FANUC Corporation),
citées uniquement à des fins d'identification.
