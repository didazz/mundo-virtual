/* ---------- la cámara esquiva ----------
 Nada del parque se esconde: si algo se cruza, la cámara se adelanta hasta tenerlo detrás y abre el objetivo para conservar el encuadre. */
const FOVM=68,CAMR=138;
// distancia libre desde el personaje hacia un ángulo dado, para que se le vea de la cintura a la cabeza
function camFree(az,phi,y,d,cx=focus.x,cz=focus.z,gros=false){const ux=sin(az),uz=cos(az),sp=max(sin(phi),.2),L=d*sp,y1=y+d*cos(phi);let m=L;
 for(const[x,z,r,lo,hi,nr]of occ_()){const X=x-cx,Z=z-cz,b=X*ux+Z*uz;if(gros&&r<2.5)continue;if(b<=0||b-r-3>L)continue;const c=abs(X*uz-Z*ux),R=r+.8+2.6*ss(9,2,abs(L-b));if(c>=R)continue;const q=sqrt(R*R-c*c),t0=b-q,t1=min(b+q,L);if(t0<1||t0>L||nr&&L-t0>nr)continue;   // nr: las farolas solo estorban cerca del objetivo
  for(const h of L-t1<15?[y,min(max(y,14),y+6),2]:[y,min(max(y,14),y+6)]){const h0=lerp(h,y1,t0/L),h1=lerp(h,y1,t1/L);if(max(h0,h1)>lo-.6&&min(h0,h1)<hi+.6){m=min(m,t0-1.2);break}}}
 const b=cx*ux+cz*uz,q=sqrt(max(0,b*b-cx*cx-cz*cz+CAMR*CAMR))-b;return max(7,min(m,q))/sp}
// proporción de la distancia pedida que permite el parque. Entra y sale con inercia, y solo por cosas grandes: una farola que cruza el cuadro no mueve la cámara
let PD=0,PV=0;
function camAllow(az,phi,y,d,dt,jump,lo=0){let w=1;const v=dest&&!busy()?spd:0,vx=sin(fig.rotation.y)*v,vz=cos(fig.rotation.y)*v;for(const a of v>2?[0,.5,1]:[0])for(let i=-5;i<=5;i++)w=min(w,camFree(az+i*.11,phi,y,d,focus.x+vx*a,focus.z+vz*a,true)/d+abs(i)*.06);w=max(w,lo);   // lo: más cerca ya no cabría el encuadre
 if(jump||!PD){PD=w;PV=0}else{const k=2/(w<PD?.85:2.8),e=PD-w,h=min(dt,.05),m=(PV+k*e)*h,q=1/(1+k*h+.48*(k*h)**2+.235*(k*h)**3);PV=(PV-k*m)*q;PD=w+(e+m)*q}return d*min(PD,1)}
const setFov=f=>{if(abs(cam.fov-f)>.01){cam.fov=f;cam.updateProjectionMatrix()}};
let camM=null;   // en modo manual, la posición que ha elegido el usuario antes de adelantarla
const camBack=()=>{if(camM){cam.position.copy(camM.p);setFov(camM.f);camM=null}};
/* ---------- director de cámara: planos con recorrido según lo que pase ----------
 plano: s segundos · a giro [de,a] respecto a ella · p altura del ángulo (PI/2 = a ras) · H alto del encuadre · y a qué altura mira · f lente · r inclinación · c admite corte */
