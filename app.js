
var SYSTEMS=[
 {id:'anlr',num:'01',name:'ANLR',full:'ANLR — Android Native Linux Runtime',cost:3.2,hours:6,tags:['Rust','Kotlin','C-JNI','Debian 13 ARM64'],desc:'Debian 13 ARM64 running on stock Android — no root required for the core — with a hand-written terminal emulator. The hardest thing I have built, layer by layer.',kernel:'$ anlr boot --image debian13-arm64\n[ok] namespace · [ok] terminal · [ok] shell\nANLR ready in 1.84s',link:null},
 {id:'devh',num:'02',name:'DEVH DeviceLab',full:'DEVH — DeviceLab Diagnostics',cost:2.4,hours:4,tags:['Python','ADB','Fastboot'],desc:'Android diagnostics over ADB/Fastboot: health, partitions, logs and hardware truth from a single Python tool. Built for the bench, used on real phones.',kernel:'$ devh scan --device portov\nSoC SM7435 · Kernel 6.6 · Slot _a\nHealth: GOOD · 47 checks passed',link:null},
 {id:'andro',num:'03',name:'AndroLink',full:'AndroLink — Device Control in Go',cost:2.0,hours:3,tags:['Go','ADB','SSH'],desc:'Control Android devices over ADB and SSH from Go — fast, single-binary, scriptable. The glue between rex and every phone on the desk.',kernel:'$ androlink connect portov\ntransport: ssh · latency 11ms\nsession open · shell ready',link:null},
 {id:'lhi',num:'04',name:'LHI Cloud',full:'LHI Cloud — Hardware Intelligence SaaS',cost:2.8,hours:5,tags:['C11','Linux','Windows Agent','Vercel'],desc:'Linux Hardware Intelligence turned hosted SaaS: a ~45 KB agent reports CPU, RAM, storage, SMART and thermals. Live now, with rex as the reference machine.',kernel:'$ lhi-agent --once\ncpu 12c · ram 14GB · nvme 453GB\nsmart: unknown→fix queued · temp 49°C',link:'https://lhi-cloud.vercel.app'},
 {id:'muft',num:'05',name:'MuftWeb',full:'MuftWeb — Free Websites for Startups',cost:1.8,hours:3,tags:['Web','Vercel','Policy-first'],desc:'Free website studio for startups and entrepreneurs: ₹0 design, client-owned hosting, a 12-point policy agreed before work starts. Live and taking briefs.',kernel:'$ muftweb status\npolicy: 12 points · price: ₹0 design\ndeploy: muftweb.vercel.app · live',link:'https://muftweb.vercel.app'}
];
var selected=0, manualExplode=null, wire=false, paused=false;

/* countup */
function countUp(el){var t=+el.dataset.count,c=0,step=Math.max(1,Math.round(t/30));var iv=setInterval(function(){c+=step;if(c>=t){c=t;clearInterval(iv)}el.textContent=c},30)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp(e.target);io.unobserve(e.target)}})},{threshold:.4});
document.querySelectorAll('[data-count]').forEach(function(el){io.observe(el)});

/* hero iso + pills */
(function(){
 var g=document.getElementById('isoStack');var colors=['#111418','#2A313A','#007A4D','#10D98E','#4A525C'];
 var html='';
 for(var i=0;i<5;i++){var y=170-i*32;html+='<g data-iso="'+i+'" style="cursor:pointer"><polygon points="110,'+(y-28)+' 310,'+(y-28)+' 350,'+(y-4)+' 150,'+(y-4)+'" fill="'+colors[i]+'" stroke="#111418"/><polygon points="150,'+(y-4)+' 350,'+(y-4)+' 350,'+(y+14)+' 150,'+(y+14)+'" fill="#FFFFFF" stroke="#111418"/><text x="162" y="'+(y+9)+'" fill="#111418" font-family="Space Mono" font-size="11" font-weight="700">0'+(i+1)+' '+SYSTEMS[i].name.toUpperCase()+'</text></g>'}
 g.innerHTML=html;
 var pills=document.getElementById('heroPills');
 SYSTEMS.forEach(function(s,i){var b=document.createElement('button');b.className='pill'+(i===0?' active':'');b.innerHTML='<i>●</i> '+s.num+' '+s.name;b.onclick=function(){selectSystem(i,true)};pills.appendChild(b)});
 g.addEventListener('click',function(e){var t=e.target.closest('[data-iso]');if(t)selectSystem(+t.dataset.iso,true)});
})();
function renderHeroDesc(){
 var s=SYSTEMS[selected];
 document.getElementById('heroDesc').innerHTML='<strong style="color:var(--ink)">'+s.full+'</strong><br>'+s.desc+(s.link?' <a class="pass-link" href="'+s.link+'" target="_blank" rel="noopener">Visit live ↗</a>':'');
 document.querySelectorAll('#heroPills .pill').forEach(function(p,i){p.classList.toggle('active',i===selected)});
 document.getElementById('snapText').innerHTML=SYSTEMS.map(function(x,i){return (i===selected?'▸ ':'  ')+x.num+' '+x.name+' — '+x.tags.join(' · ')}).join('<br>');
}
function selectSystem(i,scroll){
 selected=i; renderHeroDesc();
 document.querySelectorAll('.pass-card').forEach(function(c,j){c.classList.toggle('active',j===i)});
 document.getElementById('stageRead').textContent='EXPLODE '+currentExplode.toFixed(2)+' · PASS 0'+(i+1)+' / 05';
 updateKernel();
 if(scroll){var el=document.getElementById('dt-pass-'+SYSTEMS[i].id); if(el && window.innerWidth>860){/* keep in view gently */}}
}

