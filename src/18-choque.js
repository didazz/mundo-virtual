/* ---------- cuerpos sólidos en la pelea ----------
 Cada luchador es un juego de cápsulas colgadas de sus huesos. Si se solapan, se separan: el que golpea empuja y el que recibe se mueve.
 k = velocidad de empuje [x,z] · im = muelle que dobla el tronco hacia donde va el golpe [cabeceo, guiñada, alabeo] y sus velocidades */
const LCAP=[...['','L'].map(f=>{const m=v=>f?V(-v.x,v.y,v.z):v;return['fore'+f,m(vv(ER)),m(hp(0,.5)),.28,'b']}),...['R','L'].map(k=>['shin'+k,vv(LG[k][1]),V(LG[k][2].x,.55,LG[k][2].z),.42,'p']),...['R','L'].map(k=>['foot'+k,V(LG[k][2].x,.5,LG[k][2].z-.1),V(LG[k][2].x,.5,LG[k][2].z).addScaledVector(fw(LG[k][3]),.72),.36,'p'])];
let XC=null;   // cápsulas del rival, para que los brazos tampoco lo atraviesen
const capsOf=A=>withA(A,()=>{fig.updateMatrixWorld(true);return[...CAPS.filter((c,i)=>i!==2||fig===ELLA),...LCAP].map(([n,a,b,r,q])=>{const m=wm_(n);return{a:a.clone().applyMatrix4(m),b:b.clone().applyMatrix4(m),r:r*fig.scale.x+(A.fat||0),q:q||'t',n}})});
// puntos más cercanos entre dos segmentos: devuelve el vector del primero al segundo
const _d1=V(0,0,0),_d2=V(0,0,0),_rr=V(0,0,0),segV=(A,B_,o)=>{_d1.copy(A.b).sub(A.a);_d2.copy(B_.b).sub(B_.a);_rr.copy(A.a).sub(B_.a);const a=_d1.lengthSq()+1e-6,e=_d2.lengthSq()+1e-6,f=_d2.dot(_rr),c=_d1.dot(_rr),b=_d1.dot(_d2),D=a*e-b*b;let s=D>1e-6?clamp((b*f-c*e)/D,0,1):0,t=(b*s+f)/e;if(t<0){t=0;s=clamp(-c/a,0,1)}else if(t>1){t=1;s=clamp((b-c)/a,0,1)}return o.copy(B_.a).addScaledVector(_d2,t).sub(A.a).addScaledVector(_d1,-s)};
const _sv=V(0,0,0);
// empuje horizontal mínimo para que Q deje de solaparse con P; arms: si cuentan los brazos de cada uno
function overlap(P,Q_,ux,uz,ap,aq){let best=0,bx=0,bz=0,w='';for(const p of P){if(p.q==='b'&&!ap)continue;for(const q of Q_){if(q.q==='b'&&!aq||p.q==='b'&&q.q==='b')continue;segV(p,q,_sv);const R=p.r+q.r;if(_sv.lengthSq()>=R*R)continue;let hx=_sv.x+ux*.35,hz=_sv.z+uz*.35;const l=hypot(hx,hz)||.01;hx/=l;hz/=l;
  const al=_sv.x*hx+_sv.z*hz,c=_sv.lengthSq()-R*R,m=-al+sqrt(max(0,al*al-c));if(m>best){best=m;bx=hx;bz=hz;w=p.n+'>'+q.n}}}return[best,bx,bz,w]}
const shift=(L,x,z)=>{for(const c of L){c.a.x+=x;c.b.x+=x;c.a.z+=z;c.b.z+=z}};
const moveF=(A,L,x,z)=>{const p=A.fig.position,[a,b]=free(p.x+x,p.z+z,2.2),dx=a-p.x,dz=b-p.z;p.x=a;p.z=b;shift(L,dx,dz);return[x-dx,z-dz]};
function clash(dt){const{her,rob}=F;if(F.st!=='pelea'&&F.st!=='ko')return;const CP=new Map([[her,capsOf(her)],[rob,capsOf(rob)]]),hits=A=>A.C&&ATK[A.k]&&A.x&&A.x.go;let left=max(.12,dt*70);F.pen=0;
 for(let it=0;it<6&&left>.001;it++){const x=rob.fig.position.x-her.fig.position.x,z=rob.fig.position.z-her.fig.position.z,l=hypot(x,z)||.01,[m,nx,nz]=overlap(CP.get(her),CP.get(rob),x/l,z/l,hits(her),hits(rob));if(m<.02)break;const s=min(m+.01,left);left-=s;
  // quien ataca no cede; quien está en el suelo tampoco; si nadie ataca, mitad y mitad
  const lie=A=>A.C&&(A.k==='suelo'||A.k==='arriba');let w=hits(her)&&!hits(rob)?0:hits(rob)&&!hits(her)?1:.5;if(lie(rob))w=1;else if(lie(her))w=0;
  const[rx,rz]=moveF(rob,CP.get(rob),nx*s*(1-w),nz*s*(1-w));moveF(her,CP.get(her),-nx*s*w-rx,-nz*s*w-rz)}
 F.caps=CP}
