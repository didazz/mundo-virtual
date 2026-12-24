/* ---------- comer y beber de cerca ----------
 Cada gesto tiene sus tiempos: coger, acercar, abrir la boca, morder o lamer, separarse y masticar. La cabeza va hacia la comida y los ojos la siguen. */
const calma=()=>{AT.co=AT.bo=AT.le=0;AT.ojo=null},haciaDelante=()=>V(sin(fig.rotation.y),0,cos(fig.rotation.y));
// inclina cuello y cabeza: p hacia abajo, y giro, r ladeo
function inclina(p,y=0,r=0){const q=u=>euq(p*u,y*u,r*u,'YXZ');B.neck.quaternion.premultiply(q(.4));B.head.quaternion.premultiply(q(.6));B.neck.updateMatrixWorld(true)}
const pulso=(t,a,b,c,d)=>ss(a,b,t)*ss(d,c,t);
// la lengua: sale e (0..1), a = arriba (+) o abajo (-), y = de lado
const LEN=new Map(),lenguaDe=g=>{let L=LEN.get(g);if(!L){const s=new THREE.SphereGeometry(1,18,12),p=s.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const w=.15-.025*z;x*=w;y=y*.055-(y>0?.03*Math.exp(-((x/.035)**2)):0)+.05*z*z*(z>0?-1:0);p.setXYZ(i,x,y,z*.42)}s.computeVertexNormals();L=pieza([[s,'#ee7f88']],{ink:inkM(.016),sh:0});S.add(L);LEN.set(g,L)}return L};
function lengua(e,a=0,y=0){AT.le=e;AT.la=a;AT.ly=y}
function ponLengua(){const e=AT.le||0;if(e<.04){const L=LEN.get(fig);if(L)L.visible=false;return}const L=lenguaDe(fig),m=B.head.matrixWorld.clone().multiply(skel.boneInverses[ix.head]).multiply(HM);L.visible=true;const q=Q(),p=V(0,0,0),s=V(1,1,1);m.decompose(p,q,s);L.scale.setScalar(s.x);q.multiply(euq(-(AT.la||0),AT.ly||0,0,'YXZ'));L.quaternion.copy(q);L.position.copy(V(0,-.625,.86).applyMatrix4(m)).addScaledVector(V(0,0,1).applyQuaternion(q),(lerp(-.34,.3,e))*s.x)}
// migas que caen
const MIGAS=[],_mg=new THREE.BoxGeometry(.07,.055,.06);function migas(p,c,n=5){for(let i=0;i<n;i++){const o=new THREE.Mesh(_mg,una('miga'+c,()=>new THREE.MeshBasicMaterial({color:c})));o.position.copy(p).add(V((rnd()-.5)*.25,-.08,(rnd()-.5)*.25));o.rotation.set(rnd()*3,rnd()*3,0);S.add(o);MIGAS.push({o,v:V((rnd()-.5)*1.6,rnd()*1.2,(rnd()-.5)*1.6),t:0})}}
function caenMigas(dt){for(let i=MIGAS.length;i--;){const m=MIGAS[i];m.t+=dt;m.v.y-=26*dt;m.o.position.addScaledVector(m.v,dt);m.o.rotation.x+=dt*7;if(m.t>.75){S.remove(m.o);MIGAS.splice(i,1)}}}
// el zumo se queda horizontal aunque el vaso se incline
function nivela(v,th){const o=v.liq.children[0],n=v.nivel??1,k=n.toFixed(3)+th.toFixed(2);if(v.nk===k)return;v.nk=k;if(!v.base){o.geometry=o.geometry.clone();v.base=o.geometry.attributes.position.array.slice()}const p=o.geometry.attributes.position,T=Math.tan(min(th,1.38));for(let i=0;i<p.count;i++)if(v.base[i*3+1]>.6)p.setY(i,clamp(1.2*n-v.base[i*3+2]*T,.01,1.46));p.needsUpdate=true;v.liq.visible=n>.03}
const inclinaVaso=c=>{const n=c.vaso.nivel??1;return c.vaso.liq?Math.atan((1.5-1.2*n)/.43):.35+.175*min(3.5,c.vaso.h/c.vaso.r/2)+.6*(1-n)};
// punto p de lo que se muerde, llevado a M, con el giro dado; devuelve dónde queda su base
const girada=(th,yw)=>euq(-th,fig.rotation.y+yw,0,'YXZ'),baseDe=(M,p,q)=>M.clone().sub(p.clone().applyQuaternion(q));
const GESTO={
 beber:{T:4.9,f(t,H,s,dt){const c=s.c,v=c.vaso,r=H.R[0],a=s.acc,g=agarraVaso(c),bebe=pulso(t,1.55,1.95,2.9,3.2),n=v.nivel??1,th0=inclinaVaso(c),trago=bebe*sin((t-1.7)*T2/.55);
  inclina(.13*pulso(t,.8,1.3,1.6,2)-(.1+.2*(1-n))*bebe+.018*trago);const M=boca().add(V(0,-.07,0)),th=(th0+.02)*pulso(t,1.2,1.85,2.85,3.3),q=alza(M.clone(),c,th),alto=g.clone().lerp(alza(M.clone(),c,0),.55).addScaledVector(haciaDelante(),.5);
  H.R=[tramo(t,[[0,r],[.5,g],[.68,g],[1.05,alto],[1.5,q],[2.95,q],[3.45,alto],[3.95,g],[4.1,g],[4.8,r]]),V(.85,.05,-.45),t>.38&&t<4.02?COGE:ABIERTA];
  v.mano=t>.6&&t<4.02;v.th=v.mano?th:0;AT.co=t>.8&&t<3.4?1:0;AT.bo=.26*pulso(t,1.3,1.5,2.9,3.05)+.3*pulso(t,3.3,3.45,3.65,3.85);AT.ojo=t>.2&&t<1.5?g.clone().lerp(M,ss(.8,1.3,t)*.6):null;AT.pa=.75*bebe;
  if(bebe>.6)v.nivel=max(0,n-dt*.32);if(t>3.7&&!a.ya){a.ya=1;say('sonrisa',1.4)}}},
 morder:{T:6.1,f(t,H,s){const c=s.c,B_=c.plato.b,a=s.acc,BO=bocados(c.plato.k),n=a.n0??=c.b,fz=haciaDelante(),ult=n>=BO.length-1,{x:cx,z:cz,y:cy,alto,mano:ma}=BO[min(n,BO.length-1)],dos=BO.manos>1,mete=pulso(t,1.52,1.72,1.86,2.0);
  inclina(.16*pulso(t,.2,.7,1.2,1.5)+.2*pulso(t,1.3,1.7,1.84,2.15)-.05*pulso(t,1.84,2.0,2.1,2.5)+.14*pulso(t,2.7,3.1,3.4,3.8));
  const M=boca(),en=PLA(B_.x0,.18),q0=girada(0,0),ver=-s.s*1.15*pulso(t,2.1,2.8,3.9,4.5),th=-.3*pulso(t,.8,1.4,2,2.5)+.22*pulso(t,2.1,2.7,3.9,4.5),R_=girada(th,ver),borde=V(cx,cy,cz+lerp(-.28,min(.33,ma.z1-cz-.06),mete)),muerde=baseDe(M.clone().addScaledVector(fz,.03+.3*ss(1.45,1.1,t)),borde,R_),pecho=M.clone().addScaledVector(fz,2.0).add(V(0,-2.35,0)),b=tramo(t,[[0,en],[.7,en],[1.45,muerde],[1.88,muerde],[2.6,pecho],[4.2,pecho],[5.0,en],[6.1,en]]),k=ss(0,.6,t)*ss(5.9,5.2,t),ab=!dos&&BO.plano;
  B_.mano=t>.62&&t<5.05;B_.P=b;B_.Q=B_.mano?R_:q0;const g=x=>V(x,ab?.02:ma.y,ab?ma.z1-.28:ma.z).applyQuaternion(B_.Q).add(b),an=ab?max(.05,-ma.x1-.22):ma.d,de=ab?[.16,.32,.4,.48]:PINZA.map((q,i)=>lerp(q,COGE[i],ss(.2,.75,ma.h)));
  H.R=[H.R[0].lerp(g(-an),k),ab?V(.5,.8,-.25):V(1,0,-.1),de];if(dos)H.L=[H.L[0].lerp(g(ma.i),k),V(-1,0,-.1),de];
  // si la cogía con las dos, mastica con ella en una mano: la otra, la del lado de la cámara, descansa y se ve el mordisco
  if(!ult&&dos){const l=s.s>0?'L':'R',sg=s.s>0?1:-1,u=pulso(t,2.0,2.6,3.9,4.7);H[l][0].lerp(deAqui(sg*REPOSO[0],MESA.y+.17,REPOSO[1]),u).add(V(0,.5*sin(PI*u),0));if(u>.35)H[l][2]=ABIERTA}
  AT.co=t>.8&&t<2.5?1:0;AT.bo=pulso(t,1.1,1.46,1.74,1.86);AT.bm=clamp(.55+alto,.85,1.6);AT.ojo=t<1.75||t>2.6&&t<3.5||t>4.3&&t<5?b.clone().add(V(0,.7,0)):null;
  if(t>1.84&&!a.ya){a.ya=1;c.b=n+1;if(!ult)B_.pon(c.b);else B_.visible=false;AT.ch=3;AT.lado=n%2?1:-1;migas(M.clone().addScaledVector(fz,.15),CARTA[c.plato.k].morder.color(cx,cy*2,cz),5)}
  if(ult&&t>1.84){const u=ss(1.9,2.6,t);H.R[0].lerp(deAqui(-REPOSO[0],MESA.y+.17,REPOSO[1]),u);H.L[0].lerp(deAqui(REPOSO[0],MESA.y+.17,REPOSO[1]),u);AT.ojo=null;if(t>3.4)a.t=9}else if(t>4.6&&!a.s){a.s=1;if(rnd()<.6)say('sonrisa',1.4)}}},
 picar:{T:3.7,f(t,H,s){const c=s.c,p=c.plato.p,P=CARTA[c.plato.lado].picar,a=s.acc,r=H.R[0],y=fig.rotation.y,g=PLA(p.position.x,.18+p.top,p.position.z),dos=P.L>.7;a.L??=P.L-.05;   // las largas, en dos bocados
  inclina(.1*pulso(t,.1,.5,.8,1.2)+.1*pulso(t,1.1,1.35,1.5,1.7)+.1*dos*pulso(t,1.85,2.05,2.15,2.4));const M=boca(),d=V(-.5,-.42,.76).normalize().applyAxisAngle(V(0,1,0),y),q=M.clone().addScaledVector(d,max(a.L,.34)+.02-.1*pulso(t,1.36,1.44,1.5,1.6)),lej=M.clone().addScaledVector(d,1.5);
  H.R=[tramo(t,[[0,r],[.5,g],[.66,g],[1.3,q],[1.54,q],[1.75,lej],[1.92,lej],[2.1,dos?q:lej],[2.2,dos?q:lej],[3.0,r],[3.7,r]]),V(.75,-.35,-.45),t>.45&&t<2.55?PINZA:ABIERTA];
  c.pinza=t>.6&&t<(dos?2.16:1.46);c.pL=a.L;c.pd=V(0,1,0).lerp(d.clone().negate(),ss(.62,1.2,t)).normalize();AT.co=t>.8&&t<2.4?1:0;AT.bo=.62*pulso(t,1.05,1.28,1.38,1.46)+.55*dos*pulso(t,1.85,2.02,2.08,2.18);AT.ojo=t<1.2?H.R[0].clone():null;
  if(t>.6&&!a.ya){a.ya=1;c.p--;p.quedan(c.p)}if(t>1.44&&!a.b){a.b=1;if(dos)a.L*=.48;AT.ch=dos?.35:1.5;AT.lado=1;migas(M.clone().addScaledVector(d,.1),P.color,2)}if(t>2.14&&!a.f){a.f=1;AT.ch=1.5}}}};

