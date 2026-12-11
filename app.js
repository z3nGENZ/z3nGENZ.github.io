var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var finePointer=window.matchMedia('(pointer: fine)').matches;

var PROJECTS=[
 {num:'01',name:'ANLR',full:'ANLR — Android Native Linux Runtime',status:'Flagship build · Open source',desc:'Debian 13 ARM64 running on stock Android — no root required for the core — with a hand-written terminal emulator. The hardest thing I have built, layer by layer.',feats:['Full Debian 13 ARM64 userland on a stock, unrooted phone','Rust core with a Kotlin app shell, bridged through hand-written C-JNI','Terminal emulator written from scratch — rendering, input, escapes','Proven daily on a rooted Moto G67 Power 5G test device'],learned:'How Android, the Linux kernel and a terminal actually meet — nothing teaches like building the bridge yourself.',tags:['Rust','Kotlin','C-JNI','Debian 13 ARM64'],link:'https://github.com/z3nGENZ/Android-Native-Linux-Runtime',linkLabel:'View repo',specs:[['Form','Runtime + Android app'],['Surface','Hand-written terminal'],['Interaction','Full shell, real packages']]},
 {num:'02',name:'DEVH DeviceLab',full:'DEVH — DeviceLab Diagnostics',status:'Working tool · Used on real phones',desc:'Android diagnostics over ADB/Fastboot: health, partitions, logs and hardware truth from a single Python tool. Built for the bench, used on real phones.',feats:['One Python tool for device health, partitions and logs','Reads what the phone reports — and flags what it hides','ADB for live diagnostics, Fastboot for the low-level work','The tool behind my Android automation service (Basic $20 and up)'],learned:'A phone lies politely through its settings app; ADB and Fastboot tell the truth.',tags:['Python','ADB','Fastboot'],link:'https://github.com/z3nGENZ/devh-devicelab',linkLabel:'View repo',specs:[['Form','CLI diagnostics suite'],['Surface','ADB + Fastboot reads'],['Interaction','One command, full report']]},
 {num:'03',name:'AndroLink',full:'AndroLink — Device Control in Go',status:'Daily driver · Single binary',desc:'Control Android devices over ADB and SSH from Go — fast, single-binary, scriptable. The glue between rex and every phone on the desk.',feats:['One Go binary — no runtime, no dependencies to install','Drives devices over ADB locally and SSH remotely','Scriptable, so repetitive device work becomes one command','Connects rex to every phone on the bench'],learned:'Go earns its keep in tooling: fast to build, trivial to ship, easy to script around.',tags:['Go','ADB','SSH'],link:'https://github.com/z3nGENZ/androlink',linkLabel:'View repo',specs:[['Form','Single Go binary'],['Surface','ADB + SSH channels'],['Interaction','Scriptable commands']]},
 {num:'04',name:'LHI Cloud',full:'LHI Cloud — Hardware Intelligence SaaS',status:'Live product · lhi-cloud.vercel.app',desc:'Linux Hardware Intelligence turned hosted SaaS: a ~45 KB agent reports CPU, RAM, storage, SMART and thermals. Live now, with rex as the reference machine.',feats:['~45 KB C11 agent — small enough to run anywhere, always on','CPU, RAM, storage, SMART health and thermals, plus hardware-change detection','Agents for Linux and Windows; dashboard live on Vercel','rex (Ryzen 7 · 12 cores · 14 GB RAM · 453 GB NVMe) is the labelled reference machine'],learned:'Hardware tells stories over time — monitoring is really about noticing the change, not the number.',tags:['C11','Linux','Windows Agent','Vercel'],link:'https://lhi-cloud.vercel.app',linkLabel:'Visit live site',specs:[['Form','Hosted SaaS + agent'],['Surface','~45 KB C11 binary'],['Interaction','Live dashboard']]},
 {num:'05',name:'MuftWeb',full:'MuftWeb — Free Websites for Startups',status:'Live service · Taking briefs',desc:'Free website studio for startups and entrepreneurs: ₹0 design, client-owned hosting, a 12-point policy agreed before work starts. Live and taking briefs.',feats:['₹0 design fee — the client brings hosting, I bring the design','12-point policy agreed in writing before any work starts','Every finished site joins my public showcase','Live on Vercel and open for startup briefs right now'],learned:'Free only works with clear rules — the policy page is the product as much as the design is.',tags:['Web','Vercel','Policy-first'],link:'https://muftweb.vercel.app',linkLabel:'Visit live site',specs:[['Form','Studio + apply flow'],['Surface','₹0 design, client hosting'],['Interaction','Policy-first brief']]},
 {num:'06',name:'SRC BEAST API',full:'SRC BEAST — Production API',status:'In production · Node service',desc:'The API layer under the stack — a production backend in Node with Postgres for durable data and Redis for fast paths. Not a demo: it runs live and serves real requests.',feats:['REST API in Node.js, structured for production traffic','Postgres for records, Redis for caching and hot data','Deployed and running — the backend the other tools can call','Kept observable and boring-in-a-good-way, on purpose'],learned:'Shipping is only half the job — keeping a service up, observable and boring-in-a-good-way is the other half.',tags:['Node.js','Postgres','Redis','REST'],link:'https://github.com/z3nGENZ/src-beast-server',linkLabel:'View repo',specs:[['Form','Production REST API'],['Surface','Node + Postgres + Redis'],['Interaction','Live traffic, real requests']]}
];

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
}
function closeDlg(){ if(dlg.open)dlg.close(); dlg.removeAttribute('open'); if(lastFocus&&lastFocus.focus)lastFocus.focus(); }
document.getElementById('dlgClose').addEventListener('click',closeDlg);
dlg.addEventListener('click',function(e){ if(e.target===dlg)closeDlg(); });

