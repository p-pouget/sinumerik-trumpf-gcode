# État des vérifications

[← Sommaire](README.md)

Ce document suit ce qui est **confirmé** et ce qui **ne l'est pas encore** dans le dépôt
(documentation et exemples). Tout ce qui porte le statut ⚠️ ailleurs y a une ligne : la
question à trancher et le moyen de la vérifier. C'est aussi la liste de contrôle à
utiliser sur la machine : un point vérifié passe dans la partie « Confirmé », avec sa
source ou le mois de l'essai (🔧).

Un point reste à confirmer quand il n'a pas été trouvé dans une documentation officielle
publique, ou quand il dépend de la machine : options sous licence, version du logiciel,
réglages du constructeur.

## Comment vérifier un point

1. Chercher dans une source **publique et officielle** : manuels Siemens, pages
   publiques TRUMPF, aide en ligne de la commande (voir [sources](references/sources.md)).
   La documentation TRUMPF de la machine n'est pas disponible pour ce dépôt.
2. Sinon, observer ou essayer sur la machine, **à vide** (laser éteint, pièce absente,
   avance réduite), par une personne habilitée.
3. Mettre à jour la fiche concernée (statut ✅ avec la source, ou 🔧 avec le mois), puis
   déplacer la ligne dans « Confirmé ».

Les numéros de section (§) renvoient aux manuels Siemens en anglais listés dans
[sources](references/sources.md).

## À confirmer

### Machine : axes, vireur `C1` et commande

| Élément | Fichier | Question à trancher | Méthode de vérification |
|---|---|---|---|
| Cote relative après un changement d'origine | [plans-cotes-unites.md](docs/01-base-iso/plans-cotes-unites.md) | `SD42440` / `SD42442` : `IC()` et `G91` parcourent-ils le décalage (réglage par défaut Siemens) ? | Données de réglage, simulation |
| Interface opérateur TRUMPF | [sinumerik-840d-sl.md](docs/00-introduction/sinumerik-840d-sl.md) | Quelle IHM est réellement utilisée (TRUMPF, SINUMERIK Operate, les deux) ? | Observation sur la machine |
| Courses et butées des axes rotatifs | [machine-laser-5-axes.md](docs/00-introduction/machine-laser-5-axes.md), [plans-cotes-unites.md](docs/01-base-iso/plans-cotes-unites.md), [01 CONTOUR_SIMPLE_3D.MPF](exemples/01-contour-simple/CONTOUR_SIMPLE_3D.MPF) | Courses de `B`, `C`, `C1` ; `C1` en axe modulo ? `C` peut-il faire un tour complet pendant un contour ? | Fiche technique, IHM |
| Rôle du vireur `C1` dans les programmes | [machine-laser-5-axes.md](docs/00-introduction/machine-laser-5-axes.md) | Axe de positionnement, axe de la trajectoire, ou transformation tube (`TRACYL`, cycles `TC_TUBE_*`) ? Autres options (plateau, palettes) ? | Programme FAO TRUMPF, doc TRUMPF |
| Source laser | [machine-laser-5-axes.md](docs/00-introduction/machine-laser-5-axes.md) | Type (disque / fibre) et puissance | Plaque signalétique de la source, fiche technique |
| Pilotage de la tête en 3D | [machine-laser-5-axes.md](docs/00-introduction/machine-laser-5-axes.md) | Les programmes FAO donnent-ils `B`/`C` directement, ou la machine utilise-t-elle une transformation (`TRAORI`) ? | Observation d'un programme FAO, IHM |
| Compensation de saignée | [qu-est-ce-qu-une-cn.md](docs/00-introduction/qu-est-ce-qu-une-cn.md) | Saignée compensée par `G41`/`G42` ou par la technologie et la FAO ? | Observation d'un programme FAO |
| Architecture matérielle | [sinumerik-840d-sl.md](docs/00-introduction/sinumerik-840d-sl.md) | NCU, SINAMICS, DRIVE-CLiQ : non vérifiés dans un manuel du dépôt | Manuel Siemens de mise en service |
| Courses X / Y / Z | [machine-laser-5-axes.md](docs/00-introduction/machine-laser-5-axes.md) | Valeurs réelles | Fiche technique |
| Versions logicielles | [machine-laser-5-axes.md](docs/00-introduction/machine-laser-5-axes.md) | Version SINUMERIK et de la FAO TRUMPF | Écran de diagnostic / informations de version |
| Teach-in et retouches sur la machine | [machine-laser-5-axes.md](docs/00-introduction/machine-laser-5-axes.md) | Fonctions de programmation disponibles sur la commande | Manuel d'utilisation TRUMPF |
| Classe laser de la machine complète | [machine-laser-5-axes.md](docs/00-introduction/machine-laser-5-axes.md) | Classe de la machine fermée | Étiquetage et manuel de sécurité |
| Unité de base de la machine | [plans-cotes-unites.md](docs/01-base-iso/plans-cotes-unites.md) | mm (attendu) ? | Écran des réglages, documentation machine |
| Points fixes `G75` de la machine | [points-fixes.md](docs/02-sinumerik/points-fixes.md) | Quels points fixes sont définis (MD30600) ? | Doc TRUMPF, IHM |
| Modulo et sens positif de `C1` | [tube-vireur.md](docs/02-sinumerik/tube-vireur.md) | `C1` réglé en modulo (0 à 360°, exigé par `ACP`/`ACN`) ? Sens positif de rotation ? | Paramètres machine, essai à vide |
| `C1` : nom de programmation du vireur ? | [machine-laser-5-axes.md](docs/00-introduction/machine-laser-5-axes.md) | Nom d'axe de canal du vireur, à distinguer des noms d'axes machine (`X1`, `Y1`…) | Écran des axes, programme FAO TRUMPF |
| `C1` en axe de positionnement | [tube-vireur.md](docs/02-sinumerik/tube-vireur.md) | `POS`/`POSA`/`FA` utilisables sur `C1` ? | Simulation |
| Critère de fin de mouvement de `C1` | [tube-vireur.md](docs/02-sinumerik/tube-vireur.md) | `FINEA`, `COARSEA` ou `IPOENDA` par défaut | Paramètres machine |

