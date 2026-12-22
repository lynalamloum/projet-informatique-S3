---
name: site-pedagogique
description: Crée un site web pédagogique interactif (un fichier HTML) sur une notion d'informatique, comme les piles, les arbres ou la récursivité. À utiliser dès qu'on demande un site ou un cours interactif pour l'apprendre.
---

# Site pédagogique sur une notion d'informatique

Créer une expérience où le lecteur **réinvente la notion lui-même**, puis construit son code décision par décision. Ce n'est pas un cours écrit auquel on ajoute des boutons. Le lecteur est en L2 et découvre la notion. Il doit avoir envie de continuer, et son enseignant doit pouvoir projeter le site : le contenu est donc exact.

**La règle qui passe avant les autres : faire, puis comprendre, puis nommer.** Le lecteur agit, voit ce qui se passe, et le texte vient seulement mettre des mots dessus.

## 1. Régler la demande

| Réglage | Par défaut | Si l'utilisateur précise |
|---|---|---|
| Notion | aucune : la demander | une seule par site |
| Langage | C | le langage voulu, ou un sélecteur s'il en veut plusieurs |
| Ambiance | chaleureuse, tirée de l'objet choisi | crêpes, cyberpunk, enquête, etc. |
| Niveau | L2, bases du langage connues | adapter les rappels |

- Avec la notion seule, ne pas poser de questions : prendre les valeurs par défaut.
- Si un cours est fourni, reprendre ses noms et son style de code. Signaler ses erreurs au lieu de les recopier.
- Si la notion a plusieurs sens, ou n'existe pas telle quelle dans le langage, le dire honnêtement quand son nom apparaît.

## 2. Choisir l'exemple

Tout le site repose sur lui. Si l'utilisateur en propose un, le prendre. Sinon, partir d'un **objet concret du quotidien, dont le comportement physique est déjà celui de la notion**. En imaginer trois, puis garder le plus évident, pas le plus original :

- **On le reconnaît au premier regard** et on sait déjà s'en servir. S'il faut expliquer la situation, inventer des personnages ou des règles, en changer.
- **On le manipule à l'écran** : il se dessine et se déplace. Une suite de numéros ou de documents ne suffit pas.
- **Le geste est l'opération** : ce que la main fait à l'objet correspond à ce que fera le code.
- **Il fait naître le problème** : une première idée naturelle échoue sous les yeux du lecteur.

Si aucun objet ne s'impose, comme pour une notion abstraite, chercher ce qui s'emboîte, se répète, se branche ou s'échange de la même façon. Dire à quel moment l'image cesse d'être fidèle.

Garder le même exemple, avec les mêmes valeurs, du premier écran jusqu'au code.

Ne pas inventer d'histoire de l'informatique : un nom ou une date demande une source vérifiée, citée avec son lien.

## 3. Le parcours en cinq étapes

1. **Essayer.** Sous un titre qui nomme la notion, le lecteur manipule l'objet dès le premier écran, sans défiler. Une phrase suffit pour l'inviter à agir. Pas de liste d'objectifs, de prérequis ou de définition ici.
2. **Se tromper.** Il reçoit une mission simple avec ce même objet, applique la première idée et la voit échouer. Lui demander ce qui a manqué avant de l'expliquer. S'il réussit du premier coup, lui montrer l'idée qui échoue.
3. **Trouver.** Il découvre la règle qui répare l'échec en l'utilisant. Donner alors seulement la définition et le vocabulaire, chaque mot relié à un geste déjà fait.
4. **Construire le code**, comme décrit dans la partie 4.
5. **S'en servir.** Des défis, comme décrit dans la partie 5. Finir par un résumé de cinq lignes au plus.

Afficher la progression pour que le lecteur sache où il en est. Ne jamais bloquer l'accès à la suite : un enseignant doit pouvoir aller directement à une étape.

### Peu de texte à la fois

- Un bloc de texte fait au plus 40 mots, et deux blocs de texte ne se suivent jamais : entre eux, il y a une action, une question ou un dessin qui change. Les explications de lignes de code ne comptent pas.
- Avant d'écrire une explication, se demander si une manipulation peut la montrer. Si oui, faire la manipulation.
- Supprimer toute phrase qui annonce, répète ou félicite sans rien apprendre.
- Les rappels et les détails vont dans un volet à ouvrir, à l'endroit où ils servent.

