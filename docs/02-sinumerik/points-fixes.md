# Points fixes et prise de référence (G74, G75)

[← Langage SINUMERIK](README.md) · Voir aussi : [Origines et frames](origines-frames.md)

> ⚠️ **Sécurité** : ces déplacements vont vers des **positions machine** enregistrées par
> le constructeur, sans tenir compte de la pièce. Vérifier que la trajectoire est libre.
> Extraits **non testés sur machine**.

---

### G75 — Aller à un point fixe

- **Rôle** : envoyer un ou plusieurs axes vers un **point fixe de la machine**
  (position de chargement, de changement, de dégagement…), quelles que soient la pièce
  et l'origine actives.
- **Syntaxe** :
  ```gcode
  G75 <axe>0 ... FP=<n>
  ```
- **Paramètres** :

  | Élément | Signification |
  |---|---|
  | `<axe>0` | Axe machine à déplacer ; la valeur n'est pas utilisée (on écrit `0`, et `C1=0` pour un nom terminé par un chiffre) |
  | `FP=` | Numéro du point fixe, de 1 à 4. Absent ou `FP=0` : point fixe 1 |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; extinction laser : cycle TC_, selon doc Trumpf
  N890 G0 Z20.000   ; degager (valeur d'exemple)
  N900 G40                    ; pas de correction de rayon active
  N920 G75 Z0 FP=1            ; Z au point fixe 1
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N880 G1 X100.000 Y0.000 Z1.000 B0.000 C0.000 F2000   ; fin du contour : B revient a 0 en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N890 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; degager, tete verticale (valeur d'exemple)
  N900 G40                    ; pas de correction de rayon active
  N920 G75 Z0 FP=1            ; Z au point fixe 1
  ```
- **Où l'insérer** : en fin de programme, ou avant une intervention, pour dégager vers
  une position connue.
- **Pièges** :
  - Les positions sont enregistrées dans les paramètres machine (MD30600), au plus 4 par
    axe. ⚠️ Points fixes définis sur la machine TRUMPF : à relever.
  - **Conditions** : axes référencés, **aucune correction de rayon active**, **aucune
    transformation active** (pas de `TRAORI`), axes non couplés (§14.5).
  - G75 provoque un **arrêt du prétraitement** avant le déplacement : à ne pas mettre en
    plein contour.
  - Non modal : seul le bloc concerné est affecté.
  - En 3D, remettre la tête dans une position connue et dégager en `Z` avant d'aller à
    un point fixe.
- **Disponibilité** : Siemens standard (points fixes paramétrés par le constructeur).
- **Statut** : ✅ / ⚠️ points fixes de la machine.
- **Source** : SIEMENS, *840D sl — Notions de base* 03/2013, §14.5.

---

### G74 — Prise de référence

- **Rôle** : faire rechercher aux axes leur **point de référence** depuis le programme.
  Avec des codeurs incrémentaux, les axes doivent être référencés après la mise sous
  tension avant de pouvoir être programmés.
- **Syntaxe** :
  ```gcode
  G74 X1=0 Y1=0 Z1=0        ; seul dans son bloc
  ```
- **Paramètres** : les **noms d'axes machine** à référencer. Le manuel les écrit
  `X1`, `Y1`, `Z1`… (§14.4). ⚠️ Sur la machine, vérifier les noms d'axes machine réels,
  à ne pas confondre avec le vireur `C1` (voir [cinématique](../00-introduction/machine-laser-5-axes.md)).
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; degager (valeur d'exemple)
  N20 G74 Z1=0                ; prise de reference de l'axe Z (bloc seul)
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N880 G1 X100.000 Y0.000 Z1.000 B0.000 C0.000 F2000   ; fin du contour : B revient a 0 en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N890 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; degager, tete verticale (valeur d'exemple)
  N900 G74 Z1=0               ; prise de reference de l'axe Z (bloc seul)
  ```
- **Où l'insérer** : rarement dans un programme de production. La prise de référence se
  fait en général depuis le pupitre, à la mise en route.
- **Pièges** :
  - **Bloc à part.**
  - **Aucune transformation** ne doit concerner l'axe : désactiver avec `TRAFOOF` avant
    (§14.4).
  - ⚠️ Sur la machine TRUMPF, la procédure de prise de référence est celle du
    constructeur : ne pas la remplacer par un `G74` sans accord.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ procédure TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions de base* 03/2013, §14.4.
