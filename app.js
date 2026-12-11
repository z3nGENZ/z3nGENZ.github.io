var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- boot: 840ms, never blocks ---------- */
(function(){
  var boot=document.getElementById('boot'); if(!boot)return;
  if(reduced){ boot.classList.add('done'); return; }
  var t=setTimeout(function(){ boot.classList.add('done'); },840);
  boot.parentElement.addEventListener('pointerdown',function(){ clearTimeout(t); boot.classList.add('done'); },{once:true});
})();

/* ---------- clock ---------- */
(function(){
  var el=document.getElementById('clock'); if(!el)return;
  function tick(){ try{ el.textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}); }catch(e){ el.textContent=''; } }
  tick(); setInterval(tick,30000);
})();

/* ---------- action registry ---------- */
var ACTIONS={
  anlr:{label:'ANLR',glyph:'▞',win:'win-projects',msg:'ANLR ▸ Debian 13 ARM64 runtime on stock Android — Projects opened.'},
  devh:{label:'DEVH',glyph:'▦',win:'win-projects',msg:'DEVH ▸ ADB/Fastboot diagnostics suite — Projects opened.'},
  androlink:{label:'ANDROLINK',glyph:'⇄',win:'win-projects',msg:'ANDROLINK ▸ Go device control over ADB + SSH — Projects opened.'},
  lhi:{label:'LHI CLOUD',glyph:'◉',win:'win-projects',msg:'LHI CLOUD ▸ hardware intelligence SaaS, live on Vercel — Projects opened.'},
  muftweb:{label:'MUFTWEB',glyph:'▤',win:'win-projects',msg:'MUFTWEB ▸ free websites for startups, ₹0 design — Projects opened.'},
  src:{label:'SRC BEAST',glyph:'⚡',win:'win-projects',msg:'SRC BEAST ▸ production API · Node/Postgres/Redis — Projects opened.'},
  projects:{label:'PROJECTS',glyph:'▚',win:'win-projects',msg:'PROJECTS ▸ six shipped systems, 19 public repos.'},
  github:{label:'GITHUB',glyph:'⌥',win:'win-projects',msg:'GITHUB ▸ github.com/z3nGENZ — links live in Projects and About.'},
  resume:{label:'RESUME',glyph:'▨',win:'win-about',msg:'RESUME ▸ download button is in the About window.'},
  email:{label:'EMAIL',glyph:'@',win:'win-contact',msg:'EMAIL ▸ z3nxyron@gmail.com — Contact window opened.'},
  contact:{label:'CONTACT',glyph:'✉',win:'win-contact',msg:'CONTACT ▸ replies within 24 hours — Contact window opened.'},
  skills:{label:'SKILLS',glyph:'✚',win:'win-library',msg:'SKILLS ▸ Python · Go · Rust · C · Kotlin · JS — Action Library opened.'},
  services:{label:'SERVICES',glyph:'₹',win:'win-services',msg:'SERVICES ▸ MuftWeb ₹0 · automation $20+ · custom builds — Services opened.'},
  linux:{label:'LINUX',glyph:'▟',win:'win-library',msg:'LINUX ▸ Debian on rex — systemd, packaging, Tailscale.'},
  rust:{label:'RUST',glyph:'◢',win:'win-library',msg:'RUST ▸ ANLR core — systems layer under the Kotlin shell.'},
  c11:{label:'C / C11',glyph:'◣',win:'win-library',msg:'C / C11 ▸ LHI agent (~45 KB) + hand-written C-JNI bridge.'},
  terminal:{label:'TERMINAL',glyph:'>_',win:'win-library',msg:'TERMINAL ▸ hand-written emulator in ANLR — rendering, input, escapes.'},
  adb:{label:'ADB',glyph:'⌁',win:'win-library',msg:'ADB ▸ live device diagnostics — DEVH reads what settings hide.'},
  fastboot:{label:'FASTBOOT',glyph:'⏩',win:'win-library',msg:'FASTBOOT ▸ low-level partition work on the bench phone.'},
  kernelsu:{label:'KERNELSU',glyph:'♜',win:'win-library',msg:'KERNELSU ▸ root on the Moto G67 Power 5G test device.'},
  kotlin:{label:'KOTLIN',glyph:'◆',win:'win-library',msg:'KOTLIN ▸ Android app shells — ANLR UI over the Rust core.'},
  python:{label:'PYTHON',glyph:'●',win:'win-library',msg:'PYTHON ▸ DEVH DeviceLab + the ADB automation service.'},
  go:{label:'GO',glyph:'▶',win:'win-library',msg:'GO ▸ AndroLink — one binary, no runtime, scriptable.'},
  node:{label:'NODE',glyph:'⬢',win:'win-library',msg:'NODE ▸ SRC BEAST API — REST in production.'},
  postgres:{label:'POSTGRES',glyph:'▦',win:'win-library',msg:'POSTGRES ▸ durable records under SRC BEAST.'},
  redis:{label:'REDIS',glyph:'▩',win:'win-library',msg:'REDIS ▸ caching and hot paths for the API layer.'},
  vercel:{label:'VERCEL',glyph:'▲',win:'win-library',msg:'VERCEL ▸ LHI Cloud + MuftWeb, live and public.'},
  api:{label:'REST API',glyph:'⇌',win:'win-library',msg:'REST API ▸ designed, deployed, kept observable.'}
};
var PROFILES={
  systems:{name:'SYSTEMS',keys:['anlr','devh','androlink','lhi','muftweb','src','linux','rust','c11','projects','github','resume','email','skills','contact']},
  android:{name:'ANDROID',keys:['anlr','devh','androlink','adb','fastboot','kernelsu','kotlin','python','terminal','projects','github','resume','email','skills','contact']},
  web:{name:'WEB',keys:['lhi','muftweb','src','node','postgres','redis','vercel','api','go','github','resume','email','skills','services','contact']}
};