function projectDlg(i){
 var p=PROJECTS[i]; if(!p)return;
 var specs='<div class="dlg-specs">'+p.specs.map(function(s){return '<div><p class="k">'+s[0]+'</p><p class="v">'+s[1]+'</p></div>'}).join('')+'</div>';
 var body='<p class="body">'+p.desc+'</p><ul class="feats">'+p.feats.map(function(f){return '<li>'+f+'</li>'}).join('')+'</ul><p class="learned"><b>What it taught me:</b> '+p.learned+'</p>'+specs+'<div class="tags">'+p.tags.map(function(t){return '<span class="tag">'+t+'</span>'}).join('')+'</div><p style="margin-top:14px"><a class="proj-link" href="'+p.link+'" target="_blank" rel="noopener">'+p.linkLabel+' ↗</a></p>';
 openDlg('Project '+p.num+' · '+p.status,p.name,p.full,body);
}
document.addEventListener('click',function(e){
 var b=e.target.closest('[data-detail]'); if(b){projectDlg(+b.getAttribute('data-detail'));return}
 var t=e.target.closest('[data-open-project]'); if(t){projectDlg(+t.getAttribute('data-open-project'));return}
 if(e.target.closest('[data-open-about]')){
  openDlg('About','Design in mind. Code at heart.','Keshav Kumar — systems developer, Bihar, India','<p class="body">I build systems software end to end — a Debian 13 runtime inside stock Android (ANLR), diagnostics that read phones over ADB (DEVH), a Go device-control binary (AndroLink), a hardware-intelligence SaaS (LHI Cloud), a free website studio for startups (MuftWeb), and a production API (SRC BEAST).</p><p class="body">Class 12, PCM, Delhi Public School Bihar, graduating 2027. My workstation is rex — Debian, Ryzen 7, 12 cores. My test bench is one rooted Moto G67 Power 5G that has survived every experiment so far.</p><div class="dlg-specs"><div><p class="k">Form</p><p class="v">Systems + products</p></div><div><p class="k">Surface</p><p class="v">Linux · Android · Web</p></div><div><p class="k">Interaction</p><p class="v">Ships, then maintains</p></div></div><p style="margin-top:14px"><a class="proj-link" href="assets/resume.pdf" download>Download résumé (PDF) ↓</a></p>');
 }
});
document.getElementById('btnOrbitNotes').addEventListener('click',function(){
 openDlg('Orbit 001 · Notes','One core. Six systems in orbit.','The hero visual, explained','<p class="body">The hero is a pure CSS/SVG system orbit: three layered rings carry six shipped projects — ANLR, DEVH, AndroLink, LHI Cloud, MuftWeb and SRC BEAST — around a terminal core named rex. No WebGL, no library; only transform and opacity animate, so it stays light on phone and desktop alike.</p><div class="dlg-specs"><div><p class="k">Form</p><p class="v">Layered orbit rings</p></div><div><p class="k">Surface</p><p class="v">CSS + SVG, no library</p></div><div><p class="k">Interaction</p><p class="v">Pause · speed · links</p></div></div><pre class="mono">core.bind("android");\ncore.bind("linux");\ncore.ship(); // 19 repos</pre>');
});

