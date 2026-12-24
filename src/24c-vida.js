/* ---------- la vida: planes, ganas y memoria ----------
 Tú dices qué hacen («id al cine») y ellos ponen los pasos, los gestos y la conversación. Cada plan es un guion con pausas: cada yield espera
 unos segundos (número) o a que algo se cumpla (función). Se puede cortar en cualquier momento. Si nadie les dice nada, deciden ellos según sus ganas,
 sus gustos y lo que ya han hecho. Para añadir un plan basta con ponerlo en PLANES y, si es por palabras, en ORDENES. */
const VIDA={auto:!still,plan:null,cola:[],t:0,libre:9,mem:[],log:[],enfado:0,hace:'',usa:0,ganas:{ella:{hambre:.35,cansancio:.1,aburrimiento:.5,charla:.3},el:{hambre:.45,cansancio:.15,aburrimiento:.45,charla:.25}}};
const GUSTO={ella:{baile:.22,paseo:.08,acro:.16,cine:.05,banco:.04},el:{helado:.16,robot:.12,cafe:.1,cine:.12,banco:.08}};
// qué alivia cada plan y cuánto cansa
const EFECTO={cine:{aburrimiento:-.8,cansancio:-.4},baile:{aburrimiento:-.7,cansancio:.4,charla:-.1},cafe:{hambre:-.95,cansancio:-.45,charla:-.4},helado:{hambre:-.45,aburrimiento:-.2,charla:-.2},robot:{aburrimiento:-.7,cansancio:.4},pelea:{aburrimiento:-.7,cansancio:.4},paseo:{aburrimiento:-.3,charla:-.4},banco:{cansancio:-.8,charla:-.6},acro:{aburrimiento:-.5,cansancio:.3},discutir:{charla:-.3},paces:{charla:-.2}};
const QUE={cine:'Cine',baile:'Bailar',cafe:'Café',helado:'Helado',pelea:'Pelea',robot:'Robot',paseo:'Pasear',banco:'Sentarse',discutir:'Discutir',paces:'Hacer las paces',acro:'Acrobacias'};
const HACEN={cine:'Van al cine',baile:'Se van a bailar',cafe:'Van a la cafetería',helado:'Van a por un helado',pelea:'Se retan a un combate',robot:'Buscan al robot',paseo:'Dan un paseo',banco:'Buscan dónde sentarse',discutir:'Empiezan a discutir',paces:'Hacen las paces',acro:'Hacen acrobacias'};
const sujeto=q=>q==='ella'?'Ella':'Él',clave=g=>g===ELLA?'ella':'el',otro=q=>q==='ella'?'el':'ella',cuerpo=q=>q==='ella'?ELLA:hfig;
const con=(q,f)=>cuerpo(q)===LEAD?f():duo&&swap(EL,f);
const cuenta=txt=>{if(VIDA.log.at(-1)===txt)return;VIDA.log.push(txt);if(VIDA.log.length>40)VIDA.log.shift();pintaVida()};
const recuerda=(k,d={})=>{VIDA.mem.push({k,d,n:0});if(VIDA.mem.length>24)VIDA.mem.shift()};
/* --- pasos que usan los planes --- */
const lejos=(x,z)=>hypot(LEAD.position.x-x,LEAD.position.z-z),juntos=()=>!duo||LEAD.position.distanceTo(MATE.position)<12.5;
function*hasta(f,max=30){const t=VIDA.t;yield()=>f()||VIDA.t-t>max;return f()}
function*anda(x,z,cerca=3){for(let i=0;i<4&&lejos(x,z)>cerca;i++){go(x,z);yield*hasta(()=>!dest,45)}yield*hasta(()=>juntos()&&(!duo||!EL.s.dest),8)}
// una conversación; andando: se habla de camino, sin pararse
function*hablan(k,andando){const L=GUION.toma(k)||(Array.isArray(k)?k:TEMAS[k]&&tema(k));if(!L||!duo)return;CH.sig=L;CH.an=!!andando;CH.on=0;CH.w=0;yield*hasta(()=>!CH.sig&&!CH.on,L.length*7+6);CH.sig=null}
// de camino: hablan mientras andan, y siguen cuando llegan
function*camino(x,z,k){if(k&&duo&&lejos(x,z)>22){const L=GUION.toma(k)||tema(k);CH.sig=L;CH.an=true;CH.on=0;CH.w=1.2}yield*anda(x,z);yield*hasta(()=>!CH.sig&&!CH.on,14);CH.sig=null;CH.an=false}
function*depie(){if(F)endDuel();if(cada_(()=>sit||cita))levanta();yield*hasta(()=>!F&&!cada_(()=>sit||cita),14);yield*sueltan()}
function*sueltan(){if(cada_(()=>held))yield*hasta(()=>!cada_(()=>held),50);cada(()=>{if(held){S.remove(held.G);held=null}})}
const cada_=f=>f()||duo&&swap(EL,f);
function*fuera(){if(dentro)yield*anda(...cafeAt(CAFE.puerta-3,20))}
const suelta=(q,txt)=>{if(duo||cuerpo(q)===LEAD)di(cuerpo(q),txt)};
/* --- los planes --- */
const PLANES={
 *cine(o){yield*depie();yield*fuera();const k=PELIS[o.peli]?o.peli:elige_(Object.keys(PELIS).filter(p=>!VIDA.mem.slice(-6).some(m=>m.k===p)));FILM.k=k;FILM.t=-1;FILM.n=-1;GUION.pide('tras.'+k,`salen de ver la película «${PELIS[k]}» y la comentan`);
  yield*camino(...CINE.at(0,21),'va.cine');cuenta(`Ponen «${PELIS[k]}».`);const A=ASIENTOS.filter(a=>a.cine&&!a.fila&&abs(a.x)<3);if(LEAD.position.distanceTo(_c.set(A[1].p[0],0,A[1].p[1]))<LEAD.position.distanceTo(_a.set(A[0].p[0],0,A[0].p[1])))A.reverse();
  sientate(A);if(!(yield*hasta(()=>sit?.st==='sentado'&&(!duo||EL.s.sit?.st==='sentado'),45)))return;
  yield 1;FILM.t=0;const ojos=setMira(V(...(([x,z])=>[x,13,z])(CINE.at(0,-14))));try{yield 9;cada(()=>say('sorpresa',2));yield 3;yield*hablan('peli.'+k);yield*hasta(()=>FILM.t<0||FILM.t>24,30);cada(()=>say(k==='monstruo'?'risa':'sonrisa',2.5));yield*hasta(()=>FILM.t<0,20)}finally{ojos();FILM.t=-1}
  recuerda(k);yield*hablan('tras.'+k);yield*depie()},
 *baile(o){yield*depie();yield*fuera();yield*camino(...PISTA.at(0,4),'va.baile');cuenta('Suena la música y se enciende la pista.');MUSICA.on=1;
  try{play('baile');yield 9;suelta(elige_(['ella','el']),elige_(DICHOS.mitad));cada(()=>say('risa',2.5));yield 8;stopAct();yield 1;play('pirueta');yield*hasta(()=>!act,6);play('baile');cada(()=>say('sonrisa',3));yield o.largo?26:13}finally{MUSICA.on=0;if(busy()&&act.name==='baile')stopAct()}
  yield 1.2;recuerda('baile');yield*hablan('tras.baile')},
 *cafe(o){yield*depie();GUION.pide('mesa','están sentados en la cafetería, comiendo y bebiendo');if(!dentro)yield*camino(...cafeAt(CAFE.puerta,20),'va.cafe');pideCafe();
  yield*hasta(()=>SV.st==='pide',60);yield 1.5;if(SV.st==='pide'&&!SV.ped){const p=o.pide?.length?o.pide:[pick(bebidas()),ganas_(LEAD).hambre>.4?pick(platos()):null].filter(Boolean);for(const k of p){encargo(k);yield .4}encargo('listo')}
  yield*hasta(()=>SV.st==='comen',45);cuenta('Ya tienen lo suyo en la mesa.');yield 4;yield*hablan('mesa');yield*hasta(()=>SV.st!=='comen'||!cada_(()=>sit&&!sit.M.libre&&!acabado(sit.c)),75);
  recuerda('cafe');if(SV.st==='comen'){yield*hablan('mesa');levanta()}yield*depie();yield*fuera();yield*hablan('tras.cafe')},
 *helado(o){yield*depie();yield*camino(...cafeAt(HEL.x,14),'va.helado');pideHelado();yield*hasta(()=>HE_.st==='elige',40);yield*hasta(()=>HE_.st!=='elige',o.sabor?1:5);if(HE_.st==='elige')sabor(sabores().includes(o.sabor)?o.sabor:pick(sabores()));
  yield*hasta(()=>!HE_.st,40);recuerda('helado');yield 1;if(!dentro)go(...cafeAt(HEL.x-3,22));yield*hasta(()=>!dest,8);cuenta('Se comen el helado.');yield 21;cuenta('Siguen con el helado paseando.');yield*anda(...cafeAt(HEL.x-14,24));yield*hablan('helado');yield*sueltan()},
 *robot(){yield*depie();yield*fuera();yield*camino(0,9,'va.robot');const q=clave(LEAD);cuenta('El robot cae del cielo.');duel();const f=F;yield*hasta(()=>F!==f||F.st==='fuera',150);if(F===f)yield*hasta(()=>F!==f,6);
  const g=f.rob.hp<f.her.hp;cuenta(g?sujeto(q)+' tumba al robot.':'El robot gana esta vez.');recuerda('robot',{g});yield 1;yield*anda(LEAD.position.x,LEAD.position.z);yield*hablan(g?'robot.gana':'robot.pierde')},
 *pelea(){if(!duo){yield*PLANES.robot();return}yield*depie();yield*fuera();yield*camino(0,9);yield*hablan('reto');yield*hasta(()=>juntos()&&!EL.s.dest,6);const a=clave(LEAD);duel(true);const f=F;yield*hasta(()=>F!==f||F.st==='fuera',150);if(F===f)yield*hasta(()=>F!==f,6);yield*hasta(()=>!act&&!EL.s.act,5);
  const g=f.her.hp>=f.rob.hp?a:otro(a);cuenta(sujeto(g)+' gana el combate.');recuerda('gana.'+(g==='ella'?'E':'L'));yield*hablan('gana.'+(g==='ella'?'E':'L'))},
 *paseo(){yield*depie();yield*fuera();let a=Math.atan2(LEAD.position.x,LEAD.position.z);const s=rnd()<.5?1:-1;GUION.pide('paseo','van paseando por el parque');for(let i=0;i<3;i++){a+=s*.75;const p=[sin(a)*91,cos(a)*91];if(i===1)yield*anda(...p,6);else yield*camino(...p,'paseo')}yield*anda(sin(a)*30,cos(a)*30,6)},
 *banco(){yield*depie();yield*fuera();const L=ASIENTOS.filter(a=>a.banco),G=L.reduce((m,a)=>lejos(...a.p)<lejos(...m.p)?a:m).g,A=L.filter(a=>a.g===G);if(lejos(...A[1].p)<lejos(...A[0].p))A.reverse();GUION.pide('banco','están sentados en un banco del parque, tranquilos');sientate(A);if(!(yield*hasta(()=>sit?.st==='sentado'&&(!duo||EL.s.sit?.st==='sentado'),45)))return;yield 1.5;yield*hablan('banco');yield 5;yield*hablan('banco');yield 3;yield*depie()},
 *discutir(){if(!duo)return;yield*depie();yield*fuera();yield*anda(LEAD.position.x,LEAD.position.z);cada(()=>{mood='enfado'});try{yield*hablan('discutir');cuenta('Se dan la espalda, sin hablarse.');yield*espaldas()}finally{cada(()=>{mood='normal'})}recuerda('discutir');VIDA.enfado=0;yield*hablan('paces');cuenta('Hacen las paces.');play('beso');yield 1.5},
 *paces(){yield*depie();VIDA.enfado=0;yield*anda(LEAD.position.x,LEAD.position.z);yield*hablan('paces');cada(()=>say('risa',2.5));yield 1},
 *acro(o){yield*depie();yield*fuera();yield*camino(0,9);yield*hablan('acro');const L=o.mov?[o.mov]:mezcla(['mortal','rueda','atras','pino','voltereta','voladora','giratoria']).slice(0,3);for(const m of L){play(m);yield*hasta(()=>!act,9);yield .6}suelta(clave(MATE),elige_(DICHOS.bravo));yield 1.5;
  if(duo&&!o.mov){const m=elige_(L);yield*hasta(()=>!EL.s.dest,5);swap(EL,()=>play(m));yield*hasta(()=>!EL.s.act,9);play('anima');yield*hasta(()=>!act,6)}recuerda('acro');yield*hablan('tras.acro')},
 *beso(){yield*depie();yield*anda(LEAD.position.x,LEAD.position.z);play('beso');yield*hasta(()=>!act,6);if(duo)swap(EL,()=>say('risa',2.5))},
 *saluda(){yield*depie();hello();EL.hi=1;yield 3},
 *hablar(o){yield*depie();yield*anda(LEAD.position.x,LEAD.position.z);yield*hablan(o.lineas||'parque')}};
