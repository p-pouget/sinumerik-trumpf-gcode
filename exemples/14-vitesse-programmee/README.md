# Exemple 14 — Vitesse programmée

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Ralentir une **portion fine** d'un contour (petites dents) avec la correction d'avance
programmée `OVR`, et adoucir les mouvements avec `ACC`, `JERKLIM` et `VELOLIM` ; revenir
ensuite aux valeurs normales.

## Fichiers

| Fichier | Rôle |
|---|---|
| [`VITESSE_2D.MPF`](VITESSE_2D.MPF) | `OVR`, `ACC`, `JERKLIM`/`VELOLIM` sur une portion de dents |
| [`VITESSE_3D.MPF`](VITESSE_3D.MPF) | **Version 3D** — mêmes réglages, plus `JERKLIM[C]`/`VELOLIM[C]` pour adoucir les pivots de la tête |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Correction d'avance programmée : `OVR` | N130, N200 | [Conduite de trajectoire](../../docs/02-sinumerik/trajectoire-vitesse.md) |
| Accélération par axe : `ACC[axe]` | N140, N210 | [Conduite de trajectoire](../../docs/02-sinumerik/trajectoire-vitesse.md) |
| À-coup et vitesse par axe : `JERKLIM`, `VELOLIM` | N150, N220 | [Conduite de trajectoire](../../docs/02-sinumerik/trajectoire-vitesse.md) |

## Points clés

- **Tout ce qui est réduit est remis à 100 %** après la portion (N200–N225) : ces réglages
  sont modaux.
- `OVR` multiplie l'avance programmée ; le potentiomètre de l'opérateur agit en plus.
- Toutes les valeurs (50 %, 80 %) sont des **valeurs d'exemple**.

## Risques et limites

- ⚠️ Sur un laser, une vitesse réduite change la coupe (énergie par mm) : la technologie
  TRUMPF doit suivre. Réglage à voir avec la technologie.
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

Les petites dents sont coupées avec la tête qui pivote d'une dent à l'autre ;
`JERKLIM[C]` et `VELOLIM[C]` adoucissent les pivots.

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris ; `F`
  n'est écrit que quand il change. Sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche. ⚠️ À vérifier sur la machine. Les cotes sont celles du contour : la FAO
  calcule les cotes réelles.
- Dégagement : une ligne qui ne change que `Z` (angles répétés), puis une ligne qui remet
  la tête droite.

## Statut des instructions utilisées

✅ `OVR` (§7.6), `ACC` (§7.7) : *Notions de base* 03/2013 ; `JERKLIM`, `VELOLIM` (*Notions complémentaires* 03/2013, §10.10)
⚠️ effet sur la technologie laser ; cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ axes rotatifs dans un `G1`, `F` modal (*Notions de base* §7.1, §8.3)
⚠️ convention `B`/`C` ; cotes réelles calculées par la FAO ; version 3D non testée en simulation.
