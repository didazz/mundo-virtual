/* ---------- pose: up = brazo bajado (0) o levantado (1); wv = fuerza del saludo; t = segundos ---------- */
const frame=(v,w)=>{v=v.clone().normalize();const u=new THREE.Vector3().crossVectors(v,w).normalize();return Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(u,v,new THREE.Vector3().crossVectors(u,v)))};
const toDir=(a,b)=>Q().setFromUnitVectors(a,V(...b).normalize()),hb=frame(hf.v,hf.w).invert(),ID=Q();
const K={armD:toDir(dU,[-.8,-2.15,-.12]),armU:toDir(dU,[-1.3,-1.85,.38]),foreD:toDir(dF,[-.04,-2.1,.42]),foreU:toDir(dF,[-.5,1.95,.65]),
 handD:frame(V(.02,-1,.22),V(1,.05,-.25)).multiply(hb),handU:frame(V(-.12,1,.12),V(.12,-.08,1)).multiply(hb)};
const via=(k,a,b)=>k<.5?a.clone().slerp(ID,k*2):ID.clone().slerp(b,k*2-1),ax=(x,y,z,a)=>Q().setFromAxisAngle(V(x,y,z),a);

const mir=q=>Q().set(q.x,-q.y,-q.z,q.w);
// brazo: up/wv saludo, sg balanceo adelante(-)/atrás(+), fl flexión extra del codo
// clavícula: el hombro sube y se adelanta con el brazo
function clav(f,a){const u=dU.clone().applyQuaternion(a),c=ax(0,0,1,-.5*ss(-.3,1,u.y)).multiply(ax(0,1,0,.28*ss(.3,1,u.z))),q=f?mir(c):c,i=q.clone().invert();B['cl'+f].quaternion.copy(q);for(const n of['sh','arm'])B[n+f].quaternion.premultiply(i)}
function armPose(sfx,up,wv,f,sg,fl,m){const sw=sin(f)*wv,lag=sin(f-.75)*wv,e1=ss(0,.85,up),e2=ss(.08,1,up),S=ax(1,0,0,sg*(1-e1)),F=ax(1,0,0,(sg-fl)*(1-e2));
 const a=ax(0,0,1,-.035*sw).multiply(S).multiply(via(e1,K.armD,K.armU)),fo=ax(.05,0,1,-.25*sw+.08*wv).multiply(F).multiply(via(e2,K.foreD,K.foreU)),ha=ax(.05,0,1,-.25*sw+.08*wv-.24*lag).multiply(F).multiply(via(e2,K.handD,K.handU));
 const rel=a.clone().invert().multiply(fo),cu=lerp(.3+.12*m,.04,e2)+.05*lag,L=sfx==='L',set=(n,q)=>B[n+sfx].quaternion.copy(L?mir(q):q);
 set('arm',a);set('sh',Q().slerp(a,.5));clav(sfx,a);set('fore',rel);set('e1',Q().slerp(rel,1/3));set('e2',Q().slerp(rel,2/3));set('hand',fo.clone().invert().multiply(ha));for(const[i,n]of FN.entries()){const c=cu*(.85+.12*i)*(1-e2*.5)+RUN*.9*(1-e2);set(n+'1',Q().setFromAxisAngle(hf.u,c));set(n+'2',Q().setFromAxisAngle(hf.u,c*1.25))}set('th',Q().slerp(THF,.25*(1-e2)+RUN*.4))}
let RUN=0;const THF=Q().setFromUnitVectors(hf.u.clone().multiplyScalar(.5).addScaledVector(hf.v,.8).normalize(),hf.u.clone().multiplyScalar(-.25).addScaledVector(hf.v,.62).addScaledVector(hf.w,.6).normalize());

// paso: p de 0 a 1 por pierna. Apoyo hasta ST (el pie va clavado a la cinta), luego vuelo
const ST=.6,MAXA=2.5;
let HUR=1,SWAY=1;   // vaivén de la cadera al andar
let AMP=0,look=0,lean=0;   // AMP = media zancada; look = giro de cabeza; lean = inclinación en las curvas
const step=p=>{const ST=lerp(.6,.4,RUN);let z,th,y=0,c;
 if(p<ST){z=lerp(AMP,-AMP,p/ST);th=p<.12?-.3*(1-RUN*.7)*(1-ss(0,.12,p)):.62*ss(.36,ST,p)**1.3;c=max(th,0)}
 else{const u=(p-ST)/(1-ST);z=lerp(-AMP,AMP,u*u*(3-2*u));th=u<.2?lerp(.62,.75,ss(0,.2,u)):lerp(.75,-.3,ss(.2,.95,u));th+=RUN*.75*sin(PI*min(1,u*1.25));y=(.42+1.7*RUN*(1-u))*sin(PI*u)**1.2;c=max(th,0)*(1-ss(0,.45,u))}
 const q=clamp(AMP/1.8,.45,1);return{z,th:th*q,y:y*q,c:c*q}};
const LB={};for(const k in LG){const[h,n,a,yw]=LG[k],P=fw(yw);LB[k]={a:n.distanceTo(h),b:a.distanceTo(n),tq:frame(n.clone().sub(h),P).invert(),sq:frame(a.clone().sub(n),P).invert(),off:h.clone().sub(BD.hips[1])}}
function ankle(k,p,m){const[,,A0,yb,yw,xw]=LG[k],s=step(p),th=s.th*m,yaw=lerp(yb,yw,m),F=fw(yaw),yq=ax(0,1,0,yaw-yb),pq=ax(1,0,0,th);
 const pz=(th<0?-.68:.8),piv=F.clone().multiplyScalar(pz),an=V(lerp(A0.x,xw,m),0,A0.z*(1-m)+s.z*m).add(piv).add(V(0,A0.y,0).sub(piv).applyQuaternion(pq));an.y+=s.y*m;return{an,F,yq,pq,th,s}}
