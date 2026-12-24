/* ---------- montaje por pasos, para enseñar el avance ---------- */
const TINT=[['#d8392f','#8c1f2e','Roja'],['#2f6f62','#1b4247','Verde'],['#f0a92e','#b0651f','Mostaza'],['#3a3646','#1d1a2a','Negra'],['#2b6f9c','#173e66','Azul']];
let jm,hm,hjm,nom='Ella',sil='ella';
/* ---------- él: el compañero ----------
 Mismo esqueleto y mismos movimientos que ella; el cuerpo, la ropa, el pelo y la cara son suyos. */
const hfig=new THREE.Group(),HB={},HFX={value:new Float32Array(9)},hFT=[mkFace(704,832),mkFace(1408,1664)];hFT.forEach(t=>t.he=1);S.add(hfig);hfig.scale.setScalar(1.05);hfig.position.set(7.4,0,-1.2);
for(const n of names){const b=HB[n]=new THREE.Bone(),p=BD[n][0];b.name=n;b.position.copy(B[n].userData.rest);b.userData.rest=b.position.clone();if(p)HB[p].add(b)}hfig.add(HB.root);
for(const f of['','L']){HB['cl'+f].position.x+=f?.2:-.2;HB['hand'+f].scale.setScalar(1.12)}
const hskel=new THREE.Skeleton(names.map(n=>HB[n]),skel.boneInverses.map(m=>m.clone()));let hmH;
// modela con las formas de él y lo cuelga de su esqueleto
const asHim=f=>()=>{const k=[B,fig,SKB,FX,BS];B=HB;fig=hfig;SKB=hskel;FX=HFX;BS=1.02;HE=1;try{f()}finally{[B,fig,SKB,FX,BS]=k;HE=0}};
const EL_STEPS=[
 ['compañero: cabeza',asHim(()=>{const g=nets(head,[-1.3,14.2,-1.4],[1.4,17.2,1.6],.056),p=g.attributes.position,f=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const q=loc(p.getX(i),p.getY(i),p.getZ(i));f.set([(q[0]+1.1)/2.2,(q[1]+1.3)/2.6,q[2]],i*3)}g.setAttribute('face',new THREE.BufferAttribute(f,3));drawFace(hFT[0],FACE0);hmH=toon('#f0b98c','#c98258',{map:hFT[0].t});add(g,hmH,.04,'head');
  const pi=toon('#f0b98c','#c98258');for(const s of[-1,1])add(nets(oido,s>0?[.72,15.25,-.4]:[-1.22,15.25,-.4],s>0?[1.26,16.2,.4]:[-.68,16.2,.4],.024),pi,.022,'head');
  // pliegues de la oreja, a tinta: el borde y el hueco de dentro
  {const c=cos(.42),n=sin(.42),ti=new THREE.MeshBasicMaterial({color:'#8f5236'}),en=(X,Y,Z,s)=>{const q=Z-.03;return V(s*(.87+X*c-q*n),Y-.09,X*n+q*c-.12)};
   for(const s of[-1,1])for(const[P,r]of[[[[.1,.06],[.075,.17],[-.01,.195],[-.085,.13],[-.105,.02],[-.08,-.1]],.0085],[[[.035,.09],[-.03,.085],[-.055,.0],[-.035,-.09],[.03,-.125],[.07,-.09]],.0095],[[[.105,-.0],[.085,-.05],[.1,-.09]],.0075]]){
    const L=P.map(([Z,Y])=>{let X=.14;for(let k=0;k<50;k++){const p=en(X,Y,Z,s),d=oidoL(p.x,p.y,p.z);if(d<.002)break;X-=d*.6}return en(X+.002,Y,Z,s).applyMatrix4(HM)});fig.add(rig(unos(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L),18,r,5)),ti,'head'))}}
  add(nets(mass,[-1.4,14.6,-1.6],[1.6,18.2,1.6],.058),toon('#5a3822','#2f1c14',{gloss:.35}),.035,'head')})],
 ['compañero: manos y camiseta',asHim(()=>{const m=toon('#f0b98c','#c98258');add(nets(skin,[-1.9,12.5,-1.3],[1.9,15.5,1.4],.075),m,.035,'neck');const h=nets(handR,[-6,10.2,1],[-3.5,12.6,3.6],.058);add(h,m,.035,'hand');
  const e=h.clone();e.deleteAttribute('skinIndex');e.deleteAttribute('skinWeight');for(const k of['position','normal'])for(let i=0,a=e.attributes[k];i<a.count;i++)a.setX(i,-a.getX(i));const I=e.index.array;for(let i=0;i<I.length;i+=3){const q=I[i];I[i]=I[i+1];I[i+1]=q}add(e,m,.035,'handL');
  add(nets(tee,[-1.9,9.8,-1.3],[1.9,14.3,1.5],.1),toon('#f6f1e6','#aeb4c8'),.03)})],
 ['compañero: pantalón',asHim(()=>{const g=nets(jeans,[-2.2,.9,-1.6],[2.7,10.4,1.6],.1);wrinkle(g,0);add(g,toon('#c7a878','#86673f',{wr:1}));add(nets(belt,[-1.9,9.6,-1.3],[1.9,10.3,1.3],.065),toon('#4a2f20','#2a1a14',{gloss:.6}),.03)})],
 ['compañero: cazadora',asHim(()=>{const g=nets(jacket,[-4.8,9.3,-1.9],[4.8,14.9,2.4],.092);wrinkle(g,1);hjm=toon('#2b6f9c','#173e66',{gloss:.6,wr:1});hjm.ti=4;add(g,hjm,.05,'jacket')})],
 ['compañero: zapatillas',asHim(()=>{add(nets(boots,[-1.9,.1,-1.1],[3.4,2,2.1],.078),toon('#f4f1ea','#a7a9bb',{gloss:.4}),.05,'boot');add(nets(soles,[-1.9,-.1,-1.1],[3.4,.5,2.1],.075),toon('#d9dbe2','#8d90a5'),.04,'boot');
  const ink=solid('#17131c'),wh=solid('#e9edf2'),th=solid('#7d5f3a'),j=jacketFull;
  for(const s of[-1,1]){const e=[];for(let y=10.2;y<=13.65;y+=.35)e.push([s*(opW(y)+.05),y]);line(j,e,.03,wh,1,.012);line(j,e.map(p=>[p[0]+s*.1,p[1]]),.012,ink,1,.004);
   line(j,[[s*1.0,11.0],[s*1.16,11.4],[s*1.3,11.85]],.022,ink);const b=s*.66+.08;line(jeans,[[b-.34,9.3],[b-.33,8.75],[b,8.6],[b+.33,8.75],[b+.34,9.3]],.015,th,-1,.006);line(jeans,[[b-.36,9.3],[b,9.28],[b+.36,9.3]],.016,th,-1,.006);
   line(jeans,[[s*.62+.08,9.75],[s*.8+.08,9.3],[s*1.02+.08,9.05]],.014,th,1,.006)}
  line(jacket,[[-1.35,13.1],[-.6,12.95],[0,12.9],[.6,12.95],[1.35,13.1]],.016,ink,-1,.004);line(jeans,[[.1,9.8],[.13,9.3],[.12,9.0],[.05,8.78]],.014,th,1,.006);
  for(const[A,yaw]of[[AR,-.16],[AL,.5]]){const M=new THREE.Matrix4().makeRotationY(yaw).setPosition(A[0],0,A[2]).scale(V(BS,1,BS));for(let i=0;i<4;i++){const p=[-.2,-.1,0,.1,.2].map(x=>{let y=1.7;const z=lerp(.95,.5,i/3);for(let q=0;q<60;q++){const d=bootL(x,y,z);if(d<.005)break;y-=d*.7}return V(x,y+.02,z)});fig.add(rig(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),10,.03,5).applyMatrix4(M),solid('#8b93a8'),'boot'))}}})]];
