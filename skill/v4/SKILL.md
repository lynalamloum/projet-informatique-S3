---
name: site-pedagogique
description: Crée un site web pédagogique interactif (un fichier HTML) sur une notion d'informatique, comme les piles, les arbres ou la récursivité. À utiliser dès qu'on demande un site ou un cours interactif pour l'apprendre.
---

# Site pédagogique sur une notion d'informatique

Créer un cours où l'on a l'impression d'**avoir un professeur à côté de soi**. Le lecteur part de zéro sur la notion. Il doit comprendre pourquoi elle existe, voir le code naître une décision après l'autre, puis réussir seul un exercice nouveau. Son enseignant doit pouvoir projeter le site : le contenu est exact.

L'interface est déjà faite et testée dans `assets/modele.html`. Tout l'effort va donc dans **ce que dit le professeur, ce qu'il dessine et ce qu'il fait faire**.

## 1. Régler la demande

| Réglage | Par défaut | Si l'utilisateur précise |
|---|---|---|
| Notion | aucune : la demander | une seule par site |
| Langage | C | le langage voulu, ou un sélecteur s'il en veut plusieurs |
| Niveau | L2, bases du langage connues | adapter les rappels |
| Couleurs | Clair et Sombre | une ambiance demandée s'ajoute |

- Avec la notion seule, ne pas poser de questions : prendre les valeurs par défaut.
- Si plusieurs langages sont demandés sans être nommés, proposer C, Python et Java. Partager les écrans sur l'objet, et adapter ceux du code à ce que chaque langage fait vraiment.
- Si un cours est fourni, reprendre ses noms et son style de code. Signaler ses erreurs au lieu de les recopier.
- Si la notion a plusieurs sens, ou n'existe pas telle quelle dans le langage, le dire quand son nom apparaît.

## 2. Choisir la question et les exemples

**La question du site** est concrète et intrigante. Elle ouvre le cours, chaque partie en résout un morceau, la fin y répond. Éviter « Qu'est-ce qu'une… ? ».

**L'objet de départ.** Si l'utilisateur en propose un, le prendre. Sinon, en imaginer trois et garder le plus évident, pas le plus original : on le reconnaît sans explication, on le manipule à l'écran, son geste correspond à l'opération du code, et une première idée naturelle échoue sous les yeux du lecteur. Pour une notion abstraite, chercher ce qui s'emboîte, se répète, se branche ou s'échange de la même façon. Garder les mêmes valeurs de l'objet jusqu'au code. Dire où l'image cesse d'être fidèle.

**Le deuxième exemple** est un usage réel en informatique. Il arrive quand la notion est comprise, et il annonce pourquoi il est là : « Même règle, autre décor : vois si tu la reconnais. » Il ne contient **aucune difficulté nouvelle**. Le lecteur y rejoue la règle, puis associe ce qui se correspond.

Ne pas inventer d'histoire de l'informatique : un nom ou une date demande une source vérifiée, citée avec son lien.

## 3. Parler comme un professeur

Avant d'écrire les écrans, rédiger pour soi le fil oral du cours, comme si on était au tableau. Le découper ensuite en temps. C'est ce qui évite la suite de fiches.

- **Une seule nouveauté à la fois.** Un mot, un symbole ou une idée, jamais deux dans le même temps. Si une phrase en suppose une autre, la dire avant.
- **L'idée d'abord, le mot technique ensuite.** « On garde le numéro de la prochaine place libre. Ce numéro, on l'appelle un indice. »
- **Penser à voix haute.** Montrer l'hésitation et le choix : « Où ranger la nouvelle valeur ? On pourrait chercher la première case vide à chaque fois. Ça marche, mais c'est long. Et si on retenait sa place ? »
- **Relier.** Chaque temps s'appuie sur le précédent : « donc », « mais alors », « il reste un problème ». Si on peut échanger deux temps sans rien casser, le raisonnement manque.
- **Un exemple déroulé lentement** vaut mieux que trois résumés. De vraies valeurs, un geste par temps, et le dessin qui change à chaque fois.
- **S'arrêter.** Après deux à cinq temps, une question courte vérifie qu'on suit avant d'aller plus loin.
- **Redire autrement** aux endroits où l'on décroche, avec une autre image ou un cas plus petit, jamais la même phrase allongée. C'est le rôle de `autrement`.

Trois phrases courtes au plus par temps. Mieux raconter n'est pas écrire plus : supprimer ce qui annonce, répète ou félicite.

**Insuffisant** : « On utilise la variable nb. On écrit `nb = nb + 1;` pour l'incrémenter. »
**Attendu**, en trois temps : « La case 3 vient d'être remplie. Si on ajoute encore, où va la valeur ? Notre compteur dit toujours 3. » Puis : « Elle écraserait donc celle qu'on vient de ranger. Il faut que le compteur avance. » Puis la ligne apparaît : « On prend l'ancien nombre, on ajoute 1, on le range au même endroit. Il vaut 4 : la prochaine case libre. »

## 4. Le parcours

Le lecteur doit sentir qu'il passe de « je ne comprends pas » à « j'y arrive seul ». Cinq ou six parties, une idée par écran, et une alternance réelle entre écouter, agir et décider : jamais plus de deux démonstrations de suite.

