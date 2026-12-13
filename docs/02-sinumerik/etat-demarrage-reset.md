# État au démarrage et au reset

[← Langage SINUMERIK](README.md) · Voir aussi : [Recherche de bloc](recherche-bloc.md) ·
[Fonctions M (M30)](../01-base-iso/fonctions-m.md)

> Ce n'est pas une instruction : cette page explique **qui décide** de l'état de la CN
> au démarrage d'un programme, en fin de programme et au RESET, et rassemble ce que les
> autres fiches en disent. Les valeurs des paramètres machine sont propres à chaque
> machine : elles ne sont **pas** données ici.

Source : SIEMENS, *SINUMERIK 840D sl — Fonctions de base* (*Basic Functions*), Function
Manual, 06/2019, chapitre K1, §2.1 et §2.9.

## Qui décide

L'état après une mise sous tension, un RESET, une fin de programme ou un départ de
programme est **réglé par paramètres machine**, pour les fonctions G, la correction de
longueur, la transformation, certains couplages… (§2.1). Le constructeur (TRUMPF) fait
ces réglages.

| Paramètre machine | Rôle |
|---|---|
| `MD20110 $MC_RESET_MODE_MASK` | Ce qui est gardé ou remis à zéro au RESET et en fin de programme |
| `MD20112 $MC_START_MODE_MASK` | Ce qui est remis en place au départ d'un programme |
| `MD20150 $MC_GCODE_RESET_VALUES` | Fonction G active par défaut dans chaque groupe, au départ et au RESET |
| `MD20152 $MC_GCODE_RESET_MODE` | Comportement au RESET de chaque groupe G (détail : manuel Siemens) |

En fin de programme, ces paramètres sont évalués, puis le programme d'événement
`PROG_EVENT` peut être appelé, puis un RESET est fait dans le canal (§2.9). ⚠️ Usage de
`PROG_EVENT` sur la machine TRUMPF : à vérifier.

## Ce que les fiches du dépôt en disent

| Élément | Comportement | Fiche |
|---|---|---|
| Fonctions G modales | Valeur par défaut reprise au départ et au RESET selon MD20150 / MD20152 | ci-dessus |
| `ACC[axe]` | Maintien après RESET ou fin de programme réglé par paramètre machine | [Trajectoire et vitesse](trajectoire-vitesse.md) |
| `CTOL`, `OTOL` | Effacées en fin de programme et au RESET | [Trajectoire et vitesse](trajectoire-vitesse.md) |
| `TOFFL`, `TOFF`, `TOFFR` | Effacées en fin de programme | [Outils et correcteurs](outils-correcteurs.md) |
| `FGREF` | Retour à 1° = 1 mm au démarrage et au RESET | [Tube et vireur](tube-vireur.md) |
| `CLC` | `CLC(0)` exécuté au RESET et en fin de programme (1D : paramétrable) | [Régulation de distance](regulation-distance.md) |
| `G25`/`G26` | Peuvent rester actifs après un RESET selon un paramètre machine | [Zones de travail](zones-travail.md) |
| Actions synchrones `IDS` | Restent actives hors programme | [Actions synchrones](actions-synchrones.md) |

## Conséquence pratique

**Ne jamais supposer l'état laissé par le programme précédent** : tout programme écrit
en tête ses états initiaux (`G17 G90 G71 G94`, origine, `G40`…) et annule en fin de
programme ce qu'il a activé (frame, transformation, correction, `OVR`…). C'est la règle
des exemples du dépôt (voir [Structure d'un programme](../00-introduction/structure-programme.md)).

**Statut** : ✅ principe et noms des paramètres (*Fonctions de base* 06/2019, §2.1,
§2.9) / ⚠️ réglages de la machine TRUMPF.
