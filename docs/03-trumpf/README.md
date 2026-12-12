# 03 — Surcouches Trumpf

[← 02 — Langage SINUMERIK](../02-sinumerik/README.md) · [Sommaire](../../README.md) · Suivant : [04 — Comparaison Fanuc →](../04-comparaison-fanuc.md)

TRUMPF ajoute au langage SINUMERIK ses propres **cycles** (`TC_…`), ses tables de
technologie et sa FAO (FAO TRUMPF). Cette partie en donne une
**carte**, sans recopier la documentation TRUMPF et sans inventer de paramètres.

Elle est organisée par procédé :

| Dossier | Contenu | État |
|---|---|---|
| [decoupe/](decoupe/README.md) | Découpe laser : cycles `TC_…`, spécificités de la découpe 3D en 5 axes | 🟡 première version |
| [soudage/](soudage/README.md) | Soudage laser | 🚧 à rédiger |
| [mesure/](mesure/README.md) | Fonctions de mesure | 🚧 à rédiger |

Commun à tous les procédés :

| Fiche | Contenu |
|---|---|
| [À vérifier sur machine](a-verifier.md) | Liste centrale de tous les points ⚠️ du dépôt |

> **Tous les rôles de cycles sont ⚠️.** La référence est la documentation de
> programmation livrée avec votre machine.
