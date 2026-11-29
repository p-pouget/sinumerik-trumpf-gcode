# 02 — Langage SINUMERIK

[← 01 — Base ISO](../01-base-iso/README.md) · [Sommaire](../../README.md) · Suivant : [03 — Surcouches Trumpf →](../03-trumpf/README.md)

Le langage évolué de la SINUMERIK 840D sl, au-delà de la base ISO. Les fiches vont
de la géométrie (arcs, frames, correction) à la programmation (variables, boucles,
sous-programmes), puis au temps réel et au 5 axes.

| # | Fiche | Instructions principales |
|---|---|---|
| 1 | [Arcs avancés](arcs-avances.md) | `CR=`, `AR=`, `CIP`, `CT`, `G110`/`G111`/`G112`, `AP=`, `RP=` |
| 2 | [Origines et frames](origines-frames.md) | `G54`…`G57`, `G505`…`G599`, `G500`, `G53`/`G153`/`SUPA`, `TRANS`, `ROT`, `SCALE`, `MIRROR` |
| 3 | [Correction de saignée](correction-saignee.md) | `G40`/`G41`/`G42`, `G450`/`G451`, `DISC`, approche en douceur |
| 4 | [Éléments de contour](elements-contour.md) | `CHF=`, `CHR=`, `RND=`, `RNDM=`, `ANG=` |
| 5 | [Conduite de trajectoire](trajectoire-vitesse.md) | `G60`/`G9`, `G64`/`G641`/`G642`/`G645`, `ACC`, `SOFT`/`BRISK`, `FFWON`, `COMPCAD`, `G4` |
| 6 | [Variables](variables.md) | `R`, `DEF` (`INT`, `REAL`, `BOOL`, `STRING`…), tableaux, opérateurs, fonctions |
| 7 | [Structures de contrôle](structures-controle.md) | `IF`, `FOR`, `WHILE`, `REPEAT`, `LOOP`, `CASE`, `GOTOF`/`GOTOB` |
| 8 | [Sous-programmes](sous-programmes.md) | appel par nom, `P`, `PROC`, `VAR`, `SAVE`, `MCALL`, `RET`, `CALL`, `EXTCALL` |
| 9 | [Chaînes et fichiers](chaines-fichiers.md) | `<<`, `SPRINT`, `SUBSTR`, `WRITE`, `READ`, `ISFILE`, `DELETE`, `EXECSTRING` |
| 10 | [Variables système](variables-systeme.md) | `STOPRE`, `$AA_IM`, `$AA_IW`, `$AC_VACTB`/`W`, `$AC_CYCLE_TIME`, `$A_YEAR`…, `$A_IN`/`$A_OUT` |
| 11 | [Actions synchrones](actions-synchrones.md) | `WHEN`/`WHENEVER`/`FROM`/`EVERY` … `DO`, `ID=`, `IDS=`, `CANCEL` |
| 12 | [Interruptions](interruptions.md) | `SETINT`, `ENABLE`/`DISABLE`/`CLRINT`, `REPOSA`/`REPOSL` |
| 13 | [5 axes](5-axes.md) | `TRAORI`/`TRAFOOF`, `A3`/`B3`/`C3`, `ORIWKS`/`ORIMKS`, `CYCLE800`, `FGROUP` |

> **À retenir avant tout** : la différence entre **prétraitement** et **temps réel**
> (fiche [Variables système](variables-systeme.md)). Elle explique pourquoi certaines
> instructions arrêtent la machine en plein contour.