const HALF=PI/2,SHOTS={
 quieta:[
  {n:'arco',s:7,a:[-.75,.55],p:[1.36,1.42],H:[25,22],y:[7.6,8.2],f:[26,28],m:1},
  {n:'heroe',s:6,a:[.75,.2],p:[1.7,1.64],H:[24,21],y:[8.4,9],f:[40,40],r:[.035,.015],m:1,c:1},
  {n:'busto',s:6.5,a:[-.6,.45],p:[1.5,1.44],H:[10.5,9],y:[13.6,14],f:[24,24],m:1,c:1},
  {n:'cara',s:5.5,a:[.55,.12],p:[1.52,1.48],H:[7.6,6.3],y:[15.1,15.3],f:[20,20],m:1,c:1},
  {n:'vuelta',s:13,a:[.2,.2+2*PI],p:[1.34,1.42],H:[26,22],y:[7.6,8.2],f:[30,30],m:1},
  {n:'grua',s:8,a:[-1,.25],p:[.72,1.4],H:[36,23],y:[6.5,8],f:[32,28],m:1,c:1},
  {n:'desdeAtras',s:8,a:[2.7,.95],p:[1.46,1.42],H:[15,18],y:[12,10.5],f:[28,28],m:1,c:1},
  {n:'perfil',s:6,a:[1.5,1.05],p:[1.47,1.5],H:[13,11],y:[12.6,13.2],f:[22,22],m:1}],
 anda:[
  {n:'lateral',s:6,a:[1.45,1.1],p:[1.46,1.42],H:[26,24],y:[7.8,8],f:[28,28],m:1},
  {n:'delante',s:6,a:[.5,-.25],p:[1.5,1.44],H:[23,25],y:[8.4,8],f:[30,30],m:1},
  {n:'detras',s:6,a:[2.55,2.95],p:[1.36,1.28],H:[27,30],y:[8,7.5],f:[34,34],m:1},
  {n:'bajo',s:5.5,a:[.95,.55],p:[1.66,1.62],H:[26,24],y:[8.6,8.6],f:[42,42],r:[-.03,-.03],m:1},
  {n:'alto',s:6.5,a:[2.2,1.3],p:[.85,1.1],H:[38,31],y:[6.5,7],f:[32,32],m:1}],
 mueve:[
  {n:'giro',s:4.5,a:[-.7,.8],p:[1.42,1.46],H:[29,28],y:[8.4,8.6],f:[32,32],m:1},
  {n:'suelo',s:4.5,a:[.9,-.1],p:[1.68,1.64],H:[30,28],y:[9.4,9.2],f:[44,44],r:[.045,-.02],m:1},
  {n:'ladoALado',s:4.5,a:[1.5,.6],p:[1.44,1.4],H:[29,27],y:[8.4,8.4],f:[30,30],m:1},
  {n:'picado',s:4.5,a:[-.9,.2],p:[.95,1.2],H:[34,30],y:[7.5,8],f:[34,34],m:1}],
 pelea:[
  {n:'arco',s:6,a:[-.6,.5],p:[1.44,1.46],H:[21.5,20.5],y:[8.2,8.4],f:[30,30],m:1},
  {n:'aRas',s:5,a:[.45,-.2],p:[1.66,1.62],H:[21,20.5],y:[8.8,8.8],f:[42,42],r:[.04,.01],m:1},
  {n:'hombro',s:5,a:[-.95,-.65],p:[1.4,1.42],H:[21,20.5],y:[8.8,8.6],f:[32,32]},
  {n:'hombroRobot',s:5,a:[.95,.6],p:[1.42,1.45],H:[21,20.5],y:[8.8,8.6],f:[32,32]},
  {n:'alto',s:5,a:[.25,-.5],p:[1.12,1.3],H:[24,21.5],y:[7.6,8],f:[30,30],m:1}],
 charla:[
  {n:'losDos',s:8,a:[-.35,.35],p:[1.44,1.46],H:[21,19.5],y:[9.4,9.8],f:[28,28],m:1},
  {n:'escucha',s:7,a:[.3,.75],p:[1.47,1.45],H:[17.5,16.5],y:[11.6,12],f:[26,26],m:1},
  {n:'cerca',s:7,a:[-.2,.3],p:[1.5,1.47],H:[16.5,15.5],y:[12,12.3],f:[24,24],m:1},
  {n:'parque',s:8,a:[-.5,.2],p:[1.15,1.35],H:[27,23],y:[7.6,8.4],f:[30,30],m:1}],
 mesa:[   // siempre desde la fachada, que es la pared que se abre
  {n:'losDos',s:9,a:[-.3,.3],p:[1.4,1.43],H:[17,15.5],y:[8.6,9],f:[28,28],m:1},
  {n:'cerca',s:7,a:[-.15,.25],p:[1.46,1.43],H:[13.5,12.5],y:[9.8,10],f:[24,24],m:1},
  {n:'plato',s:7,a:[.55,.3],p:[1.22,1.28],H:[14,13],y:[8.6,8.8],f:[28,28],m:1},
  {n:'sala',s:8,a:[-.45,.1],p:[1.2,1.32],H:[24,21],y:[8,8.4],f:[32,32],m:1}],
 mostrador:[
  {n:'tresCuartos',s:8,a:[1.05,.9],p:[1.44,1.45],H:[20,18.5],y:[9.8,10.2],f:[38,38]},
  {n:'cola',s:7,a:[.8,1.0],p:[1.36,1.4],H:[23,21],y:[9.2,9.8],f:[40,40]},
  {n:'escaparate',s:7,a:[1.1,.95],p:[1.47,1.45],H:[17,16],y:[11,11.2],f:[26,26]}],
 butaca:[   // desde atrás se ve la pantalla; desde delante, sus caras
  {n:'pantalla',s:9,a:[PI-.22,PI+.2],p:[1.36,1.4],H:[27,25],y:[11.4,11.6],f:[42,42],m:1},
  {n:'caras',s:6,a:[-.3,.25],p:[1.5,1.47],H:[15,14],y:[10.6,10.9],f:[64,64],m:1},
  {n:'nucas',s:8,a:[PI+.5,PI+.25],p:[1.42,1.44],H:[21,20],y:[11.5,11.8],f:[46,46],m:1}],
 banco:[
  {n:'losDos',s:9,a:[-.35,.35],p:[1.44,1.46],H:[18,16.5],y:[8.4,8.8],f:[28,28],m:1},
  {n:'cerca',s:7,a:[.45,.1],p:[1.48,1.46],H:[14,13],y:[9.8,10],f:[24,24],m:1}],
 plano:[   // bien cerca de quien come
  {n:'bocado',s:9,a:[.95,.7],p:[1.47,1.5],H:[7.2,6],y:[0,0],f:[22,22]},
  {n:'perfil',s:9,a:[1.15,.95],p:[1.5,1.47],H:[6.8,6.2],y:[0,0],f:[22,22]}],
 ko:[{n:'final',s:6,a:[-.75,.9],p:[1.6,1.38],H:[23,21],y:[6.4,7.4],f:[36,30],r:[-.03,0],m:1}]};
