# TRUMPF — Découpe laser

[← Surcouches Trumpf](../README.md)

Programmation de la **découpe laser** sur machine TRUMPF sous SINUMERIK 840D sl :
cycles `TC_…` et spécificités de la découpe 3D en 5 axes.

> **Tous les rôles de cycles sont ⚠️** tant qu'ils ne sont pas confirmés par une source
> officielle. La documentation TRUMPF de la machine n'est pas disponible pour ce dépôt :
> on ne s'appuie que sur des sources publiques ([sources](../../../references/sources.md)).
> Aucun paramètre de cycle n'est inventé (règles du [CLAUDE.md](../../../CLAUDE.md)).

## Fiches

| Fiche | Contenu |
|---|---|
| [Cycles TC_ (2D et tubes)](cycles-tc-2d.md) | Nom, rôle supposé et place dans le programme des cycles de découpe connus |
| [Spécificités d'une machine 5 axes](specificites-5-axes.md) | Découpe 3D, programmes de la FAO TRUMPF, ce qu'on peut retoucher à la main |
| [Ce que le programme peut régler](reglages-programme.md) | Ce qui vient de la technologie TRUMPF, ce qui reste réglable : `OVR`, `OVRRAP`, `ACC` |

## À venir

Prévu dans la [feuille de route](../../../feuille-de-route.md), à rechercher dans les
sources publiques TRUMPF (pas de documentation TRUMPF disponible) :

- Gaz de coupe : comment il est commandé
- Recul à l'approche : origine et moyens de le limiter
- Table de technologie en cours de programme, paramètres de `TC_LASER_ON`
- Régulation de hauteur, modes de perçage, ordre de découpe et imbrication

Points à confirmer : [a-verifier.md](../a-verifier.md).
