# Conduite de trajectoire et vitesse

[← Éléments de contour](elements-contour.md) · Suivant : [Variables →](variables.md)

> ⚠️ **Sécurité** : extraits **non testés sur machine**. Ces réglages influencent
> directement la précision et la qualité de coupe. Sur une machine TRUMPF, ils sont
> souvent fixés par la technologie ou la FAO : **ne les modifiez pas sans savoir ce
> qu'ils remplacent**.

## Arrêt précis ou contournage ?

- En **arrêt précis**, les axes s'arrêtent à la fin de chaque bloc. Les angles sont
  vifs, mais la vitesse chute à chaque bloc. Sur un laser, cela crée des points
  chauds et des bavures.
- En **contournage continu**, la CN enchaîne les blocs sans s'arrêter, en anticipant
  (*look-ahead*). La vitesse est fluide et les angles légèrement arrondis.

---

### G60 / G9 — Arrêt précis

- **Rôle** : `G60` active l'arrêt précis de façon **modale**. `G9` le fait pour
  **un seul bloc**.
- **Syntaxe** :
  ```gcode
  G60 [G601 | G602 | G603]
  G1 X… G9
  ```
- **Paramètres** :

  | Fonction | Critère de fin de bloc |
  |---|---|
  | `G601` | Fenêtre d'arrêt précis fine |
  | `G602` | Fenêtre d'arrêt précis grossière |
  | `G603` | Fin d'interpolation (sans attendre l'arrivée des axes) |

- **Exemple** :
  ```gcode
  N10 G64 G1 X50 F3000
  N20 Y30 G9               ; angle vif en (50,30), arret precis ici seulement
  N30 X0
  ```
- **Où l'insérer** : `G9` sur un bloc qui doit finir exactement à sa cote (angle vif
  exigé). `G60` pour des positionnements précis.
- **Pièges** : `G60` sur tout un contour laser ralentit fortement et dégrade la
  coupe aux jonctions.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §11.1 (`G60`, `G9`, `G601`, `G602`, `G603`).

---

### G64, G641, G642, G645 — Contournage continu

- **Rôle** : enchaîner les blocs sans arrêt. Les variantes définissent **comment**
  la CN arrondit les transitions.
- **Syntaxe** :
  ```gcode
  G64                    ; contournage avec reduction de vitesse aux angles
  G641 ADIS=…            ; arrondi avec distance programmee (ADISPOS en G0)
  G642                   ; arrondi respectant des tolerances axiales
  G645                   ; arrondi aux angles et transitions tangentes, avec tolerance
  ```
- **Paramètres** :

  | Paramètre | Signification |
  |---|---|
  | `ADIS=` | Distance d'arrondi pour les blocs d'usinage (`G641`) |
  | `ADISPOS=` | Distance d'arrondi pour les rapides (`G641`) |
  | Tolérances | Pour `G642`/`G645` : paramètres machine ou `CTOL`/`OTOL` |

- **Exemple** :
  ```gcode
  N10 G642                 ; contournage avec tolerance
  N20 G1 X50 F3000
  N30 Y30
  ```
- **Où l'insérer** : en tête de programme ou de contour. C'est le mode normal de
  découpe.
- **Pièges** :
  - **Un arrêt de prétraitement (`STOPRE`, lecture de variables système en temps
    réel, certaines fonctions M) casse le contournage** : la CN s'arrête au milieu
    du contour. Voir [Variables système](variables-systeme.md).
  - ⚠️ Les tolérances par défaut sont fixées par les paramètres machine
    (constructeur).
  - Il existe aussi `G643` et `G644`. Voir le manuel.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ tolérances réglées par TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base*, §11.2 (`G64`, `G641`…`G645`, `ADIS`, `ADISPOS`).

---

### ACC[axe]= — Accélération programmable

- **Rôle** : réduire (ou augmenter, dans les limites autorisées) l'accélération d'un
  axe, en pourcentage de sa valeur maximale.
- **Syntaxe** :
  ```gcode
  ACC[X]=pourcentage
  ```