/* ---------- run log ---------- */
var logEl=document.getElementById('runLog');
function stamp(){ try{ return new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit'}); }catch(e){ return '--:--'; } }
function addLog(msg,hot){
  if(!logEl)return;
  var li=document.createElement('li'); if(hot)li.className='hot';
  var t=document.createElement('span'); t.className='lt'; t.textContent=stamp();
  var s=document.createElement('span'); s.textContent=msg;
  li.appendChild(t); li.appendChild(s);
  logEl.insertBefore(li,logEl.firstChild);
  while(logEl.children.length>30)logEl.removeChild(logEl.lastChild);
}
document.getElementById('btnClearLog').addEventListener('click',function(){ logEl.innerHTML=''; addLog('LOG CLEARED ▸ demo events only, nothing leaves this page.'); });

/* ---------- window manager ---------- */
var desktopEl=document.getElementById('desktopEl');
var tray=document.getElementById('tray');
var zTop=10;
function isMobile(){ return window.matchMedia('(max-width: 900px)').matches; }
function winTitle(w){ var t=w.querySelector('.wt'); return t?t.textContent.replace(/^▚\s*/,'').split('—')[0].trim():w.id; }
function syncLaunchers(){
  document.querySelectorAll('.launcher').forEach(function(l){
    var w=document.getElementById(l.getAttribute('data-open-win'));
    l.classList.toggle('is-open',!!w&&!w.classList.contains('hidden-win')&&!w.classList.contains('min'));
  });
}
function focusWin(w){
  document.querySelectorAll('.win').forEach(function(x){x.classList.remove('active')});
  w.classList.add('active'); w.style.zIndex=++zTop;
}
function openWin(id){
  var w=document.getElementById(id); if(!w)return;
  w._closeToken=(w._closeToken||0)+1;
  w.classList.remove('hidden-win','min','is-closing');
  var chip=tray.querySelector('[data-restore="'+id+'"]'); if(chip)chip.remove();
  if(isMobile()){
    document.querySelectorAll('.win').forEach(function(x){x.classList.remove('mob-active')});
    w.classList.add('mob-active');
    document.querySelectorAll('#appSwitch button').forEach(function(b){ b.classList.toggle('on',b.getAttribute('data-open-win')===id); });
  }
  focusWin(w); syncLaunchers();
  if(!reduced){ w.classList.remove('is-opening'); void w.offsetWidth; w.classList.add('is-opening'); setTimeout(function(){ w.classList.remove('is-opening'); },400); }
}
function closeWin(w){
  if(reduced||isMobile()){ w.classList.add('hidden-win'); w.classList.remove('mob-active','expanded','is-closing'); syncLaunchers(); return; }
  if(w.classList.contains('hidden-win'))return;
  var tok=(w._closeToken=(w._closeToken||0)+1);
  w.classList.add('is-closing');
  setTimeout(function(){ if(w._closeToken!==tok)return; w.classList.add('hidden-win'); w.classList.remove('mob-active','expanded','is-closing'); syncLaunchers(); },210);
}
function minWin(w){
  if(isMobile()){ closeWin(w); return; }
  if(!reduced){
    var tok=(w._closeToken=(w._closeToken||0)+1);
    w.classList.add('is-closing');
    setTimeout(function(){ if(w._closeToken!==tok)return; w.classList.remove('is-closing'); w.classList.add('min'); finishMin(w); },200);
    return;
  }
  w.classList.add('min'); finishMin(w);
}
function finishMin(w){
  if(!tray.querySelector('[data-restore="'+w.id+'"]')){
    var b=document.createElement('button'); b.textContent='▚ '+winTitle(w); b.setAttribute('data-restore',w.id);
    b.setAttribute('aria-label','Restore '+winTitle(w)+' window');
    b.addEventListener('click',function(){ openWin(w.id); });
    tray.appendChild(b);
  }
  syncLaunchers();
}
document.querySelectorAll('.win').forEach(function(w){
  w.addEventListener('pointerdown',function(){ if(!w.classList.contains('hidden-win'))focusWin(w); });
  w.querySelectorAll('.win-ctl button').forEach(function(btn){
    btn.addEventListener('click',function(e){
      e.stopPropagation();
      var act=btn.getAttribute('data-act');
      if(act==='close')closeWin(w);
      else if(act==='min')minWin(w);
      else if(act==='exp'){ w.classList.toggle('expanded'); focusWin(w); addLog((w.classList.contains('expanded')?'EXPANDED ▸ ':'RESTORED ▸ ')+winTitle(w)); }
    });
  });
  /* keyboard nudge: focus title bar, arrow keys move the window */
  var head=w.querySelector('[data-drag]'); head.setAttribute('tabindex','0');
  head.addEventListener('keydown',function(e){
    if(isMobile()||w.classList.contains('expanded'))return;
    var step=e.shiftKey?2:12,used=true;
    var l=parseInt(w.style.left||'0',10),t=parseInt(w.style.top||'0',10);
    if(e.key==='ArrowLeft')w.style.left=Math.max(108,l-step)+'px';
    else if(e.key==='ArrowRight')w.style.left=Math.min(desktopEl.clientWidth-90,l+step)+'px';
    else if(e.key==='ArrowUp')w.style.top=Math.max(0,t-step)+'px';
    else if(e.key==='ArrowDown')w.style.top=Math.min(desktopEl.clientHeight-60,t+step)+'px';
    else used=false;
    if(used)e.preventDefault();
  });
  /* drag by title bar — direct pointer tracking */
  head.addEventListener('pointerdown',function(e){
    if(isMobile()||w.classList.contains('expanded'))return;
    if(e.target.closest('.win-ctl'))return;
    focusWin(w);
    var r=w.getBoundingClientRect(),dr=desktopEl.getBoundingClientRect();
    var dx=e.clientX-r.left,dy=e.clientY-r.top;
    head.setPointerCapture(e.pointerId);
    function mv(ev){
      var nl=ev.clientX-dr.left-dx, nt=ev.clientY-dr.top-dy;
      nl=Math.max(108,Math.min(nl,dr.width-90)); nt=Math.max(0,Math.min(nt,dr.height-56));
      w.style.left=nl+'px'; w.style.top=nt+'px';
    }
    function up(){ head.removeEventListener('pointermove',mv); head.removeEventListener('pointerup',up); head.removeEventListener('pointercancel',up); }
    head.addEventListener('pointermove',mv); head.addEventListener('pointerup',up); head.addEventListener('pointercancel',up);
  });
});
document.querySelectorAll('[data-open-win]').forEach(function(b){
  b.addEventListener('click',function(){ openWin(b.getAttribute('data-open-win')); });
});
syncLaunchers();
focusWin(document.getElementById('win-deck'));

/* ---------- deck lab ---------- */
var deckEl=document.getElementById('deck');
var slotInfo=document.getElementById('slotInfo');
var curProfile='systems';
var deckState=PROFILES.systems.keys.slice();
var selSlot=-1, pendingTile=null;
function renderDeck(scan){
  deckEl.innerHTML='';
  deckState.forEach(function(id,i){
    var a=ACTIONS[id]; if(!a)return;
    var b=document.createElement('button');
    b.className='dkey'+(i===selSlot?' sel':''); b.style.setProperty('--i',i);
    b.setAttribute('aria-label','Key '+(i+1)+': '+a.label);
    var g=document.createElement('span'); g.className='g'; g.textContent=a.glyph;
    var l=document.createElement('span'); l.className='l'; l.textContent=a.label;
    b.appendChild(g); b.appendChild(l);
    b.addEventListener('click',function(){ slotTap(i,b); });
    deckEl.appendChild(b);
  });
  if(scan&&!reduced){ deckEl.classList.remove('scan'); void deckEl.offsetWidth; deckEl.classList.add('scan'); setTimeout(function(){deckEl.classList.remove('scan')},900); }
}
function slotTap(i,btn){
  if(pendingTile){
    var old=deckState[i]; deckState[i]=pendingTile;
    addLog('ASSIGNED ▸ slot '+(i+1)+': '+ACTIONS[pendingTile].label+' replaced '+ACTIONS[old].label+'.',true);
    pendingTile=null; selSlot=i; renderDeck(false); markTiles();
    slotInfo.innerHTML='Selected slot: <b>'+(i+1)+' — '+ACTIONS[deckState[i]].label+'</b>. Press it again to run.';
    return;
  }
  selSlot=i; renderDeck(false);
  runAction(deckState[i],btn);
}
function runAction(id,btn){
  var a=ACTIONS[id]; if(!a)return;
  if(btn){ btn.classList.add('pressed'); setTimeout(function(){btn.classList.remove('pressed')},180); }
  slotInfo.innerHTML='Selected slot: <b>'+(selSlot+1)+' — '+a.label+'</b>. Last run logged in RUN LOG.';
  addLog(a.msg,true);
  if(a.win&&a.win!=='win-deck')openWin(a.win);
}
document.getElementById('btnTestRun').addEventListener('click',function(){
  if(selSlot<0){ selSlot=0; renderDeck(false); }
  var btn=deckEl.children[selSlot]; runAction(deckState[selSlot],btn);
});
document.getElementById('btnResetDeck').addEventListener('click',function(){
  deckState=PROFILES[curProfile].keys.slice(); selSlot=-1; pendingTile=null; markTiles(); renderDeck(true);
  addLog('RESET ▸ '+PROFILES[curProfile].name+' profile restored to its curated layout.');
  slotInfo.innerHTML='Selected slot: <b>—</b>. Profile reset — press any key to run it.';
});
document.getElementById('btnOpenLog').addEventListener('click',function(){ openWin('win-log'); });
renderDeck(false);

/* ---------- action library ---------- */
(function(){
  var host=document.querySelector('[data-lib-group]'); if(!host)return;
  Object.keys(ACTIONS).forEach(function(id){
    var a=ACTIONS[id];
    var b=document.createElement('button'); b.className='tile'; b.setAttribute('data-tile',id);
    b.setAttribute('aria-label','Select action '+a.label+' for assignment');
    var g=document.createElement('span'); g.className='g'; g.textContent=a.glyph;
    var t=document.createElement('b'); t.textContent=a.label;
    b.appendChild(g); b.appendChild(t);
    b.addEventListener('click',function(){
      pendingTile=(pendingTile===id)?null:id;
      markTiles();
      if(pendingTile){ addLog('TILE ARMED ▸ '+a.label+' — now tap a slot in DECK LAB to assign.'); openWin('win-deck'); }
    });
    host.appendChild(b);
  });
})();
function markTiles(){
  document.querySelectorAll('.tile').forEach(function(t){ t.classList.toggle('sel',t.getAttribute('data-tile')===pendingTile); });
}

/* ---------- profiles ---------- */
document.querySelectorAll('[data-profile]').forEach(function(btn){
  btn.addEventListener('click',function(){
    var p=btn.getAttribute('data-profile'); if(!PROFILES[p])return;
    curProfile=p; deckState=PROFILES[p].keys.slice(); selSlot=-1; pendingTile=null; markTiles();
    document.querySelectorAll('[data-profile]').forEach(function(x){x.classList.toggle('on',x===btn)});
    document.getElementById('profInfo').innerHTML='Active profile: <b>'+PROFILES[p].name+'</b>';
    renderDeck(true);
    addLog('PROFILE ▸ switched to '+PROFILES[p].name+' — 15 keys re-dealt in DECK LAB.',true);
    openWin('win-deck');
  });
});

/* ---------- restart demo ---------- */
document.getElementById('btnRestart').addEventListener('click',function(){
  curProfile='systems'; deckState=PROFILES.systems.keys.slice(); selSlot=-1; pendingTile=null; markTiles();
  document.querySelectorAll('[data-profile]').forEach(function(x){x.classList.toggle('on',x.getAttribute('data-profile')==='systems')});
  document.getElementById('profInfo').innerHTML='Active profile: <b>SYSTEMS</b>';
  logEl.innerHTML='';
  ['win-library','win-log','win-profiles','win-about','win-services','win-contact'].forEach(function(id){ var w=document.getElementById(id); w.classList.add('hidden-win'); w.classList.remove('min','expanded'); });
  tray.innerHTML='';
  renderDeck(true);
  openWin('win-projects'); openWin('win-deck');
  addLog('DEMO RESTARTED ▸ SYSTEMS profile, default windows. Only this page’s demo state was reset.');
  document.getElementById('desktop').scrollIntoView({behavior:reduced?'auto':'smooth'});
});

/* ---------- copy email ---------- */
function copyEmail(btn){
  function done(){ var o=btn.textContent; btn.textContent='✓ COPIED'; setTimeout(function(){btn.textContent=o},2000); }
  function fb(){ var t=document.createElement('textarea'); t.value='z3nxyron@gmail.com'; document.body.appendChild(t); t.select(); try{ document.execCommand('copy'); done(); }catch(e){ btn.textContent='z3nxyron@gmail.com'; } document.body.removeChild(t); }
  if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText('z3nxyron@gmail.com').then(done).catch(fb); } else fb();
}
var ce=document.getElementById('copyEmail'); if(ce)ce.addEventListener('click',function(){copyEmail(this)});
var cew=document.getElementById('copyEmailWin'); if(cew)cew.addEventListener('click',function(){copyEmail(this)});

/* ---------- forms (mailto, honest) ---------- */
document.getElementById('winForm').addEventListener('submit',function(e){
  e.preventDefault();
  var n=document.getElementById('wName').value.trim(), m=document.getElementById('wMsg').value.trim();
  if(n.length<2){ document.getElementById('wName').focus(); return; }
  if(m.length<12){ document.getElementById('wMsg').focus(); return; }
  var a=document.createElement('a');
  a.href='mailto:z3nxyron@gmail.com?subject='+encodeURIComponent('Project enquiry from '+n)+'&body='+encodeURIComponent(m+'\n\n— '+n);
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  addLog('CONTACT ▸ email app opened for '+n+' — message not sent by this page.',true);
});
function setValidity(input,wrapId,bad){ var w=document.getElementById(wrapId); w.classList.toggle('invalid',bad); input.setAttribute('aria-invalid',bad?'true':'false'); return !bad; }
function fieldBad(id,v){ return id==='fName'?v.length<2:id==='fEmail'?!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v):v.length<12; }
[['fName','fwName'],['fEmail','fwEmail'],['fMsg','fwMsg']].forEach(function(pair){
  var input=document.getElementById(pair[0]);
  input.addEventListener('blur',function(){ var v=input.value.trim(); if(v.length>0||input.dataset.touched)setValidity(input,pair[1],fieldBad(pair[0],v)); });
  input.addEventListener('input',function(){ input.dataset.touched='1'; if(document.getElementById(pair[1]).classList.contains('invalid'))setValidity(input,pair[1],fieldBad(pair[0],input.value.trim())); });
});
document.getElementById('contactForm').addEventListener('submit',function(e){
  e.preventDefault();
  var n=document.getElementById('fName'),em=document.getElementById('fEmail'),m=document.getElementById('fMsg');
  var okN=setValidity(n,'fwName',fieldBad('fName',n.value.trim())),okE=setValidity(em,'fwEmail',fieldBad('fEmail',em.value.trim())),okM=setValidity(m,'fwMsg',fieldBad('fMsg',m.value.trim()));
  if(!(okN&&okE&&okM)){ (!okN?n:!okE?em:m).focus(); return; }
  var btn=document.getElementById('submitBtn'); btn.disabled=true; btn.textContent='Opening your email app…';
  var a=document.createElement('a');
  a.href='mailto:z3nxyron@gmail.com?subject='+encodeURIComponent('Project enquiry from '+n.value.trim())+'&body='+encodeURIComponent(m.value.trim()+'\n\n— '+n.value.trim()+'\nReply to: '+em.value.trim());
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  document.getElementById('sentNote').classList.add('show');
  setTimeout(function(){ btn.disabled=false; btn.textContent='Send via email →'; },1200);
});

