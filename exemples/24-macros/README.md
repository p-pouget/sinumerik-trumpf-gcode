# Exemple 24 — Macros

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Rendre un programme **plus lisible** avec des macros `DEFINE … AS` : des mots de
déplacement nommés (`RAPIDE`, `COUPE`, et `PIVOT` en 3D) et une largeur calculée à partir de la longueur.

## Fichiers

| Fichier | Rôle |
|---|---|
| [`MACROS_2D.MPF`](MACROS_2D.MPF) | Trois macros, rectangle `LONG` × `LARGE` |
| [`MACROS_3D.MPF`](MACROS_3D.MPF) | **Version 3D** — mêmes macros, contour coupé tête inclinée qui pivote |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Macro : `DEFINE … AS` | en-tête | [Macros](../../docs/02-sinumerik/macros.md) |
| Macro avec un calcul | en-tête, N130–N140 | [Macros](../../docs/02-sinumerik/macros.md) |

## Points clés

- **Une macro est remplacée par son texte** avant l'exécution : `COUPE X…` devient
  `G1 G94 F2000 X…`.
- Les noms de macro suivent les mêmes règles que les variables (deux lettres en tête, pas
  une adresse CN) et ne doivent pas cacher une instruction existante.
- Les cotes sont écrites à 3 décimales à la main : les blocs avec macro gardent le format
  FAO (tous les axes, une ligne = un mouvement).
- Exemple plus poussé (macro calculée selon `C1`) : [exemple 26](../26-correctif-x-c1/).

## Risques et limites

- ⚠️ Les macros peuvent être limitées en nombre ou réservées par le constructeur : à vérifier.
- Une macro cache ce qu'elle fait : la garder courte et la commenter.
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

Les mêmes macros, avec un contour coupé tête inclinée qui pivote d'un côté à l'autre.

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris ; `F`
  n'est écrit que quand il change. Sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche. ⚠️ À vérifier sur la machine. Les cotes sont celles du contour : la FAO
  calcule les cotes réelles.
- Dégagement : une ligne qui ne change que `Z` (angles répétés), puis une ligne qui remet
  la tête droite.

## Statut des instructions utilisées

✅ `DEFINE … AS` (*Notions complémentaires* 03/2013, §1.25)
⚠️ nombre de macros et noms réservés sur la machine ; cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ axes rotatifs dans un `G1`, `F` modal (*Notions de base* §7.1, §8.3)
⚠️ convention `B`/`C` ; cotes réelles calculées par la FAO ; version 3D non testée en simulation.
