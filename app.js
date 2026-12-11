
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var finePointer=window.matchMedia('(pointer: fine)').matches;
var coarse=window.matchMedia('(pointer: coarse)').matches;

var PROJECTS=[
 {num:'01',name:'ANLR',full:'ANLR — Android Native Linux Runtime',status:'Flagship build · Open source',desc:'Debian 13 ARM64 running on stock Android — no root required for the core — with a hand-written terminal emulator. The hardest thing I have built, layer by layer.',feats:['Full Debian 13 ARM64 userland on a stock, unrooted phone','Rust core with a Kotlin app shell, bridged through hand-written C-JNI','Terminal emulator written from scratch — rendering, input, escapes','Proven daily on a rooted Moto G67 Power 5G test device'],learned:'How Android, the Linux kernel and a terminal actually meet — nothing teaches like building the bridge yourself.',tags:['Rust','Kotlin','C-JNI','Debian 13 ARM64'],link:'https://github.com/z3nGENZ/Android-Native-Linux-Runtime',linkLabel:'View repo',specs:[['Form','Runtime + Android app'],['Surface','Hand-written terminal'],['Interaction','Full shell, real packages']]},
 {num:'02',name:'DEVH DeviceLab',full:'DEVH — DeviceLab Diagnostics',status:'Working tool · Used on real phones',desc:'Android diagnostics over ADB/Fastboot: health, partitions, logs and hardware truth from a single Python tool. Built for the bench, used on real phones.',feats:['One Python tool for device health, partitions and logs','Reads what the phone reports — and flags what it hides','ADB for live diagnostics, Fastboot for the low-level work','The tool behind my Android automation service (Basic $20 and up)'],learned:'A phone lies politely through its settings app; ADB and Fastboot tell the truth.',tags:['Python','ADB','Fastboot'],link:'https://github.com/z3nGENZ/devh-devicelab',linkLabel:'View repo',specs:[['Form','CLI diagnostics suite'],['Surface','ADB + Fastboot reads'],['Interaction','One command, full report']]},
 {num:'03',name:'AndroLink',full:'AndroLink — Device Control in Go',status:'Daily driver · Single binary',desc:'Control Android devices over ADB and SSH from Go — fast, single-binary, scriptable. The glue between rex and every phone on the desk.',feats:['One Go binary — no runtime, no dependencies to install','Drives devices over ADB locally and SSH remotely','Scriptable, so repetitive device work becomes one command','Connects rex to every phone on the bench'],learned:'Go earns its keep in tooling: fast to build, trivial to ship, easy to script around.',tags:['Go','ADB','SSH'],link:'https://github.com/z3nGENZ/androlink',linkLabel:'View repo',specs:[['Form','Single Go binary'],['Surface','ADB + SSH channels'],['Interaction','Scriptable commands']]},
 {num:'04',name:'LHI Cloud',full:'LHI Cloud — Hardware Intelligence SaaS',status:'Live product · lhi-cloud.vercel.app',desc:'Linux Hardware Intelligence turned hosted SaaS: a ~45 KB agent reports CPU, RAM, storage, SMART and thermals. Live now, with rex as the reference machine.',feats:['~45 KB C11 agent — small enough to run anywhere, always on','CPU, RAM, storage, SMART health and thermals, plus hardware-change detection','Agents for Linux and Windows; dashboard live on Vercel','rex (Ryzen 7 · 12 cores · 14 GB RAM · 453 GB NVMe) is the labelled reference machine'],learned:'Hardware tells stories over time — monitoring is really about noticing the change, not the number.',tags:['C11','Linux','Windows Agent','Vercel'],link:'https://lhi-cloud.vercel.app',linkLabel:'Visit live site',specs:[['Form','Hosted SaaS + agent'],['Surface','~45 KB C11 binary'],['Interaction','Live dashboard']]},
 {num:'05',name:'MuftWeb',full:'MuftWeb — Free Websites for Startups',status:'Live service · Taking briefs',desc:'Free website studio for startups and entrepreneurs: ₹0 design, client-owned hosting, a 12-point policy agreed before work starts. Live and taking briefs.',feats:['₹0 design fee — the client brings hosting, I bring the design','12-point policy agreed in writing before any work starts','Every finished site joins my public showcase','Live on Vercel and open for startup briefs right now'],learned:'Free only works with clear rules — the policy page is the product as much as the design is.',tags:['Web','Vercel','Policy-first'],link:'https://muftweb.vercel.app',linkLabel:'Visit live site',specs:[['Form','Studio + apply flow'],['Surface','₹0 design, client hosting'],['Interaction','Policy-first brief']]},
 {num:'06',name:'SRC BEAST API',full:'SRC BEAST — Production API',status:'In production · Node service',desc:'The API layer under the stack — a production backend in Node with Postgres for durable data and Redis for fast paths. Not a demo: it runs live and serves real requests.',feats:['REST API in Node.js, structured for production traffic','Postgres for records, Redis for caching and hot data','Deployed and running — the backend the other tools can call','Kept observable and boring-in-a-good-way, on purpose'],learned:'Shipping is only half the job — keeping a service up, observable and boring-in-a-good-way is the other half.',tags:['Node.js','Postgres','Redis','REST'],link:'https://github.com/z3nGENZ/src-beast-server',linkLabel:'View repo',specs:[['Form','Production REST API'],['Surface','Node + Postgres + Redis'],['Interaction','Live traffic, real requests']]}
];

