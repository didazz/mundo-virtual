/* ---------- distancias (SDF). Unidad: 1 = 10 cm. +z mira al frente ---------- */
const smin=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25};
const smax=(a,b,k)=>-smin(-a,-b,k);
const cone=(x,y,z,a,b,r1,r2)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2];
 const t=clamp((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz),0,1);return hypot(px-bx*t,py-by*t,pz-bz*t)-lerp(r1,r2,t)};
const ell=(x,y,z,c,r)=>{x-=c[0];y-=c[1];z-=c[2];const k0=hypot(x/r[0],y/r[1],z/r[2]),k1=hypot(x/r[0]**2,y/r[1]**2,z/r[2]**2);return k1<1e-6?-min(...r):k0*(k0-1)/k1};
const box=(x,y,z,c,h,r)=>{x=abs(x-c[0])-h[0]+r;y=abs(y-c[1])-h[1]+r;z=abs(z-c[2])-h[2]+r;return hypot(max(x,0),max(y,0),max(z,0))+min(max(x,y,z),0)-r};

// torso: secciones elípticas  [y, semiancho, semifondo, cx, cz]
const TP=[[7.95,.55,.4,.08,-.05],[8.4,1.56,.78,.1,-.04],[9.0,1.56,.88,.1,-.06],[9.9,1.22,.82,.06,-.02],[10.7,.9,.64,.02,.0],[11.7,1.07,.76,0,.03],[12.6,1.22,.88,0,.04],[13.3,1.25,.74,0,-.03],[13.9,1.0,.57,0,-.1],[14.4,.6,.46,0,-.14]];
const TPH=[[7.95,.55,.4,.08,-.05],[8.4,1.38,.74,.1,-.04],[9.0,1.38,.82,.1,-.05],[9.9,1.26,.8,.06,-.02],[10.7,1.24,.78,.02,.0],[11.7,1.34,.81,0,.01],[12.6,1.48,.86,0,.0],[13.3,1.5,.8,0,-.05],[13.9,1.14,.66,0,-.1],[14.4,.72,.56,0,-.14]];
// pecho: volumen suave a cada lado, fundido con las costillas; la tela salva el hueco de en medio
const torso=(x,y,z)=>{const d=torso0(x,y,z);if(HE)return z<-.3||y<11.4||y>14?d:smin(d,ell(sqrt(x*x+.02),y,z,[.64,12.98,.3],[.74,.52,.57]),.5);return z<-.3||y<10.6||y>14.2?d:smin(d,ell(sqrt(x*x+.03),y-.1*max(0,13-y)*0,z,[.54,12.42,.62],[.6,.66,.68]),.42)};
const torso0=(x,y,z)=>{const yc=clamp(y,7.95,14.4);let i=0;const TP_=HE?TPH:TP;while(i<TP_.length-2&&yc>TP_[i+1][0])i++;
 const p=TP_[max(i-1,0)],a=TP_[i],b=TP_[i+1],q=TP_[min(i+2,TP_.length-1)],t=(yc-a[0])/(b[0]-a[0]),t2=t*t,t3=t2*t;
 const f=j=>.5*(2*a[j]+(b[j]-p[j])*t+(2*p[j]-5*a[j]+4*b[j]-q[j])*t2+(3*a[j]-p[j]-3*b[j]+q[j])*t3);
 const A=f(1),B=f(2),d=ell2(x-f(3),z-f(4),A,B);return y===yc?d*.95:hypot(max(d,0),y-yc)+min(d,0)};
const ell2=(x,z,a,b)=>{const k0=hypot(x/a,z/b),k1=hypot(x/(a*a),z/(b*b));return k1<1e-6?-min(a,b):k0*(k0-1)/k1};

const SR=[-1.36,13.5,-.08],ER=[-2.57,11.47,.06],WR=[-4.11,11.36,1.54];   // brazo que saluda, en postura intermedia (la de enlace)
const HR=[-.78,8.9,-.05],KR=[-.74,5.1,.15],AR=[-.72,1.3,-.12];
const HL=[.98,8.8,-.05],KL=[1.06,5.05,.38],AL=[1.24,1.3,.05];

