// Adds ?v=<content hash> to the page's local scripts so phones never mix a new page with old cached code.
// Run after changing astro.js or ephemeris.js: node stamp.js
const fs = require('fs'), crypto = require('crypto');
let html = fs.readFileSync('index.html', 'utf8');
for (const f of ['ephemeris.js', 'stars.js', 'tzcities.js', 'astro.js']) {
  const v = crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 8);
  html = html.replace(new RegExp(`src="${f.replace('.', '\\.')}(\\?v=[0-9a-f]+)?"`), `src="${f}?v=${v}"`);
}
fs.writeFileSync('index.html', html);
console.log(html.match(/src="[^"]+\.js\?v=[0-9a-f]+"/g).join('\n'));
