// Draws the 1200x630 preview image that X, WhatsApp and others show for each article link.
// Run on Windows after adding an article or changing a title: npm.cmd run share-images
// The bottom-left corner stays empty because X puts the link title there.
// Uses the installed Microsoft Edge; set FRP_BROWSER to another Chromium browser if needed.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const browser = process.env.FRP_BROWSER ?? ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
if (!browser || !existsSync(browser)) throw new Error('Microsoft Edge not found. Set FRP_BROWSER to a Chromium browser.');
const font = path => pathToFileURL(resolve('node_modules', path)).href;
const escape = text => text.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const colors = { pink: '#ff79cb', lime: '#cbff29', orange: '#ff7438', purple: '#8251df' };
const articles = readdirSync('src/content/articles').filter(file => file.endsWith('.md'))
  .map(file => JSON.parse(readFileSync(join('src/content/articles', file), 'utf8').split(/^---\s*$/m)[1]))
  .filter(article => article.status === 'published' || article.status === 'archived');

const page = ({ title, sections, color }) => `<!doctype html><meta charset="utf8"><style>
@font-face{font-family:U;src:url(${font('@fontsource/unifrakturcook/files/unifrakturcook-latin-700-normal.woff2')})}
@font-face{font-family:B;font-weight:200 800;src:url(${font('@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2')})}
@font-face{font-family:D;font-weight:100 1000;src:url(${font('@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2')})}
*{margin:0;box-sizing:border-box}html,body{overflow:hidden}
body{width:1200px;height:630px;background:${colors[color] ?? colors.pink};color:#15141c;font-family:D;position:relative}
.lines{position:absolute;inset:0;opacity:.13;background:repeating-linear-gradient(135deg,#15141c 0 2px,transparent 2px 26px)}
.card{position:absolute;left:56px;right:68px;top:118px;height:372px;background:#f6f2e6;border:5px solid #15141c;box-shadow:12px 12px 0 #15141c;display:flex;align-items:center;padding:44px 52px 30px}
h1{font-family:B;font-weight:800;font-size:${title.length > 48 ? 74 : 92}px;line-height:1.04;letter-spacing:-.045em;text-wrap:balance}
.section{position:absolute;left:84px;top:54px;background:#2748f8;color:#cbff29;border:5px solid #15141c;box-shadow:7px 7px 0 #15141c;font-family:U;font-size:66px;line-height:1;padding:12px 28px 20px;transform:rotate(-2.5deg)}
.bar{position:absolute;left:0;right:0;bottom:0;height:88px;background:#15141c;color:#f6f2e6;display:flex;align-items:center;justify-content:flex-end;gap:26px;padding:0 56px;font-size:27px;font-weight:700}
.bar b{font-family:U;font-size:60px;color:#cbff29;line-height:1;padding-bottom:10px}
</style><div class="lines"></div><div class="card"><h1>${escape(title)}</h1></div><div class="section">${escape(sections[0])}</div><div class="bar"><span>Free-Range Picks</span><b>frp</b></div>`;

mkdirSync('public/share', { recursive: true });
const work = mkdtempSync(join(tmpdir(), 'frp-share-'));
try {
  for (const article of articles) {
    const html = join(work, article.slug + '.html');
    const png = resolve('public/share', article.slug + '.png');
    rmSync(png, { force: true });
    writeFileSync(html, page(article));
    spawnSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--user-data-dir=' + join(work, 'profile'), '--virtual-time-budget=4000', '--window-size=1200,630', '--screenshot=' + png, pathToFileURL(html).href], { timeout: 60000 });
    if (!existsSync(png)) throw new Error('No image was drawn for ' + article.slug);
    console.log('public/share/' + article.slug + '.png');
  }
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
}