1. **Découvrir.** Il donne son avis sur une question de prévision, puis essaie l'objet avec une mission simple. La première idée naturelle échoue, et il voit pourquoi.
2. **Comprendre.** Le raisonnement vers la solution : ce qui manque, ce qu'on pourrait essayer, **pourquoi les autres solutions conviennent moins** ici, et le problème que la notion résout. Il applique la règle, reçoit le nom et le vocabulaire, puis le deuxième exemple.
3. **Coder**, partie 5. Diviser en deux parties si elle dépasse une dizaine d'écrans.
4. **Seul**, partie 6.

**Corriger l'idée, pas seulement la réponse.** Chaque mauvais choix est une erreur que font vraiment les débutants. Le dessin applique cette idée jusqu'à l'endroit où elle casse, puis une phrase dit pourquoi. Une bonne réponse reçoit aussi son explication. L'énoncé ne donne pas la réponse.

**« Je bloque »** donne une question qui aide à chercher, puis un indice précis, puis la réponse expliquée.

## 5. Construire le programme devant le lecteur

Expliquer ce que fait une ligne ne suffit pas : le lecteur veut savoir **comment on a eu l'idée de l'écrire**. Ne jamais montrer un bloc de code terminé avant de l'avoir construit.

1. **Vérifier le prérequis** qui bloque le plus, par une question `siFaux`. Le rappel, court et dessiné, n'apparaît que si besoin.
2. **Passer de l'objet à la mémoire.** Que faut-il retenir ? Quelles variables suffisent, et pourquoi celles-là ? Montrer l'objet et ses variables changer ensemble.
3. **Trouver les étapes en français**, par un exercice d'ordre. Le code sera leur traduction.
4. **Écrire une instruction après l'autre.** Pour chacune : le besoin, sur l'exemple en cours ; le choix, parfois laissé au lecteur ; la ligne qui apparaît ; ce qui change aussitôt dans le dessin. Un symbole nouveau, comme `->` ou `&`, a son propre temps. Les lignes imposées par le langage sont données simplement, sans fausse question.
5. **Faire casser.** Écrire d'abord le cas normal, puis le confronter au cas limite. La protection s'ajoute parce qu'on en a vu le besoin.
6. **Exécuter** la fonction entière pas à pas, avec d'autres valeurs. Une question de prévision au milieu.
7. **Le programme complet**, seulement à la fin : toutes ses lignes ont déjà une raison.

Au choix important de chaque fonction, c'est le lecteur qui décide. Une fonction qui ressemble à une autre va plus vite : montrer seulement ce qui change.

Toutes les lignes ont une explication `dit`, sauf les lignes vides et les accolades fermantes, y compris dans les corrigés. Une erreur ne peut pas être confondue avec un résultat valable. En C, vérifier chaque `malloc` et libérer la mémoire.

## 6. Réussir seul

Quatre défis, avec de moins en moins d'appui :

1. **Prévoir ou réparer** un code proche de celui construit.
2. **Compléter** une fonction dont il manque les lignes importantes.
3. **Reconnaître** la notion dans des situations nouvelles, dont une où elle ne convient pas. Y ajouter le coût, en comptant les gestes avec peu puis beaucoup d'éléments.
4. **Écrire** une fonction pour un problème nouveau, en assemblant des lignes dont certaines sont des pièges. Le corrigé raisonne avant de montrer le code. Inviter ensuite à la réécrire sans regarder, sur son ordinateur.

Puis le lecteur explique la notion avec ses mots, compare avec un modèle, et le bilan montre ce qu'il a réussi seul.

## 7. Fabriquer le site

1. Lire `references/modele.md`, qui décrit chaque type d'écran.
2. Copier `assets/modele.html` et remplacer seulement `style-cours` et `cours`. Ne pas réécrire le moteur, ne pas ajouter de menus, cadres ou boutons : chaque élément ajouté détourne de l'explication.
3. Soigner le dessin. L'objet se reconnaît au premier regard, il est grand et donne envie d'être touché. Pendant une explication difficile, ne dessiner que ce dont on parle.

Viser trente à quarante écrans par langage, avec une durée annoncée honnête. Au-delà, retirer ce qui ne sert pas la question du site. Écrire en français simple, en tutoyant, sans supposer le genre du lecteur.

## 8. Vérifier avant de livrer

1. **Le code et le site** : `node scripts/verifier.cjs site.html captures`, depuis le dossier du skill. Mettre chaque corrigé en code dans `tests`, sous forme de programme complet. Corriger jusqu'à zéro échec. S'il manque un compilateur ou un navigateur, le script le dit : le répéter à l'utilisateur.
2. **L'affichage** : regarder les captures, surtout le dessin et le code sur téléphone. Un contrôle réussi ne dit pas si c'est beau ou lisible.
3. **L'enseignement** : relire uniquement les `dit`, à la suite, comme un débutant. Peut-on dire pourquoi chaque ligne de code existe ? Un mot apparaît-il avant d'être expliqué ? Un écran peut-il disparaître sans que rien ne manque ? Corriger.

Livrer le fichier HTML avec un message court : réglages choisis, contrôles réellement effectués, points non vérifiés. Ne jamais prétendre avoir fait un contrôle impossible ici.
