# Glossaire

[← Sommaire](../README.md)

Termes classés par ordre alphabétique. Complété au fur et à mesure de la rédaction.

| Terme | Définition | Voir |
|---|---|---|
| **2D (dans ce dépôt)** | Découpe de tôle à plat, tête verticale, `X` `Y` **et `Z`** pilotés | [Machine 5 axes](../docs/00-introduction/machine-laser-5-axes.md#2d-et-3d-dans-ce-dépôt) |
| **3+2 axes** | Usinage dans un plan incliné fixe : on oriente l'outil, puis on travaille en 2D/3 axes dans ce plan. Ce n'est **pas** une version 3D au sens du dépôt | [Frames 3D](../docs/02-sinumerik/frames-3d.md) |
| **3D (dans ce dépôt)** | 5 axes simultanés : la tête pivote pendant la coupe ; 6 axes avec le vireur `C1` | [Machine 5 axes](../docs/00-introduction/machine-laser-5-axes.md#2d-et-3d-dans-ce-dépôt) |
| **Action synchrone** | Règle « si condition alors action » évaluée à chaque cycle d'interpolation | [Actions synchrones](../docs/02-sinumerik/actions-synchrones.md) |
| **Adresse** | Lettre ou mot-clé d'un mot CN (`X`, `F`, `G`…), suivi d'une valeur ; avec une extension numérique (`C1`), le `=` est obligatoire ([Adresses](../docs/01-base-iso/adresses-fonctions-h.md)) | [Structure](../docs/00-introduction/structure-programme.md) |
| **Angle solide** | Angle entre un plan incliné et un plan principal du repère, utilisé par `ROTS` | [Frames 3D](../docs/02-sinumerik/frames-3d.md) |
| **Arrêt précis** | Mode où les axes s'arrêtent en fin de bloc (`G60`, `G9`) | [Trajectoire](../docs/02-sinumerik/trajectoire-vitesse.md) |
| **ASUP** | Sous-programme asynchrone lancé par une interruption | [Interruptions](../docs/02-sinumerik/interruptions.md) |
| **Avance (F)** | Vitesse de déplacement le long de la trajectoire | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **Avance d'essai (DRY)** | Option de déroulement qui remplace les avances programmées par une avance d'essai ; jamais pour usiner | [SINUMERIK Operate](../docs/05-avance/sinumerik-operate.md) |
| **Axe** | Degré de liberté piloté par la CN, linéaire (X, Y, Z) ou rotatif (A, B, C) | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **Axe modulo** | Axe rotatif sans fin, dont les positions sont ramenées dans la plage 0–360° (réglage constructeur) ; nécessaire pour `ACP` / `ACN` | [Tube et vireur](../docs/02-sinumerik/tube-vireur.md#axe-rotatif-sans-fin--modulo-360) |
| **BAG** | Groupe à mode de fonctionnement commun : ensemble de canaux qui changent de mode ensemble | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **Biseau** | Coupe avec la tête inclinée par rapport à la surface : le bord découpé n'est pas perpendiculaire à la tôle | [Exemple 01](../exemples/01-contour-simple/) |
| **Bloc** | Ligne d'un programme CN, composée de mots | [Structure](../docs/00-introduction/structure-programme.md) |
| **Canal** | Unité de la CN qui exécute un programme avec ses axes | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **Capillaire de vapeur (*keyhole*)** | En soudage profond, trou étroit rempli de vapeur métallique, entouré de métal fondu, qui avance avec le faisceau | [Soudage](../docs/03-trumpf/soudage/1-sources-publiques/procedes-soudage.md) |
| **Capteur capacitif** | Capteur de hauteur : la buse et la tôle forment un condensateur dont la capacité dépend de la distance | [Régulation de hauteur](../docs/03-trumpf/decoupe/1-sources-publiques/regulation-hauteur.md) |
| **CN / CNC** | Commande numérique (*Computerized Numerical Control*) | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **Consigne (position de)** | Position calculée par la CN pour un axe (`$AA_IM`), à distinguer de la position réelle mesurée par le codeur (`$VA_IM`) | [Variables système](../docs/02-sinumerik/variables-systeme.md) |
| **Contournage continu** | Enchaînement des blocs sans arrêt, avec anticipation (`G64`…) | [Trajectoire](../docs/02-sinumerik/trajectoire-vitesse.md) |
| **Cotation absolue / relative** | `G90` : cotes par rapport à l'origine ; `G91` : par rapport à la position précédente | [Cotation](../docs/01-base-iso/plans-cotes-unites.md) |
| **Coupe par fusion** | Découpe laser au gaz inerte (azote, argon) : bord sans oxyde | [Procédés et gaz](../docs/03-trumpf/decoupe/1-sources-publiques/procedes-et-gaz.md) |
| **Critère de fin de mouvement** | Condition qui dit quand le mouvement d'un axe seul est terminé (`FINEA`, `COARSEA`, `IPOENDA`) | [Tube et vireur](../docs/02-sinumerik/tube-vireur.md) |
| **Cycle compilé** | Fonction compilée chargée dans le noyau CN (Run MyCC) | [Run MyCC](../docs/05-avance/run-mycc.md) |
| **Cycle d'interpolation (IPO)** | Période de base du calcul temps réel des positions (quelques ms) | [Actions synchrones](../docs/02-sinumerik/actions-synchrones.md) |
| **Cycle TC_** | Cycle constructeur TRUMPF (allumage laser, technologie, tôle…) | [Cycles TC_](../docs/03-trumpf/decoupe/1-sources-publiques/cycles-tc-2d.md) |
| **Défense en profondeur** | Démarche de cybersécurité : protéger à tous les niveaux à la fois (installation, réseaux, intégrité du système), selon la CEI 62443 | [Cybersécurité](../docs/05-avance/cybersecurite.md) |
| **DIN 66025** | Norme allemande du langage de programmation CN, équivalente à l'ISO 6983 | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **Doc machine** | Documentation TRUMPF livrée avec la machine, confidentielle ; partie 2 de chaque procédé, à remplir dans `prive/` | [Surcouches TRUMPF](../docs/03-trumpf/README.md) |
| **DRIVE-CLiQ** | Liaison numérique Siemens entre la NCU, les variateurs et les codeurs | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **EES** | *Execution from External Storage* : exécution d'un programme directement depuis un lecteur externe (option) | [Sauvegarder et transférer](../docs/05-avance/sauvegarde-transfert.md) |
| **ESR** | *Extended Stop and Retract* : arrêt et retrait étendus des axes en cas de défaut (option Siemens) | [Interruptions](../docs/02-sinumerik/interruptions.md) |
| **Étiquette (label)** | Repère `NOM:` en début de bloc, cible d'un saut ou d'un `REPEAT` | [Contrôle](../docs/02-sinumerik/structures-controle.md) |
| **Évitement de collision** | Surveillance par la CN des distances entre zones de protection d'un modèle de la machine (`COLLPAIR`, `PROTS`, `PROTD`) | [Zones de travail](../docs/02-sinumerik/zones-travail.md) |
| **FAO** | Fabrication assistée par ordinateur : logiciel qui génère les programmes CN | [Machine 5 axes](../docs/00-introduction/machine-laser-5-axes.md) |
| **Fonction H** | Fonction auxiliaire transmise à l'automate, sans effet dans la CN ; sens défini par le constructeur | [Fonctions H](../docs/01-base-iso/adresses-fonctions-h.md) |
| **Fonction M** | Fonction auxiliaire transmise à l'automate (arrêt, fin de programme, fonctions constructeur) | [Fonctions M](../docs/01-base-iso/fonctions-m.md) |
| **Frame** | Changement de repère : décalage, rotation, échelle, symétrie | [Origines et frames](../docs/02-sinumerik/origines-frames.md) |
| **Groupe modal** | Ensemble de fonctions G qui s'excluent mutuellement (ex. `G0`/`G1`/`G2`/`G3`) | [Déplacements](../docs/01-base-iso/deplacements.md) |
| **GUD / LUD / PUD** | Variables utilisateur globales / locales / globales au programme | [Variables](../docs/02-sinumerik/variables.md) |
| **Hélice** | Arc dans le plan actif combiné à un déplacement linéaire de l'axe perpendiculaire (`TURN`) | [Splines, polynômes, hélice](../docs/02-sinumerik/splines-polynomes-helice.md) |
| **HMI / IHM** | Interface homme-machine (écrans de la commande) | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **Indexation** | Rotation d'un axe rotatif à une position, puis usinage axe arrêté (ex. vireur `C1`) | [Exemple 17](../exemples/17-trous-sur-cercle/) |
| **Interpolation** | Calcul coordonné des positions de plusieurs axes pour suivre une trajectoire | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **ISO 6983-1** | Norme internationale de base du langage CN (« G-code ») | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **ISO Dialect** | Option de la CN qui interprète une syntaxe de type Fanuc (`G291`/`G290`) | [Comparaison Fanuc](../docs/04-comparaison-fanuc.md) |
| **JOG / MDA / AUTO** | Modes de fonctionnement : manuel, saisie manuelle de blocs, exécution de programme | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **Jumeau numérique** | Machine virtuelle qui reproduit la commande et la cinématique pour simuler hors ligne | [Run MyVirtual Machine](../docs/05-avance/run-myvirtual-machine.md) |
| **Longueur d'outil** | Distance entre le point de référence du porte-outil et la pointe de l'outil | [Outils](../docs/02-sinumerik/outils-correcteurs.md) |
| **Look-ahead** | Anticipation des blocs suivants pour optimiser la vitesse | [Trajectoire](../docs/02-sinumerik/trajectoire-vitesse.md) |
| **Macro** | Nom donné à une suite d'instructions (`DEFINE … AS`) | [Macros](../docs/02-sinumerik/macros.md) |
| **Mémoire de prétraitement** | Mémoire où la CN range les blocs préparés d'avance ; on peut la remplir avant une portion de petits blocs (`STOPFIFO`) | [Conduite de trajectoire](../docs/02-sinumerik/trajectoire-vitesse.md) |
| **Microattache** | Petite zone non découpée qui retient la pièce dans la tôle | [Cycles TC_](../docs/03-trumpf/decoupe/1-sources-publiques/cycles-tc-2d.md) |
| **Modal** | Instruction qui reste active jusqu'à ce qu'une autre l'annule | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **MPF** | *Main Program File* : programme principal | [Structure](../docs/00-introduction/structure-programme.md) |
| **NCK** | *Numerical Control Kernel* : noyau temps réel de la CN | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **NCU** | *Numerical Control Unit* : module central de la 840D sl (NCK + PLC) | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **Niveau de protection** | Niveau d'accès (0 à 7) qui limite les modifications autorisées | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **OCT** | Tomographie par cohérence optique : mesure optique de distance, utilisée pour la profondeur de soudure et la position du joint | [Capteurs et mesure](../docs/03-trumpf/mesure/1-sources-publiques/capteurs-et-mesure.md) |
| **OPC UA** | Protocole industriel standard d'échange de données | [OPC UA](../docs/05-avance/opc-ua.md) |
| **Origine pièce** | Point de référence de la pièce à partir duquel sont exprimées les cotes | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **Override (potentiomètre)** | Réglage par l'opérateur d'un pourcentage de l'avance ou du rapide programmé | [Avance](../docs/01-base-iso/avance-blocs-commentaires.md) |
| **Oxycoupage** | Découpe laser à l'oxygène : le métal brûle et apporte de l'énergie ; bord oxydé | [Procédés et gaz](../docs/03-trumpf/decoupe/1-sources-publiques/procedes-et-gaz.md) |
| **Palpeur** | Capteur dont le déclenchement fait enregistrer la position des axes (`MEAS`) | [Mesure par palpeur](../docs/02-sinumerik/mesure-palpeur.md) |
| **Paramètre machine** | Réglage de la CN (`$MN_`, `$MC_`, `$MA_`) fait par le constructeur | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **Plan de travail** | Plan des arcs et de la correction de rayon (`G17` XY, `G18` ZX, `G19` YZ) | [Plans](../docs/01-base-iso/plans-cotes-unites.md) |
| **PLC / automate** | Automate programmable qui gère la logique machine | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **Point fixe** | Position machine enregistrée par le constructeur, atteinte avec `G75` | [Points fixes](../docs/02-sinumerik/points-fixes.md) |
| **Pôle** | Centre de référence des coordonnées polaires (`G111`…) | [Arcs avancés](../docs/02-sinumerik/arcs-avances.md) |
| **Position singulière** | Orientation (sur une tête pivotante : outil vertical) près de laquelle un petit changement d'orientation demande un grand mouvement d'axe rotatif ; la CN y réduit la vitesse | [Orientation de la tête](../docs/02-sinumerik/orientation-tete.md) |
| **Prétraitement** | Préparation des blocs à l'avance par la CN, avant leur exécution | [Variables système](../docs/02-sinumerik/variables-systeme.md) |
| **Rapide** | Déplacement à vitesse maximale, sans usinage (`G0`) | [Déplacements](../docs/01-base-iso/deplacements.md) |
| **Rayon de référence** | Rayon (`FGREF`) qui convertit la vitesse d'un axe rotatif en vitesse à la surface de la pièce | [Avance](../docs/01-base-iso/avance-blocs-commentaires.md) |
| **Recherche de bloc** | Reprise d'un programme à un bloc choisi, après un parcours rapide sans mouvement | [Recherche de bloc](../docs/02-sinumerik/recherche-bloc.md) |
| **Régulation de distance (`CLC`)** | Option Siemens : un capteur capacitif mesure la distance buse-tôle et la CN corrige les axes autour de la position programmée | [Régulation de distance](../docs/02-sinumerik/regulation-distance.md) |
| **Saignée** | Largeur de matière enlevée par le faisceau | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **Saut de bloc** | Bloc précédé de `/`, ignoré si l'opérateur active la fonction | [Blocs](../docs/01-base-iso/avance-blocs-commentaires.md) |
| **SINAMICS** | Gamme de variateurs Siemens (S120 sur 840D sl) | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **SINUMERIK Operate** | Interface opérateur standard de la 840D sl | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **SinuTrain** | Logiciel de formation Siemens qui simule SINUMERIK Operate sur PC | [Run MyVirtual Machine](../docs/05-avance/run-myvirtual-machine.md) |
| **SPF** | *Sub Program File* : sous-programme | [Structure](../docs/00-introduction/structure-programme.md) |
| **Spline** | Courbe lisse qui relie une suite de points (`ASPLINE`, `BSPLINE`, `CSPLINE`) | [Splines, polynômes, hélice](../docs/02-sinumerik/splines-polynomes-helice.md) |
| **STOPRE** | Arrêt explicite du prétraitement | [Variables système](../docs/02-sinumerik/variables-systeme.md) |
| **Sublimation (découpe)** | Découpe par vaporisation de la matière, gaz de protection seulement | [Procédés et gaz](../docs/03-trumpf/decoupe/1-sources-publiques/procedes-et-gaz.md) |
| **TCP / RTCP** | Pilotage de la pointe de l'outil en 5 axes (`TRAORI`) | [Orientation de la tête](../docs/02-sinumerik/orientation-tete.md) |
| **Test de programme (PRT)** | Exécution du programme sans mouvement d'axe, mais avec émission des fonctions auxiliaires | [SINUMERIK Operate](../docs/05-avance/sinumerik-operate.md) |
| **TRACYL** | Transformation Siemens pour programmer sur la surface déroulée d'un cylindre (option) | [Orientation de la tête](../docs/02-sinumerik/orientation-tete.md) |
| **Transformation 5 axes** | Calcul qui convertit position + orientation de l'outil en positions d'axes machine | [Machine 5 axes](../docs/00-introduction/machine-laser-5-axes.md) |
| **Variable système** | Variable prédéfinie de la CN (`$…`) donnant accès à son état | [Variables système](../docs/02-sinumerik/variables-systeme.md) |
| **Vireur** | Axe rotatif qui fait tourner la pièce (par exemple un tube) ; `C1` sur la machine de référence | [Cinématique](../docs/00-introduction/machine-laser-5-axes.md) |
| **Zone de protection** | Zone décrite par un contour, dans laquelle la CN interdit à l'outil d'entrer (`CPROT`) | [Zones de travail](../docs/02-sinumerik/zones-travail.md) |
