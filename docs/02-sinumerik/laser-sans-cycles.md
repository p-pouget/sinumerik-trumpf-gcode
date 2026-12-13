# Piloter un laser sans cycles constructeur

[← Langage SINUMERIK](README.md) · Voir aussi : [Actions synchrones](actions-synchrones.md) ·
[Variables système](variables-systeme.md) · [Ce que le programme peut régler (TRUMPF)](../03-trumpf/decoupe/reglages-programme.md)

> ⚠️ **Sécurité** : sur une machine laser TRUMPF, l'allumage, la puissance et le gaz sont
> gérés par les **cycles et l'automate TRUMPF**. Cette page explique les **principes
> Siemens**, pour comprendre ce qui se passe ; elle ne remplace pas les cycles `TC_…`.
> Ne jamais écrire une sortie de la machine sans le plan de câblage du constructeur.
> Extraits **non testés sur machine**.

## Le principe

Le langage SINUMERIK n'a **pas d'instruction « allumer le laser »**. Sur une 840D sl, un
laser se commande par ce que le constructeur a prévu :

- des **fonctions M** (ou H) transmises à l'automate, qui commande la source ;
- des **sorties de la CN** (`$A_OUT` tout-ou-rien, `$A_OUTA` analogique), écrites en
  **action synchrone** pour réagir pendant le mouvement (voir
  [Entrées / sorties](variables-systeme.md)) ;
- une **puissance qui suit la vitesse** : le manuel *Actions synchrones* cite cette
  application pour `SYNFCT` (fiche ci-dessous).

Source : SIEMENS, *SINUMERIK 840D sl / 828D — Actions synchrones* (*Synchronized
Actions*), Function Manual, 01/2015, §3.3.16 et §3.7.3.

---

### FCTDEF / SYNFCT — Valeur calculée selon une autre (puissance selon la vitesse)

- **Rôle** : définir un polynôme (jusqu'au degré 3), puis, en action synchrone, écrire
  dans une variable de sortie le résultat de ce polynôme appliqué à une variable
  d'entrée, par exemple une sortie analogique en fonction de la vitesse réelle.
- **Syntaxe** :
  ```gcode
  FCTDEF(num, limite_basse, limite_haute, a0, a1, a2, a3)   ; dans le programme
  ... DO SYNFCT(num, sortie, entree)                       ; dans une action synchrone
  ```
- **Paramètres** :

  | Élément | Signification |
  |---|---|
  | `num` | Numéro du polynôme |
  | `limite_basse`, `limite_haute` | Bornes du résultat |
  | `a0` … `a3` | Coefficients de `f(x) = a0 + a1·x + a2·x² + a3·x³` ; `a2`, `a3` facultatifs |
  | `sortie` | Variable écrite : `sortie = f(entree)` |
  | `entree` | Variable lue, par exemple `$AC_VACTW` (vitesse réelle) |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; principe : sortie analogique proportionnelle a la vitesse (valeurs d'exemple)
  N10 FCTDEF(1, 0, 10, 0, 0.002)          ; f(v) = 0.002 * v, bornee entre 0 et 10
  N20 ID=1 DO SYNFCT(1, $A_OUTA[1], $AC_VACTW)   ; a chaque cycle, sans condition ; sortie a adapter
  N30 G0 X=IC(0) Y=IC(0) Z20.000                ; monter sur place (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N60 G1 X100.000 Y0.000 Z1.000 F2000           ; la sortie suit la vitesse reelle
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X100.000 Y0.000 Z20.000                ; degagement
  N80 CANCEL(1)
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 FCTDEF(1, 0, 10, 0, 0.002)          ; valeurs d'exemple
  N20 ID=1 DO SYNFCT(1, $A_OUTA[1], $AC_VACTW)   ; a chaque cycle, sans condition ; sortie a adapter
  N30 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; monter sur place
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote : la vitesse varie, la sortie suit
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000     ; degager
  N80 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000      ; tete verticale
  N90 CANCEL(1)
  ```
- **Où l'insérer** : `FCTDEF` dans le programme (pas dans l'action synchrone), avant le
  contour ; l'action synchrone modale (`ID=`) avant la coupe ; `CANCEL` après.
- **Pièges** :
  - `FCTDEF` doit être programmé dans le **programme pièce** (*Actions synchrones*
    01/2015, §3.3.16).
  - Les coefficients et les bornes peuvent aussi être lus et écrits en action synchrone
    (`$AC_FCT0[n]` … `$AC_FCT3[n]`, `$AC_FCTLL[n]`, `$AC_FCTUL[n]`) (§3.3.16).
  - **Sur une machine TRUMPF**, la puissance est gérée par la technologie : écrire une
    sortie analogique au hasard peut commander un organe de la machine. ⚠️ Ne pas le
    faire sans le plan de câblage du constructeur.
  - ⚠️ Sous `TRAORI` ou quand la tête pivote, la vitesse donnée par `$AC_VACTW` n'est
    pas forcément celle de la buse (voir [Variables système](variables-systeme.md)).
- **Disponibilité** : Siemens (actions synchrones).
- **Statut** : ✅ instruction (*Actions synchrones* 01/2015) / ⚠️ usage sur une machine
  TRUMPF.
- **Source** : SIEMENS, *840D sl — Actions synchrones*, Function Manual 01/2015, §3.3.16
  (`FCTDEF`), §3.7.3 (`SYNFCT`).