const CI={on:!still,pause:0,cat:'',sh:null,u:0,mir:1,base:0,last:[],roll:0,hist:[],x:null,v:null};
const CK=['t','p','l','y','f','r'];   // giro, ángulo, log del alto de encuadre, altura, lente, inclinación
const near=(a,ref)=>ref+wrap(a-ref),driving=()=>!F&&(!!hold||keys.size>0);
const camCat=()=>F&&F.st!=='fuera'?(F.st==='ko'?'ko':'pelea'):PRI.t>0?'plano':sit?.M.libre?(sit.M.cine?'butaca':'banco'):sit&&sit.st!=='sale'?'mesa':HE_.st&&HE_.st!=='van'&&cita?'mostrador':CH.on?'charla':busy()?'mueve':dest||hold||keys.size||opt.walk?'anda':'quieta';
const axis=c=>c==='pelea'||c==='ko'||c==='charla'||local_(c),local_=c=>c==='mesa'||c==='mostrador'||c==='butaca'||c==='banco'||c==='plano',ryL=()=>CI.cat==='plano'?PRI.mesa?PRI.base:PRI.q.rotation.y:sit?.M.libre?sit.yaw:CAFE.ry,lineYaw=()=>{const o=F?F.rob.fig:MATE;return Math.atan2(o.position.x-fig.position.x,o.position.z-fig.position.z)};   // pelea y charla se ruedan desde un lado de los dos, sin cruzar la línea que los une
function camRead(){const s=new THREE.Spherical().setFromVector3(cam.position.clone().sub(ctl.target)),f=cam.fov;CI.x={t:s.theta,p:s.phi,l:Math.log(2*s.radius*Math.tan(f*PI/360)),y:ctl.target.y,f,r:CI.roll};CI.v={t:0,p:0,l:0,y:0,f:0,r:0}}
// cuánto tendría que acercarse la cámara a lo largo del plano (0 = vía libre)
function clutter(sh,A,Z){let n=0;for(const u of[0,.25,.5,.75,1]){const a=lerp(A,Z,u),d=lerp(sh.H[0],sh.H[1],u)*fit()/(2*Math.tan(sh.f[0]*PI/360));n+=1-min(1,camFree(a,lerp(sh.p[0],sh.p[1],u),sh.y[0],d)/d);if(duo&&!F&&!axis(CI.cat)){const x=MATE.position.x-fig.position.x,z=MATE.position.z-fig.position.z,q=hypot(x,z);if(q<22){n+=(u===1?2:.5)*ss(.75,.25,abs(wrap(a-Math.atan2(x,z))));
  // el otro, entero o fuera de cuadro; nunca partido por el borde
  const H=lerp(sh.H[0],sh.H[1],u)*fit(),e=wrap(Math.atan2(x,z)-a),z_=q*cos(e),k=.42*ss(20,12,q)*ss(16,22,sh.H[0]),lat=abs(q*sin(e))*(1-k)*d/max(d-z_,6),hw=H*cam.aspect/2;n+=.22*ss(2.4,1,abs(lat-hw))}}}return n}