/* rail cards */
(function(){
 var rail=document.getElementById('passRail');
 SYSTEMS.forEach(function(s,i){
  var b=document.createElement('button');b.className='pass-card'+(i===0?' active':'');b.id='dt-pass-'+s.id;
  b.innerHTML='<span class="pass-num">'+s.num+' // PASS</span><h3>'+s.name+'</h3><p>'+s.desc+'</p><div class="pass-meta">'+s.tags.map(function(t){return '<span class="tag">'+t+'</span>'}).join('')+'</div>'+(s.link?'<p style="margin-top:10px"><span class="pass-link">Live site ↗ '+s.link.replace('https://','')+'</span></p>':'');
  b.onclick=function(){selectSystem(i,false); if(s.link && event.detail===2){} };
  b.addEventListener('dblclick',function(){if(s.link)window.open(s.link,'_blank')});
  rail.appendChild(b);
 });
})();

/* marquee */
(function(){
 var items='PYTHON ✦ GO ✦ RUST ✦ C ✦ KOTLIN ✦ JAVASCRIPT ✦ LINUX ✦ ANDROID INTERNALS ✦ ADB / FASTBOOT ✦ SYSTEMD ✦ GITHUB ACTIONS ✦ TAILSCALE ✦ POSTGRES ✦ REDIS ✦ ';
 document.getElementById('marqueeTrack').textContent=items+items;
})();

/* tilt */
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.querySelectorAll('.tilt').forEach(function(card){
  card.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5;var y=(e.clientY-r.top)/r.height-.5;card.style.transform='perspective(700px) rotateY('+(x*7)+'deg) rotateX('+(-y*7)+'deg) translateY(-3px)'});
  card.addEventListener('pointerleave',function(){card.style.transform=''});
 });
}

/* budget lab */
var target=16.6, scale=1;
var togglesEl=document.getElementById('toggles');
var state={}; SYSTEMS.forEach(function(s){state[s.id]=true});
SYSTEMS.forEach(function(s){
 var row=document.createElement('div');row.className='switch-row';
 row.innerHTML='<div><strong>'+s.num+' '+s.name+'</strong><div class="mono" style="font-size:.75rem;color:var(--slate)">base '+s.cost.toFixed(1)+' units · ~'+s.hours+' h/wk</div></div>';
 var sw=document.createElement('button');sw.className='switch';sw.setAttribute('role','switch');sw.setAttribute('aria-checked','true');sw.setAttribute('aria-label','Toggle '+s.name);
 sw.onclick=function(){var v=sw.getAttribute('aria-checked')!=='true';sw.setAttribute('aria-checked',v);state[s.id]=v;calcLab()};
 row.appendChild(sw);togglesEl.appendChild(row);
});
document.getElementById('scaleRange').addEventListener('input',function(e){scale=+e.target.value;document.getElementById('scaleVal').textContent=scale.toFixed(2)+'×';calcLab()});
document.querySelectorAll('[data-target]').forEach(function(b){b.onclick=function(){target=+b.dataset.target;document.getElementById('targetVal').textContent=target.toFixed(1);calcLab()}});
function calcLab(){
 var total=0,active=0,bottleneck='—',max=-1,hours=0;
 SYSTEMS.forEach(function(s){if(state[s.id]){var c=s.cost*scale;total+=c;hours+=s.hours*scale;active++;if(c>max){max=c;bottleneck=s.num+' '+s.name}}});
 document.getElementById('loadVal').textContent=total.toFixed(1);
 document.getElementById('mActive').textContent=active+' / 5 (+ SRC BEAST API)';
 document.getElementById('mHours').textContent='~'+hours.toFixed(1)+' h / week (simulated)';
 document.getElementById('mBottleneck').textContent=bottleneck;
 var pct=Math.min(100,total/target*100);
 var f=document.getElementById('meterFill');f.style.width=pct+'%';f.classList.toggle('over',total>target);
 var pill=document.getElementById('statusPill');
 if(total>target){pill.textContent='OVER BUDGET — SCOPE MUST DROP';pill.className='status-pill over'}else{pill.textContent='WITHIN BUDGET — '+(target-total).toFixed(1)+' UNITS HEADROOM';pill.className='status-pill ok'}
 document.getElementById('liveBadge').innerHTML='LOAD <b>'+total.toFixed(1)+' units</b> · 19 PROJECTS';
 updateKernel();
}
function updateKernel(){var s=SYSTEMS[selected];document.getElementById('kernelView').textContent=s.kernel+'\n// '+(state[s.id]?'IN SCOPE':'PAUSED')+' · scale '+scale.toFixed(2)+'×'}
calcLab(); renderHeroDesc();

