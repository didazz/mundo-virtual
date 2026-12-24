/* ---------- mechones ---------- */
function hair(){
 const P=[],N=[],C=[],A=[],U=[],T_=[],I=[],SI=[],SW=[],C3=c=>new THREE.Color(c),root=C3('#b3742f'),mid=C3('#e3ab4c'),tip=C3('#f8dd93'),K=6;
 // o: ancho, amplitud de onda, tono (-1..1), rizo de la punta; L: mechón guía del grupo, para que las puntas se junten
 const lock=(F,len,o,L)=>{const{pts:p0,nr}=F,st=p0.length-1,X=p0.map(p=>p.clone()),a0=hAng(X[0].x,X[0].z);
  if(L)for(let i=0;i<=st;i++)X[i].lerp(L[min(i,L.length-1)],.3*ss(.5,1,i/st));
  const am=p=>hAng(p.x,p.z),ph=1.5*sin(a0*2.3)+o.ph,out=[];
  for(let i=0;i<=st;i++){const t=i/st,T=X[min(i+1,st)].clone().sub(X[max(i-1,0)]).normalize(),B=new THREE.Vector3().crossVectors(T,nr[i]).normalize(),w=ph+t*len*1.9,q=o.am*ss(.25,.7,t);
   out.push(X[i].clone().addScaledVector(B,sin(w)*q).addScaledVector(nr[i],(cos(w)*.5+.5)*q*.95+o.curl*ss(.8,1,t)))}
  const b=P.length/3,j=rnd();
  for(let i=0;i<=st;i++){const t=i/st,T=out[min(i+1,st)].clone().sub(out[max(i-1,0)]).normalize(),B=new THREE.Vector3().crossVectors(T,nr[i]).normalize(),M=new THREE.Vector3().crossVectors(B,T);
   const w=o.w*(.5+.5*ss(0,.18,t))*(1+.15*ss(.3,.6,t))*sqrt(max(1-t**6,.0003)),h=w*.4,c=root.clone().lerp(mid,ss(.0,.3,t)).lerp(tip,ss(.4,1,t)*.38);
   o.k<0?c.lerp(root,-o.k):c.lerp(tip,o.k);
   const hw=Object.entries(hairW(am(X[i]),X[i].y)).sort((a,b)=>b[1]-a[1]).slice(0,4),tot=hw.reduce((a,b)=>a+b[1],0);
   for(let k=0;k<K;k++){const an=k/K*6.2832,x=cos(an),y=sin(an),q=out[i];P.push(q.x+B.x*x*w+M.x*y*h,q.y+B.y*x*w+M.y*y*h,q.z+B.z*x*w+M.z*y*h);
    const n=B.clone().multiplyScalar(x*.42).addScaledVector(M,y*.5).addScaledVector(nr[i],.75).normalize();N.push(n.x,n.y,n.z);C.push(c.r,c.g,c.b);T_.push(T.x,T.y,T.z);U.push(x,t*len,j);A.push(o.ao*(y<-.1?.55:1));
    for(let e=0;e<4;e++){SI.push(hw[e]?ix[hw[e][0]]:0);SW.push(hw[e]?hw[e][1]/tot:0)}}
   if(i<st)for(let k=0;k<K;k++){const a=b+i*K+k,c=b+i*K+(k+1)%K;I.push(a,a+K,c,c,a+K,c+K)}}
  return X};
 const R=(a,b)=>lerp(a,b,rnd());
 const put=(r,d,lift,y,o,L)=>{const F=bob(hW(r.x,r.y,r.z),hD(...d),lift,y);return lock(F,F.len,o,L)};
 const px=.3,part=(s,th)=>onCap(px*(1-ss(.9,1.9,th))+s*.015,.31+1.05*cos(th),-.14-1.15*sin(th));
 // 1) fondo: nuca y laterales, más oscuro
 for(let i=0;i<34;i++){const a=lerp(-1.95,1.95,(i+rnd())/34);put(onCap(sin(a),R(-.3,.4),-cos(a)*1.05),[sin(a)*.4,-1,-cos(a)*.4],.03,R(14.62,14.75),{w:R(.17,.24),am:R(.02,.05),ph:R(0,.7),k:R(-.5,-.2),curl:-.1,ao:.75})}
 // 2) capa de arriba: de la raya a los lados, más larga delante que detrás
 const G=27;for(const s of[-1,1])for(let g=0;g<G;g++){let L=null;const gu=((g+.5)/G)**1.2,gp=R(0,.7),gt=R(-.18,.22);
  for(let m=0;m<3;m++){const u=clamp(gu+R(-.5,.5)/G,0,1),th=lerp(-1.04,1.95,u),back=ss(.4,1.8,th);
   const X=put(part(s,th),[s*lerp(1,.5,back),.05-.5*back,lerp(-.12,-.5,back)],m?R(.03,.1):.07*ss(-1.05,-.7,th)+.02,lerp(14.42,14.55,back)+R(-.04,.07),{w:m?R(.12,.18):R(.18,.24),am:R(.05,.1),ph:gp+R(-.2,.2),k:gt+R(-.12,.12),curl:R(-.2,-.06),ao:1},L);L=L||X}}
 for(let i=0;i<10;i++){const a=lerp(-.7,.7,(i+rnd()*.6)/10);put(onCap(sin(a),R(.7,.9),-cos(a)),[sin(a)*.5,-.6,-.6],R(.03,.06),R(14.5,14.6),{w:R(.18,.24),am:R(.04,.09),ph:R(0,.8),k:R(-.15,.15),curl:-.12,ao:1})}
 // 3) contorno de la cara
 for(const s of[-1,1])for(let i=0;i<6;i++)put(part(s,lerp(-1.12,-.8,i/5)),[s,-.05,-.05],.02+.01*i,lerp(14.62,14.45,i/5),{w:R(.16,.21),am:R(.05,.1),ph:.6+R(0,.4),k:R(0,.25),curl:-.08,ao:1});
 // 4) algún pelo suelto
 for(let i=0;i<8;i++){const s=i%2?1:-1;put(part(s,R(-.7,1.7)),[s,.05,-.25],R(.08,.13),R(14.4,14.6),{w:R(.03,.045),am:R(.08,.14),ph:R(0,6),k:R(.1,.4),curl:0,ao:1})}
 const Q=new THREE.BufferGeometry(),F=(n,a,k)=>Q.setAttribute(n,new THREE.Float32BufferAttribute(a,k));F('position',P,3);F('normal',N,3);F('color',C,3);F('ao',A,1);F('huv',U,3);F('tang',T_,3);F('skinWeight',SW,4);Q.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(SI,4));Q.setIndex(I);return Q}