/* project cards */
(function(){
 var grid=document.getElementById('projGrid');
 if(grid.querySelector('.proj'))return; /* static cards already in markup (also the no-JS fallback) */
 PROJECTS.forEach(function(p,i){
  var a=document.createElement('article');a.className='proj rv';
  a.innerHTML='<div class="proj-top"><span class="num">'+p.num+' // SYSTEM</span><span class="status">'+p.status+'</span></div><h3>'+p.name+'</h3><p class="full">'+p.full+'</p><p class="desc">'+p.desc+'</p><ul class="feats">'+p.feats.map(function(f){return '<li>'+f+'</li>'}).join('')+'</ul><p class="learned"><b>What it taught me:</b> '+p.learned+'</p><div class="tags">'+p.tags.map(function(t){return '<span class="tag">'+t+'</span>'}).join('')+'</div><div class="proj-foot">'+(p.link?'<a class="proj-link" href="'+p.link+'" target="_blank" rel="noopener">'+p.linkLabel+' ↗ — '+p.link.replace('https://','')+'</a>':'<a class="proj-link" href="https://github.com/z3nGENZ" target="_blank" rel="noopener">On GitHub ↗</a>')+'<button class="detail-btn" data-detail="'+i+'">Case notes +</button></div>';
  grid.appendChild(a);
 });
})();

/* ---------- dialog ---------- */
var dlg=document.getElementById('detail'),lastFocus=null;
function openDlg(kicker,title,sub,bodyHTML){
 lastFocus=document.activeElement;
 document.getElementById('dlgKicker').textContent=kicker;
 document.getElementById('dlgTitle').textContent=title;
 document.getElementById('dlgSub').textContent=sub;
 document.getElementById('dlgBody').innerHTML=bodyHTML;
 if(typeof dlg.showModal==='function'){ if(!dlg.open)dlg.showModal(); }
 else{ dlg.setAttribute('open',''); }
 document.getElementById('dlgClose').focus();
 if(window.__knotSuspend)window.__knotSuspend(true);
}
function closeDlg(){ if(dlg.open)dlg.close(); dlg.removeAttribute('open'); if(window.__knotSuspend)window.__knotSuspend(false); if(lastFocus&&lastFocus.focus)lastFocus.focus(); }
document.getElementById('dlgClose').addEventListener('click',closeDlg);
dlg.addEventListener('click',function(e){ if(e.target===dlg)closeDlg(); });
dlg.addEventListener('close',function(){ if(window.__knotSuspend)window.__knotSuspend(false); });

