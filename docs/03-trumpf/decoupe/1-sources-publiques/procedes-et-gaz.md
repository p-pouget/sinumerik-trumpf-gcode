# Découpe laser : procédés et gaz de coupe

[← Sources publiques](README.md)

> Partie 1 : **sources publiques**. Ces fiches résument des pages publiques (TRUMPF,
> normes, presse technique), avec nos mots. Ce qui est propre à **votre** machine
> (cycles, paramètres, technologie) est dans la partie 2, à constituer avec la doc
> livrée avec la machine ([doc machine](../2-doc-machine/README.md)).

## Trois procédés, trois rôles du gaz

| Procédé | Gaz (source TRUMPF) | Rôle du gaz | Effet sur la coupe |
|---|---|---|---|
| **Oxycoupage** | Oxygène, jusqu'à 6 bar | Le métal chauffé **brûle** dans l'oxygène : la réaction apporte une énergie annoncée jusqu'à cinq fois celle du laser | Coupe rapide de l'acier ; bord oxydé |
| **Coupe par fusion** | Azote ou argon, de 2 à 20 bar | Gaz **inerte** : il chasse le métal fondu et protège le bord de l'air | Bord sans oxyde, peu ou pas de reprise ; le laser fournit seul l'énergie, donc des vitesses comparables seulement sur tôle mince |
| **Sublimation** | Azote, argon ou hélium, de 1 à 3 bar | Gaz de **protection** seulement : le métal est vaporisé, la pression de vapeur chasse la matière | Très bonne qualité de bord, mais plus d'énergie et coupe plus lente ; rare en tôlerie, courant sur non-métaux |

TRUMPF décrit aussi un **mélange azote + oxygène** qui réduit les bavures sur acier doux et
aluminium, selon le matériau, pour des épaisseurs d'environ 6 à 12 mm.

**Perçage** : en coupe par fusion, il est plus difficile. Certaines machines percent à
l'**oxygène**, puis passent à l'**azote** pour couper. Les modes de perçage de la machine
(⚠️) se relèvent avec le [modèle de cycle](../2-doc-machine/modele-cycle-tc.md).

## Ce qui influe sur la coupe (source TRUMPF)

- position et diamètre du point focal (souvent moins de 0,5 mm) ;
- puissance du laser, mode continu ou pulsé ;
- diamètre de la buse ;
- **vitesse de coupe** : mal réglée, elle donne rugosité et bavures ;
- polarisation : avec un laser CO2 polarisé linéairement, la qualité dépend du sens de
  coupe ; avec un laser à solide, non.

## Et dans le programme ?

- Sur une machine TRUMPF, le gaz, sa pression, la puissance et le point focal viennent de
  la **technologie** (tables de technologie) et des **cycles `TC_…`**, pas d'instructions
  Siemens écrites à la main. Comment le gaz est commandé (cycle, fonction M, automate) :
  ⚠️ non décrit publiquement ; à documenter avec la doc machine (modèle
  [technologie de coupe](../2-doc-machine/modele-technologie-coupe.md)).
- Voir aussi [Ce que le programme peut régler](reglages-programme.md) et
  [Piloter un laser sans cycles constructeur](../../../02-sinumerik/laser-sans-cycles.md).

**Statut** : ✅ procédés, gaz et pressions (pages publiques TRUMPF) / ⚠️ commande du gaz et
technologie sur la machine.
**Source** : TRUMPF, pages [Découpe laser](https://www.trumpf.com/en_GB/applications/laser-cutting/), [Coupe par fusion](https://www.trumpf.com/en_GB/applications/laser-cutting/fusion-cutting/) et
[Sublimation](https://www.trumpf.com/en_GB/solutions/applications/laser-cutting/sublimation-cutting/) (consultées en décembre 2026).
