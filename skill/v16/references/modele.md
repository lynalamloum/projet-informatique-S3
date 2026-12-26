# Remplir le modèle

Dans `assets/modele.html`, **remplacer** seulement `<style id="style-cours">` et `<script id="cours">`. **Ne pas toucher** au reste.

Travailler sur une copie, faite avec `node scripts/nouveau.cjs <monde> site.html`. Le modèle contient un petit cours complet sur les variables : s'en servir pour la syntaxe, pas pour le contenu.

## Table des matières
1. L'objet COURS · 2. Dessiner · 3. Le code · 4. Les écrans · 5. Le contrôle · 6. S'entraîner · 7. Le monde · 8. Pièges

## 1. L'objet COURS

| Champ | Contenu |
|---|---|
| `id` | nom court et unique, sert à garder la progression |
| `titre`, `question`, `promesse`, `duree` | l'accueil : la notion, la question du site, ce qu'on saura faire, une durée honnête. `titre` devient aussi le titre de l'onglet. `duree` : seulement la durée, `'1 h 15'`. Le mot « environ » est ajouté tout seul |
| `langages` | `{ c: 'C', py: 'Python', java: 'Java' }`, le premier est choisi au départ. Garder ces clés : le script de vérification s'en sert |
| `depart` | l'état dessiné sur l'accueil de la version sobre |
| `dessiner(etat, {L, etroit})` | renvoie le HTML du dessin pour un état. `etroit` est vrai sur téléphone |
| `decrire(etat, {L})` | ce que montre ce dessin, en une ou deux phrases, pour la voix et les lecteurs d'écran. **Obligatoire**, voir partie 2 |
| `court` | `{ duree: '25 minutes', scenes: ['id', …] }`, ou fonction `(L) => objet` : les trois à sept exercices de la révision courte, dont un `ecrire` et au moins deux sortes. Chacun doit se comprendre avec sa seule `situation`, sans les écrans qui le précèdent. Le tiers de la durée du cours au plus. Le moteur ajoute l'essentiel, les définitions, le code, les pièges, la révision des erreurs, et la `situation` avant le premier exercice qui s'en sert |
| `code` | par langage, la liste des lignes `{ id, t, dit }` |
| `programme` | par langage, les identifiants des lignes du programme complet, dans l'ordre |
| `lancer` | par langage, `{ fichier, commande, sortie }` |
| `tests` | par langage, les programmes complets qui **prouvent** ce que disent les écrans, voir partie 5 |
| `attendu` | les bonnes réponses, voir partie 5. Objet, ou fonction `(L) => objet` |
| `exemples` | les deux ou trois situations du cours, voir l'écran `situation`. Tableau, ou fonction `(L) => […]` |
| `connus` | facultatif : les signes du langage que l'utilisateur dit déjà connus de ses lecteurs, `['*', '&']`. Sinon, chacun s'explique, voir `demo` |
| `mots` | les mots qui trahiraient la notion, par exemple son nom et ses opérations. Les écrans `sansNom` ne doivent pas les contenir |
| `retenir`, `reponse` | les phrases du bilan et la réponse à la question du site |
| `pieges` | les erreurs fréquentes : `[['erreur', 'ce qui arrive', 'le bon réflexe']]` |
| `competences` | `[{ nom: 'Prévoir…', scenes: ['id d’exercice', …], revoir: 'id du cours' }]`, trois à six savoir-faire. Le bilan les calcule d'après les réponses |
| `monde` | l'univers choisi par l'utilisateur, voir partie 7 |
| `sources` | `[{ t: 'titre', auteur: 'personne ou organisme', lien: 'https://…', origine: 'source', pour: 'ce que cette source appuie dans le cours', ecrans: ['id'] }]`. `auteur` et `lien` obligatoires pour une source ouverte. `ecrans`, facultatif : les écrans qui s'y appuient, en plus de ceux qui portent `source`. `role`, obligatoire pour un document fourni : `cours`, `td`, `corrige` ou `fiche` (partie 1 de SKILL.md). Un `td` porte aussi `exercices: ['Exercice 1', …]`, tous, dans l'ordre. `origine` : `cours` (document fourni, sans lien), `source` (page réellement ouverte) ou `complement` (explication personnelle) |
| `officiel` | les encadrés « Le cours » : `[{ id, titre, definitions, operations, cout, proprietes, vocabulaire, appuis, divergence }]`, ou fonction `(L) => […]`. Voir l'écran `cours` |
| `fiche` | ce que contient la fiche de révision en PDF, voir plus bas |
| `sansSource` | la phrase qui le dit, si aucune référence n'a pu être consultée |
| `fil` | le ou les mots qui nomment l'objet manipulé : `'lettre'` ou `['lettre', 'courrier']`. Un mot au singulier et au pluriel se donne sous ses deux formes, ici et dans `mots`. Au moins un doit se trouver dans l'histoire, la question, la fin, la réponse et les deux premières séances |
| `parties` | `(L) => [{ nom, preuve, lieu, arrivee, suite, objectif, acquis, duree: '10 min', scenes: [...] }]`. Six parties au plus, aux noms courts. `lieu`, `arrivee` et `suite` racontent l'histoire, voir partie 7. `objectif` : ce qu'on saura faire, un verbe vérifiable, affiché au début. `preuve` : l'`id` de l'exercice de cette séance qui le montre ; réussi, il coche l'objectif dans le Plan. `acquis` : la fin de « Tu sais maintenant … », en minuscule, affichée quand l'objet du lieu est retrouvé |

