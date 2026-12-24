// Pruebas del mundo: abre la página en un Chromium sin ventana y comprueba movimiento, choques, pelea, cámara y botones.
// Uso: npm run pruebas            (todas)
//      npm run pruebas -- brazos  (solo las que contengan ese texto)
import {chromium} from 'playwright';
import {fileURLToPath, pathToFileURL} from 'node:url';
import path from 'node:path';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const num = s => parseFloat(s);
const exige = (ok, texto) => { if (!ok) throw new Error(texto); };

const PRUEBAS = {
  // andar: llega a todos los destinos rodeando los obstáculos
  async rutas(p) {
    const r = await p.evaluate(() => figura.prueba(60));
    exige(r.llega === '60/60' && r.choques === 0, JSON.stringify(r));
    return `${r.llega} destinos, ${r.choques} choques`;
  },
  // cada movimiento acaba sin tirones, sin hundir los pies y sin valores rotos
  async movimientos(p) {
    const r = await p.evaluate(() => figura.pruebaMov());
    const L = Object.entries(r).filter(([, v]) => typeof v === 'object');
    for (const [k, v] of L) exige(!v.nan && v.alTerminar_cm <= 3 && v.pieMasBajo_cm >= -2, k + ' ' + JSON.stringify(v));
    return `${L.length} movimientos`;
  },
  // los brazos no entran en el cuerpo y la palma no gira más de lo posible
  async brazos(p) {
    const r = await p.evaluate(() => figura.pruebaBrazos());
    for (const [k, v] of Object.entries(r)) exige(v.dentro_cm <= 2.5 && v.giro <= 115, k + ' ' + JSON.stringify(v));
    return `máximo ${Math.max(...Object.values(r).map(v => v.dentro_cm))} cm dentro, giro ${Math.max(...Object.values(r).map(v => v.giro))}°`;
  },
  // pegada a un árbol y de cara a él, no lo atraviesa
  async arboles(p) {
    const r = await p.evaluate(() => figura.pruebaArbol());
    for (const [k, v] of Object.entries(r)) exige(num(v) <= (k === 'anda' ? 10 : 3), k + ' ' + v);
    return `${Object.keys(r).length} movimientos junto a árboles`;
  },
  // el pelo no atraviesa el tronco ni se estira, a 10, 60 y 120 fotogramas por segundo
  async pelo(p) {
    for (const f of [10, 60, 120]) {
      const r = await p.evaluate(f => figura.pelo(f), f);
      exige(r.ok && r.penetraMax_cm <= 0.5 && num(r.estiraMax) <= 5, JSON.stringify(r));
    }
    return '10, 60 y 120 fps';
  },
  // ocho combates completos: terminan, los golpes tocan y nadie da saltos
  async pelea(p) {
    const r = await p.evaluate(() => figura.pruebaDuelo(8));
    exige(!r.salto_cm.nan && r.combates.every(c => num(c) < 90), JSON.stringify(r.combates));
    for (const [k, v] of Object.entries(r.separacion_golpe)) exige(num(v.split('..')[1]) <= 1.3, k + ' ' + v);
    return r.combates.map(c => c.split('/')[0]).join(' ');
  },
  // la página tal cual, en tiempo real y con toques de móvil
  async toques(p) {
    const estado = () => p.evaluate(() => ({on: figura.CI.on, plano: figura.CI.sh?.n, veces: figura.CI.hist.length, st: figura.duelo()?.st, x: figura.fig.position.x, z: figura.fig.position.z, cara: figura.gesto()}));
    // espera al estado, no al reloj: sin tarjeta gráfica el mundo va más lento
    const hasta = (f, texto) => p.waitForFunction(f, null, {timeout: 20000}).catch(() => { throw new Error(texto); });
    await hasta(() => figura.CI.sh, 'la cámara de cine no arranca');
    const a = await estado(); exige(a.on && a.plano, 'la cámara de cine no arranca');
    await p.touchscreen.tap(330, 120); await p.waitForTimeout(500);
    exige((await estado()).veces > a.veces, 'tocar el cielo no cambia de plano');
    await p.tap('[data-v=face]'); await p.tap('[data-e=risa]'); await p.waitForTimeout(700);
    const c = await estado(); exige(!c.on && c.cara === 'risa', 'Cara no fija la cámara o no ríe');
    await p.tap('[data-e=auto]'); await p.tap('[data-v=front]'); await p.waitForTimeout(2500);
    await p.touchscreen.tap(300, 520); await p.waitForTimeout(3000);
    const d = await estado(); exige(Math.hypot(d.x - c.x, d.z - c.z) > 0.5, 'no va al suelo tocado');
    await p.tap('#cine'); await p.tap('[data-a=duelo]');
    await hasta(() => figura.duelo()?.st === 'pelea', 'no empieza la pelea');
    await p.tap('[data-f=fin]'); await hasta(() => !figura.duelo(), 'Terminar no acaba la pelea');
    return 'cámara, expresiones, andar y pelea';
  },
};

const filtro = process.argv[2] ?? '';
const nombres = Object.keys(PRUEBAS).filter(n => n.includes(filtro));
if (!nombres.length) { console.error('No hay pruebas con ese nombre:', filtro); process.exit(2); }

const b = await chromium.launch({args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
let fallos = 0;
const corre = async n => {
  const movil = n === 'toques';
  const ctx = await b.newContext(movil ? {viewport: {width: 390, height: 780}, isMobile: true, hasTouch: true} : {viewport: {width: 300, height: 330}, reducedMotion: 'reduce'});
  const p = await ctx.newPage(), errores = [];
  p.on('pageerror', e => errores.push(e.message));
  // three.js sale de node_modules: las pruebas no necesitan internet
  await p.route('**/*', r => {
    const u = r.request().url(), m = u.match(/three@0\.160\.0\/(.*)/);
    if (u.startsWith('file:')) return r.continue();
    return m ? r.fulfill({path: path.join(RAIZ, 'node_modules/three', m[1]), contentType: 'text/javascript', headers: {'access-control-allow-origin': '*'}}) : r.abort();
  });
  const t0 = Date.now();
  try {
    await p.goto(pathToFileURL(path.join(RAIZ, 'index.html')).href);
    await p.waitForSelector('body[data-ready]', {timeout: 40000});
    const r = await PRUEBAS[n](p);
    exige(!errores.length, 'errores en la página: ' + errores.join(' | '));
    console.log(`✔ ${n}: ${r} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  } catch (e) { fallos++; console.log(`✘ ${n}: ${e.message}`); }
  await ctx.close();
};
// de tres en tres; la de tiempo real va sola para que no le falte procesador
const cola = nombres.filter(n => n !== 'toques');
await Promise.all([0, 1, 2].map(async () => { while (cola.length) await corre(cola.shift()); }));
if (nombres.includes('toques')) await corre('toques');
await b.close();
console.log(fallos ? `\n${fallos} con fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