/* scroll explode + nav */
var currentExplode=0;
function onScroll(){
 var sec=document.getElementById('dissection');var r=sec.getBoundingClientRect();
 var total=sec.offsetHeight-window.innerHeight; var p=total>0?Math.min(1,Math.max(0,-r.top/total)):0;
 if(manualExplode===null) currentExplode=p;
 /* active nav */
 var ids=['dissection','budget','architecture','about','access'];var cur='';
 ids.forEach(function(id){var el=document.getElementById(id);if(el.getBoundingClientRect().top<160)cur=id});
 document.querySelectorAll('[data-nav]').forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+cur)});
}
window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

/* mobile menu */
var mb=document.getElementById('menuBtn'),mn=document.getElementById('mobileNav');
mb.onclick=function(){var o=mn.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
mn.querySelectorAll('a').forEach(function(a){a.onclick=function(){mn.classList.remove('open');mb.textContent='Menu'}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){mn.classList.remove('open')}});

/* HUD */
document.getElementById('btnExplode').onclick=function(){manualExplode=(manualExplode===1?null:1);if(manualExplode!==null)currentExplode=1;this.textContent=manualExplode===1?'Collapse Z-Stack':'Explode Z-Stack';this.classList.toggle('on',manualExplode===1)};
document.getElementById('btnWire').onclick=function(){wire=!wire;this.classList.toggle('on',wire);applyWire()};
document.getElementById('btnPause').onclick=function(){paused=!paused;this.textContent=paused?'Resume Loop':'Pause Loop';this.classList.toggle('on',paused)};
document.getElementById('btnReset').onclick=function(){resetCam();manualExplode=null;document.getElementById('btnExplode').textContent='Explode Z-Stack'};

