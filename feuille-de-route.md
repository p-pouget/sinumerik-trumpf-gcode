# Feuille de route

[← Sommaire](README.md)

| Étape | État |
|---|---|
| Documentation 00 → 06, glossaire, sources, aide-mémoire | ✅ première version |
| Vérification de la syntaxe Siemens dans les manuels officiels 03/2013 | ✅ en grande partie |
| 5 exemples de programmes commentés | ✅ rédigés |
| Test des exemples en simulation (SinuTrain) | 🚧 à faire |
| Points TRUMPF à confirmer dans la documentation constructeur | 🚧 à faire, voir [a-verifier](docs/03-trumpf/a-verifier.md) |
| Actions synchrones : vérification dans la description fonctionnelle Siemens | 🚧 à faire |
| Outils Python (vérificateur de programmes en premier) | 🚧 à faire, voir [outils](outils/README.md) |
| Contrôle automatique de la documentation (GitHub Actions) | 🚧 à faire |

## Exemples prévus

| # | Exemple | Contenu | État |
|---|---|---|---|
| 06 | Lot de pièces | Programme principal qui répète un programme N fois : compteur, log de fin de pièce, arrêt de contrôle toutes les X pièces | 🚧 à faire |
| 07 | Contrôles avant usinage | Vérifier l'origine active, la cohérence des paramètres et l'état initial ; arrêt avec message clair sinon | 🚧 à faire |
| 08 | Paramètres lus dans un fichier | `READ` d'un fichier « recette » (dimensions, nombre de pièces) avec gestion d'erreurs | 🚧 à faire |
| 09 | Choix de variante | Famille de pièces dans un seul programme, variante choisie par `CASE` | 🚧 à faire |

## Documentation prévue

| Fiche | Contenu | État |
|---|---|---|
| Lire un programme FAO | Structure d'un programme généré, où sont les contours, où intervenir sans risque (à partir d'un programme anonymisé) | 🚧 à faire |
| Reprise après interruption | Recherche de bloc, redémarrage en cours de programme, précautions sur un laser | 🚧 à faire |
| Notions de découpe laser | Amorce, perçage, saignée, microattaches, ordre de découpe, effets thermiques (notions générales, pas TRUMPF) | 🚧 à faire |
| Alarmes : méthode de diagnostic | Lire une alarme, où chercher dans la doc, quoi vérifier en premier | 🚧 à faire |
| Alarmes et messages utilisateur | `SETAL`, `MSG` : prévenir l'opérateur depuis le programme (à vérifier dans le manuel) | 🚧 à faire |
