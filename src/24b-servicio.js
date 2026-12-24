/* ---------- quien atiende: camarero y heladera ----------
 Comparten las mallas de los protagonistas con otros colores y su propio esqueleto; se mueven con el mismo motor. */
const NPC={};
// versión ligera para quien se ve de lejos: junta los vértices de cada casilla y quita los triángulos que se quedan en nada
const LIG=new Map();function ligera(g,c){if(!g.index||g.index.count<9e3)return g;if(LIG.has(g))return LIG.get(g);const P=g.attributes.position,N=g.attributes.normal,M=new Map(),r=new Uint32Array(P.count);for(let i=0;i<P.count;i++){const o=N?(N.getX(i)>0?1:0)+(N.getY(i)>0?2:0)+(N.getZ(i)>0?4:0):0,k=((Math.round(P.getX(i)/c)+512)*1024+Math.round(P.getY(i)/c)+512)*8192+(Math.round(P.getZ(i)/c)+512)*8+o,q=M.get(k);if(q===undefined){M.set(k,i);r[i]=i}else r[i]=q}
 const I=g.index,L=[];for(let i=0;i<I.count;i+=3){const a=r[I.getX(i)],b=r[I.getX(i+1)],d=r[I.getX(i+2)];if(a!==b&&b!==d&&a!==d)L.push(a,b,d)}const n=new THREE.BufferGeometry();for(const z in g.attributes)n.setAttribute(z,g.attributes[z]);n.setIndex(L);LIG.set(g,n);return n}
function empleado(k,src,o){const G=new THREE.Group(),b={},fx={value:new Float32Array(9)},he=src===hfig?1:0,ft=mkFace(704,832);ft.he=he;S.add(G);G.scale.copy(src.scale);
 for(const n of names){const c=b[n]=new THREE.Bone(),p=BD[n][0];c.name=n;c.position.copy((he?HB:HERB)[n].userData.rest);c.userData.rest=c.position.clone();if(p)b[p].add(c)}G.add(b.root);
 for(const f of['','L'])b['hand'+f].scale.copy((he?HB:HERB)['hand'+f].scale);const sk=new THREE.Skeleton(names.map(n=>b[n]),skel.boneInverses.map(m=>m.clone())),MM=new Map(),fino=new Set(src.children.filter(m=>m.isSkinnedMesh&&(m.material.uniforms?.map?.value||['f0b98c','fbc79c'].includes(m.material.uniforms?.b?.value.getHexString?.()))).map(m=>m.geometry.attributes.position));let cara=null;   // la piel, con todo su detalle: el contorno y la piel han de coincidir
 const mat=m=>{if(m===shMat||m.isMeshBasicMaterial)return m;if(MM.has(m))return MM.get(m);const u={};for(const n in m.uniforms)u[n]={value:m.uniforms[n].value};if(u.fx)u.fx=fx;const c=new THREE.ShaderMaterial({side:m.side,defines:{...m.defines},vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,uniforms:u}),h=u.b&&'#'+u.b.value.getHexString();
  if(m===hm||m===hmH){u.map.value=ft.t;cara=c}if(h&&o.col[h]){const[x,y]=o.col[h];u.b.value=new THREE.Color(x);u.s.value=new THREE.Color(y)}if(u.px)mats.push(c);MM.set(m,c);return c};
 for(const m of[...src.children])if(m.isSkinnedMesh){let g=m.geometry;if(o.pelo&&g.attributes.color&&g.attributes.huv){const c=una('pelo'+k,()=>{const a=g.attributes.color.clone(),q=new THREE.Color(o.pelo);for(let i=0;i<a.count;i++){const l=(a.getX(i)+a.getY(i)+a.getZ(i))/1.75;a.setXYZ(i,q.r*l,q.g*l,q.b*l)}return a}),n=new THREE.BufferGeometry();for(const z in g.attributes)n.setAttribute(z,g.attributes[z]);n.setIndex(g.index);n.setAttribute('color',c);g=n}if(!fino.has(m.geometry.attributes.position))g=ligera(g,.075);
  const q=new THREE.SkinnedMesh(g,mat(m.material));q.bind(sk,new THREE.Matrix4());q.frustumCulled=false;if(m.material.side===THREE.BackSide)inks.push(q);G.add(q)}
 const old=[B,fig,SKB,FX,BS];B=b;fig=G;SKB=sk;FX=fx;HE=he;try{o.extra()}finally{[B,fig,SKB,FX,BS]=old;HE=0}
 const N_=NPC[k]={k,G,fig:G,B:b,he,s:{...save(),B:b,fig:G,FX:fx,act:null,nextA:null,dest:null,facing:null,wanderT:1e9,hold:null,keys:new Set(),mark:new THREE.Group(),dyn:[],peer:null,SWAY:.4,HUR:1,ARM:{},FAT:.04,F:null,sit:null,held:null,cita:null,AT:{...AT,m:'cam',t:2},FC_:{cur:{...FACE0},shown:null,T:null,last:0},FT:[ft,ft],faceSel:'auto',mood:'normal',moodT:0,hm:cara,jm:null,nom:k,sil:k,blink:2.1,t0:-99,last:0,walk:false}};return N_}
// delantal: falda por delante y peto
const delantal=(x,y,z)=>{const f=smax(smax(abs(ell2(x-.15,z-.08,lerp(1.78,1.62,ss(6,9.8,y)),lerp(1.42,1.24,ss(6,9.8,y))))-.1,-(z-.1),.05),abs(y-7.75)-2.2,.05),b=smax(smax(smax(abs(torso(x,y,z)-.36)-.1,-(z-.3),.05),abs(x)-.95+.12*(y-10),.05),abs(y-11.3)-1.6,.05);return min(f,b)};
const colBarra=[-20.5,-12.9],HP_=(x,z,yaw=0)=>({x,z,yaw});
{const ap=(c,s)=>add(nets(delantal,[-2.1,5.3,-.3],[2.4,13.1,1.95],.085),toon(c,s),.035);
 empleado('camarero',hfig,{col:{'#5a3822':['#b9bcc8','#7d8194'],'#f6f1e6':['#2f2c3a','#1b1924'],'#c7a878':['#2f2c3a','#1b1924'],'#2b6f9c':['#fbf7ee','#b7bcd2'],'#4a2f20':['#17131c','#0d0b12'],'#f4f1ea':['#2a2630','#15121a'],'#d9dbe2':['#17131c','#0d0b12']},extra(){ap('#2f7f79','#174a50');
  const bg=V(0,-.47,1.04);add(nets((x,y,z)=>{const p=loc(x,y,z),s=abs(p[0]);return min(cone(s,p[1],p[2],[.03,-.47,1.03],[.2,-.53,.95],.085,.075),cone(s,p[1],p[2],[.2,-.53,.95],[.34,-.47,.84],.075,.03))},[-.5,14.9,.7],[.55,15.6,1.5],.035),toon('#c9ccd8','#8b8fa3'),.02,'head');
  add(nets((x,y,z)=>min(cone(abs(x),y,z,[.05,13.78,.68],[.4,13.8,.6],.06,.19),ell(x,y,z,[0,13.75,.7],[.1,.1,.1])),[-.7,13.4,.3],[.7,14.2,1],.05),toon('#d8392f','#8c1f2e'),.02,'neck')}});
 empleado('heladera',ELLA,{pelo:'#4a2c22',col:{'#a9692c':['#4a2c22','#2c1a18'],'#d8392f':['#fbf7ee','#b7bcd2'],'#3f66a6':['#fbf7ee','#b7bcd2'],'#b9763a':['#f48fa8','#b4587a'],'#fffaf0':['#fff6e6','#c9b8c9']},extra(){ap('#f48fa8','#b4587a')}})}
{const C=NPC.camarero,H=NPC.heladera,p=cafeAt(...colBarra),q=cafeAt(HEL.x,HEL.z);C.G.position.set(p[0],0,p[1]);H.G.position.set(q[0],0,q[1]);C.G.rotation.y=H.G.rotation.y=CAFE.ry}
// el pelo de la heladera va fijo a la cabeza
function peloFijo(N_){const M=N_.G.matrixWorld.clone().invert().multiply(N_.B.head.matrixWorld).multiply(skel.boneInverses[ix.head]),q=Q().setFromRotationMatrix(M);GP.forEach((R,i)=>R.forEach((p,j)=>{const b=N_.B['h'+i+'_'+j];b.position.copy(p).applyMatrix4(M);b.quaternion.copy(q)}))}

