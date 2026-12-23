# Site pédagogique : un skill pour apprendre une notion d'informatique

[Français](#français) | [English](#english)

## Français

Projet informatique de L2. Ce skill pour Claude crée un cours interactif, dans un seul fichier HTML, sur une notion d'informatique : piles, listes chaînées, récursivité...

### Contenu

- `skill/` : toutes les versions du skill. La plus récente ici est `skill/v7`.
- `sites/` : les sites obtenus sans skill, puis avec chaque version.

| Dossier | Sites |
|---|---|
| `sites/0-sans-skill` | piles |
| `sites/v1` | piles |
| `sites/v2` à `sites/v7` | piles, listes chaînées, récursivité |

### Utiliser le skill

1. Mettre le dossier `skill/v7` dans un fichier zip.
2. Importer ce zip dans les skills de claude.ai.
3. Dans une nouvelle conversation, demander par exemple :

> Crée un site web pédagogique sur les piles en donnant le choix entre plusieurs langages, dans un seul fichier HTML.

Le skill demande d'abord quel univers on préfère, puis crée tout le site dans cet univers. Ceux de `sites/v6` : jardin zen (récursivité), atelier de couture (listes chaînées) et vieille université (piles). Depuis la v7, l'histoire repose sur la notion elle-même : une jupe à étages à Paris (récursivité), une enquête à Londres (listes chaînées) et une lanterne de pierre dans un jardin zen (piles).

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

Les polices de titre viennent de Fontsource, sous licence SIL Open Font License 1.1.

---

## English

**Educational website: a skill for learning a computer science concept**

Second-year university computer science project. This skill for Claude creates an interactive lesson, in a single HTML file, on a computer science concept such as stacks, linked lists or recursion. The skill and the websites are in French.

### Contents

- `skill/`: every version of the skill. The latest one here is `skill/v7`.
- `sites/`: the websites produced without the skill, then with each version.

| Folder | Websites |
|---|---|
| `sites/0-sans-skill` (without the skill) | stacks |
| `sites/v1` | stacks |
| `sites/v2` to `sites/v7` | stacks, linked lists, recursion |

File names: `piles` means stacks, `listes-chainees` means linked lists, and `recursivite` means recursion.

### Using the skill

1. Put the `skill/v7` folder in a zip file.
2. Import that zip into your skills on claude.ai.
3. In a new conversation, ask for example:

> Crée un site web pédagogique sur les piles en donnant le choix entre plusieurs langages, dans un seul fichier HTML.

In English: "Create an educational website about stacks, with a choice of several programming languages, in a single HTML file."

The skill first asks which world you prefer, then builds the whole website in it. The ones in `sites/v6` are a zen garden (recursion), a sewing workshop (linked lists) and an old university (stacks). Since v7, the story is built on the concept itself: a tiered skirt in Paris (recursion), an investigation in London (linked lists) and a stone lantern in a zen garden (stacks).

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

The title fonts come from Fontsource, under the SIL Open Font License 1.1.
