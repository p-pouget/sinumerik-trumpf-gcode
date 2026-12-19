# Exemple 02 — Grille de trous paramétrée

[← Exemple 01](../01-contour-simple/) · [Exemples](../README.md) · Suivant : [Exemple 03 →](../03-log-fin-de-piece/)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant, sur tube (5 axes, `C1` indexé) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Découper une **grille de trous ronds** dont tout est paramétrable : nombre de trous,
entraxes, position et diamètre. On modifie **sept lignes** en tête de programme,
sans toucher au reste.

```
 ORIG_Y+2*PAS_Y   o → o → o → o → o      LIG=2 : gauche -> droite
 ORIG_Y+PAS_Y     o ← o ← o ← o ← o      LIG=1 : droite -> gauche (serpentin)
 ORIG_Y           o → o → o → o → o      LIG=0 : gauche -> droite (depart)
                 ORIG_X
```

## Fichiers

| Fichier | Rôle |
|---|---|
| [`GRILLE_TROUS_2D.MPF`](GRILLE_TROUS_2D.MPF) | Programme principal : paramètres, contrôles, double boucle |
| [`TROU_ROND.SPF`](TROU_ROND.SPF) | Sous-programme `PROC` : un trou de centre et de diamètre donnés |
| [`GRILLE_TROUS_3D.MPF`](GRILLE_TROUS_3D.MPF) | **Version 3D** — grille sur un tube, chaque trou coupé tête normale à la surface (5 axes) |
| [`TROU_TUBE.SPF`](TROU_TUBE.SPF) | Trou rond sur le dessus d'un tube, tête qui pivote en coupant (aussi dans les exemples 17 et 20) |

## Ce qu'il illustre

| Notion | Où | Fiche |
|---|---|---|
| Variables typées `DEF INT`/`REAL` | MPF, en tête | [Variables](../../docs/02-sinumerik/variables.md) |
| Contrôle des paramètres : booléen `PARAM_OK`, `IF … ELSE … ENDIF` | MPF N10–N100, N400–N430 | [Structures de contrôle](../../docs/02-sinumerik/structures-controle.md) |
| Double boucle `FOR`, `MOD` | MPF N200–N310 | [Structures de contrôle](../../docs/02-sinumerik/structures-controle.md) |
| `PROC` avec paramètres, `SAVE`, `RET` | SPF | [Sous-programmes](../../docs/02-sinumerik/sous-programmes.md) |
| Message construit avec `<<` | MPF N280 | [Chaînes](../../docs/02-sinumerik/chaines-fichiers.md) |

## Points clés

```gcode
; Parcours en serpentin : on inverse le sens une ligne sur deux
N220     IF (LIG MOD 2) == 0
N230       POS_X = ORIG_X + COL*PAS_X            ; ligne paire : gauche -> droite
N240     ELSE
N250       POS_X = ORIG_X + (NB_X-1-COL)*PAS_X   ; ligne impaire : droite -> gauche
N260     ENDIF
```

```gcode
; Dans TROU_ROND.SPF : cercle complet par son centre relatif
N30 G42 G1 X=POS_X Y=POS_Y-RAYON Z=HT_COUPE F1500   ; amorce du centre vers le bas du cercle
N40 G2 X=POS_X Y=POS_Y-RAYON Z=HT_COUPE I0 J=RAYON  ; le centre est RAYON au-dessus du depart
```

- **Contrôles avant tout mouvement** : des paramètres absurdes (0 trou, trous qui se
  touchent) donnent un message et un `M0` **sans aucun mouvement**. Tout l'usinage est
  placé dans un seul `IF PARAM_OK … ELSE … ENDIF`, ce qui évite les sauts hors d'un
  bloc `IF`.
- **`SAVE`** dans le `PROC` garantit que l'appelant retrouve ses fonctions G
  modales, même si le sous-programme les change. Contrepartie : le contournage
  continu est interrompu au retour (manuel Siemens *Notions complémentaires*, 1.24.2.4).
- **Noms de variables sûrs** : `COL`, `LIG`, `POS_X`, `ORIG_X`… Un nom doit
  commencer par deux lettres ou `_` (31 caractères au plus), et ne jamais reprendre
  une adresse CN comme `I`, `J`, `X0` ou `R`.
- **`FOR` exige une valeur de départ inférieure à la valeur finale**
  (*Notions complémentaires*, 1.12.3). `FOR COL = 0 TO NB_X-1` impose donc
  `NB_X ≥ 2`, ce que vérifie le contrôle des paramètres.
- **Serpentin** : il réduit les déplacements à vide par rapport à un retour au début
  de ligne.

## Où et comment l'utiliser

1. Copier les **deux** fichiers dans le même répertoire (une pièce `WKS.DIR`, ou
   `MPF.DIR` + `SPF.DIR`).
2. Modifier le bloc `PARAMETRES A MODIFIER`.
3. Compléter les lignes `>>> TRUMPF`.
4. Simuler : vérifier le nombre de trous et leur position sur l'aperçu graphique.