// cabeza: coordenadas locales con ligera inclinación
const HM=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(.03,0,0)).setPosition(.02,15.78,.12),HI=HM.clone().invert(),hi=HI.elements;
const loc=(x,y,z)=>[hi[0]*x+hi[4]*y+hi[8]*z+hi[12],hi[1]*x+hi[5]*y+hi[9]*z+hi[13],hi[2]*x+hi[6]*y+hi[10]*z+hi[14]];
const headL=(x,y,z)=>{const s=abs(x);
 let d=ell(x,y,z,[0,.3,-.12],[.9,.93,1.03]);
 d=smin(d,ell(x,y,z,[0,-.3,.2],[.71,.82,.74]),.35);
 d=smin(d,ell(x,y,z,[0,-.93,.55],[.27,.2,.24]),.35);
 d=smin(d,ell(s,y,z,[.4,-.3,.58],[.25,.22,.2]),.25);
 d=smax(d,-ell(s,y,z,[.36,-.0,1.06],[.24,.15,.15]),.18);
 d=smin(d,cone(x,y,z,[0,.05,.86],[0,-.29,1.02],.055,.085),.13);
 d=smin(d,ell(s,y,z,[.075,-.32,.95],[.065,.055,.07]),.06);
 d=smin(d,ell(x,y,z,[0,-.6,.83],[.22,.1,.1]),.12);
 if(HE){d=smin(d,cone(s,y,z,[.5,-.36,-.06],[.44,-.62,.12],.2,.19),.3);d=smin(d,cone(s,y,z,[.44,-.62,.12],[.13,-.97,.58],.19,.2),.26);d=smin(d,cone(s,y,z,[.5,-.38,.22],[.26,-.66,.52],.2,.2),.34);d=smin(d,cone(s,y,z,[.08,.2,.855],[.46,.21,.69],.055,.04),.16);d=smin(d,cone(x,y,z,[0,.05,.88],[0,-.27,1.09],.07,.105),.12)}
 if(!HE)d=smin(d,ell(s,y,z,[.88,-.12,-.05],[.09,.24,.15]),.06);return d};
// oreja de él: se modela aparte y más fina. Borde enrollado, hueco, lóbulo y la aleta de delante; un poco abierta hacia atrás
const oidoL=(x,y,z)=>{const s=abs(x)-.87,q=z+.12,c=cos(.42),n=sin(.42),X=s*c+q*n,Z=-s*n+q*c+.03,Y=y+.09,r=hypot(Z/.17,Y/(Y>0?.27:.31)),b=(r-1)*.19;
 let d=smax(b,abs(X)-.035,.03);const aro=hypot(b+.03,X-.035)-.038;d=smin(d,Y<-.17?9:aro,.03);d=smin(d,ell(X,Y,Z,[.01,-.25,.03],[.045,.075,.07]),.05);d=smin(d,cone(X,Y,Z,[.0,-.1,.13],[.02,-.02,.14],.035,.03),.03);d=smin(d,cone(X,Y,Z,[.02,.1,-.04],[.02,-.14,-.05],.02,.026),.03);return smin(d,ell(X,Y,Z,[-.07,-.02,.08],[.08,.17,.08]),.05)};
const oido=(x,y,z)=>{const p=loc(x,y,z);return oidoL(p[0],p[1],p[2])};
const head=(x,y,z)=>{const p=loc(x,y,z);return headL(p[0],p[1],p[2])};
const neck=(x,y,z)=>cone(x,y,z,[0,13.7,-.2],[.03,15.2,-.02],HE?.66:.47,HE?.58:.42);
const skin=(x,y,z)=>{let d=smin(torso(x,y,z)+.03,neck(x,y,z),.45);return smax(d,12.6-y,.05)};

// mano abierta (marco local: u=ancho, v=arriba, w=palma)
const hf=(()=>{const v=V(-.72,-.05,.69).normalize(),w=V(.55,-.45,.6),u=new THREE.Vector3().crossVectors(v,w).normalize();w.crossVectors(u,v);return{u,v,w}})();
const FG=[[.27,.92,.38,.8,.095],[.09,.98,.13,.9,.1],[-.1,.95,-.15,.82,.097],[-.27,.84,-.42,.62,.083]];
const handR=(X,Y,Z)=>{X-=WR[0];Y-=WR[1];Z-=WR[2];const{u,v,w}=hf,x=X*u.x+Y*u.y+Z*u.z,y=X*v.x+Y*v.y+Z*v.z,z=X*w.x+Y*w.y+Z*w.z;
 let d=cone(x,y,z,[0,-.2,0],[0,.2,0],.2,.21);
 d=smin(d,box(x,y,z,[0,.58,0],[.37,.42,.15],.14),.2);
 let f=9;for(const[a,b,c,l,r]of FG)f=min(f,smin(cone(x,y,z,[a,b-.1,0],[lerp(a,c,.55),b+l*.5,.03],r+.008,r),cone(x,y,z,[lerp(a,c,.55),b+l*.5,.03],[c,b+l-.08,.12],r,r*.8),.03));
 d=smin(d,f,.07);
 const th=smin(cone(x,y,z,[.2,.25,.06],[.52,.62,.14],.16,.115),cone(x,y,z,[.52,.62,.14],[.66,.98,.16],.115,.085),.05);
 return smin(d,th,.14)};

