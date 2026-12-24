/* ---------- cara pintada por parámetros y proyectada sobre la cabeza ----------
 o/w párpado izq./der. (0 cerrado, 1 abierto) · q párpado inferior · b cejas arriba · a cejas: 1 enfado, -1 pena · k ceja suelta
 s sonrisa · m boca abierta · c ancho de boca · t dientes apretados · d media sonrisa · l lengua en los dientes · x ojos en cruz · gx,gy mirada */
const FACE0={o:1,w:1,q:0,b:0,a:0,k:0,s:.55,m:0,c:0,t:0,d:0,l:0,x:0,j:0,u:0,h:0,gx:0,gy:0},FK=Object.keys(FACE0);
const EXP={normal:{},sonrisa:{s:1,m:.62,q:.12,b:.1,c:.25},risa:{o:.02,w:.02,q:.85,b:.45,s:1.15,m:1.05,c:.35},guino:{w:.02,q:.25,b:.2,k:.5,s:1,m:.3,d:.6,c:.1},sorpresa:{o:1.28,w:1.28,b:1.1,s:.05,m:1.3,c:-1.0},enfado:{o:.78,w:.78,q:.2,a:1,b:-.35,s:-.55,c:-.2},
 esfuerzo:{o:.8,w:.8,q:.3,a:1,b:-.3,s:-.1,m:.55,t:1,c:.1},dolor:{o:.03,w:.03,q:.45,a:-.35,b:-.4,s:-.7,m:.5,t:1},triste:{o:.72,w:.72,a:-1,b:.15,s:-.95,c:-.3,gy:-.5},pensar:{o:.85,w:.95,k:.9,b:.1,s:.1,d:.8,c:-.4},reto:{o:.72,w:.72,q:.25,a:.65,k:.5,s:.6,d:.9},ko:{x:1,a:-.5,b:.3,s:-.4,m:.75,c:-.5}};
