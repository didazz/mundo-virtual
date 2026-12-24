/* ---------- combate ----------
 Cada intercambio une un ataque y una reacción en el mismo reloj; la distancia sale de medir hasta dónde llega cada golpe, así el puño toca de verdad. */
let F=null;const wrapG=(x,z,o={})=>({...mv(G,x,z),...o});
const LIE={h:[0,-7.6,0],r:[-1.55,0,0],s:[0,0,0],n:[.1,0,.12],Ra:[.95,-.05,.1,.8,-.02,-.45],La:[.95,-.05,-.1,.8,-.02,.5],...X2('p',[0,1,0]),...X2('c',rlx),...X2('k',[0]),Rq:[.12,.18,0,.2,.6],Lq:[.55,.2,.1,1.15,.5],g:[1]};
const corta=([t,o])=>{const q={...o};if(q.h)q.h=[q.h[0],q.h[1],q.h[2]*.4];for(const k of['Rf','Lf'])if(q[k]&&t>1)q[k]=[q[k][0],q[k][1],q[k][2]-7.8];return[t,q]};
const FC=Object.fromEntries(Object.entries({
 jab,cross,hook,upper,front,round:round_,volad:volad().keys.slice(0,-1).map(corta).map(([t,o])=>t===.74?[t,{...o,h:[0,3,3.2],r:[-.2,-.25,0],Rq:[1.5,.02,0,.06,-.1]}]:t===.88?[t,{h:[0,2.7,3.9]}]:t===.55?[t,{...o,h:[0,2.4,2.1]}]:[t,o]),
 carga:[guard(0),[.3,{h:[-.1,-1.0,-.5],r:[.08,-.75,0],Ra:[.6,-.55,-.6,-.1,.5,.85],n:[-.1,.65,0]}],[.5,{}]],
 golpeAlto:[guard(0),[.09,{h:[0,-.5,-.8],r:[-.22,-.2,.1],s:[-.25,.3,.1],n:[-.55,.5,.2],Ra:[.7,-.4,.5,.2,.5,.8],La:[.7,-.4,.5,.2,.5,.8]}],[.2,{}],guard(.5)],
 golpeCuerpo:[guard(0),[.1,{h:[0,-1.1,-1.1],r:[.35,-.3,0],s:[.6,0,0],n:[-.35,.3,0],Ra:[.4,-.85,.4,-.6,.1,.75],La:[.4,-.85,.4,-.6,.1,.75]}],[.3,{}],guard(.62)],
 tambaleo:[guard(0),[.12,{h:[0,-.5,-1.6],r:[-.35,-.4,.2],s:[-.3,.5,.15],n:[-.6,.6,.25],Ra:[.9,.1,.3,.6,.5,.5],La:[.9,-.1,.4,.6,.5,.5],Rf:[1.05,.4,-2.2]}],[.3,{h:[.3,-1,-2.6],Rf:[1.05,0,-3.6],Lf:[.75,.4,-.2]}],[.48,{h:[-.2,-1.3,-3],r:[.15,-.4,-.1],s:[.35,0,0],n:[0,.3,0],Lf:[.75,0,-1.65]}],[.85,mv(G,0,-3)]],
 bloqueo:[guard(0),[.09,{h:[0,-.95,-.35],r:[.12,-.2,0],s:[.3,0,0],n:[.1,.15,0],Ra:[.05,-.45,.85,-.12,.98,.12],La:[.05,-.45,.85,-.12,.98,.12]}],[.28,{h:[0,-1,-.6]}],guard(.5)],
 finta:[guard(0),[.17,{h:[-1.2,-1.1,-.3],r:[.12,-.35,.3],s:[.1,0,.12],n:[-.1,.3,-.2]}],[.36,{}],guard(.62)],
 agacha:[guard(0),[.17,{h:[-.3,-4.0,-2.3],r:[.36,-.4,.05],s:[.42,0,0],n:[-.3,.3,0]}],[.4,{}],guard(.7)],
 caida:[guard(0),[.14,{h:[0,.2,-1.6],r:[-.55,-.2,0],s:[-.2,0,0],n:[-.4,.2,0],Ra:[.75,.2,.65,.4,.4,.8],La:[.75,.2,.65,.4,.4,.8],...X2('k',[0]),...X2('q',[.6,.18,0,.7,.4])}],[.42,{...LIE,h:[0,-5.2,-5],r:[-1.35,0,0],n:[.35,0,0],...X2('q',[.7,.2,0,.6,.5])}],[.56,{h:[0,-7,-6]}],[.68,{h:[0,-7,-6.5],...X2('q',[.9,.2,0,.7,.4]),r:[-1.6,0,0]}],[.95,{...LIE,h:[0,-7.6,-6.8]}]],
 suelo:[[0,LIE],[1,LIE]],
 arriba:[[0,LIE],[.45,{h:[0,-6.6,.2],r:[-.45,0,0],s:[.6,0,0],n:[.2,0,0],...X2('a',[.55,-.75,-.4,.1,-.95,-.1]),...X2('q',[1.75,.15,0,2.1,.1])}],[.72,{h:[0,-6.2,.6],r:[-.05,0,0],s:[.7,0,0],...X2('k',[1]),...X2('f',[1.05,0,2.1]),...X2('o',[0,.3])}],[1.0,{h:[0,-4.8,1.7],r:[.45,0,0],n:[-.4,0,0],g:[0],...X2('a',[.4,-.6,.7,-.05,-.2,1])}],[1.5,mv(G,0,2)]],
 gana:[guard(0),[.25,{h:[0,-1.2,0]}],[.6,{...N,Ra:[.45,.9,.15,-.05,1,.05],Rp:[0,0,1],Rc:fist,La:[.75,-.6,.1,-.75,-.45,.3],n:[-.12,0,.08]}],[.85,{h:[0,-.7,0]}],[1.1,{h:[0,0,0]}],[1.35,{h:[0,-.7,0]}],[1.6,{h:[0,0,0]}],[2.6,{}]],
 aire:[[0,{...G,h:[0,.4,0],...X2('k',[0]),...X2('q',[.7,.2,0,1,.5]),...X2('a',[.85,.5,.2,.6,.8,.1])}],[1,{}]],
 aterriza:[[0,{...G,h:[0,-1,0],...X2('a',[.85,.4,.3,.6,.7,.3])}],[.12,{h:[0,-4.2,0],r:[.5,-.3,0],s:[.4,0,0],n:[-.4,.2,0],...X2('a',[.8,-.5,.3,.3,-.5,.8])}],[.35,{}],guard(.8)]
}).map(([k,v])=>[k,comp({W:1,base:G,keys:v})]));
const ATK={jab:{n:'Jab',tc:.12,b:'handL',d:7,tx:'¡PAF!'},cross:{n:'Directo',tc:.16,b:'hand',d:11,tx:'¡POW!'},hook:{n:'Gancho',tc:.23,b:'handL',d:13,tx:'¡BAM!'},upper:{n:'Uppercut',tc:.29,b:'hand',d:16,tx:'¡ZAS!'},front:{n:'Patada',tc:.33,b:'footR',d:15,tx:'¡PUM!'},round:{n:'Giratoria',tc:.42,b:'footR',d:21,tx:'¡CRASH!',big:1},volad:{n:'Voladora',tc:.78,b:'footR',d:28,tx:'¡KIAA!',fall:1}};
const withA=(A,f)=>{const b=B,g=fig;B=A.B;fig=A.fig;try{return f()}finally{B=b;fig=g}};
const tip_=b=>{const f=b.endsWith('L')&&b[0]==='h',k=b.at(-1),p=b[0]==='h'?hp(0,1.0):V(LG[k][2].x,.45,LG[k][2].z).addScaledVector(fw(LG[k][3]),.8);if(f)p.x*=-1;return p.applyMatrix4(skel.boneInverses[ix[b]]).applyMatrix4(B[b].matrixWorld)};
// zonas donde se recibe: [hueso, centro, radio]
const ZN=[['head',V(.04,15.75,.05),1.05],['chest',V(0,12.7,0),1.15],['spine',V(0,10.8,0),.85],['hips',V(.1,8.9,0),1.0]];
const gapTo=(p,D)=>withA(D,()=>{fig.updateMatrixWorld(true);let m=1e9,w='';for(const[b,c,r]of ZN){const d=c.clone().applyMatrix4(skel.boneInverses[ix[b]]).applyMatrix4(B[b].matrixWorld).distanceTo(p)-r;if(d<m){m=d;w=b}}return[m,w]});
// alcance de cada golpe: se coloca al robot en guardia y se acerca hasta que el golpe toca
function measure(){const D={B:RB,fig:rfig},p0=rfig.position.clone(),r0=rfig.rotation.y,out={};for(const k in ATK){const A=ATK[k];const p=withA(D,()=>{fig.position.set(0,0,0);fig.rotation.y=0;fig.scale.setScalar(1);solve(sample(FC[k],A.tc),1);fig.updateMatrixWorld(true);return tip_(A.b)});
  A.psi=-Math.atan2(p.x,p.z);const L=hypot(p.x,p.z),q=V(0,p.y,L);withA(D,()=>{solve(sample(FC.jab,0),1);fig.rotation.y=PI});let d=0,bg=9;for(let u=L+2.6;u>2.6;u-=.05){rfig.position.set(0,0,u);const g=gapTo(q,D)[0];if(g<bg){bg=g;d=u}if(g<-.12)break}if(k==='round'||k==='volad')d-=.35;A.D=d;rfig.position.set(0,0,d);A.y=p.y;A.hi=gapTo(q,D)[1]==='head';out[k]=[+d.toFixed(1),+bg.toFixed(2),+p.y.toFixed(1),gapTo(q,D)[1]]}
 rfig.position.set(0,0,0);rfig.rotation.y=0;withA(D,()=>{solve(sample(FC.jab,0),1);fig.updateMatrixWorld(true)});C0=RB.chest.matrixWorld.elements[14];
 rfig.position.copy(p0);rfig.rotation.y=r0;return out}
