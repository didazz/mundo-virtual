/* ---------- esqueleto ---------- */
const Q=()=>new THREE.Quaternion(),vv=a=>V(...a),hp=(a,b)=>vv(WR).addScaledVector(hf.u,a).addScaledVector(hf.v,b);
// nombre: [padre, articulación, punta]
const BD={root:[null,V(0,0,0)],hips:['root',V(.05,9,-.05),V(.03,10.2,0)],spine:['hips',V(.03,10.2,0),V(0,12,0)],chest:['spine',V(0,12,0),V(0,14.2,-.15)],
 neck:['chest',V(0,13.9,-.2),V(.02,14.5,-.12)],head:['neck',V(.02,14.5,-.12),V(.04,16.6,.1)],
 cl:['chest',V(-.3,13.5,.1),vv(SR)],sh:['cl',vv(SR)],arm:['cl',vv(SR),vv(ER)],e1:['arm',vv(ER)],e2:['arm',vv(ER)],fore:['arm',vv(ER),vv(WR)],hand:['fore',vv(WR),hp(0,.92)]};
const FN=['i','m','r','p'];FG.forEach(([a,b,c,l],k)=>{const m=hp(lerp(a,c,.55),b+l*.5);BD[FN[k]+'1']=['hand',hp(a,b),m];BD[FN[k]+'2']=[FN[k]+'1',m,hp(c,b+l)]});BD.th=['hand',hp(.2,.25),hp(.62,.95)];
for(const n of['cl','sh','arm','e1','e2','fore','hand','th',...FN.flatMap(f=>[f+'1',f+'2'])]){const[p,a,b]=BD[n],m=v=>v&&V(-v.x,v.y,v.z);BD[n+'L']=[p==='chest'?p:p+'L',m(a),m(b)]}
// piernas: [cadera, rodilla, tobillo, giro del pie al modelar, giro al andar, x del pie al andar]
const LG={R:[vv(HR),vv(KR),vv(AR),-.16,-.07,-.47],L:[vv(HL),vv(KL),vv(AL),.5,.1,.62]},fw=a=>V(sin(a),0,cos(a));
for(const k in LG){const[h,n,a,yw]=LG[k],ball=V(a.x,.25,a.z).addScaledVector(fw(yw),.78);BD['hp'+k]=['hips',h];BD['thigh'+k]=['hips',h,n];BD['kna'+k]=['thigh'+k,n];BD['knb'+k]=['thigh'+k,n];BD['shin'+k]=['thigh'+k,n,a];BD['foot'+k]=['shin'+k,a,ball];BD['toe'+k]=['foot'+k,ball,ball.clone().addScaledVector(fw(yw),.75)]}
GP.forEach((R,i)=>R.forEach((q,j)=>BD['h'+i+'_'+j]=['root',q]));
const names=Object.keys(BD),ix=Object.fromEntries(names.map((n,i)=>[n,i]));let B={};
for(const n of names){const[p,at]=BD[n],b=B[n]=new THREE.Bone();b.name=n;b.position.copy(at);if(p){b.position.sub(BD[p][1]);B[p].add(b)}b.userData.rest=b.position.clone()}
fig.add(B.root);fig.updateMatrixWorld(true);const skel=new THREE.Skeleton(names.map(n=>B[n]));
const hairW=(a,y)=>{const w={},h=ss(15,15.75,y),u=clamp((a+GA)/(2*GA),0,1)*(GN-1),i=min(GN-2,Math.floor(u)),f=u-i;let j=0;while(j<HY.length-2&&y<HY[j+1])j++;const t=clamp((HY[j]-y)/(HY[j]-HY[j+1]),0,1);
 if(h>0)w.head=h;for(const[g,p]of[[i,1-f],[i+1,f]])for(const[n,q]of[[j,1-t],[j+1,t]])if(p*q*(1-h)>1e-4)w['h'+g+'_'+n]=p*q*(1-h);return w};
