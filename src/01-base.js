import * as THREE from 'three';
import {OrbitControls} from 'orbit';
THREE.ColorManagement.enabled=false;
const V=(x,y,z)=>new THREE.Vector3(x,y,z), {min,max,abs,sqrt,sin,cos,hypot,PI}=Math;
const clamp=(x,a,b)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t, ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
let HE=0;   // 1 mientras se modela al compañero: mismas articulaciones, otro cuerpo
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};

