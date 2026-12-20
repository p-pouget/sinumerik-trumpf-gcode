# Sources officielles

[← Sommaire](../README.md)

Ce dépôt **ne reproduit pas** ces documents : il les résume et y renvoie. Utilisez
toujours l'édition qui correspond à la version logicielle de **votre** machine.

## Siemens — SINUMERIK 840D sl

Portail : **Siemens Industry Online Support (SIOS)** — <https://support.industry.siemens.com>
(recherche par titre de manuel ; un compte gratuit est parfois nécessaire).

| Document | Contenu utile | Cité dans |
|---|---|---|
| *SINUMERIK 840D sl — Manuel de programmation, Notions de base* (*Fundamentals*) | Structure d'un programme, G-code, origines, correction de rayon, conduite de trajectoire | 00, 01, 02 |
| *SINUMERIK 840D sl — Manuel de programmation, Notions complémentaires* (*Job Planning*, préparation du travail) | Variables, structures de contrôle, sous-programmes, fichiers, actions synchrones, 5 axes | 00, 02 |
| *SINUMERIK 840D sl — Manuel de listes* | Variables système, paramètres machine | 02 |
| *SINUMERIK Operate — Manuel d'utilisation* | Interface opérateur, gestion des programmes, simulation, modes de test | 00, 06 |
| *SINUMERIK 840D sl — Description fonctionnelle* (fonctions de base, fonctions étendues, actions synchrones, transformations) | Comportement détaillé, compteurs, transformations | 02 |
| *SINUMERIK 840D sl — Cycles* | `CYCLE800` et cycles standard | 02 |
| *SINUMERIK 840D sl — ISO Dialects* | Mode ISO (`G291`/`G290`) | 04 |
| *SINUMERIK Access MyMachine /OPC UA* | Serveur OPC UA | 05 |
| *SINUMERIK Edge* | Plateforme Edge | 05 |
| *SINUMERIK Operate — Run MyScreens* / *Run MyHMI* | Personnalisation de l'IHM | 05 |
| *Run MyCC*, *Run MyVirtual Machine*, *SinuTrain* | Cycles compilés (*Fonctions spéciales*, chapitre 13), jumeau numérique et logiciel de formation (pages produit Siemens) | 05 |

### Éditions utilisées pour les numéros de section (§)

Les références « § » des fiches renvoient à ces manuels en anglais, téléchargeables
librement sur le site Siemens. La version française porte les titres *Notions de base*
et *Notions complémentaires* ; ⚠️ la numérotation des sections peut différer légèrement
d'une langue ou d'une édition à l'autre.