// Cada plano sale de donde está la cámara y sigue girando hacia el mismo lado; si toca volver, frena primero.
function shot(cat,name){if(!name&&!CI.hist.length&&cat==='quieta')name='arco';const fight=axis(cat),L=SHOTS[cat],T0=CI.x.t;CI.cat=cat;let best=null,bs=1e9;
 let base=fig.rotation.y;if(fight){const y=lineYaw();const cs=k=>local_(cat)?-k:abs(wrap(y+k*HALF-T0))+(cat==='charla'?clutter(L[0],y+k*HALF-.3,y+k*HALF+.3)*1.2:0);CI.side=cs(1)<cs(-1)?1:-1;base=local_(cat)?ryL():y+CI.side*HALF}
 for(const sh of L){if(name?sh.n!==name:L.length>2&&CI.last.slice(-2).includes(cat+sh.n))continue;for(const mir of sh.m?[1,-1]:[1]){
  const round=sh.n==='vuelta',D=round?mir*2*PI:wrap(base+mir*sh.a[1]-T0),lim=sh.s*.3,d=round?D:clamp(D,-lim,lim);
  // variedad, parque despejado, no cambiar de sentido y no tener que cruzar medio mundo
  const c=rnd()*1.5+clutter(sh,T0,T0+d)*4.5+(abs(d)>.12&&CI.dir&&Math.sign(d)!==CI.dir?2.6:0)+(abs(D)-abs(d))*1.6-(round&&CI.hist.length>1&&!CI.hist.slice(-5).includes('vuelta')?4:0);if(c<bs){bs=c;best=[sh,mir,d]}}}
 const d=best[2];CI.sh=best[0];CI.mir=best[1];CI.base=base;CI.u=0;CI.lock=null;CI.t0=T0;CI.t1=T0+d;if(abs(d)>.12)CI.dir=Math.sign(d);CI.tap=0;if(fight){CI.t0-=base;CI.t1-=base}
 if(cat==='butaca'){CI.t0=best[1]*best[0].a[0];CI.t1=best[1]*best[0].a[1];CI.jump=true}   // en el cine se corta: entre sus caras y la espalda está la pantalla
 if(cat==='plano'){CI.t0=PRI.m*CI.sh.a[0];CI.t1=PRI.m*CI.sh.a[1]}
 CI.last.push(cat+CI.sh.n);if(CI.last.length>4)CI.last.shift();CI.hist.push(CI.sh.n);if(CI.hist.length>40)CI.hist.shift()}
function camGoal(){const{sh,mir,cat}=CI,u=clamp(CI.u/sh.s,0,1),e=u*u*(3-2*u),g=k=>sh[k]?lerp(sh[k][0],sh[k][1],e):0;
 if(axis(cat))CI.base+=wrap((local_(cat)?ryL():lineYaw()+CI.side*HALF)-CI.base)*.03;
 const fight=axis(cat),off=lerp(CI.t0,CI.t1,e),t=(fight?CI.base:0)+off;
 const f=g('f'),tn=Math.tan(f*PI/360);let H=g('H')*fit(),y=g('y')*fig.scale.x;
 if(sh.n==='caras')H=min(H,26*tn);if(cat==='plano')y=PRI.y;
 if(cat==='mesa'){H=max(H,13/cam.aspect);const a=CI.cm=(CI.cm||0)+((['pide','anota','sirve'].includes(SV.st)?1:0)-(CI.cm||0))*.05;H=lerp(H,max(H,23*fit()),a);y=lerp(y,max(y,10.8),a)}
 if(cat==='pelea'||cat==='ko'){const hb=hud.getBoundingClientRect().bottom,h=innerHeight-extra()-hb,sp=F.sp||5;   // los dos enteros, entre los marcadores y los botones
  H=max(g('H')*innerHeight/h*.97,2*(sp*abs(cos(off))+(cat==='ko'?5.6:3))/cam.aspect)+2*tn*sp*abs(sin(off));y+=hb/2*H/innerHeight-.3}
 return{t,p:g('p'),l:Math.log(H),y,f,r:mir*g('r')}}
