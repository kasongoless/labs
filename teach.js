// Hand-drawn pictograms on a 100-unit grid. Keep every caption available as text.
const pictograms={
 chat:'M12 15H88V67H54L30 86V67H12ZM29 41h1m19 0h1m19 0h1',
 ticket:'M9 25H91V40A10 10 0 0 0 91 60V75H9V60A10 10 0 0 0 9 40ZM64 27v7m0 13v7m0 13v7M24 43h24M24 57h12',
 receipt:'M20 10l10 6 10-6 10 6 10-6 10 6 10-6v80l-10-6-10 6-10-6-10 6-10-6-10 6ZM34 34h32M34 48h16m16 0h.1M34 65h32',
 book:'M9 20Q31 13 50 27Q69 13 91 20V80Q68 73 50 86Q31 73 9 80ZM50 27V86M21 37l15 3M21 52l15 3M64 40l15-3M64 55l15-3',
 box:'M10 31L50 10 90 31V71L50 92 10 71ZM10 31L50 52 90 31M50 52V92M30 21L70 42V59',
 mixer:'M20 12v38m0 19v19M10 50h20v19H10ZM50 12v15m0 19v42M40 27h20v19H40ZM80 12v50m0 19v7M70 62h20v19H70Z',
 gauge:'M12 71A41 41 0 1 1 88 71ZM50 58L74 30M22 54h4m5-19 3 3m16-11v-5m23 32h5M42 60a8 8 0 1 1 16 0',
 list:'M34 17H17V90H83V17H66M34 10h32v16H34ZM30 45l5 5 9-10m11 5h14M30 68l5 5 9-10m11 5h14',
 shield:'M50 8Q64 20 84 20V45Q84 75 50 92Q16 75 16 45V20Q36 20 50 8ZM32 49l12 12 24-26',
 bell:'M20 61V44A30 30 0 0 1 80 44V61L88 72H12ZM50 9v5M39 81Q50 94 61 81M8 29l5-9M92 29l-5-9',
 timer:'M15 55a35 35 0 1 0 70 0a35 35 0 1 0-70 0M50 20V8M37 8H63M76 29l8-9M50 55l15-17M28 55h1m42 0h1M50 77v1',
 clock:'M10 50a40 40 0 1 0 80 0a40 40 0 1 0-80 0M50 26V50L69 62M50 15v2M15 50h2M83 50h2M50 83v2',
 umbrella:'M9 53A41 39 0 0 1 91 53Q81 41 70 53Q60 41 50 53Q40 41 30 53Q19 41 9 53ZM50 14Q31 30 30 53M50 14Q69 30 70 53M50 53V78A11 11 0 0 0 72 78',
 boat:'M9 62H91L77 80H23ZM49 62V9L17 49H49M61 25L82 49H61ZM10 90q10-6 20 0t20 0t20 0t20 0',
 basket:'M8 39H92L79 81H21ZM26 39L42 15M74 39L58 15M33 52l4 16M50 52v16M67 52l-4 16',
 pie:'M43 13A38 38 0 1 0 81 57H43ZM57 8V43H92A35 35 0 0 0 57 8ZM43 57L17 81',
 coin:'M10 50a40 40 0 1 0 80 0a40 40 0 1 0-80 0M21 50a29 29 0 1 0 58 0a29 29 0 1 0-58 0M50 33v34M40 43l10-10M39 67h22',
 bridge:'M6 75H94M22 86V15M78 86V15M6 43L22 20Q50 103 78 20L94 43M36 49V75M50 62V75M64 49V75',
 pin:'M50 92Q16 56 16 39A34 32 0 0 1 84 39Q84 56 50 92ZM37 39a13 13 0 1 0 26 0a13 13 0 1 0-26 0',
 calendar:'M12 21H88V87H12ZM12 40H88M31 11V30M69 11V30M28 55h1m20 0h1m20 0h1M28 71h1m20 0h1m20 0h1',
 map:'M9 24L35 12 65 24 91 12V76L65 88 35 76 9 88ZM35 12V76M65 24V88M21 47L42 39 58 55 80 45',
 class:'M15 15H86V69H15ZM50 69V87M28 87H72M27 54L44 36 55 47 74 27M62 27H74V39',
 bike:'M6 65a17 17 0 1 0 34 0a17 17 0 1 0-34 0M60 65a17 17 0 1 0 34 0a17 17 0 1 0-34 0M23 65L40 36H66L50 65H23M50 65L35 22H26M77 65L61 18H79',
 swap:'M10 32H87L67 12M87 32L67 52M90 68H13L33 48M13 68L33 88',
 wave:'M10 75L25 48 40 65 61 28 76 41 90 12M10 90H90M75 12H90V27',
 dice:'M22 12H78Q88 12 88 22V78Q88 88 78 88H22Q12 88 12 78V22Q12 12 22 12ZM30 30h1m38 0h1M50 50h1M30 70h1m38 0h1',
 tap:'M9 32H56Q85 32 85 56H64Q64 50 55 50H9ZM38 31V15M23 15H53M74 63Q56 88 74 89Q92 88 74 63Z',
 crowd:'M38 28a12 12 0 1 0 24 0a12 12 0 1 0-24 0M29 81V68a21 21 0 1 1 42 0V81ZM13 33a8 8 0 1 0 16 0a8 8 0 1 0-16 0M71 33a8 8 0 1 0 16 0a8 8 0 1 0-16 0M20 51Q8 51 8 75H17M80 51Q92 51 92 75H83',
 tree:'M50 7L25 39H35L14 70H86L65 39H75ZM50 70V90M33 90H67',
 ledger:'M17 10H83V90H17ZM28 22H72V40H28ZM31 56h1m17 0h1m17 0h1M31 72h1m17 0h1m17 0h1',
 camera:'M9 29H30L37 18H63L70 29H91V82H9ZM31 55a19 19 0 1 0 38 0a19 19 0 1 0-38 0M78 41h1'
};
const bridges={
 '10.2147/amep.s651847':'The workshop is real this time. Notice the words “self-reported” in the title. A high rating for organisation tells us what people thought of the arrangements. To find out how much they learned, look for a separate measure of skill.',
 '10.1371/journal.pone.0363323':'Swap the journey for a forest. A habitat is a place with conditions a species can live in. Here the authors explored two possible climates. Check which conditions they changed and whether the six kinds of pine responded alike.',
 '10.1097/aco.0000000000001729':'A risk score should also mean what it says. If a model gives 100 similar cases a 10% chance of an event, we would expect around ten events. That agreement is called calibration. Look for it when the authors discuss surgical risk.',
 '10.1186/s13584-026-00803-x':'Here the authors looked back at patients’ records. Before comparing those who stayed on a unit with those transferred, ask what made each patient need a particular type of care. That starting difference could also affect later outcomes.',
 '10.3390/biomimetics11100762':'An optimiser searches through possible choices for a good combination. In a portfolio, the choices are amounts to put into different investments. Check whether the authors tested their chosen combinations on market data that had never guided the search.'
};
function poster(icon,i,cue,domain,page){
 const stripes=series(22,j=>`<ellipse cx="260" cy="195" rx="${141+j*7}" ry="${105+j*6}" transform="rotate(${j*4-46} 260 195)"/>`);
 const paths=series(19,j=>`<path d="M-20 ${18*j-15} Q130 ${18*j+175} 250 ${18*j-15} T550 ${18*j-15}"/>`);
 const symbol=`<svg class="lesson-icon" viewBox="0 0 100 100" aria-hidden="true"><path d="${Object.hasOwn(pictograms,icon)?pictograms[icon]:pictograms.book}" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
 const chips=cue.split(' > ');
 const badge=i===2?chips.map((t,j)=>(j?'<i>↓</i>':'')+'<span>'+escapeText(t)+'</span>').join(''):escapeText(cue);
 return `<div class="poster frame-${i}" aria-hidden="true">
 <svg class="etch" viewBox="0 0 520 390" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="1.45"><g>${i%2?paths:stripes}</g></svg>
 <div class="edition-stamp"><b>KL</b><span>${fields[domain][0]}</span></div><span class="folio">${num(page)} / ${num(chapters.length-1)}</span>
 ${i===0||i===5?'<div class="seal">'+symbol+'</div>':i===4?'<b class="mystery">?</b>':''}
 <div class="cue" style="--letters:${Math.max(5,...chips.map(s=>s.length))}">${badge}</div></div>`
}
const chapters=['Fact, analogy and explanation','Worked example','Your turn','What this means','The study'];
function teaching(p,isDaily=false){
 const {slides,icon}=p.story||lessons[isDaily?p.term:p.id]||lessons['Following a claim back to evidence'];
 const last=isDaily?[fields[p.domain][0],p.term,p.story?p.teach:bridges[p.doi]||p.apply]:[String(p.year),p.term,p.brief];
 const frames=[slides[0],...slides.slice(3),last];
 const source=isDaily?'https://doi.org/'+p.doi:p.url;
 const intro=['Fact','Analogy','Explanation'].map((label,j)=>
  `<div class="thread-part"><h2 class="micro">${label}</h2><p>${escapeText(slides[j][2])}</p></div>`).join('');
 return `<section class="lesson" aria-label="Teach" aria-roledescription="carousel" tabindex="0">
 <div class="lesson-bar"><span class="micro"><b>01 / Teach</b> <span>· Illustrated lesson</span></span>
 <a href="${escapeText(source)}" target="_blank" rel="noopener">Original paper ↗</a>
 <button class="transcript" aria-pressed="false">Read all ↓</button></div>
 <div class="tracks">${frames.map((_,i)=>`<button title="${chapters[i]}" aria-label="Step ${i+1}, ${chapters[i]}" data-page="${i}"></button>`).join('')}</div>
 <div class="frames" aria-live="polite">${frames.map(([cue,title,body],i)=>{
 const [explain,reveal]=i===2?body.split('~'):[body];
 return `<div class="story-frame ${i===0?'thread-intro':''}" role="group" aria-label="${i+1} of ${frames.length}" ${i?'hidden':''}>
 ${poster(icon,i?i+2:0,cue,p.domain,i)}
 <div class="narration">${i===0?intro:`<div class="micro">${num(i)} &nbsp; / &nbsp; ${chapters[i]}</div>
 <h2>${escapeText(title)}</h2><p>${escapeText(explain)}</p>
 ${reveal?`<details><summary>Reveal the answer</summary><p>${escapeText(reveal)}</p></details>`:''}`}
 </div></div>`
 }).join('')}</div>
 <div class="transport"><button class="play" aria-pressed="false">▶ Play</button><span class="swipe-note"><span>Swipe</span><span> or use ← →</span></span>
 <button class="previous" aria-label="Previous step">←</button>
 <button class="forward">Next →</button></div>
 ${audioBar()}</section>`
}
let closeLesson=()=>{};
function bindLesson(){
 const root=$('.lesson');
 if(!root)return;
 const pick=s=>root.querySelector(s);
 const frames=all('.story-frame'),tracks=all('[data-page]'),play=pick('.play'),forward=pick('.forward'),prev=pick('.previous'),read=pick('.transcript');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let i=0,timer=0,playing=false,expanded=false,origin=null;
 const reveal=pick('details'),last=frames.length-1;
 const awaitingAnswer=()=>frames[i].contains(reveal)&&!reveal.open;
 const moveTo=el=>el.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});
 const voice=readerVoice(root,stop,()=>frames[i],()=>{if(i===last)return false;show(i+1);return true},()=>expanded);
 function stop(){
  voice.stop();
  clearTimeout(timer);playing=false;play.textContent=play.disabled?'Try it first':i===last?'↻ Replay':'▶ Play';play.setAttribute('aria-pressed','false');
  tracks.forEach(b=>b.classList.remove('running'))
 }
 function run(){
  clearTimeout(timer);
  if(i===last||(awaitingAnswer())){stop();return}
  playing=true;play.textContent='Ⅱ Pause';play.setAttribute('aria-pressed','true');
  const duration=Math.max(6800,frames[i].innerText.trim().split(/\s+/).length*410);
  tracks[i].style.setProperty('--pace',duration+'ms');tracks[i].classList.add('running');
  timer=setTimeout(()=>{if(!root.isConnected){stop();return}show(i+1);run()},duration)
 }
 function show(n){
  i=Math.min(last,Math.max(0,n));
  frames.forEach((f,j)=>{
   f.hidden=!expanded&&i!==j;
   tracks[j].setAttribute('aria-current',j===i?'step':'false');
   tracks[j].classList.toggle('seen',j<i);tracks[j].classList.remove('running')
  });
  prev.disabled=i===0;forward.textContent=['Example →','Try it →','Takeaway →','Study →','Read study ↓'][i];
  play.disabled=awaitingAnswer();
  if(play.disabled)play.textContent='Try it first';
  else if(!playing)play.textContent=i===last?'↻ Replay':'▶ Play';
 }
 function select(n){
  stop();
  if(n>last){moveTo($('.source'));return}
  show(n);
  if(root.getBoundingClientRect().top< -75)moveTo(root)
 }
 tracks.forEach((b,j)=>b.onclick=()=>select(j));
 prev.onclick=()=>select(i-1);forward.onclick=()=>select(i+1);
 play.onclick=()=>{voice.stop();if(playing){stop();return}if(i===last)show(0);if(root.getBoundingClientRect().bottom>innerHeight)moveTo(root);run()};
 read.onclick=()=>{
  stop();expanded=!expanded;root.classList.toggle('expanded',expanded);
  read.textContent=expanded?'Step by step ↑':'Read all ↓';read.setAttribute('aria-pressed',String(expanded));
  show(i);moveTo(root)
 };
 reveal.ontoggle=()=>{if(frames[i].contains(reveal)){stop();show(i)}};
 root.onkeydown=e=>{
  if(e.target.tagName==="SELECT"||expanded||e.altKey||e.metaKey||e.ctrlKey)return;
  if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){
   e.preventDefault();select(e.key==='Home'?0:e.key==='End'?last:i+(e.key==='ArrowRight'?1:-1));
   if(e.target.matches('[data-page]'))tracks[i].focus({preventScroll:true})
  }
 };
 const panel=pick('.frames');
 panel.ontouchstart=e=>{origin=e.touches.length===1?e.touches[0]:null};
 panel.ontouchcancel=()=>origin=null;
 panel.ontouchend=e=>{
  if(!origin||expanded)return;
  const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;origin=null;
  if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.5)select(i+(dx<0?1:-1))
 };
 const pauseIfHidden=()=>{if(document.hidden)stop()};
 const watch=new IntersectionObserver(entries=>{if(!entries[0].isIntersecting&&(playing||root.classList.contains('speaking')))stop()});
 watch.observe(root);document.addEventListener('visibilitychange',pauseIfHidden);
 closeLesson=()=>{stop();voice.close();watch.disconnect();document.removeEventListener('visibilitychange',pauseIfHidden);closeLesson=()=>{}};
 show(0)
}
