# Exemple 10 — Arc dans l'espace (`CIP`), la tête pivote

[← Exemples](../README.md) · Voir aussi : [parcours 5 axes](../../docs/parcours-5-axes.md)

**Versions** : 2D : — · 3D : tête qui pivote en coupant (`ARC_ESPACE_3D.MPF`) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.
>
> ⚠️ **5 axes simultanés** : la tête pivote **pendant** l'arc. Risque de collision :
> simuler avec la pièce et le montage réels.

## But

> `CIP` est une instruction Siemens **standard** : elle fonctionne aussi en 2D et en
> 3 axes (voir [Arcs avancés](../../docs/02-sinumerik/arcs-avances.md), qui montre
> aussi l'écriture en `G91`). Cet exemple la montre en 5 axes : la tête pivote pendant
> l'arc.

Programmer un **arc de cercle incliné dans l'espace**, qui n'est dans aucun des plans
`G17`/`G18`/`G19`, à partir de **trois points** (départ, point intermédiaire,
arrivée), pendant que la tête **passe de +30° à -30°**, comme pour suivre un bord
arrondi de pièce emboutie.

```
   arrivée (40,0,30)               départ  : tête inclinée à +30° (B30)
        ●   B-30                   arrivée : tête inclinée à -30° (B-30)
       ╱  ↖                        B change pendant l'arc
      ╱     ● intermédiaire (20,15,25)
     ╱    ↙
    ● départ (0,0,10)   B30
```

## Fichiers

| Fichier | Rôle |
|---|---|
| [`ARC_ESPACE_3D.MPF`](ARC_ESPACE_3D.MPF) | **Version 3D** — arc `CIP`, la tête pivote pendant l'arc (5 axes simultanés) |

L'ancienne version 3 axes (arc sans orientation, en `G90` puis en `G91`) a été
retirée : ce n'est pas une version 3D au sens du dépôt. L'écriture en `G91` est
décrite dans la fiche [Arcs avancés](../../docs/02-sinumerik/arcs-avances.md).

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| `CIP` avec point intermédiaire `I1=`, `J1=`, `K1=` | N80 | [Arcs avancés](../../docs/02-sinumerik/arcs-avances.md) |
| `CIP` + angle `B` qui change dans le même bloc | N80 | [Arcs avancés](../../docs/02-sinumerik/arcs-avances.md) |
| Format FAO : `X Y Z B C` dans chaque bloc | N60–N100 | [Déplacements](../../docs/01-base-iso/deplacements.md) |

## Points clés

```gcode
N70 G0 X0.000 Y0.000 Z10.000 B30.000 C0.000    ; point de depart de l'arc
N80 CIP X40.000 Y0.000 Z30.000 B-30.000 C0.000 I1=20.000 J1=15.000 K1=25.000 F1500
```

- **Le sens de parcours** vient de l'ordre des trois points : pas de `G2`/`G3` à
  choisir (*Notions de base* 03/2013, §9.6.6). En `G90`, le point intermédiaire est en
  cotes absolues.
- **Format FAO** : chaque bloc donne `X Y Z B C`. `F` est écrit une fois (modal,
  *Notions de base* §7.1) ; sur la machine, l'avance vient de la technologie TRUMPF.
- **Convention supposée** : `B` = inclinaison de la tête, positive vers +X quand `C0`
  (plan XZ). ⚠️ À vérifier sur la machine.
- **Cotes** : ce sont celles de l'arc. Sur la machine, la FAO calcule les cotes qui
  vont avec chaque angle de tête.
- **Hauteurs** : ici les `Z` décrivent la trajectoire sur une pièce 3D (départ à `Z10`,
  arrivée à `Z30`). Sur la machine, la distance buse-pièce est tenue par la
  régulation de hauteur et la technologie TRUMPF (⚠️).
- **Mise au point** : `OVRRAP=25` et `OVR=50` ralentissent rapides et coupe pendant les
  premiers essais.
- La même idée écrite avec la transformation `TRAORI` (orientation par vecteur dans le
  bloc `CIP`) relève de la fiche [Orientation de la tête](../../docs/02-sinumerik/orientation-tete.md).

## Risques et limites

- Les trois points **ne doivent pas être alignés**.
- ⚠️ **`B` dans un bloc `CIP`** : le manuel ne décrit pas un axe rotatif qui change
  pendant un `CIP`. À confirmer en simulation.
- ⚠️ **Sens réel de l'inclinaison** : il dépend de la cinématique. Contrôler en
  simulation que la tête s'incline du côté voulu.
- Les cotes et les angles sont arbitraires : à adapter à la pièce et au montage.

## Statut des instructions utilisées

✅ `CIP`, `I1=`/`J1=`/`K1=`, `OVR`/`OVRRAP`, `F` modal (*Notions de base* 03/2013, §9.6.6, §7.6, §7.1)
⚠️ convention des axes `B`/`C` ; `B` dans un bloc `CIP` ; cotes réelles calculées par la FAO ; cycles TRUMPF non écrits ; exemple non testé en simulation.