// golpe recibido: sale despedido en la dirección del golpe y el tronco se dobla hacia ese lado
function shove(A,D,a,k,soft){const x=D.fig.position.x-A.fig.position.x,z=D.fig.position.z-A.fig.position.z,l=hypot(x,z)||.01,side=k==='hook'?1:k==='round'?-1:0,q=(4+a.d*.95)*(soft?.45:1),ux=x/l,uz=z/l,c=side*.45;   // gancho y circular empujan también de lado
 D.k_=[(ux+uz*c)*q,(uz-ux*c)*q];const y=D.fig.rotation.y,lx=(ux+uz*c)*cos(y)-(uz-ux*c)*sin(y),lz=(ux+uz*c)*sin(y)+(uz-ux*c)*cos(y),g=(soft?2.2:4.6)*(.6+a.d/18);const I=D.im??=[0,0,0,0,0,0];I[3]+=lz*g*(a.hi?1.1:-.35);I[4]+=(side||.35*(k==='jab'?-1:1))*g*.8;I[5]-=lx*g}
function impulse(A,dt){const K_=A.k_;if(K_){const h=hypot(...K_);if(h<.15)A.k_=null;else{const p=A.fig.position;if(!p.y)[p.x,p.z]=free(p.x+K_[0]*dt,p.z+K_[1]*dt,2.2);const e=Math.exp(-dt*5.5);K_[0]*=e;K_[1]*=e}}
 const I=A.im;if(!I)return;for(let i=0;i<3;i++){I[i+3]+=(-I[i]*150-I[i+3]*15)*dt;I[i]=clamp(I[i]+I[i+3]*dt,-.5,.5)}
 if(abs(I[0])+abs(I[1])+abs(I[2])>.002){const q=euq(I[0]*.5,I[1]*.5,I[2]*.5);A.B.spine.quaternion.premultiply(q);A.B.chest.quaternion.premultiply(q);A.B.head.quaternion.premultiply(euq(-I[0]*.5,I[1]*.4,-I[2]*.5))}}
// superficie que pega (puño o empeine) y su distancia a la piel del otro
const LEG=k=>ATK[k].b[0]==='f';
const knob=(A,b)=>withA(A,()=>{fig.updateMatrixWorld(true);const h=b[0]==='h',L=LG[b.at(-1)],p=h?hp(0,.6):V(L[2].x,.5,L[2].z);if(h&&b.endsWith('L'))p.x*=-1;const q=h?p.clone():p.clone().addScaledVector(fw(L[3]),.72),m=wm_(b);return[{a:p.applyMatrix4(m),b:q.applyMatrix4(m)},(h?A.B===RB?.68:.42:.36)*fig.scale.x]});
const gapC=(p,r,C)=>{let m=1e9;for(const c of C)m=min(m,segV(p,c,_sv).length()-c.r-r);return m};
const other=A=>A===F.her?F.rob:F.her;
// lo que le falta por avanzar para que, en el instante del golpe, el puño o el pie queden justo en la piel del otro
function reach(X){const{A,D,k,a}=X;if(X.mode&&X.mode!=='bloqueo')return dist(A,D)-a.D;   // si el otro esquiva, el golpe va adonde estaba
 const C=capsOf(D).filter(c=>c.q==='t'||c.q==='b'&&X.mode),x=D.fig.position.x-A.fig.position.x,z=D.fig.position.z-A.fig.position.z,l=hypot(x,z)||.01,ux=x/l,uz=z/l;
 const[p,r]=withA(A,()=>{const y=fig.rotation.y;fig.rotation.y=Math.atan2(x,z)+a.psi;solve(sample(A.C,a.tc),1);const o=knob(A,a.b);fig.rotation.y=y;return o});
 shift([p],-ux*7,-uz*7);let s=-7,b=1e9,bs=0;for(let i=0;i<40&&s<11;i++){const g=gapC(p,r,C);if(g<b){b=g;bs=s}if(g<.03)break;const q=max(.06,g*.9);shift([p],ux*q,uz*q);s+=q}
 return b<1.2?bs+.1:dist(A,D)-a.D}
