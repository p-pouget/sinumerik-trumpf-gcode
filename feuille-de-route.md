# Feuille de route

[← Sommaire](README.md)

Cette page ne liste que **ce qui reste à faire**. Ce qui est fait se trouve dans
l'[index de la documentation](docs/README.md) et l'[index des exemples](exemples/README.md).

Règles de travail : voir [CLAUDE.md](CLAUDE.md). En particulier, toute fiche est vérifiée
dans le manuel avant d'être écrite (section citée), et on ne travaille qu'avec des
sources publiques et officielles : ni documentation TRUMPF, ni programme de la machine
(« Sources disponibles »).

**Prochaine étape** : les exemples (liste ci-dessous), puis la documentation qui reste.

## Exemples à faire

Chaque exemple géométrique a une version `_2D` et une version `_3D`, en lignes complètes
(format FAO). Les numéros manquants sont prévus, pas oubliés.

| # | Exemple | Contenu | Fiches liées |
|---|---|---|---|
| 06 | Lot de pièces | Programme principal qui répète un programme N fois : compteur, log de fin de pièce, arrêt de contrôle toutes les X pièces | [Sous-programmes](docs/02-sinumerik/sous-programmes.md), [Chaînes et fichiers](docs/02-sinumerik/chaines-fichiers.md) |
| 07 | Contrôles avant usinage | Vérifier l'origine active, la cohérence des paramètres et l'état initial ; arrêt avec `SETAL` sinon | [Alarmes et messages](docs/02-sinumerik/alarmes-messages.md), [Variables](docs/02-sinumerik/variables.md) (`ISVAR`) |
| 08 | Paramètres lus dans un fichier | `READ` d'un fichier « recette » (dimensions, nombre de pièces) avec gestion d'erreurs | [Chaînes et fichiers](docs/02-sinumerik/chaines-fichiers.md) |
| 09 | Choix de variante | Famille de pièces dans un seul programme, variante choisie par `CASE` | [Structures de contrôle](docs/02-sinumerik/structures-controle.md) |
| 12 | Splines et hélice | `BSPLINE`, `CSPLINE`, `POLY`, `TURN` (options à vérifier) | [Splines, polynômes, hélice](docs/02-sinumerik/splines-polynomes-helice.md) |
| 14 | Vitesse programmée | `OVR` (correction d'avance) avec `ACC` (accélération), `JERKLIM`/`VELOLIM` | [Conduite de trajectoire](docs/02-sinumerik/trajectoire-vitesse.md) |
| 16 | Relevé de données en temps réel | Enregistrer vitesse, position et temps pendant un contour (`$AC_MARKER`, `$AC_PARAM`, `$AC_TIMER`), dans la suite de l'exemple 05 | [Analyse des données en temps réel](docs/02-sinumerik/donnees-temps-reel.md) |
| 21 | Imbrication simple | Plusieurs pièces placées sur une tôle avec `ATRANS` | [Origines et frames](docs/02-sinumerik/origines-frames.md) |
| 22 | Sortie de zone interdite | Limites de zone de travail avec `G25`/`G26`, `WALIMON` | [Zones de travail](docs/02-sinumerik/zones-travail.md) |
| 24 | Macros | `DEFINE … AS` pour rendre un programme plus lisible | [Macros](docs/02-sinumerik/macros.md) |
| 25 | Laser sans cycles constructeur | Principe d'une sortie qui suit la vitesse (`FCTDEF`/`SYNFCT`), sans piloter la puissance réelle ; tout ⚠️ | [Piloter un laser sans cycles constructeur](docs/02-sinumerik/laser-sans-cycles.md) |
| 27 | Zones de protection | Protéger un montage avec `CPROTDEF`/`CPROT` avant une découpe 5 axes | [Zones de travail](docs/02-sinumerik/zones-travail.md) |
| 28 | Mesure par palpeur | Repérer un bord avec `MEAS`, puis décaler le programme avec le résultat | [Mesure par palpeur](docs/02-sinumerik/mesure-palpeur.md) |
| 29 | Tube : `C1` en axe de positionnement | Tourner le tube avec `POSA`/`WAITP` pendant que la tête se déplace, tête dégagée | [Tube et vireur `C1`](docs/02-sinumerik/tube-vireur.md) |
| 30 | Tolérances en 5 axes | Contour 5 axes fait de petits blocs, avec `CTOL`/`OTOL` et le compresseur | [Conduite de trajectoire](docs/02-sinumerik/trajectoire-vitesse.md) |
| 31 | Dégagement rapide sur interruption | `SETINT … LIFTFAST` : sur un signal, la tête remonte tout de suite (signal et entrée d'exemple ⚠️) | [Interruptions](docs/02-sinumerik/interruptions.md) |
| 32 | Tôle posée de travers | `ATRANS` + `AROT` : tourner le programme de l'angle de la tôle (angle en variable d'exemple ; peut reprendre l'angle mesuré par l'exemple 28) | [Origines et frames](docs/02-sinumerik/origines-frames.md) |
| 33 | Coins : arrêt précis ou contournage | `G60` / `G64` / `G641` sur un même contour, pour comparer angles vifs et angles arrondis | [Conduite de trajectoire](docs/02-sinumerik/trajectoire-vitesse.md) |
| 34 | Programme prêt pour la reprise | Chaque contour remet lui-même son état (hauteur, avance, correction) pour qu'une recherche de bloc reparte proprement | [Recherche de bloc](docs/02-sinumerik/recherche-bloc.md) |

## Documentation à faire

### Avec les manuels déjà téléchargés

| Fiche | Contenu | Source |
|---|---|---|
| Actions synchrones : relecture | Relire les deux anciennes fiches (`WHEN`…`DO`, `CANCEL`) avec le manuel *Actions synchrones* 01/2015 | *Actions synchrones* 01/2015 |
| `STOPFIFO` / `STARTFIFO` / `FIFOCTRL` | Mémoire de prétraitement | *Notions complémentaires* §10.6 |
| `STOLF` | Tolérance des mouvements en `G0` | *Notions complémentaires* §10.12 |
| `FINEA` / `COARSEA` / `IPOENDA` | Critères de fin de mouvement des axes | *Notions complémentaires* §4.11 |
| `ORIC` / `ORID` / `OSC` / `OST`… | Orientation de l'outil aux angles extérieurs, lissage | *Notions complémentaires* §9.6 |
| `MEAFRAME` | Frame calculé à partir de trois points mesurés | *Notions complémentaires* §5.6 |
| `CUTCONON` / `CUTCONOF` | Garder la correction de rayon constante | *Notions de base* §10.7 |
| `G58` / `G59` | Décalage axial | *Notions de base* §12.3.2 |
| `DELAYFSTON` / `DELAYFSTOF` | Portions de programme interrompues seulement en fin de portion | *Notions complémentaires* §10.7 |
| `IPTRLOCK` / `IPTRUNLOCK` | Interdire une portion à la reprise *SERUPRO* | *Notions complémentaires* §10.8 |
| `GOTOS` | Retour au début du programme | *Notions complémentaires* §1.10.1 |
| `INTERSEC` / `CALCDAT` | Calcul d'intersection et de cercle | *Notions complémentaires* §17.4, §17.6 |
| `PROTA` / `PROTS` / `PROTD` / `COLLPAIR` | Évitement de collision (option) | *Notions complémentaires* §8 |
| `TOFFON` / `TOFFOF` | Correction de longueur en ligne | *Notions complémentaires* §9.10 |
| `MMC` | Fenêtre de dialogue appelée depuis le programme | *Notions complémentaires* §16.7 |

### Avec un manuel à télécharger

Ces fiches demandent un manuel Siemens **pas encore téléchargé**. Ordre à suivre :
1) **télécharger le manuel** sur le site officiel Siemens (Siemens Industry Online
Support) et le ranger dans `manuel-siemens/` ; 2) le citer dans
[sources](references/sources.md) (titre, édition, lien) ; 3) vérifier la section, puis
écrire la fiche. Sans le manuel, la fiche n'est pas écrite.

