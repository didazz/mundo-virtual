/* ---------- dos personajes, un motor ----------
 Todo lo que es propio de cada uno (huesos, postura, destino, gesto, mirada…) se cambia de golpe con swap(); el resto del código no distingue a quién mueve. */
const save=()=>({B,fig,FX,act,act0spd,nextA,dest,facing,spd,wm,phase,RUN,AMP,look,lean,t0,greet,last,stuck,bestD,wanderT,way,hold,keys,mark,dyn,peer,SWAY,HUR,ARM,FAT,F,AT,FC_,FT,faceSel,mood,moodT,exNow,hm,jm,nom,sil,bl,blink,sit,held,cita,walk:opt.walk});
const loadC=o=>{({B,fig,FX,act,act0spd,nextA,dest,facing,spd,wm,phase,RUN,AMP,look,lean,t0,greet,last,stuck,bestD,wanderT,way,hold,keys,mark,dyn,peer,SWAY,HUR,ARM,FAT,F,AT,FC_,FT,faceSel,mood,moodT,exNow,hm,jm,nom,sil,bl,blink,sit,held,cita}=o);opt.walk=o.walk};
const swap=(C,f)=>{const o=save();loadC(C.s);try{return f()}finally{C.s=save();loadC(o)}};
let duo=true;const EL={side:1,ref:0,talk:6,hi:0,cheer:0,watch:0,spot:null,s:null};peer={B:HB,fig:hfig};
queueMicrotask(()=>{jm.ti=0;EL.s={...save(),B:HB,fig:hfig,FX:HFX,act:null,nextA:null,dest:null,facing:null,wanderT:1e9,hold:null,keys:new Set(),mark:new THREE.Group(),dyn:[],peer:{B,fig},SWAY:.4,HUR:1,ARM:{},FAT:.08,F:null,AT:{...AT,m:'otro',t:2},FC_:{cur:{...FACE0},shown:null,T:null,last:0},FT:hFT,faceSel:'auto',mood:'normal',moodT:0,hm:hmH,jm:hjm,nom:'Él',sil:'él',blink:3.3,t0:-99,last:0,walk:true}});
let LEAD=fig,MATE=hfig;
// cambia de personaje: se intercambian los papeles (destino, dedo, teclado…); el cuerpo, la cara y el gesto siguen siendo de cada uno
const ROLE=['dest','facing','nextA','hold','keys','mark','dyn','way','F','HUR','greet','stuck','bestD','wanderT','walk'];
function lleva(){if(F||!duo)return;cartaDe='';const me=save(),he=EL.s;me.dest=he.dest=me.facing=he.facing=me.hold=me.nextA=he.nextA=null;for(const k of ROLE)[me[k],he[k]]=[he[k],me[k]];me.faceSel=he.faceSel='auto';mark.visible=false;
 loadC(he);EL.s=me;[LEAD,MATE]=[MATE,LEAD];EL.walk=0;EL.spot=null;wanderT=0;t0=null;last=0;HUR=1;say('sonrisa',2);AT.m='cam';AT.t=2.5;CI.sh=null;ATK.jab.D=null;light();who_()}
