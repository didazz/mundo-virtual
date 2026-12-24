/* ---------- motor de movimientos ----------
 Cada movimiento es una lista de claves [segundo, {cambios}] que heredan de la anterior. Campos:
 h cadera [x,y,z] · r giro del cuerpo [cabeceo, guiñada, alabeo] · s columna · n cuello/cabeza
 Ra/La brazo [hombro→codo, codo→muñeca] como [afuera, arriba, delante] · Rp/Lp palma · Rc/Lc dedos [índice, medio, resto, pulgar] · Rh/Lh muñeca
 Rk/Lk 1 = pie clavado en Rf/Lf [afuera, alto, delante] con Ro/Lo [puntera, giro]; 0 = pierna libre Rq/Lq [cadera, apertura, giro, rodilla, empeine]
 g 1 = el cuerpo descansa en el suelo (se busca el punto más bajo) */
const FLD={h:3,r:3,s:3,n:3,Ra:6,Rp:3,Rc:4,Rh:1,La:6,Lp:3,Lc:4,Lh:1,Rk:1,Rf:3,Ro:2,Rq:5,Lk:1,Lf:3,Lo:2,Lq:5,g:1},OFF={};let NP=0;for(const k in FLD){OFF[k]=NP;NP+=FLD[k]}
const X2=(k,v)=>({['R'+k]:v,['L'+k]:v}),dwn=[.35,-.94,-.05,.02,-.98,.2],open_=[.12,.12,.15,.05],fist=[1,1,1,1],rlx=[.25,.3,.35,.15];
const N={h:[0,0,0],r:[0,0,0],s:[0,0,0],n:[0,0,0],...X2('a',dwn),...X2('p',[-1,.05,-.25]),...X2('c',rlx),...X2('h',[0]),Rk:[1],Lk:[1],Rf:[.72,0,-.12],Lf:[1.24,0,.05],Ro:[0,.16],Lo:[0,.5],...X2('q',[0,.1,0,.08,.1]),g:[0]};
const ST_={...N,h:[0,-.3,0],...X2('f',[1.1,0,0]),...X2('o',[0,.25])};
const G={...N,h:[.05,-.6,0],r:[.06,-.45,0],s:[.14,.05,0],n:[-.1,.38,0],Ra:[.46,-.86,.34,-.34,.8,.6],La:[.42,-.68,.62,-.24,.72,.66],...X2('p',[-.8,-.1,-.35]),...X2('c',fist),Lf:[.75,0,1.35],Lo:[0,.1],Rf:[1.05,0,-1.25],Ro:[.22,.7]};
const mv=(o,x,z)=>({...o,h:[o.h[0]+x,o.h[1],o.h[2]+z],Rf:[o.Rf[0]-x,o.Rf[1],o.Rf[2]+z],Lf:[o.Lf[0]+x,o.Lf[1],o.Lf[2]+z]});
const flat_=o=>{const a=new Float64Array(NP);for(const k in FLD)for(let i=0;i<FLD[k];i++)a[OFF[k]+i]=o[k][i];return a};
// compila las claves con interpolación cúbica monótona: fluida y sin pasarse de largo
function comp(C){let c={...(C.base||N)};const T=[],Y=[];for(const[t,o]of C.keys){c={...c,...o};T.push(t);Y.push(flat_(c))}const n=T.length,M=Y.map(()=>new Float64Array(NP));
 for(let p=0;p<NP;p++){const d=[];for(let i=0;i<n-1;i++)d.push((Y[i+1][p]-Y[i][p])/(T[i+1]-T[i]));for(let i=1;i<n-1;i++)if(d[i-1]*d[i]>0){const a=T[i]-T[i-1],b=T[i+1]-T[i],w1=2*b+a,w2=b+2*a;M[i][p]=(w1+w2)/(w1/d[i-1]+w2/d[i])}}
 return{...C,T,Y,M,dur:T[n-1]}}
