# Soudage laser : conduction et soudage profond

[← Sources publiques](README.md)

> Partie 1 : **sources publiques**. Ces fiches résument des pages publiques (TRUMPF,
> normes, presse technique), avec nos mots. Ce qui est propre à **votre** machine
> (cycles, paramètres, technologie) est dans la partie 2, à constituer avec la doc
> livrée avec la machine ([doc machine](../2-doc-machine/README.md)).

## Deux régimes

| | Soudage par conduction | Soudage profond (*keyhole*) |
|---|---|---|
| Principe | Le faisceau fond les pièces le long du joint ; la chaleur entre par conduction | Au-delà d'une densité de puissance d'environ 1 MW/cm², le métal se vaporise : un **capillaire de vapeur** (*keyhole*), entouré de métal fondu, avance avec le faisceau |
| Profondeur | De quelques dixièmes de mm à 1 mm, limitée par la conductivité thermique | Jusqu'à 10 fois la largeur, jusqu'à 25 mm |
| Forme | Toujours plus large que profonde ; surface lisse | Étroite et profonde ; petite zone affectée par la chaleur, peu de déformation |
| Usage | Parois minces, angles visibles de boîtiers, électronique | Soudures profondes, plusieurs tôles à la fois |

**Passage de l'un à l'autre** : si la chaleur ne s'évacue pas assez vite, la température
dépasse celle de vaporisation et le soudage par conduction devient un soudage profond.

## Et dans le programme ?

- Sur une machine qui coupe et soude, la trajectoire s'écrit avec le même langage
  (déplacements, orientation de la tête) ; puissance, gaz de protection et paramètres de
  soudage viennent de la technologie et des cycles TRUMPF : ⚠️ non décrits publiquement ;
  à documenter avec la doc machine ([modèle](../2-doc-machine/modele-parametres-soudage.md)).
- La **mesure de profondeur** du capillaire est décrite dans
  [Capteurs et mesure](../../mesure/1-sources-publiques/capteurs-et-mesure.md).

**Statut** : ✅ principes et ordres de grandeur (pages publiques TRUMPF) / ⚠️ soudage sur
la machine (présence de la fonction, cycles, paramètres).
**Source** : TRUMPF, [Soudage par conduction](https://www.trumpf.com/en_GB/solutions/applications/laser-welding/heat-conduction-welding/) et [Soudage profond](https://www.trumpf.com/en_GB/applications/laser-welding/tiefschweissen/)
(consultées en décembre 2026).
