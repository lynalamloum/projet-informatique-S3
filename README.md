# Site pédagogique : un skill pour apprendre une notion d'informatique

[Français](#français) | [English](#english) | [Captures / Screenshots](#captures--screenshots)

![Accueil du site sur les piles, version 16](captures/v16/piles-accueil.png)

## Français

Projet informatique de L2. Ce skill pour Claude crée un cours interactif, dans un seul fichier HTML, sur une notion d'informatique : piles, listes chaînées, récursivité...

### Contenu

- `skill/` : toutes les versions du skill. La plus récente ici est `skill/v16`.
- `sites/` : les sites obtenus sans skill, puis avec chaque version.
- `captures/` : des images de ces sites, [à voir plus bas](#captures--screenshots).

| Dossier | Sites |
|---|---|
| `sites/0-sans-skill` | piles |
| `sites/v1` | piles |
| `sites/v2` à `sites/v16` | piles, listes chaînées, récursivité |

`sites/v8` contient aussi le cours en C de chaque site, en PDF. À partir de `sites/v9`, ce PDF devient une fiche de révision, plus courte. À partir de `sites/v12`, il y a aussi une fiche courte de 3 ou 4 pages.

### Utiliser le skill

1. Mettre le dossier `skill/v16` dans un fichier zip.
2. Importer ce zip dans les skills de claude.ai.
3. Dans une nouvelle conversation, demander par exemple :

> Crée un site web pédagogique sur les piles en donnant le choix entre plusieurs langages, dans un seul fichier HTML.

Le skill demande d'abord quel univers on préfère, puis crée tout le site dans cet univers. Ceux de `sites/v6` : jardin zen (récursivité), atelier de couture (listes chaînées) et vieille université (piles). Depuis la v7, l'histoire repose sur la notion elle-même : une jupe à étages à Paris (récursivité), une enquête à Londres (listes chaînées) et une lanterne de pierre dans un jardin zen (piles). Avec la v8 : une affiche qui se contient elle-même (récursivité), les pages d'un club reliées entre elles (listes chaînées) et une barque à charger sur une île (piles). Avec la v9 : des malles rangées dans des malles (récursivité), des billets cachés dans un jardin (listes chaînées) et une fiole de pierres chez une sorcière (piles). Avec la v10 : une guirlande de méduses (récursivité), l'ordre de passage d'un gala de danse (listes chaînées) et les cartes perforées d'une fusée postale (piles). Avec la v11 : les rameurs du navire Argo (récursivité), des ateliers de peintres à visiter (listes chaînées) et les disques interrompus d'un dôme (piles). Avec la v12 : un carnet de remèdes dont chaque page renvoie à la précédente (récursivité), des téléphones qui ne connaissent qu'un numéro (listes chaînées) et les bagues d'un baguier (piles). Avec la v13 : une file d'androïdes dans le noir (récursivité), des toits reliés par des câbles (listes chaînées) et les vêtements superposés d'un mannequin (piles). Avec la v14 : un cortège de lanternes dans la brume (récursivité), un film en morceaux sur des cassettes (listes chaînées) et des lectures interrompues dans une bibliothèque (piles). Avec la v15 : un secret répété et gonflé avant un bal à New York (récursivité), un roman qui circule de maison en maison en 1811 (listes chaînées) et des manteaux entassés à l'accueil d'un magazine de mode (piles). Avec la v16 : une file d'attente avant un concert à Séoul (récursivité), une recette rangée dans un mur de tiroirs à Paris (listes chaînées) et des lettres d'amour gardées dans une boîte à chapeau (piles).

Depuis la v8, on peut écrire du code C ou Python et le lancer dans la page, sans connexion. Le C passe par un petit moteur écrit pour ce skill, qui ne remplace pas gcc.

La v9 ajoute une musique douce, coupée au départ, des encadrés « Le cours » avec des définitions sourcées, et deux fonctions à écrire soi-même.

La v10 présente chaque situation avant l'exercice, impose au moins deux exemples et trois fonctions à écrire, et rassemble à la fin les erreurs à revoir.

La v11 découpe chaque situation en quatre étapes courtes, explique chaque signe du C avant de s'en servir et allège les écrans de code.

La v12 peut lire tout le cours à voix haute, avec un bouton pour réécouter, et propose un cours complet ou une révision courte. Elle demande aussi si l'on a un cours à fournir : le site sur la récursivité a été fait ainsi. Le cours fourni n'est pas dans ce dépôt.

La v13 ajoute une partie « S'entraîner », avec des flashcards, un QCM, un TD et un entraînement type partiel. Elle demande aussi si l'on a un TD à fournir et en reprend alors les exercices : c'est le cas du site sur les listes chaînées. Les documents fournis sont cités dans les sources du site, mais ne sont pas dans ce dépôt.

La v14 corrige la v13, sans nouvelle fonction. Elle reconnaît le rôle de chaque document fourni (cours, TD, corrigé ou fiche), reprend tous les exercices d'un TD dans le même ordre, vérifie que chaque explication est en face de la bonne ligne de code et améliore la mise en page des fiches. Le site sur les piles a été fait à partir d'un TD et d'une fiche fournis.

La v15 compose une musique pour chaque univers, met la musique et la fiche PDF en avant sur l'accueil et ajoute une vraie fin : les personnages remercient, un badge se complète lieu par lieu, avec une carte souvenir et un épilogue secret. Les textes du skill sont aussi plus courts. `skill/v15` contient une petite correction faite après les essais : une fois le badge complet, l'accueil mène à la fin. Dans les sites de `sites/v15`, créés avant, il faut passer par le Plan, dernier lieu, « La fin de l'histoire ».

La v16 demande des codes à écrire vraiment différents les uns des autres, simplifie l'accueil, transforme la fin en « Dernier chapitre » lu page par page, varie davantage les musiques et rend les fiches PDF plus rigoureuses : méthode, conditions de chaque fonction et « Pourquoi c'est vrai ».

Pour voir un site, télécharger son fichier HTML et l'ouvrir dans un navigateur.

### Sources

Le skill a été conçu avec l'aide de Claude. Il reprend des idées des projets suivants, sans copier leur texte ni leur code :

| Idée | Projet | Licence |
|---|---|---|
| Aide qui diminue peu à peu | GarethManning/education-agent-skills | CC BY-SA 4.0 |
| Montrer où une idée fausse casse | ywEdAi/teachable-figures | MIT, leçons en CC BY 4.0 |
| Question sur le prérequis | SenmuuuuW/universal-diagnostic-tutor-skill | MIT |
| Bouton « Je bloque » | bevibing/socrates-skill | MIT |
| Contrôle du site par un programme | kevintsai1202/teaching-site-skills | MIT |
| Modèle d'interface joint au skill | rlfordon/teaching-explainer | MIT |
| Réexpliquer avec ses mots | Bhala-Srinivash/agent-tutor-skill, Aisland-SJL/Aisland-teach | MIT |

Le Python lancé dans la page utilise [MicroPython](https://micropython.org), de Damien P. George et ses contributeurs, sous licence MIT. Il est joint au skill depuis la v8.

Le bruit de pluie joint au skill depuis la v9, et aux sites depuis la v10, vient de [« rain ambience »](https://freesound.org/people/alex36917/sounds/524605/), enregistré par alex36917 sur Freesound, sous licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr). Il a été modifié : extrait de 26 secondes, graves du vent retirés, aigus adoucis, volume égalisé, compressé en MP3 et mis en boucle. Jusqu'à la v14, le reste de la musique et des bruits est calculé par la page.

Depuis la v15, la musique est composée pour chaque univers et jouée avec de vraies notes d'instruments, enregistrées par Versilian Studios : [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE) et [Versilian Community Sample Library](https://github.com/sgossner/VCSL), sous licence CC0 1.0. Les notes ont été raccourcies, nettoyées, égalisées et compressées en MP3.

Les polices de titre viennent de Fontsource, sous licence SIL Open Font License 1.1.

---

## English

**Educational website: a skill for learning a computer science concept**

Second-year university computer science project. This skill for Claude creates an interactive lesson, in a single HTML file, on a computer science concept such as stacks, linked lists or recursion. The skill and the websites are in French.

### Contents

- `skill/`: every version of the skill. The latest one here is `skill/v16`.
- `sites/`: the websites produced without the skill, then with each version.
- `captures/`: pictures of these websites, [shown below](#captures--screenshots).

| Folder | Websites |
|---|---|
| `sites/0-sans-skill` (without the skill) | stacks |
| `sites/v1` | stacks |
| `sites/v2` to `sites/v16` | stacks, linked lists, recursion |

`sites/v8` also contains the C lesson of each website, as a PDF. From `sites/v9` on, this PDF becomes a shorter revision sheet. From `sites/v12` on, there is also a short sheet of 3 or 4 pages.

File names: `piles` means stacks, `listes-chainees` means linked lists, and `recursivite` means recursion.

### Using the skill

1. Put the `skill/v16` folder in a zip file.
2. Import that zip into your skills on claude.ai.
3. In a new conversation, ask for example:

> Crée un site web pédagogique sur les piles en donnant le choix entre plusieurs langages, dans un seul fichier HTML.

In English: "Create an educational website about stacks, with a choice of several programming languages, in a single HTML file."

The skill first asks which world you prefer, then builds the whole website in it. The ones in `sites/v6` are a zen garden (recursion), a sewing workshop (linked lists) and an old university (stacks). Since v7, the story is built on the concept itself: a tiered skirt in Paris (recursion), an investigation in London (linked lists) and a stone lantern in a zen garden (stacks). With v8: a poster that contains itself (recursion), the linked pages of a club (linked lists) and a boat to load on an island (stacks). With v9: trunks packed inside trunks (recursion), notes hidden in a garden (linked lists) and a vial of stones at a witch's house (stacks). With v10: a string of jellyfish (recursion), the running order of a ballet gala (linked lists) and the punched cards of a mail rocket (stacks). With v11: the rowers of the ship Argo (recursion), painters' studios to visit (linked lists) and the interrupted discs of a dome (stacks). With v12: a remedy notebook where each page refers to the previous one (recursion), phones that each know a single number (linked lists) and rings on a ring holder (stacks). With v13: a line of androids in the dark (recursion), rooftops linked by cables (linked lists) and the layered clothes of a mannequin (stacks). With v14: a procession of lanterns in the mist (recursion), a film split across cassettes (linked lists) and interrupted readings in a library (stacks). With v15: a secret repeated and inflated before a ball in New York (recursion), a novel passed from house to house in 1811 (linked lists) and coats piling up at the front desk of a fashion magazine (stacks). With v16: a queue before a concert in Seoul (recursion), a recipe kept in a wall of drawers in Paris (linked lists) and love letters kept in a hat box (stacks).

Since v8, you can write C or Python code and run it in the page, offline. C runs on a small engine written for this skill, which does not replace gcc.

v9 adds soft music, off by default, "Le cours" boxes with sourced definitions, and two functions to write yourself.

v10 introduces each situation before the exercise, requires at least two examples and three functions to write, and gathers the mistakes to review at the end.

v11 splits each situation into four short steps, explains each C symbol before using it and declutters the code screens.

v12 can read the whole lesson aloud, with a button to listen again, and offers a full lesson or a short revision. It also asks whether you have course notes to provide: the recursion website was made this way. Those notes are not in this repository.

v13 adds a practice section, with flashcards, a quiz, exercises and a mock exam. It also asks whether you have an exercise sheet to provide, and then uses its exercises: this is the case for the linked lists website. The documents provided are cited in the sources of the website, but are not in this repository.

v14 fixes v13, with no new feature. It identifies the role of each document provided (lesson, exercise sheet, answer key or revision sheet), keeps every exercise of a sheet in the same order, checks that each explanation faces the right line of code and improves the layout of the revision sheets. The stacks website was made from an exercise sheet and a revision sheet provided by the user.

v15 composes music for each world, makes the music and the PDF revision sheet more visible on the home page and adds a real ending: the characters say thank you, a badge is completed place by place, with a souvenir card and a secret epilogue. The texts of the skill are also shorter. `skill/v15` includes a small fix made after the tests: once the badge is complete, the home page leads to the ending. In the `sites/v15` websites, created before the fix, open the Plan, last place, "La fin de l'histoire".

v16 asks for coding exercises that really differ from one another, simplifies the home page, turns the ending into a "last chapter" read page by page, makes the music more varied and the PDF revision sheets more rigorous: method, conditions of each function and "why it is true".

To view a website, download its HTML file and open it in a browser.

### Sources

The skill was designed with the help of Claude. It builds on ideas from the following projects, without copying their text or code:

| Idea | Project | Licence |
|---|---|---|
| Support that gradually decreases | GarethManning/education-agent-skills | CC BY-SA 4.0 |
| Showing where a wrong idea breaks down | ywEdAi/teachable-figures | MIT, lessons under CC BY 4.0 |
| Question about prerequisites | SenmuuuuW/universal-diagnostic-tutor-skill | MIT |
| "I'm stuck" button | bevibing/socrates-skill | MIT |
| Checking the website with a program | kevintsai1202/teaching-site-skills | MIT |
| Interface template bundled with the skill | rlfordon/teaching-explainer | MIT |
| Explaining again in your own words | Bhala-Srinivash/agent-tutor-skill, Aisland-SJL/Aisland-teach | MIT |

Python code run in the page uses [MicroPython](https://micropython.org), by Damien P. George and contributors, under the MIT licence. It is bundled with the skill since v8.

The rain sound bundled with the skill since v9, and with the websites since v10, comes from ["rain ambience"](https://freesound.org/people/alex36917/sounds/524605/), recorded by alex36917 on Freesound, under the [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) licence. It was modified: 26-second excerpt, low wind frequencies removed, treble softened, volume evened out, compressed to MP3 and looped. Up to v14, all other music and sounds are computed by the page.

Since v15, the music is composed for each world and played with real instrument notes recorded by Versilian Studios: [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE) and [Versilian Community Sample Library](https://github.com/sgossner/VCSL), under the CC0 1.0 licence. The notes were shortened, cleaned, evened out and compressed to MP3.

The title fonts come from Fontsource, under the SIL Open Font License 1.1.

---

## Captures / Screenshots

De la plus récente à la plus ancienne. Cliquer sur une image pour l'agrandir.

*From newest to oldest. Click an image to enlarge it.*

### Version 16

Un accueil simplifié, un dernier chapitre lu page par page, des codes à écrire plus variés et des fiches plus rigoureuses. Univers demandés : to all the boys, ratatouille et new jeans.

*A simpler home page, a last chapter read page by page, more varied coding exercises and more rigorous revision sheets. Requested worlds: to all the boys, ratatouille and new jeans.*

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, accueil, v16](captures/v16/piles-accueil.png) | ![Listes chaînées, accueil, v16](captures/v16/listes-chainees-accueil.png) | ![Récursivité, accueil, v16](captures/v16/recursivite-accueil.png) |

<details>
<summary>Voir une situation / See a situation</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, situation, v16](captures/v16/piles-situation.png) | ![Listes chaînées, situation, v16](captures/v16/listes-chainees-situation.png) | ![Récursivité, situation, v16](captures/v16/recursivite-situation.png) |

</details>

<details>
<summary>Voir le code / See the code</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, code, v16](captures/v16/piles-code.png) | ![Listes chaînées, code, v16](captures/v16/listes-chainees-code.png) | ![Récursivité, code, v16](captures/v16/recursivite-code.png) |

</details>

<details>
<summary>Voir le TD / See the exercises</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, TD, v16](captures/v16/piles-td.png) | ![Listes chaînées, TD, v16](captures/v16/listes-chainees-td.png) | ![Récursivité, TD, v16](captures/v16/recursivite-td.png) |

</details>

<details>
<summary>Voir le dernier chapitre / See the last chapter</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, dernier chapitre, v16](captures/v16/piles-fin.png) | ![Listes chaînées, dernier chapitre, v16](captures/v16/listes-chainees-fin.png) | ![Récursivité, dernier chapitre, v16](captures/v16/recursivite-fin.png) |

</details>

<details>
<summary>Voir la carte souvenir / See the souvenir card</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, carte souvenir, v16](captures/v16/piles-carte.png) | ![Listes chaînées, carte souvenir, v16](captures/v16/listes-chainees-carte.png) | ![Récursivité, carte souvenir, v16](captures/v16/recursivite-carte.png) |

</details>

<details>
<summary>Voir la fiche en PDF / See the PDF revision sheet</summary>

![Deux pages du PDF sur la récursivité, v16](captures/v16/recursivite-pdf.png)

</details>

### Version 15

Une musique composée pour chaque univers et une vraie fin, avec un badge, une carte souvenir et un épilogue secret. Univers : magazine de mode à New York, village anglais de 1811 et bal dans l'Upper East Side.

*Music composed for each world and a real ending, with a badge, a souvenir card and a secret epilogue. Worlds: fashion magazine in New York, English village in 1811 and ball on the Upper East Side.*

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, accueil, v15](captures/v15/piles-accueil.png) | ![Listes chaînées, accueil, v15](captures/v15/listes-chainees-accueil.png) | ![Récursivité, accueil, v15](captures/v15/recursivite-accueil.png) |

<details>
<summary>Voir une situation / See a situation</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, situation, v15](captures/v15/piles-situation.png) | ![Listes chaînées, situation, v15](captures/v15/listes-chainees-situation.png) | ![Récursivité, situation, v15](captures/v15/recursivite-situation.png) |