const REST=8.4;let LV=1;   // nivel del robot: sube con cada victoria
const warn_=()=>.54-.03*min(LV,7);
let C0=0;   // apunta al pecho real del otro, que se mueve al encajar golpes, no al punto donde pisa
const dist=(A,D)=>{const a=A.fig.position,b=D.fig.position,x=b.x-a.x,z=b.z-a.z,l=hypot(x,z)||.01,e=D.B.chest.matrixWorld.elements;return((e[12]-a.x)*x+(e[14]-a.z)*z)/l+C0};
function launch(X){const{A,D,k,a}=X;X.go=1;setC(A,k,.06);A.rate=a.tc/max(a.tc,abs(dist(A,D)-a.D)/24)}
function strike(A,k){A.wait=0;const X=A.x={A,D:other(A),k,a:ATK[k],t:0,done:0,mode:null,warn:A===F.rob?warn_():0,arm:0};A.v=0;if(X.warn){setC(A,'carga',.1);glow.color.set('#ff3b2f')}else launch(X);return X}
// ¿puede soltar otro golpe ya? En guardia, o encadenando en cuanto el anterior ha tocado
const free_=A=>idle(A)||A.k.startsWith('golpe')&&A.ct>.24||A.k==='tambaleo'&&A.ct>.5||(A.k==='aterriza'||A.k==='bloqueo'||A.k==='finta'||A.k==='agacha')&&A.ct>.36||ATK[A.k]&&A.ct>(A.k==='round'?.8:A.k==='volad'?1.2:ATK[A.k].tc+.13);
const down=A=>A.C&&(A.k==='suelo'||A.k==='caida'||A.k==='arriba'&&A.ct<1.2),dodging=A=>A.C&&(A.k==='finta'||A.k==='agacha'||A.k==='bloqueo')&&A.ct>.04&&A.ct<.5;
const dodgeFor=k=>k==='round'||k==='hook'?'agacha':k==='jab'||k==='cross'?'finta':'bloqueo';
function hitNow(X){const{A,D,a,k}=X;let m=dodging(D)?D.k==='bloqueo'?'bloqueo':X.mode||(X.k==='round'||X.k==='hook'||X.k==='jab'||X.k==='cross'?D.k:'bloqueo'):null;const p=withA(A,()=>{fig.updateMatrixWorld(true);return tip_(a.b)}),[g,w]=gapTo(p,D);const gc=gapC(...knob(A,a.b),capsOf(D).filter(c=>c.q!=='p'));if((m==='finta'||m==='agacha')&&gc<.12)m=null;   // si a la vista toca, es golpe
 const miss=D.hp<=0||down(D)||!m&&gc>.75;F.log.push({q:A===F.her?'ella':'robot',k,m:miss?'aire':m||'golpe',dn:down(D)?D.k:'',o:D.x?D.x.k:D.k,y:+wrap(A.fig.rotation.y-Math.atan2(D.fig.position.x-A.fig.position.x,D.fig.position.z-A.fig.position.z)-a.psi).toFixed(2),e:+(dist(A,D)-a.D).toFixed(2),g:+g.toFixed(2),c:+gc.toFixed(2),w});
 if(miss){withA(A,()=>sfx(a.b,'¡FIU!'));return}
 if(m){F.racha=0;if(D===F.rob)F.rt=min(F.rt,.05)}
 if(m==='finta'||m==='agacha'){withA(A,()=>sfx(a.b,'¡FIU!'));return}
 withA(A,()=>sfx(a.b,m?'¡CLAC!':a.tx));D.hp=max(0,D.hp-a.d*(F.man_?D===F.her?1.05+.1*min(LV,7):.62-.02*min(LV,7):D===F.her?1:1.25)*(m?.2:1));bars();F.stop=still?0:.07;shove(A,D,a,k,!!m);
 if(D===F.rob&&!m){F.racha++;if(F.racha>=2)F.rt=min(F.rt,.12)}
 if(D.hp<=0||a.fall&&!m){D.x=null;glow.color.set('#ffe14d');setC(D,'caida',.05);D.rate=1.35;return}
 if(D===F.her&&F.man_&&rnd()<.12+.05*min(LV,7))F.rt=min(F.rt,.18);   // a veces encadena
 if(D.x&&!D.x.done){if(D.x.arm)return;D.x=null;glow.color.set('#ffe14d')}   // le corta el ataque, salvo que cargue con coraza
 if(m)return;setC(D,a.big?'tambaleo':a.hi?'golpeAlto':'golpeCuerpo',.05)}
