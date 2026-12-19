# Origines et frames

[← Arcs avancés](arcs-avances.md) · Suivant : [Correction de saignée →](correction-saignee.md)

> ⚠️ **Sécurité** : une origine ou un frame faux décale **tout** le programme. C'est
> l'une des premières causes de collision et de pièces ratées. Extraits **non testés
> sur machine**.

## Le principe

Un **frame** est un changement de repère : décalage, rotation, mise à l'échelle,
symétrie. SINUMERIK empile plusieurs frames entre le repère machine et le repère
pièce :

```
Repère machine (MCS)
  └─ frames de base (réglés par le constructeur / la mise en service)
      └─ origine réglable : G54…G57, G505…G599   ← réglée par l'opérateur
          └─ frame programmable : TRANS, ROT, SCALE, MIRROR   ← écrit dans le programme
              └─ Repère pièce (WCS) : celui des cotes du programme
```

> ⚠️ Sur une machine TRUMPF, en particulier en 3D, la façon dont les origines sont
> réglées et utilisées par la FAO et les cycles TRUMPF est à vérifier
> ([état des vérifications](../../etat-des-verifications.md)).

---

### G54…G57, G505…G599 — Origines réglables

- **Rôle** : activer un décalage d'origine **enregistré dans la CN** (réglé par
  l'opérateur au palpage ou à la mise en place de la pièce).
- **Syntaxe** :
  ```gcode
  G54        ; (G55, G56, G57, G505 ... G599)
  ```