function who_(){const b=document.getElementById('who');b.textContent=EL.s?'Llevar a '+EL.s.sil:'Llevar a él';b.hidden=!duo;document.getElementById('nom').textContent=nom;tb.querySelectorAll('button').forEach((q,k)=>q.setAttribute('aria-pressed',k===jm.ti));fb.querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q.dataset.e===faceSel))}
function setDuo(v){duo=MATE.visible=v;if(!v&&EL.s)solo();who_();if(v&&MATE.position.distanceTo(fig.position)>40){const a=camYaw()+1.9,[x,z]=free(fig.position.x+sin(a)*9,fig.position.z+cos(a)*9);MATE.position.set(x,0,z)}}
// qué hace él según lo que esté haciendo ella
function elStep(dt,t){const P=LEAD.position,yaw=LEAD.rotation.y,her={spd,AMP,RUN,go:!!dest||hold||keys.size>0||opt.walk&&wm>.3,act:busy()?act.name:'',ct:act?act.t:0,greet:last>.5},f=F&&F.st!=='fuera'?F:null,rp=rfig.position,cy=camYaw();
 swap(EL,()=>{const Q_=fig.position,dx=P.x-Q_.x,dz=P.z-Q_.z,d=hypot(dx,dz),face=Math.atan2(dx,dz);wanderT=1e9;HUR+=((f?1:1+.6*ss(8.5,15,d))-HUR)*min(1,dt*2);   // si se queda atrás, aprieta el paso
  dyn=[{x:P.x,z:P.z,r:EL.fr=min(f?6:3.7,(EL.fr||3.7)+dt*4)}];if(f)dyn.push({x:rp.x,z:rp.z,r:EL.fr});if(sit||cita){if(cita&&dentro)dyn=[];move_(t+.7,dt);unclip(ARM,dt);return}
  if(EL.hi){EL.hi=0;if(!busy()&&!dest){facing=cy_(fig);greet=1}say('sonrisa',2.5);AT.m='cam';AT.t=3}
  if(f){// mira la pelea desde un lado, al fondo del plano; si acaba delante de la cámara, cambia de sitio
   const cy=CI.on&&CI.cat==='pelea'&&CI.sh?CI.base:camYaw();EL.re=(EL.re||0)+dt;if(EL.spot&&!EL.go&&EL.re>2.5&&abs(wrap(cy-Math.atan2(EL.spot[0]-P.x,EL.spot[1]-P.z)))<1.1){EL.spot=null;EL.re=0}
   const mx=(P.x+rp.x)/2,mz=(P.z+rp.z)/2;if(busy()&&act.C.loop)stopAct();
   if(!EL.spot||hypot(EL.spot[0]-mx,EL.spot[1]-mz)<15||hypot(EL.spot[0]-mx,EL.spot[1]-mz)>38){// sitio despejado, sin cruzar por en medio de la pelea ni plantarse ante la cámara
    let b=1e9;for(let i=-7;i<=7;i++){const a=cy+PI+i*.36,x=mx+sin(a)*21,z=mz+cos(a)*21,[p,q]=free(x,z,2.4),ux=p-Q_.x,uz=q-Q_.z,t=clamp(((mx-Q_.x)*ux+(mz-Q_.z)*uz)/(ux*ux+uz*uz+.01),0,1),near=hypot(Q_.x+ux*t-mx,Q_.z+uz*t-mz),c=hypot(p-x,q-z)*2+max(0,abs(i)-1.5)*1.1+(abs(i)>5?25:0)+hypot(ux,uz)*.12+(t>.02?max(0,13-near)*2.5:0);if(c<b){b=c;EL.spot=[p,q]}}dest=null;EL.go=1}
   if(EL.go&&!busy()){if(!dest)go(...EL.spot);if(hypot(Q_.x-EL.spot[0],Q_.z-EL.spot[1])<3){EL.go=0;dest=null}}
   const a=Math.atan2(mx-Q_.x,mz-Q_.z);if(!dest&&!busy()&&abs(wrap(a-fig.rotation.y))>.35)facing=a;AT.m='otro';AT.t=1;
   const h=f.her,L=f.log.length;if(f.st==='ko'){if(EL.cheer!==f){EL.cheer=f;if(f.rob.hp<=0){say('risa',3);if(!dest)play('anima')}else say('triste',3)}}
   else if(L!==EL.n){EL.n=L;const e=f.log[L-1];if(e&&e.m==='golpe')e.q==='ella'?say(rnd()<.5?'sonrisa':'risa',.9):say('dolor',.7);if(e&&e.q==='ella'&&e.m==='golpe'&&rnd()<.12&&!dest&&!busy())play('anima')}
   else if(moodT<=0)say('sorpresa',.4)}
  else{EL.spot=null;
   if(her.act==='baile'){// baila con ella, al mismo compás
    if(act&&act.name==='baile'&&act.out===null){if(abs(act.t-her.ct)>.02)act.t+=clamp(her.ct-act.t,-dt*.5,dt*.5)}
    else if(d>9.9&&d<13&&!dest&&!busy()){fig.rotation.y=wrap(fig.rotation.y);play('baile');act.t=her.ct;act.turn=wrap(yaw-fig.rotation.y)}
    else if(!busy())near_(P,cy,10.6,d)}
   else{if(busy()&&act.name==='baile')stopAct();
    if(her.act&&!['charla','encoge','anima','beso'].includes(her.act)){// acrobacias: se aparta y mira
     EL.watch=1;if(!busy()&&d<13&&!dest){const a=face+PI;let b=1e9,g=null;for(let i=-3;i<=3;i++){const x=P.x+sin(a+i*.4)*15,z=P.z+cos(a+i*.4)*15,[p,q]=free(x,z),c=hypot(p-x,q-z)+abs(i)*.6;if(c<b){b=c;g=[p,q]}}go(...g)}
     if(moodT<=0)say('sorpresa',.6)}
    else{if(EL.watch){EL.watch=0;say('risa',1.8);if(!dest&&!busy()&&rnd()<.6)play('anima')}
     if(her.go&&her.spd>.5){// camina a su lado; adelanta el destino justo lo que necesita para llevar su mismo paso
      if(!EL.walk){EL.walk=1;const s=wrap(cy-yaw);EL.side=abs(s)>.35&&abs(s)<2.8?(s>0?-1:1):(cos(yaw)*-dx-sin(yaw)*-dz>0?1:-1)}
      if(busy())stopAct();const lead=her.RUN>.25?22+9*her.RUN:max(1.5,(her.AMP-.9)/.11),ux=sin(yaw),uz=cos(yaw),x=P.x+uz*EL.side*7.4-ux*1.2,z=P.z-ux*EL.side*7.4-uz*1.2;let g=[x+ux*lead,z+uz*lead];const e=(x-Q_.x)*ux+(z-Q_.z)*uz;if(d>26)g=[x,z];else if(e<-7)g=[Q_.x+ux*.8,Q_.z+uz*.8];go(...g)}
     else{if(EL.walk){EL.walk=0;dest=null}near_(P,cy,8.6,d);
      if(her.greet&&!EL.gr&&!busy()&&!dest&&rnd()<.5)greet=1;EL.gr=her.greet;}}}}
  move_(t+.7,dt);unclip(ARM,dt)});}