function sample(C,t,out){if(C.fn)return flat_(C.fn(t));const{T,Y,M}=C;if(C.loop)t%=C.dur;let i=0;while(i<T.length-2&&t>T[i+1])i++;const h=T[i+1]-T[i],u=clamp((t-T[i])/h,0,1),u2=u*u,u3=u2*u,a=new Float64Array(NP);
 for(let p=0;p<NP;p++)a[p]=(2*u3-3*u2+1)*Y[i][p]+(u3-2*u2+u)*h*M[i][p]+(3*u2-2*u3)*Y[i+1][p]+(u3-u2)*h*M[i+1][p];return a}

const MID=V(0,0,0),euq=(x,y,z,o='XYZ')=>Q().setFromEuler(new THREE.Euler(x,y,z,o));
const CONT=[['hipsB',V(.65,8.7,-1.0),.1],['hipsB',V(-.65,8.7,-1.0),.1],['chest',V(0,13.4,-.85),.2],['chest',V(.9,13.2,-.7),.2],['chest',V(-.9,13.2,-.7),.2],['spine',V(0,11.4,-.75),.15],['chest',V(0,12.8,1.1),.2],['head',V(.04,16.9,0),.22],['head',V(.04,16,-1.2),.15],['shinR',vv(KR),.6],['shinL',vv(KL),.6],
 ...['','L'].flatMap(f=>{const m=v=>f?V(-v.x,v.y,v.z):v;return[['fore'+f,m(vv(ER)),.48],['hand'+f,m(hp(0,.6)),.16],['m2'+f,m(hp(-.1,1.8)),.1]]}),...['R','L'].flatMap(k=>{const[,,a,y]=LG[k],F=fw(y),b=V(a.x,.03,a.z);return[['foot'+k,b.clone().addScaledVector(F,-.65),0],['toe'+k,b.clone().addScaledVector(F,1.65),0],['foot'+k,b.clone().addScaledVector(F,.7),0]]})];
const ALL=names.filter(n=>!/^h\d/.test(n)&&n!=='root');
function solveLegs(P,hq){const g=(k,i=0)=>P[OFF[k]+i];for(const k of['R','L']){const sg=k==='R'?-1:1,ik=clamp(g(k+'k'),0,1),L=LB[k],[,,A0,yb]=LG[k];let tq,sq,fq,tw,fa,fp;
  if(ik<1){const hf_=g(k+'q'),ha=g(k+'q',1),tws=g(k+'q',2)*sg,kb=max(0,g(k+'q',3)),an=g(k+'q',4),d=V(sg*sin(ha),-cos(hf_)*cos(ha),sin(hf_)*cos(ha)).normalize(),po=V(0,sin(hf_),cos(hf_)).applyAxisAngle(d,-tws);po.addScaledVector(d,-po.dot(d)).normalize();
   const sd=d.clone().multiplyScalar(cos(kb)).addScaledVector(po,-sin(kb)),sp=po.clone().multiplyScalar(cos(kb)).addScaledVector(d,sin(kb));tq=hq.clone().multiply(frame(d,po)).multiply(L.tq);sq=hq.clone().multiply(frame(sd,sp)).multiply(L.sq);fq=sq.clone().multiply(Q().setFromAxisAngle(V(cos(yb),0,-sin(yb)),an));tw=fq.clone();if(ik>0){fa=L.off.clone().applyQuaternion(hq).add(B.hips.position).add(d.clone().multiplyScalar(L.a).addScaledVector(sd,L.b).applyQuaternion(hq));fp=po.clone().applyQuaternion(hq)}}
  if(ik>0){const th=g(k+'o'),yaw=sg*g(k+'o',1),F=fw(yaw),yq=ax(0,1,0,yaw-yb),rt=V(cos(yaw),0,-sin(yaw)),pq=Q().setFromAxisAngle(rt,th),piv=F.clone().multiplyScalar(th<0?-.68:.8),an=V(sg*g(k+'f'),g(k+'f',1),g(k+'f',2)).add(piv).add(V(0,A0.y,0).sub(piv).applyQuaternion(pq));
   if(ik<1)an.lerp(fa,1-ik);const H=L.off.clone().applyQuaternion(hq).add(B.hips.position),d=an.sub(H),l=clamp(d.length(),1.2,(L.a+L.b)*.9995);d.normalize();const PF=V(0,0,1).applyQuaternion(hq).multiplyScalar(.35).add(F).addScaledVector(V(sg,0,0),.12);if(ik<1)PF.normalize().lerp(fp,1-ik);const pp=PF.clone().addScaledVector(d,-PF.dot(d)).normalize(),ca=clamp((L.a**2+l*l-L.b**2)/(2*L.a*l),-1,1),kn=H.clone().addScaledVector(d,L.a*ca).addScaledVector(pp,L.a*sqrt(1-ca*ca)),td=kn.clone().sub(H).normalize(),sd=H.clone().addScaledVector(d,l).sub(kn).normalize(),perp=(v)=>pp.clone().addScaledVector(v,-pp.dot(v)).addScaledVector(d,-.001);
   const a=frame(td,perp(td)).multiply(L.tq),b=frame(sd,perp(sd)).multiply(L.sq),c=pq.multiply(yq),e=Q().setFromAxisAngle(rt,min(th,0)).multiply(yq);
   tq=a;sq=b;if(ik<1){fq.slerp(c,ik);tw.slerp(e,ik)}else{fq=c;tw=e}}
  setLeg(k,hq,tq,sq,fq,tw)}}
