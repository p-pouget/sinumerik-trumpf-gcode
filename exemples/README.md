# Exemples de programmes

[← Sommaire](../README.md)

> ⚠️ **AVERTISSEMENT** : tous ces programmes sont des exemples pédagogiques **non
> testés sur machine**. À valider en simulation, puis à vide (laser éteint, avance
> réduite), par une personne habilitée, avant tout usage réel.

Chaque dossier contient des fichiers **`.MPF`** (programme principal) et/ou **`.SPF`**
(sous-programme) en syntaxe SINUMERIK 840D sl, plus un `README` qui explique le but,
l'insertion dans un programme, les risques et le statut ✅/⚠️ des instructions.

| # | Exemple | Fichiers | Notions |
|---|---|---|---|
| 01 | [Contour simple](01-contour-simple/) | `CONTOUR_SIMPLE.MPF` | ordre d'un programme, `G41`/`G42`, cercle complet, `RND` |
| 02 | [Grille de trous paramétrée](02-grille-trous-parametree/) | `GRILLE_TROUS.MPF`, `TROU_ROND.SPF` | `DEF`, contrôles `IF`, double `FOR`, `PROC` |
| 03 | [Log de fin de pièce](03-log-fin-de-piece/) | `MAIN.MPF`, `LOG_PIECE.SPF` | `STOPRE`, date/heure, `WRITE`, `ISFILE`, `SPRINT` |
| 04 | [Sous-programme PROC](04-sous-programme-proc/) | `PLAQUE_OBLONGS.MPF`, `OBLONG.SPF` | `PROC` à 5 paramètres, `ATRANS`/`AROT`, `$P_PFRAME` |
| 05 | [Action synchrone](05-action-synchrone-puissance/) | `SURV_VITESSE.MPF` | `WHENEVER … DO`, `$AC_VACTW`, `CANCEL` |

## Conventions communes

- **Lignes `; >>> TRUMPF : …`** : emplacement d'un cycle TRUMPF (technologie,
  allumage, extinction…). Elles sont **volontairement non écrites**, car leurs
  paramètres dépendent de la machine. Les compléter avec **votre** documentation
  TRUMPF. On les retrouve toutes en cherchant `>>> TRUMPF`.
- **Pas d'accents** dans les fichiers CN (encodage).
- **Positions de dégagement arbitraires** (`G0 X-20 Y80`…) : à adapter à la machine.
- Les sous-programmes sont appelés **par leur nom**. Il faut les copier dans le même
  répertoire que le programme principal, ou dans `SPF.DIR`.

## Tester sans machine

La syntaxe Siemens (variables, boucles, `PROC`, fichiers) peut être testée dans
**SinuTrain** (voir [Run MyVirtual Machine](../docs/05-avance/run-myvirtual-machine.md)),
**sans les lignes TRUMPF**, qui sont de toute façon en commentaire.
