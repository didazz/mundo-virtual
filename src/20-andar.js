/* ---------- dirigirla: destino, giro, esquiva y paso ---------- */
let wm=0,phase=0,lt=0,dest=null,facing=null,spd=0,stuck=0,bestD=1e9,wanderT=0;let keys=new Set(),dyn=[],peer=null,sit=null,held=null,cita=null;   // sit: sentado · held: lo que lleva en la mano · cita: sitio al que va solo
   // dyn: los demás personajes, que también ocupan sitio
const obst=()=>dyn.length?dyn.concat(solids):solids;
let mark=new THREE.Group();{const a=new THREE.Mesh(new THREE.RingGeometry(1.0,1.75,40),solid('#17131c')),b=new THREE.Mesh(new THREE.RingGeometry(1.15,1.6,40),solid('#d8392f')),c=new THREE.Mesh(new THREE.CircleGeometry(.35,20),solid('#d8392f'));b.position.z=.01;mark.add(a,b,c);mark.rotation.x=-PI/2;mark.position.y=.0;mark.visible=false;S.add(mark)}
const camYaw=()=>Math.atan2(cam.position.x-fig.position.x,cam.position.z-fig.position.z);
const free=(x,z,m=1.9)=>{const f=m<1.9?m:max(2.3,min(m,2.5));[x,z]=fueraDe(x,z,f);const L=obst();for(let k=0;k<6;k++){let c=0;for(const o of L){const dx=x-o.x,dz=z-o.z,d=hypot(dx,dz)||.01,R=o.r+m;if(d<R-.01){x=o.x+dx/d*R;z=o.z+dz/d*R;c=1}}if(!c||k===5)break;[x,z]=fueraDe(x,z,k>2?min(f,1.9):f)}   // árboles y piezas empujan por turnos hasta que nadie pisa a nadie
 const d=hypot(x,z);return d>BOUND?[x/d*BOUND,z/d*BOUND]:[x,z]};
const go=(x,z)=>{let[a,b]=free(x,z);{const k=route(null,0,a,b);if(k>=0){const X=gv(Math.floor(k/GW)),Z=gv(k%GW);if(hypot(X-a,Z-b)>1.6)a=X,b=Z}}if(!dest||hypot(dest[0]-a,dest[1]-b)>1){bestD=1e9;stuck=0}{const o=dest&&hypot(dest[0]-a,dest[1]-b)<=1?dest:{};dest=[a,b];dest.n=o.n||0;dest.p=o.p;dest.T=o.T}facing=null};
const wrap=a=>Math.atan2(sin(a),cos(a));
/* ---------- caminos: A* sobre una rejilla del parque ----------
 Si la línea recta está libre se va directo; si no, se busca el camino y se apunta al punto más lejano que ya se ve. */
