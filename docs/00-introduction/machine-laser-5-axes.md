# La machine laser 5 axes

[← La SINUMERIK 840D sl](sinumerik-840d-sl.md) · Suivant : [Structure d'un programme →](structure-programme.md)

> Cette fiche décrit la machine **en termes généraux**. Les valeurs chiffrées
> (courses, puissance, options) varient selon la configuration achetée. Elles sont
> marquées ⚠️ tant qu'elles n'ont pas été relevées sur la fiche technique de **votre**
> machine. Aucun numéro de série ni paramètre machine ne doit figurer ici.

## Qu'est-ce que c'est ?

Une **machine laser 5 axes TRUMPF** sert à la **découpe 3D** (pièces embouties, tubes, profilés formés), à la **découpe 2D** et au
**soudage laser**. La tête laser se déplace et s'oriente autour de la pièce. C'est
toute la différence avec une machine de découpe de tôle à plat, où la tête reste
verticale.

## 2D et 3D dans ce dépôt

Les exemples et les fiches emploient ces deux mots dans un sens précis :

| Terme | Sens dans ce dépôt | Axes |
|---|---|---|
| **2D** | **Tôle à plat** : la tête reste verticale ; on pilote `X`, `Y` **et `Z`** (hauteur de sécurité, hauteur de coupe, dégagement) | `X`, `Y`, `Z` |
| **3D** | **5 axes simultanés** : la tête (`B`, `C`) **pivote pendant la coupe** ; **6 axes** si le vireur `C1` tourne en même temps. La façon de programmer la tête (axes `B`/`C`, transformation `TRAORI`…) dépend du programme | `X`, `Y`, `Z`, `B`, `C` (+ `C1`) |

Ne sont **pas** de la 3D au sens du dépôt : le **3+2** seul (tête inclinée fixe sur une
face inclinée) et le **tube indexé** seul (tête verticale, tube tourné entre deux
découpes). Ces techniques servent d'étape dans certains exemples. Voir l'[index des
exemples](../../exemples/README.md).

## Cinématique

Noms d'axes de la machine de référence de ce dépôt (🔧 relevés sur machine,
décembre 2026). Les exemples utilisent ces noms.

| Axe | Type | Rôle |
|---|---|---|
| `X`, `Y`, `Z` | Linéaires | Position du point de focalisation dans l'espace |
| `B`, `C` | Rotatifs, sur la tête | Orientation du faisceau par rapport à la pièce (5 axes) |
| `C1` | Rotatif, **vireur** | Rotation de la pièce, par exemple un tube, autour de son axe |

En 5 axes avec le vireur, la machine pilote donc **X, Y, Z, B, C et C1**.

> ⚠️ Siemens distingue les **noms d'axes de canal**, utilisés dans les programmes, et
> les **noms d'axes machine**, souvent `X1`, `Y1`, `Z1`… dans les manuels. Vérifier
> que `C1` est bien le nom sous lequel le vireur se programme, et non le nom d'axe
> machine d'un autre axe.

Pour piloter une tête orientable, il y a deux façons de faire :

- le programme donne directement les angles `B`, `C` et les cotes qui vont avec, que la
  **FAO** a calculés (c'est le format des exemples 3D du dépôt) ;
- ou la CN calcule elle-même les axes à partir de la position de la pointe et de
  l'orientation de l'outil, avec une **transformation 5 axes** (`TRAORI`, voir
  [Orientation de la tête](../02-sinumerik/orientation-tete.md) et l'exemple 15).

⚠️ La façon dont la machine TRUMPF et sa FAO pilotent la tête est à vérifier : ne pas
supposer `TRAORI`. Les programmes 3D sont normalement générés par la FAO.

⚠️ Les **courses** et butées des axes rotatifs (`B`, `C`, `C1`) restent à relever. Le
rôle exact du vireur dans les programmes TRUMPF (axe de positionnement, axe de la
trajectoire, transformation pour tube) est à confirmer. Sur une autre machine, les noms
d'axes peuvent différer : ils sont définis par le constructeur.

## Source laser

Ce type de machine utilise une **source laser à solide** (laser à disque ou à fibre,
selon la configuration). Le faisceau arrive à la tête par une **fibre
optique**. ⚠️ Le type et la puissance de la source de votre machine sont à relever.

## Chaîne de programmation

```
 Modèle 3D (CAO)
      │
      ▼
 FAO TRUMPF (logiciel 3D)   ──▶  programme CN (.MPF) + sous-programmes
      │                                    │
      │                                    ▼
      │                         SINUMERIK 840D sl (cycles TC_…)
      ▼
 Teach-in / retouches sur la machine (selon les options)
```

- **FAO TRUMPF 3D** : le logiciel de FAO de TRUMPF pour la programmation 3D hors
  ligne. Il génère des programmes qui contiennent déjà les appels aux cycles
  `TC_…` et les orientations de la tête.
- **Programmation et retouches sur la machine** : selon la configuration, il est
  possible d'apprendre des points (teach-in) ou de corriger des programmes
  directement sur la commande. ⚠️ Les fonctions disponibles sur votre machine sont à
  vérifier.

Voir aussi [Spécificités d'une machine 5 axes](../03-trumpf/decoupe/1-sources-publiques/specificites-5-axes.md).

## Ce que ça implique pour la programmation

1. **En 3D, on n'écrit presque jamais un programme complet à la main.** La FAO le
   génère. Ce dépôt aide surtout à **lire, comprendre, retoucher et instrumenter**
   ces programmes : ajouter un log, une boucle, un contrôle.
2. **Les cycles TRUMPF passent avant tout.** L'allumage du laser, la technologie de
   coupe et la régulation de hauteur passent par les cycles `TC_…`. Il ne faut pas
   les remplacer par des commandes Siemens « brutes ».
3. **Une erreur d'orientation en 5 axes peut provoquer une collision** entre la
   tête et la pièce ou le montage. Simulez systématiquement (voir
   [sécurité](../06-securite-bonnes-pratiques.md)).

## Sécurité laser

Les sources de ce type relèvent de la **classe laser 4** : le rayonnement, direct
ou réfléchi, est dangereux pour les yeux et la peau. La cabine fermée de la machine
est conçue pour protéger l'opérateur. **Ne jamais shunter** une sécurité de porte ou
de cabine. ⚠️ La classe de la machine complète figure dans sa documentation et sur
son étiquetage.

## À relever sur votre machine (sans données confidentielles)

| Élément | Valeur | Statut |
|---|---|---|
| Courses X / Y / Z | à compléter | ⚠️ |
| Noms des axes rotatifs | `B`, `C` (tête), `C1` (vireur) | 🔧 |
| Courses des axes rotatifs | à compléter | ⚠️ |
| Type et puissance de la source | à compléter | ⚠️ |
| Version du logiciel CN (SINUMERIK) | à compléter | ⚠️ |
| Version de la FAO TRUMPF | à compléter | ⚠️ |
| Options installées (soudage, capteur…) | à compléter (vireur `C1` : présent 🔧) | ⚠️ |

---

**Statut** : ✅ machine laser 5 axes TRUMPF pour la découpe 3D/2D et le soudage, commande
SINUMERIK 840D sl (contexte utilisateur). ⚠️ Toutes les caractéristiques chiffrées
et les options.
**Source** : documentation commerciale TRUMPF des machines laser 5 axes (voir
[sources](../../references/sources.md)) ; documentation livrée avec la machine.
