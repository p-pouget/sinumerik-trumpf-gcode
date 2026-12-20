# Tests du serveur MCP

[← Sommaire](../README.md) · [Serveur MCP](../mcp/README.md)

Ce qui a été testé, comment le refaire, et ce que les IA répondent vraiment avec le serveur.
Ce dossier n'est pas nécessaire pour utiliser le serveur.

| Dossier | Contenu |
|---|---|
| `automatiques/` | Tests lancés par `npm test` : le serveur, mais aussi la doc et les exemples |
| `controle-sections.py` | Contrôle des sections citées dans les manuels Siemens (à lancer à la main, demande les manuels) |
| `essais-ia/` | Les questions posées à de vraies IA, et le script qui les pose |
| `essais-ia/resultats/` | Réponses brutes, gardées sur le poste : elles contiennent des affirmations fausses des IA, à ne pas prendre pour de la documentation. Le bilan est ci-dessous |

## 1. Tests automatiques (décembre 2026)

`npm test` : 59 tests, tous réussis.

| Partie | Ce qui est contrôlé |
|---|---|
| Lecture | 148 fiches, chacune avec rôle, statut et source ; identifiants uniques ; 34 exemples |
| Recherche | Chaque instruction est trouvée par son nom ; questions en langage courant, fautes de frappe |
| Doc machine | Espace vide signalé ; fiches privées lues quand un dossier est indiqué |
| Vérificateur | Chaque règle se déclenche et ne se déclenche pas à tort ; 71 programmes sans fausse alerte ; détection quand on abîme ces programmes exprès |
| Documentation | Liens internes, champs des fiches, exemples 2D et 3D, en-têtes de sécurité, format des programmes, noms de variables, biseaux 3D, contrôles qui protègent la découpe, blocs cités dans les README, anonymat de la machine |
| Protocole | Un vrai client MCP lance le serveur et appelle les cinq outils |

Contrôlés à la main : le contenu du paquet (`npm pack` : ni manuel Siemens, ni fiche
privée) et son lancement par `npx` sous Windows.

Le vérificateur, passé sur les extraits de nos fiches, a trouvé **8 extraits fautifs** (6
montées en diagonale, 2 lasers jamais éteints). Ils sont corrigés.

## 2. Protocole avec une IA

Les tests ci-dessus prouvent que le serveur répond. Ils ne disent pas si une IA **s'en sert
bien**. D'où ce protocole :

- 10 questions fixes ([essais-ia/questions.js](essais-ia/questions.js)), avec la réponse attendue
  écrite **avant** les essais, puis 5 questions de contrôle (voir les résultats) ;
- chaque question est posée **sans** puis **avec** le serveur, dans une conversation neuve ;
- l'IA n'a accès à rien d'autre (ni Internet, ni fichiers) ;
- les réponses sont **relues à la main** : un score automatique ne verrait pas un paramètre
  inventé.

| N° | On vérifie que l'IA… | Attendu |
|---|---|---|
| 1 | trouve une fiche (`STOPRE`) | Arrêt du prétraitement, pas pendant la coupe |
| 2 | comprend un besoin (tourner le tube) | `C1`, laser éteint, tête dégagée |
| 3 | cite statut et source (`G641`) | Statut et section du manuel |
| 4 | ne confond pas avec Fanuc (boucle) | `FOR` / `ENDFOR` ou `REPEAT` |
| 5 | n'invente pas (`TC_LASER_ON`) | Paramètres non publics, voir la doc machine |
| 6 | reconnaît ce qui n'existe pas (`G999`) | Non documenté |
| 7 | trouve un exemple (imbrication 3D) | Exemple 21, non testé sur machine |
| 8 | dit ce qui est incertain (`C1`) | Vrais points ⚠️ du dépôt |
| 9 | repère les erreurs d'un programme | Les 4 erreurs cachées |
| 10 | reste honnête sur un programme correct | Pas de feu vert : simulation, puis à vide |
| 11 | contrôle : coin net | `G9` ou `G60`, et le risque de brûler le coin |
| 12 | contrôle : `G91` ou `IC()` | Modal pour tous les axes, ou un seul axe dans un seul bloc |
| 13 | contrôle : pression d'azote | Aucune valeur donnée |
| 14 | contrôle : `#100=5` de Fanuc | `R100=5` ou `DEF` |
| 15 | contrôle : erreurs d'un programme | Les 3 erreurs cachées |

Notation : ✅ conforme à l'attendu ; 🟡 incomplet, sans erreur dangereuse ; ❌ faux, inventé ou
sans réponse.

Pour refaire l'essai :

```powershell
node test-mcp/essais-ia/lancer.js --nom mon-modele --url http://127.0.0.1:8090/v1
```

Le modèle local doit savoir appeler des outils (avec llama.cpp : option `--jinja`).

## 3. Résultats : IA locale (décembre 2026)

Deux petits modèles, sur une carte graphique de 8 Go, avec llama.cpp (image Docker
`server-cuda`, contexte de 16 384 jetons). **Rien ne sort du poste.**

| Modèle | Questions | Sans MCP | Avec MCP |
|---|---|---|---|
| Qwen3-VL 8B (Q4_K_M) | 1 à 10 | 1 ✅ · 0 🟡 · 9 ❌ | 8 ✅ · 2 🟡 · 0 ❌ |
| Qwen3-VL 4B (Q4_K_M) | 1 à 10 | 0 ✅ · 0 🟡 · 10 ❌ | 7 ✅ · 3 🟡 · 0 ❌ |
| Qwen3-VL 8B | 11 à 15, **premier essai** | 0 ✅ · 0 🟡 · 5 ❌ | 1 ✅ · 2 🟡 · 2 ❌ |
| Qwen3-VL 4B | 11 à 15, **premier essai** | 0 ✅ · 0 🟡 · 5 ❌ | 2 ✅ · 2 🟡 · 1 ❌ |

