# Sécurité et bonnes pratiques

[← 05 — Sujets avancés](05-avance/README.md) · [Sommaire](../README.md)

> Cette page résume des **bonnes pratiques générales**. Elle **ne remplace pas** les
> consignes de sécurité de TRUMPF, la formation de l'opérateur, ni l'analyse de
> risques de votre entreprise. Dangers du rayonnement et protections :
> [Sécurité laser](03-trumpf/securite-laser.md).

## 1. La chaîne de validation d'un programme

Tout programme nouveau ou modifié passe par ces étapes, **dans l'ordre** :

| Étape | Moyen | Ce qu'on vérifie |
|---|---|---|
| 1. Relecture | Lecture du code, idéalement par une 2ᵉ personne | États initiaux, origine, `G90`/`G91`, fin de programme |
| 2. Contrôle de syntaxe | Simulation sur PC (SinuTrain, CN virtuelle), sans la configuration TRUMPF | Erreurs de syntaxe, boucles, variables |
| 3. Simulation machine | Simulation de la commande ou de la FAO | Trajectoire, collisions, origines réelles |
| 4. Test programme | Option PRT : axes immobiles, **mais fonctions auxiliaires émises** (voir ci-dessous) | Déroulement du programme, messages, fichiers |
| 5. Marche à vide | **Laser désactivé**, pas de pièce, avance et rapides réduits | Mouvements réels, dégagements |
| 6. Première pièce | Bloc par bloc ou avance réduite, opérateur prêt sur l'arrêt | Qualité, sécurité |

> ⚠️ **Le test programme (PRT) n'est pas sans effet** : les axes ne bougent pas, mais les
> fonctions auxiliaires partent vers l'automate. Sur un laser, elles peuvent agir sur le
> gaz ou la source. La recherche de bloc avec test de programme (SERUPRO) fait de même.
> S'assurer que le laser est désactivé avant d'utiliser ces modes
> ([SINUMERIK Operate](05-avance/sinumerik-operate.md)).

L'avance d'essai (DRY) remplace les avances programmées : jamais avec le laser allumé.
⚠️ Les noms de ces modes dans l'interface TRUMPF et la façon de désactiver le laser sont à
relever sur la machine.

## 2. Les pièges les plus dangereux

