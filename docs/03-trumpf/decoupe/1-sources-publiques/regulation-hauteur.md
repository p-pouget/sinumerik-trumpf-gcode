# Régulation de hauteur : principe du capteur capacitif

[← Sources publiques](README.md)

> Partie 1 : **sources publiques**. Ces fiches résument des pages publiques (TRUMPF,
> normes, presse technique), avec nos mots. Ce qui est propre à **votre** machine
> (cycles, paramètres, technologie) est dans la partie 2, à constituer avec la doc
> livrée avec la machine ([doc machine](../2-doc-machine/README.md)).

## Pourquoi régler la hauteur

La distance entre la buse et la tôle fixe la position du point focal dans la matière. Un
écart d'environ **0,1 mm** suffit à dégrader la rugosité de la saignée : la précision
visée est de cet ordre.

## Principe

La buse et la tôle forment un **condensateur**. Sa capacité augmente quand la distance
diminue (elle est proportionnelle à la surface en regard et inversement proportionnelle à
la distance). Le capteur mesure cette capacité, et la commande corrige l'axe pour garder
la distance de consigne.

| Point | Ordre de grandeur (article cité) |
|---|---|
| Plage de régulation | de 0 à 10 mm environ |
| Zone la plus précise | de 0,5 à 1,5 mm |
| Perturbations | câbles, température et humidité, projections, vapeur de zinc (acier galvanisé), plasma |

## Les limites en 3D

- Les têtes 3D sont plus fines : la surface utile de la buse, donc le signal, est bien
  plus faible qu'en 2D.
- Sur une pièce formée, les **parois proches** (angles intérieurs, bords relevés)
  augmentent la surface en regard : la régulation croit la pièce plus proche et s'écarte
  de la consigne.
- Des techniques de blindage réduisent ce défaut sans l'annuler ; la commande peut aussi
  changer de consigne selon l'endroit.

C'est pour cela que, dans les exemples du dépôt, la hauteur de coupe est une **valeur
d'exemple** suivie de la ligne `; >>> TRUMPF : regulation de hauteur, selon doc`.

## Et sur la machine ?

- Le capteur, son réglage et son pilotage sont propres à TRUMPF : ⚠️ non décrits
  publiquement ; à documenter avec la doc machine (modèle
  [réglage machine](../2-doc-machine/modele-reglage-machine.md)).
- La régulation de distance **Siemens** (`CLC`) est décrite dans la fiche
  [Régulation de distance](../../../02-sinumerik/regulation-distance.md) ; son usage sur la
  machine TRUMPF n'est pas confirmé.

**Statut** : ✅ principe et limites (article technique cité, 2003) / ⚠️ réalisation
TRUMPF et réglages de la machine.
**Source** : W. Wiesemann, « Height sensing makes sense », *Industrial Laser Solutions* /
[Laser Focus World](https://www.laserfocusworld.com/industrial-laser-solutions/article/14215281/height-sensing-makes-sense), 2003 (fabricant de capteurs, pas TRUMPF).