/* ---------- los brazos chocan con el cuerpo ----------
 cápsulas del cuerpo: [hueso, a, b, radio]; puntos del brazo: [0 codo … 1 muñeca … mano, radio] */
const CAPS=[['chest',V(-.5,12.95,-.08),V(.5,12.95,-.08),1.12],['chest',V(-.42,12.1,.12),V(.42,12.1,.12),1.0],['chest',V(-.52,12.42,.6),V(.52,12.42,.6),.9],['spine',V(-.3,10.9,0),V(.3,10.9,0),.86],['hips',V(-.42,9.75,-.05),V(.42,9.75,-.05),.95],['hips',V(-.55,8.9,-.1),V(.6,8.9,-.1),1.13],['neck',V(0,14,-.12),V(0,14.7,-.05),.62],['head',V(.03,15.35,.1),V(.03,16.1,-.05),1.18],
 ...['R','L'].map(k=>['thigh'+k,vv(LG[k][0]).lerp(vv(LG[k][1]),.12),vv(LG[k][1]),.72])],APT=[[.3,.34],[.65,.31],[1,.28],[1.45,.4],[1.8,.22]];
const wm_=n=>_bm.multiplyMatrices(B[n].matrixWorld,skel.boneInverses[ix[n]]),_bm=new THREE.Matrix4(),_k1=V(0,0,0),_k2=V(0,0,0),rotW=(b,D)=>{const p=b.parent.getWorldQuaternion(Q());b.quaternion.premultiply(p.clone().invert().multiply(D).multiply(p))};
// el brazo sale de donde estaba y avanza hacia lo pedido a un paso limitado: así rodea el cuerpo en vez de cruzarlo
const stepTo=(o,g,m)=>{const a=o.angleTo(g);return a<=m?g.clone():o.clone().applyQuaternion(Q().slerp(Q().setFromUnitVectors(o,g),m/a))};
// lo que se está tocando a propósito no empuja: la mesa y la silla de quien está sentado, lo que alcanza un empleado
const manejo=()=>sit?[sit.M.G,...sit.M.s.map(h=>h.G)]:fig.toca;
let ARM={},FAT=0;function unclip(st=ARM,dt=0){fig.updateMatrixWorld(true);const W=CAPS.filter(c=>!(AT.co>0&&(c[0]==='head'||c[0]==='neck'))).map(([n,a,b,r])=>{const m=wm_(n);return[a.clone().applyMatrix4(m),b.clone().applyMatrix4(m),r*fig.scale.x+FAT-(AT.co>0?.25:0)]}).concat(XC||pegados()),cq=B.chest.getWorldQuaternion(Q()),fz=V(0,0,1).applyQuaternion(cq);
 // saca un punto de todas las cápsulas; si va casi por el centro, sale hacia delante
 const out=(p,r,first)=>{const s=V(0,0,0);for(let i=first;i<W.length;i++){const[a,b,R]=W[i];_k1.copy(b).sub(a);const u=clamp(_k2.copy(p).add(s).sub(a).dot(_k1)/_k1.lengthSq(),0,1);_k2.copy(p).add(s).sub(a).addScaledVector(_k1,-u);if(i<6){const z=_k2.dot(fz);if(z>-.35)_k2.addScaledVector(fz,.35*ss(-.35,.1,z))}const l=_k2.length()||.01,e=R+r-l;if(e>0)s.addScaledVector(_k2,e/l)}return VN.length?empuja(p,r-.06,VN,s):s},VN=alcance(_a.setFromMatrixPosition(B.chest.matrixWorld).clone(),6.5,manejo());
 for(const f of['','L']){const S=V(0,0,0).setFromMatrixPosition(B['arm'+f].matrixWorld),E0=V(0,0,0).setFromMatrixPosition(B['fore'+f].matrixWorld),W0=V(0,0,0).setFromMatrixPosition(B['hand'+f].matrixWorld),E=E0.clone(),H=W0.clone(),la=S.distanceTo(E),lb=E.distanceTo(H);let mv_=false;const c=st[f],ci=cq.clone().invert(),tu=E.clone().sub(S).normalize().applyQuaternion(ci),tf=H.clone().sub(E).normalize().applyQuaternion(ci);
  if(c&&dt>0&&dt<.12){const mu=max(9*dt,1.6*c.tu.angleTo(tu)),mf=max(12*dt,1.6*c.tf.angleTo(tf));if(c.u.angleTo(tu)>mu||c.f.angleTo(tf)>mf){mv_=true;E.copy(stepTo(c.u,tu,mu)).applyQuaternion(cq).multiplyScalar(la).add(S);H.copy(stepTo(c.f,tf,mf)).applyQuaternion(cq).multiplyScalar(lb).add(E)}}
  const keep=()=>st[f]={tu,tf,u:E.clone().sub(S).normalize().applyQuaternion(ci),f:H.clone().sub(E).normalize().applyQuaternion(ci)};
  for(let it=0;it<12;it++){let any=false;const pe=out(E,.3,1);if(pe.lengthSq()>1e-5){E.add(pe).sub(S).setLength(la).add(S);H.sub(E).setLength(lb).add(E);any=true}
   let bx=0,by=0,bz=0,bn=0;for(const[t,r]of APT){const p=V(0,0,0).lerpVectors(E,H,t),q=out(p,r,0),l=q.length();if(l>.004){const w=1/max(t,.5);bx+=q.x*w*l*1.3;by+=q.y*w*l*1.3;bz+=q.z*w*l*1.3;bn+=l}}
   if(bn){any=true;H.x+=bx/bn;H.y+=by/bn;H.z+=bz/bn;const L=H.distanceTo(E);H.sub(E).setLength(lb).add(E);
    // si el antebrazo no puede más, cede también el codo
    if(it>0){E.x+=bx/bn*.5;E.y+=by/bn*.5;E.z+=bz/bn*.5;E.sub(S).setLength(la).add(S);H.sub(E).setLength(lb).add(E)}}
   if(!any)break;mv_=true}
  keep();if(!mv_)continue;
  const D=Q().setFromUnitVectors(E0.clone().sub(S).normalize(),E.clone().sub(S).normalize()),f0=W0.clone().sub(E0).normalize().applyQuaternion(D);rotW(B['arm'+f],D);rotW(B['sh'+f],Q().slerp(D,.5));B['cl'+f].updateMatrixWorld(true);
  const D2=Q().setFromUnitVectors(f0,H.clone().sub(E).normalize());rotW(B['e1'+f],Q().slerp(D2,1/3));rotW(B['e2'+f],Q().slerp(D2,2/3));rotW(B['fore'+f],D2)}
 fig.updateMatrixWorld(true)}