const steps=[
 ['cabeza',()=>{const g=nets(head,[-1.3,14.2,-1.4],[1.4,17.2,1.5],0.046),p=g.attributes.position,f=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const q=loc(p.getX(i),p.getY(i),p.getZ(i));f.set([(q[0]+1.1)/2.2,(q[1]+1.3)/2.6,q[2]],i*3)}g.setAttribute('face',new THREE.BufferAttribute(f,3));const f0=mkFace(1408,1664);drawFace(f0,FACE0);hm=toon('#fbc79c','#d98c68',{map:f0.t});add(g,hm,.04,'head')}],
 ['manos',()=>{const m=toon('#fbc79c','#d98c68');add(nets(skin,[-1.6,12.5,-1.2],[1.6,15.4,1.3],0.075),m,.035,'neck');const h=nets(handR,[-6,10.2,1],[-3.5,12.6,3.6],0.052);add(h,m,.035,'hand');
  const e=h.clone();e.deleteAttribute('skinIndex');e.deleteAttribute('skinWeight');for(const k of['position','normal'])for(let i=0,a=e.attributes[k];i<a.count;i++)a.setX(i,-a.getX(i));const I=e.index.array;for(let i=0;i<I.length;i+=3){const q=I[i];I[i]=I[i+1];I[i+1]=q}add(e,m,.035,'handL')}],
 ['camiseta',()=>{add(nets(tee,[-1.7,9.8,-1.2],[1.7,14.3,1.4],0.09),toon('#fffaf0','#b9bfd6'),.03)}],
 ['vaqueros',()=>{const jg=nets(jeans,[-2.2,1.2,-1.6],[2.7,10.4,1.6],0.084);wrinkle(jg,0);add(jg,toon('#3f66a6','#25386f',{wr:1}));add(nets(belt,[-1.8,9.6,-1.3],[1.8,10.3,1.3],0.055),toon('#6b3d22','#3b2018',{gloss:.6}),.03)}],
 ['cazadora',()=>{jm=toon(TINT[0][0],TINT[0][1],{gloss:.6,wr:1});const jk=nets(jacket,[-4.6,9.3,-1.8],[4.6,14.9,2.3],0.078);wrinkle(jk,1);add(jk,jm,.05,'jacket')}],
 ['botas',()=>{add(nets(boots,[-1.9,.1,-1.1],[3.3,2,2],0.068),toon('#b9763a','#74412a',{gloss:.7}),.05,'boot');add(nets(soles,[-1.9,-.1,-1.1],[3.3,.5,2],0.066),toon('#f3ead6','#a99f9c'),.04,'boot')}],
 ['detalles',()=>{const ink=solid('#17131c'),th=solid('#f0b45a'),mt=toon('#eef1f5','#8b93a8');
  const j=jacketFull;
  for(const s of[-1,1]){const e=[];for(let y=10.2;y<=13.65;y+=.35)e.push([s*(opW(y)+.05),y]);
   line(j,e,.03,solid('#dfe4ec'),1,.012);line(j,e.map(p=>[p[0]+s*.1,p[1]]),.012,ink,1,.004);
   line(j,[[s*.98,11.1],[s*1.12,11.5],[s*1.24,11.95]],.022,ink);line(j,[[s*1.03,11.08],[s*1.17,11.48],[s*1.29,11.93]],.014,solid('#dfe4ec'));
   line(jeans,[[s*.62+.08,9.75],[s*.78+.08,9.35],[s*1.0+.08,9.17],[s*1.2+.08,9.1]],.014,th,1,.006);
   // bolsillos traseros
   const b=s*.72+.08;line(jeans,[[b-.36,9.3],[b-.35,8.8],[b-.31,8.6],[b,8.44],[b+.31,8.6],[b+.35,8.8],[b+.36,9.3]],.015,th,-1,.006);line(jeans,[[b-.38,9.3],[b,9.28],[b+.38,9.3]],.016,th,-1,.006)}
  line(jacket,[[-1.2,13.15],[-.6,13],[0,12.95],[.6,13],[1.2,13.15]],.016,ink,-1,.004);
  line(jacket,[[0,12.9],[0,11.8],[0,10.5]],.014,ink,-1,.004);
  for(const s of[-1,1])line(jacket,[[s*1.08,10.12],[s*.6,10.12],[s*.05,10.12]],.012,ink,-1,.004);
  line(jeans,[[.1,9.8],[.13,9.3],[.12,9.0],[.05,8.78]],.014,th,1,.006);
  const bz=trace(belt,.06,9.98),bk=new THREE.Group();const fr=new THREE.TorusGeometry(.17,.035,8,4,PI*2).rotateZ(PI/4);const fa=n=>n.setAttribute('ao',new THREE.BufferAttribute(new Float32Array(n.attributes.position.count).fill(1),1));fa(fr);const bm=new THREE.Mesh(fr,toon('#f4d47c','#a8752c',{gloss:1}));fr.scale(1.15,1,1).translate(.06,9.98,bz+.03);fig.add(rig(fr,bm.material));
  // cordones
  for(const[A,yaw]of[[AR,-.16],[AL,.5]]){const M=new THREE.Matrix4().makeRotationY(yaw).setPosition(A[0],0,A[2]).scale(V(BS,1,BS));for(let i=0;i<5;i++){const y0=lerp(.98,1.45,0)+i*.0,z0=.34+i*.16,yy=y0;const p=[-.2,-.1,0,.1,.2].map(x=>{let y=1.7;const z=lerp(.95,.42,i/4);for(let q=0;q<60;q++){const d=bootL(x,y,z);if(d<.005)break;y-=d*.7}return V(x,y+.02,z)});fig.add(rig(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),12,.032,6).applyMatrix4(M),solid(i%2?'#fff3da':'#ffe9c4'),'boot'))}}
}],
 ['parque',buildWorld],
 ['melena',()=>{const g=nets(mass,[-1.6,12,-2.3],[1.6,17.3,1.4],0.1);fig.add(rig(g,toon('#a9692c','#7a4524'),'hair'));const q=hair();fig.add(rig(q,hairMat(),'hair'));fig.add(rig(thin(q,.16),shMat));const k=rig(q,hairInk(.05,.11),'hair');inks.push(k);fig.add(k)}],
 ...EL_STEPS];

