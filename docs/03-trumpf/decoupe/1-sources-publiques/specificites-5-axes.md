# Spécificités d'une machine laser 5 axes

[← Cycles TC_](cycles-tc-2d.md) · Suivant : [État des vérifications →](../../../../etat-des-verifications.md)

Présentation générale : voir [La machine laser 5 axes](../../../00-introduction/machine-laser-5-axes.md).
Cette page porte sur ce qui change **pour la programmation**.

> Tous les éléments de cette page sont ⚠️ tant qu'ils n'ont pas été confirmés sur la
> machine et dans sa documentation.

## 1. Les programmes 3D viennent de la FAO

- La programmation 3D se fait dans la **FAO TRUMPF**. Elle génère des programmes
  avec la géométrie (positions et orientations), la technologie et les appels de
  cycles.
- Ces programmes sont **longs** : des milliers de petits segments. On ne les écrit
  pas à la main. On les **lit, contrôle et retouche** localement.
- **Limite du dépôt** : aucun programme FAO réel n'est disponible (confidentialité). La
  structure exacte d'un programme généré n'est donc pas décrite ici.
- ⚠️ Les retouches et l'apprentissage de points (teach-in) se font sur la machine
  avec des fonctions TRUMPF. Leurs noms et leurs possibilités sont à relever (le
  terme « Shopfloor » mentionné pour la programmation en atelier est à confirmer).

## 2. Ce qu'on peut faire raisonnablement à la main

| Tâche | Faisable à la main ? | Fiches utiles |
|---|---|---|
| Ajouter un **log de fin de pièce** | Oui, en fin de programme, hors contour | [Chaînes et fichiers](../../../02-sinumerik/chaines-fichiers.md), [exemple 03](../../../../exemples/03-log-fin-de-piece) |
| Ajouter des **messages / arrêts** de contrôle | Oui, entre deux contours | [Fonctions M](../../../01-base-iso/fonctions-m.md) |
| **Répéter** un programme FAO (lot) | Oui, par un programme principal qui l'appelle | [Sous-programmes](../../../02-sinumerik/sous-programmes.md), [Structures de contrôle](../../../02-sinumerik/structures-controle.md) |
| Écrire une **découpe 2D simple** à plat | Possible, avec les cycles TRUMPF documentés | [Cycles TC_](cycles-tc-2d.md) |
| Écrire un **contour 3D avec orientation** | **Non recommandé** : risque de collision | [Orientation de la tête](../../../02-sinumerik/orientation-tete.md) |
| Modifier la **technologie** ou les **cycles** | **Non** : domaine de TRUMPF | — |

## 3. Points d'attention propres au 5 axes laser

- **Distance buse-pièce** : en 3D, la régulation de hauteur (capteur capacitif)
  suit la surface. Un rapide ou une orientation mal programmés peuvent faire
  toucher la buse. ⚠️ Comportement de la régulation à vérifier.
- **Orientation de la tête** : un même point peut être atteint avec plusieurs
  positions d'axes. Une retouche manuelle peut faire basculer la tête de manière
  inattendue.
- **Montages (gabarits)** : en 3D, la pièce est tenue par un montage spécifique. Les
  collisions avec le montage ne se voient qu'en simulation, à condition que celle-ci
  le modélise.
- **Soudage** : la machine peut aussi souder. Les fonctions de soudage (technologie,
  fil, gaz de protection) relèvent de TRUMPF. ⚠️ Présence et cycles à vérifier.

## 4. Fichiers et transfert

- ⚠️ Comment les programmes arrivent sur la machine (réseau, USB, gestion de
  programmes TRUMPF) et dans quel répertoire.
- ⚠️ Si les très gros programmes sont exécutés depuis une mémoire externe
  ([`EXTCALL`](../../../02-sinumerik/sous-programmes.md)).

## 5. Méthode recommandée pour toute retouche

1. Faire une **copie** du programme FAO d'origine (ne jamais modifier l'original).
2. Faire la modification **hors contour**, en fin de programme ou entre deux
   contours.
3. **Simuler** sur la commande (ou dans la FAO).
4. Faire un **passage à vide** : laser désactivé, avance réduite, main sur l'arrêt
   d'urgence.
5. Faire **valider** la modification par une personne habilitée, et **tracer** la
   modification (date, auteur, motif).

Voir [Sécurité et bonnes pratiques](../../../06-securite-bonnes-pratiques.md).
