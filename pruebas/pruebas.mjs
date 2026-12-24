// Pruebas del mundo: abre la página en un Chromium sin ventana y comprueba movimiento, choques, pelea, cámara y botones.
// Uso: npm run pruebas            (todas)
//      npm run pruebas -- brazos  (solo las que contengan ese texto)
import {chromium} from 'playwright';
import {fileURLToPath, pathToFileURL} from 'node:url';
import path from 'node:path';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const num = s => parseFloat(s);
const exige = (ok, texto) => { if (!ok) throw new Error(texto); };

// Todos los personajes hacen lo mismo: estas pruebas se pasan con cada uno de protagonista, sin acompañante.
const POR_PERSONAJE = {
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
};

const PRUEBAS = {
  // el pelo no atraviesa el tronco ni se estira, a 10, 60 y 120 fotogramas por segundo
  async pelo(p) {
    for (const f of [10, 60, 120]) {
      const r = await p.evaluate(f => figura.pelo(f), f);
      exige(r.ok && r.penetraMax_cm <= 0.5 && num(r.estiraMax) <= 5, JSON.stringify(r));
    }
    return '10, 60 y 120 fps';
  },
  // cinco combates con cada personaje: terminan, los golpes tocan y empujan, y los cuerpos no se atraviesan
  async pelea(p) {
    const txt = [];
    for (const cambia of [false, true]) {
      const r = await p.evaluate(c => { if (c) { figura.duo(true); figura.lleva(); } figura.duo(false); return figura.pruebaDuelo(5); }, cambia);
      exige(!r.salto_cm.nan && r.combates.every(c => num(c) < 90), JSON.stringify(r.combates));
      for (const [k, v] of Object.entries(r.separacion_golpe)) exige(num(v.split('..')[1]) <= 1.7, k + ' ' + v);
      exige(r.solape_pct <= 2 && r.solape_cm <= 25, `cuerpos metidos ${r.solape_cm} cm (${r.solape_pct} %) ${r.solape_donde}`);
      txt.push(r.combates.map(c => c.split('/')[0]).join(' ') + `, solape ${r.solape_pct} %`);
    }
    return txt.join(' / ');
  },
  // la cámara de cine no corta ni cambia de sentido de golpe: ni paseando, ni con acrobacias, ni peleando
  async camara(p) {
    const r = await p.evaluate(() => {
      const f = figura, Y = [], D = []; let T = 50, y = 0, prev = null, cortes = 0, bruscos = 0, acercones = 0, ultimo = -99, zoom = -99;
      f.manual = 1; f.setCine(true); f.duo(true);
      const corre = n => { for (let i = 0; i < n; i++) { f.tick(T += 1 / 60); if (i % 2) continue; const c = f.cam.position, t = f.ctl.target, a = Math.atan2(c.x - t.x, c.z - t.z);
        if (prev !== null) { const e = Math.atan2(Math.sin(a - prev), Math.cos(a - prev)); if (Math.abs(e) > .2) cortes++; y += e; } prev = a; Y.push(y); D.push(Math.log(c.distanceTo(t))); } };
      for (let s = 0; s < 12; s++) { const a = s * 2.4, R = s * 31 % 85; f.ir(Math.sin(a) * R, Math.cos(a) * R); corre(260); if (s % 2 === 0) { corre(400); f.play(['baile', 'salto', 'beso'][s / 2 % 3]); corre(280); } }
      f.duel(); for (let s = 0; s < 10; s++) { if (f.duelo()) f.cmd(['jab', 'directo', 'patada', 'gancho'][s % 4]); corre(120); }
      const v = (L, i, j) => (L[j] - L[i]) / .4;   // velocidad media en 0,4 s, antes y después
      for (let i = 12; i < Y.length - 12; i++) {
        if (Math.abs(v(Y, i, i + 12) - v(Y, i - 12, i)) > .45 && i - ultimo > 25) { bruscos++; ultimo = i; }
        if (Math.abs(v(D, i, i + 12) - v(D, i - 12, i)) > .9 && i - zoom > 25) { acercones++; zoom = i; } }
      return {cortes, bruscos, acercones, min: Y.length / 1800};
    });
    exige(!r.cortes && r.bruscos <= 1 && r.acercones <= 2, JSON.stringify(r));
    return `${r.min.toFixed(1)} min sin cortes, ${r.bruscos} cambios bruscos, ${r.acercones} acercones`;
  },
  // el acompañante va a su lado sin pisarla ni atravesar nada, baila al compás y se aparta de acrobacias y peleas
  async acompanante(p) {
    let txt = [];
    for (const cambia of [false, true]) {
      const r = await p.evaluate(c => { if (c) figura.lleva(); return figura.pruebaDuo(); }, cambia);
      exige(!r.nan && r.choques === 0 && r.cerca >= 4.5 && r.parados && r.parado < 13 && r.salto_cm < 60, JSON.stringify(r));
      exige(r.baila && r.desfase < 0.1 && r.paraDeBailar && r.huecoBaile > 1.5 && r.acro > 5 && r.pelea > 6 && r.mediaAndando < 15, JSON.stringify(r));
      txt.push(`a ${r.mediaAndando / 10} m de media andando`);
    }
    return txt.join(' / ');
  },
  // al posarse, los pies no giran a toda velocidad para alcanzar al cuerpo
  async pies(p) {
    const r = await p.evaluate(() => {
      const f = figura, V = f.V3, Q = f.fig.quaternion.constructor, o = {}; let T = 50; f.manual = 1; f.setCine(false); f.duo(false);
      for (const n of ['pirueta', 'giratoria', 'patada', 'lucha', 'baile']) {
        f.ir(0, 0); for (let k = 0; k < 200; k++) f.tick(T += 1 / 60); f.play(n); o[n] = 0; const antes = {};
        for (let k = 0; k < 400 && f.actual(); k++) { f.tick(T += 1 / 60); const q = f.huesos.hips.getWorldQuaternion(new Q()), h = new V(0, 0, 1).applyQuaternion(q);
          for (const pie of ['footR', 'footL']) { const b = f.huesos[pie], d = new V(0, 0, 1).applyQuaternion(b.getWorldQuaternion(new Q())), a = Math.atan2(d.x, d.z) - Math.atan2(h.x, h.z);
            const bajo = new V().setFromMatrixPosition(b.matrixWorld).y < 4 && new V(0, 1, 0).applyQuaternion(q).y > .7;
            if (bajo && antes[pie] != null) o[n] = Math.max(o[n], Math.abs(Math.atan2(Math.sin(a - antes[pie]), Math.cos(a - antes[pie]))) * 60); antes[pie] = bajo ? a : null; } }
        o[n] = +o[n].toFixed(1); }
      return o;
    });
    exige(Object.values(r).every(v => v < 25), 'pie girando a ' + JSON.stringify(r) + ' rad/s');
    return JSON.stringify(r) + ' rad/s';
  },
  // el guiño cierra y abre el ojo en unas décimas
  async guino(p) {
    const n = await p.evaluate(() => { const f = figura; f.manual = 1; f.duo(false); let T = 50, n = 0; for (let i = 0; i < 60; i++) f.tick(T += 1 / 60); f.cara('guino'); for (let i = 0; i < 120; i++) { f.tick(T += 1 / 60); if (f.guino() < 0.5) n++; } return n; });
    exige(n >= 5 && n <= 16, `ojo cerrado ${n} fotogramas de 60 por segundo`);
    return `ojo cerrado ${(n / 60).toFixed(2)} s`;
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
    await p.touchscreen.tap(300, 520);
    await p.waitForFunction(c => Math.hypot(figura.fig.position.x - c.x, figura.fig.position.z - c.z) > 0.5, c, {timeout: 20000}).catch(() => { throw new Error('no va al suelo tocado'); });
    await p.tap('#who'); exige(await p.evaluate(() => figura.quien()) === 'Él', 'el botón no cambia de personaje');
    exige(!await p.isVisible('#acts'), 'los movimientos ocupan pantalla');
    await p.tap('#cine'); await p.tap('#more'); await p.tap('[data-a=beso]'); await hasta(() => figura.gesto() === 'beso', 'no lanza el beso'); await hasta(() => !figura.actual(), 'el beso no acaba');
    await p.tap('[data-a=duelo]');
    await hasta(() => figura.duelo()?.st === 'pelea', 'no empieza la pelea');
    await p.tap('[data-f=fin]'); await hasta(() => !figura.duelo(), 'Terminar no acaba la pelea');
    exige(!await p.isVisible('#acts'), 'los botones de pelea no se van');
    return 'cámara, expresiones, andar, cambio de personaje, beso y pelea';
  },
};

for (const [n, f] of Object.entries(POR_PERSONAJE)) for (const quien of ['ella', 'el'])
  PRUEBAS[`${n}-${quien}`] = async p => { await p.evaluate(q => { if (q === 'el') figura.lleva(); figura.duo(false); }, quien); return f(p); };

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
