# Régulation de distance (`CLC`)

[← Langage SINUMERIK](README.md) · Voir aussi : [Orientation de la tête](orientation-tete.md) ·
[Ce que le programme peut régler (TRUMPF)](../03-trumpf/decoupe/reglages-programme.md)

> ⚠️ **Option Siemens** : la régulation de distance (*Clearance Control*, `CLC`) est une
> fonction technologique de la 840D sl, livrée comme cycle compilé et utilisable dans le
> **premier canal** seulement. Une machine laser TRUMPF peut utiliser sa propre
> régulation de hauteur, commandée par ses cycles : l'usage de `CLC` sur la machine
> est **à vérifier** ([a-verifier](../03-trumpf/a-verifier.md)). Extraits **non testés
> sur machine**.

## Le principe

Un capteur capacitif mesure la distance entre la buse et la tôle et renvoie une tension
à peu près proportionnelle à cette distance. Quand la distance s'écarte de la consigne,
la CN ajoute une petite vitesse de correction aux axes concernés.

- **Le programme garde son `Z`** : la plage de correction se compte **autour de la
  position programmée** de l'axe (voir `CLC_LIM`). C'est pourquoi les exemples du
  dépôt programment toujours la hauteur de coupe, en valeur d'exemple.
- **1D ou 3D** : la correction agit sur un seul axe (par exemple `Z`), ou en 3D sur
  jusqu'à trois axes linéaires, dans la direction de l'outil ou dans une direction
  programmée.

Source : SIEMENS, *SINUMERIK 840D sl / 828D — Fonctions spéciales* (*Special
Functions*), édition 01/2015, chapitre TE1 (§15). Pas d'édition 03/2013 trouvée.

---

### CLC — Activer ou couper la régulation de distance

- **Rôle** : activer la régulation de distance, choisir sa direction de correction, ou
  la couper en gardant ou en annulant la correction acquise.
- **Syntaxe** :
  ```gcode
  CLC(mode)            ; seul dans son bloc
  ```
