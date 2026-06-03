// Simple interactive site script: slideshow, ecards, music, hearts & confetti
const images = [
  'https://source.unsplash.com/collection/190727/1200x800?sig=1',
  'https://source.unsplash.com/collection/190727/1200x800?sig=2',
  'https://source.unsplash.com/collection/190727/1200x800?sig=3',
  'https://source.unsplash.com/collection/190727/1200x800?sig=4'
];

let idx = 0; let playing = false; let slideInterval = null;
const slideImg = document.getElementById('slide');
const thumbs = document.getElementById('thumbs');
const playPause = document.getElementById('playPause');
const prev = document.getElementById('prev');
const next = document.getElementById('next');

function show(i){
  idx = (i+images.length)%images.length;
  if(!slideImg) return;
  // smooth fade out/in
  slideImg.style.opacity = 0;
  const nextSrc = images[idx];
  const tmp = new Image(); tmp.src = nextSrc;
  tmp.onload = ()=>{
    slideImg.src = nextSrc;
    requestAnimationFrame(()=>{ slideImg.style.opacity = 1; });
  };
  updateThumbs();
}
function nextSlide(){ show(idx+1); }
function prevSlide(){ show(idx-1); }
function startAutoplay(){ playing=true; playPause.textContent='Pause'; slideInterval = setInterval(nextSlide,3500); }
function stopAutoplay(){ playing=false; playPause.textContent='Play'; clearInterval(slideInterval); slideInterval=null; }

playPause?.addEventListener('click', ()=>{ playing?stopAutoplay():startAutoplay(); });
next?.addEventListener('click', ()=>{ nextSlide(); if(playing){ stopAutoplay(); startAutoplay(); } });
prev?.addEventListener('click', ()=>{ prevSlide(); if(playing){ stopAutoplay(); startAutoplay(); } });

function updateThumbs(){ if(!thumbs) return; thumbs.querySelectorAll('img').forEach((t,i)=>{ t.classList.toggle('active', i===idx); }); }

images.forEach((src,i)=>{ if(!thumbs) return; const t=document.createElement('img'); t.src=src; t.alt='thumb'; t.addEventListener('click',()=>{ show(i); stopAutoplay(); }); thumbs.appendChild(t); });
show(0);

// E-cards
const ecardsData = [
  {title:'A Day To Celebrate', text:'Every day with you feels like a warm sunny day. Happy Birthday ❤️'},
  {title:'My Favorite Person', text:'Thank you for being my best friend, my partner, my everything.'},
  {title:'For Your Smile', text:'I made this little page so you can smile whenever you want.'}
];
const ecardsRoot = document.getElementById('ecards');
ecardsData.forEach((c, i)=>{
  if(!ecardsRoot) return;
  const el=document.createElement('div'); el.className='card-item';
  el.innerHTML=`<h3>${c.title}</h3><p>${c.text.slice(0,40)}...</p>`;
  el.addEventListener('click', ()=> openCard(c, el));
  ecardsRoot.appendChild(el);
});

function openCard(card, anchor){
  createConfetti({count:24});
  showTypingModal(card.title, card.text, anchor);
}

// Simple typing modal with pop animation
function showTypingModal(title,text,anchor){
  const modal = document.createElement('div');
  modal.style.position='fixed'; modal.style.inset='0'; modal.style.display='flex'; modal.style.alignItems='center'; modal.style.justifyContent='center'; modal.style.background='rgba(0,0,0,0.28)'; modal.style.zIndex='1000';
  const box = document.createElement('div'); box.style.padding='18px'; box.style.borderRadius='12px'; box.style.maxWidth='540px'; box.style.background='white'; box.style.boxShadow='0 12px 40px rgba(12,18,30,0.12)';
  box.classList.add('modal-animate');
  const h = document.createElement('h3'); h.textContent = title; h.style.margin='0 0 8px 0'; h.style.color='#ff5fa2';
  const p = document.createElement('p'); p.textContent = ''; p.style.lineHeight='1.45'; p.style.color='#333';
  const close = document.createElement('button'); close.textContent='Close'; close.style.marginTop='12px';
  box.appendChild(h); box.appendChild(p); box.appendChild(close); modal.appendChild(box); document.body.appendChild(modal);
  let i=0; const speed=18; const iv = setInterval(()=>{ p.textContent += text[i++] || ''; if(i>text.length){ clearInterval(iv); } }, speed);
  close.addEventListener('click', ()=>{ modal.remove(); });
}

