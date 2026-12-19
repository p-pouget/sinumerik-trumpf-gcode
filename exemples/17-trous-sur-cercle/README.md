# Exemple 17 — Trous sur un cercle

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant, sur tube (5 axes, `C1` indexé) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Découper des **trous ronds répartis régulièrement sur un cercle**, par exemple pour
une bride. Les trous sont positionnés en **coordonnées polaires** : un pôle au centre,
puis un angle et un rayon pour chaque trou.

```
              ●
        ●            ●        ● = trou, NB_TROUS trous répartis sur 360°
              +               + = pôle (CENTRE_X, CENTRE_Y)
        ●            ●        rayon du cercle de perçage = RAYON_PC
              ●
```

## Fichiers

| Fichier | Rôle |
|---|---|
| [`TROUS_CERCLE_2D.MPF`](TROUS_CERCLE_2D.MPF) | Paramètres, contrôle, pôle `G111`, boucle de positionnement polaire |
| [`TROU_ICI.SPF`](TROU_ICI.SPF) | Un trou découpé autour de la position courante, en cotes relatives `IC()` |
| [`TROUS_CERCLE_3D.MPF`](TROUS_CERCLE_3D.MPF) | **Version 3D** — trous sur la circonférence d'un tube, tête normale à la surface (5 axes) |
| [`TROU_TUBE.SPF`](TROU_TUBE.SPF) | Trou rond sur le dessus d'un tube, tête qui pivote en coupant (copie de l'[exemple 02](../02-grille-trous-parametree/)) |

## Ce qu'il illustre

| Notion | Où | Fiche |
|---|---|---|
| Pôle `G111`, positionnement `AP=` / `RP=` | MPF N200, N320 | [Arcs avancés](../../docs/02-sinumerik/arcs-avances.md) |
| Angle calculé dans une boucle `FOR` | MPF N300–N350 | [Structures de contrôle](../../docs/02-sinumerik/structures-controle.md) |
| Sous-programme indépendant de la façon d'arriver au point : `IC()` | SPF | [Cotation](../../docs/01-base-iso/plans-cotes-unites.md), [exemple 13](../13-deplacements-relatifs/) |
| `PROC … SAVE`, `EXTERN` | SPF, MPF | [Sous-programmes](../../docs/02-sinumerik/sous-programmes.md) |

## Points clés

```gcode
N200 G111 X=CENTRE_X Y=CENTRE_Y          ; pole en absolu (Notions de base, 9.3)
N310   ANGLE = ANGLE_DEP + NUM*360/NB_TROUS
N320   G0 AP=ANGLE RP=RAYON_PC Z=HAUT_SECU   ; positionnement polaire au centre du trou, hauteur de securite
N340   TROU_ICI(D_TROU, HAUT_COUPE, HAUT_SECU)   ; trou autour de la position courante
```

- **Les polaires évitent tout calcul de `SIN` et `COS`** : la CN convertit l'angle et
  le rayon en X et Y.
- **`TROU_ICI` découpe autour de la position courante**, en `IC()` : il fonctionne
  quelle que soit la façon dont on a amené la tête au centre du trou.
- **Paramètres contrôlés avant tout mouvement** : au moins 2 trous (contrainte du
  `FOR`), et un diamètre plus petit que le rayon du cercle.

## Risques et limites

- `AP` et `RP` sont **mémorisés** : le premier bloc polaire doit programmer les deux.
- ⚠️ Cercle complet programmé en `IC(0)` (point final = point de départ) : forme à
  confirmer en simulation.
- Le contrôle ne vérifie pas que les trous **ne se chevauchent pas** quand ils sont
  nombreux sur un petit cercle.
- Correction de saignée et cycles TRUMPF : mêmes réserves qu'à l'[exemple 01](../01-contour-simple/).

## Hauteur `Z` (version 2D)

La version 2D pilote toujours `Z` (tôle à plat, `Z0` sur le dessus de la tôle) : montée à
`HAUT_SECU` avant tout déplacement, descente à `HAUT_COUPE` au-dessus du point de perçage,
remontée après chaque contour. Ces deux hauteurs sont des **valeurs d'exemple**
(`DEF REAL` en tête de programme). Après chaque descente, la ligne
`; >>> TRUMPF : regulation de hauteur` rappelle que, sur la machine, la hauteur réelle
vient de la régulation de hauteur ⚠️. `G0 B0 C0` (tête verticale) est aussi une valeur
d'exemple ⚠️. Voir les [conventions communes](../README.md#conventions-communes).

