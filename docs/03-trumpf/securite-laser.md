# Sécurité laser (commun à tous les procédés)

[← Surcouches TRUMPF](README.md)

> Partie 1 : sources publiques. Résumé avec nos mots d'une brochure publique TRUMPF
> (machines de découpe 2D) et des normes qu'elle cite. Pour la machine 5 axes, la
> référence reste sa notice et l'analyse de risques de l'atelier ⚠️. Voir aussi
> [Sécurité et bonnes pratiques](../06-securite-bonnes-pratiques.md).

## Les dangers

- **Rayonnement laser invisible** : absorbé par les tissus, il se transforme en chaleur ;
  brûlures et lésions permanentes de la rétine. Les yeux et la peau sont exposés au
  rayonnement **direct** et **réfléchi**.
- **Rayonnement secondaire** au point de travail : ultraviolet (moins de 400 nm),
  infrarouge (plus de 780 nm) et lumière visible intense. Regarder le point de travail peut
  éblouir, brûler la cornée ou abîmer la rétine.
- **Poussières et fumées** : risque d'incendie (particules métalliques) et risque pour la
  santé si elles sont inhalées ; d'où l'aspiration et la filtration.

## Les protections décrites (machines 2D)

- capotage étanche au laser (classe laser 1 pour la machine entière), portes et toit
  surveillés par des contacts de sécurité : le laser ne fonctionne que tout fermé ;
- verre de protection absorbant : son marquage indique la plage de longueurs d'onde et
  le niveau de protection ; plus la puissance est élevée, plus le verre doit être épais ;
- barrières immatérielles, arrêts d'urgence à chaque pupitre, mise à la terre ;
- aspiration et dépoussiéreur.

## Normes citées par la brochure

EN ISO 12100 (appréciation du risque), EN 60825-1 (sécurité laser), **EN ISO 11553-1**
(sécurité des machines laser), EN 60204-1 (équipement électrique), EN ISO 13849-1
(sécurité fonctionnelle), EN 50370-1 et EN 55011 (compatibilité électromagnétique).

## Pour le programmeur

- Tout essai de programme se fait **machine fermée**, selon la notice, par une personne
  habilitée ; les exemples du dépôt portent tous l'en-tête d'avertissement.
- Le capteur OCT décrit dans [Capteurs et mesure](mesure/1-sources-publiques/capteurs-et-mesure.md)
  utilise lui-même un faisceau de classe 3B.

**Statut** : ✅ dangers, protections et normes citées (brochure TRUMPF 10/2024, machines
2D) / ⚠️ protections propres à la machine 5 axes.
**Source** : TRUMPF, [Safety Guide for 2D-Laser Cutting Machines](https://www.trumpf.com/filestorage/TRUMPF_Master/Legal_Issues/Laser-security/Laser_Safety_Flyer_EN.pdf) (PDF public,
10/2024).