**`fiche`**, objet ou fonction `(L) => objet`. Le PDF se lit seul : tout ce qu'on y nomme doit y être présenté.
```js
fiche: L => ({
  contexte: 'Une ou deux phrases : l’exemple, pour quelqu’un qui n’a pas vu le site.',
  bref: ['La notion en deux ou trois phrases.'],
  schema: { etat: {…}, dit: 'légende' },                 // un seul dessin, le plus parlant
  gestes: [['Geste', 'Ce qu’il fait', 'En C', 'Coût'], […]],
  notions: [{ titre, simple: 'l’idée en mots de tous les jours', officiel: 'id', table: [[…]],
              exemple: { de: 'id de COURS.exemples', dit, etats: [[etat, 'légende'], …] }, piege }],   // quatre dessins au plus ; au moins deux situations différentes
  methode: { titre: 'Devant un exercice jamais vu', etapes: ['Quelle question se poser ? Et comment y répondre.', …] },   // trois à six
  code: [{ titre, dit, lignes: ['id', …], trace: 'id d’un écran pas', traceTitre,
           contrat: [['Reçoit', '…'], ['Rend', '…'], ['Condition', '…'], ['Coût', '…'], ['Cas limites', '…']] }],   // trois lignes au moins, pour chaque morceau qui définit une fonction
  contrastes: [{ faux: 'code court', juste: 'code court', dit: 'Ce qu’on observe avec le faux, et pourquoi le juste l’évite.' }],   // un à trois
  quand: { oui: ['…'], non: ['…'] },
  exercices: ['id', { id: 'id', contexte: 'ce qu’il faut savoir avant de lire l’énoncé' }] })   // quatre à six
```
Les morceaux de `code` contiennent ensemble toutes les lignes du programme. Une seule `trace` suffit. `retenir`, `pieges`, `lancer`, `sources`, « Lire un coût », les aides et six questions tirées des flashcards sont ajoutés tout seuls ; `questions: ['texte exact d’une flashcard', …]` choisit lesquelles. Choisir des exercices qui se font sur papier, dont un `ecrire`.

Une fonction ou une constante partagée se déclare avant `COURS`, dans le même bloc.

Dans tous les textes, `` `code` `` et `**gras**` fonctionnent. Pas d'autre HTML : il s'afficherait tel quel. Le HTML n'est permis que dans `dessiner`.

## 2. Dessiner

Un état est un simple objet, par exemple `{ valeurs: [4, 7], actif: 1 }`. Le moteur redessine à chaque changement et **anime tout seul** ce qui bouge, à une condition : chaque objet porte un attribut `data-cle` stable, le même avant et après.

- `data-cle="b7"` : identité de l'objet, à ne pas placer dans un parent qui a déjà un `data-cle`, sinon il ne glisse plus. S'il change de place, il glisse. S'il est nouveau, il apparaît.
- `data-vers="b4"` : trace une flèche vers l'objet dont la clé est `b4`.
- `data-geste="ajouter"` : l'objet devient cliquable, au doigt et au clavier, dans une scène `manip`. Ajouter un `aria-label`.
- `memoire([{ cle, nom, valeur, adresse, note, vers, actif, vide, erreur, geste }])` : renvoie des cases de mémoire déjà mises en forme. `adresse` s'affiche à côté du nom ; avec de petits numéros, dire qu'ils sont inventés.
- `appels([{ nom: 'f(3)', vars: { n: 3, r: '?' }, actif, rend, note, erreur }], max)` : les appels de fonction en attente, le plus ancien en haut. `rend: 6` marque un appel qui se termine. `max` : le plus grand nombre d'appels, pour garder la hauteur.

**`decrire(etat, {L})`** renvoie du texte simple, à partir du même état que `dessiner` :
```js
decrire: e => e.vide ? 'l’étagère est vide.' : `sur l’étagère, de gauche à droite : ${e.objets.join(', ')}.${e.actif ? ` ${e.actif} est mis en avant.` : ''}`,
```
La page l'annonce après « Sur le dessin : » à chaque changement. 60 mots au plus. Deux dessins différents qui se suivent n'ont pas la même description : dire aussi ce qui est marqué, faux ou en attente. Un écran avec son propre `dessiner` a son propre `decrire`, à côté. Les noms sont ceux de `objets`, dans `exemples`. Un texte écrit dans le dessin et déjà dit par `decrire` porte `aria-hidden="true"`, sinon la voix le lit deux fois. Le contrôle signale un dessin sans description.

Styles dans `style-cours`, avec les couleurs du modèle : `--texte`, `--doux`, `--carte`, `--fond`, `--trait`, `--accent`, `--accent-clair`, `--sur-accent`, `--oui`, `--non`. Elles suivent le thème. Une couleur fixe demande un texte de couleur fixe, lisible dessus. Ne pas redéfinir ces variables.

Le dessin doit tenir dans 330 px de large : utiliser `flex-wrap`, des largeurs en `%` ou en `min()`, et `etroit` si besoin. Il est la vedette de l'écran : grand, soigné, reconnaissable, sans décor inutile. Le moteur réserve la place du plus grand état : la page ne saute pas.

## 3. Le code

```js
code: { c: [ { id: 'plus', t: '    score = score + 10;', dit: "Ce que fait la ligne, et pourquoi elle est là." } ] }
```

Une ligne est écrite **une seule fois** et réutilisée par son `id`. Ainsi le code du cours et celui du programme final ne peuvent pas se contredire. Pour une variante, une erreur ou un trou, mettre la ligne sur place : `{ t: '    score = 10;', dit: '…' }`. Dans une liste, `['decl', 'plus']` affiche les lignes dans cet ordre.

