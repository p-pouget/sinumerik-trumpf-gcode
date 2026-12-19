# Exemple 03 — Log de fin de pièce

[← Exemple 02](../02-grille-trous-parametree/) · [Exemples](../README.md) · Suivant : [Exemple 04 →](../04-sous-programme-proc/)

**Versions** : 2D : tôle à plat · 3D : — (non géométrique) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel. `LOG_PIECE.SPF` **écrit un fichier** dans la mémoire de la CN.

## But

Garder une **trace de chaque pièce produite** dans un fichier texte de la CN : date,
heure, programme, temps de cycle et statut. Le fichier est au format **CSV** (séparateur
`;`). On peut ensuite l'exploiter sur PC, dans un tableur ou avec un petit
script (Python par exemple). Le dépôt n'en fournit pas, mais le format est simple : un
tel script s'écrit facilement, à la main ou avec l'aide d'une IA.

Exemple de contenu :

```
date;heure;programme;temps_s;statut
2026-3-7;9:5:12;MAIN_2D;84.2;0
2026-3-7;9:7:01;MAIN_2D;83.9;0
```

## Fichiers

| Fichier | Rôle |
|---|---|
| [`LOG_PIECE.SPF`](LOG_PIECE.SPF) | Sous-programme réutilisable qui écrit une ligne de log |
| [`MAIN_2D.MPF`](MAIN_2D.MPF) | Programme de démonstration qui montre **où** appeler le log |

## Ce qu'il illustre

| Notion | Où | Fiche |
|---|---|---|
| `PROC` avec paramètres `STRING` et `INT` | SPF, ligne `PROC` | [Sous-programmes](../../docs/02-sinumerik/sous-programmes.md) |
| `STOPRE` avant les lectures temps réel | SPF N20 | [Variables système](../../docs/02-sinumerik/variables-systeme.md) |
| `$A_YEAR`…`$A_SECOND`, `$AC_ACT_PROG_NET_TIME` | SPF N30, N80 | [Variables système](../../docs/02-sinumerik/variables-systeme.md) |
| `ISFILE`, `WRITE`, test du code d'erreur | SPF N40–N110 | [Chaînes et fichiers](../../docs/02-sinumerik/chaines-fichiers.md) |
| `SPRINT`, `<<` | SPF N80–N90 | [Chaînes et fichiers](../../docs/02-sinumerik/chaines-fichiers.md) |

## Où l'insérer dans VOTRE programme

**Un seul endroit possible : à la fin, hors contour, juste avant `M30`.**

```gcode
; ... fin du dernier contour ...
; >>> TRUMPF : extinction laser
N800 G0 X-20.000 Y60.000 Z=HAUT_SECU   ; position a adapter
N850 LOG_PIECE("MAIN_2D", 0)   ; <-- ICI
N900 M30
```

Pourquoi ?
- `LOG_PIECE` commence par `STOPRE`, et lit des variables temps réel. **Au milieu
  d'un contour, la machine s'arrêterait en pleine coupe.**
- En fin de programme, la machine est de toute façon à l'arrêt : le coût est nul.

Dans un **programme FAO** qu'on ne veut pas modifier, on peut créer un petit
programme principal qui appelle le programme FAO, puis `LOG_PIECE`. ⚠️ Cela suppose
que le programme FAO puisse être appelé comme un sous-programme, ce qui est à
vérifier.

## Risques et limites

- **Répertoire et nom du fichier** : sans chemin, `WRITE` crée le fichier dans le
  **répertoire du programme sélectionné**, et ajoute `_MPF` au nom : on obtient
  `LOG_PIECES_MPF`. Le nom fait 32 octets au plus, le chemin 128, et chaque `WRITE`
  ajoute un saut de ligne (*Notions complémentaires* 03/2013, 1.18).
- ⚠️ **Mémoire CN** : le fichier grossit à chaque pièce, d'environ 40 octets par
  ligne. Sa taille maximale est fixée par le constructeur (paramètre MD11420) :
  au-delà, `WRITE` renvoie une erreur et la ligne n'est pas écrite. Prévoir de le récupérer et de le vider régulièrement. Pour une rotation
  automatique, voir `DELETE` dans la [fiche fichiers](../../docs/02-sinumerik/chaines-fichiers.md).
- **Temps** : on utilise `$AC_ACT_PROG_NET_TIME` (temps net du programme en cours,
  en secondes), qui est **toujours actif**. `$AC_CYCLE_TIME` doit au contraire être
  activé par le constructeur (MD27860) et ne compte qu'en mode AUTOMATIQUE
  (*Notions complémentaires*, 16.8). ⚠️ Comportement exact à vérifier en simulation
  (programme FAO appelé, arrêts `M0`).
- **Format des nombres** : `SPRINT("%D")` n'ajoute pas de zéro de remplissage
  (9:5:12 et non 09:05:12). Une largeur `%<m>D` complète avec des **espaces**, pas
  avec des zéros (*Notions complémentaires*, 1.9.9). Un script de lecture devra en tenir compte.
- **Une erreur d'écriture n'arrête pas la production** : c'est un choix. Un message
  avertit l'opérateur. Pour bloquer au contraire, ajouter un `M0` après le `MSG`.
- Le nom du programme est **passé en paramètre** : la CN ne le devine pas ici.

## Hauteur `Z` (version 2D)

La version 2D pilote toujours `Z` (tôle à plat, `Z0` sur le dessus de la tôle) : montée à
`HAUT_SECU` avant tout déplacement, descente à `HAUT_COUPE` au-dessus du point de perçage,
remontée après chaque contour. Ces deux hauteurs sont des **valeurs d'exemple**
(`DEF REAL` en tête de programme). Après chaque descente, la ligne
`; >>> TRUMPF : regulation de hauteur` rappelle que, sur la machine, la hauteur réelle
vient de la régulation de hauteur ⚠️. `G0 B0 C0` (tête verticale) est aussi une valeur
d'exemple ⚠️. Voir les [conventions communes](../README.md#conventions-communes).

## Statut des instructions utilisées

✅ `PROC`, `DEF`, `STOPRE`, `ISFILE`, `WRITE` (chemin, nom, taille), `SPRINT`, `<<`, `MSG`, `RET`, `EXTERN`, `$A_YEAR`…`$A_SECOND`, `$AC_ACT_PROG_NET_TIME`
(manuel Siemens *Job Planning* 03/2013 : 1.9, 1.18, 1.21, 1.24, 16.8)
⚠️ exemple non testé en simulation.