function projectDlg(i){
 var p=PROJECTS[i];
 var specs='<div class="dlg-specs">'+p.specs.map(function(s){return '<div><p class="k">'+s[0]+'</p><p class="v">'+s[1]+'</p></div>'}).join('')+'</div>';
 var body='<p class="body">'+p.desc+'</p><ul class="feats">'+p.feats.map(function(f){return '<li>'+f+'</li>'}).join('')+'</ul><p class="learned"><b>What it taught me:</b> '+p.learned+'</p>'+specs+'<div class="tags">'+p.tags.map(function(t){return '<span class="tag">'+t+'</span>'}).join('')+'</div>'+(p.link?'<p style="margin-top:14px"><a class="proj-link" href="'+p.link+'" target="_blank" rel="noopener">'+p.linkLabel+' ↗</a></p>':'<p style="margin-top:14px"><a class="proj-link" href="https://github.com/z3nGENZ" target="_blank" rel="noopener">See it on GitHub ↗</a></p>');
 openDlg('Project '+p.num+' · '+p.status,p.name,p.full,body);
}
document.addEventListener('click',function(e){
 var b=e.target.closest('[data-detail]'); if(b){projectDlg(+b.dataset.detail);return}
 var t=e.target.closest('[data-open-project]'); if(t){projectDlg(+t.dataset.openProject);return}
 if(e.target.closest('[data-open-about]')){
  openDlg('About','Design in mind. Code at heart.','Keshav Kumar — systems developer, Bihar, India','<p class="body">I build systems software end to end — a Debian 13 runtime inside stock Android (ANLR), diagnostics that read phones over ADB (DEVH), a Go device-control binary (AndroLink), a hardware-intelligence SaaS (LHI Cloud), a free website studio for startups (MuftWeb), and a production API (SRC BEAST).</p><p class="body">Class 12, PCM, Delhi Public School Bihar, graduating 2027. My workstation is rex — Debian, Ryzen 7, 12 cores. My test bench is one rooted Moto G67 Power 5G that has survived every experiment so far.</p><div class="dlg-specs"><div><p class="k">Form</p><p class="v">Systems + products</p></div><div><p class="k">Surface</p><p class="v">Linux · Android · Web</p></div><div><p class="k">Interaction</p><p class="v">Ships, then maintains</p></div></div><p style="margin-top:14px"><a class="proj-link" href="assets/resume.pdf" download>Download résumé (PDF) ↓</a></p>');
 }
});
document.getElementById('termCard').addEventListener('click',function(){
 openDlg('Experiment 001 · Notes','A knot of possibilities.','applet.ts — the hero experiment, explained','<p class="body">The knot is a (2,3) torus knot drawn by a custom shader: colour runs terracotta to honey along the tube, edges glow with a fresnel rim, and 600 points orbit it in a Fibonacci shell. One continuous loop, no beginning and no end — the same path my work takes from kernel to cloud.</p><div class="dlg-specs"><div><p class="k">Form</p><p class="v">(2,3) torus knot</p></div><div><p class="k">Surface</p><p class="v">Custom GLSL, additive</p></div><div><p class="k">Interaction</p><p class="v">Drag · keys · pause</p></div></div><pre class="mono" style="margin-top:16px;background:var(--paper);border:1px solid var(--line2);border-radius:6px;padding:12px;font-size:.78rem;overflow:auto">const knot = buildKnot(2, 3);\nknot.bind("android");\nknot.bind("linux");\nknot.ship(); // 19 repos</pre><p style="margin-top:14px"><button class="detail-btn" onclick="document.getElementById(\'detail\').close();document.getElementById(\'gl\').focus()">Return to experiment ↗</button></p>');
});

/* ---------- knot fallback SVG (procedural projection) ---------- */
(function(){
 var pts=[];
 for(var i=0;i<=220;i++){var t=i/220*Math.PI*2;var r=2*(1+0.18*Math.cos(3*t));var x=r*Math.cos(2*t),y=r*Math.sin(2*t),z=-0.8*Math.sin(3*t);pts.push((320+x*62+z*14).toFixed(1)+','+(320+y*62-z*20).toFixed(1));}
 var rails='';
 for(var k=0;k<12;k++){var off=k/12*Math.PI*2;var rp=[];for(var j=0;j<=110;j++){var tt=j/110*Math.PI*2;var rr=2*(1+0.18*Math.cos(3*tt));var xx=rr*Math.cos(2*tt)+0.16*Math.cos(tt*3+off),yy=rr*Math.sin(2*tt)+0.16*Math.sin(tt*3+off),zz=-0.8*Math.sin(3*tt);rp.push((320+xx*62+zz*14).toFixed(1)+','+(320+yy*62-zz*20).toFixed(1));}rails+='<polyline points="'+rp.join(' ')+'" fill="none" stroke="#CFA96F" stroke-width="1" opacity="0.5"/>';}
 var dots='';for(var d=0;d<140;d++){var a=d*2.39996,rad=300*Math.sqrt(d/140);dots+='<circle cx="'+(320+rad*Math.cos(a)).toFixed(0)+'" cy="'+(320+rad*Math.sin(a)*0.82).toFixed(0)+'" r="1.6" fill="#BC4B1D" opacity="0.45"/>';}
 document.getElementById('knotFallback').innerHTML='<svg viewBox="0 0 640 640" width="100%" style="max-width:520px;height:auto" role="img" aria-label="Static drawing of the torus knot"><circle cx="320" cy="320" r="298" fill="none" stroke="#E2CDA3"/><circle cx="320" cy="320" r="238" fill="none" stroke="#E2CDA3"/>'+dots+rails+'<polyline points="'+pts.join(' ')+'" fill="none" stroke="#BC4B1D" stroke-width="5" stroke-linejoin="round"/><polyline points="'+pts.join(' ')+'" fill="none" stroke="#F2A93B" stroke-width="1.6" stroke-linejoin="round" opacity="0.8"/></svg>';
})();