/* ---------- sentarse, comer y beber ---------- */
const boca=()=>{const c=HM.elements;return V(0,-.6,1.0).applyMatrix4(HM).applyMatrix4(skel.boneInverses[ix.head]).applyMatrix4(B.head.matrixWorld)};
const deAqui=(x,y,z)=>V(x,0,z).applyAxisAngle(V(0,1,0),fig.rotation.y).add(fig.position).setY(y),sitioDe=(g,o=_a)=>o.set(g.position.x-sin(g.rotation.y)*2.6,0,g.position.z-cos(g.rotation.y)*2.6);
const PLATO=[.35,1.05],BEBE=[-2.05,.75],REPOSO=[1.75,.1],ABIERTA=[.15,.18,.22,.2],COGE=[.5,.52,.56,.6],PINZA=[.62,.75,.85,.75],ABAJO=V(0,-1,.1);
const tramo=(t,L)=>{let i=0;while(i<L.length-2&&t>L[i+1][0])i++;return L[i][1].clone().lerp(L[i+1][1],ss(L[i][0],L[i+1][0],t))};
// paso directo a un punto, sin buscar camino: para los últimos pasos y para los empleados
function paso(x,z,dt,v=1,Df){const P=fig.position,dx=x-P.x,dz=z-P.z,D=hypot(dx,dz),e=wrap(Math.atan2(dx,dz)-fig.rotation.y);fig.rotation.y=wrap(fig.rotation.y+clamp(e,-(fig.giro||6)*dt,(fig.giro||6)*dt));wm=min(1,wm+dt/.35);const m=ss(0,1,wm);AMP+=((clamp(.8+(Df??D)*.14,.8,min(1.9*v,Df?zancada(P,Math.atan2(dx,dz),spd):9))*(1-.8*ss(.4,1.4,abs(e))))-AMP)*(1-Math.exp(-dt*6));RUN=0;const cy=lerp(.8,.86,AMP/MAXA);spd=2*AMP/.6/cy*m;phase+=dt/cy;const s=min(D,spd*dt);if(D>.01){P.x+=dx/D*s;P.z+=dz/D*s}return D-s}
// lo mismo, en cualquier lugar: busca el camino, espera si hay alguien delante y se arrima hasta m de las piezas. Devuelve si ya ha llegado
function camina(x,z,dt,m=1.3){const P=fig.position,D=hypot(x-P.x,z-P.z),cerca=D<3.4,wp=cerca?[x,z]:toward(P,[x,z],dt);if(D<.06)return true;const a=Math.atan2(wp[0]-P.x,wp[1]-P.z),o=gente().find(o=>{const dx=o.x-P.x,dz=o.z-P.z,d=hypot(dx,dz);return d<5.2&&(dx*sin(a)+dz*cos(a))/d>.45});
 const E=camina.e??=new WeakMap(),e=E.get(fig)||{w:0,q:0};E.set(fig,e);if(o){e.w+=dt;if(e.w<3){para(dt);return false}}else e.w=max(0,e.w-dt*.3);
 const px=P.x,pz=P.z;paso(...wp,dt,1,D);[P.x,P.z]=sinPisar(...fueraDe(P.x,P.z,cerca?m:2.3));{const d=hypot(P.x-px,P.z-pz),x=max(9,spd*1.3)*dt;if(d>x){P.x=px+(P.x-px)*x/d;P.z=pz+(P.z-pz)*x/d}}e.q=hypot(P.x-px,P.z-pz)<dt*.4&&wm>.9?e.q+dt:0;return cerca&&e.q>.4}
const para=dt=>{wm=max(0,wm-dt/.35);spd=0;if(!wm){phase=.3;AMP=.4}},gira=(a,dt,v=5)=>{const e=wrap(a-fig.rotation.y);fig.rotation.y=wrap(fig.rotation.y+clamp(e,-v*dt,v*dt));return abs(e)<v*dt+.01};
const sentada=(e,k=0)=>{const s=fig.scale.x,hy=(SILLA_Y+.05)/s+.88-9,b=sin(PI*clamp(e,0,1));return flat_({...N,h:[0,hy*ss(.12,1,e),-MESA.C*ss(0,.85,e)],s:[.1*e+.42*b,0,0],r:[.03*e+.22*b,0,0],n:[-.25*b-.03*e+k,0,0],...X2('f',[lerp(.95,.78,e),0,lerp(0,-.1,e)]),...X2('o',[0,.18])})};
// pasos laterales: cada pie se queda clavado mientras el otro cruza el aire. lx: hacia qué lado del cuerpo va
function deLado(a,b,t,lx,v=3.4){const L=hypot(b[0]-a[0],b[1]-a[1]),T=max(.4,L/v+.35),u=clamp(t/T,0,1),k=L*u*u*(3-2*u),S=1.7,q=L?k/L:1,w=ss(0,.2,t)*ss(T,T-.2,t);fig.position.set(lerp(a[0],b[0],q),0,lerp(a[1],b[1],q));
 const pie=f=>{const c=((k/S+f)%1+1)%1;return c<.5?[S/4-c*S,0]:[-S/4+(c-.5)*S,.4*sin((c-.5)*T2)]},r=pie(0),l=pie(.5);mixIn(flat_({...N,Rf:[1.0-lx*r[0],r[1],0],Lf:[1.0+lx*l[0],l[1],.05],...X2('o',[0,.2])}),0,w);return t>=T}