// palma posible: el antebrazo gira ±85° desde la posición de «chocar la mano»; lo que pida de más se queda en el tope
function palm(u,fo,fq,pw){const nat=hf.w.clone().applyQuaternion(fq),n=fo.clone().cross(u),s=n.length(),k=ss(.18,.55,s);n.multiplyScalar(1/max(s,.01));const z=nat.clone().addScaledVector(fo,-nat.dot(fo)).normalize().multiplyScalar(1-k).addScaledVector(n,k);z.addScaledVector(fo,-z.dot(fo)).normalize();
 const p=pw.clone().addScaledVector(fo,-pw.dot(fo)),pl=p.length();if(pl<.05)p.copy(z);p.normalize();const sg=(a,b)=>Math.atan2(_k1.crossVectors(a,b).dot(fo),a.dot(b));let a=sg(z,p)*ss(.05,.3,pl);const lim=lerp(1.8,1.3,k),b=abs(a);if(b>lim)a=Math.sign(a)*lim*(PI-b)/(PI-lim);
 z.applyAxisAngle(fo,a);const nt=nat.addScaledVector(fo,-nat.dot(fo)).normalize(),tw=sg(nt,z);return[z,tw*.5*(1-ss(2.1,3,abs(tw)))]}
// en los giros completos los brazos acompañan al cuerpo; en los golpes siguen apuntando al frente
const turnOf=y=>{const q=Math.floor((y+.8)/(2*PI)),r=y-q*2*PI;return q*2*PI+max(0,r-.8)*2*PI/(2*PI-1.6)};
// coloca un brazo entero: u hombro→codo, fo codo→muñeca y pw palma, vistos desde el pecho y como brazo derecho
function brazo(f,u,fo,pw,C,h=0){const set=(n,q)=>B[n+f].quaternion.copy(f?mir(q):q);
  MID.copy(dU).add(u).add(V(-.7,0,.15)).normalize();const a=Q().setFromUnitVectors(MID,u).multiply(Q().setFromUnitVectors(dU,MID)),ai=qi(a),rel=Q().setFromUnitVectors(dF,fo.clone().applyQuaternion(ai)),fq=a.clone().multiply(rel);
  const[pm,tw_]=palm(u,fo,fq,pw);
  const ha=frame(fo,pm).multiply(hb).multiply(Q().setFromAxisAngle(hf.u,-h));
  set('arm',a);set('sh',Q().slerp(a,.5));clav(f,a);{const r2=rel.clone().multiply(Q().setFromAxisAngle(dF,tw_));set('fore',r2);fq.copy(a).multiply(r2)}set('e1',Q().slerp(rel,1/3));set('e2',Q().slerp(rel,2/3));set('hand',qi(fq).multiply(ha));
  FN.forEach((n,i)=>{const cu=C[min(i,2)];set(n+'1',Q().setFromAxisAngle(hf.u,1.5*cu));set(n+'2',Q().setFromAxisAngle(hf.u,1.75*cu))});set('th',Q().slerp(THF,clamp(C[3],0,1)))}
