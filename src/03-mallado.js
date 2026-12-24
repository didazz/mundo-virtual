/* ---------- mallado: surface nets con descarte por bloques ---------- */
function nets(f,lo,hi2,h){
 const n=[0,1,2].map(i=>Math.ceil((hi2[i]-lo[i])/h/8)*8+1),[nx,ny,nz]=n,g=new Float32Array(nx*ny*nz).fill(9),B=8,R=B*h*.87*1.35;
 for(let k=0;k<nz;k+=B)for(let j=0;j<ny;j+=B)for(let i=0;i<nx;i+=B){
  const d=f(lo[0]+(i+4)*h,lo[1]+(j+4)*h,lo[2]+(k+4)*h),far=abs(d)>R;
  for(let c=k;c<min(k+B,nz);c++)for(let b=j;b<min(j+B,ny);b++)for(let a=i;a<min(i+B,nx);a++)g[a+nx*(b+ny*c)]=far?d:f(lo[0]+a*h,lo[1]+b*h,lo[2]+c*h)}
 const id=new Int32Array(nx*ny*nz).fill(-1),P=[],I=[],s=[1,nx,nx*ny];
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
  const o=i+nx*(j+ny*k);let c=0,x=0,y=0,z=0,m=0;
  for(let q=0;q<8;q++)if(g[o+(q&1)+(q>>1&1)*nx+(q>>2)*nx*ny]<0)m|=1<<q;
  if(!m||m===255)continue;
  for(let q=0;q<8;q++)for(let ax=0;ax<3;ax++){if(q>>ax&1)continue;const r=q|1<<ax;if((m>>q&1)===(m>>r&1))continue;
   const a=g[o+(q&1)+(q>>1&1)*nx+(q>>2)*nx*ny],b=g[o+(r&1)+(r>>1&1)*nx+(r>>2)*nx*ny],t=a/(a-b);
   x+=(q&1)+(ax===0?t:0);y+=(q>>1&1)+(ax===1?t:0);z+=(q>>2)+(ax===2?t:0);c++}
  id[o]=P.length/3;P.push(lo[0]+(i+x/c)*h,lo[1]+(j+y/c)*h,lo[2]+(k+z/c)*h)}
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const o=i+nx*(j+ny*k),a=g[o]<0;
  for(let ax=0;ax<3;ax++){if(a===(g[o+s[ax]]<0))continue;const u=s[(ax+1)%3],v=s[(ax+2)%3],q=[id[o],id[o-u],id[o-u-v],id[o-v]];
   if(q.some(e=>e<0))continue;a?I.push(q[0],q[1],q[2],q[0],q[2],q[3]):I.push(q[0],q[2],q[1],q[0],q[3],q[2])}}
 const N=new Float32Array(P.length),A=new Float32Array(P.length/3);
 for(let i=0;i<P.length;i+=3){let x=P[i],y=P[i+1],z=P[i+2];const d=f(x,y,z),m=grad(f,x,y,z);
  if(abs(d)<h){x-=m[0]*d*.8;y-=m[1]*d*.8;z-=m[2]*d*.8;P[i]=x;P[i+1]=y;P[i+2]=z}
  N.set(m,i);A[i/3]=ao(x,y,z,m)}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('ao',new THREE.BufferAttribute(A,1));G.setIndex(I);return G}
const ao=(x,y,z,m)=>{let o=0;for(const[t,w]of[[.15,1.3],[.4,.8],[.8,.4]])o+=max(0,t-scene0(x+m[0]*t,y+m[1]*t,z+m[2]*t))*w;return clamp(1-o*.9,0,1)};

// versión ligera para la sombra: junta los vértices de cada celda y reutiliza los mismos datos; en una silueta plana no se nota
function thin(g,h){const P=g.attributes.position,I=g.index,N_=I?I.count:P.count,M=new Map(),rep=new Uint32Array(P.count),o=[];
 for(let i=0;i<P.count;i++){const k=Math.round(P.getX(i)/h)+','+Math.round(P.getY(i)/h)+','+Math.round(P.getZ(i)/h);if(!M.has(k))M.set(k,i);rep[i]=M.get(k)}
 const seen=new Set();for(let i=0;i<N_;i+=3){const a=rep[I?I.getX(i):i],b=rep[I?I.getX(i+1):i+1],c=rep[I?I.getX(i+2):i+2];if(a===b||b===c||a===c)continue;const k=[a,b,c].sort((x,y)=>x-y).join();if(seen.has(k))continue;seen.add(k);o.push(a,b,c)}
 const t=new THREE.BufferGeometry();for(const k in g.attributes)t.setAttribute(k,g.attributes[k]);t.setIndex(o);if(g.boundingSphere)t.boundingSphere=g.boundingSphere;return t}