// en una butaca o un banco: se coloca delante, se sienta y apoya las manos en las piernas
const LIBRE=new Map();
function sitLibre(t,dt){const s=sit,P=fig.position;greet=0;facing=null;s.t+=dt;const fin=st=>{s.st=st;s.t=0};
 if(fig===LEAD&&(dest||hold||keys.size)&&s.st==='sentado'&&(!hold||performance.now()-t1>250)){s.ir=dest||null;fin('sube')}dest=null;
 if(s.st==='entra'){const D=hypot(P.x-s.p[0],P.z-s.p[1]);if(D>.12&&s.t<3)paso(...s.p,dt,.8);else{para(dt);if(gira(s.yaw,dt)&&!wm)fin('baja')}pose(0,0,t,ss(0,1,wm),phase);return}
 let e=1,w=1;if(s.st==='baja'){e=s.t/.95;w=ss(0,.25,s.t);if(e>=1)fin('sentado')}if(s.st==='sube'){e=1-s.t/.9;w=ss(.9,.65,s.t);if(e<=0){const ir=s.ir,l=s.luego;LIBRE.delete(fig);sit=null;wm=0;if(ir)go(...ir);l?.();pose(0,0,t,0,phase);return}}
 pose(0,0,t,0,phase);e=clamp(e,0,1);calma();mixIn(sentada(e),0,w);fig.updateMatrixWorld(true);const Z=s.st==='sentado'?1:0;s.mz=(s.mz||0)+(Z-(s.mz||0))*(1-Math.exp(-dt*(Z?6:4)));s.hab=(s.hab||0)+((AT.sp?.6:0)-(s.hab||0))*(1-Math.exp(-dt*5));
 if(s.mz>.02)for(const f of['','L']){const x=f?.95:-.95,h=f?0:s.hab;mano(f,deAqui(x,5.75+h*(2.6+.5*sin(t*4)),-1.15+.7*h),ABAJO.clone().lerp(V(.6,.6,-.3),h*1.5),ABIERTA,s.mz)}}
// se sientan los dos en estos sitios; el tercero de la lista vale para el que vaya solo
function sientate(A){const L=[LEAD,MATE].slice(0,duo?2:1).map((f,i)=>({f,p:A[i].p,a:A[i]})),w=llega(L);cada(i=>{const{f,a}=L[i],s={M:{libre:1,cine:a.cine,G:a.G,s:[]},s:1,yaw:a.yaw,p:a.p,st:'va',t:0,f,c:{b:0,p:0}};dest=null;LIBRE.set(f,s);cita={x:a.p[0],z:a.p[1],yaw:a.yaw,espera:w[i],sit:s}})}
const alzaos=luego=>{if(sit&&luego)sit.luego=luego;cada(()=>{if(cita?.sit?.M.libre){LIBRE.delete(fig);cita=null;dest=null}if(sit?.M.libre&&sit.st!=='sube'){sit.t=sit.st==='baja'?max(0,.9-sit.t):sit.st==='entra'?.89:0;sit.st='sube'}})};
function sitStep(t,dt){if(sit.M.libre){sitLibre(t,dt);return}const s=sit,m=s.M,out=s.v;dest&&(fig===LEAD||(dest=null));greet=0;facing=null;s.t+=dt;
 const pt=(d,z=0)=>m.at(m.x+s.s*d,m.z+z),yaw=m.ry-s.s*HALF,quieto=()=>{const p=pt(MESA.D);fig.position.set(p[0],0,p[1]);fig.rotation.y=yaw};
 if(fig===LEAD&&(dest||hold||keys.size)&&['sentado','entra'].includes(s.st)){if(dest){s.ir=dest;dest=null}else if(keys.size)s.ir=null;if(!hold||performance.now()-t1>250)levanta()}
 const fin=(st)=>{s.st=st;s.t=0};let e=1,w=1;
 // entra y sale de lado, de cara a la mesa: entre la mesa y la silla no se cabe de frente
 if(s.st==='entra'){const g=gira(yaw,dt);para(dt);if(g&&!wm&&s.t>.5){s.p0=[fig.position.x,fig.position.z];fin('gira')}}
 if(s.st==='gira'||s.st==='sale'){const va=s.st==='gira',p=pt(MESA.E,va?0:-LADO);s.p0??=pt(MESA.E);if(!va&&s.t<.1&&(s.esp=(s.esp||0)+dt)<4&&gente().some(o=>hypot(o.x-p[0],o.z-p[1])<4.6))s.t=0;fig.rotation.y=yaw;pose(0,0,t,0,phase);if(deLado(s.p0,p,s.t,s.s*(va?1:-1))){s.p0=null;if(va)fin('baja');else{const ir=s.ir,l=s.luego;sit=null;wm=0;if(ir)go(...ir);l?.()}}return}
 if(s.st==='entra'){pose(0,0,t,ss(0,1,wm),phase);return}
 pose(0,0,t,0,phase);
 if(s.st==='baja'){e=s.t/.95;w=ss(0,.25,s.t);if(e>=1)fin('arrima')}
 if(s.st==='arrima'||s.st==='aparta'){let u=ss(0,.55,s.t);if(s.st==='aparta')u=1-u;const p=pt(lerp(MESA.E,MESA.D,u));fig.position.set(p[0],0,p[1]);if(s.t>=.55)fin(s.st==='arrima'?'sentado':'sube')}
 if(s.st==='sube'){e=1-s.t/.9;w=ss(.9,.65,s.t);if(e<=0){fin('sale');wm=0}}
 e=clamp(e,0,1);if(s.st==='sentado')quieto();
 let k=0;const A=s.acc;if(s.st==='sentado'){if(!A)elige(dt);else A.t+=dt}
 const Z=s.st==='sentado'?1:0;s.mz=(s.mz||0)+(Z-(s.mz||0))*(1-Math.exp(-dt*(Z?6:3)));
 const D_=A&&s.st==='sentado'?GESTO[A.k]:null;calma();AT.pa=0;AT.ch=max(0,(AT.ch||0)-dt);
 mixIn(sentada(e,k),0,w);fig.updateMatrixWorld(true);
 const hab=AT.sp?.5:0;s.hab=(s.hab||0)+(hab-(s.hab||0))*(1-Math.exp(-dt*5));
 const H={R:[deAqui(-REPOSO[0]+.5*s.hab,MESA.y+.17+s.hab*(1.5+.5*sin(t*4)),REPOSO[1]+.6*s.hab),ABAJO.clone().lerp(V(.6,.6,-.3),s.hab*1.6),ABIERTA],L:[deAqui(REPOSO[0],MESA.y+.17,REPOSO[1]),ABAJO,ABIERTA]};
 if(D_){D_.f(A.t,H,s,dt);if(A.t>=D_.T){s.acc=null;s.ocio=.3+rnd()*1.1}}
 if(s.bl>0){s.bl=max(0,s.bl-dt*2);for(const f in H)H[f][0].lerp(s.de[f],ss(0,1,s.bl))}s.uh={R:H.R[0].clone(),L:H.L[0].clone()};
 if(s.mz>.02)for(const f of['','L']){const[T,p,c]=H[f||'R'];mano(f,T,p,c,s.mz)}}