/* THREE.JS */
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var coarse=window.matchMedia('(pointer: coarse)').matches;
var slabs=[],renderer,scene,camera,az=0.6,pol=0.9,tAz=0.6,tPol=0.9,dragging=false,px=0,py=0,threeOn=false;
function applyWire(){slabs.forEach(function(m){m.material.wireframe=wire})}
function resetCam(){tAz=0.6;tPol=0.9}
function initThree(){
 if(threeOn||typeof THREE==='undefined'){if(typeof THREE==='undefined')document.getElementById('svgFallback').classList.add('show');return}
 try{
  var canvas=document.getElementById('gl');
  renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(38,1,0.1,100);camera.position.set(6,5,8);camera.lookAt(0,0,0);
  scene.add(new THREE.AmbientLight(0xffffff,0.85));
  var dir=new THREE.DirectionalLight(0xffffff,0.9);dir.position.set(4,6,5);scene.add(dir);
  var cols=[0x111418,0x2A313A,0x007A4D,0x10D98E,0x4A525C];
  for(var i=0;i<5;i++){
    var mat=new THREE.MeshStandardMaterial({color:cols[i],roughness:.45,metalness:.25});
    var mesh=new THREE.Mesh(new THREE.BoxGeometry(3.6,0.42,2.4),mat);
    mesh.userData.i=i; slabs.push(mesh); scene.add(mesh);
    var edges=new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry),new THREE.LineBasicMaterial({color:0x10D98E}));mesh.add(edges);
  }
  threeOn=true;
  /* drag orbit */
  canvas.addEventListener('pointerdown',function(e){dragging=true;px=e.clientX;py=e.clientY;canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener('pointermove',function(e){if(!dragging)return;tAz+=(e.clientX-px)*0.008;tPol=Math.max(0.25,Math.min(1.35,tPol+(e.clientY-py)*0.006));px=e.clientX;py=e.clientY});
  canvas.addEventListener('pointerup',function(){dragging=false});
  canvas.addEventListener('pointercancel',function(){dragging=false});
  /* raycast click */
  var ray=new THREE.Raycaster(),mv=new THREE.Vector2();
  canvas.addEventListener('click',function(e){var r=canvas.getBoundingClientRect();mv.x=((e.clientX-r.left)/r.width)*2-1;mv.y=-((e.clientY-r.top)/r.height)*2+1;ray.setFromCamera(mv,camera);var hits=ray.intersectObjects(slabs);if(hits.length)selectSystem(hits[0].object.userData.i,false)});
  canvas.addEventListener('webglcontextlost',function(e){e.preventDefault();document.getElementById('svgFallback').classList.add('show')});
  function resize(){var w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  window.addEventListener('resize',resize);resize();
  var vis=true;new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(canvas);
  (function loop(t){
    requestAnimationFrame(loop);
    if(!vis||document.hidden)return;
    az+=(tAz-az)*0.08;pol+=(tPol-pol)*0.08;
    if(!paused && !dragging) tAz+=0.0012;
    var R=8.2;camera.position.set(R*Math.sin(pol)*Math.sin(az),R*Math.cos(pol),R*Math.sin(pol)*Math.cos(az));camera.lookAt(0,0,0);
    slabs.forEach(function(m,i){var spread=currentExplode*1.05;m.position.y=(i-2)*spread; m.position.z=(i-2)*currentExplode*0.35; if(i===selected){m.position.x=0.22}else{m.position.x=0}});
    document.getElementById('hudRead').textContent='CAM '+az.toFixed(2)+', '+pol.toFixed(2)+' · EXPLODE '+currentExplode.toFixed(2)+' · '+(paused?'PAUSED':'LOOPING');
    renderer.render(scene,camera);
  })(0);
 }catch(err){document.getElementById('svgFallback').classList.add('show');document.getElementById('gl').style.display='none'}
}
if(reduced){document.getElementById('svgFallback').classList.add('show');document.getElementById('gl').style.display='none'}
else if(coarse){var lb=document.getElementById('btnLaunch');lb.style.display='';lb.onclick=function(){lb.style.display='none';initThree()}}
else if('requestIdleCallback' in window){requestIdleCallback(function(){initThree()},{timeout:1800})}else{setTimeout(initThree,600)}

/* keyboard on canvas */
document.getElementById('gl').addEventListener('keydown',function(e){
 if(e.key==='ArrowLeft'){tAz-=0.2;e.preventDefault()} else if(e.key==='ArrowRight'){tAz+=0.2;e.preventDefault()}
 else if(e.key==='ArrowUp'){tPol=Math.max(.25,tPol-.12);e.preventDefault()} else if(e.key==='ArrowDown'){tPol=Math.min(1.35,tPol+.12);e.preventDefault()}
 else if(e.key==='e'||e.key==='E'){document.getElementById('btnExplode').click()}
 else if(e.key==='w'||e.key==='W'){document.getElementById('btnWire').click()}
 else if(e.key==='r'||e.key==='R'){resetCam()}
 else if(e.key==='Home'){selectSystem(0,false)}
});

/* form */
var lastBrief='';
document.getElementById('accessForm').addEventListener('submit',function(e){
 e.preventDefault();
 var name=document.getElementById('fName').value.trim();
 var email=document.getElementById('fEmail').value.trim();
 var scene=document.getElementById('fScene').value.trim();
 var api=document.getElementById('fApi').value;
 var ok=true;
 function mark(id,bad){var w=document.getElementById(id);w.classList.toggle('invalid',bad);if(bad){w.classList.remove('shake');void w.offsetWidth;w.classList.add('shake');ok=false}}
 mark('fwName',name.length<2); mark('fwEmail',!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)); mark('fwScene',scene.length<12);
 if(!ok)return;
 var btn=document.getElementById('submitBtn');btn.textContent='Stamping…';btn.disabled=true;
 setTimeout(function(){
  var code='KK-'+Math.random().toString(36).slice(2,8).toUpperCase();
  lastBrief='KESHAV KUMAR — PROJECT BRIEF '+code+'\nType: '+api+'\nFrom: '+name+' <'+email+'>\nProject: '+scene+'\n\nGenerated locally in browser. Not sent automatically.';
  document.getElementById('receiptText').textContent=lastBrief;
  document.getElementById('receipt').classList.add('show');
  btn.textContent='Generate local brief →';btn.disabled=false;
  document.getElementById('receipt').scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest'});
 },650);
});
document.getElementById('dlBtn').onclick=function(){
 if(!lastBrief)return;
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lastBrief],{type:'text/plain'}));a.download='keshav-brief.txt';a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
};