const VIEW={front:[0,1.31,55,7.5],side:[1.45,1.31,55,7.5],back:[PI,1.28,55,7.5],face:[-.08,1.49,12.5,15.3]},focus=V(0,0,0);
let goal=null;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const extra=()=>max(0,document.querySelector('nav').offsetHeight-56);   // los botones en varias filas suben la figura
const fit=()=>{const h=innerHeight-extra(),a=innerWidth/h;return innerHeight/h*(a<.7?.7/a:1)};
const place=(v,now)=>{const[t,p,d,y]=VIEW[v];goal={t:t+fig.rotation.y,p,d:d*fit(),y:y*fig.scale.x};if(now||still){apply(goal);goal=null}};
const apply=g=>{ctl.target.set(focus.x,g.y,focus.z);cam.position.setFromSphericalCoords(g.d,g.p,g.t).add(ctl.target)};
let RES=1;   // nitidez: baja sola si el aparato no llega
const size=()=>{const r=max(1,min(devicePixelRatio||1,2)*RES);R.setPixelRatio(r);R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.setViewOffset(innerWidth,innerHeight,0,extra()/2,innerWidth,innerHeight);cam.updateProjectionMatrix();mats.forEach(m=>m.uniforms.px.value=r)};
addEventListener('resize',size);place('front',1);
ctl.addEventListener('start',()=>goal=null);
const load=document.getElementById('load');
for(let i=0;i<steps.length;i++){load.textContent=`Modelando: ${steps[i][0]} (${i+1} de ${steps.length})`;await new Promise(r=>setTimeout(r,20));steps[i][1]();pose(still?1:0,0,0);size();R.render(S,cam)}
load.remove();document.body.dataset.ready=1;

