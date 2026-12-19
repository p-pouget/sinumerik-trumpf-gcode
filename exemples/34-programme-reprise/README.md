# Exemple 34 — Programme prêt pour la reprise

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Écrire un programme qui **reprend proprement** après une interruption (recherche de bloc) :
chaque contour remet lui-même son état complet ; une **petite pièce** est interdite à la
reprise (`IPTRLOCK`) ; une **encoche courte** est protégée des arrêts « doux »
(`DELAYFSTON`).

## Fichiers

| Fichier | Rôle |
|---|---|
| [`REPRISE_2D.MPF`](REPRISE_2D.MPF) | Trois contours, état complet en tête de chacun, `IPTRLOCK`/`IPTRUNLOCK`, `DELAYFSTON`/`DELAYFSTOF` |
| [`REPRISE_3D.MPF`](REPRISE_3D.MPF) | **Version 3D** — même structure, contours coupés tête inclinée qui pivote |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| État complet à chaque contour (point de reprise) | N100, N200, N300 | [Recherche de bloc](../../docs/02-sinumerik/recherche-bloc.md) |
| Reprise interdite : `IPTRLOCK`, `IPTRUNLOCK` | N205, N270 | [Recherche de bloc](../../docs/02-sinumerik/recherche-bloc.md) |
| Portion protégée des arrêts doux : `DELAYFSTON` | N320, N360 | [Interruptions](../../docs/02-sinumerik/interruptions.md) |

## Points clés

- **Chaque contour commence par l'état complet** (`G17 G90 G40 G64 G94`) et une approche en
  absolu : une recherche de bloc qui part de là retrouve un état connu.
- **`IPTRLOCK`** : si le programme est interrompu pendant la petite pièce, la reprise
  (SERUPRO) repart du bloc qui précède le contour, pas du milieu.
- **`DELAYFSTON`** : un arrêt doux (arrêt programme, bloc à bloc) n'agit qu'à la fin de
  l'encoche ; RESET et alarmes agissent toujours tout de suite. Pas de `M0` dans la portion.
- Méthode générale : [Recherche de bloc](../../docs/02-sinumerik/recherche-bloc.md).

## Risques et limites

- ⚠️ Reprise réelle sur la machine TRUMPF (laser, gaz, technologie) : à vérifier.
- ⚠️ L'ESR (retrait d'urgence) est aussi reporté dans une portion `DELAYFSTON` : garder la
  portion très courte.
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

La même structure, avec des contours coupés tête inclinée : chaque contour repart tête
droite (`B0 C0`) à l'approche, ce qui fait aussi partie de l'état à rétablir.

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris ; `F`
  n'est écrit que quand il change. Sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche. ⚠️ À vérifier sur la machine. Les cotes sont celles du contour : la FAO
  calcule les cotes réelles.
- Dégagement : une ligne qui ne change que `Z` (angles répétés), puis une ligne qui remet
  la tête droite.

## Statut des instructions utilisées

✅ `IPTRLOCK`, `IPTRUNLOCK`, `DELAYFSTON`, `DELAYFSTOF`, états modaux (*Notions complémentaires* 03/2013, §10.7, §10.8 ; *Fonctions de base* 06/2019, §2.7)
⚠️ reprise laser sur la machine ; ESR ; cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ axes rotatifs dans un `G1`, `F` modal (*Notions de base* §7.1, §8.3)
⚠️ convention `B`/`C` ; cotes réelles calculées par la FAO ; version 3D non testée en simulation.