- **Paramètres** : axe et pourcentage, de 1 à 200 % (entier). `ACC[X]=100` revient à la valeur normale.
- **Exemple** :
  ```gcode
  N10 ACC[X]=50 ACC[Y]=50   ; dynamique reduite pour une tole fragile
  N20 ... contour ...
  N90 ACC[X]=100 ACC[Y]=100 ; retour a la normale
  ```
- **Où l'insérer** : avant le passage à adoucir. Revenir à 100 % ensuite.
- **Pièges** : le maintien de la valeur après un reset ou une fin de programme
  est réglé par paramètre machine (*Notions de base*, §7.7). Toujours revenir à 100 % explicitement.
- **Disponibilité** : **option sous licence** (*Notions de base*, §7.7). ⚠️ Présence
  sur la machine à vérifier.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §7.7 (`ACC`, option).

---

### SOFT / BRISK — Profil d'accélération

- **Rôle** : `BRISK` accélère par paliers (rapide, mais avec des à-coups). `SOFT`
  limite les à-coups (*jerk*) pour un mouvement plus doux.
- **Syntaxe** : `SOFT` ou `BRISK` (modal).
- **Paramètres** : aucun.
- **Exemple** : `N10 SOFT`
- **Où l'insérer** : en tête de programme.
- **Pièges** : ⚠️ le profil par défaut est choisi par le constructeur.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §10.3.1 (`BRISK`, `SOFT`, `DRIVE`).

---

### FFWON / FFWOF — Commande anticipatrice

- **Rôle** : activer (`FFWON`) ou désactiver (`FFWOF`) la **commande anticipatrice**
  des axes, qui réduit l'écart de traînage, donc l'erreur de contour à grande vitesse.
- **Syntaxe** : `FFWON` / `FFWOF`
- **Paramètres** : aucun.
- **Exemple** : `N10 FFWON`
- **Où l'insérer** : en tête de programme.
- **Pièges** : ⚠️ une anticipation mal réglée (réglage du constructeur) peut créer
  des oscillations. Ne pas l'activer si TRUMPF ne l'utilise pas.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ usage recommandé par TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §10.4 (`FFWON`, `FFWOF`).

---

### COMPON / COMPCURV / COMPCAD / COMPOF — Compresseur de blocs

- **Rôle** : regrouper de nombreux petits segments `G1` (typiques de la FAO) en
  courbes lisses, pour gagner en vitesse et en qualité de surface.
- **Syntaxe** :
  ```gcode
  COMPCAD      ; (ou COMPON, COMPCURV) active
  COMPOF       ; desactive
  ```
- **Paramètres** : tolérances par paramètres machine ou `CTOL`.
- **Exemple** :
  ```gcode
  N10 G642 COMPCAD
  N20 ... nombreux petits G1 issus de la FAO ...
  N900 COMPOF
  ```
- **Où l'insérer** : autour d'une suite de petits segments `G1`.
- **Pièges** :
  - Sur un laser, la qualité des **arêtes** est souvent plus importante que la
    fluidité de surface. Le compresseur peut arrondir des détails.
  - ⚠️ Disponibilité selon la configuration ou la licence. À vérifier.
- **Disponibilité** : ⚠️ selon la configuration.
- **Statut** : ⚠️ à vérifier sur la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §4.4 (`COMPON`, `COMPCURV`, `COMPCAD`, `COMPOF`).

---

### G4 — Temporisation

- **Rôle** : attendre un temps donné avant de passer au bloc suivant.
- **Syntaxe** :
  ```gcode
  G4 F…        ; temps en secondes
  G4 S…        ; nombre de tours de broche (sans objet sur un laser)
  ```
- **Paramètres** : `F` durée en secondes, dans le bloc `G4` uniquement.
- **Exemple** :
  ```gcode
  N50 G4 F0.5              ; attente 0,5 s
  ```
- **Où l'insérer** : dans un **bloc à part**. Par exemple, attendre la stabilisation
  d'un organe.
- **Pièges** :
  - `G4` est non modal, et doit être **seul dans son bloc**.
  - Le `F` de `G4` **ne modifie pas l'avance** programmée.
  - Sur un laser, une temporisation laser allumé perce la tôle. Les temps de
    perçage sont gérés par la technologie TRUMPF (voir aussi `TC_WAIT`).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions de base*, §14.7 (`G4`, seul dans son bloc, temps en secondes sous `F`).