| Fiche | Contenu | Manuel à télécharger | État |
|---|---|---|---|
| Variables système les plus utiles | `$AC_…`, `$AA_…`, `$P_…` : sens exact, lecture en programme ou en action synchrone | *Manuel de listes* (variables système) | 📥 manuel à télécharger |
| Lire une alarme CN | Numéro, sens, réaction de la CN | *Manuel de diagnostic* | 📥 manuel à télécharger |
| Vireur `C1` : axe rotatif sans fin | Axe rotatif modulo 360°, plus court chemin, axe de positionnement | *Fonctions d'extension* (description fonctionnelle) | 📥 manuel à télécharger |
| Côté écran | Simulation, recherche de bloc, gestion des programmes dans SINUMERIK Operate (si la machine affiche l'écran Siemens, ⚠️) | *Manuel d'utilisation SINUMERIK Operate* | 📥 manuel à télécharger |

### En attente

| Fiche | Contenu | Raison |
|---|---|---|
| Lire un programme FAO | Structure d'un programme généré, où sont les contours, où intervenir sans risque | Pas de programme de la machine disponible |
| Notions de découpe laser | Amorce, perçage, saignée, microattaches, ordre de découpe, effets thermiques (notions générales) | À rédiger plus tard, à partir de sources publiques |

### À rechercher dans les sources publiques TRUMPF

Pas de documentation TRUMPF disponible : chaque point reste ⚠️ tant qu'une source
publique et officielle ne le confirme pas.

| Sujet | Contenu |
|---|---|
| Gaz de coupe | Comment le gaz est commandé (cycle TRUMPF ou fonction Siemens ?) |
| Recul à l'approche | Origine du recul avant positionnement, et moyens de le limiter |
| Table de technologie en cours de programme | Changer de technologie en plein programme ; rôle de `TC_LASER_ON` |
| Régulation de hauteur TRUMPF | Capteur de distance buse-pièce en 2D et en 3D (la régulation Siemens `CLC` est documentée) |
| Modes de perçage | Types de perçage et leur place dans le programme |
| Ordre de découpe et imbrication | Règles d'ordre des contours et placement des pièces |

## Autres chantiers

| Chantier | Remarque |
|---|---|
| Test des exemples en simulation (SinuTrain) | Aucun exemple n'est testé en simulation |
| Points à vérifier sur machine | Voir [a-verifier](docs/03-trumpf/a-verifier.md) |
| Outils Python | Vérificateur de programmes en premier, voir [outils](outils/README.md) |
| Contrôle automatique de la documentation (GitHub Actions) | Reprendre les contrôles listés dans CLAUDE.md |
| Serveur MCP | Index de la doc, `package.json` à la racine, lancement par `npx` : à réfléchir |
| Métadonnées en tête des fiches et exemples | Type, instructions, statut, source, pour le futur MCP |
| Procédés soudage et mesure (TRUMPF) | Dossiers `docs/03-trumpf/soudage/` et `mesure/` à rédiger, à partir de sources publiques |
