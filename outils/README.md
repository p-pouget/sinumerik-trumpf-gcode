# Outils Python

[← Sommaire](../README.md)

> 🚧 **À faire** : aucun outil n'est encore développé. Cette page liste les outils
> envisagés, par ordre d'intérêt. Rien n'est figé : les priorités peuvent changer.

## Règles communes (voir [CLAUDE.md](../CLAUDE.md))

- Python ≥ 3.11, entièrement **typé** (`mypy --strict`).
- **Testé avec pytest** : chaque fonction publique a au moins un test.
- Docstrings et messages en **français**.
- Dépendances minimales, déclarées dans un `pyproject.toml`.
- **Aucune donnée réelle** dans les tests : uniquement des fichiers d'exemple du
  dépôt, ou des données fictives.
- Ces outils **lisent** des fichiers. Ils ne communiquent jamais avec la machine.

## Outils envisagés

| # | Outil | Priorité | État |
|---|---|---|---|
| 1 | [Vérificateur de programmes CN](#1-vérificateur-de-programmes-cn) | haute | 🚧 à faire |
| 2 | [Anonymiseur de programmes](#2-anonymiseur-de-programmes) | haute | 🚧 à faire |
| 3 | [Parseur de logs de production](#3-parseur-de-logs-de-production) | moyenne | 🚧 à faire |
| 4 | [Générateur de programmes paramétrés](#4-générateur-de-programmes-paramétrés) | moyenne | 🚧 à faire |
| 5 | [Estimateur de longueur et de temps de coupe](#5-estimateur-de-longueur-et-de-temps-de-coupe) | basse | 🚧 à faire |
| 6 | [Contrôle de la documentation (CI)](#6-contrôle-de-la-documentation-ci) | basse | 🚧 à faire |

---

### 1. Vérificateur de programmes CN

**But** : lire un `.MPF` / `.SPF` et signaler les pièges décrits dans la
documentation, **avant** la simulation. C'est une aide à la relecture, pas une garantie.

**Contrôles prévus** :
- en-tête d'avertissement absent ;
- `DEF` placée après un bloc exécutable ;
- `IF`/`ENDIF`, `FOR`/`ENDFOR`, `WHILE`/`ENDWHILE`… non équilibrés ;
- passage en `G91` sans retour en `G90` ;
- `RNDM`, `MCALL`, `TRANS`/`ROT`/`MIRROR` non annulés en fin de programme ;
- `STOPRE`, ou lecture de variables `$A…`/`$AA…`/`$AC…`, **entre l'allumage et
  l'extinction du laser** (en plein contour) ;
- caractères non ASCII (accents) ;
- lignes `; >>> TRUMPF` restées non complétées ;
- `M30` absent en fin de programme principal, `RET`/`M17` absent en fin de sous-programme ;
- programme 2D sans `Z` (pas de hauteur de sécurité ni de hauteur de coupe), ou
  allumage sans descente en `Z` juste avant ;
- `TRAORI` sans `TRAFOOF` avant `M30` ; orientation (`A3`/`B3`/`C3`) hors
  transformation active ; rotation de `C1` sans dégagement juste avant.

**Sortie** : liste d'avertissements `fichier:ligne : message`, avec un code retour
utilisable en CI.

**Lien avec la doc** : chaque contrôle renvoie vers la fiche qui explique le piège
([sécurité](../docs/06-securite-bonnes-pratiques.md)).

---

### 2. Anonymiseur de programmes

**But** : préparer un programme réel pour qu'on puisse le **partager sans
divulguer** de données confidentielles (règle n°5 du projet).

**Traitements prévus** :
- suppression ou remplacement des commentaires (noms de clients, de pièces, d'auteurs) ;
- remplacement des références de technologie et des noms de tables par des
  identifiants neutres ;
- option de décalage ou de mise à l'échelle des cotes, pour masquer la géométrie ;
- rapport de ce qui a été modifié, pour pouvoir le relire avant de partager.

**Limite** : un outil automatique peut rater une information. **Relire toujours le
résultat** avant de le partager.

---

### 3. Parseur de logs de production

**But** : exploiter le fichier CSV écrit par
[`LOG_PIECE.SPF`](../exemples/03-log-fin-de-piece/LOG_PIECE.SPF).

**Format lu** : `date;heure;programme;temps_s;statut`, avec des dates et heures
**sans zéros de remplissage** (`2026-3-7;9:5:12;…`).

**Fonctions prévues** :
- lecture robuste (lignes incomplètes, en-têtes répétés, temps à 0) ;
- statistiques par jour et par programme : nombre de pièces, temps de cycle
  moyen / min / max, pièces en défaut (statut ≠ 0) ;
- export CSV normalisé, ou Excel.

---

### 4. Générateur de programmes paramétrés

**But** : produire un `.MPF` à partir d'une description simple (ligne de commande
ou fichier YAML) : rectangle, grille de trous, oblongs…

**Principe** : modèles de programmes inspirés des [exemples](../exemples/), avec
l'en-tête de sécurité et les lignes `; >>> TRUMPF` à compléter. Le générateur
**n'écrit jamais de paramètres de cycles TRUMPF**.

**Intérêt** : surtout pédagogique et démonstratif. En production, la FAO TRUMPF fait
déjà ce travail.

---

### 5. Estimateur de longueur et de temps de coupe

**But** : à partir d'un programme, calculer la longueur découpée, le nombre de
perçages, et une estimation du temps.

**Limites connues** : il faut interpréter les arcs, les frames et les
sous-programmes. Le temps réel dépend de la technologie TRUMPF et de la dynamique de
la machine : **valeur indicative seulement**.

---

### 6. Contrôle de la documentation (CI)

**But** : garder le dépôt cohérent automatiquement, via une action GitHub.

**Contrôles prévus** :
- liens internes cassés ;
- fiches sans **Statut** ou sans **Source** ;
- éléments marqués ⚠️ dans les fiches mais absents de
  [a-verifier.md](../docs/03-trumpf/a-verifier.md) ;
- fichiers CN d'exemple sans en-tête de sécurité, ou contenant des caractères non
  ASCII ;
- fiches des sections 01 et 02 sans **Exemple 2D** ou sans **Exemple 3D** ; `TRAORI`
  dans un exemple de fiche hors de sa fiche ;
- version `_2D.MPF` sans `Z`.

---

## Structure prévue

```
outils/
├── README.md
├── pyproject.toml
├── sinumerik_outils/
│   ├── verificateur.py
│   ├── anonymiseur.py
│   ├── logs.py
│   └── ...
└── tests/
    ├── test_verificateur.py
    └── ...
```
