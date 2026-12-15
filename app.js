(function(){
"use strict";
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function $(s,c){return (c||document).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))}

/* scroll progress + process river */
var bar=$("#scrollProgress"), river=$("#processRiver"), riverLen=0;
if(river){riverLen=river.getTotalLength();river.style.strokeDasharray=riverLen;river.style.strokeDashoffset=reduced?0:riverLen;}
function onScroll(){
  var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
  var p=max>0?(h.scrollTop||document.body.scrollTop)/max:0;
  bar.style.transform="scaleX("+p+")";
  if(river&&!reduced){
    var r=river.getBoundingClientRect(), vh=window.innerHeight;
    var t=Math.min(1,Math.max(0,(vh-r.top)/(vh*0.75)));
    river.style.strokeDashoffset=riverLen*(1-t);
  }
}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();

/* reveal */
var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){
  es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});
},{threshold:.12}):null;
var motions=["clip","slide","scale"];$$(".rv").forEach(function(el,i){el.dataset.motion=motions[i%3];if(io&&!reduced)io.observe(el);else el.classList.add("in");});

/* mobile menu */
var mnav=$("#mobileNav"),menuBtn=$("#menuBtn");
function setMenu(open){
  mnav.classList.toggle("open",open);
  document.body.classList.toggle("menu-open",open);
  menuBtn.setAttribute("aria-expanded",open?"true":"false");
}
menuBtn.addEventListener("click",function(){setMenu(true);});
$("#menuClose").addEventListener("click",function(){setMenu(false);});
$$("a",mnav).forEach(function(a){a.addEventListener("click",function(){setMenu(false);});});
document.addEventListener("keydown",function(e){if(e.key==="Escape")setMenu(false);});

/* hero fog canvas */
var canvas=$("#fogCanvas");
if(canvas){
  var ctx=canvas.getContext("2d"),W=0,H=0,mx=-9999,my=-9999,t0=0;
  function size(){var r=canvas.parentElement.getBoundingClientRect();W=canvas.width=Math.floor(r.width);H=canvas.height=Math.floor(r.height);}
  size();window.addEventListener("resize",size);
  canvas.parentElement.addEventListener("pointermove",function(e){var r=canvas.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;});
  canvas.parentElement.addEventListener("pointerleave",function(){mx=-9999;my=-9999;});
  function fog(ts){
    ctx.clearRect(0,0,W,H);
    var gap=26,drift=reduced?0:Math.sin(ts/2400)*10;
    for(var y=gap;y<H;y+=gap){
      for(var x=gap;x<W;x+=gap){
        var fx=x+drift*((y/gap)%2?1:-1)*0.4;
        var d=Math.hypot(fx-mx,y-my);
        var base=0.10+0.16*(y/H);
        var boost=d<190?(1-d/190)*0.5:0;
        var r=1.1+boost*2.6+(y/H)*0.9;
        ctx.beginPath();ctx.arc(fx,y,r,0,6.283);
        ctx.fillStyle="rgba(246,238,219,"+Math.min(.85,base+boost).toFixed(3)+")";ctx.fill();
      }
    }
    if(!reduced)requestAnimationFrame(fog);
  }
  requestAnimationFrame(fog);
}

/* river deal dots */
var rp=$("#riverPath"),dotsG=$("#riverDots");
if(rp&&dotsG){
  var len=rp.getTotalLength(),dots=[];
  for(var i=0;i<5;i++){
    var c=document.createElementNS("http://www.w3.org/2000/svg","circle");
    c.setAttribute("r",i===0?7:5.4);dotsG.appendChild(c);dots.push(c);
  }
  function placeDots(ts){
    dots.forEach(function(c,i){
      var t=reduced?(0.14+i*0.18):((ts/9000)+i*0.2)%1;
      var pt=rp.getPointAtLength(t*len);
      c.setAttribute("cx",pt.x);c.setAttribute("cy",pt.y);
    });
    if(!reduced)requestAnimationFrame(placeDots);
  }
  requestAnimationFrame(placeDots);
}