// lo que hay delante de cada uno
const agarraVaso=c=>deAqui(BEBE[0],MESA.y+c.vaso.g,BEBE[1]),PLA=(dx,y,dz=0)=>deAqui(PLATO[0]+dx,MESA.y+y,PLATO[1]+dz);
const alza=(M,c,th)=>{const V_=c.vaso,g=V_.g,u=V(0,cos(th),-sin(th)),b=V(0,-sin(th),-cos(th));const o=V(0,0,.04).addScaledVector(u,-(V_.h-g)).addScaledVector(b,-V_.r);return M.add(o.applyAxisAngle(V(0,1,0),fig.rotation.y))};
const puede={beber:c=>c&&c.vaso&&c.vaso.st==='mesa'&&(c.vaso.nivel??1)>.02,morder:c=>c&&c.plato&&c.plato.st==='mesa'&&c.plato.b&&c.b<bocados(c.plato.k).length,picar:c=>c&&c.plato&&c.plato.st==='mesa'&&c.p>0},acabado=c=>!['beber',c?.plato?.b?'morder':'picar'].some(k=>puede[k](c)),raciones=k=>{const C=CARTA[k];return C?CARTA[C.con||k].picar?.num||0:0};
function elige(dt){const s=sit,c=s.c;s.ocio=(s.ocio??1)-dt;const q=SV.st==='sirve'?null:s.quiere;if(q){s.quiere=null;if(puede[q](c)){s.acc={k:q,t:primerPlano(fig,GESTO[q].T+1.2)?-1.4:0};return}}if(s.ocio>0||AT.sp||CH.on&&(CH.who===+(fig!==LEAD)||CH.t>1)||CH.sig||SV.habla||SV.st==='sirve')return;const L=['morder','morder','picar','picar','beber'].filter(k=>puede[k](c)&&(k!==s.ult||k==='picar'));const k=L.length?pick(L):['beber','morder','picar'].find(k=>puede[k](c));if(k){s.ult=k;s.acc={k,t:primerPlano(fig,GESTO[k].T+1.6)?-1.8:0}}else s.ocio=1}

/* ---------- ir a un sitio concreto ---------- */
function citaStep(dt){const c=cita,P=fig.position,D=hypot(P.x-c.x,P.z-c.z);if(fig===LEAD&&(hold||keys.size)){cancela();return}
 if((c.espera-=dt)>0)return;if(busy())stopAct();c.t=(c.t||0)+dt;
 if(D<1.3||c.ahi){dest=null;c.ahi=1;if(facing===null&&abs(wrap(c.yaw-fig.rotation.y))>.3)facing=c.yaw;c.listo=wm<.1&&facing===null;if(c.sit&&(c.listo||wm<.4&&D<1.3)){sit=c.sit;sit.st='entra';sit.t=0;cita=null;held=null}}
 else if(!dest){if(D<3.6&&c.n>1)c.ahi=1;else{c.n=(c.n||0)+1;go(c.x,c.z)}}else{dest[0]=c.x;dest[1]=c.z}}
const cada=f=>{f(0);if(duo)swap(EL,()=>f(1))},di=(g,txt,s)=>dice(g,g===ELLA?HERB:g===hfig?HB:g===NPC.camarero.G?NPC.camarero.B:NPC.heladera.B,txt,s);
function cancela(){cada(()=>{if(cita){if(cita.sit)LIBRE.delete(fig);cita=null;dest=null}});if(SV.st==='van')SV.st='';if(HE_.st)HE_.st='';carta()}
function solo(){swap(EL,()=>{LIBRE.delete(fig);if(sit?.M.libre)fig.position.set(sit.p[0],0,sit.p[1]);else if(sit){const h=sit.M.s[sit.s>0?1:0];h.v=null;if(sit.c)quita(sit.c);SV.d=SV.d.filter(s=>s!==sit);const p=cafeAt(sit.M.x+sit.s*MESA.E,sit.M.z-LADO);fig.position.set(p[0],0,p[1])}sit=cita=held=null})}
// las acrobacias, el baile y la pelea, fuera del local
function fuera_(a){if(sit){if(a==='wave'||a==='beso')return true;levanta(()=>fuera_(a)||hazlo(a));return true}if(!dentro||['wave','beso'].includes(a))return false;const p=[13,-13];di(LEAD,'Mejor fuera, que aquí no hay sitio',2.2);SV.luego={a,p};go(...p);return true}
const hazlo=a=>a==='duelo'?duel():a==='wave'?hello():play(a);
function tocaLocal(x,z){const[a,b]=cafeIn(x,z);if(F)return false;if(b<4&&b>-14&&a>12.5&&a<31.5){pideHelado();return true}const M=MESAS.find(M=>hypot(a-M.x,b-M.z)<4.2);if(M){if(!sit)pideCafe(M);return true}if(!dentro&&!sit&&a>CAFE.x0&&a<CAFE.x1&&b>CAFE.z0&&b<CAFE.z1-1){pideCafe();return true}return false}

/* ---------- el café: sentarse, pedir, servir ---------- */
const SV={st:'',t:0,d:[],habla:0,ped:null},TOMADO=new Set();
const nuevo=()=>({beb:null,com:null}),llega=(L,yaw)=>{const e=L.map(l=>hypot(l.f.position.x-l.p[0],l.f.position.z-l.p[1]));return e.map((d,i)=>L.length>1&&(d>e[1-i]||d===e[1-i]&&i)?max(0,1.7-(d-e[1-i])/9):0)};
function pideCafe(M){if(F||sit||cita)return;if(busy())stopAct();if(SV.st==='recoge')limpia(true);const P=LEAD.position,[a,b]=cafeIn(P.x,P.z);M??=dentro?MESAS.reduce((x,y)=>abs(y.x-a)<abs(x.x-a)?y:x):MESAS[0];SV.M=M;SV.st='van';SV.t=0;SV.d=[];SV.luego=null;HE_.st='';
 const L=[{f:LEAD,s:a<=M.x?-1:1}];if(duo)L.push({f:MATE,s:-L[0].s});for(const l of L)l.p=cafeAt(M.x+l.s*MESA.E,M.z-LADO);const w=llega(L);cada(i=>{const l=L[i],s={M,s:l.s,st:'va',t:0,f:l.f,c:{b:0,p:0}};SV.d.push(s);dest=null;cita={x:l.p[0],z:l.p[1],yaw:CAFE.ry-s.s*HALF,espera:w[i],sit:s}});carta()}
