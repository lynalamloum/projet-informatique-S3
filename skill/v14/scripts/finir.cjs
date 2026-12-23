// Usage : node finir.cjs site.html
// À lancer avant verifier.cjs, et après chaque correction. 1. joint de quoi lancer du Python si le cours en propose, et le son de la pluie si l'univers en a une ; 2. fabrique deux PDF par langage, la fiche complète et la fiche courte, et les range dans la page. Des copies restent dans le dossier <site>-pdf pour être relues.
const fs = require('fs'), path = require('path'), zlib = require('zlib'), navigateur = require('./navigateur.cjs');
(async () => {
  const site = path.resolve(process.argv[2] || 'site.html'); let html = fs.readFileSync(site, 'utf8');
  const bloc = (id, attributs, texte) => { const debut = html.indexOf(`<script id="${id}"`); if (debut >= 0) html = html.slice(0, debut) + html.slice(html.indexOf('</script>\n', debut) + 10); if (texte) { const i = html.lastIndexOf('<script id="moteur">'); html = html.slice(0, i) + `<script id="${id}" ${attributs}>${texte}</script>\n` + html.slice(i); } };
  { const m = html.match(/<script id="preuves"[^>]*data-cours="(\w+)"/); if (m && m[1] !== navigateur.empreinte(html)) bloc('preuves'); } // le cours a changé : ses programmes sont à relancer
  bloc('pdf'); fs.writeFileSync(site, html); const nav = await navigateur();
  const langues = html.match(/<script id="cours">([\s\S]*?)<\/script>/)[1].match(/langages\s*:\s*\{([^}]*)\}/)?.[1] || ''; bloc('python', 'type="text/plain"', /\bpy\s*:/.test(langues) ? fs.readFileSync(path.join(__dirname, '../assets/python.txt'), 'utf8').trim() : ''); fs.writeFileSync(site, html);
  const pluie = () => bloc('pluie', 'type="text/plain"', fs.readFileSync(path.join(__dirname, '../assets/pluie.txt'), 'utf8').trim());
  if (!nav && /['"`](?:pluie|cafe)['"`]/.test(html.match(/<script id="cours">([\s\S]*?)<\/script>/)[1])) { pluie(); fs.writeFileSync(site, html); }
  if (!nav) return console.log('NON FAIT : pas de navigateur ici, donc pas de PDF rangé dans la page. Le bouton ouvrira la fenêtre d’impression : le dire à l’utilisateur.');
  const g = await nav.newPage({ viewport: { width: 1000, height: 900 } }), erreurs = [], dossier = site.replace(/\.html?$/, '') + '-pdf', pdf = {}; g.on('pageerror', e => erreurs.push(e.message)); await g.goto('file://' + site); if (await g.evaluate(() => jeu() && Son.fond() === 'pluie').catch(() => false)) pluie(); else bloc('pluie'); fs.mkdirSync(dossier, { recursive: true });
  { const noms = id => new Set([...(html.match(new RegExp(`<script id="${id}">([\\s\\S]*?)</script>`))?.[1] || '').matchAll(/^(?:async )?(?:const|let|var|function) +([\w$]+)/gm)].map(m => m[1])), pris = new Set([...noms('univers'), ...noms('minic'), ...noms('moteur')]); for (const n of noms('cours')) if (pris.has(n)) erreurs.push(`le nom « ${n} » sert déjà dans le modèle : renommer celui du cours`); }
  if (erreurs.length) { await nav.close(); console.log('ÉCHEC  la page ne démarre pas : ' + erreurs.join(' ; ')); process.exit(1); }
  for (const L of await g.evaluate(() => LGS)) for (const court of [false, true]) { // la fiche complète, puis la fiche courte
    const r = await g.evaluate(async ([L, court]) => { S = { ...neuf(), lang: L }; charger(); await document.fonts.ready; const F = aImprimer(court); await alleger(F); const hors = [...F.querySelectorAll('*')].filter(x => !x.closest('.vignette,.image,svg') && x.getBoundingClientRect().right > F.getBoundingClientRect().right + 3).slice(0, 4).map(x => x.className + ' ' + x.textContent.slice(0, 60)), t = F.innerText; return { nom: nomPdf(court), hors, vide: (t.match(/undefined|\[object|⚠|NaN/g) || []), exercices: +F.dataset.exercices, coupes: JSON.parse(F.dataset.coupes || '[]') }; }, [L, court]);
    for (const x of r.hors) erreurs.push(`${L} : dépasse de la page, ${x}`); for (const x of r.coupes) erreurs.push(`${L} : fiche, ${x}`); for (const x of r.vide) erreurs.push(`${L} : « ${x} » dans le document`);
    await g.emulateMedia({ media: 'print' }); const tirer = scale => g.pdf({ scale, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true }), compter = b => (b.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length; let b = await tirer(1);
    { const n = compter(b); for (const k of [.98, .96, .94]) { const x = await tirer(k); if (compter(x) < n) { b = x; break; } } } /* une dernière page presque vide : tout tient alors une page plus tôt, à peine plus petit */ await g.emulateMedia({ media: 'screen' });
    const pages = compter(b); if (court && pages > 4) erreurs.push(`${L} : la fiche courte fait ${pages} pages, quatre au plus. Couper code en morceaux plus courts, ou raccourcir les explications des lignes`);
    pdf[L + (court ? '-court' : '')] = zlib.gzipSync(b, { level: 9 }).toString('base64'); fs.writeFileSync(path.join(dossier, r.nom), b); console.log(`OK     ${L} : ${path.join(dossier, r.nom)}, ${pages} pages, ${Math.round(b.length / 1024)} ko, ${r.exercices} exercices`);
    await g.evaluate(() => { document.querySelector('#fiche').remove(); document.body.classList.remove('impression'); habiller(); });
  }
  await nav.close(); bloc('pdf', `type="application/json" data-cours="${navigateur.empreinte(html)}"`, JSON.stringify(pdf)); fs.writeFileSync(site, html);
  console.log(`${path.basename(site)} : ${Math.round(html.length / 1024)} ko`); for (const e of erreurs) console.log('ÉCHEC  ' + e); process.exit(erreurs.length ? 1 : 0);
})();