**Plusieurs langages.** Chaque langage a sa propre liste, et les `id` n'ont pas besoin de se correspondre. `parties(L)` renvoie les écrans du langage choisi : écrire des tableaux d'écrans communs, puis `L === 'c' ? [...] : [...]` pour ceux qui changent. Un écran qui n'a de sens que dans un langage est simplement absent des autres. Garder le même `id` aux écrans communs, pour que le lecteur reste à sa place quand il change de langage.

Pendant le cours, seul le code s'affiche. Toucher une ligne montre son `dit`. Dans le programme complet et les corrigés, les explications sont visibles.

## 4. Les écrans

Chaque écran a un `id` unique, un `type` et un `titre` court. Champs facultatifs partout : `dessiner` (à la place de celui du cours), `genre` (le petit mot au-dessus du titre).

**`exemple`**, sur chaque `demo`, `pas` et exercice : l'`id` de la situation utilisée. L'en-tête montre alors un bouton qui la rouvre, et annonce le retour à un exemple plus ancien. `null` : l'écran pose sa propre situation ; un exercice donne alors `sait` et `cherche`. Facultatif pour les prévisions et les prérequis.

**`sait: ['…', '…']` et `cherche: '…'`**, sur les exercices : le cadre « Ce que tu sais / Ce que tu dois trouver ». La `consigne` ou `q` ne garde que la question.

### `situation` : présenter un exemple avant de s'en servir
```js
exemples: () => [ { id: 'court', nom: 'Le nom de l’exemple',
  qui: 'Qui est là, où, ce qu’il veut faire et ce qui le gêne.',                    // 50 mots au plus
  objets: [['Un objet du dessin', 'ce qu’il est, ce que dit son numéro ou sa couleur'], […]],  // deux au moins
  regles: ['Ce qui est permis.', 'Ce qui ne l’est pas, et pourquoi.'],              // une à quatre
  cas: [{ dit: 'La scène, avant que rien n’arrive.', etat: {…} },                   // deux à cinq étapes, 25 mots au plus chacune
        { dit: 'Une action, et ce qu’elle change.', etat: {…} }],
  but: 'La question que l’on se pose avec cet exemple ?' } ]                         // 30 mots au plus
// puis, dans la séance, avant le premier écran qui s'en sert :
{ id, type: 'situation', exemple: 'court', titre }
```
L'écran montre l'histoire, le dessin, les règles, puis les étapes de `cas` une par une. Pendant les trois premiers, le dessin est celui de la **première** étape : rien ne s'est encore passé. Entrée ou « Continuer » passe à la suite. Le contrôle refuse deux sortes de numéros dans `objets`, et un objet dont le nom ne revient ni dans l'histoire, ni dans les règles, ni dans la description du dessin.

Une seule `situation` par exemple. Ne pas mettre `etat` sur cet écran.

### `demo` : le professeur explique, un temps à la fois
```js
{ id: 'ecrire', type: 'demo', titre: '…', temps: [
  { dit: '…', etat: {…}, code: { lignes: ['a','b'], actif: 'b' }, autrement: '…' } ] }
```
Un temps = une idée, 45 mots au plus. `etat` et `code` absents : on garde les précédents. Ajouter une ligne à `lignes` la fait apparaître, deux au plus par temps (le premier temps peut montrer un code déjà connu). `actif` surligne une ligne ou plusieurs (`['a','b']`), par leur `id`, jamais par leur rang. `code: null` retire le code. `autrement` ajoute le bouton « Explique autrement ». `predire: { q, choix: [{ t, ok: 1 }, { t }] }` arrête la démonstration : le lecteur répond, puis ce temps apparaît avec sa prévision. Le `dit` explique la bonne réponse. Jamais au premier temps. `predire.code: true` montre déjà le code de ce temps. `calcul`, comme dans `pas`, montre le calcul de la ligne qui apparaît. `explique: ['->']` sur un temps annonce qu'il présente ce signe, avec un dessin : obligatoire avant le premier code qui l'emploie, ou dans le temps qui montre cette ligne, deux signes au plus. Contrôlés : `*`, `->`, `&`, `struct`, `typedef`, `malloc`, `free` en C ; `new`, `null` en Java ; `class`, `self` en Python. Un écran peut avoir son propre `dessiner`, utile pour une variable et son adresse. Seize lignes de code au plus. Entrée passe au temps suivant, sans changer de page. Le moteur fournit lecture automatique, pause, retour, vitesse et voix.

### `manip` : le lecteur agit sur l'objet
```js
{ id, type: 'manip', titre, consigne: 'Quoi faire, et quand c’est gagné.', depart: {…},
  boutons: (etat, L) => [{ geste: 'ajouter', t: 'Ajouter 5', inactif: false }],   // facultatif
  agir: (etat, geste, L) => ({ etat: nouvelEtat, dit: '…', rate: false, fini: false }),
  solution: ['geste1','geste2'], erreurs: [['mauvais geste']], bloque: [q, indice, reponse] }
```
Renvoyer un **nouvel** objet, sans modifier l'ancien : « Annuler » en dépend. `rate` signale une erreur, avec l'état où elle casse. `fini` termine. Chaque suite de `erreurs` doit produire un `rate`, et une suite de gestes incomplète ne termine jamais.

### `question` : une décision ou une pause pour vérifier
```js
{ id, type: 'question', titre, q, etat, code, bloque: [q, indice, reponse], choix: [
  { t: 'réponse', ok: 1, dit: 'pourquoi' },
  { t: 'erreur courante', dit: 'où cette idée casse', etats: [{…}, {…}] } ] }
```
`etat`, `code` et `bloque` facultatifs, sauf `bloque` obligatoire hors prévision et prérequis. Une seule bonne réponse. `etats` déroule l'idée du lecteur image par image, avec pause et retour. `etat` montre une seule image, `code` remplace le code affiché, par exemple avec la ligne choisie à sa place. Les choix sont mélangés tout seuls : ne pas écrire « la première réponse », ni dans `apres`.