/* hero parallax */
var heroBg=$("#heroBg");
if(heroBg&&!reduced){
  window.addEventListener("scroll",function(){
    var y=window.scrollY||0;
    if(y<window.innerHeight)heroBg.style.transform="translateY("+(y*0.14)+"px)";
  },{passive:true});
}

/* ---------- clarity board ---------- */
var ICONS={
 terminal:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 17l6-5-6-5M12 19h8"/></svg>',
 phone:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18.5h2"/></svg>',
 link:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
 activity:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l3 8 4-16 3 8h4"/></svg>',
 globe:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
 server:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/></svg>',
 copy:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'
};
var CARDS=[
 {id:"c1",icon:"terminal",clean:"ANLR",messy:"linux on phone??",meta:"Debian 13, stock Android",tag:"Working",col:0,row:0,mx:4,my:16,rot:-7},
 {id:"c2",icon:"copy",clean:"ANLR (again)",messy:"rewrite terminal…",meta:"duplicate note",tag:"Duplicate",col:0,row:0,mx:26,my:6,rot:6,dup:true,into:"c1"},
 {id:"c3",icon:"server",clean:"LHI Cloud",messy:"cpu temp script",meta:"C11 agent, live",tag:"Live",col:0,row:1,mx:58,my:12,rot:5},
 {id:"c4",icon:"activity",clean:"rex, monitored",messy:"is rex ok?",meta:"Ryzen 7, snapshot",tag:"Snapshot",col:0,row:2,mx:12,my:64,rot:-5},
 {id:"c5",icon:"copy",clean:"DEVH (again)",messy:"scan it again",meta:"duplicate note",tag:"Duplicate",col:1,row:0,mx:70,my:58,rot:-8,dup:true,into:"c6"},
 {id:"c6",icon:"phone",clean:"DEVH DeviceLab",messy:"settings not enough",meta:"Python, ADB, Fastboot",tag:"Real devices",col:1,row:0,mx:38,my:34,rot:4},
 {id:"c7",icon:"link",clean:"AndroLink",messy:"same task again!",meta:"Go, ADB + SSH",tag:"Daily use",col:1,row:1,mx:6,my:38,rot:7},
 {id:"c8",icon:"copy",clean:"MuftWeb (again)",messy:"one more test",meta:"duplicate note",tag:"Duplicate",col:2,row:0,mx:44,my:70,rot:5,dup:true,into:"c9"},
 {id:"c9",icon:"globe",clean:"MuftWeb",messy:"free sites idea",meta:"₹0 design, taking briefs",tag:"Live",col:2,row:0,mx:74,my:30,rot:-6},
 {id:"c10",icon:"server",clean:"SRC BEAST API",messy:"backend, no UI",meta:"Node, Postgres, Redis",tag:"Production",col:2,row:1,mx:30,my:78,rot:-4},
 {id:"c11",icon:"terminal",clean:"Kernel internals",messy:"boot images??",meta:"Android underneath",tag:"Learning",col:1,row:2,mx:62,my:82,rot:6},
 {id:"c12",icon:"globe",clean:"This portfolio",messy:"make it mine",meta:"Field notes, honestly",tag:"You are here",col:2,row:2,mx:80,my:66,rot:-7}
];
var board=$("#clarityBoard"),mergedEl=$("#mergedCount");
var colTargets=[2.4,35.8,69.2],rowTargets=[15,45,75];
var cardEls={};
CARDS.forEach(function(card){
  var el=document.createElement("div");
  el.className="ccard"+(card.dup?" dup":"");el.id="card-"+card.id;
  el.innerHTML='<div class="t"><span class="ct"></span>'+ICONS[card.icon]+'</div><div class="m"></div><span class="tag'+(card.dup?" warn":"")+'"></span>';
  board.appendChild(el);cardEls[card.id]=el;
});
function easeOutCubic(t){return 1-Math.pow(1-t,3);}
function clamp(v,a,b){return Math.min(b,Math.max(a,v));}
var boardProgress=reduced?1:0,boardTarget=null;
function renderBoard(p){
  var e=easeOutCubic(clamp(p,0,1));
  CARDS.forEach(function(card){
    var el=cardEls[card.id];
    var cx=colTargets[card.col],cy=rowTargets[card.row];
    var x=card.mx+(cx-card.mx)*e, y=card.my+(cy-card.my)*e;
    var rot=card.rot*(1-e);
    var op=1;
    if(card.dup){op=1-clamp((p-0.58)/0.28,0,1);}
    el.style.left=x+"%";el.style.top=y+"%";
    el.style.transform="rotate("+rot.toFixed(2)+"deg) scale("+(card.dup?1-0.12*e:1)+")";
    el.style.opacity=op;el.style.zIndex=card.dup?2:3;
    el.style.pointerEvents=op<0.1?"none":"auto";
    var clean=p>=0.52;
    el.querySelector(".ct").textContent=clean?card.clean:card.messy;
    el.querySelector(".m").textContent=clean?card.meta:"loose end, unsorted";
    el.querySelector(".tag").textContent=clean?card.tag:"Messy";
  });
  var merged=Math.round(1204*easeOutCubic(clamp((p-0.15)/0.85,0,1)));
  mergedEl.textContent=merged.toLocaleString("en-IN");
}
renderBoard(boardProgress);
var seg=$("#boardSeg"),thumb=$("#segThumb");
function moveThumb(btn){
  if(!btn)return;
  thumb.style.left=btn.offsetLeft+"px";thumb.style.width=btn.offsetWidth+"px";
}
function setSeg(state,animate){
  $$("button",seg).forEach(function(b){
    var on=b.dataset.state===state;
    b.setAttribute("aria-pressed",on?"true":"false");
    if(on)moveThumb(b);
  });
  if(animate)boardTarget=(state==="clean")?1:0;
}
$$("button",seg).forEach(function(b){
  b.addEventListener("click",function(){setSeg(b.dataset.state,true);});
});
window.addEventListener("resize",function(){moveThumb($('button[aria-pressed="true"]',seg));});
setTimeout(function(){moveThumb($('button[aria-pressed="true"]',seg));},60);
function boardTick(){
  if(boardTarget!==null){
    boardProgress+=(boardTarget-boardProgress)*0.07;
    if(Math.abs(boardTarget-boardProgress)<0.002){boardProgress=boardTarget;boardTarget=null;}
    renderBoard(boardProgress);
  }else if(!reduced){
    var r=board.getBoundingClientRect(),vh=window.innerHeight;
    if(r.top<vh&&r.bottom>0){
      var p=clamp((vh*0.92-r.top)/(vh*0.85),0,1);
      if(Math.abs(p-boardProgress)>0.001){
        boardProgress=p;renderBoard(p);
        setSeg(p>0.55?"clean":"messy",false);
      }
    }
  }
  requestAnimationFrame(boardTick);
}
if(!reduced)requestAnimationFrame(boardTick);
else setSeg("clean",false);