/* ---------- Three.js torus knot ---------- */
var knotState={suspended:false};
window.__knotSuspend=function(v){knotState.suspended=v;};
(function(){
 var canvas=document.getElementById('gl'),fallback=document.getElementById('knotFallback');
 var statusEl=document.getElementById('statusText'),fpsEl=document.getElementById('fpsBadge');
 function showFallback(msg){ fallback.classList.add('show'); canvas.style.display='none'; statusEl.innerHTML=msg||'Static preview // <b>stat: idle</b>'; fpsEl.textContent='— FPS'; }
 if(reduced){ showFallback(); return; }
 fallback.classList.add('show'); /* static fallback first — replaced by WebGL once Three.js lazy-loads */
 var started=false,renderer,scene,camera,group,az=0.7,pol=1.05,tAz=0.7,tPol=1.05,panX=0,panY=0,tPanX=0,tPanY=0,dragging=false,shiftDrag=false,px=0,py=0,paused=false,visible=true,frames=0,fpsT=performance.now(),resScale=1,slowTime=0,lastT=performance.now(),lastRender=0,frameInterval=33,kickFn=null;
 var btnPause=document.getElementById('btnPause3d'),btnLaunch=document.getElementById('btnLaunch3d');
 function setStatus(){ statusEl.innerHTML=paused?'System paused // <b>stat: idle</b>':'System online // <b>stat: active</b>'; }
 var threeLoading=false;
 function loadThree(){
  if(threeLoading||typeof THREE!=='undefined')return;
  threeLoading=true;
  var s=document.createElement('script'); s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js'; s.async=true;
  s.onload=function(){ init(); };
  s.onerror=function(){ showFallback(); };
  document.head.appendChild(s);
 }
 function init(){
  if(started)return;
  if(typeof THREE==='undefined'){ loadThree(); return; }
  try{
   renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
   renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.25));
   scene=new THREE.Scene();
   camera=new THREE.PerspectiveCamera(36,1,0.1,100);
   group=new THREE.Group(); scene.add(group);
   var uniforms={uTime:{value:0}};
   var vert='varying vec2 vUv; varying vec3 vN; varying vec3 vV; varying float vZ;\nvoid main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.0); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); vZ=position.z; gl_Position=projectionMatrix*mv; }';
   var frag='varying vec2 vUv; varying vec3 vN; varying vec3 vV; varying float vZ;\nvoid main(){ vec3 terra=vec3(0.737,0.294,0.114); vec3 honey=vec3(0.949,0.663,0.231); vec3 col=mix(terra,honey,smoothstep(-1.6,1.6,vZ)); float fr=pow(1.0-abs(dot(normalize(vN),normalize(vV))),2.0); col+=fr*vec3(1.0,0.78,0.4)*0.55; float band=0.92+0.08*sin(vUv.x*140.0); gl_FragColor=vec4(col*band,0.96); }';
   var mat=new THREE.ShaderMaterial({uniforms:uniforms,vertexShader:vert,fragmentShader:frag,transparent:true});
   var knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.55,0.42,150,20,2,3),mat); group.add(knot);
   var wire=new THREE.Mesh(new THREE.TorusKnotGeometry(1.55,0.425,75,10,2,3),new THREE.MeshBasicMaterial({color:0xF2A93B,wireframe:true,transparent:true,opacity:0.16,blending:THREE.AdditiveBlending,depthWrite:false})); group.add(wire);
   /* particle shell — Fibonacci sphere (lightened for desktop perf, same look) */
   var N=600,pos=new Float32Array(N*3);
   for(var i=0;i<N;i++){var y=1-(i/(N-1))*2,rad=Math.sqrt(Math.max(0,1-y*y)),th=i*2.39996;var R=3.05+((i*37)%10)*0.012;pos[i*3]=Math.cos(th)*rad*R;pos[i*3+1]=y*R;pos[i*3+2]=Math.sin(th)*rad*R;}
   /* Detail layers (particle shell + orbit rings) are built in an idle chunk
      after the knot itself is on screen, so first render is never one long task. */
   function addDetail(){
    var pg=new THREE.BufferGeometry(); pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
    var pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xBC4B1D,size:0.035,transparent:true,opacity:0.65})); group.add(pts);
    function ring(rx,ry,tilt){var ep=[];for(var j=0;j<=60;j++){var a=j/60*Math.PI*2;ep.push(new THREE.Vector3(Math.cos(a)*rx,Math.sin(a)*ry,0));}var g=new THREE.BufferGeometry().setFromPoints(ep);var l=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xC2511F,transparent:true,opacity:0.28}));l.rotation.x=tilt;return l;}
    group.add(ring(2.9,2.9,1.1)); group.add(ring(3.3,2.4,1.35));
   }
   started=true;
   fallback.classList.remove('show'); canvas.style.display='';
   function fit(){var w=canvas.clientWidth||600,h=canvas.clientHeight||480;renderer.setSize(w,h,false);renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.25)*resScale);camera.aspect=w/h;var d=3.6/Math.sin(Math.min(0.314,Math.atan(Math.tan(0.314)*camera.aspect)));camera.userData.dist=Math.max(6.4,d);camera.updateProjectionMatrix();}
   window.addEventListener('resize',fit); fit();
   if('requestIdleCallback' in window){requestIdleCallback(addDetail,{timeout:1500});}else{setTimeout(addDetail,400);}
   canvas.addEventListener('pointerdown',function(e){dragging=true;shiftDrag=e.shiftKey;px=e.clientX;py=e.clientY;canvas.setPointerCapture(e.pointerId);});
   canvas.addEventListener('pointermove',function(e){if(!dragging)return;var dx=e.clientX-px,dy=e.clientY-py;px=e.clientX;py=e.clientY;if(shiftDrag){tPanX=Math.max(-0.45,Math.min(0.45,tPanX+dx*0.004));tPanY=Math.max(-0.45,Math.min(0.45,tPanY+dy*0.004));}else{tAz+=dx*0.008;tPol=Math.max(0.63,Math.min(2.51,tPol+dy*0.006));}});
   function endDrag(){dragging=false}
   canvas.addEventListener('pointerup',endDrag); canvas.addEventListener('pointercancel',endDrag);
   canvas.addEventListener('webglcontextlost',function(e){e.preventDefault();showFallback('Context lost // <b>stat: idle</b>');});
   canvas.addEventListener('webglcontextrestored',function(){fallback.classList.remove('show');canvas.style.display='';fit();});
   /* Perf: render loop is hard-paused (no rAF at all) whenever the hero is
      offscreen, the tab is hidden, playback is paused, or a dialog is open.
      While running it is capped at ~30fps with an adaptive step-down to
      ~20fps + lower resolution on slow devices. Same motion, far less CPU. */
   var rafId=null;
   function shouldRun(){return visible&&!document.hidden&&!paused&&!knotState.suspended&&!dlg.open}
   function kick(){if(started&&rafId===null&&shouldRun()){lastT=performance.now();fpsT=lastT;frames=0;rafId=requestAnimationFrame(loop)}}
   kickFn=kick;
   new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible)kick();}).observe(canvas);
   document.addEventListener('visibilitychange',function(){if(!document.hidden)kick();});
   setInterval(kick,600); /* cheap watchdog: resumes after pause / dialog / suspend state changes */
   function loop(now){
    rafId=requestAnimationFrame(loop);
    if(!shouldRun()){cancelAnimationFrame(rafId);rafId=null;return;}
    if(now-lastRender<frameInterval)return; /* 30fps cap (adaptive: 50ms step on slow devices) */
    var dt=Math.min(0.05,(now-lastT)/1000); lastT=now; lastRender=now;
    az+=(tAz-az)*(1-Math.exp(-6*dt)); pol+=(tPol-pol)*(1-Math.exp(-6*dt));
    panX+=(tPanX-panX)*0.08; panY+=(tPanY-panY)*0.08;
    if(!dragging)tAz+=dt*0.12;
    var d=camera.userData.dist||7.4;
    camera.position.set(d*Math.sin(pol)*Math.sin(az),d*Math.cos(pol),d*Math.sin(pol)*Math.cos(az));
    camera.lookAt(panX,-panY,0); group.position.set(panX,-panY,0);
    uniforms.uTime.value=now*0.001;
    group.rotation.z=Math.sin(now*0.0002)*0.05;
    renderer.render(scene,camera);
    frames++;
    if(now-fpsT>=1000){var fps=Math.round(frames*1000/(now-fpsT));fpsEl.textContent=fps+' FPS';if(fps>0&&fps<24){frameInterval=50;slowTime+=now-fpsT;if(slowTime>=2000&&resScale>0.6){resScale=Math.max(0.6,resScale*0.85);slowTime=0;fit();}}else{frameInterval=33;slowTime=0;}frames=0;fpsT=now;}
   }
   kick();
  }catch(err){ showFallback(); }
 }
 btnPause.addEventListener('click',function(){ paused=!paused; this.textContent=paused?'Resume':'Pause'; this.classList.toggle('on',paused); this.setAttribute('aria-pressed',paused); setStatus(); if(!paused&&kickFn)kickFn(); });
 document.getElementById('btnReset3d').addEventListener('click',function(){ tAz=0.7;tPol=1.05;tPanX=0;tPanY=0; });
 canvas.addEventListener('keydown',function(e){
  if(e.key==='ArrowLeft'){tAz-=0.2;e.preventDefault()} else if(e.key==='ArrowRight'){tAz+=0.2;e.preventDefault()}
  else if(e.key==='ArrowUp'){ if(e.shiftKey)tPanY=Math.max(-0.45,tPanY-0.06); else tPol=Math.max(0.63,tPol-0.1); e.preventDefault()}
  else if(e.key==='ArrowDown'){ if(e.shiftKey)tPanY=Math.min(0.45,tPanY+0.06); else tPol=Math.min(2.51,tPol+0.1); e.preventDefault()}
  else if(e.key==='r'||e.key==='R'||e.key==='Home'){tAz=0.7;tPol=1.05;tPanX=0;tPanY=0;}
 });
 if(coarse){ btnLaunch.style.display=''; btnLaunch.addEventListener('click',function(){ btnLaunch.style.display='none'; init(); }); }
 else{
  var nearIO=new IntersectionObserver(function(es){ if(es[0].isIntersecting){ nearIO.disconnect(); init(); } },{rootMargin:'500px'});
  nearIO.observe(canvas);
  if('requestIdleCallback' in window){ requestIdleCallback(function(){init()},{timeout:3000}); }
  else{ setTimeout(init,1200); }
 }
})();

