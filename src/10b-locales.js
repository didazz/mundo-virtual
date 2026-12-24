/* ---------- los locales del noreste: café con sala y heladería ----------
 Coordenadas del local: x a lo largo de la fachada, z hacia la plaza. La sala se abre como una casa de muñecas: al entrar, el tejado se recoge
 y cada pared baja cuando la cámara queda detrás de ella. */
const CAFE={d:62,ry:-PI/4,x0:-34.5,x1:10.5,z0:-18,z1:10,puerta:-12};CAFE.x=CAFE.d*Math.SQRT1_2;CAFE.z=-CAFE.x;
const cafeAt=(x,z)=>[CAFE.x+cos(CAFE.ry)*x+sin(CAFE.ry)*z,CAFE.z-sin(CAFE.ry)*x+cos(CAFE.ry)*z],cafeIn=(x,z)=>{x-=CAFE.x;z-=CAFE.z;return[cos(CAFE.ry)*x-sin(CAFE.ry)*z,sin(CAFE.ry)*x+cos(CAFE.ry)*z]};
// mesas: R radio · D del centro a quien está sentado · E al que se pone en pie · C de la persona al centro de su silla
const MESA={R:3.4,D:2.7,E:5,C:3.1,y:7.2},MESAS=[{x:-24,z:3.6},{x:0,z:3.6}],SILLA_Y=4.4,LADO=4.6,PAREDES=[],SOL2=[];let TEJADO=null,BARRA=null,PUESTO=null,dentro=false;
const VCM=toon('#ffffff','#8b7aa2',{vc:1,gloss:.35});VCM.prop=true;const VCI=inkM(.055);
const unos=g=>{g.setAttribute('ao',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(1),1));return g};
// une piezas de colores en una malla con su tinta y su sombra
function pieza(L,o={}){const G=new THREE.Group(),P=L.map(([g,c])=>[g.index?g.toNonIndexed():g,new THREE.Color(c)]),n=P.reduce((s,[g])=>s+g.attributes.position.count,0),g=new THREE.BufferGeometry(),pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3);let i=0;
 for(const[q,c]of P){pos.set(q.attributes.position.array,i*3);nor.set(q.attributes.normal.array,i*3);for(let k=0;k<q.attributes.position.count;k++)col.set([c.r,c.g,c.b],(i+k)*3);i+=q.attributes.position.count}
 g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));unos(g);G.col=L.flatMap(([g])=>volumen(g));return vestir(G,g,o)}
