// Une las piezas de src/ en index.html, que se abre tal cual, sin servidor. Uso: npm run montar
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
const RAIZ = path.dirname(fileURLToPath(import.meta.url)), SRC = path.join(RAIZ, 'src');
export function montar() {
  const piezas = fs.readdirSync(SRC).filter(f => f.endsWith('.js')).sort().map(f => fs.readFileSync(path.join(SRC, f), 'utf8'));
  return fs.readFileSync(path.join(SRC, 'pagina.html'), 'utf8').replace('/* MUNDO */\n', () => piezas.join(''));
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) fs.writeFileSync(path.join(RAIZ, 'index.html'), montar());
