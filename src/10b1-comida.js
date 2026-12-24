/* ---------- lo que se come y se bebe ----------
 Cada cosa es una ficha: qué forma tiene (una función de distancia), de qué color es y cómo se toma. Con eso basta: por dónde se muerde, cuántos bocados
 da, con cuántas manos se coge y dónde, o hasta dónde llega la lengua se calcula aquí a partir de la forma. La carta, los pedidos, las órdenes por escrito
 y las voces salen también de la ficha.
 Maneras de tomar algo: beber (de un envase) · morder (con una mano o con las dos) · picar (cosas pequeñas, con los dedos) · lamer (lo que va en palo o cucurucho).
 Medidas: 1 = 10 cm. Lo que se muerde se apoya en y=0 y mira a quien come hacia -z; lo que se lame tiene la mano en y=0. */
const COMI=inkM(.028),comida=(f,lo,hi,h,color)=>{const g=nets(f,lo,hi,h);unos(g);const p=g.attributes.position,c=new Float32Array(p.count*3),q=new THREE.Color();for(let i=0;i<p.count;i++){q.set(color(p.getX(i),p.getY(i),p.getZ(i)));c.set([q.r,q.g,q.b],i*3)}g.setAttribute('color',new THREE.BufferAttribute(c,3));return g};
const memo={},una=(k,f)=>memo[k]??=f();
/* --- las formas --- */
const disco=(x,y,z,r,a,b)=>smax(hypot(x,z)-r,abs(y-(a+b)/2)-(b-a)/2,.08),barra_=(x,y,z,l,r,y0)=>cone(x,y,z,[0,y0,-l],[0,y0,l],r,r);
const bola__c=c=>({lam:6,fin:-1.02,pinza:6,caja:[[-.8,-1.05,-.8],[.8,2.1,.8]],toca:[1.4,1.36,1.24,1.02,.88,.72,.42,.08,-.32],
 f:(n,x,y,z)=>{const r2=[.44,.42,.35,.22][n]||0,y2=[1.42,1.4,1.34,1.27][n],r1=[.52,.52,.52,.51,.5,.44,.36][n]||0,y1=[.82,.82,.82,.81,.76,.66,.52][n],top=n<7?.55:n<8?.18:-.22,a=Math.atan2(x,z);let d=smax(cone(x,y,z,[0,-.85,0],[0,.6,0],.05,.44),y-top-(n>6?.05*sin(a*5)+.16*z:0),n>6?.015:.04);
  if(r1){d=min(d,ell(x,y,z,[0,y1,0],[r1,r1*.92,r1]));if(n<6)d=min(d,smax(hypot(x,z)-.51-.04*sin(a*7),abs(y-.6)-.08,.06))}return r2?smin(d,ell(x,y,z,[.02,y2,.02*n],[r2,r2,r2]),.05):d},
 color:(n,x,y,z)=>{const top=n<7?.55:n<8?.18:-.22,r=hypot(x,z);return y>.5&&n<7||r>.47?c:n>5&&r<.3&&y>top-.12?c:sin((x*cos(.7)+y)*16)*sin((y-z)*16)>.35?'#b8752f':'#e0a458'}});
const palito=(x,y,z,a,b)=>smax(hypot(x*.6,z)-.045,abs(y-(a+b)/2)-(b-a)/2,.03);
/* --- el catálogo ---
 n: nombre · corto: el de los botones y la pizarra · un: como se pide · re: como se reconoce por escrito (sin tildes) · en: dónde lo sirven · con: lo que lleva al lado */