/* ---------- lo que se lame: lametones de abajo arriba y, si queda algo que morder, mordiscos ---------- */
function conHelado(t,dt){if(!held){if(AT.co||AT.bo||AT.le||AT.ojo)calma();AT.ch=max(0,(AT.ch||0)-dt);const s=AT.baja;if(s){s.w-=dt*1.5;if(s.w>0&&!sit&&!busy())mano('',s.T.clone().applyAxisAngle(V(0,1,0),fig.rotation.y).add(fig.position),V(.7,.4,-.25),PINZA,ss(0,1,s.w));else AT.baja=null;if(s.G&&!AT.baja)S.remove(s.G)}return}if(AT.baja?.G)S.remove(AT.baja.G);AT.baja=null;const h=held,F_=CARTA[h.s].lamer,pasos=F_.toca.length,lame=h.n<F_.lam,P=lame?4.9:4.6;h.t+=dt;h.w=min(1,(h.w||0)+dt*2.2);AT.ch=max(0,(AT.ch||0)-dt);
 const libre=!busy()&&RUN<.3&&!(CH.on&&CH.who===+(fig!==LEAD));h.c=h.t<0?0:h.c||0;if(h.t>=0&&(libre&&(facing===null||dest)||h.c>.3))h.c+=dt;const u=h.c,co=!busy()||!FLIPS.has(act.name)?1:0,fz=haciaDelante(),y=fig.rotation.y;h.a=(h.a??1)+(co-(h.a??1))*(1-Math.exp(-dt*9));if(!co)h.c=0;
 calma();fig.updateMatrixWorld(true);const k=lame?pulso(u,.25,1.0,2.75,3.4):pulso(u,.25,1.05,1.75,2.4),[hc,rc]=toque(h.s,h.n),th=(lame?.42+.05*h.n:.6)*k,L=[1.05,1.9];
 // la cabeza baja hacia el helado y sube con cada lametón
 let e=0,sube=0;if(lame)for(const a of L){const v=(u-a)/.72;if(v>0&&v<1){e=max(e,pulso(v,0,.2,.82,1));sube+=ss(.12,.85,v)*ss(1,.9,v)}}
 inclina(co*(k*(lame?.17:.12)),0,co*k*.11);const M=boca();if(lame)inclina(co*(.09*e-.2*sube*e));
 const mu=lame?0:pulso(u,1.12,1.3,1.42,1.55),U=V(0,cos(th),-sin(th)).applyAxisAngle(V(0,1,0),y),b=V(0,-sin(th),-cos(th)).applyAxisAngle(V(0,1,0),y),q=M.clone().addScaledVector(U,-hc-(lame?.1+.1*(sube*e*2-1)*e:0)).addScaledVector(b,-rc-(lame?.27:lerp(.3,-.22,mu)));
 const s=fig.scale.x,r=deAqui(-1.2,(11.35+B.hips.position.y-9)*s,2.15),ag=clamp(hc-.72,F_.fin,0);h.g=(h.g||0)+(ag-(h.g||0))*(1-Math.exp(-dt*4));const T=(h.t<0&&h.de?h.de.clone().lerp(r,ss(-.7,0,h.t)):r.lerp(q,k)).addScaledVector(U,h.g);h.pz=(h.pz||0)+((h.n>F_.pinza?1:0)-(h.pz||0))*(1-Math.exp(-dt*4));mano('',T,V(.9,0,-.25).lerp(V(.5,.8,-.25),h.pz),h.n>F_.pinza?PINZA:COGE,h.w*h.a);h.th=th;h.T=T;
 AT.co=k>.2&&co?1:0;if(co&&k>.05&&u<2.6)AT.ojo=T.clone().addScaledVector(U,hc-h.g);
 if(lame){lengua(e*co,-.42+.6*sube);if(u>2.95&&u<3.65)lengua(.42*pulso(u,2.95,3.1,3.45,3.65)*co,.4,.55*sin((u-3.3)*7));AT.pa=.45*pulso(u,2.7,3,3.8,4.2)}
 else{AT.bo=pulso(u,.85,1.1,1.4,1.52)*co;AT.bm=1.25}
 if(u>(lame?2.25:1.48)&&!h.ya){h.ya=1;h.n++;if(h.n>=pasos){const resto=F_.pinza<0;if(!lame)migas(M,F_.color(0,0,hc,-rc),4);if(resto)h.G.pon(pasos);else S.remove(h.G);held=null;calma();AT.baja={G:resto&&h.G,th,g:h.g,T:T.clone().sub(fig.position).applyAxisAngle(V(0,1,0),-fig.rotation.y),w:1};   // la mano baja poco a poco
  AT.ch=1.8;say('sonrisa',2.5);return}h.G.pon(h.n);if(!lame){AT.ch=2.3;AT.lado=h.n%2?1:-1;migas(M.clone().addScaledVector(fz,.12),F_.color(0,0,hc,-rc),5)}}
 if(u>P){h.c=0;h.ya=0;if(rnd()<.55)say(pick(['sonrisa','sonrisa','risa']),1.4)}
 if(!HE_.st&&facing===null&&u>0&&u<dt*1.5&&primerPlano(fig,P*2+1.6))h.c=-1.6}   // espera a que llegue la cámara