Pour aller plus loin, un écran de saisie [Run MyScreens](../../docs/05-avance/run-myscreens.md)
pourrait remplir ces paramètres depuis l'IHM.

## Risques et limites

- `EXTERN` est **obligatoire** ici : le sous-programme est dans le répertoire de la
  pièce ou dans `SPF.DIR` (*Notions complémentaires*, 1.24.3.2).
- Une grille d'**une seule** ligne ou colonne n'est pas gérée (contrainte du `FOR`
  ci-dessus). Pour ce cas, utiliser une boucle `WHILE`.
- ⚠️ Le diamètre doit rester **nettement supérieur à la saignée**. Sinon, la
  correction `G42` ne peut pas suivre le cercle et la CN déclenche une alarme.
- ⚠️ Le `MSG` à chaque trou ajoute un bloc par trou. Sans gravité ici, puisqu'on est
  hors contour.
- Correction de saignée et cycles TRUMPF : mêmes réserves qu'à l'[exemple 01](../01-contour-simple/).
- Les contrôles portent sur les paramètres, **pas sur la taille de la tôle** : une
  grille trop grande sort de la pièce.

## Hauteur `Z` (version 2D)

La version 2D pilote toujours `Z` (tôle à plat, `Z0` sur le dessus de la tôle) : montée à
`HAUT_SECU` avant tout déplacement, descente à `HAUT_COUPE` au-dessus du point de perçage,
remontée après chaque contour. Ces deux hauteurs sont des **valeurs d'exemple**
(`DEF REAL` en tête de programme). Après chaque descente, la ligne
`; >>> TRUMPF : regulation de hauteur` rappelle que, sur la machine, la hauteur réelle
vient de la régulation de hauteur ⚠️. `G0 B0 C0` (tête verticale) est aussi une valeur
d'exemple ⚠️. Voir les [conventions communes](../README.md#conventions-communes).

`TROU_ROND.SPF` reçoit les deux hauteurs en paramètres (`HT_COUPE`, `HT_SECU`) : il descend
lui-même avant d'allumer et remonte après avoir éteint.

## Version 3D — grille sur un tube, tête qui pivote en coupant (5 axes)

La même grille paramétrée, sur un **tube** : `NB_X` trous le long du tube, sur `NB_ANG`
rangées réparties autour. Le vireur `C1` amène chaque rangée sur le dessus (indexation),
puis chaque trou est coupé **tête perpendiculaire à la surface courbe**.

> ⚠️ **5 axes** : la tête pivote pendant la coupe pour rester normale au tube. **Vireur
> `C1`** : la pièce tourne ; toujours dégager la tête avant de tourner le tube. Simuler
> avec le tube et le montage réels.

```gcode
N220   G0 X=ORIG_X Y0.000 Z=RAYON_TUBE+HAUT_SECU B0.000 C90.000   ; degager AVANT de tourner
N230   G0 X=ORIG_X Y0.000 Z=RAYON_TUBE+HAUT_SECU B0.000 C90.000 C1=DC(ANGLE_C1) ; rangee suivante
N260     G0 X=POS_X Y0.000 Z=RAYON_TUBE+HAUT_SECU B0.000 C90.000   ; au-dessus du centre du trou
N270     TROU_TUBE(D_TROU, RAYON_TUBE, HAUT_COUPE, HAUT_SECU, NB_SEG)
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
  du trou le long du tube, comme `TROU_ICI.SPF` des exemples 17 et 20 en 2D.
- **Pas de `G41`/`G42`** : la correction de saignée sur surface courbe n'est pas établie
  (⚠️). La tête perce verticale, s'incline pendant l'amorce, et revient verticale.
- **`$PI`** : constante π de la CN, utilisée pour convertir les radians en degrés
  (*Notions de base* 03/2013, exemple du §7.1).
- **Hypothèses** (⚠️ à adapter) : tube posé selon X, `C1` tourne autour de son axe,
  origine `G54` sur l'axe du tube (dessus en `Y0 Z=RAYON_TUBE`) (voir
  [état des vérifications](../../etat-des-verifications.md)).

## Statut des instructions utilisées

✅ `DEF` (dont `BOOL`), `IF/ELSE/ENDIF`, `FOR/ENDFOR`, `MOD`, `MSG`, `<<`, `PROC … SAVE`, `RET`, `G0 G1 G2 G40 G42`
✅ `EXTERN` (*Notions complémentaires* 03/2013, 1.24.3.2)
⚠️ cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ `IC()`, `SIN`/`COS`, `$PI`, `C1=DC(…)`, axes rotatifs dans un `G1`
(*Notions de base* §7.1, §8.3.2, §8.3.4)
⚠️ convention des angles `B`/`C` ; cotes réelles calculées par la FAO ; correction de saignée sur tube ;
hauteurs ; cycles TRUMPF non écrits ; version 3D non testée en simulation.
