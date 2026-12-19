# Exemple 04 — Sous-programme PROC avec frames

[← Exemple 03](../03-log-fin-de-piece/) · [Exemples](../README.md) · Suivant : [Exemple 05 →](../05-action-synchrone-puissance/)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant, sur tube (5 axes, `C1` indexé) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Écrire **une seule fois** la géométrie d'un trou oblong (une lumière), puis la
réutiliser à n'importe quelle position, taille et orientation. On combine pour cela
un sous-programme **`PROC` à paramètres** et des **frames programmables**.

```
        LONG
  ◄──────────────►
   ╭────────────╮   ▲
  (      ●       )  │ LARG        ● = (POS_X, POS_Y), centre et percage
   ╰────────────╯   ▼
   ── tourne de ANGLE autour de ● ──
```

## Fichiers

| Fichier | Rôle |
|---|---|
| [`OBLONG.SPF`](OBLONG.SPF) | `PROC OBLONG(POS_X, POS_Y, LONG, LARG, ANGLE, HT_COUPE, HT_SECU)` : contrôle, placement, contour |
| [`PLAQUE_OBLONGS_2D.MPF`](PLAQUE_OBLONGS_2D.MPF) | Quatre appels avec des paramètres différents |
| [`PLAQUE_OBLONGS_3D.MPF`](PLAQUE_OBLONGS_3D.MPF) | **Version 3D** — quatre oblongs sur un tube, tête normale à la surface (5 axes) |
| [`OBLONG_TUBE.SPF`](OBLONG_TUBE.SPF) | `PROC OBLONG_TUBE(LONG, LARG, ANGLE, RAYON_T, HT_COUPE, HT_SECU, NB_SEG)` : oblong sur le dessus d'un tube, orienté librement |

## Ce qu'il illustre

| Notion | Où | Fiche |
|---|---|---|
| `PROC` à 5 paramètres, `SAVE`, `RET` | SPF | [Sous-programmes](../../docs/02-sinumerik/sous-programmes.md) |
| `EXTERN` | MPF | [Sous-programmes](../../docs/02-sinumerik/sous-programmes.md) |
| `ATRANS`, `AROT RPL=`, `TRANS` | SPF N90–N100, MPF N30/N900 | [Origines et frames](../../docs/02-sinumerik/origines-frames.md) |
| Variable `FRAME`, `$P_PFRAME` | SPF N80, N190 | [Variables](../../docs/02-sinumerik/variables.md) |
| Demi-cercles `G2` + `I`/`J` | SPF N140, N160 | [Déplacements](../../docs/01-base-iso/deplacements.md) |

## Points clés

```gcode
N80 F_APPELANT = $P_PFRAME   ; memorise le frame programmable actif
N90 ATRANS X=POS_X Y=POS_Y   ; origine locale au centre de l'oblong
N100 AROT RPL=ANGLE           ; 3. AJOUTER une rotation autour du nouveau centre
; ... contour decrit autour de (0,0) ...
N190 $P_PFRAME = F_APPELANT
```

- **`ATRANS` / `AROT` plutôt que `TRANS` / `ROT`** : les versions additives
  respectent un éventuel frame déjà posé par l'appelant (par exemple une pièce
  décalée sur la tôle).
- **L'ordre décalage puis rotation** fait tourner l'oblong **autour de son propre
  centre**.
- **Sauvegarde et restauration explicites du frame** : le manuel Siemens décrit
  exactement ce procédé, qui consiste à copier `$P_PFRAME` dans une variable `FRAME`
  puis à la réaffecter (*Notions complémentaires*, 5.2). On ne dépend pas de `SAVE`,
  dont l'effet sur les frames est réglé par paramètre machine (1.24.2.4).
- **Contrôle des paramètres** : `LONG < LARG` n'a pas de sens géométrique. La
  routine refuse de découper.

## Où et comment l'utiliser

1. Copier `OBLONG.SPF` dans `SPF.DIR`, ou dans la même pièce que le programme
   appelant.
2. L'appeler n'importe où dans un programme, **hors d'un autre contour en cours** :
   `OBLONG(pos_x, pos_y, longueur, largeur, angle, haut_coupe, haut_secu)`, seul dans son bloc.
3. Compléter les lignes `>>> TRUMPF`.

## Risques et limites

- ⚠️ Si `$P_PFRAME` ou `ATRANS`/`AROT` ont un usage particulier dans les programmes
  TRUMPF, risque d'interférence. À vérifier.
- `LARG` doit rester **nettement supérieure à la saignée**, comme pour tout contour
  intérieur corrigé.
- Paramètres invalides : message et `M0`, puis le sous-programme sort sans rien découper ; le
  programme principal **continue** avec l'oblong suivant.

## Hauteur `Z` (version 2D)