</details>

<details>
<summary>Voir le code / See the code</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, code, v15](captures/v15/piles-code.png) | ![Listes chaînées, code, v15](captures/v15/listes-chainees-code.png) | ![Récursivité, code, v15](captures/v15/recursivite-code.png) |

</details>

<details>
<summary>Voir le TD / See the exercises</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, TD, v15](captures/v15/piles-td.png) | ![Listes chaînées, TD, v15](captures/v15/listes-chainees-td.png) | ![Récursivité, TD, v15](captures/v15/recursivite-td.png) |

</details>

<details>
<summary>Voir la fin / See the ending</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, fin, v15](captures/v15/piles-fin.png) | ![Listes chaînées, fin, v15](captures/v15/listes-chainees-fin.png) | ![Récursivité, fin, v15](captures/v15/recursivite-fin.png) |

</details>

<details>
<summary>Voir la fiche en PDF / See the PDF revision sheet</summary>

![Deux pages du PDF sur la récursivité, v15](captures/v15/recursivite-pdf.png)

</details>

### Version 14

Des corrections, sans nouvelle fonction : un TD fourni est repris en entier, et les fiches sont mieux mises en page. Univers demandés : light academia, vaporwave et ghibli.

*Fixes, with no new feature: an exercise sheet provided by the user is kept in full, and the revision sheets have a better layout. Requested worlds: light academia, vaporwave and ghibli.*

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, accueil, v14](captures/v14/piles-accueil.png) | ![Listes chaînées, accueil, v14](captures/v14/listes-chainees-accueil.png) | ![Récursivité, accueil, v14](captures/v14/recursivite-accueil.png) |

