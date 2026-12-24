/* ---------- física de cualquier lugar ----------
 Nadie escribe colisiones a mano. Cada objeto que se coloca se apunta con registra(G) y su volumen sale de su propia malla: G.col es una lista de
 cajas y cilindros en el espacio del objeto. De ahí se deducen, en cualquier lugar (café, parque, gimnasio, casa…):
  · huella: por dónde no cabe un cuerpo de pie. Lo que está por encima de la cabeza o casi en el suelo no estorba; un toldo bajo, sí
  · caminos: route() y seen_() rodean las huellas · free() saca al cuerpo de ellas
  · brazos: unclip() no deja que crucen ninguna pieza cercana, ni las finas
  · personas: nadie ocupa el sitio de otro; quien anda por un guion espera o rodea
 Si un objeto cambia de sitio, mueve(G). invade() y solapan() miden lo que se atraviesa: las usan las pruebas. */
let GB=null,GE=null;const ESTRE=2.25;   // GE: coste de los pasos estrechos; con menos de ESTRE no se cabe · rejilla de caminos; se rehace sola cuando cambia algo de sitio
const COL=[],PASA=.5,ALTO=18.4,ANCHO=.6,GENTE=4.4;   // PASA: se pisa sin estorbar · ALTO: persona más alta · ANCHO: hueco de más junto a una pieza
// volúmenes de una malla: caja o cilindro si lo es; lo curvo, hueco o raro se trocea en bloques de T
const SIMPLE=/^(Box|Cylinder|Cone|Sphere|Lathe|Icosahedron|Circle)Geometry/,T_=3;
function volumen(g){g.computeBoundingBox();const b=g.boundingBox,w=b.max.x-b.min.x,d=b.max.z-b.min.z;if(SIMPLE.test(g.type)||max(w,d)<T_)return[{a:b.min.clone(),b:b.max.clone(),cil:!/^(Box|Buffer)/.test(g.type)&&abs(w-d)<.05*max(w,d)}];
 const P=g.attributes.position,I=g.index,n=I?I.count:P.count,M=new Map(),k=i=>I?I.getX(i):i;for(let i=0;i<n;i+=3){const q=[0,1,2].map(j=>V(0,0,0).fromBufferAttribute(P,k(i+j))),c=q[0].clone().add(q[1]).add(q[2]).divideScalar(3),id=Math.floor(c.x/T_)+','+Math.floor(c.z/T_);let B_=M.get(id);if(!B_)M.set(id,B_={a:q[0].clone(),b:q[0].clone(),cil:false});for(const v of q){B_.a.min(v);B_.b.max(v)}}return[...M.values()]}
function registra(G,vols){if(vols)G.col=vols;const H=G.col.filter(c=>c.b.y>PASA&&c.a.y<ALTO).map(c=>({x:(c.a.x+c.b.x)/2,z:(c.a.z+c.b.z)/2,hx:(c.b.x-c.a.x)/2,hz:(c.b.z-c.a.z)/2,cil:c.cil}));
 const den=(p,q)=>abs(p.x-q.x)+p.hx<=q.hx*(q.cil?.7:1)+.01&&abs(p.z-q.z)+p.hz<=q.hz*(q.cil?.7:1)+.01;G.pie=H.filter((p,i)=>!H.some((q,j)=>i!==j&&den(p,q)&&(!den(q,p)||j<i)));
 G.rad=max(0,...G.pie.map(p=>hypot(abs(p.x)+p.hx,abs(p.z)+p.hz)));if(!COL.includes(G))COL.push(G);GB=null;return G}
const mueve=()=>{GB=null};
// distancia en planta a la pieza más cercana; _nx,_nz: hacia dónde se sale. fuera: piezas que no cuentan
let _nx=0,_nz=0;function planta(x,z,lim=6,fuera){let m=lim;for(const G of COL){const px=x-G.position.x,pz=z-G.position.z;if(px*px+pz*pz>(G.rad+m)**2||fuera&&fuera.includes(G))continue;const c=cos(G.rotation.y),s=sin(G.rotation.y),lx=c*px-s*pz,lz=s*px+c*pz;
  for(const p of G.pie){const a=lx-p.x,b=lz-p.z;let d,nx,nz;if(p.cil){const l=hypot(a,b)||.001;d=l-p.hx;nx=a/l;nz=b/l}else{const u=abs(a)-p.hx,v=abs(b)-p.hz;if(u<=0&&v<=0){d=max(u,v);nx=u>v?Math.sign(a)||1:0;nz=u>v?0:Math.sign(b)||1}else{const e=max(u,0),f=max(v,0);d=hypot(e,f);nx=Math.sign(a)*e/d;nz=Math.sign(b)*f/d}}
   if(d<m){m=d;_nx=c*nx+s*nz;_nz=-s*nx+c*nz}}}return m}