| Cité comme | Titre exact | Édition | Lien |
|---|---|---|---|
| *Notions de base* | SINUMERIK 840D sl / 828D — *Fundamentals* — Programming Manual | 03/2013, CNC 4.5 SP2 | [PDF (EN)](https://cache.industry.siemens.com/dl/files/554/74475554/att_56792/v1/PGsl_0313_en_en-US.pdf) |
| *Notions complémentaires* | SINUMERIK 840D sl / 828D — *Job Planning* — Programming Manual | 03/2013, CNC 4.5 SP2 | [PDF (EN)](https://cache.industry.siemens.com/dl/files/038/70265038/att_80019/v1/PGAsl_0313_en_en-US.pdf) |
| *Fonctions spéciales* | SINUMERIK 840D sl / 828D — *Special Functions* — Function Manual (régulation de distance `CLC`, chapitre TE1) | 01/2015, CNC 4.7 SP1 (pas d'édition 03/2013 trouvée) | [PDF (EN)](https://cache.industry.siemens.com/dl/files/441/109476441/att_844568/v1/FB3sl_0115_en_en-US.pdf) |
| *Fonctions de base* | SINUMERIK 840D sl — *Basic Functions* — Function Manual (recherche de bloc, état au reset, chapitre K1) | 06/2019, CNC 4.92 (pas d'édition 03/2013 trouvée) | [PDF (EN)](https://cache.industry.siemens.com/dl/files/455/109767455/att_991379/v1/840Dsl_basic_fct_man_0619_en-US.pdf) |
| *Actions synchrones* | SINUMERIK 840D sl / 828D — *Synchronized Actions* — Function Manual | 01/2015, CNC 4.7 SP1 | [PDF (EN)](https://cache.industry.siemens.com/dl/files/440/109476440/att_844566/v1/FBSYsl_0115_en_en-US.pdf) |

| *Manuel de listes, variables NC* | SINUMERIK 840D sl — *NC variables* — List Manual (tableau des variables système) | 06/2019, CNC 4.92 | [PDF (EN)](https://cache.industry.siemens.com/dl/files/139/109769139/att_991204/v1/840Dsl_ncvar_lists_man_0619_en-US.pdf) |
| *Fonctions d'extension* | SINUMERIK 840D sl / 828D — *Extended Functions* — Function Manual (axes rotatifs, chapitre R2) | 09/2011, CNC 4.4 | [PDF (EN)](https://cache.industry.siemens.com/dl/files/510/56950510/att_53967/v1/FB2_0911_en_en-US.pdf) |
| *Manuel d'utilisation SINUMERIK Operate* | SINUMERIK 840D sl — *Universal* — Operating Manual (simulation, recherche de bloc, gestion des programmes) | 07/2021, Operate 4.95 | [PDF (EN)](https://cache.industry.siemens.com/dl/files/188/109801188/att_1077306/v1/840Dsl_universal_op_man_0721_en-US.pdf) |
| *Diagnostics Guide* | SINUMERIK 840D/840Di/810D — *Diagnostics Guide* (alarmes) — **ancienne génération** : aucune édition anglaise 840D sl trouvée sur le site officiel | 11/2002 | [PDF (EN)](https://cache.industry.siemens.com/dl/files/916/107586916/att_32376/v1/DA_1102_en.pdf) |
| *OPC UA* | SINUMERIK 840D sl / 828D — *Access MyMachine /OPC UA* — Configuration Manual | 08/2019, serveur V3.0 SP1 | [PDF (EN)](https://cache.industry.siemens.com/dl/files/643/109772643/att_1001368/v1/840Dsl_828D_OPCUA_config_man_0819_en-US.pdf) |
| *Industrial Security* | SINUMERIK / SIMOTION / SINAMICS — *Industrial Security* — manuel de configuration (édition française) | 02/2020 | [PDF (FR)](https://cache.industry.siemens.com/dl/files/708/108862708/att_1021499/v1/IndustrialSecurity_config_man_0220_fr-FR.pdf) |
**Pour travailler sur le dépôt** (rédiger ou vérifier une fiche), téléchargez ces
PDF dans le dossier `manuel-siemens/` à la racine du dépôt. Ce dossier est exclu par le
`.gitignore` : les manuels sont sous droit d'auteur et ne sont jamais publiés ici.

```powershell
New-Item -ItemType Directory -Force manuel-siemens
Invoke-WebRequest https://cache.industry.siemens.com/dl/files/554/74475554/att_56792/v1/PGsl_0313_en_en-US.pdf -OutFile manuel-siemens/PGsl_0313_en_en-US.pdf
Invoke-WebRequest https://cache.industry.siemens.com/dl/files/038/70265038/att_80019/v1/PGAsl_0313_en_en-US.pdf -OutFile manuel-siemens/PGAsl_0313_en_en-US.pdf
Invoke-WebRequest https://cache.industry.siemens.com/dl/files/441/109476441/att_844568/v1/FB3sl_0115_en_en-US.pdf -OutFile manuel-siemens/FB3sl_0115_en_en-US.pdf
Invoke-WebRequest https://cache.industry.siemens.com/dl/files/455/109767455/att_991379/v1/840Dsl_basic_fct_man_0619_en-US.pdf -OutFile manuel-siemens/840Dsl_basic_fct_man_0619_en-US.pdf
Invoke-WebRequest https://cache.industry.siemens.com/dl/files/440/109476440/att_844566/v1/FBSYsl_0115_en_en-US.pdf -OutFile manuel-siemens/FBSYsl_0115_en_en-US.pdf
Invoke-WebRequest https://cache.industry.siemens.com/dl/files/139/109769139/att_991204/v1/840Dsl_ncvar_lists_man_0619_en-US.pdf -OutFile manuel-siemens/840Dsl_ncvar_lists_man_0619_en-US.pdf
Invoke-WebRequest https://cache.industry.siemens.com/dl/files/510/56950510/att_53967/v1/FB2_0911_en_en-US.pdf -OutFile manuel-siemens/FB2_0911_en_en-US.pdf
Invoke-WebRequest https://cache.industry.siemens.com/dl/files/188/109801188/att_1077306/v1/840Dsl_universal_op_man_0721_en-US.pdf -OutFile manuel-siemens/840Dsl_universal_op_man_0721_en-US.pdf
Invoke-WebRequest https://cache.industry.siemens.com/dl/files/916/107586916/att_32376/v1/DA_1102_en.pdf -OutFile manuel-siemens/DA_1102_en.pdf
Invoke-WebRequest https://cache.industry.siemens.com/dl/files/643/109772643/att_1001368/v1/840Dsl_828D_OPCUA_config_man_0819_en-US.pdf -OutFile manuel-siemens/840Dsl_828D_OPCUA_config_man_0819_en-US.pdf
Invoke-WebRequest https://cache.industry.siemens.com/dl/files/708/108862708/att_1021499/v1/IndustrialSecurity_config_man_0220_fr-FR.pdf -OutFile manuel-siemens/IndustrialSecurity_config_man_0220_fr-FR.pdf
```

Pour chercher dans le texte, on peut les convertir avec `pdftotext -layout` (fichiers
`.txt` à côté des PDF, eux aussi exclus du dépôt).

Ces éditions datent de 2013. Une machine récente a une version logicielle plus récente :
les principes restent valables, mais vérifiez toute limite chiffrée dans l'édition qui
correspond à **votre** version.

Le manuel *Job Planning* 03/2013 ne détaille pas les **actions synchrones** (chapitre 12) :
il renvoie à la *Description fonctionnelle, Actions synchrones*, consultée en édition
01/2015 (décembre 2026).

## TRUMPF

| Document | Contenu utile | Cité dans |
|---|---|---|
| Documentation livrée avec la machine (manuel d'utilisation, programmation) | Cycles `TC_…`, sécurité, utilisation | 00, 03 |
| Documentation commerciale des machines laser 5 axes TRUMPF — <https://www.trumpf.com> | Présentation générale de la machine | 00 |
| Documentation de la FAO TRUMPF 3D | Programmation FAO 3D | 00, 03 |

La documentation TRUMPF est en général réservée aux clients. Elle est protégée par
le droit d'auteur : **ne jamais en copier d'extrait dans ce dépôt**.

**Pour ce dépôt (décembre 2026)** : aucune documentation TRUMPF n'est disponible, et
aucun programme de la machine. On ne travaille qu'avec des **sources publiques et
officielles** trouvées sur Internet (pages publiques TRUMPF, manuels Siemens, normes),
citées ici avec leur lien. Les points TRUMPF qui n'y figurent pas restent ⚠️.

### Sources publiques utilisées pour la partie TRUMPF (décembre 2026)

| Source | Contenu utile | Cité dans |
|---|---|---|
| TRUMPF, page [Découpe laser](https://www.trumpf.com/en_GB/applications/laser-cutting/) | Procédés, gaz, pressions, paramètres influents | 03 découpe |
| TRUMPF, page [Coupe par fusion](https://www.trumpf.com/en_GB/applications/laser-cutting/fusion-cutting/) | Gaz inerte, perçage oxygène puis azote | 03 découpe |
| TRUMPF, page [Sublimation](https://www.trumpf.com/en_GB/solutions/applications/laser-cutting/sublimation-cutting/) | Vaporisation, gaz de protection 1 à 3 bar | 03 découpe |
| TRUMPF, pages [Soudage par conduction](https://www.trumpf.com/en_GB/solutions/applications/laser-welding/heat-conduction-welding/) et [Soudage profond](https://www.trumpf.com/en_GB/applications/laser-welding/tiefschweissen/) | Régimes, profondeurs, densité de puissance | 03 soudage |
| TRUMPF, [Safety Guide for 2D-Laser Cutting Machines](https://www.trumpf.com/filestorage/TRUMPF_Master/Legal_Issues/Laser-security/Laser_Safety_Flyer_EN.pdf) (PDF, 10/2024) | Dangers, protections, normes citées | 03 sécurité |
| TRUMPF, fiches produit [mesure de profondeur par OCT](https://www.trumpf.com/filestorage/TRUMPF_Master/Products/Lasers/02_Brochures/TRUMPF-VisionLine-OCT-Check-flyer-EN.pdf) et [suivi de joint par OCT](https://www.trumpf.com/filestorage/TRUMPF_Master/Products/Lasers/02_Brochures/TRUMPF-seam-position-control-OCT-flyer-EN.pdf) (PDF) | Principe et chiffres des capteurs OCT | 03 mesure |
| TRUMPF, dépôt [OpcUaMachineTools](https://github.com/TRUMPF-IoT/OpcUaMachineTools) (GitHub, consulté en décembre 2026) | Interface OPC UA des machines TRUMPF : signaux, options, sécurité, simulateur | 05 |
| W. Wiesemann, « [Height sensing makes sense](https://www.laserfocusworld.com/industrial-laser-solutions/article/14215281/height-sensing-makes-sense) », 2003 (fabricant de capteurs) | Capteur capacitif de hauteur, limites en 3D | 03 découpe, mesure |

Écartées volontairement : les pages et brochures TRUMPF qui nomment des modèles de
machines laser 3D (anonymat de la machine).

## Normes

| Norme | Objet |
|---|---|
| ISO 6983-1 | Commande numérique des machines : format des programmes |
| DIN 66025 | Équivalent allemand, auquel se réfère la documentation Siemens |
| [ISO 9013:2017](https://www.iso.org/standard/60321.html) | Qualité et tolérances des coupes thermiques (dont laser, 0,5 à 32 mm) ; valeurs non reproduites |
| [ISO 13919-1:2019](https://www.iso.org/standard/75514.html), ISO 13919-2:2021 | Niveaux de qualité des soudures laser ; valeurs non reproduites |
| EN ISO 11553-1, EN 60825-1, EN ISO 12100 | Sécurité des machines laser, sécurité laser, appréciation du risque (citées par la brochure sécurité TRUMPF) |

## Outils et ressources liés

Projets tiers repérés en novembre 2026. ⚠️ Ils n'ont **pas été testés** pour ce dépôt :
vérifiez leur licence et leur maintenance avant de les utiliser.

### Coloration syntaxique et éditeurs

| Projet | Éditeur | Cible | Lien |
|---|---|---|---|
| lance | VS Code (installation manuelle par fichier VSIX) | SINUMERIK ONE | <https://github.com/Nuaduwodan/lance> |
| sublime-s840d / CNC Sinumerik | Sublime Text | SINUMERIK 840D / ONE | <https://packagecontrol.io/packages/CNC%20Sinumerik> |
| sinumerik-highlight | Pulsar | SINUMERIK | <https://github.com/staniska/sinumerik-highlight> |
| nc-gcode | VS Code | G-code générique | <https://marketplace.visualstudio.com/items?itemName=ML.nc-gcode> |

### Apprentissage

| Ressource | Contenu | Lien |
|---|---|---|
| SinuTrain for SINUMERIK Operate | Logiciel Siemens de formation, version gratuite limitée : tester la syntaxe sur PC | Site Siemens (rechercher « SinuTrain ») |
| Siemens SCE — CNC DIN basics | Cours d'introduction à la programmation DIN / ISO | [PDF (EN)](https://www.automation.siemens.com/sce-static/learning-training-documents/additional/cnc/sce-700-010-cnc-din-basics-r1508-en.pdf) |
