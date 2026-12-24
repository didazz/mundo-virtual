/* ---------- material de cómic: dos tintas + trama + brillo ---------- */
const L=V(-.45,.62,.64).normalize(),mats=[];let FX={value:new Float32Array(9)};   // FX = cuánto se dobla cada articulación
const toon=(base,shade,o={})=>{const m=new THREE.ShaderMaterial({side:o.side??THREE.FrontSide,uniforms:{b:{value:new THREE.Color(base)},s:{value:new THREE.Color(shade)},L:{value:L},g:{value:o.gloss??0},map:{value:o.map??null},px:{value:1},fx:FX},defines:{...(o.wr?{WRK:1}:{}),...(o.map?{MAP:1}:{}),...(o.vc?{VC:1}:{})},
 vertexShader:`attribute float ao;varying vec3 n,p;varying float a;
 #ifdef WRK
 attribute vec4 wk;uniform float fx[9];varying vec3 vw;
 #endif

 #ifdef MAP
 varying vec3 fuv;attribute vec3 face;
 #endif
 #ifdef VC
 attribute vec3 color;varying vec3 vc;
 #endif
 #include <skinning_pars_vertex>
 void main(){vec3 objectNormal=normal,transformed=position;
 #ifdef WRK
 float wa=fx[int(wk.w+.5)]*wk.z,wi=.3+.7*smoothstep(-.35,.7,wk.y),wp=wk.x*(8.2+1.6*wk.y)+1.1*sin(wk.y*2.6+wk.w*2.);vw=vec3(wp,wa*wi,wk.y);
 transformed+=normal*(sin(wp)*.075-.02)*wa*wi;
 #endif
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <skinning_vertex>
 n=normalMatrix*objectNormal;a=ao;vec4 q=modelViewMatrix*vec4(transformed,1.);p=q.xyz;gl_Position=projectionMatrix*q;
 #ifdef MAP
 fuv=face;
 #endif
 #ifdef VC
 vc=color;
 #endif
 }`,
 fragmentShader:`uniform vec3 b,s,L;uniform float g,px;uniform sampler2D map;varying vec3 n,p;varying float a;
 #ifdef WRK
 varying vec3 vw;
 #endif
 #ifdef MAP
 varying vec3 fuv;
 #endif
 #ifdef VC
 varying vec3 vc;
 #endif
 void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;vec3 E=normalize(-p);
 float d=dot(N,L)*.5+.5-(1.-a)*.42;
 #ifdef WRK
 float wf=sin(vw.x);d+=(wf*.17-.03)*min(vw.y,1.);
 #endif
 vec2 h=mat2(.707,-.707,.707,.707)*gl_FragCoord.xy/px;h=fract(h/5.)-.5;float dot_=length(h);
 float w=fwidth(d)+.004;float k=smoothstep(.40-w,.40+w,d);
 float half_=smoothstep(.40,.53,d);k*=1.-.55*step(dot_,.42*(1.-half_))*step(half_,.98);
 vec3 B=b,S=s;
 #ifdef VC
 B=vc;S=vc*s;
 #endif
 #ifdef MAP
 if(fuv.z>.12){vec4 t=texture2D(map,fuv.xy);B=mix(B,t.rgb,t.a);S=mix(S,t.rgb*vec3(.86,.72,.74),t.a);}
 #endif
 vec3 c=mix(S,B,k);
 #ifdef WRK
 float cr=smoothstep(.80,.93,-wf)*smoothstep(.22,.5,vw.y)*smoothstep(-.5,.25,vw.z);c=mix(c,S*.5,cr*.9);
 #endif
 float sp=dot(N,normalize(L+E));c=mix(c,mix(B,vec3(1.),.62),g*smoothstep(.974,.98,sp)*k);
 float r=1.-max(dot(N,E),0.);c=mix(c,mix(B,vec3(1.),.35),smoothstep(.62,.66,r)*step(.1,dot(N,normalize(vec3(.8,.3,-.2))))*.5*a);
 gl_FragColor=vec4(c,1.);}`});mats.push(m);return m};
const inkM=(w,wr)=>new THREE.ShaderMaterial({side:THREE.BackSide,defines:wr?{WRK:1}:{},uniforms:{w:{value:w},fx:FX},vertexShader:`uniform float w;
 #ifdef WRK
 attribute vec4 wk;uniform float fx[9];varying vec3 vw;
 #endif
 #include <skinning_pars_vertex>
 void main(){vec3 objectNormal=normal,transformed=position;
 #ifdef WRK
 float wa=fx[int(wk.w+.5)]*wk.z,wi=.3+.7*smoothstep(-.35,.7,wk.y),wp=wk.x*(8.2+1.6*wk.y)+1.1*sin(wk.y*2.6+wk.w*2.);vw=vec3(wp,wa*wi,wk.y);
 transformed+=normal*(sin(wp)*.075-.02)*wa*wi;
 #endif
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <skinning_vertex>
 vec4 q=modelViewMatrix*vec4(transformed,1.);vec3 n=normalize(normalMatrix*objectNormal);q.xyz+=n*w*clamp(-q.z/38.,.3,1.3);
 #ifdef WRK
 q.xyz*=1.+.12/length(q.xyz);
 #endif
 gl_Position=projectionMatrix*q;}`,fragmentShader:`void main(){gl_FragColor=vec4(.09,.07,.11,1.);}`});
// sombra: la malla (ya deformada por los huesos) se aplasta contra el suelo siguiendo el sol; la plantilla evita que se sume dos veces
const SUN=V(-.42,.8,.38),shMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,stencilWrite:true,stencilRef:1,stencilFunc:THREE.NotEqualStencilFunc,stencilZPass:THREE.ReplaceStencilOp,uniforms:{d:{value:new THREE.Vector2(SUN.x/SUN.y,SUN.z/SUN.y)}},
 vertexShader:`uniform vec2 d;
 #include <skinning_pars_vertex>
 void main(){vec3 transformed=position;
 #include <skinbase_vertex>
 #include <skinning_vertex>
 vec4 w=modelMatrix*vec4(transformed,1.);w.y=max(w.y,0.);w.xz-=d*w.y;w.y=.004;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`void main(){gl_FragColor=vec4(.13,.2,.34,.5);}`});
const solid=c=>new THREE.MeshBasicMaterial({color:c});