- `pourquoi: { q: 'Qu’est-ce qui le prouve ?', choix: [{ t, ok: 1, dit }, { t, dit }] }` : après la bonne réponse, demande la raison. L'écran n'est réussi qu'ensuite.
- `sansNom: true` : le problème où le lecteur choisit la méthode sans indice. L'énoncé, `sait`, `cherche` et les choix sont comparés à `COURS.mots`. Les `dit`, eux, donnent enfin le nom. Un au moins dans la dernière séance.
- `prediction: true` : pas de bonne réponse, on garde l'avis. `apres` est la phrase affichée au bilan.
- `siFaux: 'pointeurs'` : question de prérequis. Une erreur ou « Je ne sais pas encore » fait apparaître les écrans portant `rappel: 'pointeurs'`, placés juste après. Sinon ils restent dans le plan, marqués facultatifs.

### `ordre` : assembler des étapes ou des lignes
```js
{ id, type: 'ordre', titre, consigne, code, etat, enCode: true, lignes: { a: 'texte', piege: 'texte' },
  tester: (suite, L) => ({ ok, dit, tests: [['cas', attendu, obtenu]], etats: [...] }),
  aussi: [['b','a']], bloque: [...], corrige: 'le raisonnement', corrigeCode: ['id', { t, dit }] }
```
`tester` reçoit les identifiants placés. **Simuler** ce que fait vraiment cette suite et expliquer ce qui arrive, plutôt que comparer avec une seule réponse. Si l'écran a un dessin (`etat`), renvoyer aussi `etat` ou `etats` : le résultat obtenu. C'est obligatoire pour la bonne réponse, ici et dans `completer`. `aussi` liste les autres ordres justes. `lignes` peut contenir des pièges. `code`, facultatif, montre les lignes déjà écrites autour, comme l'en-tête de la fonction.

### `completer` : remplir les trous
```js
{ id, type: 'completer', titre, consigne, code: { lignes: ['a', { t: 'x = {0};' }] },
  trous: [['juste', 'faux', 'faux']], tester: (indices, L) => ({ ok, dit, tests }), bloque, corrige, corrigeCode }
```
`{0}`, `{1}`… renvoient aux listes de `trous`. Varier la place de la bonne réponse ne sert à rien : l'ordre est mélangé.

### `cours` : une vraie page écrite
```js
{ id, type: 'cours', titre, etat, blocs: [ { titre: 'L’intuition', texte: ['paragraphe', 'paragraphe'] },
  { titre: 'La définition exacte', def: true, source: 0, texte: '…' },
  { titre: 'Ce que l’image représente', table: [['Dans l’image', 'Dans le programme'], ['…', '…']] } ] }
```
150 à 300 mots. `source` : le numéro dans `COURS.sources`, obligatoire avec `def`, affiché sous le texte. `etat` facultatif : le dessin reste à côté du texte. Deux ou trois pages dans tout le site.

**L'encadré « Le cours »** s'écrit une fois dans `COURS.officiel`, puis se place dans un écran `cours` avec le bloc `{ officiel: 'id' }`. Il s'affiche sous le reste de l'écran, dans le Plan, et dans le PDF.
```js
{ id: 'variable', titre: 'Variable et déclaration',
  definitions: [{ genre: 'Définition', dit: 'reformulation rigoureuse', cite: 'mots exacts de la source', langue: 'en', trad: 'traduction', source: 0, ou: 'chapitre 3' }],
  operations: [['`nom(x)`', 'ce qu’elle fait', 'condition, ou « aucune »', 'O(1)']],
  cout: 'à quelles conditions ce coût est vrai',
  pourquoi: [['L’affirmation', 'La raison, en une ou deux phrases qu’un débutant peut refaire seul.']],
  proprietes: ['ce qui est toujours vrai'], vocabulaire: [['Terme', 'Sens'], ['…', '…']],
  appuis: [1, 2], divergence: 'ce que d’autres cours choisissent, et ce qu’on suit ici' }
```
`dit` seul, `cite` seul, ou les deux. `cite` : 40 mots au plus, copiés d'une page ouverte. `source` et `appuis` sont des numéros dans `sources`. `genre`, facultatif, dit ce qu'est l'énoncé : « Propriété », « Exemple ». `pourquoi` est obligatoire dès qu'il y a `operations` ou `proprietes` : une propriété vient de la définition, un coût se compte sur le code montré. Il faut au moins `operations`, `proprietes` ou `vocabulaire`. Chaque notation de coût employée (`O(1)`, `O(n)`) a sa ligne dans `vocabulaire`, en mots simples : le contrôle la réclame.

**Comparer**, dans un écran `cours` de la dernière séance, repris dans le PDF :
```js
{ limites: true, titre: '…', table: [['Besoin', 'Cette notion', 'Une autre'], ['…', '**à préférer** : pourquoi', '…'], …] },   // trois besoins au moins, dont un où elle perd
{ titre: 'Le même geste, d’un langage à l’autre', langages: [{ geste: 'Ce qu’on fait', c: '…', py: '…', java: '…', dit: 'ce qui change' }] }
```
`langages` est obligatoire s'il y a plusieurs langages. Chaque ligne vient du code du cours. `libre: true` sur un geste permet d'en montrer une autre : l'avoir lancée.

