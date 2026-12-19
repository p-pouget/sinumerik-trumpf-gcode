# Exemple 23 — Répétition de section (`REPEAT`)

[← Exemples](../README.md)

**Versions** : 2D : tôle à plat · 3D : tête qui pivote en coupant, sur tube (5 axes, `C1` indexé) · [légende](../README.md)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Découper **4 lumières carrées** alignées en écrivant le contour **une seule fois**.
`REPEAT` rejoue la section du programme repérée par une étiquette, et un `ATRANS` placé
dans la section décale l'origine à chaque passage.

```
 Y20   □      □      □      □        □ = lumière 10 × 10, centre = perçage
       20     50     80     110  X   (1 passage + 3 répétitions)
```

## Fichiers

| Fichier | Rôle |
|---|---|
| [`REPETITION_2D.MPF`](REPETITION_2D.MPF) | Section étiquetée `DEBUT:`, répétée par `REPEAT DEBUT P=3` |
| [`REPETITION_3D.MPF`](REPETITION_3D.MPF) | **Version 3D** — 4 lumières autour d'un tube, tête normale à la surface (5 axes), `REPEAT` + `C1=IC(90)` |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| Étiquette `DEBUT:` après le numéro de bloc | N100 | [Structures de contrôle](../../docs/02-sinumerik/structures-controle.md) |
| `REPEAT étiquette P=n` : section entre l'étiquette et le `REPEAT` | N190 | [Structures de contrôle](../../docs/02-sinumerik/structures-controle.md) |
| Décalage cumulé `ATRANS` | N170 | [Origines et frames](../../docs/02-sinumerik/origines-frames.md) |

## Points clés

```gcode
N100 DEBUT: G0 X0.000 Y0.000 Z=HAUT_SECU   ; au-dessus du centre
...
N170 ATRANS X30                      ; lumiere suivante 30 mm plus loin (seul dans son bloc)
N180 G0 X0.000 Y0.000 Z=HAUT_SECU   ; deplacement avant REPEAT (recommande, 1.11)
N190 REPEAT DEBUT P=3                ; rejoue N100 a N180 encore 3 fois
```

- **`P=3` = 3 répétitions en plus** du premier passage, donc 4 lumières. Sans `P`, la
  section est répétée une fois (*Notions complémentaires* 03/2013, §1.11).
- **Avec `REPEAT étiquette`**, l'étiquette doit se trouver **avant** le `REPEAT`.
- **`ATRANS` s'ajoute** au frame existant : chaque passage décale de 30 mm de plus. Un
  `TRANS` remettrait le frame à zéro à chaque fois.
- Le manuel recommande de placer `REPEAT` **après un bloc de déplacement** (N180).

## `REPEAT` ou `FOR` ?

| | `REPEAT` | `FOR` |
|---|---|---|
| Lisibilité | Le code à répéter reste « à plat » | Le code est dans une structure |
| Compteur | Aucun (pas de variable) | Variable de boucle, utilisable dans les calculs |
| Cas typique | Rejouer un passage tel quel | Positions calculées (voir [exemple 02](../02-grille-trous-parametree/)) |

## Risques et limites

- Le dernier passage fait encore un `ATRANS` et un `G0` vers une 5ᵉ position, sans
  découper. Le `TRANS` final remet le repère à zéro.
- Une section répétée ne doit pas chevaucher une structure de contrôle (`IF`, `FOR`…).
- Correction de saignée et cycles TRUMPF : mêmes réserves qu'à l'[exemple 01](../01-contour-simple/).

## Hauteur `Z` (version 2D)

La version 2D pilote toujours `Z` (tôle à plat, `Z0` sur le dessus de la tôle) : montée à
`HAUT_SECU` avant tout déplacement, descente à `HAUT_COUPE` au-dessus du point de perçage,
remontée après chaque contour. Ces deux hauteurs sont des **valeurs d'exemple**
(`DEF REAL` en tête de programme). Après chaque descente, la ligne
`; >>> TRUMPF : regulation de hauteur` rappelle que, sur la machine, la hauteur réelle
vient de la régulation de hauteur ⚠️. `G0 B0 C0` (tête verticale) est aussi une valeur
d'exemple ⚠️. Voir les [conventions communes](../README.md#conventions-communes).

