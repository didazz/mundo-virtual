/* ---------- escena ---------- */
const cv=document.getElementById('c'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.outputColorSpace=THREE.LinearSRGBColorSpace;
let fig=new THREE.Group();const ELLA=fig,S=new THREE.Scene(),world=new THREE.Group(),inks=[],winks=[];S.add(fig,world);
const cam=new THREE.PerspectiveCamera(26,1,1.5,420),ctl=new OrbitControls(cam,cv);ctl.enableDamping=true;ctl.enablePan=false;ctl.minDistance=7;ctl.maxDistance=170;ctl.maxPolarAngle=1.5;ctl.minPolarAngle=.35;ctl.mouseButtons={LEFT:null,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.ROTATE};ctl.touches={ONE:null,TWO:THREE.TOUCH.DOLLY_ROTATE};ctl.autoRotateSpeed=1.6;

/* ---------- pelo: caída sobre cabeza y hombros ---------- */
const hKeep=(x,y,z)=>{const p=loc(x,y,z);return ell(p[0],p[1],p[2],[0,-.44,.98],[.76,1.1,1.1])};
const hBody=(x,y,z)=>min(mass(x,y,z),jacket(x,y,z)-.02,tee(x,y,z),neck(x,y,z),head(x,y,z)),hCol=(x,y,z)=>min(hBody(x,y,z),hKeep(x,y,z));
const hW=(x,y,z)=>V(x,y,z).applyMatrix4(HM),hD=(x,y,z)=>V(x,y,z).transformDirection(HM);
const onCap=(x,y,z)=>{const p=V(x,y,z);for(let i=0;i<12;i++){const d=capL(p.x,p.y,p.z);p.addScaledVector(V(...grad(capL,p.x,p.y,p.z)),-d)}return p};
const hTop=(x,y,z)=>min(mass(x,y,z),neck(x,y,z),head(x,y,z),hKeep(x,y,z));
function fall(root,dir,len,lift,st=40,hCol=hTop){const ds=len/st,pts=[],nr=[];let p=root.clone(),v=dir.clone().normalize();
 for(let i=0;i<=st;i++){const t=i/st,g=V(...grad(hCol,p.x,p.y,p.z,.03)),d=hCol(p.x,p.y,p.z),want=lift*(.3+.7*ss(0,.22,t));
  if(d<want)p.addScaledVector(g,min(want-d,.16));
  pts.push(p.clone());nr.push(d<.9?g:g.lerp(nr[nr.length-1]||g,.7).normalize());
  v.y-=lerp(.09,.3,ss(0,.25,t));v.x-=.09*clamp(p.x-1.4,0,1)+.09*clamp(p.x+1.4,-1,0);
  if(d<want+.15){const q=v.dot(g);if(q<0)v.addScaledVector(g,-q)}
  if(p.y>14.2&&p.z>-.25)v.z-=.13*ss(-.25,.5,p.z);
  v.normalize();p=p.clone().addScaledVector(v,ds)}
 for(let i=1;i<=st;i++)if(nr[i].dot(nr[i-1])<0)nr[i].lerp(nr[i-1],.75).normalize();
 for(let k=0;k<26;k++)for(let i=1;i<=st;i++)nr[i].multiplyScalar(2).add(nr[i-1]).add(nr[min(i+1,st)]).normalize();
 for(let k=0;k<9;k++)for(let i=2;i<st;i++)pts[i].multiplyScalar(2).add(pts[i-1]).add(pts[i+1]).multiplyScalar(.25);
 return{pts,nr}}
// melena cortada a una altura: se deja caer y se corta en yEnd
function bob(root,dir,lift,yEnd,st=26){const F=fall(root,dir,5,lift,60);let k=1;while(k<60&&F.pts[k].y>yEnd)k++;const at=(A,u)=>{const i=min(59,Math.floor(u));return A[i].clone().lerp(A[i+1],u-i)},pts=[],nr=[];
 for(let i=0;i<=st;i++){pts.push(at(F.pts,i/st*k));nr.push(at(F.nr,i/st*k).normalize())}let len=0;for(let i=1;i<=st;i++)len+=pts[i].distanceTo(pts[i-1]);return{pts,nr,len}}
// guías de la física: GN cadenas alrededor de la cabeza, con nudos a alturas HY
const GN=11,GA=2.6,HY=[15.45,15.1,14.75,14.4],GP=[];
const hAng=(x,z)=>Math.atan2(x,-(z+.15));
for(let i=0;i<GN;i++){const a=lerp(-GA,GA,i/(GN-1)),c=onCap(sin(a),.25,-cos(a)),{pts}=fall(hW(c.x,c.y,c.z),hD(sin(a)*.5,-1,-cos(a)*.3),6.5,.16),R=[];
 for(const y of HY){let k=1;while(k<pts.length-1&&pts[k].y>y)k++;const A=pts[k-1],C=pts[k],t=clamp((A.y-y)/max(A.y-C.y,.01),0,1);const q=A.clone().lerp(C,t);q.y=min(q.y,y+.01);R.push(q)}GP.push(R)}