function levanta(luego){if(sit?.M.libre){alzaos(luego);return}if(SV.st==='')return;SV.st='seVan';SV.ped=null;cada(()=>{if(cita){cita=null;dest=null}if(sit&&!['aparta','sube','sale'].includes(sit.st)){sit.quiere=null;if(sit.uh){sit.de=sit.uh;sit.bl=1}sit.acc=null;const c=sit.c;for(const o of[c.vaso,c.plato&&c.plato.b])if(o)o.mano=false;c.pinza=false;calma();AT.sp=0;if(sit.st==='entra'||sit.st==='gira'){sit.p0=[fig.position.x,fig.position.z];sit.st='sale';sit.t=0}else if(sit.st==='baja'){sit.st='sube';sit.t=max(0,.9-sit.t)}else{sit.st='aparta';sit.t=0}}});if(sit&&luego)sit.luego=luego;carta()}
const quita=c=>{for(const k of['vaso','plato'])if(c[k]){S.remove(c[k]);c[k]=null}if(c.fr){S.remove(c.fr);c.fr=null}};
function limpia(ya){for(const s of SV.d)quita(s.c);SV.d=[];if(ya)SV.st=''}
// pone delante lo que sea, sin camarero: vale para cualquier cosa del catálogo
function ponDelante(s,q){quita(s.c);s.c={b:0,p:raciones(q.com),q};for(const[k,o]of[['vaso',q.beb&&vaso(q.beb)],['plato',q.com&&plato(q.com)]])if(o){o.st='mesa';S.add(o);s.c[k]=o}}
// el pedido; sin decir nada en un rato, pide lo de siempre
function encargo(k){if(SV.st!=='pide')return;const p=SV.ped??=nuevo();SV.esp=0;if(k==='listo'){SV.esp=99;return}if(CARTA[k]?.en!=='cafe')return;const q=CARTA[k].beber?'beb':'com';p[q]=p[q]===k?null:k;carta()}
const mayus=t=>t[0].toUpperCase()+t.slice(1),frases=(p,otro)=>[p.com,p.beb].filter(Boolean).map((k,i)=>{const u=CARTA[k].un;return i?'Y '+u:otro?'Para mí, '+u:mayus(u)+', por favor'});
const cb_=document.getElementById('carta'),ideas_=document.getElementById('ideas');   // mientras se pide, los botones de planes dejan sitio
let cartaDe='';
function carta(){let L=[];const c=sit&&sit.c;if(HE_.st==='elige')L=sabores().map(k=>['s:'+k,CARTA[k].n]);
 else if(SV.st==='pide')L=[...deLaCarta('cafe').map(k=>['p:'+k,CARTA[k].corto||CARTA[k].n,SV.ped&&(SV.ped.beb===k||SV.ped.com===k)?'on':'']),['p:listo','Pedir','ok']];
 else if(sit&&['comen','servido'].includes(SV.st)){L=[['beber','Beber'],['morder','Morder'],['picar',c.plato?.lado?CARTA[c.plato.lado].picar.uno:'']].filter(([k])=>puede[k](c)).map(([k,n])=>['g:'+k,n]);L.push(['x:otra','Pedir más','no'],['x:adios','Levantarse','no'])}
 else if(sit&&!sit.M.libre&&!['aparta','sube','sale'].includes(sit.st))L=[['x:adios','Levantarse','no']];
 const h=L.map(([k,n,c=''])=>`<button data-c="${k}" class="${c}">${n}</button>`).join('');if(h===cartaDe&&cb_.hidden===!h)return;cartaDe=h;cb_.innerHTML=h;const o=cb_.hidden;cb_.hidden=!h;ideas_.hidden=!!F||SV.st==='pide'||HE_.st==='elige';if(o!==cb_.hidden||h)size()}
cb_.onclick=e=>{const c=e.target.dataset.c;if(!c)return;const[a,k]=c.split(':');if(a==='p')encargo(k);else if(a==='s')sabor(k);else if(a==='g'&&sit)sit.quiere=k;else if(k==='adios'){levanta();if(sit)sit.ir=cafeAt(CAFE.puerta-3,19)}else if(k==='otra'){SV.st='llama';SV.t=0;di(LEAD,'¡Camarero!',1.6)}carta()};
const enMesa=(s,x,y,z)=>{const v=V(x,0,z).applyAxisAngle(V(0,1,0),s.M.ry-s.s*HALF),p=s.M.at(s.M.x+s.s*MESA.D,s.M.z);return v.add(V(p[0],y,p[1]))};
const bandeja=pieza([[cil(1,1,.12,0,0,0,40).scale(3,1,2.1),'#cbd5de'],[new THREE.TorusGeometry(1,.035,6,44).rotateX(HP).scale(3,2.6,2.1).translate(0,.06,0),'#8b93a8']],{ink:COMI}),libreta=pieza([[caja(.85,1.15,.08,0,0,0),'#fffdf6'],[caja(.9,.2,.12,0,.5,0),'#d8392f']],{ink:COMI});bandeja.visible=libreta.visible=false;S.add(bandeja,libreta);
const DOBLA=flat_({...ST_,h:[0,-.7,-.7],r:[.42,0,0],s:[.55,0,0],n:[-.35,0,0],...X2('f',[1.0,0,0]),Rf:[1.0,0,-.7],Lf:[.95,0,.5]});
// inclinado para servir: el hombro derecho va delante y el izquierdo se queda atrás con la bandeja
const SIRVE=flat_({...ST_,h:[0,-.6,-.6],r:[.36,.4,0],s:[.5,.3,0],n:[-.25,-.55,0],...X2('f',[1.0,0,0]),Rf:[1.0,0,-.7],Lf:[.95,0,.5]});
// y más estirado, para lo que queda al otro lado de la mesa
const ESTIRA=flat_({...ST_,h:[-.15,-.95,.25],r:[.5,.5,0],s:[.62,.4,0],n:[-.4,-.6,0],...X2('f',[1.0,0,0]),Rf:[1.0,0,-.7],Lf:[.95,0,-1.1]});
// la bandeja respecto al camarero: sitio, giro y dónde va cada mano (respecto a la bandeja)
const BAND={barra:[V(0,9.86,3.9),euq(0,0,0),V(2.65,.02,-.95),V(-.8,.5,.1)],dos:[V(0,10.35,3.3),euq(0,0,0),V(2.62,-.02,-.95),V(-.8,.5,.1)],lado:[V(2.95,9.7,1.75),euq(0,HP,0),V(0,-.12,0),V(0,1,.1)],brazo:[V(2.05,9.75,.35),euq(HP,0,HP,'YXZ'),V(.12,-1.75,.1),V(-1,0,0)]};
const hueco=(k,i)=>k==='plato'?V(i?-1.42:1.42,.08,-.18):V(0,.08,i?-1.42:1.2),enBandeja=(k,i)=>hueco(k,i).applyQuaternion(bandeja.quaternion).add(bandeja.position);
const cogeA=(k,o,p)=>k==='vaso'?[p.clone().add(V(0,o.g,0)),V(.85,.05,-.2)]:[p.clone().add(V(-.75,.2,-.95).applyAxisAngle(V(0,1,0),fig.rotation.y)),V(.45,.75,.35)];
const tira=C=>{for(const i of C.items||[])S.remove(i.o);C.items=[]};
const _pv=new THREE.Matrix4(),_fr=new THREE.Frustum(),_sf=new THREE.Sphere(V(0,0,0),13);
function servicio(dt,t){globos(dt);const lej=hypot(LEAD.position.x-CAFE.x,LEAD.position.z-CAFE.z)>95&&!SV.st&&!HE_.st;_pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);_fr.setFromProjectionMatrix(_pv);for(const k in NPC){const P=NPC[k].G.position;_sf.center.set(P.x,9,P.z);NPC[k].G.visible=!lej&&_fr.intersectsSphere(_sf)}
 if(SV.luego&&!cita&&!sit){const{a,p}=SV.luego;if(hypot(LEAD.position.x-p[0],LEAD.position.z-p[1])<4){SV.luego=null;dest=null;hazlo(a)}else if(!dest||hypot(dest[0]-p[0],dest[1]-p[1])>4)SV.luego=null}
 for(const M of MESAS)for(const h of M.s){const s=SV.d.find(s=>s.M===M&&s.s===h.s);let u=MESA.D+MESA.C-.4;if(s&&['entra','gira','baja','aparta','sube'].includes(s.st)||s&&s.st==='sale')u=s.st==='aparta'?lerp(MESA.D,MESA.E,ss(0,.55,s.t))+MESA.C:MESA.E+MESA.C;else if(s&&(s.st==='arrima'||s.st==='sentado'))u=(s.st==='sentado'?MESA.D:lerp(MESA.E,MESA.D,ss(0,.55,s.t)))+MESA.C;
  const rig_=s&&['baja','arrima','sentado','aparta','sube'].includes(s.st);h.u=rig_?u:h.u+(u-h.u)*(1-Math.exp(-dt*7));const p=cafeAt(M.x+h.s*h.u,M.z);h.G.position.set(p[0],0,p[1])}
 if(lej)return;SV.t+=dt;if(SV.st!=='anota')SV.habla=0;const S0=SV.st,sal=s=>{SV.st=s;SV.t=0;carta()};
 if(S0==='van'){if(SV.d.every(s=>s.st==='sentado'))sal('viene')}
 if(S0==='pide'){SV.esp=(SV.esp||0)+dt;if(SV.esp>(SV.ped?4:10)){const p=SV.ped&&(SV.ped.beb||SV.ped.com)?SV.ped:{beb:pick(bebidas()),com:pick(platos())};SV.ped=null;SV.dicen=[];TOMADO.clear();SV.d.forEach((s,i)=>{const q=s.f===LEAD?p:{beb:pick(bebidas()),com:p.com||rnd()<.4?pick(platos()):null};quita(s.c);s.c={b:0,p:raciones(q.com),q};for(const k of[q.beb,q.com,CARTA[q.com]?.con])if(k)TOMADO.add(k);const L=frases(q,s.f!==LEAD).map(t=>[s.f,t]);s.f===LEAD?SV.dicen.unshift(...L):SV.dicen.push(...L)});SV.habla=1;sal('anota')}}
 if(S0==='anota'){if(SV.dicen.length&&!alguien()){di(...SV.dicen.shift(),2.4);SV.t=0}if(SV.t>.8&&!SV.dicen.length&&!alguien()){di(NPC.camarero.G,'¡Marchando!',1.6);sal('vaBarra')}}
 if(S0==='llama'&&SV.t>1)sal('viene');
 if((SV.r=(SV.r||0)+dt)>.25){SV.r=0;carta()}
 if(S0==='seVan'&&!SV.d.some(s=>s.f===LEAD?sit===s:duo&&EL.s.sit===s)){const q=cafeIn(LEAD.position.x,LEAD.position.z);if(!dentro||SV.t>25||hypot(q[0]-SV.M.x,q[1]-SV.M.z)>9)sal(SV.d.some(s=>s.c.vaso||s.c.plato)?'recoge':'')}
 // hablan: quien tenga el bocadillo mueve la boca y los demás le miran
 const quien=DICE.find(d=>d.on&&!d.fin);if(SV.st&&SV.habla||['pide','anota'].includes(SV.st))cada(()=>{AT.sp=quien&&quien.G===fig?1:0;peer=NPC.camarero;AT.m='otro';AT.t=.5});else if(HE_.st&&HE_.st!=='van')cada(()=>{AT.sp=quien&&quien.G===fig?1:0;peer=NPC.heladera;AT.m='otro';AT.t=.5});
 else cada(()=>{const o=fig===ELLA?hfig:ELLA;if(peer&&(peer===NPC.camarero||peer===NPC.heladera)){peer={B:o===ELLA?HERB:HB,fig:o};AT.sp=0}});
 for(const k in NPC){const N_=NPC[k];swap(N_,()=>{lt=t;peer={B:LEAD===ELLA?HERB:HB,fig:LEAD};AT.sp=quien&&quien.G===fig?1:0;if(cerca_()&&AT.m!=='cam'){AT.m='otro';AT.t=.5}k==='camarero'?camarero(dt,t):heladera(dt,t);unclip(ARM,dt)})}
 heladoStep(dt);helados()}
