var SYSTEMS=[
 {id:'anlr',num:'01',name:'ANLR',full:'ANLR — Android Native Linux Runtime',tags:['Rust','Kotlin','C-JNI','Debian 13 ARM64'],status:'Flagship build · Open source',desc:'Debian 13 ARM64 running on stock Android — no root required for the core — with a hand-written terminal emulator. The hardest thing I have built, layer by layer.',feats:['Full Debian 13 ARM64 userland on a stock, unrooted phone','Rust core with a Kotlin app shell, bridged through hand-written C-JNI','Terminal emulator written from scratch — rendering, input, escapes','Proven daily on a rooted Moto G67 Power 5G test device'],learned:'How Android, the Linux kernel and a terminal actually meet — nothing teaches like building the bridge yourself.',link:null,linkLabel:null},
 {id:'devh',num:'02',name:'DEVH DeviceLab',full:'DEVH — DeviceLab Diagnostics',tags:['Python','ADB','Fastboot'],status:'Working tool · Used on real phones',desc:'Android diagnostics over ADB/Fastboot: health, partitions, logs and hardware truth from a single Python tool. Built for the bench, used on real phones.',feats:['One Python tool for device health, partitions and logs','Reads what the phone reports — and flags what it hides','ADB for live diagnostics, Fastboot for the low-level work','The tool behind my Android automation service (Basic $20 and up)'],learned:'A phone lies politely through its settings app; ADB and Fastboot tell the truth.',link:null,linkLabel:null},
 {id:'andro',num:'03',name:'AndroLink',full:'AndroLink — Device Control in Go',tags:['Go','ADB','SSH'],status:'Daily driver · Single binary',desc:'Control Android devices over ADB and SSH from Go — fast, single-binary, scriptable. The glue between rex and every phone on the desk.',feats:['One Go binary — no runtime, no dependencies to install','Drives devices over ADB locally and SSH remotely','Scriptable, so repetitive device work becomes one command','Connects rex to every phone on the bench'],learned:'Go earns its keep in tooling: fast to build, trivial to ship, easy to script around.',link:null,linkLabel:null},
 {id:'lhi',num:'04',name:'LHI Cloud',full:'LHI Cloud — Hardware Intelligence SaaS',tags:['C11','Linux','Windows Agent','Vercel'],status:'Live product · lhi-cloud.vercel.app',desc:'Linux Hardware Intelligence turned hosted SaaS: a ~45 KB agent reports CPU, RAM, storage, SMART and thermals. Live now, with rex as the reference machine.',feats:['~45 KB C11 agent — small enough to run anywhere, always on','CPU, RAM, storage, SMART health and thermals, plus hardware-change detection','Agents for Linux and Windows; dashboard live on Vercel','rex (Ryzen 7 · 12 cores · 14 GB RAM · 453 GB NVMe) is the labelled reference machine'],learned:'Hardware tells stories over time — monitoring is really about noticing the change, not the number.',link:'https://lhi-cloud.vercel.app',linkLabel:'Visit live site'},
 {id:'muft',num:'05',name:'MuftWeb',full:'MuftWeb — Free Websites for Startups',tags:['Web','Vercel','Policy-first'],status:'Live service · Taking briefs',desc:'Free website studio for startups and entrepreneurs: ₹0 design, client-owned hosting, a 12-point policy agreed before work starts. Live and taking briefs.',feats:['₹0 design fee — the client brings hosting, I bring the design','12-point policy agreed in writing before any work starts','Every finished site joins my public showcase','Live on Vercel and open for startup briefs right now'],learned:'Free only works with clear rules — the policy page is the product as much as the design is.',link:'https://muftweb.vercel.app',linkLabel:'Visit live site'}
];
var selected=0, manualExplode=null, wire=false, paused=false;
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* countup */
function countUp(el){var t=+el.dataset.count;if(reduced){el.textContent=t;return}var c=0,step=Math.max(1,Math.round(t/30));var iv=setInterval(function(){c+=step;if(c>=t){c=t;clearInterval(iv)}el.textContent=c},30)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp(e.target);io.unobserve(e.target)}})},{threshold:.4});
document.querySelectorAll('[data-count]').forEach(function(el){io.observe(el)});