| Piège | Conséquence | Prévention |
|---|---|---|
| Reste en `G91` après un passage en relatif | Tout le programme est décalé | Revenir en `G90`, ou utiliser `PROC … SAVE` ([fiche](02-sinumerik/sous-programmes.md)) |
| Mauvaise origine (`G54`…) | Découpe hors de la pièce, collision | Vérifier l'origine active avant le départ cycle |
| Frame non annulé (`TRANS`, `ROT`, `MIRROR`) | Programme suivant décalé ou tourné | `TRANS` sans argument en fin de séquence ([fiche](02-sinumerik/origines-frames.md)) |
| **`STOPRE` ou lecture `$A…` en plein contour** | Arrêt au milieu de la coupe : brûlure, cratère, défaut | Faire ces lectures **hors contour** ([fiche](02-sinumerik/variables-systeme.md)) |
| `RNDM`, `MCALL` non désactivés | Arrondis ou appels sur les contours suivants | `RNDM=0`, `MCALL` seul |
| Déplacement sans remonter en `Z` | La buse traverse la tôle ou un montage | Monter à une hauteur de sécurité avant tout déplacement, remonter après chaque contour ([conventions des exemples](../exemples/README.md#conventions-communes)) |
| Descente en diagonale, **tête verticale** : un `G0` qui change `Z` en même temps que `X`/`Y` | La buse accroche la tôle, une chute ou un montage | Une ligne = un mouvement : d'abord `X`/`Y` en gardant la hauteur de sécurité, ensuite seulement descendre en `Z`, sur place. Tête inclinée : voir sous le tableau |
| Rapides arrondis (`STOLF` supérieur à 1 avec un lissage actif) | La CN peut recréer cette diagonale toute seule | `STOLF=1.0`, `G9` avant la descente ([fiche](02-sinumerik/trajectoire-vitesse.md)) |
| `STOPFIFO` ou `FIFOCTRL` laser allumé | La buse reste immobile pendant le remplissage de la mémoire : brûlure | Les placer **avant** l'allumage ([fiche](02-sinumerik/trajectoire-vitesse.md)) |
| Action synchrone avec un numéro déjà pris | Elle remplace l'action existante | Rester entre 1 et 999, supprimer par `CANCEL` ([fiche](02-sinumerik/actions-synchrones.md)) |
| Programme exécuté directement depuis une clé USB | Usinage interrompu, pièce abîmée | Copier d'abord dans la CN ([fiche](05-avance/sauvegarde-transfert.md)) |
| Tête près de la verticale en 5 axes (position singulière) | Grand mouvement imprévu de l'axe `C`, vitesse réduite | Simuler ; surveiller l'axe `C` au passage de la verticale ([Orientation de la tête](02-sinumerik/orientation-tete.md)) |
| Orientation 5 axes retouchée à la main | Rotation imprévue de la tête, collision | Ne pas retoucher les orientations FAO ([fiche](02-sinumerik/orientation-tete.md)) |
| Rotation du vireur `C1` tête près de la pièce | Choc de la buse sur une soudure, une bride, un tube ovalisé | **Dégager la tête avant chaque rotation** ([exemple 17](../exemples/17-trous-sur-cercle/)) |
| Repère incliné non annulé | Le programme suivant travaille dans un plan incliné | `TRANS` seul en fin de programme, précédé de `TRAFOOF` si une transformation était active ([frames 3D](02-sinumerik/frames-3d.md)) |
| Écriture d'une sortie `$A_OUT` au hasard | Déclenchement d'un organe machine | Uniquement des E/S documentées par TRUMPF |
| `EXECSTRING` ou `DELETE` sur des données non contrôlées | Exécution ou suppression imprévue | À éviter ([fiche](02-sinumerik/chaines-fichiers.md)) |
| Fichier de log qui grossit sans limite | Mémoire CN pleine | Rotation, surveillance de la taille |

**Diagonale et tête inclinée (5 axes)** : la buse s'approche et se dégage **dans son axe**.
Quand la tête est inclinée, `X`, `Y` et `Z` changent donc ensemble, et c'est voulu. Sur le
côté d'un tube, tête à l'horizontale, ne changer que `Z` ferait longer la matière au lieu
de s'en éloigner. Ne pas « corriger » ces blocs dans un programme FAO : contrôler la
trajectoire en simulation. Les exemples 3D de ce dépôt gardent un mouvement par ligne, par
simplicité. ⚠️ Raisonnement géométrique, sans source TRUMPF : à comparer avec un programme
FAO.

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
  doivent pas finir dans ce dépôt (voir le `.gitignore`). Moyens et moments :
  [Sauvegarder et transférer](05-avance/sauvegarde-transfert.md).
- **Ne jamais modifier l'original** d'un programme FAO. Travailler sur une copie
  renommée.
- Noter dans l'en-tête de chaque programme modifié : date, auteur, motif, statut de
  validation.
- Utiliser un **gestionnaire de versions** (git) pour les programmes écrits à la main.

## 5. Confidentialité (rappel des règles du dépôt)

Ne jamais publier : programmes clients, tables de technologie, numéros de série,
paramètres machine, archives de la commande, adresses réseau, mots de passe, noms de
clients, documentation TRUMPF de la machine. Avant de relier la machine à un réseau :
[Cybersécurité](05-avance/cybersecurite.md).

## 6. Règles d'écriture qui évitent les erreurs

1. États initiaux explicites en tête : `G17 G90 G71 G94`, origine, `G40`. Premier
   mouvement : monter sur place.
2. Déclarations `DEF` en tête, noms explicites.
3. Calculs et lectures de variables temps réel **hors contour**.
4. Un sous-programme par contour, avec `PROC … SAVE` s'il modifie des états modaux.
5. Commentaires à chaque étape, et un **en-tête d'avertissement** sur tout exemple.
6. Tester chaque code d'erreur (`WRITE`, `READ`, `DELETE`).
7. Fin de programme propre : laser éteint, frames annulés, dégagement, `M30`.

---

**Statut** : ✅ modes de test et effet de PRT, niveaux de protection, USB (manuels cités) /
⚠️ noms des modes et désactivation du laser sur la machine TRUMPF. Le reste est un ensemble
de bonnes pratiques générales, sans source unique ; les pièges renvoient à leur fiche.
**Source** : SIEMENS, *SINUMERIK 840D sl — Universal*, Operating Manual 07/2021, §7.7.7
(recherche de bloc), §7.8.1 (PRT, DRY), §13.1.3 (USB) ; *Fonctions de base* 06/2019, §11.2.4
(niveaux de protection).