// ¿cabe un cuerpo a lo largo de este tramo? a pasos no mayores que lo que ya se sabe libre
function tramoLibre(ax,az,bx,bz,m){const L=hypot(bx-ax,bz-az);if(L<.01)return true;const ux=(bx-ax)/L,uz=(bz-az)/L,d0=planta(ax,az,m);let pd=d0;for(let s=.3;s<L;){const d=planta(ax+ux*s,az+uz*s,m+6);if(d<m&&d<pd+(d0<m?0:9))return false;pd=d;s+=max(.35,d-m)}return planta(bx,bz,m)>=min(m,d0)-.01||L<.3}
// lo mismo pero mirando la rejilla: instantáneo, para decidir en cada paso. Junto a la salida y la llegada se tolera estar pegado a algo
function despejado(ax,az,bx,bz){if(!GB)rejilla();const L=hypot(bx-ax,bz-az),n=Math.ceil(L/.5);let sale=true;for(let i=0;i<=n;i++){const u=i/(n||1),s=u*L,e=GE[gx_(ax+(bx-ax)*u)*GW+gx_(az+(bz-az)*u)];if(!e)sale=false;else if(e>3?s>1.2&&L-s>1.2:!(sale&&s<4)&&L-s>2)return false}return true}
// zancada que cabe aquí: cerca de algo, pasos cortos. Mira también un poco por delante
const zancada=(P,a,v=0)=>{const d=min(planta(P.x,P.z,6),planta(P.x+sin(a)*2,P.z+cos(a)*2,6)+.6,planta(P.x+sin(a)*(2+v*.3),P.z+cos(a)*(2+v*.3),6)+1.6);return max(.55,(d-1.25)*.85)};
const fueraDe=(x,z,m,fuera)=>{for(let k=0;k<4;k++){const d=planta(x,z,m,fuera);if(d>=m)break;x+=_nx*(m-d+.001);z+=_nz*(m-d+.001)}return[x,z]};
// las demás personas que hay a la vista (las sentadas ocupan su silla)
function gente(){const L=[];if(!LEAD||F)return L;const p=(g,s)=>{if(g!==fig&&g.visible){const q=s?sitioDe(g,V(0,0,0)):g.position;L.push({x:q.x,z:q.z,g})}};const de=g=>{const s=SV.d.find(s=>s.f===g)||LIBRE.get(g);return s&&['baja','arrima','sentado','aparta','sube'].includes(s.st)};p(LEAD,de(LEAD));if(duo)p(MATE,de(MATE));for(const k in NPC)p(NPC[k].G);return L}
const sinPisar=(x,z,R=GENTE)=>{for(const o of gente()){const dx=x-o.x,dz=z-o.z,d=hypot(dx,dz)||.01;if(d<R){const k=min(R-d,.14);x+=dx/d*k;z+=dz/d*k}}return[x,z]};   // si ya se pisan, se separan poco a poco
// el tronco de quien está pegado, para que los brazos lo esquiven
function pegados(){const L=[];for(const o of gente())if(hypot(o.x-fig.position.x,o.z-fig.position.z)<6.5){const N_=Object.values(NPC).find(n=>n.G===o.g),b=N_?N_.B:o.g===ELLA?HERB:HB;withA({B:b,fig:o.g},()=>{for(const[n,a,c,r]of CAPS){const m=wm_(n);L.push([a.clone().applyMatrix4(m),c.clone().applyMatrix4(m),r*fig.scale.x])}})}return L}
/* ---------- volúmenes enteros: brazos y medidas ---------- */
const _s1=V(0,0,0),_s2=V(0,0,0),_s3=V(0,0,0);let PCAP=null;
function hondo(p,c){const hx=(c.b.x-c.a.x)/2,hy=(c.b.y-c.a.y)/2,hz=(c.b.z-c.a.z)/2,x=p.x-(c.a.x+c.b.x)/2,y=p.y-(c.a.y+c.b.y)/2,z=p.z-(c.a.z+c.b.z)/2,dy=abs(y)-hy,dx=c.cil?hypot(x,z)-hx:abs(x)-hx,dz=c.cil?-9:abs(z)-hz;return dx<0&&dy<0&&dz<0?max(dx,dy,dz):Math.sqrt(max(dx,0)**2+max(dy,0)**2+max(dz,0)**2)}
const aPieza=(p,G,o)=>{const x=p.x-G.position.x,z=p.z-G.position.z,c=cos(G.rotation.y),s=sin(G.rotation.y);return o.set(c*x-s*z,p.y-G.position.y,s*x+c*z)};
// piezas al alcance de los brazos, vistas desde el pecho: cada una solo empuja hacia el lado en que está el cuerpo, así ni una pared fina se cruza
function alcance(pecho,R=6.5,fuera){const L=[];for(const G of COL){if(fuera&&fuera.includes(G)||hypot(G.position.x-pecho.x,G.position.z-pecho.z)>(G.radT??=max(0,...G.col.map(p=>hypot(max(abs(p.a.x),abs(p.b.x)),max(abs(p.a.z),abs(p.b.z))))))+R)continue;const q=aPieza(pecho,G,V(0,0,0));for(const c of G.col)if(hondo(q,c)<R)L.push({G,c,q})}return L}
function empuja(p,r,L,s){for(const{G,c,q}of L){aPieza(_s3.copy(p).add(s),G,_s1);const cx=(c.a.x+c.b.x)/2,cy=(c.a.y+c.b.y)/2,cz=(c.a.z+c.b.z)/2,hx=(c.b.x-c.a.x)/2,hy=(c.b.y-c.a.y)/2,hz=(c.b.z-c.a.z)/2,x=_s1.x-cx,y=_s1.y-cy,z=_s1.z-cz,X=q.x-cx,Y=q.y-cy,Z=q.z-cz;let m=9,ax_=0,az_=0,ay_=0;
  const prueba=(e,a,b,d)=>{if(e>0&&e<m){m=e;ax_=a;ay_=b;az_=d}};
  if(c.cil){const l=hypot(x,z),lq=hypot(X,Z);if(l>hx+r||abs(y)>hy+r)continue;if(lq>hx)prueba(hx+r-l,l>.05?x/l:X/lq,0,l>.05?z/l:Z/lq)}
  else{if(abs(x)>hx+r&&(abs(X)<=hx||x*X>0)||abs(y)>hy+r||abs(z)>hz+r&&(abs(Z)<=hz||z*Z>0))continue;const sx=Math.sign(X),sz=Math.sign(Z);if(abs(X)>hx&&abs(z)<=hz+r)prueba(hx+r-x*sx,sx,0,0);if(abs(Z)>hz&&abs(x)<=hx+r)prueba(hz+r-z*sz,0,0,sz)}
  if(abs(Y)>hy)prueba(hy+r-y*Math.sign(Y),0,Math.sign(Y),0);
  if(m<9){const C=cos(G.rotation.y),K=sin(G.rotation.y);s.x+=(C*ax_+K*az_)*m;s.y+=ay_*m;s.z+=(-K*ax_+C*az_)*m}}return s}