const CARTA={
 cafe:{n:'Café',un:'un café',re:'\\bun cafe\\b|\\bcafes\\b',en:'cafe',precio:'1,50',beber:{en:'taza',color:'#4a2a1a'}},
 zumo:{n:'Zumo',un:'un zumo',re:'zumo',en:'cafe',precio:'2,50',beber:{en:'vaso',color:'#ff9d2e'}},
 refresco:{n:'Refresco',un:'un refresco',re:'refresco|\\bcola\\b',en:'cafe',precio:'2,20',beber:{en:'vaso',color:'#5a2a22'}},
 batido:{n:'Batido',un:'un batido de fresa',re:'batido',en:'cafe',precio:'3,50',beber:{en:'vaso',color:'#f6a3bd'}},
 agua:{n:'Agua',un:'una botella de agua',re:'\\bagua\\b',en:'cafe',precio:'1,20',beber:{en:'botella',color:'#7fc4e8'}},
 burger:{n:'Hamburguesa con patatas',corto:'Hamburguesa',un:'una hamburguesa con patatas',re:'hamburg|burger',en:'cafe',precio:'9,00',con:'patatas',morder:{caja:[[-1,-.1,-1],[1,1.25,1]],
  f:(x,y,z)=>min(disco(x,y,z,.68,0,.27),disco(x,y-.05*sin(Math.atan2(x,z)*9),z,.78,.27,.35),disco(x,y,z,.72,.35,.56),smax(max(abs(x),abs(z))-.6,abs(y-.59)-.035,.03),smax(ell(x,y,z,[0,.62,0],[.72,.5,.72]),.62-y,.06)),
  color:(x,y,z,c)=>y<.27?c?'#fbe3b0':'#e0a04e':y<.355?c?'#a8dd7c':'#6cc04a':y<.55?c?'#a85f3c':'#7a3f26':y<.635?'#ffc933':c?'#fbe3b0':'#e8a850'}},
 bocadillo:{n:'Bocadillo de jamón',corto:'Bocadillo',un:'un bocadillo de jamón',re:'bocadill|bocata|\\bjamon\\b',en:'cafe',precio:'5,50',con:'aceitunas',morder:{caja:[[-.65,-.1,-1.35],[.65,1.05,1.35]],
  f:(x,y,z)=>{const p=barra_(x,(y-.42)*1.05+.42,z,.82,.44,.42),o=.02*sin(z*11+x*3);return min(smax(p,y-.33,.05),smax(p,.5-y,.05),smax(p-.05-.03*sin(z*9),abs(y-.37-o)-.045,.03),smax(p-.03-.04*sin(z*7+2),abs(y-.46+o)-.045,.03))},
  color:(x,y,z,c)=>y<.32?c?'#fdebc4':'#d9953f':y<.415?c?'#f3a08f':'#d9574f':y<.505?'#ffd75e':c?'#fdebc4':abs((z*1.6+x*.6+9)%.62-.31)<.05?'#f7d9a0':'#dd9a45'}},
 perrito:{n:'Perrito caliente',corto:'Perrito',un:'un perrito caliente',re:'perrito|hot ?dog|salchich',en:'cafe',precio:'4,80',con:'patatas',morder:{caja:[[-.75,-.1,-1.3],[.75,1,1.3]],
  f:(x,y,z)=>{const s=abs(x);return min(smin(cone(s,y,z,[.27,.33,-.68],[.27,.33,.68],.3,.3),cone(s,y,z,[0,.22,-.68],[0,.22,.68],.2,.2),.12),barra_(x,y,z,.88,.22,.56),barra_(x-.1*sin(z*9),y,z,.78,.045,.79))},
  color:(x,y,z,c)=>hypot(x-.1*sin(z*9),y-.79)<.075?'#ffcf2e':hypot(x,y-.56)<.235?c?'#e58a6b':'#c4482f':c?'#fdebc4':y>.5?'#f2c680':'#dd9a45'}},
 pizza:{n:'Porción de pizza',corto:'Pizza',un:'una porción de pizza',re:'pizza',en:'cafe',precio:'3,90',morder:{caja:[[-1.05,-.1,-1.3],[1.05,.5,1.25]],
  f:(x,y,z)=>{const s=abs(x);let d=smax(smax(s*.93-(z+1.15)*.37,z-.85,.05),abs(y-.08)-.07,.04);for(const[a,b]of PEPE)d=min(d,smax(hypot(x-a,z-b)-.18,abs(y-.17)-.03,.03));return smin(d,cone(s,y,z,[0,.15,.9],[.68,.15,.82],.17,.15),.05)},
  color:(x,y,z,c)=>z>.72?c?'#fdebc4':'#d08b3c':y<.07?'#e0a458':PEPE.some(([a,b])=>hypot(x-a,z-b)<.2)?'#cf3f2f':c&&y<.12?'#fdebc4':sin(x*13+z*5)*sin(z*11)>.72?'#5fae48':'#ffca4f'}},
 nachos:{n:'Nachos',un:'unos nachos',re:'nachos',en:'cafe',precio:'4,20',picar:{num:14,L:.5,color:'#f2ae3a',uno:'Nacho',en:'#5a74c8',pieza:()=>new THREE.CylinderGeometry(.3,.3,.05,3).rotateX(HP)}},
 donut:{n:'Dónut',un:'un dónut',re:'\\bdonuts?\\b|rosquill',en:'cafe',precio:'2,00',morder:{caja:[[-.95,-.1,-.95],[.95,.75,.95]],
  f:(x,y,z)=>{const r=hypot(x,z)-.5,g=.3+.05*sin(Math.atan2(x,z)*7);return min(hypot(r,(y-.29)*1.08)-.28,smax(hypot(r,(y-.29)*1.08)-.315,g-y,.03))},
  color:(x,y,z,c)=>{const g=.3+.05*sin(Math.atan2(x,z)*7);if(c&&hypot(hypot(x,z)-.5,y-.29)<.27)return'#fbe3b0';if(y<g)return'#d9953f';const k=sin(x*31)*sin(z*29)*sin((x+z)*17);return k>.42?'#ffd84a':k<-.42?'#6fd0e0':'#f48fb1'}}},
 // solo para acompañar
 patatas:{n:'Patatas',un:'unas patatas',re:'patatas?\\b',picar:{num:12,L:1.1,color:'#ffd257',uno:'Patata',en:'caja',pieza:()=>new THREE.BoxGeometry(.13,1.1,.13),sitio:i=>[-.33+(i%6)*.13,.95+.16*sin(i*5),i<6?-.1:.1,((i*3)%3-1)*.08,((i*7)%5-2)*.07]}},
 aceitunas:{n:'Aceitunas',un:'unas aceitunas',re:'aceituna',picar:{num:8,L:.3,color:'#8fae3c',uno:'Aceituna',en:'#fff6e6',r:.5,pieza:()=>new THREE.SphereGeometry(.125,12,9).scale(1,1.2,1)}},
 // la heladería
 ...Object.fromEntries(Object.entries({fresa:['Fresa','#f48fa8'],choco:['Chocolate','#7a4a30'],vainilla:['Vainilla','#ffe9a8'],menta:['Menta','#8fe0bd']}).map(([k,[n,c]])=>[k,{n,un:'De '+n.toLowerCase(),re:n.toLowerCase(),en:'helado',tarrina:c,lamer:bola__c(c)}])),
 polo:{n:'Polo',un:'Un polo',re:'\\bpolos?\\b',en:'helado',lamer:{lam:3,fin:-.3,pinza:-1,caja:[[-.6,-.7,-.4],[.6,2.05,.4]],toca:[1.62,1.25,1.5,1.62,1.22,.84,.56],
  f:(n,x,y,z)=>{const top=[1.95,1.93,1.9,1.87,1.45,1.05,.72][n],m=.03*min(n,3),p=palito(x,y,z,-.55,.75);if(top===undefined)return p;const w=smax(smax(abs(x)-.43+m,abs(z)-.21+m*.6,.16),smax(.4-y,y-top-(n>3?.05*sin(x*14)+.25*z:0),.02),n>3?.05:.22);return min(w-.02*max(0,cos(x*14.6))*(abs(x)<.35),p)},
  color:(n,x,y,z)=>y<.38||n>6?'#e8c88f':y>1.35?'#ff5f6d':y>.88?'#ffb03a':'#ffe45c'}},
 piruleta:{n:'Piruleta',un:'Una piruleta',re:'piruleta',en:'helado',lamer:{lam:7,fin:-.3,pinza:-1,caja:[[-.75,-.7,-.3],[.75,2,.3]],toca:[1.25,1.35,1.15,1.3,1.2,1.25,1.25],
  f:(n,x,y,z)=>{const r=[.62,.58,.53,.47,.4,.32,.22][n],p=palito(x,y,z,-.6,1.25);return r?min(p,smax(hypot(x,y-1.25)-r,abs(z)-.14+.01*n,.1)):p},
  color:(n,x,y,z)=>{const r=hypot(x,y-1.25);return n>6||y<.7||r>.64?'#fff6e6':(Math.atan2(y-1.25,x)/PI*2+r*6+20)%2<1?'#e2557a':'#fff3dc'}}}};
