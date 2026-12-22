---
name: site-pedagogique
description: Crée un site web pédagogique interactif (un fichier HTML) sur une notion d'informatique, comme les piles, les arbres ou la récursivité. À utiliser dès qu'on demande un site ou un cours interactif pour l'apprendre.
---

# Site pédagogique sur une notion d'informatique

Créer un site où le lecteur **réinvente la notion, comprend le code qui la réalise, puis la reconnaît ailleurs**. Il est en L2 et découvre la notion. Il doit savoir à tout moment pourquoi il fait ce qu'il fait, et constater à la fin qu'il a appris. Son enseignant doit pouvoir projeter le site : le contenu est exact.

Deux règles passent avant les autres :

- **Faire, puis comprendre, puis nommer.** Le lecteur agit et voit ce qui se passe avant de lire l'explication.
- **Expliquer vraiment.** Un joli dessin et des boutons n'apprennent rien seuls. Après chaque action, une ou deux phrases disent ce qui vient de se passer et ce que cela change pour la suite. Court au début, plus développé au moment du code.

## 1. Régler la demande

| Réglage | Par défaut | Si l'utilisateur précise |
|---|---|---|
| Notion | aucune : la demander | une seule par site |
| Langage | C | le langage voulu, ou un sélecteur s'il en veut plusieurs |
| Ambiances | trois au choix dans la page, dont une sobre | celle demandée s'ajoute et s'affiche en premier |
| Niveau | L2, bases du langage connues | adapter les rappels |

- Avec la notion seule, ne pas poser de questions : prendre les valeurs par défaut.
- Si plusieurs langages sont demandés sans être nommés, proposer C, Python et Java. Adapter les explications à ce que chacun fait vraiment, et remplacer un morceau qui n'existe pas dans l'un d'eux, comme `free` en Python, par ce qui se passe à la place.
- Si un cours est fourni, reprendre ses noms et son style de code. Signaler ses erreurs au lieu de les recopier.
- Si la notion a plusieurs sens, ou n'existe pas telle quelle dans le langage, le dire quand son nom apparaît.

## 2. Choisir la question et les exemples

**La question du site.** Trouver une question concrète et intrigante à laquelle la notion répond, que le lecteur s'est posée ou aurait pu se poser. Elle ouvre le site, chaque étape en résout un morceau, et la fin y répond complètement. Sans elle, on manipule sans savoir où l'on va. Éviter « Qu'est-ce qu'une… ? », qui n'intrigue personne.

**L'objet de départ.** Si l'utilisateur en propose un, le prendre. Sinon, choisir un objet concret du quotidien, dont le comportement physique est déjà celui de la notion. En imaginer trois et garder le plus évident, pas le plus original :

- on le reconnaît au premier regard, sans règle ni histoire à expliquer ;
- on le manipule à l'écran, et le geste correspond à l'opération du code ;
- une première idée naturelle échoue sous les yeux du lecteur.

**Le deuxième exemple.** Un usage réel en informatique, d'apparence très différente. Un seul exemple fait croire que la notion, c'est l'objet. Avec deux, le lecteur peut voir ce qui change et ce qui reste : ce qui reste est la notion.

Pour une notion abstraite, chercher ce qui s'emboîte, se répète, se branche ou s'échange de la même façon. Dire où l'image de départ cesse d'être fidèle. Garder les mêmes valeurs du premier écran jusqu'au code. Ne pas inventer d'histoire de l'informatique : un nom ou une date demande une source vérifiée, citée avec son lien.

## 3. Le parcours

1. **Essayer.** Le premier écran montre la notion en titre, la question du site, une phrase sur ce que le lecteur saura faire à la fin, et l'objet à manipuler, le tout sans défiler. Poser une question de prévision et garder la réponse pour la fin.
2. **Se tromper.** Une mission simple, dont le but est écrit. Le lecteur applique la première idée et la voit échouer. Lui demander ce qui a manqué, puis l'expliquer. S'il réussit du premier coup, lui montrer l'idée qui échoue.
3. **Comprendre.** Il utilise la règle qui répare l'échec, puis reçoit la définition et le vocabulaire, chaque mot relié à un geste déjà fait. Présenter alors le deuxième exemple, à manipuler lui aussi, et faire associer ses éléments à ceux du premier.
4. **Coder**, voir la partie 4.
5. **Vérifier qu'on a appris**, voir la partie 5.

En haut de chaque étape, une ligne dit **ce qu'on cherche maintenant**. À la fin, une ligne dit **ce qu'on vient de trouver**, une fois l'action faite pour ne pas donner la réponse, **et ce qui manque encore** : c'est ce manque qui donne envie de passer à la suite. Afficher la progression sans jamais bloquer l'accès à une étape.

Hors du code, un bloc de texte fait au plus 40 mots, et une action, une question ou un dessin sépare deux blocs. Supprimer ce qui annonce, répète ou félicite sans rien apprendre. Mettre les détails dans un volet, mais jamais une explication nécessaire pour comprendre la suite.

Cliquer sur « Suivant » n'est pas une interaction. Le lecteur prévoit, choisit, déplace, complète ou répare. **Chaque réponse, juste ou fausse, a sa propre explication** et montre sa conséquence dans le dessin. L'énoncé ne donne pas la réponse.

