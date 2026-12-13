# À vérifier sur machine

Liste vivante de tout ce qui, dans ce dépôt, porte le statut ⚠️ : instruction,
paramètre, comportement ou disponibilité qui n'a **pas** pu être confirmé dans une
documentation officielle, ou qui dépend de la configuration propre à une machine
(options sous licence, version logicielle, paramétrage constructeur).

Chaque fiche marquée ⚠️ ailleurs dans `docs/` ou `exemples/` **doit** avoir une ligne ici.

## Comment vérifier

1. Chercher l'instruction dans une source **publique et officielle** : manuels Siemens,
   pages publiques TRUMPF, aide en ligne de la commande. La documentation TRUMPF de la
   machine n'est pas disponible pour ce dépôt (voir [sources](../../references/sources.md)).
2. Tester en **simulation** (simulation HMI ou équivalent), jamais directement en production.
3. Si besoin, tester **à vide** (laser éteint, pièce absente, avance réduite).
4. Mettre à jour la fiche concernée (statut ✅ + source) puis déplacer la ligne
   dans la section « Vérifié ».

Références de section : manuels Siemens anglais *Fundamentals* (= *Notions de base*)
et *Job Planning* (= *Notions complémentaires*), édition 03/2013, CNC 4.5 SP2. Voir
[sources](../../references/sources.md).

## En attente