const wr=(x,y,z,f,a)=>a*sin(y*f+sin(x*3.1+z*2.3)*1.3);
// pierna: muslo lleno que se afina hacia la rodilla, gemelo suave por detrás y tobillo fino
const leg1=(x,y,z,H,K,A)=>{const M=[lerp(H[0],K[0],.45),lerp(H[1],K[1],.45),lerp(H[2],K[2],.45)+.03],C=[lerp(K[0],A[0],.3),4,lerp(K[2],A[2],.3)-.1];
 return smin(smin(cone(x,y,z,H,M,HE?.82:.86,HE?.74:.72),cone(x,y,z,M,K,HE?.74:.72,HE?.55:.45),.25),smin(cone(x,y,z,K,C,HE?.53:.43,HE?.52:.46),cone(x,y,z,C,A,HE?.52:.46,HE?.47:.33),.15),.2)};
const legs=(x,y,z)=>{const R=leg1(x,y,z,HR,KR,AR),L=leg1(x,y,z,HL,KL,AL);
 return smin(R,L,.1)};
// parte de atrás: una curva a cada lado que baja sin escalón hasta el muslo
const seat=(x,y,z)=>HE?ell(abs(x-.1),y,z,[.64,8.8,-.32],[.74,.95,.7]):ell(abs(x-.1),y,z,[.7,8.72,-.42],[.8,1.0,.74]);
// el tronco acaba en cuña entre los muslos: la entrepierna es una V invertida, sin tela colgando
const jeans=(x,y,z)=>{const w=(8.42+.95*min(abs(x-.09),.7)-y)/1.38;let d=smin(smax(torso(x,y,z)-.05,w,.3),smin(legs(x,y,z),seat(x,y,z),.5),.42);
 const k=ss(1.2,0,abs(y-4.9))+ss(1.2,0,abs(y-1.9))*1.2;
 if(d<.4)d+=wr(x,y,z,8,.014)*k;
 d=smax(d,y-10.12,.06);
 if(HE)return smax(d,1.05-y,.05);   // él: pantalón recto y largo
 const cuff=min(cone(x,y,z,[AR[0],1.85,AR[2]],[AR[0],1.5,AR[2]],.46,.46),cone(x,y,z,[AL[0],1.85,AL[2]],[AL[0],1.5,AL[2]],.46,.46));
 d=smin(d,smax(cuff,abs(y-1.72)-.24,.08),.04);
 return smax(d,1.46-y,.05)};
const belt=(x,y,z)=>smax(torso(x,y,z)-.115,abs(y-9.98)-.15,.05);
const neckCut=(x,y,z)=>hypot(x*.92,(y-14.42),(z-.35)*.75)-.92;
const tee=(x,y,z)=>{let d=torso(x,y,z)-.04;if(d<.3)d+=.022*sin(y*5+x*2.5)*ss(12.2,10.6,y);
 d=smax(d,-neckCut(x,y,z),.04);return smax(smax(d,10-y,.04),y-14.1,.04)};
const opW=y=>lerp(.5,.82,ss(10,13.6,y));
const pl=(E,W,o)=>{const n=V(...W).sub(V(...E)).normalize();return(x,y,z)=>(x-W[0])*n.x+(y-W[1])*n.y+(z-W[2])*n.z+o},cR=pl(ER,WR,.12);
const jacketFull=(x,y,z)=>{let d=torso(x,y,z)-.15;d=smax(d,10.4-y,.05);
 const X=-abs(x),aR=HE?smin(cone(X,y,z,SR,ER,.6,.46),cone(X,y,z,ER,WR,.46,.35),.12):smin(cone(X,y,z,SR,ER,.45,.36),cone(X,y,z,ER,WR,.36,.28),.12),e=hypot(X-ER[0],y-ER[1],z-ER[2]);
 let a=smax(aR,cR(X,y,z),.05);if(a<.3)a+=.035*sin((X*1.6+y*7+z*4))*ss(1.5,.2,e);
 d=smin(d,a,.28);if(d<.3)d+=.02*sin(y*6+abs(x)*4)*ss(12,10.6,y);
 const hem=smax(torso(x,y,z)-.21,abs(y-10.28)-.17,.06);
 return smax(min(d,hem),y-14.05,.08)};
const jacket=(x,y,z)=>{let d=jacketFull(x,y,z);
 const r=hypot(x*.95,z+.17),R=(HE?.9:.74)+(y-13.8)*.2;
 const col=smax(abs(r-R)-.085,abs(y-14.05-.12*ss(.5,-.6,z))-.42,.07);
 d=smin(d,col,.12);
 d=smax(d,-max(abs(x)-opW(y),.1-z),.06);
 return smax(d,-(hypot(x,(z+.17))-(HE?.76:.6)+(y<13.9?9:0)),.04)};

