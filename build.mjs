import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const original = 'https://kaapipedia-six-cups.bermitocoffee.chatgpt.site';
const chosen = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : original);
const parsed = new URL(chosen);
if (parsed.protocol !== 'https:' || parsed.pathname !== '/' || parsed.search || parsed.hash || parsed.username || parsed.password) {
  throw new Error('SITE_URL must be an HTTPS origin, with no path, query or user information.');
}
const origin = parsed.origin;

function outputPath(relative) {
  if (path.isAbsolute(relative) || relative.split('/').some(part => part === '..' || part === '.')) {
    throw new Error('Invalid asset path: ' + relative);
  }
  return path.join(dist, relative);
}
function emit(relative, data) {
  const destination = outputPath(relative);
  fs.mkdirSync(path.dirname(destination), {recursive: true});
  fs.writeFileSync(destination, data);
}
function readJSON(relative) {
  return JSON.parse(fs.readFileSync(path.join(root, relative), 'utf8'));
}
function walk(folder) {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap(entry => {
    const p = path.join(folder, entry.name);
    return entry.isDirectory() ? walk(p) : [p];
  });
}

// Every generated route remains a static HTML file, not a client-side-only screen.
fs.rmSync(dist, {recursive:true,force:true});
fs.cpSync(path.join(root,'src'),dist,{recursive:true});
const en = readJSON('content/blog-pages-en.json');
const ml = readJSON('content/blog-pages-ml.json');
if (Object.keys(en).length !== 60 || Object.keys(ml).length !== 60) {
  throw new Error('Expected 60 English and 60 Malayalam article pages.');
}
for (const [file, html] of Object.entries({...en,...ml})) emit(file,html);
const photos = JSON.parse(gunzipSync(fs.readFileSync(path.join(root,'content/blog-photos.json.gz'))).toString('utf8'));
if (Object.keys(photos).length !== 180) throw new Error('Incomplete photo bundle.');
for (const [file,data] of Object.entries(photos)) emit(file,Buffer.from(data,'base64'));

if (origin !== original) {
  for (const file of walk(dist)) {
    if (file.endsWith('.html') || file.endsWith('/robots.txt') || file.endsWith('/sitemap.xml')) {
      const text = fs.readFileSync(file,'utf8');
      fs.writeFileSync(file,text.replaceAll(original,origin),'utf8');
    }
  }
}
const files = walk(dist);
console.log('KAAPIPEDIA: 60 English + 60 Malayalam articles, 60 photographs; '+files.length+' static files created.');
console.log('SEO origin: '+origin);
