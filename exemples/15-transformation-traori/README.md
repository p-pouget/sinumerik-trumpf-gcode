# Exemple 15 — Transformation TRAORI (biseau)

[← Exemples](../README.md) · Voir aussi : [parcours 5 axes](../../docs/parcours-5-axes.md)

**Versions** : 2D : — · 3D : tête qui pivote en coupant · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.
>
> ⚠️ **5 axes : risque de collision.** La tête pivote pendant le programme. Simuler
> **avec le montage réel**, puis faire la marche à vide avec `OVRRAP` et `OVR` réduits.

## But

C'est le **seul exemple du dépôt écrit avec la transformation `TRAORI`**. Les autres
exemples 3D donnent `X Y Z B C` dans chaque bloc, comme un programme FAO. Ici, la CN
calcule elle-même les axes à partir de la pointe et de l'orientation :

1. **`TRAORI`** : les cotes `X`/`Y`/`Z` désignent la **pointe de l'outil** ;
2. **orientation par vecteur** `A3`/`B3`/`C3` ;
3. **la tête qui pivote pendant la coupe** : position et orientation changent dans le
   même bloc (5 axes simultanés) ;
4. **pointe immobile pendant un changement d'orientation** : la CN compense
   automatiquement avec les axes linéaires.

Le programme coupe une ligne dont le **biseau passe de 0 à 45° en coupant** (de X0 à
X50), continue à 45° jusqu'à X100, puis remet l'outil vertical, pointe immobile.

```
 vertical (A3=0 C3=1)   s'incline en coupant   biseau 45° (A3=-1 C3=1)   retour vertical
        |                   |  /  \                 \                        |
        ● X0 ───────────────────────→ X50 ──────────→ X100 (pointe fixe)     ●
```

## Fichier

| Fichier | Rôle |
|---|---|
| [`TRAORI_BISEAU_3D.MPF`](TRAORI_BISEAU_3D.MPF) | Programme complet, avec rapides ralentis pour la mise au point |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| `TRAORI` / `TRAFOOF`, cotes à la pointe de l'outil | N40, N180 | [Orientation de la tête](../../docs/02-sinumerik/orientation-tete.md) |
| `ORIWKS` : orientation dans le repère pièce ; `ORIVECT` | N50, N60 | [Orientation de la tête](../../docs/02-sinumerik/orientation-tete.md) |
| Vecteur `A3`/`B3`/`C3` (pointe vers porte-outil) | N100, N130, N160 | [Orientation de la tête](../../docs/02-sinumerik/orientation-tete.md) |
| La tête pivote en coupant (position + orientation dans un bloc) | N130 | [Orientation de la tête](../../docs/02-sinumerik/orientation-tete.md) |
| Hauteurs `Z` en valeurs d'exemple + régulation de hauteur | N30, N110, N170 | [Exemples](../README.md) |
| Longueur d'outil, indispensable en 5 axes | prérequis | [Outils et correcteurs](../../docs/02-sinumerik/outils-correcteurs.md) |
| `OVRRAP` pour la mise au point | N25, N190 | [Conduite de trajectoire](../../docs/02-sinumerik/trajectoire-vitesse.md) |

## Points clés

```gcode
N40 TRAORI
N50 ORIWKS                   ; orientation dans le repere piece
N130 G1 X50.000 Y0.000 Z=HAUT_COUPE A3=-1 B3=0 C3=1 F1500
N140 G1 X100.000 Y0.000 Z=HAUT_COUPE A3=-1 B3=0 C3=1
N160 G1 X100.000 Y0.000 Z=HAUT_COUPE A3=0 B3=0 C3=1 F1000   ; outil de nouveau vertical
```

- **Le vecteur n'a pas besoin d'être normé** : `A3=-1 C3=1` donne 45° dans le plan XZ.
- **N130 porte position et orientation** : la CN fait pivoter la tête pendant le
  déplacement de la pointe, c'est le 5 axes simultané.
- **N160 répète les mêmes cotes** : seule l'orientation change. La pointe reste au même point et la CN
  déplace les axes linéaires pour compenser la rotation de la tête (*Notions
  complémentaires* 03/2013, §6.2.2).
- **`ORIWKS` est le réglage de base** recommandé par le manuel pour un programme
  5 axes (§6.2.6).

## Risques et limites

- ⚠️ **Activation de `TRAORI`** : sur la machine, elle se fait peut-être par un cycle
  TRUMPF. À vérifier dans un programme de la FAO TRUMPF.
- ⚠️ **Longueur d'outil** : toute la trajectoire en dépend. Ce qui sert d'« outil »
  sur le laser (point focal, buse) est à vérifier dans la doc TRUMPF.
- ⚠️ **Sens réel de l'inclinaison** : il dépend de la cinématique de la machine.
  Contrôler en simulation que la tête s'incline du côté voulu.
- ⚠️ **Hauteur de coupe** : `HAUT_COUPE` est une valeur d'exemple ; sur la machine, la
  distance buse-tôle est gérée par la régulation de hauteur et la technologie.
- ⚠️ **Avance pendant un pivot pointe immobile** (N160) : l'interprétation de `F` quand
  seule l'orientation change est à confirmer (voir `FGROUP` dans
  [Orientation de la tête](../../docs/02-sinumerik/orientation-tete.md)).

## Statut des instructions utilisées

✅ `TRAORI`, `TRAFOOF`, `ORIWKS`, `ORIVECT`, `A3`/`B3`/`C3`, `DEF`, `OVRRAP` (*Notions complémentaires* 03/2013, §6.2.2, §6.2.4, §6.2.6 ; *Notions de base*, §7.6)
⚠️ activation 5 axes et outil sur la machine TRUMPF ; cycles TRUMPF non écrits ; exemple non testé en simulation.