/* ---------- orbit controls (pure CSS animation) ---------- */
(function(){
 var sys=document.getElementById('orbitSystem'); if(!sys)return;
 var statusEl=document.getElementById('statusText');
 var btnP=document.getElementById('btnPauseOrbit'), btnS=document.getElementById('btnSpeedOrbit');
 var paused=false, fast=false;
 function setPaused(v){ paused=v; sys.classList.toggle('paused',paused); btnP.textContent=paused?'Resume orbit':'Pause orbit'; btnP.classList.toggle('on',paused); btnP.setAttribute('aria-pressed',String(paused)); if(statusEl)statusEl.innerHTML=paused?'Orbit paused // <b>stat: idle</b>':'System online // <b>stat: active</b>'; }
 if(reduced){ setPaused(true); }
 btnP.addEventListener('click',function(){ setPaused(!paused); });
 btnS.addEventListener('click',function(){ fast=!fast; sys.classList.toggle('fast',fast); btnS.textContent=fast?'Normal speed':'Faster'; btnS.classList.toggle('on',fast); btnS.setAttribute('aria-pressed',String(fast)); });
 if('IntersectionObserver' in window && !reduced){
   new IntersectionObserver(function(es){ sys.classList.toggle('io-paused',!es[0].isIntersecting); },{threshold:.05}).observe(sys);
 }
})();