/* ---------- primeros planos: la cámara se acerca a quien come ---------- */
const PRI={q:null,t:0,pausa:0,k:0,m:1,mesa:false,base:0,x:0,z:0,y:11};
// se llama desde el que come
function primerPlano(q,T){if(PRI.t>0||PRI.pausa>0||F||hold||keys.size||dest||CH.on||CH.sig||PRI.q&&PRI.q!==q&&rnd()<.4)return false;PRI.q=q;PRI.t=T;PRI.pausa=T+8;PRI.mesa=!!sit;PRI.y=(sit?11.35:14.75)*q.scale.x;PRI.x=q.position.x;PRI.z=q.position.z;
 PRI.base=sit?sit.yaw??sit.M.ry-sit.s*HALF:q.rotation.y;PRI.m=sit&&!sit.M.libre?sit.s:1;return true}
function planoStep(dt){PRI.pausa-=dt;if(PRI.t>0){const P=PRI.q.position,v=hypot(P.x-PRI.x,P.z-PRI.z);PRI.x=P.x;PRI.z=P.z;PRI.t-=dt;if(v>1.5*dt||F||driving()||CH.on||(PRI.mesa&&!sit))PRI.t=0}PRI.k+=((PRI.t>0?1:0)-PRI.k)*(1-Math.exp(-dt*2.2))}
