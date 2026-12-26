# Composer la musique de l'univers

Chaque site a sa propre musique, écrite pour son lieu. Aucun morceau tout prêt n'existe ici, et celui du modèle ne se reprend pas : le contrôle le refuse. La page joue la partition avec de vraies notes enregistrées, posées sur un fond de sons longs. Elle est coupée au départ, et baisse d'elle-même quand la voix parle.

**Le calme passe avant l'originalité.** Le lecteur révise pendant qu'elle joue : si on la remarque trop, elle a tort.

## La méthode

1. **Écouter le lieu.** En une phrase : qu'est-ce qui bouge ici, à quelle vitesse, en quelle matière, et qu'en garde la musique ? C'est `lieu`. « Doux et lent » convient à tout, donc ne dit rien.
2. **En tirer le mouvement.** C'est lui qui distingue le plus deux lieux :
   - rien ne bouge : aucun rythme, des notes tenues qui se relaient, `salle: 'immense'`, `fond` renforcé ;
   - ça se balance : six temps, un motif qui monte puis redescend ;
   - quelqu'un prend son temps : accords posés et laissés sonner, une mélodie, un autre instrument qui répond ;
   - ça tourne ou ça travaille : un motif dont la longueur ne tombe pas juste dans la mesure (`tourne: true`).

   Un autre lieu peut demander un autre mouvement : le chercher.
3. **Choisir deux ou trois matières** parmi les instruments, d'après ce dont le lieu est fait.
4. **Écrire les accords** par phrases de huit mesures : A, A, un B différent, puis A. Chaque phrase revient se poser sur l'accord de repos. Une note commune à deux accords reste à sa place : c'est ce qui rend le fond continu.
5. **Écrire la mélodie en dernier**, rare et chantable : des notes longues prises dans l'accord, des pas courts, des mesures vides entre les phrases. Elle se pose à la fin.
6. **Relire sans le titre** : à quel lieu pense-t-on ? Si la réponse est « n'importe lequel », reprendre au point 1.

## Ce qui rend une musique stressante

Des musiques d'une ancienne version ont été jugées stressantes par quelqu'un qui les écoutait. Ce qui a été changé depuis :
- mélodie tirée au hasard, qui ne se pose jamais : l'écrire, et la finir ;
- même accompagnement à chaque mesure : deux ou trois motifs, le dernier plus vide ;
- couleur sombre tout du long : gamme majeure par défaut. Mineure seulement si le lieu le demande vraiment, et elle se pose quand même ;
- notes graves, déformées par un ordinateur : rien sous F3 ;
- notes aiguës et sèches : rien au-dessus de E5 ;
- deux notes voisines d'un demi-ton tenues ensemble ;
- imitation littérale qui fatigue : tic-tac, bip, goutte, sirène.

Pas de paroles : elles gênent la lecture et la mémoire ([étude de 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10162369/)). Sans paroles, l'effet est le plus souvent nul ([revue de 95 articles](https://journals.sagepub.com/doi/10.1177/20592043221134392)). Ne jamais dire que la musique aide à apprendre. Ne jamais reprendre une mélodie existante, même pour un univers tiré d'une œuvre : en garder l'humeur.

## La partition : `son`, dans `monde`

Exemple de syntaxe, trop court pour servir :
```js
son: {
  lieu: 'Ce qui bouge ici, à quelle vitesse, en quelle matière, et ce que la musique en garde.',
  battement: 60, temps: 4,              // temps par minute, temps par mesure
  salle: 'grande',                      // petite, grande, immense
  accords: ['G3 B3 D4 G4', 'A3 C4 E4'], // un par mesure, trois ou quatre notes, de la plus grave à la plus aiguë
  tenus: ['violoncelles', 'altos'],     // facultatif : vraies cordes qui doublent le fond, de la voix grave à la voix aiguë
  parties: [{ avec: 'harpe', pas: 1, motifs: ['0 1 2 3', '0 2 . 1', '0 . . .'] }],
  melodies: [{ avec: 'flute', notes: ' | | 0:D5:3 | 0:B4:2 2:G4:2' }]
}
```
- **Notes** : `C` do, `D` ré, `E` mi, `F` fa, `G` sol, `A` la, `B` si, puis `#` ou `b`, puis l'octave. De `F3` à `E5`.
- **`motifs`** : un chiffre est la place d'une note dans l'accord de la mesure, `0` la plus grave ; `012` les joue ensemble ; `.` est un silence. `pas` : la durée d'une case, en temps (`.5` pour un demi-temps). Les motifs alternent, et **le dernier est gardé pour la fin de chaque phrase de huit mesures**. `tourne: true` fait courir le premier d'une mesure à l'autre.
- **`notes`** : une mesure entre deux `|`, chaque note `temps:note:durée`, le premier temps vaut 0. Mesure vide : silence.
- Facultatifs : `mesures: [8, 16]` sur une partie, `force` (1 par défaut) et `pan` (de -0.5 à 0.5) sur une partie ou une mélodie, `fond` (1 par défaut, 2 quand il porte tout), `swing: true`, `bruit: 'pluie'` seulement s'il pleut vraiment dans l'histoire.
- Un tableau se répète avec JavaScript : `const A = […], B = […]` avant `COURS`, puis `accords: [...A, ...A, ...B, ...A]`.

| Instrument | Son | Convient pour |
|---|---|---|
| `piano` | vrai piano, joué doucement | accords posés, mélodie |
| `lames` | vibraphone, mailloches douces | motifs légers |
| `carillon` | tubes accordés, longs | notes rares |
| `harpe` | petite harpe | motifs qui coulent |
| `flute` | flûte à bec | mélodie |
| `clarinette` | clarinette, notes longues | mélodie, réponse |
| `violoncelles`, `altos`, `violons` | groupes de cordes tenues | `tenus` |
| `metal`, `verre` | métal à l'archet, verre frotté | notes tenues, lieux immobiles |

## Les limites vérifiées

De 60 à 130 secondes avant la reprise, mesures de 2,4 secondes au moins, 3,4 notes par seconde au plus, trois accords différents au moins, un à quatre instruments. Le contrôle vérifie aussi l'étendue, les demi-tons, les motifs, la fin de la mélodie, puis le niveau et ce qui se perd sur un petit haut-parleur. **Il ne sait pas si c'est beau** : le dire à l'utilisateur, et l'inviter à écouter.

`finir.cjs` joint seulement les notes utiles : environ 400 à 700 ko. Un instrument de plus ou la pluie alourdissent le site. Les crédits s'affichent seuls dans Réglages et Sources : ne pas les retirer, celui de la pluie est exigé par sa licence (`assets/CREDITS.md`).