### `pas` : exécuter en même temps que l'ordinateur
```js
{ id, type: 'pas', titre, consigne, depart: {…}, lignes: ['a', 'b', 'c'], bloque, etapes: [
  { actif: 'a', lit: 'ce que la ligne demande', etat: {…}, dit: 'ce qui vient de changer' },
  { actif: 'b', lit: 'Lire `n`, enlever 1, ranger le résultat dans `n`.', calcul: ['n - 1', '3 - 1', '2'], q: 'Que vaudra `n` après cette ligne ?', r: '2', aussi: ['deux'], etat: {…}, dit: 'pourquoi' },
  { actif: 'c', lit: 'Comparer `n` avec 0.', calcul: ['n > 0', '2 > 0', 'vrai'], q: 'Quelle ligne vient ensuite ?', choix: [{ t: 'Le test', ok: 1 }, { t: 'La fin' }], etat: {…}, dit: '…' } ] }
```
La ligne `actif` est marquée avant d'être exécutée. Entrée l'exécute, ou un toucher sur la ligne. Avec `q`, le lecteur écrit une valeur (`r`) puis Entrée, ou choisit avec les touches 1, 2, 3. Le dessin passe à `etat`, et l'explication s'affiche pendant que la ligne suivante est marquée. Chaque étape a donc son texte avant et son texte après :
- `lit`, **avant** : ce que la ligne demande à l'ordinateur, en français, sans donner la réponse. Obligatoire avec `q`. Sinon, le `dit` de la ligne sert.
- `calcul`, **après** : l'expression, puis la même avec les valeurs, puis le résultat. Obligatoire sur au moins une étape sur deux. Le laisser absent quand rien ne se calcule.
- `dit`, **après** : pourquoi, et ce que ça change.

 Au moins une question toutes les trois instructions. `etat` ne montre rien qui n'ait pas encore eu lieu. `lignes` peut changer dans une étape, quand on entre dans une autre fonction. `attendu` : la liste des réponses, dans l'ordre. Un test avec `suit` est obligatoire.

### `tableau` : suivre un programme case par case
```js
{ id, type: 'tableau', titre, consigne, code, etat, entetes: ['Tour', '`n`', 'Affiché'], bravo: 'pourquoi c’est juste',
  lignes: [['1', '3', { r: '3', dit: 'pourquoi cette valeur' }], …], bloque, corrige }
```
Un texte est affiché, un objet `{ r }` est une case à remplir. `aussi: ['…']` accepte d'autres écritures. `dit` répond à celui qui se trompe sur cette case. `attendu` : la liste des valeurs, de gauche à droite puis de haut en bas.

`etatFin`, facultatif : le dessin montré quand le tableau est juste.

### `labo` : changer une ligne et prévoir
```js
{ id, type: 'labo', titre, consigne, lignes: ['id à montrer', …], essais: [
  { t: 'Remplacer 3 par 0', ligne: 'app', par: '    f(0);', sortie: '…', dit: 'pourquoi' },
  { t: 'Enlever le test', ligne: 'test', par: '', plante: 'Segmentation fault', dit: '…' } ] }
```
Le programme complet est modifié à cette ligne. **Le script lance réellement chaque essai** et compare avec `sortie`. `plante` : le texte à montrer quand il s'arrête brutalement. La page dit elle-même que le résultat a été enregistré.

### `retaper` : retrouver des lignes de mémoire
```js
{ id, type: 'retaper', titre, consigne, lignes: ['tete', 'test', 'calc', 'fin'], cacher: ['test', 'calc'],
  roles: { test: 'Demander s’il reste quelque chose à faire.' },      // sinon, le `dit` de la ligne sert d'indice
  aussi: { calc: ['n--;', 'n -= 1;'] }, erreurs: { calc: [['n = n + 1;', 'Le compteur avance, alors qu’il en reste une de moins.']] },
  avant: '#include…\n', apres: '\nint main(void) {…}\n', sortie: '3 2 1', bravo, bloque }
```
Les espaces ne comptent pas. Une ligne qui n'est ni attendue, ni dans `aussi`, ni dans `erreurs` est essayée pour de vrai : `avant` + les lignes + `apres` doivent afficher `sortie`. Ces petits essais sont obligatoires en C et en Python, et doivent faire échouer chaque ligne de `erreurs` : une au moins par ligne cachée. En Java, une ligne inconnue reçoit une réponse prudente, jamais « faux ». Un rôle ne contient pas la ligne elle-même. Les lignes de cet écran doivent former un bloc complet, accolades comprises.

### `ecrire` : écrire, lancer, comprendre son erreur
Trois au moins. `etapes: ['…', '…']` donne le chemin en français : obligatoire sur le premier, interdit sur le dernier, et jamais de retour des étapes une fois retirées. Les trois portent sur au moins deux situations. Deux corrigés de même forme, aux noms et aux nombres près, sont refusés dans tout le site : leçon, TD et partiel. Seul un TD de professeur y échappe.
```js
{ id, type: 'ecrire', defi, titre, consigne, fichier: 'exo.c', debut: 'int f(int n) {\n    \n}', avant: '#include…\n', apres: '\nint main(void) {…}\n',
  sortie: '0\n13', cas: ['f(0)', 'f(4)'], fautes: [{ code: 'int f(int n) {…}', dit: 'Ce que fait ce code, et pourquoi ce n’est pas ce qu’on veut.' }],
  bravo: '…', verifier: 'où chercher si l’affichage est différent', bloque, corrige, corrigeCode }
```
La page exécute `avant` + le code du lecteur + `apres`. **Le programme d'essai affiche une ligne par cas**, et `cas` donne le nom de chacune, dans l'ordre : elles deviennent un tableau Essai, Attendu, Obtenu. `fautes` : une à trois erreurs courantes, en code complet qui démarre. Quand le code du lecteur donne le même résultat que l'une d'elles, son `dit` s'affiche. Deux fautes doivent donc donner des résultats différents, et le code de `debut` ne doit pas réussir. Le tableau montre **exactement ce que la fonction affiche**. Si le programme d'essai ajoute des crochets autour, pour rendre visible un affichage vide, `consigne` ou `sait` le dit : sinon le lecteur croit devoir les écrire. En Java, `verifier` sert quand le lecteur dit que ça ne marche pas. Le script lance aussi le corrigé avec le vrai compilateur.