- **Paramètres** : aucun dans le programme. Les valeurs se règlent sur l'IHM.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G17 G90 G71
  N20 G54                     ; active l'origine piece 1
  N30 G0 Z20.000   ; hauteur de securite, dans le repere G54 (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000   ; origine de la piece
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G17 G90 G71
  N20 G54                     ; active l'origine piece 1
  N25 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N30 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X50.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X50.000 Y0.000 Z20.000 B20.000 C0.000   ; degager, angles repetes
  N80 G0 X50.000 Y0.000 Z20.000 B0.000 C0.000    ; tete verticale
  ```
- **Où l'insérer** : en début de programme, juste après les états initiaux (`G17 G90 G71`).
- **Pièges** :
  - Le nombre d'origines `G505…G599` disponibles dépend de la configuration.
  - Le programme ne contient pas les valeurs. **Une origine mal réglée ne se voit pas
    à la lecture.**
  - En 3D, une origine fausse décale aussi le point autour duquel la tête pivote :
    risque de collision accru. Sur un tube, l'origine se définit par rapport à l'axe du
    tube (⚠️ réglage par la FAO TRUMPF).
- **Disponibilité** : Siemens standard (nombre selon la configuration).
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §8.1 (origines réglables).

---

### G500 — Désactivation de l'origine réglable

- **Rôle** : désactiver les origines `G54…G599`, c'est-à-dire activer le frame
  `G500`, normalement vide.
- **Syntaxe** :
  ```gcode
  G500
  ```
- **Paramètres** : aucun.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; extinction laser : cycle TC_, selon doc Trumpf
  N890 G0 Z20.000   ; degager (valeur d'exemple)
  N900 G500                   ; retour sans origine reglable
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N880 G1 X100.000 Y0.000 Z1.000 B0.000 C0.000 F2000   ; fin du contour : B revient a 0 en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N890 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; degager, tete verticale (valeur d'exemple)
  N900 G500                   ; seulement ensuite : changer d'origine
  ```
- **Où l'insérer** : en fin de programme ou avant des déplacements exprimés par
  rapport au repère de base.
- **Pièges** :
  - `G500` active **le contenu du frame G500**. S'il n'est pas nul, il agit comme
    une origine. Le vérifier sur l'IHM.
  - En 3D, ne pas changer d'origine tête inclinée près de la pièce : dégager et remettre
    la tête dans une position connue d'abord.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §8.1 (origines réglables).

---

### G53 / G153 / SUPA — Désactivation ponctuelle des frames

- **Rôle** : pour **un seul bloc**, ignorer les frames pour programmer en
  coordonnées machine. `G53` désactive l'origine réglable et le frame programmable.
  `G153` désactive en plus les frames de base. `SUPA` désactive en plus d'autres
  décalages (manivelle, décalages externes…).
- **Syntaxe** :
  ```gcode
  G53 G0 X… Y… Z…
  SUPA G0 Z…
  ```
- **Paramètres** : aucun.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; extinction laser : cycle TC_, selon doc Trumpf
  N890 G0 Z20.000   ; degager dans le repere piece (valeur d'exemple)
  N900 SUPA G0 Z0             ; degagement en Z machine (position sure supposee)
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N880 G1 X100.000 Y0.000 Z1.000 B0.000 C0.000 F2000   ; fin du contour : B revient a 0 en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N890 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; degager, tete verticale (valeur d'exemple)
  N900 SUPA G0 Z0             ; degagement en Z machine (position sure supposee)
  ```
- **Où l'insérer** : pour aller à une position machine fixe (dégagement, position de
  chargement), en général en fin de programme.
- **Pièges** :
  - Non modal : seul le bloc concerné est affecté.
  - ⚠️ Les positions machine « sûres » sont propres à chaque machine. **Ne jamais
    recopier des cotes machine d'une autre machine.**
  - ⚠️ Le comportement de `G53`/`SUPA` pendant une transformation 5 axes active n'est
    pas décrit dans les sections lues. Dégager et remettre la tête dans une position
    connue avant un déplacement en coordonnées machine.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §8.1 et §12.9 (désactivation des frames).

---

### TRANS / ATRANS — Décalage programmable

- **Rôle** : décaler le repère pièce depuis le programme. `TRANS` **remplace** le
  frame programmable, `ATRANS` **s'ajoute** à l'existant.
- **Syntaxe** :
  ```gcode
  TRANS X… Y… Z…      ; bloc seul
  ATRANS X… Y… Z…     ; bloc seul
  TRANS               ; sans argument : annule tout le frame programmable
  ```
- **Paramètres** : valeur du décalage par axe.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G54
  N20 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N30 TRANS X100 Y50          ; nouvelle origine en (100,50) de G54
  N40 CONTOUR_A               ; contour decrit autour de (0,0) : descente, coupe, remontee
  N50 ATRANS X200             ; +200 en X, en plus du decalage precedent
  N60 CONTOUR_A
  N70 TRANS                   ; annule le frame programmable
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G54
  N15 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N20 G0 X100.000 Y50.000 Z20.000 B0.000 C0.000   ; approche (valeurs d'exemple)
  N30 TRANS X100 Y50          ; nouvelle origine en (100,50) de G54
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000      ; depart du contour, dans le repere decale
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000       ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X50.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X50.000 Y0.000 Z20.000 B20.000 C0.000    ; degagement
  N80 G0 X50.000 Y0.000 Z20.000 B0.000 C0.000     ; tete verticale
  N90 TRANS                   ; annule le frame programmable
  ```
- **Où l'insérer** : avant l'appel d'un contour réutilisable, pour le placer à
  plusieurs endroits sur la tôle.
- **Pièges** :
  - **Chaque instruction de frame doit être seule dans son bloc** (*Notions de base*, §12.2).
  - `TRANS` efface aussi les `ROT`, `SCALE` et `MIRROR` programmés avant. Utiliser
    `ATRANS` pour cumuler.
  - Toujours annuler (`TRANS` sans argument) en fin de séquence.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §12.3.1 (`TRANS`, `ATRANS`).

---

### ROT / AROT — Rotation programmable

- **Rôle** : tourner le repère pièce.
- **Syntaxe** :
  ```gcode
  ROT RPL=angle        ; rotation dans le plan actif
  ROT Z…               ; rotation autour d'un axe (en degres)
  AROT RPL=angle       ; rotation additive
  ```
- **Paramètres** : `RPL=` angle dans le plan actif, ou angle autour de `X`/`Y`/`Z`.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 TRANS X100 Y100
  N30 AROT RPL=30             ; repere tourne de 30 deg autour de (100,100)
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X40.000 Y0.000 Z1.000 F2000   ; droite a 30 deg sur la tole
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X40.000 Y0.000 Z20.000   ; degagement
  N80 TRANS                   ; annule decalage et rotation
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X100.000 Y100.000 Z20.000 B0.000 C0.000  ; approche (valeurs d'exemple)
  N20 TRANS X100 Y100
  N30 AROT RPL=30             ; repere tourne de 30 deg autour de (100,100)
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000       ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X40.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; droite a 30 deg, la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X40.000 Y0.000 Z20.000 B20.000 C0.000    ; degagement
  N75 G0 X40.000 Y0.000 Z20.000 B0.000 C0.000     ; tete verticale
  N80 TRANS                   ; annule decalage et rotation
  ```
- **Où l'insérer** : après le décalage qui fixe le centre de rotation, avant le contour.
- **Pièges** :
  - **L'ordre compte** : un décalage puis une rotation ne donnent pas le même
    résultat qu'une rotation puis un décalage.
  - `ROT` remplace tout le frame programmable, comme `TRANS`.
  - ⚠️ La rotation tourne les axes géométriques ; son effet sur des angles `B`/`C`
    programmés directement n'est pas décrit : en 3D, vérifier en simulation que la tête
    penche du bon côté dans le repère tourné.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §12.4 (`ROT`, `AROT`, `RPL`).

---

### SCALE / ASCALE — Mise à l'échelle

- **Rôle** : multiplier les cotes par un facteur, par axe.
- **Syntaxe** :
  ```gcode
  SCALE X… Y…          ; facteurs d'echelle
  ASCALE X… Y…         ; additif (multiplie les facteurs existants)
  ```
- **Paramètres** : facteur par axe (1 = inchangé).
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 SCALE X2 Y2             ; contour double
  N30 CONTOUR_A               ; descente, coupe, remontee dans le sous-programme
  N40 SCALE                   ; annule
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000      ; approche (valeurs d'exemple)
  N20 SCALE X2 Y2             ; echelle 2 sur X et Y
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000       ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X20.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; 20 programme -> 40 mm ; B : echelle a confirmer
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X20.000 Y0.000 Z20.000 B20.000 C0.000    ; degagement
  N75 G0 X20.000 Y0.000 Z20.000 B0.000 C0.000     ; tete verticale
  N80 SCALE                   ; annule
  ```
- **Où l'insérer** : avant un contour paramétrable en taille.
- **Pièges** :
  - **La saignée n'est pas mise à l'échelle** : le rayon de correction reste le même.
  - Des facteurs différents sur les axes du plan **déforment les cercles** : le
    manuel recommande la plus grande prudence (*Notions de base*, §12.6).
  - ⚠️ En 3D, l'effet d'une mise à l'échelle sur l'inclinaison de la tête n'est pas
    décrit dans les sections lues, et une échelle différente par axe déforme le contour
    sur lequel la tête pivote : à éviter sans vérification en simulation.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §12.6 (`SCALE`, `ASCALE`).

---

### MIRROR / AMIRROR — Symétrie

- **Rôle** : réaliser une symétrie par rapport à un axe, pour découper une pièce
  « main droite / main gauche » avec le même contour.
- **Syntaxe** :
  ```gcode
  MIRROR X0            ; symetrie de l'axe X (la valeur est ignoree)
  AMIRROR Y0           ; symetrie additive
  ```
- **Paramètres** : l'axe à inverser. La valeur numérique n'est pas utilisée.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 CONTOUR_A               ; piece droite (descente, coupe, remontee dans le sous-programme)
  N30 MIRROR X0
  N40 CONTOUR_A               ; piece gauche
  N50 MIRROR                  ; annule
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000      ; approche (valeurs d'exemple)
  N20 MIRROR X0               ; piece gauche
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000       ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X50.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; X inverse (-50) ; sens de la tete : a confirmer
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X50.000 Y0.000 Z20.000 B20.000 C0.000    ; degagement
  N75 G0 X50.000 Y0.000 Z20.000 B0.000 C0.000     ; tete verticale
  N80 MIRROR                  ; annule
  ```
- **Où l'insérer** : avant l'appel du contour à inverser.
- **Pièges** :
  - La CN inverse automatiquement le sens des arcs (`G2`↔`G3`) et la correction
    (`G41`↔`G42`). Ne pas le faire à la main.
  - Sur un laser, la symétrie **change le sens de découpe**, ce qui peut avoir un
    effet sur la qualité de coupe.
  - ⚠️ `MIRROR` retourne les positions, le sens des arcs et la correction de rayon
    (*Notions de base*, §12.7) ; le manuel ne dit pas comment il agit sur l'inclinaison
    de la tête. En pièce gauche, vérifier en simulation que la tête penche du bon côté.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §12.7 (`MIRROR`, `AMIRROR`).

---

### G58 / G59 — Remplacer le décalage programmable d'un axe

- **Rôle** : remplacer, pour certains axes seulement, la partie absolue (`G58`) ou la
  partie additive (`G59`) du décalage programmable (`TRANS` / `ATRANS`), sans toucher à
  l'autre partie.
- **Syntaxe** :
  ```gcode
  G58 X... Y... Z...   ; remplace la partie absolue (decalage grossier) - bloc seul
  G59 X... Y... Z...   ; remplace la partie additive (decalage fin) - bloc seul
  ```
- **Paramètres** :

  | Instruction | Effet (*Notions de base* §12.3.2) |
  |---|---|
  | `G58` | Remplace la composante absolue du décalage pour les axes cités ; la composante additive reste |
  | `G59` | Remplace la composante additive pour les axes cités ; la composante absolue reste |

  La référence est la dernière origine réglable appelée (`G54` à `G57`, `G505` à
  `G599`).
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G54
  N20 TRANS X10 Y10 Z0                          ; partie absolue : X10 Y10
  N30 ATRANS X5 Y5                              ; partie additive : X5 Y5 -> total X15 Y15
  N40 G58 X20                                   ; partie absolue de X remplacee : total X25 Y15
  N50 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N60 G0 X0.000 Y0.000 Z20.000
  N70 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N80 G1 X50.000 Y0.000 Z1.000 F2000            ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y0.000 Z20.000                 ; degager
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G54
  N20 TRANS X10 Y10 Z0
  N30 ATRANS X5 Y5
  N40 G59 X2 Y-1                                ; partie additive remplacee (ajustement fin)
  N50 G0 Z20.000   ; monter sur place
  N60 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N70 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N80 G1 X50.000 Y0.000 Z1.000 B20.000 C0.000 F1500   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y0.000 Z20.000 B20.000 C0.000  ; degager, angles repetes
  N100 G0 X50.000 Y0.000 Z20.000 B0.000 C0.000  ; tete verticale
  ```
- **Où l'insérer** : après l'origine et le décalage programmable, avant le contour,
  chaque instruction **seule dans son bloc** :
  ```gcode
  N10 G54
  N20 TRANS X10 Y10 Z0
  N30 G58 X20                                   ; bloc seul
  N40 G0 Z20.000                ; valeur d'exemple
  N50 G0 X0.000 Y0.000 Z20.000
  N60 G0 X0.000 Y0.000 Z1.000                   ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N70 G1 X50.000 Y0.000 Z1.000 F2000            ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X50.000 Y0.000 Z20.000
  N90 M30
  ```
- **Pièges** :
  - Ne fonctionne que si le décalage fin est configuré (paramètre machine MD24000 = 1).
    ⚠️ Réglage sur la machine TRUMPF à vérifier.
  - **Sur un SINUMERIK 828D, `G58` et `G59` ont un autre sens** : ils appellent la 5e et
    la 6e origine réglable (`G505` / `G506` sur un 840D sl). Un programme qui utilise
    `G58`/`G59` ne se transpose donc pas tel quel (§12.3.2).
  - En 3D, le décalage déplace `X Y Z` ; les angles `B`/`C` ne sont pas décalés.
- **Disponibilité** : Siemens standard, si le décalage fin est configuré.
- **Statut** : ✅ / ⚠️ configuration MD24000 sur la machine.
- **Source** : SIEMENS, *840D sl — Notions de base* 03/2013, §12.3.2.
