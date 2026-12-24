/* ---------- voz y labios ----------
 De cada frase sale una lista de sonidos con su duración, y de cada sonido la forma de la boca: en español se lee como se escribe.
 El sonido va aparte: una grabación si la hay (voces.js), si no la voz del aparato, y si no hay ninguna, solo labios y bocadillo. El reloj de los labios lo lleva el sonido. */
// [abertura, anchura, dientes juntos, lengua, duración]
const SON={a:[.9,.1,0,0,1],e:[.56,.4,0,0,.95],i:[.3,.65,0,0,.85],o:[.62,-.8,0,0,1],u:[.3,-1.15,0,0,.9],
 P:[0,0,0,0,.85],F:[.1,.15,0,0,.85],T:[.26,.1,0,.6,.6],Z:[.24,.15,0,1,.95],S:[.2,.35,1,0,.9],X:[.26,-.65,1,0,1.1],L:[.36,.1,0,.8,.6],R:[.34,.05,0,.5,.6],K:[.34,0,0,0,.65],Y:[.24,.4,0,.2,.7],_:[0,0,0,0,0]};
const LET={b:'P',v:'P',p:'P',m:'P',f:'F',t:'T',d:'T',n:'T',ñ:'Y',l:'L',r:'R',s:'S',z:'Z',c:'K',k:'K',q:'K',g:'K',j:'K',w:'u',y:'Y',x:'S'},ACE={á:'a',é:'e',í:'i',ó:'o',ú:'u',ü:'u'},VO=/[aeiouáéíóúü]/,SEG=.094;   // SEG: segundos por unidad de duración
function visemas(txt){const s=txt.toLowerCase(),ev=[],pal=[];let t=0;const pon=(k,d,q=1)=>{const p=SON[k];ev.push([t,t+d*SEG,p[0]*q,p[1],p[2],p[3],k]);t+=d*SEG};
 for(const w of s.matchAll(/[a-záéíóúüñ]+|\d|[,;:]|[.!?…]+|[-–—]/g)){const W=w[0],n=W.length;if(/[,;:–—-]/.test(W)){if(ev.length)pon('_',2.2);continue}if(/[.!?…]/.test(W)){if(ev.length)pon('_',W==='…'||W.length>2?5:4);continue}
  const pl=[w.index,t,t];pal.push(pl);if(/\d/.test(W)){pon('T',.6);pon('o',1.1);pon('S',.8);pon('e',.9);pl[2]=t;continue}
  // qué vocal lleva el golpe de voz
  const V_=[];for(let i=0;i<n;i++)if(VO.test(W[i])&&!(W[i]==='u'&&/[qg]/.test(W[i-1]||'')&&/[eiéí]/.test(W[i+1]||'')))V_.push(i);const nu=V_.filter((i,k)=>!(/[iu]/.test(W[i])&&(V_[k+1]===i+1||V_[k-1]===i-1)));
  let g=V_.find(i=>/[áéíóú]/.test(W[i]))??(/[aeiouns]$/.test(W)&&nu.length>1?nu[nu.length-2]:nu[nu.length-1]);if(n<4&&!/[áéíóú]/.test(W)&&W!=='yo'&&W!=='no')g=-1;
  for(let i=0;i<n;i++){const c=W[i],q=W[i+1]||'';if(c==='h')continue;if(VO.test(c)){if(!V_.includes(i))continue;const k=ACE[c]||c,dip=!nu.includes(i);pon(k,SON[k][4]*(dip?.6:i===g?1.3:.95),i===g?1.08:.88);continue}
   if(c==='c'&&q==='h'){pon('X',1.1);i++;continue}if(c==='l'&&q==='l'){pon('Y',.75);i++;continue}if(c==='r'&&(q==='r'||!i)){pon('R',1.1);if(q==='r')i++;continue}
   if(c==='y'&&i===n-1){pon('i',.6,.9);continue}if(c==='c'&&/[eiéí]/.test(q)||c==='z'){pon('Z',.95);continue}if(c==='x'){pon('K',.5);pon('S',.7);continue}const k=LET[c];if(k)pon(k,SON[k][4])}pl[2]=t}
 while(ev.length&&ev[ev.length-1][6]==='_')t=ev.pop()[0];if(ev.length){const u=ev[ev.length-1],d=(u[1]-u[0])*.5;u[1]+=d;t+=d;pal[pal.length-1][2]=t}
 return{ev,pal,dur:t}}
