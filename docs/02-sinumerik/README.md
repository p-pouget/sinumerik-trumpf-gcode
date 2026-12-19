# 02 — Langage SINUMERIK

[← 01 — Base ISO](../01-base-iso/README.md) · [Sommaire](../../README.md) · Suivant : [03 — Surcouches Trumpf →](../03-trumpf/README.md)

Le langage évolué SINUMERIK, au-delà de la base ISO. Les fiches vont de
la géométrie (arcs, frames, correction) à la programmation (variables, boucles,
sous-programmes), puis au temps réel et au 5 axes. Chaque fiche a un **Exemple 2D** (tôle à
plat, avec `Z`) et un **Exemple 3D** (la tête pivote en coupant), de même niveau. Les
instructions propres à l'orientation de la tête (`TRAORI`…) sont regroupées dans
[Orientation de la tête](orientation-tete.md).

| # | Fiche | Instructions principales |
|---|---|---|
| 1 | [Arcs avancés](arcs-avances.md) | `CR=`, `AR=`, `CIP`, `CT`, `G110`/`G111`/`G112`, `AP=`, `RP=`, `CALCDAT` |
| 2 | [Origines et frames](origines-frames.md) | `G54`…`G57`, `G505`…`G599`, `G500`, `G53`/`G153`/`SUPA`, `TRANS`, `ROT`, `SCALE`, `MIRROR`, `G58`/`G59` |
| 3 | [Correction de saignée](correction-saignee.md) | `G40`/`G41`/`G42`, `G450`/`G451`, `DISC`, approche en douceur, `NORM`/`KONT`, `G460`…`G462`, `CUT3DC`, `CUTCONON`/`CUTCONOF` |
| 4 | [Éléments de contour](elements-contour.md) | `CHF=`, `CHR=`, `RND=`, `RNDM=`, `ANG=` |
| 5 | [Conduite de trajectoire](trajectoire-vitesse.md) | `G60`/`G9`, `G64`/`G641`/`G642`/`G645`, `ACC`, `OVR`/`OVRRAP`/`OVRA`, `CFC`/`CFTCP`/`CFIN`, `SOFT`/`BRISK`, `FFWON`, `COMPCAD`, `G4`, `CTOL`/`OTOL`/`ATOL`, `CPRECON`, `G62`/`G621`, `FLIN`/`FCUB`, `JERKLIM`/`VELOLIM`, `BRISKA`/`SOFTA`/`DRIVE`, `STOPFIFO`/`FIFOCTRL`, `STOLF` |
| 6 | [Variables](variables.md) | `R`, `DEF` (`INT`, `REAL`, `BOOL`, `STRING`…), tableaux, opérateurs, fonctions, `ISVAR` |
| 7 | [Structures de contrôle](structures-controle.md) | `IF`, `FOR`, `WHILE`, `REPEAT … UNTIL`, `LOOP`, `CASE`, `GOTOF`/`GOTOB`, `REPEAT étiquette P=`, `GOTOS` |
| 8 | [Sous-programmes](sous-programmes.md) | appel par nom, `P`, `PROC`, `VAR`, `SAVE`, `MCALL`, `RET`, `CALL`, `EXTCALL`, `SBLOF`/`SBLON` |
| 9 | [Chaînes et fichiers](chaines-fichiers.md) | `<<`, `SPRINT`, `SUBSTR`, `WRITE`, `READ`, `ISFILE`, `DELETE`, `EXECSTRING` |
| 10 | [Variables système](variables-systeme.md) | `STOPRE`, `$AA_IM`, `$AA_IW`, `$P_EP`, `$AC_VACTB`/`W`, `$AC_CYCLE_TIME`, `$A_YEAR`…, `$A_IN`/`$A_OUT`, tableau des variables les plus utiles |
| 11 | [Actions synchrones](actions-synchrones.md) | `WHEN`/`WHENEVER`/`FROM`/`EVERY` … `DO`, `ID=`, `IDS=`, `CANCEL`, `LOCK`/`UNLOCK`/`RESET`, `$AC_MARKER`/`$AC_PARAM`/`$AC_TIMER` |
| 12 | [Interruptions](interruptions.md) | `SETINT`, `ENABLE`/`DISABLE`/`CLRINT`, `REPOSA`/`REPOSL`, `LIFTFAST`, `POLF` (ESR), `DELAYFSTON`/`DELAYFSTOF` |
| 13 | [Orientation de la tête](orientation-tete.md) | `TRAORI`/`TRAFOOF`, `A3`/`B3`/`C3`, `ORIWKS`/`ORIMKS`, `ORIAXES`/`ORIVECT`, `ORIPATH`/`LEAD`/`TILT`, `ORISON`, `FGROUP`, `CYCLE800`, `ORIRESET`, `PTP`/`CP`, `ORIC`/`ORID`, `OSOF`…`OST` |
| 14 | [Outils et correcteurs](outils-correcteurs.md) | `T`, `D`, `M6`, longueur d'outil, `TOFFL`/`TOFF`/`TOFFR`, `TOFFON`/`TOFFOF` |
| 15 | [Frames 3D et plans inclinés](frames-3d.md) | `ROTS`/`AROTS`/`CROTS`, `TOFRAME`/`TOROT`, `PAROT` |
| 16 | [Points fixes et référence](points-fixes.md) | `G74`, `G75` |
| 17 | [Tube et vireur `C1`](tube-vireur.md) | `DC`/`ACP`/`ACN`, `IC()` sur un axe rotatif, `FGREF`, `TRACYL`, `POS`/`POSA`/`FA`/`WAITP`, `FINEA`/`COARSEA`/`IPOENDA`, axe modulo |
| 18 | [Régulation de distance](regulation-distance.md) | `CLC`, `CLC_LIM`, `CLC_GAIN` (option Siemens) |
| 19 | [Splines, polynômes, hélice](splines-polynomes-helice.md) | `ASPLINE`/`BSPLINE`/`CSPLINE`, `POLY`, `TURN`, `SPATH`/`UPATH` |
| 20 | [Zones de travail](zones-travail.md) | `G25`/`G26`, `WALIMON`/`WALIMOF`, `WALCS0`…`WALCS10`, zones de protection `CPROTDEF`/`CPROT`, évitement de collision `COLLPAIR`/`PROTS`/`PROTD` |
| 21 | [Macros](macros.md) | `DEFINE … AS` |
| 22 | [Alarmes et messages](alarmes-messages.md) | `SETAL`, lire une alarme CN, méthode de diagnostic, `MMC` (voir aussi `MSG` en section 01) |
| 23 | [Piloter un laser sans cycles constructeur](laser-sans-cycles.md) | principes, `FCTDEF`/`SYNFCT` (sortie selon la vitesse) |
| 24 | [Mesure par palpeur](mesure-palpeur.md) | `MEAS`/`MEAW`, `MEAFRAME` |
| 25 | [Recherche de bloc](recherche-bloc.md) | reprise en cours de programme, `IPTRLOCK`/`IPTRUNLOCK` |
| 26 | [État au démarrage et au reset](etat-demarrage-reset.md) | qui décide de l'état initial (page) |
| 27 | [Analyse des données en temps réel](donnees-temps-reel.md) | observer vitesses, positions, temps (page) |

> **À retenir avant tout** : la différence entre **prétraitement** et **temps réel**
> (fiche [Variables système](variables-systeme.md)). Elle explique pourquoi certaines
> instructions arrêtent la machine en plein contour.
