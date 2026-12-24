/* ---------- atención y gesto: hacia dónde mira y qué cara pone ---------- */
let FC_={cur:{...FACE0},shown:null,T:null,last:0},FT=[mkFace(704,832),mkFace(1408,1664)],faceSel='auto',mood='normal',moodT=0,exNow='';
let AT={m:'cam',t:0,y:0,p:0,r:0,Y:0,P:0,R:0,w:1,oy:0,op:0,gx:0,gy:0,nod:9,wk:-1};
const FLIPS=new Set(['voltereta','mortal','atras','rueda','pino','pirueta','voladora','giratoria','lucha','punos','patada','salto']);
const say=(e,s)=>{mood=e;moodT=s};
function gesture(){ // expresión según lo que esté pasando
 if(F&&F.st!=='fuera'){const h=F.her;if(h.C&&(h.k==='suelo'||h.k==='caida'))return h.hp<=0||h.k==='suelo'?'ko':'dolor';if(h.k==='gana'&&h.C)return h.ct>.5?'risa':'sonrisa';if(h.C&&(h.k.startsWith('golpe')||h.k==='tambaleo'))return h.ct<.45?'dolor':'enfado';if(h.C&&ATK[h.k])return h.ct<ATK[h.k].tc+.16?'esfuerzo':'reto';if(h.k==='arriba'&&h.C)return'dolor';if(F.rob.x&&!F.rob.x.go)return'sorpresa';return F.st==='entra'?'sorpresa':h.hp<35?'enfado':'reto'}
 if(faceSel!=='auto')return faceSel;
 if(act&&act.out===null){const n=act.name,t=act.t;if(n==='baile')return['sonrisa','risa','guino','sonrisa'][Math.floor(t/2.2)%4];if(n==='pirueta')return'normal';if(n==='beso')return t<.25?'sonrisa':t<1.3?'beso':t<2?'guino':'sonrisa';if(n==='lucha'||n==='punos'||n==='patada'||n==='giratoria'||n==='voladora')return act.C.dur-t<.9?'sonrisa':'esfuerzo';return act.C.dur-t<.55?'sonrisa':t<.3?'reto':'esfuerzo'}
 if(moodT>0)return mood;if(last>.35)return'sonrisa';return RUN>.4?'esfuerzo2':'normal'}
