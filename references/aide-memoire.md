# Aide-mémoire SINUMERIK

[← Sommaire](../README.md)

Une page pour retrouver vite une syntaxe. Chaque ligne renvoie vers sa fiche
complète : rôle, paramètres, où l'insérer, pièges. Les références `§` renvoient aux
manuels Siemens 03/2013 (voir [sources](sources.md)).

> ⚠️ Rappel : ce sont des **syntaxes**, pas des programmes validés. Sur une machine
> TRUMPF, la technologie, l'allumage du laser et la correction passent par les cycles
> `TC_…` ([fiche](../docs/03-trumpf/decoupe/1-sources-publiques/cycles-tc-2d.md)).

## Structure d'un programme

| Élément | Syntaxe | Fiche |
|---|---|---|
| Programme principal / sous-programme | `NOM.MPF` / `NOM.SPF` (2 lettres en tête, 31 car. max) | [Structure](../docs/00-introduction/structure-programme.md) |
| En-tête type | `G17 G90 G71 G94` puis `G40 G54 G64` | [Base ISO](../docs/01-base-iso/README.md) |
| Commentaire | `; texte` | [Blocs](../docs/01-base-iso/avance-blocs-commentaires.md) |
| Numéro de bloc | `N10 …` | [Blocs](../docs/01-base-iso/avance-blocs-commentaires.md) |
| Saut de bloc | `/N50 …` ou `/1 N50 …` (10 niveaux max) | [Blocs](../docs/01-base-iso/avance-blocs-commentaires.md) |
| Message opérateur | `MSG("texte")` puis `MSG()` | [Blocs](../docs/01-base-iso/avance-blocs-commentaires.md) |
| Arrêt / arrêt facultatif | `M0` / `M1` | [Fonctions M](../docs/01-base-iso/fonctions-m.md) |
| Fin principal / sous-programme | `M30` / `RET` (ou `M17`) | [Fonctions M](../docs/01-base-iso/fonctions-m.md) |

## Déplacements et géométrie

| Élément | Syntaxe | Fiche |
|---|---|---|
| Hauteur (2D) | `G0 Z=HAUT_SECU` avant de se déplacer · `G0 Z=HAUT_COUPE` puis régulation TRUMPF avant d'allumer (valeurs d'exemple) | [Déplacements](../docs/01-base-iso/deplacements.md) |
| Rapide | `G0 X… Y…` | [Déplacements](../docs/01-base-iso/deplacements.md) |
| Droite | `G1 X… Y… F…` | [Déplacements](../docs/01-base-iso/deplacements.md) |
| Arc par centre | `G2/G3 X… Y… I… J…` (I, J relatifs au départ) | [Déplacements](../docs/01-base-iso/deplacements.md) |
| Arc par rayon | `G2/G3 X… Y… CR=±r` (`-` si > 180°, pas de cercle complet) | [Arcs avancés](../docs/02-sinumerik/arcs-avances.md) |
| Arc par angle | `G2/G3 I… J… AR=angle` | [Arcs avancés](../docs/02-sinumerik/arcs-avances.md) |
| Arc par 3 points / tangent | `CIP X… Y… I1=… J1=…` / `CT X… Y…` | [Arcs avancés](../docs/02-sinumerik/arcs-avances.md) |
| Polaire | `G111 X… Y…` puis `G1 AP=… RP=…` | [Arcs avancés](../docs/02-sinumerik/arcs-avances.md) |
| Plan | `G17` (XY) · `G18` (ZX) · `G19` (YZ) | [Plans](../docs/01-base-iso/plans-cotes-unites.md) |
| Absolu / relatif | `G90` / `G91` ; un seul axe, un seul bloc : `X=AC(…)` / `X=IC(…)`, aussi en `G0` (`G0 Z=IC(20)`) | [Cotation](../docs/01-base-iso/plans-cotes-unites.md) |
| Unités | `G71` mm · `G70` pouce (`G710`/`G700` convertissent aussi `F`) | [Unités](../docs/01-base-iso/plans-cotes-unites.md) |
| Chanfrein / arrondi | `G1 X… CHF=…` · `RND=…` · `RNDM=…` puis `RNDM=0` | [Éléments de contour](../docs/02-sinumerik/elements-contour.md) |
| Droite par angle | `G1 X… ANG=…` | [Éléments de contour](../docs/02-sinumerik/elements-contour.md) |

## Origines, frames, correction

