# Modèle : alarme TRUMPF

[← Doc machine](README.md)

> **Modèle** : fiche vide à copier dans `prive/03-trumpf/decoupe/` puis à remplir avec la
> doc de votre machine. Ne jamais publier une fiche remplie. Les champs `<…>` sont à
> remplacer ; l'exemple rempli plus bas n'utilise **que des valeurs fictives**.

## Fiche vide

```markdown
---
type: alarme-trumpf
procede: decoupe
nom: <NOM>
source: doc machine TRUMPF, <titre du document>, <edition ou date>, p. <page>
version_logiciel: <version indiquee par la doc ou la machine>
statut: a-verifier            # a-verifier | teste-machine-AAAA-MM
confidentiel: oui
---

# <NOM> — <rôle en une phrase>

- **Numéro** : <numéro affiché>
- **Texte affiché** : <texte, reformulé si long>
- **Origine** : <cycle TRUMPF / automate / capteur…>
- **Cause probable** : <…>
- **Remède** : <…>
- **Effacement** : <RESET / départ cycle / mise hors tension…>
- **Statut** : ⚠️ à vérifier | 🔧 rencontrée sur machine (<AAAA-MM>)
- **Source** : <titre de la doc machine>, <édition>, p. <page>
```

## Exemple rempli (valeurs fictives)

Même principe que l'exemple du [modèle de cycle](modele-cycle-tc.md) :
en-tête de métadonnées rempli, puis chaque champ, avec la page de la doc. Utiliser des
valeurs **réelles uniquement dans `prive/`**.
