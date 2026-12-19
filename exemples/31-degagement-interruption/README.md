# Exemple 31 — Dégagement rapide sur interruption

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant (5 axes) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Pendant la coupe, si l'**entrée d'interruption 3** bascule (signal d'exemple), la CN
**dégage rapidement** l'outil du contour (`LIFTFAST`), puis lance la routine
`ARRET_PROPRE` : remonter, remettre la tête droite, prévenir l'opérateur, finir le programme.

## Fichiers

| Fichier | Rôle |
|---|---|
| [`INTERRUPTION_2D.MPF`](INTERRUPTION_2D.MPF) | `SETINT … LIFTFAST`, contour, `CLRINT` |
| [`INTERRUPTION_3D.MPF`](INTERRUPTION_3D.MPF) | **Version 3D** — même association, contour coupé tête inclinée qui pivote |
| [`ARRET_PROPRE.SPF`](ARRET_PROPRE.SPF) | Routine d'interruption commune : remontée en `IC`, tête droite, message, `M0`, `M30` |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Interruption : `SETINT`, `PRIO`, `CLRINT` | N30, N900 | [Interruptions](../../docs/02-sinumerik/interruptions.md) |
| Retrait rapide : `LIFTFAST` | N30 | [Interruptions](../../docs/02-sinumerik/interruptions.md) |
| Position inconnue : `Z=IC(20)` | routine N10, N20 | [Cotation](../../docs/01-base-iso/plans-cotes-unites.md) |

## Points clés

- **La routine démarre à une position inconnue** : elle ne se déplace qu'en relatif
  (`Z=IC(20)`), d'abord vers le haut, puis remet la tête droite sur place.
- **Pas de retour au contour** : la routine finit le programme (`M30`), comme le permet la
  fiche ; reprendre la coupe demanderait `REPOSA`/`REPOSL` et des précautions laser.
- L'association est supprimée à la fin (`CLRINT(3)`).

## Risques et limites

- ⚠️ **Entrée 3 et sens du retrait** (`ALF`, réglé par paramètre ou programmé) : propres à
  la machine. En 3D, la tête est inclinée au moment du retrait : le sens doit en tenir compte.
- ⚠️ L'**ESR** de TRUMPF peut déjà assurer un retrait d'urgence : ne pas le contrarier.
- Cycles TRUMPF non écrits (l'extinction du laser dans la routine est un commentaire).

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

Le même contour, coupé tête inclinée : si l'interruption arrive pendant la coupe, la routine
remonte d'abord en gardant l'angle, puis redresse la tête sur place.

- **Format FAO** : chaque bloc donne `X Y Z B C`, approche et dégagement compris ; `F`
  n'est écrit que quand il change. Sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, `C` = direction vers laquelle
  elle penche. ⚠️ À vérifier sur la machine. Les cotes sont celles du contour : la FAO
  calcule les cotes réelles.
- Dégagement : une ligne qui ne change que `Z` (angles répétés), puis une ligne qui remet
  la tête droite.

## Statut des instructions utilisées

✅ `SETINT`, `PRIO`, `LIFTFAST`, `CLRINT`, `IC()`, `M0`, `M30` (*Notions complémentaires* 03/2013, §1.14 ; *Notions de base* §8.3, §13.1)
⚠️ entrée et sens du retrait ; ESR TRUMPF ; cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ axes rotatifs dans un `G1`, `F` modal (*Notions de base* §7.1, §8.3)
⚠️ convention `B`/`C` ; cotes réelles calculées par la FAO ; version 3D non testée en simulation.