| Élément | Syntaxe | Fiche |
|---|---|---|
| Origine réglable | `G54`…`G57`, `G505`…`G599` ; désactiver : `G500` | [Frames](../docs/02-sinumerik/origines-frames.md) |
| Coordonnées machine (1 bloc) | `G53` · `G153` · `SUPA` | [Frames](../docs/02-sinumerik/origines-frames.md) |
| Décalage / rotation | `TRANS X… Y…` · `ATRANS …` · `AROT RPL=…` (chacun seul dans son bloc) | [Frames](../docs/02-sinumerik/origines-frames.md) |
| Échelle / symétrie | `SCALE X… Y…` · `MIRROR X0` | [Frames](../docs/02-sinumerik/origines-frames.md) |
| Tout annuler | `TRANS` (sans argument) | [Frames](../docs/02-sinumerik/origines-frames.md) |
| Sauver / restaurer un frame | `F_SAUVE = $P_PFRAME` … `$P_PFRAME = F_SAUVE` | [Exemple 04](../exemples/04-sous-programme-proc/) |
| Correction de saignée | `G41` (gauche) · `G42` (droite) · `G40` (annule), sur `G0`/`G1` | [Correction](../docs/02-sinumerik/correction-saignee.md) |
| Angles extérieurs | `G450` (arc) · `G451` (intersection) | [Correction](../docs/02-sinumerik/correction-saignee.md) |

## Trajectoire et vitesse

| Élément | Syntaxe | Fiche |
|---|---|---|
| Avance | `G94` puis `F…` (mm/min) | [Avance](../docs/01-base-iso/avance-blocs-commentaires.md) |
| Arrêt précis | `G60` (modal) · `G9` (1 bloc) | [Trajectoire](../docs/02-sinumerik/trajectoire-vitesse.md) |
| Contournage | `G64` · `G641 ADIS=…` · `G642` · `G645` | [Trajectoire](../docs/02-sinumerik/trajectoire-vitesse.md) |
| Temporisation | `G4 F…` (secondes, seul dans son bloc) | [Trajectoire](../docs/02-sinumerik/trajectoire-vitesse.md) |
| Accélération | `ACC[X]=50` … `ACC[X]=100` (option) | [Trajectoire](../docs/02-sinumerik/trajectoire-vitesse.md) |
| Correction de vitesse | `OVR=50` (avance) · `OVRRAP=25` (rapide) … retour à `100` | [Trajectoire](../docs/02-sinumerik/trajectoire-vitesse.md) |
| Avance sur les courbes | `CFC` (contour, défaut) · `CFTCP` (centre outil) · `CFIN` | [Trajectoire](../docs/02-sinumerik/trajectoire-vitesse.md) |
| Point fixe machine | `G75 Z0 FP=1` (sans `TRAORI` ni `G41`/`G42` actifs) | [Points fixes](../docs/02-sinumerik/points-fixes.md) |

## Programmation

| Élément | Syntaxe | Fiche |
|---|---|---|
| Variable | `DEF INT NB=0` · `DEF REAL POS_X` · `DEF STRING[40] TXT` (en tête !) | [Variables](../docs/02-sinumerik/variables.md) |
| Tableau | `DEF REAL TABL[4]` (indices 0 à 3) · `TABL[0]=SET(1,2,3,4)` | [Variables](../docs/02-sinumerik/variables.md) |
| Paramètre R | `R1=10` · `X=R1` | [Variables](../docs/02-sinumerik/variables.md) |
| Condition | `IF … ELSE … ENDIF` | [Contrôle](../docs/02-sinumerik/structures-controle.md) |
| Boucles | `FOR NUM=0 TO 4 … ENDFOR` (départ < fin) · `WHILE … ENDWHILE` · `REPEAT … UNTIL …` | [Contrôle](../docs/02-sinumerik/structures-controle.md) |
| Sauts | `GOTOF ETIQ` · `GOTOB ETIQ` · `ETIQ:` | [Contrôle](../docs/02-sinumerik/structures-controle.md) |
| Branchement | `CASE (R1) OF 1 GOTOF ETIQ_A DEFAULT GOTOF ETIQ_Z` | [Contrôle](../docs/02-sinumerik/structures-controle.md) |
| Sous-programme à paramètres | `PROC NOM(REAL LONG, INT NB) SAVE` · appel `NOM(1.5, 3)` | [Sous-programmes](../docs/02-sinumerik/sous-programmes.md) |
| Déclaration côté appelant | `EXTERN NOM(REAL, INT)` | [Sous-programmes](../docs/02-sinumerik/sous-programmes.md) |
| Répétition / appel modal | `NOM P3` · `MCALL NOM` … `MCALL` | [Sous-programmes](../docs/02-sinumerik/sous-programmes.md) |
| Répéter une section | `DEBUT:` … `REPEAT DEBUT P=3` | [Contrôle](../docs/02-sinumerik/structures-controle.md) |

