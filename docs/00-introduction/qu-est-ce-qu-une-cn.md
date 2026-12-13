# Qu'est-ce qu'une commande numérique ?

[← Introduction](README.md) · Suivant : [La SINUMERIK 840D sl →](sinumerik-840d-sl.md)

## En une phrase

Une **commande numérique** (CN, en anglais *CNC* — *Computerized Numerical Control*)
est le calculateur qui lit un **programme pièce** et le transforme en consignes de
mouvement pour les moteurs des axes, et en ordres pour les organes de la machine
(laser, gaz, serrage, etc.).

## Les trois briques d'une machine à CN

| Brique | Rôle | Sur une SINUMERIK 840D sl |
|---|---|---|
| **Le noyau CN** | Interprète le programme, calcule les trajectoires (interpolation), envoie les consignes aux axes en temps réel | NCK (*Numerical Control Kernel*) |
| **L'automate** | Gère la logique machine : sécurités, portes, pompes, laser, signaux d'entrée/sortie | PLC intégré (automate SIMATIC) |
| **L'interface opérateur** | Écrans, édition des programmes, réglages, alarmes | HMI — *SINUMERIK Operate* |

S'y ajoutent les **variateurs** (ici SINAMICS) qui pilotent les moteurs, et les
**codeurs** qui mesurent la position réelle de chaque axe.

```
 Programme pièce (.MPF)
          │
          ▼
 ┌─────────────────┐   consignes de position   ┌─────────────┐    ┌────────┐
 │ NCK (noyau CN)  │ ────────────────────────▶ │ Variateurs  │ ──▶│ Moteur │
 │ interpolation   │ ◀──────────────────────── │  SINAMICS   │ ◀──│ Codeur │
 └────────┬────────┘   position mesurée        └─────────────┘    └────────┘
          │ fonctions M, H, signaux
          ▼
 ┌─────────────────┐
 │ PLC (automate)  │ ──▶ laser, gaz, portes, sécurités…
 └─────────────────┘
```

## Le programme pièce

Un programme pièce est un **fichier texte**. Il est découpé en **blocs**, en
principe un par ligne. Chaque bloc contient des **mots** : une **adresse** (une
lettre ou un mot-clé) suivie d'une valeur.

```
N10 G1 X100 Y50 F2000   ; un bloc
│   │  │    │   └ mot F : avance (vitesse d'avance)
│   │  │    └ mot Y : cote de l'axe Y
│   │  └ mot X : cote de l'axe X
│   └ mot G : fonction préparatoire (ici déplacement linéaire)
└ numéro de bloc (facultatif)
```

Tout ce qui suit un `;` est un commentaire, que la CN ignore.

## Le « G-code » : une base normalisée, des dialectes

- La base du langage (fonctions `G`, `M`, adresses `X Y Z F S T`) est décrite par la
  norme **ISO 6983-1**. En Allemagne, Siemens se réfère à son équivalent historique,
  la norme **DIN 66025**.
- Chaque constructeur de CN y ajoute **son propre langage évolué**. Chez Siemens :
  variables, boucles, sous-programmes avec paramètres, actions synchrones, etc.
  C'est l'objet de [02 — Langage SINUMERIK](../02-sinumerik/README.md).
- Les constructeurs de machines ajoutent encore **leurs propres cycles**. Chez
  TRUMPF, ce sont les cycles `TC_…`, présentés dans
  [03 — Surcouches Trumpf](../03-trumpf/README.md).

Un programme écrit pour une Fanuc ne tourne donc pas tel quel sur une SINUMERIK
(voir [04 — Comparaison Fanuc](../04-comparaison-fanuc.md)).

## Vocabulaire minimal

| Terme | Signification |
|---|---|
| **Axe** | Un degré de liberté piloté (X, Y, Z linéaires ; A, B, C rotatifs) |
| **Interpolation** | Calcul par la CN des points intermédiaires pour suivre une droite, un cercle… en coordonnant plusieurs axes |
| **Avance (F)** | Vitesse de déplacement le long de la trajectoire programmée |
| **Origine pièce** | Point de référence choisi sur la pièce, à partir duquel les cotes sont exprimées |
| **Modal** | Une instruction qui reste active jusqu'à ce qu'une autre l'annule (ex. `G1`) |
| **Non modal** | Une instruction active seulement dans son bloc (ex. `G4` temporisation) |

Les définitions complètes sont dans le [glossaire](../../references/glossaire.md).

## Spécificités d'une CN laser

Sur une machine de découpe laser, il n'y a pas de broche ni d'outil qui tourne.
L'« outil » est le faisceau, et le programme doit en plus gérer :

- l'**allumage/extinction** du laser et le perçage (amorçage) ;
- la **technologie de coupe** (puissance, gaz, pression, distance buse-tôle),
  normalement prise dans des tables du constructeur ;
- la **régulation de hauteur** de la tête au-dessus de la tôle ;
- la **saignée** (largeur de matière enlevée), compensée par la
  [correction de rayon](../02-sinumerik/correction-saignee.md) ou directement par la
  technologie et la FAO (⚠️ selon la machine).

Chez TRUMPF, ces fonctions passent en grande partie par les cycles `TC_…`.

---

**Statut** : ✅ notions générales (ISO 6983-1, DIN 66025, architecture NCK / PLC / HMI).
**Source** : SIEMENS, *SINUMERIK 840D sl — Manuel de programmation, Notions de base*
(chapitres d'introduction) ; norme ISO 6983-1. Voir [sources](../../references/sources.md).
