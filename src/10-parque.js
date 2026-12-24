/* ---------- el parque ----------
 Plano fijo (norte = -z): plaza redonda con fuente, cuatro caminos, un paseo circular; al noreste, el café y la heladería; al suroeste, el cine; al noroeste, la pista de baile.
 solids: árboles, círculos por dónde no se pasa (lo demás sale de su malla, ver 10a-fisica) · occ: lo que taparía a la cámara [x, z, radio, altura desde, hasta] */
const HP=PI/2,solids=[],props=[],occ=[],BOUND=101,PARK=116;
function buildWorld(){
 const ones=g=>(g.setAttribute('ao',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(1),1)),g),tm=(a,b,o)=>{const m=toon(a,b,o);m.prop=true;return m},INK='#17131c';
 // lo de un mismo material y sector va en una sola malla: pocas llamadas de dibujo, y lo que queda fuera de cuadro no se dibuja
 const bins=new Map(),put=(x,z,ry,parts,s=1)=>{const M=new THREE.Matrix4().makeRotationY(ry).setPosition(x,0,z).scale(V(s,s,s));for(const[g,m]of parts){const e=(g.index?g.toNonIndexed():g.clone()).applyMatrix4(M);const q=hypot(x,z)<30?8:Math.floor((Math.atan2(x,z)+PI)/(PI/4))%8,k=m.uuid+q;if(!bins.has(k))bins.set(k,[m,[]]);bins.get(k)[1].push(e)}const G=new THREE.Object3D();G.position.set(x,0,z);G.rotation.y=ry;G.scale.setScalar(s);G.updateMatrixWorld(true);if(s===1&&!parts.arbol)registra(G,parts.flatMap(([g])=>volumen(g)));return G};
 const merge=L=>{const g=new THREE.BufferGeometry();for(const[k,n]of[['position',3],['normal',3],['ao',1]]){const a=new Float32Array(L.reduce((s,e)=>s+e.attributes[k].array.length,0));let o=0;for(const e of L){a.set(e.attributes[k].array,o);o+=e.attributes[k].array.length}g.setAttribute(k,new THREE.BufferAttribute(a,n))}return g};
 const tex=(w,h,rx,ry,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
 const flat=(g,m,y,x=0,z=0,ry=0)=>{const o=new THREE.Mesh(g,m);o.rotation.set(-PI/2,0,ry);o.position.set(x,y,z);world.add(o)};
 // suelo: césped, plaza, caminos y paseo
 flat(new THREE.CircleGeometry(230,96),new THREE.MeshBasicMaterial({map:tex(256,256,26,26,g=>{g.fillStyle='#86c46c';g.fillRect(0,0,256,256);g.strokeStyle='#5ea054';g.lineWidth=5;g.lineCap='round';for(const[x,y]of[[40,60],[170,40],[110,150],[215,190],[50,220]]){g.beginPath();g.moveTo(x-10,y-14);g.lineTo(x-3,y);g.lineTo(x,y-20);g.lineTo(x+4,y);g.lineTo(x+12,y-12);g.stroke()}})}),-.12);
 const tile=(rx,ry,k)=>new THREE.MeshBasicMaterial({map:tex(512,512,rx,ry,g=>{const[a,b,c,d]=k?['#eac9a0','#e0b98b','#f1d6b2','#dcb084']:['#f3dfb8','#ecd2a2','#f8e9cb','#eacb98'];g.fillStyle=a;g.fillRect(0,0,512,512);for(const[x,y,q]of[[0,0,b],[256,256,c],[128,256,d]]){g.fillStyle=q;g.fillRect(x,y,256,256)}g.strokeStyle='#8d6a48';g.lineWidth=5;g.strokeRect(0,0,512,512);g.beginPath();g.moveTo(0,256);g.lineTo(512,256);g.moveTo(256,0);g.lineTo(256,256);g.moveTo(128,256);g.lineTo(128,512);g.moveTo(384,256);g.lineTo(384,512);g.stroke()})}),ink=solid(INK),kerb=solid('#fffaf0');
 // cada zona pavimentada lleva bordillo: primero todos los bordes y luego todos los suelos, así las uniones quedan abiertas
 const road=(w,l,x,z,ry,k=1)=>{for(const[e,m,y]of[[2.1,ink,-.1],[1.8,kerb,-.09],[.3,ink,-.08]])flat(new THREE.PlaneGeometry(w+e*2,l),m,y,x,z,ry);flat(new THREE.PlaneGeometry(w,l+1.5),tile(w/13,(l+1.5)/13,k),-.055,x,z,ry)};
 for(const[e,m,y]of[[2.1,ink,-.1],[1.8,kerb,-.09],[.3,ink,-.08]]){flat(new THREE.CircleGeometry(45.5+e,96),m,y);flat(new THREE.RingGeometry(86-e,98+e,128),m,y)}
 const ringG=new THREE.RingGeometry(86,98,128,1),ru=ringG.attributes.uv;for(let i=0;i<ru.count;i++){const x=ringG.attributes.position.getX(i),y=ringG.attributes.position.getY(i);ru.setXY(i,x/196+.5,y/196+.5)}flat(ringG,tile(15,15,1),-.06);
 flat(new THREE.CircleGeometry(45.5,96),tile(7,7,0),-.05);
 for(const a of[0,1,2,3])road(13,42,sin(a*HP)*65.5,cos(a*HP)*65.5,a*HP);
 for(const a of[0,1,2,3])road(13,34,sin(a*HP)*114,cos(a*HP)*114,a*HP);
 // explanada de los locales, abierta a la plaza
 {const at=r=>[r*Math.SQRT1_2,-r*Math.SQRT1_2];road(30,11,...at(48.5),-PI/4,1);for(const[e,m,y]of[[2.1,ink,-.1],[1.8,kerb,-.09],[.3,ink,-.08]])flat(new THREE.PlaneGeometry(68+e*2,28+e*2),m,y,...at(64),-PI/4);flat(new THREE.PlaneGeometry(68,28),tile(5.2,2.2,0),-.052,...at(64),-PI/4)}
 // entradas al cine y a la pista
 for(const L of[CINE,PISTA])road(13,8,...[44.5].flatMap(d=>[L.x/62*d,L.z/62*d]),L.ry,1);
 // árboles
 const bark=tm('#8a5a36','#553222'),lf=[tm('#4faa5a','#23705a'),tm('#e9853a','#a84a35'),tm('#77bd4b','#3a8052')],trunk=ones(new THREE.CylinderGeometry(.75,1.15,10,12).translate(0,5,0));
 const blob=(x,y,z,q,D)=>{const g=new THREE.IcosahedronGeometry(1,D),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i),k=q*(1+.07*sin(a*6+x)*sin(b*6+y)*sin(c*6+z)*2);p.setXYZ(i,a*k+x,b*k+y,c*k+z)}return ones(g)};
 const crownD=D=>[blob(0,15,0,5.2,D),blob(3.6,12.5,1.2,3.6,D-1),blob(-3.7,12.8,-.6,3.7,D-1),blob(.4,12.4,-3.4,3.4,D-1),blob(-.6,12,3.3,3.2,D-1)],crown=crownD(4),far_=crownD(3);
 const tree=(x,z,c)=>{const G=put(x,z,(x*7+z*13)%6.28,Object.assign([[trunk,bark],...(hypot(x,z)>100?far_:crown).map(q=>[q,lf[c]])],{arbol:1}));solids.push({x,z,r:8.3});props.push({G,x,z,r:7});occ.push([x,z,7.2,8.4,20.6],[x,z,1.3,0,9])};
 // alamedas a los dos lados de cada camino
 for(let a=0;a<4;a++)for(const s of[-1,1])for(const d of[57,75]){const c=cos(a*HP),n=sin(a*HP);if(a===1&&s===1||a===2&&s===-1||a===0&&s===-1&&d>60)continue;const X=n*d+c*s*19,Z=c*d-n*s*19;if([CINE,PISTA].some(L=>[-15,15].some(x=>{const p=L.at(x,17);return hypot(p[0]-X,p[1]-Z)<17})))continue;tree(X,Z,0)}   // la entrada al cine y a la pista, sin árboles pegados
 // corona exterior, a intervalos iguales y con hueco en las cuatro salidas
 for(let i=0;i<24;i++)if(i%6)tree(sin(i/24*PI*2)*110,cos(i/24*PI*2)*110,i%2?2:0);
 // farolas: en las entradas de la plaza y a lo largo de los caminos
 const iron=tm('#3a3646','#1d1a2a',{gloss:.6}),glow=tm('#fff2b0','#f0c65a'),lampP=[[ones(new THREE.CylinderGeometry(.9,1.1,1,12).translate(0,.5,0)),iron],[ones(new THREE.CylinderGeometry(.25,.35,20,10).translate(0,11,0)),iron],[ones(new THREE.SphereGeometry(1.5,20,14).translate(0,22,0)),glow],[ones(new THREE.ConeGeometry(1.5,1,14).translate(0,23.8,0)),iron]];
 const lamp=(x,z)=>{put(x,z,0,lampP);occ.push([x,z,1.3,0,24.5,24])};
 for(let a=0;a<4;a++)for(const s of[-1,1])for(const[d,l]of[[42,10.5],[66,9.6],[84,9.6]]){const c=cos(a*HP),n=sin(a*HP);if(d>66||!(a===1&&s===1||a===2&&s===-1))lamp(n*d+c*s*l,c*d-n*s*l)}
 // bancos en el borde de la plaza, mirando al centro
 const wood=tm('#d8392f','#8c1f2e'),bx=(w,h,d,x,y,z)=>ones(new THREE.BoxGeometry(w,h,d).translate(x,y,z)),benchP=[[bx(13,.4,1.4,0,4.3,.9),wood],[bx(13,.4,1.4,0,4.3,-.8),wood],[bx(13,1.2,.35,0,6.2,-1.9),wood],[bx(13,1.2,.35,0,8,-2.2),wood],[bx(.6,8.6,.6,-5.4,4.3,-1.7),iron],[bx(.6,8.6,.6,5.4,4.3,-1.7),iron],[bx(.6,4.3,.6,-5.4,2.1,1.2),iron],[bx(.6,4.3,.6,5.4,2.1,1.2),iron]];
 for(const q of[0,2,3])for(const o of[-1,1]){const a=PI/4+q*HP+o*.29,x=sin(a)*40.5,z=cos(a)*40.5;{const G=put(x,z,a+PI,benchP);G.nom='banco';for(const k of[-2.7,2.7])silla(G,[x-cos(a)*k,z+sin(a)*k],a+PI,{banco:1,x:k,g:G})}for(const k of[-4.5,-1.5,1.5,4.5]){const bx_=x+cos(a)*k,bz_=z-sin(a)*k;occ.push([bx_,bz_,2.2,0,8.4])}}
 // papeleras, una entre cada pareja de bancos salvo en la entrada de los locales
 const bin=[[ones(new THREE.CylinderGeometry(1.1,.9,3.6,14).translate(0,2.1,0)),iron],[ones(new THREE.CylinderGeometry(1.25,1.25,.4,14).translate(0,4,0)),lf[2]]];
 for(const q of[0,2,3]){const a=PI/4+q*HP;put(sin(a)*41.5,cos(a)*41.5,0,bin);}
 // fuente
 const st=tm('#f6efe2','#a9a4b8'),wa=tm('#6fd0e0','#3a9ab8',{gloss:.7}),ft=(...p)=>ones(new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),48));
 put(0,-26,0,[[ft([8.4,0],[8.6,.6],[8,1],[8,3],[8.5,3.3],[8.5,4],[7.5,4],[7.5,2.6]),st],[ones(new THREE.CylinderGeometry(7.6,7.6,.3,48).translate(0,3,0)),wa],[ft([1.6,3],[1,4.5],[.8,8],[3.6,9.6],[3.8,10.1],[3.4,10.1],[0,9.4]),st],[ones(new THREE.SphereGeometry(1.1,20,14).scale(1,1.5,1).translate(0,11,0)),wa]]);
 occ.push([0,-26,8.6,0,4.2],[0,-26,3.9,8,12.8]);
 // parterre redondo al sureste: seto bajo y flores en anillos
 const hedge=tm('#3f9153','#1f5f4b'),soil=tm('#7a4d33','#4d2c22'),fl=[tm('#f5c93b','#c98a1e'),tm('#e2557a','#9c2f58'),tm('#fff6e6','#c9b8c9')],F_=[[ones(new THREE.TorusGeometry(8.4,1.1,10,56).rotateX(PI/2).scale(1,1.25,1).translate(0,1.1,0)),hedge],[ones(new THREE.CylinderGeometry(7.8,7.8,.8,40).translate(0,.4,0)),soil]];
 for(const[r,n,c]of[[6.2,22,0],[4.2,15,1],[2.2,8,2],[.1,1,0]])for(let i=0;i<n;i++){const a=i/n*PI*2;F_.push([ones(new THREE.SphereGeometry(.62,10,8).scale(1,.75,1).translate(sin(a)*r,1.75+(6.2-r)*.12,cos(a)*r)),fl[c]])}
 put(46,46,0,F_);occ.push([46,46,9,0,2.6]);
 locales({tex,flat,tile});ocio({tex,flat,rotulo:(G,w,h,x,y,z,ry,txt,bg,fg)=>{const f=g=>{g.fillStyle=bg;g.fillRect(0,0,512,512);g.font='118px Bangers, Impact, sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=12;g.strokeStyle='#17131c';g.strokeText(txt,256,70);g.fillStyle=fg;g.fillText(txt,256,70)},t=tex(512,Math.round(512*h/w),1,1,f),o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));document.fonts?.load('40px Bangers').then(()=>{f(t.image.getContext('2d'));t.needsUpdate=true}).catch(()=>{});o.position.set(x,y,z);o.rotation.y=ry;G.add(o)}});
 // seto que cierra el parque, abierto en las cuatro salidas
 for(let a=0;a<4;a++){const g=new THREE.TorusGeometry(121,2.6,8,70,HP-.17).rotateX(PI/2).scale(1,1.5,1).translate(0,2.6,0);put(0,0,-a*HP-.085-(HP-.17)*0,[[ones(g),hedge]])}
 for(const[m,L]of bins.values()){const g=merge(L);g.computeBoundingSphere();g.boundingSphere.radius+=16;   // margen para la sombra
  const k=new THREE.Mesh(g,inkM(.07)),s=new THREE.Mesh(thin(g,.3),shMat);winks.push(k);world.add(new THREE.Mesh(g,m),k,s)}
 solids.sort((a,b)=>a.r-b.r);   // en los huecos estrechos manda lo más grande
 // edificios al fondo
 const win=c=>tex(128,128,1,1,g=>{g.fillStyle=c[0];g.fillRect(0,0,128,128);g.fillStyle=c[1];g.fillRect(34,30,60,68);g.strokeStyle=c[2];g.lineWidth=5;g.strokeRect(34,30,60,68)}),BC=[['#7fc3c8','#d9f2ea','#2b5d70'],['#f0b98a','#fff0cf','#8a4b3d'],['#9fb2dd','#e5edff','#3d4a80'],['#e58f7d','#ffe3cf','#7c3038']].map(c=>[win(c),c]);
 for(let i=0;i<30;i++){const a=i/30*6.283,d=158+((i*53)%23),w=26+((i*17)%9),h=34+((i*41)%47),[t,c]=BC[(i*7)%4],g=new THREE.BoxGeometry(w,h,18),u=g.attributes.uv,f=[2,Math.round(w/8),Math.round(h/9)];for(let k=0;k<u.count;k++){const sd=k<8;u.setXY(k,k>=8&&k<16?.02:u.getX(k)*(sd?f[0]:f[1]),k>=8&&k<16?.02:u.getY(k)*f[2])}
  g.translate(0,h/2,0);const m=new THREE.MeshBasicMaterial({map:t}),dk=new THREE.MeshBasicMaterial({map:t,color:'#b9b4d6'}),G=new THREE.Group(),e=new THREE.LineSegments(new THREE.EdgesGeometry(g),new THREE.LineBasicMaterial({color:INK}));G.add(new THREE.Mesh(g,[dk,dk,m,m,m,m]),e);G.position.set(sin(a)*d,-.05,cos(a)*d);G.rotation.y=a+PI;world.add(G)}
}

