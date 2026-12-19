# Documentation

[← Sommaire](../README.md)

Documentation du G-code SINUMERIK (doc 840D sl) pour machine laser, du plus simple au plus
avancé. Chaque instruction suit le même modèle de fiche : rôle, syntaxe, paramètres,
**exemple 2D**, **exemple 3D**, où l'insérer, pièges, disponibilité, statut ✅/⚠️ et
source.

**2D et 3D** : dans tout le dépôt, *2D* = tôle à plat (`X`, `Y`, `Z`, tête verticale) et
*3D* = 5 axes simultanés (la tête pivote pendant la coupe ; 6 axes avec `C1`). Chaque
fiche des sections 01 et 02 a un exemple 2D et un exemple 3D de même niveau
([définitions](00-introduction/machine-laser-5-axes.md#2d-et-3d-dans-ce-dépôt)).

## Sections

| Section | Contenu |
|---|---|
| [00 — Introduction](00-introduction/README.md) | Commande numérique, SINUMERIK 840D sl, machine laser 5 axes (axes `X Y Z B C` + vireur `C1`), structure d'un programme |
| [01 — Base ISO](01-base-iso/README.md) | `G0`–`G3`, plans, cotation `G90`/`G91`/`IC()`, unités, fonctions M et H, avance, blocs, adresses |
| [02 — Langage SINUMERIK](02-sinumerik/README.md) | Arcs avancés, frames et frames 3D, correction de saignée, trajectoire et vitesse (`ACC`, `OVR` 🔧), variables, structures de contrôle, sous-programmes, fichiers, variables système, actions synchrones, interruptions, outils, points fixes, orientation de la tête (5 axes), tube et vireur `C1`, régulation de distance `CLC`, splines et hélice, zones de travail et de protection, macros, alarmes, laser sans cycles constructeur, mesure par palpeur, recherche de bloc, état au reset, données temps réel |
| [03 — Surcouches Trumpf](03-trumpf/README.md) | Par procédé ([découpe](03-trumpf/decoupe/README.md), [soudage](03-trumpf/soudage/README.md), [mesure](03-trumpf/mesure/README.md)), chacun en deux parties : sources publiques, et modèles de fiches pour la doc machine (privée) ; sécurité laser ; guide d'extraction |
| [04 — Comparaison Fanuc](04-comparaison-fanuc.md) | Équivalences Fanuc / SINUMERIK, mode ISO Dialect |
| [05 — Sujets avancés](05-avance/README.md) | OPC UA, SINUMERIK Edge, Run MyScreens, Run MyHMI, Run MyCC, Run MyVirtual Machine et SinuTrain, écrans de SINUMERIK Operate, récupérer des données, sauvegarde et transfert, cybersécurité |
| [06 — Sécurité](06-securite-bonnes-pratiques.md) | Chaîne de validation, pièges dangereux, niveaux d'accès |

## Parcours de lecture

- [Parcours 5 axes](parcours-5-axes.md) : ordre des fiches et des exemples utiles pour le
  5 axes : la tête qui pivote en coupant, et le vireur `C1` (6 axes).

## Où trouver le reste

- Programmes d'exemple en 2D (tôle à plat) et en 3D (5 axes) : [exemples](../exemples/README.md)
- Syntaxes en une ligne : [aide-mémoire](../references/aide-memoire.md)
- Sources (manuels Siemens 03/2013, sections `§`) : [sources](../references/sources.md)
- Termes : [glossaire](../references/glossaire.md)
- Reste à faire : [README principal](../README.md#à-faire)
- Ce qui est confirmé ou non : [état des vérifications](../etat-des-verifications.md)