/* ---------- canvas studies ---------- */
function study(canvasId,draw){
 var cv=document.getElementById(canvasId); if(!cv)return null;
 var ctx=cv.getContext('2d'); var st={paused:false,t:0,mx:-999,my:-999,bar:cv.closest('.study').querySelector('[data-bar]')};
 function size(){ var r=cv.getBoundingClientRect(); var d=Math.min(window.devicePixelRatio||1,1.25); cv.width=Math.max(300,r.width*d); cv.height=230*d; ctx.setTransform(d,0,0,d,0,0); st.w=r.width; st.h=230; }
 size(); window.addEventListener('resize',size);
 cv.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();st.mx=e.clientX-r.left;st.my=e.clientY-r.top;});
 cv.addEventListener('pointerleave',function(){st.mx=-999;st.my=-999;});
 /* Perf: each study runs ONLY while its canvas is on screen and the tab is
    visible — the rAF chain fully stops otherwise — and draws are capped at
    ~30fps (time step doubled, so on-screen speed is unchanged). */
 var vis=false,rafId=null,lastDraw=0;
 function shouldRun(){return vis&&!document.hidden}
 function kick(){if(rafId===null&&shouldRun()){lastDraw=0;rafId=requestAnimationFrame(loop)}}
 function loop(now){
  rafId=requestAnimationFrame(loop);
  if(!shouldRun()){cancelAnimationFrame(rafId);rafId=null;return;}
  if(reduced){ if(!st.drawn){draw(ctx,st);st.drawn=true;} cancelAnimationFrame(rafId);rafId=null;return; }
  if(cv.dataset.paused==='1')return;
  if(now-lastDraw<33)return;
  lastDraw=now;
  st.t+=0.033; draw(ctx,st); if(st.bar)st.bar.style.width=((st.t*7)%100)+'%';
 }
 new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)kick();}).observe(cv);
 document.addEventListener('visibilitychange',function(){if(!document.hidden)kick();});
 kick();
 return st;
}
var INK='#FBEFD8',HONEY='#F2A93B',TERRA='#E0682F',DIM='#8A6A4A';
study('art-grid',function(ctx,st){
 ctx.fillStyle='#241407';ctx.fillRect(0,0,st.w,st.h);
 var cs=26,cols=Math.ceil(st.w/cs),rows=Math.ceil(st.h/cs);
 for(var x=0;x<cols;x++)for(var y=0;y<rows;y++){
  var cx=x*cs+cs/2,cy=y*cs+cs/2;var d=Math.hypot(cx-st.mx,cy-st.my);
  var scan=((st.t*90)%(st.w+160))-80; var sd=Math.abs(cx-scan);
  var glow=Math.max(0,1-d/130)*0.9+Math.max(0,1-sd/60)*0.55;
  ctx.fillStyle=glow>0.06?'rgba(242,169,59,'+(0.12+glow*0.75)+')':'rgba(251,239,216,0.07)';
  ctx.fillRect(x*cs+3,y*cs+3,cs-6,cs-6);
 }
 ctx.fillStyle=DIM;ctx.font='10px "Geist Mono",monospace';ctx.fillText('ADB PROBE · /dev/block · OK',12,st.h-10);
});
study('art-shift',function(ctx,st){
 ctx.fillStyle='#200F1E';ctx.fillStyle='#221206';ctx.fillRect(0,0,st.w,st.h);
 var cols=[TERRA,HONEY,'#D98E4A','#B4551F','#FFC766']; var bh=st.h/5;
 var load=st.my>=0?1-st.my/st.h:0.35;
 for(var b=0;b<5;b++){
  ctx.beginPath();
  for(var x=0;x<=st.w;x+=8){var y=b*bh+bh/2+Math.sin(x*0.012+st.t*(0.6+b*0.22)+b*1.7)*(8+load*16)+Math.sin(x*0.05-st.t*1.4)*2;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}
  ctx.strokeStyle=cols[b];ctx.lineWidth=2.4;ctx.stroke();
  ctx.fillStyle=DIM;ctx.font='10px "Geist Mono",monospace';ctx.fillText(['CPU','THERM','STORE','SMART','NET'][b],10,b*bh+14);
 }
});
(function(){
 var nodes=[],i; for(i=0;i<42;i++){nodes.push({hx:0,hy:0,x:0,y:0,vx:0,vy:0,seed:i*1.37});}
 var st=study('art-form',function(ctx,s){
  ctx.fillStyle='#201105';ctx.fillRect(0,0,s.w,s.h);
  nodes.forEach(function(n,idx){
   n.hx=(idx%7)/6*s.w*0.86+s.w*0.07+Math.sin(s.t*0.4+n.seed)*10;
   n.hy=Math.floor(idx/7)/5*s.h*0.8+s.h*0.1+Math.cos(s.t*0.33+n.seed)*8;
   if(!n.init){n.x=n.hx;n.y=n.hy;n.init=true;}
   var dx=n.hx-n.x,dy=n.hy-n.y; n.vx+=dx*0.012; n.vy+=dy*0.012;
   if(s.mx>0){var gx=n.x-s.mx,gy=n.y-s.my,gd=Math.hypot(gx,gy)||1;if(gd<170){n.vx-=gx/gd*0.55;n.vy-=gy/gd*0.55;}}
   n.vx*=0.9;n.vy*=0.9;n.x+=n.vx;n.y+=n.vy;
  });
  ctx.lineWidth=1;
  for(var a=0;a<nodes.length;a++)for(var b=a+1;b<nodes.length;b++){var d=Math.hypot(nodes[a].x-nodes[b].x,nodes[a].y-nodes[b].y);if(d<110){ctx.strokeStyle='rgba(242,169,59,'+(0.35*(1-d/110))+')';ctx.beginPath();ctx.moveTo(nodes[a].x,nodes[a].y);ctx.lineTo(nodes[b].x,nodes[b].y);ctx.stroke();}}
  nodes.forEach(function(n){ctx.fillStyle=HONEY;ctx.beginPath();ctx.arc(n.x,n.y,2.6,0,7);ctx.fill();});
 });
 window.__formStudy=st;
})();
document.querySelectorAll('[data-pause]').forEach(function(btn){
 btn.addEventListener('click',function(){
  var id=btn.getAttribute('data-pause');
  var cv=document.getElementById(id);
  var on=cv.dataset.paused!=='1';
  cv.dataset.paused=on?'1':'';
  btn.classList.toggle('on',on);
  btn.textContent=on?'▶ Resume':'❚❚ Pause'; btn.setAttribute('aria-pressed',on);
 });
});
/* study expand */
document.querySelectorAll('[data-expand]').forEach(function(btn){
 btn.addEventListener('click',function(){
  var el=document.getElementById(btn.getAttribute('data-expand')); var open=el.classList.toggle('open');
  btn.textContent=open?'Close study −':'Explore this study +'; btn.classList.toggle('on',open); btn.setAttribute('aria-expanded',open?'true':'false');
 });
});

