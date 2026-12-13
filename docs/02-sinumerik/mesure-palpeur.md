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
  N10 G0 X=IC(0) Y=IC(0) Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X-20.000 Y10.000 Z20.000               ; a cote du bord a mesurer
  N30 G0 X-20.000 Y10.000 Z1.000                ; hauteur de mesure (valeur d'exemple)
  N40 MEAS=1 G1 X20.000 Y10.000 Z1.000 F500    ; vers le bord, arret au contact
  N50 STOPRE                   ; obligatoire avant de lire le resultat
  N60 R1=$AA_MW[X]             ; position du bord (repere piece)
  N70 G0 X=IC(0) Y=IC(0) Z20.000                ; degager sur place
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; monter sur place
  N20 G0 X-20.000 Y10.000 Z20.000 B0.000 C0.000
  N30 G0 X-20.000 Y10.000 Z1.000 B0.000 C0.000
  N40 MEAS=1 G1 X20.000 Y10.000 Z1.000 B10.000 C0.000 F500   ; mesure, la tete pivote (a confirmer)
  N50 STOPRE
  N60 R1=$AA_MW[X] R2=$AA_MW[B]   ; positions au declenchement
  N70 G0 X=IC(0) Y=IC(0) Z20.000 B=IC(0) C=IC(0)    ; degager sur place
  ```
- **Où l'insérer** : avant la découpe, pour repérer un bord ou une origine ; le résultat sert ensuite à décaler le programme (voir [Origines et frames](origines-frames.md)).
- **Pièges** :
  - `MEAS` et `MEAW` sont **non modaux** et se programment avec un mouvement (*Notions complémentaires*, §4.7).
  - La lecture de `$AA_MW`/`$AA_MM` **ne provoque pas** d'arrêt du prétraitement : programmer `STOPRE` avant, sinon la valeur lue est fausse (§4.7).
  - Les positions de **tous** les axes du bloc sont enregistrées ; avec un axe de transformation, celles de tous les axes de la transformation (§4.7).
  - Deux palpeurs au plus, selon la configuration (§4.7). ⚠️ Palpeur disponible sur la machine laser : à vérifier.
  - La mesure axiale (`MEASA`, `MEAWA`, `MEAC`) est une option à part (§4.8).
- **Disponibilité** : Siemens standard (palpeur configuré par le constructeur).
- **Statut** : ✅ / ⚠️ palpeur et cycles de mesure TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §4.7.
