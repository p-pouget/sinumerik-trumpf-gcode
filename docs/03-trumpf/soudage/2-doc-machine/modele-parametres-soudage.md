# Modèle : paramètres de soudage (technologie)

[← Doc machine](README.md)

> **Modèle** : fiche vide à copier dans `prive/03-trumpf/soudage/` puis à remplir avec la
> doc de votre machine. Ne jamais publier une fiche remplie. Les champs `<…>` sont à
> remplacer ; l'exemple rempli plus bas n'utilise **que des valeurs fictives**.

## Fiche vide

```markdown
---
type: technologie
procede: soudage
nom: <NOM>
source: doc machine TRUMPF, <titre du document>, <edition ou date>, p. <page>
version_logiciel: <version indiquee par la doc ou la machine>
statut: a-verifier            # a-verifier | teste-machine-AAAA-MM
confidentiel: oui
---

# <NOM> — <rôle en une phrase>

- **Rôle** : <ce que règle cette table ou ce jeu de paramètres>
- **Comment le programme la choisit** : <cycle, numéro, nom de fichier…>
- **Contenu** (ce que la table fixe) :

  | Grandeur | Signification | Unité | Modifiable par le programme ? |
  |---|---|---|---|
  | <GRANDEUR_1> | <…> | <…> | <oui / non / par cycle> |

- **Changer en cours de programme** : <possible ? comment ? précautions>
- **Pièges** : <…>
- **Statut** : ⚠️ à vérifier | 🔧 testé sur machine (<AAAA-MM>)
- **Source** : <titre de la doc machine>, <édition>, p. <page>
```

## Exemple rempli (valeurs fictives)

Même principe que l'exemple du [modèle de cycle](../../decoupe/2-doc-machine/modele-cycle-tc.md) :
en-tête de métadonnées rempli, puis chaque champ, avec la page de la doc. Utiliser des
valeurs **réelles uniquement dans `prive/`**.
