// Keshav Kumar — portfolio engine (vanilla, no framework)
const clock = document.getElementById('clock');
function tick(){ if(!clock) return; try{ clock.textContent = "Bihar, IN — " + new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour12:false}); }catch(e){} }
tick(); setInterval(tick, 1000);

const mq = document.getElementById('mq');
if (mq){
  const items = ["Python","JavaScript","Linux","Android Internals","FastAPI","Next.js","Docker","KernelSU","Bug Bounty","React","Tailscale","Git"];
  const seq = items.map(t=>`<span>${t}</span><span class="g">✦</span>`).join("");
  mq.innerHTML = seq + seq;
}

const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12});
document.querySelectorAll('.rv:not(.in)').forEach(el => io.observe(el));

const card = document.getElementById('caseCard');
if (card && matchMedia('(pointer:fine)').matches){
  card.style.transformStyle = 'preserve-3d';
  card.addEventListener('pointermove', e => { const r = card.getBoundingClientRect(), x = (e.clientX-r.left)/r.width, y = (e.clientY-r.top)/r.height;
    card.style.transform = `perspective(1400px) rotateY(${(x-.5)*3.2}deg) rotateX(${(.5-y)*3.2}deg)`; });
  card.addEventListener('pointerleave', () => { card.style.transition = 'transform .8s cubic-bezier(.19,1,.22,1)'; card.style.transform = ''; setTimeout(()=>card.style.transition='', 800); });
}

if (matchMedia('(pointer:fine)').matches){
  document.querySelectorAll('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}
const yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
