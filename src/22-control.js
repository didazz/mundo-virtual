/* ---------- dedo, ratón y teclado ---------- */
let hold=null,t1=0;const ray=new THREE.Raycaster(),fingers=new Set(),ground=new THREE.Plane(V(0,1,0),0),hint=document.getElementById('hint');
const cast=e=>{ray.setFromCamera(new THREE.Vector2(e.x/innerWidth*2-1,1-e.y/innerHeight*2),cam);return ray.ray};
const spot=e=>{const q=cast(e),p=q.intersectPlane(ground,V(0,0,0)),P=fig.position;if(p&&hypot(p.x-P.x,p.z-P.z)<150)return[p.x,p.z,hypot(p.x,p.z)<120];const d=q.direction,l=hypot(d.x,d.z);return[P.x+d.x/l*50,P.z+d.z/l*50,false]};
const aim=()=>{const[x,z]=spot(hold),P=fig.position;if(performance.now()-t1>180&&hypot(x-P.x,z-P.z)<2.2){dest=null;return}go(x,z)};
cv.addEventListener('pointerdown',e=>{fingers.add(e.pointerId);const p={x:e.clientX,y:e.clientY,id:e.pointerId};
 if(e.pointerType==='mouse'&&e.button)return;
 if(fingers.size>1){hold=null;dest=null;return}
 if(duo&&!F&&fingers.size===1&&cast(p).distanceSqToSegment(V(MATE.position.x,1,MATE.position.z),V(MATE.position.x,17.4,MATE.position.z))<2.6&&true){lleva();greet=1;return}
 const onHer=cast(p).distanceSqToSegment(V(fig.position.x,1,fig.position.z),V(fig.position.x,16.5,fig.position.z))<2.6,s=spot(p),steerIt=!F&&!onHer&&s[2];
 ctl.touches.ONE=ctl.mouseButtons.LEFT=null;
 if(onHer&&!F){hello();return}
 if(!steerIt){ctl.touches.ONE=THREE.TOUCH.ROTATE;ctl.mouseButtons.LEFT=THREE.MOUSE.ROTATE;return}   // en el cielo, el dedo gira la cámara
 hold=p;t1=e.timeStamp;mando();if(act?.C.loop)stopAct();if(opt.walk)toggle('walk',false);hint?.remove()},{capture:true});
addEventListener('pointermove',e=>{if(hold&&e.pointerId===hold.id){hold.x=e.clientX;hold.y=e.clientY}});
const up_=e=>{fingers.delete(e.pointerId);if(hold&&e.pointerId===hold.id){const tap=e.timeStamp-t1<350&&e.type==='pointerup';if(tap){const s=spot(hold);if(s[2]&&tocaLocal(s[0],s[1]))dest=null;else aim()}else dest=null;hold=null}};
addEventListener('pointerup',up_);addEventListener('pointercancel',up_);cv.addEventListener('contextmenu',e=>e.preventDefault());
const KY={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',w:'u',s:'d',a:'l',d:'r'},kk=e=>KY[e.key.length>1?e.key:e.key.toLowerCase()];
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.key==='Shift')keys.has('u')||keys.has('d')||keys.has('l')||keys.has('r')?keys.add('run'):0;if(e.key===' '&&(F||e.target===document.body)){e.preventDefault();F?cmd('def'):play('salto')}if(F&&e.key>='1'&&e.key<='7'){cmd(Object.keys(ATK)[e.key-1]);return}const k=kk(e);if(k&&!e.ctrlKey&&!e.metaKey){mando();keys.add(k);if(opt.walk)toggle('walk',false);hint?.remove();e.preventDefault()}});
addEventListener('keyup',e=>{if(e.key==='Shift')keys.delete('run');const k=kk(e);if(k&&keys.delete(k)&&![...keys].some(q=>q!=='run')){keys.clear();dest=null}});addEventListener('blur',()=>{keys.clear();hold=null;fingers.clear()});