/* price seg (visual toggle) */
var pSeg=$("#priceSeg"),pThumb=$("#priceThumb");
function movePThumb(btn){if(btn){pThumb.style.left=btn.offsetLeft+"px";pThumb.style.width=btn.offsetWidth+"px";}}
$$("button",pSeg).forEach(function(b){
  b.addEventListener("click",function(){
    $$("button",pSeg).forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});
    movePThumb(b);
    showToast(b.dataset.view==="scope"?"Scope is in each card — agreed before starting":"Starting prices shown — final scope decides");
  });
});
setTimeout(function(){movePThumb($('button[aria-pressed="true"]',pSeg));},60);
window.addEventListener("resize",function(){movePThumb($('button[aria-pressed="true"]',pSeg));});

/* countups */
function countUp(el){
  var target=parseInt(el.dataset.target,10)||0;
  if(reduced){el.textContent=target;return;}
  var start=null;
  function step(ts){
    if(!start)start=ts;
    var t=clamp((ts-start)/1300,0,1);
    el.textContent=Math.round(target*easeOutCubic(t));
    if(t<1)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
if("IntersectionObserver" in window){
  var cio=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){countUp(e.target);cio.unobserve(e.target);}});
  },{threshold:.5});
  $$(".countup").forEach(function(el){cio.observe(el);});
}else $$(".countup").forEach(countUp);