// Background music controls
const music = document.getElementById('bg-music');
const musicToggle = document.getElementById('musicToggle');
const volume = document.getElementById('volume');
musicToggle?.addEventListener('click', async ()=>{
  if(music.paused){ try{ await music.play(); musicToggle.textContent='Pause Music'; }catch(e){ alert('Browser blocked autoplay — tap the player once.'); } }
  else{ music.pause(); musicToggle.textContent='Play Music'; }
});
volume?.addEventListener('input',(e)=>{ music.volume = parseFloat(e.target.value); });

// Hearts effect on click
document.addEventListener('click', (e)=>{
  if(!document.getElementById('hearts')) return;
  spawnHeart(e.clientX, e.clientY);
});
function spawnHeart(x,y){
  const el = document.createElement('div'); el.textContent='❤'; el.style.position='fixed'; el.style.left=(x-10)+'px'; el.style.top=(y-10)+'px'; el.style.pointerEvents='none'; el.style.fontSize='18px'; el.style.opacity='1'; el.style.transform='translateY(0)'; el.style.transition='transform 900ms ease-out, opacity 900ms'; document.getElementById('hearts').appendChild(el);
  requestAnimationFrame(()=>{ el.style.transform='translateY(-80px) scale(1.4)'; el.style.opacity='0'; });
  setTimeout(()=>el.remove(),950);
}

// Improved confetti: color, count, burst options
function createConfetti(opts={count:30}){
  const root = document.getElementById('confetti-root');
  if(!root) return;
  const colors = ['#ff9ccf','#ffb3e6','#ffc0cb','#ffd1dc','#ffdde8'];
  const {count} = opts;
  for(let i=0;i<count;i++){
    const el = document.createElement('div'); el.className='confetti-piece';
    el.style.left = (50 + (Math.random()-0.5)*60) + '%';
    el.style.top = (Math.random()*20 - 10) + '%';
    el.style.width = (6 + Math.random()*10) + 'px';
    el.style.height = (8 + Math.random()*14) + 'px';
    el.style.background = colors[Math.floor(Math.random()*colors.length)];
    el.style.transform = 'rotate('+Math.random()*360+'deg)';
    root.appendChild(el);
    const dx = (Math.random()-0.5) * 120; const dy = 110 + Math.random()*160;
    const dur = 1100 + Math.random()*1000;
    el.animate([
      { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) rotate(${360*Math.random()}deg)`, opacity: 0 }
    ], { duration: dur, easing: 'cubic-bezier(.2,.8,.2,1)' });
    setTimeout(()=>el.remove(), dur+30);
  }
}

window.createConfetti = createConfetti;

// Page entrance animation for main.html content
document.addEventListener('DOMContentLoaded', ()=>{
  if(document.querySelector('.page')){
    const els = Array.from(document.querySelectorAll('.hero, .card, .footer'));
    els.forEach(el=>{ el.style.opacity = 0; el.style.transform = 'translateY(8px)'; el.style.transition = 'opacity .62s ease, transform .62s cubic-bezier(.2,.9,.2,1)'; });
    setTimeout(()=>{ els.forEach((el,i)=>{ setTimeout(()=>{ el.style.opacity = 1; el.style.transform = 'translateY(0)'; }, i*70); }); },80);
  }
});

// keyboard
window.addEventListener('keydown',(e)=>{ if(e.key==='ArrowRight') nextSlide(); if(e.key==='ArrowLeft') prevSlide(); });