// lleva la mano a un punto del mundo T (el hueco de la palma), con la palma hacia pw; w mezcla con la postura que ya tuviera
const AGA=hp(0,.85).addScaledVector(hf.w,.27),LA_=vv(SR).distanceTo(vv(ER)),LB_=vv(ER).distanceTo(vv(WR))+.87;
const agarre=f=>{const p=AGA.clone();if(f)p.x*=-1;return p.applyMatrix4(skel.boneInverses[ix['hand'+f]]).applyMatrix4(B['hand'+f].matrixWorld)};
function mano(f,T,pw,C,w=1){if(w<=.001)return;const s=fig.scale.x;fig.updateMatrixWorld(true);const g=agarre(f).lerp(T,w),ci=qi(B.chest.getWorldQuaternion(Q())),y=fig.rotation.y,L1=LA_*s,L2=LB_*s,sg=f?1:-1,A=g.clone(),
  loc_=v=>{v.applyQuaternion(ci);if(f)v.x*=-1;return v},po=V(sg*.6,-1,-.35).applyAxisAngle(V(0,1,0),y),pal=hf.w.clone();if(f)pal.x*=-1;pal.transformDirection(wm_('hand'+f)).lerp(pw.clone().applyAxisAngle(V(0,1,0),y).normalize(),w);
 for(let i=0;i<4;i++){const S_=V(0,0,0).setFromMatrixPosition(B['arm'+f].matrixWorld),d=A.clone().sub(S_),l=clamp(d.length(),1,(L1+L2)*.995);d.normalize();const p=po.clone().addScaledVector(d,-po.dot(d)).normalize(),c=clamp((L1*L1+l*l-L2*L2)/(2*L1*l),-1,1),E=d.clone().multiplyScalar(L1*c).addScaledVector(p,L1*sqrt(1-c*c));
  brazo(f,loc_(E.clone().normalize()),loc_(d.multiplyScalar(l).sub(E).normalize()),loc_(pal.clone()),C);B['cl'+f].updateMatrixWorld(true);const e=g.clone().sub(agarre(f));if(e.lengthSq()<4e-4)break;A.add(e)}}
