# Alarmes et messages

[← Langage SINUMERIK](README.md) · Voir aussi : [MSG — Message opérateur](../01-base-iso/avance-blocs-commentaires.md) ·
[Structures de contrôle](structures-controle.md)

Deux façons de prévenir l'opérateur depuis le programme :

- **`MSG`** affiche un texte, sans arrêter le programme : fiche dans la section 01,
  [Avance, blocs, commentaires](../01-base-iso/avance-blocs-commentaires.md).
- **`SETAL`** déclenche une **alarme**, avec la réaction de la commande prévue pour cette
  alarme (arrêt, par exemple) : fiche ci-dessous.

> Extraits **non testés sur machine**.

---

### SETAL — Déclencher une alarme utilisateur

- **Rôle** : déclencher une alarme depuis le programme, par exemple quand un paramètre
  est hors limites ; l'alarme s'affiche dans la zone des alarmes de l'interface.
- **Syntaxe** :
  ```gcode
  SETAL(numero)                ; seul dans son bloc
  SETAL(numero, "texte")       ; avec une chaine de parametres (alarmes de cycles)
  ```
- **Paramètres** :

  | Paramètre | Signification |
  |---|---|
  | `numero` | Entier ; **65000 à 69999** pour l'utilisateur (60000 à 64999 réservés aux cycles Siemens) |
  | `"texte"` | Chaîne facultative, jusqu'à 4 paramètres pour le texte de l'alarme |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEF REAL LARG=120            ; largeur demandee (valeur d'exemple)
  N10 IF (LARG <= 0) OR (LARG > 1000)
  N20   SETAL(65000)           ; largeur hors limites : alarme
  N30 ELSE                       ; decoupe seulement si le controle est bon
  N40 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N50 G0 X0.000 Y0.000 Z20.000
  N60 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N70 G1 X=LARG Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X=LARG Y0.000 Z20.000                  ; degagement
  ENDIF
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF REAL ANG_B=20            ; angle de biseau demande (valeur d'exemple)
  N10 IF (ANG_B < 0) OR (ANG_B > 45)
  N20   SETAL(65001)           ; angle hors limites : alarme AVANT tout pivot
  N30 ELSE                       ; decoupe seulement si le controle est bon
  N40 G0 Z20.000    ; monter sur place
  N50 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N60 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N70 G1 X100.000 Y0.000 Z1.000 B=ANG_B C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000 B=ANG_B C0.000     ; degager
  N90 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000      ; tete verticale
  ENDIF
  ```
- **Où l'insérer** : dans un contrôle de paramètres en **début** de programme ou de
  sous-programme, **avant** tout mouvement.
- **Pièges** :
  - `SETAL` doit être **seul dans son bloc** (*Notions complémentaires*, §16.10).
  - Le **texte** de l'alarme se configure dans l'interface opérateur : sans
    configuration, seul le numéro s'affiche (§16.10).
  - **Ne pas compter sur `SETAL` pour arrêter le programme** : mettre la découpe dans la
    branche `ELSE` du contrôle, comme dans les exemples. Sinon, la coupe pourrait partir
    malgré l'alarme, ou après un départ cycle.
  - La réaction (arrêt, reprise possible ou non) dépend de la catégorie de l'alarme,
    décrite dans le manuel de mise en service (§16.10). ⚠️ À vérifier sur la machine.
  - ⚠️ Numéros déjà utilisés par TRUMPF dans la plage 65000-69999 : à vérifier avant
    d'en choisir un.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ textes, réaction et numéros libres sur la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §16.10.

---

## Lire une alarme CN

Chaque alarme a un **numéro** et un **texte**. Le manuel de diagnostic la décrit en
quatre rubriques : explication, réaction de la commande, remède, et poursuite du
programme (comment l'effacer).

**Plages de numéros** (édition 11/2002, voir le statut ci-dessous) :

| Plage | Origine |
|---|---|
| 000000 à 009999 | Alarmes générales de la CN |
| 010000 à 019999 | Alarmes de canal (programme, déroulement) |
| 020000 à 029999 | Alarmes d'axe ou de broche |
| 030000 à 099999 | Alarmes de fonctions, dont 060000 à 064999 cycles Siemens, 065000 à 069999 cycles utilisateur (`SETAL`), 070000 à 079999 cycles compilés et constructeur |
| 100000 à 129999 | Alarmes et messages de l'interface opérateur |
| 300000 à 399999 | Alarmes des entraînements |
| 400000 à 899999 | Alarmes et messages de l'automate ; à partir de 500000, configurés et décrits par le **constructeur** (ici TRUMPF) |

**Réaction de la commande** (exemples de réactions décrites) : arrêt du programme après
les blocs déjà préparés, arrêt sur alarme (rampe d'arrêt des axes du canal), arrêt en
fin de bloc, interdiction de départ programme, canal ou commande « non prêt » (freinage
rapide de tous les axes).

**Comment l'effacer** (critère indiqué pour chaque alarme) :

| Critère | Effacement |
|---|---|
| Touche d'effacement d'alarme | Touche « Cancel » (ou départ programme) |
| Départ programme | Nouveau départ dans le canal, ou RESET |
| RESET | Touche RESET du canal, puis relancer le programme |
| Mise hors tension | Éteindre puis rallumer la commande |
| Effacement automatique | L'alarme disparaît d'elle-même quand la cause disparaît |

**Statut** : ✅ structure, plages, réactions et critères d'effacement dans le
*Diagnostics Guide* SINUMERIK 840D/840Di/810D, édition 11/2002 / ⚠️ pour le 840D sl :
aucune édition anglaise du manuel de diagnostic 840D sl n'a été trouvée sur le site
officiel Siemens ; la logique est la même, mais les plages de l'interface opérateur et
des entraînements (SINAMICS sur 840D sl) peuvent différer.
**Source** : SIEMENS, *SINUMERIK 840D/840Di/810D — Diagnostics Guide*, édition 11/2002,
préface (structure, plages de numéros), §1.5 (réactions), §1.6 (critères d'effacement).

## Méthode de diagnostic d'une alarme

Cette partie est une **méthode de travail**, pas une instruction : elle ne vient pas des
manuels de programmation et reste à adapter à l'atelier (⚠️).

1. **Noter le numéro, le texte, le canal et le bloc** affichés, avant d'acquitter.
2. **Situer la plage du numéro** :
   - 60000 à 64999 : alarmes de cycles Siemens ;
   - 65000 à 69999 : alarmes utilisateur, déclenchées par `SETAL` dans un programme
     (*Notions complémentaires*, §16.10) ;
   - autres numéros : voir les plages ci-dessus ; les alarmes de l'automate à partir de
     500000 sont propres au constructeur (TRUMPF) et décrites dans sa documentation.
3. **Regarder le bloc indiqué** dans le programme : instruction, valeur d'une variable,
   état actif (`G90`/`G91`, correction, frame, transformation).
4. **Vérifier l'état de la machine** : origine active, outil, technologie, position de
   la tête et du vireur.
5. **Reproduire en simulation** avant de relancer sur la machine, laser éteint.

---

### MMC — Afficher une fenêtre de dialogue depuis le programme

- **Rôle** : faire afficher par l'interface opérateur une fenêtre de dialogue définie
  par l'utilisateur (texte, variables, image), depuis le programme.
- **Syntaxe** :
  ```gcode
  MMC("<commande>","<acquittement>")
  ```
- **Paramètres** :

  | Élément | Signification (*Notions complémentaires* §16.7) |
  |---|---|
  | `<commande>` | Chaîne qui décrit l'affichage : zone (`CYCLES`), `PICTURE_ON` ou `PICTURE_OFF`, fichier de description `.COM`, nom de la fenêtre, fichier de variables, image, durée ou variable d'acquittement, variables de texte |
  | `<acquittement>` | `"N"` : sans acquittement ; `"S"` : le programme attend la réponse de l'interface (par défaut) ; `"A"` : le programme continue, la réponse est rangée dans une variable à lire |

  La fenêtre est décrite dans un fichier texte `.COM` rangé dans le répertoire des
  cycles.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 MMC("CYCLES,PICTURE_ON,FEN_TOLE.COM,PIECE","S")   ; fichier et fenetre d'exemple
  N40 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 F2000            ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X50.000 Y0.000 Z20.000                 ; degager
  N70 MMC("CYCLES,PICTURE_OFF","N")             ; fermer la fenetre
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 Z20.000   ; monter sur place
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N30 MMC("CYCLES,PICTURE_ON,FEN_TOLE.COM,PIECE","N")   ; affichage sans attendre
  N40 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 B20.000 C0.000 F1500   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X50.000 Y0.000 Z20.000 B20.000 C0.000  ; degager, angles repetes
  N70 G0 X50.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  N80 MMC("CYCLES,PICTURE_OFF","N")
  ```
- **Où l'insérer** : hors contour, laser éteint, par exemple avant la première pièce :
  ```gcode
  N10 MMC("CYCLES,PICTURE_ON,FEN_TOLE.COM,PIECE","S")   ; avant le premier mouvement
  N20 G0 Z20.000                ; valeur d'exemple
  N30 G0 X0.000 Y0.000 Z20.000
  N40 G0 X0.000 Y0.000 Z1.000                   ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y0.000 Z1.000 F2000            ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 G0 X50.000 Y0.000 Z20.000
  N70 MMC("CYCLES,PICTURE_OFF","N")
  N80 M30
  ```
- **Pièges** :
  - Il faut d'abord **créer le fichier `.COM`** qui décrit la fenêtre ; les noms
    `FEN_TOLE.COM` et `PIECE` sont des exemples.
  - Avec `"S"`, le programme **attend** la réponse de l'interface : jamais pendant une
    coupe, la buse resterait immobile.
  - Une fenêtre ne peut pas être appelée en même temps dans plusieurs canaux.
  - ⚠️ Sur une machine TRUMPF, l'interface opérateur est en grande partie propre à
    TRUMPF : la prise en charge de `MMC` est à vérifier. Pour un simple texte, `MSG`
    suffit (voir [Avance, blocs, commentaires](../01-base-iso/avance-blocs-commentaires.md)).
- **Disponibilité** : Siemens standard (dépend de l'interface opérateur).
- **Statut** : ✅ / ⚠️ prise en charge par l'interface TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, §16.7.