/* calculator */
var dEl=$("#calcDevices"),mEl=$("#calcMinutes"),rEl=$("#calcRate");
function tweenText(el,to,fmt){
  var from=parseFloat(el.dataset.v||"0"),start=null;
  if(reduced){el.dataset.v=to;el.textContent=fmt(to);return;}
  function step(ts){
    if(!start)start=ts;
    var t=clamp((ts-start)/550,0,1),v=from+(to-from)*easeOutCubic(t);
    el.textContent=fmt(v);
    if(t<1)requestAnimationFrame(step);else el.dataset.v=to;
  }
  requestAnimationFrame(step);
}
function calc(){
  var devices=+dEl.value,mins=+mEl.value,rate=+rEl.value;
  $("#outDevices").textContent=devices;
  $("#outMinutes").textContent=mins+" min";
  $("#outRate").textContent="$"+rate+"/hr";
  var manualHrs=devices*mins/60;
  var saved=manualHrs*0.85;
  tweenText($("#calcHours"),saved,function(v){return v.toFixed(1)+" hrs";});
  tweenText($("#calcValue"),saved*rate,function(v){return "$"+Math.round(v).toLocaleString("en-US");});
  tweenText($("#calcYear"),saved*12,function(v){return Math.round(v).toLocaleString("en-US");});
  var chart=$("#trajChart");chart.innerHTML="";
  var ramp=[0.35,0.55,0.72,0.88,1];
  ramp.forEach(function(f){
    var col=document.createElement("div");col.className="col";
    var mist=document.createElement("div");mist.className="mist";mist.style.height=((1-f)*62)+"%";
    var solid=document.createElement("div");solid.className="solid";solid.style.height=(f*88)+"%";
    col.appendChild(mist);col.appendChild(solid);chart.appendChild(col);
  });
}
[dEl,mEl,rEl].forEach(function(el){el.addEventListener("input",calc);});
calc();

/* booking */
var picked={day:"",time:"",topic:""};
$$(".chip-group").forEach(function(group){
  var key=group.dataset.group;
  $$("button",group).forEach(function(b){
    b.addEventListener("click",function(){
      $$("button",group).forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});
      picked[key]=b.textContent.trim();
      $("#formError").textContent="";
    });
  });
});
$("#bookForm").addEventListener("submit",function(e){
  e.preventDefault();
  var email=$("#bookEmail").value.trim(),err=$("#formError");
  if(!picked.day){err.textContent="Pick a day first — Tue, Wed or Thu.";return;}
  if(!picked.time){err.textContent="Pick a time (IST) so I know when to show up.";return;}
  if(!picked.topic){err.textContent="Tell me what we're discussing.";return;}
  if(!email){err.textContent="Your email is missing — I need it to reply.";$("#bookEmail").focus();return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){err.textContent="That email doesn't look right. Check it once?";$("#bookEmail").focus();return;}
  err.textContent="";
  $("#formFields").style.display="none";
  var conf=$("#bookingConfirm");conf.classList.add("show");
  $("#confirmTitle").textContent=picked.day+", "+picked.time+" IST";
  $("#confirmText").textContent="Slot held for a 20-minute chat about: "+picked.topic+". Tap below and your mail app opens with it all written — send it and I'll reply within 24 hours.";
  var subject=encodeURIComponent("20-min chat — "+picked.topic+" ("+picked.day+" "+picked.time+" IST)");
  var body=encodeURIComponent("Hey Keshav,\n\nI'd like to discuss: "+picked.topic+"\nPreferred slot: "+picked.day+" at "+picked.time+" IST\nMy email: "+email+"\n\nWhat I'm building / what's not working:\n");
  $("#confirmMail").href="mailto:z3nxyron@gmail.com?subject="+subject+"&body="+body;
  showToast("Slot held — "+picked.day+" "+picked.time+" IST");
});

/* copy email + toast */
var toast=$("#toast"),toastTimer=null;
function showToast(msg){
  $("#toastText").textContent=msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){toast.classList.remove("show");},2600);
}
$("#copyEmail").addEventListener("click",function(){
  var email="z3nxyron@gmail.com";
  function done(){
    $("#copyStatus").textContent="Copied — paste it anywhere.";
    showToast("Email copied");
  }
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(email).then(done).catch(function(){fallback();});
  }else fallback();
  function fallback(){
    var ta=document.createElement("textarea");ta.value=email;document.body.appendChild(ta);
    ta.select();try{document.execCommand("copy");done();}catch(e){$("#copyStatus").textContent=email;}
    document.body.removeChild(ta);
  }
});