**Le C de la page** connaît le programme de L2 : entiers, réels, caractères, tableaux, chaînes, pointeurs, structures, `typedef`, énumérations, pointeurs de fonction, `malloc` et `free`, `printf`, récursivité. Il repère une valeur lue avant d'être écrite, une case hors d'un tableau, un accès à travers `NULL` ou après `free`, une boucle sans fin. Il ne connaît ni `scanf`, ni les fichiers, ni `goto`. Devant ce qu'il ne connaît pas, il répond « je ne peux pas juger », jamais « faux ». **Python** est MicroPython : le langage courant, sans les bibliothèques. Si le contrôle signale qu'un corrigé n'y passe pas, l'écrire plus simplement.

### `atelier` : essayer librement
```js
{ id, type: 'atelier', titre, consigne, debut: '…', idees: [{ t: 'Ajoute un sixième élément.', dit: 'Que répond la fonction quand il n’y a plus de place ?' }] }
```
Sans `debut`, l'éditeur s'ouvre sur le programme du cours. Placer l'atelier après le dernier `ecrire`, avant `dire`, `revision` et `bilan`.

### `dire`, `programme`, `revision`, `bilan`
- `{ id, type: 'dire', titre, consigne, modele: '…', idees: ['…','…'] }` : le lecteur écrit, compare, coche.
- `{ id, type: 'programme', titre, dit }` : le programme complet, à copier, avec sa commande et son affichage.
- `{ id, type: 'revision', titre }` : juste avant le bilan, une seule fois. Rien d'autre à écrire : elle rassemble les erreurs du lecteur, avec le `dit` de sa mauvaise réponse et le lien `revoir`, puis les exercices pas encore faits, le code en premier. Mettre un `revoir` sur chaque exercice.
- `{ id, type: 'bilan', titre }` : toujours en dernier.

**Défi** : ajouter `defi: 'Nom court'` à une question, un `ordre`, un `completer` ou une `manip`. Il apparaît au bilan avec son résultat réel. `revoir: 'id'` indique l'écran du cours à rouvrir en cas de difficulté.

## 5. Le contrôle

`attendu` répète les bonnes réponses à part, pour que le contrôle puisse contredire l'exercice : `{ maQuestion: 'texte exact de la bonne réponse', monOrdre: ['a','b'], mesTrous: [0, 2] }`. Le remplir en **refaisant** l'exercice, pas en recopiant.

### Les preuves : `tests`

```js
tests: { c: [
  { nom: 'sans avancer', ecran: 'reparer', fichier: 'a.c', source: `…`, fin: 'boucle' },
  { nom: 'case suivante', ecran: ['limite', 'casse'], fichier: 'b.c', source: `…`, sortie: 'nb = 5' },
  { nom: 'déroulé', ecran: 'pas', fichier: 'c.c', source: `…`, suit: e => `n=${e.n} total=${e.total}` } ] }
```
- `ecran` : l'écran, ou les écrans, dont ce programme prouve les affirmations. **Obligatoire pour chaque question, tableau, assemblage ou code à trous qui montre du code.** Un seul programme peut appliquer chaque réponse proposée et afficher ce qui arrive. Une réponse qui plante ou boucle a son propre test.
- `fin` : `'plante'` ou `'boucle'`. Dans ce cas, un avertissement du compilateur ne bloque pas le test. `message` : un morceau du message d'erreur attendu.
- `suit` : pour un `pas` (obligatoire) ou une `demo`. Le programme affiche ses variables à chaque étape, une ligne par état. `suit` écrit la même ligne à partir de l'`etat` dessiné, ou `null` pour l'ignorer. L'état de `depart` n'est pas compté. Le script compare tout.

Ne pas recopier dans `sortie` ce que dit l'écran : lancer, lire, puis corriger l'écran si besoin. En C, un accès interdit peut donner autre chose sur une autre machine : l'écran dit « peut », et le test ne fige que ce qui est garanti.

```
node scripts/finir.cjs site.html
node scripts/verifier.cjs site.html captures
```
**Sans Node**, le site fonctionne quand même. Ajouter à la main, juste avant `<script id="moteur">`, un bloc `<script id="python" type="text/plain">` avec le contenu de `assets/python.txt` si le cours propose Python, et un bloc `<script id="notes" type="text/plain">` avec les lignes de `assets/notes.txt` qui commencent par les instruments choisis (de même `pluie`, avec `assets/pluie.txt`). Sans les notes, seul le fond de la musique joue. **Sans navigateur**, l'utilisateur ouvre `site.html#controle` : la liste des problèmes s'affiche, il la copie dans la conversation.

`finir.cjs` joint à la page de quoi lancer Python, les notes de la musique, et deux fiches en PDF par langage. Des copies restent dans `site-pdf`. `verifier.cjs` refuse un PDF plus ancien que le cours : relancer `finir.cjs` après chaque correction. Quand tout réussit, `verifier.cjs` écrit dans la page Sources la liste des programmes lancés et refait le PDF : livrer le fichier après cette dernière étape.