function vestir(G,g,o={}){g.computeBoundingSphere();const m=new THREE.Mesh(g,VCM);G.add(m);if(o.ink!==0){const k=new THREE.Mesh(g,o.ink||VCI);winks.push(k);G.add(k)}if(o.sh!==0){const s=new THREE.Mesh(thin(g,.12),shMat);s.frustumCulled=false;G.add(s)}G.malla=m;return G}
const caja=(w,h,d,x,y,z,rx=0)=>{const g=new THREE.BoxGeometry(w,h,d);if(rx)g.rotateX(rx);return g.translate(x,y,z)},cil=(a,b,h,x,y,z,n=16)=>new THREE.CylinderGeometry(a,b,h,n).translate(x,y,z),bola=(r,x,y,z,sy=1)=>new THREE.SphereGeometry(r,16,12).scale(1,sy,1).translate(x,y,z);
const enLocal=(G,x=0,z=0,ry=0)=>{const[a,b]=cafeAt(x,z);G.position.set(a,0,b);G.rotation.y=CAFE.ry+ry;world.add(G);if(G.col)registra(G);return G};
const tapa=(x,z,r,lo,hi)=>{const[a,b]=cafeAt(x,z),o=[a,b,r,lo,hi];o.cafe=1;occ.push(o)};
function locales({tex,flat,tile}){
 const{x0,x1,z0,z1,puerta:pu}=CAFE,W='#f3d9a8',W2='#2f7f79',WD='#b9793f',DK='#3a2a35',RD='#d8392f',CR='#fff3dc',ST='#cbd5de',IR='#3a3646',H=25,xm=(x0+x1)/2,zm=(z0+z1)/2,lx=x1-x0,lz=z1-z0;
 const plano=(w,h,x,y,z,m)=>{const[a,b]=cafeAt(x,z);flat(new THREE.PlaneGeometry(w,h),m,y,a,b,CAFE.ry)};
 plano(lx,lz,xm,-.045,zm,new THREE.MeshBasicMaterial({map:tex(256,256,lx/8,lz/8,g=>{g.fillStyle='#f7ead0';g.fillRect(0,0,256,256);g.fillStyle='#c9856a';g.fillRect(0,0,128,128);g.fillRect(128,128,128,128);g.strokeStyle='#8a5648';g.lineWidth=3;g.strokeRect(0,0,128,128);g.strokeRect(128,128,128,128)})}));
 // paredes: grupo que baja, con su normal hacia fuera
 const pared=(L,n,p)=>{const G=enLocal(pieza(L,{sh:0}));const a=CAFE.ry,N_=[cos(a)*n[0]+sin(a)*n[1],-sin(a)*n[0]+cos(a)*n[1]];PAREDES.push({G,n:N_,p:cafeAt(...p),k:1});return G};
 const letrero=(G,w,h,x,y,z,ry,f)=>{const t=tex(512,Math.round(512*h/w),1,1,f),o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));document.fonts?.load('40px Bangers').then(()=>{f(t.image.getContext('2d'));t.needsUpdate=true}).catch(()=>{});o.position.set(x,y,z);o.rotation.y=ry;G.add(o);return o};
 const L=[[caja(lx,H,.8,xm,H/2,z0),W],[caja(lx+.2,6,1.1,xm,3,z0),W2]];for(const y of[12,15.6])L.push([caja(19,.4,1.6,-20.5,y,z0+1.2),WD]);
 for(let i=0;i<10;i++){L.push([cil(.5,.4,.95,-29+i*1.85,12.7,z0+1.2,10),i%3?CR:RD],[cil(.42,.42,i%2?1.9:1.4,-29+i*1.85,16.6,z0+1.2,10),['#4faa5a','#e9853a','#6fd0e0','#d8392f'][i%4]])}
 const back=pared(L,[0,-1],[xm,z0]);back.nom='fondo';
 letrero(back,11,7.6,-2.2,13.6,z0+.5,0,g=>{const w=512,h=354;g.fillStyle='#2a2230';g.fillRect(0,0,w,h);g.strokeStyle='#b9793f';g.lineWidth=18;g.strokeRect(9,9,w-18,h-18);g.fillStyle='#ffd84a';g.font='58px Bangers, Impact, sans-serif';g.textAlign='center';g.fillText('MENÚ',w/2,76);g.fillStyle='#fff3dc';g.font='40px Bangers, Impact, sans-serif';g.textAlign='left';[['Café','1,50'],['Zumo','2,50'],['Refresco','2,20'],['Burger y patatas','9,00']].forEach(([a,b],i)=>{g.textAlign='left';g.fillText(a,40,140+i*54);g.textAlign='right';g.fillText(b,w-40,140+i*54)})});
 const lado=(x,s)=>{const G=pared([[caja(.8,H,lz,x,H/2,zm),W],[caja(1.1,6,lz+.2,x,3,zm),W2],[caja(.5,5.4,7,x-s*.45,13,-2),WD]],[s,0],[x,zm]);letrero(G,6.2,4.6,x-s*.75,13,-2,-s*HP,s>0?g=>{g.fillStyle='#6fc6d8';g.fillRect(0,0,512,380);g.fillStyle='#f5c93b';g.beginPath();g.arc(380,100,52,0,7);g.fill();g.fillStyle='#3f9153';g.beginPath();g.moveTo(0,380);g.lineTo(0,260);g.quadraticCurveTo(160,150,300,270);g.quadraticCurveTo(420,200,512,280);g.lineTo(512,380);g.fill()}:g=>{g.fillStyle='#fff3dc';g.fillRect(0,0,512,380);g.fillStyle='#d8392f';g.beginPath();g.moveTo(150,130);g.lineTo(340,130);g.lineTo(315,290);g.lineTo(175,290);g.fill();g.lineWidth=20;g.strokeStyle='#d8392f';g.beginPath();g.arc(345,200,42,-1.4,1.6);g.stroke();g.strokeStyle='#17131c';g.lineWidth=9;for(const x of[205,245,285]){g.beginPath();g.moveTo(x,105);g.bezierCurveTo(x-22,80,x+22,60,x,30);g.stroke()}})};
 lado(x0,-1);lado(x1,1);
 // fachada: zócalo, ventanales, puerta abierta y toldo
 const a=pu-6,b=pu+6,F_=[[caja(a-x0,5.5,.8,(a+x0)/2,2.75,z1),W2],[caja(x1-b,5.5,.8,(x1+b)/2,2.75,z1),W2],[caja(lx,5.4,.8,xm,22.3,z1),W]];for(const x of[x0+.4,a-.3,b+.3,x1-.4])F_.push([caja(1,19.8,1,x,9.9,z1),WD]);for(const x of[(x0+a)/2,(b+x1)/2])F_.push([caja(.4,14,.4,x,12.8,z1),WD]);
 for(const[p,q]of[[x0,a],[b,x1]])F_.push([caja(q-p,.6,1.5,(p+q)/2,5.7,z1),WD]);
 for(let i=0;i<20;i++){const w=lx/20,x=x0+w*(i+.5),c=i%2?CR:RD;F_.push([caja(w,.35,4.6,x,20.8,z1+2.5,.34),c],[caja(w,1.2,.3,x,19.4,z1+4.6),c])}
 pared(F_,[0,1],[xm,z1]).nom='fachada';
 TEJADO=pieza([[caja(lx+2,1.2,lz+2,0,H+.6,lz/2),WD],[caja(15,5,.7,pu-xm,H+3.6,lz+.2),IR]],{sh:0});enLocal(TEJADO,xm,z0).nom='tejado';
 letrero(TEJADO,14,4.2,pu-xm,H+3.6,lz+.62,0,g=>{g.fillStyle='#fff3dc';g.fillRect(0,0,512,154);g.font='122px Bangers, Impact, sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=12;g.strokeStyle='#17131c';g.strokeText('CAFÉ',256,84);g.fillStyle='#d8392f';g.fillText('CAFÉ',256,84)});
 // barra en L, con cafetera, grifo y taburetes para el camarero
 const B_=[[caja(21.5,9,2,-20.2,4.5,-9),W2],[caja(22.4,.7,2.8,-20.2,9.35,-9),WD],[caja(4.6,3,2.2,-28.2,11.2,-9),ST],[caja(5,.6,2.6,-28.2,12.9,-9),RD],[cil(.16,.16,2.4,-10.6,10.9,-9,8),ST],[caja(.4,.4,1.3,-10.6,12,-8.6),ST],[bola(1.1,-13.2,10,-9,.9),'#e9853a'],[cil(1.4,1,.6,-13.2,9.95,-9),CR]];for(let i=0;i<10;i++)B_.push([caja(.3,7.4,.2,-30+i*2.15,4.4,-7.95),WD]);
 (BARRA=enLocal(pieza(B_))).nom='barra';
  for(const x of[-26,-17,-8,2])for(const z of[-8.5,2.5])tapa(x,z,6.8,0,21);
 // plantas en las esquinas
 for(const[x,z]of[[7.6,-15]]){enLocal(pieza([[cil(1.2,.9,2.4,0,1.2,0),'#c9654a'],[bola(1.5,0,4,0,1.35),'#4faa5a'],[bola(1,.9,5.4,.3,1.1),'#77bd4b']]),x,z)}
 // mesas y sillas
 for(const M of MESAS){enLocal(pieza([[cil(MESA.R,MESA.R,.4,0,MESA.y-.2,0,36),CR],[cil(MESA.R+.06,MESA.R+.06,.24,0,MESA.y-.32,0,36),RD],[cil(.35,.35,6.8,0,3.5,0,12),IR],[cil(1.0,1.25,.35,0,.18,0,20),IR],[cil(.3,.36,.9,0,MESA.y+.45,0,10),'#6fd0e0'],[bola(.42,0,MESA.y+1.35,0),'#e2557a']]),M.x,M.z).nom='mesa';M.G=COL[COL.length-1];M.at=cafeAt;M.ry=CAFE.ry;
  M.s=[-1,1].map(s=>{const c=[[caja(2.7,.4,2.7,0,SILLA_Y-.2,0),RD],[caja(2.7,2.3,.35,0,7.6,-1.45),RD]];for(const u of[-1,1])c.push([caja(.32,8.6,.32,u*1.15,4.3,-1.4),IR],[caja(.32,4,.32,u*1.15,2,1.1),IR]);const G=enLocal(pieza(c),M.x+s*(MESA.D+MESA.C-.4),M.z,-s*HP);G.nom='silla';return{s,G,M,u:MESA.D+MESA.C-.4,v:null}})}
 // sombra del café: solo cae hacia fuera, así la sala queda limpia
 {const dx=-SUN.x/SUN.y*H,dz=-SUN.z/SUN.y*H,E=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(p=>cafeAt(...p)),I=[],cx=E.reduce((s,p)=>s+p[0],0)/4,cz=E.reduce((s,p)=>s+p[1],0)/4;for(let i=0;i<4;i++){const p=E[i],q=E[(i+1)%4],mx=(p[0]+q[0])/2-cx,mz=(p[1]+q[1])/2-cz,l=hypot(q[0]-p[0],q[1]-p[1]),nx=(q[1]-p[1])/l,nz=-(q[0]-p[0])/l,s=Math.sign(nx*mx+nz*mz);if((nx*dx+nz*dz)*s<=0)continue;const r=[q[0]+dx,q[1]+dz],t=[p[0]+dx,p[1]+dz];for(const v of[p,q,r,p,r,t])I.push(v[0],0,v[1])}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(I,3));const m=new THREE.Mesh(g,shMat);m.frustumCulled=false;world.add(m)}
 heladeria({pared,letrero,plano,tile})}
