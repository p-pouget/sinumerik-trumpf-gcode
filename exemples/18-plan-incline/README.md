# Exemple 18 — Plan incliné, biseau en 5 axes

[← Exemples](../README.md) · Voir aussi : [parcours 5 axes](../../docs/parcours-5-axes.md)

**Versions** : 2D : — · 3D : tête qui pivote en coupant, sur une face inclinée · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.
>
> ⚠️ **5 axes : risque de collision.** Le repère est incliné **et** la tête pivote
> pendant la coupe. Simuler **avec le montage réel**.

## But

Découper une **fenêtre de 40 × 20 mm sur une face inclinée à 30°**.

1. On **incline le repère** sur la face (`TRANS`, puis `AROTS`) : c'est la technique
   dite « 3+2 », qui sert ici d'étape de préparation.
2. Dans ce repère, on programme le contour : les côtés gauche et droit sont coupés tête
   perpendiculaire à la face, les côtés haut et bas **en biseau de 15°**, et la tête
   **pivote à chaque angle pendant la coupe**. C'est ce qui fait de cet exemple un
   5 axes simultané.

```
            repère incliné (X', Y' dans la face)
                 ┌────────┐
               ╱ │fenêtre │ ╱     haut et bas en biseau (B45 / B15),
     ────────╱───┴────────┴╱──────   gauche et droite perpendiculaires (B30)
     arête en X50 Y0 Z20             face inclinée à 30°
```

## Fichier

| Fichier | Rôle |
|---|---|
| [`PLAN_INCLINE_3D.MPF`](PLAN_INCLINE_3D.MPF) | **Version 3D** — repère incliné, puis fenêtre dont deux côtés en biseau, tête qui pivote en coupant |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Origine sur l'arête de la face : `TRANS` | N40 | [Origines et frames](../../docs/02-sinumerik/origines-frames.md) |
| Inclinaison du repère par angles solides : `AROTS` | N50 | [Frames 3D](../../docs/02-sinumerik/frames-3d.md) |
| Format FAO : `X Y Z B C` dans chaque bloc, dans le repère incliné | N90–N220 | [Déplacements](../../docs/01-base-iso/deplacements.md) |
| Pivot à chaque angle, sur place | N130, N150, N170, N190 | [Déplacements](../../docs/01-base-iso/deplacements.md) |

## Points clés

```gcode
N40 TRANS X50 Y0 Z20         ; origine sur l'arete de la face (seul dans son bloc)
N50 AROTS X0 Y30             ; plan G17 incline de 30 deg (angles solides, 12.5)
N120 G1 X10.000 Y30.000 Z1.000 B30.000 C-90.000 F1500   ; cote gauche, perpendiculaire
N130 G1 X10.000 Y30.000 Z1.000 B45.000 C-90.000 F1000   ; angle : la tete pivote sur place
N140 G1 X50.000 Y30.000 Z1.000 B45.000 C-90.000 F1500   ; cote haut, en biseau
```

- **Chaque instruction de frame est seule dans son bloc** (*Notions de base*, §12.2).
- **`ROTS`/`AROTS` ne déplacent pas l'origine** : on la place d'abord avec `TRANS`
  (§12.5).
- **Deux angles solides au plus** : un troisième est interdit (§12.5).
- **Angles de tête** : `X Y Z` sont dans le repère incliné, `B` et `C` sont des angles de
  la machine. Convention supposée : `C-90` = la tête penche vers `-Y`. `AROTS X0 Y30` tourne le plan
  autour de `X` (§12.5) : la face monte vers `+Y`, et sa perpendiculaire penche de 30° vers
  `-Y` ; `B30` = perpendiculaire à la face, `B45` / `B15` = biseau de 15°
  dans ce plan. ⚠️ À vérifier sur la machine.
- **Format FAO** : chaque bloc donne `X Y Z B C` ; `F` modal. Sur la machine, la FAO
  calcule les cotes qui vont avec chaque angle.
- **Hauteurs** : `Z1.000` et `Z30.000` sont des valeurs d'exemple, mesurées
  perpendiculairement à la face, suivies de la ligne `>>> TRUMPF` régulation de hauteur.
- On annule le repère à la fin (`TRANS`) pour que le programme suivant parte d'un
  repère sain.

## Risques et limites

- ⚠️ **Sens et définition des angles solides** : contrôler en simulation que la face
  est inclinée du bon côté (§12.5).
- ⚠️ **Angles de tête dans un repère incliné** : le repère ne change pas les angles
  `B`/`C` (à confirmer). Le côté vers lequel la tête penche en biseau dépend du sens
  d'inclinaison : à contrôler en simulation.
- ⚠️ **Pivot à l'angle, laser allumé** : l'effet sur la coupe (surchauffe de l'angle)
  est un réglage technologique.
- ⚠️ **Biseau sans correction de saignée** (`G41`/`G42`) : la compensation avec une tête
  inclinée n'est pas établie.
- Alternative pour les pièces sur un porte-pièce orientable : `PAROT` (voir
  [Frames 3D](../../docs/02-sinumerik/frames-3d.md)).

## Statut des instructions utilisées

✅ `TRANS`, `AROTS`, axes rotatifs dans un `G1`, `F` modal (*Notions de base* 03/2013, §7.1, §12.2, §12.5)
⚠️ angles de tête dans le repère incliné ; convention des axes `B`/`C` ; pivot laser allumé ; correction de saignée en biseau ; hauteurs ; cycles TRUMPF non écrits ; exemple non testé en simulation.