/* ---------- misc ---------- */
(function(){ var items='PYTHON ✦ GO ✦ RUST ✦ C ✦ KOTLIN ✦ JAVASCRIPT ✦ LINUX ✦ ANDROID INTERNALS ✦ ADB / FASTBOOT ✦ SYSTEMD ✦ GITHUB ACTIONS ✦ TAILSCALE ✦ POSTGRES ✦ REDIS ✦ '; document.getElementById('marqueeTrack').textContent=items+items; })();
/* Perf: marquee animation only runs while the strip is near the viewport */
(function(){ var mq=document.querySelector('.marquee'),tr=document.getElementById('marqueeTrack'); if(!mq||!tr||reduced)return; tr.style.animationPlayState='paused'; new IntersectionObserver(function(es){tr.style.animationPlayState=es[0].isIntersecting?'':'paused';},{rootMargin:'120px'}).observe(mq); })();

function countUp(el){var t=+el.dataset.count;if(reduced){el.textContent=t;return}var c=0,step=Math.max(1,Math.round(t/28));var iv=setInterval(function(){c+=step;if(c>=t){c=t;clearInterval(iv)}el.textContent=c},32)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(e.target.hasAttribute('data-count'))countUp(e.target);e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.25});
document.querySelectorAll('[data-count]').forEach(function(el){io.observe(el)});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});

