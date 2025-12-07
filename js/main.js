import { PRICES } from './storeData.js';

document.addEventListener('DOMContentLoaded', () => {
  // Render store/merch/services
  const storeGrid = document.getElementById('storeGrid');
  const merchGrid = document.getElementById('merchGrid');
  const servicesGrid = document.getElementById('servicesGrid');

  const mixtapes = [
    {id:'MIXTAPE_A', title:'Mixtape A', priceId: PRICES.MIXTAPE_A, priceDisplay:'$5'},
    {id:'MIXTAPE_B', title:'Mixtape B', priceId: PRICES.MIXTAPE_B, priceDisplay:'$7'},
    {id:'MIXTAPE_C', title:'Mixtape C', priceId: PRICES.MIXTAPE_C, priceDisplay:'$10'}
  ];
  const merch = [
    {id:'TSHIRT', title:'They Krave Tee', priceId:PRICES.TSHIRT, priceDisplay:'$15'},
    {id:'HOODIE', title:'KRAVE Hoodie', priceId:PRICES.HOODIE, priceDisplay:'$25'},
    {id:'PREMIUM_HOODIE', title:'Premium Hoodie', priceId:PRICES.PREMIUM_HOODIE, priceDisplay:'$40'},
    {id:'POSTER', title:'Poster', priceId:PRICES.POSTER, priceDisplay:'$10'},
    {id:'STICKER', title:'Sticker Pack', priceId:PRICES.STICKER, priceDisplay:'$3'}
  ];
  const services = [
    {id:'HOMEPAGE_POST', title:'Homepage Post', priceId:PRICES.HOMEPAGE_POST, priceDisplay:'$50'},
    {id:'INTERVIEW', title:'Interview', priceId:PRICES.INTERVIEW, priceDisplay:'$75'},
    {id:'SPOTLIGHT', title:'Spotlight', priceId:PRICES.SPOTLIGHT, priceDisplay:'$100'},
    {id:'ROTATION', title:'Rotation', priceId:PRICES.ROTATION, priceDisplay:'$100'}
  ];

  function makeCard(item){
    const c=document.createElement('div'); c.className='store-card card'; c.innerHTML=`<h4>${item.title}</h4><div class="price">${item.priceDisplay}</div><button class="buy-btn">Buy</button>`;
    c.querySelector('button').addEventListener('click', ()=> createCheckoutClient(item.priceId, item.id));
    return c;
  }

  mixtapes.forEach(m=> storeGrid.appendChild(makeCard(m)));
  merch.forEach(m=> merchGrid.appendChild(makeCard(m)));
  services.forEach(s=> servicesGrid.appendChild(makeCard(s)));

  // Theme selector
  window.setTheme = (theme) => {
    const themes = {
      plasma:["#ff00ff","#00ffff","#ff0099"],
      cyber:["#00ff00","#00aa88","#33ff33"],
      ice:["#00ffff","#0099ff","#66ffff"],
      miami:["#ff0077","#ff8800","#ff00bb"],
      chrome:["#ffffff","#bbbbbb","#eeeeee"]
    };
    const t=themes[theme]||themes.plasma;
    document.documentElement.style.setProperty('--fx-color', t[0]);
    document.documentElement.style.setProperty('--neon-cycle', t[1]);
    localStorage.setItem('playerTheme', theme);
  };
  const savedTheme = localStorage.getItem('playerTheme') || 'plasma';
  setTheme(savedTheme);

  // Floating player toggle
  window.toggleFloatingPlayer = function(){
    const fp=document.getElementById('floating-player'); const bd=document.getElementById('fp-backdrop');
    fp.classList.toggle('visible');
    if(fp.classList.contains('visible')){ bd.style.opacity='1'; bd.style.pointerEvents='auto'; } else { bd.style.opacity='0'; bd.style.pointerEvents='none'; }
  };

  // Starfield canvas
  (function starfield(){
    const canvas=document.getElementById('starfield'); if(!canvas) return; const ctx=canvas.getContext('2d');
    function resize(){ canvas.width=innerWidth; canvas.height=innerHeight; } window.addEventListener('resize', resize); resize();
    const stars=Array.from({length:120}, ()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,z:Math.random()*1.4+0.1,o:Math.random()}));
    function draw(){ ctx.clearRect(0,0,canvas.width,canvas.height); for(const s of stars){ s.y+=0.15*s.z; if(s.y>canvas.height){ s.y=0; s.x=Math.random()*canvas.width } const size=s.z*1.5; ctx.globalAlpha=s.o; ctx.fillStyle='white'; ctx.fillRect(s.x,s.y,size,size);} requestAnimationFrame(draw); } draw();
  })();

  // Particles, trails, turbo particles (lighter)
  setInterval(()=>{ const p=document.createElement('div'); p.className='particle'; p.style.left=Math.random()*100+'vw'; document.getElementById('particles').appendChild(p); setTimeout(()=>p.remove(),9000); },220);
  for(let i=0;i<120;i++){ const tp=document.createElement('div'); tp.className='tp'; document.getElementById('turboParticles').appendChild(tp); }
  window.addEventListener('mousemove', e=>{ const spark=document.createElement('div'); spark.className='trailSpark'; spark.style.left=e.clientX+'px'; spark.style.top=e.clientY+'px'; document.getElementById('trailLayer').appendChild(spark); setTimeout(()=>{ spark.style.opacity=0; spark.style.transform='scale(3)'; },10); setTimeout(()=>spark.remove(),800); });

  // EQ simulation & shockwave
  setInterval(()=>{ const barsCont=document.getElementById('eqBars'); if(barsCont){ if(!barsCont.hasChildNodes()){ for(let i=0;i<24;i++){ const sp=document.createElement('span'); barsCont.appendChild(sp); } } const bars=barsCont.querySelectorAll('span'); bars.forEach((b,i)=>{ const lvl=Math.max(.2, Math.abs(Math.sin(Date.now()/300 + i))*1.6); b.style.height=(10+lvl*80)+'px'; }); if(Math.random()>0.94){ const sw=document.getElementById('shockwave'); sw.style.transition='none'; sw.style.opacity=1; sw.style.transform='scale(1)'; setTimeout(()=>{ sw.style.transition='.6s ease-out'; sw.style.opacity=0; sw.style.transform='scale(2.6)'; },20); } } },90);

  // laser grid pulse
  setInterval(()=>{ const lg=document.querySelector('.laser-grid'); if(lg){ lg.style.opacity=0.02+Math.abs(Math.sin(Date.now()/700))*0.06; } },60);

  // simple restore of fxMode (if saved)
  if(localStorage.getItem('fxMode')){ }

});

// Checkout client -> call Netlify function to create Checkout Session
async function createCheckoutClient(priceId, productId){
  try{
    const res = await fetch('/.netlify/functions/create-checkout-session', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ priceId, productId })
    });
    const data = await res.json();
    if(data.url) window.location.href = data.url;
    else alert('Checkout failed');
  }catch(err){ console.error(err); alert('Checkout error'); }
}
