# Cycles TRUMPF TC_ (2D et tubes)

[← Surcouches Trumpf](../../README.md) · Suivant : [Spécificités d'une machine 5 axes →](specificites-5-axes.md)

> **Règles de cette page** (voir [CLAUDE.md](../../../../CLAUDE.md)) :
> - Seuls figurent le **nom** du cycle, un **rôle résumé avec nos propres mots**, et
>   la **source**.
> - **Aucun paramètre n'est donné** : ils dépendent de la machine et de la version,
>   et sont décrits dans la documentation TRUMPF, protégée par le droit d'auteur.
> - Les rôles ci-dessous sont **déduits du nom du cycle et de l'usage courant**, sans
>   avoir été confirmés dans une documentation TRUMPF. Ils sont donc **tous ⚠️**
>   jusqu'à vérification dans la documentation livrée avec la machine.
> - Ces cycles sont surtout associés aux machines TRUMPF de **découpe 2D** et
>   **de tubes**. Leur présence sur une **machine laser 5 axes** est elle-même à vérifier.
>
> **Paramètres des cycles** : non publics. Ils sont dans la documentation livrée avec la
> machine ; voir l'[espace réservé à la doc machine](../2-doc-machine/espace-reserve.md)
> et le [modèle de fiche de cycle](../2-doc-machine/modele-cycle-tc.md).

## Comment un cycle TC_ s'insère dans un programme

Les cycles TRUMPF s'appellent comme des sous-programmes (par leur nom, avec des
paramètres entre parenthèses). Ils se trouvent dans les répertoires de cycles
constructeur (`CMA.DIR`), qu'il ne faut **jamais modifier**.

```gcode
; Ordre general typique d'un programme de decoupe 2D (principe, sans parametres)
; 1. selection technologie tole    -> TC_SHEET_TECH(...)
; 2. (automatisation) chargement   -> TC_SHEET_LOAD(...)
; 3. (option) mesure de la tole    -> TC_SHEET_MEASURE(...)
; 4. pour chaque contour :
;      positionnement G0 a la hauteur de securite
;      descente en Z a la hauteur de coupe (regulation de hauteur : cycle a confirmer)
;      allumage                    -> TC_LASER_ON(...)
;      contour G1/G2/G3 (+ TC_LASERCORR_ON/OFF autour)
;      extinction                  -> TC_LASER_OFF(...)
;      remontee en Z
; 5. fin de programme M30
```

**La meilleure source d'exemples est un programme généré par la FAO TRUMPF pour
votre machine** : il montre l'ordre réel et les paramètres utilisés. Ne le publiez
pas s'il contient des données client ou de technologie.

## Fiches