/* ---------- canvas studies ---------- */
function chip(ctx,x,y,w,text){
 ctx.fillStyle='rgba(20,10,3,.82)';
 ctx.beginPath();
 if(ctx.roundRect)ctx.roundRect(x,y,w,20,5);else ctx.rect(x,y,w,20);
 ctx.fill();
 ctx.fillStyle='#FBEFD8';ctx.font='700 10px "Geist Mono",monospace';
 ctx.fillText(text,x+9,y+14);
}
function study(canvasId,draw){
 var cv=document.getElementById(canvasId); if(!cv)return null;
 var ctx=cv.getContext('2d'); if(!ctx)return null;
 var studyEl=cv.closest('.study');
 var st={paused:false,t:0.6,mx:-999,my:-999,bar:studyEl?studyEl.querySelector('[data-bar]'):null,w:600,h:230};
 function size(){
  var w=cv.clientWidth||600;
  var d=Math.min(window.devicePixelRatio||1,1.5);
  cv.width=Math.round(w*d); cv.height=Math.round(230*d);
  ctx.setTransform(d,0,0,d,0,0);
  st.w=w; st.h=230;
  draw(ctx,st); /* first frame immediately — canvas is never blank */
 }
 size(); window.addEventListener('resize',size);
 cv.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();st.mx=e.clientX-r.left;st.my=e.clientY-r.top;});
 cv.addEventListener('pointerleave',function(){st.mx=-999;st.my=-999;});
 var vis=false,rafId=null,lastDraw=0;
 function shouldRun(){return vis&&!document.hidden}
 function kick(){if(rafId===null&&shouldRun()&&!reduced){lastDraw=0;rafId=requestAnimationFrame(loop)}}
 function loop(now){
  rafId=requestAnimationFrame(loop);
  if(!shouldRun()){cancelAnimationFrame(rafId);rafId=null;return;}
  if(cv.dataset.paused==='1')return;
  if(now-lastDraw<33)return;
  lastDraw=now;
  st.t+=0.033; draw(ctx,st); if(st.bar)st.bar.style.width=((st.t*7)%100)+'%';
 }
 if('IntersectionObserver' in window){ new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)kick();}).observe(cv); } else { vis=true; kick(); }
 document.addEventListener('visibilitychange',function(){if(!document.hidden)kick();});
 kick();
 return st;
}
var HONEY='#F2A93B',TERRA='#E0682F',CREAM='#FBEFD8',DIM='#C79A68';
study('art-grid',function(ctx,st){
 ctx.fillStyle='#2A1708';ctx.fillRect(0,0,st.w,st.h);
 var cs=30,cols=Math.ceil(st.w/cs),rows=Math.ceil(st.h/cs);
 var scan=((st.t*90)%(st.w+180))-90;
 for(var x=0;x<cols;x++)for(var y=0;y<rows;y++){
  var cx=x*cs+cs/2,cy=y*cs+cs/2;
  var d=Math.hypot(cx-st.mx,cy-st.my);
  var sd=Math.abs(cx-scan);
  var glow=Math.max(0,1-d/140)*0.95+Math.max(0,1-sd/70)*0.6;
  if(glow>0.05){ctx.fillStyle='rgba(242,169,59,'+(0.15+Math.min(glow,1)*0.8)+')';}
  else{ctx.fillStyle=((x+y)%2===0)?'rgba(251,239,216,0.10)':'rgba(251,239,216,0.05)';}
  ctx.fillRect(x*cs+3,y*cs+3,cs-6,cs-6);
 }
 ctx.strokeStyle='rgba(242,169,59,.55)';ctx.lineWidth=1.5;
 ctx.beginPath();ctx.moveTo(scan,0);ctx.lineTo(scan,st.h);ctx.stroke();
 chip(ctx,12,st.h-32,196,'ADB PROBE · /dev/block · OK');
});
study('art-shift',function(ctx,st){
 ctx.fillStyle='#2A1708';ctx.fillRect(0,0,st.w,st.h);
 var cols=[TERRA,HONEY,'#D98E4A','#B4551F','#FFC766']; var bh=st.h/5;
 var load=st.my>=0?1-st.my/st.h:0.35;
 for(var b=0;b<5;b++){
  ctx.beginPath();
  for(var x=0;x<=st.w;x+=8){var y=b*bh+bh/2+Math.sin(x*0.012+st.t*(0.6+b*0.22)+b*1.7)*(8+load*15)+Math.sin(x*0.05-st.t*1.4)*2;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}
  ctx.strokeStyle=cols[b];ctx.lineWidth=2.6;ctx.stroke();
 }
 var labels=['CPU','THERM','STORE','SMART','NET'];
 for(var b2=0;b2<5;b2++){ chip(ctx,10,b2*bh+6,58,labels[b2]); }
});
(function(){
 var nodes=[],i; for(i=0;i<42;i++){nodes.push({hx:0,hy:0,x:0,y:0,vx:0,vy:0,seed:i*1.37,init:false});}
 study('art-form',function(ctx,s){
  ctx.fillStyle='#2A1708';ctx.fillRect(0,0,s.w,s.h);
  nodes.forEach(function(n,idx){
   n.hx=(idx%7)/6*s.w*0.86+s.w*0.07+Math.sin(s.t*0.4+n.seed)*10;
   n.hy=Math.floor(idx/7)/5*s.h*0.78+s.h*0.11+Math.cos(s.t*0.33+n.seed)*8;
   if(!n.init){n.x=n.hx;n.y=n.hy;n.init=true;}
   var dx=n.hx-n.x,dy=n.hy-n.y; n.vx+=dx*0.012; n.vy+=dy*0.012;
   if(s.mx>0){var gx=n.x-s.mx,gy=n.y-s.my,gd=Math.hypot(gx,gy)||1;if(gd<170){n.vx-=gx/gd*0.55;n.vy-=gy/gd*0.55;}}
   n.vx*=0.9;n.vy*=0.9;n.x+=n.vx;n.y+=n.vy;
  });
  ctx.lineWidth=1;
  for(var a=0;a<nodes.length;a++)for(var b=a+1;b<nodes.length;b++){var d=Math.hypot(nodes[a].x-nodes[b].x,nodes[a].y-nodes[b].y);if(d<110){ctx.strokeStyle='rgba(242,169,59,'+(0.4*(1-d/110))+')';ctx.beginPath();ctx.moveTo(nodes[a].x,nodes[a].y);ctx.lineTo(nodes[b].x,nodes[b].y);ctx.stroke();}}
  nodes.forEach(function(n){ctx.fillStyle=HONEY;ctx.beginPath();ctx.arc(n.x,n.y,2.8,0,7);ctx.fill();});
  chip(ctx,12,s.h-32,178,'KERNEL GRAPH · 42 NODES');
 });
})();
document.querySelectorAll('[data-pause]').forEach(function(btn){
 btn.addEventListener('click',function(){
  var cv=document.getElementById(btn.getAttribute('data-pause')); if(!cv)return;
  var on=cv.dataset.paused!=='1';
  cv.dataset.paused=on?'1':'';
  btn.classList.toggle('on',on);
  btn.textContent=on?'▶ Resume':'❚❚ Pause'; btn.setAttribute('aria-pressed',String(on));
 });
});
document.querySelectorAll('[data-expand]').forEach(function(btn){
 btn.addEventListener('click',function(){
  var el=document.getElementById(btn.getAttribute('data-expand')); if(!el)return;
  var open=el.classList.toggle('open');
  btn.textContent=open?'Close study −':'Explore this study +'; btn.classList.toggle('on',open); btn.setAttribute('aria-expanded',String(open));
 });
});

