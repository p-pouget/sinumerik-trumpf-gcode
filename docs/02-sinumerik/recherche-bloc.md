# Recherche de bloc et reprise en cours de programme

[← Langage SINUMERIK](README.md) · Voir aussi : [Interruptions](interruptions.md) ·
[État au démarrage et au reset](etat-demarrage-reset.md)

> ⚠️ **Sécurité** : redémarrer un programme laser au milieu d'un contour demande de
> **rallumer proprement** (perçage, technologie) : c'est le travail des cycles et de
> l'automate TRUMPF. Après une recherche de bloc, vérifier la position de la tête et du
> vireur **avant** le départ cycle. Ce n'est pas une instruction de programme : la
> recherche de bloc se lance depuis l'interface opérateur.

Source : SIEMENS, *SINUMERIK 840D sl — Fonctions de base* (*Basic Functions*), Function
Manual, 06/2019, chapitre K1, §2.7 et §2.8. Pas d'édition 03/2013 trouvée.

## Le principe

La recherche de bloc permet de **reprendre un programme à presque n'importe quel bloc**.
La CN parcourt le programme très vite, **sans mouvement**, jusqu'au bloc choisi, en
essayant de retrouver l'état qu'elle aurait eu en l'exécutant normalement : positions,
outil, variables, signaux vers l'automate (§2.7).

## Les types de recherche

| Type | Nom | Ce qui se passe au départ cycle | À retenir |
|---|---|---|---|
| 1 | Sans calcul | Rien n'est recalculé : l'état reste celui d'avant la recherche | Le plus rapide ; à réserver aux cas maîtrisés |
| 2 | Avec calcul **sur le contour** | La CN rejoint le départ du bloc cible (ou la fin du bloc précédent), puis suit le contour | Respecte le contour |
| 4 | Avec calcul **au point final** | La CN va au point final du bloc cible avec l'interpolation de ce bloc ; seuls les axes programmés dans ce bloc bougent | **Ne suit pas le contour** : créer d'abord une situation sans collision (mode JOG REPOS) |
| 5 | En test de programme (*SERUPRO*) | La CN exécute le programme en mode « test » jusqu'au bloc cible, puis quitte ce mode | Tient compte des actions synchrones et des autres canaux |

Pendant les types 2 et 4, les actions rencontrées (outil, avance, fonctions M…) sont
**rassemblées** puis transmises à l'automate au départ cycle suivant (§2.7.1). Si le bloc
cible n'est pas trouvé, la recherche est annulée avec une alarme (§2.7.1).

## Sur un laser 5 axes

- **Tête et vireur** : avec le type 4, seuls les axes du bloc cible bougent, et pas le
  long du contour. Une tête inclinée ou un tube tourné peuvent alors croiser la pièce :
  dégager à la main avant de relancer (⚠️).
- **Allumage** : la recherche ne « rallume » pas le laser comme au début d'un contour ;
  la reprise laser est gérée par la machine (⚠️ comportement TRUMPF à vérifier).
- **Repositionnement** : avec *SERUPRO*, un repositionnement sur le contour (`REPOS`)
  suit la recherche (§2.8.2) ; voir aussi [Interruptions](interruptions.md).

## Pièges

- La recherche de bloc ne remplace pas une **simulation** : après la reprise, vérifier
  les origines, le frame actif, la transformation et l'outil (⚠️).
- Les instructions de cycles compilés non prises en charge pendant certaines
  simulations peuvent provoquer une alarme (§2.7) ; à tester sur la machine.
- La configuration de *SERUPRO* (canaux concernés, touche disponible) se règle dans
  l'interface (fichier de configuration de l'IHM, §2.8.1) : réglage constructeur.

**Statut** : ✅ principe (*Fonctions de base* 06/2019, §2.7, §2.8) / ⚠️ comportement sur
la machine TRUMPF (reprise laser, types disponibles).