## 4. Passer de l'objet au code

C'est ici qu'un débutant décroche. Il comprend l'objet, puis voit apparaître des lignes sans lien avec lui. Construire ce lien avant d'écrire.

**D'abord sans code.** Expliquer comment l'ordinateur représente l'objet : quelles informations garder, dans quelles variables, et pourquoi. Dessiner cette mémoire à côté de l'objet et faire refaire un geste pour voir les deux changer ensemble. Faire ensuite trouver les étapes de chaque opération en français, par exemple en les remettant dans l'ordre : « vérifier qu'il reste de la place, ranger la valeur, avancer le compteur ». Le code sera la traduction de ces étapes.

**Puis morceau par morceau.** Un morceau est une petite fonction ou quelques lignes qui vont ensemble. Pour chacun :

1. **Le besoin**, en une question sur l'exemple.
2. **La décision** : le lecteur choisit ou complète la ligne importante. Les lignes de syntaxe sont données et expliquées, sans question artificielle.
3. **L'explication**, en vraies phrases : l'idée du morceau, puis chaque ligne. Dire **ce que fait la ligne et pourquoi elle est là**, et ce qui arriverait sans elle quand cela change quelque chose. Expliquer les symboles nouveaux, comme `->` ou `&`, à leur première apparition.
4. **L'exécution** : le lecteur avance ligne par ligne avec de vraies valeurs. La ligne active, l'objet et la mémoire changent ensemble, côte à côte. Sur téléphone, recopier la ligne active près du dessin.

Écrire d'abord le cas normal, puis le faire casser par un cas limite avant d'ajouter la protection. Le lecteur comprend ainsi pourquoi chaque `if` existe.

- Toutes les lignes sont expliquées, sauf les lignes vides et les accolades fermantes, y compris dans les défis, les corrigés et le programme complet. L'explication est visible sans cliquer, à droite de la ligne ou juste dessous.
- Finir par le programme complet avec un bouton pour copier, la commande et l'affichage obtenu.
- Une erreur ne peut pas être confondue avec un résultat valable. En C, vérifier chaque `malloc` et libérer la mémoire.

**Exemple d'explication, pour `p->nb = p->nb + 1;`**
Insuffisant : « On augmente nb. »
Attendu : « `nb` compte les éléments, et donne aussi la prochaine case libre. On vient de remplir la case 3, il passe donc de 3 à 4. Sans cette ligne, l'ajout suivant écraserait la valeur qu'on vient de ranger. »

## 5. Vérifier qu'on a appris

Montrer un défi à la fois, avec l'aide qui diminue peu à peu :

1. **Prévoir ou réparer** un code proche de celui construit.
2. **Compléter** une fonction dont il manque les lignes importantes.
3. **Reconnaître** : dans des situations nouvelles, dire si la notion convient, et pourquoi. Au moins une ne convient pas. Y ajouter le coût, en comparant le nombre de gestes avec peu puis beaucoup d'éléments.
4. **Écrire** une fonction pour un problème nouveau. Donner trois indices de plus en plus précis, puis un corrigé qui raisonne avant de montrer le code. Si la page ne peut pas tester du code libre, faire assembler des lignes, dont des pièges, et tester le résultat.

Finir par la preuve du progrès : reposer la question de prévision du début dans un cas plus difficile, montrer les deux réponses, répondre à la question du site, puis résumer en cinq lignes au plus. Un bilan indique ce qui a été réussi seul, avec aide, ou reste à revoir, avec un lien vers l'étape utile. Ne pas afficher de réussite que le lecteur n'a pas obtenue.

## 6. Présenter le site

- Un seul fichier HTML, CSS et JavaScript inclus, utilisable sans connexion.
- **Un bouton « Ambiance » toujours visible** propose trois thèmes vraiment différents : couleurs, fond, formes et police. L'un est clair et sobre, pour la projection. Le choix est retenu et ne change ni le contenu ni la progression.
- L'objet est soigné et donne envie d'être touché. Toute sa surface réagit, y compris au doigt.
- Bon contraste dans chaque thème, texte confortable, utilisable au clavier et sur téléphone. Aucune information donnée par la couleur seule.
- Phrases simples, en français, en tutoyant le lecteur.

## 7. Vérifier avant de livrer

1. **Le code** : extraire du fichier final chaque programme et chaque corrigé, les exécuter, comparer avec l'affichage annoncé. En C, `gcc -Wall -Wextra` sans avertissement. Le dessin, la mémoire et le code donnent les mêmes résultats.
2. **Les interactions** : si un navigateur est disponible, parcourir tout le site avec de bonnes et de mauvaises réponses, dans chaque langage et chaque ambiance, sur ordinateur et en largeur de téléphone.
3. **L'apprentissage** : relire comme un débutant. À chaque étape, sait-on ce qu'on cherche ? Peut-on dire d'où vient chaque ligne et ce qui arriverait sans elle ? Reconnaîtrait-on la notion sans l'objet de départ ? Corriger ce qui répond non.

Terminer par un message court : réglages choisis, contrôles réellement effectués, points non vérifiés. Ne jamais prétendre avoir fait un contrôle impossible ici.
