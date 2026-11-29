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

## Cinématique

| Axe | Type | Rôle |
|---|---|---|
| X, Y, Z | Linéaires | Position du point de focalisation dans l'espace |
| B, C | Rotatifs, sur la tête | Orientation du faisceau par rapport à la pièce |
| Axes additionnels | Selon les options | Plateau tournant, axe rotatif pour tubes, changeur de palettes… ⚠️ |

Pour piloter une tête orientable, la CN doit transformer des coordonnées pièce
(position + orientation de l'outil) en positions d'axes machine. C'est le rôle de la
**transformation 5 axes** (`TRAORI`, voir [5 axes](../02-sinumerik/5-axes.md)). Sur
une machine TRUMPF, la transformation est configurée par le constructeur, et les
programmes 3D sont normalement générés par la FAO.

⚠️ Les noms exacts des axes rotatifs et leurs courses sont à relever sur votre
machine.

## Source laser

Ce type de machine utilise une **source laser à solide** (gamme TRUMPF TruDisk ou
TruFiber selon la configuration). Le faisceau arrive à la tête par une **fibre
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

Voir aussi [Spécificités d'une machine 5 axes](../03-trumpf/specificites-5-axes.md).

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
| Axes rotatifs (noms, courses) | à compléter | ⚠️ |
| Type et puissance de la source | à compléter | ⚠️ |
| Version du logiciel CN (SINUMERIK) | à compléter | ⚠️ |
| Version de la FAO TRUMPF | à compléter | ⚠️ |
| Options installées (soudage, axe rotatif, capteur…) | à compléter | ⚠️ |

---

**Statut** : ✅ machine laser 5 axes TRUMPF pour la découpe 3D/2D et le soudage, commande
SINUMERIK 840D sl (contexte utilisateur). ⚠️ Toutes les caractéristiques chiffrées
et les options.
**Source** : documentation commerciale TRUMPF des machines laser 5 axes (voir
[sources](../../references/sources.md)) ; documentation livrée avec la machine.