function*espaldas(){const a=Math.atan2(MATE.position.x-LEAD.position.x,MATE.position.z-LEAD.position.z);CH.w=99;EL.quieto=1;try{facing=a+PI;swap(EL,()=>{dest=null;facing=a});yield 5;facing=a;swap(EL,()=>{facing=a+PI});yield 1.2}finally{EL.quieto=0;CH.w=3}}
const elige_=L=>L.length?pick(L):null,mezcla=L=>L.map(v=>[rnd(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]),ganas_=G=>VIDA.ganas[clave(G)];
let MIRA=null;const setMira=p=>{MIRA=p;return()=>{MIRA=null}};
/* --- quién decide --- */
function encola(L,suyo){if(!suyo){cortaPlan();VIDA.cola=[];VIDA.enfado=max(0,VIDA.enfado-.2)}VIDA.cola.push(...L);VIDA.libre=0;pintaVida()}
// deja lo que estén haciendo, sin cortes bruscos: se levantan, paran el baile o acaban la pelea
function cortaPlan(){const p=VIDA.plan;VIDA.plan=null;p?.g.return();CH.sig=null;CH.on=0;CH.an=false;CH.w=4;if(p){dest=null;if(duo)swap(EL,()=>{dest=null});for(const d of DICE)calla(d)}if(p&&F)endDuel();if(p&&!sit&&cada_(()=>cita))cancela();if(p&&cada_(()=>sit))levanta();MIRA=null;MUSICA.on=0;pintaVida()}
// el usuario coge el mando: se para el plan y la autonomía espera un rato
function mando(s=25){if(VIDA.plan||VIDA.cola.length){VIDA.cola=[];cortaPlan();avisa('Ahora los llevas tú.')}VIDA.libre=s;VIDA.usa=0}
const puntua=(q,k)=>{const g=VIDA.ganas[q],e=EFECTO[k];let s=GUSTO[q][k]||0;for(const n in e)s+=e[n]<0?min(-e[n],g[n]):-e[n]*g[n]*.8;const i=VIDA.mem.findLastIndex(m=>(m.p||m.k)===k);if(i>=0)s-=.75/(VIDA.mem.length-i);const r=VIDA.hechos||[];const j=r.lastIndexOf(k);if(j>=0)s-=.9/(r.length-j);return s};
const LIBRES=['cine','baile','cafe','helado','robot','pelea','paseo','banco','acro'];
function decide(){const orden=q=>LIBRES.map(k=>[puntua(q,k)+rnd()*.22,k]).sort((a,b)=>b[0]-a[0]);const E=orden('ella'),L=orden('el');if(!duo){const q=clave(LEAD),k=(q==='ella'?E:L).map(v=>v[1]).find(k=>k!=='pelea');return[[k,{}]]}
 if(VIDA.enfado>.75)return[['discutir',{}]];
 const q=E[0][0]>=L[0][0]?'ella':'el',o=otro(q),mia=q==='ella'?E:L,suya=q==='ella'?L:E,k=mia[0][1],de=suya.find(v=>v[1]===k)[0],alt=suya[0][1];
 return[['acuerdo',{q,k,alt,de:suya[0][0]-de}]]}
// uno propone; el otro acepta, cede a regañadientes o propone otra cosa
PLANES.acuerdo=function*({q,k,alt,de}){const o=otro(q),A=q==='ella'?'E:':'L:',B=q==='ella'?'L:':'E:',p=pick(PROPONE[k]);yield*anda(LEAD.position.x,LEAD.position.z);
 if(de<.38||alt===k){yield*hablan([A+p,B+pick(ACEPTA)+' >sonrisa']);cuenta(`${sujeto(q)} propone un plan. ${HACEN[k]}.`);VIDA.cola.unshift([k,{}]);return}
 VIDA.enfado=min(1,VIDA.enfado+.28);const cede=rnd()<.5;yield*hablan([A+p,B+pick(NIEGA)+' >triste',B+pick(PROPONE[alt]),A+(cede?pick(CEDE):pick(NIEGA))+(cede?' >sonrisa':' >enfado'),...(cede?[]:[B+pick(CEDE)])]);const g=cede?alt:k;cuenta(`${sujeto(cede?q:o)} cede. ${HACEN[g]}.`);VIDA.cola.unshift([g,{}],[cede?k:alt,{}])};
function vida(dt){VIDA.t+=dt;pelicula(dt);suena();mapas(dt);const V_=VIDA;
 {const ec=.0022;for(const q in V_.ganas){const g=V_.ganas[q];g.hambre=min(1,g.hambre+dt*ec);g.aburrimiento=min(1,g.aburrimiento+dt*(V_.plan?.0008:.006));g.charla=min(1,g.charla+dt*ec);g.cansancio=clamp(g.cansancio+dt*(cada_(()=>sit)?-.006:.0014),0,1)}}
 luces(busy()&&act.name==='baile'&&lejos(PISTA.x,PISTA.z)<17?1+Math.floor(act.t/BT/2):0);
 if(V_.plan){const p=V_.plan;for(let i=0;i<20;i++){if(typeof p.w==='number'){if((p.w-=dt)>0)return}else if(p.w&&!p.w())return;const r=p.g.next();if(V_.plan!==p)return;if(r.done){V_.plan=null;if(EFECTO[p.k]){for(const q in V_.ganas)for(const n in EFECTO[p.k])V_.ganas[q][n]=clamp(V_.ganas[q][n]+EFECTO[p.k][n],0,1);(V_.hechos??=[]).push(p.k);if(V_.hechos.length>12)V_.hechos.shift()}V_.libre=max(V_.libre,V_.cola.length?0:p.k==='acuerdo'?0:3+rnd()*4);guarda();pintaVida();return}p.w=r.value;dt=0}return}
 if((V_.libre-=dt)>0)return;
 if(!V_.cola.length&&V_.auto&&(VIDA.prueba||!globalThis.figura?.manual)&&!F&&!hold&&!keys.size&&!cada_(()=>sit||cita||held)&&!SV.luego&&!opt.walk&&!HE_.st)V_.cola=decide();
 if(V_.cola.length&&(!F||F.st!=='fuera')){const[k,o]=V_.cola.shift();if(HACEN[k])cuenta(HACEN[k]+'.');V_.plan={k,o,g:PLANES[k](o||{}),w:0};pintaVida()}}
// lo vivido se guarda en el aparato: al volver, se acuerdan
const guarda=()=>{try{localStorage.setItem('vida',JSON.stringify({mem:VIDA.mem,ganas:VIDA.ganas,hechos:VIDA.hechos,enfado:VIDA.enfado,log:VIDA.log.slice(-20),trama:GUION.trama}))}catch{}};
/* --- de qué hablan cuando nadie les ha puesto tema --- */
function deQue(){if(sit?.M.cine)return null;if(sit&&!sit.M.libre)return'mesa';if(sit)return'banco';if(cada_(()=>held)&&rnd()<.8)return'helado';const m=VIDA.mem.filter(m=>!m.n&&TEMAS['mem.'+m.k]).at(-1);if(m&&rnd()<.6){m.n++;return'mem.'+m.k}return'parque'}
/* ---------- entender lo que les dices ---------- */
const plano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const MOVS={mortal:/\bmortal(es)?\b(?! (hacia )?atras)/,atras:/mortal(es)? (hacia )?atras/,voltereta:/volteret/,rueda:/\brueda|lateral/,pino:/\bpino\b/,salto:/\bsalt(o|a|ar|en|ad|e)\b/,giratoria:/giratoria/,voladora:/voladora/,pirueta:/piruet/};
// lo que hay en la carta también vale como orden; el agua no, que puede ser la de la fuente
const conCarta=(re,en)=>new RegExp([re,...deLaCarta(en,k=>k!=='agua'&&(en==='cafe'||!CARTA[k].tarrina)).map(k=>CARTA[k].re)].join('|')),enTexto=(s,L)=>L.find(k=>new RegExp(CARTA[k].re).test(s));
const ORDENES=[['cine',/\bcine\b|pelicula|\bpelis?\b/],['baile',/\bbail|discoteca|\bpista\b|\bdanc|marcha/],['helado',conCarta('helad','helado')],['cafe',conCarta(/\bcafe\b|cafeteria|\bcom(er|an|ed|e)\b|\bcen(ar|en|ad)|\bbeb(er|an|ed)\b|\btomar? algo|merend|desayun|\bbar\b|patatas/.source,'cafe')],['robot',/robot/],['paces',/\bpaces\b|reconcili|perdon/],['discutir',/discut|enfad|\bbronca|\briñ|\brin(an|ed|a)\b/],['pelea',/pele|\bluch|\bpeg(ue|ar|a)|combat|boxe/],['paseo',/pase(o|ar|en|ad|a)\b|\bvuelta|\bcamin|\bandar\b/],['banco',/\bbanco\b|\bsient|\bsent(ar|ad|en)|descans/],['acro',/acrobac|gimnas|cabriol/],['beso',/\bbes(o|ar|a|en|ad)\b/],['saluda',/\bsalud/],['hablar',/\bhabl|\bcharl|convers/]];
const SITIOS=[['fuente',/fuente/],['flores',/flor/],['cafe',/\bcafe|bar\b/],['helado',/helad/],['cine',/\bcine/],['baile',/pista|baile|discoteca/]];
const PELI_={estrellas:/estrell|espacio|cohete|marcian/,monstruo:/monstruo|miedo|terror|\blago\b/,amor:/amor|romant|lluvia/};
// de una frase a una lista de planes, en el orden en que se dicen. null: no se ha entendido
function entiende(txt){const s=plano(txt).replace(/ hay que /g,' '),L=[],nega=i=>/\b(no|ni|sin|nada de)( \S+){0,3} ?$/.test(s.slice(max(0,i-24),i));if(/^(para|parad|alto|basta|quietos?|stop)\b/.test(s))return[['para',{}]];if(/lo que (quer|quier)|a vuestro aire|por libre|\bsolos\b|autonom/.test(s))return[['libre',{}]];
 for(const[k,re]of ORDENES)for(const m of s.matchAll(new RegExp(re,'g')))if(!nega(m.index)&&!L.some(l=>l.k===k))L.push({k,i:m.index,o:{}});
 for(const[m,re]of Object.entries(MOVS)){const x=s.match(re);if(x&&!nega(x.index)&&!L.some(l=>l.o.mov===m))L.push({k:'acro',i:x.index,o:{mov:m}})}
 const hay=k=>L.find(l=>l.k===k);if(hay('robot')&&hay('pelea'))L.splice(L.indexOf(hay('pelea')),1);if(hay('paces')&&hay('discutir'))L.splice(L.indexOf(hay('paces')),1);
 let c=hay('cine'),p=Object.keys(PELI_).find(k=>PELI_[k].test(s));if(c&&p)c.o.peli=p;c=hay('helado');p=c&&enTexto(s,sabores());if(p)c.o.sabor=p;
 c=hay('cafe');if(c)c.o.pide=[enTexto(s,bebidas()),enTexto(s,platos())||(/\bcom(er|an|ed)|\bcen/.test(s)?pick(platos()):null)].filter(Boolean);
 // «id andando hasta la heladería»: solo ir
 if(/\b(andando|caminando|hacia|hasta|cerca de|acerc|senal)/.test(s)||!L.length){const l=SITIOS.find(([,re])=>re.test(s));if(l)return[['ir',{l:l[0]}]]}
 return L.length?L.sort((a,b)=>a.i-b.i).map(l=>[l.k,l.o]):null}
/* ---------- Claude pone las palabras ----------
 Solo dentro de claude.ai y si quien mira lo enciende. Escribe el diálogo que toca, con lo que ha pasado en la historia; si no llega a tiempo, dicen lo escrito. */
const GUION={fn:null,on:false,trama:'',listo:{},n:0,hasta:0,MAX:15,
 async busca(){try{this.fn=await globalThis.claude?.use?.('sample')||null}catch{this.fn=null}pintaVida()},
 puede(){return this.on&&this.fn&&!document.hidden&&this.n<this.MAX&&performance.now()>this.hasta},
 toma(k){const L=this.listo[k];if(typeof k!=='string'||!L)return null;delete this.listo[k];return L},
 escena(){const g=VIDA.ganas,f=(q)=>Object.entries(g[q]).filter(v=>v[1]>.6).map(v=>v[0]).join(', ')||'nada especial';return`Historia hasta ahora:\n${VIDA.log.slice(-10).join('\n')||'Acaba de empezar.'}\n${this.trama?'Lo que ha pedido quien mira: '+this.trama+'\n':''}Ella siente: ${f('ella')}. Él siente: ${f('el')}. ${VIDA.enfado>.5?'Hay algo de tensión entre los dos.':'Se llevan bien.'}`},
 async llama(txt){this.n++;try{return await this.fn.json(txt,{cache:false})}catch(e){if(e?.code==='not_granted'){this.on=false;this.fn=null}else this.hasta=performance.now()+(e?.code==='rate_limited'?300000:20000);pintaVida();return null}},
 // prepara una conversación mientras hacen otra cosa
 async pide(k,donde){if(!this.puede()||!duo)return;const L=lineas((await this.llama(`Escribes los diálogos de dos amigos adultos, ella y él, en un mundo de dibujos animados: un parque con cafetería, heladería, cine y pista de baile. Ella es lanzada e irónica; él, tranquilo y bromista.\n${this.escena()}\nAhora ${donde}.\nEscribe una conversación corta y natural en español de España, de 3 a 6 frases en total, de menos de 14 palabras cada una, coherente con lo que ha pasado, con humor y sin moraleja. Contenido apto para todos los públicos.\nResponde solo con JSON: {"lineas":[{"quien":"ella|el","texto":"…","cara":"normal|sonrisa|risa|sorpresa|enfado|triste|pensar","oye":"la cara de quien escucha, de la misma lista"}]}`))?.lineas);if(L)this.listo[k]=L},
 async orden(txt){const r=await this.llama(`Diriges a dos personajes de dibujos, ella y él, en un parque. ${this.escena()}\nQuien mira escribe: «${txt.slice(0,300)}»\nConviértelo en una lista de planes. Planes posibles: cine (peli: estrellas|monstruo|amor), baile, cafe (pide: lista con una bebida, ${bebidas().join('|')}, y algo de comer, ${platos().join('|')}), helado (sabor: ${sabores().join('|')}), pelea (entre ellos), robot (contra un robot), paseo, banco, discutir (y se reconcilian), paces, acro, beso, saluda, hablar (lineas: conversación de 3 a 8 frases cortas en español sobre lo que pide). Si pide algo que no está en la lista, usa hablar para que lo comenten o lo representen con palabras. Contenido apto para todos los públicos.\nResponde solo con JSON: {"resumen":"una frase que lo cuenta","planes":[{"plan":"…","peli":"…","sabor":"…","pide":["…"],"lineas":[{"quien":"ella|el","texto":"…","cara":"normal|sonrisa|risa|sorpresa|enfado|triste|pensar","oye":"…"}]}]}`);
  const L=(Array.isArray(r?.planes)?r.planes:[]).slice(0,6).filter(p=>p&&Object.hasOwn(PLANES,p.plan)&&p.plan!=='acuerdo').map(p=>[p.plan,{peli:p.peli,sabor:p.sabor,pide:Array.isArray(p.pide)?p.pide.filter(k=>typeof k==='string'&&Object.hasOwn(CARTA,k)&&CARTA[k].en==='cafe').slice(0,2):[],lineas:lineas(p.lineas)}]);return L.length?{L,txt:typeof r.resumen==='string'?r.resumen.slice(0,140):''}:null}};
// lo que llega de fuera se comprueba: solo texto corto y caras que existen
function lineas(L){if(!Array.isArray(L))return null;const c=k=>typeof k==='string'&&k!=='normal'&&Object.hasOwn(EXP,k)?k:undefined,o=L.filter(l=>l&&typeof l.texto==='string'&&l.texto.trim()).slice(0,8).map(l=>({q:l.quien==='el'?'L':'E',txt:l.texto.trim().slice(0,140),ca:c(l.cara),re:c(l.oye)}));return o.length>1?o:null}
/* ---------- música de la pista ----------
 Bombo, caja, charles y bajo hechos con osciladores, al compás del baile */
const MUSICA={on:0,t:0,i:0,g:null};
function suena(){const M=MUSICA,si=M.on&&act?.name==='baile'&&act.out===null&&puedeSonar();if(!si){if(M.g){M.g.gain.setTargetAtTime(0,AC.currentTime,.12);const g=M.g;setTimeout(()=>g.disconnect(),900);M.g=null}return}
 AC??=new(globalThis.AudioContext||globalThis.webkitAudioContext)();AC.resume();const h=AC.currentTime;if(!M.g){M.g=AC.createGain();M.g.gain.value=.16;M.g.connect(AC.destination);const b=act.t/BT;M.i=Math.ceil(b*2);M.t=h+(M.i/2-b)*BT}
 M.g.gain.setTargetAtTime(alguien()?.07:.16,h,.1);
 while(M.t<h+.15){const i=M.i,t=max(M.t,h),n=(f0,f1,d,v,ty='sine')=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d*.6);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(M.g);o.start(t);o.stop(t+d)},r=(d,v)=>{if(!M.r){M.r=AC.createBuffer(1,AC.sampleRate*.2,AC.sampleRate);const a=M.r.getChannelData(0);for(let k=0;k<a.length;k++)a[k]=Math.random()*2-1}const b=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();b.buffer=M.r;f.type='highpass';f.frequency.value=d>.1?1500:7000;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);b.connect(f).connect(g).connect(M.g);b.start(t);b.stop(t+d)};
  if(i%2===0)n(150,45,.22,1);else r(.05,.35);if(i%4===2)r(.15,.6);const N_=[45,45,48,50,41,41,43,48][Math.floor(i/4)%8],f=440*2**((N_-69)/12);if(i%4!==0)n(f*(i%8===7?2:1),f*(i%8===7?2:1),.2,.5,'triangle');if(i%8===3||i%8===6)for(const q of[12,15,19])n(f*2**(q/12),f*2**(q/12),.16,.13,'square');M.i++;M.t+=BT/2}}
