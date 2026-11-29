# Chaînes de caractères et fichiers

[← Sous-programmes](sous-programmes.md) · Suivant : [Variables système →](variables-systeme.md)

Ces fonctions permettent de **construire des textes** (messages, lignes de log) et de
**lire ou écrire des fichiers** dans la mémoire de la CN. Elles sont à la base du
[log de fin de pièce](../../exemples/03-log-fin-de-piece/).

> ⚠️ **Mémoire CN** : un fichier qui grossit sans limite remplit la mémoire de la
> commande. Prévoir une rotation ou un effacement (`DELETE`), et surveiller la taille.

---

### << — Concaténation

- **Rôle** : assembler des chaînes et des valeurs. Les nombres sont convertis
  automatiquement en texte.
- **Syntaxe** :
  ```gcode
  chaine = "texte" << variable << "texte"
  ```
- **Exemple** :
  ```gcode
  DEF STRING[80] TXT
  N10 TXT = "Piece n " << NB_PIECES << " terminee"
  N20 MSG(TXT)
  ```
- **Où l'insérer** : partout où l'on construit un message ou une ligne de fichier.
- **Pièges** :
  - Le résultat est tronqué ou provoque une alarme s'il dépasse la taille déclarée
    de la `STRING`.
  - Le format des réels convertis (nombre de décimales) n'est pas maîtrisé. Utiliser
    `SPRINT` pour un format précis.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.9.3 (`<<`).

---

### SPRINT — Chaîne formatée

- **Rôle** : produire une chaîne selon un **format**, comme le `printf` du langage C.
- **Syntaxe** :
  ```gcode
  chaine = SPRINT("format", valeur1, valeur2, ...)
  ```
- **Paramètres** :

  | Code | Rendu |
  |---|---|
  | `%D` | entier |
  | `%F`, `%.3F` | réel (ici avec 3 décimales) |
  | `%S` | chaîne |

  Autres codes : `%B` (booléen), `%C` (caractère), `%E` (exponentiel), `%G`, `%X`,
  `%P`. Une largeur `%<m>D` complète avec des **espaces** : il n'y a **pas de zéros
  de remplissage**. Résultat limité à 400 octets (*Notions complémentaires*, §1.9.9).
- **Exemple** :
  ```gcode
  N10 TXT = SPRINT("%D;%.1F", NB_PIECES, $AC_ACT_PROG_NET_TIME)
  ```
- **Où l'insérer** : avant un `WRITE` ou un `MSG`.
- **Pièges** : le nombre et le type des valeurs doivent correspondre aux codes du format.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.9.9 (`SPRINT`).

---

### SUBSTR et autres fonctions de chaîne

- **Rôle** : manipuler des chaînes.
- **Syntaxe et paramètres** :

  | Fonction | Rôle |
  |---|---|
  | `SUBSTR(chaine, debut, longueur)` | Extraire une sous-chaîne. **Le premier caractère a l'indice 0.** |
  | `STRLEN(chaine)` | Longueur |
  | `INDEX(chaine, car)` / `RINDEX(…)` | Position d'un caractère (première / dernière occurrence) |
  | `TOUPPER(…)` / `TOLOWER(…)` | Majuscules / minuscules |
  | `NUMBER(chaine)` / `ISNUMBER(chaine)` | Conversion en nombre / test |

- **Exemple** :
  ```gcode
  DEF STRING[20] REF = "PIECE_A42"
  N10 R1 = NUMBER(SUBSTR(REF, 7, 2))     ; R1 = 42
  ```
- **Pièges** : indice à partir de 0. `INDEX` renvoie -1 si le caractère est absent.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.9.2 à §1.9.7.

---

### WRITE — Écrire une ligne dans un fichier

- **Rôle** : **ajouter une ligne** à la fin d'un fichier de la mémoire CN. Le fichier
  est créé s'il n'existe pas.
- **Syntaxe** :
  ```gcode
  WRITE(erreur, "fichier", "ligne")
  ```
- **Paramètres** :

  | Paramètre | Type | Signification |
  |---|---|---|
  | `erreur` | `VAR INT` | Code retour (0 = succès) |
  | `fichier` | chaîne | Nom ou chemin du fichier |
  | `ligne` | chaîne | Texte à ajouter, de longueur limitée |

- **Exemple** :
  ```gcode
  DEF INT ERR
  DEF STRING[200] LIGNE
  N10 LIGNE = SPRINT("%D;%D;%D", $A_YEAR, $A_MONTH, $A_DAY)
  N20 WRITE(ERR, "LOG_PIECES", LIGNE)
  N30 IF ERR <> 0
  N40   MSG("Erreur ecriture log : " << ERR)
  N50 ENDIF
  ```
