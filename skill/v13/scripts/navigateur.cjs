// Trouve un navigateur piloté par Playwright. Rend null s'il n'y en a pas.
const path = require('path'), cp = require('child_process');
module.exports = async () => {
  let pw, racine = ''; try { racine = cp.execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch (e) { }
  for (const p of ['playwright', 'playwright-core', path.join(racine, 'playwright'), path.join(racine, 'playwright-core')]) { try { pw = require(p); break; } catch (e) { } }
  if (pw) for (const o of [{}, { channel: 'chrome' }, { executablePath: '/usr/bin/google-chrome' }, { executablePath: '/usr/bin/chromium' }]) { try { return await pw.chromium.launch({ ...o, args: ['--no-sandbox'] }); } catch (e) { } }
  return null;
};
// Empreinte du cours : un PDF fabriqué avant une correction se repère.
module.exports.empreinte = html => require('crypto').createHash('sha256').update(['<style id="style-cours">', '<script id="cours">'].map(b => { const i = html.indexOf(b); return html.slice(i, html.indexOf(b[1] === 's' && b.includes('style') ? '</style>' : '</script>', i)); }).join('')).digest('hex').slice(0, 16);