- **Paramètres** :

  | Mode | Effet |
  |---|---|
  | `CLC(1)` | Active, correction dans la direction de l'outil ; signal de collision du capteur non surveillé |
  | `CLC(2)` | Comme `CLC(1)`, avec surveillance du signal de collision du capteur |
  | `CLC(3)` | Active, correction dans une direction programmée ; collision non surveillée |
  | `CLC(0)` | Coupe la régulation en **gardant** le décalage acquis (arrêt du prétraitement) |
  | `CLC(-1)` | Coupe la régulation en **annulant** le décalage : retour à la position programmée |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 X=IC(0) Y=IC(0) Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X10.000 Y10.000 Z20.000                ; au-dessus du depart
  N30 G0 X10.000 Y10.000 Z1.000                 ; hauteur de coupe programmee (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc (ou CLC Siemens ci-dessous : a verifier)
  N40 CLC(1)                   ; regulation active : corrige autour de Z1
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N50 G1 X100.000 Y10.000 Z1.000 F2000          ; coupe : la regulation suit la tole
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 CLC(0)                   ; regulation coupee, decalage garde
  N70 G0 X100.000 Y10.000 Z20.000               ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; monter sur place
  N20 G0 X10.000 Y10.000 Z20.000 B0.000 C0.000      ; au-dessus du depart, tete verticale
  N30 G0 X10.000 Y10.000 Z1.000 B0.000 C0.000       ; hauteur de coupe programmee (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc (ou CLC Siemens ci-dessous : a verifier)
  N40 CLC(1)                   ; regulation active (direction : voir Pieges)
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y10.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 CLC(0)                   ; regulation coupee, decalage garde
  N70 G0 X100.000 Y10.000 Z20.000 B20.000 C0.000    ; degager
  N80 G0 X100.000 Y10.000 Z20.000 B0.000 C0.000     ; tete verticale
  ```
- **Où l'insérer** : après la descente à la hauteur de coupe et **avant** la portion de
  coupe à vitesse constante ; la couper après l'extinction, avant de remonter.
  ```gcode
  N30 G0 X10.000 Y10.000 Z1.000                 ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc (ou CLC Siemens ci-dessous : a verifier)
  N40 CLC(1)
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X100.000 Y10.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N60 CLC(0)
  N70 G0 X100.000 Y10.000 Z20.000               ; degagement
  ```
- **Pièges** :
  - `CLC(…)` est un appel de procédure : **seul dans son bloc** (§15.6.1).
  - L'activer ou la couper pendant le contournage continu (`G64`…) fait chuter la
    vitesse : l'activer **avant** une portion à vitesse constante (§15.6.1).
  - `CLC(0)` provoque un arrêt du prétraitement (§15.6.1) : pas au milieu d'un contour.
  - Une fin de programme ou un RESET exécute `CLC(0)` ; en 1D, un paramètre machine peut
    garder la régulation active après un RESET (MD62524) (§15.6.1).
  - **Direction en 3D** : la correction « dans la direction de l'outil » (`CLC(1)`,
    `CLC(2)`) suppose une transformation 5 axes active (voir
    [Orientation de la tête](orientation-tete.md)). Sans elle, la direction dépend du
    plan actif : `Z` en `G17` (§15.6.1). Avec `B`/`C` programmés directement, la
    correction se fait donc selon `Z`, même tête inclinée (⚠️ à confirmer).
  - `CLC(2)` : si le capteur signale une collision, la régulation remonte à vitesse
    maximale jusqu'à la limite haute et la trajectoire s'arrête ; reprise par départ
    cycle (§15.6.1).
- **Disponibilité** : option Siemens (cycle compilé), 840D sl, premier canal seulement.
- **Statut** : ✅ instruction (*Fonctions spéciales* 01/2015) / ⚠️ présence et usage
  sur la machine TRUMPF.
- **Source** : SIEMENS, *840D sl — Fonctions spéciales* (*Special Functions*), 01/2015,
  §15.1, §15.6.1.

---

### CLC_LIM — Limiter la plage de correction

- **Rôle** : limiter, bloc par bloc, de combien la régulation peut s'écarter de la
  position programmée, vers le bas et vers le haut.
- **Syntaxe** :
  ```gcode
  CLC_LIM(limite_basse, limite_haute)   ; seul dans son bloc
  CLC_LIM                               ; retour aux limites des parametres machine
  ```
- **Paramètres** :

  | Paramètre | Signification |
  |---|---|
  | `limite_basse`, `limite_haute` | Écart maximal autour de la position programmée, plafonné par les paramètres machine (MD62505, MD62506) |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 X=IC(0) Y=IC(0) Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X10.000 Y10.000 Z20.000
  N30 G0 X10.000 Y10.000 Z1.000                 ; hauteur de coupe programmee (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc (ou CLC Siemens ci-dessous : a verifier)
  N40 CLC_LIM(0.5, 2)          ; correction limitee autour de Z1 (valeurs d'exemple)
  N50 CLC(1)
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X100.000 Y10.000 Z1.000 F2000          ; tole voilee : la regulation suit dans la limite
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 CLC(0)
  N80 CLC_LIM                  ; limites des parametres machine
  N90 G0 X100.000 Y10.000 Z20.000               ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; monter sur place
  N20 G0 X10.000 Y10.000 Z20.000 B0.000 C0.000
  N30 G0 X10.000 Y10.000 Z1.000 B0.000 C0.000       ; hauteur de coupe programmee (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc (ou CLC Siemens ci-dessous : a verifier)
  N40 CLC_LIM(0.5, 2)          ; correction limitee (valeurs d'exemple)
  N50 CLC(1)
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X100.000 Y10.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 CLC(0)
  N80 CLC_LIM
  N90 G0 X100.000 Y10.000 Z20.000 B20.000 C0.000    ; degager
  N100 G0 X100.000 Y10.000 Z20.000 B0.000 C0.000    ; tete verticale
  ```
- **Où l'insérer** : avant `CLC(1)` ou dans la portion de coupe concernée ; `CLC_LIM`
  sans argument pour revenir aux valeurs des paramètres machine.
- **Pièges** :
  - Les limites se comptent **par rapport à la position programmée** de l'axe : un `Z`
    programmé faux décale toute la plage (§15.6.3).
  - Si les nouvelles limites laissent la position réelle en dehors, la régulation y
    ramène l'axe automatiquement (§15.6.3).
  - Unités et valeurs maximales : celles des paramètres machine MD62505 / MD62506
    (⚠️ réglage constructeur).
- **Disponibilité** : option Siemens (avec `CLC`).
- **Statut** : ✅ instruction / ⚠️ présence et réglages sur la machine.
- **Source** : SIEMENS, *840D sl — Fonctions spéciales*, 01/2015, §15.6.3.

---

### CLC_GAIN — Gain de la régulation

- **Rôle** : multiplier le gain de la régulation par un facteur ; `CLC_GAIN=0` gèle la
  correction sur un passage sans couper la régulation.
- **Syntaxe** :
  ```gcode
  CLC_GAIN=facteur     ; peut partager le bloc avec d'autres instructions
  ```
- **Paramètres** : `facteur` réel, 0 ou plus ; un facteur négatif est pris en valeur
  absolue, sans alarme.
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 X=IC(0) Y=IC(0) Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X10.000 Y10.000 Z20.000
  N30 G0 X10.000 Y10.000 Z1.000                 ; hauteur de coupe programmee (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc (ou CLC Siemens ci-dessous : a verifier)
  N40 CLC(1)
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y10.000 Z1.000 F2000           ; regulation normale
  N60 G1 X70.000 Y10.000 Z1.000 CLC_GAIN=0.0    ; passage sur un trou : correction gelee
  N70 G1 X100.000 Y10.000 Z1.000 CLC_GAIN=1.0   ; regulation normale
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 CLC(0)
  N90 G0 X100.000 Y10.000 Z20.000               ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; monter sur place
  N20 G0 X10.000 Y10.000 Z20.000 B0.000 C0.000
  N30 G0 X10.000 Y10.000 Z1.000 B0.000 C0.000       ; hauteur de coupe programmee (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc (ou CLC Siemens ci-dessous : a verifier)
  N40 CLC(1)
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N50 G1 X50.000 Y10.000 Z1.000 B10.000 C0.000 F2000        ; la tete pivote en coupant
  N60 G1 X70.000 Y10.000 Z1.000 B20.000 C0.000 CLC_GAIN=0.0 ; correction gelee pendant le pivot
  N70 G1 X100.000 Y10.000 Z1.000 B20.000 C0.000 CLC_GAIN=1.0
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 CLC(0)
  N90 G0 X100.000 Y10.000 Z20.000 B20.000 C0.000    ; degager
  N100 G0 X100.000 Y10.000 Z20.000 B0.000 C0.000    ; tete verticale
  ```
- **Où l'insérer** : dans le bloc de la portion concernée (passage sur un trou, une
  zone non découpée) ; remettre `CLC_GAIN=1.0` ensuite.
- **Pièges** :
  - Un facteur **supérieur à 1** peut faire osciller les axes régulés (§15.6.2).
  - `CLC_GAIN=0.0` garde le décalage acquis : le manuel cite le cas de la tôle qu'on
    survole sans la découper (§15.6.2).
  - En 3D, si l'orientation de l'outil change pendant que le gain est à 0, le vecteur de
    décalage tourne avec elle et le point de travail se décale sur la surface (§15.6.2).
    ⚠️ Effet avec `B`/`C` programmés directement à vérifier.
  - Le facteur reste actif après un changement de caractéristique de capteur
    (`CLC_SEL`) (§15.6.2).
- **Disponibilité** : option Siemens (avec `CLC`).
- **Statut** : ✅ instruction / ⚠️ présence et réglages sur la machine.
- **Source** : SIEMENS, *840D sl — Fonctions spéciales*, 01/2015, §15.6.2.
