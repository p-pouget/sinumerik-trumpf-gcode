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
> ([a-verifier.md](../03-trumpf/a-verifier.md)).

---

### G54…G57, G505…G599 — Origines réglables

- **Rôle** : activer un décalage d'origine **enregistré dans la CN** (réglé par
  l'opérateur au palpage ou à la mise en place de la pièce).
- **Syntaxe** :
  ```gcode
  G54        ; (G55, G56, G57, G505 ... G599)
  ```
- **Paramètres** : aucun dans le programme. Les valeurs se règlent sur l'IHM.
- **Exemple** :
  ```gcode
  N20 G54                 ; active l'origine piece n°1
  ```
- **Où l'insérer** : en début de programme, juste après les états initiaux (`G17 G90 G71`).
- **Pièges** :
  - Le nombre d'origines `G505…G599` disponibles dépend de la configuration.
  - Le programme ne contient pas les valeurs. **Une origine mal réglée ne se voit pas
    à la lecture.**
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
- **Exemple** :
  ```gcode
  N900 G500               ; retour sans origine reglable
  ```
- **Où l'insérer** : en fin de programme ou avant des déplacements exprimés par
  rapport au repère de base.
- **Pièges** :
  - `G500` active **le contenu du frame G500**. S'il n'est pas nul, il agit comme
    une origine. Le vérifier sur l'IHM.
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
- **Exemple** :
  ```gcode
  N900 SUPA G0 Z0         ; degagement en Z machine (position sure supposee)
  ```
- **Où l'insérer** : pour aller à une position machine fixe (dégagement, position de
  chargement), en général en fin de programme.
- **Pièges** :
  - Non modal : seul le bloc concerné est affecté.
  - ⚠️ Les positions machine « sûres » sont propres à chaque machine. **Ne jamais
    recopier des cotes machine d'une autre machine.**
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
- **Exemple** :
  ```gcode
  N10 G54
  N20 TRANS X100 Y50      ; nouvelle origine en (100,50) de G54
  N30 CONTOUR_A           ; contour decrit autour de (0,0)
  N40 ATRANS X200         ; +200 en X, en plus du decalage precedent
  N50 CONTOUR_A
  N60 TRANS               ; annule le frame programmable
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
- **Exemple** :
  ```gcode
  N10 TRANS X100 Y100
  N20 AROT RPL=30          ; contour tourne de 30 deg autour de (100,100)
  N30 CONTOUR_A
  N40 TRANS                ; annule decalage et rotation
  ```
- **Où l'insérer** : après le décalage qui fixe le centre de rotation, avant le contour.
- **Pièges** :
  - **L'ordre compte** : un décalage puis une rotation ne donnent pas le même
    résultat qu'une rotation puis un décalage.
  - `ROT` remplace tout le frame programmable, comme `TRANS`.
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
- **Exemple** :
  ```gcode
  N10 SCALE X2 Y2          ; contour double
  N20 CONTOUR_A
  N30 SCALE                ; annule
  ```
- **Où l'insérer** : avant un contour paramétrable en taille.
- **Pièges** :
  - **La saignée n'est pas mise à l'échelle** : le rayon de correction reste le même.
  - Des facteurs différents sur les axes du plan **déforment les cercles** : le
    manuel recommande la plus grande prudence (*Notions de base*, §12.6).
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
- **Exemple** :
  ```gcode
  N10 CONTOUR_A            ; piece droite
  N20 MIRROR X0
  N30 CONTOUR_A            ; piece gauche
  N40 MIRROR               ; annule
  ```
- **Où l'insérer** : avant l'appel du contour à inverser.
- **Pièges** :
  - La CN inverse automatiquement le sens des arcs (`G2`↔`G3`) et la correction
    (`G41`↔`G42`). Ne pas le faire à la main.
  - Sur un laser, la symétrie **change le sens de découpe**, ce qui peut avoir un
    effet sur la qualité de coupe.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §12.7 (`MIRROR`, `AMIRROR`).