const GC=1,GW=2*Math.ceil(BOUND/GC)+1,GM=2.15;let way=null;
const gx_=v=>clamp(Math.round(v/GC)+(GW-1)/2,0,GW-1),gv=i=>(i-(GW-1)/2)*GC;
const seen_=(ax,az,bx,bz,m=GM-.1)=>{const ux=bx-ax,uz=bz-az,l=ux*ux+uz*uz||.01;for(const o of solids){const x=o.x-ax,z=o.z-az,R=o.r+m,t=clamp((x*ux+z*uz)/l,0,1);if(t>0&&(x-ux*t)**2+(z-uz*t)**2<R*R)return false}return despejado(ax,az,bx,bz)};
const near_free=(x,z,ve=true)=>{const i=gx_(x),j=gx_(z);let b=-1,q=1e9;for(let r=0;r<14&&b<0;r++)for(let a=max(0,i-r);a<=min(GW-1,i+r);a++)for(let c=max(0,j-r);c<=min(GW-1,j+r);c++)if(!GB[a*GW+c]){const d=hypot(gv(a)-x,gv(c)-z);if(d<q&&(!ve||tramoLibre(x,z,gv(a),gv(c),.5))){q=d;b=a*GW+c}}return b<0&&ve?near_free(x,z,false):b};   // la casilla libre más cercana sin una pared en medio
// se pinta cada obstáculo en la rejilla: solo se miran las casillas de su alrededor
function rejilla(){GB=new Uint8Array(GW*GW);GE=new Uint8Array(GW*GW);const zona=(x,z,R,f)=>{const a=gx_(x-R),b=gx_(x+R),c=gx_(z-R),d=gx_(z+R);for(let i=a;i<=b;i++)for(let j=c;j<=d;j++)f(i*GW+j,gv(i),gv(j))};
 for(let i=0;i<GW;i++)for(let j=0;j<GW;j++)if(hypot(gv(i),gv(j))>BOUND+.5)GB[i*GW+j]=1;for(const o of solids)zona(o.x,o.z,o.r+GM,(k,x,z)=>{if(hypot(x-o.x,z-o.z)<o.r+GM)GB[k]=1});
 const M=GM+ANCHO;for(const G of COL){const c=cos(G.rotation.y),s=sin(G.rotation.y);for(const p of G.pie)zona(G.position.x+c*p.x+s*p.z,G.position.z-s*p.x+c*p.z,hypot(p.hx,p.hz)+M,(k,x,z)=>{if(GB[k])return;const X=x-G.position.x,Z=z-G.position.z,a=c*X-s*Z-p.x,b=s*X+c*Z-p.z,d=p.cil?hypot(a,b)-p.hx:hypot(max(abs(a)-p.hx,0),max(abs(b)-p.hz,0));if(d<ESTRE){GB[k]=1;GE[k]=9}else if(d<M)GE[k]=3})}
 // solo cuenta la zona abierta más grande: lo que queda encerrado no es un destino
 const Z=new Uint16Array(GW*GW);let z=0,mejor=0,max_=0;for(let q=0;q<GW*GW;q++){if(GB[q]||Z[q])continue;let n=0;const L=[q];Z[q]=++z;while(L.length){const k=L.pop();n++;for(const d of[1,-1,GW,-GW]){const m=k+d;if(m>=0&&m<GW*GW&&!GB[m]&&!Z[m]){Z[m]=z;L.push(m)}}}if(n>max_){max_=n;mejor=z}}for(let k=0;k<GW*GW;k++)if(Z[k]!==mejor)GB[k]=1}
function route(ax,az,bx,bz){if(!GB)rejilla();
 const near=near_free;if(ax===null)return near(bx,bz);
 const s=near(ax,az),e=near(bx,bz);if(s<0||e<0)return[];const ei=Math.floor(e/GW),ej=e%GW,g=new Float32Array(GW*GW).fill(1e9),from=new Int32Array(GW*GW).fill(-1),H=[],h=k=>hypot(Math.floor(k/GW)-ei,k%GW-ej);
 const push=(k,f)=>{let i=H.length;H.push([f,k]);while(i){const p=(i-1)>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}},pop=()=>{const t=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){let c=2*i+1;if(c>=H.length)break;if(c+1<H.length&&H[c+1][0]<H[c][0])c++;if(H[c][0]>=H[i][0])break;[H[c],H[i]]=[H[i],H[c]];i=c}}return t[1]};
 g[s]=0;push(s,h(s));while(H.length){const k=pop();if(k===e)break;const i=Math.floor(k/GW),j=k%GW;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){if(!a&&!c)continue;const I=i+a,J=j+c;if(I<0||J<0||I>=GW||J>=GW)continue;const n=I*GW+J;if(GB[n]||a&&c&&(GB[i*GW+J]||GB[I*GW+j]))continue;const d=g[k]+(a&&c?1.414:1)*(1+GE[n]);if(d<g[n]-1e-4){g[n]=d;from[n]=k;push(n,d+h(n))}}}
 const L=[[bx,bz]];for(let k=e;k>=0;k=from[k])L.push([gv(Math.floor(k/GW)),gv(k%GW)]);return L.reverse()}
