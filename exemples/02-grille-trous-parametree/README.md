# Exemple 02 — Grille de trous paramétrée

[← Exemple 01](../01-contour-simple/) · [Exemples](../README.md) · Suivant : [Exemple 03 →](../03-log-fin-de-piece/)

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
| [`GRILLE_TROUS.MPF`](GRILLE_TROUS.MPF) | Programme principal : paramètres, contrôles, double boucle |
| [`TROU_ROND.SPF`](TROU_ROND.SPF) | Sous-programme `PROC` : un trou de centre et de diamètre donnés |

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
N220 IF (LIG MOD 2) == 0
N230   POS_X = ORIG_X + COL*PAS_X
N240 ELSE
N250   POS_X = ORIG_X + (NB_X-1-COL)*PAS_X
N260 ENDIF
```

```gcode
; Dans TROU_ROND.SPF : cercle complet par son centre relatif
N30 G42 G1 X=POS_X Y=POS_Y-RAYON F1500   ; amorce du centre vers le bas du cercle
N40 G2 X=POS_X Y=POS_Y-RAYON I0 J=RAYON  ; le centre est RAYON au-dessus du depart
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

## Statut des instructions utilisées

✅ `DEF` (dont `BOOL`), `IF/ELSE/ENDIF`, `FOR/ENDFOR`, `MOD`, `MSG`, `<<`, `PROC … SAVE`, `RET`, `G0 G1 G2 G40 G42`
✅ `EXTERN` (*Notions complémentaires* 03/2013, 1.24.3.2)
⚠️ cycles TRUMPF non écrits ; exemple non testé en simulation.
