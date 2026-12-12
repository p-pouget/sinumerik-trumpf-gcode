# Comparaison SINUMERIK / Fanuc

[← 03 — Surcouches Trumpf](03-trumpf/README.md) · [Sommaire](../README.md) · Suivant : [05 — Sujets avancés →](05-avance/README.md)

Beaucoup de programmeurs connaissent le G-code Fanuc. Ce tableau donne les
**équivalences les plus courantes**, pour lire ou convertir un programme. Les deux
langages partagent la base ISO (`G0`–`G3`, `G90`/`G91`, `G40`–`G42`, `G54`…), mais
divergent vite au-delà.

> Les équivalences sont **approximatives** : le comportement détaillé diffère souvent.
> ⚠️ Vérifier chaque instruction dans le manuel de la commande cible.

## Tableau d'équivalences

| Fonction | Fanuc | SINUMERIK 840D sl | Fiche |
|---|---|---|---|
| Commentaire | `( texte )` | `; texte` | [Avance, blocs](01-base-iso/avance-blocs-commentaires.md) |
| Identification du programme | `O1234` | nom de fichier (`PIECE.MPF`) | [Structure](00-introduction/structure-programme.md) |
| Unités pouce / mm | `G20` / `G21` | `G70` / `G71` (`G700` / `G710`) | [Unités](01-base-iso/plans-cotes-unites.md) |
| Arc par rayon | `G2 X… Y… R…` | `G2 X… Y… CR=…` | [Arcs avancés](02-sinumerik/arcs-avances.md) |
| Coordonnées polaires | `G16` / `G15` | `G110`–`G112`, `AP=`, `RP=` | [Arcs avancés](02-sinumerik/arcs-avances.md) |
| Temporisation | `G4 P…` (ms) ou `G4 X…` (s) | `G4 F…` (s) | [Trajectoire](02-sinumerik/trajectoire-vitesse.md) |
| Origines supplémentaires | `G54.1 P1…` | `G505`…`G599` | [Origines](02-sinumerik/origines-frames.md) |
| Écrire une origine par programme | `G10 L2 P… X…` | `$P_UIFR[n]=CTRANS(…)` | [Origines](02-sinumerik/origines-frames.md) ⚠️ |
| Rotation | `G68` / `G69` | `ROT` / `AROT` | [Origines](02-sinumerik/origines-frames.md) |
| Mise à l'échelle | `G51` / `G50` | `SCALE` / `ASCALE` | [Origines](02-sinumerik/origines-frames.md) |
| Symétrie | `G51.1` / `G50.1` | `MIRROR` / `AMIRROR` | [Origines](02-sinumerik/origines-frames.md) |
| Arrêt précis modal / contournage | `G61` / `G64` | `G60` / `G64` (`G641`, `G642`…) | [Trajectoire](02-sinumerik/trajectoire-vitesse.md) |
| Contrôle de contour à grande vitesse | `G05.1 Q1` (AI contour) | `G642`, `COMPCAD`… | [Trajectoire](02-sinumerik/trajectoire-vitesse.md) |
| Retour point de référence | `G28` | `G74` (prise de référence), `G75` (point fixe) | *Notions de base* §14.4–14.5 |
| Correction de longueur d'outil | `G43 H…` / `G49` | active avec l'outil (`T…`, `D…`) | ⚠️ |
| 5 axes, pointe outil (TCP) | `G43.4` / `G43.5` | `TRAORI` | [Orientation de la tête](02-sinumerik/orientation-tete.md) |
| Appel de sous-programme | `M98 P…` | appel par nom (`CONTOUR_A`) | [Sous-programmes](02-sinumerik/sous-programmes.md) |
| Fin de sous-programme | `M99` | `M17` / `RET` | [Sous-programmes](02-sinumerik/sous-programmes.md) |
| Macro avec arguments | `G65 P… A… B…` | `PROC NOM(REAL LONG, REAL LARG)` | [Sous-programmes](02-sinumerik/sous-programmes.md) |
| Variables | `#1`, `#100`, `#500` | `R1`, `DEF REAL NOM` | [Variables](02-sinumerik/variables.md) |
| Condition | `IF [#1 GT 10] GOTO 100` | `IF R1 > 10 GOTOF ETIQ` / `IF … ENDIF` | [Contrôle](02-sinumerik/structures-controle.md) |
| Boucle | `WHILE [ … ] DO1 … END1` | `WHILE … ENDWHILE`, `FOR … ENDFOR` | [Contrôle](02-sinumerik/structures-controle.md) |
| Opérateurs de comparaison | `EQ NE GT LT GE LE` | `== <> > < >= <=` | [Variables](02-sinumerik/variables.md) |

## Mode ISO Dialect : G291 / G290

### G291 / G290
- **Rôle** : `G291` fait passer la CN en **mode ISO Dialect**, où elle interprète une
  syntaxe proche de Fanuc. `G290` revient au **mode SINUMERIK**.
- **Syntaxe** :
  ```gcode
  G291        ; mode ISO Dialect
  G290        ; retour au mode Siemens
  ```
- **Paramètres** : aucun.
- **Exemple** :
  ```gcode
  N10 G291             ; les blocs suivants en syntaxe ISO / Fanuc
  N20 G21 G90
  N30 G290             ; retour au langage SINUMERIK
  ```
- **Où l'insérer** : pour exécuter un programme ou une portion de programme écrits
  pour Fanuc, sans le convertir.
- **Pièges** :
  - **Option sous licence** (ISO Dialect, en variantes fraisage et tournage).
  - L'émulation ne couvre pas tout : macros, fonctions M constructeur et cycles ne
    sont pas forcément compatibles.
  - Sur une machine TRUMPF, les cycles `TC_…` ne s'utilisent qu'en mode Siemens.
- **Disponibilité** : option sous licence.
- **Statut** : ✅ instruction / ⚠️ option présente sur la machine.
- **Source** : SIEMENS, *SINUMERIK 840D sl — ISO Dialects*, manuel de programmation et
  description fonctionnelle. `G290` et `G291` figurent aussi dans la liste des
  fonctions G du manuel *Notions de base* 03/2013 (§16.4).