<details>
<summary>Voir une situation / See a situation</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, situation, v14](captures/v14/piles-situation.png) | ![Listes chaînées, situation, v14](captures/v14/listes-chainees-situation.png) | ![Récursivité, situation, v14](captures/v14/recursivite-situation.png) |

</details>

<details>
<summary>Voir le code / See the code</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, code, v14](captures/v14/piles-code.png) | ![Listes chaînées, code, v14](captures/v14/listes-chainees-code.png) | ![Récursivité, code, v14](captures/v14/recursivite-code.png) |

</details>

<details>
<summary>Voir le TD / See the exercises</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, TD, v14](captures/v14/piles-td.png) | ![Listes chaînées, TD, v14](captures/v14/listes-chainees-td.png) | ![Récursivité, TD, v14](captures/v14/recursivite-td.png) |

</details>

<details>
<summary>Voir la fiche courte en PDF / See the short PDF revision sheet</summary>

![Deux pages du PDF sur les piles, v14](captures/v14/piles-pdf.png)

</details>

### Version 13

Une partie « S'entraîner » réunit flashcards, QCM et TD, et les six lieux se voient dès l'accueil. Univers demandés : acubi, spiderverse et detroit: become human.

*A practice section brings together flashcards, a quiz and exercises, and all six places are visible on the home page. Requested worlds: acubi, spiderverse and detroit: become human.*

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, accueil, v13](captures/v13/piles-accueil.png) | ![Listes chaînées, accueil, v13](captures/v13/listes-chainees-accueil.png) | ![Récursivité, accueil, v13](captures/v13/recursivite-accueil.png) |