const foot=(A,yaw)=>{const c=cos(yaw),s=sin(yaw);return(x,z)=>{x-=A[0];z-=A[2];return[x*c-z*s,x*s+z*c]}};
const fR=foot(AR,-.16),fL=foot(AL,.5);
const bootL=(x,y,z)=>{if(HE){let d=smin(cone(x,y,z,[0,.75,-.02],[0,1.5,0],.38,.33),cone(x,y,z,[0,.6,.1],[0,.5,1.2],.44,.4),.3);d=smin(d,ell(x,y,z,[0,.5,-.18],[.42,.45,.42]),.15);return smax(smax(d,.26-y,.05),y-1.5,.06)}let d=smin(cone(x,y,z,[0,.75,-.02],[0,1.75,0],.42,.42),cone(x,y,z,[0,.62,.1],[0,.52,1.2],.45,.4),.3);
 d=smin(d,ell(x,y,z,[0,.5,-.18],[.42,.45,.42]),.15);return smax(smax(d,.26-y,.05),y-1.75,.06)};
const soleL=(x,y,z)=>{const w=hypot(x,max(abs(z-.5)-.72,0))-.49+.05*ss(.5,0,abs(z-.3));let d=smax(w,abs(y-.18)-.17,.05);return smax(d,-box(x,y,z,[0,0,.28],[1,.12,.26],.04),.03)};
let BS=.88;   // botas más finas
const two=f=>(x,y,z)=>{const a=fR(x,z),b=fL(x,z);return min(f(a[0]/BS,y,a[1]/BS),f(b[0]/BS,y,b[1]/BS))*BS};
const boots=two(bootL),soles=two(soleL);

// pelo: casquete + masa trasera; los mechones se apoyan encima
const capL=(x,y,z)=>{let d=ell(x,y,z,[0,.31,-.14],[.96,.99,1.08]);return smax(d,-ell(x,y,z,[0,-.42,1.12],[.8,1.24,1.0]),.08)};
const cap=(x,y,z)=>{const p=loc(x,y,z);return capL(p[0],p[1],p[2])};
// pelo corto: casquete ceñido a los lados y mechones peinados hacia atrás arriba
const TUFT=(()=>{const L=[];for(const[n,z0,y0,len,up,r]of[[6,.74,.84,.78,.66,.25],[6,.42,1.06,.8,.42,.26],[6,-.02,1.16,.74,.22,.25],[5,-.44,1.04,.62,.02,.24],[5,-.8,.78,.5,-.2,.22]])for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=u*.72*sqrt(max(.2,1-(z0*.55)**2)),y=y0-.34*u*u-.03*(i%2),j=sin(i*7.1+z0*9);L.push([[x,y-.06,z0-.1*u*u],[x*1.12+.16+.07*j,y+up*(1-.45*u*u)+.04*j,z0-len*(.9+.12*j)],r,.03])}return L})();
const shortL=(x,y,z)=>{const s=abs(x);let d=ell(x,y,z,[0,.32,-.15],[.955,.98,1.06]);d=smax(d,-ell(x,y,z,[0,-.42,1.16],[.84,1.24,1.0]),.06);d=smax(d,-ell(s,y,z,[.98,-.3,.02],[.24,.42,.3]),.05);d=smax(d,-.62-y+.25*ss(.2,-.8,z)*0,.08);
 if(y<.35)return d;let t=9;for(const[a,b,r1,r2]of TUFT)t=smin(t,cone(x,y,z,a,b,r1,r2),.02);return smin(d,t,.05)};
const mass=(x,y,z)=>{if(HE){const p=loc(x,y,z);return shortL(p[0],p[1],p[2])}return mass0(x,y,z)},mass0=(x,y,z)=>smin(cap(x,y,z),cone(x,y,z/.8,[0,15.6,-.62],[0,14.98,-.5],.86,.72)*.8,.4);
const scene0=(x,y,z)=>min(head(x,y,z),neck(x,y,z),jacket(x,y,z),jeans(x,y,z),boots(x,y,z),tee(x,y,z),mass(x,y,z));

const grad=(f,x,y,z,e=.012)=>{const a=f(x+e,y-e,z-e),b=f(x-e,y-e,z+e),c=f(x-e,y+e,z-e),d=f(x+e,y+e,z+e);
 const X=a-b-c+d,Y=-a-b+c+d,Z=-a+b-c+d,l=hypot(X,Y,Z)||1;return[X/l,Y/l,Z/l]};