function director(dt,t){goal=null;planoStep(dt);const c=camCat();if(!CI.x)camRead();
 CI.u+=dt;const drv=driving(),busyShot=c==='pelea'&&F.rob.x&&!F.rob.x.done;   // no cambia de plano mientras el robot te ataca
 // al pararse o echar a andar no corta el plano a medias; la pelea y las acrobacias sí mandan
 const now=c!==CI.cat&&(CI.u>3||c==='charla'||local_(c)||c==='pelea'||c==='ko'||c==='mueve'||CI.cat==='pelea'||CI.cat==='ko');
 if(duo&&!F&&!drv&&CI.sh&&!local_(CI.cat)){const x=MATE.position.x-fig.position.x,z=MATE.position.z-fig.position.z;CI.tap=hypot(x,z)<24&&abs(wrap(CI.x.t-Math.atan2(x,z)))<.35?CI.tap+dt:0}
 if(!CI.sh||now||CI.u>CI.sh.s&&!drv&&!busyShot||CI.tap>1.3&&CI.u>2)shot(c);
 else if(tight>2.5&&!drv&&CI.cat!=='pelea'&&CI.cat!=='ko'){tight=0;shot(c)}   // encajonada mucho rato: busca sitio, sin cortar
 const g=camGoal();
 if(drv){if(CI.lock===null)CI.lock=CI.x.t+CI.v.t*.25;g.t=CI.lock}   // mientras la guías, el giro se queda quieto y el rumbo no baila
 else if(CI.lock!==null){CI.lock=null;CI.t0=CI.x.t;CI.t1=CI.x.t+clamp(CI.v.t*3,-1,1);CI.u=0;g.t=CI.x.t}
 if(drv){// guiándola, el giro solo se mueve para salir de un estorbo o destapar al compañero, siempre hacia el mismo lado y cogiendo velocidad poco a poco
  const d0=Math.exp(CI.x.l)/(2*Math.tan(CI.x.f*PI/360)),fr=o=>min(1,camFree(CI.lock+o,CI.x.p,CI.x.y,d0)/d0),c0=fr(0);let v=0;
  if(c0<.7){if(!CI.dr)CI.dr=max(fr(.35),fr(.7))>=max(fr(-.35),fr(-.7))?1:-1;v=CI.dr*.55*(1-c0)}
  if(duo){const x=MATE.position.x-fig.position.x,z=MATE.position.z-fig.position.z,e=wrap(CI.lock-Math.atan2(x,z));if(hypot(x,z)<24&&abs(e)<.62){if(!CI.dr)CI.dr=e<0?-1:1;v||=CI.dr*.45}}
  if(!v)CI.dr=0;CI.dw=(CI.dw||0)+(v-(CI.dw||0))*(1-Math.exp(-dt*1.8));CI.lock+=CI.dw*dt;
  if(PALO.on){const e=wrap(fig.rotation.y+PI-CI.lock);CI.pw=(CI.pw||0)+(clamp(e*1.1,-1.3,1.3)*ss(3,1.8,abs(e))-(CI.pw||0))*(1-Math.exp(-dt*3));CI.lock+=CI.pw*dt;g.p=1.36;g.l=Math.log(27*fit());g.y=9.5}else CI.pw=0;   // con el mando se pone detrás, un poco alta, para ver por dónde van
  g.t=CI.lock}
 else if(CI.sh&&c!=='pelea'&&c!=='ko'){// algo se va a cruzar: sigue girando hacia el mismo lado hasta rodearlo
  const d0=Math.exp(CI.x.l)/(2*Math.tan(CI.x.f*PI/360)),v=dest&&!busy()?spd:0,fr=o=>{let m=1;for(const a of[0,.6,1.2])m=min(m,camFree(CI.x.t+o,CI.x.p,CI.x.y,d0,focus.x+sin(fig.rotation.y)*v*a,focus.z+cos(fig.rotation.y)*v*a,true)/d0);return m};
  const c0=min(fr(0),fr(.15),fr(-.15));let q=0;if(c0<.8){if(!CI.dr){const A=max(fr(.4),fr(.8)),B=max(fr(-.4),fr(-.8));CI.dr=abs(A-B)>.45?Math.sign(A-B):CI.dir||1}q=CI.dr*.75*ss(.85,.4,c0)}else if(c0>.95)CI.dr=0;
  CI.dw=(CI.dw||0)+(q-(CI.dw||0))*(1-Math.exp(-dt*2));CI.t0+=CI.dw*dt;CI.t1+=CI.dw*dt;if(q)CI.dir=CI.dr;g.t+=CI.dw*dt}else CI.dw=CI.dr=0;
 const X=CI.x,W=CI.v;
 const jump=CI.jump||!PD;if(CI.jump){CI.jump=false;for(const k of CK){X[k]=g[k];W[k]=0}}
 else{const T0=c==='pelea'?.8:c==='plano'?.95:c==='mueve'||c==='ko'?.9:1.3;
  for(const k of CK){const T=k==='t'?T0*1.3:T0,w=2/T,q=1/(1+w*dt+.48*(w*dt)**2+.235*(w*dt)**3);let e=X[k]-g[k];if(k==='p')e=clamp(e,-.45*T,.45*T);if(k==='t')e=clamp(e,-.7*T,.7*T);const G=X[k]-e,m=(W[k]+w*e)*dt;W[k]=(W[k]-w*m)*q;X[k]=G+(e+m)*q}}
 camPut(dt,jump)}