// forma de la boca en el instante k: cada sonido se funde con el anterior y los labios van un pelín por delante
function forma(d,k){const E=d.v.ev,u=k+.03;if(!E.length||u<0||k>d.v.dur+.12)return null;let i=d.i||0;if(E[i]&&E[i][0]>u)i=0;while(i<E.length-1&&E[i][1]<=u)i++;d.i=i;const a=E[i],b=i?E[i-1]:[0,0,0,0,0,0],fin=u>a[1],q=fin?1:ss(0,1,(u-a[0])/min(.06,(a[1]-a[0])*.65));const r=[2,3,4,5].map(n=>lerp(b[n],a[n],q));r[2]=a[4]&&r[0]>.08?1:0;r.push(min(ss(-.03,.05,k),ss(d.v.dur+.12,d.v.dur,k)));return r}

/* ---------- quién habla ---------- */
const DICE=[],quienEs=G=>G===ELLA?'ella':G===hfig?'el':G===NPC.camarero?.G?'camarero':'heladera';
// tono y ritmo de cada personaje con la voz del aparato
const TONO={ella:{g:'f',p:1.12,r:1.04},el:{g:'m',p:.84,r:1.02},camarero:{g:'m',p:.66,r:.96},heladera:{g:'f',p:1.32,r:1.06}};
let voz=true,AC=null;try{voz=localStorage.getItem('voz')!=='no'}catch{}
const RIT={};   // cuánto tarda de verdad cada voz respecto a lo calculado; se aprende al oírla
const MUJ=/female|mujer|m[oó]nica|elvira|helena|laura|luc[ií]a|marisol|paulina|sabina|dalia|ximena|abril|eea|eec|sfb|esc/i,HOM=/\bmale|hombre|jorge|pablo|[aá]lvaro|juan|diego|carlos|enrique|eed|eef|esd|esf/i;
const ELEG={};function vozDe(q){const L=globalThis.speechSynthesis?.getVoices().filter(v=>/^es/i.test(v.lang))||[];if(!L.length)return null;if(ELEG[q]&&ELEG.n===L.length)return ELEG[q];ELEG.n=L.length;const T=TONO[q],si=T.g==='f'?MUJ:HOM,no=T.g==='f'?HOM:MUJ,us=Object.entries(ELEG).filter(([k])=>k!==q&&k!=='n').map(([,v])=>v);
 return ELEG[q]=L.map((v,i)=>[(si.test(v.name)?6:no.test(v.name)?-6:0)+(/es[-_]ES/i.test(v.lang)?3:0)+(v.localService?1:0)-(us.includes(v)?2:0)-i*.01,v]).sort((a,b)=>b[0]-a[0])[0][1]}
const puedeSonar=()=>voz&&!document.hidden&&!globalThis.figura?.manual&&navigator.userActivation?.hasBeenActive!==false;
function dice(G,b,txt){for(const d of DICE)if(d.G===G)calla(d);const e=document.createElement('div');e.className='dice';e.textContent=txt;e.style.visibility='hidden';document.body.append(e);DICE.push({G,b,e,txt,v:visemas(txt),on:0,fin:0,k:0,w:0,t:.8,q:quienEs(G)})}
function calla(d){d.fin=1;d.t=0;d.para?.()}
const habla=G=>DICE.some(d=>d.G===G&&!d.fin),suenaYa=G=>DICE.find(d=>d.G===G&&d.on&&!d.fin),alguien=()=>DICE.some(d=>!d.fin);
const volumen_=d=>clamp(42/cam.position.distanceTo(d.G.position),.12,1);
// arranca el sonido de una frase; d.modo dice quién lleva el reloj
function empieza(d){d.on=1;d.modo='mudo';if(!puedeSonar())return;const C=globalThis.VOCES?.[d.q+'|'+d.txt];
 if(C){d.modo='clip';d.esp=1;AC??=new(globalThis.AudioContext||globalThis.webkitAudioContext)();AC.resume();const b=Uint8Array.from(atob(C.a),c=>c.charCodeAt(0)).buffer;AC.decodeAudioData(b).then(B_=>{if(d.fin||!d.esp)return;const n=AC.createBufferSource(),g=AC.createGain();n.buffer=B_;g.gain.value=volumen_(d);n.connect(g).connect(AC.destination);d.g=g;d.t0=AC.currentTime+.02;n.start(d.t0);if(C.ev)d.v=desdeClip(d.txt,C.ev,B_.duration);d.esp=0;d.para=()=>{try{n.stop()}catch{}}},()=>{d.modo='mudo'});return}
 const v=vozDe(d.q);if(!v)return;const u=new SpeechSynthesisUtterance(d.txt),T=TONO[d.q];u.voice=v;u.lang=v.lang;u.rate=T.r;u.pitch=(T.g==='f'?HOM:MUJ).test(v.name)?T.p*(T.g==='f'?1.35:.7):T.p;u.volume=volumen_(d);d.modo='aparato';d.esp=1;d.rit=RIT[v.name]||1;const t0=()=>performance.now()/1000;let a=0;
 u.onstart=()=>{d.esp=0;a=t0()};u.onboundary=e=>{if(e.name&&e.name!=='word')return;const p=d.v.pal.find(p=>p[0]>=e.charIndex);if(p)d.des=p[1]-d.k};u.onend=()=>{if(a&&!d.fin&&d.v.dur>.6)RIT[v.name]=clamp(lerp(d.rit,(t0()-a-.1)/d.v.dur,.6),.6,1.8);d.fin=1};u.onerror=()=>{d.modo='mudo'};
 d.u=u;d.para=()=>speechSynthesis.cancel();speechSynthesis.speak(u)}