function solve(P,W){const g=(k,i=0)=>P[OFF[k]+i],v3=(k,i=0)=>{const v=V(-g(k,i),g(k,i+1),g(k,i+2));v.z+=max(0,.5-v.length())*.9;return v},hq=euq(g('r'),g('r',1),g('r',2),'YXZ'),sp=euq(g('s')*.5,g('s',1)*.5,g('s',2)*.5);
 B.hips.position.copy(B.hips.userData.rest).add(V(g('h'),g('h',1),g('h',2)));B.hips.quaternion.copy(hq);B.spine.quaternion.copy(sp);B.chest.quaternion.copy(sp);B.neck.quaternion.copy(euq(g('n')*.4,g('n',1)*.4,g('n',2)*.4));B.head.quaternion.copy(euq(g('n')*.6,g('n',1)*.6,g('n',2)*.6));
 const cq=hq.clone().multiply(sp).multiply(sp);if(W)cq.premultiply(ax(0,1,0,-turnOf(g('r',1))));
 for(const f of['','L']){const c=f||'R',inv=qi(f?mir(cq):cq),loc_=v=>W?v.applyQuaternion(inv):v,u=loc_(v3(c+'a')).normalize(),fo=loc_(v3(c+'a',3)).normalize(),pw=loc_(v3(c+'p'));brazo(f,u,fo,pw,[0,1,2,3].map(i=>g(c+'c',i)),g(c+'h'))}
 solveLegs(P,hq);
 // contacto con el suelo: nada lo atraviesa, y con g el punto más bajo descansa en él
 const gr=clamp(g('g'),0,1);for(let it=0;it<4;it++){fig.updateMatrixWorld(true);let low=1e9;for(const[n,p,r]of CONT){const m=/^(foot|toe)(.)/.exec(n);if(m&&g(m[2]+'k')>.995)continue;const b=n==='hipsB'?'hips':n;_a.copy(p).applyMatrix4(skel.boneInverses[ix[b]]).applyMatrix4(B[b].matrixWorld);low=min(low,_a.y-r)}
  const dy=gr*-low+(1-gr)*max(0,-low);if(abs(dy)<.01)break;B.hips.position.y+=dy;if(g('Rk')>0||g('Lk')>0)solveLegs(P,hq);else break}}