const SABOR={fresa:['Fresa','#f48fa8'],choco:['Chocolate','#7a4a30'],vainilla:['Vainilla','#ffe9a8'],menta:['Menta','#8fe0bd']},HEL={x:25.6,z:-4.4,cola:[22.6,28.6],zc:2.9};
function heladeria({letrero}){const PK='#f7b6c6',MT='#9fe0cf',CR='#fff6e6',WD='#b9793f',ST='#cbd5de',x0=13,x1=31,xm=22,L=[[caja(18,22,.8,xm,11,-15),MT],...[x0,x1].flatMap(x=>[[caja(.8,22,5,x,11,-12.5),MT],[caja(.8,9,8,x,4.5,-6),MT]]),[caja(18,8.8,.8,xm,4.4,-.4),PK],[caja(19,.6,3.2,xm,9.1,-1.2),CR],[caja(18,2.1,.8,xm,20.85,-1.6),PK],[caja(20,1.1,15.6,xm,22.5,-8),CR],[caja(.6,13,.6,x0+.1,15.5,-1.2),CR],[caja(.6,13,.6,x1-.1,15.5,-1.2),CR],[caja(8.4,.5,2.4,17.8,9.6,-1.3),ST]];
 for(let i=0;i<9;i++){L.push([caja(2,.35,2.6,x0+1+i*2,20.2,.1,.34),i%2?CR:PK],[caja(2,1.1,.3,x0+1+i*2,19.2,1.35),i%2?CR:PK],[caja(.9,6.6,.2,x0+1.4+i*1.9,4.2,.1),i%2?CR:MT])}
 Object.values(SABOR).forEach(([,c],i)=>L.push([bola(.95,14.8+i*2,9.9,-1.3,.85),c]));
 // cucurucho gigante en el tejado
 L.push([new THREE.CylinderGeometry(2.1,.3,6,16).translate(xm,26,-6),'#e0a458'],[bola(2.5,xm,30,-6),'#f48fa8'],[bola(2,xm,33,-6),'#fff6e6'],[bola(.6,xm,35.1,-6),'#d8392f']);
 const G=PUESTO=enLocal(pieza(L));G.nom='heladeria';letrero(G,12,3.3,xm,24.7,-.2,0,g=>{g.fillStyle='#fff6e6';g.fillRect(0,0,512,140);g.font='104px Bangers, Impact, sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=11;g.strokeStyle='#17131c';g.strokeText('HELADOS',256,76);g.fillStyle='#e2557a';g.fillText('HELADOS',256,76)});
 for(const x of[17.5,26.5]){const[a,b]=cafeAt(x,-8.5);occ.push([a,b,6.8,0,22])}{const[a,b]=cafeAt(xm,-6);occ.push([a,b,2.4,22,36])}}
// lo que estorba a la cámara: con los nuestros dentro, el café no cuenta porque se abre
let occD=null;const occ_=()=>dentro?occD??=occ.filter(o=>!o.cafe):occ;
function casa(dt){const P=LEAD.position,[x,z]=cafeIn(P.x,P.z),C=CAFE;dentro=x>C.x0&&x<C.x1&&z>C.z0&&z<C.z1+.4;const k=1-Math.exp(-dt*7);
 for(const W of PAREDES){const o=dentro&&(cam.position.x-W.p[0])*W.n[0]+(cam.position.z-W.p[1])*W.n[1]>-2.5?.03:1;W.k+=(o-W.k)*k;if(abs(W.k-o)<.004)W.k=o;W.G.scale.y=W.k}
 TEJADO.k=(TEJADO.k??1)+((dentro?0:1)-(TEJADO.k??1))*k;TEJADO.scale.z=max(.02,TEJADO.k);TEJADO.visible=TEJADO.k>.03}
/* ---------- lo que se come y se bebe ---------- */
// malla de una forma, con el color según el punto
const COMI=inkM(.028),comida=(f,lo,hi,h,color)=>{const g=nets(f,lo,hi,h);unos(g);const p=g.attributes.position,c=new Float32Array(p.count*3),q=new THREE.Color();for(let i=0;i<p.count;i++){q.set(color(p.getX(i),p.getY(i),p.getZ(i)));c.set([q.r,q.g,q.b],i*3)}g.setAttribute('color',new THREE.BufferAttribute(c,3));return g};
const memo={},una=(k,f)=>memo[k]??=f();
// cada mordisco es una media luna: dónde cae, mirando desde quien come (-z)
const MORD=[[0,-.86],[-.42,-.52],[.42,-.5],[0,-.12],[-.42,.3],[.4,.3]];
const burger=n=>una('b'+n,()=>{const disco=(x,y,z,r,a,b)=>smax(hypot(x,z)-r,abs(y-(a+b)/2)-(b-a)/2,.08),corte=(x,z)=>{let d=-9;for(let i=0;i<n;i++){const a=x-MORD[i][0],b=z-MORD[i][1];d=max(d,.42+.03*cos(Math.atan2(a,b)*11)-hypot(a,b))}return d};return comida((x,y,z)=>{const w=.05*sin(Math.atan2(x,z)*9);let d=min(disco(x,y,z,.68,0,.27),disco(x,y-w,z,.78,.27,.35),disco(x,y,z,.72,.35,.56),smax(max(abs(x),abs(z))-.6,abs(y-.59)-.035,.03),smax(ell(x,y,z,[0,.62,0],[.72,.5,.72]),.62-y,.06));return n?max(d,corte(x,z)):d},[-1,-.1,-1],[1,1.25,1],.05,(x,y,z)=>{const c=n&&corte(x,z)>-.06;return y<.27?c?'#fbe3b0':'#e0a04e':y<.355?c?'#a8dd7c':'#6cc04a':y<.55?c?'#a85f3c':'#7a3f26':y<.635?'#ffc933':c?'#fbe3b0':'#e8a850'})});
// helado por pasos: seis tandas de lametones y tres mordiscos al barquillo. [altura a la que toca la boca, radio ahí]
const NLAM=6,LAM=[[1.4,.43],[1.36,.41],[1.24,.34],[1.02,.42],[.88,.47],[.72,.45],[.42,.4],[.08,.31],[-.32,.2]],helado=(s,n)=>una('h'+s+n,()=>{const c=SABOR[s][1],r2=[.44,.42,.35,.22,0,0,0,0,0][n],y2=[1.42,1.4,1.34,1.27,0,0,0,0,0][n],r1=[.52,.52,.52,.51,.5,.44,.36,0,0][n],y1=[.82,.82,.82,.81,.76,.66,.52,0,0][n],top=[.55,.55,.55,.55,.55,.55,.55,.18,-.22][n];return comida((x,y,z)=>{const a=Math.atan2(x,z);let d=smax(cone(x,y,z,[0,-.85,0],[0,.6,0],.05,.44),y-top-(n>6?.05*sin(a*5)+.16*z:0),n>6?.015:.04);if(r1){d=min(d,ell(x,y,z,[0,y1,0],[r1,r1*.92,r1]));if(n<6)d=min(d,smax(hypot(x,z)-.51-.04*sin(a*7),abs(y-.6)-.08,.06))}if(r2)d=smin(d,ell(x,y,z,[.02,y2,.02*n],[r2,r2,r2]),.05);
 if(n>0&&n<6){const g=[0,1.36,1.24,1.05,.92,.78][n];d=smax(d,.3-hypot(hypot(x*.62,y-g),z+[0,.62,.6,.72,.72,.68][n]),.05)}   // el surco que deja la lengua
 return d},[-.8,-1.05,-.8],[.8,2.1,.8],.055,(x,y,z)=>y>.5&&n<7||hypot(x,z)>.47?c:n>5&&hypot(x,z)<.3&&y>top-.12?c:sin((x*cos(.7)+y)*16)*sin((y-z)*16)>.35?'#b8752f':'#e0a458')});
const vaso=k=>{const G=new THREE.Group(),l={zumo:'#ff9d2e',refresco:'#5a2a22'}[k];if(!l){vestir(G,una('taza',()=>pieza([[cil(.52,.36,.8,0,.46,0,20),'#fff6e6'],[new THREE.TorusGeometry(.24,.07,8,14).translate(.58,.48,0),'#fff6e6'],[cil(.45,.45,.02,0,.87,0,20),'#4a2a1a']]).malla.geometry),{ink:COMI});G.h=.86;G.r=.5;G.g=.45;return G}
 const q=una('liq'+k,()=>pieza([[new THREE.CylinderGeometry(.4,.33,1.2,18).translate(0,.6,0),l]]).malla.geometry),L_=new THREE.Group();vestir(L_,q,{ink:0,sh:0});L_.position.y=.1;const v=new THREE.Mesh(una('vid',()=>new THREE.CylinderGeometry(.47,.39,1.6,20,1,true).translate(0,.8,0)),una('vidm',()=>new THREE.MeshBasicMaterial({color:'#eafaff',transparent:true,opacity:.32,side:THREE.DoubleSide,depthWrite:false}))),a=new THREE.Mesh(una('aro',()=>new THREE.TorusGeometry(.47,.025,6,28).rotateX(HP).translate(0,1.6,0)),una('arom',()=>solid('#17131c'))),b=new THREE.Mesh(una('aro2',()=>new THREE.CylinderGeometry(.41,.41,.08,24).translate(0,.04,0)),una('arom',()=>solid('#17131c')));
 G.add(L_,v,a,b);G.liq=L_;G.h=1.6;G.r=.46;G.g=.8;return G};
const NPAT=12,patatas=()=>{const P=[[caja(.85,.95,.5,0,.48,0),'#d8392f']];for(let i=0;i<NPAT;i++)P.push([new THREE.BoxGeometry(.13,1.1,.13).rotateZ(((i*7)%5-2)*.07).rotateX(((i*3)%3-1)*.08).translate(-.33+(i%6)*.13,.95+.16*sin(i*5),i<6?-.1:.1),'#ffd257']);const G=pieza(P,{ink:COMI});G.quedan=n=>G.traverse(o=>{if(o.isMesh&&o.material!==shMat)o.geometry.setDrawRange(0,36*(1+n))});return G};
const plato=()=>{const G=new THREE.Group(),b=new THREE.Group(),p=patatas();G.add(pieza([[cil(1.35,.95,.16,0,.08,0,32),'#ffffff'],[cil(.95,.95,.03,0,.17,0,32),'#dfeaf2']],{ink:COMI}));vestir(b,burger(0),{ink:COMI});b.pon=n=>b.children.forEach(o=>{if(o.material!==shMat)o.geometry=burger(n);else o.visible=n<3});b.position.set(.5,.18,0);p.position.set(-.72,.18,.1);G.add(b,p);G.b=b;G.p=p;return G};