<details>
<summary>Voir une situation / See a situation</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, situation, v13](captures/v13/piles-situation.png) | ![Listes chaînées, situation, v13](captures/v13/listes-chainees-situation.png) | ![Récursivité, situation, v13](captures/v13/recursivite-situation.png) |

</details>

<details>
<summary>Voir le code / See the code</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, code, v13](captures/v13/piles-code.png) | ![Listes chaînées, code, v13](captures/v13/listes-chainees-code.png) | ![Récursivité, code, v13](captures/v13/recursivite-code.png) |

</details>

<details>
<summary>Voir le TD / See the exercises</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, TD, v13](captures/v13/piles-td.png) | ![Listes chaînées, TD, v13](captures/v13/listes-chainees-td.png) | ![Récursivité, TD, v13](captures/v13/recursivite-td.png) |

</details>

<details>
<summary>Voir la fiche courte en PDF / See the short PDF revision sheet</summary>

![Deux pages du PDF sur les piles, v13](captures/v13/piles-pdf.png)

</details>

### Version 12

Le cours peut être lu à voix haute, et l'accueil propose le cours complet ou une révision courte. Univers demandés : celestial whimsigoth, heisei retro et les carnets de l'apothicaire.

*The lesson can be read aloud, and the home page offers the full lesson or a short revision. Requested worlds: celestial whimsigoth, heisei retro and the apothecary diaries.*

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, accueil, v12](captures/v12/piles-accueil.png) | ![Listes chaînées, accueil, v12](captures/v12/listes-chainees-accueil.png) | ![Récursivité, accueil, v12](captures/v12/recursivite-accueil.png) |

