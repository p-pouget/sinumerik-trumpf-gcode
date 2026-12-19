# Exemple 27 — Zones de protection

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Protéger un **montage** posé sur la table (60 × 60 mm, valeurs d'exemple) : définir une
**zone de protection** du canal avant de couper à côté. Si un déplacement entrait dans la
zone, la CN l'arrêterait.

## Fichiers

| Fichier | Rôle |
|---|---|
| [`ZONES_PROTECTION_2D.MPF`](ZONES_PROTECTION_2D.MPF) | `CPROTDEF` … `EXECUTE`, contrôle d'erreur, `CPROT` actif puis inactif |
| [`ZONES_PROTECTION_3D.MPF`](ZONES_PROTECTION_3D.MPF) | **Version 3D** — même zone, la tête penche vers le montage en coupant |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Définition de zone : `CPROTDEF`, `EXECUTE` | N30–N36 | [Zones de travail](../../docs/02-sinumerik/zones-travail.md) |
| Activation : `CPROT` | N70, N170 | [Zones de travail](../../docs/02-sinumerik/zones-travail.md) |
| Arrêt si la définition échoue | N40–N60 | [Alarmes et messages](../../docs/02-sinumerik/alarmes-messages.md) |

## Points clés

- **Entre `CPROTDEF` et `EXECUTE`, les blocs décrivent la zone** (contour en `X Y`, limites
  en `Z` dans `CPROTDEF`) : ils ne sont pas exécutés. Ne pas y programmer `Z` (piège de la
  fiche). C'est la seule exception à la règle « tous les axes dans chaque bloc ».
- La zone est désactivée à la fin (`CPROT(1, 0, …)`).
- Pour aller plus loin, l'**évitement de collision** (`COLLPAIR`, `PROTS`, option) surveille
  un modèle de la machine ; il n'est pas utilisé ici ([fiche](../../docs/02-sinumerik/zones-travail.md)).

## Risques et limites

- ⚠️ Zones déjà définies par TRUMPF (tête, montages) : à vérifier avant d'en ajouter.
- La zone protège la **buse** au point programmé ; le corps de la tête n'est pas décrit ici.
- Cycles TRUMPF non écrits.

## Hauteur `Z`

Chaque programme pilote `Z` (`Z0` sur le dessus de la pièce) : montée sur place au
début, montée à `HAUT_SECU` avant tout déplacement, descente verticale à `HAUT_COUPE`,
remontée après chaque contour. Ces hauteurs sont des **valeurs d'exemple** ; la ligne
`; >>> TRUMPF : regulation de hauteur` rappelle que la hauteur réelle vient de la
régulation de hauteur ⚠️. Voir les [conventions communes](../README.md#conventions-communes).

## Version 3D — tête qui pivote en coupant (5 axes)

> ⚠️ **5 axes** : la tête pivote pendant la coupe. Risque de collision tête / pièce /
> montage : simuler avec la pièce et le montage réels, puis marche à vide
> (`OVRRAP=25` dans le programme).

Le contour est coupé tête inclinée, qui penche **vers le montage** sur le côté proche : c'est
le cas où la protection compte le plus.

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris ; `F`
  n'est écrit que quand il change. Sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche. ⚠️ À vérifier sur la machine. Les cotes sont celles du contour : la FAO
  calcule les cotes réelles.
- Dégagement : une ligne qui ne change que `Z` (angles répétés), puis une ligne qui remet
  la tête droite.
- ⚠️ La zone surveille le point programmé, pas le volume de la tête inclinée.

## Statut des instructions utilisées

✅ `CPROTDEF`, `EXECUTE`, `CPROT` (*Notions complémentaires* 03/2013, §3.1, §3.2)
⚠️ zones TRUMPF existantes ; dimensions d'exemple ; cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ axes rotatifs dans un `G1`, `F` modal (*Notions de base* §7.1, §8.3)
⚠️ convention `B`/`C` ; cotes réelles calculées par la FAO ; version 3D non testée en simulation.
