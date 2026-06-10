/* ================================================================
   ██████╗ ███████╗██╗   ██╗███████╗██╗      ██████╗ ██████╗
   ██╔══██╗██╔════╝██║   ██║██╔════╝██║     ██╔═══██╗██╔══██╗
   ██║  ██║█████╗  ██║   ██║█████╗  ██║     ██║   ██║██████╔╝
   ██║  ██║██╔══╝  ╚██╗ ██╔╝██╔══╝  ██║     ██║   ██║██╔═══╝
   ██████╔╝███████╗ ╚████╔╝ ███████╗███████╗╚██████╔╝██║
   ╚═════╝ ╚══════╝  ╚═══╝  ╚══════╝╚══════╝ ╚═════╝ ╚═╝
   KONFIGURASI DEVELOPER — Hanya bagian ini yang perlu diubah
================================================================ */

/*
  FOTO (6 buah):
  - Isi dengan path relatif  →  "foto/foto1.jpg"
  - Atau URL lengkap         →  "https://example.com/foto1.jpg"
  - Jika kosong ("")         →  halaman tetap blank (tidak ada placeholder klik)
*/
const PHOTOS = [
  "foto/foto1.jpeg",   // Halaman 1
  "foto/foto2.jpeg",   // Halaman 2
  "foto/foto3.jpeg",   // Halaman 3
  "foto/foto4.jpeg",   // Halaman 4
  "foto/foto5.jpeg",   // Halaman 5
  "foto/foto6.jpeg",   // Halaman 6
];

/*
  MUSIK:
  - Isi dengan path relatif  →  "musik/lagu.mp3"
  - Atau URL lengkap         →  "https://example.com/lagu.mp3"
  - Set MUSIC_AUTOPLAY = true  agar musik otomatis mulai saat buku dibuka
*/
const MUSIC_SRC      = "lagu/shape.mp3";
const MUSIC_AUTOPLAY = true;   // true = autoplay, false = user klik play manual

/*
  UCAPAN (teks di kartu atas buku):
*/
const GREETING_TEXT = "Happy Birthday Nat Nut, As long as you're smiling, I'm happy. Stay happy.";

/* ================================================================
   AKHIR KONFIGURASI — Jangan ubah kode di bawah ini
================================================================ */


/* ---- MATRIX RAIN ---- */
(function(){
  const canvas=document.getElementById('matrix-canvas');
  const ctx=canvas.getContext('2d');
  const CHARS='アイウエオカキ01♥♡★AB'.split('');
  const SZ=14;
  let cols,drops;
  function resize(){
    canvas.width=innerWidth;canvas.height=innerHeight;
    cols=Math.floor(canvas.width/SZ);
    drops=Array.from({length:cols},()=>Math.random()*-40);
  }
  addEventListener('resize',resize);resize();
  function draw(){
    ctx.fillStyle='rgba(5,5,16,0.18)';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.font=SZ+'px monospace';
    for(let i=0;i<drops.length;i++){
      const c=CHARS[Math.floor(Math.random()*CHARS.length)];
      ctx.fillStyle=Math.random()>.93?'#FFB3CC':Math.random()>.5?'#FF2D78':'#cc1a5a';
      ctx.fillText(c,i*SZ,drops[i]*SZ);
      if(drops[i]*SZ>canvas.height&&Math.random()>.975)drops[i]=0;
      drops[i]+=0.6;
    }
  }
  const id=setInterval(draw,40);
  window._stopMatrix=()=>clearInterval(id);
})();


/* ---- COUNTDOWN + WORDS (2s per step) ---- */
(function(){
  const countDisp=document.getElementById('countdown-display');
  const countNum=document.getElementById('count-number');
  const wordDisp=document.getElementById('words-display');
  const wordEl=document.getElementById('word-text');
  const WORDS=['HAPPY','BIRTHDAY','TO','NATASYA'];
  let step=0;

  function showCount(n){
    countNum.textContent=n;
    countNum.style.animation='none';void countNum.offsetWidth;
    countNum.style.animation='pulse-in .7s ease';
  }
  showCount(3);
  let cd=3;
  const t=setInterval(()=>{
    cd--;
    if(cd>0){showCount(cd);}
    else{
      clearInterval(t);
      countDisp.classList.add('hidden');
      wordDisp.classList.remove('hidden');
      next();
    }
  },2000);

  function next(){
    if(step>=WORDS.length){setTimeout(transitionToPage2,1500);return;}
    wordEl.textContent=WORDS[step++];
    wordEl.style.animation='none';void wordEl.offsetWidth;
    wordEl.style.animation='word-pop .6s cubic-bezier(.34,1.56,.64,1)';
    setTimeout(next,2000);
  }
})();