// tiempos medidos en la grabación, una lista por palabra: [empieza, (empieza vocal, acaba vocal)…, acaba]
function desdeClip(txt,P_,dur){const v=visemas(txt),W=v.pal.map(([,a,b])=>[a,...v.ev.filter(e=>e[0]>=a-1e-6&&e[1]<=b+1e-6&&/[aeiou]/.test(e[6])).flatMap(e=>[e[0],e[1]]),b]);if(P_.length!==W.length)return v;
 const a=[],r=[];W.forEach((w,i)=>{const p=P_[i];if(p.length===w.length){a.push(...w);r.push(...p)}else{a.push(w[0],w[w.length-1]);r.push(p[0],p[p.length-1])}});
 const f=t=>{let i=0;while(i<a.length-2&&a[i+1]<=t+1e-6)i++;return r[i]+clamp((t-a[i])/((a[i+1]-a[i])||1),0,1)*(r[i+1]-r[i])};return{ev:v.ev.map(e=>{const x=f(e[0]);return[x,max(x+.001,f(e[1])),...e.slice(2)]}),pal:v.pal,dur:r[r.length-1]}}
function globos(dt){for(let i=0;i<DICE.length;i++){const d=DICE[i];if(F&&!d.fin)calla(d);
  if(!d.on&&!d.fin){d.w+=dt;if(!DICE.some(o=>o!==d&&o.on&&!o.fin))empieza(d);else if(d.w>9)calla(d)}   // de uno en uno: no se pisan
  if(d.on&&!d.fin){if(d.esp){if((d.w+=dt)>4){d.para?.();d.esp=0;d.modo='mudo'}}else{if(d.modo==='clip')d.k=max(0,AC.currentTime-d.t0);else if(d.modo==='aparato'){const c=clamp(d.des||0,-dt*.6,dt*1.5);d.des=(d.des||0)-c;d.k+=dt/d.rit+c}else d.k+=dt;
    if(d.k>d.v.dur+(d.modo==='aparato'?d.v.dur+2:.05))d.fin=1}}
  if(d.fin)d.t-=dt;if(d.t<=0){d.e.remove();DICE.splice(i--,1);continue}if(!d.on||d.esp)continue;
  const p=_a.setFromMatrixPosition(d.b.head.matrixWorld),y0=p.y;p.y+=3.2;p.project(cam);const w=d.e.offsetWidth/2+8,h=d.e.offsetHeight;let y=(1-p.y)/2*innerHeight-h-12;const x=clamp((p.x+1)/2*innerWidth,w,innerWidth-w)-w+8;d.e.style.visibility=p.z<1?'visible':'hidden';
  const bajo=y<(d.bajo?24:8);d.bajo=bajo;d.e.classList.toggle('bajo',bajo);if(bajo){p.setFromMatrixPosition(d.b.head.matrixWorld);p.y=y0-1.5;p.project(cam);y=(1-p.y)/2*innerHeight+14}   // en primer plano no cabe encima: va bajo la barbilla
  d.e.style.transform=`translate(${x}px,${clamp(y,10,innerHeight-190)}px)`}}
addEventListener('visibilitychange',()=>{if(document.hidden)for(const d of DICE)calla(d)});
const labios=G=>{const d=suenaYa(G);return d&&!d.esp?forma(d,d.k):null};

/* ---------- de qué hablan ----------
 E: ella · L: él · tras «>» la cara que pone quien escucha */