/* ---------- lo que se ve: ideas, órdenes e historia ---------- */
const $=k=>document.getElementById(k),ideas=$('ideas'),ahora=$('ahora');let ideasDe='';
const IDEAS=[['cine','Id al cine'],['baile','Bailad'],['cafe','Id al café'],['helado','Un helado'],['pelea','Peleaos'],['robot','Contra el robot'],['paseo','Pasead'],['banco','Sentaos'],['discutir','Discutid'],['acro','Acrobacias']];
function pintaVida(){if(!ideas)return;const p=VIDA.plan?.k,L=(VIDA.enfado>.5?[['paces','Haced las paces']]:[]).concat(IDEAS).filter(([k])=>duo||!['pelea','discutir'].includes(k)),h=L.map(([k,n])=>`<button data-p="${k}" class="${k===p?'on':''}">${n}</button>`).join('');if(h!==ideasDe){const x=ideas.scrollLeft;ideas.innerHTML=ideasDe=h;ideas.scrollLeft=x}
 ahora.hidden=!VIDA.log.length||!!F;$('cuenta').textContent=VIDA.aviso||VIDA.log.at(-1)||'';const c=VIDA.cola.filter(q=>QUE[q[0]]).map(q=>QUE[q[0]].toLowerCase());$('luego').textContent=c.length?'Luego: '+c.join(', '):'';$('cortar').hidden=!VIDA.plan;$('auto').setAttribute('aria-pressed',VIDA.auto);
 $('claude').hidden=!GUION.fn;$('claude').setAttribute('aria-pressed',GUION.on);const H=$('historia');if(!H.hidden)pintaHistoria()}