### 5 axes : orientation et repères inclinés

| Élément | Fichier | Question à trancher | Méthode de vérification |
|---|---|---|---|
| Exemples 3D : `B`/`C` programmés directement, format FAO | [01](docs/01-base-iso/README.md), [02](docs/02-sinumerik/README.md) (Exemple 3D de chaque fiche), programmes `_3D` des [exemples](exemples/README.md) sauf 15 | Angles et cotes = valeurs d'exemple. Rôle exact de `B` et `C` (lequel incline, lequel tourne) ; sans transformation, la buse se déplace quand la tête pivote : comment la FAO TRUMPF écrit-elle ces blocs ? | Programme FAO 5 axes TRUMPF, simulation |
| Retour au contour `REPOSA` | [interruptions.md](docs/02-sinumerik/interruptions.md) | Trajectoire réelle de la buse quand `B`/`C` reviennent en même temps | Simulation |
| Approche et dégagement tête inclinée | [06-securite](docs/06-securite-bonnes-pratiques.md) | La FAO TRUMPF écrit-elle l'approche et le dégagement dans l'axe de la buse (`X`, `Y`, `Z` ensemble en `G0`) ? | Lire un programme FAO TRUMPF, simulation |
| Activation 5 axes chez TRUMPF | [orientation-tete.md](docs/02-sinumerik/orientation-tete.md) | `TRAORI` explicite ou cycle TRUMPF ? Réglage `ORIWKS`/`ORIMKS` | Lire un programme FAO TRUMPF |
| `CYCLE800`, `FGROUP` sous `TRAORI` | [orientation-tete.md](docs/02-sinumerik/orientation-tete.md) | Disponibilité et comportement | Manuel *Cycles*, simulation |
| Retouches, teach-in, « Shopfloor » | [specificites-5-axes.md](docs/03-trumpf/decoupe/1-sources-publiques/specificites-5-axes.md) | Fonctions de programmation à l'atelier | Doc TRUMPF |
| Régulation de hauteur 3D, soudage | [specificites-5-axes.md](docs/03-trumpf/decoupe/1-sources-publiques/specificites-5-axes.md) | Comportement et cycles | Doc TRUMPF |
| Transfert des programmes | [specificites-5-axes.md](docs/03-trumpf/decoupe/1-sources-publiques/specificites-5-axes.md) | Réseau, USB, gestion TRUMPF, répertoire | Observation sur la machine |
| Sens du dégagement après `TOFRAME` / `AROTS` | [frames-3d.md](docs/02-sinumerik/frames-3d.md), [plans-cotes-unites.md](docs/01-base-iso/plans-cotes-unites.md) | `+Z` éloigne-t-il bien l'outil de la pièce ? | Simulation |
| Orientation dans un bloc `G0` (sous transformation) | [orientation-tete.md](docs/02-sinumerik/orientation-tete.md) | Le manuel cite `G1`, `G2`, `G3`, `CIP`, `POLY` pour l'orientation (§6.2.3), pas `G0` | *Notions complémentaires* §6.2, simulation |
| `G91` et vecteur d'orientation | [orientation-tete.md](docs/02-sinumerik/orientation-tete.md) | Sous transformation, `G91` agit-il sur `A3`/`B3`/`C3` ? | Simulation |
| `TRACYL` sur la machine | [orientation-tete.md](docs/02-sinumerik/orientation-tete.md) | Transformation tube configurée ? Ou cycles `TC_TUBE_*` TRUMPF ? | Doc TRUMPF, licences |
| `ORIRESET`, `PTP` | [orientation-tete.md](docs/02-sinumerik/orientation-tete.md) | Ordre des axes d'orientation, disponibilité de `PTP` | Simulation |
| `TOFRAME` avec `B`/`C` directs | [frames-3d.md](docs/02-sinumerik/frames-3d.md) | Orientation de l'outil connue de la CN sans transformation active ? Sens du recul | Simulation |
| `ORIC`/`ORID`, `OSD`/`OST` sans transformation | [orientation-tete.md](docs/02-sinumerik/orientation-tete.md) | Effet avec `B`/`C` programmés directement ; valeurs de SD42674 / SD42676 | Manuel, essai |

### Trajectoire, contour et correction