const cerca_=()=>hypot(LEAD.position.x-fig.position.x,LEAD.position.z-fig.position.z)<26;
function camarero(dt,t){const C=NPC.camarero,s=SV.st,va=['viene','sirve','recoge'].includes(s)?1:s==='vaBarra'||s==='vuelve'||s===''||s==='comen'||s==='seVan'||s==='van'?-1:0,M=SV.M||MESAS[0];C.items??=[];
 if(C.st!==s){if(va&&(C.va!==va||C.M!==M)){C.meta=va>0?M.at(M.x,M.z-MESA.R-1.75):cafeAt(...colBarra);C.va=va;C.M=M}C.st=s;C.t=0;C.n=0;C.h0=null;C.ya=0;C.esp_=0;if(!['sirve','recoge','prepara'].includes(s))for(const i of C.items)if(i.o.st==='mano')i.o.st='bandeja';if(s==='viene'){tira(C);C.band=''}
  if(s==='recoge'){C.rec=[];for(const d of SV.d)for(const k of['vaso','plato']){const o=d.c[k];if(o&&o.st==='mesa')C.rec.push({d,k,o})}C.band='dos'}}
 C.t+=dt;AT.ojo=null;fig.giro=C.band&&C.band!=='brazo'?2.4:0;let fin=true;fig.toca=['sirve','recoge'].includes(s)&&C.dob>.05?[M.G]:C.band||s==='prepara'?[BARRA]:null;if(s==='sirve'&&C.meta&&C.t<.55&&C.band!=='brazo'){fin=false;para(dt)}else if(C.meta&&!camina(...C.meta,dt))fin=false;else{C.meta=null;const g=gira(CAFE.ry,dt,fig.giro||5);para(dt);fin=g&&!wm}
 const sal=x=>{SV.st=x;SV.t=0;C.t=0;C.n=0;C.h0=null};let dob=0,ext=0,giro=null,TL=null,TR=null,lib=false,modo=C.band;
 // lleva una cosa de un sitio a otro con la mano derecha: ir a por ella, agarrarla, llevarla en arco, dejarla y soltar
 const lleva_=(it,de,a,T,alto)=>{const{k,o}=it,u=C.t/T,L=(s==='sirve'?a:de).clone().sub(fig.position).applyAxisAngle(V(0,1,0),-fig.rotation.y);if(s!=='prepara')ext=pulso(u,s==='sirve'?.36:.02,s==='sirve'?.75:.3,s==='sirve'?.88:.5,s==='sirve'?1.02:.85)*ss(4.9,5.9,L.z);C.h0??=agarre('').clone();if(u>.36&&o.st!=='mano'&&u<.86){o.st='mano';o.de=de.clone();o.y0=o.rotation.y}
  if(o.st==='mano'){const q=ss(.4,.84,u);o.pos=o.de.clone().lerp(a,q).addScaledVector(haciaDelante(),s==='prepara'?0:1.3*sin(PI*q));o.pos.y+=alto*sin(PI*q);o.q=q}const p=u<.36?de:u<.86?o.pos:a,[g,w]=cogeA(k,o,p),x=u<.32?C.h0.clone().lerp(g,ss(0,.32,u)).add(V(0,.7*sin(PI*ss(0,.32,u)),0)):u>.88?g.add(V(-.35,.3,-.3).applyAxisAngle(V(0,1,0),fig.rotation.y).multiplyScalar(ss(.88,1,u))):g;
  AT.ojo=p.clone();if(o.st==='mano'){o.ga=g;o.w=ss(.36,.46,u)*ss(.86,.76,u)}
  if(u>=.86&&o.st==='mano'){o.st=s==='sirve'?'mesa':'bandeja';o.pos=null;if(s==='recoge'){C.items.push(it);it.d.c[k]=null}}
  TR=[x,w,u>.26&&u<.87?COGE:ABIERTA];return u};
 if(fin){if(s==='viene'){di(fig,SV.ya?'¿Algo más?':'¡Hola! ¿Qué os pongo?',3);SV.ya=1;SV.ped=null;SV.esp=0;sal('pide');say('sonrisa',3)}
  else if(s==='vaBarra'){sal('prepara');C.cola=[];tira(C)}
  else if(s==='prepara'){modo=C.band='barra';if(!C.items.length&&!C.cola.length){let v=0,p=0;for(const d of SV.d){const q=d.c.q;if(q.com){const o=d.c.plato=plato(q.com);C.cola.push({d,k:'plato',o,i:p++})}}for(const d of SV.d){const q=d.c.q;if(q.beb){const o=d.c.vaso=vaso(q.beb);C.cola.push({d,k:'vaso',o,i:v++})}}for(const{o}of C.cola){o.st='bajo';o.visible=false;S.add(o)}}
   const it=C.cola[C.n];if(!it){if(C.t>.5)sal('sirve')}else{dob=.22;const de=deAqui(-1.8,9.0,1.5);it.o.visible=true;if(it.o.st==='bajo')pon(it.o,de,0,fig.rotation.y);if(!C.items.includes(it))C.items.push(it);if(lleva_(it,de,enBandeja(it.k,it.i),.95,1.5)>=1){it.o.st='bandeja';C.n++;C.t=0;C.h0=null}}}
  else if(s==='sirve'){const it=C.items[C.n];if(it){const{d,k,o}=it;dob=1;modo='lado';giro=hueco(k,it.i);if(!C.ya&&C.dob<.93&&(C.esp_+=dt)<1.5){C.t=0;C.h0=null}
     else{C.ya=1;const en=enMesa(d,...(k==='vaso'?[BEBE[0],MESA.y,BEBE[1]]:[PLATO[0],MESA.y,PLATO[1]]));if(lleva_(it,enBandeja(k,it.i),en,1.5,.9)>=1)C.n++,C.t=0,C.h0=null}}
   else{modo=C.band='brazo';if(C.t>.6){C.items=[];di(fig,'¡Que aproveche!',2);say('sonrisa',2);sal('comen');for(const d of SV.d)d.ocio=.6+rnd()}}}
  else if(s==='recoge'){const it=C.rec[C.n];if(it){const{d,k,o}=it;dob=1;modo='lado';if(it.i===undefined)it.i=C.items.filter(q=>q.k===k).length;giro=hueco(k,it.i);if(!C.ya&&C.dob<.9&&(C.esp_+=dt)<1.5){C.t=0;C.h0=null}else if((C.ya=1)&&lleva_(it,o.position.clone(),enBandeja(k,it.i),1.15,.9)>=1){C.n++;C.t=0;C.h0=null}}
   else if(C.t>.7){C.band=C.items.length?'dos':'brazo';limpia();sal('')}}
  else if((s===''||s==='comen'||s==='van'||s==='seVan')&&C.band){if(!C.items.some(i=>i.o.st==='bandeja'&&Object.values(i.d.c).includes(i.o))||s===''){tira(C);C.band=modo=''}}}
 else if(s==='sirve'&&C.band==='barra')modo=C.band='dos';
 if(s==='sirve'&&C.band==='barra'&&C.t>.05)modo=C.band='dos';
 if(s==='pide'||s==='anota'){lib=true;TL=[deAqui(.75,11.5,1.95),V(-.2,.8,-.7),COGE];TR=[deAqui(-.05+.22*sin(t*9)*(s==='anota'),11.85+.1*sin(t*13)*(s==='anota'),2.1),V(.4,-.6,.5),PINZA]}
 pose(0,0,t,ss(0,1,wm),phase);C.dob=(C.dob||0)+(dob-(C.dob||0))*(1-Math.exp(-dt*6));if(C.dob>.01)mixIn(SIRVE,0,C.dob);C.ext=(C.ext||0)+(ext-(C.ext||0))*(1-Math.exp(-dt*12));if(C.ext>.01)mixIn(ESTIRA,0,C.ext);C.mi=(C.mi||0)+((AT.ojo?1:0)-(C.mi||0))*(1-Math.exp(-dt*6));if(C.mi>.01)inclina(.2*C.mi);fig.updateMatrixWorld(true);
 // la bandeja va de una postura a otra sin saltos y las manos la siguen
 bandeja.visible=!!modo;if(modo){const[p,q0,l,w]=BAND[modo],z=C.bz;if(giro)C.gy=-.5-Math.atan2(giro.x,giro.z);const q=modo==='lado'&&C.gy!==undefined?euq(0,C.gy,0):q0;if(!z)C.bz={p:p.clone(),q:q.clone(),l:l.clone(),w:w.clone()};else{const k=1-Math.exp(-dt*6);z.p.lerp(p,k);z.q.slerp(q,k);z.l.lerp(l,k);z.w.lerp(w,k)}
  const Z=C.bz,bob=modo==='barra'?0:(B.hips.position.y-9)*.8*(1-C.dob);bandeja.position.copy(deAqui(Z.p.x,Z.p.y+bob,Z.p.z));bandeja.quaternion.copy(euq(0,fig.rotation.y,0).multiply(Z.q));
  const lm=Z.l.clone().applyQuaternion(modo==='brazo'||modo==='lado'?euq(0,0,0):Z.q);TL=[deAqui(Z.p.x+lm.x,Z.p.y+bob+lm.y,Z.p.z+lm.z),Z.w.clone(),modo==='lado'?[.08,.08,.08,.05]:[.35,.4,.42,.3]];
  if(modo==='dos'&&!TR)TR=[deAqui(Z.p.x-2.62,Z.p.y+bob-.02,Z.p.z-.95),V(.8,.5,.1),[.35,.4,.42,.3]]}else C.bz=null;
 for(const[f,T,k]of[['',TR,'wr'],['L',TL,'wl']]){C[k]=(C[k]||0)+((T?1:0)-(C[k]||0))*(1-Math.exp(-dt*(T?11:7)));if(T){const l=T[0].clone().sub(fig.position).applyAxisAngle(V(0,1,0),-fig.rotation.y);C[k+'T']=[l,T[1],T[2]]}
  if(C[k+'T']&&C[k]>.02){const[l,w,c]=C[k+'T'];mano(f,l.clone().applyAxisAngle(V(0,1,0),fig.rotation.y).add(fig.position),w,c,C[k])}}
 libreta.visible=lib;fig.updateMatrixWorld(true);
 if(lib){libreta.position.copy(agarre('L')).add(V(sin(fig.rotation.y)*.1,.45,cos(fig.rotation.y)*.1));libreta.rotation.set(-.6,fig.rotation.y+PI,0,'YXZ')}}