function pintaHistoria(){const H=$('historia');H.replaceChildren(...VIDA.log.slice(-14).map(t=>{const p=document.createElement('p');p.textContent=t;return p}));H.scrollTop=1e6}
const avisa=t=>{VIDA.aviso=t;if(t&&!VIDA.log.length)VIDA.log.push(t);pintaVida();clearTimeout(avisa.t);if(t)avisa.t=setTimeout(()=>avisa(''),7000)};
async function ordena(txt){const L=entiende(txt);VIDA.usa=0;GUION.n=0;hint?.remove();
 if(L?.[0][0]==='para'){mando(60);avisa('Vale, se paran.');return true}if(L?.[0][0]==='libre'){VIDA.auto=true;VIDA.libre=0;avisa('A su aire.');return true}
 // si es algo más que una lista de planes, mejor que lo lea Claude
 if(GUION.puede()&&(!L||txt.split(/\s+/).length>L.length*6+4)){avisa('Pensando…');GUION.trama=txt.slice(0,300);const r=await GUION.orden(txt);if(r){avisa('');if(r.txt)cuenta(r.txt);encola(r.L);return true}}
 if(!L){avisa('Eso aún no lo sé hacer. Prueba con cine, bailar, café, un bocadillo, helado, pelea, paseo o banco.');return false}avisa('');encola(L);return true}
