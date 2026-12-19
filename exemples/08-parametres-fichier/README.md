# Exemple 08 — Paramètres lus dans un fichier

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : — (exemple de logique, non géométrique) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Lire les dimensions d'une pièce dans un **fichier texte de la CN** (une « recette »),
vérifier chaque valeur, puis découper le rectangle correspondant. En cas de problème,
une alarme utilisateur, et pas de découpe.

Contenu attendu du fichier `RECETTE_PIECE` (deux lignes, valeurs d'exemple) :

```
120
60
```

## Fichiers

| Fichier | Rôle |
|---|---|
| [`RECETTE_2D.MPF`](RECETTE_2D.MPF) | `ISFILE`, `READ`, `ISNUMBER`/`NUMBER`, contrôles, découpe seulement si tout est bon |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Fichier présent ? `ISFILE` | N30 | [Chaînes et fichiers](../../docs/02-sinumerik/chaines-fichiers.md) |
| Lecture de lignes : `READ` | N60 | [Chaînes et fichiers](../../docs/02-sinumerik/chaines-fichiers.md) |
| Texte → nombre : `ISNUMBER`, `NUMBER` | N100–N120 | [Chaînes et fichiers](../../docs/02-sinumerik/chaines-fichiers.md) |
| Alarmes utilisateur | N40–N190 | [Alarmes et messages](../../docs/02-sinumerik/alarmes-messages.md) |

## Points clés

- **Tout vérifier avant d'utiliser une valeur lue** : fichier présent, lecture sans erreur,
  texte numérique, valeur dans des bornes.
- Les `IF` sont **imbriqués** et toujours fermés ; aucun saut ne sort d'un bloc `IF`.
- La découpe est protégée par le drapeau `OK`.

## Risques et limites

- Emplacement et nom exacts du fichier dans la mémoire CN : à adapter ⚠️.
- `READ` lit au moment du prétraitement : le fichier doit être prêt avant le départ du
  programme.
- Bornes de 500 mm : valeurs d'exemple. Cycles TRUMPF non écrits.

## Hauteur `Z`

Chaque programme pilote `Z` (`Z0` sur le dessus de la pièce) : montée sur place au
début, montée à `HAUT_SECU` avant tout déplacement, descente verticale à `HAUT_COUPE`,
remontée après chaque contour. Ces hauteurs sont des **valeurs d'exemple** ; la ligne
`; >>> TRUMPF : regulation de hauteur` rappelle que la hauteur réelle vient de la
régulation de hauteur ⚠️. Voir les [conventions communes](../README.md#conventions-communes).

## Statut des instructions utilisées

✅ `ISFILE`, `READ`, `ISNUMBER`, `NUMBER`, `IF`/`ELSE`, `SETAL` (*Notions complémentaires* 03/2013, §1.9, §1.12, §1.20, §1.21, §16.10)
⚠️ emplacement du fichier ; textes des alarmes ; cycles TRUMPF non écrits ; exemple non testé en simulation.