// coloca cada cosa: en la bandeja, en la mano o en la mesa
const _q=new THREE.Quaternion();function pon(o,p,th=0,yaw=0){o.position.copy(p);o.rotation.set(-th,yaw,0,'YXZ')}
function cosas(dt){caenMigas(dt);const C=NPC.camarero,yb=C.G.rotation.y;(C.items||[]).concat(C.rec&&SV.st==='recoge'?C.rec:[]).forEach(({d,k,o,i})=>{const ym=d.M.ry-d.s*HALF;if(o.st==='bandeja'){pon(o,enBandeja(k,i),0,o.yb??=yb);o.rotation.y=o.yb=yb}else if(o.st==='mano'&&o.pos){if(o.ga&&o.w>0){const e=swap(C,()=>agarre('')).sub(o.ga);e.y=max(e.y,0);o.pos.addScaledVector(e,o.w)}   // va donde vaya la mano, aunque algo la desvíe
  pon(o,o.pos,0,o.y0+wrap((SV.st==='sirve'?ym:yb)-o.y0)*(o.q||0))}});
 cada(()=>{fig.updateMatrixWorld(true);const y=fig.rotation.y;if(sit&&!sit.M.libre){const c=sit.c,yw=sit.M.ry-sit.s*HALF;if(c.vaso&&c.vaso.st==='mesa'){const v=c.vaso;if(v.mano){const u=V(0,cos(v.th),-sin(v.th)).applyAxisAngle(V(0,1,0),y);pon(v,agarre('').addScaledVector(u,-v.g),v.th,y)}else pon(v,enMesa(sit,BEBE[0],MESA.y,BEBE[1]),0,yw);if(v.liq)nivela(v,v.mano?v.th:0)}
   if(c.plato&&c.plato.st==='mesa'){pon(c.plato,enMesa(sit,PLATO[0],MESA.y,PLATO[1]),0,yw);c.plato.updateMatrixWorld(true);const b=c.plato.b;if(!b);else if(b.mano&&b.P){b.position.copy(c.plato.worldToLocal(b.P.clone()));b.quaternion.copy(c.plato.quaternion).invert().multiply(b.Q)}else{b.position.set(b.x0,.18,0);b.quaternion.identity()}}
   if(c.pinza){c.fr??=(()=>{const P=CARTA[c.plato.lado].picar,g=ficha(P);g.L=P.L;S.add(g);return g})();c.fr.visible=true;c.fr.scale.y=c.pL/c.fr.L;c.fr.quaternion.setFromUnitVectors(V(0,1,0),c.pd);c.fr.position.copy(agarre('')).addScaledVector(c.pd,c.pL/2-.12)}else if(c.fr)c.fr.visible=false}
  if(AT.baja?.G){const b=AT.baja;pon(b.G,agarre('').addScaledVector(V(0,cos(b.th),-sin(b.th)).applyAxisAngle(V(0,1,0),y),-b.g),b.th,y)}if(held){const h=held.th||0;pon(held.G,agarre('').addScaledVector(V(0,cos(h),-sin(h)).applyAxisAngle(V(0,1,0),y),-(held.g||0)),h,y)}})}