ideas.onclick=e=>{const k=e.target.dataset.p;if(!k)return;VIDA.aviso='';GUION.n=0;hint?.remove();encola([[k,{}]])};
$('orden').onsubmit=e=>{e.preventDefault();const i=$('manda'),t=i.value.trim();if(!t)return;i.value='';i.blur();ordena(t)};
$('cortar').onclick=()=>mando(20);$('auto').onclick=()=>{VIDA.auto=!VIDA.auto;VIDA.libre=VIDA.auto?1:0;pintaVida()};
$('claude').onclick=()=>{GUION.on=!GUION.on;GUION.n=0;GUION.hasta=0;pintaVida();if(GUION.on)GUION.pide('parque','están charlando en el parque')};
$('cuenta').onclick=()=>{const H=$('historia');H.hidden=!H.hidden;$('cuenta').setAttribute('aria-expanded',!H.hidden);if(!H.hidden)pintaHistoria()};
try{const g=JSON.parse(localStorage.getItem('vida')||'null');if(g){Object.assign(VIDA,{mem:g.mem||[],hechos:g.hechos||[],enfado:g.enfado||0,log:g.log||[]});for(const q in VIDA.ganas)Object.assign(VIDA.ganas[q],g.ganas?.[q])}}catch{}
queueMicrotask(()=>{pintaVida();GUION.busca()});