/* ---------- nav active state ---------- */
if('IntersectionObserver' in window){
  var navIO=new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ document.querySelectorAll('[data-nav]').forEach(function(a){ a.classList.toggle('active',a.getAttribute('href')==='#'+en.target.id); }); } }); },{rootMargin:'-40% 0px -55% 0px'});
  ['desktop','projects','skills','about','services','contact'].forEach(function(id){ var el=document.getElementById(id); if(el)navIO.observe(el); });
}

/* ---------- seed log ---------- */
addLog('BOOT ▸ C/R OS Build 01.15 ready in 840 ms. DECK LAB + PROJECTS pre-opened.');
addLog('PROFILE ▸ SYSTEMS loaded — 15 keys armed. Press one.');

/* ============ MOTION RUNTIME — orchestration only, no state of its own ============ */
(function(){
  var reduceM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer=window.matchMedia('(pointer: fine)').matches;
  var desk=document.getElementById('desktopEl');

  /* launcher stagger indices */
  document.querySelectorAll('.launcher').forEach(function(l,i){ l.style.setProperty('--li',i); });
  document.querySelectorAll('#primaryNav a').forEach(function(a,i){ a.style.setProperty('--mi',i); });

  /* boot handoff: when the overlay finishes, the desktop settles + launchers stagger in */
  var bootEl=document.getElementById('boot');
  function live(){ if(desk)desk.classList.add('is-live'); }
  if(reduceM||!bootEl){ live(); }
  else{
    var bo=new MutationObserver(function(){ if(bootEl.classList.contains('done')){ live(); bo.disconnect(); } });
    bo.observe(bootEl,{attributes:true,attributeFilter:['class']});
    setTimeout(live,1100);
  }

  /* deck key assembly on first paint */
  var deck=document.getElementById('deck');
  if(deck&&!reduceM){ deck.classList.add('assemble'); setTimeout(function(){ deck.classList.remove('assemble'); },1100); }

  /* patch cable: armed library tile lights the cable into the deck */
  document.querySelectorAll('.tile').forEach(function(t){
    t.addEventListener('click',function(){
      setTimeout(function(){
        var armed=document.querySelector('.tile.sel');
        if(deck)deck.classList.toggle('cable-on',!!armed);
      },0);
    });
  });

  /* scroll progress bar — rAF-throttled, transform only */
  var prog=document.getElementById('scrollProgress'), ticking=false;
  function updProg(){
    ticking=false;
    var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
    var p=max>0?(h.scrollTop||document.body.scrollTop)/max:0;
    if(prog)prog.style.transform='scaleX('+Math.min(1,Math.max(0,p))+')';
  }
  window.addEventListener('scroll',function(){ if(!ticking){ ticking=true; requestAnimationFrame(updProg); } },{passive:true});
  updProg();

  /* scroll reveal — once, staggered per row, hardware-settle easing; focused content settles instantly */
  if(!reduceM&&'IntersectionObserver' in window){
    var targets=document.querySelectorAll('.sec-head,.proj,.skill,.svc,.cert,.photo-frame,.avail-card,.about-body,form.big-form,.contact-info,.finale h2,.wordmark');
    var perParent={};
    targets.forEach(function(el){
      el.classList.add('reveal');
      var key=el.parentElement?el.parentElement.className:'';
      perParent[key]=(perParent[key]||0)+1;
      el.style.setProperty('--rd',((perParent[key]-1)%3)*50+'ms');
    });
    document.body.classList.add('motion-ready');
    /* fast-scroll fail-safe: a quick flick disables reveal animation until scroll settles */
    var lastY=window.scrollY,lastT=Date.now(),fsTimer=null;
    window.addEventListener('scroll',function(){
      var now=Date.now(),dy=Math.abs(window.scrollY-lastY),dt=Math.max(1,now-lastT);
      if(dy/dt>1.6){ document.body.classList.add('fast-scroll'); clearTimeout(fsTimer); fsTimer=setTimeout(function(){ document.body.classList.remove('fast-scroll'); },450); }
      lastY=window.scrollY; lastT=now;
    },{passive:true});
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){
        if(!en.isIntersecting)return;
        /* already deep in view or scrolling fast: appear instantly, never blank */
        if(document.body.classList.contains('fast-scroll')||en.boundingClientRect.top<window.innerHeight*0.4)en.target.classList.add('snap');
        en.target.classList.add('inview'); io.unobserve(en.target);
      });
    },{threshold:0,rootMargin:'0px 0px 45% 0px'});
    targets.forEach(function(el){ io.observe(el); });
    document.addEventListener('focusin',function(e){
      var r=e.target.closest?e.target.closest('.reveal'):null;
      if(r)r.classList.add('inview');
    });
  }

  /* magnetic buttons — fine pointer only, max 5px, own element only */
  if(finePointer&&!reduceM){
    document.querySelectorAll('.btn,.top-mail,.proj-link,.menu-btn').forEach(function(el){
      el.classList.add('magnetic');
      var raf=null;
      el.addEventListener('pointermove',function(e){
        if(raf)return;
        raf=requestAnimationFrame(function(){
          raf=null;
          var r=el.getBoundingClientRect();
          var dx=(e.clientX-r.left-r.width/2)/r.width, dy=(e.clientY-r.top-r.height/2)/r.height;
          el.style.transform='translate('+(dx*7).toFixed(1)+'px,'+(dy*5).toFixed(1)+'px)';
        });
      });
      el.addEventListener('pointerleave',function(){ if(raf){cancelAnimationFrame(raf);raf=null;} el.style.transform=''; });
      el.addEventListener('pointerdown',function(){ el.style.transform=''; });
    });
  }

  /* mobile menu — animated panel, closes on link tap / Escape / resize up */
  var menuBtn=document.getElementById('menuBtn'), nav=document.getElementById('primaryNav');
  if(menuBtn&&nav){
    function setMenu(open){
      nav.classList.toggle('open',open);
      menuBtn.setAttribute('aria-expanded',open?'true':'false');
      menuBtn.lastChild.textContent=open?'CLOSE':'MENU';
    }
    menuBtn.addEventListener('click',function(){ setMenu(!nav.classList.contains('open')); });
    nav.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ setMenu(false); }); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&nav.classList.contains('open')){ setMenu(false); menuBtn.focus(); } });
    window.addEventListener('resize',function(){ if(window.innerWidth>720)setMenu(false); });
  }

  /* toast — smooth dialog-style feedback mirroring the newest Run Log event */
  var toast=document.getElementById('motionToast'), log=document.getElementById('runLog'), toastTimer=null, toastArmed=false;
  setTimeout(function(){ toastArmed=true; },1600);
  if(toast&&log&&'MutationObserver' in window){
    new MutationObserver(function(){
      if(!toastArmed||!log.firstChild)return;
      var txt=log.firstChild.textContent.replace(/\s+/g,' ').trim();
      if(!txt)return;
      toast.innerHTML='';
      var b=document.createElement('b'); b.textContent='RUN LOG ▸ ';
      toast.appendChild(b); toast.appendChild(document.createTextNode(txt.replace(/^\d{2}:\d{2}:\d{2}/,'')));
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer=setTimeout(function(){ toast.classList.remove('show'); },2300);
    }).observe(log,{childList:true});
  }
})();