// pesos: cuánto sigue cada vértice a cada hueso
const dU=vv(ER).sub(vv(SR)).normalize(),dF=vv(WR).sub(vv(ER)).normalize(),bis=dF.clone().add(dU).normalize();
function weights(x,y,z,mode){const w={},put=(n,v)=>{if(v>1e-4)w[n]=(w[n]||0)+v};let k=1;
 if(mode==='handL'){for(const[n,v]of Object.entries(weights(-x,y,z,'hand')))w[n+'L']=v;return w}
 if(mode==='boot'){const k=x<.3?'R':'L',L=LG[k],t=(x-L[2].x)*sin(L[3])+(z-L[2].z)*cos(L[3]),up=ss(1.2,1.65,y),q=ss(.58,.98,t);put('shin'+k,up);put('foot'+k,(1-up)*(1-q));put('toe'+k,(1-up)*q);return w}
 if(mode==='hand'){const p=V(x,y,z).sub(vv(WR)),a=p.dot(hf.u),b=p.dot(hf.v),th=b<1.1?ss(.26,.62,a):0;let k=0,q=9;FG.forEach(([x,y,c,l],i)=>{const d=abs(a-lerp(x,c,clamp((b-y)/l,0,1)));if(d<q){q=d;k=i}});
  const[,by,,ln]=FG[k],q1=ss(by-.14,by+.1,b)*(1-th),q2=ss(by+ln*.5-.1,by+ln*.5+.1,b);put('th',th);put('hand',1-th-q1);put(FN[k]+'1',q1*(1-q2));put(FN[k]+'2',q1*q2);return w}
 if(mode==='head'){return{head:1}}
 if(mode==='neck'){const h=ss(14,15,y),e=max(0,2*h-1),f=1-abs(2*h-1);put('head',e);put('neck',f);k-=e+f}
 if(mode==='hair')return hairW(hAng(x,z),y);
 if(mode==='jacket'&&abs(x)>1.1){const sf=x>0?'L':'';x=-abs(x);const p=V(x,y,z),a=ss(.3,.75,torso(x,y,z))*ss(-.2,.45,p.clone().sub(vv(SR)).dot(dU))*(b0=>ss(b0,b0-.4,x))(lerp(-1.56,-1.0,ss(10.9,12.7,y)));
  if(a>0){const q=clamp(p.sub(vv(ER)).dot(bis)+.5,0,1)*3,c=['arm','e1','e2','fore'],i=min(2,Math.floor(q)),t=q-i;const A=max(0,2*a-1),H=1-abs(2*a-1);put('sh'+sf,H);put(c[i]+sf,A*(1-t));put(c[i+1]+sf,A*t);k-=A+H}}
 const g=ss(9.6,7.6,y);   // de la cadera a cada pierna
 if(g>0){const d=cone(x,y,z,HR,KR,.86,.52)-cone(x,y,z,HL,KL,.86,.52),l=y<7.3?+(x>.15):ss(-.22,.22,d);
  const A=max(0,2*g-1),H=1-abs(2*g-1);for(const[n,v]of[['R',1-l],['L',l]]){const q=clamp((KR[1]+.55-y)/1.1,0,1)*3,i=min(2,Math.floor(q)),c=['thigh','kna','knb','shin'];put('hp'+n,k*H*v);put(c[i]+n,k*A*v*(1-(q-i)));put(c[i+1]+n,k*A*v*(q-i))}k*=1-A-H}
 const a=ss(9.9,11.4,y),c=ss(11.3,12.9,y);put('hips',k*(1-a));put('spine',k*a*(1-c));put('chest',k*a*c);return w}
// arrugas: a cada vértice, la articulación que manda, su distancia al pliegue y si cae en la cara interior
function wrinkle(g,top){const p=g.attributes.position,W=new Float32Array(p.count*4),inE=dF.clone().sub(dU).normalize(),rad=(q,c,ax)=>{const e=q.clone().sub(c);return e.addScaledVector(ax,-e.dot(ax)).normalize()};
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),sd=x>0?1:0;let best=[0,0,0,0];const c=(s,inn,f,id)=>{if(f>best[2])best=[s,inn,f,id]};
  if(top){const q=V(-abs(x),y,z),t=torso(x,y,z),e=vv(ER),s=q.clone().sub(e).dot(bis),h=vv(SR),u=q.clone().sub(h).dot(dU);c(s,rad(q,e,bis).dot(inE),ss(1.35,.15,abs(s))*ss(.3,.5,t),sd);c(u,rad(q,h,dU).dot(V(-.75,.66,0)),ss(1.0,0,abs(u-.2))*ss(-.9,-1.3,q.x)*.9,2+sd);c(y+.35*x,.35,ss(1.5,.1,abs(y-11.2))*ss(.42,.3,t),8)}
  else{const k=cone(x,y,z,HR,KR,.86,.52)<cone(x,y,z,HL,KL,.86,.52)?'R':'L',[h,n,,yw]=LG[k],id=k==='R'?0:1,F=fw(yw),e=V(x,0,z);c(y-n.y,-e.clone().sub(V(n.x,0,n.z)).normalize().dot(F),ss(1.5,.2,abs(y-n.y)),4+id);c(y-8.5+(x-h.x)*(id?-.35:.35),e.sub(V(h.x,0,h.z)).normalize().dot(F),ss(1.2,.1,abs(y-8.6)),6+id)}
  W.set(best,i*4)}
 g.setAttribute('wk',new THREE.BufferAttribute(W,4))}