document.getElementById('who').onclick=lleva;
const cy_=f=>Math.atan2(cam.position.x-f.position.x,cam.position.z-f.position.z);
// se coloca junto a ella, de medio lado: mirándola pero abierto a la cámara
function near_(P,cy,D,d){if(EL.quieto)return;const Q_=fig.position;EL.nt=max(0,(EL.nt||0)-1/60);if(D>9)EL.nt=min(EL.nt,2.5);else if(dest&&dest.T>3.5&&d>5&&d<13){dest=null;EL.nt=12}if(!dest&&(!EL.nt||d<4.9)&&(d>D+(D>9?2:4.5)||d<D-(D>9?.7:2.2))&&!busy()){const c0=Math.atan2(Q_.x-P.x,Q_.z-P.z);let b=1e9,g=null;for(let i=0;i<12;i++){const a=i/12*2*PI,x=P.x+sin(a)*D,z=P.z+cos(a)*D,[p,q]=free(x,z),c=hypot(p-x,q-z)*3+max(0,D-1-hypot(p-P.x,q-P.z))*5+abs(wrap(a-c0))*1.6+2.2*abs(cos(a-cy));if(c<b){b=c;g=[p,q]}}const z=EL.np;EL.nt=z&&hypot(z[0]-Q_.x,z[1]-Q_.z)<1.5?12:2.5;EL.np=[Q_.x,Q_.z];go(...g)}
 if(!dest&&!busy()&&facing===null){const a=Math.atan2(P.x-Q_.x,P.z-Q_.z);if(abs(wrap(a-fig.rotation.y))>1.25)facing=open_to(a)}}   // se gira cuando la pierde de vista, no cada vez que se mueve la cámara
function heads(dt,t){headStep(dt,t);ponLengua();if(duo){flexes();swap(EL,()=>{headStep(dt,t+.7);ponLengua();flexes()})}for(const k in NPC)if(NPC[k].G.visible)swap(NPC[k],()=>{headStep(dt,t+2);flexes();if(k==='heladera')peloFijo(NPC[k])})}
const hello=()=>{if(busy()||F||sit)return;if(!dest)facing=camYaw();greet=1};


/* ---------- conversación ----------
 Por turnos y con frases de verdad (TEMAS, en 20b-voz): quien habla mueve la boca, gesticula y a ratos aparta la mirada; quien escucha le mira, asiente y reacciona. Vale para cualquier pareja. */
