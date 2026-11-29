# Structures de contrôle

[← Variables](variables.md) · Suivant : [Sous-programmes →](sous-programmes.md)

> ⚠️ **Sécurité** : une boucle mal écrite peut répéter une découpe à l'infini, ou au
> mauvais endroit. Extraits **non testés sur machine**. Simulation obligatoire.

Les structures de contrôle sont interprétées **pendant le prétraitement** des blocs,
et non en temps réel. Pour réagir en temps réel, voir les
[Actions synchrones](actions-synchrones.md).

---

### IF … ELSE … ENDIF

- **Rôle** : exécuter des blocs selon une condition.
- **Syntaxe** :
  ```gcode
  IF condition
    ...
  ELSE
    ...
  ENDIF
  ```
- **Paramètres** : une expression booléenne (`R1>0`, `NB==3 AND OK`…).
- **Exemple** :
  ```gcode
  IF NB_PIECES >= 10
    MSG("Lot termine")
    M0
  ENDIF
  ```
- **Où l'insérer** : autour des blocs optionnels (une variante de pièce, une option de log).
- **Pièges** : `ELSE` est facultatif. Chaque `IF` doit avoir son `ENDIF`.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.12 (appelées *check structures*) : `IF` §1.12.1, `LOOP` §1.12.2, `FOR` §1.12.3, `WHILE` §1.12.4, `REPEAT` §1.12.5.

---

### FOR … ENDFOR

- **Rôle** : répéter un nombre de fois connu.
- **Syntaxe** :
  ```gcode
  FOR variable = debut TO fin
    ...
  ENDFOR
  ```
- **Paramètres** : la variable de comptage, en principe une `INT` déclarée, avec une
  valeur de début et une valeur de fin. Le pas vaut 1.
- **Exemple** :
  ```gcode
  DEF INT NUM
  FOR NUM = 0 TO 4
    G0 X=10+NUM*20 Y10
    ; percage / petit contour (cycles TC_)
  ENDFOR
  ```
- **Où l'insérer** : pour une rangée de trous ou de pièces identiques (voir
  [exemple 02](../../exemples/02-grille-trous-parametree/)).
- **Pièges** :
  - **La valeur de départ doit être inférieure à la valeur finale**
    (*Notions complémentaires*, §1.12.3) : `FOR NUM = 0 TO 0` n'est pas valable.
    Prévoir le cas d'une seule itération (voir l'[exemple 02](../../exemples/02-grille-trous-parametree/)).
  - Pas de pas négatif ou différent de 1. Calculer la position à partir du compteur.
  - Le compteur peut être `INT` ou `REAL` (un paramètre R, par exemple). Un `REAL`
    est arrondi à l'entier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : idem.

---

### WHILE … ENDWHILE

- **Rôle** : répéter **tant qu'une condition est vraie**. La condition est testée
  avant chaque passage.
- **Syntaxe** :
  ```gcode
  WHILE condition
    ...
  ENDWHILE
  ```
- **Exemple** :
  ```gcode
  WHILE R10 < 100
    R10 = R10 + 25
  ENDWHILE
  ```
- **Où l'insérer** : quand le nombre de répétitions dépend d'un calcul.
- **Pièges** : **boucle infinie** si la condition ne devient jamais fausse.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : idem.

---

### REPEAT … UNTIL

- **Rôle** : répéter **jusqu'à** ce qu'une condition soit vraie. Le corps est
  exécuté **au moins une fois**.
- **Syntaxe** :
  ```gcode
  REPEAT
    ...
  UNTIL condition
  ```
- **Exemple** :
  ```gcode
  REPEAT
    R10 = R10 + 1
  UNTIL R10 >= 5
  ```
- **Pièges** : même risque de boucle infinie que `WHILE`.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : idem.

---

### LOOP … ENDLOOP

- **Rôle** : boucle **sans fin**. On en sort par un saut (`GOTOF`) ou par la fin du
  programme.
- **Syntaxe** :
  ```gcode
  LOOP
    ...
  ENDLOOP
  ```
- **Exemple** :
  ```gcode
  LOOP
    IF $A_IN[1] == 1 GOTOF FIN      ; entree configuree par la machine (exemple)
  ENDLOOP
  FIN:
  ```
- **Pièges** : à n'utiliser qu'avec une sortie claire. ⚠️ La lecture d'une entrée
  (`$A_IN`) provoque un arrêt du prétraitement (voir
  [Variables système](variables-systeme.md)).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : idem.

---

### CASE … OF … DEFAULT

- **Rôle** : sauter vers une étiquette selon la valeur d'une expression.
- **Syntaxe** :
  ```gcode
  CASE (expression) OF valeur1 GOTOF ETIQ1 valeur2 GOTOF ETIQ2 DEFAULT GOTOF ETIQ3
  ```
- **Exemple** :
  ```gcode
  CASE (R1) OF 1 GOTOF PIECE_A 2 GOTOF PIECE_B DEFAULT GOTOF ERREUR
  PIECE_A:
    CONTOUR_A
    GOTOF FIN
  PIECE_B:
    CONTOUR_B
    GOTOF FIN
  ERREUR:
    MSG("Variante inconnue")
    M0
  FIN:
  ```
- **Où l'insérer** : pour choisir une variante de pièce selon un paramètre.
- **Pièges** : le `CASE` saute, mais ne revient pas. Chaque branche doit se terminer
  par un saut vers la suite.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.10.3 (`CASE`).

---

### GOTOF / GOTOB / GOTO / GOTOC — Sauts

- **Rôle** : sauter vers une étiquette (ou un numéro de bloc). `GOTOF` cherche **en
  avant**, `GOTOB` **en arrière**, `GOTO` dans les deux sens, `GOTOC` comme `GOTO`
  mais **sans alarme** si la cible n'existe pas.
- **Syntaxe** :
  ```gcode
  GOTOF ETIQUETTE
  IF condition GOTOB ETIQUETTE      ; saut conditionnel
  ETIQUETTE:                          ; definition de l'etiquette
  ```
- **Exemple** :
  ```gcode
  R1 = 0
  DEBUT:
    R1 = R1 + 1
  IF R1 < 3 GOTOB DEBUT
  ```
- **Où l'insérer** : de préférence remplacé par `IF`/`FOR`/`WHILE`, plus lisibles.
  Les sauts restent utiles pour sortir d'une boucle ou traiter une erreur.
- **Pièges** :
  - `GOTOC` masque les erreurs de nom d'étiquette : à éviter.
  - On ne peut pas sauter **dans** une structure de contrôle depuis l'extérieur.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.10.2 (`GOTOB`, `GOTOF`, `GOTO`, `GOTOC`).

---

## Règles communes

- **Profondeur d'imbrication** : 16 structures au plus par niveau de sous-programme
  (*Notions complémentaires*, §1.12).
- **Pas d'étiquette** dans un bloc qui contient `IF`, `FOR`, `ENDIF`…, et ces blocs ne
  peuvent pas être sautés avec `/` (§1.12).
- ⚠️ **Sauts hors d'une structure** : le manuel déconseille de mélanger structures de
  contrôle et sauts (§1.12), sans dire clairement si un `GOTOF` peut sortir d'un `IF`.
  Les exemples du dépôt l'évitent.
- Une structure doit commencer et finir **dans le même programme**.
- Les structures de contrôle ralentissent le traitement des blocs quand elles se
  trouvent au milieu d'un contour à grande vitesse. Préparer les calculs avant.