/* hero iso + pills */
(function(){
 var g=document.getElementById('isoStack');var colors=['#3B2314','#5C3A22','#9E3B0E','#FFB84D','#6B4A33'];
 var html='';
 for(var i=0;i<5;i++){var y=170-i*32;html+='<g data-iso="'+i+'" style="cursor:pointer"><polygon points="110,'+(y-28)+' 310,'+(y-28)+' 350,'+(y-4)+' 150,'+(y-4)+'" fill="'+colors[i]+'" stroke="#3B2314"/><polygon points="150,'+(y-4)+' 350,'+(y-4)+' 350,'+(y+14)+' 150,'+(y+14)+'" fill="#FFFDF7" stroke="#3B2314"/><text x="162" y="'+(y+9)+'" fill="#3B2314" font-family="Space Mono" font-size="11" font-weight="700">0'+(i+1)+' '+SYSTEMS[i].name.toUpperCase()+'</text></g>'}
 g.innerHTML=html;
 var pills=document.getElementById('heroPills');
 SYSTEMS.forEach(function(s,i){var b=document.createElement('button');b.className='pill'+(i===0?' active':'');b.setAttribute('role','tab');b.innerHTML='<i>●</i> '+s.num+' '+s.name;b.onclick=function(){selectSystem(i)};pills.appendChild(b)});
 g.addEventListener('click',function(e){var t=e.target.closest('[data-iso]');if(t)selectSystem(+t.dataset.iso)});
})();
function renderHeroDesc(){
 var s=SYSTEMS[selected];
 document.getElementById('heroDesc').innerHTML='<span class="status-line">'+s.status+'</span><br><strong style="color:var(--ink)">'+s.full+'</strong><br>'+s.desc+'<ul>'+s.feats.slice(0,3).map(function(f){return '<li>'+f+'</li>'}).join('')+'</ul>'+(s.link?' <a class="pass-link" href="'+s.link+'" target="_blank" rel="noopener">'+s.linkLabel+' ↗</a>':'');
 document.querySelectorAll('#heroPills .pill').forEach(function(p,i){p.classList.toggle('active',i===selected)});
 var sd=document.getElementById('stageDetail');
 if(sd){sd.innerHTML='<span class="status-line">Now inspecting · '+s.num+' / 05</span><br><strong>'+s.full+'</strong> — '+s.desc+'<ul>'+s.feats.map(function(f){return '<li>'+f+'</li>'}).join('')+'</ul>'}
}
function selectSystem(i){
 selected=i; renderHeroDesc();
 document.querySelectorAll('#passRail .pass-card').forEach(function(c,j){c.classList.toggle('active',j===i)});
 document.getElementById('stageRead').textContent='EXPLODE '+currentExplode.toFixed(2)+' · 0'+(i+1)+' / 05';
}

/* project cards */
(function(){
 var rail=document.getElementById('passRail');
 SYSTEMS.forEach(function(s,i){
  var d=document.createElement('article');d.className='pass-card'+(i===0?' active':'');d.id='dt-pass-'+s.id;d.tabIndex=0;
  d.setAttribute('role','button');d.setAttribute('aria-label','Inspect '+s.name);
  d.innerHTML='<span class="pass-num">'+s.num+' // SYSTEM</span><h3>'+s.name+'</h3><p class="status-line" style="margin:2px 0 0">'+s.status+'</p><p>'+s.desc+'</p><ul class="pass-feats">'+s.feats.map(function(f){return '<li>'+f+'</li>'}).join('')+'</ul><p class="pass-learned"><b>What it taught me:</b> '+s.learned+'</p><div class="pass-meta">'+s.tags.map(function(t){return '<span class="tag">'+t+'</span>'}).join('')+'</div>'+(s.link?'<p style="margin-top:8px"><a class="pass-link" href="'+s.link+'" target="_blank" rel="noopener" data-cardlink>'+s.linkLabel+' ↗ — '+s.link.replace('https://','')+'</a></p>':'');
  d.addEventListener('click',function(e){if(e.target.closest('[data-cardlink]'))return;selectSystem(i)});
  d.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();selectSystem(i)}});
  rail.appendChild(d);
 });
})();

/* marquee */
(function(){
 var items='PYTHON ✦ GO ✦ RUST ✦ C ✦ KOTLIN ✦ JAVASCRIPT ✦ LINUX ✦ ANDROID INTERNALS ✦ ADB / FASTBOOT ✦ SYSTEMD ✦ GITHUB ACTIONS ✦ TAILSCALE ✦ POSTGRES ✦ REDIS ✦ ';
 document.getElementById('marqueeTrack').textContent=items+items;
})();

/* tilt */
if(!reduced){
 document.querySelectorAll('.tilt').forEach(function(card){
  card.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5;var y=(e.clientY-r.top)/r.height-.5;card.style.transform='perspective(700px) rotateY('+(x*7)+'deg) rotateX('+(-y*7)+'deg) translateY(-3px)'});
  card.addEventListener('pointerleave',function(){card.style.transform=''});
 });
}