Format réduit, comme prévu dans [CLAUDE.md](../../../../CLAUDE.md#modèle-de-fiche) pour les
cycles TRUMPF.

### TC_LASER_ON
- **Rôle** : allumer le faisceau au point de perçage selon la technologie active
  (perçage puis passage aux conditions de coupe).
- **Où l'insérer** : après le positionnement en rapide au point d'amorce, avant le
  premier bloc de découpe du contour.
- **Disponibilité** : spécifique Trumpf.
- **Statut** : ⚠️ rôle déduit du nom, à vérifier sur machine.
- **Source** : aucune source publique ; à confirmer dans la documentation de programmation TRUMPF livrée avec la machine.

### TC_LASER_OFF
- **Rôle** : éteindre le faisceau en fin de contour.
- **Où l'insérer** : après le dernier bloc de découpe du contour, avant le rapide
  vers le contour suivant.
- **Disponibilité** : spécifique Trumpf.
- **Statut** : ⚠️ rôle déduit du nom, à vérifier sur machine.
- **Source** : aucune source publique ; à confirmer dans la documentation de programmation TRUMPF livrée avec la machine.

### TC_WAIT
- **Rôle** : attente ou synchronisation gérée par TRUMPF (par exemple attendre qu'un
  organe soit prêt). ⚠️ Rôle exact inconnu.
- **Où l'insérer** : ⚠️ à déterminer.
- **Disponibilité** : spécifique Trumpf.
- **Statut** : ⚠️ à vérifier sur machine.
- **Source** : aucune source publique ; à confirmer dans la documentation de programmation TRUMPF livrée avec la machine.

### TC_LASERCORR_ON / TC_LASERCORR_OFF
- **Rôle** : activer et désactiver la **correction de saignée** avec la valeur prise
  dans la technologie TRUMPF. Ils s'appuient probablement sur la correction de rayon
  Siemens (voir [Correction de saignée](../../../02-sinumerik/correction-saignee.md)).
- **Où l'insérer** : autour du contour, sur l'amorce et sur la sortie.
- **Disponibilité** : spécifique Trumpf.
- **Statut** : ⚠️ rôle déduit du nom, à vérifier sur machine.
- **Source** : aucune source publique ; à confirmer dans la documentation de programmation TRUMPF livrée avec la machine.

### TC_POS_LEVEL
- **Rôle** : régler la **hauteur ou le niveau de positionnement** de la tête pendant
  les déplacements en rapide entre contours (dégagement au-dessus de la tôle).
- **Où l'insérer** : ⚠️ en début de programme, ou avant des déplacements longs.
- **Disponibilité** : spécifique Trumpf.
- **Statut** : ⚠️ rôle déduit du nom, à vérifier sur machine.
- **Source** : aucune source publique ; à confirmer dans la documentation de programmation TRUMPF livrée avec la machine.

### TC_TIMER
- **Rôle** : gestion de temporisation ou de mesure de temps côté TRUMPF. ⚠️ Rôle
  exact inconnu.
- **Où l'insérer** : ⚠️ à déterminer.
- **Disponibilité** : spécifique Trumpf.
- **Statut** : ⚠️ à vérifier sur machine.
- **Source** : aucune source publique ; à confirmer dans la documentation de programmation TRUMPF livrée avec la machine.

### TC_MICROJOINT
- **Rôle** : réaliser une **microattache** : une petite interruption de coupe qui
  laisse la pièce retenue à la tôle.
- **Où l'insérer** : dans un contour, à l'endroit de l'attache.
- **Disponibilité** : spécifique Trumpf.
- **Statut** : ⚠️ rôle déduit du nom, à vérifier sur machine.
- **Source** : aucune source publique ; à confirmer dans la documentation de programmation TRUMPF livrée avec la machine.

### TC_SHEET_TECH
- **Rôle** : sélectionner la **technologie de la tôle** (matière, épaisseur, gaz) à
  partir des tables TRUMPF.
- **Où l'insérer** : en début de programme, avant le premier allumage.
- **Disponibilité** : spécifique Trumpf.
- **Statut** : ⚠️ rôle déduit du nom, à vérifier sur machine.
- **Source** : aucune source publique ; à confirmer dans la documentation de programmation TRUMPF livrée avec la machine.

### TC_SHEET_LOAD
- **Rôle** : chargement de la tôle par l'automatisation (chargeur, palette).
- **Où l'insérer** : en début de programme, sur une machine automatisée.
- **Disponibilité** : spécifique Trumpf (selon l'automatisation).
- **Statut** : ⚠️ rôle déduit du nom, à vérifier sur machine.
- **Source** : aucune source publique ; à confirmer dans la documentation de programmation TRUMPF livrée avec la machine.

### TC_SHEETPOS_RELOAD
- **Rôle** : recharger ou réutiliser une **position de tôle** mémorisée (par exemple
  après une mesure ou un repositionnement).
- **Où l'insérer** : ⚠️ à déterminer.
- **Disponibilité** : spécifique Trumpf.
- **Statut** : ⚠️ rôle déduit du nom, à vérifier sur machine.
- **Source** : aucune source publique ; à confirmer dans la documentation de programmation TRUMPF livrée avec la machine.

### TC_SHEET_MEASURE
- **Rôle** : **mesurer la position** de la tôle (bords, décalage, rotation) pour
  corriger le programme.
- **Où l'insérer** : en début de programme, après le chargement et avant la découpe.
- **Disponibilité** : spécifique Trumpf (option possible).
- **Statut** : ⚠️ rôle déduit du nom, à vérifier sur machine.
- **Source** : aucune source publique ; à confirmer dans la documentation de programmation TRUMPF livrée avec la machine.

### G821 / G822
- **Rôle** : ⚠️ **inconnu**. Ce sont des fonctions G hors de la liste standard,
  donc probablement définies par TRUMPF. Ne pas les utiliser avant d'avoir trouvé
  leur documentation.
- **Où l'insérer** : ⚠️ à déterminer.
- **Disponibilité** : spécifique Trumpf (supposé).
- **Statut** : ⚠️ à vérifier sur machine.
- **Source** : à trouver.

### TC_TUBE_* (famille)
- **Rôle** : cycles de **découpe de tubes et profilés** (machines avec axe rotatif
  ou machines dédiées aux tubes). Les noms exacts de la famille sont à relever dans
  la documentation.
- **Où l'insérer** : ⚠️ à déterminer.
- **Disponibilité** : spécifique Trumpf, selon l'option tube.
- **Statut** : ⚠️ noms exacts et présence sur une machine laser 5 axes à vérifier.
- **Source** : à trouver.
