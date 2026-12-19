# Modèle : cycle TRUMPF `TC_…` (découpe)

[← Doc machine](README.md)

> **Modèle** : fiche vide à copier dans `prive/03-trumpf/decoupe/` puis à remplir avec la
> doc de votre machine. Ne jamais publier une fiche remplie. Les champs `<…>` sont à
> remplacer ; l'exemple rempli plus bas n'utilise **que des valeurs fictives**.

## Fiche vide

```markdown
---
type: cycle-trumpf
procede: decoupe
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

```markdown
---
type: cycle-trumpf
procede: decoupe
nom: XX_CYCLE_FICTIF
source: doc machine TRUMPF, <Manuel de programmation>, <edition>, p. 123
version_logiciel: <version>
statut: a-verifier
confidentiel: oui
---

# XX_CYCLE_FICTIF — exemple de fiche, cycle inventé pour montrer la forme

- **Rôle** : (fictif) active un réglage avant un contour.
- **Où l'insérer** : avant le contour, après la descente à la hauteur de coupe.
- **Paramètres** :

  | Paramètre | Signification | Unité | Plage / valeurs | Valeur par défaut |
  |---|---|---|---|---|
  | PARAM_A | (fictif) numéro de réglage | — | 1 à 9 | 1 |
  | PARAM_B | (fictif) temps d'attente | s | 0 à 5 | 0 |

- **Exemple d'appel** (doc, p. 123) :
  ```gcode
  XX_CYCLE_FICTIF(PARAM_A, PARAM_B)
  ```
- **Pièges** : (fictif) ne pas l'appeler laser allumé.
- **Lien avec le langage Siemens** : appel de sous-programme (fiche Sous-programmes).
- **Statut** : ⚠️ à vérifier
- **Source** : <Manuel de programmation>, <édition>, p. 123
```

Ce nom (`XX_CYCLE_FICTIF`), ces paramètres et ces valeurs **n'existent pas** : ils montrent
seulement où mettre chaque information. Les vrais noms et paramètres viennent de la doc de
la machine.