/* nav active */
var navIO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){document.querySelectorAll('[data-nav]').forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});
['projects','lab','skills','about','services','contact'].forEach(function(id){var el=document.getElementById(id);if(el)navIO.observe(el)});

/* mobile menu — full-screen warm panel */
var mb=document.getElementById('menuBtn'),mn=document.getElementById('mobileNav'),mc=document.getElementById('menuClose');
function menuLabel(t){var l=mb.querySelector('.menu-label');if(l)l.textContent=t;else mb.textContent=t}
var closeTimer=null;
function closeMenu(rf){
  if(!mn.classList.contains('open'))return;
  mb.setAttribute('aria-expanded','false');menuLabel('Menu');
  document.body.classList.remove('menu-open');
  if(rf)mb.focus();
  if(reduced){mn.classList.remove('open');return}
  mn.classList.add('closing');
  clearTimeout(closeTimer);
  closeTimer=setTimeout(function(){mn.classList.remove('open');mn.classList.remove('closing')},500);
}
function openMenu(){clearTimeout(closeTimer);mn.classList.remove('closing');mn.classList.add('open');document.body.classList.add('menu-open');mb.setAttribute('aria-expanded','true');menuLabel('Close');var f=mc||mn.querySelector('a');if(f)f.focus()}
mb.addEventListener('click',function(){mn.classList.contains('open')?closeMenu(false):openMenu()});
if(mc)mc.addEventListener('click',function(){closeMenu(true)});
mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){closeMenu(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('open'))closeMenu(true)});
/* focus trap — Tab cycles inside the open menu, never behind it */
mn.addEventListener('keydown',function(e){
 if(e.key!=='Tab'||!mn.classList.contains('open'))return;
 var f=Array.prototype.slice.call(mn.querySelectorAll('a[href],button')).filter(function(el){return !el.disabled&&el.getClientRects().length>0});
 if(!f.length)return;
 var first=f[0],last=f[f.length-1],inside=mn.contains(document.activeElement);
 if(e.shiftKey){ if(document.activeElement===first||!inside){last.focus();e.preventDefault();} }
 else if(document.activeElement===last||!inside){ first.focus(); e.preventDefault(); }
});