let tight=0;   // segundos con la cámara muy encajonada
// la cámara también ocupa sitio: se aparta de lado de farolas y bancos para no quedarse pegada a ellos
const AO={x:0,z:0,vx:0,vz:0};   // el desvío entra y sale con inercia
const apart=(c,dt,jump)=>{let ox=0,oz=0;for(const[x,z,r,lo,hi]of occ_()){if(r>2.5||c.y>hi+2.5||c.y<lo-2.5)continue;const X=c.x-x,Z=c.z-z,l=hypot(X,Z)||.01,k=r+5.5-l;if(k<=0)continue;
 const ux=ctl.target.x-c.x,uz=ctl.target.z-c.z,n=hypot(ux,uz)||1,s=clamp((X*uz-Z*ux)/n/1.2,-1,1),q=k*ss(0,1.5,k);ox+=(X/l*.5+uz/n*s*.8)*q;oz+=(Z/l*.5-ux/n*s*.8)*q}
 if(jump){AO.x=ox;AO.z=oz;AO.vx=AO.vz=0}else{const w=2/.8,h=min(dt,.05),q=1/(1+w*h+.48*(w*h)**2+.235*(w*h)**3);for(const[k,v,o]of[['x','vx',ox],['z','vz',oz]]){const e=AO[k]-o,m=(AO[v]+w*e)*h;AO[v]=(AO[v]-w*m)*q;AO[k]=o+(e+m)*q}}c.x+=AO.x;c.z+=AO.z};
function camPut(dt,jump){const X=CI.x,H=Math.exp(X.l),d0=H/(2*Math.tan(X.f*PI/360)),d=camAllow(X.t,X.p,X.y,d0,dt,jump,min(1,Math.tan(X.f*PI/360)/Math.tan(FOVM*PI/360)));tight=d<d0*.52?tight+dt:0;setFov(d<d0?min(FOVM,2*Math.atan(H/(2*d))*180/PI):X.f)
 const p=min(X.p,Math.acos(clamp((1.1-X.y)/d,-1,1)));ctl.target.set(focus.x,X.y,focus.z);cam.position.setFromSphericalCoords(d,p,X.t).add(ctl.target);apart(cam.position,dt,jump);cam.lookAt(ctl.target);CI.roll=X.r;cam.rotateZ(X.r)}
// true si este fotograma lo lleva el director; si has tocado la cámara, espera unos segundos
function cine(dt,t){if(CI.on&&CI.pause>0){if(!fingers.size)CI.pause-=dt;if(CI.pause<=0||F&&F.st==='entra'){CI.pause=0;CI.x=null;CI.sh=null}}
 if(CI.on&&CI.pause<=0){director(dt,t);return true}
 CI.x=null;CI.sh=null;const k=1-Math.exp(-dt*4);CI.roll*=1-k;
 if(!CI.on&&abs(cam.fov-26)>.02){const f0=cam.fov;cam.fov=lerp(f0,26,k);cam.updateProjectionMatrix();if(!goal)cam.position.sub(ctl.target).multiplyScalar(Math.tan(f0*PI/360)/Math.tan(cam.fov*PI/360)).add(ctl.target)}
 return false}
