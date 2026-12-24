/* ---------- botones ---------- */
const FM=[['def','¡Esquivar!'],...Object.entries(ATK).map(([k,a])=>[k,a.n]),['fin','Terminar']];
const acts=document.getElementById('acts'),hud=document.getElementById('hud');
const fill=(L,p)=>acts.innerHTML=L.map(([k,n])=>`<button data-${p}="${k}">${n}</button>`).join('');
fill(MENU,'a');
function bars(){hud.querySelectorAll('i').forEach((b,i)=>b.style.transform=`scaleX(${(i?F.rob:F.her).hp/100})`)}
function fightUI(v){acts.classList.toggle('fight',v);fill(v?FM:MENU,v?'f':'a');acts.scrollLeft=0;hud.hidden=!v;ideas.hidden=$('orden').hidden=$('mini').hidden=$('palo').hidden=v;pintaVida();document.getElementById('who').hidden=v||!duo;if(v){bars();document.getElementById('rn').textContent=F.amigo?EL.s.nom:'Robot · nivel '+LV}document.getElementById('views').hidden=true;more.parentNode.hidden=v;document.getElementById('faces').hidden=true;if(v&&more.getAttribute('aria-expanded')==='true')more.click();acts.hidden=!v;size()}
const cmd=k=>{if(!F||F.st==='fuera')return;if(k==='fin'){endDuel();return}F.man_=1;const X=F.rob.x,h=F.her;
 if(k==='def'){F.q=null;if(X&&!X.done)X.want=1;else if(free_(h)&&F.st==='pelea')setC(h,'finta',.06)}else if(ATK[k])F.q=k;light2()};
const light2=()=>acts.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',!!F&&b.dataset.f===F.q));
// al tocar, no al soltar: así responde antes
acts.addEventListener('pointerdown',e=>{const f=e.target.dataset?.f;if(f&&f!=='fin'){cmd(f);e.target.classList.add('hit');setTimeout(()=>e.target.classList.remove('hit'),140)}});
acts.onclick=e=>{const a=e.target.dataset.a,f=e.target.dataset.f;if(f){if(f==='fin'||e.detail===0)cmd(f);return}if(a){hint?.remove();if(F)return;mando();if(a==='cafe'){pideCafe();return}if(a==='helado'){pideHelado();return}if(fuera_(a))return;if(a==='wave')hello();else if(a==='duelo')duel();else act?.name===a&&act.C.loop?stopAct():play(a)}};