const CH={on:0,who:0,w:3,t:0,d:0,n:0};
const open_to=a=>a+clamp(wrap(cy_(fig)-a),-.55,.55);   // de cara al otro, algo abierto a la cámara
const quiet=()=>CH.an?!sit&&!busy()&&!hold&&!keys.size&&faceSel==='auto':!dest&&wm<.05&&!hold&&!keys.size&&faceSel==='auto'&&(!busy()||act.name==='charla'||act.name==='encoge')&&!cita&&(!sit||sit.st==='sentado')&&!SV.habla&&SV.st!=='pide'&&SV.st!=='anota';
const bolsa={};function tema(k){let L=bolsa[k];if(!L?.length)L=bolsa[k]=TEMAS[k].map((_,i)=>[rnd(),i]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);if(!/mesa|cafe/.test(k))return TEMAS[k][L.pop()];const i=L.findIndex(i=>cuadra(TEMAS[k][i]));return TEMAS[k][i<0?(bolsa[k]=null,TEMAS[k].findIndex(cuadra)):L.splice(i,1)[0]]}
// si al hablar de la comida nombran algo, tiene que ser algo que hayan tomado
const cuadra=T=>{const s=plano(T.join(' '));return Object.keys(CARTA).every(k=>CARTA[k].en==='helado'||TOMADO.has(k)||!new RegExp(CARTA[k].re).test(s))};   // no repite hasta agotarlos
function chat(dt){let ok=(!still||CH.sig||CH.on)&&!F&&LEAD.position.distanceTo(MATE.position)<(CH.an?24:13)&&quiet();if(ok)swap(EL,()=>{ok=quiet()});
 const each=f=>{f(0,MATE.position);swap(EL,()=>f(1,LEAD.position))};
 if(!ok&&CH.on&&CH.fz&&!F&&VIDA.plan&&(CH.q+=dt)<7){each(i=>{AT.sp=suenaYa(fig)?1:0});return}   // la charla de un plan espera a que se coloquen
 if(!ok){if(CH.on)each(()=>{AT.sp=0});if(CH.on||!CH.sig){CH.on=0;CH.w=max(CH.w,2.5)}return}CH.q=0;
 if(!CH.on){if((CH.w-=dt)>0||alguien()||!CH.sig&&VIDA.plan&&!cada_(()=>held))return;let L=CH.sig;CH.sig=null;CH.fz=!!L;if(!L){const k=deQue();if(!k)return;L=GUION.toma(k)||tema(k)}CH.on=1;CH.L=L;CH.n=0;CH.p=.4;CH.t=0}
 if(!alguien()){if((CH.p-=dt)<=0){const sg=CH.L[CH.n],m=sg&&((renglon(sg).q==='E')===(LEAD===ELLA)?AT:EL.s.AT);if(m&&(m.co>0||m.bo>.05||m.ch>.5)){CH.p=.12;return}   // con la boca llena no se habla
   const l=CH.L[CH.n++];if(!l){each(()=>{AT.sp=0});CH.on=0;CH.an=false;CH.w=7+rnd()*8;return}
   const{q,txt,re,ca,ge}=renglon(l);CH.ca=ca;CH.ge=ge;CH.who=(q==='E')===(LEAD===ELLA)?0:1;CH.t=0;CH.g=0;CH.p=.25+rnd()*.4;CH.nd=.7+rnd();CH.lk=.9+rnd()*1.2;CH.re=re;di(CH.who?MATE:LEAD,txt);CH.d=DICE[DICE.length-1].v.dur}}
 else CH.t+=dt;
 each((i,O)=>{const P=fig.position,a=Math.atan2(O.x-P.x,O.z-P.z),talks=!!suenaYa(fig);AT.m='otro';AT.t=.6;AT.sp=talks?1:0;
  if(CI.on&&!sit&&!CH.an&&facing===null&&!busy()&&abs(wrap(a-fig.rotation.y))>.8)facing=open_to(a);
  if(CH.who===i){if(talks&&!CH.g){CH.g=1;if(CH.ca)say(CH.ca,CH.d+.6);if((CH.d>1.4||CH.ge)&&!busy()&&!sit&&!held&&!dest&&wm<.05&&(facing===null||CH.ge))play(CH.ge||(rnd()<.75?'charla':'encoge'))}if(talks&&CH.t>CH.lk&&CH.t<CH.lk+.7){AT.m='lado';AT.y=(i?-1:1)*.5;AT.p=.1}}
  else{if(CH.t>CH.nd&&CH.t<CH.nd+dt*1.5)AT.nod=0;if(CH.re&&CH.t>CH.d-.35){say(CH.re,1.8);CH.re=null}}})}
