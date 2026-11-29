# Usinage 5 axes

[← Interruptions](interruptions.md) · Suivant : [03 — Surcouches Trumpf →](../03-trumpf/README.md)

> ⚠️ **Sécurité** : en 5 axes, une erreur d'orientation fait pivoter la tête, ce qui
> entraîne un **risque de collision immédiat** avec la pièce, le montage ou la
> machine. Sur une machine laser 5 axes TRUMPF, les programmes 3D sont générés par la FAO et la
> transformation est configurée par TRUMPF. Cette fiche sert à **comprendre** ces
> programmes, pas à en écrire de zéro. Extraits **non testés sur machine**.

## Le principe

Sans transformation, on programme directement les **positions des axes** (X, Y, Z,
B, C). Avec la **transformation 5 axes** (TCP / RTCP), on programme la **position de
la pointe de l'outil** (ici le point focal) et **l'orientation de l'outil** dans le
repère pièce. La CN calcule seule les mouvements des axes rotatifs et la compensation
linéaire qui va avec.

---

### TRAORI / TRAFOOF — Transformation d'orientation

- **Rôle** : `TRAORI` active la transformation 5 axes, `TRAFOOF` désactive toute
  transformation.
- **Syntaxe** :
  ```gcode
  TRAORI            ; (ou TRAORI(n) pour la transformation n)
  TRAFOOF
  ```
- **Paramètres** : numéro de la transformation, quand plusieurs sont configurées.
- **Exemple** :
  ```gcode
  N10 TRAORI
  N20 G1 X100 Y50 Z20 A3=0 B3=0 C3=1 F3000   ; outil vertical
  N30 ...
  N90 TRAFOOF
  ```
- **Où l'insérer** : avant le contour 3D, après l'origine pièce. Désactiver à la fin.
- **Pièges** :
  - **Option sous licence** (transformation 5 axes) : elle est présente sur une machine
    5 axes, mais sa configuration (cinématique) est faite par le constructeur.
  - ⚠️ Sur une machine TRUMPF, l'activation peut être faite par un cycle constructeur
    plutôt que par un `TRAORI` explicite. À vérifier dans un programme FAO TRUMPF.
  - La longueur d'outil et la position du point focal doivent être correctes, sinon
    toute la trajectoire est fausse.
- **Disponibilité** : option sous licence (« orientation transformation »).
- **Statut** : ✅ instruction / ⚠️ usage TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §6.1 et §6.2 (`TRAORI`).

---

### A3= B3= C3= — Orientation par vecteur

- **Rôle** : donner l'orientation de l'outil par les composantes d'un **vecteur de
  direction**, dans le repère pièce.
- **Syntaxe** :
  ```gcode
  G1 X… Y… Z… A3=… B3=… C3=…
  ```
- **Paramètres** : `A3`, `B3`, `C3` sont les composantes du vecteur en X, Y et Z. Le
  vecteur n'a pas besoin d'être normé.
- **Exemple** :
  ```gcode
  N20 G1 X50 Y0 Z10 A3=0 B3=-1 C3=1     ; outil incline a 45 deg dans le plan YZ
  ```
- **Où l'insérer** : dans les blocs d'un contour 3D sous `TRAORI`.
- **Pièges** :
  - Plusieurs positions d'axes peuvent donner la même orientation. La CN choisit
    selon ses réglages, ce qui peut provoquer de grands mouvements de la tête.
  - Autres façons de programmer l'orientation : angles d'Euler / RPY (`A2`, `B2`,
    `C2` avec `ORIEULER` / `ORIRPY`), ou positions d'axes rotatifs directes.
- **Disponibilité** : avec la transformation 5 axes.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §6.2.4 et §6.2.7 (programmation de l'orientation).

---

### ORIWKS / ORIMKS — Référence de l'orientation

- **Rôle** : choisir dans quel repère l'orientation est interpolée : pièce
  (`ORIWKS`) ou machine (`ORIMKS`).
- **Syntaxe** : `ORIWKS` / `ORIMKS` (modal)
- **Exemple** : `N10 TRAORI ORIWKS`
- **Où l'insérer** : avec l'activation de la transformation.
- **Pièges** :
  - Avec `ORIMKS`, l'orientation entre deux blocs suit le mouvement des axes : la
    trajectoire de l'outil est moins prévisible dans le repère pièce.
  - Les modes d'interpolation (`ORIAXES`, `ORIVECT`, `ORIPATH`…) agissent aussi sur
    le comportement. Voir le manuel.
- **Disponibilité** : avec la transformation 5 axes.
- **Statut** : ✅ / ⚠️ réglage par défaut (paramètre machine MD21104, §6.2.6).
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §6.2.6 (`ORIWKS`, `ORIMKS`).

---

### CYCLE800 — Plan incliné (3+2 axes)

- **Rôle** : cycle standard Siemens qui **oriente le plan de travail** (rotation de
  la tête ou de la table), puis permet de travailler en 2D ou 3 axes dans ce plan
  incliné.
- **Syntaxe** : `CYCLE800(…)`. Les paramètres sont nombreux. On le programme en
  général via le **masque de saisie** de SINUMERIK Operate, qui génère l'appel.
- **Paramètres** : ⚠️ ne pas les écrire à la main. Utiliser le masque, et le
  manuel *Cycles* pour la signification de chaque paramètre.
- **Exemple** :
  ```gcode
  ; CYCLE800(...)   genere par le masque de saisie : ne pas ecrire a la main
  ```
- **Où l'insérer** : avant l'usinage dans un plan incliné.
- **Pièges** :
  - Nécessite des **données de porte-outil orientable** (`TCARR`) configurées par le
    constructeur.
  - ⚠️ L'usage de `CYCLE800` sur une machine laser TRUMPF n'est pas garanti. Les
    programmes de la FAO TRUMPF font en général du 5 axes simultané.
- **Disponibilité** : cycle standard Siemens, selon la configuration de la machine.
- **Statut** : ⚠️ disponibilité sur la machine.
- **Source** : SIEMENS, *SINUMERIK 840D sl — Cycles / Cycles de mesure*, pivotement (`CYCLE800`).

---

### FGROUP — Axes de référence de l'avance

- **Rôle** : définir quels axes déterminent l'avance sur la trajectoire. Cela compte
  quand des axes rotatifs bougent.
- **Syntaxe** : `FGROUP(X, Y, Z)`
- **Exemple** : `N10 FGROUP(X, Y, Z)`
- **Pièges** : ⚠️ sous `TRAORI`, l'avance porte sur la pointe de l'outil. Le
  comportement exact est à vérifier dans le manuel.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ interaction avec `TRAORI`.
- **Source** : SIEMENS, *840D sl — Notions de base*, §7.1 (`FGROUP`).

---

## Axes rotatifs hors transformation

Pour positionner un axe rotatif directement (`C=…`), le sens se choisit par :

| Écriture | Effet |
|---|---|
| `C=DC(90)` | Aller à 90° par le **chemin le plus court** |
| `C=ACP(90)` | Aller à 90° en tournant dans le **sens positif** |
| `C=ACN(90)` | Aller à 90° en tournant dans le **sens négatif** |

⚠️ Les noms des axes rotatifs de la tête et leurs butées sont propres à la machine.
