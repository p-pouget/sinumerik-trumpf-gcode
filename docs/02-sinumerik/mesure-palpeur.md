# Mesure par palpeur

[← Langage SINUMERIK](README.md) · Voir aussi : [Variables système](variables-systeme.md) ·
[Procédé mesure (TRUMPF)](../03-trumpf/mesure/README.md)

> ⚠️ **Sécurité et matériel** : la mesure demande un **palpeur** (entrée de mesure)
> configuré par le constructeur. Sur une machine laser TRUMPF, la mesure est en général
> pilotée par des cycles TRUMPF : à vérifier. Extraits **non testés sur machine**.

---

### MEAS / MEAW — Mesure par palpeur

- **Rôle** : enregistrer la position des axes au moment où le palpeur se déclenche, pendant un déplacement ; `MEAS` arrête le mouvement au déclenchement, `MEAW` va jusqu'au bout.
- **Syntaxe** :
  ```gcode
  MEAS=entree G1 X… Y… Z…   ; mesure, mouvement arrete au declenchement
  MEAW=entree G1 X… Y… Z…   ; mesure, mouvement jusqu'au point programme
  ```
- **Paramètres** :

| Élément | Signification |
|---|---|
| `entree` | 1 / −1 : front montant / descendant du palpeur 1 ; 2 / −2 : palpeur 2 |
| `$AA_MW[axe]` | Résultat dans le repère pièce |
| `$AA_MM[axe]` | Résultat dans le repère machine |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X-20.000 Y10.000 Z20.000               ; a cote du bord a mesurer
  N30 G0 X-20.000 Y10.000 Z-1.000               ; a cote de la tole, 1 mm SOUS le dessus (valeur d'exemple)
  N40 MEAS=1 G1 X20.000 Y10.000 Z-1.000 F500    ; vers le bord, arret au contact
  N50 STOPRE                   ; obligatoire avant de lire le resultat
  N60 R1=$AA_MW[X]             ; position du bord (repere piece)
  N70 G0 Z20.000                ; degager sur place
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 Z20.000    ; monter sur place
  N20 G0 X-20.000 Y10.000 Z20.000 B0.000 C0.000
  N30 G0 X-20.000 Y10.000 Z-1.000 B0.000 C0.000
  N40 MEAS=1 G1 X20.000 Y10.000 Z-1.000 B10.000 C0.000 F500   ; mesure, la tete pivote (a confirmer)
  N50 STOPRE
  N60 R1=$AA_MW[X] R2=$AA_MW[B]   ; positions au declenchement
  N70 G0 Z20.000    ; degager sur place
  ```
- **Où l'insérer** : avant la découpe, pour repérer un bord ou une origine ; le résultat sert ensuite à décaler le programme (voir [Origines et frames](origines-frames.md)).
- **Pièges** :
  - **Mesurer sous le dessus de la tôle**, en descendant à côté : au-dessus, le palpeur ne
    rencontrerait jamais le bord.
  - `MEAS` et `MEAW` sont **non modaux** et se programment avec un mouvement (*Notions complémentaires*, §4.7).
  - La lecture de `$AA_MW`/`$AA_MM` **ne provoque pas** d'arrêt du prétraitement : programmer `STOPRE` avant, sinon la valeur lue est fausse (§4.7).
  - **Contrôler que le palpeur a touché** : `$AC_MEA[1]` vaut `FALSE` s'il ne s'est rien
    passé (§4.7). La valeur lue n'a alors aucun sens.
  - Les positions de **tous** les axes du bloc sont enregistrées ; avec un axe de transformation, celles de tous les axes de la transformation (§4.7).
  - Deux palpeurs au plus, selon la configuration (§4.7). ⚠️ Palpeur disponible sur la machine laser : à vérifier.
  - La mesure axiale (`MEASA`, `MEAWA`, `MEAC`) est une option à part (§4.8).
- **Disponibilité** : Siemens standard (palpeur configuré par le constructeur).
- **Statut** : ✅ / ⚠️ palpeur et cycles de mesure TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §4.7.

---

### MEAFRAME — Frame calculé à partir de trois points mesurés

- **Rôle** : calculer le décalage et la rotation d'une pièce mal posée à partir de
  trois points dont on connaît la position théorique et la position mesurée.
- **Syntaxe** :
  ```gcode
  <frame>=MEAFRAME(<points_ideaux>,<points_mesures>,<qualite>)
  ```
- **Paramètres** :

  | Élément | Signification (*Notions complémentaires* §5.6) |
  |---|---|
  | `<points_ideaux>` | Tableau `REAL[3,3]` : coordonnées `X Y Z` des trois points théoriques |
  | `<points_mesures>` | Tableau `REAL[3,3]` : coordonnées mesurées des mêmes points |
  | `<qualite>` | Variable `REAL` en retour : `-1` points théoriques presque alignés, `-2` points mesurés presque alignés, `-4` autre échec (frame neutre dans ces trois cas) ; sinon somme des écarts entre le triangle mesuré et le triangle théorique |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  DEF REAL P_IDEAL[3,3]=SET(0,0,0, 100,0,0, 0,50,0)          ; points theoriques (exemple)
  DEF REAL P_MESURE[3,3]=SET(0.4,0.2,0, 100.3,1.1,0, -0.5,50.2,0)   ; mesures (valeurs d'exemple)
  DEF REAL QUALITE=0
  DEF FRAME CORR
  N5 G0 Z20.000                                 ; monter AVANT d'activer la correction (valeur d'exemple)
  N10 CORR=MEAFRAME(P_IDEAL,P_MESURE,QUALITE)
  N20 IF (QUALITE < 0) OR (QUALITE > 3)         ; limite d'exemple : 3 mm d'ecart
  N30   SETAL(65000)                            ; mesure inutilisable : pas de decoupe
  N40 ELSE
  N50   $P_IFRAME=$P_IFRAME:CORR                ; correction ajoutee a l'origine active (G54)
  N80 G0 X10.000 Y10.000 Z20.000
  N90 G0 X10.000 Y10.000 Z1.000                 ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N100 G1 X90.000 Y10.000 Z1.000 F2000          ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N110 G0 X90.000 Y10.000 Z20.000               ; degager
  ENDIF
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  DEF REAL P_IDEAL[3,3]=SET(0,0,0, 100,0,0, 0,50,20)         ; points theoriques (exemple)
  DEF REAL P_MESURE[3,3]=SET(0.4,0.2,0.1, 100.3,1.1,0.3, -0.5,50.2,20.2)   ; mesures d'exemple
  DEF REAL QUALITE=0
  DEF FRAME CORR
  N5 G0 Z20.000                                 ; monter AVANT d'activer la correction (valeur d'exemple)
  N10 CORR=MEAFRAME(P_IDEAL,P_MESURE,QUALITE)
  N20 IF (QUALITE < 0) OR (QUALITE > 3)
  N30   SETAL(65000)                            ; mesure inutilisable : pas de decoupe
  N40 ELSE
  N50   $P_IFRAME=$P_IFRAME:CORR                ; correction ajoutee a l'origine active (G54)
  N80 G0 X10.000 Y10.000 Z20.000 B0.000 C0.000
  N90 G0 X10.000 Y10.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N100 G1 X90.000 Y10.000 Z1.000 B20.000 C0.000 F1500   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N110 G0 X90.000 Y10.000 Z20.000 B20.000 C0.000   ; degager, angles repetes
  N120 G0 X90.000 Y10.000 Z20.000 B0.000 C0.000    ; tete verticale
  ENDIF
  ```
- **Où l'insérer** : après la mesure des trois points (palpeur ou cycle de mesure),
  avant le premier contour ; les `DEF` en tête de programme :
  ```gcode
  DEF REAL P_IDEAL[3,3], P_MESURE[3,3], QUALITE
  DEF FRAME CORR
  ; ... mesure des trois points : remplit P_MESURE (voir MEAS) ...
  N5 G0 Z20.000                 ; monter AVANT d'activer la correction (valeur d'exemple)
  N10 CORR=MEAFRAME(P_IDEAL,P_MESURE,QUALITE)
  N20 IF (QUALITE < 0) OR (QUALITE > 3)         ; limite d'exemple : 3 mm d'ecart
  N30   SETAL(65000)                            ; mesure inutilisable : pas de decoupe
  N40 ELSE
  N50   $P_IFRAME=$P_IFRAME:CORR                ; correction ajoutee a l'origine active (G54)
  N60 G0 X10.000 Y10.000 Z20.000
  N70 G0 X10.000 Y10.000 Z1.000                 ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N80 G1 X90.000 Y10.000 Z1.000 F2000           ; avance : technologie TRUMPF, F d'exemple
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X90.000 Y10.000 Z20.000
  ENDIF
  N100 M30
  ```
- **Pièges** :
  - **Toujours tester `<qualite>`** : en cas d'échec, `MEAFRAME` renvoie un frame neutre,
    et le programme découperait sans correction. Le manuel limite aussi les angles de
    rotation du frame avant de l'activer.
  - Les trois points ne doivent pas être alignés (valeurs `-1` / `-2`).
  - **Il faut mesurer trois points précis de la pièce** (centres de trous, coins). Un palpeur
    qui vient toucher un **bord droit** à une cote fixe ne touche pas toujours le même point
    de la tôle : le décalage calculé serait faux. Pour des bords, calculer les droites et
    leur croisement : [exemple 28](../../exemples/28-mesure-palpeur/).
  - `MEAFRAME` calcule seulement : c'est l'affectation à `$P_IFRAME` qui active la
    correction. Écrire `$P_IFRAME=$P_IFRAME:CORR` : `$P_IFRAME=CORR` **remplacerait**
    l'origine active (`G54`) au lieu de s'y ajouter (opérateur `:`, §5.6 et §5.2). Le manuel montre aussi l'enchaînement avec `ADDFRAME`.
  - ⚠️ En 3D, un frame tourné agit sur `X Y Z` ; son effet sur les angles `B`/`C`
    programmés directement (sans transformation) est à vérifier.
  - ⚠️ Palpeur ou capteur de mesure sur la machine TRUMPF : à vérifier.
- **Disponibilité** : Siemens standard (la mesure des points demande un palpeur ou un
  capteur).
- **Statut** : ✅ / ⚠️ moyen de mesure et effet sur `B`/`C`.
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, §5.6.