document.getElementById('views').onclick=e=>{const v=e.target.dataset.v;if(v){document.getElementById('faces').hidden=v!=='face';setCine(false);document.getElementById('faces').hidden=v!=='face';size();place(v);toggle('spin',false);AT.m='cam';AT.t=3}};
const opt={duo:true,walk:false,spin:false,ink:true,wire:false,bones:false};
function toggle(o,v){opt[o]=v;if(o==='duo')setDuo(v);if(o==='walk'){if(!v)dest=null;wanderT=0}document.querySelector(`[data-o=${o}]`).setAttribute('aria-pressed',v);ctl.autoRotate=opt.spin;inks.forEach(k=>k.visible=opt.ink&&!opt.wire);mats.forEach(m=>{if(!m.prop)m.wireframe=opt.wire});winks.forEach(k=>k.visible=opt.ink);bones.forEach(b=>b.visible=opt.bones)}
const more=document.getElementById('more');more.onclick=()=>{const v=more.getAttribute('aria-expanded')!=='true';more.setAttribute('aria-expanded',v);document.getElementById('opts').hidden=document.getElementById('tint').hidden=document.getElementById('acts').hidden=document.getElementById('views').hidden=!v;size()};
document.getElementById('opts').onclick=e=>{const o=e.target.dataset.o;if(o){toggle(o,!opt[o]);if(o==='spin'&&opt.spin&&CI.on)setCine(false),toggle('spin',true)}};
const tb=document.getElementById('tint');tb.innerHTML=TINT.map((t,i)=>`<button style="--c:${t[0]}" aria-label="Cazadora ${t[2].toLowerCase()}" aria-pressed="${!i}"></button>`).join('');
size();place('front',1);
tb.onclick=e=>{const i=[...tb.children].indexOf(e.target);if(i<0)return;jm.uniforms.b.value.set(TINT[i][0]);jm.uniforms.s.value.set(TINT[i][1]);jm.ti=i;[...tb.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
// ciclo: sube (0,8 s), saluda (2,6 s), baja (1 s) y descansa
let t0=null,greet=0,last=1;const CY=9,cyc=c=>[c<.8?ss(0,.8,c):1-ss(3.4,4.5,c),ss(.55,.95,c)*(1-ss(2.9,3.5,c))];
