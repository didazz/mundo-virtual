// Escribe en JSON todas las frases que pueden decir los personajes. Lo usa voces.py
import {chromium} from 'playwright';
import {fileURLToPath, pathToFileURL} from 'node:url';
import path from 'node:path';
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const b = await chromium.launch({args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']}), p = await b.newPage({viewport: {width: 200, height: 200}});
await p.route('**/*', r => { const u = r.request().url(), m = u.match(/three@0\.160\.0\/(.*)/); if (u.startsWith('file:')) return r.continue(); return m ? r.fulfill({path: path.join(RAIZ, 'node_modules/three', m[1]), contentType: 'text/javascript', headers: {'access-control-allow-origin': '*'}}) : r.abort(); });
await p.goto(pathToFileURL(path.join(RAIZ, 'index.html')).href); await p.waitForSelector('body[data-ready]', {timeout: 60000});
console.log(JSON.stringify(await p.evaluate(() => figura.todas()))); await b.close();