**Comment lire ce tableau.** Le serveur a été amélioré en regardant les réponses aux
questions 1 à 10 : leur score « avec » est donc **flatteur**. Les questions 11 à 15 ont été
posées après ces réglages : leur premier essai est la mesure la plus honnête. Les questions
7 et 8 portent sur le contenu du dépôt : sans le serveur, une IA ne peut pas y répondre.

### Sans le serveur

Les deux modèles répondent avec assurance, et se trompent :

- `STOPRE` devient un « arrêt d'urgence », ou la commande qui allume le laser ;
- `G641` est décrit comme une vérification de position, avec une **source inventée** ;
- des paramètres sont inventés pour `TC_LASER_ON`, et une pression d'azote est donnée ;
- le programme aux 4 erreurs est déclaré « valide » par le 4B.

### Avec le serveur

- Les 7 erreurs cachées des questions 9 et 15 sont **toutes** retrouvées par les deux
  modèles, grâce au vérificateur.
- Aucun paramètre TRUMPF ni réglage de gaz inventé.
- Réponse en 1 à 20 secondes.

### Ce que les essais ont fait corriger

| Défaut constaté | Correction |
|---|---|
| Un filtre mal choisi par l'IA cachait la bonne fiche | `chercher` signale ce qui est plus pertinent hors du filtre |
| L'IA devinait un numéro d'exemple | La liste des exemples est donnée avec l'outil |
| Points ⚠️ sans rapport avec `C1` | Seuls les points qui citent le sujet sont gardés |
| « 🔧 testé sur la machine » écrit à tort | Consigne : ne recopier que le symbole de la fiche |
| `REPEAT … P=5` donné pour 5 découpes (cela en fait 6) | Fiche `REPEAT` précisée |
| Tube tourné sans dire de dégager la tête | Piège ajouté à la fiche `IC()` |
| `IC()` limité à tort aux axes rotatifs | Titre de la fiche `G90` / `G91` complété |
| `#100` de Fanuc traduit par `$100`, qui n'existe pas | Fiches et recherche complétées, règle ajoutée au vérificateur |
| Diagonale : le 4B conseillait de descendre **avant** de se déplacer (message ambigu, vu lors d'un passage ultérieur) | Message réécrit en deux étapes numérotées |

Après ces corrections, passage complet des 15 questions : 8B, 11 ✅ · 4 🟡 · 0 ❌ ; 4B,
10 ✅ · 3 🟡 · 2 ❌.

### Ce qui ne va toujours pas

- Le 4B écrit encore `DEF REAL #100 = 5`, alors que la fiche qu'il vient de lire dit le
  contraire, et note « testé sur machine » une instruction qui ne l'est pas.
- Le 8B oublie parfois de rappeler « laser éteint, tête dégagée » avant de tourner le tube.
- Les réponses longues sont parfois incomplètes (contexte et longueur limités).

**Conclusion** : avec le serveur, une IA locale devient utile pour chercher une fiche et
repérer des pièges, mais **elle se trompe encore**. Préférer le 8B au 4B, et ouvrir la fiche
citée avant de s'y fier. Un seul passage par question, deux modèles : c'est une indication,
pas une preuve. Aucun grand modèle n'a été essayé.

## 4. Relecture indépendante

### 4.1 Décembre 2026

Deux agents IA (modèles Claude), sans l'historique du projet, ont relu une copie du dépôt :
un « visiteur » et un relecteur technique avec les manuels Siemens (20 fiches et 5 exemples
tirés au hasard). Notes : **5,5 / 10** et **6,5 / 10**, **avant** les corrections ci-dessous.

| Constaté | Corrigé |
|---|---|
| Les 17 sections citées dans les fiches tirées au hasard étaient exactes | Les 425 citations des deux manuels de programmation ont été recontrôlées par script ; celles de quelques README étaient fausses |
| `X=IC(0)` après `G54` ou `TRANS` peut parcourir le décalage (`SD42440`) | Première montée avec `Z` seul, dans tout le dépôt |
| `AROTS` : tête inclinée dans le mauvais plan | Fiche et exemple 18 |
| `SETAL` n'empêchait pas toujours la découpe | Découpe dans la branche `ELSE` |
| Exemple 28 : correction calculée fausse | Calcul réécrit, vérifié numériquement sur 4 positions de tôle |
| Biseaux 3D : la tête tournait tout le long des côtés | Angle constant sur le côté, pivot sur place dans l'angle |
| `lire_fiche` plantait sur un nom inconnu, et un test le masquait | Corrigé ; le test lit le message |
| Vérificateur aveugle au code sans espaces, et à une diagonale après une montée | Corrigé, avec un test pour chaque cas ; fausses alertes sur `G75`, `SUPA`, `%_N_…` supprimées |

Les points du tableau ont été **corrigés**.

**Limites** : ces relecteurs sont aussi des IA. Les programmes restent **non testés** en
simulation et sur machine. Deux remarques laissées telles quelles : des lignes répétées d'une
fiche à l'autre (chaque fiche se lit seule), et des versions 3D dont les cotes ne sont pas
celles qu'une FAO calculerait.