`verifier.cjs` lance les programmes, les preuves et les essais, joue tout le site sur trois largeurs, contrôle les menus, le décor, la voix et la musique, puis range dans `captures/planches` **chaque image du cours**, étapes des situations et fin comprises, et dans `textes.txt` la phrase de chacune. Les écrans `ecrire`, `retaper` et `labo` se regardent dans les captures `ordinateur-*`. Il ne juge ni la vraisemblance, ni la beauté, ni la clarté.

## 6. S'entraîner : `cartes`, `qcm`, `td`

Trois champs de `COURS`, chacun une liste ou une fonction `(L) => …`. Rien à ajouter dans `parties`.
```js
cartes: (L) => [{ genre: 'Définition', q: 'la question', r: 'la réponse', code: 'une ligne\nou deux' }],
qcm: (L) => [{ q: 'la question', code: [{ t: 'une ligne' }], choix: [{ t: 'réponse', ok: 1, dit: 'pourquoi elle est juste' }, { t: '…', dit: 'où l’idée casse' }] }],
td: (L) => ({
  source: 3, corriges: 'cours',        // seulement si le TD du prof est fourni : son numéro dans sources, et si les corrigés sont les siens
  absents: { 'Exercice 7': 'porte sur les fichiers' }, // seulement si un exercice du TD ne peut pas être repris
  origine: 'Des exercices de ta fiche de révision.',    // seulement sans TD fourni, si les exercices ne sont pas écrits pour ce site
  exercices: [{ id: 'td-…', type: 'ecrire', niveau: 1, duree: '8 min', ref: 'Exercice 3 du TD 2', … }],
  partiel: { duree: '45 minutes', exercices: [{ id: 'pa-…', type: 'question', points: 4, … }] } })
```
- `cartes` : 10 à 24. `genre` : au moins trois sortes. 25 mots au plus pour `q`, 35 pour `r`. `code` facultatif.
- `qcm` : 8 à 15 questions, 3 ou 4 réponses, une seule juste, une explication différente pour chacune. `code` facultatif : des lignes `{ t }`, ou des identifiants de `code`. Une question avec `code` demande un test dont `ecran` vaut `'qcm-3'` pour la troisième. Les réponses sont mélangées. `attendu.qcm` : la liste des bonnes réponses, dans l'ordre, écrite en **refaisant** le QCM.
- `td.exercices` : des écrans d'exercice ordinaires (partie 4), surtout `ecrire`, avec `sait`, `cherche`, trois `bloque`, et `duree`. `exemple` est inutile. Sans TD fourni : 6 à 12, rangés par `niveau` (1 pour démarrer, 2 comme en TD, 3 un cran plus dur), 4 `ecrire` au moins. TD fourni : `source` et un `ref` par exercice, sans `niveau`, sans limite de nombre, dans l'ordre de la feuille. `ref` contient le nom exact écrit dans `exercices` de la source.
- **En C, montrer que la mémoire est rendue** : un `free` oublié ne change pas l'affichage. Dans `avant`, compter les appels, `int liberes = 0;` puis `#define free(p) (liberes = liberes + 1, free(p))`, et afficher ce nombre dans chaque essai avec des mots clairs.
- `partiel` : 3 à 5 exercices avec `points`, 20 en tout, dont 2 `ecrire`. Le moteur ferme les aides et les corrigés jusqu'à la copie rendue. Il compte les exercices entièrement justes, et la première réponse seulement pour une `question`.
- `attendu` et `tests` s'y remplissent comme dans la leçon. Les corrigés des `ecrire` sont lancés tout seuls.

## 7. Le monde

Un monde prêt donne le décor, jamais l'histoire : elle s'écrit pour chaque cours.
```js
monde: { base: 'station', histoire: 'Le problème, que la notion résout.', fin: 'Ce problème, réparé.', son: {…} },
parties: (L) => [{ nom: 'Découvrir', lieu: 'Où l’on est', arrivee: 'Pourquoi l’histoire nous amène ici.', suite: 'Ce qui vient de changer, et ce qui reste à régler.', … }]
```
- `arrivee` s'affiche avant d'entrer dans le lieu : la raison d'y aller, sans la solution. `suite` s'affiche quand son objet est gagné : ce qui a changé, et ce qui reste à régler. 45 mots au plus chacune.
- `lieu` : quatre mots au plus. L'accueil montre les six à la fois, même sur un téléphone, et un nom long prend une ligne de plus.

Tout champ du monde absent vient de `base`, sauf `finale` et `son`, à écrire pour chaque cours. Champs :

| Champ | Contenu |
|---|---|
| `nom` | le nom du lieu |
| `histoire`, `fin` | le problème, environ 45 mots, et sa conclusion. Le mot « six » y est remplacé par le vrai nombre de séances |
| `objet` | `['lampe', 'lampes', 'rallumée']` : ce qu'on retrouve, au singulier, au pluriel, et le participe accordé |
| `gagner` | facultatif : la suite de « réussir ici pour… », par exemple `'rallumer cette lampe'` |
| `icone` | balise `<svg>` complète, 64 × 64, de cet objet. Couleurs `var(--o1)`, `var(--o2)`, `var(--o3)` |
| `ami` | balise `<svg>` complète, 64 × 64, du compagnon, de face, avec des yeux |
| `teinte`, `chroma` | la couleur du monde : angle de 0 à 360 (rose 5, orange 50, jaune 90, vert 150, bleu 240, violet 300), et sa force de 0,03 à 0,1 |
| `theme` | `'clair'` ou `'sombre'`, l'heure au départ |
| `motif` | l'imprimé de l'univers, répété en bande sur tous les écrans : le contenu d'un SVG de 28 × 14 qui se raccorde sur ses bords, fond compris. Par exemple des rayures, des écailles, des carreaux |
| `air` | ce qui flotte lentement sur les bords et sur la carte : `petales`, `feuilles`, `lumieres`, `etoiles`, `gouttes`, `bulles`, `pixels`, `flocons`, ou l'intérieur d'un SVG de 24 × 24 propre à l'univers. `air_monte: true` pour le faire monter. Absent : celui de `base` |
| `signes` | au moins cinq choses **visibles** qui font reconnaître l'univers demandé. Obligatoire pour un monde inventé. Le script les rappelle devant la capture de la carte |
| `decor` | fonction qui renvoie l'intérieur d'un SVG de 1600 × 900 |