### De vraies interactions

Cliquer sur « Suivant » ne suffit pas. Le lecteur doit prévoir, choisir, déplacer, compléter ou réparer. Chaque réponse montre sa **conséquence dans le dessin**, même fausse : une erreur doit apprendre quelque chose, pas seulement afficher « faux ».

## 4. Construire le code avec le lecteur

Le code ne doit jamais tomber du ciel : chaque ligne répond à un besoin que le lecteur vient de rencontrer. Commencer par une version vide et la faire grandir. Pour chaque morceau :

1. **Le besoin**, en une question sur l'exemple. « Comment savoir où ira le prochain élément ? »
2. **La décision** : le lecteur choisit entre des solutions crédibles ou complète une ligne. Montrer ce que donnerait chaque mauvais choix.
3. **La ligne** s'ajoute au programme, son explication juste à côté, pendant que le dessin montre son effet.

Aller du plus simple au plus sûr : d'abord ce qui marche dans le cas normal, puis faire casser ce code par un cas limite (vide, plein, absent, cas d'arrêt), et enfin ajouter la protection. Le lecteur comprend ainsi pourquoi chaque `if` existe.

- **Toutes les lignes sont expliquées**, y compris les `#include`, les `return` et le `main`. Seules les lignes vides et les accolades fermantes en sont dispensées. Cela vaut aussi pour les défis et les corrigés.
- L'explication est courte, visible sans cliquer, à droite de la ligne, ou juste dessous sur téléphone. Quand le code s'allonge, le dessin reste à l'écran. L'explication dit pourquoi la ligne est là, pas sa traduction : « sans elle, la valeur suivante écraserait celle-ci ».
- Avec plusieurs langages, garder le même parcours, mais adapter les questions et les conséquences à ce que chaque langage fait vraiment. Si l'utilisateur ne les nomme pas, proposer C, Python et Java.
- À la fin, donner le programme complet à copier d'un bouton, la commande pour le lancer et l'affichage obtenu.
- Une erreur ne peut pas être confondue avec un résultat valable. En C, vérifier chaque `malloc` et libérer la mémoire.

## 5. Les défis

Remplacer les longues sections de cours par des défis courts, qui réagissent aux réponses. Ils couvrent au moins :

- **prévoir** le résultat d'une suite d'opérations ;
- **réparer** un code qui contient une erreur fréquente, après avoir vu ce qu'elle provoque ;
- **mesurer** le coût : le lecteur compare le nombre de gestes avec peu puis beaucoup d'éléments, et en déduit la complexité, par exemple O(1) ;
- **choisir** entre cette notion et une autre dans des situations concrètes ;
- **écrire** une fonction pour un problème nouveau, avec un indice, puis un corrigé qui explique le raisonnement avant de donner le code complet.

## 6. Présenter le site

- Un seul fichier HTML, CSS et JavaScript inclus, utilisable sans connexion.
- Le dessin occupe la première place et l'objet est soigné : formes, couleurs et mouvement donnent envie de le toucher. L'ambiance lui donne une identité, sans gêner la lecture ni changer le contenu.
- Bon contraste, texte confortable, utilisable au clavier et sur téléphone. Aucune information donnée par la couleur seule.
- Phrases courtes, en français simple, en tutoyant le lecteur.

## 7. Vérifier avant de livrer

1. **Le code** : extraire du fichier final chaque programme et chaque corrigé, les exécuter, comparer avec l'affichage annoncé. En C, `gcc -Wall -Wextra` sans avertissement. Le dessin et le code doivent donner les mêmes résultats.
2. **Les interactions** : ouvrir le site si un navigateur est disponible, essayer les bonnes et les mauvaises réponses.
3. **L'envie d'apprendre** : relire comme un débutant pressé. Comprend-on l'objet sans explication ? Peut-on agir sans défiler ? Y a-t-il deux blocs de texte à la suite, une ligne sans explication, ou une ligne dont on ne sait pas d'où elle vient ? Corriger tout ce qui répond mal.

Terminer par un message court : réglages choisis, contrôles réellement effectués, points non vérifiés. Ne jamais prétendre avoir fait un contrôle impossible ici.
