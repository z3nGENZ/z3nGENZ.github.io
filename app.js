
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- mobile menu ---------- */
var menuBtn=document.getElementById('menuBtn'),mnav=document.getElementById('mobileNav'),menuClose=document.getElementById('menuClose'),lastFocus=null,closeTimer=null;
function openMenu(){
  lastFocus=document.activeElement;
  clearTimeout(closeTimer);
  mnav.classList.remove('closing'); mnav.classList.add('open');
  document.body.classList.add('menu-open');
  menuBtn.setAttribute('aria-expanded','true');
  menuClose.focus();
}
function closeMenu(instant){
  if(!mnav.classList.contains('open'))return;
  menuBtn.setAttribute('aria-expanded','false');
  document.body.classList.remove('menu-open');
  if(reduced||instant){ mnav.classList.remove('open','closing'); }
  else{
    mnav.classList.add('closing');
    closeTimer=setTimeout(function(){ mnav.classList.remove('open','closing'); },300);
  }
  if(lastFocus&&lastFocus.focus)lastFocus.focus();
}
menuBtn.addEventListener('click',function(){ mnav.classList.contains('open')?closeMenu():openMenu(); });
menuClose.addEventListener('click',function(){ closeMenu(); });
mnav.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ closeMenu(true); }); });
document.addEventListener('keydown',function(e){ if(e.key==='Escape')closeMenu(); });
mnav.addEventListener('keydown',function(e){
  if(e.key!=='Tab')return;
  var f=mnav.querySelectorAll('a,button'); if(!f.length)return;
  var first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){ e.preventDefault(); last.focus(); }
  else if(!e.shiftKey&&document.activeElement===last){ e.preventDefault(); first.focus(); }
});

/* ---------- reveal + route draw ---------- */
(function(){
  var route=document.getElementById('route');
  if(reduced||!('IntersectionObserver' in window)){
    document.querySelectorAll('.rv').forEach(function(el){ el.classList.add('in'); });
    if(route)route.classList.add('drawn');
    return;
  }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
  },{threshold:0.08,rootMargin:'0px 0px -4% 0px'});
  document.querySelectorAll('.rv').forEach(function(el){ io.observe(el); });
  var rio=new IntersectionObserver(function(es){
    if(es[0].isIntersecting){ route.classList.add('drawn'); rio.disconnect(); }
  },{threshold:0.3});
  if(route)rio.observe(route);
})();

/* ---------- scroll progress + active nav ---------- */
(function(){
  var bar=document.getElementById('progress');
  var links=document.querySelectorAll('nav.main a[data-nav]');
  var secs=[];
  links.forEach(function(a){ var s=document.querySelector(a.getAttribute('href')); if(s)secs.push({a:a,s:s}); });
  var ticking=false;
  function onScroll(){
    var h=document.documentElement;
    var max=h.scrollHeight-h.clientHeight;
    bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';
    var y=h.scrollTop+140,cur=null;
    secs.forEach(function(o){ if(o.s.offsetTop<=y)cur=o; });
    links.forEach(function(a){ a.classList.toggle('active',!!cur&&cur.a===a); });
    ticking=false;
  }
  window.addEventListener('scroll',function(){ if(!ticking){ ticking=true; requestAnimationFrame(onScroll); } },{passive:true});
  onScroll();
})();

/* ---------- copy email — sonner toast feedback ---------- */
(function(){
  var btn=document.getElementById('copyEmail'); if(!btn)return;
  var toast=document.getElementById('toast'),toastText=document.getElementById('toastText'),toastTimer=null;
  function showToast(msg){
    if(!toast)return;
    if(toastText)toastText.textContent=msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){ toast.classList.remove('show'); },2400);
  }
  btn.addEventListener('click',function(){
    var done=function(){ btn.textContent='Copied ✓'; showToast('z3nxyron@gmail.com — clipboard me copy ho gaya'); setTimeout(function(){ btn.textContent='Copy email ↗'; },1800); };
    if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText('z3nxyron@gmail.com').then(done).catch(function(){ fallback(); }); }
    else fallback();
    function fallback(){
      var ta=document.createElement('textarea'); ta.value='z3nxyron@gmail.com'; ta.style.position='fixed'; ta.style.opacity='0';
      document.body.appendChild(ta); ta.select();
      try{ document.execCommand('copy'); done(); }catch(e){ btn.textContent='z3nxyron@gmail.com'; }
      document.body.removeChild(ta);
    }
  });
})();

/* ---------- contact form → mailto ---------- */
(function(){
  var form=document.getElementById('contactForm'); if(!form)return;
  var fields=[
    {wrap:document.getElementById('fwName'),input:document.getElementById('fName'),ok:function(v){return v.trim().length>=2;}},
    {wrap:document.getElementById('fwEmail'),input:document.getElementById('fEmail'),ok:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());}},
    {wrap:document.getElementById('fwMsg'),input:document.getElementById('fMsg'),ok:function(v){return v.trim().length>=12;}}
  ];
  fields.forEach(function(f){
    f.input.addEventListener('input',function(){ f.wrap.classList.remove('invalid','shake'); });
  });
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var firstBad=null;
    fields.forEach(function(f){
      var bad=!f.ok(f.input.value);
      f.wrap.classList.toggle('invalid',bad);
      if(bad&&!reduced){ f.wrap.classList.remove('shake'); void f.wrap.offsetWidth; f.wrap.classList.add('shake'); }
      if(bad&&!firstBad)firstBad=f.input;
    });
    if(firstBad){ firstBad.focus(); return; }
    var name=fields[0].input.value.trim(),email=fields[1].input.value.trim(),msg=fields[2].input.value.trim();
    var subject=encodeURIComponent('Project enquiry from '+name);
    var body=encodeURIComponent(msg+'\n\n— '+name+' ('+email+')');
    document.getElementById('sentNote').classList.add('show');
    var a=document.createElement('a');
    a.href='mailto:z3nxyron@gmail.com?subject='+subject+'&body='+body;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  });
})();