<details>
<summary>Voir une situation / See a situation</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, situation, v12](captures/v12/piles-situation.png) | ![Listes chaînées, situation, v12](captures/v12/listes-chainees-situation.png) | ![Récursivité, situation, v12](captures/v12/recursivite-situation.png) |

</details>

<details>
<summary>Voir le code / See the code</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, code, v12](captures/v12/piles-code.png) | ![Listes chaînées, code, v12](captures/v12/listes-chainees-code.png) | ![Récursivité, code, v12](captures/v12/recursivite-code.png) |

</details>

<details>
<summary>Voir la fiche courte en PDF / See the short PDF revision sheet</summary>

![Deux pages du PDF sur les piles, v12](captures/v12/piles-pdf.png)

</details>

### Version 11

Chaque situation avance en quatre étapes courtes, et les écrans de code sont plus clairs. Univers demandés : frutiger aero, parisian bohemian et greek mythology.

*Each situation moves forward in four short steps, and the code screens are clearer. Requested worlds: frutiger aero, parisian bohemian and greek mythology.*

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, accueil, v11](captures/v11/piles-accueil.png) | ![Listes chaînées, accueil, v11](captures/v11/listes-chainees-accueil.png) | ![Récursivité, accueil, v11](captures/v11/recursivite-accueil.png) |