EXP.beso={o:.5,w:.5,q:.1,b:.25,s:.1,m:.1,c:-1.25};EXP.esfuerzo2={a:.25,s:.35,m:.35,c:-.2};
let bl=1,blink=2.5;
function headStep(dt,t){const fight=F&&F.st!=='fuera',A=AT;if(moodT>0)moodT-=dt;
 fig.updateMatrixWorld(true);const cw=B.chest.matrixWorld,hp_=V(0,0,0).setFromMatrixPosition(B.head.matrixWorld);hp_.y+=1.2;
 // ángulos del objetivo vistos desde el pecho
 const to=(p,m)=>{const d=p.clone().sub(hp_).transformDirection(m.clone().invert());return[Math.atan2(d.x,d.z),Math.asin(clamp(d.y,-1,1))]};
 const flat=new THREE.Matrix4().extractRotation(cw),pq=peer&&peer.fig.visible&&peer.fig.position.distanceTo(fig.position)<40?V(0,0,0).setFromMatrixPosition(peer.B.head.matrixWorld).add(V(0,1.2,0)):null;if(A.m==='otro'&&!pq)A.m='cam';let eye=MIRA&&sit&&!AT.sp&&A.m!=='otro'?MIRA:A.m==='otro'&&faceSel==='auto'?pq:cam.position;const c=to(eye,flat),seen=abs(c[0])<1.75;
 if(!still&&!fight){A.t-=dt;if(A.t<0){const r=rnd(),walk=wm>.3;const oj=abs(pq?to(pq,flat)[0]:9)<1.7?(fig===LEAD?.36:.6):0;A.m=r<oj?'otro':r<oj+(1-oj)*(walk?.4:.66)?'cam':r<.94?'lado':'abajo';A.t=A.m==='cam'||A.m==='otro'?2.2+rnd()*3.4:.9+rnd()*1.5;A.y=(rnd()-.5)*(walk?1.1:1.7);A.p=(rnd()-.4)*.35;A.r=(rnd()-.5)*(A.m==='cam'?.34:.2);if((A.m==='cam'||A.m==='otro')&&rnd()<.3)A.nod=0;
   if(faceSel==='auto'&&moodT<=0&&!act){const q=rnd();if(A.m==='cam'&&seen||A.m==='otro'){if(q<.6)say(pick(['sonrisa','sonrisa','sonrisa','guino','risa']),1.3+rnd()*1.6)}else if(A.m==='lado'&&q<.35)say(pick(['pensar','sorpresa','pensar']),1.1+rnd())}}}
 // al mover la cámara, te mira
 if(fingers.size>0&&!hold&&A.m!=='cam'){A.m='cam';A.t=2.5}
 if(act?.name==='beso'){A.m='cam';A.t=1.5}
 const m=faceSel==='pensar'?'lado':faceSel==='triste'?'abajo':faceSel!=='auto'?'cam':A.m;
 let ty,tp;if((m==='cam'||m==='otro')&&seen){ty=clamp(c[0],-1.15,1.15);tp=clamp(c[1],-.5,.45)}else if(m==='abajo'){ty=A.y*.4;tp=-.42}else{ty=faceSel==='pensar'?.45:A.y;tp=faceSel==='pensar'?.22:A.p}
 const wt=fight?0:A.co?.05:act&&act.out===null?(act.name==='beso'?1:act.name==='baile'?.55:FLIPS.has(act.name)?0:.7):1;A.w+=(wt-A.w)*(1-Math.exp(-dt*9));
 // muelle suave: el cuello acompaña y la cabeza llega
 const k=1-Math.exp(-dt*5.5);A.Y+=(ty*.86-A.Y)*k;A.P+=(tp*.8-A.P)*k;A.R+=(A.r*(faceSel==='auto'||faceSel==='sonrisa'?1:.8)-A.R)*(1-Math.exp(-dt*3.2));
 A.nod+=dt;const nd=A.ch>0&&!A.co?.022*sin(t*8.5)*min(1,A.ch):A.nod<.9&&!still?.1*sin(A.nod/.9*T2*1.5)*(1-A.nod/.9):0;
 if(A.w>.01){const q=(u)=>euq(-(A.P+nd)*u*A.w,A.Y*u*A.w,(A.R+A.Y*-.06)*u*A.w,'YXZ');B.neck.quaternion.premultiply(q(.38));B.head.quaternion.premultiply(q(.62));B.neck.updateMatrixWorld(true)}
 // los ojos llegan antes que la cabeza y corrigen lo que falte
 exNow=gesture();A.wk=exNow==='guino'?(A.wk<0?0:A.wk+dt):-1;const wu=A.wk<0?9:A.wk%3.2-.12,wink=wu<0?1:wu<.06?1-wu/.06:wu<.14?0:min(1,(wu-.14)/.08),E=exNow==='guino'?{...EXP.guino,w:1,q:.12+.2*(1-wink),k:.45*(1-wink)}:EXP[exNow]||{},hm_=new THREE.Matrix4().extractRotation(B.head.matrixWorld),T_=fight?to(V(0,0,0).setFromMatrixPosition(F.rob.B.head.matrixWorld).add(V(0,1,0)),hm_):(m==='cam'||m==='otro')&&seen?to(eye,hm_):[ty-A.Y,tp-A.P];
 if(A.ojo){const q=to(A.ojo,hm_);T_[0]=q[0];T_[1]=q[1]}let gx=clamp(T_[0]*1.9,-1,1),gy=clamp(T_[1]*1.7,-1,1);if(E.gy!==undefined)gy=E.gy;if(abs(gx-A.gx)>.14||abs(gy-A.gy)>.2){A.gx=gx;A.gy=gy}
 if(!still){if(t>blink+.16)blink=t+1.6+Math.random()*3.6;bl=t>blink?abs((t-blink)/.08-1):1;bl=min(bl,1)}
 const f=FC_.cur,kk_=1-Math.exp(-dt*(fight?26:15));for(const n of FK){const g=n==='gx'?A.gx:n==='gy'?A.gy:E[n]??FACE0[n];f[n]+=(g-f[n])*(n==='gx'||n==='gy'?1-Math.exp(-dt*32):kk_)}f.x=E.x?1:0;
 // se repinta solo cuando cambia; de lejos, en un lienzo cuatro veces menor
 const near=cam.position.distanceTo(hp_)<34,T=FT[near?1:0],P={...f};const L_=labios(fig);if(L_){const w=L_[4];P.m=lerp(P.m,L_[0],w);P.c=lerp(P.c,P.c*.3+L_[1],w);P.t=w>.5?L_[2]:P.t;P.l=L_[3]*w;P.s=lerp(P.s,P.s*.7,w);P.d*=1-.6*w}if(A.bo>.02){P.m=lerp(P.m,A.bm||1.15,A.bo);P.s*=1-.6*A.bo;P.c=lerp(P.c,-.3,A.bo);P.t=0;P.d*=1-A.bo}else if(A.le>.02){P.m=lerp(P.m,.72,A.le);P.c=lerp(P.c,-.15,A.le);P.t=0;P.s=lerp(P.s,.35,A.le)}else if(A.ch>0&&!(L_&&L_[4]>.2)){const w=min(1,A.ch*1.6),z=t*8.5;P.m=lerp(P.m,.1*max(0,sin(z)),w);P.c=lerp(P.c,-.4+.2*sin(z*.5),w);P.s=lerp(P.s,.35,w);P.j=w*cos(z*.5);P.u=w*(.4*sin(z)-.3);P.h=(A.lado||1)*min(1,A.ch*.7)*(.75+.25*sin(z));P.d=0;P.t=0}if(A.pa>.02){P.o*=1-.55*A.pa;P.w*=1-.55*A.pa;P.q=max(P.q,.25*A.pa)}if(wink<1)P.w=min(P.w,wink);A.ow=wink;if(bl<1){P.o=min(P.o,P.o*bl);P.w=min(P.w,P.w*bl)}for(const n of FK)P[n]=Math.round(P[n]*40)/40;
 const key=FK.map(n=>P[n]).join();if((key!==FC_.key||T!==FC_.T)&&(t-FC_.last>.03||t<FC_.last)){drawFace(T,P);FC_.key=key;FC_.T=T;FC_.last=t;FC_.n=(FC_.n||0)+1;hm.uniforms.map.value=T.t}}
const FACES=[['auto','Automática'],['sonrisa','Sonreír'],['risa','Reír'],['guino','Guiño'],['sorpresa','Sorpresa'],['pensar','Pensar'],['enfado','Enfado'],['triste','Triste']];
const fb=document.getElementById('faces');fb.innerHTML=FACES.map(([k,n])=>`<button data-e="${k}" aria-pressed="${k==='auto'}">${n}</button>`).join('');
fb.onclick=e=>{const k=e.target.dataset.e;if(!k)return;faceSel=k;moodT=0;AT.r=(rnd()-.5)*.3;fb.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.e===k))};

