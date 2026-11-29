# Glossaire

[← Sommaire](../README.md)

Termes classés par ordre alphabétique. Complété au fur et à mesure de la rédaction.

| Terme | Définition | Voir |
|---|---|---|
| **Action synchrone** | Règle « si condition alors action » évaluée à chaque cycle d'interpolation | [Actions synchrones](../docs/02-sinumerik/actions-synchrones.md) |
| **Adresse** | Lettre ou mot-clé d'un mot CN (`X`, `F`, `G`…), suivi d'une valeur | [Structure](../docs/00-introduction/structure-programme.md) |
| **Arrêt précis** | Mode où les axes s'arrêtent en fin de bloc (`G60`, `G9`) | [Trajectoire](../docs/02-sinumerik/trajectoire-vitesse.md) |
| **ASUP** | Sous-programme asynchrone lancé par une interruption | [Interruptions](../docs/02-sinumerik/interruptions.md) |
| **Avance (F)** | Vitesse de déplacement le long de la trajectoire | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **Axe** | Degré de liberté piloté par la CN, linéaire (X, Y, Z) ou rotatif (A, B, C) | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **BAG** | Groupe à mode de fonctionnement commun : ensemble de canaux qui changent de mode ensemble | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **Bloc** | Ligne d'un programme CN, composée de mots | [Structure](../docs/00-introduction/structure-programme.md) |
| **Canal** | Unité de la CN qui exécute un programme avec ses axes | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **CN / CNC** | Commande numérique (*Computerized Numerical Control*) | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **Contournage continu** | Enchaînement des blocs sans arrêt, avec anticipation (`G64`…) | [Trajectoire](../docs/02-sinumerik/trajectoire-vitesse.md) |
| **Cotation absolue / relative** | `G90` : cotes par rapport à l'origine ; `G91` : par rapport à la position précédente | [Cotation](../docs/01-base-iso/plans-cotes-unites.md) |
| **Cycle compilé** | Fonction compilée chargée dans le noyau CN (Run MyCC) | [Run MyCC](../docs/05-avance/run-mycc.md) |
| **Cycle d'interpolation (IPO)** | Période de base du calcul temps réel des positions (quelques ms) | [Actions synchrones](../docs/02-sinumerik/actions-synchrones.md) |
| **Cycle TC_** | Cycle constructeur TRUMPF (allumage laser, technologie, tôle…) | [Cycles TC_](../docs/03-trumpf/cycles-tc-2d.md) |
| **DIN 66025** | Norme allemande du langage de programmation CN, équivalente à l'ISO 6983 | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **DRIVE-CLiQ** | Liaison numérique Siemens entre la NCU, les variateurs et les codeurs | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **FAO** | Fabrication assistée par ordinateur : logiciel qui génère les programmes CN | [Machine 5 axes](../docs/00-introduction/machine-laser-5-axes.md) |
| **Fonction M** | Fonction auxiliaire transmise à l'automate (arrêt, fin de programme, fonctions constructeur) | [Fonctions M](../docs/01-base-iso/fonctions-m.md) |
| **Frame** | Changement de repère : décalage, rotation, échelle, symétrie | [Origines et frames](../docs/02-sinumerik/origines-frames.md) |
| **Groupe modal** | Ensemble de fonctions G qui s'excluent mutuellement (ex. `G0`/`G1`/`G2`/`G3`) | [Déplacements](../docs/01-base-iso/deplacements.md) |
| **GUD / LUD / PUD** | Variables utilisateur globales / locales / globales au programme | [Variables](../docs/02-sinumerik/variables.md) |
| **HMI / IHM** | Interface homme-machine (écrans de la commande) | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **Interpolation** | Calcul coordonné des positions de plusieurs axes pour suivre une trajectoire | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **ISO 6983-1** | Norme internationale de base du langage CN (« G-code ») | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **ISO Dialect** | Option de la CN qui interprète une syntaxe de type Fanuc (`G291`/`G290`) | [Comparaison Fanuc](../docs/04-comparaison-fanuc.md) |
| **JOG / MDA / AUTO** | Modes de fonctionnement : manuel, saisie manuelle de blocs, exécution de programme | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **Look-ahead** | Anticipation des blocs suivants pour optimiser la vitesse | [Trajectoire](../docs/02-sinumerik/trajectoire-vitesse.md) |
| **Microattache** | Petite zone non découpée qui retient la pièce dans la tôle | [Cycles TC_](../docs/03-trumpf/cycles-tc-2d.md) |
| **Modal** | Instruction qui reste active jusqu'à ce qu'une autre l'annule | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **MPF** | *Main Program File* : programme principal | [Structure](../docs/00-introduction/structure-programme.md) |
| **NCK** | *Numerical Control Kernel* : noyau temps réel de la CN | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **NCU** | *Numerical Control Unit* : module central de la 840D sl (NCK + PLC) | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **Niveau de protection** | Niveau d'accès (0 à 7) qui limite les modifications autorisées | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **OPC UA** | Protocole industriel standard d'échange de données | [OPC UA](../docs/05-avance/opc-ua.md) |
| **Origine pièce** | Point de référence de la pièce à partir duquel sont exprimées les cotes | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **Override (potentiomètre)** | Réglage par l'opérateur d'un pourcentage de l'avance ou du rapide programmé | [Avance](../docs/01-base-iso/avance-blocs-commentaires.md) |
| **Paramètre machine** | Réglage de la CN (`$MN_`, `$MC_`, `$MA_`) fait par le constructeur | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **Plan de travail** | Plan des arcs et de la correction de rayon (`G17` XY, `G18` ZX, `G19` YZ) | [Plans](../docs/01-base-iso/plans-cotes-unites.md) |
| **PLC / automate** | Automate programmable qui gère la logique machine | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **Pôle** | Centre de référence des coordonnées polaires (`G111`…) | [Arcs avancés](../docs/02-sinumerik/arcs-avances.md) |
| **Prétraitement** | Préparation des blocs à l'avance par la CN, avant leur exécution | [Variables système](../docs/02-sinumerik/variables-systeme.md) |
| **Rapide** | Déplacement à vitesse maximale, sans usinage (`G0`) | [Déplacements](../docs/01-base-iso/deplacements.md) |
| **Saignée** | Largeur de matière enlevée par le faisceau | [CN](../docs/00-introduction/qu-est-ce-qu-une-cn.md) |
| **Saut de bloc** | Bloc précédé de `/`, ignoré si l'opérateur active la fonction | [Blocs](../docs/01-base-iso/avance-blocs-commentaires.md) |
| **SINAMICS** | Gamme de variateurs Siemens (S120 sur 840D sl) | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **SINUMERIK Operate** | Interface opérateur standard de la 840D sl | [840D sl](../docs/00-introduction/sinumerik-840d-sl.md) |
| **SinuTrain** | Logiciel de formation Siemens qui simule SINUMERIK Operate sur PC | [Run MyVirtual Machine](../docs/05-avance/run-myvirtual-machine.md) |
| **SPF** | *Sub Program File* : sous-programme | [Structure](../docs/00-introduction/structure-programme.md) |
| **STOPRE** | Arrêt explicite du prétraitement | [Variables système](../docs/02-sinumerik/variables-systeme.md) |
| **TCP / RTCP** | Pilotage de la pointe de l'outil en 5 axes (`TRAORI`) | [5 axes](../docs/02-sinumerik/5-axes.md) |
| **Transformation 5 axes** | Calcul qui convertit position + orientation de l'outil en positions d'axes machine | [Machine 5 axes](../docs/00-introduction/machine-laser-5-axes.md) |
| **Variable système** | Variable prédéfinie de la CN (`$…`) donnant accès à son état | [Variables système](../docs/02-sinumerik/variables-systeme.md) |