// material: tres tonos, vetas a lo largo y banda de brillo que sigue la dirección del pelo
const hairMat=()=>{const m=new THREE.ShaderMaterial({uniforms:{L:{value:L},px:{value:1},map:{value:null}},
 vertexShader:`attribute float ao;attribute vec3 color,huv,tang;varying vec3 n,p,vc,u,tn;varying float a;
 #include <skinning_pars_vertex>
 void main(){vec3 objectNormal=normal,transformed=position,tt=tang;
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #ifdef USE_SKINNING
 tt=(skinMatrix*vec4(tang,0.)).xyz;
 #endif
 #include <skinning_vertex>
 n=normalMatrix*objectNormal;tn=normalMatrix*tt;a=ao;vc=color;u=huv;vec4 q=modelViewMatrix*vec4(transformed,1.);p=q.xyz;gl_Position=projectionMatrix*q;}`,
 fragmentShader:`uniform vec3 L;varying vec3 n,p,vc,u,tn;varying float a;
 float st(float e,float x){float w=fwidth(x)*.8+.002;return smoothstep(e-w,e+w,x);}
 void main(){vec3 N=normalize(n),E=normalize(-p),T=normalize(tn);float j=u.z;
 float d=dot(N,L)*.5+.5-(1.-a)*.45+(j-.5)*.07;
 vec3 deep=vc*vec3(.62,.43,.40),base=vc,lite=mix(vc,vec3(1.,.95,.76),.5);
 vec3 c=mix(deep,base,st(.40,d));c=mix(c,lite,st(.80,d+(j-.5)*.12)*.75);
 float x=u.x*5.5+j*17.+sin(u.y*1.7+j*9.)*.8,near=1.-smoothstep(.25,.9,fwidth(x));
 c=mix(c,deep,st(.80,sin(x*2.1))*.42*near);c=mix(c,lite,st(.90,sin(x*1.3+2.))*.5*near*st(.40,d));
 float th=dot(T,normalize(L+E));float k=th+(j-.5)*.13+sin(u.x*4.+j*20.)*.02;
 float band=(1.-st(.06,abs(k-.02)))*st(.47,d)*(1.-st(3.4,u.y+j*.8));c=mix(c,vec3(1.,.97,.84),band*.55*step(.6,a));
 gl_FragColor=vec4(c,1.);}`});mats.push(m);return m};
// tinta solo donde hay separación real de profundidad: silueta y grupos, sin ruido entre mechones
const hairInk=(w,bias)=>{const m=inkM(w);m.vertexShader=m.vertexShader.replace('gl_Position=',`float D=length(q.xyz);q.xyz*=1.+${bias.toFixed(2)}*clamp(D/30.,.5,2.6)/D;gl_Position=`).replace('.3,1.3','.3,2.2');return m};

