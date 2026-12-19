# 03 — Surcouches TRUMPF

[← 02 — Langage SINUMERIK](../02-sinumerik/README.md) · [Sommaire](../../README.md) · Suivant : [04 — Comparaison Fanuc →](../04-comparaison-fanuc.md)

TRUMPF ajoute au langage SINUMERIK ses propres **cycles** (`TC_…`), ses tables de
technologie et sa FAO (FAO TRUMPF). Cette partie est organisée **par procédé**, et chaque
procédé en **deux parties** :

1. **Sources publiques** : fiches rédigées à partir de pages publiques TRUMPF, de normes
   et de la presse technique, avec la source citée. Publiées dans le dépôt.
2. **Doc machine** : **modèles** de fiches pour qui possède la documentation TRUMPF de sa
   machine. Chaque utilisateur constitue ses propres fiches, qu'il garde dans `prive/`
   (jamais publié), par exemple pour un serveur MCP. Dans le dépôt, une fiche
   `espace-reserve.md` indique à l'IA que ce contenu est confidentiel et absent.

## Arborescence

```
docs/03-trumpf/
├── README.md                         cette page
├── guide-extraction-doc-machine.md   méthode pour l'IA qui extrait la doc machine
├── securite-laser.md                 commun à tous les procédés (sources publiques)
├── decoupe/
│   ├── 1-sources-publiques/          fiches publiées
│   └── 2-doc-machine/                espace-reserve.md + modèles vides
├── soudage/   (même structure)
└── mesure/    (même structure)

prive/03-trumpf/<procede>/            fiches remplies par l'utilisateur (exclu du dépôt)
```

## Procédés

| Procédé | Partie 1 — sources publiques | Partie 2 — doc machine |
|---|---|---|
| [Découpe](decoupe/README.md) | [Fiches](decoupe/1-sources-publiques/README.md) : procédés et gaz, régulation de hauteur, qualité, cycles `TC_`, 5 axes, réglages | [Modèles](decoupe/2-doc-machine/README.md) : cycle, technologie, alarme, réglage |
| [Soudage](soudage/README.md) | [Fiches](soudage/1-sources-publiques/README.md) : conduction et soudage profond, qualité (ISO 13919) | [Modèles](soudage/2-doc-machine/README.md) : cycle, paramètres de soudage |
| [Mesure](mesure/README.md) | [Fiches](mesure/1-sources-publiques/README.md) : mesure par la commande, capteur de hauteur, OCT | [Modèles](mesure/2-doc-machine/README.md) : cycle de mesure, capteur |

Commun : [Sécurité laser](securite-laser.md) · [Guide d'extraction de la doc machine](guide-extraction-doc-machine.md) ·
[État des vérifications](../../etat-des-verifications.md) (à la racine du dépôt).

> **Tous les rôles de cycles sont ⚠️** dans la partie 1. La référence est la
> documentation livrée avec votre machine (partie 2).