function toward(P,D,dt){if(seen_(P.x,P.z,D[0],D[1])){way=null;return D}
 if(way)way.t+=dt;if(!way||hypot(way.d[0]-D[0],way.d[1]-D[1])>2&&way.t>.25||way.t>4)way={p:route(P.x,P.z,D[0],D[1]),d:[...D],i:0,t:0};
 const L=way.p;if(!L.length)return D;for(let k=L.length-1;k>way.i;k--)if(seen_(P.x,P.z,L[k][0],L[k][1])){way.i=k;break}
 if(hypot(L[way.i][0]-P.x,L[way.i][1]-P.z)<1.2&&way.i<L.length-1)way.i++;return L[way.i]}
function steer(t,dt){
 if(keys.has('palo')){const a=camYaw()+PI+Math.atan2(-PALO.x,-PALO.y),q=hypot(PALO.x,PALO.y)>.93?36:14;go(fig.position.x+sin(a)*q,fig.position.z+cos(a)*q)}
 else if(keys.size){const c=camYaw()+PI,f=(keys.has('u')?1:0)-(keys.has('d')?1:0),s=(keys.has('l')?1:0)-(keys.has('r')?1:0);if(f||s){const a=c+Math.atan2(s,f);const q=keys.has('run')?36:14;go(fig.position.x+sin(a)*q,fig.position.z+cos(a)*q)}}
 else if(hold)aim();
 else if(opt.walk&&!dest&&t>wanderT){const a=rnd()*6.28,d=12+rnd()*30;go(sin(a)*d,cos(a)*d)}
 const P=fig.position;let want=0,err=0,rw=0;
 if(busy()){wm=clamp(wm-dt/.25,0,1);spd=0;look*=.9;lean*=.9;RUN*=.9;mark.visible=!!dest;if(dest){mark.position.x=dest[0];mark.position.z=dest[1]}return ss(0,1,wm)}
 RUN+=0;
 if(dest){const dx=dest[0]-P.x,dz=dest[1]-P.z,D=hypot(dx,dz),wp=toward(P,dest,dt);let a=Math.atan2(wp[0]-P.x,wp[1]-P.z);const tx=sin(a),tz=cos(a);
  if(D<7&&dyn.some(o=>hypot(o.x-dest[0],o.z-dest[1])<5.5))dest.n=(dest.n||0)+dt;   // si el otro ocupa el sitio, vale con quedarse al lado
  const an=dest.p?hypot(P.x-dest.p[0],P.z-dest.p[1])/max(dt,.001):9;dest.p=[P.x,P.z];dest.T=(dest.T||0)+dt;if(D<bestD-.3||way&&an>1&&dest.T<60){bestD=D;stuck=0}else stuck+=dt;
  if(D<max(.6,spd*(.3-.12*RUN))||stuck>(D<7?1.2:5)||dest.n>2.5){dest=null;wanderT=t+2.5}
  else{// esquiva: si un obstáculo corta el camino, apunta a su tangente
   let near=1e9;for(const o of dyn){const ox=o.x-P.x,oz=o.z-P.z,od=hypot(ox,oz),R=o.r+2.3,al=ox*tx+oz*tz,la=oz*tx-ox*tz;   // la>0: queda a un lado
     if(al>0&&al<min(D+R,18)&&abs(la)<R&&od<near){near=od;const ang=Math.asin(min(1,R/od)),c=Math.atan2(ox,oz),e=wrap(a-c);a=c+(e>=0?1:-1)*max(ang+.05,abs(e))}}
   if(D>3&&planta(P.x,P.z,2.8)<2.8){const c=sin(a)*_nx+cos(a)*_nz,u=sin(a)-c*_nx,v=cos(a)-c*_nz;if(c<0&&hypot(u,v)>.08)a=Math.atan2(u+_nx*.12,v+_nz*.12)}   // pegado a algo: lo bordea en vez de empujarlo
   err=wrap(a-fig.rotation.y);const Zc=zancada(P,a,spd);rw=ss(24,32,D)*(CH.an&&(CH.sig||CH.on)?0:1)*(1-ss(.4,1,abs(err)))*ss(1.7,3.2,Zc);want=min(Zc,clamp(.9+D*.11,.9,MAXA)+.35*rw)*(1-.88*ss(.5,1.5,abs(err)))}}
 if(!dest&&facing!==null){err=wrap(facing-fig.rotation.y);if(abs(err)<.12){facing=null;err=0}else want=.1}
 const on=dest||facing!==null;wm=clamp(wm+(on?dt:-dt)/(on?.4:.5),0,1);const m=ss(0,1,wm);
 AMP+=((on?want:AMP)-AMP)*(1-Math.exp(-dt*5));
 RUN+=((on?rw:0)-RUN)*(1-Math.exp(-dt*4));const cyc_=lerp(lerp(.8,.86,AMP/MAXA),.62,RUN)/HUR;spd=2*AMP/lerp(.6,.4,RUN)/cyc_*m*fig.scale.x;if(m>0)phase+=dt/cyc_;else{phase=.3;AMP=.4}
 const w=clamp(err*3.2,-2.7,2.7)*m;fig.rotation.y=wrap(fig.rotation.y+w*dt);
 const[x,z]=free(P.x+sin(fig.rotation.y)*spd*dt,P.z+cos(fig.rotation.y)*spd*dt,1.9+1.5*last);{const q=sinPisar(x,z);const n=q[0]===x&&q[1]===z?q:free(...q),d=planta(n[0],n[1],1.8);if(d>=1.75||d>=planta(P.x,P.z,1.8)-.001)[P.x,P.z]=n}   // si no cabe, no da el paso
 const k=1-Math.exp(-dt*5),lk=on?clamp(err*.5,-.6,.6):clamp(wrap(camYaw()-fig.rotation.y),-1.5,1.5)*.45*(abs(wrap(camYaw()-fig.rotation.y))<1.9);
 look+=(lk-look)*k;lean+=(clamp(-w*.035*spd/6,-.09,.09)-lean)*k;
 // marca de destino
 mark.visible=!!dest&&!keys.size&&!(opt.walk&&!hold);if(dest){mark.position.x=dest[0];mark.position.z=dest[1];const q=still?1:1+.12*sin(t*7);mark.scale.set(q,q,1)}
 return m}
