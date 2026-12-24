// Pruebas del mundo: abre la página en un Chromium sin ventana y comprueba movimiento, choques, pelea, cámara y botones.
// Uso: npm run pruebas            (todas)
//      npm run pruebas -- brazos  (solo las que contengan ese texto)
import {chromium} from 'playwright';
import {fileURLToPath, pathToFileURL} from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import {montar} from '../montar.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const num = s => parseFloat(s);
const exige = (ok, texto) => { if (!ok) throw new Error(texto); };

// index.html sale de src/: si no coinciden, las pruebas estarían mirando otra cosa
if (fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8') !== montar()) { console.error('index.html no está al día: npm run montar'); process.exit(2); }

// corre unos planes a cámara rápida y mide que acaben, que hablen y que nadie atraviese nada
async function planes(p, L) {
  const r = await p.evaluate(L => {
    const f = figura, R = []; let T = 50, k = 0; f.manual = 1; f.setCine(true); f.VIDA.auto = false; const W = [{B: f.huesos, fig: f.fig}, {B: f.conEl(() => f.huesos), fig: f.hfig}];
    for (const [q, o] of L) { const t0 = T, n0 = f.VIDA.log.length, frases = new Set(); let dentro = 0, cual = '', pisan = 0, nan = 0, salto = 0, pv = null; f.encola([[q, o]]); let fin = false;
      while (T - t0 < 240 && !fin) { f.tick(T += 1 / 60); k++; for (const d of f.DICE) if (d.on && !d.visto) { d.visto = 1; frases.add(d.txt); } const F = f.duelo(), P = W.map(w => new f.V3().setFromMatrixPosition(w.B.hips.matrixWorld)); if (P.some(v => !isFinite(v.x))) nan++; if (pv && !F) P.forEach((v, i) => { salto = Math.max(salto, v.distanceTo(pv[i])); }); pv = P;
        if (k % 9 === 0) { for (const w of W) for (const [h, c, G] of f.invade(w, .3)) if (!(/hips|thigh/.test(c) && /silla|butaca|banco/.test(G)) && h * 10 > dentro) { dentro = +(h * 10).toFixed(1); cual = [c, G, (T - t0).toFixed(1), f.sit?.st].join(' '); } if (!F) { const s = f.solapan(...W); const h = Array.isArray(s) ? s[0] : s; if (h * 10 > pisan) pisan = +(h * 10).toFixed(1); } }
        fin = !f.VIDA.plan && !f.VIDA.cola.length; }
      R.push({q, seg: Math.round(T - t0), fin, frases: frases.size, dentro, cual, pisan, nan, salto_cm: Math.round(salto * 10), log: f.VIDA.log.length - n0, suelto: !f.sit && !f.held && !f.duelo() && f.FILM.t < 0}); }
    return R; }, L);
  for (const v of r) exige(v.fin && v.suelto && !v.nan && v.frases >= 2 && v.dentro < 5 && v.pisan < 8 && v.salto_cm < 45 && v.log > 0, JSON.stringify(v));
  return r.map(v => `${v.q} ${v.seg} s`).join(', ');
}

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
      for (const [k, v] of Object.entries(r.separacion_golpe)) exige(num(v.split('..')[1]) <= .85, k + ' ' + v);
      exige(r.solape_pct <= 2 && r.solape_cm <= 25, `cuerpos metidos ${r.solape_cm} cm (${r.solape_pct} %) ${r.solape_donde}`);
      txt.push(r.combates.map(c => c.split('/')[0]).join(' ') + `, solape ${r.solape_pct} %`);
    }
    return txt.join(' / ');
  },
  // los golpes llegan a la piel, un fallo se ve como un fallo y los brazos no se cruzan con los del rival
  async golpes(p) {
    const txt = [];
    for (const cambia of [false, true]) {
      const r = await p.evaluate(c => {
        const f = figura, L = []; let T = 50, n = 0, cruces = 0; if (c) { f.duo(true); f.lleva(); } f.duo(false); f.manual = 1;
        for (let i = 0; i < 6; i++) { f.fig.position.set(i * 17 % 40 - 20, 0, i * 23 % 40 - 20); f.fig.rotation.y = i; for (let k = 0; k < 20; k++) f.tick(T += 1 / 60); f.duel(); const F = f.duelo();
          for (let k = 1; f.duelo() && k < 6000; k++) { if (i % 2 && k % 45 === 0) f.cmd(k % 90 ? 'def' : ['jab', 'cross', 'hook', 'upper', 'front', 'round', 'volad'][k / 90 % 7]); f.tick(T += 1 / 60);
            if (f.duelo() && F.st !== 'entra' && F.st !== 'fuera') { n++; if (f.cruce() > .15) cruces++; } } L.push(...F.log); }
        const g = L.filter(e => e.m === 'golpe').map(e => e.c).sort((a, b) => a - b), nada = L.filter(e => e.m !== 'golpe' && e.m !== 'bloqueo' && !e.dn);
        return {golpes: g.length, tipico: g[g.length >> 1], peor: g.at(-1), falsos: nada.filter(e => e.c < .1).length, cruces: +(100 * cruces / n).toFixed(1)};
      }, cambia);
      exige(r.golpes > 30 && r.tipico < .3 && r.peor <= .85 && !r.falsos && r.cruces <= 1.5, JSON.stringify(r));
      txt.push(`${r.golpes} golpes a ${(r.tipico * 10).toFixed(0)} cm, brazos cruzados ${r.cruces} %`);
    }
    return txt.join(' / ');
  },
  // parados juntos conversan por turnos, mirándose, y el compañero no da pasos porque sí
  async charla(p) {
    const r = await p.evaluate(() => {
      const f = figura, V = f.V3, Q = f.fig.quaternion.constructor; let T = 50, n = 0, habla = 0, ella = 0, el = 0, juntos = 0, mira = 0, pasos = 0, antes = null; f.manual = 1; f.setCine(true); f.duo(true);
      for (let i = 0; i < 4500; i++) { f.tick(T += 1 / 60); if (i < 900) continue; n++; const a = f.AT.sp || 0, b = f.EL.s.AT.sp || 0, P = f.fig.position, H = f.hfig.position;
        if (antes) pasos += Math.hypot(H.x - antes[0], H.z - antes[1]); antes = [H.x, H.z]; if (a) ella++; if (b) el++; if (a && b) juntos++;
        if (a || b) { habla++; const d = new V(0, 0, 1).applyQuaternion(f.huesos.head.getWorldQuaternion(new Q())), e = Math.atan2(H.x - P.x, H.z - P.z) - Math.atan2(d.x, d.z); if (Math.abs(Math.atan2(Math.sin(e), Math.cos(e))) < .8) mira++; } }
      return {habla: habla / n, ella, el, juntos, mira: mira / habla, pasos_cm: pasos * 10};
    });
    exige(r.habla > .2 && r.ella && r.el && !r.juntos && r.mira > .7 && r.pasos_cm < 150, JSON.stringify(r));
    return `hablan el ${(100 * r.habla).toFixed(0)} % del tiempo, por turnos; se miran el ${(100 * r.mira).toFixed(0)} %`;
  },
  // la boca sigue a la frase, hablan de uno en uno y los labios esperan a que suene la voz
  async voz(p) {
    const r = await p.evaluate(async () => {
      const f = figura, L = Object.values(f.TEMAS).flat(2).map(f.renglon).map(l => [0, l.q, l.txt, l.re]), mal = [], ritmo = [];
      for (const l of L) { if (!l || !'EL'.includes(l[1])) { mal.push('formato'); continue; } const v = f.visemas(l[2]), n = l[2].replace(/[^a-záéíóúüñ]/gi, '').length / v.dur; ritmo.push(n);
        let t = 0; for (const e of v.ev) { if (!(e[1] > e[0]) || Math.abs(e[0] - t) > 1e-6) mal.push(l[2]); t = e[1]; } if (n < 8 || n > 17) mal.push(n.toFixed(1) + ' letras/s: ' + l[2]); }
      // las consonantes de labios cierran la boca y las vocales la abren
      f.manual = 1; f.duo(true); let T = 50; f.tick(T); f.di(f.fig, 'Mamá compró pan para mi papá'); f.di(f.hfig, 'Y yo, agua'); let cerr = 0, nc = 0, abre = 0, juntos = 0, orden = [];
      for (let i = 0; i < 60 * 9; i++) { f.tick(T += 1 / 60); const S = f.DICE.filter(d => d.on && !d.fin); if (S.length > 1) juntos++; const d = S[0]; if (!d) continue; if (orden.at(-1) !== d.q) orden.push(d.q); const b = f.labios(d.G), e = d.v.ev[d.i]; if (!b || !e) continue;
        if (e[6] === 'P' && d.k + .03 > (e[0] + e[1]) / 2 && d.k + .03 < e[1]) { nc++; if (b[0] < .06) cerr++; } abre = Math.max(abre, b[0]); }
      while (f.DICE.length) f.tick(T += 1 / 60);
      // voz simulada: empieza tarde y dura más de lo previsto
      let ini = 0, fin = 0; const voz = {name: 'Prueba', lang: 'es-ES', localService: true}, dur = 2600, ahora = () => performance.now();
      Object.defineProperty(window, 'speechSynthesis', {configurable: true, value: {getVoices: () => [voz], cancel() {}, speak(u) { setTimeout(() => { ini = ahora(); u.onstart(); setTimeout(() => { fin = ahora(); u.onend(); }, dur); }, 500); }}});
      Object.defineProperty(SpeechSynthesisUtterance.prototype, 'voice', {configurable: true, writable: true, value: null});
      Object.defineProperty(navigator, 'userActivation', {configurable: true, value: {hasBeenActive: true}});
      const t0 = ahora(); let antes = 0, k = 0, mueve = 0, tarde = 0; f.di(f.fig, 'Hola, buenas tardes a todo el mundo'); 
      while (ahora() - t0 < 4200) { f.manual = 0; await new Promise(q => setTimeout(q, 15)); T += .016; f.tick(ahora() / 1000); const b = f.labios(f.fig); if (b) { if (!ini) antes++; else if (!fin) mueve++; else tarde++; } }
      return {frases: L.length, mal: mal.slice(0, 5), ritmo: [Math.min(...ritmo).toFixed(1), Math.max(...ritmo).toFixed(1)], cierra: cerr / nc, nc, abre, juntos, orden, antes, mueve, tarde, sono: !!fin};
    });
    exige(!r.mal.length && r.cierra > .9 && r.nc > 10 && r.abre > .7 && !r.juntos && r.orden.join() === 'ella,el' && r.sono && !r.antes && r.mueve > 5 && r.tarde <= 1, JSON.stringify(r));
    return `${r.frases} frases a ${r.ritmo.join('-')} letras por segundo; la boca cierra en ${(100 * r.cierra).toFixed(0)} % de las p, b y m`;
  },
  // cada frase fija tiene su grabación, y la boca se abre a la vez que suena
  async grabaciones(p) {
    // las frases sueltas del código también tienen que estar en la lista de lo que se graba
    const src = fs.readdirSync(path.join(RAIZ, 'src')).map(f => fs.readFileSync(path.join(RAIZ, 'src', f), 'utf8')).join('\n'), sueltas = [...src.matchAll(/\bdi\([^']{0,40}'(¿[^']+|¡[^']+|[A-Z][^']{4,})'(?::'([^']+)')?[,)]/g)].flatMap(m => [m[1], m[2]]).filter(Boolean);
    const r = await p.evaluate(async sueltas => {
      const f = figura, L = f.todas(), faltan = L.filter(k => !VOCES[k]), fuera = sueltas.filter(t => t !== '¡De ' && !L.some(k => k.endsWith('|' + t))), C = new OfflineAudioContext(1, 1, 22050), N = 31, sum = Array(N).fill(0); let peor = 0, n = 0;
      for (const k of L) { if (!VOCES[k]) continue; const b = Uint8Array.from(atob(VOCES[k].a), c => c.charCodeAt(0)).buffer, B = await C.decodeAudioData(b), x = B.getChannelData(0), sr = B.sampleRate, v = f.desdeClip(k.split('|')[1], VOCES[k].ev, B.duration); peor = Math.max(peor, Math.abs(B.duration - v.dur));
        const H = .01, T = Math.floor(B.duration / H), env = [], m = [], d = {v}; for (let i = 0; i < T; i++) { let s = 0; const a = Math.floor(i * H * sr), z = Math.floor((i + 1) * H * sr); for (let j = a; j < z; j++) s += x[j] ** 2; env.push(Math.sqrt(s / (z - a))); m.push((f.forma(d, i * H) || [0])[0]); }
        const med = A => A.reduce((a, b) => a + b, 0) / A.length, em = med(env), mm = med(m), se = Math.sqrt(med(env.map(e => (e - em) ** 2))), sm = Math.sqrt(med(m.map(e => (e - mm) ** 2)));
        for (let q = 0; q < N; q++) { const lag = (q - 15) * 2; let s = 0, c = 0; for (let i = 0; i < T; i++) if (i + lag >= 0 && i + lag < T) { s += (env[i + lag] - em) * (m[i] - mm); c++; } sum[q] += s / c / se / sm; } n++; }
      const mejor = sum.indexOf(Math.max(...sum)); return {frases: L.length, faltan: faltan.slice(0, 4), fuera, peor, desfase_ms: (mejor - 15) * 20, parecido: sum[mejor] / n, lejos: (sum[0] + sum[30]) / 2 / n, vocales: L.filter(k => { const v = f.visemas(k.split('|')[1]), e = VOCES[k].ev; return e.length === v.pal.length && e.reduce((a, w) => a + w.length / 2 - 1, 0) === v.ev.filter(x => /[aeiou]/.test(x[6])).length; }).length};
    }, sueltas);
    exige(!r.faltan.length && !r.fuera.length && sueltas.length > 6 && r.peor < .3 && Math.abs(r.desfase_ms) <= 60 && r.parecido > .3 && r.parecido - r.lejos > .25, JSON.stringify({...r, sueltas: sueltas.length}));
    return `${r.frases} frases grabadas; labios y sonido a ${Math.abs(r.desfase_ms)} ms (parecido ${r.parecido.toFixed(2)})`;
  },
  // el motor de choques vale para cualquier lugar: un gimnasio inventado aquí mismo, sin escribir ni una colisión
  async gimnasio(p) {
    const r = await p.evaluate(() => {
      const f = figura; let T = 50, k = 0; f.manual = 1; f.setCine(false); f.duo(true);
      for (const G of [...f.COL]) if (Math.hypot(G.position.x, G.position.z) < 50 && G.rad < 20) f.COL.splice(f.COL.indexOf(G), 1);   // un solar vacío
      const C = f.caja, Y = f.cil, g = '#888888', pon = (n, L, x, z, ry = 0) => { const G = f.pieza(L); G.position.set(x, 0, z); G.rotation.y = ry; G.nom = n; f.world.add(G); return f.registra(G); };
      // sala girada de 44×34 con una puerta normal y otra con el dintel bajo, tabique, máquinas, bancos, columnas y un saco colgado
      const at = (x, z) => [x * Math.cos(.35) + z * Math.sin(.35), -x * Math.sin(.35) + z * Math.cos(.35)], en = (n, L, x, z, r = 0) => pon(n, L, ...at(x, z), .35 + r);
      en('paredes', [[C(44, 24, .3, 0, 12, -17), g], [C(.3, 24, 34, -22, 12, 0), g], [C(.3, 24, 34, 22, 12, 0), g], [C(12, 24, .3, -16, 12, 17), g], [C(12, 24, .3, 4, 12, 17), g], [C(4, 24, .3, 20, 12, 17), g], [C(8, 8, .3, 14, 20, 17), g], [C(8, 5, .3, -6, 21.5, 17), g], [C(.3, 24, 20, 2, 12, -7), g]], 0, 0);
      en('banco', [[C(9, .5, 2.4, 0, 4, 0), g], [C(.5, 4, 2, -4, 2, 0), g], [C(.5, 4, 2, 4, 2, 0), g]], -12, -3, .5); en('columna', [[Y(1.2, 1.2, 24, 0, 12, 0), g]], 12, 2);
      en('máquina', [[C(5, 1.5, 9, 0, .75, 0), g], [C(5, 9, .6, 0, 6, -4), g], [C(5, .5, 3, 0, 10, -2.6), g]], 14, -9); en('barra', [[Y(.25, .25, 9, -6, 4.5, 0), g], [Y(.25, .25, 9, 6, 4.5, 0), g], [C(12, .4, .4, 0, 9, 0), g]], -10, 7, -.4);
      en('saco', [[Y(1.5, 1.5, 7, 0, 13, 0), g], [Y(.1, .1, 8, 0, 20, 0), g]], 12, 11); en('aro', [[new f.THREE.TorusGeometry(3.4, .5, 10, 40).rotateX(Math.PI / 2).translate(0, 1, 0), g]], -14, -12);
      f.fig.position.set(...[at(-6, 28)].flatMap(q => [q[0], 0, q[1]])); f.hfig.position.set(...[at(3, 30)].flatMap(q => [q[0], 0, q[1]]));
      const W = [{B: f.huesos, fig: f.fig}, {B: f.conEl(() => f.huesos), fig: f.hfig}], peor = {}, gente = {v: 0, n: 0}; let llega = 0, n = 0, no = []; const aislados = [];
      const puntos = [[-4, 13], [-18, -8], [-8, -14], [-2, 0], [8, -14], [18, 0], [7, 6], [18, 13], [-18, 12], [0, 26], [19, -14], [-2, -14], [6, -2], [-14, 1.5], [26, 20], [16, 5]];
      const extra = f.accesible(...at(-4, 13));
      for (const q of puntos) { const [x, z] = at(...q); if (!f.accesible(x, z)) { aislados.push(q.join()); continue; } n++; f.ir(x, z); const d = [...(f.estado().dest || [x, z])]; let i = 0;
        for (; i < 25 * 60 && f.estado().dest; i++) { f.tick(T += 1 / 60); if (++k % 5) continue;
          for (const w of W) for (const [h, c, G] of f.invade(w, .15)) { const e = c + '/' + G; peor[e] = Math.max(peor[e] || 0, +(h * 10).toFixed(1)); }
          const [h, e] = f.solapan(...W); gente.n++; if (h > .5) { gente.v++; gente.e = e; } }
        const P = f.fig.position; if (Math.hypot(P.x - d[0], P.z - d[1]) < 3) llega++; else no.push([q.join(), "acaba", P.x.toFixed(1), P.z.toFixed(1), "iba a", d.map(v => v.toFixed(1)).join("/"), "pedido", x.toFixed(1), z.toFixed(1), (i / 60).toFixed(0) + " s"].join(" ")); }
      // si se tapan las puertas, la sala queda aislada y el motor lo sabe
      const tapon = en('tapón', [[C(44, 24, 1, 0, 12, 17), g]], 0, 0), cerrado = !f.accesible(...at(-4, 13));
      return {llega, n, no, aislados, extra, cerrado, peor: Object.entries(peor).sort((a, b) => b[1] - a[1]).slice(0, 6), gente, seg: Math.round(k / 60)};
    });
    exige(r.llega === r.n && r.n > 10 && r.extra && r.cerrado && !r.peor.some(([q, h]) => h > (/^(arm|fore)/.test(q) ? 5 : 3)) && r.gente.v / r.gente.n < .01, JSON.stringify(r));
    return `${r.llega}/${r.n} destinos, lo que más entra: ${r.peor[0] ? r.peor[0].join(' ') + ' cm' : 'nada'}`;
  },
  // en el café: entran, se sientan, piden, les sirven, se lo acaban todo llevándoselo a la boca y se van
  async cafe(p) {
    const txt = [];
    for (const cambia of [false, true]) {
      const r = await p.evaluate(c => {
        const f = figura; let T = 50, k = 0, sirve = 0, brinco = 0, lleva = 0, vaso = 0, burger = 0, salto = 0, donde = '', nan = 0, dentro_ = 0, cual = '', pisan = 0, quien = ''; const prev = {}; f.manual = 1; f.setCine(true); f.duo(true); if (c) f.lleva(); const V = f.V3;
        const mide = q => { const s = f.sit; if (!s) return; const h = f.huesos, m = f.boca(), a = s.acc;
          for (const b of ['hips', 'hand', 'handL', 'head']) { const v = new V().setFromMatrixPosition(h[b].matrixWorld), o = prev[q + b]; if (!isFinite(v.x)) nan++; if (o && v.distanceTo(o) > salto) { salto = v.distanceTo(o); donde = [q, b, s.st, s.t.toFixed(2), a?.k, a?.t.toFixed(2)].join(' '); } prev[q + b] = v; }
          if (a?.k === 'beber' && a.t > 2 && a.t < 2.8) { const g = s.c.vaso, l = g.localToWorld(new V(0, g.h, -g.r)); vaso = Math.max(vaso, l.distanceTo(m)); }
          if (a?.k === 'morder' && a.t > 1.74 && a.t < 1.84) { const b = s.c.plato.b, q = f.bocados(s.c.plato.k)[a.n0]; burger = Math.max(burger, b.localToWorld(new V(q.x, q.y, q.z + Math.min(.33, q.mano.z1 - q.z - .06))).distanceTo(m)); } };
        // el camarero: la mano va con lo que lleva, nada da saltos y los codos no se van a la espalda
        const ant = new Map(), camarero = () => { const C = f.NPC.camarero; for (const { o, k: q } of new Set([...C.items || [], ...f.SV.st === 'recoge' ? C.rec : []])) { const p = o.position, a = ant.get(o); if (a && o.visible) brinco = Math.max(brinco, a.distanceTo(p)); if (o.visible) ant.set(o, p.clone()); if (o.st === 'mano') { lleva++; const g = f.conNPC('camarero', () => f.agarre('')); sirve = Math.max(sirve, q === 'vaso' ? g.distanceTo(p.clone().add(new V(0, o.g, 0))) : g.distanceTo(p) - 1.2); } } };
        const W = [{B: f.huesos, fig: f.fig}, {B: f.conEl(() => f.huesos), fig: c ? f.EL.s.fig : f.hfig}, f.NPC.camarero];
        const corre = (s, fin) => { for (let i = 0; i < s * 60; i++) { f.tick(T += 1 / 60); k++; camarero(); if (k % 2) { mide(0); f.conEl(() => mide(1)); } if (k % 9 === 0) for (const w of W) { for (const [h, c, G] of f.invade(w, .3)) if (!(/hips/.test(c) && G === 'silla') && h * 10 > dentro_) { dentro_ = +(h * 10).toFixed(1); cual = c + '/' + G; } for (const v of W) if (v.fig !== w.fig && v.fig.position.distanceTo(w.fig.position) < 6) { const [h, c] = f.solapan(w, v); if (h * 10 > pisan) { pisan = +(h * 10).toFixed(1); quien = c; } } } if (fin && fin()) return true; } return !fin; };
        const o = {}; f.pideCafe(); o.sentados = corre(45, () => f.SV.d.length === 2 && f.SV.d.every(s => s.st === 'sentado')); o.piden = corre(20, () => f.SV.st === 'pide'); corre(.5); for (const k of ['zumo', 'burger', 'listo']) document.querySelector(`[data-c="p:${k}"]`).click();
        o.servido = corre(60, () => f.SV.st === 'comen'); const d = f.SV.d.map(s => s.c); o.acaban = corre(260, () => d.every(c => (!c.plato || (!c.plato.b || c.b === f.bocados(c.plato.k).length) && c.p === 0) && (!c.vaso || c.vaso.nivel < .05)));
        o.dentro = f.dentro(); f.levanta(); o.dePie = corre(15, () => !f.sit && !f.conEl(() => f.sit)); f.ir(10, 10); corre(12); o.fuera = !f.dentro(); o.recogido = corre(20, () => !f.SV.st);
        return {...o, vaso_cm: +(vaso * 10).toFixed(1), sirve_cm: +(sirve * 10).toFixed(1), brinco_cm: +(brinco * 10).toFixed(1), lleva, burger_cm: +(burger * 10).toFixed(1), salto_cm: +(salto * 10).toFixed(0), donde, dentro_cm: dentro_, cual, pisan_cm: pisan, quien, nan, seg: Math.round(k / 60)};
      }, cambia);
      exige(['sentados', 'piden', 'servido', 'acaban', 'dentro', 'dePie', 'fuera', 'recogido'].every(q => r[q]) && !r.nan && r.vaso_cm < 3 && r.burger_cm < 4 && r.lleva > 60 && r.sirve_cm < 4 && r.brinco_cm < 7 && r.salto_cm < 14 && r.dentro_cm < 5 && r.pisan_cm < 8, JSON.stringify(r));
      txt.push(`${r.seg} s, vaso a ${r.vaso_cm} y mordisco a ${r.burger_cm} cm de la boca, el camarero agarra a ${r.sirve_cm} cm, ${r.dentro_cm ? `choques de ${r.dentro_cm} cm como mucho` : "nada entra más de 3 cm"}`);
    }
    return txt.join(' / ');
  },
  // comer no depende de lo que se coma: todo lo de la carta y tres cosas inventadas aquí, de las que solo se da la forma
  async comidas(p) {
    const r = await p.evaluate(() => {
      const f = figura, V = f.V3, C = f.CARTA, R = {}; let T = 50, nan = 0; f.manual = 1; f.setCine(false); f.VIDA.auto = false; f.PRI.pausa = 1e9;
      const liso = {n: 'x', un: 'x', re: 'xxxx', en: 'x', precio: ''}, caja = (x, y, z, a, b, c) => Math.max(Math.abs(x) - a, Math.abs(y - b) - b, Math.abs(z) - c);
      C.manzana = {...liso, morder: {caja: [[-.7, -.1, -.7], [.7, 1.2, .7]], f: (x, y, z) => Math.hypot(x, y - .52, z) - .5, color: () => '#d8392f'}};
      C.lasana = {...liso, con: 'dados', morder: {caja: [[-1, -.1, -.8], [1, .8, .8]], f: (x, y, z) => caja(x, y, z, .85, .3, .65), color: () => '#e0a04e'}};
      C.dados = {...liso, picar: {num: 5, L: .3, color: '#ffe08a', en: '#ffffff', uno: 'Dado', pieza: () => new f.THREE.BoxGeometry(.2, .3, .2)}};
      const corre = (s, fin) => { for (let i = 0; i < s * 60; i++) { f.tick(T += 1 / 60); if (!isFinite(f.agarre('').x)) nan++; if (fin && fin()) return true; } return !fin; };
      f.pideCafe(); corre(45, () => f.SV.st === 'pide'); f.SV.st = 'comen'; const s = f.sit;
      const hace = (k, t, ve) => { s.ocio = 1e9; s.acc = {k, t: 0}; f.CH.w = 1e9; corre(t, () => { ve?.(s.acc?.t || 0); return !s.acc; }); };
      for (const k of [...f.platos(), 'manzana', 'lasana']) { f.ponDelante(s, {com: k}); const c = s.c, o = R[k] = {boca: 0, mano: 0}; corre(.3);
        if (C[k].morder) { const B = f.bocados(k); o.n = B.length; let g = 0; while (f.puede.morder(c) && g++ < 12) { const q = B[c.b]; hace('morder', 2, t => { if (t > 1.74 && t < 1.84) o.boca = Math.max(o.boca, c.plato.b.localToWorld(new V(q.x, q.y, q.z + Math.min(.33, q.mano.z1 - q.z - .06))).distanceTo(f.boca())); if (t > .9 && t < 1.8) { let d = 9; const g = c.plato.b.worldToLocal(f.agarre('')); for (const v of B[c.b - 1]?.quedan || B[0].quedan) d = Math.min(d, Math.hypot(v.x - g.x, v.z - g.z)); o.mano = Math.max(o.mano, d); } }); s.acc = null; } o.queda = B.length - c.b; }
        if (c.plato.lado) { let m = 9; const n0 = c.p; hace('picar', 3.8, t => { if (t > 1.3 && t < 1.45 && c.fr) m = Math.min(m, c.fr.localToWorld(new V(0, -c.fr.L / 2, 0)).distanceTo(f.boca()), c.fr.localToWorld(new V(0, c.fr.L / 2, 0)).distanceTo(f.boca())); }); o.pica = m; o.uno = n0 - c.p; } }
      for (const k of f.bebidas()) { f.ponDelante(s, {beb: k}); const c = s.c, o = R[k] = {bebe: 0}; corre(.3); hace('beber', 5, t => { if (t > 2 && t < 2.8) o.bebe = Math.max(o.bebe, c.vaso.localToWorld(new V(0, c.vaso.h, -c.vaso.r)).distanceTo(f.boca())); }); o.baja = 1 - c.vaso.nivel; }
      return {R, nan};
    });
    for (const [k, o] of Object.entries(r.R)) exige(!r.nan && (o.n === undefined || o.n >= 3 && o.n <= 10 && !o.queda && o.boca < .4 && o.mano < .45) && (o.pica === undefined || o.pica < .4 && o.uno === 1) && (o.bebe === undefined || o.bebe < .3 && o.baja > .2), k + ' ' + JSON.stringify(o));
    const m = q => Math.max(...Object.values(r.R).map(o => o[q] || 0)) * 10;
    return `${Object.keys(r.R).length} cosas, dos inventadas: ${Object.entries(r.R).filter(v => v[1].n).map(([k, o]) => k + ' ' + o.n).join(', ')} bocados; a ${m('boca').toFixed(1)} cm de la boca como mucho, bebidas a ${m('bebe').toFixed(1)}`;
  },
  // en la heladería: eligen sabor, se lo dan en la mano y se lo comen; al bailar o pasear no se rompe
  async helado(p) {
    const r = await p.evaluate(() => {
      const f = figura; let T = 50, lejos = 0, lam = 0, min = 9, nb = 0, fin_ = 0, ma = null, golpe = 0, alza = -9, k = 0; const V = f.V3; f.manual = 1; f.setCine(true); f.duo(true);
      const corre = (s, fin) => { for (let i = 0; i < s * 60; i++) { f.tick(T += 1 / 60); k++; if (!f.held && fin_ >= 0 && lam) { fin_++; const m = f.agarre(''), l = f.fig.worldToLocal(m.clone()); if (ma && fin_ < 90) golpe = Math.max(golpe, l.distanceTo(ma)); ma = l; if (fin_ > 90 && !f.actual()) alza = Math.max(alza, l.y); } else if (f.held) { fin_ = 0; ma = f.fig.worldToLocal(f.agarre('')); } const h = f.held, u = h ? h.c || 0 : 0; if (h && !f.actual() && h.a > .99) { const L = f.toque(h.s, h.n), p = h.G.localToWorld(new V(0, L[0], -L[1])); if (h.n < f.CARTA[h.s].lamer.lam) { if (u > 1.2 && u < 1.6) lejos = Math.max(lejos, p.distanceTo(f.boca())); const g = f.lenguaDe(f.fig); if (g.visible && u > 1.1 && u < 1.7) { lam++; min = Math.min(min, g.localToWorld(new V(0, 0, .42)).distanceTo(p)); } } else if (u > 1.32 && u < 1.4) { nb++; lejos = Math.max(lejos, p.distanceTo(f.boca())); } } if (fin && fin()) return true; } return !fin; };
      const o = {}; f.pideHelado(); o.llegan = corre(40, () => f.HE_.st === 'elige'); document.querySelector('[data-c="s:choco"]').click(); o.dados = corre(40, () => f.HE_.st === ''); o.dos = !!f.held && f.held.s === 'choco' && !!f.conEl(() => f.held);
      f.ir(20, 20); corre(5); f.play('salto'); corre(3); o.acaban = corre(90, () => !f.held && !f.conEl(() => f.held)); corre(11);
      return {...o, lam, nb, golpe_cm: +(golpe * 10).toFixed(1), alza: +alza.toFixed(1), lengua_cm: +(min * 10).toFixed(1), boca_cm: +(lejos * 10).toFixed(1), seg: Math.round(k / 60)};
    });
    exige(r.llegan && r.dados && r.dos && r.acaban && r.lam > 60 && r.nb > 3 && r.lengua_cm < 2.5 && r.boca_cm < 6 && r.golpe_cm < 4.5 && r.alza < 11, JSON.stringify(r));
    return `en ${r.seg} s, la lengua llega a ${r.lengua_cm} cm del helado y al acabar la mano baja sin saltos`;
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
  // dos caras de distinto color en el mismo plano se pelean por dibujarse y parpadean: no puede haber ninguna, en ningún local
  async parpadeo(p) {
    const r = await p.evaluate(() => {
      const f=figura,V=f.V3,T=[];f.world.updateMatrixWorld(true);const vis=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
f.world.traverse(o=>{if(!o.isMesh||!vis(o)||o.isInstancedMesh)return;const m=o.material,g=o.geometry;if(!(m.uniforms?.b||m.isMeshBasicMaterial)||m.side===1||m.transparent||m.polygonOffset)return;const P=g.attributes.position,C=g.attributes.color,I=g.index,n=I?I.count:P.count;if(n>60000)return;let q=o,nom='';while(q&&!nom){nom=q.nom||'';q=q.parent}
 for(let i=0;i<n;i+=3){const k=[0,1,2].map(j=>I?I.getX(i+j):i+j),v=k.map(j=>new V().fromBufferAttribute(P,j).applyMatrix4(o.matrixWorld)),N=new V().crossVectors(v[1].clone().sub(v[0]),v[2].clone().sub(v[0])),A=N.length()/2;if(A<.05)continue;N.normalize();if(N.y<-.9||m.depthWrite===false||o.position.y<0&&N.y>.9)continue;T.push({v,N,A,d:N.dot(v[0]),c:C?[C.getX(k[0]),C.getY(k[0]),C.getZ(k[0])].map(x=>Math.round(x*255)).join():(m.uniforms?.b?.value||m.color)?.getHexString?.()+(m.map?'tex':''),nom,o})}});
const H=new Map();for(const t of T){const K=[t.N.x,t.N.y,t.N.z].map(x=>Math.round(x*20)).join();(H.get(K)||H.set(K,[]).get(K)).push(t)}
const din=(p,t)=>{for(let i=0;i<3;i++){const a=t.v[i],b=t.v[(i+1)%3];if(new V().crossVectors(b.clone().sub(a),p.clone().sub(a)).dot(t.N)<1e-3)return false}return true};
const R=new Map();for(const L of H.values()){L.sort((a,b)=>a.d-b.d);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length&&L[j].d-L[i].d<.012;j++){const a=L[i],b=L[j];if(a.c===b.c||a.N.dot(b.N)<.9999)continue;const w=(s,t)=>[[1,1,1],[4,1,1],[1,4,1],[1,1,4]].map(q=>{const S=q[0]+q[1]+q[2];return s.v[0].clone().multiplyScalar(q[0]/S).addScaledVector(s.v[1],q[1]/S).addScaledVector(s.v[2],q[2]/S)}).find(p=>din(p,t));const p=w(a,b)||w(b,a);if(!p)continue;const k=[a.nom,a.c,b.nom,b.c].join(' ')+' n'+a.N.toArray().map(x=>x.toFixed(1));const e=R.get(k)||{n:0,p};e.n++;R.set(k,e)}}
      return {tri: T.length, casos: [...R].map(([k, e]) => k + ' en ' + e.p.toArray().map(x => x.toFixed(1)))};
    });
    exige(r.tri > 1000 && !r.casos.length, JSON.stringify(r).slice(0, 900));
    return `${r.tri} caras revisadas, ninguna encimada`;
  },
  // la página tal cual, en tiempo real y con toques de móvil
  // cada plan se cumple entero, hablando y sin atravesar nada
  async 'planes-a'(p) { return planes(p, [['cine', {peli: 'monstruo'}], ['baile', {}], ['banco', {}], ['ir', {l: 'fuente'}]]); },
  async 'planes-b'(p) { return planes(p, [['robot', {}], ['pelea', {}], ['discutir', {}], ['acro', {}], ['paseo', {}]]); },
  async 'planes-c'(p) { return planes(p, [['cafe', {pide: ['zumo', 'burger']}], ['helado', {sabor: 'menta'}]]); },
  // entiende frases normales, en orden, y no se cree lo que se niega
  async ordenes(p) {
    const C = {'que vayan al cine a ver la de miedo y luego a bailar': 'cine:monstruo baile', 'que se peleen': 'pelea', 'pelead contra el robot': 'robot', 'id a cenar una hamburguesa y después al cine, pero que no bailen': 'cafe:burger cine', 'un helado de chocolate y un paseo': 'helado:choco paseo',
      'discutid un rato': 'discutir', 'que hagan las paces': 'paces', 'sentaos en un banco': 'banco', 'id andando hacia la heladería': 'ir:helado', 'id a la fuente': 'ir:fuente', 'haz un mortal hacia atrás': 'acro:atras', 'parad': 'para', 'haced lo que queráis': 'libre', 'que ella le diga que se muda a Marte': '-', 'tomad un café': 'cafe:cafe', 'pedid un bocadillo y un batido': 'cafe:batido:bocadillo', 'que se coman una pizza': 'cafe:pizza', 'compradle una piruleta': 'helado:piruleta'};
    const r = await p.evaluate(L => L.map(t => (figura.entiende(t) || [['-', {}]]).map(([k, o]) => [k, ...Object.values(o).flat()].join(':')).join(' ')), Object.keys(C));
    Object.entries(C).forEach(([t, q], i) => exige(r[i] === q, `«${t}» → ${r[i]}, y era ${q}`));
    // lo que llega de Claude se limpia: solo texto y caras que existen
    const l = await p.evaluate(() => figura.lineas([{quien: 'el', texto: ' Hola ', cara: 'constructor', oye: 'risa'}, {quien: 'x', texto: 'Qué tal', cara: 'enfado'}, {texto: 5}, null]));
    exige(l.length === 2 && l[0].q === 'L' && l[0].txt === 'Hola' && !l[0].ca && l[0].re === 'risa' && l[1].ca === 'enfado', JSON.stringify(l));
    return `${r.length} frases`;
  },
  // Claude, simulado: pone los planes y las palabras; si falla, siguen con lo suyo
  async improvisa(p) {
    const r = await p.evaluate(async () => {
      const f = figura, G = f.GUION, dichas = new Set(); let T = 50; f.manual = 1; f.setCine(true); f.VIDA.auto = false; const o = {pedido: 0};
      const corre = (s, fin) => { for (let i = 0; i < s * 60; i++) { f.tick(T += 1 / 60); for (const d of f.DICE) if (d.on) dichas.add(d.txt); if (fin && fin()) return true; } return !fin; };
      G.fn = {json: async t => { o.pedido++; o.ctx = t.includes('Marte'); return {resumen: 'Ella se muda.', planes: [{plan: 'hablar', lineas: [{quien: 'ella', texto: 'Me mudo a Marte.', cara: 'triste', oye: 'sorpresa'}, {quien: 'el', texto: '<b>¿Con quién?</b>', cara: 'enfado', oye: 'risa'}]}, {plan: 'constructor'}]}; }}; G.on = true;
      await f.ordena('que ella le diga que se muda a Marte'); o.acaba = corre(40, () => !f.VIDA.plan && !f.VIDA.cola.length); o.dice = dichas.has('Me mudo a Marte.') && dichas.has('<b>¿Con quién?</b>'); o.html = !!document.querySelector('.dice b');
      G.fn = {json: async () => { throw {code: 'rate_limited'}; }}; await f.ordena('que ella le cuente un secreto larguísimo a él ahora mismo'); o.espera = !G.puede(); await f.ordena('id a la fuente'); o.sigue = corre(60, () => f.VIDA.plan?.k === 'ir'); corre(60, () => !f.VIDA.plan); G.hasta = 0;
      G.fn = {json: async () => { throw {code: 'not_granted'}; }}; await f.ordena('cuéntale otro secreto distinto y muy largo a ella sin que se entere nadie'); o.escondido = document.getElementById('claude').hidden; return o;
    });
    exige(r.pedido === 1 && r.ctx && r.acaba && r.dice && !r.html && r.espera && r.sigue && r.escondido, JSON.stringify(r));
    return 'planes y diálogo de fuera, límites y permiso negado';
  },
  // sin decirles nada: eligen, se ponen de acuerdo, varían y se acuerdan
  async autonomia(p) {
    const r = await p.evaluate(() => {
      const f = figura; let T = 50, quietos = 0, racha = 0, k = 0, nan = 0; const L = [], frases = new Set(); f.manual = 1; f.VIDA.prueba = 1; f.VIDA.auto = true; f.setCine(true); let pv = null;
      for (let i = 0; i < 60 * 900 && L.filter(x => x !== 'acuerdo').length < 7; i++) { f.tick(T += 1 / 60); k++; const q = f.VIDA.plan; if (q !== pv) { pv = q; if (q) L.push(q.k); } for (const d of f.DICE) if (d.on) frases.add(d.txt); racha = q ? 0 : racha + 1 / 60; quietos = Math.max(quietos, racha); if (!isFinite(f.fig.position.x + f.hfig.position.x)) nan++; }
      return {L, quietos: Math.round(quietos), min: +(k / 3600).toFixed(1), frases: frases.size, mem: f.VIDA.mem.length, guardado: !!localStorage.getItem('vida'), log: f.VIDA.log, nan};
    });
    const L = r.L.filter(x => x !== 'acuerdo');
    exige(!r.nan && L.length >= 6 && new Set(L).size >= 4 && r.quietos < 25 && r.frases > 15 && r.mem > 2 && r.guardado && !L.some((x, i) => i && x === L[i - 1]), JSON.stringify(r));
    return `${L.join(', ')} en ${r.min} min; ${r.frases} frases distintas`;
  },
  // el mapa: se señala un sitio y van; el mando los lleva y la cámara se pone detrás
  async mapa(p) {
    await p.evaluate(() => { document.getElementById('mini').click(); }); await p.waitForTimeout(400);
    const r = await p.evaluate(() => {
      const f = figura, o = {}, $ = k => document.getElementById(k); let T = 50; f.manual = 1; f.setCine(true); f.VIDA.auto = false; const corre = (s, fin) => { for (let i = 0; i < s * 60; i++) { f.tick(T += 1 / 60); if (fin && fin()) return true; } return !fin; }; corre(.5);
      const toca = (x, z) => { const b = $('plano').getBoundingClientRect(); $('plano').dispatchEvent(new MouseEvent('click', {clientX: b.left + (x / 104 + 1) * b.width / 2, clientY: b.top + (z / 104 + 1) * b.height / 2, bubbles: true})); };
      o.lugares = f.LUGARES.map(l => { toca(l.x, l.z); return $('sitio').textContent === l.n; }).every(Boolean); toca(f.LUGARES[2].x, f.LUGARES[2].z); o.haz = !$('haz').hidden && $('haz').textContent; $('ve').click(); o.cierra = $('mapa').hidden; const a = f.LUGARES[2].a; corre(60, () => !f.VIDA.plan && !f.VIDA.cola.length); o.lejos = Math.hypot(f.fig.position.x - a[0], f.fig.position.z - a[1]);
      $('mini').click(); toca(-20, 20); $('ve').click(); corre(60, () => !f.VIDA.plan && !f.VIDA.cola.length); o.punto = Math.hypot(f.fig.position.x + 20, f.fig.position.z - 20);
      const b = $('palo').getBoundingClientRect(), ev = (t, x, y) => $('palo').dispatchEvent(new PointerEvent(t, {pointerId: 1, clientX: b.left + b.width * x, clientY: b.top + b.height * y, bubbles: true})); $('palo').setPointerCapture = () => {}; f.ir(0, 5); corre(8);
      const p0 = f.fig.position.clone(), c = Math.atan2(f.ctl.target.x - f.cam.position.x, f.ctl.target.z - f.cam.position.z); ev('pointerdown', .5, .5); ev('pointermove', .5, .15); corre(1.5); const d = Math.atan2(f.fig.position.x - p0.x, f.fig.position.z - p0.z); o.rumbo = Math.abs(Math.atan2(Math.sin(d - c), Math.cos(d - c)));
      ev('pointermove', .95, .5); corre(1); ev('pointermove', .5, .2); corre(5); o.detras = Math.abs(Math.atan2(Math.sin(f.fig.rotation.y - Math.atan2(f.ctl.target.x - f.cam.position.x, f.ctl.target.z - f.cam.position.z)), Math.cos(f.fig.rotation.y - Math.atan2(f.ctl.target.x - f.cam.position.x, f.ctl.target.z - f.cam.position.z)))); ev('pointerup', .5, .2); const q = f.fig.position.clone(); corre(2); o.frena = f.fig.position.distanceTo(q); return o;
    });
    exige(r.lugares && r.haz === 'Tomar un helado' && r.cierra && r.lejos < 5 && r.punto < 5 && r.rumbo < .5 && r.detras < .5 && r.frena < 4, JSON.stringify(r));
    return `señala, va y se guía (rumbo a ${(r.rumbo * 57).toFixed(0)}°, cámara a ${(r.detras * 57).toFixed(0)}° de su espalda)`;
  },
  async toques(p) {
    const estado = () => p.evaluate(() => ({on: figura.CI.on, plano: figura.CI.sh?.n, veces: figura.CI.hist.length, st: figura.duelo()?.st, x: figura.fig.position.x, z: figura.fig.position.z, cara: figura.gesto()}));
    // espera al estado, no al reloj: sin tarjeta gráfica el mundo va más lento
    const hasta = (f, texto) => p.waitForFunction(f, null, {timeout: 20000}).catch(() => { throw new Error(texto); });
    await hasta(() => figura.CI.sh, 'la cámara de cine no arranca');
    await p.evaluate(() => { figura.VIDA.auto = false; });
    const a = await estado(); exige(a.on && a.plano, 'la cámara de cine no arranca');
    await p.touchscreen.tap(215, 45); await p.waitForTimeout(500);
    exige((await estado()).veces > a.veces, 'tocar el cielo no cambia de plano');
    exige(!await p.isVisible('#acts') && !await p.isVisible('#views'), 'los controles sueltos ocupan pantalla');
    await p.tap('#more'); await p.tap('[data-v=face]'); await p.tap('[data-e=risa]'); await p.waitForTimeout(700);
    const c = await estado(); exige(!c.on && c.cara === 'risa', 'Cara no fija la cámara o no ríe');
    await p.tap('[data-e=auto]'); await p.tap('[data-v=front]'); await p.tap('#more'); await p.waitForTimeout(2500);
    await p.touchscreen.tap(300, 520);
    await p.waitForFunction(c => Math.hypot(figura.fig.position.x - c.x, figura.fig.position.z - c.z) > 0.5, c, {timeout: 20000}).catch(() => { throw new Error('no va al suelo tocado'); });
    await p.tap('#who'); exige(await p.evaluate(() => figura.quien()) === 'Él', 'el botón no cambia de personaje');
    await p.tap('#more'); await p.tap('#cine'); await p.tap('[data-a=beso]'); await hasta(() => figura.gesto() === 'beso', 'no lanza el beso'); await hasta(() => !figura.actual(), 'el beso no acaba'); await p.tap('#more');
    await p.tap('[data-p=cine]'); await hasta(() => figura.VIDA.plan?.k === 'cine', 'el botón no los manda al cine'); await p.tap('#cortar'); await hasta(() => !figura.VIDA.plan, 'no se puede parar el plan');
    await p.fill('#manda', 'pelead contra el robot'); await p.press('#manda', 'Enter');
    await p.waitForFunction(() => figura.duelo()?.st === 'pelea', null, {timeout: 45000}).catch(() => { throw new Error('no empieza la pelea'); });
    await p.tap('[data-f=fin]'); await hasta(() => !figura.duelo(), 'Terminar no acaba la pelea');
    exige(!await p.isVisible('#acts') && await p.isVisible('#ideas') && await p.isVisible('#mini'), 'los botones no vuelven a su sitio');
    return 'cámara, expresiones, andar, cambio de personaje, planes y pelea';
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
  const ctx = await b.newContext(movil ? {viewport: {width: 390, height: 780}, isMobile: true, hasTouch: true} : {viewport: {width: 300, height: 330}, reducedMotion: ['charla', 'helado'].includes(n) ? 'no-preference' : 'reduce'});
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
