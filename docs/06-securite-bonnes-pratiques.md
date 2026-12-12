# Sécurité et bonnes pratiques

[← 05 — Sujets avancés](05-avance/README.md) · [Sommaire](../README.md)

> Cette page résume des **bonnes pratiques générales**. Elle **ne remplace pas** les
> consignes de sécurité de TRUMPF, la formation de l'opérateur, ni l'analyse de
> risques de votre entreprise.

## 1. La chaîne de validation d'un programme

Tout programme nouveau ou modifié passe par ces étapes, **dans l'ordre** :

| Étape | Moyen | Ce qu'on vérifie |
|---|---|---|
| 1. Relecture | Lecture du code, idéalement par une 2ᵉ personne | États initiaux, origine, `G90`/`G91`, fin de programme |
| 2. Contrôle de syntaxe | Simulation sur PC (SinuTrain, CN virtuelle) | Erreurs de syntaxe, boucles, variables |
| 3. Simulation machine | Simulation de la commande ou de la FAO | Trajectoire, collisions, origines réelles |
| 4. Test programme | Mode test de la commande (axes bloqués) | Déroulement du programme, messages, fichiers |
| 5. Marche à vide | **Laser désactivé**, pas de pièce, avance réduite | Mouvements réels, dégagements |
| 6. Première pièce | Bloc par bloc ou avance réduite, opérateur prêt sur l'arrêt | Qualité, sécurité |

⚠️ Les noms exacts de ces modes (test programme, avance d'essai, bloc par bloc) et
la façon de désactiver le laser sur la machine TRUMPF sont à relever.

## 2. Les pièges les plus dangereux

| Piège | Conséquence | Prévention |
|---|---|---|
| Reste en `G91` après un passage en relatif | Tout le programme est décalé | Revenir en `G90`, ou utiliser `PROC … SAVE` ([fiche](02-sinumerik/sous-programmes.md)) |
| Mauvaise origine (`G54`…) | Découpe hors de la pièce, collision | Vérifier l'origine active avant le départ cycle |
| Frame non annulé (`TRANS`, `ROT`, `MIRROR`) | Programme suivant décalé ou tourné | `TRANS` sans argument en fin de séquence ([fiche](02-sinumerik/origines-frames.md)) |
| **`STOPRE` ou lecture `$A…` en plein contour** | Arrêt au milieu de la coupe : brûlure, cratère, défaut | Faire ces lectures **hors contour** ([fiche](02-sinumerik/variables-systeme.md)) |
| `RNDM`, `MCALL` non désactivés | Arrondis ou appels sur les contours suivants | `RNDM=0`, `MCALL` seul |
| Déplacement sans remonter en `Z` | La buse traverse la tôle ou un montage | Monter à une hauteur de sécurité avant tout déplacement, remonter après chaque contour ([conventions des exemples](../exemples/README.md#conventions-communes)) |
| Tête près de la verticale en 5 axes (position singulière) | Grand mouvement imprévu de l'axe `C`, vitesse réduite | Simuler ; surveiller l'axe `C` au passage de la verticale ([Orientation de la tête](02-sinumerik/orientation-tete.md)) |
| Orientation 5 axes retouchée à la main | Rotation imprévue de la tête, collision | Ne pas retoucher les orientations FAO ([fiche](02-sinumerik/orientation-tete.md)) |
| Rotation du vireur `C1` tête près de la pièce | Choc de la buse sur une soudure, une bride, un tube ovalisé | **Dégager la tête avant chaque rotation** ([exemple 17](../exemples/17-trous-sur-cercle/)) |
| Repère incliné non annulé | Le programme suivant travaille dans un plan incliné | `TRAFOOF` puis `TRANS` en fin de programme ([frames 3D](02-sinumerik/frames-3d.md)) |
| Écriture d'une sortie `$A_OUT` au hasard | Déclenchement d'un organe machine | Uniquement des E/S documentées par TRUMPF |
| `EXECSTRING` ou `DELETE` sur des données non contrôlées | Exécution ou suppression imprévue | À éviter ([fiche](02-sinumerik/chaines-fichiers.md)) |
| Fichier de log qui grossit sans limite | Mémoire CN pleine | Rotation, surveillance de la taille |

## 3. Niveaux d'accès et garantie

- La CN protège ses données par des **niveaux de protection** (mots de passe et
  commutateur à clé). Travailler **au niveau le plus bas** qui permet la tâche.
- **Ne jamais modifier** : les paramètres machine, les cycles constructeur
  (`CMA.DIR`), les cycles standard (`CST.DIR`), les tables de technologie TRUMPF, ni le
  programme automate.
- Une modification de ces éléments peut **annuler la garantie** et la conformité de
  la machine, et la rendre dangereuse. Passer par le service TRUMPF.
- **Ne jamais shunter** une sécurité (porte, cabine, barrière). Sur une machine laser,
  c'est un risque immédiat de lésion grave des yeux et de la peau.

## 4. Sauvegardes et traçabilité

- **Sauvegarder** les programmes, et faire réaliser régulièrement une archive de la
  commande (par une personne habilitée). Ces archives sont **confidentielles** et ne
  doivent pas finir dans ce dépôt (voir le `.gitignore`).
- **Ne jamais modifier l'original** d'un programme FAO. Travailler sur une copie
  renommée.
- Noter dans l'en-tête de chaque programme modifié : date, auteur, motif, statut de
  validation.
- Utiliser un **gestionnaire de versions** (git) pour les programmes écrits à la main.

## 5. Confidentialité (rappel des règles du dépôt)

Ne jamais publier : programmes clients, tables de technologie, numéros de série,
paramètres machine, archives de la commande, adresses réseau, noms de clients.

## 6. Règles d'écriture qui évitent les erreurs

1. États initiaux explicites en tête : `G17 G90 G71 G94`, origine, `G40`.
2. Déclarations `DEF` en tête, noms explicites.
3. Calculs et lectures de variables temps réel **hors contour**.
4. Un sous-programme par contour, avec `PROC … SAVE` s'il modifie des états modaux.
5. Commentaires à chaque étape, et un **en-tête d'avertissement** sur tout exemple.
6. Tester chaque code d'erreur (`WRITE`, `READ`, `DELETE`).
7. Fin de programme propre : laser éteint, frames annulés, dégagement, `M30`.

---

**Statut** : bonnes pratiques générales. ⚠️ Noms des modes de test sur la machine
TRUMPF.
**Source** : SIEMENS, *SINUMERIK Operate — Manuel d'utilisation* (modes de test,
niveaux de protection) ; consignes de sécurité TRUMPF de la machine.