const PEPE=[[0,-.35],[-.3,.2],[.34,.33],[0,.6]];
const tarrinas=()=>sabores().map(k=>CARTA[k].tarrina).filter(Boolean);
const COMO=['beber','morder','picar','lamer'],comoSeToma=k=>COMO.find(c=>CARTA[k]?.[c]),deLaCarta=(en,f=()=>true)=>Object.keys(CARTA).filter(k=>CARTA[k].en===en&&f(k));
const bebidas=()=>deLaCarta('cafe',k=>CARTA[k].beber),platos=()=>deLaCarta('cafe',k=>!CARTA[k].beber),sabores=()=>deLaCarta('helado');
/* --- morder: los bocados salen de la planta de la pieza ---
 Se mira qué huecos ocupa y se va quitando, bocado a bocado, el trozo que más cunde de lo que quede más cerca de la boca. */
// de lo que queda, el trozo mayor: lo que se desprende o es una hebra se va con el bocado
const unido=L=>{const K=new Map(L.map(c=>[c.i+','+c.j,c])),vec=c=>{const o=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(a||b){const v=K.get((c.i+a)+','+(c.j+b));if(v)o.push(v)}return o};for(const c of L.filter(c=>vec(c).length<4))K.delete(c.i+','+c.j);let m=[];const visto=new Set();for(const c of K.values()){if(visto.has(c))continue;const g=[c];visto.add(c);for(const x of g)for(const v of vec(x))if(!visto.has(v)&&(v.i===x.i||v.j===x.j)){visto.add(v);g.push(v)}if(g.length>m.length)m=g}return m};
const bocados=k=>una('mordiscos'+k,()=>{const{f,caja:[lo,hi]}=CARTA[k].morder,h=.08,P=[];for(let i=0,x;(x=lo[0]+i*h)<=hi[0];i++)for(let j=0,z;(z=lo[2]+j*h)<=hi[2];j++){let a=9,b=-9;for(let y=lo[1];y<=hi[1];y+=.05)if(f(x,y,z)<0){a=min(a,y);b=max(b,y)}if(b>a)P.push({i,j,x,z,y:(a+b)/2,h:b-a+.05})}
 const ancho=max(...P.map(c=>abs(c.x))),largo=max(...P.map(c=>c.z))-min(...P.map(c=>c.z)),R=ancho<.62&&largo>ancho*3?clamp(ancho+.05,.42,.56):min(.42,ancho*.68),e_=max(1,R/.4),L=[],lleno=PI*R*R/e_/h/h;   // si es largo y estrecho, la boca lo abarca de lado a lado
 let q=P;const vol=P.reduce((s,c)=>s+c.h,0)*h*h;
 while(q.length>P.length*.09&&L.length<10){const zf=min(...q.map(c=>c.z)),V_=[];for(const c of q){if(c.z>zf+.16)continue;let n=0;for(const o of q)if(hypot(o.x-c.x,(o.z-c.z)*e_)<R)n++;V_.push([n/lleno-(c.z-zf)*.8-abs(c.x)*.03,c])}
  // entre los mejores, el que no deje trozos colgando
  let m=-9,e=null,quedan=null;V_.sort((a,b)=>b[0]-a[0]);for(let i=0;i<V_.length&&i<48;i+=3){const[v,c]=V_[i],l=q.filter(o=>hypot(o.x-c.x,(o.z-c.z)*e_)>=R),u=unido(l),w=v-1.6*(l.length-u.length)/lleno;if(w>m){m=w;e=c;quedan=u}}
  const z1=max(...q.map(c=>c.z)),z=min(z1-.32,zf+max(.86,(z1-zf)*.58)),aqui=(l=>l.length?l:q)(q.filter(c=>abs(c.z-z)<.15)),H=max(...aqui.map(c=>c.h));
  L.push({R,e_,quedan,x:e.x,z:e.z,y:e.y,alto:e.h,mano:{d:max(.12,.04-min(...aqui.map(c=>c.x))),i:max(.12,.04+max(...aqui.map(c=>c.x))),y:H*.42,z,h:H,z1,x1:min(...q.filter(c=>c.z>z1-.4).map(c=>c.x))}});q=quedan}
 L.manos=CARTA[k].morder.manos??(vol>1?2:1);L.plano=max(...P.map(c=>c.h))<.45;return L});