function duelStep(dt,t){const{her,rob}=F;F.t+=dt;if(F.stop>0){F.stop-=dt;dt=0}
 if(F.st==='fuera')return;
 if(F.st==='entra'){if(F.amigo){if(F.t>.7){F.st='pelea';F.t=0}}else if(rob.fig.position.y>0){F.vy+=dt*150;rob.fig.position.y=max(0,rob.fig.position.y-F.vy*dt);if(!rob.fig.position.y){setC(rob,'aterriza',.06);withA(rob,()=>{fig.updateMatrixWorld(true);sfx('footR','¡CLONC!')})}}else if(idle(rob)){F.st='pelea';F.t=0}}
 const auto=!F.man_;
 if(F.st==='pelea'){const lose=her.hp<=0?her:rob.hp<=0?rob:null;
  if(lose){F.q=null;if(lose.k==='suelo'){her.x=rob.x=null;if(lose===rob&&F.man_)LV++;F.st='ko';F.t=0;setC(other(lose),'gana',.2);withA(lose,()=>sfx('chest','¡K.O.!'))}}
  else{for(const A of[her,rob])if(A.k==='suelo'&&A.C){A.wait+=dt;if(A.wait>.15){A.wait=0;setC(A,'arriba',.1);A.rate=1.7}}
   // ella: el golpe pedido sale en cuanto el cuerpo puede, haga lo que haga el robot
   if(auto&&!F.q){F.ht-=dt;if(F.ht<0&&!down(rob)&&idle(her)&&!rob.x){F.q=pick(['jab','jab','cross','cross','hook','upper','front','round','volad']);F.ht=.35+rnd()*1.1}}
   const legs=F.q&&rob.x&&rob.x.go&&!rob.x.done&&LEG(rob.x.k)&&LEG(F.q);   // dos patadas a la vez se estorban: la segunda espera a la primera
   if(F.q&&free_(her)&&!down(rob)&&!legs){const k=F.q;F.q=null;light2();strike(her,k)}
   // robot: ataca a su ritmo; tras dos golpes seguidos o si te bloquea, contraataca y ya no lo paras
   F.rt-=dt;if(F.rt<0&&!rob.x&&!down(her)&&!down(rob)&&(!her.x||her.x.done)&&(idle(rob)||F.racha>=2&&rob.ct>.2)){const c=F.racha>=2;strike(rob,pick(['jab','cross','cross','hook','upper','front','front','round']));rob.x.arm=c;F.racha=0;F.rt=(auto?1.5:.6-.04*min(LV,7))+rnd()*(auto?1.3:.8)}}}
 for(const A of[her,rob]){const X=A.x;if(!X)continue;X.t+=dt;if(X.warn&&X.t>=X.warn&&!X.go&&!(LEG(k_(X))&&her.x&&her.x.go&&!her.x.done&&LEG(her.x.k)))launch(X);
  const rem=X.go?(X.a.tc-A.ct)/(A.rate||1):9,D=X.D;
  if(!X.done&&!X.mode&&X.go&&rem<=.17&&!down(D)&&(X.want?free_(D):idle(D))){let d;if(D===her&&!auto)d=X.want;else{if(X.r===undefined)X.r=rnd();d=X.r<(D===her?.55:auto?.24:.2+.03*min(LV,7)+.12*F.racha)}if(d){X.mode=dodgeFor(X.k);setC(D,X.mode,.05)}}
  if(X.go&&!X.done&&A.ct>=X.a.tc){X.done=1;hitNow(X);if(A===rob)glow.color.set('#ffe14d')}
  if(X.done&&(idle(A)||A.k!==X.k)&&A.x===X)A.x=null}
 if(F.st==='ko'&&F.t>3.4){if(her.k==='suelo'&&her.C)setC(her,'arriba',.1);if(her.k!=='arriba'||idle(her)){endDuel();return}}
 // distancia y giro: quien va a atacar se coloca; el otro mantiene el sitio
 const dx=rob.fig.position.x-her.fig.position.x,dz=rob.fig.position.z-her.fig.position.z,d=hypot(dx,dz)||.01,on=F.st==='pelea';
 for(const A of[her,rob]){const Y=A.x,s=A===her?1:-1,at=Y&&!Y.done,y0=Math.atan2(dx*s,dz*s);let v=0;
  if(at&&A===rob&&her.x&&her.x.go&&!her.x.done)A.v=0;   // si atacan a la vez, solo se desplaza ella
  else if(at){const e=Y.go?reach(Y):dist(A,Y.D)-Y.a.D;if(Y.go){const rem=max((Y.a.tc-A.ct)/(A.rate||1),dt||.001);v=clamp(e/rem,-30,30)}else v=clamp(e*4,-9,9);A.v=v}
  else{if(on&&idle(A)&&!(other(A).x&&!other(A).x.done)&&!down(other(A)))v=clamp((d-REST)*4,-9,9)*.5;A.v=(A.v||0)+(v-(A.v||0))*(1-Math.exp(-dt*14));if(!idle(A))A.v=0}
  const lock=A.C&&!at&&A.k!=='aterriza'||A.C===FC.aire,ty=y0+(at?Y.a.psi:0);if(!lock)A.fig.rotation.y+=wrap(ty-A.fig.rotation.y)*(1-Math.exp(-dt*(at?26:10)));
  const wx=sin(y0)*A.v,wz=cos(y0)*A.v,r=A.fig.rotation.y;if(abs(A.v)>.01&&A.fig.position.y===0){const[a,b]=free(A.fig.position.x+wx*dt,A.fig.position.z+wz*dt,3.4);A.fig.position.x=a;A.fig.position.z=b}
  A.vx=wx*cos(r)-wz*sin(r);A.vz=wx*sin(r)+wz*cos(r);A.ph+=abs(A.v)*dt/3}
 advA(her,dt,t);advA(rob,dt,t);
 // la cámara se abre lo justo para que quepan los dos
 {const ux=dx/d,uz=dz/d;let a=1e9,b=-1e9,ox=her.fig.position.x,oz=her.fig.position.z;for(const A of[her,rob])for(const n of['hips','head','footR','footL']){const e=A.B[n].matrixWorld.elements,q=(e[12]-ox)*ux+(e[14]-oz)*uz;a=min(a,q);b=max(b,q)}
  if(F.x&&!F.x.done)b=max(b,ATK[F.x.k].D);const m=(a+b)/2,sp=(b-a)/2;F.cx=ox+ux*m;F.cz=oz+uz*m;
  F.sp=sp;if(CI.on&&CI.pause<=0)F.zm=1;else{const w=ctl.getDistance()/(F.zm||1)*Math.tan(cam.fov*PI/360)*cam.aspect,z=max(1,min(2,(sp+3.2)/w)),k=1-Math.exp(-dt*(z>(F.zm||1)?12:1.2)),n=lerp(F.zm||1,z,k);if(!goal)cam.position.sub(ctl.target).multiplyScalar(n/(F.zm||1)).add(ctl.target);F.zm=n}}
 // estrellitas alrededor de la cabeza del que ha caído
 const L=[her,rob].find(A=>(A.k==='suelo')&&A.C);stars.forEach((s,i)=>{s.visible=!!L;if(L){const p=withA(L,()=>{fig.updateMatrixWorld(true);return V(0,0,0).setFromMatrixPosition(B.head.matrixWorld)}),a=t*3+i*PI/2;s.position.set(p.x+cos(a)*1.9,2.6+.25*sin(t*5+i),p.z+sin(a)*1.9);s.rotation.y=a}})}
const k_=X=>X.k;
// tras el combate el robot se esfuma
function duelOut(dt){if(F.amigo){F=null;wanderT=0;return}F.t+=dt;const k=1-ss(.05,.4,F.t);rfig.scale.setScalar(max(k,.001));rfig.rotation.y+=dt*14;if(k<=0){rfig.visible=false;rfig.scale.setScalar(1);F=null;wanderT=0}}

