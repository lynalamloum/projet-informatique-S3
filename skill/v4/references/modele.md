# Remplir le modèle

`assets/modele.html` contient trois zones. **Remplacer** `<style id="style-cours">` et `<script id="cours">`. **Ne pas toucher** au reste : le moteur s'occupe de la navigation, du plan, des réglages de lecture, des animations, du clavier, du téléphone, de la progression, du bilan et du contrôle.

Travailler sur une copie. Le modèle contient un petit cours complet sur les variables : s'en servir pour la syntaxe, pas pour le contenu.

## Table des matières
1. L'objet COURS · 2. Dessiner · 3. Le code · 4. Les écrans · 5. Le contrôle · 6. Pièges

## 1. L'objet COURS

| Champ | Contenu |
|---|---|
| `id` | nom court et unique, sert à garder la progression |
| `titre`, `question`, `promesse`, `duree` | l'accueil : la notion, la question du site, ce qu'on saura faire, une durée honnête |
| `langages` | `{ c: 'C', py: 'Python', java: 'Java' }`, le premier est choisi au départ. Garder ces clés : le script de vérification s'en sert |
| `depart` | l'état dessiné sur l'accueil |
| `dessiner(etat, {L, etroit})` | renvoie le HTML du dessin pour un état. `etroit` est vrai sur téléphone |
| `code` | par langage, la liste des lignes `{ id, t, dit }` |
| `programme` | par langage, les identifiants des lignes du programme complet, dans l'ordre |
| `lancer` | par langage, `{ fichier, commande, sortie }` |
| `tests` | par langage, d'autres programmes complets à exécuter, par exemple les corrigés : `{ nom, fichier, source, sortie }` |
| `attendu` | les bonnes réponses, voir partie 5. Objet, ou fonction `(L) => objet` |
| `retenir`, `reponse` | les phrases du bilan et la réponse à la question du site |
| `ambiance` | facultatif : le nom d'un thème en plus de Clair et Sombre |
| `parties` | `(L) => [{ nom, scenes: [...] }]`. Cinq ou six parties au plus, aux noms courts |

Une fonction ou une constante partagée se déclare avant `COURS`, dans le même bloc.

Dans tous les textes, `` `code` `` et `**gras**` fonctionnent. Pas d'autre HTML : il s'afficherait tel quel. Le HTML n'est permis que dans `dessiner`.

## 2. Dessiner

Un état est un simple objet, par exemple `{ valeurs: [4, 7], actif: 1 }`. Le moteur redessine à chaque changement et **anime tout seul** ce qui bouge, à une condition : chaque objet porte un attribut `data-cle` stable, le même avant et après.

- `data-cle="b7"` : identité de l'objet. S'il change de place, il glisse. S'il est nouveau, il apparaît.
- `data-vers="b4"` : trace une flèche vers l'objet dont la clé est `b4`.
- `data-geste="ajouter"` : l'objet devient cliquable, au doigt et au clavier, dans une scène `manip`. Ajouter un `aria-label`.
- `memoire([{ cle, nom, valeur, note, vers, actif, vide, erreur, geste }])` : renvoie des cases de mémoire déjà mises en forme.

Styles dans `style-cours`, avec les couleurs du modèle : `--texte`, `--doux`, `--carte`, `--fond`, `--trait`, `--accent`, `--accent-clair`, `--sur-accent`, `--oui`, `--non`. Elles suivent le thème. Une couleur fixe demande un texte de couleur fixe, lisible dessus. Changer `--accent` pour donner son caractère au site, dans le thème clair **et** dans `[data-theme=sombre]`.

Le dessin doit tenir dans 330 px de large : utiliser `flex-wrap`, des largeurs en `%` ou en `min()`, et `etroit` si besoin. Il est la vedette de l'écran : grand, soigné, reconnaissable, sans décor inutile. Garder la même hauteur d'un état à l'autre, sinon la page saute.

## 3. Le code

```js
code: { c: [ { id: 'plus', t: '    score = score + 10;', dit: "Ce que fait la ligne, et pourquoi elle est là." } ] }
```

Une ligne est écrite **une seule fois** et réutilisée par son `id`. Ainsi le code du cours et celui du programme final ne peuvent pas se contredire. Pour une variante, une erreur ou un trou, mettre la ligne sur place : `{ t: '    score = 10;', dit: '…' }`. Dans une liste, `['decl', 'plus']` affiche les lignes dans cet ordre.

**Plusieurs langages.** Chaque langage a sa propre liste, et les `id` n'ont pas besoin de se correspondre. `parties(L)` renvoie les écrans du langage choisi : écrire des tableaux d'écrans communs, puis `L === 'c' ? [...] : [...]` pour ceux qui changent. Un écran qui n'a de sens que dans un langage est simplement absent des autres. Garder le même `id` aux écrans communs, pour que le lecteur reste à sa place quand il change de langage.

Pendant le cours, seul le code s'affiche. Toucher une ligne montre son `dit`. Dans le programme complet et les corrigés, les explications sont visibles.

## 4. Les écrans

Chaque écran a un `id` unique, un `type` et un `titre` court. Champs facultatifs partout : `dessiner` (à la place de celui du cours), `genre` (le petit mot au-dessus du titre).

