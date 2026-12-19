# Interruptions (SETINT)

[← Actions synchrones](actions-synchrones.md) · Suivant : [Orientation de la tête →](orientation-tete.md)

> ⚠️ **Sécurité** : une routine d'interruption s'exécute **à l'improviste**, au milieu
> du programme. Sur une machine TRUMPF, les entrées d'interruption peuvent être
> utilisées par le constructeur. **Ne rien configurer sans vérification.**

---

### SETINT — Associer une entrée à une routine

- **Rôle** : déclarer qu'un **front sur une entrée rapide** de la CN interrompt le
  programme et lance un sous-programme (routine d'interruption, ou ASUP).
- **Syntaxe** :
  ```gcode
  SETINT(n) PRIO=p NOM_ROUTINE [BLSYNC] [LIFTFAST]
  ```
- **Paramètres** :

  | Paramètre | Signification |
  |---|---|
  | `n` | Numéro de l'entrée d'interruption |
  | `PRIO=` | Priorité (1 = la plus haute) si plusieurs interruptions |
  | `NOM_ROUTINE` | Sous-programme à exécuter |
  | `BLSYNC` | Attendre la fin du bloc en cours avant d'interrompre |
  | `LIFTFAST` | Dégagement rapide de l'outil avant la routine (voir `ALF`) |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N05 SETINT(3) PRIO=1 ARRET_PROPRE    ; entree 3 -> routine ARRET_PROPRE.SPF
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000   ; degagement
  N900 CLRINT(3)              ; supprime l'association
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N05 SETINT(3) PRIO=1 ARRET_PROPRE    ; entree 3 -> routine ARRET_PROPRE.SPF
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant : interruption possible ici
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N55 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  N900 CLRINT(3)              ; supprime l'association
  ```
- **Où l'insérer** : en début de programme. Supprimer l'association en fin de
  programme.
- **Pièges** :
  - La routine doit sauvegarder et restaurer ce qu'elle modifie. Le retour au contour
    se fait avec `REPOSA` / `REPOSL`, ou par une fin de programme.
  - ⚠️ Le nombre d'entrées disponibles et leur câblage sont propres à la machine.
  - ⚠️ En 3D, la routine démarre avec la tête **inclinée** près de la pièce : tout
    dégagement doit en tenir compte (dégager le long de l'outil, voir `TOFRAME` dans
    [Frames 3D](frames-3d.md)).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ syntaxe / ⚠️ usage sur la machine TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.14 (`SETINT` §1.14.3, `DISABLE`/`ENABLE` §1.14.4, `CLRINT` §1.14.5, `LIFTFAST`/`ALF` §1.14.6).

---

### ENABLE / DISABLE / CLRINT

- **Rôle** : `DISABLE(n)` neutralise l'interruption `n` temporairement, `ENABLE(n)`
  la réactive, `CLRINT(n)` supprime l'association.
- **Syntaxe** : `ENABLE(3)`, `DISABLE(3)`, `CLRINT(3)`
- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000   ; hauteur de securite (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N35 DISABLE(3)              ; pas d'interruption pendant cette coupe
  N40 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000   ; degagement
  N60 ENABLE(3)               ; interruption de nouveau possible
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N5 G0 Z20.000   ; monter sur place AVANT tout autre mouvement
  N10 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000   ; au-dessus du depart, tete verticale (valeurs d'exemple)
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N35 DISABLE(3)              ; pas d'interruption pendant le pivot
  N40 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant (B change)
  ; extinction laser : cycle TC_, selon doc Trumpf
  N50 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000   ; degagement
  N55 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000   ; tete verticale
  N60 ENABLE(3)               ; interruption de nouveau possible
  ```
- **Où l'insérer** : autour d'une phase qui ne doit pas être interrompue.
- **Pièges** :
  - oublier de réactiver l'interruption.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.14 (`SETINT` §1.14.3, `DISABLE`/`ENABLE` §1.14.4, `CLRINT` §1.14.5, `LIFTFAST`/`ALF` §1.14.6).

---

### Retour au contour : REPOSA, REPOSL…

- **Rôle** : depuis la routine d'interruption, revenir sur le contour interrompu. On choisit
  séparément **comment** on revient (`REPOSA`, `REPOSL`…) et **à quel point** (`RMIBL`…).
- **Syntaxe** :
  ```gcode
  REPOSA RMIBL                ; tous les axes, en ligne droite, au point d'interruption
  REPOSL RMIBL                ; en ligne droite ; autres axes : a ecrire dans le bloc
  ```
- **Paramètres** (§10.9) :

  | Élément | Effet |
  |---|---|
  | `REPOSA` | Retour en ligne droite, **tous les axes** |
  | `REPOSL` | Retour en ligne droite ; les axes à déplacer se précisent dans le bloc |
  | `REPOSQ` / `REPOSH` (`REPOSQA` / `REPOSHA` : tous les axes) | Retour en quart / demi-cercle, avec `DISR=` |
  | `RMIBL` | Vers le point d'interruption (`DISPR=` : à cette distance avant) |
  | `RMBBL` / `RMEBL` | Vers le début / la fin du bloc interrompu |
  | `RMNBL` | Vers le point du contour le plus proche |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  ; ARRET_PROPRE.SPF - routine d'interruption (principe)
  PROC ARRET_PROPRE SAVE
  ; extinction laser : cycle TC_, selon doc Trumpf
  N10 G0 Z=IC(20)   ; degager (valeur d'exemple)
  N20 MSG("Controle - Depart cycle pour reprendre")
  N30 M0
  ; >>> TRUMPF : reprise du laser (percage, technologie), selon doc
  N40 REPOSA RMIBL            ; retour au point d'interruption, tous les axes
  ; programme principal : SETINT(3) PRIO=1 ARRET_PROPRE, puis
  N50 G1 X100.000 Y=IC(0) Z=IC(0) F2000   ; coupe a la hauteur de coupe (Z pilote avant)
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  ; ARRET_PROPRE_3D.SPF - routine d'interruption (principe)
  PROC ARRET_PROPRE_3D SAVE
  ; extinction laser : cycle TC_, selon doc Trumpf
  N10 G0 Z=IC(20)   ; degager de 20 mm, tete encore inclinee
  N20 MSG("Controle - la tete reprend son inclinaison au retour")
  N30 M0
  ; >>> TRUMPF : reprise du laser (percage, technologie), selon doc
  N40 REPOSA RMIBL            ; tous les axes, B et C compris, au point d'interruption
  ; programme principal : SETINT(3) PRIO=1 ARRET_PROPRE_3D, puis
  N50 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant
  ```
- **Où l'insérer** : à la fin de la routine d'interruption appelée par `SETINT`, après le contrôle de
  l'opérateur. Jamais dans le programme principal.
- **Pièges** :
  - ⚠️ sur un laser, revenir sur le contour exige de **rallumer le laser
  proprement** (perçage, technologie). C'est le travail des cycles TRUMPF : ne pas
  improviser.
  - En 3D, utiliser `REPOSA` : `REPOSL` seul ne ramène pas `B` et `C` (§10.9).
    ⚠️ Trajectoire réelle de la buse pendant ce retour : à contrôler en simulation.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ reprise de la coupe laser.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §10.9.

---

### SETINT … LIFTFAST — Retrait rapide du contour

- **Rôle** : quand une entrée d'interruption bascule, dégager l'outil du contour par un retrait rapide, puis exécuter la routine (ou s'arrêter avec une alarme s'il n'y en a pas).
- **Syntaxe** :
  ```gcode
  SETINT(n) PRIO=p LIFTFAST            ; retrait rapide, puis arret avec alarme
  SETINT(n) PRIO=p NOM_ROUTINE LIFTFAST   ; retrait rapide, puis routine
  ALF=…                                ; sens du retrait (dans un bloc de mouvement)
  ```
- **Paramètres** :

| Élément | Signification |
|---|---|
| `n` | Entrée d'interruption (1 à 8) |
| `PRIO=` | Priorité (1 à 128, 1 = la plus haute) |
| `LIFTFAST` | Retrait rapide avant la routine |
| `ALF=` | Sens programmable du retrait (codes : *Notions complémentaires*, §1.14.7) |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 SETINT(3) PRIO=1 ARRET_PROPRE LIFTFAST   ; entree 3 : retrait rapide puis routine
  N30 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N60 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000                ; degagement
  N90 CLRINT(3)
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 SETINT(3) PRIO=1 ARRET_PROPRE LIFTFAST   ; entree 3 : retrait rapide puis routine
  N30 G0 Z20.000    ; monter sur place
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000     ; degager
  N85 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000      ; tete verticale
  N90 CLRINT(3)
  ```
- **Où l'insérer** : en début de programme, avec les autres associations d'interruption.
- **Pièges** :
  - Sans routine, la machine s'arrête après le retrait et affiche une alarme (*Notions complémentaires*, §1.14.6).
  - Avec un frame de **symétrie** actif, la gauche et la droite du sens de retrait peuvent être inversées selon un paramètre machine (MD21202) (§1.14.6).
  - ⚠️ En 3D, sens du retrait quand la tête est inclinée et entrées disponibles sur la machine : à vérifier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ entrées et sens du retrait sur la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.14.6, §1.14.7.

---

### POLF / POLFMASK — Arrêt et retrait étendus (ESR)

- **Rôle** : préparer un **retrait** des axes vers une position donnée, déclenché par la CN en cas de défaut (fonction *ESR*, option).
- **Syntaxe** :
  ```gcode
  POLF(axe)=position          ; position de retrait de l'axe (modal)
  POLFMASK(axe1, axe2, …)     ; axes concernes par le retrait
  $AC_ESR_TRIGGER=1           ; declenchement (en action synchrone)
  ```
- **Paramètres** :

| Élément | Signification |
|---|---|
| `POLF(axe)=` | Position de retrait de l'axe |
| `POLFMASK(…)` | Axes autorisés à se retirer |
| `POLFMLIN(…)` | Retrait linéaire coordonné des axes cités |
| `$AC_ESR_TRIGGER` | Variable qui déclenche le retrait |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 POLF(Z)=50               ; retrait de Z a 50 (valeur d'exemple)
  N20 POLFMASK(Z)              ; Z autorise a se retirer
  N30 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N40 G0 X0.000 Y0.000 Z20.000
  N50 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  ; avance : technologie TRUMPF, F d'exemple
  N60 G1 X100.000 Y0.000 Z1.000 F2000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000                ; degagement
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 POLF(Z)=50               ; retrait de Z a 50 (valeur d'exemple)
  N20 POLFMASK(Z)              ; seul Z se retire, la tete garde son inclinaison
  N30 G0 Z20.000    ; monter sur place
  N40 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N50 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000         ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N60 G1 X100.000 Y0.000 Z1.000 B20.000 C0.000 F2000   ; la tete pivote en coupant
  ; extinction laser : cycle TC_, selon doc Trumpf
  N80 G0 X100.000 Y0.000 Z20.000 B20.000 C0.000     ; degager
  N85 G0 X100.000 Y0.000 Z20.000 B0.000 C0.000      ; tete verticale
  ```
- **Où l'insérer** : en début de programme ; le déclenchement est en général prévu par le constructeur.
- **Pièges** :
  - Fonction **ESR** sous option, avec des conditions de départ à remplir (*Notions complémentaires*, §16.11).
  - Le retrait utilise le retrait rapide (`LIFTFAST`) configuré pour les axes du canal (§16.11.1.1).
  - ⚠️ Présence de l'ESR et réglage par TRUMPF : à vérifier ; ne pas modifier un retrait réglé par le constructeur.
- **Disponibilité** : Option Siemens (ESR).
- **Statut** : ✅ instruction / ⚠️ présence et réglage sur la machine.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §16.11, §16.11.1.1.

---

### DELAYFSTON / DELAYFSTOF — Portion protégée des arrêts « doux »

- **Rôle** : définir une portion de programme où les arrêts « doux » (arrêt programme,
  bloc à bloc…) sont reportés à la fin de la portion, pour la parcourir sans baisse de
  vitesse.
- **Syntaxe** :
  ```gcode
  DELAYFSTON      ; debut de la portion (ligne seule)
  ...
  DELAYFSTOF      ; fin de la portion (ligne seule)
  ```
- **Paramètres** :

  | Type d'arrêt (*Notions complémentaires* §10.7) | Réaction dans la portion |
  |---|---|
  | « Dur » : RESET, alarme d'arrêt | Immédiate, même dans la portion |
  | « Doux » : arrêt programme, bloc à bloc, interruption, ESR… | Reportée après la fin de la portion |
  | Instructions interdites dans la portion (`M0`, `M1`, `WAITM`…) | Alarme 16954 : programme interrompu |

- **Exemple 2D** (tôle à plat) :
  ```gcode
  N10 G0 Z20.000                ; monter sur place (valeur d'exemple)
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000                   ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 DELAYFSTON                                ; petit detail a couper sans s'arreter
  N50 G1 X5.000 Y0.000 Z1.000 F2000             ; avance : technologie TRUMPF, F d'exemple
  N60 G1 X5.000 Y2.000 Z1.000
  N70 G1 X8.000 Y2.000 Z1.000
  N80 DELAYFSTOF                                ; un arret doux agit a partir d'ici
  N90 G1 X50.000 Y0.000 Z1.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N100 G0 X50.000 Y0.000 Z20.000                ; degager
  ```
- **Exemple 3D** (la tête pivote en coupant) :
  ```gcode
  N10 G0 Z20.000   ; monter sur place
  N20 G0 X0.000 Y0.000 Z20.000 B0.000 C0.000
  N30 G0 X0.000 Y0.000 Z1.000 B0.000 C0.000     ; hauteur de coupe (valeur d'exemple)
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 DELAYFSTON                                ; passage ou la tete pivote vite
  N50 G1 X5.000 Y0.000 Z1.000 B10.000 C0.000 F1500   ; la tete pivote en coupant
  N60 G1 X8.000 Y2.000 Z1.000 B20.000 C30.000
  N70 DELAYFSTOF
  N80 G1 X50.000 Y2.000 Z1.000 B20.000 C30.000
  ; extinction laser : cycle TC_, selon doc Trumpf
  N90 G0 X50.000 Y2.000 Z20.000 B20.000 C30.000 ; degager, angles repetes
  N100 G0 X50.000 Y2.000 Z20.000 B0.000 C0.000  ; tete verticale
  ```
- **Où l'insérer** : autour d'une portion **courte**, chaque instruction sur sa ligne :
  ```gcode
  N10 G0 Z20.000                ; valeur d'exemple
  N20 G0 X0.000 Y0.000 Z20.000
  N30 G0 X0.000 Y0.000 Z1.000                   ; valeur d'exemple
  ; >>> TRUMPF : regulation de hauteur, selon doc
  ; allumage laser : cycle TC_, parametres selon doc Trumpf
  N40 DELAYFSTON
  N50 G1 X5.000 Y2.000 Z1.000 F2000             ; avance : technologie TRUMPF, F d'exemple
  N60 DELAYFSTOF
  ; extinction laser : cycle TC_, selon doc Trumpf
  N70 G0 X5.000 Y2.000 Z20.000
  N80 M30
  ```
- **Pièges** :
  - **Garder la portion très courte** : l'opérateur qui appuie sur « Arrêt » ne voit la
    machine s'arrêter qu'à la fin. Seuls RESET et les alarmes d'arrêt agissent tout de
    suite.
  - ⚠️ L'**ESR** (arrêt et retrait étendus) fait partie des arrêts reportés : dans la
    portion, le retrait d'urgence attendrait la fin. À ne pas utiliser sans connaître le
    réglage de la machine.
  - Pas de `M0`, `M1`, `WAITM`… dans la portion : alarme et arrêt du programme.
  - Les deux instructions ne s'écrivent que dans le programme, pas dans une action
    synchrone. Une portion ouverte dans un sous-programme se ferme au même niveau.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ interaction avec l'ESR et les fonctions TRUMPF.
- **Source** : SIEMENS, *840D sl — Notions complémentaires* 03/2013, §10.7.