function animate(t){const dt=max(0,min(.05,t-lt));lt=t;casa(dt);dyn=duo&&!F&&!sit&&!cita&&(dest||act||wm>.05)?[{x:MATE.position.x,z:MATE.position.z,r:3.3}]:[];move_(t,dt);if(duo){if(!F?.amigo)elStep(dt,t);chat(dt)}servicio(dt,t);vida(dt);if(F&&F.st!=='fuera'){clash(dt);const C=F.caps;// el que pega pasa y la guardia del otro cede: sus brazos se apartan del brazo o la pierna que llega
  const hit=A=>A.C&&ATK[A.k]&&A.x&&A.x.go,P=hit(F.rob)&&!hit(F.her)?F.rob:F.her;for(const A of[P,other(P)]){const L=C?A===P?C.get(other(A)).filter(c=>c.q==='t'):capsOf(P).filter(c=>c.q!=='p'||hit(P)&&LEG(P.k)):[];XC=L.map(c=>[c.a,c.b,c.r]);withA(A,()=>unclip(A.arms??={},dt))}XC=null}else unclip(ARM,dt);cosas(dt)}
function move_(t,dt){if(F){if(F.st==='fuera')duelOut(dt);else{duelStep(dt,t);return}}if(sit){sitStep(t,dt);return}if(cita)citaStep(dt);const m=steer(t,dt);
 if(greet&&facing===null){if(t0===null||t-t0>3.4)t0=t-(t0===null||t-t0>4.5?0:invUp(last));greet=0}
 if(t0===null){if(still){last=m||act||held?0:1;pose(last,0,0,m,phase);runAct(dt);conHelado(t,dt);return}t0=t}
 let c=t-t0;if(c>CY){c=CY;t0=t-CY}   // saluda al empezar y cuando se lo pides
 const[u,w]=cyc(c);last=u;pose(u,w,still&&!m&&c>=CY?0:t,m,phase);runAct(dt);conHelado(t,dt)}
