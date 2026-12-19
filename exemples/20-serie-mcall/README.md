# Exemple 20 — Série de positions avec `MCALL`

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant, sur tube (5 axes, `C1` indexé) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Découper **un trou à chaque position d'une série** en écrivant seulement les
positions. `MCALL` appelle automatiquement le sous-programme du trou **après chaque
déplacement**, jusqu'à ce qu'on l'annule.

```
 Y
 35                 ●
 20   ●      ●              ●        ● = trou D8, appelé automatiquement
      20     50     80     110  X
```

## Fichiers

| Fichier | Rôle |
|---|---|
| [`SERIE_MCALL_2D.MPF`](SERIE_MCALL_2D.MPF) | Active `MCALL`, liste les positions, annule `MCALL` |
| [`TROU_ICI.SPF`](TROU_ICI.SPF) | Trou autour de la position courante, en `IC()` (copie de l'[exemple 17](../17-trous-sur-cercle/)) |
| [`SERIE_MCALL_3D.MPF`](SERIE_MCALL_3D.MPF) | **Version 3D** — série en hélice sur un tube, `MCALL` d'un trou coupé tête normale à la surface (5 axes) |
| [`TROU_TUBE.SPF`](TROU_TUBE.SPF) | Trou rond sur le dessus d'un tube, tête qui pivote en coupant (copie de l'[exemple 02](../02-grille-trous-parametree/)) |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Appel modal `MCALL nom(paramètres)` | N30 | [Sous-programmes](../../docs/02-sinumerik/sous-programmes.md) |
| Annulation par `MCALL` seul | N80 | [Sous-programmes](../../docs/02-sinumerik/sous-programmes.md) |
| `EXTERN` pour un sous-programme à paramètres | en tête | [Sous-programmes](../../docs/02-sinumerik/sous-programmes.md) |

## Points clés

```gcode
N30 MCALL TROU_ICI(8, HAUT_COUPE, HAUT_SECU)
N40 G0 X20.000 Y20.000 Z=HAUT_SECU   ; deplacement, puis trou
N50 X50.000 Y20.000 Z=HAUT_SECU
N80 MCALL                    ; FIN de l'appel modal (indispensable)
```

- Le paramètre (`8`) est **transmis une seule fois**, à l'activation (*Notions
  complémentaires* 03/2013, §1.24.3.4).
- **Un seul `MCALL`** peut être actif à la fois. Un nouveau `MCALL nom` remplace le
  précédent.

## Risques et limites

- **Oublier `MCALL` seul** : le sous-programme est appelé après **tous** les
  déplacements suivants, y compris le dégagement de fin de programme.
- **Appels inattendus** : tant que `MCALL` est actif, le sous-programme est aussi appelé
  sur un bloc `G0`/`G1` **sans déplacement**, ou sur un bloc qui ne programme que `F`
  (ou `S`) (§1.24.3.4). Pendant `MCALL`, ne programmer que des positions.
- Les positions doivent rester compatibles avec la taille du trou et avec la pièce : le
  programme ne contrôle rien.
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

## Version 3D — série sur un tube, tête qui pivote en coupant (5 axes)

Le même appel modal, sur un **tube** : chaque position combine `X` (le long du tube) et
`C1` (angle du vireur), en hélice. `MCALL` appelle `TROU_TUBE` après chaque
déplacement ; chaque trou est coupé **tête perpendiculaire à la surface courbe**.

> ⚠️ **5 axes** : la tête pivote pendant la coupe pour rester normale au tube. **Vireur
> `C1`** : la pièce tourne ; toujours dégager la tête avant de tourner le tube. Simuler
> avec le tube et le montage réels.

```gcode
N100 MCALL TROU_TUBE(8, RAYON_TUBE, HAUT_COUPE, HAUT_SECU, 36)
N110 G0 X20.000 Y0.000 Z=RAYON_TUBE+HAUT_SECU B0.000 C90.000 C1=DC(0)
N120 X40.000 Y0.000 Z=RAYON_TUBE+HAUT_SECU B0.000 C90.000 C1=DC(90)
N150 MCALL                   ; FIN de l'appel modal (indispensable)
```

- **Les rotations de `C1` se font tête dégagée** : `TROU_TUBE` se termine tête verticale, à
  `HAUT_SECU` au-dessus du tube. Le bloc suivant tourne le tube sans risque de toucher.
- **`X` change à chaque bloc** : chaque bloc est un déplacement sur trajectoire, qui
  déclenche l'appel (*Notions complémentaires* 03/2013, §1.24.3.4).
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

✅ `MCALL`, `EXTERN`, `PROC … SAVE`, `IC()` (*Notions complémentaires* 03/2013, §1.24.3.2, §1.24.3.4 ; *Notions de base*, §8.3)
⚠️ cercle complet en `IC(0)` (voir exemple 17) ; cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ `MCALL` (*Notions complémentaires* §1.24.3.4), `IC()`, `SIN`/`COS`, `$PI`, `C1=DC(…)`
(*Notions complémentaires* §6.2 ; *Notions de base* §7.1, §8.3.2, §8.3.4)
⚠️ convention des angles `B`/`C` ; cotes réelles calculées par la FAO ; correction de saignée sur tube ;
hauteurs ; cycles TRUMPF non écrits ; version 3D non testée en simulation.
