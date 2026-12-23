// Usage : node nouveau.cjs <monde> site.html
// Copie le modèle, choisit le monde et retire les polices des autres mondes. Mondes prêts : biblio, boulangerie, serre, station, cafe, arcade, phare, concert, sobre. Pour un monde inventé, donner le monde prêt le plus proche : sa police est gardée.
const fs = require('fs'), path = require('path'), [, , m, sortie] = process.argv, prets = ['biblio', 'boulangerie', 'serre', 'station', 'cafe', 'arcade', 'phare', 'concert', 'sobre'];
if (!prets.includes(m) || !sortie) { console.error('Usage : node nouveau.cjs <' + prets.join('|') + '> site.html'); process.exit(1); }
if (fs.existsSync(sortie)) { console.error(sortie + ' existe déjà : choisir un autre nom.'); process.exit(1); }
let h = fs.readFileSync(path.join(__dirname, '../assets/modele.html'), 'utf8'); h = h.replace(/@font-face\{font-family:"u-(\w+)"[^\n]*\n/g, (x, n) => n === m ? x : '').replace(/monde: 'arcade'/, `monde: '${m}'`);
fs.writeFileSync(sortie, h); console.log(`${sortie} est prêt (${Math.round(h.length / 1024)} ko). Remplacer maintenant style-cours et cours.`);