| Élément | Fichier | Question à trancher | Méthode de vérification |
|---|---|---|---|
| Interface opérateur TRUMPF | [sinumerik-840d-sl.md](../00-introduction/sinumerik-840d-sl.md) | Quelle IHM est réellement utilisée (TRUMPF, SINUMERIK Operate, les deux) ? | Observation sur la machine |
| Courses et butées des axes rotatifs | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md), [plans-cotes-unites.md](../01-base-iso/plans-cotes-unites.md), [01 CONTOUR_SIMPLE_3D.MPF](../../exemples/01-contour-simple/CONTOUR_SIMPLE_3D.MPF) | Courses de `B`, `C`, `C1` ; `C1` en axe modulo ? `C` peut-il faire un tour complet pendant un contour ? | Fiche technique, IHM |
| Rôle du vireur `C1` dans les programmes | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | Axe de positionnement, axe de la trajectoire, ou transformation tube (`TRACYL`, cycles `TC_TUBE_*`) ? Autres options (plateau, palettes) ? | Programme FAO TRUMPF, doc TRUMPF |
| Source laser | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | Type (disque / fibre) et puissance | Plaque signalétique de la source, fiche technique |
| Pilotage de la tête en 3D | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | Les programmes FAO donnent-ils `B`/`C` directement, ou la machine utilise-t-elle une transformation (`TRAORI`) ? | Observation d'un programme FAO, IHM |
| Fonctions H sur la machine | [adresses-fonctions-h.md](../01-base-iso/adresses-fonctions-h.md) | Des fonctions H ont-elles un rôle (technologie, gaz…) ? Lesquelles ne pas utiliser ? | Sources publiques TRUMPF, observation |
| Compensation de saignée | [qu-est-ce-qu-une-cn.md](../00-introduction/qu-est-ce-qu-une-cn.md) | Saignée compensée par `G41`/`G42` ou par la technologie et la FAO ? | Observation d'un programme FAO |
| Architecture matérielle | [sinumerik-840d-sl.md](../00-introduction/sinumerik-840d-sl.md) | NCU, SINAMICS, DRIVE-CLiQ : non vérifiés dans un manuel du dépôt | Manuel Siemens de mise en service |
| Courses X / Y / Z | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | Valeurs réelles | Fiche technique |
| Versions logicielles | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | Version SINUMERIK et de la FAO TRUMPF | Écran de diagnostic / informations de version |
| Teach-in et retouches sur la machine | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | Fonctions de programmation disponibles sur la commande | Manuel d'utilisation TRUMPF |
| Classe laser de la machine complète | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | Classe de la machine fermée | Étiquetage et manuel de sécurité |
| Format de transfert `%_N_…` / `;$PATH=` | [structure-programme.md](../00-introduction/structure-programme.md) | Format accepté selon le mode de transfert | Exporter un programme depuis la machine et l'ouvrir |
| Origines dans les programmes FAO | [structure-programme.md](../00-introduction/structure-programme.md) | Comment la FAO TRUMPF gère origines et frames | Lire un programme généré (sans le publier) |
| Interpolation du rapide (`RTLION`/`RTLIOF`) | [deplacements.md](../01-base-iso/deplacements.md) | Comportement par défaut **hors transformation** (le manuel décrit `RTLION`/`RTLIOF`, §9.4, sans donner le défaut ; sous transformation active, l'interpolation est toujours linéaire) | Simulation d'un `G0` en diagonale |
| `F` programmé et technologie TRUMPF | [deplacements.md](../01-base-iso/deplacements.md), [avance-blocs-commentaires.md](../01-base-iso/avance-blocs-commentaires.md) | Le `F` du programme est-il utilisé, remplacé ou plafonné par la technologie ? | Doc TRUMPF des cycles de technologie, essai à vide |
| Unité de base de la machine | [plans-cotes-unites.md](../01-base-iso/plans-cotes-unites.md) | mm (attendu) ? | Écran des réglages, documentation machine |
| Laser / gaz pendant `M0` / `M1` | [fonctions-m.md](../01-base-iso/fonctions-m.md) | Que fait l'automate TRUMPF pendant un arrêt programmé ? | Doc TRUMPF, essai à vide |
| Actions TRUMPF sur `M2`/`M30` | [fonctions-m.md](../01-base-iso/fonctions-m.md) | Actions automate associées à la fin de programme | Doc TRUMPF |
| Origines / frames et programmes TRUMPF | [origines-frames.md](../02-sinumerik/origines-frames.md) | Comment TRUMPF et sa FAO règlent et utilisent les origines | Lire un programme FAO, doc TRUMPF |
| `TC_LASERCORR_ON` et `G41`/`G42` | [correction-saignee.md](../02-sinumerik/correction-saignee.md) | Le cycle utilise-t-il la correction Siemens ? Peut-on programmer `G41`/`G42` directement ? | Doc TRUMPF |
| Angles et puissance (`G450`) | [correction-saignee.md](../02-sinumerik/correction-saignee.md) | Réglage recommandé par TRUMPF | Doc TRUMPF |
| Approche en douceur (`G147`…) | [correction-saignee.md](../02-sinumerik/correction-saignee.md) | Syntaxe détaillée, compatibilité avec les amorces TRUMPF | Manuel *Notions de base* |
| Définitions de contour avec `ANG` | [elements-contour.md](../02-sinumerik/elements-contour.md) | Combinaisons multi-blocs | Manuel *Notions de base* |
| Tolérances `G642`/`G645`, `SOFT`/`BRISK` par défaut | [trajectoire-vitesse.md](../02-sinumerik/trajectoire-vitesse.md) | Réglages du constructeur | Doc TRUMPF, IHM |
| `FFWON` et compresseur `COMPCAD` | [trajectoire-vitesse.md](../02-sinumerik/trajectoire-vitesse.md) | Disponibles ou utilisés par TRUMPF ? | Doc TRUMPF, licences de la machine |
| Paramètres R utilisés par TRUMPF | [variables.md](../02-sinumerik/variables.md) | Quels R sont réservés par les cycles ? | Doc TRUMPF |
| Chemins `EXTCALL` | [sous-programmes.md](../02-sinumerik/sous-programmes.md) | Répertoire externe configuré | IHM, configuration de la machine |
| Unité de `$AC_VACTB`/`$AC_VACTW` | [variables-systeme.md](../02-sinumerik/variables-systeme.md) | mm/min ou mm/s ? | *Manuel de listes* |
| Entrées / sorties CN | [variables-systeme.md](../02-sinumerik/variables-systeme.md) | Quelles E/S sont libres ? (jamais d'écriture sans plan TRUMPF) | Doc électrique TRUMPF |
| Actions synchrones : options, plage d'ID libres, `CANCEL` | [actions-synchrones.md](../02-sinumerik/actions-synchrones.md) | Conflit avec les actions TRUMPF | Doc TRUMPF |
| Entrées d'interruption, `REPOS…` | [interruptions.md](../02-sinumerik/interruptions.md) | Entrées utilisées par TRUMPF, options de retour | Doc TRUMPF, manuel |
| Activation 5 axes chez TRUMPF | [orientation-tete.md](../02-sinumerik/orientation-tete.md) | `TRAORI` explicite ou cycle TRUMPF ? Réglage `ORIWKS`/`ORIMKS` | Lire un programme FAO TRUMPF |
| `CYCLE800`, `FGROUP` sous `TRAORI` | [orientation-tete.md](../02-sinumerik/orientation-tete.md) | Disponibilité et comportement | Manuel *Cycles*, simulation |
| Rôle de chaque cycle `TC_…` | [cycles-tc-2d.md](decoupe/cycles-tc-2d.md) | Rôle réel, place dans le programme, présence sur une machine laser 5 axes | Doc de programmation TRUMPF |
| `G821` / `G822` | [cycles-tc-2d.md](decoupe/cycles-tc-2d.md) | Rôle totalement inconnu | Doc TRUMPF |
| Famille `TC_TUBE_*` | [cycles-tc-2d.md](decoupe/cycles-tc-2d.md) | Noms exacts, option tube présente ? | Doc TRUMPF |
| Retouches, teach-in, « Shopfloor » | [specificites-5-axes.md](decoupe/specificites-5-axes.md) | Fonctions de programmation à l'atelier | Doc TRUMPF |
| Régulation de hauteur 3D, soudage | [specificites-5-axes.md](decoupe/specificites-5-axes.md) | Comportement et cycles | Doc TRUMPF |
| Transfert des programmes | [specificites-5-axes.md](decoupe/specificites-5-axes.md) | Réseau, USB, gestion TRUMPF, répertoire | Observation sur la machine |
| Équivalences Fanuc marquées ⚠️, option ISO Dialect | [04-comparaison-fanuc.md](../04-comparaison-fanuc.md) | `CTRANS`, longueur d'outil ; option ISO Dialect présente ? (`G74`/`G75` confirmés) | Manuels Siemens, licences |
| Options 05 (OPC UA, Edge, Run My…) | [05-avance](../05-avance/README.md) | Noms commerciaux, licences présentes, accord TRUMPF | Site Siemens, licences de la machine |
| Modes de test sur la machine | [06-securite-bonnes-pratiques.md](../06-securite-bonnes-pratiques.md) | Noms des modes, désactivation du laser pour la marche à vide | Manuel d'utilisation TRUMPF |
| Saut hors d'un `IF` (`GOTOF` / `RET` dans un bloc `IF`) | [exemples](../../exemples/README.md) | Le manuel déconseille de mélanger structures et sauts (§1.12) sans trancher ; les exemples l'évitent | Manuel *Notions complémentaires*, SinuTrain |
| `G2` cercle complet avec cotes en variables | [02 TROU_ROND.SPF](../../exemples/02-grille-trous-parametree/TROU_ROND.SPF) | Accepté tel quel ? | Simulation |
| Programme FAO appelable comme sous-programme | [03 README](../../exemples/03-log-fin-de-piece/README.md) | Peut-on appeler un programme FAO TRUMPF depuis un MPF ? | Essai en simulation |
| Écriture de `$AC_MARKER` / `$AC_PARAM` hors action synchrone | [05 SURV_VITESSE_2D.MPF](../../exemples/05-action-synchrone-puissance/SURV_VITESSE_2D.MPF) | Effet sur le prétraitement, plage libre | Manuel, doc TRUMPF |
| `RET` avec paramètres, chemins `PCALL` | [sous-programmes.md](../02-sinumerik/sous-programmes.md) | Syntaxe détaillée (sections 1.24.2.10 et 1.24.3.8 non encore lues) | Manuel *Notions complémentaires* |
| Effet de `WRITE` sur le prétraitement, numérotation `READ` | [chaines-fichiers.md](../02-sinumerik/chaines-fichiers.md) | Non précisé dans le manuel | Essai en simulation |
| Valeur minimale de `OVR` / `OVRRAP` / `OVRA` | [trajectoire-vitesse.md](../02-sinumerik/trajectoire-vitesse.md) | Borne basse illisible dans l'extraction du manuel (§7.6) | Manuel *Notions de base*, essai |
| Cercle complet en `IC(0)` | [17 TROU_ICI.SPF](../../exemples/17-trous-sur-cercle/TROU_ICI.SPF) | `G2 X=IC(0) Y=IC(0) I0 J=…` accepté tel quel ? | Simulation |
| Activation de `TRAORI` sur la machine | [15 TRAORI_BISEAU_3D.MPF](../../exemples/15-transformation-traori/TRAORI_BISEAU_3D.MPF), [01 CONTOUR_SIMPLE_3D.MPF](../../exemples/01-contour-simple/CONTOUR_SIMPLE_3D.MPF), [deplacements.md](../01-base-iso/deplacements.md) | `TRAORI` explicite ou cycle TRUMPF ? | Lire un programme FAO TRUMPF |
| « Outil » et longueur d'outil sur le laser | [outils-correcteurs.md](../02-sinumerik/outils-correcteurs.md), [plans-cotes-unites.md](../01-base-iso/plans-cotes-unites.md) | Ce qui sert d'outil (buse, point focal) et comment TRUMPF renseigne la longueur | Doc TRUMPF |
| Sens d'inclinaison avec `AROTS` / orientation dans un repère incliné | [18 PLAN_INCLINE_3D.MPF](../../exemples/18-plan-incline/PLAN_INCLINE_3D.MPF), [deplacements.md](../01-base-iso/deplacements.md) | `A3=0 B3=0 C3=1` perpendiculaire à la face inclinée ? | Simulation |
| Sens du dégagement après `TOFRAME` / `AROTS` | [frames-3d.md](../02-sinumerik/frames-3d.md), [plans-cotes-unites.md](../01-base-iso/plans-cotes-unites.md) | `+Z` éloigne-t-il bien l'outil de la pièce ? | Simulation |
| Points fixes `G75` de la machine | [points-fixes.md](../02-sinumerik/points-fixes.md) | Quels points fixes sont définis (MD30600) ? | Doc TRUMPF, IHM |
| `CFC` / `CFTCP` et technologie TRUMPF | [trajectoire-vitesse.md](../02-sinumerik/trajectoire-vitesse.md) | Quel réglage la technologie TRUMPF utilise-t-elle ? | Doc TRUMPF |
| `TOFFL`, `PAROT`, `LEAD`/`TILT` sur la machine | [outils-correcteurs.md](../02-sinumerik/outils-correcteurs.md), [orientation-tete.md](../02-sinumerik/orientation-tete.md) | Utilisés ou utiles sur la machine TRUMPF ? | Doc TRUMPF, programmes FAO |
| Transformation et frames après `M30` / RESET | [fonctions-m.md](../01-base-iso/fonctions-m.md) | Qu'est-ce que la CN garde ou remet à zéro en fin de programme (`TRAORI`, frames programmables) ? | Doc TRUMPF, simulation |
| `FGREF` / `FGROUP` sur le vireur `C1` | [avance-blocs-commentaires.md](../01-base-iso/avance-blocs-commentaires.md) | Découpe-t-on en faisant tourner `C1` ? L'avance passe-t-elle par `FGREF`, par la technologie ou par un cycle tube TRUMPF ? | Doc TRUMPF, programme FAO tube |
| Hauteur de coupe et régulation de hauteur | [01 CONTOUR_SIMPLE_2D.MPF](../../exemples/01-contour-simple/CONTOUR_SIMPLE_2D.MPF), [exemples](../../exemples/README.md) | Comment la régulation de hauteur est activée, et ce qu'elle fait d'un `Z` programmé (remplacé, corrigé, ignoré ?) ; la valeur `HAUT_COUPE` des exemples est arbitraire | Doc TRUMPF, programme FAO, essai à vide |
| Position verticale de la tête | [01 CONTOUR_SIMPLE_2D.MPF](../../exemples/01-contour-simple/CONTOUR_SIMPLE_2D.MPF) | `G0 B0 C0` met-il la tête verticale ? Ou faut-il un cycle TRUMPF ? | IHM (positions affichées), doc TRUMPF |
| Correction de saignée quand la tête penche (biseau) | [01 CONTOUR_SIMPLE_3D.MPF](../../exemples/01-contour-simple/CONTOUR_SIMPLE_3D.MPF), toutes les versions 3D des [exemples](../../exemples/README.md) | `G41`/`G42` quand `B`/`C` changent, tête verticale puis inclinée : utilisable ? Comment la FAO TRUMPF compense-t-elle la saignée d'un biseau ? | Manuel *Notions complémentaires* (§9.5, corrections d'outil 3D `CUT3DC`…), programme FAO biseau |
| Transformation 6 axes avec le vireur `C1` | [CLAUDE.md](../../CLAUDE.md), [exemples](../../exemples/README.md) | Une transformation pilote-t-elle `B`, `C` et `C1` ensemble pendant la coupe, ou `C1` reste-t-il un axe à part ? | Programme FAO tube TRUMPF, doc TRUMPF |
| `C1` tourné dans un bloc complet (`G0 X Y Z B C C1=…`) | [02](../../exemples/02-grille-trous-parametree/GRILLE_TROUS_3D.MPF), [04](../../exemples/04-sous-programme-proc/PLAQUE_OBLONGS_3D.MPF), [17](../../exemples/17-trous-sur-cercle/TROUS_CERCLE_3D.MPF), [20](../../exemples/20-serie-mcall/SERIE_MCALL_3D.MPF), [23](../../exemples/23-repetition-section/REPETITION_3D.MPF) | Les exemples tournent le vireur tête dégagée, dans un bloc qui répète tous les axes : comment la FAO TRUMPF écrit-elle ces blocs ? Et avec une transformation active ([exemple 15](../../exemples/15-transformation-traori/)) ? | Programme FAO tube TRUMPF, simulation |
| `MIRROR` et angles de tête | [19 PIECES_SYMETRIQUES_3D.MPF](../../exemples/19-pieces-symetriques/PIECES_SYMETRIQUES_3D.MPF) | Une symétrie programmable retourne-t-elle aussi les angles `B`/`C` ? (paramètre `SENS_GAUCHE` de l'exemple) | Simulation ; *Description fonctionnelle, transformations* |
| Pivot de la tête, laser allumé | [13](../../exemples/13-deplacements-relatifs/MOTIF_RELATIF_3D.MPF), [15](../../exemples/15-transformation-traori/TRAORI_BISEAU_3D.MPF), [18](../../exemples/18-plan-incline/PLAN_INCLINE_3D.MPF), [19](../../exemples/19-pieces-symetriques/PIECE_L_BIS.SPF) | Effet d'un pivot pointe immobile pendant la coupe (angle surchauffé) ; interprétation de `F` quand seule l'orientation change | Doc TRUMPF (technologie biseau), *Notions de base* §7.1 |
| Orientation dans un bloc `G0` (sous transformation) | [orientation-tete.md](../02-sinumerik/orientation-tete.md) | Le manuel cite `G1`, `G2`, `G3`, `CIP`, `POLY` pour l'orientation (§6.2.3), pas `G0` | *Notions complémentaires* §6.2, simulation |
| `G91` et vecteur d'orientation | [orientation-tete.md](../02-sinumerik/orientation-tete.md) | Sous transformation, `G91` agit-il sur `A3`/`B3`/`C3` ? | Simulation |
| `CT`, coordonnées polaires, `CHF`/`RND`/`RNDM` avec orientation | [arcs-avances.md](../02-sinumerik/arcs-avances.md), [elements-contour.md](../02-sinumerik/elements-contour.md) | Orientation dans un arc `CT`, un bloc `AP=`/`RP=` ou un élément inséré par `CHF`/`RND` | *Notions complémentaires* §6.2, simulation |
| Frames et orientation (`ROT`, `SCALE`, `G53`/`SUPA` sous `TRAORI`) | [origines-frames.md](../02-sinumerik/origines-frames.md) | Effet exact d'une rotation ou d'une échelle sur le vecteur outil ; `G53`/`SUPA` pendant que `TRAORI` est actif | *Description fonctionnelle, transformations*, simulation |
| Sous-programme et transformation active | [sous-programmes.md](../02-sinumerik/sous-programmes.md) | La transformation active est-elle héritée par un sous-programme, et que fait `SAVE` au retour ? | *Notions complémentaires* §1.24, simulation |
| Variables système sous `TRAORI` | [variables-systeme.md](../02-sinumerik/variables-systeme.md), [actions-synchrones.md](../02-sinumerik/actions-synchrones.md) | Que renvoient `$AA_IW[X]` et `$AC_VACTW` en 5 axes : axes ou pointe de l'outil ? | *Manuel de listes*, simulation |
| `REPOS…` et orientation | [interruptions.md](../02-sinumerik/interruptions.md) | Le retour au contour rétablit-il l'orientation programmée ? | *Notions complémentaires*, simulation |
| `ACC` sur les axes rotatifs | [trajectoire-vitesse.md](../02-sinumerik/trajectoire-vitesse.md) | `ACC[B]`, `ACC[C]`, `ACC[C1]` sur la machine (le test 🔧 portait sur les axes linéaires) | Essai à vide |
| `TOFFL`, `PAROT` avec le vireur | [outils-correcteurs.md](../02-sinumerik/outils-correcteurs.md), [frames-3d.md](../02-sinumerik/frames-3d.md) | Point de pivot après `TOFFL` ; intérêt de `PAROT` avec `C1` | Doc TRUMPF, simulation |
| Orientation interpolée le long d'un `CIP` 5 axes | [10 ARC_ESPACE_3D.MPF](../../exemples/10-arc-espace/ARC_ESPACE_3D.MPF) | `ORIVECT` appliqué, ou `ORIWKS`/`ORIMKS` selon MD21104 ? Sens réel de l'inclinaison | Simulation |
| Modulo et sens positif de `C1` | [tube-vireur.md](../02-sinumerik/tube-vireur.md) | `C1` réglé en modulo (0 à 360°, exigé par `ACP`/`ACN`) ? Sens positif de rotation ? | Paramètres machine, essai à vide |
| `C1` : nom de programmation du vireur ? | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | Nom d'axe de canal du vireur, à distinguer des noms d'axes machine (`X1`, `Y1`…) | Écran des axes, programme FAO TRUMPF |
| Hypothèses tube des versions 3D vireur | [exemples 02, 04, 17, 20, 23](../../exemples/README.md) | Tube posé selon X ? `C1` tourne autour de l'axe du tube ? Origine sur l'axe ? | Machine, doc TRUMPF |
| `TRACYL` sur la machine | [orientation-tete.md](../02-sinumerik/orientation-tete.md) | Transformation tube configurée ? Ou cycles `TC_TUBE_*` TRUMPF ? | Doc TRUMPF, licences |
| Régulation de hauteur : `CLC` Siemens ou régulation TRUMPF ? | [regulation-distance.md](../02-sinumerik/regulation-distance.md), exemples 2D et 3D | La machine utilise-t-elle l'option Siemens `CLC` (*Fonctions spéciales* 01/2015, §15) ou une régulation propre à TRUMPF, commandée par les cycles ? Le `Z` programmé sert-il de consigne autour de laquelle la régulation corrige ? | Doc TRUMPF, programme 2D réel |
| `CLC` en 3D avec `B`/`C` programmés directement | [regulation-distance.md](../02-sinumerik/regulation-distance.md) | Sans transformation, la correction suit le plan actif (`Z` en `G17`) : quel effet tête inclinée ? Effet de `CLC_GAIN=0` pendant un pivot | Simulation, doc TRUMPF |
| Splines, `POLY` : options et axes de tête | [splines-polynomes-helice.md](../02-sinumerik/splines-polynomes-helice.md) | Options sous licence présentes ? `B`/`C` dans une spline, `PO()` sur `B`/`C`, `B`/`C` dans une hélice `TURN` | Licences, simulation |
| Zones de travail tête inclinée | [zones-travail.md](../02-sinumerik/zones-travail.md) | Point surveillé par `G25`/`G26` quand `B`/`C` sont programmés directement ; limites déjà réglées par TRUMPF | Simulation, doc TRUMPF |
| Macros constructeur | [macros.md](../02-sinumerik/macros.md) | Macros déjà définies par TRUMPF (à ne pas redéfinir) | Répertoire des définitions de la CN |
| Alarmes utilisateur `SETAL` | [alarmes-messages.md](../02-sinumerik/alarmes-messages.md) | Numéros libres dans 65000-69999, textes configurés, réaction (catégorie) | Interface opérateur, doc TRUMPF |
| `CUT3DC` sur un laser | [correction-saignee.md](../02-sinumerik/correction-saignee.md) | Utile pour la saignée en 5 axes, ou trajectoire déjà compensée par la FAO ? | Programme FAO 5 axes TRUMPF |
| `$P_EP` : définition complète | [variables-systeme.md](../02-sinumerik/variables-systeme.md), [exemple 26](../../exemples/26-correctif-x-c1/) | Repère (pièce ou machine), comportement avec un axe modulo | Manuel de listes Siemens |
| Sortie analogique et puissance laser | [laser-sans-cycles.md](../02-sinumerik/laser-sans-cycles.md) | Sorties `$A_OUTA` utilisées par TRUMPF ; ne pas écrire de sortie sans plan de câblage | Plan de câblage (non disponible) |
| Recherche de bloc sur un laser | [recherche-bloc.md](../02-sinumerik/recherche-bloc.md) | Types disponibles, reprise laser après une recherche | Essai à vide |
| Réglages au RESET | [etat-demarrage-reset.md](../02-sinumerik/etat-demarrage-reset.md) | Contenu de MD20110, MD20112, MD20150, MD20152 et `PROG_EVENT` sur la machine | Écran des paramètres machine (lecture seule) |
| `C1` en axe de positionnement | [tube-vireur.md](../02-sinumerik/tube-vireur.md) | `POS`/`POSA`/`FA` utilisables sur `C1` ? | Simulation |
| Tolérances, précision, profils | [trajectoire-vitesse.md](../02-sinumerik/trajectoire-vitesse.md) | `CTOL`/`OTOL` réglés par TRUMPF, effet de `CPRECON`, `G62`, `JERKLIM`/`VELOLIM` sur `B`/`C` | Simulation |
| Palpeur de mesure | [mesure-palpeur.md](../02-sinumerik/mesure-palpeur.md) | Palpeur disponible sur la machine laser ? Cycles de mesure TRUMPF | Machine |
| Zones de protection | [zones-travail.md](../02-sinumerik/zones-travail.md) | Zones déjà définies par TRUMPF (tête, montages) | Machine |
| Retrait rapide et ESR | [interruptions.md](../02-sinumerik/interruptions.md) | Entrées `SETINT`, sens `ALF` tête inclinée, option ESR et réglages | Machine |
| `ORIRESET`, `PTP` | [orientation-tete.md](../02-sinumerik/orientation-tete.md) | Ordre des axes d'orientation, disponibilité de `PTP` | Simulation |
| `MCALL` et déplacement de `C1` seul | [20 SERIE_MCALL_3D.MPF](../../exemples/20-serie-mcall/SERIE_MCALL_3D.MPF) | Un bloc avec seulement `C1` déclenche-t-il l'appel ? | Simulation |
| Exemples 3D : `B`/`C` programmés directement, format FAO | [01](../01-base-iso/README.md), [02](../02-sinumerik/README.md) (Exemple 3D de chaque fiche), programmes `_3D` des [exemples](../../exemples/README.md) sauf 15 | Angles et cotes = valeurs d'exemple. Rôle exact de `B` et `C` (lequel incline, lequel tourne) ; sans transformation, la buse se déplace quand la tête pivote : comment la FAO TRUMPF écrit-elle ces blocs ? | Programme FAO 5 axes TRUMPF, simulation |
| `B`/`C` dans un arc ou un élément de contour | [deplacements.md](../01-base-iso/deplacements.md), [arcs-avances.md](../02-sinumerik/arcs-avances.md), [elements-contour.md](../02-sinumerik/elements-contour.md) | Dans `G2`/`G3`, `CR=`, `AR=`, `CIP`, `CT`, `AP=`/`RP=`, `ANG=`, `CHF`/`RND`/`RNDM`, les axes de la tête changent-ils comme dans un `G1` ? (le manuel montre un axe linéaire ajouté à un arc, *Notions de base* §9.7) | Simulation |
| Frames et angles `B`/`C` directs | [origines-frames.md](../02-sinumerik/origines-frames.md) | `ROT`, `SCALE`, `MIRROR` agissent-ils sur des angles `B`/`C` programmés ? | Simulation |
| Correction et avance quand la tête pivote | [correction-saignee.md](../02-sinumerik/correction-saignee.md), [trajectoire-vitesse.md](../02-sinumerik/trajectoire-vitesse.md) | `G41`/`G42`, approche en douceur, `CFC`/`CFIN`, `SOFT` pendant un pivot de `B`/`C` | Simulation, programme FAO TRUMPF |
| `TOFRAME` avec `B`/`C` directs | [frames-3d.md](../02-sinumerik/frames-3d.md) | Orientation de l'outil connue de la CN sans transformation active ? Sens du recul | Simulation |
| `$AC_CYCLE_TIME` activé sur la machine ? | [variables-systeme.md](../02-sinumerik/variables-systeme.md) | Valeur non nulle en AUTO ? (sinon utiliser `$AC_ACT_PROG_NET_TIME`) | Lecture en MDA / AUTO |

## Vérifié

| Élément | Fichier | Résultat | Date | Source |
|---|---|---|---|---|
| Règles de nommage des programmes | [structure-programme.md](../00-introduction/structure-programme.md) | 2 premiers caractères = lettres, puis lettres/chiffres/`_`, 31 max ; casse indifférente | 2026-11-29 | *Notions complémentaires* 03/2013, §1.24.1.2 |
| Nombre maximal de fonctions M par bloc | [fonctions-m.md](../01-base-iso/fonctions-m.md) | 5 fonctions M au plus par bloc | 2026-11-29 | *Notions de base* 03/2013, §13.1 |
| Niveaux de saut de bloc | [avance-blocs-commentaires.md](../01-base-iso/avance-blocs-commentaires.md) | 10 niveaux au plus, `/` ou `/0` à `/9`, un par bloc (ex. `/1 N010 …`) | 2026-11-29 | *Notions de base* 03/2013, §2.2.5 |
| `SCALE` avec facteurs différents | [origines-frames.md](../02-sinumerik/origines-frames.md) | Facteurs différents = cercles déformés, à utiliser avec prudence | 2026-11-29 | *Notions de base* 03/2013, §12.6 |
| `ACC` après reset | [trajectoire-vitesse.md](../02-sinumerik/trajectoire-vitesse.md) | `ACC` est une **option** ; plage 1–200 % ; maintien après reset réglé par paramètre machine | 2026-11-29 | *Notions de base* 03/2013, §7.7 |
| Règles de nommage des variables | [variables.md](../02-sinumerik/variables.md) | 31 caractères max, 2 premiers = lettres ou `_` ; ne pas reprendre une adresse CN | 2026-11-29 | *Notions complémentaires* 03/2013, §1.1.4 |
| `MINVAL`/`MAXVAL`/`BOUND`/`ROUNDUP` | [variables.md](../02-sinumerik/variables.md) | Présents dès CNC 4.5 SP2 | 2026-11-29 | *Notions complémentaires* 03/2013, §1.6 et §1.23 |
| Compteur `FOR` réel, profondeur d'imbrication | [structures-controle.md](../02-sinumerik/structures-controle.md) | Compteur `INT` ou `REAL` (arrondi) ; départ < fin obligatoire ; 16 structures imbriquées par niveau | 2026-11-29 | *Notions complémentaires* 03/2013, §1.12, §1.12.3 |
| `EXTERN`, profondeur d'appel, `RET` avec arguments, `PCALL` | [sous-programmes.md](../02-sinumerik/sous-programmes.md) | `EXTERN` obligatoire si le SP est dans la pièce ou `SPF.DIR` ; 16 niveaux (+2 ASUB) ; cycle Siemens = 3 niveaux | 2026-11-29 | *Notions complémentaires* 03/2013, §1.24.1.3, §1.24.3.2 |
| Codes `SPRINT` | [chaines-fichiers.md](../02-sinumerik/chaines-fichiers.md) | `%B %C %D %E %F %G %S %X %P`, largeur/précision ; remplissage par espaces, pas de zéros ; 400 octets max | 2026-11-29 | *Notions complémentaires* 03/2013, §1.9.9 |
| `WRITE` / `READ` : chemins, limites, prétraitement | [chaines-fichiers.md](../02-sinumerik/chaines-fichiers.md) | Sans chemin : répertoire du programme sélectionné ; `_MPF` ajouté ; nom ≤ 32 o, chemin ≤ 128 o ; taille max MD11420 | 2026-11-29 | *Notions complémentaires* 03/2013, §1.18, §1.20 |
| `$AC_CYCLE_TIME` et compteurs de pièces | [variables-systeme.md](../02-sinumerik/variables-systeme.md) | Secondes ; `$AC_CYCLE_TIME` activé par MD27860, AUTO seulement ; `$AC_ACT_PROG_NET_TIME` toujours actif | 2026-11-29 | *Notions complémentaires* 03/2013, §16.8 |
| Répertoire et nom réel du fichier `LOG_PIECES` | [03 LOG_PIECE.SPF](../../exemples/03-log-fin-de-piece/LOG_PIECE.SPF) | Créé dans le répertoire du programme sélectionné, sous le nom `LOG_PIECES_MPF` | 2026-11-29 | *Notions complémentaires* 03/2013, §1.18 |
| Écriture de `$P_PFRAME` pour restaurer un frame | [04 OBLONG.SPF](../../exemples/04-sous-programme-proc/OBLONG.SPF) | Procédé documenté : copier `$P_PFRAME` dans une variable `FRAME`, puis la réaffecter | 2026-11-29 | *Notions complémentaires* 03/2013, §5.1.1, §5.2 |
| `SAVE` et frames | [04 README](../../exemples/04-sous-programme-proc/README.md) | `SAVE` restaure les fonctions G ; effet sur les frames réglé par paramètre machine ; interrompt le contournage | 2026-11-29 | *Notions complémentaires* 03/2013, §1.24.2.4 |
| Titres exacts des manuels Siemens | [sources.md](../../references/sources.md) | *Fundamentals* (Notions de base) et *Job Planning* (Notions complémentaires), édition 03/2013, CNC 4.5 SP2 | 2026-11-29 | PDF Siemens SIOS |
| Option `ACC` présente et fonctionnelle | [trajectoire-vitesse.md](../02-sinumerik/trajectoire-vitesse.md) | 🔧 Testé sur machine : `ACC` fonctionne | 2026-12 | Essai sur machine |
| Correction de vitesse `OVR` | [trajectoire-vitesse.md](../02-sinumerik/trajectoire-vitesse.md) | 🔧 Testé sur machine : `OVR` fonctionne (fiche rédigée, §7.6) | 2026-12 | Essai sur machine |
| `CIP` en `G91` | [arcs-avances.md](../02-sinumerik/arcs-avances.md) | Point intermédiaire et point final relatifs au départ de l'arc | 2026-12 | *Notions de base* 03/2013, §9.6.6 |
| Noms des axes de la machine | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | 🔧 `X`, `Y`, `Z` ; tête `B`, `C` ; vireur `C1` | 2026-12 | Relevé sur machine |
| Présence d'un vireur | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | 🔧 Vireur présent, axe `C1` | 2026-12 | Relevé sur machine |