// cápsulas de un cuerpo cualquiera, en el mundo
function cuerpoDe(P){PCAP??=[...CAPS,...LCAP.map(c=>c.slice(0,4)),...['','L'].map(f=>{const m=v=>f?V(-v.x,v.y,v.z):v;return['arm'+f,m(vv(SR)),m(vv(ER)),.42]})];return withA(P,()=>{fig.updateMatrixWorld(true);const s=fig.scale.x;return PCAP.map(([n,a,b,r])=>{const m=wm_(n);return{n,a:a.clone().applyMatrix4(m),b:b.clone().applyMatrix4(m),r:r*s}})})}
// informe: qué parte del cuerpo entra en qué pieza, y cuánto
function invade(P,tol=.12){const R=[];for(const c of cuerpoDe(P))for(const G of COL){if(hypot(G.position.x-c.a.x,G.position.z-c.a.z)>60)continue;for(let i=0;i<=4;i++){aPieza(_s1.lerpVectors(c.a,c.b,i/4),G,_s1);G.col.forEach((k,j)=>{const d=c.r-hondo(_s1,k);if(d>tol)R.push([d,c.n,G.nom||COL.indexOf(G),j])})}}return R}
const solapan=(A,B_)=>{let m=0,q='';const a=cuerpoDe(A),b=cuerpoDe(B_);for(const x of a)for(const y of b){let d=1e9;for(let i=0;i<=4;i++)for(let j=0;j<=4;j++)d=min(d,_s1.lerpVectors(x.a,x.b,i/4).distanceTo(_s2.lerpVectors(y.a,y.b,j/4)));d=x.r+y.r-d;if(d>m){m=d;q=x.n+'/'+y.n}}return[m,q]};
// ¿se llega andando a este punto? sirve para revisar un lugar recién diseñado: una puerta estrecha o un dintel bajo lo dejan aislado
const accesible=(x,z)=>{route(null,0,0,0);return!GB[gx_(x)*GW+gx_(z)]};