<details>
<summary>Voir une situation / See a situation</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, situation, v11](captures/v11/piles-situation.png) | ![Listes chaînées, situation, v11](captures/v11/listes-chainees-situation.png) | ![Récursivité, situation, v11](captures/v11/recursivite-situation.png) |

</details>

<details>
<summary>Voir le code / See the code</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, code, v11](captures/v11/piles-code.png) | ![Listes chaînées, code, v11](captures/v11/listes-chainees-code.png) | ![Récursivité, code, v11](captures/v11/recursivite-code.png) |

</details>

<details>
<summary>Voir la fiche en PDF / See the PDF revision sheet</summary>

![Deux pages du PDF sur les piles, v11](captures/v11/piles-pdf.png)

</details>

### Version 10

Chaque situation est expliquée avant l'exercice, on écrit au moins trois fonctions et on revoit ses erreurs à la fin. Univers demandés : rétro-futuriste, ballerina et ocean dreamcore.

*Each situation is explained before the exercise, you write at least three functions and review your mistakes at the end. Requested worlds: retro-futuristic, ballerina and ocean dreamcore.*

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, accueil, v10](captures/v10/piles-accueil.png) | ![Listes chaînées, accueil, v10](captures/v10/listes-chainees-accueil.png) | ![Récursivité, accueil, v10](captures/v10/recursivite-accueil.png) |

