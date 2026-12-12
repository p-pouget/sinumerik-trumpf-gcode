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
  N25   M0                     ; arret, si la categorie de l'alarme ne stoppe pas
  N30 ENDIF
  N40 G0 X=IC(0) Y=IC(0) Z20.000                ; monter sur place (valeur d'exemple)
  N50 G0 X0.000 Y0.000 Z20.000
  N60 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N70 G1 X=LARG Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X=LARG Y0.000 Z20.000                  ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF REAL ANG_B=20            ; angle de biseau demande (valeur d'exemple)
  N10 IF (ANG_B < 0) OR (ANG_B > 45)
  N20   SETAL(65001)           ; angle hors limites : alarme AVANT tout pivot
  N25   M0                     ; arret, si la categorie de l'alarme ne stoppe pas
  N30 ENDIF
  N40 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; monter sur place
  N50 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N60 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N70 G1 X100.000 Y0.000 Z1.000 B=ANG_B C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000 B=ANG_B C0.000     ; degager
  N90 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000      ; tete verticale
  ```
- **Où l'insérer** : dans un contrôle de paramètres en **début** de programme ou de
  sous-programme, **avant** tout mouvement.
- **Pièges** :
  - `SETAL` doit être **seul dans son bloc** (*Notions complémentaires*, §16.10).
  - Le **texte** de l'alarme se configure dans l'interface opérateur : sans
    configuration, seul le numéro s'affiche (§16.10).
  - La réaction (arrêt, reprise possible ou non) dépend de la catégorie de l'alarme,
    décrite dans le manuel de mise en service (§16.10). ⚠️ À vérifier sur la machine.
  - ⚠️ Numéros déjà utilisés par TRUMPF dans la plage 65000-69999 : à vérifier avant
    d'en choisir un.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ textes, réaction et numéros libres sur la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §16.10.

---

## Méthode de diagnostic d'une alarme

Cette partie est une **méthode de travail**, pas une instruction : elle ne vient pas des
manuels de programmation et reste à adapter à l'atelier (⚠️).

1. **Noter le numéro, le texte, le canal et le bloc** affichés, avant d'acquitter.
2. **Situer la plage du numéro** :
   - 60000 à 64999 : alarmes de cycles Siemens ;
   - 65000 à 69999 : alarmes utilisateur, déclenchées par `SETAL` dans un programme
     (*Notions complémentaires*, §16.10) ;
   - autres numéros : alarmes de la commande ou du constructeur (TRUMPF), à chercher
     dans le manuel de diagnostic Siemens ou la documentation TRUMPF (⚠️ non consultés
     pour ce dépôt).
3. **Regarder le bloc indiqué** dans le programme : instruction, valeur d'une variable,
   état actif (`G90`/`G91`, correction, frame, transformation).
4. **Vérifier l'état de la machine** : origine active, outil, technologie, position de
   la tête et du vireur.
5. **Reproduire en simulation** avant de relancer sur la machine, laser éteint.