const setC=(A,k,fd=.12)=>{if(A.P&&A.C&&A.fig.position.y===0)rebase(A,A.P);if(A.C&&ATK[A.k])fd=max(fd,.14);A.rate=1;A.from=A.P;A.C=FC[k];A.k=k;A.ct=0;A.fd=fd};
const idle=A=>!A.C;
// guardia viva: rebota y da pasitos (el pie de apoyo se queda en el sitio)
function guardP(A,t){const b=abs(sin(t*4.4+A.o)),v=hypot(A.vx,A.vz),m=min(1,v/2.2),S=.75,o={...G,h:[.05+.08*sin(t*2.2+A.o),-.62-.16*b*(1-m),.06*sin(t*2.2+A.o)],Rf:[...G.Rf],Lf:[...G.Lf]};
 if(m>.01)for(const[k,u,sg]of[['Rf',A.ph%1,-1],['Lf',(A.ph+.5)%1,1]]){const s=u<.5?S-4*S*u:-S+4*S*(u-.5),q=s*m/max(v,.01);o[k][0]+=sg*A.vx*q;o[k][2]+=A.vz*q;if(u>=.5)o[k][1]+=.4*sin((u-.5)*T2)*m}return flat_(o)}
function advA(A,dt,t){let P;if(A.C){A.ct+=dt*(A.rate||1);if(ATK[A.k]&&A.ct>=ATK[A.k].tc)A.rate=1;P=sample(A.C,min(A.ct,A.C.dur));if(A.ct>=A.C.dur&&A.k!=='suelo'){rebase(A,P);A.C=null;A.P=P;A.from=P;A.ct=0;A.fd=.15;if(A.k==='caida')setC(A,'suelo',.01)}}else{A.ct+=dt;P=guardP(A,t)}
 if(A.from&&A.ct<A.fd){const w=ss(0,A.fd,A.ct),a=A.from;P=P.map((v,i)=>lerp(a[i],v,w))}A.P=P;withA(A,()=>{if(A.mix<1){A.mix=min(1,A.mix+dt/.3);mixIn(P,1,ss(0,1,A.mix),A.q0,A.h0)}else solve(P,1);impulse(A,dt)})}
