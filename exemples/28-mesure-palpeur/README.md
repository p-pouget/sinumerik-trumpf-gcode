# Exemple 28 — Mesure par palpeur

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Mesurer **3 points** sur les bords d'une tôle posée de travers (deux sur le bord bas, un
sur le bord gauche), **calculer son angle et son coin réel**, y poser le repère (`TRANS`,
`AROT`), puis découper le contour à sa place réelle.

## Fichiers

| Fichier | Rôle |
|---|---|
| [`MESURE_2D.MPF`](MESURE_2D.MPF) | 3 mesures `MEAS`, contrôle, calcul de l'angle et du coin, contour corrigé |
| [`MESURE_3D.MPF`](MESURE_3D.MPF) | **Version 3D** — mêmes mesures et correction, contour coupé tête inclinée qui pivote |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Mesure avec arrêt au contact : `MEAS=1` | N110, N160, N210 | [Mesure par palpeur](../../docs/02-sinumerik/mesure-palpeur.md) |
| Résultat de mesure : `$AA_MW`, après `STOPRE` | N115–N125… | [Mesure par palpeur](../../docs/02-sinumerik/mesure-palpeur.md) |
| Le palpeur a-t-il touché ? `$AC_MEA[1]` | N130… | [Mesure par palpeur](../../docs/02-sinumerik/mesure-palpeur.md) |
| Angle et coin : `ATAN2`, `COS`, `SIN` | N300–N330 | [Variables](../../docs/02-sinumerik/variables.md) |
| Repère de la tôle : `TRANS`, `AROT RPL=` | N375, N380 | [Origines et frames](../../docs/02-sinumerik/origines-frames.md) |

## Points clés

- **Un bord droit ne donne pas un point précis de la tôle** : si la tôle est décalée le long
  du bord, le palpeur touche un autre endroit. On calcule donc la droite du bord bas (deux
  points), puis son croisement avec le bord gauche, supposé perpendiculaire.
- **Pourquoi pas `MEAFRAME` ?** Il demande trois points **précis** de la pièce (centres de
  trous, par exemple). Avec des points pris sur des bords, son résultat serait faux.
- **Le rayon du palpeur compte** : `$AA_MW` donne le centre du palpeur, pas le point de
  contact (`RAYON_PALP`, valeur d'exemple).
- **`STOPRE` après chaque mesure** : `$AA_MW` ne provoque pas d'arrêt du prétraitement ; sans
  `STOPRE`, la valeur lue serait fausse.
- **Pas de découpe si la mesure est douteuse** : palpeur qui n'a pas touché, angle ou
  décalage trop grands. La découpe est dans la branche `ELSE`, elle ne dépend pas de la
  réaction de l'alarme.
- **`TRANS` et `AROT` s'ajoutent à `G54`** : l'origine enregistrée n'est pas modifiée.
- **Hauteur de mesure sous le dessus de la tôle** (`HAUT_MES = -1`, valeur d'exemple) : la
  descente se fait **à côté** de la tôle, puis le palpeur avance vers le bord ; mesurer
  au-dessus de la tôle ne toucherait jamais son bord.

## Risques et limites

- ⚠️ **Moyen de mesure sur la machine laser** (palpeur, capteur de la buse, cycles TRUMPF) :
  à vérifier. Sans palpeur configuré, `MEAS` ne sert à rien.
- Le repère reste décalé si on ne l'annule pas : `TRANS` en N900, en hauteur.
- Le calcul suppose un coin à 90° entre les deux bords.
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

Les mesures sont faites tête droite ; le contour corrigé est ensuite coupé tête inclinée.

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris ; `F`
  n'est écrit que quand il change. Sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche. ⚠️ À vérifier sur la machine. Les cotes sont celles du contour : la FAO
  calcule les cotes réelles.
- Dégagement : une ligne qui ne change que `Z` (angles répétés), puis une ligne qui remet
  la tête droite.
- ⚠️ La rotation du frame agit sur `X Y Z` ; son effet sur les angles `B`/`C` programmés
  directement est à vérifier.

## Statut des instructions utilisées

✅ `MEAS`, `$AA_MW`, `$AC_MEA`, `STOPRE`, `ATAN2`, `SETAL` (*Notions complémentaires* 03/2013, §1.3, §4.7, §16.10) ; `TRANS`, `AROT` (*Notions de base*, §12.3, §12.4)
⚠️ moyen de mesure sur la machine ; limites d'angle et de décalage d'exemple ; cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ axes rotatifs dans un `G1`, `F` modal (*Notions de base* §7.1, §8.3)
⚠️ convention `B`/`C` ; cotes réelles calculées par la FAO ; version 3D non testée en simulation.
