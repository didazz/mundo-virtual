/* ---------- reproducción ---------- */
let act=null,act0spd=0,nextA=null;const busy=()=>!!act&&act.out===null,build=n=>{const c=CL[n]();return c.fn?c:comp(c)};
function play(n){if(!CL[n]||F&&F.st!=='fuera')return;if(busy()&&!act.C.loop){nextA=n;return}act0spd=spd;const from=act?ALL.map(k=>B[k].quaternion.clone()):null;facing=null;greet=0;act={name:n,C:build(n),t:0,w:0,out:null,from,fp:from&&B.hips.position.clone(),ev:0};act.turn=n==='beso'?wrap(camYaw()-fig.rotation.y):clearTurn(act.C);light()}
function stopAct(){if(act&&act.out===null){act.out=0;act.P=sample(act.C,act.t);light()}}
const light=()=>fig===LEAD&&document.querySelectorAll('#acts button').forEach(b=>b.classList.toggle('on',busy()&&b.dataset.a===act.name));
function mixIn(P,W,w,from,fp){const q0=ALL.map(k=>B[k].quaternion.clone()),h0=B.hips.position.clone();if(from){q0.forEach((q,i)=>q.copy(from[i]));h0.copy(fp)}solve(P,W);if(w<1){ALL.forEach((k,i)=>{const q=B[k].quaternion.clone();B[k].quaternion.copy(q0[i]).slerp(q,w)});B.hips.position.lerpVectors(h0,B.hips.position.clone(),w)}}
// en pleno movimiento la cadera tampoco entra en árboles, farolas ni fuente: el cuerpo entero se aparta o se frena
const hipAt=(P,x=fig.position.x,z=fig.position.z,y=fig.rotation.y)=>{const a=P[OFF.h],b=P[OFF.h+2];const q=fig.scale.x;return[x+(cos(y)*a+sin(y)*b)*q,z+(cos(y)*b-sin(y)*a)*q]};
function clearAct(P,A,dt){if(A.turn){const d=A.turn*min(1,dt*7);fig.rotation.y+=d;A.turn-=d;if(abs(A.turn)<.002)A.turn=0}A.mg=min(4.6,(A.mg??1.9)+dt*7);const[x,z]=hipAt(P),[a,b]=free(x,z,A.mg);fig.position.x+=a-x;fig.position.z+=b-z}
// antes de empezar, si el recorrido no cabe, se gira hacia el hueco más cercano
function clearTurn(C){if(C.fn)return 0;const L=[];for(let i=1;i<=6;i++)L.push(sample(C,C.dur*i/6));let best=0,bc=1e9;for(let k=0;k<=8;k++)for(const s of k?[1,-1]:[1]){const y=k*s*PI/8;let c=k*.35;for(const P of L){const[x,z]=hipAt(P,fig.position.x,fig.position.z,fig.rotation.y+y),[a,b]=free(x,z,4.2);c+=hypot(a-x,b-z)}{const Y=fig.rotation.y+y,x=fig.position.x+sin(Y)*6,z=fig.position.z+cos(Y)*6,[a,b]=free(x,z,2);c+=hypot(a-x,b-z)*2}if(c<bc-.01){bc=c;best=y}}return best}
function runAct(dt){if(!act)return;const A=act,C=A.C;
 if(A.out===null){A.t+=dt;const ev=C.ev||[];while(A.ev<ev.length&&A.t>=ev[A.ev][0]){sfx(ev[A.ev][1],ev[A.ev][2]);A.ev++}
  if(!C.loop&&A.t>=C.dur){// lo avanzado pasa a la posición real, y los giros completos se descuentan
   const P=A.P=sample(C,C.dur),o=OFF,x=P[o.h],z=P[o.h+2],y=fig.rotation.y,q=fig.scale.x,[a,b]=free(fig.position.x+(cos(y)*x+sin(y)*z)*q,fig.position.z+(cos(y)*z-sin(y)*x)*q);fig.position.x=a;fig.position.z=b;P[o.h]=P[o.h+2]=0;P[o.Rf]+=x;P[o.Lf]-=x;P[o.Rf+2]-=z;P[o.Lf+2]-=z;const n=Math.round(P[o.r+1]/T2)*T2;P[o.r+1]-=n;P[o.Ro+1]+=n;P[o.Lo+1]-=n;for(const k of[0,2])P[o.r+k]-=Math.round(P[o.r+k]/T2)*T2;
   A.out=0;light();if(nextA){const q=nextA;nextA=null;mixIn(P,C.W,1);play(q);return}}
  else{const P=sample(C,A.t);clearAct(P,A,dt);mixIn(P,C.W,ss(0,.2,A.t),A.from,A.fp);return}}
 A.out+=dt;const w=1-ss(0,.35,A.out);if(w<=0){act=null;return}mixIn(A.P,C.W,w)}
const snap=(n,t)=>{const c=typeof n==='string'?build(n):n;solve(sample(c,t),c.W)};