/* scroll explode + nav */
var currentExplode=0;
function onScroll(){
 var sec=document.getElementById('projects');var r=sec.getBoundingClientRect();
 var total=sec.offsetHeight-window.innerHeight; var p=total>0?Math.min(1,Math.max(0,-r.top/total)):0;
 if(manualExplode===null) currentExplode=p;
 var ids=['projects','skills','about','services','contact'];var cur='';
 ids.forEach(function(id){var el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<160)cur=id});
 document.querySelectorAll('[data-nav]').forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+cur)});
}
window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

/* mobile menu with focus trap */
var mb=document.getElementById('menuBtn'),mn=document.getElementById('mobileNav');
function closeMenu(returnFocus){mn.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.textContent='Menu';if(returnFocus)mb.focus()}
mb.onclick=function(){
 var open=mn.classList.toggle('open');mb.setAttribute('aria-expanded',open);mb.textContent=open?'Close':'Menu';
 if(open){var first=mn.querySelector('a');if(first)first.focus()}
};
mn.addEventListener('keydown',function(e){
 if(e.key==='Escape'){closeMenu(true);return}
 if(e.key!=='Tab')return;
 var items=[mb].concat(Array.prototype.slice.call(mn.querySelectorAll('a')));
 var idx=items.indexOf(document.activeElement);
 if(e.shiftKey&&(idx<=0)){e.preventDefault();items[items.length-1].focus()}
 else if(!e.shiftKey&&idx===items.length-1){e.preventDefault();items[0].focus()}
});
mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){closeMenu(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('open'))closeMenu(true)});

/* HUD */
document.getElementById('btnExplode').onclick=function(){manualExplode=(manualExplode===1?null:1);if(manualExplode!==null)currentExplode=1;this.textContent=manualExplode===1?'Collapse Z-Stack':'Explode Z-Stack';this.classList.toggle('on',manualExplode===1);selectSystem(selected)};
document.getElementById('btnWire').onclick=function(){wire=!wire;this.classList.toggle('on',wire);applyWire()};
document.getElementById('btnPause').onclick=function(){paused=!paused;this.textContent=paused?'Resume Loop':'Pause Loop';this.classList.toggle('on',paused)};
document.getElementById('btnReset').onclick=function(){resetCam();manualExplode=null;var b=document.getElementById('btnExplode');b.textContent='Explode Z-Stack';b.classList.remove('on')};

/* THREE.JS */
var coarse=window.matchMedia('(pointer: coarse)').matches;
var slabs=[],renderer,scene,camera,az=0.6,pol=0.9,tAz=0.6,tPol=0.9,dragging=false,moved=false,px=0,py=0,threeOn=false;
function applyWire(){slabs.forEach(function(m){m.material.wireframe=wire})}
function resetCam(){tAz=0.6;tPol=0.9}
function initThree(){
 if(threeOn)return;
 if(typeof THREE==='undefined'){document.getElementById('svgFallback').classList.add('show');document.getElementById('gl').style.display='none';return}
 try{
  var canvas=document.getElementById('gl');
  renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(38,1,0.1,100);camera.position.set(6,5,8);camera.lookAt(0,0,0);
  scene.add(new THREE.AmbientLight(0xffffff,0.85));
  var dir=new THREE.DirectionalLight(0xffffff,0.9);dir.position.set(4,6,5);scene.add(dir);
  var cols=[0x3B2314,0x5C3A22,0x9E3B0E,0xFFB84D,0x8A5A33];
  for(var i=0;i<5;i++){
    var mat=new THREE.MeshStandardMaterial({color:cols[i],roughness:.45,metalness:.25});
    var mesh=new THREE.Mesh(new THREE.BoxGeometry(3.6,0.42,2.4),mat);
    mesh.userData.i=i; slabs.push(mesh); scene.add(mesh);
    var edges=new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry),new THREE.LineBasicMaterial({color:0xFFB84D}));mesh.add(edges);
  }
  threeOn=true;
  /* drag orbit — touch uses pan-y at CSS level so vertical page scroll is never trapped */
  canvas.addEventListener('pointerdown',function(e){dragging=true;moved=false;px=e.clientX;py=e.clientY});
  canvas.addEventListener('pointermove',function(e){if(!dragging)return;var dx=e.clientX-px,dy=e.clientY-py;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;if(e.pointerType==='mouse'||moved){tAz+=dx*0.008;tPol=Math.max(0.25,Math.min(1.35,tPol+dy*0.006))}px=e.clientX;py=e.clientY});
  canvas.addEventListener('pointerup',function(){dragging=false});
  canvas.addEventListener('pointercancel',function(){dragging=false});
  var ray=new THREE.Raycaster(),mv=new THREE.Vector2();
  canvas.addEventListener('click',function(e){if(moved)return;var r=canvas.getBoundingClientRect();mv.x=((e.clientX-r.left)/r.width)*2-1;mv.y=-((e.clientY-r.top)/r.height)*2+1;ray.setFromCamera(mv,camera);var hits=ray.intersectObjects(slabs);if(hits.length)selectSystem(hits[0].object.userData.i)});
  canvas.addEventListener('webglcontextlost',function(e){e.preventDefault();document.getElementById('svgFallback').classList.add('show');canvas.style.display='none'});
  function resize(){var w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  window.addEventListener('resize',resize);resize();
  var vis=true;new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(canvas);
  (function loop(){
    requestAnimationFrame(loop);
    if(!vis||document.hidden)return;
    az+=(tAz-az)*0.08;pol+=(tPol-pol)*0.08;
    if(!paused && !dragging) tAz+=0.0012;
    var R=8.2;camera.position.set(R*Math.sin(pol)*Math.sin(az),R*Math.cos(pol),R*Math.sin(pol)*Math.cos(az));camera.lookAt(0,0,0);
    slabs.forEach(function(m,i){var spread=currentExplode*1.05;m.position.y=(i-2)*spread;m.position.z=(i-2)*currentExplode*0.35;m.position.x=(i===selected)?0.22:0});
    document.getElementById('hudRead').textContent='CAM '+az.toFixed(2)+', '+pol.toFixed(2)+' · EXPLODE '+currentExplode.toFixed(2)+' · '+(paused?'PAUSED':'LOOPING');
    document.getElementById('stageRead').textContent='EXPLODE '+currentExplode.toFixed(2)+' · 0'+(selected+1)+' / 05';
    renderer.render(scene,camera);
  })();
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
 else if(e.key==='Home'){selectSystem(0)}
});