## Chaînes, fichiers, système

| Élément | Syntaxe | Fiche |
|---|---|---|
| Concaténer / formater | `"N=" << NB` · `SPRINT("%D;%.1F", NB, VAL)` | [Chaînes](../docs/02-sinumerik/chaines-fichiers.md) |
| Sous-chaîne | `SUBSTR(TXT, 0, 3)` (index à partir de 0) | [Chaînes](../docs/02-sinumerik/chaines-fichiers.md) |
| Écrire / lire un fichier | `WRITE(ERR, "FICHIER", LIGNE)` · `READ(ERR, "FICHIER", 1, 1, TAB)` | [Fichiers](../docs/02-sinumerik/chaines-fichiers.md) |
| Tester / supprimer | `ISFILE("FICHIER")` · `DELETE(ERR, "FICHIER")` | [Fichiers](../docs/02-sinumerik/chaines-fichiers.md) |
| Arrêt du prétraitement | `STOPRE` (**jamais en plein contour**) | [Variables système](../docs/02-sinumerik/variables-systeme.md) |
| Position réelle | `$AA_IM[X]` (machine) · `$AA_IW[X]` (pièce) | [Variables système](../docs/02-sinumerik/variables-systeme.md) |
| Date / heure | `$A_YEAR` `$A_MONTH` `$A_DAY` `$A_HOUR` `$A_MINUTE` `$A_SECOND` | [Variables système](../docs/02-sinumerik/variables-systeme.md) |
| Temps du programme | `$AC_ACT_PROG_NET_TIME` (s, toujours actif) | [Variables système](../docs/02-sinumerik/variables-systeme.md) |
| Action synchrone | `ID=1 WHENEVER cond DO action` … `CANCEL(1)` | [Actions synchrones](../docs/02-sinumerik/actions-synchrones.md) |
| 5 axes | `TRAORI` … `G1 X… A3=… B3=… C3=…` … `TRAFOOF` (option) | [Orientation de la tête](../docs/02-sinumerik/orientation-tete.md) |
| Biseau (3D) | lignes complètes comme la FAO : `G1 X… Y… Z… B30.000 C90.000` (`B` inclinaison, `C` direction : convention ⚠️) ; pivot à l'angle : bloc où seul `C` change | [Exemple 01](../exemples/01-contour-simple/) |
| Outil | `T1 D1` (longueur active dès `D`) · `D0` | [Outils](../docs/02-sinumerik/outils-correcteurs.md) |
| Plan incliné | `TRANS X… Y… Z…` puis `AROTS X… Y…` · `TOFRAME` (repère sur l'outil) | [Frames 3D](../docs/02-sinumerik/frames-3d.md) |
| Vireur `C1` (tube) | dégager `G0 Z=…`, puis `C1=DC(angle)` ou `C1=IC(90)`, puis découper | [Orientation de la tête](../docs/02-sinumerik/orientation-tete.md), [exemple 17](../exemples/17-trous-sur-cercle/) |
| Orientation | `ORIWKS` · `ORIVECT` · `ORIPATH LEAD=… TILT=…` · `ORISON` | [Orientation de la tête](../docs/02-sinumerik/orientation-tete.md) |

## Les 5 réflexes de sécurité

1. États initiaux **explicites** en tête : `G17 G90 G71 G94 G40`, puis l'origine.
2. Toujours revenir en `G90` après un `G91`, et annuler `TRANS`, `RNDM` et `MCALL`.
   Monter en `Z` avant tout déplacement ; en 5 axes, `TRAFOOF` avant `M30`.
3. `STOPRE` et lectures `$A…` : **hors contour** uniquement.
4. Noms de variables : deux lettres en tête, jamais `I`, `J`, `R`, `X0`…
5. Simulation, puis marche à vide, avant toute première pièce
   ([sécurité](../docs/06-securite-bonnes-pratiques.md)).
