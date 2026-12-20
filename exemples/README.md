# Exemples de programmes

[← Sommaire](../README.md)

> ⚠️ **AVERTISSEMENT** : tous ces programmes sont des exemples pédagogiques **non
> testés sur machine**. À valider en simulation, puis à vide (laser éteint, avance
> réduite), par une personne habilitée, avant tout usage réel.

**Le plus concret** : l'[exemple 26](26-correctif-x-c1/) corrige la cote `X` d'un tube selon
l'angle du vireur `C1`. C'est la seule technique testée sur machine (🔧) ; les programmes
publiés, eux, ne le sont pas.

Chaque dossier contient des fichiers **`.MPF`** (programme principal) et/ou **`.SPF`**
(sous-programme) en syntaxe SINUMERIK, plus un `README` qui explique le but,
l'insertion dans un programme, les risques et le statut ✅/⚠️ des instructions.

**Versions** : *tôle à plat* = 2D (`X`, `Y`, `Z`, tête verticale) ; *tête qui pivote en coupant* = 3D, 5 axes simultanés ; *tête qui pivote, tube qui tourne* = 3D, 6 axes avec le vireur `C1`. Programmes : `…_2D.MPF` et `…_3D.MPF`.

> **Limites actuelles** : aucun programme n'est testé en simulation ni sur machine. Les tubes
> sont **indexés** (`C1` tourné tête dégagée, entre deux découpes) : aucun exemple ne fait
> tourner `C1` pendant la coupe (6 axes), car la configuration TRUMPF de cette
> transformation n'est pas connue (⚠️).

