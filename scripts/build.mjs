import { readFile, writeFile, mkdir, rm, cp, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const apps = JSON.parse(await readFile(path.join(root, 'apps.json'), 'utf8'));
const icons = {
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  terminal: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m6 9 3 3-3 3m6 0h5"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-5 0h10"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/>',
  code: '<path d="m8 5-7 7 7 7m8-14 7 7-7 7m-3-17-2 20"/>',
  chat: '<path d="M20 16a2 2 0 0 1-2 2H8l-6 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/><path d="M7 8h8m-8 5h5"/>',
  watch: '<rect x="5" y="6" width="14" height="12" rx="4"/><path d="m8 6 1-5h6l1 5m-8 12 1 5h6l1-5m-4-8v3l2 1"/>',
  mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/>',
  chip: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v4m6-4v4m-6 14v4m6-4v4M1 9h4m-4 6h4m14-6h4m-4 6h4"/>'
};
const isValidUrl = url => typeof url === 'string' && (url.startsWith('https://github.com/sumoward/') || url.startsWith('https://sumoward.github.io/'));
const ids = new Set();
for (const app of apps) {
  if (!/^[a-z][a-z0-9-]*$/.test(app.id) || ids.has(app.id) || !['available', 'soon'].includes(app.status) || !app.name || !app.platform) throw new Error(`Invalid app: ${app.id}`);
  ids.add(app.id);
  if (app.status === 'available') {
    if (!isValidUrl(app.url) || !app.action || !app.description || !app.note) throw new Error(`Incomplete available app: ${app.id}`);
    if (app.image) {
      if (!app.image.startsWith('assets/') || app.image.includes('..') || !app.alt) throw new Error(`Invalid image for available app: ${app.id}`);
      await access(path.join(root, app.image));
    } else if (!app.icon || !Object.hasOwn(icons, app.icon)) {
      throw new Error(`Available app requires real image or icon: ${app.id}`);
    }
  }
}
const available = apps.filter(app => app.status === 'available');
const coming = apps.filter(app => app.status === 'soon');
const screenshotSizes = {
  chrome: [380, 583],
  android: [1080, 2400],
  web: [960, 760],
  cli: [960, 640],
  desktop: [920, 751],
  vscode: [1200, 800],
  bot: [1280, 960],
  voice: [1120, 760],
  hardware: [840, 840]
};
const availableHTML = available.map(app => {
  let visualHTML;
  if (app.image) {
    const size = Object.hasOwn(screenshotSizes, app.id) ? screenshotSizes[app.id] : null;
    const dimensions = size ? ` width="${size[0]}" height="${size[1]}"` : '';
    visualHTML = `<div class="screenshot-frame"><img src="${escape(app.image)}" alt="${escape(app.alt)}"${dimensions} loading="lazy"></div><span class="visual-note" aria-hidden="true">${app.id === 'chrome' ? 'Right there.<br>In your toolbar.' : app.id === 'android' ? 'Less phone.<br>More breakfast.' : ''}</span>`;
  } else {
    visualHTML = `<div class="visual-placeholder"><span class="placeholder-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[app.icon]}</svg></span><span class="placeholder-label">Build from source</span></div>`;
  }
  return `<article class="app-card ${escape(app.id)}"><div class="app-visual">${visualHTML}</div><div class="app-content"><div class="card-meta"><span>${escape(app.platform)}</span><span class="availability"><span class="live-dot" aria-hidden="true"></span>Ready to cook</span></div><h3>${escape(app.name)}</h3><p>${escape(app.description)}</p><a class="app-link" href="${escape(app.url)}">${escape(app.action)}<span aria-hidden="true">↗</span></a><small>${escape(app.note)}</small></div></article>`;
}).join('\n');
const comingHTML = coming.map(app => `<article class="coming-card"><span class="app-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[app.icon] || icons.globe}</svg></span><h4>${escape(app.name)}</h4><p>${escape(app.platform)}</p><span class="coming-label">Coming soon</span></article>`).join('\n');
const comingSectionHTML = coming.length > 0 ? `<div class="coming-heading"><h3>Still in the kitchen.</h3><p>More ways to time your eggs. One little app at a time.</p></div>\n      <div class="coming-grid">${comingHTML}</div>` : '';
const heroNote = coming.length > 0 ? `${available.length} apps ready to cook. More on the way.` : `All ${available.length} apps ready to cook.`;
let html = await readFile(path.join(root, 'index.html'), 'utf8');
html = html.replaceAll('{{AVAILABLE_COUNT}}', String(available.length)).replace('{{HERO_NOTE}}', heroNote).replace('{{AVAILABLE_APPS}}', availableHTML).replace('{{COMING_SECTION}}', comingSectionHTML);
if (/\{\{[A-Z_]+\}\}/.test(html)) throw new Error('Unresolved template placeholder');
const dist = path.join(root, 'dist');
await rm(dist, { recursive: true, force: true });
await mkdir(dist);
await writeFile(path.join(dist, 'index.html'), html);
await writeFile(path.join(dist, '.nojekyll'), '');
for (const file of ['assets', 'styles.css', 'site.js', 'timer.js', 'privacy.html', 'support.html']) await cp(path.join(root, file), path.join(dist, file), { recursive: true });
console.log(`Built static site: ${available.length} available apps, ${coming.length} coming soon.`);