/* ---------- la heladería ---------- */
const HE_={st:'',t:0,q:[],i:0};
function pideHelado(){if(F||cita)return;if(sit){levanta(()=>pideHelado());return}if(busy())stopAct();SV.luego=null;HE_.st='van';HE_.t=0;const P=LEAD.position,k=1,L=[{f:LEAD,p:cafeAt(HEL.cola[k],HEL.zc)}];if(duo)L.push({f:MATE,p:cafeAt(HEL.cola[1-k],HEL.zc)});const w=llega(L);cada(i=>{dest=null;cita={x:L[i].p[0],z:L[i].p[1],yaw:CAFE.ry+PI,espera:w[i]}});HE_.q=L;carta()}
function sabor(k){if(HE_.st!=='elige'||CARTA[k]?.en!=='helado')return;const L=HE_.q;L[0].s=k;if(L[1])L[1].s=pick(sabores().filter(q=>q!==k));di(LEAD,'¡'+CARTA[k].un+'!',1.8);HE_.st='hace';HE_.t=-1.4;HE_.i=0;carta()}
function heladoStep(dt){if(!HE_.st)return;HE_.t+=dt;if(HE_.st==='van'){let ok=1;cada(()=>{ok&&=cita&&cita.listo});if(ok){HE_.st='elige';HE_.t=0;di(NPC.heladera.G,'¡Hola! ¿De qué sabor?',2.6);carta()}}
 else if(HE_.st==='elige'){if(HE_.t>11)sabor(pick(sabores()))}
 else if(HE_.st==='fin'&&HE_.t>.9){HE_.st='';cada(()=>{cita=null;facing=open_to(fig.rotation.y+PI)});carta()}}
function heladera(dt,t){fig.toca=[PUESTO];const N_=NPC.heladera,q=HE_.st==='hace'?HE_.q[HE_.i]:null;let TR=null,TL=null,yaw=CAFE.ry,dob=0;const u=HE_.t;
 if(q&&u>0){const bola=CARTA[q.s].tarrina,k=bola?sabores().indexOf(q.s):3,cub=(()=>{const p=cafeAt(14.8+k*2,-1.3);return V(p[0],10.9,p[1])})(),c=cafeAt(...cafeIn(q.p[0],q.p[1]).map((v,i)=>i?-.4:lerp(HEL.x,v,.62))),da=V(c[0],11.9,c[1]);
  const x=cafeAt(u<2.5?clamp(14.8+k*2+1.4,16.5,21):HEL.x,HEL.z),D=hypot(x[0]-fig.position.x,x[1]-fig.position.z);
  if(!N_.cono){N_.cono=cono(q.s);S.add(N_.cono);if(bola)N_.cono.pon(7);else N_.cono.visible=false}
  if(D>.1&&u<3.9){paso(x[0],x[1],dt,1);if(u>.9&&u<1.2||u>3.6)HE_.t-=dt}else{para(dt);const p=q.p;gira(u>2.5?Math.atan2(p[0]-fig.position.x,p[1]-fig.position.z):CAFE.ry,dt)}
  TL=[deAqui(1.0,11.3,1.6),V(-.9,.1,-.3),COGE];if(u>1&&u<2.5){dob=.35;TR=[cub.clone().add(V(0,.25+.35*sin(t*8),0)),V(.2,-1,.2),COGE];if(u>1.7&&!q.a){q.a=1;N_.cono.visible=true;if(bola)N_.cono.pon(4)}if(u>2.3&&q.a<2){q.a=2;if(bola)N_.cono.pon(0)}}
  if(u>3.9){const w=ss(3.9,4.6,u);TL[0].lerp(da,w);dob=.5*w}
  if(u>4.9){let ok=0;const f=()=>{if(fig===q.f){held={s:q.s,n:0,t:-1.2,G:N_.cono,th:0,de:da};say('risa',1.6);ok=1}};N_.toma=()=>{cada(f)};}
 }else para(dt);
 if(!q&&!wm)gira(yaw,dt);
 pose(0,0,t,ss(0,1,wm),phase);N_.dob=(N_.dob||0)+(dob-(N_.dob||0))*(1-Math.exp(-dt*7));if(N_.dob>.01)mixIn(DOBLA,0,N_.dob);
 for(const[f,T,k]of[['',TR,'wr'],['L',TL,'wl']]){N_[k]=(N_[k]||0)+((T?1:0)-(N_[k]||0))*(1-Math.exp(-dt*7));if(T)N_[k+'T']=T;if(N_[k+'T']&&N_[k]>.02)mano(f,...N_[k+'T'],N_[k])}
 fig.updateMatrixWorld(true);if(N_.cono)pon(N_.cono,agarre('L'),0,fig.rotation.y)}
function helados(){const N_=NPC.heladera;if(N_.toma){const f=N_.toma;N_.toma=null;f();N_.cono=null;HE_.i++;HE_.t=0;if(HE_.i>=HE_.q.length){HE_.st='fin';di(N_.G,'¡A disfrutarlos!',2)}}if(F&&F.st!=='fuera')cada(()=>{if(held){S.remove(held.G);held=null}})}