const TEMAS={parque:[
 ['E:¿Te has fijado en lo bien que se está hoy aquí?','L:Sí, y casi no hay gente. >sonrisa','E:Podríamos dar la vuelta entera al parque.','L:Vale, pero sin correr, que te conozco. >risa'],
 ['L:Ayer soñé que volaba por encima de los árboles.','E:¿Y adónde ibas? >pensar','L:A por un helado. Hasta en sueños tengo hambre. >risa','E:Eso tiene fácil solución.'],
 ['E:Estoy practicando la voltereta hacia atrás.','L:¿Y qué tal? >sorpresa','E:La voltereta, bien. El suelo, muy duro. >risa','L:La próxima vez traigo un cojín.'],
 ['L:¿Tú crees que las palomas nos conocen?','E:Seguro que nos han puesto nombre. >risa','L:Pues el mío será «el que nunca trae pan». >risa'],
 ['E:Tengo una idea para una película.','L:A ver, cuéntame. >sonrisa','E:Dos amigos pasean por un parque y, de pronto, se paran a hablar.','L:Me suena muchísimo. ¿Y qué pasa después? >pensar','E:Eso todavía no lo sé.'],
 ['L:Si pudieras vivir en cualquier sitio, ¿dónde sería?','E:Cerca del mar. ¿Y tú? >sonrisa','L:Cerca de una cafetería. >risa','E:Entonces, una cafetería con vistas al mar.'],
 ['E:Hoy no pienso mirar el móvil en todo el día.','L:¿Y cuánto llevas? >pensar','E:Cinco minutos. Está siendo durísimo. >risa'],
 ['L:El robot me ha mirado raro esta mañana.','E:Siempre mira así, es su cara. >risa','L:No sé, creo que quiere la revancha. >sorpresa','E:Pues que se prepare.'],
 ['E:¿Bailamos un poco?','L:¿Aquí, delante de todo el mundo? >sorpresa','E:Si no nos mira nadie.','L:Las farolas nos miran. >risa'],
 ['L:Me gusta cómo cae la sombra a esta hora.','E:Parece un dibujo, ¿verdad? >sonrisa','L:Un poco sí. Como si alguien nos hubiera pintado. >pensar','E:Qué cosas dices.']],
 mesa:[
 ['E:Qué bien se está sentada.','L:Podríamos quedarnos hasta la cena. >risa','E:O hasta el desayuno.'],
 ['L:¿Qué te apetece hacer luego?','E:Primero, terminar esto. >risa','L:Me parece un plan estupendo.','E:Y después, un paseo.'],
 ['E:Las patatas de aquí tienen algo especial.','L:Sí, que desaparecen de mi plato. >risa','E:No sé de qué me hablas.'],
 ['L:Me encanta este sitio.','E:El camarero es muy amable. >sonrisa','L:Y nunca se equivoca con la cuenta. >pensar','E:Eso lo veremos.']],
 helado:[
 ['E:Está buenísimo. ¿Y el tuyo?','L:También. ¿Me dejas probar? >sorpresa','E:Ni hablar. >risa'],
 ['L:Cuidado, que se derrite.','E:Tranquilo, no le va a dar tiempo. >risa']]};
// todo lo que se puede llegar a decir solo, para grabarlo (herramientas/voces.py)
const FIJAS={ambos:['¡Camarero!','Mejor fuera, que aquí no hay sitio'],camarero:['¡Hola! ¿Qué os pongo?','¿Algo más?','¡Marchando!','¡Que aproveche!'],heladera:['¡Hola! ¿De qué sabor?','¡A disfrutarlos!']};
function todas(){const L=[],amb=t=>L.push('ella|'+t,'el|'+t);for(const l of Object.values(TEMAS).flat(2).map(renglon))L.push((l.q==='E'?'ella|':'el|')+l.txt);FIJAS.ambos.forEach(amb);[...Object.values(PROPONE).flat(),...ACEPTA,...NIEGA,...CEDE,...Object.values(DICHOS).flat()].forEach(amb);for(const q of['camarero','heladera'])for(const t of FIJAS[q])L.push(q+'|'+t);
 for(const s of Object.values(SABOR))amb('¡De '+s[0].toLowerCase()+'!');for(const beb of['cafe','zumo','refresco',null])for(const com of['burger',null])if(beb||com){const t=frase({beb,com});amb(t[0].toUpperCase()+t.slice(1)+', por favor');amb('Para mí, '+t)}return[...new Set(L)]}