/* windowsill parallax + lamp */
var scene=$("#sillScene"),layers=$$(".sill-layer",scene);
if(scene&&!reduced){
  scene.addEventListener("pointermove",function(e){
    var r=scene.getBoundingClientRect();
    var nx=((e.clientX-r.left)/r.width-0.5)*2, ny=((e.clientY-r.top)/r.height-0.5)*2;
    layers.forEach(function(l){
      var d=parseFloat(l.dataset.depth||"0");
      l.style.transform="translate("+(-nx*d*16).toFixed(1)+"px,"+(-ny*d*8).toFixed(1)+"px) scale(1.04)";
    });
  });
  scene.addEventListener("pointerleave",function(){
    layers.forEach(function(l){l.style.transform="";});
  });
}
var lampBtn=$("#lampBtn");
lampBtn.addEventListener("click",function(){
  var on=scene.dataset.lampState!=="on";
  scene.dataset.lampState=on?"on":"off";
  lampBtn.setAttribute("aria-pressed",on?"true":"false");
  showToast(on?"Lamp on — field notes visible":"Lamp off — rex keeps running");
});

/* === text animations === */
(function(){
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function once(el,cb){
    if(reducedMotion || !("IntersectionObserver" in window)){cb(el);return;}
    var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){o.disconnect();cb(el);}});},{threshold:.35});
    o.observe(el);
  }
  // mask rise section headings + marker phrases inside
  document.querySelectorAll(".section-heading").forEach(function(h){
    ["real hardware","counted honestly"].forEach(function(ph){
      if(h.textContent.indexOf(ph)>-1 && !h.querySelector(".marker")){
        h.innerHTML=h.innerHTML.replace(ph,'<span class="marker">'+ph+'</span>');
      }
    });
    h.classList.add("mask-rise");
    h.innerHTML='<span class="mask-inner">'+h.innerHTML+'</span>';
    once(h,function(el){el.classList.add("in");var m=el.querySelector(".marker");if(m)m.classList.add("in");});
  });
  document.querySelectorAll(".hero-display.mask-rise").forEach(function(h){
    requestAnimationFrame(function(){requestAnimationFrame(function(){h.classList.add("in");});});
  });
  document.querySelectorAll(".marker").forEach(function(m){once(m,function(el){el.classList.add("in");});});
  // word stagger hero sub + section intros
  function splitWords(el){
    var walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];
    while(walker.nextNode())nodes.push(walker.currentNode);
    var idx=0;
    nodes.forEach(function(node){
      var frag=document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(function(part){
        if(!part)return;
        if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(part));return;}
        var sp=document.createElement("span");sp.className="w";sp.textContent=part;
        sp.style.transitionDelay=(idx++*28)+"ms";frag.appendChild(sp);
      });
      node.parentNode.replaceChild(frag,node);
    });
    el.classList.add("word-stagger");
    once(el,function(e){e.classList.add("in");});
  }
  if(!reducedMotion){
    document.querySelectorAll(".hero-copy .sub, .sec-head > p:not(.scroll-reveal)").forEach(splitWords);
  }
  // scramble decode project titles + FIG labels
  var glyphs="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  function scramble(el){
    var final=el.textContent.trim();
    el.setAttribute("aria-label",final);
    if(reducedMotion){el.textContent=final;return;}
    // Only letters scramble; numbers, dots and spaces stay put so titles
    // like "02. DEVH DeviceLab" never read as garbled, and it settles fast.
    var frame=0,total=16;
    var iv=setInterval(function(){
      frame++;
      var reveal=Math.floor(final.length*frame/total);
      var out="";
      for(var i=0;i<final.length;i++){
        var ch=final[i];
        out+=(i<reveal||!/^[A-Za-z]$/.test(ch))?ch:glyphs[Math.floor(Math.random()*glyphs.length)];
      }
      el.textContent=out;
      if(frame>=total){clearInterval(iv);el.textContent=final;}
    },30);
  }
  document.querySelectorAll(".bento-body h3").forEach(function(el){
    el.classList.add("scramble");once(el,scramble);
  });
  // typewriter About terminal heading
  document.querySelectorAll(".typewriter").forEach(function(el){
    var text=el.dataset.text||el.textContent;
    el.setAttribute("aria-label",text);
    if(reducedMotion)return;
    once(el,function(e){
      e.classList.add("typing");e.textContent="";var i=0;
      var iv=setInterval(function(){e.textContent=text.slice(0,++i);if(i>=text.length){clearInterval(iv);setTimeout(function(){e.classList.remove("typing");},900);}},42);
    });
  });
})();