const qi=q=>q.clone().invert();
function setLeg(k,hq,tq,sq,fq,toe){const rel=qi(tq).multiply(sq),th=qi(hq).multiply(tq);B['thigh'+k].quaternion.copy(th);B['hp'+k].quaternion.copy(Q().slerp(th,.5));B['shin'+k].quaternion.copy(rel);B['kna'+k].quaternion.copy(Q().slerp(rel,1/3));B['knb'+k].quaternion.copy(Q().slerp(rel,2/3));B['foot'+k].quaternion.copy(qi(sq).multiply(fq));B['toe'+k].quaternion.copy(qi(fq).multiply(toe))}
function legPose(k,p,m){const L=LB[k],{an,F,yq,pq,th,s}=ankle(k,p,m);
 const hq=B.hips.quaternion,H=L.off.clone().applyQuaternion(hq).add(B.hips.position),d=an.clone().sub(H),l=min(d.length(),(L.a+L.b)*.9995);d.normalize();
 const pp=F.clone().addScaledVector(d,-F.dot(d)).normalize(),ca=clamp((L.a**2+l*l-L.b**2)/(2*L.a*l),-1,1),kn=H.clone().addScaledVector(d,L.a*ca).addScaledVector(pp,L.a*sqrt(1-ca*ca));
 const tq=frame(kn.clone().sub(H),F).multiply(L.tq),sq=frame(H.clone().addScaledVector(d,l).sub(kn),F).multiply(L.sq),fq=pq.clone().multiply(yq),toe=ax(1,0,0,th-s.c*m).multiply(yq),inv=q=>q.clone().invert();
 setLeg(k,hq,tq,sq,fq,toe)}

// up,wv: saludo · t: segundos · m: 0 quieta, 1 andando · ph: fase del paso (pierna derecha)
function pose(up,wv,t,m=0,ph=0){const f=t*2*PI*1.55,sw=sin(f)*wv,lag=sin(f-.75)*wv,id=1-m,br=sin(t*1.7),sl=sin(t*.8)*id,w=ph*2*PI,c1=cos(w)*m,s1=sin(w)*m,c2=cos(2*w)*m,eu=(n,x,y,z)=>B[n].quaternion.setFromEuler(new THREE.Euler(x,y,z));
 // la pelvis baja en el doble apoyo, va hacia la pierna que carga y gira con el paso
 B.hips.position.copy(B.hips.userData.rest).add(V(.07*sl-.05*up*id-.13*s1,-.05*id+.012*br*id,.1*m));
 eu('hips',(.03+.13*RUN)*m,.13*c1*SWAY,.045*s1*SWAY);
 if(m){let y=B.hips.position.y;for(const[k,p]of[['R',ph],['L',ph+.5]]){const a=ankle(k,((p%1)+1)%1,m).an,h=LB[k].off.clone().applyQuaternion(B.hips.quaternion),x=h.x+B.hips.position.x-a.x,z=h.z+B.hips.position.z-a.z,R=(LB[k].a+LB[k].b)*.988;y=smin(y,a.y+sqrt(R*R-x*x-z*z)-h.y,.12)}B.hips.position.y=lerp(B.hips.position.y,y,m)+RUN*m*(-.3+.34*cos(4*PI*(ph-.45)))}
 eu('spine',.006*br+.025*m,.02*sl-.11*c1,-.012*sl+.022*up+.006*sw-.045*s1+lean);
 eu('chest',-.008*br,-.03*up-.12*c1+look*.25,.012*up+.008*sw-.012*s1);
 const euH=(x,y,z)=>{eu('neck',x*.4,y*.4,z*.4);eu('head',x*.6,y*.6,z*.6)};
 euH(.02*sin(t*1.1)*id+.03*up-.04*m+.012*c2,-.06*up+.05*sin(t*.55)*id+.1*c1+look,-.05*up-.02*lag+.02*sl+.012*s1);
 const rs=.34+.42*RUN,rf=.13+.12*RUN,rb=1.35*RUN*m;armPose('',up,wv,f,rs*c1+.07*m,.1*id+.04*m-rf*c1+rb,m);armPose('L',0,0,0,-rs*c1+.07*m,.1*id+.04*m+rf*c1+rb,m);
 legPose('R',((ph%1)+1)%1,m);legPose('L',(((ph+.5)%1)+1)%1,m);
}

// líneas y costuras apoyadas en la superficie
const trace=(f,x,y,sg=1)=>{let z=3.2*sg;for(let i=0;i<90;i++){const d=f(x,y,z);if(d<.002)break;z-=sg*d*.7;if(abs(z)>4)break}return z};
const line=(f,pts,r,mat,sg=1,lift=.01)=>{const c=new THREE.CatmullRomCurve3(pts.map(p=>V(p[0],p[1],0))),q=c.getPoints(40).map(p=>{const z=trace(f,p.x,p.y,sg),n=grad(f,p.x,p.y,z);return V(p.x+n[0]*lift,p.y+n[1]*lift,z+n[2]*lift)});
 const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q),70,r,6);const o=rig(g,mat);fig.add(o);return o};