/* copy email */
document.getElementById('copyEmail').addEventListener('click',function(){
 var btn=this;
 function done(){btn.textContent='✓ Copied';setTimeout(function(){btn.textContent='Copy email ↗'},2000)}
 function fb(){var t=document.createElement('textarea');t.value='z3nxyron@gmail.com';document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(e){btn.textContent='z3nxyron@gmail.com'}document.body.removeChild(t)}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText('z3nxyron@gmail.com').then(done).catch(fb)}else fb();
});

/* magnetic CTA + contact glow */
if(finePointer&&!reduced){
 document.querySelectorAll('[data-magnet]').forEach(function(el){
  el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform='translate('+(x*26)+'px,'+(y*18)+'px)'});
  el.addEventListener('pointerleave',function(){el.style.transform=''});
 });
 var contact=document.getElementById('contact'),glowQueued=false,glowX=0,glowY=0;
 contact.addEventListener('pointermove',function(e){glowX=e.clientX;glowY=e.clientY;if(glowQueued)return;glowQueued=true;requestAnimationFrame(function(){glowQueued=false;var r=contact.getBoundingClientRect();contact.style.setProperty('--mx',((glowX-r.left)/r.width*100)+'%');contact.style.setProperty('--my',((glowY-r.top)/r.height*100)+'%')});});
}

/* contact form — honest mailto */
function setValidity(input,wrapId,bad){
 var w=document.getElementById(wrapId); w.classList.toggle('invalid',bad); input.setAttribute('aria-invalid',bad?'true':'false');
 return !bad;
}
function fieldBad(id,v){ return id==='fName'?v.length<2:id==='fEmail'?!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v):v.length<12; }
[['fName','fwName'],['fEmail','fwEmail'],['fMsg','fwMsg']].forEach(function(pair){
 var input=document.getElementById(pair[0]);
 input.addEventListener('blur',function(){var v=input.value.trim();if(v.length>0||input.dataset.touched)setValidity(input,pair[1],fieldBad(pair[0],v))});
 input.addEventListener('input',function(){input.dataset.touched='1';if(document.getElementById(pair[1]).classList.contains('invalid'))setValidity(input,pair[1],fieldBad(pair[0],input.value.trim()))});
});
document.getElementById('contactForm').addEventListener('submit',function(e){
 e.preventDefault();
 var n=document.getElementById('fName'),em=document.getElementById('fEmail'),m=document.getElementById('fMsg');
 var okN=setValidity(n,'fwName',fieldBad('fName',n.value.trim())),okE=setValidity(em,'fwEmail',fieldBad('fEmail',em.value.trim())),okM=setValidity(m,'fwMsg',fieldBad('fMsg',m.value.trim()));
 if(!(okN&&okE&&okM)){(!okN?n:!okE?em:m).focus();return}
 var btn=document.getElementById('submitBtn');btn.disabled=true;btn.textContent='Opening your email app…';
 var a=document.createElement('a');a.href='mailto:z3nxyron@gmail.com?subject='+encodeURIComponent('Project enquiry from '+n.value.trim())+'&body='+encodeURIComponent(m.value.trim()+'\n\n— '+n.value.trim()+'\nReply to: '+em.value.trim());document.body.appendChild(a);a.click();document.body.removeChild(a);
 document.getElementById('sentNote').classList.add('show');
 setTimeout(function(){btn.disabled=false;btn.textContent='Send via email →'},1200);
});