/* === ReactBits-inspired motions v21 === */
(function(){
  var reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function once(el,cb){
    if(reducedMotion||!("IntersectionObserver" in window)){cb(el);return;}
    var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){o.disconnect();cb(el);}});},{threshold:.25});
    o.observe(el);
  }
  // Scroll Reveal About paragraph
  document.querySelectorAll(".scroll-reveal").forEach(function(el){
    if(reducedMotion){el.classList.add("in");return;}
    var words=el.textContent.split(/(\s+)/),idx=0;
    el.textContent="";
    words.forEach(function(part){
      if(!part)return;
      if(/^\s+$/.test(part)){el.appendChild(document.createTextNode(part));return;}
      var sp=document.createElement("span");sp.className="sr-w";sp.textContent=part;
      sp.style.transitionDelay=(idx++*24)+"ms";el.appendChild(sp);
    });
    once(el,function(e){e.classList.add("in");});
  });
  // Fade Content entrances
  document.querySelectorAll(".sec-head,.person-card .ph,.note-card,.stage").forEach(function(el){
    el.classList.add("fade-content");
    once(el,function(e){e.classList.add("in");});
  });
  // Spotlight Card amber tint
  if(!reducedMotion&&window.matchMedia("(hover:hover)").matches){
    document.querySelectorAll(".bento-card").forEach(function(card){
      card.addEventListener("pointermove",function(e){
        var r=card.getBoundingClientRect();
        card.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");
        card.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");
      },{passive:true});
    });
  }
  // Dot Grid hero, pause off-screen
  var dg=document.getElementById("dotGrid");
  if(dg&&!reducedMotion){
    var ctx=dg.getContext("2d"),W=0,H=0,mx=-9999,my=-9999,running=false,raf=0;
    function size(){
      var r=dg.parentElement.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,1.5);
      W=r.width;H=r.height;dg.width=Math.floor(W*dpr);dg.height=Math.floor(H*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    size();window.addEventListener("resize",size,{passive:true});
    dg.parentElement.addEventListener("pointermove",function(e){
      var r=dg.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;
    },{passive:true});
    dg.parentElement.addEventListener("pointerleave",function(){mx=-9999;my=-9999;});
    function draw(){
      if(!running)return;
      ctx.clearRect(0,0,W,H);
      var gap=W<640?38:30;
      for(var y=gap;y<H;y+=gap)for(var x=gap;x<W;x+=gap){
        var d=Math.hypot(x-mx,y-my),boost=d<150?(1-d/150):0;
        ctx.beginPath();ctx.arc(x,y,1.1+boost*1.8,0,6.283);
        ctx.fillStyle="rgba(31,61,43,"+(0.10+boost*0.28).toFixed(3)+")";ctx.fill();
      }
      raf=requestAnimationFrame(draw);
    }
    function setRun(on){
      if(on&&!running){running=true;raf=requestAnimationFrame(draw);}
      else if(!on&&running){running=false;cancelAnimationFrame(raf);}
    }
    if("IntersectionObserver" in window){
      new IntersectionObserver(function(es){es.forEach(function(e){setRun(e.isIntersecting&&!document.hidden);});}).observe(dg);
    }else setRun(true);
    document.addEventListener("visibilitychange",function(){
      if(document.hidden)setRun(false);
      else{var r=dg.getBoundingClientRect();setRun(r.bottom>0&&r.top<window.innerHeight);}
    });
  }
})();