- **Où l'insérer** : **en fin de pièce**, laser éteint, hors contour (voir
  [exemple 03](../../exemples/03-log-fin-de-piece/)).
- **Pièges** :
  - **Toujours tester le code d'erreur.**
  - **Sans chemin**, le fichier est créé dans le **répertoire du programme
    sélectionné**. Un chemin doit être absolu, c'est-à-dire commencer par `/`.
  - **Sans suffixe** `_MPF` ou `_SPF`, la CN ajoute `_MPF`. Le nom fait 32 octets au
    plus, le chemin 128, et il ne doit contenir aucun espace.
  - Chaque `WRITE` ajoute un **saut de ligne** dans la mémoire CN.
  - La **taille maximale** du fichier est fixée par le constructeur (MD11420) : au-delà,
    une erreur est renvoyée et rien n'est écrit.
  - L'écriture sur un **périphérique externe** passe par `EXTOPEN`/`EXTCLOSE`.
  - ⚠️ Effet sur le prétraitement : non précisé dans le manuel. Ne pas écrire au
    milieu d'un contour.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ effet sur le prétraitement.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.18 (`WRITE`).

---

### READ — Lire des lignes d'un fichier

- **Rôle** : lire une ou plusieurs lignes d'un fichier dans un tableau de chaînes.
- **Syntaxe** :
  ```gcode
  READ(erreur, "fichier", ligne_debut, nb_lignes, tableau_resultat)
  ```
- **Paramètres** : code d'erreur (`VAR INT`), fichier, première ligne (comptée
  à partir de 1), nombre de lignes, et un tableau `STRING` assez grand pour les
  recevoir.
- **Exemple** :
  ```gcode
  DEF INT ERR
  DEF STRING[255] LIGNES[1]
  N10 READ(ERR, "PARAM_LOT", 1, 1, LIGNES)
  N20 IF ERR == 0
  N30   R1 = NUMBER(LIGNES[0])
  N40 ENDIF
  ```
- **Pièges** : tester le code d'erreur, par exemple 21 si la ligne demandée n'existe
  pas (*Notions complémentaires*, §1.20). ⚠️ Numérotation exacte des lignes à
  confirmer en simulation.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅ / ⚠️ détails.
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.20 (`READ`).

---

### ISFILE — Tester l'existence d'un fichier

- **Rôle** : renvoyer `TRUE` si le fichier existe.
- **Syntaxe** : `resultat = ISFILE("fichier")`
- **Exemple** :
  ```gcode
  DEF BOOL EXISTE
  N10 EXISTE = ISFILE("LOG_PIECES")
  N20 IF NOT EXISTE
  N30   WRITE(ERR, "LOG_PIECES", "annee;mois;jour;heure;minute;numero")
  N40 ENDIF
  ```
- **Où l'insérer** : avant le premier `WRITE`, pour écrire un en-tête.
- **Pièges** : il existe aussi `FILEDATE`, `FILETIME`, `FILESIZE`, `FILESTAT` et
  `FILEINFO` pour obtenir des informations sur un fichier.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.21 (`ISFILE`) et §1.22 (`FILEDATE`…).

---

### DELETE — Supprimer un fichier

- **Rôle** : supprimer un fichier de la mémoire CN.
- **Syntaxe** : `DELETE(erreur, "fichier")`
- **Exemple** :
  ```gcode
  N10 DELETE(ERR, "LOG_PIECES_ANCIEN")
  ```
- **Où l'insérer** : pour la rotation d'un fichier de log, après l'avoir archivé.
- **Pièges** :
  - **Suppression définitive.** Ne jamais construire le nom du fichier à supprimer à
    partir de données non contrôlées.
  - Les fichiers protégés ou en cours d'utilisation ne peuvent pas être supprimés
    (code d'erreur).
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.19 (`DELETE`).

---

### EXECSTRING — Exécuter une chaîne comme un bloc

- **Rôle** : exécuter le contenu d'une chaîne **comme une ligne de programme**.
- **Syntaxe** : `EXECSTRING(chaine)`
- **Exemple** :
  ```gcode
  DEF STRING[100] BLOC
  N10 BLOC = "G1 X" << R1 << " F2000"
  N20 EXECSTRING(BLOC)
  ```
- **Où l'insérer** : cas très particuliers (construction dynamique d'instructions).
- **Pièges** :
  - **Dangereux** : le contenu n'est connu qu'à l'exécution, et la simulation ne le
    montre pas toujours. Ne jamais exécuter une chaîne lue dans un fichier modifiable
    par des tiers.
  - Difficile à relire et à déboguer. Préférer les variables dans des blocs normaux.
- **Disponibilité** : Siemens standard.
- **Statut** : ✅
- **Source** : SIEMENS, *840D sl — Notions complémentaires*, §1.2.4 (`EXECSTRING`).
