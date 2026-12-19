# Modèle : cycle TRUMPF de soudage

[← Doc machine](README.md)

> **Modèle** : fiche vide à copier dans `prive/03-trumpf/soudage/` puis à remplir avec la
> doc de votre machine. Ne jamais publier une fiche remplie. Les champs `<…>` sont à
> remplacer ; l'exemple rempli plus bas n'utilise **que des valeurs fictives**.

## Fiche vide

```markdown
---
type: cycle-trumpf
procede: soudage
nom: <NOM>
source: doc machine TRUMPF, <titre du document>, <edition ou date>, p. <page>
version_logiciel: <version indiquee par la doc ou la machine>
statut: a-verifier            # a-verifier | teste-machine-AAAA-MM
confidentiel: oui
---

# <NOM> — <rôle en une phrase>

- **Rôle** : <ce que fait le cycle, reformulé>
- **Où l'insérer** : <début de programme / avant le contour / après…>
- **Paramètres** :

  | Paramètre | Signification | Unité | Plage / valeurs | Valeur par défaut |
  |---|---|---|---|---|
  | <PARAM_1> | <…> | <…> | <…> | <…> |

- **Exemple d'appel** (tel que dans la doc, p. <page>) :
  ```gcode
  <NOM>(<PARAM_1>, <PARAM_2>)
  ```
- **Pièges** : <…>
- **Lien avec le langage Siemens** : <fiches du dépôt concernées>
- **Statut** : ⚠️ à vérifier | 🔧 testé sur machine (<AAAA-MM>)
- **Source** : <titre de la doc machine>, <édition>, p. <page>
```

## Exemple rempli (valeurs fictives)

Même principe que l'exemple du [modèle de cycle](../../decoupe/2-doc-machine/modele-cycle-tc.md) :
en-tête de métadonnées rempli, puis chaque champ, avec la page de la doc. Utiliser des
valeurs **réelles uniquement dans `prive/`**.
