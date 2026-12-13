# Analyse des données en temps réel

[← Langage SINUMERIK](README.md) · Voir aussi : [Variables système](variables-systeme.md) ·
[Actions synchrones](actions-synchrones.md)

> Ce n'est pas une instruction : cette page explique comment **observer pendant le
> mouvement** les vitesses, positions et temps, avec les moyens déjà décrits dans les
> fiches. Extraits **non testés sur machine**.

## Deux moments différents

- **Pendant le prétraitement** (avant que les axes bougent) : un bloc normal qui lit
  une variable temps réel (`$AA_…`, `$AC_…`) **arrête le prétraitement**, donc casse le
  contournage (voir [Variables système](variables-systeme.md), `STOPRE`).
- **Pendant le mouvement** : une **action synchrone** lit ces variables à chaque cycle,
  sans arrêter le contour (voir [Actions synchrones](actions-synchrones.md)).

Pour observer sans perturber la coupe, on passe donc par les actions synchrones.

## Les outils du dépôt

| Besoin | Moyen | Fiche |
|---|---|---|
| Vitesse réelle | `$AC_VACTW`, `$AC_VACTB` dans une condition d'action synchrone | [Variables système](variables-systeme.md) |
| Position réelle | `$AA_IM`, `$AA_IW` (attention : arrêt du prétraitement en bloc normal) | [Variables système](variables-systeme.md) |
| Compter ou marquer un événement | `$AC_MARKER` | [Actions synchrones](actions-synchrones.md) |
| Mesurer une durée | `$AC_TIMER` | [Actions synchrones](actions-synchrones.md) |
| Garder une valeur | `$AC_PARAM` | [Actions synchrones](actions-synchrones.md) |
| Durée d'une pièce | `$AC_ACT_PROG_NET_TIME` | [Variables système](variables-systeme.md) |
| Écrire un journal en fin de pièce | `WRITE` (hors contour) | [Chaînes et fichiers](chaines-fichiers.md), [exemple 03](../../exemples/03-log-fin-de-piece/) |

## Méthode

1. Pendant le contour, **collecter** en action synchrone (compteur, minimum, maximum,
   durée) dans `$AC_MARKER`, `$AC_PARAM`, `$AC_TIMER`.
2. Après le contour, laser éteint, **lire** ces variables dans des blocs normaux et les
   afficher (`MSG`) ou les écrire dans un fichier (`WRITE`).
3. Ne jamais écrire un fichier au milieu d'un contour.

## Ce qui n'est pas couvert

Les outils de **trace** de la commande (enregistrement de signaux depuis l'interface
opérateur) et les accès externes (OPC UA, Edge : voir [05 — Avancé](../05-avance/README.md))
ne sont pas décrits dans les manuels de programmation consultés (⚠️).

**Statut** : ✅ pour les variables et actions synchrones (voir les fiches citées) /
⚠️ outils de trace de la commande.