/* ---------- física del pelo: cadenas Verlet que chocan con espalda, hombros y brazos ---------- */
const HS={p:[],o:[],acc:0,on:false},HC=[0,.03,.08,.14],HKK=[1,.06,.03,.018],HMAX=.13,HG=V(0,0,0),trunk0=(x,y,z)=>torso(x,y,z)-.3;
const hClr=GP.map(R=>R.map(q=>min(max(trunk0(q.x,q.y,q.z),.02),.2)));
const _a=V(0,0,0),_b=V(0,0,0),_c=V(0,0,0);
function hairStep(dt,t){if(fig!==ELLA)return withA({B:HERB,fig:ELLA},()=>hairStep(dt,t));fig.updateMatrixWorld(true);const bi=n=>skel.boneInverses[ix[n]],Hm=B.head.matrixWorld.clone().multiply(bi('head')),Cm=B.chest.matrixWorld.clone().multiply(bi('chest')),Ci=Cm.clone().invert();
 const tg=GP.map(R=>R.map((q,j)=>q.clone().applyMatrix4(Hm).lerp(_a.copy(q).applyMatrix4(Cm),HC[j])));
 if(!HS.on||HS.p[0][0].distanceTo(tg[0][0])>4){HS.p=tg.map(R=>R.map(q=>q.clone()));HS.o=tg.map(R=>R.map(q=>q.clone()));HS.on=true}
 // el pelo viaja con la cabeza y conserva solo parte de la inercia: no se pliega aunque el aparato vaya a tirones
 else if(HS.H){const M=Hm.clone().multiply(HS.H.clone().invert());for(let i=0;i<GN;i++)for(let j=1;j<HY.length;j++){const p=HS.p[i][j],o=HS.o[i][j];_a.copy(p).applyMatrix4(M).sub(p);const l=_a.length(),f=max(.72,1-.09/max(l,.01));_a.multiplyScalar(f);p.add(_a);o.add(_a)}}
 HS.H=Hm.clone();HG.set(0,1,0).transformDirection(Hm);HG.y-=1;const hmx=HMAX*(act?2.1:1);   // HG: cuánto difiere «abajo» para la cabeza y para el mundo
 const caps=[];for(const f of['','L']){const s=V(0,0,0).setFromMatrixPosition(B['arm'+f].matrixWorld),e=V(0,0,0).setFromMatrixPosition(B['fore'+f].matrixWorld),w=V(0,0,0).setFromMatrixPosition(B['hand'+f].matrixWorld);caps.push([s,e,.6],[e,w,.5])}
 HS.acc=min(HS.acc+dt,.05);const h=1/120;
 while(HS.acc>=h){HS.acc-=h;for(let i=0;i<GN;i++){const P=HS.p[i],O=HS.o[i],Tg=tg[i],G=GP[i];P[0].copy(Tg[0]);O[0].copy(Tg[0]);
  for(let j=1;j<HY.length;j++){const p=P[j],vx=(p.x-O[j].x)*.94,vy=(p.y-O[j].y)*.94,vz=(p.z-O[j].z)*.94,k=HKK[j],br=j*.00016*(still?0:1);O[j].copy(p);
   p.x+=vx+(Tg[j].x-p.x)*k+sin(t*1.3+i*.7+j*.4)*br;p.y+=vy+(Tg[j].y-p.y)*k+HG.y*.012*j;p.z+=vz+(Tg[j].z-p.z)*k+sin(t*1.7+i*.5)*br}
  for(let it=0;it<2;it++)for(let j=1;j<HY.length;j++){const p=P[j],l=G[j].distanceTo(G[j-1]);_a.copy(p).sub(P[j-1]);const d=_a.length()||.01;p.addScaledVector(_a,(l-d)/d*(it?1:.8));
   _b.copy(p).applyMatrix4(Ci);const c=hClr[i][j],q=trunk0(_b.x,_b.y,_b.z);if(q<c){const g=grad(trunk0,_b.x,_b.y,_b.z);_b.set(g[0],g[1],g[2]).transformDirection(Cm);p.addScaledVector(_b,min(c-q,.3))}
   for(const[s,e,r]of caps){_b.copy(e).sub(s);const u=clamp(_c.copy(p).sub(s).dot(_b)/_b.lengthSq(),0,1);_c.copy(s).addScaledVector(_b,u);_b.copy(p).sub(_c);const d=_b.length();if(d<r&&d>.01)p.addScaledVector(_b,(r-d)/d*.35)}
   _a.copy(p).sub(Tg[j]);const dv=_a.length(),mx=hmx*j;if(dv>mx)p.copy(Tg[j]).addScaledVector(_a,mx/dv)}}}
 // de la cadena a los huesos
 const inv=fig.matrixWorld.clone().invert(),fq=fig.getWorldQuaternion(Q()).invert(),hq=fq.clone().multiply(B.head.getWorldQuaternion(Q())),cq=fq.multiply(B.chest.getWorldQuaternion(Q()));
 for(let i=0;i<GN;i++){const W=HS.p[i].map(p=>p.clone().applyMatrix4(inv));for(let j=0;j<HY.length;j++){const k=min(j,HY.length-2),b=B['h'+i+'_'+j],base=hq.clone().slerp(cq,HC[j]);
  _a.copy(GP[i][k+1]).sub(GP[i][k]).normalize().applyQuaternion(base);_b.copy(W[k+1]).sub(W[k]).normalize();b.position.copy(W[j]);b.quaternion.setFromUnitVectors(_a,_b).multiply(base)}}}