`TROU_ICI.SPF` reçoit les deux hauteurs en paramètres (`HT_COUPE`, `HT_SECU`) : il descend
lui-même avant d'allumer et remonte après avoir éteint.

## Version 3D — trous autour d'un tube, tête qui pivote en coupant (5 axes)

Le même principe (`NB_TROUS` trous répartis régulièrement sur un cercle), appliqué à la
**circonférence d'un tube** : le vireur `C1` amène chaque trou sur le dessus, et la
tête le coupe en restant **perpendiculaire à la surface courbe**. L'angle de `C1` joue
le rôle de l'angle polaire `AP=` de la version 2D.

> ⚠️ **5 axes** : la tête pivote pendant la coupe pour rester normale au tube. **Vireur
> `C1`** : la pièce tourne ; toujours dégager la tête avant de tourner le tube. Simuler
> avec le tube et le montage réels.

```gcode
N220   G0 X=POS_X Y0.000 Z=RAYON_TUBE+HAUT_SECU B0.000 C90.000   ; 1. degager AVANT de tourner
N230   G0 X=POS_X Y0.000 Z=RAYON_TUBE+HAUT_SECU B0.000 C90.000 C1=DC(ANGLE_C1) ; 2. tourner le tube
N240   G0 X=POS_X Y0.000 Z=RAYON_TUBE+HAUT_SECU B0.000 C90.000   ; 3. au-dessus du centre du trou
N250   TROU_TUBE(D_TROU, RAYON_TUBE, HAUT_COUPE, HAUT_SECU, NB_SEG)   ; 4. trou, tete normale
```

- **`TROU_TUBE.SPF`** coupe un trou rond sur le dessus du tube, **tête perpendiculaire à
  la surface courbe** : pour chaque point du contour (calculé avec `SIN`/`COS`), le bloc
  donne `X Y Z B C` : position de la buse et angle `B=ANG_TUBE` (convention supposée : `C90`,
  la tête penche dans le plan YZ ; ⚠️ à vérifier). La tête pivote donc en continu
  pendant la coupe : c'est du 5 axes simultané. Calcul simplifié : sur la machine, la
  FAO calcule les cotes qui vont avec chaque angle.
- **Format FAO** : chaque bloc de déplacement donne tous les axes (`X Y Z B C`, et `C1`
  quand le tube tourne). `F` n'est écrit qu'une fois (modal, *Notions de base* §7.1).
- **Le trou est un cercle « enroulé » sur le tube** (longueur d'arc autour du tube =
  coordonnée `V` du cercle), et non la projection d'un perçage vertical.
- **`X` en relatif `IC()`** : le sous-programme n'a pas besoin de connaître la position
  du trou le long du tube, comme `TROU_ICI.SPF` en 2D.
- **Pas de `G41`/`G42`** : la correction de saignée sur surface courbe n'est pas établie
  (⚠️). La tête perce verticale, s'incline pendant l'amorce, et revient verticale.
- **`$PI`** : constante π de la CN, utilisée pour convertir les radians en degrés
  (*Notions de base* 03/2013, exemple du §7.1).
- **Hypothèses** (⚠️ à adapter) : tube posé selon X, `C1` tourne autour de son axe,
  origine `G54` sur l'axe du tube (dessus en `Y0 Z=RAYON_TUBE`) (voir
  [état des vérifications](../../etat-des-verifications.md)).

## Statut des instructions utilisées

✅ `G111`, `AP=`, `RP=`, `IC()`, `FOR`, `PROC … SAVE`, `EXTERN` (*Notions de base* 03/2013, §9.3, §8.3 ; *Notions complémentaires*, §1.12.3, §1.24)
⚠️ cercle complet en `IC(0)` ; cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ `IC()`, `SIN`/`COS`, `$PI`, `C1=DC(…)`
(*Notions complémentaires* §6.2 ; *Notions de base* §7.1, §8.3.2, §8.3.4)
⚠️ convention des angles `B`/`C` ; cotes réelles calculées par la FAO ; correction de saignée sur tube ;
hauteurs ; cycles TRUMPF non écrits ; version 3D non testée en simulation.
