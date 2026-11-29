# Exemple 04 — Sous-programme PROC avec frames

[← Exemple 03](../03-log-fin-de-piece/) · [Exemples](../README.md) · Suivant : [Exemple 05 →](../05-action-synchrone-puissance/)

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
| [`OBLONG.SPF`](OBLONG.SPF) | `PROC OBLONG(POS_X, POS_Y, LONG, LARG, ANGLE)` : contrôle, placement, contour |
| [`PLAQUE_OBLONGS.MPF`](PLAQUE_OBLONGS.MPF) | Quatre appels avec des paramètres différents |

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
N80  F_APPELANT = $P_PFRAME   ; 1. memoriser le frame de l'appelant
N90  ATRANS X=POS_X Y=POS_Y   ; 2. AJOUTER un decalage (ne pas ecraser)
N100 AROT RPL=ANGLE           ; 3. AJOUTER une rotation autour du nouveau centre
; ... contour decrit autour de (0,0) ...
N190 $P_PFRAME = F_APPELANT   ; 4. remettre exactement le frame d'avant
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
   `OBLONG(pos_x, pos_y, longueur, largeur, angle)`, seul dans son bloc.
3. Compléter les lignes `>>> TRUMPF`.

## Risques et limites

- ⚠️ Si `$P_PFRAME` ou `ATRANS`/`AROT` ont un usage particulier dans les programmes
  TRUMPF, risque d'interférence. À vérifier.
- `LARG` doit rester **nettement supérieure à la saignée**, comme pour tout contour
  intérieur corrigé.
- Paramètres invalides : message et `M0`, puis le sous-programme sort sans rien découper ; le
  programme principal **continue** avec l'oblong suivant.

## Statut des instructions utilisées

✅ `PROC … SAVE`, `DEF FRAME`, `ATRANS`, `AROT RPL=`, `TRANS`, `IF`, `MSG`, `M0`, `RET`, `G0 G1 G2 G40 G42`
✅ `$P_PFRAME` (lecture/écriture), `EXTERN` (*Notions complémentaires* 03/2013 : 5.1.1, 5.2, 1.24.3.2)
⚠️ cycles TRUMPF non écrits ; exemple non testé en simulation.