const mordida=(k,n)=>una('m'+k+n,()=>{const{f,color,caja:[lo,hi]}=CARTA[k].morder,B_=bocados(k).slice(0,n),K=B_.at(-1)?.quedan,corte=(x,z)=>{let d=-9;for(const b of B_)d=max(d,b.R+.03*cos(Math.atan2(x-b.x,z-b.z)*11)-hypot(x-b.x,(z-b.z)*b.e_));return d},
 // solo lo que está junto a lo que queda: así no flota ninguna miga
  G=.08,nx=Math.ceil((hi[0]-lo[0])/G)+3,nz=Math.ceil((hi[2]-lo[2])/G)+3,D=n&&new Float32Array(nx*nz).map((_,i)=>{const x=i%nx,z=Math.floor(i/nx);let d=99;for(const c of K)d=min(d,hypot(c.i-x+1,c.j-z+1));return d*G}),lejos_=(x,z)=>{const a=clamp((x-lo[0])/G+1,0,nx-1.01),b=clamp((z-lo[2])/G+1,0,nz-1.01),i=Math.floor(a),j=Math.floor(b),u=a-i,v=b-j,q=i+j*nx;return lerp(lerp(D[q],D[q+1],u),lerp(D[q+nx],D[q+nx+1],u),v)-.13};
 return comida((x,y,z)=>{const d=f(x,y,z);return n?max(d,corte(x,z),lejos_(x,z)):d},lo,hi,.05,(x,y,z)=>color(x,y,z,n&&corte(x,z)>-.06))});