| Élément | Fichier | Question à trancher | Méthode de vérification |
|---|---|---|---|
| Interpolation du rapide (`RTLION`/`RTLIOF`) | [deplacements.md](docs/01-base-iso/deplacements.md) | Comportement par défaut **hors transformation** (le manuel décrit `RTLION`/`RTLIOF`, §9.4, sans donner le défaut ; sous transformation active, l'interpolation est toujours linéaire) | Simulation d'un `G0` en diagonale |
| `F` programmé et technologie TRUMPF | [deplacements.md](docs/01-base-iso/deplacements.md), [avance-blocs-commentaires.md](docs/01-base-iso/avance-blocs-commentaires.md) | Le `F` du programme est-il utilisé, remplacé ou plafonné par la technologie ? | Doc TRUMPF des cycles de technologie, essai à vide |
| `TC_LASERCORR_ON` et `G41`/`G42` | [correction-saignee.md](docs/02-sinumerik/correction-saignee.md) | Le cycle utilise-t-il la correction Siemens ? Peut-on programmer `G41`/`G42` directement ? | Doc TRUMPF |
| Angles et puissance (`G450`) | [correction-saignee.md](docs/02-sinumerik/correction-saignee.md) | Réglage recommandé par TRUMPF | Doc TRUMPF |
| Approche en douceur (`G147`…) | [correction-saignee.md](docs/02-sinumerik/correction-saignee.md) | Syntaxe détaillée, compatibilité avec les amorces TRUMPF | Manuel *Notions de base* |
| Définitions de contour avec `ANG` | [elements-contour.md](docs/02-sinumerik/elements-contour.md) | Combinaisons multi-blocs | Manuel *Notions de base* |
| Tolérances `G642`/`G645`, `SOFT`/`BRISK` par défaut | [trajectoire-vitesse.md](docs/02-sinumerik/trajectoire-vitesse.md) | Réglages du constructeur | Doc TRUMPF, IHM |
| `FFWON` et compresseur `COMPCAD` | [trajectoire-vitesse.md](docs/02-sinumerik/trajectoire-vitesse.md) | Disponibles ou utilisés par TRUMPF ? | Doc TRUMPF, licences de la machine |
| Valeur minimale de `OVR` / `OVRRAP` / `OVRA` | [trajectoire-vitesse.md](docs/02-sinumerik/trajectoire-vitesse.md) | Borne basse illisible dans l'extraction du manuel (§7.6) | Manuel *Notions de base*, essai |
| `CFC` / `CFTCP` et technologie TRUMPF | [trajectoire-vitesse.md](docs/02-sinumerik/trajectoire-vitesse.md) | Quel réglage la technologie TRUMPF utilise-t-elle ? | Doc TRUMPF |
| `FGREF` / `FGROUP` sur le vireur `C1` | [avance-blocs-commentaires.md](docs/01-base-iso/avance-blocs-commentaires.md) | Découpe-t-on en faisant tourner `C1` ? L'avance passe-t-elle par `FGREF`, par la technologie ou par un cycle tube TRUMPF ? | Doc TRUMPF, programme FAO tube |
| `CT`, coordonnées polaires, `CHF`/`RND`/`RNDM` avec orientation | [arcs-avances.md](docs/02-sinumerik/arcs-avances.md), [elements-contour.md](docs/02-sinumerik/elements-contour.md) | Orientation dans un arc `CT`, un bloc `AP=`/`RP=` ou un élément inséré par `CHF`/`RND` | *Notions complémentaires* §6.2, simulation |
| `ACC` sur les axes rotatifs | [trajectoire-vitesse.md](docs/02-sinumerik/trajectoire-vitesse.md) | `ACC[B]`, `ACC[C]`, `ACC[C1]` sur la machine (le test 🔧 portait sur les axes linéaires) | Essai à vide |
| Régulation de hauteur : `CLC` Siemens ou régulation TRUMPF ? | [regulation-distance.md](docs/02-sinumerik/regulation-distance.md), exemples 2D et 3D | La machine utilise-t-elle l'option Siemens `CLC` (*Fonctions spéciales* 01/2015, §15) ou une régulation propre à TRUMPF, commandée par les cycles ? Le `Z` programmé sert-il de consigne autour de laquelle la régulation corrige ? | Doc TRUMPF, programme 2D réel |
| `CLC` en 3D avec `B`/`C` programmés directement | [regulation-distance.md](docs/02-sinumerik/regulation-distance.md) | Sans transformation, la correction suit le plan actif (`Z` en `G17`) : quel effet tête inclinée ? Effet de `CLC_GAIN=0` pendant un pivot | Simulation, doc TRUMPF |
| Splines, `POLY` : options et axes de tête | [splines-polynomes-helice.md](docs/02-sinumerik/splines-polynomes-helice.md) | Options sous licence présentes ? `B`/`C` dans une spline, `PO()` sur `B`/`C`, `B`/`C` dans une hélice `TURN` | Licences, simulation |
| `CUT3DC` sur un laser | [correction-saignee.md](docs/02-sinumerik/correction-saignee.md) | Utile pour la saignée en 5 axes, ou trajectoire déjà compensée par la FAO ? | Programme FAO 5 axes TRUMPF |
| Tolérances, précision, profils | [trajectoire-vitesse.md](docs/02-sinumerik/trajectoire-vitesse.md) | `CTOL`/`OTOL` réglés par TRUMPF, effet de `CPRECON`, `G62`, `JERKLIM`/`VELOLIM` sur `B`/`C` | Simulation |
| `B`/`C` dans un arc ou un élément de contour | [deplacements.md](docs/01-base-iso/deplacements.md), [arcs-avances.md](docs/02-sinumerik/arcs-avances.md), [elements-contour.md](docs/02-sinumerik/elements-contour.md) | Dans `G2`/`G3`, `CR=`, `AR=`, `CIP`, `CT`, `AP=`/`RP=`, `ANG=`, `CHF`/`RND`/`RNDM`, les axes de la tête changent-ils comme dans un `G1` ? (le manuel montre un axe linéaire ajouté à un arc, *Notions de base* §9.7) | Simulation |
| Correction et avance quand la tête pivote | [correction-saignee.md](docs/02-sinumerik/correction-saignee.md), [trajectoire-vitesse.md](docs/02-sinumerik/trajectoire-vitesse.md) | `G41`/`G42`, approche en douceur, `CFC`/`CFIN`, `SOFT` pendant un pivot de `B`/`C` | Simulation, programme FAO TRUMPF |
| `STOPFIFO` et cycles TRUMPF | [trajectoire-vitesse.md](docs/02-sinumerik/trajectoire-vitesse.md) | Un cycle TRUMPF dans la portion empêche-t-il le remplissage de la mémoire ? | Observation |
| `STOLF` : arrondi entre deux `G0` | [trajectoire-vitesse.md](docs/02-sinumerik/trajectoire-vitesse.md) | Facteur par défaut (MD20560), lissage actif, ampleur de l'arrondi entre montée et déplacement | Paramètres machine, observation |
| `CUTCONON` en 3D | [correction-saignee.md](docs/02-sinumerik/correction-saignee.md) | Effet avec une orientation variable et `B`/`C` directs | Essai |

### Programmation : variables, sous-programmes, déroulement

| Élément | Fichier | Question à trancher | Méthode de vérification |
|---|---|---|---|
| Fonctions H sur la machine | [adresses-fonctions-h.md](docs/01-base-iso/adresses-fonctions-h.md) | Des fonctions H ont-elles un rôle (technologie, gaz…) ? Lesquelles ne pas utiliser ? | Sources publiques TRUMPF, observation |
| Format de transfert `%_N_…` / `;$PATH=` | [structure-programme.md](docs/00-introduction/structure-programme.md) | Format accepté selon le mode de transfert | Exporter un programme depuis la machine et l'ouvrir |
| Origines dans les programmes FAO | [structure-programme.md](docs/00-introduction/structure-programme.md) | Comment la FAO TRUMPF gère origines et frames | Lire un programme généré (sans le publier) |
| Laser / gaz pendant `M0` / `M1` | [fonctions-m.md](docs/01-base-iso/fonctions-m.md) | Que fait l'automate TRUMPF pendant un arrêt programmé ? | Doc TRUMPF, essai à vide |
| Actions TRUMPF sur `M2`/`M30` | [fonctions-m.md](docs/01-base-iso/fonctions-m.md) | Actions automate associées à la fin de programme | Doc TRUMPF |
| Origines / frames et programmes TRUMPF | [origines-frames.md](docs/02-sinumerik/origines-frames.md) | Comment TRUMPF et sa FAO règlent et utilisent les origines | Lire un programme FAO, doc TRUMPF |
| Paramètres R utilisés par TRUMPF | [variables.md](docs/02-sinumerik/variables.md) | Quels R sont réservés par les cycles ? | Doc TRUMPF |
| Chemins `EXTCALL` | [sous-programmes.md](docs/02-sinumerik/sous-programmes.md) | Répertoire externe configuré | IHM, configuration de la machine |
| `RET` avec paramètres, chemins `PCALL` | [sous-programmes.md](docs/02-sinumerik/sous-programmes.md) | Syntaxe détaillée (sections 1.24.2.10 et 1.24.3.8 non encore lues) | Manuel *Notions complémentaires* |
| Effet de `WRITE` sur le prétraitement, numérotation `READ` | [chaines-fichiers.md](docs/02-sinumerik/chaines-fichiers.md) | Non précisé dans le manuel | Essai en simulation |
| « Outil » et longueur d'outil sur le laser | [outils-correcteurs.md](docs/02-sinumerik/outils-correcteurs.md), [plans-cotes-unites.md](docs/01-base-iso/plans-cotes-unites.md) | Ce qui sert d'outil (buse, point focal) et comment TRUMPF renseigne la longueur | Doc TRUMPF |
| `TOFFL`, `PAROT`, `LEAD`/`TILT` sur la machine | [outils-correcteurs.md](docs/02-sinumerik/outils-correcteurs.md), [orientation-tete.md](docs/02-sinumerik/orientation-tete.md) | Utilisés ou utiles sur la machine TRUMPF ? | Doc TRUMPF, programmes FAO |
| Transformation et frames après `M30` / RESET | [fonctions-m.md](docs/01-base-iso/fonctions-m.md) | Qu'est-ce que la CN garde ou remet à zéro en fin de programme (`TRAORI`, frames programmables) ? | Doc TRUMPF, simulation |
| Frames et orientation (`ROT`, `SCALE`, `G53`/`SUPA` sous `TRAORI`) | [origines-frames.md](docs/02-sinumerik/origines-frames.md) | Effet exact d'une rotation ou d'une échelle sur le vecteur outil ; `G53`/`SUPA` pendant que `TRAORI` est actif | *Description fonctionnelle, transformations*, simulation |
| Sous-programme et transformation active | [sous-programmes.md](docs/02-sinumerik/sous-programmes.md) | La transformation active est-elle héritée par un sous-programme, et que fait `SAVE` au retour ? | *Notions complémentaires* §1.24, simulation |
| `TOFFL`, `PAROT` avec le vireur | [outils-correcteurs.md](docs/02-sinumerik/outils-correcteurs.md), [frames-3d.md](docs/02-sinumerik/frames-3d.md) | Point de pivot après `TOFFL` ; intérêt de `PAROT` avec `C1` | Doc TRUMPF, simulation |
| Macros constructeur | [macros.md](docs/02-sinumerik/macros.md) | Macros déjà définies par TRUMPF (à ne pas redéfinir) | Répertoire des définitions de la CN |
| Alarmes utilisateur `SETAL` | [alarmes-messages.md](docs/02-sinumerik/alarmes-messages.md) | Numéros libres dans 65000-69999, textes configurés, réaction (catégorie) | Interface opérateur, doc TRUMPF |
| Recherche de bloc sur un laser | [recherche-bloc.md](docs/02-sinumerik/recherche-bloc.md) | Types disponibles, reprise laser après une recherche | Essai à vide |
| Réglages au RESET | [etat-demarrage-reset.md](docs/02-sinumerik/etat-demarrage-reset.md) | Contenu de MD20110, MD20112, MD20150, MD20152 et `PROG_EVENT` sur la machine | Écran des paramètres machine (lecture seule) |
| Frames et angles `B`/`C` directs | [origines-frames.md](docs/02-sinumerik/origines-frames.md) | `ROT`, `SCALE`, `MIRROR` agissent-ils sur des angles `B`/`C` programmés ? | Simulation |
| Décalage fin pour `G58`/`G59` | [origines-frames.md](docs/02-sinumerik/origines-frames.md) | MD24000 réglé à 1 ? | Paramètres machine |
| `TOFFON` et régulation de hauteur | [outils-correcteurs.md](docs/02-sinumerik/outils-correcteurs.md) | Option présente ? Conflit avec la régulation de hauteur TRUMPF | Sources publiques TRUMPF |
| `IPTRLOCK` et reprise laser | [recherche-bloc.md](docs/02-sinumerik/recherche-bloc.md) | Comportement réel de la reprise SERUPRO sur la machine | Essai |
| `GOTOS` et signal de l'automate | [structures-controle.md](docs/02-sinumerik/structures-controle.md) | L'automate TRUMPF met-il le signal de saut à 1 ? | Observation |
| `MMC` sur l'interface TRUMPF | [alarmes-messages.md](docs/02-sinumerik/alarmes-messages.md) | Les fenêtres `MMC` s'affichent-elles ? | Essai |
| Manuel de diagnostic 840D sl | [alarmes-messages.md](docs/02-sinumerik/alarmes-messages.md) | Plages de numéros confirmées sur l'édition 11/2002 (840D) seulement ; à confirmer pour le 840D sl (interface, SINAMICS) | Manuel 840D sl, IHM |

### Temps réel : actions synchrones, interruptions, variables système

| Élément | Fichier | Question à trancher | Méthode de vérification |
|---|---|---|---|
| Unité de `$AC_VACTB`/`$AC_VACTW` | [variables-systeme.md](docs/02-sinumerik/variables-systeme.md) | mm/min ou mm/s ? | *Manuel de listes* |
| Entrées / sorties CN | [variables-systeme.md](docs/02-sinumerik/variables-systeme.md) | Quelles E/S sont libres ? (jamais d'écriture sans plan TRUMPF) | Doc électrique TRUMPF |
| Actions synchrones sur la machine TRUMPF | [actions-synchrones.md](docs/02-sinumerik/actions-synchrones.md) | L'automate bloque-t-il des `ID` 1 à 64 ? Quelles actions TRUMPF sont protégées (MD11500 / MD21240) ? (La plage 1 à 999 est réservée à l'utilisateur : ✅ *Actions synchrones* §3.2.1) | Sources publiques TRUMPF, observation |
| Entrées d'interruption, `REPOS…` | [interruptions.md](docs/02-sinumerik/interruptions.md) | Entrées utilisées par TRUMPF, options de retour | Doc TRUMPF, manuel |
| Variables système sous `TRAORI` | [variables-systeme.md](docs/02-sinumerik/variables-systeme.md), [actions-synchrones.md](docs/02-sinumerik/actions-synchrones.md) | Que renvoient `$AA_IW[X]` et `$AC_VACTW` en 5 axes : axes ou pointe de l'outil ? | *Manuel de listes*, simulation |
| `$P_EP` : axe modulo | [variables-systeme.md](docs/02-sinumerik/variables-systeme.md), [exemple 26](exemples/26-correctif-x-c1) | Comportement avec un axe modulo | Simulation |
| Sortie analogique et puissance laser | [laser-sans-cycles.md](docs/02-sinumerik/laser-sans-cycles.md) | Sorties `$A_OUTA` utilisées par TRUMPF ; ne pas écrire de sortie sans plan de câblage | Plan de câblage (non disponible) |
| Retrait rapide et ESR | [interruptions.md](docs/02-sinumerik/interruptions.md) | Entrées `SETINT`, sens `ALF` tête inclinée, option ESR et réglages | Machine |
| `$AC_CYCLE_TIME` activé sur la machine ? | [variables-systeme.md](docs/02-sinumerik/variables-systeme.md) | Valeur non nulle en AUTO ? (sinon utiliser `$AC_ACT_PROG_NET_TIME`) | Lecture en MDA / AUTO |
| `DELAYFSTON` et ESR | [interruptions.md](docs/02-sinumerik/interruptions.md) | Le retrait d'urgence reporté dans une portion protégée est-il acceptable sur la machine ? | Réglage ESR |
| `$P_PROGPATH` | [variables-systeme.md](docs/02-sinumerik/variables-systeme.md) | Nom et contenu exacts (absent des manuels du dépôt) | Manuel *Variables système* |

### Options, interface et TRUMPF

| Élément | Fichier | Question à trancher | Méthode de vérification |
|---|---|---|---|
| Interface OPC UA de TRUMPF | [opc-ua.md](docs/05-avance/opc-ua.md) | Paquets d'options présents sur la machine, signaux disponibles | Licences de la machine, TRUMPF |
| Options 05 (OPC UA, Edge, Run My…) | [05-avance](docs/05-avance/README.md) | Noms commerciaux, licences présentes, accord TRUMPF | Site Siemens, licences de la machine |
| Rôle de chaque cycle `TC_…` | [cycles-tc-2d.md](docs/03-trumpf/decoupe/1-sources-publiques/cycles-tc-2d.md) | Rôle réel, place dans le programme, présence sur une machine laser 5 axes | Doc de programmation TRUMPF |
| `G821` / `G822` | [cycles-tc-2d.md](docs/03-trumpf/decoupe/1-sources-publiques/cycles-tc-2d.md) | Rôle totalement inconnu | Doc TRUMPF |
| Famille `TC_TUBE_*` | [cycles-tc-2d.md](docs/03-trumpf/decoupe/1-sources-publiques/cycles-tc-2d.md) | Noms exacts, option tube présente ? | Doc TRUMPF |
| Équivalences Fanuc marquées ⚠️, option ISO Dialect | [04-comparaison-fanuc.md](docs/04-comparaison-fanuc.md) | `CTRANS`, longueur d'outil ; option ISO Dialect présente ? (`G74`/`G75` confirmés) | Manuels Siemens, licences |
| Modes de test sur la machine | [06-securite-bonnes-pratiques.md](docs/06-securite-bonnes-pratiques.md) | Noms des modes, désactivation du laser pour la marche à vide | Manuel d'utilisation TRUMPF |
| Transformation 6 axes avec le vireur `C1` | [CLAUDE.md](CLAUDE.md), [exemples](exemples/README.md) | Une transformation pilote-t-elle `B`, `C` et `C1` ensemble pendant la coupe, ou `C1` reste-t-il un axe à part ? | Programme FAO tube TRUMPF, doc TRUMPF |
| Zones de travail tête inclinée | [zones-travail.md](docs/02-sinumerik/zones-travail.md) | Point surveillé par `G25`/`G26` quand `B`/`C` sont programmés directement ; limites déjà réglées par TRUMPF | Simulation, doc TRUMPF |
| Palpeur de mesure | [mesure-palpeur.md](docs/02-sinumerik/mesure-palpeur.md) | Palpeur disponible sur la machine laser ? Cycles de mesure TRUMPF | Machine |
| Zones de protection | [zones-travail.md](docs/02-sinumerik/zones-travail.md) | Zones déjà définies par TRUMPF (tête, montages) | Machine |
| `MEAFRAME` et angles de tête | [mesure-palpeur.md](docs/02-sinumerik/mesure-palpeur.md) | Effet d'un frame tourné sur `B`/`C` programmés directement ; moyen de mesure des 3 points | Essai |
| Évitement de collision | [zones-travail.md](docs/02-sinumerik/zones-travail.md) | Option présente ? Noms des zones et paires du modèle TRUMPF | Paramètres machine, sources publiques TRUMPF |
| Écrans SINUMERIK Operate et test de programme | [sinumerik-operate.md](docs/05-avance/sinumerik-operate.md) | Écrans présents dans l'interface TRUMPF ? Fonctions auxiliaires émises en test de programme (PRT) : effet sur le laser et le gaz | Observation, sources publiques TRUMPF |

| Commande du gaz de coupe | [procedes-et-gaz.md](docs/03-trumpf/decoupe/1-sources-publiques/procedes-et-gaz.md) | Gaz et pression : par cycle, fonction M ou automate ? Passage oxygène / azote au perçage | Doc machine (partie 2) |
| Capteur de hauteur TRUMPF | [regulation-hauteur.md](docs/03-trumpf/decoupe/1-sources-publiques/regulation-hauteur.md) | Réglage, consignes, comportement près des parois en 3D | Doc machine, essai |
| Modes de perçage TRUMPF | [procedes-et-gaz.md](docs/03-trumpf/decoupe/1-sources-publiques/procedes-et-gaz.md) | Types de perçage, choix selon l'épaisseur, cycles concernés | Doc machine |
| Soudage sur la machine | [procedes-soudage.md](docs/03-trumpf/soudage/1-sources-publiques/procedes-soudage.md) | Fonction présente ? Cycles et paramètres de soudage | Doc machine |
| Capteurs OCT et mesure | [capteurs-et-mesure.md](docs/03-trumpf/mesure/1-sources-publiques/capteurs-et-mesure.md) | Capteurs présents sur la machine 5 axes ? Cycles de mesure TRUMPF | Doc machine |
| Sécurité de la cellule 5 axes | [securite-laser.md](docs/03-trumpf/securite-laser.md) | Protections propres à la machine 3D (la brochure publique vise les machines 2D) | Notice de la machine |
| Run MyScreens, Run MyHMI, SINUMERIK Edge | [05-avance](docs/05-avance/README.md) | Aucune doc lisible en accès libre : contenu des pages non vérifié | Manuels Siemens (compte SIOS), TRUMPF |
| Lecteurs, options de transfert et droits sur la machine | [sauvegarde-transfert.md](docs/05-avance/sauvegarde-transfert.md) | USB, FTP, réseau, EES configurés ? Niveaux d'accès pour les archives | Observation, TRUMPF |
| Sécurité réseau de la commande | [cybersecurite.md](docs/05-avance/cybersecurite.md) | Réglages de sécurité faits par TRUMPF ; machine reliée au réseau ? | Service informatique, TRUMPF |
### Exemples

| Élément | Fichier | Question à trancher | Méthode de vérification |
|---|---|---|---|
| Saut hors d'un `IF` (`GOTOF` / `RET` dans un bloc `IF`) | [exemples](exemples/README.md) | Le manuel déconseille de mélanger structures et sauts (§1.12) sans trancher ; les exemples l'évitent | Manuel *Notions complémentaires*, SinuTrain |
| `G2` cercle complet avec cotes en variables | [02 TROU_ROND.SPF](exemples/02-grille-trous-parametree/TROU_ROND.SPF) | Accepté tel quel ? | Simulation |
| Programme FAO appelable comme sous-programme | [03 README](exemples/03-log-fin-de-piece/README.md) | Peut-on appeler un programme FAO TRUMPF depuis un MPF ? | Essai en simulation |
| Écriture de `$AC_MARKER` / `$AC_PARAM` hors action synchrone | [05 SURV_VITESSE_2D.MPF](exemples/05-action-synchrone-puissance/SURV_VITESSE_2D.MPF) | Effet sur le prétraitement, plage libre | Manuel, doc TRUMPF |
| Cercle complet en `IC(0)` | [17 TROU_ICI.SPF](exemples/17-trous-sur-cercle/TROU_ICI.SPF) | `G2 X=IC(0) Y=IC(0) I0 J=…` accepté tel quel ? | Simulation |
| Activation de `TRAORI` sur la machine | [15 TRAORI_BISEAU_3D.MPF](exemples/15-transformation-traori/TRAORI_BISEAU_3D.MPF), [01 CONTOUR_SIMPLE_3D.MPF](exemples/01-contour-simple/CONTOUR_SIMPLE_3D.MPF), [deplacements.md](docs/01-base-iso/deplacements.md) | `TRAORI` explicite ou cycle TRUMPF ? | Lire un programme FAO TRUMPF |
| Sens d'inclinaison avec `AROTS` / orientation dans un repère incliné | [18 PLAN_INCLINE_3D.MPF](exemples/18-plan-incline/PLAN_INCLINE_3D.MPF), [deplacements.md](docs/01-base-iso/deplacements.md) | `A3=0 B3=0 C3=1` perpendiculaire à la face inclinée ? | Simulation |
| Hauteur de coupe et régulation de hauteur | [01 CONTOUR_SIMPLE_2D.MPF](exemples/01-contour-simple/CONTOUR_SIMPLE_2D.MPF), [exemples](exemples/README.md) | Comment la régulation de hauteur est activée, et ce qu'elle fait d'un `Z` programmé (remplacé, corrigé, ignoré ?) ; la valeur `HAUT_COUPE` des exemples est arbitraire | Doc TRUMPF, programme FAO, essai à vide |
| Position verticale de la tête | [01 CONTOUR_SIMPLE_2D.MPF](exemples/01-contour-simple/CONTOUR_SIMPLE_2D.MPF) | `G0 B0 C0` met-il la tête verticale ? Ou faut-il un cycle TRUMPF ? | IHM (positions affichées), doc TRUMPF |
| Correction de saignée quand la tête penche (biseau) | [01 CONTOUR_SIMPLE_3D.MPF](exemples/01-contour-simple/CONTOUR_SIMPLE_3D.MPF), toutes les versions 3D des [exemples](exemples/README.md) | `G41`/`G42` quand `B`/`C` changent, tête verticale puis inclinée : utilisable ? Comment la FAO TRUMPF compense-t-elle la saignée d'un biseau ? | Manuel *Notions complémentaires* (§9.5, corrections d'outil 3D `CUT3DC`…), programme FAO biseau |
| `C1` tourné dans un bloc complet (`G0 X Y Z B C C1=…`) | [02](exemples/02-grille-trous-parametree/GRILLE_TROUS_3D.MPF), [04](exemples/04-sous-programme-proc/PLAQUE_OBLONGS_3D.MPF), [17](exemples/17-trous-sur-cercle/TROUS_CERCLE_3D.MPF), [20](exemples/20-serie-mcall/SERIE_MCALL_3D.MPF), [23](exemples/23-repetition-section/REPETITION_3D.MPF) | Les exemples tournent le vireur tête dégagée, dans un bloc qui répète tous les axes : comment la FAO TRUMPF écrit-elle ces blocs ? Et avec une transformation active ([exemple 15](exemples/15-transformation-traori)) ? | Programme FAO tube TRUMPF, simulation |
| `MIRROR` et angles de tête | [19 PIECES_SYMETRIQUES_3D.MPF](exemples/19-pieces-symetriques/PIECES_SYMETRIQUES_3D.MPF) | Une symétrie programmable retourne-t-elle aussi les angles `B`/`C` ? (paramètre `SENS_GAUCHE` de l'exemple) | Simulation ; *Description fonctionnelle, transformations* |
| Pivot de la tête, laser allumé | [13](exemples/13-deplacements-relatifs/MOTIF_RELATIF_3D.MPF), [15](exemples/15-transformation-traori/TRAORI_BISEAU_3D.MPF), [18](exemples/18-plan-incline/PLAN_INCLINE_3D.MPF), [19](exemples/19-pieces-symetriques/PIECE_L_BIS.SPF) | Effet d'un pivot pointe immobile pendant la coupe (angle surchauffé) ; interprétation de `F` quand seule l'orientation change | Doc TRUMPF (technologie biseau), *Notions de base* §7.1 |
| Orientation interpolée le long d'un `CIP` 5 axes | [10 ARC_ESPACE_3D.MPF](exemples/10-arc-espace/ARC_ESPACE_3D.MPF) | `ORIVECT` appliqué, ou `ORIWKS`/`ORIMKS` selon MD21104 ? Sens réel de l'inclinaison | Simulation |
| Hypothèses tube des versions 3D vireur | [exemples 02, 04, 17, 20, 23](exemples/README.md) | Tube posé selon X ? `C1` tourne autour de l'axe du tube ? Origine sur l'axe ? | Machine, doc TRUMPF |
| `MCALL` et déplacement de `C1` seul | [20 SERIE_MCALL_3D.MPF](exemples/20-serie-mcall/SERIE_MCALL_3D.MPF) | Un bloc avec seulement `C1` déclenche-t-il l'appel ? | Simulation |
| Textes des alarmes 65000–65040 (dont 65004) | [07](exemples/07-controles-avant-usinage/), [08](exemples/08-parametres-fichier/), [09](exemples/09-choix-variante/), [27](exemples/27-zones-protection/), [28](exemples/28-mesure-palpeur/) | Numéros libres, textes et réaction configurés sur la commande | Configuration des alarmes, IHM |
| Fichier recette pour `READ` | [08](exemples/08-parametres-fichier/) | Emplacement et nom du fichier dans la mémoire CN | Gestionnaire de programmes |
| `AROT` et angles `B`/`C` directs | [21](exemples/21-imbrication/), [32](exemples/32-tole-de-travers/), [28](exemples/28-mesure-palpeur/) | Une rotation du repère change-t-elle la direction `C` du biseau programmé directement ? | Essai à vide |
| `OTOL` sans transformation | [30](exemples/30-tolerances-5-axes/) | Effet de la tolérance d'orientation avec `B`/`C` programmés directement | Manuel, essai |
| Entrée d'interruption et sens du retrait | [31](exemples/31-degagement-interruption/) | Entrée 3 libre ? Sens `ALF` du retrait avec la tête inclinée | Paramètres machine, câblage |
| Désactivation de la correction mesurée | [28](exemples/28-mesure-palpeur/) | `G500` en fin de programme : bonne méthode sur la machine pour annuler `$P_IFRAME` ? | Essai |
| Sortie analogique d'exemple | [25](exemples/25-laser-sans-cycles/) | `$A_OUTA[1]` libre et non câblée à la source ? | Câblage, documentation TRUMPF |
| Macros sur la machine | [24](exemples/24-macros/) | Nombre de macros, noms réservés par le constructeur | Paramètres machine |

## Confirmé

| Élément | Fichier | Résultat | Date | Source |
|---|---|---|---|---|
| Règles de nommage des programmes | [structure-programme.md](docs/00-introduction/structure-programme.md) | 2 premiers caractères = lettres, puis lettres/chiffres/`_`, 31 max ; casse indifférente | 2026-11-29 | *Notions complémentaires* 03/2013, §1.24.1.2 |
| Nombre maximal de fonctions M par bloc | [fonctions-m.md](docs/01-base-iso/fonctions-m.md) | 5 fonctions M au plus par bloc | 2026-11-29 | *Notions de base* 03/2013, §13.1 |
| Niveaux de saut de bloc | [avance-blocs-commentaires.md](docs/01-base-iso/avance-blocs-commentaires.md) | 10 niveaux au plus, `/` ou `/0` à `/9`, un par bloc (ex. `/1 N010 …`) | 2026-11-29 | *Notions de base* 03/2013, §2.2.5 |
| `SCALE` avec facteurs différents | [origines-frames.md](docs/02-sinumerik/origines-frames.md) | Facteurs différents = cercles déformés, à utiliser avec prudence | 2026-11-29 | *Notions de base* 03/2013, §12.6 |
| `ACC` après reset | [trajectoire-vitesse.md](docs/02-sinumerik/trajectoire-vitesse.md) | `ACC` est une **option** ; plage 1–200 % ; maintien après reset réglé par paramètre machine | 2026-11-29 | *Notions de base* 03/2013, §7.7 |
| Règles de nommage des variables | [variables.md](docs/02-sinumerik/variables.md) | 31 caractères max, 2 premiers = lettres ou `_` ; ne pas reprendre une adresse CN | 2026-11-29 | *Notions complémentaires* 03/2013, §1.1.4 |
| `MINVAL`/`MAXVAL`/`BOUND`/`ROUNDUP` | [variables.md](docs/02-sinumerik/variables.md) | Présents dès CNC 4.5 SP2 | 2026-11-29 | *Notions complémentaires* 03/2013, §1.6 et §1.23 |
| Compteur `FOR` réel, profondeur d'imbrication | [structures-controle.md](docs/02-sinumerik/structures-controle.md) | Compteur `INT` ou `REAL` (arrondi) ; départ < fin obligatoire ; 16 structures imbriquées par niveau | 2026-11-29 | *Notions complémentaires* 03/2013, §1.12, §1.12.3 |
| `EXTERN`, profondeur d'appel, `RET` avec arguments, `PCALL` | [sous-programmes.md](docs/02-sinumerik/sous-programmes.md) | `EXTERN` obligatoire si le SP est dans la pièce ou `SPF.DIR` ; 16 niveaux (+2 ASUB) ; cycle Siemens = 3 niveaux | 2026-11-29 | *Notions complémentaires* 03/2013, §1.24.1.3, §1.24.3.2 |
| Codes `SPRINT` | [chaines-fichiers.md](docs/02-sinumerik/chaines-fichiers.md) | `%B %C %D %E %F %G %S %X %P`, largeur/précision ; remplissage par espaces, pas de zéros ; 400 octets max | 2026-11-29 | *Notions complémentaires* 03/2013, §1.9.9 |
| `WRITE` / `READ` : chemins, limites, prétraitement | [chaines-fichiers.md](docs/02-sinumerik/chaines-fichiers.md) | Sans chemin : répertoire du programme sélectionné ; `_MPF` ajouté ; nom ≤ 32 o, chemin ≤ 128 o ; taille max MD11420 | 2026-11-29 | *Notions complémentaires* 03/2013, §1.18, §1.20 |
| `$AC_CYCLE_TIME` et compteurs de pièces | [variables-systeme.md](docs/02-sinumerik/variables-systeme.md) | Secondes ; `$AC_CYCLE_TIME` activé par MD27860, AUTO seulement ; `$AC_ACT_PROG_NET_TIME` toujours actif | 2026-11-29 | *Notions complémentaires* 03/2013, §16.8 |
| Répertoire et nom réel du fichier `LOG_PIECES` | [03 LOG_PIECE.SPF](exemples/03-log-fin-de-piece/LOG_PIECE.SPF) | Créé dans le répertoire du programme sélectionné, sous le nom `LOG_PIECES_MPF` | 2026-11-29 | *Notions complémentaires* 03/2013, §1.18 |
| Écriture de `$P_PFRAME` pour restaurer un frame | [04 OBLONG.SPF](exemples/04-sous-programme-proc/OBLONG.SPF) | Procédé documenté : copier `$P_PFRAME` dans une variable `FRAME`, puis la réaffecter | 2026-11-29 | *Notions complémentaires* 03/2013, §5.1.1, §5.2 |
| `SAVE` et frames | [04 README](exemples/04-sous-programme-proc/README.md) | `SAVE` restaure les fonctions G ; effet sur les frames réglé par paramètre machine ; interrompt le contournage | 2026-11-29 | *Notions complémentaires* 03/2013, §1.24.2.4 |
| Titres exacts des manuels Siemens | [sources.md](references/sources.md) | *Fundamentals* (Notions de base) et *Job Planning* (Notions complémentaires), édition 03/2013, CNC 4.5 SP2 | 2026-11-29 | PDF Siemens SIOS |
| Option `ACC` présente et fonctionnelle | [trajectoire-vitesse.md](docs/02-sinumerik/trajectoire-vitesse.md) | 🔧 Testé sur machine : `ACC` fonctionne | 2026-12 | Essai sur machine |
| Correction de vitesse `OVR` | [trajectoire-vitesse.md](docs/02-sinumerik/trajectoire-vitesse.md) | 🔧 Testé sur machine : `OVR` fonctionne (fiche rédigée, §7.6) | 2026-12 | Essai sur machine |
| `CIP` en `G91` | [arcs-avances.md](docs/02-sinumerik/arcs-avances.md) | Point intermédiaire et point final relatifs au départ de l'arc | 2026-12 | *Notions de base* 03/2013, §9.6.6 |
| Noms des axes de la machine | [machine-laser-5-axes.md](docs/00-introduction/machine-laser-5-axes.md) | 🔧 `X`, `Y`, `Z` ; tête `B`, `C` ; vireur `C1` | 2026-12 | Relevé sur machine |
| Présence d'un vireur | [machine-laser-5-axes.md](docs/00-introduction/machine-laser-5-axes.md) | 🔧 Vireur présent, axe `C1` | 2026-12 | Relevé sur machine |
