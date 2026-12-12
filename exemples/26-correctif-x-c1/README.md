# Exemple 26 — Correctif en X selon l'angle de C1

[← Exemples](../README.md)

**Versions** : 2D : tube indexé, tête verticale · 3D : tête qui pivote en coupant, sur tube (5 axes, `C1` indexé) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.
>
> ⚠️ **Vireur `C1`** : la pièce tourne entre deux fentes. Toujours dégager la tête avant
> de tourner le tube. En 3D, la tête pivote pendant la coupe : risque de collision.

Statut de la technique : 🔧 testée sur machine par l'utilisateur (décembre 2026). Les
programmes complets ci-dessous, eux, ne sont pas testés.

## But

Sur un tube tourné par le vireur, la cote `X` doit être corrigée d'un écart qui dépend
de l'angle de `C1`. Le programme calcule ce correctif tout seul, à chaque bloc, grâce à
une **macro** qui lit l'angle programmé de `C1`. Il découpe 4 fentes le long du tube, à
0, 90, 180 et 270°.

```
   correctif X
     0  ┤            ●              ● = mesure
  -K    ┤      ●           ●        courbe = -K * (1 + COS(C1))
  -2K   ┤ ●                     ●
        └──┬─────┬─────┬─────┬──
           0    90   180   270  360   C1 (deg)
```

## Fichiers

| Fichier | Rôle |
|---|---|
| [`CORRECTIF_X_C1_2D.MPF`](CORRECTIF_X_C1_2D.MPF) | **Version 2D** — tube indexé, tête verticale, 4 fentes avec `X` corrigé |
| [`CORRECTIF_X_C1_3D.MPF`](CORRECTIF_X_C1_3D.MPF) | **Version 3D** — mêmes fentes, la tête s'incline en coupant (biseau) |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Macro qui contient une expression : `DEFINE CORR_X AS (…)` | tête du programme | [Macros](../../docs/02-sinumerik/macros.md) |
| Position programmée de `C1` : `$P_EP[C1]` | dans la macro | [Variables système](../../docs/02-sinumerik/variables-systeme.md) |
| Rotation du tube : `C1=DC(…)` | N110 | [Tube et vireur `C1`](../../docs/02-sinumerik/tube-vireur.md) |
| Boucle sur les 4 angles : `FOR` | N100–N160 | [Structures de contrôle](../../docs/02-sinumerik/structures-controle.md) |

## Points clés

```gcode
DEFINE CORR_X AS (-0.1*(1+COS($P_EP[C1])))   ; K = 0.1 : VALEUR D'EXEMPLE
N110   G0 X=X_DEB Y0 Z=RAYON_TUBE+HAUT_SECU C1=DC(NUM*90)      ; tourner le tube, tete degagee
N120   G0 X=X_DEB+CORR_X Y0 Z=RAYON_TUBE+HAUT_SECU             ; X corrige pour l'angle de C1
```

- **Des mesures à la formule** : écart maximal à 0°, nul à 180°, moitié du maximum à
  90° et 270° : les points suivent `-K * (1 + COS(C1))`, avec `K` = moitié de l'écart
  maximal. `K = 0.1` est une **valeur d'exemple** : mesurer les écarts de **votre**
  machine.
- **La macro est recalculée** partout où on écrit `CORR_X`, avec l'angle du moment.
- **Les parenthèses autour de la formule** sont indispensables : sans elles,
  `X=X_DEB+CORR_X` donne une erreur de syntaxe.
- **`$P_EP[C1]` lit le bloc précédent** : `C1` est programmé en N110, et `CORR_X` n'est
  utilisé qu'à partir de N120.
- **`COS` travaille en degrés** ; la formule reste juste au-delà de 360° et pour des
  angles négatifs.
- **Lignes complètes** : chaque bloc donne `X Y Z` (2D) ou `X Y Z B C` (3D), et `C1`
  quand le tube tourne.

## Où et comment l'utiliser

1. Mesurer l'écart en `X` à quelques angles de `C1` (au moins 0, 90, 180 et 270°) et
   vérifier qu'il suit bien la forme en cosinus.
2. Remplacer `0.1` par la moitié de l'écart maximal mesuré.
3. Compléter les lignes `>>> TRUMPF` avec les cycles de **votre** documentation.
4. **Valider** : essai à vide, en bloc par bloc, avec une amplitude volontairement
   exagérée (par exemple `1` à la place de `0.1`) pour voir l'effet, puis remettre la
   vraie valeur.

## Risques et limites

- ⚠️ **Forme de l'écart** : la formule ne vaut que si les mesures suivent un cosinus. Si
  les écarts ne sont pas symétriques, il faut une autre formule (ou un tableau).
- ⚠️ **`$P_EP`** : définition complète (repère, axe modulo) à vérifier dans le manuel de
  listes Siemens ([a-verifier](../../docs/03-trumpf/a-verifier.md)).
- ⚠️ **Hypothèses tube** : tube posé selon `X`, origine `G54` sur l'axe du tube.
- ⚠️ **Hauteurs, avance** : `HAUT_COUPE`, `HAUT_SECU` et `F2000` sont des valeurs
  d'exemple ; la régulation de hauteur et la technologie TRUMPF fixent les valeurs
  réelles.

## Hauteur `Z` (version 2D)

Le programme monte d'abord sur place (`X=IC(0) Y=IC(0)`), puis se déplace à
`RAYON_TUBE+HAUT_SECU`, descend à `RAYON_TUBE+HAUT_COUPE` avant de couper et remonte
avant chaque rotation du tube.

## Version 3D — la tête s'incline en coupant

Mêmes fentes et même correctif ; pendant chaque fente, la tête passe de la verticale à
`B15` en coupant, puis elle est remise verticale, tête dégagée, avant de tourner le tube.
Convention supposée : `B` = inclinaison, `C90` = la tête penche dans le plan YZ (⚠️ à
vérifier).

## Statut des instructions utilisées

✅ `DEFINE … AS` (*Notions complémentaires* §1.25), `FOR`, `COS`, `C1=DC(…)`
(*Notions de base* §8.3.4), `F` modal (§7.1)
🔧 macro calculée avec `$P_EP[C1]` : technique testée sur machine par l'utilisateur
(décembre 2026)
⚠️ définition complète de `$P_EP` ; valeur de `K` propre à chaque machine ; convention
des axes `B`/`C` ; cycles TRUMPF non écrits ; programmes complets non testés en
simulation.
