# 01 — Base ISO

[← 00 — Introduction](../00-introduction/README.md) · [Sommaire](../../README.md) · Suivant : [02 — Langage SINUMERIK →](../02-sinumerik/README.md)

Les instructions de base, héritées de la norme ISO / DIN, avec leur comportement
précis sur SINUMERIK 840D sl. C'est le minimum à maîtriser pour lire n'importe quel
programme.

| Fiche | Instructions |
|---|---|
| [Déplacements](deplacements.md) | `G0`, `G1`, `G2`, `G3` (centre `I`/`J`/`K`) |
| [Plans, cotation, unités](plans-cotes-unites.md) | `G17`/`G18`/`G19`, `G90`/`G91`, `AC()`/`IC()`, `G70`/`G71`, `G700`/`G710` |
| [Fonctions M](fonctions-m.md) | `M0`, `M1`, `M2`/`M30`, `M17` |
| [Avance, blocs, commentaires](avance-blocs-commentaires.md) | `F` (`G93`/`G94`/`G95`), `N`, `;`, `/`, `MSG` |

## En-tête type à retenir

```gcode
N10 G17 G90 G71 G94     ; plan XY, absolu, mm, avance en mm/min
N20 G54                 ; origine piece (voir 02 - Origines et frames)
```

Ne jamais supposer l'état laissé par le programme précédent : ces fonctions sont
modales.