const TB={};for(const k in LG)TB[k]=[LG[k][1].clone().sub(LG[k][0]).normalize(),LG[k][2].clone().sub(LG[k][1]).normalize()];
let SKB=skel;const HERB=B;function flexes(){const an=(a,b)=>Math.acos(clamp(a.dot(b),-1,1)),f=FX.value,dn=V(0,-1,0);['','L'].forEach((x,i)=>{const L=i?q=>mir(q):q=>q;f[i]=clamp((an(dU,dF.clone().applyQuaternion(L(B['fore'+x].quaternion)))-.25)/1.5,0,1.15);f[2+i]=clamp((an(dn,dU.clone().applyQuaternion(L(B['arm'+x].quaternion)))-.45)/1.5,0,1.1)});
 ['R','L'].forEach((k,i)=>{f[4+i]=clamp((an(TB[k][0],TB[k][1].clone().applyQuaternion(B['shin'+k].quaternion))-.12)/1.3,0,1.15);f[6+i]=clamp((an(TB[k][0],TB[k][0].clone().applyQuaternion(B['thigh'+k].quaternion))-.15)/1.1,0,1.1)});
 f[8]=clamp(2*Math.acos(clamp(abs(B.spine.quaternion.w*B.chest.quaternion.w-B.spine.quaternion.x*B.chest.quaternion.x-B.spine.quaternion.y*B.chest.quaternion.y-B.spine.quaternion.z*B.chest.quaternion.z),0,1))/1.1,0,.42)}
const rig=(g,m,mode='body')=>{if(!g.attributes.skinIndex){const he=HE;HE=0;   // los pesos se reparten siempre con el cuerpo de referencia
  const p=g.attributes.position,I=new Uint16Array(p.count*4),W=new Float32Array(p.count*4);
  for(let i=0;i<p.count;i++){const e=Object.entries(weights(p.getX(i),p.getY(i),p.getZ(i),mode)).sort((a,b)=>b[1]-a[1]).slice(0,4),t=e.reduce((a,b)=>a+b[1],0);e.forEach(([n,v],k)=>{I[i*4+k]=ix[n];W[i*4+k]=v/t})}
  g.setAttribute('skinIndex',new THREE.BufferAttribute(I,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(W,4));HE=he}
 const o=new THREE.SkinnedMesh(g,m);o.bind(SKB,new THREE.Matrix4());o.frustumCulled=false;return o};
const add=(g,m,w=.05,mode='body')=>{const mk=k=>mode?rig(g,k,mode):new THREE.Mesh(g,k),o=mk(m);fig.add(o);if(mode)fig.add(rig(thin(o.geometry,.22),shMat));if(w){const k=mk(inkM(w,!!g.attributes.wk));inks.push(k);fig.add(k)}return o};
// huesos visibles (botón «Huesos»)
const bones=[];for(const n of names){const[,a,b]=BD[n];if(!b)continue;const d=b.clone().sub(a),l=d.length(),g=new THREE.ConeGeometry(min(.2,l*.16),l,4).translate(0,l/2,0),m=(c,wf=false)=>new THREE.MeshBasicMaterial({color:c,wireframe:wf,depthTest:false,transparent:true,opacity:wf?1:.8});
 const G=new THREE.Group();G.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());const x=[new THREE.Mesh(g,m('#ffd84a')),new THREE.Mesh(g,m('#17131c',true)),new THREE.Mesh(new THREE.SphereGeometry(min(.15,l*.2),12,8),m('#d8392f'))];x.forEach((e,i)=>{e.renderOrder=9+i;G.add(e)});G.visible=false;B[n].add(G);bones.push(G)}