const mkFace=(W,H)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const t=new THREE.CanvasTexture(c);t.anisotropy=8;return{c,g:c.getContext('2d'),t,W,H}};
function drawFace(T,f){const{g,W,H,t}=T;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.setTransform(W/2.2,0,0,-W/2.2,W/2,H/2);g.lineCap=g.lineJoin='round';
 const he=T.he,INK='#231a20',fill=(p,c)=>{g.fillStyle=c;g.fill(p)},line=(p,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke(p)};
 // n = [x,y, x1,y1,x2,y2,x,y, …] en Bézier; wy deforma la altura
 const bz=(n,wy=(x,y)=>y,z)=>{const p=new Path2D();p.moveTo(n[0],wy(n[0],n[1]));for(let i=2;i<n.length;i+=6)p.bezierCurveTo(n[i],wy(n[i],n[i+1]),n[i+2],wy(n[i+2],n[i+3]),n[i+4],wy(n[i+4],n[i+5]));if(z)p.closePath();return p};
 const hh=x=>.182*max(0,1-((x-.365)/.2)**2);
 if(he){g.save();g.translate(0,-.93);g.scale(1,.66);const q=g.createRadialGradient(0,0,.1,0,0,.72);q.addColorStop(0,'rgba(92,58,44,.24)');q.addColorStop(.6,'rgba(92,58,44,.17)');q.addColorStop(1,'rgba(92,58,44,0)');g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()}   // sombra de barba
 for(const s of[-1,1]){const op=s>0?f.o:f.w,up=(x,y)=>y-(1-op)*hh(x),lo=(x,y)=>y+f.q*.5*hh(x)*(op<.3?1.5:.7);g.save();g.scale(s,1);
  const b=g.createRadialGradient(.5,-.36,0,.5,-.36,.25),al=(he?.12:.36)+.14*clamp(f.s,0,1);b.addColorStop(0,`rgba(240,110,95,${al})`);b.addColorStop(1,'rgba(240,110,95,0)');g.fillStyle=b;g.fillRect(.2,-.7,.6,.6);
  g.fillStyle='rgba(176,96,60,.6)';if(!he)for(const[x,y]of[[.3,-.27],[.37,-.33],[.45,-.28],[.24,-.35],[.53,-.35],[.41,-.4]]){g.beginPath();g.arc(x,y,.0115,0,7);g.fill()}
  const bw=(x,y)=>y+(f.b+(s>0?f.k:-f.k*.35))*.075-f.a*.085*(1-(x-.17)*3.4)*(f.a>0?1:1.5),br=bz([.17,.235,.28,.33,.42,.345,.58,.25,.44,.30,.3,.285,.18,.195],bw,1);fill(br,he?'#3b2418':'#7a4f2a');line(br,he?'#3b2418':'#7a4f2a',he?.05:.02);
  if(f.a>.4){const w=clamp((f.a-.4)*1.4,0,1);line(bz([.055,.17,.05,.14,.05,.11,.065,.07]),`rgba(170,85,60,${.6*w})`,.013)}
  if(f.x>.5){line(new Path2D('M.24 .1L.5 -.1M.24 -.1L.5 .1'),INK,.042)}
  else if(op<.14){const yb=x=>.0,cl=bz([.18,-.035,.26,-.115,.44,-.115,.56,-.01],(x,y)=>y+f.q*1.5*hh(x));line(cl,INK,.034);line(new Path2D(f.q>.6?'M.53 .0L.61 -.03':'M.5 -.055L.59 -.085M.44 -.085L.5 -.135'),INK,.018)}
  else{const eye=bz([.18,-.045,.23,.05,.3,.09,.38,.087,.46,.083,.51,.045,.55,.005],up);const e=new Path2D();const U=[.18,-.045,.23,.05,.3,.09,.38,.087,.46,.083,.51,.045,.55,.005],L=[.49,-.07,.42,-.095,.34,-.09,.26,-.085,.21,-.065,.18,-.045];
   e.moveTo(U[0],up(U[0],U[1]));for(let i=2;i<14;i+=6)e.bezierCurveTo(U[i],up(U[i],U[i+1]),U[i+2],up(U[i+2],U[i+3]),U[i+4],up(U[i+4],U[i+5]));for(let i=0;i<12;i+=6)e.bezierCurveTo(L[i],lo(L[i],L[i+1]),L[i+2],lo(L[i+2],L[i+3]),L[i+4],lo(L[i+4],L[i+5]));e.closePath();
   fill(e,'#fffdf8');g.save();g.clip(e);const ix=.362+s*f.gx*.082,iy=f.gy*.05,r=op>1.1?.92:1,C=(x,y,R,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,R,0,7);g.fill()};
   C(ix,iy+.005,.103*r,he?'#4a2c18':'#1d4f63');C(ix,iy-.005,.085*r,he?'#8a5a2e':'#3f9fb4');g.fillStyle=he?'#c99150':'#8fdde0';g.beginPath();g.ellipse(ix,iy-.045,.055*r,.032,0,0,7);g.fill();C(ix,iy+.005,.047*r,'#14151d');
   fill(bz([.15,.02,.25,.1,.45,.11,.6,.0,.6,.1,.6,.2,.6,.2,.4,.2,.2,.2,.15,.2],(x,y)=>y>.15?y:up(x,y),1),'rgba(40,40,70,.28)');
   C(ix-s*.038,iy+.04,.027,'#fff');C(ix+s*.035,iy-.045,.012,'#fff');g.restore();
   const l=bz([.17,-.05,.22,.055,.3,.102,.385,.098,.47,.093,.53,.045,.61,.065,.56,.03,.55,.015,.55,0,.5,.045,.45,.07,.38,.072,.3,.072,.23,.03,.17,-.05],up,1);if(he)line(bz([.18,-.045,.23,.055,.3,.095,.38,.092,.46,.088,.51,.05,.55,.005],up),INK,.026);else{fill(l,INK);line(l,INK,.012)}
   g.save();g.translate(0,-(1-op)*.05);if(!he)line(new Path2D('M.5 .06L.6 .125M.44 .085L.51 .155'),INK,.014);g.restore();
   line(bz([.27,-.085,.36,-.108,.46,-.09,.53,-.025],lo),'rgba(70,35,35,.75)',.01);line(bz([.24,.115,.32,.16,.44,.155,.52,.1],(x,y)=>y-(1-op)*.05),'rgba(140,70,50,.75)',.011)}
  g.restore()}
 line(new Path2D('M-.085 -.355C-.06 -.375 -.045 -.365 -.03 -.375C-.01 -.392 .01 -.392 .03 -.375C.045 -.365 .06 -.375 .085 -.355'),'rgba(130,55,45,.9)',.015);
 line(new Path2D('M.055 -.02C.07 -.12 .08 -.2 .1 -.26'),'rgba(190,105,75,.45)',.014);
 // carrillo lleno
 if(abs(f.h)>.05){const s=Math.sign(f.h),w=abs(f.h);g.save();g.scale(s,1);const b=g.createRadialGradient(.45,-.5,0,.45,-.5,.2);b.addColorStop(0,`rgba(255,232,212,${.6*w})`);b.addColorStop(1,'rgba(255,232,212,0)');g.fillStyle=b;g.fillRect(.2,-.75,.5,.5);line(new Path2D('M.6 -.42C.64 -.56 .54 -.7 .4 -.71'),`rgba(150,70,50,${.65*w})`,.016);line(new Path2D('M.285 -.47C.27 -.52 .275 -.58 .3 -.62'),`rgba(150,70,50,${.55*w})`,.013);g.restore()}
 g.save();g.translate(f.j*.03,f.u*.022);
 // boca: comisuras, línea superior y profundidad
 const S_=clamp(f.s,-1,1.2),cw=clamp(.205+.045*max(0,S_)+.09*f.c,.085,.29),cyL=-.587+.045*S_+.035*f.d,cyR=-.587+.045*S_-.012*f.d,yu=-.57-.022*S_,dp=max(0,f.m)*(.165+.05*max(0,-f.c)),mx=(x,y,x1,y1,x2,y2,X,Y)=>[x,y,x1,y1,x2,y2,X,Y];
 const top=[-cw,cyR,-cw*.5,yu,cw*.5,yu,cw,cyL],yb=yu-dp*1.28-.002;
 const inn=new Path2D();inn.moveTo(-cw,cyR);inn.bezierCurveTo(-cw*.5,yu,cw*.5,yu,cw,cyL);inn.bezierCurveTo(cw*.72,yb,-cw*.72,yb,-cw,cyR);inn.closePath();
 const lb=yb-.062-.012*f.m,lip=new Path2D();lip.moveTo(-cw*.97,cyR-.008);lip.bezierCurveTo(-cw*.62,lb,cw*.62,lb,cw*.97,cyL-.008);lip.bezierCurveTo(cw*.72,yb,-cw*.72,yb,-cw*.97,cyR-.008);lip.closePath();fill(lip,he?'#c9826a':'#e2686c');
 if(f.m>.03){fill(inn,'#7c2230');g.save();g.clip(inn);g.fillStyle='#e2686c';if(f.m>.75&&f.t<.5){g.beginPath();g.ellipse(0,yu-dp*.95,cw*.55,dp*.3,0,0,7);g.fill()}
  // dientes de uno en uno: dos palas centrales, incisivos, colmillos y muelas en sombra
  const cor=(cyL+cyR)/2,arc=x=>lerp(yu*.75+cor*.25,cor,min(1,(x/cw)**2)),row=(yT,h,k)=>{for(const q of[-1,1]){let x=.002;for(let i=0;i<6;i++){const w=[.064,.052,.05,.044,.042,.04][i]*k,hh=h*[1,.9,1.02,.86,.8,.74][i],X0=q*x,X1=q*(x+w),T=yT((X0+X1)/2),c=(X0+X1)/2,b=T-hh,ro=w*(i===2?.46:.3)*Math.sign(hh),p=new Path2D();
    p.moveTo(X0,T+.05*Math.sign(hh));p.lineTo(X0,b+abs(ro)*Math.sign(hh));p.quadraticCurveTo(X0,b,X0+q*abs(ro),b);p.lineTo(X1-q*abs(ro),b);p.quadraticCurveTo(X1,b,X1,b+abs(ro)*Math.sign(hh));p.lineTo(X1,T+.05*Math.sign(hh));p.closePath();fill(p,['#fffdf6','#fbf6ea','#f4ecdc','#e6d9c8','#d3c1b2','#bca79c'][i]);line(p,'rgba(96,52,58,.72)',.0085);x+=w}}};
  if(f.t>.5){const y=yu*.75+cor*.25-dp*.45;row(()=>y+.085,.085,1);row(()=>y-.085,-.083,.86)}
  else row(arc,min(.088,dp*.6+.012),1);if(f.l>.25){g.fillStyle='#e8767a';g.beginPath();g.ellipse(0,yu-dp*(1.15-.5*f.l),cw*.5,dp*.42,0,0,7);g.fill()}
  const sh_=new Path2D();sh_.moveTo(-cw,cyR+.03);sh_.bezierCurveTo(-cw*.5,yu+.03,cw*.5,yu+.03,cw,cyL+.03);sh_.lineTo(cw,cyL);sh_.bezierCurveTo(cw*.5,yu-.02,-cw*.5,yu-.02,-cw,cyR);sh_.closePath();fill(sh_,'rgba(80,30,45,.3)');g.restore()}
 const pk=yu+.066+.012*(1-abs(S_)),u=new Path2D();u.moveTo(-cw*1.03,cyR+.004);u.bezierCurveTo(-cw*.6,(cyR+pk)/2+.012,-cw*.28,pk+.004,-cw*.14,pk);u.bezierCurveTo(-cw*.06,pk,-.01,pk-.01,0,pk-.01);u.bezierCurveTo(.01,pk-.01,cw*.06,pk,cw*.14,pk);u.bezierCurveTo(cw*.28,pk+.004,cw*.6,(cyL+pk)/2+.012,cw*1.03,cyL+.004);u.bezierCurveTo(cw*.5,yu,-cw*.5,yu,-cw*1.03,cyR+.004);u.closePath();fill(u,he?'#b56b58':'#d4545c');
 line(bz(top),'rgba(60,18,28,.9)',f.m<.05?.016:.012);
 const cr=.028*(S_<0?-1:1);line(new Path2D(`M${-cw-.035} ${cyR+cr}Q${-cw-.018} ${cyR+.002} ${-cw} ${cyR}M${cw+.035} ${cyL+cr}Q${cw+.018} ${cyL+.002} ${cw} ${cyL}`),INK,.015);
 line(new Path2D(`M-.05 ${lb+.037}C-.02 ${lb+.03} .03 ${lb+.03} .06 ${lb+.038}`),he?'rgba(255,225,220,.25)':'rgba(255,225,220,.8)',.012);line(new Path2D(`M-.08 ${lb-.045}C-.03 ${lb-.06} .03 ${lb-.06} .08 ${lb-.045}`),'rgba(170,85,65,.55)',.012);
 g.restore();t.needsUpdate=true}