## Version 3D — lumières autour d'un tube, tête qui pivote en coupant (5 axes)

4 lumières carrées 10 × 10 réparties tous les 90° autour d'un **tube** : la section est
écrite une fois, `REPEAT` la rejoue et `C1=IC(90)` tourne le tube à chaque passage.
Chaque lumière est coupée **tête perpendiculaire à la surface courbe**.

> ⚠️ **5 axes** : la tête pivote pendant la coupe pour rester normale au tube. **Vireur
> `C1`** : la pièce tourne ; toujours dégager la tête avant de tourner le tube. Simuler
> avec le tube et le montage réels.

```gcode
N120 CIP X=X_G Y=RHO*SIN(PHI_L) Z=RHO*COS(PHI_L) B=PHI_L C90.000 I1=X_G J1=0 K1=RHO
N130 G1 X=X_D Y=RHO*SIN(PHI_L) Z=RHO*COS(PHI_L) B=PHI_L C90.000
N170 G0 X=CENTRE_X Y0.000 Z=RAYON_TUBE+HAUT_SECU B0.000 C90.000          ; degager AVANT de tourner
N180 G0 X=CENTRE_X Y0.000 Z=RAYON_TUBE+HAUT_SECU B0.000 C90.000 C1=IC(90) ; tube +90 deg (Notions de base 8.3.4)
N190 REPEAT DEBUT P=3                ; N100 a N180 rejoues 3 fois : 4 lumieres
```

- **Les côtés le long du tube** (`X25` → `X35`) restent des droites, à angle constant
  autour du tube : simple `G1`, angle `B` constant.
- **Les côtés autour du tube** sont des arcs de cercle centrés sur l'axe du tube, dans un
  plan `X` = constante. `CIP` les décrit par trois points (départ, sommet du tube,
  arrivée), et l'angle de tête final `B=±PHI_L` est donné dans le même bloc : la tête
  pivote pour rester normale à la surface (même principe que l'[exemple 10](../10-arc-espace/)).
  ⚠️ `B` dans un bloc `CIP` : non décrit par le manuel, à confirmer en simulation.
- **Format FAO** : chaque bloc de déplacement donne tous les axes (`X Y Z B C`, et `C1`
  quand le tube tourne). `F` n'est écrit qu'une fois (modal, *Notions de base* §7.1).
- **`PHI_L`** : demi-côté de la lumière converti en angle autour du tube
  (`DEMI_COTE / RAYON_TUBE × 180 / $PI`).
- **Pas de `G41`/`G42`** : correction de saignée sur tube non établie (⚠️).
- **Hypothèses** (⚠️ à adapter) : tube posé selon X, `C1` tourne autour de son axe,
  origine `G54` sur l'axe du tube (dessus en `Y0 Z=RAYON_TUBE`) (voir
  [état des vérifications](../../etat-des-verifications.md)).

## Statut des instructions utilisées

✅ `REPEAT`, étiquettes, `ATRANS`, `TRANS`, `G41`/`G42`/`G40` (*Notions complémentaires* 03/2013, §1.11 ; *Notions de base*, §12.3.1, §10.1)
⚠️ cycles TRUMPF non écrits ; exemple non testé en simulation.

**Version 3D** : ✅ `REPEAT`, `C1=IC(…)`, `CIP`, `SIN`/`COS`, `$PI` (*Notions complémentaires* §1.11 ; *Notions de base* §7.1, §8.3.4, §9.6.6)
⚠️ convention des angles `B`/`C` ; cotes réelles calculées par la FAO ; correction de saignée sur tube ;
hauteurs ; cycles TRUMPF non écrits ; version 3D non testée en simulation.