**La fin : `finale`**, dans `monde`, obligatoire sauf pour un site sobre. C'est un chapitre à part, qui s'ouvre quand tous les lieux ont été parcourus. Le moteur en fait des pages, une chose par page : le lieu réparé, un personnage à la fois, le badge, la carte, l'épilogue, le générique. Tous les dessins sont l'**intérieur** d'un SVG.
```js
finale: {
  titre: '…',                         // facultatif : le nom de ce dernier chapitre
  lieu: '…',                          // ajouté sur le décor (1600 × 900) : la chose réparée, entre y = 80 et 560, au milieu. Les personnages se tiennent dessous
  decrire: 'Ce que montre le lieu réparé.',
  merci: [{ qui: 'Nom, rôle', dessin: '…',            // deux à cinq personnages, 100 × 140, pieds en bas
    mercis: [['id d’exercice', 'Ce que cet exercice a changé pour moi.'], ['autre id', '…']] }],   // deux au moins, 4 à 25 mots, un exercice ne sert qu'une fois
  badge: { nom: '…', dessin: '…' },   // 100 × 100, dans un cercle, découpé tout seul en autant de morceaux que de lieux
  epilogue: { titre, dit: '25 à 90 mots', dessin: '…', decrire: '…' } }                            // 400 × 220
```
Un personnage dit le premier remerciement dont l'exercice est réussi : commencer par le plus difficile, finir par un facile. Aucun réussi : il salue seulement.

**Inventer un monde.** Garder `base` sur le monde prêt dont la police convient, et remplacer tous les champs, `decor`, `icone` et `ami` compris. Lire d'abord un décor existant dans `<script id="univers">` : c'est le niveau attendu.
- Les briques sont dans `U_.outils` : `R(x, y, l, h, couleur, rayon)`, `C(x, y, r, couleur)`, `E` (ellipse), `P(chemin, couleur)`, `L(chemin, couleur, épaisseur)`, `G(x, y, taille, dessin)`, `S(dessin)` pour une icône, `serie(n, i => …)`, `hasard(graine)`, et des objets : `livres`, `plante`, `pot`, `nuage`, `etoiles`, `guirlande`, `ampoule`, `lueur`, `oeil`, `joues`. Elles ne s'emploient que dans une fonction, `decor` ou `lieu`. Écrire `decor: () => { const { R, C, serie } = U_.outils; return …; }`.
- Pendant le cours, on ne voit que les **bords gauche et droit**, sur 100 à 250 px. Y mettre les objets qui font reconnaître le lieu. Le centre se voit sur la carte, derrière les lieux.
- Fond avec `var(--m1)`, `var(--m2)`, `var(--m3)`, ciel avec `url(#u-ciel)`. Ces couleurs suivent le jour et la nuit. `lueur(x, y, r)` s'allume la nuit, et de plus en plus quand on progresse.
- Trois plans (fond, meubles, premier plan), de vraies ombres et des détails en nombre. Un lieu vide avec trois formes n'est pas un monde.
- Classes d'animation : `d-scint` (scintille), `d-flotte`, `d-derive`, `d-vapeur`, `d-pluie`. Une ou deux par décor.
- La teinte est la couleur dominante de l'univers. Pour une ambiance vive, `chroma` de 0,07 à 0,1. Les couleurs fortes vont dans le décor, `motif`, `icone`, `ami` et l'objet dessiné : les textes gardent un contraste sûr.
- L'objet du cours appartient aussi à ce monde : dans `dessiner`, lui donner les couleurs, la matière et le motif du lieu.

`monde: 'sobre'` donne un site sans décor ni histoire. Tout site a aussi ce mode, dans les réglages, sur l'accueil, ou en ajoutant `#sobre` à l'adresse.

**La musique : `son`**, dans `monde`, obligatoire sauf pour un site sobre, même avec un monde prêt. Voir `references/musique.md`.

## 8. Pièges

- **Dans le PDF**, les états donnés dans `fiche` sont redessinés en petit, sur fond clair. `dessiner` ne dépend donc ni de la page ni du dernier clic, et garde une forme lisible en 330 px comme en 560. Les blocs d'un `cours`, les `dit` et les corrigés y sont repris mot pour mot.
- Les noms déclarés dans `cours` ne doivent pas être ceux du moteur. `finir.cjs` le signale : renommer alors celui du cours.
- Un texte JavaScript contenant une apostrophe s'écrit entre guillemets doubles, ou avec l'apostrophe ’.
- Dans une chaîne C placée en JavaScript, `\n` s'écrit `\\n`.
- Une source de test entre accents graves : écrire `\\n` pour `\n`, et éviter `${`.
- Ne pas écrire `</script>` dans un texte.
- Le dernier temps d'une `demo` reste affiché quand on revient en arrière : il doit se comprendre seul.