/* ---- PAGE TRANSITION ---- */
function transitionToPage2(){
  const p1=document.getElementById('page1');
  const p2=document.getElementById('page2');
  p1.classList.add('fade-out');
  setTimeout(()=>{
    p1.classList.remove('active');p1.classList.add('hidden');
    p2.classList.remove('hidden');p2.classList.add('active');
    window._stopMatrix&&window._stopMatrix();
    initStars();
  },900);
}


/* ---- STARS ---- */
function initStars(){
  const canvas=document.getElementById('stars-canvas');
  const ctx=canvas.getContext('2d');
  function resize(){canvas.width=innerWidth;canvas.height=innerHeight;}
  addEventListener('resize',resize);resize();
  const stars=Array.from({length:180},()=>({
    x:Math.random()*canvas.width,y:Math.random()*canvas.height,
    r:Math.random()*1.8+.3,a:Math.random(),
    da:(Math.random()*.008+.003)*(Math.random()>.5?1:-1),
  }));
  const hearts=Array.from({length:8},()=>({
    x:Math.random()*canvas.width,y:Math.random()*canvas.height+canvas.height,
    s:Math.random()*14+8,vy:-(Math.random()*.5+.3),a:Math.random()*.6+.2,
  }));
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(const s of stars){
      s.a+=s.da;if(s.a>1||s.a<.1)s.da*=-1;
      ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(255,200,220,${s.a.toFixed(2)})`;ctx.fill();
    }
    for(const h of hearts){
      h.y+=h.vy;if(h.y<-20){h.y=canvas.height+20;h.x=Math.random()*canvas.width;}
      ctx.globalAlpha=h.a*.45;ctx.font=h.s+'px serif';
      ctx.fillStyle='#FF2D78';ctx.fillText('♥',h.x,h.y);
    }
    ctx.globalAlpha=1;
  }
  setInterval(draw,40);
}


/* ---- GIFT ---- */
document.getElementById('gift-box').addEventListener('click',function(){
  const gw=document.getElementById('gift-wrapper');
  const bs=document.getElementById('book-scene');
  gw.style.transition='transform .45s ease,opacity .45s ease';
  gw.style.transform='scale(0) rotate(20deg)';
  gw.style.opacity='0';
  setTimeout(()=>{
    gw.classList.add('hidden');
    bs.classList.remove('hidden');
    initBook();
    startGreeting();
    initMusic();
  },480);
});


/* ---- BOOK ENGINE ---- */
const TOTAL_PAGES=7; // 0=cover .. 7=back-cover
let curPage=0;
let flipping=false;

function initBook(){
  buildDots();
  renderStatic();
}

function buildDots(){
  const d=document.getElementById('dots');
  d.innerHTML='';
  for(let i=0;i<=TOTAL_PAGES;i++){
    const dot=document.createElement('div');
    dot.className='dot'+(i===0?' active':'');
    dot.dataset.i=i;
    d.appendChild(dot);
  }
}
function updateDots(){
  document.querySelectorAll('.dot').forEach(d=>{
    d.classList.toggle('active',parseInt(d.dataset.i)===curPage);
  });
}

function buildPageHTML(idx){
  if(idx===0){
    return `<div class="page-face face-front is-cover-front" style="border-radius:4px 12px 12px 4px">
      <div class="cover-emoji">🎂</div>
      <div class="cover-title">Happy Birthday<br/>Nata ✨</div>
      <div class="cover-sub">Buka Kado Kecilnya Ya Hehehe 🎀</div>
      <div class="cover-deco">🌸💕🌸</div>
    </div>`;
  }
  if(idx===TOTAL_PAGES){
    return `<div class="page-face face-front is-back-cover" style="border-radius:4px 12px 12px 4px">
      <div class="back-quote">"Happy Birthday ya nat,<br/>Semoga di usia 20 tahun ini<br/>kamu selalu diberi kebahagiaan,<br/>kesehatan, dan semua impianmu bisa tercapai.<br/>Stay happy."</div>
      <div class="back-heart">♥</div>
    </div>`;
  }
  const photoIdx=idx-1;
  const src=PHOTOS[photoIdx]||'';
  const pageNum=idx;
  return `<div class="page-face face-front is-photo-page" style="border-radius:4px 12px 12px 4px">
    <div class="photo-frame">
      ${
        src
          ? `<img src="${src}" alt="Foto ${pageNum}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />`
          : ""
      }
      <div class="photo-placeholder-inner" style="${src ? "display:none" : "display:flex"}">
        🌸<br/>Foto ${pageNum}
      </div>
    </div>
    <div class="page-num-inner"></div>
  </div>`;
}

function buildBackHTML(idx){
  return `<div class="page-face face-back is-cover-back" style="border-radius:12px 4px 4px 12px">
    <div style="font-size:24px;margin-bottom:8px">💕</div>
    <div style="font-size:12px;color:rgba(255,200,220,.6);font-style:italic;text-align:center;padding:0 14px;">
      ${idx===0?'Selamat Ulang Tahun, Nata!':idx===TOTAL_PAGES?'♥':'Halaman '+(idx)}
    </div>
  </div>`;
}

function renderStatic(){
  document.getElementById('current-page-front').innerHTML=buildPageHTML(curPage);
  document.getElementById('current-page-back').innerHTML=buildBackHTML(curPage);
  document.getElementById('page-right-static').innerHTML='';

  const cp=document.getElementById('current-page');
  cp.style.transition='none';
  cp.style.transform='rotateY(0deg)';
  cp.classList.remove('flipping','flipping-back');

 document.getElementById("page-num-label").textContent = "";

  document.getElementById('btn-prev').disabled=(curPage===0);
  document.getElementById('btn-next').disabled=(curPage===TOTAL_PAGES);
  updateDots();
}

function flipForward(){
  if(flipping||curPage>=TOTAL_PAGES)return;
  flipping=true;
  const cp=document.getElementById('current-page');
  const front=document.getElementById('current-page-front');
  const back=document.getElementById('current-page-back');
  front.innerHTML=buildPageHTML(curPage);
  back.innerHTML=buildPageHTML(curPage+1);
  const bf=back.querySelector('.page-face');
  if(bf)bf.style.borderRadius='12px 4px 4px 12px';
  document.getElementById('page-right-static').innerHTML='';
  void cp.offsetWidth;
  cp.style.transition=`transform var(--flip-dur) cubic-bezier(.645,.045,.355,1)`;
  cp.classList.add('flipping');
  setTimeout(()=>{curPage++;renderStatic();flipping=false;},700);
}

function flipBackward(){
  if(flipping||curPage<=0)return;
  flipping=true;
  const cp=document.getElementById('current-page');
  const front=document.getElementById('current-page-front');
  const back=document.getElementById('current-page-back');
  front.innerHTML=buildPageHTML(curPage);
  const ff=front.querySelector('.page-face');
  if(ff)ff.style.borderRadius='12px 4px 4px 12px';
  back.innerHTML=buildPageHTML(curPage-1);
  const bf=back.querySelector('.page-face');
  if(bf)bf.style.borderRadius='4px 12px 12px 4px';
  cp.style.transition='none';
  cp.style.transform='rotateY(-180deg)';
  cp.style.transformOrigin='left center';
  void cp.offsetWidth;
  cp.style.transition=`transform var(--flip-dur) cubic-bezier(.645,.045,.355,1)`;
  cp.style.transform='rotateY(0deg)';
  setTimeout(()=>{
    curPage--;
    cp.style.transformOrigin='left center';
    renderStatic();flipping=false;
  },700);
}

document.getElementById('btn-next').addEventListener('click',flipForward);
document.getElementById('btn-prev').addEventListener('click',flipBackward);
document.getElementById('current-page').addEventListener('click',function(e){
  if(e.target.closest('.nav-btn'))return;
  if(!flipping)flipForward();
});


/* ---- GREETING TYPEWRITER ---- */
function startGreeting(){
  const el=document.getElementById('greeting-text');
  let i=0;
  function type(){if(i<=GREETING_TEXT.length){el.textContent=GREETING_TEXT.slice(0,i++);setTimeout(type,38);}}
  type();
}


/* ---- MUSIC ---- */
const audio=new Audio();
let audioReady=false;
audio.volume=0.7;

function initMusic(){
  if(!MUSIC_SRC){
    document.getElementById('music-player').style.display='none';
    return;
  }
  audio.src=MUSIC_SRC;
  audio.load();
  audioReady=true;

  // Extract filename for label
  const name=MUSIC_SRC.split('/').pop();
  document.getElementById('music-label').textContent='🎵 '+name;

  audio.addEventListener('timeupdate',()=>{
    if(audio.duration){
      document.getElementById('music-seek').value=(audio.currentTime/audio.duration)*100;
    }
    const m=Math.floor(audio.currentTime/60);
    const s=Math.floor(audio.currentTime%60).toString().padStart(2,'0');
    document.getElementById('music-time').textContent=m+':'+s;
  });
  audio.addEventListener('ended',()=>{
    document.getElementById('btn-play').textContent='▶';
  });

  if(MUSIC_AUTOPLAY){
    // Autoplay may be blocked by browser; try silently
    audio.play().then(()=>{
      document.getElementById('btn-play').textContent='⏸';
    }).catch(()=>{
      // Browser blocked autoplay — user will click play
    });
  }
}

function togglePlay(){
  if(!audioReady)return;
  const btn=document.getElementById('btn-play');
  if(audio.paused){audio.play();btn.textContent='⏸';}
  else{audio.pause();btn.textContent='▶';}
}
function seekAudio(v){if(audio.duration)audio.currentTime=(v/100)*audio.duration;}
function setVol(v){audio.volume=v/100;}