/* --- lamer: a qué altura toca la boca en cada paso y hasta dónde sobresale ahí --- */
const toque=(k,n)=>una('t'+k+n,()=>{const F=CARTA[k].lamer,y=F.toca[min(n,F.toca.length-1)];n=min(n,F.toca.length-1);let z=-1.5;while(z<0&&F.f(n,0,y,z)>.004)z+=max(.004,F.f(n,0,y,z)*.5);return[y,max(.04,-z)]});
const lamida=(k,n)=>una('l'+k+n,()=>{const F=CARTA[k].lamer,surco=n>0&&n<F.lam&&toque(k,n);   // el surco que deja la lengua
 return comida((x,y,z)=>{const d=F.f(n,x,y,z);return surco?smax(d,.3-hypot(hypot(x*.62,y-surco[0]),z+surco[1]+.2),.05):d},...F.caja,.055,(x,y,z)=>F.color(n,x,y,z))});
const cono=k=>{const G=new THREE.Group();vestir(G,lamida(k,0),{ink:COMI});G.pon=n=>G.children.forEach(o=>{if(o.material!==shMat)o.geometry=lamida(k,n)});return G};
/* --- picar: un montón de piezas iguales en su recipiente --- */
const NACAR=2.39996,sitioEn=(P,i)=>P.sitio?P.sitio(i):(q=>[q*(P.r||.62)*.85*cos(i*NACAR),.3+.35*(1-q*q)+P.L*.35,q*(P.r||.62)*.85*sin(i*NACAR),.5*sin(i*3),.6*cos(i*5)])(Math.sqrt(1-(i+.5)/P.num));
const cuenta_=g=>g.index?g.index.count:g.attributes.position.count,ficha=P=>pieza([[P.pieza(),P.color]],{ink:COMI,sh:0});
const monton=k=>{const P=CARTA[k].picar,r=P.r||.62,L=P.en==='caja'?[[caja(.85,.95,.5,0,.48,0),'#d8392f']]:[[cil(r+.1,r*.6,.5,0,.25,0,24),P.en],[cil(r,r,.03,0,.5,0,24),'#fff6e6']],n0=L.reduce((s,[g])=>s+cuenta_(g),0),n1=cuenta_(P.pieza());let y=0;
 for(let i=0;i<P.num;i++){const[x,a,z,rx,rz]=sitioEn(P,i);y+=a/P.num;L.push([P.pieza().rotateZ(rz).rotateX(rx).translate(x,a,z),P.color])}
 const G=pieza(L,{ink:COMI});G.quedan=n=>G.traverse(o=>{if(o.isMesh&&o.material!==shMat)o.geometry.setDrawRange(0,n0+n*n1)});G.top=y+P.L*.4;return G};
