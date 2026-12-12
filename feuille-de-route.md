# Feuille de route

[← Sommaire](README.md)

| Étape | État |
|---|---|
| Documentation 00 → 06, glossaire, sources, aide-mémoire | ✅ première version |
| Vérification de la syntaxe Siemens dans les manuels officiels 03/2013 | ✅ en grande partie |
| 14 exemples de programmes commentés (01 à 05, 10, 11, 13, 15, 17 à 20, 23) | ✅ rédigés, 🚧 refonte en cours (voir les deux lignes suivantes) |
| **Refonte 2D** : tôle à plat avec `Z` piloté (hauteur de sécurité, hauteur de coupe en valeur d'exemple + ligne `>>> TRUMPF` régulation de hauteur, dégagement), tête verticale | ✅ tous les programmes 2D et leurs sous-programmes (décembre 2026) ; non testés en simulation |
| Format des lignes 2D : lignes complètes `X Y Z`, une ligne = un mouvement, premier mouvement « monter sur place » | ✅ décembre 2026 : 11 programmes `_2D`, 5 sous-programmes 2D, Exemple 2D et Où l'insérer des fiches, extraits des README. La régulation de distance Siemens corrige autour du `Z` programmé (*Fonctions spéciales* §15) ; usage TRUMPF ⚠️ |
| **Refonte 3D** : 3D = 5 axes simultanés (tête qui pivote en coupant), 6 axes avec `C1` ; format FAO (`X Y Z B C` dans chaque bloc, 3 décimales, `F` modal) ; `TRAORI` seulement dans l'exemple 15 | ✅ décembre 2026 : 11 programmes `_3D` et 4 sous-programmes 3D réécrits sans `TRAORI` (01, 02, 04, 10, 11, 13, 17, 18, 19, 20, 23), exemple 15 renommé `15-transformation-traori`. 🚧 6 axes (`C1` tournant pendant la coupe) : aucun exemple tant que la configuration TRUMPF n'est pas connue. Convention des angles `B`/`C` ⚠️. Non testés en simulation |
| Test des exemples en simulation (SinuTrain) | 🚧 à faire |
| Points TRUMPF à confirmer dans la documentation constructeur | 🚧 à faire, voir [a-verifier](docs/03-trumpf/a-verifier.md) |
| Actions synchrones : vérification dans la description fonctionnelle Siemens | 🚧 à faire |
| Outils Python (vérificateur de programmes en premier) | 🚧 à faire, voir [outils](outils/README.md) |
| Contrôle automatique de la documentation (GitHub Actions) | 🚧 à faire |
| Mettre le 5 axes en avant : README, parcours de lecture 5 axes, exemples | ✅ README et [parcours 5 axes](docs/parcours-5-axes.md) ; toutes les versions 3D des exemples sont en 5 axes simultanés |
| Serveur MCP (index de la doc, `package.json` à la racine, lancement par `npx`) | 🚧 à réfléchir |
| Anciennes versions 3D (`NOM_3D.MPF`) : faces inclinées en 3+2 pour 11, 13, 19 ; tube indexé pour 02, 04, 17, 20, 23 | ✅ remplacées par la refonte 3D ci-dessus |
| Métadonnées en tête des fiches et exemples (type, instructions, statut, source) pour le futur MCP | 🚧 à faire |
| Mettre la doc au niveau 3D : **Exemple 2D** et **Exemple 3D** de même niveau dans **toutes** les fiches (sections 01 et 02), à la place de l'ancien champ « En 3D » ; `TRAORI` seulement dans sa fiche ; Exemple 3D en lignes complètes `X Y Z B C` | ✅ 96 fiches sur 96 (15 en 01, 81 en 02), décembre 2026 ; lignes complètes dans 90 fiches (les 6 fiches d'orientation sous transformation gardent l'écriture `TRAORI`). Non testé en simulation ; points non confirmés en ⚠️ dans [a-verifier](docs/03-trumpf/a-verifier.md) |
| Restructurer `docs/03-trumpf/` en 3 sous-dossiers [`decoupe/`](docs/03-trumpf/decoupe/README.md), [`soudage/`](docs/03-trumpf/soudage/README.md), [`mesure/`](docs/03-trumpf/mesure/README.md), avec un README dans chacun | ✅ fait (découpe remplie ; soudage et mesure à rédiger) |

## Exemples prévus

| # | Exemple | Contenu | État |
|---|---|---|---|
| 06 | Lot de pièces | Programme principal qui répète un programme N fois : compteur, log de fin de pièce, arrêt de contrôle toutes les X pièces | 🚧 à faire |
| 07 | Contrôles avant usinage | Vérifier l'origine active, la cohérence des paramètres et l'état initial ; arrêt avec message clair sinon | 🚧 à faire |
| 08 | Paramètres lus dans un fichier | `READ` d'un fichier « recette » (dimensions, nombre de pièces) avec gestion d'erreurs | 🚧 à faire |
| 09 | Choix de variante | Famille de pièces dans un seul programme, variante choisie par `CASE` | 🚧 à faire |
| 10 | Arc dans l'espace | `CIP` avec point intermédiaire, arc hors des plans `G17`/`G18`/`G19` | ✅ [fait](exemples/10-arc-espace/) |
| 11 | Contour calculé | Trajectoire calculée avec `SIN`/`COS` dans une boucle (ellipse, sinusoïde) | ✅ [fait](exemples/11-contour-calcule/) |
| 12 | Splines et hélice | `BSPLINE`, `CSPLINE`, `POLY`, `TURN` (options à vérifier) ; va avec la fiche « Splines, polynômes, hélice » | 🚧 à faire |
| 13 | Déplacements relatifs | `G1 X=IC(100.00) Y=IC(…)` pour un motif répété | ✅ [fait](exemples/13-deplacements-relatifs/) |
| 14 | Vitesse programmée | `OVR` (correction d'avance) avec `ACC` (accélération) | 🚧 à faire |
| 15 | Transformation TRAORI (biseau) | `TRAORI`, orientation simple, `TRAFOOF` (avertissement renforcé) | ✅ [fait](exemples/15-transformation-traori/) |
| 16 | Relevé de données en temps réel | Enregistrer plusieurs grandeurs (vitesse, position, temps) pendant un contour, dans la suite de l'exemple 05 | 🚧 à faire |
| 17 | Trous sur un cercle | Perçages polaires avec `G111`, `AP=`, `RP=` | ✅ [fait](exemples/17-trous-sur-cercle/) |
| 18 | Plan incliné, biseau 5 axes | `AROTS` pour incliner le repère, puis fenêtre en biseau, tête qui pivote en coupant | ✅ [fait](exemples/18-plan-incline/) |
| 19 | Pièces symétriques gauche / droite | Même contour, symétrie par `MIRROR` | ✅ [fait](exemples/19-pieces-symetriques/) |
| 20 | Série de positions avec `MCALL` | Appel modal d'un sous-programme sur plusieurs points | ✅ [fait](exemples/20-serie-mcall/) |
| 21 | Imbrication simple | Plusieurs pièces placées sur une tôle avec `ATRANS` | 🚧 à faire |
| 22 | Sortie de zone interdite | Limites de zone de travail avec `G25`/`G26`, `WALIMON` ; va avec la fiche « Zones de travail » | 🚧 à faire |
| 23 | Répétition de section | `REPEAT DEBUT FIN P=3` et étiquettes de fin | ✅ [fait](exemples/23-repetition-section/) |
| 24 | Macros | `DEFINE … AS` : rendre un programme plus lisible | ✅ [fait](docs/02-sinumerik/macros.md) (1 fiche) |
| Cas pratique : correctif calculé selon `C1` | Dans *Macros* : macro qui contient une expression, parenthèses obligatoires, passage de 4 mesures à une formule en cosinus, validation à vide ; fiche `$P_EP` dans *Variables système* | ✅ [fait](docs/02-sinumerik/macros.md) ; validé par l'utilisateur, 🔧 testé sur machine (décembre 2026) |
| 25 | Laser sans cycles constructeur | Allumage, puissance et extinction écrits avec les moyens Siemens (fonctions M du constructeur, sorties `$A_OUT`/`$A_OUTA` en action synchrone, puissance qui suit la vitesse), en 2D et en 3D ; va avec la fiche « Piloter un laser sans cycles constructeur » ; tout ⚠️ tant que non vérifié | 🚧 à faire |
| 26 | Correctif X selon `C1` | Correctif en `X` calculé selon l'angle du vireur : formule en cosinus dans une macro `DEFINE`, lecture de `$P_EP[C1]`, ajouté bloc par bloc ; versions `_2D` (tube indexé) et `_3D` ; amplitude en valeur d'exemple (les mesures réelles restent hors dépôt) | ✅ [fait](exemples/26-correctif-x-c1/) ; validé par l'utilisateur, 🔧 technique testée sur machine (décembre 2026) ; programmes non testés en simulation |

## Documentation prévue

| Fiche | Contenu | État |
|---|---|---|
| Lire un programme FAO | Structure d'un programme généré, où sont les contours, où intervenir sans risque (à partir d'un programme anonymisé) | 🚧 à faire |
| Reprise après interruption | Recherche de bloc, redémarrage en cours de programme, précautions sur un laser | 🚧 à faire |
| Notions de découpe laser | Amorce, perçage, saignée, microattaches, ordre de découpe, effets thermiques (notions générales, pas TRUMPF) | 🚧 à faire |
| Alarmes : méthode de diagnostic | Lire une alarme, où chercher dans la doc, quoi vérifier en premier | ✅ [fait](docs/02-sinumerik/alarmes-messages.md#méthode-de-diagnostic-dune-alarme) (méthode de travail, ⚠️ à relire par l'utilisateur) |
| Alarmes et messages utilisateur | `SETAL` (`MSG` existe déjà en section 01) | ✅ [fait](docs/02-sinumerik/alarmes-messages.md) (1 fiche) |
| Tube et vireur `C1` | `DC`/`ACP`/`ACN`, `IC()` sur un axe rotatif, `FGREF`, `TRACYL` : rassemblés dans une fiche | ✅ [fait](docs/02-sinumerik/tube-vireur.md) (4 fiches) |
| Correction de rayon en 3D | `CUT3DC`… (§9.5) : utilité réelle sur un laser à établir honnêtement (⚠️) | ✅ [fait](docs/02-sinumerik/correction-saignee.md) (1 fiche : n'agit qu'avec une transformation 5 axes ; intérêt sur un laser non établi) |
| Parcours 5 axes | Fiches à lire dans l'ordre pour travailler en 5 axes TRUMPF | ✅ [fait](docs/parcours-5-axes.md) |
| Gaz de coupe | Comment le gaz est commandé (cycle TRUMPF ou fonction Siemens ?) | 🚧 à rechercher (doc TRUMPF) |
| Recul à l'approche | Origine du recul avant positionnement, et moyens de le limiter | 🚧 à analyser |
| Table de technologie en cours de programme | Changer de technologie en plein programme, paramètres associés à `TC_LASER_ON` | 🚧 à rechercher (doc TRUMPF) |
| Splines, polynômes, hélice | `ASPLINE`/`BSPLINE`/`CSPLINE`, `POLY`, `TURN` : fiches au format habituel | ✅ [fait](docs/02-sinumerik/splines-polynomes-helice.md) (3 fiches) |
| Correction de vitesse programmée | `OVR`, `OVRRAP`, `OVRA`, ajoutés à la fiche *Conduite de trajectoire* à côté d'`ACC` | ✅ [fait](docs/02-sinumerik/trajectoire-vitesse.md) (`ACC` et `OVR` 🔧 testés sur machine) |
| Analyse et observation des données en temps réel | Suivre en direct les vitesses, positions et temps : variables système, actions synchrones, outils de trace de la commande, OPC UA / Edge | 🚧 à faire |
| Outils et correcteurs | `T`, `D`, longueur d'outil : base indispensable du 5 axes (point focal) | ✅ [fait](docs/02-sinumerik/outils-correcteurs.md) |
| Frames 3D et plans inclinés | `ROTS`, `AROTS`, `TOFRAME`, `TOROT`, `PAROT` : travailler dans un plan incliné | ✅ [fait](docs/02-sinumerik/frames-3d.md) |
| Orientation : modes avancés | `ORIPATH`, `ORIAXES` / `ORIVECT`, lissage de l'orientation : ce qu'on trouve dans les programmes FAO | ✅ [fait](docs/02-sinumerik/orientation-tete.md) |
| Avance sur les courbes | `CFC`, `CFTCP`, `CFIN` : avance appliquée au contour ou au centre de l'outil | ✅ [fait](docs/02-sinumerik/trajectoire-vitesse.md) |
| Zones de travail et de protection | `G25`/`G26`, `WALIMON`/`WALIMOF`, `WALCS0`…`WALCS10` | ✅ [fait](docs/02-sinumerik/zones-travail.md) (2 fiches) |
| Points fixes et référence | `G74`, `G75` : dégagement vers une position sûre | ✅ [fait](docs/02-sinumerik/points-fixes.md) |
| Répétition de sections | `REPEAT … P=`, étiquettes de fin : alternative lisible aux boucles | ✅ [fait](docs/02-sinumerik/structures-controle.md) |
| Macros | `DEFINE … AS` : rendre un programme plus lisible | 🚧 à faire |
| État au démarrage et au reset | Ce que la CN remet à zéro ou non entre deux programmes | 🚧 bloqué : pas de section dédiée dans les manuels de programmation ; nécessite la *Description fonctionnelle* (fonctions de base), à télécharger |
| TRUMPF découpe : régulation de hauteur | Capteur de distance buse-pièce, comportement en 2D et en 3D | 🚧 à rechercher (doc TRUMPF) |
| Piloter un laser sans cycles constructeur | Principes sur une 840D sl : le langage n'a pas d'instruction « allumer le laser » ; fonctions M prévues par le constructeur, sorties CN en action synchrone (`$A_OUT`, `$A_OUTA`), puissance qui suit la vitesse, options Siemens ; à vérifier dans la *Description fonctionnelle* (⚠️) | 🚧 à faire |
| Régulation de distance Siemens (`CLC`) | Option Siemens de régulation de hauteur pour le laser : `CLC`, `CLC_LIM`, `CLC_GAIN` ; le `Z` programmé sert de consigne | ✅ [fait](docs/02-sinumerik/regulation-distance.md) (3 fiches, *Fonctions spéciales* 01/2015) ; usage sur la machine TRUMPF ⚠️ |
| Ce que le programme peut régler | Technologie TRUMPF (vitesse, puissance, gaz, hauteur) et réglages par-dessus : `OVR`, `OVRRAP`, `ACC` | ✅ [fait](docs/03-trumpf/decoupe/reglages-programme.md) |
| TRUMPF découpe : modes de perçage | Types de perçage et leur place dans le programme | 🚧 à rechercher (doc TRUMPF) |
| TRUMPF découpe : ordre de découpe et imbrication | Règles d'ordre des contours et placement des pièces | 🚧 à rechercher (doc TRUMPF) |
