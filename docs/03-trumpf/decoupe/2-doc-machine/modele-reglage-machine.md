# Modèle : réglage de la machine (capteur, axe, fonction)

[← Doc machine](README.md)

> **Modèle** : fiche vide à copier dans `prive/03-trumpf/decoupe/` puis à remplir avec la
> doc de votre machine. Ne jamais publier une fiche remplie. Les champs `<…>` sont à
> remplacer ; l'exemple rempli plus bas n'utilise **que des valeurs fictives**.

## Fiche vide

```markdown
---
type: reglage-machine
procede: decoupe
nom: <NOM>
source: doc machine TRUMPF, <titre du document>, <edition ou date>, p. <page>
version_logiciel: <version indiquee par la doc ou la machine>
statut: a-verifier            # a-verifier | teste-machine-AAAA-MM
confidentiel: oui
---

# <NOM> — <rôle en une phrase>

- **Rôle** : <ce que règle ce réglage (capteur, axe, fonction)>
- **Où il se règle** : <écran, paramètre, cycle>
- **Valeur sur ma machine** : <ne la noter que dans prive/, jamais publiée>
- **Effet sur les programmes** : <…>
- **Pièges** : <…>
- **Statut** : ⚠️ à vérifier | 🔧 relevé sur machine (<AAAA-MM>)
- **Source** : <titre de la doc machine>, <édition>, p. <page>
```

## Exemple rempli (valeurs fictives)

Même principe que l'exemple du [modèle de cycle](modele-cycle-tc.md) :
en-tête de métadonnées rempli, puis chaque champ, avec la page de la doc. Utiliser des
valeurs **réelles uniquement dans `prive/`**.