La version 2D pilote toujours `Z` (tôle à plat, `Z0` sur le dessus de la tôle) : montée à
`HAUT_SECU` avant tout déplacement, descente à `HAUT_COUPE` au-dessus du point de perçage,
remontée après chaque contour. Ces deux hauteurs sont des **valeurs d'exemple**
(`DEF REAL` en tête de programme). Après chaque descente, la ligne
`; >>> TRUMPF : regulation de hauteur` rappelle que, sur la machine, la hauteur réelle
vient de la régulation de hauteur ⚠️. `G0 B0 C0` (tête verticale) est aussi une valeur
d'exemple ⚠️. Voir les [conventions communes](../README.md#conventions-communes).

`OBLONG.SPF` reçoit les deux hauteurs en paramètres (`HT_COUPE`, `HT_SECU`) : il descend
lui-même avant d'allumer et remonte après avoir éteint.

## Version 3D — oblongs sur un tube, tête qui pivote en coupant (5 axes)

Quatre oblongs sur un **tube**, à 0, 90, 180 et 270°, avec les quatre orientations de la
version 2D : **le long du tube** (0°), **autour du tube** (90°) et deux **en hélice**
(45°, -30°). Un seul sous-programme à paramètres, `OBLONG_TUBE.SPF`.

> ⚠️ **5 axes** : la tête pivote pendant la coupe pour rester normale au tube. **Vireur
> `C1`** : la pièce tourne ; toujours dégager la tête avant de tourner le tube. Simuler
> avec le tube et le montage réels.

```gcode
;                 LONG LARG ANGLE  (0 = le long du tube, 90 = autour)
N110 OBLONG_TUBE(40,  10,  0,   RAYON_TUBE, HAUT_COUPE, HAUT_SECU, NB_SEG)
N200 G0 X=POS_X Y0.000 Z=RAYON_TUBE+HAUT_SECU B0.000 C90.000 C1=DC(90) ; tete degagee, tube tourne
N210 OBLONG_TUBE(40,  10,  90,  RAYON_TUBE, HAUT_COUPE, HAUT_SECU, NB_SEG)
```

- **Même contour qu'en 2D**, décrit autour du centre (bord bas, demi-cercle gauche, bord
  haut, demi-cercle droit), mais **chaque point est calculé** : rotation de `ANGLE` dans
  le développé du tube, puis enroulement sur le tube (`Y`, `Z` et angle `B=ANG_TUBE`, avec
  `C90` : convention supposée, ⚠️ à vérifier). La tête reste normale à la surface et
  pivote en continu : c'est du 5 axes simultané. Calcul simplifié : sur la machine, la
  FAO calcule les cotes qui vont avec chaque angle.
- **Format FAO** : chaque bloc de déplacement donne tous les axes (`X Y Z B C`, et `C1`
  quand le tube tourne). `F` n'est écrit qu'une fois (modal, *Notions de base* §7.1).
- **Les bords droits sont aussi découpés en segments** : sur le tube, une droite du
  développé devient une courbe, sauf si elle est le long de `X`.
- **Pas de frame ici** : la version 2D place l'oblong avec `ATRANS`/`AROT`. Sur le tube,
  la rotation se fait dans le développé, par le calcul ; `X` est donné en relatif `IC()`.
- **Pas de saut `GOTOF`** : chaque morceau du contour est choisi par un `IF` dans la
  boucle (règle du dépôt : pas de saut hors d'un bloc `IF`/`FOR`).
- **Contrôle des paramètres** : un oblong plus long qu'un demi-tour de tube est refusé.
- **Pas de `G41`/`G42`** : correction de saignée sur tube non établie (⚠️).
- **Hypothèses** (⚠️ à adapter) : tube posé selon X, `C1` tourne autour de son axe,
  origine `G54` sur l'axe du tube (dessus en `Y0 Z=RAYON_TUBE`) (voir
  [état des vérifications](../../etat-des-verifications.md)).

## Statut des instructions utilisées

✅ `PROC … SAVE`, `DEF FRAME`, `ATRANS`, `AROT RPL=`, `TRANS`, `IF`, `MSG`, `M0`, `RET`, `G0 G1 G2 G40 G42`
✅ `$P_PFRAME` (lecture/écriture), `EXTERN` (*Notions complémentaires* 03/2013 : 5.1.1, 5.2, 1.24.3.2)
⚠️ cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ `PROC`, `EXTERN`, `FOR`, `IF`, `IC()`, `SIN`/`COS`, `$PI`, `C1=DC(…)`
(*Notions complémentaires* §1.12, §1.24, §6.2 ; *Notions de base* §7.1, §8.3.2, §8.3.4)
⚠️ convention des angles `B`/`C` ; cotes réelles calculées par la FAO ; correction de saignée sur tube ;
hauteurs ; cycles TRUMPF non écrits ; version 3D non testée en simulation.