<details>
<summary>Voir une situation / See a situation</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, situation, v10](captures/v10/piles-situation.png) | ![Listes chaînées, situation, v10](captures/v10/listes-chainees-situation.png) | ![Récursivité, situation, v10](captures/v10/recursivite-situation.png) |

</details>

<details>
<summary>Voir le code / See the code</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, code, v10](captures/v10/piles-code.png) | ![Listes chaînées, code, v10](captures/v10/listes-chainees-code.png) | ![Récursivité, code, v10](captures/v10/recursivite-code.png) |

</details>

<details>
<summary>Voir la fiche en PDF / See the PDF revision sheet</summary>

![Deux pages du PDF sur les piles, v10](captures/v10/piles-pdf.png)

</details>

### Version 9

De la musique, des définitions sourcées, deux fonctions à écrire et une fiche de révision en PDF. Univers : maison de sorcière, cottage aux fraises et château d'apprentis sorciers.

*Music, sourced definitions, two functions to write and a PDF revision sheet. Worlds: a witch's house, a strawberry cottage and a castle of apprentice wizards.*

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, accueil, v9](captures/v9/piles-accueil.png) | ![Listes chaînées, accueil, v9](captures/v9/listes-chainees-accueil.png) | ![Récursivité, accueil, v9](captures/v9/recursivite-accueil.png) |

<details>
<summary>Voir le code / See the code</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, code, v9](captures/v9/piles-code.png) | ![Listes chaînées, code, v9](captures/v9/listes-chainees-code.png) | ![Récursivité, code, v9](captures/v9/recursivite-code.png) |

</details>

<details>
<summary>Voir la fiche en PDF / See the PDF revision sheet</summary>

![Deux pages du PDF sur les piles, v9](captures/v9/piles-pdf.png)

</details>

### Version 8

On écrit son code et on le lance dans la page, en C ou en Python. Univers demandés : mediterranean summer, y2k et art indie.

*You write code and run it in the page, in C or Python. Requested worlds: mediterranean summer, y2k and indie art.*

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, accueil, v8](captures/v8/piles-accueil.png) | ![Listes chaînées, accueil, v8](captures/v8/listes-chainees-accueil.png) | ![Récursivité, accueil, v8](captures/v8/recursivite-accueil.png) |

<details>
<summary>Voir le code / See the code</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, code, v8](captures/v8/piles-code.png) | ![Listes chaînées, code, v8](captures/v8/listes-chainees-code.png) | ![Récursivité, code, v8](captures/v8/recursivite-code.png) |

</details>

<details>
<summary>Voir le cours en PDF / See the PDF lesson</summary>

![Deux pages du PDF sur les piles, v8](captures/v8/piles-pdf.png)

</details>

### Version 7

L'histoire repose sur la notion : lanterne de pierre à démonter, enquête à Londres, jupe à étages.

*The story is built on the concept: a stone lantern to dismantle, an investigation in London, a tiered skirt.*

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, accueil, v7](captures/v7/piles-accueil.png) | ![Listes chaînées, accueil, v7](captures/v7/listes-chainees-accueil.png) | ![Récursivité, accueil, v7](captures/v7/recursivite-accueil.png) |

<details>
<summary>Voir le code / See the code</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, code, v7](captures/v7/piles-code.png) | ![Listes chaînées, code, v7](captures/v7/listes-chainees-code.png) | ![Récursivité, code, v7](captures/v7/recursivite-code.png) |

</details>

### Version 6