/* copy email */
document.getElementById('copyEmail').addEventListener('click',function(){
 var btn=this;
 function done(){btn.textContent='Copied ✓';setTimeout(function(){btn.textContent='Copy email'},2000)}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText('z3nxyron@gmail.com').then(done).catch(function(){fallback()})}else{fallback()}
 function fallback(){var t=document.createElement('textarea');t.value='z3nxyron@gmail.com';document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(e){btn.textContent='z3nxyron@gmail.com'}document.body.removeChild(t)}
});

/* contact form — honest mailto submit */
function setValidity(input,wrapId,bad){
 var w=document.getElementById(wrapId);
 w.classList.toggle('invalid',bad);
 input.setAttribute('aria-invalid',bad?'true':'false');
 if(bad){w.classList.remove('shake');void w.offsetWidth;w.classList.add('shake')}
 return !bad;
}
[['fName','fwName'],['fEmail','fwEmail'],['fMsg','fwMsg']].forEach(function(pair){
 var input=document.getElementById(pair[0]);
 input.addEventListener('blur',function(){
  var v=input.value.trim();
  var bad=pair[0]==='fName'?v.length<2:pair[0]==='fEmail'?!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v):v.length<12;
  if(v.length>0||bad&&input.dataset.touched)setValidity(input,pair[1],bad);
 });
 input.addEventListener('input',function(){input.dataset.touched='1';if(document.getElementById(pair[1]).classList.contains('invalid')){var v=input.value.trim();var bad=pair[0]==='fName'?v.length<2:pair[0]==='fEmail'?!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v):v.length<12;setValidity(input,pair[1],bad)}});
});
document.getElementById('contactForm').addEventListener('submit',function(e){
 e.preventDefault();
 var nameEl=document.getElementById('fName'),emailEl=document.getElementById('fEmail'),msgEl=document.getElementById('fMsg');
 var name=nameEl.value.trim(),email=emailEl.value.trim(),msg=msgEl.value.trim();
 var okName=setValidity(nameEl,'fwName',name.length<2);
 var okEmail=setValidity(emailEl,'fwEmail',!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
 var okMsg=setValidity(msgEl,'fwMsg',msg.length<12);
 if(!(okName&&okEmail&&okMsg)){
  var firstBad=!okName?nameEl:!okEmail?emailEl:msgEl; firstBad.focus(); return;
 }
 var btn=document.getElementById('submitBtn');btn.disabled=true;btn.textContent='Opening your email app…';
 var subject=encodeURIComponent('Project enquiry from '+name);
 var body=encodeURIComponent(msg+'\n\n— '+name+'\nReply to: '+email);
 var mailLink=document.createElement('a');mailLink.href='mailto:z3nxyron@gmail.com?subject='+subject+'&body='+body;document.body.appendChild(mailLink);mailLink.click();document.body.removeChild(mailLink);
 document.getElementById('sentNote').classList.add('show');
 setTimeout(function(){btn.disabled=false;btn.textContent='Send via email →'},1200);
});

renderHeroDesc();
