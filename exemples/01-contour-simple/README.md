# Exemple 01 — Contour simple

[← Exemples](../README.md) · Suivant : [Exemple 02 →](../02-grille-trous-parametree/)

> ⚠️ **AVERTISSEMENT** : programme d'exemple **non testé sur machine**. À valider en
> simulation, puis à vide (laser éteint, avance réduite), par une personne habilitée,
> avant tout usage réel.

## But

Découper une plaque de **100 × 60 mm** avec des **coins arrondis R5** et un **trou
Ø20** au centre. C'est le programme minimal qui montre l'ordre type : états
initiaux, technologie, contours intérieurs, contour extérieur, fin.

```
   Y
 60 ┌───────────────────────┐   coins R5
    │                       │
 30 ●→      ( Ø20 )         │   ● amorce exterieure en (-5,30)
    │                       │
  0 └───────────────────────┘
    0                      100  X
```

## Fichier

| Fichier | Rôle |
|---|---|
| [`CONTOUR_SIMPLE.MPF`](CONTOUR_SIMPLE.MPF) | Programme principal complet |

## Ce qu'il illustre

| Notion | Blocs | Fiche |
|---|---|---|
| États initiaux explicites | N10–N50 | [Structure](../../docs/00-introduction/structure-programme.md) |
| Cercle complet par `I`/`J` | N120 | [Déplacements](../../docs/01-base-iso/deplacements.md) |
| Correction de saignée `G41`/`G42`/`G40` | N110, N130, N210, N270 | [Correction de saignée](../../docs/02-sinumerik/correction-saignee.md) |
| Arrondis `RND=` | N220–N250 | [Éléments de contour](../../docs/02-sinumerik/elements-contour.md) |
| Contournage `G64`, angles `G450` | N40–N50 | [Trajectoire](../../docs/02-sinumerik/trajectoire-vitesse.md) |

## Points clés

```gcode
N110 G42 G1 X50 Y20 F1500    ; trou : G42, amorce du centre vers le cercle
N120 G2 X50 Y20 I0 J10       ; cercle complet : point final = point de depart
...
N210 G41 G1 X0 Y30 F2000     ; exterieur : G41, amorce depuis l'exterieur
N220 Y60 RND=5               ; l'arrondi est insere entre ce bloc et le suivant
```

- **Les trous d'abord, l'extérieur en dernier** : si l'on découpait l'extérieur en
  premier, la pièce libérée pourrait bouger avant la découpe des trous.
- **Le côté de correction suit le sens de parcours** : un contour extérieur horaire
  se corrige en `G41`, un trou horaire en `G42`.
- **Les amorces** se font hors de la matière utile : au centre du trou, et à
  gauche de la pièce pour l'extérieur.

## Où et comment l'utiliser

1. Copier le fichier dans le répertoire des programmes (`MPF.DIR` ou une pièce `WKS.DIR`).
2. Compléter les lignes `>>> TRUMPF` avec les cycles et paramètres de **votre**
   documentation TRUMPF : technologie, allumage, extinction, et éventuellement
   correction de saignée.
3. Régler l'origine `G54` au coin inférieur gauche de la tôle.
4. Simuler, puis faire la marche à vide.

## Risques et limites

- ⚠️ **Correction de saignée** : sur la machine, elle est peut-être gérée par
  `TC_LASERCORR_ON`/`OFF` plutôt que par `G41`/`G42` directement. À vérifier avant
  usage ([a-verifier](../../docs/03-trumpf/a-verifier.md)).
- ⚠️ **Avance `F`** : elle est probablement remplacée par la technologie TRUMPF.
- La position de dégagement N900 est arbitraire. À adapter à la machine.
- Sur la sortie de N260–N270, le faisceau repasse sur le point d'entrée : le
  recouvrement exact est un réglage technologique.

## Statut des instructions utilisées

✅ `G17 G90 G71 G94 G40 G41 G42 G54 G64 G450 G0 G1 G2 RND M30` (Siemens standard)
⚠️ cycles TRUMPF non écrits, correction de saignée sur machine TRUMPF.