| # | Exemple | Version 2D | Version 3D | Fichiers | Notions |
|---|---|---|---|---|---|
| 01 | [Contour simple](01-contour-simple/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | `CONTOUR_SIMPLE_2D.MPF`, `CONTOUR_SIMPLE_3D.MPF` | ordre d'un programme, hauteur `Z`, `G41`/`G42`, `RND` ; biseau : `X Y Z B C` dans chaque bloc, `C` qui tourne |
| 02 | [Grille de trous paramétrée](02-grille-trous-parametree/) | ✅ tôle à plat | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | `GRILLE_TROUS_2D.MPF`, `TROU_ROND.SPF`, `GRILLE_TROUS_3D.MPF`, `TROU_TUBE.SPF` | `DEF`, contrôle des paramètres, double `FOR`, `PROC` ; 3D : trou calculé sur tube (`TROU_TUBE`) |
| 03 | [Log de fin de pièce](03-log-fin-de-piece/) | ✅ tôle à plat | — (non géométrique) | `MAIN_2D.MPF`, `LOG_PIECE.SPF` | `STOPRE`, date/heure, `WRITE`, `ISFILE`, `SPRINT` |
| 04 | [Sous-programme PROC](04-sous-programme-proc/) | ✅ tôle à plat | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | `PLAQUE_OBLONGS_2D.MPF`, `OBLONG.SPF`, `PLAQUE_OBLONGS_3D.MPF`, `OBLONG_TUBE.SPF` | `PROC` à paramètres, `ATRANS`/`AROT` ; 3D : oblong calculé sur tube (`OBLONG_TUBE`) |
| 05 | [Action synchrone](05-action-synchrone-puissance/) | ✅ tôle à plat | — (non géométrique) | `SURV_VITESSE_2D.MPF` | `WHENEVER … DO`, `$AC_VACTW`, `CANCEL` |
| 06 | [Lot de pièces](06-lot-de-pieces/) | ✅ tôle à plat | — (non géométrique) | `LOT_PIECES_2D.MPF` | boucle `FOR` sur le lot, `MOD`, arrêt de contrôle `M0`, limite de `GOTOS` |
| 07 | [Contrôles avant usinage](07-controles-avant-usinage/) | ✅ tôle à plat | — (non géométrique) | `CONTROLES_2D.MPF` | `$P_UIFRNUM`, `SETAL`, `ISVAR`, drapeau `OK` sans saut |
| 08 | [Paramètres lus dans un fichier](08-parametres-fichier/) | ✅ tôle à plat | — (non géométrique) | `RECETTE_2D.MPF` | `ISFILE`, `READ`, `ISNUMBER`/`NUMBER`, contrôles imbriqués |
| 09 | [Choix de variante](09-choix-variante/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | `VARIANTE_2D.MPF`, `VARIANTE_3D.MPF` | `CASE … OF … DEFAULT`, étiquettes, découpe commune |
| 10 | [Arc dans l'espace](10-arc-espace/) | — | ✅ tête qui pivote en coupant (`ARC_ESPACE_3D`) | `ARC_ESPACE_3D.MPF` | `CIP`, la tête pivote pendant l'arc (5 axes simultanés) |
| 11 | [Contour calculé](11-contour-calcule/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | `ELLIPSE_2D.MPF`, `ELLIPSE_3D.MPF` | ellipse par `COS`/`SIN` ; 3D : `X Y Z B C` calculés à chaque point |
| 12 | [Splines et hélice](12-splines-helice/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `SPLINES_2D.MPF`, `SPLINES_3D.MPF` | `CSPLINE`, `POLY` ; 3D : `BSPLINE` avec `B` qui varie, hélice `TURN` |
| 13 | [Déplacements relatifs](13-deplacements-relatifs/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | `MOTIF_RELATIF_2D.MPF`, `MOTIF_RELATIF_3D.MPF` | `X=IC(…)`, motif répété ; 3D : `IC()` sur les cotes, angles `B`/`C` en absolu, pivot aux angles |
| 14 | [Vitesse programmée](14-vitesse-programmee/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `VITESSE_2D.MPF`, `VITESSE_3D.MPF` | `OVR`, `ACC`, `JERKLIM`/`VELOLIM` ; 3D : pivots adoucis |
| 15 | [Transformation TRAORI (biseau)](15-transformation-traori/) | — | ✅ tête qui pivote en coupant | `TRAORI_BISEAU_3D.MPF` | **seul exemple avec `TRAORI`** : pointe et orientation `A3`/`B3`/`C3`, tête qui s'incline en coupant |
| 16 | [Relevé de données en temps réel](16-releve-temps-reel/) | ✅ tôle à plat | — (mesure, non géométrique) | `RELEVE_2D.MPF` | `$AC_TIMER`, `$AC_MARKER`, `$AC_PARAM`, bilan après `STOPRE` |
| 17 | [Trous sur un cercle](17-trous-sur-cercle/) | ✅ tôle à plat | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | `TROUS_CERCLE_2D.MPF`, `TROU_ICI.SPF`, `TROUS_CERCLE_3D.MPF`, `TROU_TUBE.SPF` | coordonnées polaires `G111`, `AP=`, `RP=` ; 3D : trous autour d'un tube |
| 18 | [Plan incliné](18-plan-incline/) | — | ✅ tête qui pivote en coupant, sur face inclinée (biseau) | `PLAN_INCLINE_3D.MPF` | repère incliné `AROTS` + biseau 5 axes |
| 19 | [Pièces symétriques](19-pieces-symetriques/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | `PIECES_SYMETRIQUES_2D.MPF`, `PIECE_L.SPF`, `PIECES_SYMETRIQUES_3D.MPF`, `PIECE_L_BIS.SPF` | `AMIRROR` ; 3D : biseau et symétrie (⚠️ angles de tête) |
| 20 | [Série avec `MCALL`](20-serie-mcall/) | ✅ tôle à plat | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | `SERIE_MCALL_2D.MPF`, `TROU_ICI.SPF`, `SERIE_MCALL_3D.MPF`, `TROU_TUBE.SPF` | appel modal ; 3D : `MCALL` d'un trou sur tube |
| 21 | [Imbrication simple](21-imbrication/) | ✅ tôle à plat | ✅ tête qui pivote en coupant (biseau) | `IMBRICATION_2D.MPF`, `IMBRICATION_3D.MPF` | `TRANS` + `AROT RPL=` par pièce, tableaux `SET` |
| 22 | [Sortie de zone interdite](22-zone-interdite/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `ZONE_TRAVAIL_2D.MPF`, `ZONE_TRAVAIL_3D.MPF` | `G25`/`G26`, `WALIMON` |
| 23 | [Répétition de section](23-repetition-section/) | ✅ tôle à plat | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | `REPETITION_2D.MPF`, `REPETITION_3D.MPF` | `REPEAT` ; 3D : `CIP` autour du tube, `C1=IC(90)` |
| 24 | [Macros](24-macros/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `MACROS_2D.MPF`, `MACROS_3D.MPF` | `DEFINE … AS` : mots nommés, valeur calculée |
| 25 | [Laser sans cycles constructeur](25-laser-sans-cycles/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `SORTIE_VITESSE_2D.MPF`, `SORTIE_VITESSE_3D.MPF` | principe `FCTDEF` + `SYNFCT` (sortie selon la vitesse), sans piloter la puissance réelle |
| 26 | [Correctif X selon `C1`](26-correctif-x-c1/) | ✅ tube indexé, tête verticale | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | `CORRECTIF_X_C1_2D.MPF`, `CORRECTIF_X_C1_3D.MPF` | macro calculée `DEFINE`, `$P_EP[C1]`, correctif en cosinus |
| 27 | [Zones de protection](27-zones-protection/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `ZONES_PROTECTION_2D.MPF`, `ZONES_PROTECTION_3D.MPF` | `CPROTDEF` … `EXECUTE`, `CPROT` |
| 28 | [Mesure par palpeur](28-mesure-palpeur/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `MESURE_2D.MPF`, `MESURE_3D.MPF` | 3 mesures `MEAS`, `$AA_MW`, `$AC_MEA` ; angle et coin calculés, `TRANS` + `AROT` |
| 29 | [Tube : `C1` en axe de positionnement](29-tube-c1-positionnement/) | ✅ tube indexé, tête verticale | ✅ tête qui pivote en coupant, sur tube (`C1` indexé) | `TUBE_POSA_2D.MPF`, `TUBE_POSA_3D.MPF` | `POSA[C1]=ACP(…)`, `WAITP`, `FINEA`, `FA` |
| 30 | [Tolérances en 5 axes](30-tolerances-5-axes/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `TOLERANCES_2D.MPF`, `TOLERANCES_3D.MPF` | petits blocs, `G642 COMPCAD`, `CTOL`/`OTOL`, `FIFOCTRL`, `STOLF` |
| 31 | [Dégagement rapide sur interruption](31-degagement-interruption/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `INTERRUPTION_2D.MPF`, `INTERRUPTION_3D.MPF`, `ARRET_PROPRE.SPF` | `SETINT … LIFTFAST`, routine en `Z=IC(…)`, `CLRINT` |
| 32 | [Tôle posée de travers](32-tole-de-travers/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `TOLE_TRAVERS_2D.MPF`, `TOLE_TRAVERS_3D.MPF` | `ATAN2`, `ATRANS` + `AROT RPL=` |
| 33 | [Coins : arrêt précis ou contournage](33-coins-precis-contournage/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `COINS_2D.MPF`, `COINS_3D.MPF` | `G60` contre `G641 ADIS=`, `STOLF` + `G9` |
| 34 | [Programme prêt pour la reprise](34-programme-reprise/) | ✅ tôle à plat | ✅ tête qui pivote en coupant | `REPRISE_2D.MPF`, `REPRISE_3D.MPF` | état complet par contour, `IPTRLOCK`, `DELAYFSTON` |

## Conventions communes

- **Lignes `; >>> TRUMPF : …`** : emplacement d'un cycle TRUMPF (technologie,
  allumage, extinction…). Elles sont **volontairement non écrites**, car leurs
  paramètres dépendent de la machine. Les compléter avec **votre** documentation
  TRUMPF. On les retrouve toutes en cherchant `>>> TRUMPF`.
- **Pas d'accents** dans les fichiers CN (encodage).
- **Positions de dégagement arbitraires** (`G0 X-20 Y80`…) : à adapter à la machine.
- **Hauteur `Z` toujours pilotée** : monter à une hauteur de sécurité avant de se
  déplacer, descendre à la hauteur de coupe au-dessus du point de perçage, remonter
  après chaque contour. Origine `Z0` sur le dessus de la tôle.
- **Valeurs d'exemple** : les hauteurs (`HAUT_COUPE`, `HAUT_SECU`), la position
  verticale de la tête (`B0 C0`) ou un angle de biseau sont déclarés en `DEF` en tête
  de programme et marqués `VALEUR D'EXEMPLE`. Ils montrent **où** agir, pas la bonne
  valeur. La hauteur de coupe est aussi suivie d'une ligne
  `; >>> TRUMPF : regulation de hauteur` : sur la machine, c'est la régulation qui la
  fixe (⚠️).
- Les sous-programmes sont appelés **par leur nom**. Il faut les copier dans le même
  répertoire que le programme principal, ou dans `SPF.DIR`.
- **Noms des programmes** : chaque programme principal se termine par `_2D` ou `_3D`
  (`NOM_2D.MPF`, `NOM_3D.MPF`), dans le même dossier. Les sous-programmes (`.SPF`)
  gardent leur nom, car ils servent aux deux versions.
- **Format des lignes** (vaut pour ces exemples, voir
  [diagonale et tête inclinée](../docs/06-securite-bonnes-pratiques.md#2-les-pièges-les-plus-dangereux)) : en 2D comme en 3D, chaque bloc de déplacement donne tous
  les axes (`X Y Z` en 2D), comme un programme FAO ; une ligne = un mouvement (jamais
  de montée ou de descente combinée à un déplacement en `X`/`Y`) ; le premier mouvement
  monte sur place avec `Z` seul : juste après `G54` ou `TRANS`, `X=IC(0)` pourrait parcourir
  aussi le décalage ([pourquoi](../docs/01-base-iso/plans-cotes-unites.md#g90--g91--ac--ic--cotation-absolue--relative)).
- **Versions 3D = 5 axes simultanés** : la tête (`B`, `C`) **pivote pendant la
  coupe**. Les programmes `_3D` sont écrits **comme un programme FAO** : chaque bloc de
  déplacement donne `X Y Z B C` (et `C1` quand le tube tourne), approche et dégagement
  compris (sauf la première montée et la mise droite de la tête sur place). `F` est écrit une fois (modal) : sur la
  machine, l'avance vient de la technologie TRUMPF. Convention supposée : `B` =
  inclinaison de la tête, `C` = direction vers laquelle elle penche (⚠️ à vérifier). Les
  cotes sont celles du contour : sur la machine, la FAO calcule les cotes qui vont avec
  chaque angle. **Seul l'exemple 15** utilise la transformation `TRAORI`. Avec le vireur `C1` qui tourne en même temps, on parle de 6 axes (⚠️ dépend de
  la configuration TRUMPF). Axes de la machine de référence :
  [cinématique](../docs/00-introduction/machine-laser-5-axes.md).
  - Ne sont **pas** des versions 3D : le 3+2 seul (tête inclinée fixe sur une face
    inclinée) et le tube par indexation seul (tête verticale, `C1` tourné entre deux
    découpes). Ces techniques servent d'**étape** dans certains exemples (repère
    incliné de l'exemple 18, indexation de `C1` sur les tubes), mais la coupe elle-même
    se fait toujours tête qui pivote.
  - **Deux familles de versions 3D** : le **biseau** (par exemple 01, 11, 13, 18, 19 : la tête
    reste inclinée par rapport au contour et pivote dans les angles ou en continu) et le
    **tube** (par exemple 02, 04, 17, 20, 23, 26, 29 : la tête reste perpendiculaire à la surface courbe ;
    sous-programmes `TROU_TUBE.SPF`, `OBLONG_TUBE.SPF`).
  - **Pas de `G41`/`G42` en 3D** (sauf le trou droit de l'exemple 01) : la correction de
    saignée avec une tête inclinée n'est pas établie (⚠️).
- **Mise au point 3D** : les versions 3D ralentissent les rapides (`OVRRAP=25`, sauf l'exemple 26) ; à
  remettre à 100 % une fois le programme validé.

## Voir aussi

- [Index de la documentation](../docs/README.md) · [parcours 5 axes](../docs/parcours-5-axes.md) · [aide-mémoire](../references/aide-memoire.md)

## Tester sans machine

La syntaxe Siemens (variables, boucles, `PROC`, fichiers) peut être testée dans
**SinuTrain** (voir [Run MyVirtual Machine](../docs/05-avance/run-myvirtual-machine.md)),
**sans les lignes TRUMPF**, qui sont de toute façon en commentaire.