Tout le site prend l'univers demandé : dark academia, atelier de couture, jardin zen.

*The whole website takes on the requested world: dark academia, a sewing workshop, a zen garden.*

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, accueil, v6](captures/v6/piles-accueil.png) | ![Listes chaînées, accueil, v6](captures/v6/listes-chainees-accueil.png) | ![Récursivité, accueil, v6](captures/v6/recursivite-accueil.png) |

<details>
<summary>Voir le code / See the code</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, code, v6](captures/v6/piles-code.png) | ![Listes chaînées, code, v6](captures/v6/listes-chainees-code.png) | ![Récursivité, code, v6](captures/v6/recursivite-code.png) |

</details>

### Version 5

De nouveaux exemples (allée de voitures, jeu de piste, file de cinéma) et des lignes à exécuter soi-même.

*New examples (a car lane, a treasure hunt, a cinema queue), and lines to execute yourself.*

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, accueil, v5](captures/v5/piles-accueil.png) | ![Listes chaînées, accueil, v5](captures/v5/listes-chainees-accueil.png) | ![Récursivité, accueil, v5](captures/v5/recursivite-accueil.png) |

<details>
<summary>Voir le code / See the code</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, code, v5](captures/v5/piles-code.png) | ![Listes chaînées, code, v5](captures/v5/listes-chainees-code.png) | ![Récursivité, code, v5](captures/v5/recursivite-code.png) |

</details>

### Version 4

Première version avec un modèle d'interface commun. Le code avance à côté du dessin de la mémoire.

*First version with a shared interface template. The code runs next to a drawing of the memory.*

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, accueil, v4](captures/v4/piles-accueil.png) | ![Listes chaînées, accueil, v4](captures/v4/listes-chainees-accueil.png) | ![Récursivité, accueil, v4](captures/v4/recursivite-accueil.png) |

<details>
<summary>Voir le code / See the code</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, code, v4](captures/v4/piles-code.png) | ![Listes chaînées, code, v4](captures/v4/listes-chainees-code.png) | ![Récursivité, code, v4](captures/v4/recursivite-code.png) |

</details>

### Version 3

Chaque site part d'une question, et l'ambiance se choisit.

*Each website starts from a question, and the look can be changed.*

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, accueil, v3](captures/v3/piles-accueil.png) | ![Listes chaînées, accueil, v3](captures/v3/listes-chainees-accueil.png) | ![Récursivité, accueil, v3](captures/v3/recursivite-accueil.png) |

<details>
<summary>Voir le code / See the code</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, code, v3](captures/v3/piles-code.png) | ![Listes chaînées, code, v3](captures/v3/listes-chainees-code.png) | ![Récursivité, code, v3](captures/v3/recursivite-code.png) |

</details>

### Version 2

On manipule un objet du quotidien avant de voir le code : assiettes, train, poupées russes.

*An everyday object comes before the code: plates, a train, nesting dolls.*

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, accueil, v2](captures/v2/piles-accueil.png) | ![Listes chaînées, accueil, v2](captures/v2/listes-chainees-accueil.png) | ![Récursivité, accueil, v2](captures/v2/recursivite-accueil.png) |

<details>
<summary>Voir le code / See the code</summary>

| Piles / stacks | Listes chaînées / linked lists | Récursivité / recursion |
|---|---|---|
| ![Piles, code, v2](captures/v2/piles-code.png) | ![Listes chaînées, code, v2](captures/v2/listes-chainees-code.png) | ![Récursivité, code, v2](captures/v2/recursivite-code.png) |

</details>

### Version 1

Première version du skill, essayée sur les piles.

*First version of the skill, tried on stacks.*

| Le problème / The problem | Le code / The code |
|---|---|
| ![Le problème / The problem](captures/v1/piles-probleme.png) | ![Le code / The code](captures/v1/piles-code.png) |

### Sans skill / Without the skill

Le point de départ, pour comparer.

*The starting point, for comparison.*

| Accueil / Home | Le code / The code |
|---|---|
| ![Accueil / Home](captures/0-sans-skill/piles-accueil.png) | ![Le code / The code](captures/0-sans-skill/piles-code.png) |
