# À vérifier sur machine

Liste vivante de tout ce qui, dans ce dépôt, porte le statut ⚠️ : instruction,
paramètre, comportement ou disponibilité qui n'a **pas** pu être confirmé dans une
documentation officielle, ou qui dépend de la configuration propre à une machine
(options sous licence, version logicielle, paramétrage constructeur).

Chaque fiche marquée ⚠️ ailleurs dans `docs/` ou `exemples/` **doit** avoir une ligne ici.

## Comment vérifier

1. Chercher l'instruction dans la documentation livrée avec la machine
   (manuels Siemens et Trumpf, aide en ligne de la commande).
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
| Axes rotatifs de la tête | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | Noms exacts (B, C ?) et courses | Fiche technique, écran de position des axes |
| Axes additionnels / options | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | Plateau tournant, axe rotatif tubes, palettes… installés ? | Fiche de configuration de la machine |
| Source laser | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | Type (TruDisk / TruFiber) et puissance | Plaque signalétique de la source, fiche technique |
| Courses X / Y / Z | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | Valeurs réelles | Fiche technique |
| Versions logicielles | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | Version SINUMERIK et de la FAO TRUMPF | Écran de diagnostic / informations de version |
| Teach-in et retouches sur la machine | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | Fonctions de programmation disponibles sur la commande | Manuel d'utilisation TRUMPF |
| Classe laser de la machine complète | [machine-laser-5-axes.md](../00-introduction/machine-laser-5-axes.md) | Classe de la machine fermée | Étiquetage et manuel de sécurité |
| Format de transfert `%_N_…` / `;$PATH=` | [structure-programme.md](../00-introduction/structure-programme.md) | Format accepté selon le mode de transfert | Exporter un programme depuis la machine et l'ouvrir |
| Origines dans les programmes FAO | [structure-programme.md](../00-introduction/structure-programme.md) | Comment la FAO TRUMPF gère origines et frames | Lire un programme généré (sans le publier) |
| Interpolation du rapide (`RTLION`/`RTLIOF`) | [deplacements.md](../01-base-iso/deplacements.md) | Comportement par défaut (le manuel décrit `RTLION`/`RTLIOF`, §9.4, sans donner le défaut) | Simulation d'un `G0` en diagonale |
| `F` programmé et technologie TRUMPF | [deplacements.md](../01-base-iso/deplacements.md), [avance-blocs-commentaires.md](../01-base-iso/avance-blocs-commentaires.md) | Le `F` du programme est-il utilisé, remplacé ou plafonné par la technologie ? | Doc TRUMPF des cycles de technologie, essai à vide |
| Unité de base de la machine | [plans-cotes-unites.md](../01-base-iso/plans-cotes-unites.md) | mm (attendu) ? | Écran des réglages, documentation machine |
| Laser / gaz pendant `M0` / `M1` | [fonctions-m.md](../01-base-iso/fonctions-m.md) | Que fait l'automate TRUMPF pendant un arrêt programmé ? | Doc TRUMPF, essai à vide |
| Actions TRUMPF sur `M2`/`M30` | [fonctions-m.md](../01-base-iso/fonctions-m.md) | Actions automate associées à la fin de programme | Doc TRUMPF |
| `CIP` en `G91` | [arcs-avances.md](../02-sinumerik/arcs-avances.md) | Interprétation du point intermédiaire en relatif | Manuel *Notions de base*, simulation |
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
| Activation 5 axes chez TRUMPF | [5-axes.md](../02-sinumerik/5-axes.md) | `TRAORI` explicite ou cycle TRUMPF ? Réglage `ORIWKS`/`ORIMKS` | Lire un programme FAO TRUMPF |
| `CYCLE800`, `FGROUP` sous `TRAORI` | [5-axes.md](../02-sinumerik/5-axes.md) | Disponibilité et comportement | Manuel *Cycles*, simulation |
| Rôle de chaque cycle `TC_…` | [cycles-tc-2d.md](cycles-tc-2d.md) | Rôle réel, place dans le programme, présence sur une machine laser 5 axes | Doc de programmation TRUMPF |
| `G821` / `G822` | [cycles-tc-2d.md](cycles-tc-2d.md) | Rôle totalement inconnu | Doc TRUMPF |
| Famille `TC_TUBE_*` | [cycles-tc-2d.md](cycles-tc-2d.md) | Noms exacts, option tube présente ? | Doc TRUMPF |
| Retouches, teach-in, « Shopfloor » | [specificites-5-axes.md](specificites-5-axes.md) | Fonctions de programmation à l'atelier | Doc TRUMPF |
| Régulation de hauteur 3D, soudage | [specificites-5-axes.md](specificites-5-axes.md) | Comportement et cycles | Doc TRUMPF |
| Transfert des programmes | [specificites-5-axes.md](specificites-5-axes.md) | Réseau, USB, gestion TRUMPF, répertoire | Observation sur la machine |
| Équivalences Fanuc marquées ⚠️, option ISO Dialect | [04-comparaison-fanuc.md](../04-comparaison-fanuc.md) | `CTRANS`, longueur d'outil ; option ISO Dialect présente ? (`G74`/`G75` confirmés) | Manuels Siemens, licences |
| Options 05 (OPC UA, Edge, Run My…) | [05-avance](../05-avance/README.md) | Noms commerciaux, licences présentes, accord TRUMPF | Site Siemens, licences de la machine |
| Modes de test sur la machine | [06-securite-bonnes-pratiques.md](../06-securite-bonnes-pratiques.md) | Noms des modes, désactivation du laser pour la marche à vide | Manuel d'utilisation TRUMPF |
| Saut hors d'un `IF` (`GOTOF` / `RET` dans un bloc `IF`) | [exemples](../../exemples/README.md) | Le manuel déconseille de mélanger structures et sauts (§1.12) sans trancher ; les exemples l'évitent | Manuel *Notions complémentaires*, SinuTrain |
| `G2` cercle complet avec cotes en variables | [02 TROU_ROND.SPF](../../exemples/02-grille-trous-parametree/TROU_ROND.SPF) | Accepté tel quel ? | Simulation |
| Programme FAO appelable comme sous-programme | [03 README](../../exemples/03-log-fin-de-piece/README.md) | Peut-on appeler un programme FAO TRUMPF depuis un MPF ? | Essai en simulation |
| Écriture de `$AC_MARKER` / `$AC_PARAM` hors action synchrone | [05 SURV_VITESSE.MPF](../../exemples/05-action-synchrone-puissance/SURV_VITESSE.MPF) | Effet sur le prétraitement, plage libre | Manuel, doc TRUMPF |
| `RET` avec paramètres, chemins `PCALL` | [sous-programmes.md](../02-sinumerik/sous-programmes.md) | Syntaxe détaillée (sections 1.24.2.10 et 1.24.3.8 non encore lues) | Manuel *Notions complémentaires* |
| Effet de `WRITE` sur le prétraitement, numérotation `READ` | [chaines-fichiers.md](../02-sinumerik/chaines-fichiers.md) | Non précisé dans le manuel | Essai en simulation |
| `$AC_CYCLE_TIME` activé sur la machine ? | [variables-systeme.md](../02-sinumerik/variables-systeme.md) | Valeur non nulle en AUTO ? (sinon utiliser `$AC_ACT_PROG_NET_TIME`) | Lecture en MDA / AUTO |
| Option `ACC` présente ? | [trajectoire-vitesse.md](../02-sinumerik/trajectoire-vitesse.md) | `ACC` est une option sous licence | Licences de la machine |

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