/* === v24: 3D guide ball through sections === */
(function(){
  var ball=document.getElementById("guideBall"); if(!ball)return;
  var title=document.getElementById("ballTitle"),text=document.getElementById("ballText"),label=ball.querySelector(".ball-label");
  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var stops=[
    ["top","Hey, I'm Keshav","Linux, Android aur systems — yahi meri duniya hai.","#C8F169","#2B50E0"],
    ["clarity","Chaos se clarity","Bikhre ideas ko systems me badalna mera kaam hai.","#FFD166","#E4572E"],
    ["services","Mere projects","ANLR, DEVH, AndroLink — sab real devices par tested.","#7BDFF2","#2B50E0"],
    ["process","Journey","Class 12 ke saath-saath, ek-ek system banaya hai.","#C8F169","#1F6F43"],
    ["how-it-works","rex aur portov","Ek build karta hai, dusra flash hota hai. Dono dost hain.","#F2B8C6","#7C3AED"],
    ["work","Field notes","Numbers jo hain wahi likhe hain, badha-chadha kar nahi.","#FFE29A","#B7791F"],
    ["pricing","Saaf prices","MuftWeb design free hai, baaki kaam ke daam saaf likhe hain.","#A7F3D0","#047857"],
    ["book","Baat karte hain","Freelance ya internship — ek message door hu.","#FCA5A5","#B91C1C"],
    ["siteFooter","Bas, yahi tha","Upar jaakar phir se dekho, ya seedha baat karo.","#C8F169","#171C19"]
  ].map(function(s){return{id:s[0],t:s[1],x:s[2],a:s[3],b:s[4],el:document.getElementById(s[0])};}).filter(function(s){return s.el;});
  var cur=-1,tx=24,ty=120,cx=24,cy=120,rot=0,lastY=window.scrollY,raf=0,labelTimer=0;
  function active(){
    var mid=window.scrollY+window.innerHeight*0.45,idx=0;
    stops.forEach(function(s,i){if(s.el.offsetTop<=mid)idx=i;});
    return idx;
  }
  function place(){
    var i=active(),s=stops[i],w=window.innerWidth,h=window.innerHeight;
    var side=(i%2===0)?0:1;
    var bw=w<640?190:285;
    tx=side?Math.max(10,w-bw-14):14;
    ty=Math.min(h-150,Math.max(84,h*0.22+(i%3)*(h*0.15)));
    if(i===stops.length-1)ty=Math.max(84,h-190);
    ball.classList.toggle("flip",!!side);
    if(i!==cur){
      cur=i;
      ball.style.setProperty("--ball-a",s.a);ball.style.setProperty("--ball-b",s.b);
      label.classList.remove("show");
      clearTimeout(labelTimer);
      labelTimer=setTimeout(function(){title.textContent=s.t;text.textContent=s.x;label.classList.add("show");
        clearTimeout(label._hide);label._hide=setTimeout(function(){label.classList.remove("show");},3600);},reduced?0:180);
    }
  }
  function frame(){
    cx+=(tx-cx)*0.065;cy+=(ty-cy)*0.065;
    var dy=window.scrollY-lastY;lastY=window.scrollY;rot+=dy*0.35;
    var bob=reduced?0:Math.sin(Date.now()/620)*5;
    ball.style.transform="translate3d("+cx+"px,"+(cy+bob)+"px,0)";
    ball.querySelector(".ball-ring").style.transform="rotateX(68deg) rotateZ("+(-18+rot*0.4)+"deg)";
    raf=requestAnimationFrame(frame);
  }
  place();cx=tx;cy=ty;
  if(reduced){ball.style.transform="translate3d("+tx+"px,"+ty+"px,0)";label.classList.add("show");}
  else raf=requestAnimationFrame(frame);
  var ticking=false;
  window.addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(function(){place();ticking=false;});}},{passive:true});
  window.addEventListener("resize",place,{passive:true});
  document.addEventListener("visibilitychange",function(){if(document.hidden)cancelAnimationFrame(raf);else if(!reduced)raf=requestAnimationFrame(frame);});
})();

})();