### `demo` : le professeur explique, un temps à la fois
```js
{ id: 'ecrire', type: 'demo', titre: '…', temps: [
  { dit: '…', etat: {…}, code: { lignes: ['a','b'], actif: 'b' }, autrement: '…' } ] }
```
Un temps = une idée, 45 mots au plus. `etat` et `code` absents : on garde les précédents. Ajouter une ligne à `lignes` la fait apparaître. `actif` surligne une ligne ou plusieurs (`['a','b']`). `autrement` ajoute le bouton « Explique autrement ». Le moteur fournit lecture automatique, pause, retour, vitesse et voix.

### `manip` : le lecteur agit sur l'objet
```js
{ id, type: 'manip', titre, consigne: 'Quoi faire, et quand c’est gagné.', depart: {…},
  boutons: (etat, L) => [{ geste: 'ajouter', t: 'Ajouter 5', inactif: false }],   // facultatif
  agir: (etat, geste, L) => ({ etat: nouvelEtat, dit: '…', rate: false, fini: false }),
  solution: ['geste1','geste2'], erreurs: [['mauvais geste']], bloque: [q, indice, reponse] }
```
Renvoyer un **nouvel** objet, sans modifier l'ancien : « Annuler » en dépend. `rate` signale une erreur, avec l'état où elle casse. `fini` termine. Chaque suite de `erreurs` doit produire un `rate`.

### `question` : une décision ou une pause pour vérifier
```js
{ id, type: 'question', titre, q, etat, code, bloque: [q, indice, reponse], choix: [
  { t: 'réponse', ok: 1, dit: 'pourquoi' },
  { t: 'erreur courante', dit: 'où cette idée casse', etats: [{…}, {…}] } ] }
```
`etat`, `code` et `bloque` facultatifs, sauf `bloque` obligatoire hors prévision et prérequis. Une seule bonne réponse. `etats` déroule l'idée du lecteur image par image, avec pause et retour. `etat` montre une seule image. Les choix sont mélangés tout seuls : ne pas écrire « la première réponse ».

- `prediction: true` : pas de bonne réponse, on garde l'avis. `apres` est la phrase affichée au bilan.
- `siFaux: 'pointeurs'` : question de prérequis. Une erreur ou « Je ne sais pas encore » fait apparaître les écrans portant `rappel: 'pointeurs'`, placés juste après. Sinon ils restent dans le plan, marqués facultatifs.

### `ordre` : assembler des étapes ou des lignes
```js
{ id, type: 'ordre', titre, consigne, code, etat, enCode: true, lignes: { a: 'texte', piege: 'texte' },
  tester: (suite, L) => ({ ok, dit, tests: [['cas', attendu, obtenu]], etats: [...] }),
  aussi: [['b','a']], bloque: [...], corrige: 'le raisonnement', corrigeCode: ['id', { t, dit }] }
```
`tester` reçoit les identifiants placés. **Simuler** ce que fait vraiment cette suite et expliquer ce qui arrive, plutôt que comparer avec une seule réponse. `aussi` liste les autres ordres justes. `lignes` peut contenir des pièges. `code`, facultatif, montre les lignes déjà écrites autour, comme l'en-tête de la fonction.

### `completer` : remplir les trous
```js
{ id, type: 'completer', titre, consigne, code: { lignes: ['a', { t: 'x = {0};' }] },
  trous: [['juste', 'faux', 'faux']], tester: (indices, L) => ({ ok, dit, tests }), bloque, corrige, corrigeCode }
```
`{0}`, `{1}`… renvoient aux listes de `trous`. Varier la place de la bonne réponse ne sert à rien : l'ordre est mélangé.

### `dire`, `programme`, `bilan`
- `{ id, type: 'dire', titre, consigne, modele: '…', idees: ['…','…'] }` : le lecteur écrit, compare, coche.
- `{ id, type: 'programme', titre, dit }` : le programme complet, à copier, avec sa commande et son affichage.
- `{ id, type: 'bilan', titre }` : toujours en dernier.

**Défi** : ajouter `defi: 'Nom court'` à une question, un `ordre`, un `completer` ou une `manip`. Il apparaît au bilan avec son résultat réel. `revoir: 'id'` indique l'écran du cours à rouvrir en cas de difficulté.

## 5. Le contrôle

`attendu` répète les bonnes réponses à part, pour que le contrôle puisse contredire l'exercice : `{ maQuestion: 'texte exact de la bonne réponse', monOrdre: ['a','b'], mesTrous: [0, 2] }`. Le remplir en **refaisant** l'exercice, pas en recopiant.

```
node scripts/verifier.cjs site.html captures
```
Le script exécute les programmes et `tests`, compare les affichages, joue tout le site sur trois largeurs, puis prend une capture par écran. Une démonstration est prise à son dernier temps. Les autres langages et le thème sombre sont pris sur téléphone. Regarder les captures : lui ne juge ni la beauté ni la clarté.

## 6. Pièges

- Un texte JavaScript contenant une apostrophe s'écrit entre guillemets doubles, ou avec l'apostrophe ’.
- Dans une chaîne C placée en JavaScript, `\n` s'écrit `\\n`.
- Ne pas écrire `</script>` dans un texte.
- Le dernier temps d'une `demo` reste affiché quand on revient en arrière : il doit se comprendre seul.