function rebase(A,P){const o=OFF,x=P[o.h],z=P[o.h+2],y=A.fig.rotation.y,q=A.fig.scale.x,[a,b]=free(A.fig.position.x+(cos(y)*x+sin(y)*z)*q,A.fig.position.z+(cos(y)*z-sin(y)*x)*q);A.fig.position.x=a;A.fig.position.z=b;P[o.h]=P[o.h+2]=0;P[o.Rf]+=x;P[o.Lf]-=x;P[o.Rf+2]-=z;P[o.Lf+2]-=z;const n=Math.round(P[o.r+1]/T2)*T2;P[o.r+1]-=n;P[o.Ro+1]+=n;P[o.Lo+1]-=n}
const pick=a=>a[Math.floor(rnd()*a.length)];
function duel(amigo=false){if(F){if(F.st!=='fuera')endDuel();return}if(!ATK.jab.D)measure();
 // dirección con más sitio, a ser posible de lado a la cámara
 const P=fig.position,cy=camYaw();let best=-1e9,yaw=0;for(let i=0;i<16;i++){const a=cy+PI/2+i*PI/8;let c=12;for(let s=-8;s<=18;s+=2){const x=P.x+sin(a)*s,z=P.z+cos(a)*s;for(const o of obst())c=min(c,hypot(x-o.x,z-o.z)-o.r-2);c=min(c,planta(x,z,c+2.6)-2.6,BOUND-hypot(x,z))}const v=min(c,4)*2-2.2*abs(cos(a-cy));if(v>best){best=v;yaw=a}}
 if(amigo)yaw=Math.atan2(MATE.position.x-P.x,MATE.position.z-P.z);
 if(opt.walk)toggle('walk',false);dest=null;hold=null;facing=null;greet=0;nextA=null;spd=0;wm=0;RUN=0;mark.visible=false;
 const mk=(b,f,o)=>({B:b,fig:f,hp:100,P:null,from:null,C:null,k:'',ct:9,fd:.1,o,vx:0,vz:0,ph:0,mix:1,wait:0}),her=mk(B,fig,0),rob=amigo?mk(EL.s.B,MATE,1.7):mk(RB,rfig,1.7);her.mix=0;her.fat=FAT;her.q0=ALL.map(k=>B[k].quaternion.clone());her.h0=B.hips.position.clone();act=null;
 if(amigo)swap(EL,()=>{rob.mix=0;rob.fat=FAT;rob.q0=ALL.map(k=>B[k].quaternion.clone());rob.h0=B.hips.position.clone();act=null;dest=null;facing=null;nextA=null;spd=0;wm=0;greet=0});
 else{rfig.visible=true;rfig.scale.setScalar(1);const[x,z]=free(P.x+sin(yaw)*9,P.z+cos(yaw)*9);rfig.position.set(x,42,z);rfig.rotation.y=yaw+PI;setC(rob,'aire',0)}
 F={amigo,her,rob,st:'entra',t:0,vy:0,get x(){return her.x||rob.x},q:null,man_:0,racha:0,ht:.5,rt:1.3,log:[]};const mid=yaw;const th=[mid+PI/2,mid-PI/2].sort((a,b)=>abs(wrap(a-cy))-abs(wrap(b-cy)))[0];ctl.autoRotate=false;fightUI(true);goal={t:th,p:1.33,d:55*fit()*1.12,y:7.5};if(still){apply(goal);goal=null}}
function endDuel(){const h=F.her;if(h.C&&(h.k==='suelo'||h.k==='caida')){F.st='ko';F.t=9;F.her.x=F.rob.x=null;F.q=null;return}act={name:'',C:{W:1},t:0,w:0,out:0,from:null,fp:null,ev:0,P:h.P};if(F.amigo){const P_=F.rob.P;swap(EL,()=>{act={name:'',C:{W:1},t:0,w:0,out:0,from:null,fp:null,ev:0,P:P_};t0=null})}else withA(F.rob,()=>sfx('chest','¡PUF!'));F.st='fuera';F.t=0;stars.forEach(s=>s.visible=false);glow.color.set('#ffe14d');fightUI(false);t0=null;wanderT=1e9;goal={t:camYaw(),p:1.31,d:55*fit(),y:7.5}}