function camOrbit(){ctl.maxPolarAngle=clamp(Math.acos(clamp((1.1-ctl.target.y)/ctl.getDistance(),-1,1)),1.3,1.75);ctl.update();
 const o=cam.position.clone().sub(ctl.target),q=new THREE.Spherical().setFromVector3(o),d=camAllow(q.theta,q.phi,ctl.target.y,q.radius,1/60);if(d<q.radius-.05){camM={p:cam.position.clone(),f:cam.fov};const H=2*q.radius*Math.tan(cam.fov*PI/360);cam.position.copy(ctl.target).addScaledVector(o,d/q.radius);setFov(max(cam.fov,min(FOVM,2*Math.atan(H/(2*d))*180/PI)))}
 if(abs(CI.roll)>.0005)cam.rotateZ(CI.roll)}
const cb=document.getElementById('cine');
function setCine(v){CI.on=v;CI.pause=0;CI.x=null;CI.sh=null;CI.last=[];cb.setAttribute('aria-pressed',v);if(v){goal=null;if(opt.spin)toggle('spin',false);document.getElementById('faces').hidden=true;size()}}
cb.onclick=()=>setCine(!CI.on);cb.setAttribute('aria-pressed',CI.on);
ctl.addEventListener('start',()=>{if(CI.on)CI.pause=6});
// un toque suelto en el cielo pide otro plano
{let q=null;cv.addEventListener('pointerdown',e=>{q=fingers.size>1||hold||F?null:[e.clientX,e.clientY,e.timeStamp]});cv.addEventListener('pointerup',e=>{if(q&&CI.on&&CI.pause>0&&hypot(e.clientX-q[0],e.clientY-q[1])<9&&e.timeStamp-q[2]<350){CI.pause=0;CI.x=null;CI.sh=null}q=null})}
setTimeout(()=>hint?.remove(),11000);   // la ayuda se quita sola
// la cámara la acompaña
function follow(dt){const k=1-Math.exp(-dt*7),pl=F&&F.st!=='fuera';_c.copy(pl?_a.set(F.cx??fig.position.x,0,F.cz??fig.position.z):act?_a.setFromMatrixPosition(B.hips.matrixWorld):fig.position);
 // con el compañero cerca, los planos abiertos encuadran a los dos
 if(sit)_c.copy(sitioDe(LEAD));const mp=duo&&EL.s.sit?sitioDe(MATE,_b):_b.copy(MATE.position);let w=0;if(PRI.k>.01&&PRI.q){const o=PRI.q===LEAD?_c:mp,a=PRI.q.rotation.y,l=(PRI.mesa?1.5:1.1)*PRI.k;o.x+=sin(a)*l;o.z+=cos(a)*l;PRI.y=(PRI.mesa?11.35:14.75)*PRI.q.scale.x}if(duo&&!pl&&CI.on&&CI.pause<=0&&CI.sh)w=CI.cat==='charla'||local_(CI.cat)?.5:.42*ss(20,12,hypot(MATE.position.x-fig.position.x,MATE.position.z-fig.position.z))*ss(16,22,lerp(CI.sh.H[0],CI.sh.H[1],min(1,CI.u/CI.sh.s)));
 if(CI.cat==='plano'&&PRI.t>0)w=PRI.q===LEAD?0:1;CI.w=(CI.w||0)+(w-(CI.w||0))*(1-Math.exp(-dt*(CI.cat==='plano'?2.2:.9)));if(CI.w>.001){_c.x=lerp(_c.x,mp.x,CI.w);_c.z=lerp(_c.z,mp.z,CI.w)}
 const dx=(_c.x-focus.x)*k,dz=(_c.z-focus.z)*k;focus.x+=dx;focus.z+=dz;ctl.target.x+=dx;ctl.target.z+=dz;cam.position.x+=dx;cam.position.z+=dz;const led=cine(dt);
 return led}
const invUp=u=>{let c=0;while(c<.8&&ss(0,.8,c)<u)c+=.01;return c};