/* --- beber: envases. h alto, r radio de la boca, g por dónde se coge --- */
const vidrio=()=>una('vidm',()=>new THREE.MeshBasicMaterial({color:'#eafaff',transparent:true,opacity:.32,side:THREE.DoubleSide,depthWrite:false})),negro=()=>una('arom',()=>solid('#17131c'));
const ENVASE={
 taza:{h:.86,r:.5,g:.45,haz:(G,c)=>vestir(G,una('taza'+c,()=>pieza([[cil(.52,.36,.8,0,.46,0,20),'#fff6e6'],[new THREE.TorusGeometry(.24,.07,8,14).translate(.58,.48,0),'#fff6e6'],[cil(.45,.45,.02,0,.87,0,20),c]]).malla.geometry),{ink:COMI})},
 vaso:{h:1.6,r:.46,g:.8,haz(G,c){const L=new THREE.Group();vestir(L,una('liq'+c,()=>pieza([[new THREE.CylinderGeometry(.4,.33,1.2,18).translate(0,.6,0),c]]).malla.geometry),{ink:0,sh:0});L.position.y=.1;G.liq=L;
  G.add(L,new THREE.Mesh(una('vid',()=>new THREE.CylinderGeometry(.47,.39,1.6,20,1,true).translate(0,.8,0)),vidrio()),new THREE.Mesh(una('aro',()=>new THREE.TorusGeometry(.47,.025,6,28).rotateX(HP).translate(0,1.6,0)),negro()),new THREE.Mesh(una('aro2',()=>new THREE.CylinderGeometry(.41,.41,.08,24).translate(0,.04,0)),negro()))}},
 botella:{h:2.25,r:.15,g:.75,haz:(G,c)=>vestir(G,una('bot'+c,()=>pieza([[cil(.36,.36,1.35,0,.68,0,20),c],[cil(.15,.36,.42,0,1.56,0,20),c],[cil(.15,.15,.5,0,2,0,14),'#dff3fb'],[cil(.375,.375,.5,0,.75,0,20),'#fff6e6']]).malla.geometry),{ink:COMI})}};
const vaso=k=>{const b=CARTA[k].beber,E=ENVASE[b.en],G=new THREE.Group();E.haz(G,b.color);G.k=k;G.h=E.h;G.r=E.r;G.g=E.g;return G};
/* --- un plato con lo que se haya pedido: lo principal y lo que lleva al lado --- */
const plato=k=>{const G=new THREE.Group(),C=CARTA[k],lado=C.picar?k:C.con,x0=C.morder&&lado?.5:0;G.add(pieza([[cil(1.35,.95,.16,0,.08,0,32),'#ffffff'],[cil(.95,.95,.03,0,.17,0,32),'#dfeaf2']],{ink:COMI}));
 if(C.morder){const b=G.b=new THREE.Group();vestir(b,mordida(k,0),{ink:COMI});b.pon=n=>b.children.forEach(o=>{if(o.material!==shMat)o.geometry=mordida(k,n);else o.visible=n<bocados(k).length/2});b.x0=x0;b.position.set(x0,.18,0);G.k=k;G.add(b)}
 if(lado){const p=G.p=monton(lado);G.lado=lado;p.position.set(C.morder?-.72:0,.18,C.morder?.1:0);G.add(p)}return G};
