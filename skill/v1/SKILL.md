---
name: site-pedagogique
description: Crée un site web pédagogique (un fichier HTML) sur une notion d'informatique, comme les piles, les arbres ou la récursivité. À utiliser dès qu'on demande un site ou un cours interactif pour l'apprendre.
---

# Site pédagogique sur une notion d'informatique

Produire un site qui fait comprendre **pourquoi** une notion existe avant de montrer **comment** elle se programme. Le lecteur est un étudiant de L2 qui la découvre. Un enseignant doit aussi pouvoir projeter le site en cours : le contenu doit être exact et la présentation soignée.

## 1. Régler la demande

| Réglage | Par défaut | Si l'utilisateur précise |
|---|---|---|
| Notion | aucune : la demander | une seule notion par site |
| Langage | C | le langage voulu, ou un sélecteur s'il en veut plusieurs |
| Ambiance | sobre et claire | crêpes, cyberpunk, enquête, etc. |
| Niveau | L2, bases du langage connues | adapter les prérequis et les rappels |

- Si seule la notion est donnée, ne pas poser de questions : prendre les valeurs par défaut.
- Si l'utilisateur fournit son cours, reprendre ses noms, ses définitions et son style de code. Signaler toute erreur repérée au lieu de la recopier.
- Si la notion a plusieurs sens, ou n'existe pas telle quelle dans le langage choisi, le dire au début du site et expliquer le sens retenu. Ne pas faire passer une imitation pour une fonction du langage.

## 2. Préparer le raisonnement avant le HTML

Répondre d'abord à ces quatre questions, car tout le site en découle :

1. **Problème** : quelle situation concrète pose une difficulté, sans aucun mot technique ?
2. **Idée naïve** : que ferait spontanément quelqu'un qui ne connaît pas la notion ?
3. **Échec** : sur quel exemple précis cette idée devient-elle fausse, lente ou pénible ?
4. **Solution** : quel changement répare exactement cet échec ?

L'idée naïve doit être crédible et l'échec réel, montré avec des valeurs. Si l'idée naïve marche dans certains cas, le reconnaître : la notion n'est pas toujours le meilleur choix.

**Ne pas inventer d'histoire.** Donner un nom, une date ou une anecdote seulement après l'avoir vérifié dans une source, citée avec son lien. Sinon, présenter le chemin comme un raisonnement reconstitué, par exemple : « Imaginons qu'on doive résoudre ce problème pour la première fois. »

## 3. Construire le site dans cet ordre

1. **Départ** : titre, 3 à 5 objectifs (« À la fin, tu sauras... »), prérequis avec un rappel d'une phrase chacun.
2. **Le problème**, en langage courant.
3. **La première idée**, puis **pourquoi elle échoue**. Laisser le lecteur chercher un instant avant de montrer la réponse.
4. **La solution**. C'est ici seulement qu'arrivent la définition et le vocabulaire technique : chaque mot nomme une chose déjà comprise.
5. **L'illustration à manipuler** : un schéma qui avance et recule étape par étape. À chaque étape, dire ce qui change et pourquoi. Montrer aussi un cas limite.
6. **Le code**, morceau par morceau, puis le programme complet avec la commande pour le lancer et l'affichage obtenu.
7. **Le coût** : complexité en temps des opérations principales et mémoire utilisée, justifiées par une phrase chacune. Si la complexité n'a pas de sens pour la notion, expliquer plutôt ce qu'elle apporte et ce qu'elle coûte.
8. **Les pièges** : 3 erreurs fréquentes, leur effet et leur correction.
9. **Quand l'utiliser**, et quand préférer autre chose.
10. **Les exercices**, puis un résumé court qui répond aux objectifs du départ.

Garder la même situation et les mêmes valeurs du problème jusqu'au code, pour que le lecteur relie chaque ligne à ce qu'il a déjà vu. Dire où l'image utilisée cesse d'être fidèle à la réalité.

## 4. Écrire le code

- **Explication à côté de la ligne** : visible sans cliquer, à droite du code sur grand écran, juste sous la ligne sur téléphone. Le lecteur ne doit jamais faire défiler la page pour relier une ligne à son explication.
- Expliquer le rôle de la ligne (« sans elle, la valeur suivante écraserait celle-ci »), pas sa traduction (« on ajoute 1 »). Mettre aussi de courts commentaires dans le code aux étapes importantes.
- Le programme complet se copie d'un bouton et se lance tel quel. Tous les `#include` ou imports nécessaires sont présents, y compris dans les corrigés.
- Traiter les cas limites : structure vide, un seul élément, valeur absente, capacité atteinte, cas d'arrêt, selon la notion.
- Une erreur ne doit jamais pouvoir être confondue avec un résultat valable. En C, renvoyer par exemple un code de réussite et transmettre la valeur par un pointeur.
- En C, vérifier chaque `malloc` et libérer toute la mémoire.

## 5. Écrire les exercices

Proposer au moins trois exercices de difficulté croissante : suivre une exécution à la main, compléter ou écrire une fonction, puis résoudre un problème nouveau. Pour chacun :

1. un énoncé précis avec un exemple de résultat attendu ;
2. un indice qui aide sans donner la réponse ;
3. un corrigé caché qui explique **d'abord le raisonnement**, puis donne le code complet s'il y en a, puis l'erreur probable.

## 6. Présenter le site

- Livrer un seul fichier HTML, avec CSS et JavaScript à l'intérieur, utilisable sans connexion.
- L'ambiance change les couleurs, le décor et la situation racontée. Elle ne change ni le plan, ni le code, ni la rigueur, et ne gêne jamais la lecture.
- Prévoir un sommaire, un bon contraste, une taille de texte confortable, l'usage au clavier et l'affichage sur téléphone. Ne pas faire passer une information par la couleur seule.
- Écrire des phrases courtes, en français, en tutoyant le lecteur.

## 7. Vérifier avant de livrer

Contrôler le fichier final, pas un brouillon :

1. Extraire du HTML chaque programme et chaque corrigé, les exécuter, et comparer l'affichage à celui annoncé. En C : `gcc -Wall -Wextra`, sans avertissement. Tester aussi les cas limites.
2. Vérifier que l'illustration donne les mêmes résultats que le code, et que tous les boutons marchent.
3. Relire les définitions et les complexités, puis chercher ce qui est affirmé sans preuve.
4. Vérifier que les dix parties sont présentes et que chaque objectif est traité et exercé.

Corriger, puis recommencer les contrôles touchés. Si un outil manque pour en faire un, ne pas prétendre l'avoir fait.

Terminer par un message court : réglages choisis, contrôles réellement effectués, points non vérifiés ou à relire par un enseignant.