/* marquee: pause animation off-screen */
(function(){ var mq=document.querySelector('.marquee'),tr=document.getElementById('marqueeTrack'); if(!mq||!tr||reduced)return; tr.style.animationPlayState='paused'; new IntersectionObserver(function(es){tr.style.animationPlayState=es[0].isIntersecting?'':'paused';},{rootMargin:'120px'}).observe(mq); })();

/* reveal + count-up — fail-safe: content must never stay invisible.
   If IntersectionObserver is missing, or 1.6s pass without it firing
   (screenshot tools, print, odd webviews), everything is revealed. */
function countUp(el){var t=+el.getAttribute('data-count');if(reduced){el.textContent=t;return}var c=0,step=Math.max(1,Math.round(t/28));var iv=setInterval(function(){c+=step;if(c>=t){c=t;clearInterval(iv)}el.textContent=c},32)}
function revealEl(el){el.classList.add('in');if(el.hasAttribute('data-count'))countUp(el)}
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){revealEl(e.target);io.unobserve(e.target)}})},{threshold:.05,rootMargin:'0px 0px 15% 0px'});
 document.querySelectorAll('[data-count]').forEach(function(el){io.observe(el)});
 document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
 setTimeout(function(){document.querySelectorAll('.rv:not(.in),[data-count]').forEach(function(el){revealEl(el);io.unobserve(el)})},1600);
}else{
 document.querySelectorAll('.rv,[data-count]').forEach(revealEl);
}

/* nav active state */
var navIO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){document.querySelectorAll('[data-nav]').forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});
['projects','lab','skills','about','services','contact'].forEach(function(id){var el=document.getElementById(id);if(el)navIO.observe(el)});

/* ---------- mobile menu ---------- */
var mb=document.getElementById('menuBtn'),mn=document.getElementById('mobileNav'),mc=document.getElementById('menuClose');
function menuLabel(t){var l=mb.querySelector('.menu-label');if(l)l.textContent=t}
var closeTimer=null;
function closeMenu(rf){
  if(!mn.classList.contains('open'))return;
  mb.setAttribute('aria-expanded','false');menuLabel('Menu');
  document.body.classList.remove('menu-open');
  if(rf)mb.focus();
  if(reduced){mn.classList.remove('open');return}
  mn.classList.add('closing');
  clearTimeout(closeTimer);
  closeTimer=setTimeout(function(){mn.classList.remove('open');mn.classList.remove('closing')},320);
}
function openMenu(){clearTimeout(closeTimer);mn.classList.remove('closing');mn.classList.add('open');document.body.classList.add('menu-open');mb.setAttribute('aria-expanded','true');menuLabel('Close');if(mc)mc.focus()}
mb.addEventListener('click',function(){mn.classList.contains('open')?closeMenu(false):openMenu()});
if(mc)mc.addEventListener('click',function(){closeMenu(true)});
mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){closeMenu(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('open'))closeMenu(true)});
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

/* magnetic CTA + contact glow (fine pointers only) */
if(finePointer&&!reduced){
 document.querySelectorAll('[data-magnet]').forEach(function(el){
  el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform='translate('+(x*22)+'px,'+(y*14)+'px)'});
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
