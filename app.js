const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const zone=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Nairobi',hour:'2-digit',minute:'2-digit',second:'2-digit'});
function clock(){$('#clock').textContent=zone.format(new Date())}
clock();setInterval(clock,1000);
function menu(open){
 $('#nav').classList.toggle('open',open);
 $('#menu').setAttribute('aria-expanded',open);
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
// Three print plates, generated independently of the moving sculpture.
function plate(id){
 let art;
 if(id==='attention'){
  art=series(48,i=>`<ellipse cx="266" cy="139" rx="${46+i*3.8}" ry="${28+i*1.25}" transform="rotate(${i*3.8-34} 266 139)" stroke-width="${.65+i*.096}"/>`)
 }else if(id==='ward'){
  art=series(51,i=>`<path transform="translate(${i*3.4-82} ${i*5-128})" d="M-100 162 H134 Q159 162 168 146 L197 102 L229 238 L276 31 L307 162 H650" stroke-width="3"/>`)
 }else{
  art=series(57,i=>`<path d="M-50 ${350-6*i} Q${86+4*i} ${-170+11*i} 244 ${115+4*i} T600 ${i*4-42}" stroke-width="${1.5+i*.056}"/>`)
 }
 return `<svg class="plate" viewBox="0 0 500 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="#0c1011">${art}</svg>`
}
const tag=(s)=>`<div class="micro eyebrow"><span class="raster"></span>${s}</div>`;
const num=i=>String(i+1).padStart(2,'0');
$('#covers').innerHTML=issues.map((d,i)=>`<a class="cover" style="--accent:${d.color}" href="#digest/${d.id}">
 <div class="print">${plate(d.id)}<span class="index micro">RD / ${num(i)}</span></div>
 <div class="byline micro">${d.field}<span>${d.years}</span></div>
 <h3>${d.title}</h3><span class="link">Read story <b>↗</b></span></a>`).join('');
$('#list').innerHTML=issues.map((d,i)=>`<a class="row" style="--accent:${d.color}" href="#experiments/${d.id}"><span class="micro">EXP. ${num(i)}</span><h3>${d.lab}</h3><p>${d.prompt}</p><span>↗</span></a>`).join('');
function paper(p,i){
 return `<section class="study">
 <aside><div class="micro">${i?'Frontier':'Foundation'}</div><strong>${p.year}</strong>
 <a href="${p.url}" target="_blank" rel="noopener">${p.name} ↗</a>
 <a class="full" href="#paper/${paperKey(p.year)}">Open the full guide →</a><p>${p.by}</p><p>${p.source}</p>
 ${p.correction?`<a class="correction" href="${p.correction}" target="_blank" rel="noopener">Author correction ↗</a>`:''}</aside>
 <div class="copy">
 <h2>${p.heading}</h2>
 <p>${p.idea}</p><p>${p.result}</p>
 <div class="example"><h3 class="micro">Worked example</h3><p>${p.example}</p></div>
 <h3>Where you could use it</h3><p>${p.use}</p>
 <h3>What to watch for</h3><p>${p.limit}</p></div></section>`
}
function bench(d){
 return `<section class="bench">${tag('Interactive experiment')}
 <div class="bhead"><h2>${d.lab}</h2><button class="reset" id="reset">Reset ↺</button></div>
 <div class="console"><div class="inputs"><p>${d.instructions}</p>${d.controls.map(([name,min,max,val],i)=>`<label for="s${i}">${name}<output for="s${i}" id="v${i}"></output></label>
 <input type="range" min="${min}" max="${max}" value="${val}" step="${d.id==='ward'&&!i?10:1}" id="s${i}">`).join('')}</div>
 <div class="outputs"><div id="chart" aria-hidden="true"></div><div aria-live="polite" id="readout"></div></div></div>
 <p class="note">${d.note}</p></section>`
}
function initBench(d){
 const sliders=all('.inputs input');
 function update(){
  const [a,b]=sliders.map((s,i)=>{
   const value=+s.value,unit=d.controls[i][4],str=unit==='ρ'?(value/100).toFixed(2):value+unit;
   $('#v'+i).textContent=str;s.setAttribute('aria-valuetext',str);return value
  });
  let svg='',out='';
  const label=(x,y,str,anchor='start')=>`<text x="${x}" y="${y}" fill="currentColor" text-anchor="${anchor}" font-size="13" font-family="Mono,monospace">${str}</text>`;
  if(d.id==='attention'){
   const mix=(2*a-100)/100,level=mix*b/100;
   const bar=(n,y)=>`<rect x="68" y="${y-7}" height="13" width="${n*2.45}" fill="var(--accent)"/>`;
   svg=label(0,30,'River')+bar(a,26)+label(365,30,a+'%','end')+label(0,65,'Loan')+bar(100-a,61)+label(365,65,100-a+'%','end')+
    `<path d="M10 125H360 M185 110v30" stroke="#838993"/><circle cx="${185+mix*175}" cy="125" r="8" stroke="currentColor" fill="none"/><circle cx="${185+level*175}" cy="125" r="6" fill="var(--accent)"/>`+label(0,159,'−1')+label(185,159,'0','middle')+label(369,159,'+1','end');
   out=`<strong>${level.toFixed(3)}</strong>Output after gating. The open circle marks the original mix of ${mix.toFixed(2)}. The filled dot shows what gets through.`
  }else if(d.id==='ward'){
   const hits=Math.round(a*.8),falseAlerts=Math.round((1000-a)*b/100),alerts=hits+falseAlerts;
   svg=series(1000,i=>`<circle cx="${5+i%50*7.35}" cy="${6+Math.floor(i/50)*7.35}" r="2.6" fill="${i<hits?'var(--accent)':i<alerts?'#f7f7f7':'#32363b'}"/>`);
   out=`<strong>${(100*hits/alerts).toFixed(1)}% true</strong>Of ${alerts} alerts, ${hits} are true (orange) and ${falseAlerts} are false (white). The detector misses ${a-hits} cases. Each dot represents one person.`
  }else{
   const risk=w=>20*Math.sqrt(Math.max(0,w*w+(1-w)**2+2*w*(1-w)*b/100));
   svg=label(0,18,'20%')+label(0,134,'0%')+label(46,159,'All B')+label(363,159,'All A','end')+
   `<path d="M46 14H362M46 72H362M46 130H362" stroke="#555a62" stroke-dasharray="3 4"/>
    <path d="${series(101,i=>(i?'L':'M')+(46+i*3.16)+' '+(130-risk(i/100)*5.8))}" stroke="var(--accent)" fill="none" stroke-width="3"/>
    <circle cx="${46+a*3.16}" cy="${130-risk(a/100)*5.8}" r="6" fill="white"/>`;
   out=`<strong>${risk(a/100).toFixed(2)}%</strong>Annual volatility with ${a}% in A and ${100-a}% in B. An equal split at this correlation would give ${risk(.5).toFixed(2)}%.`
  }
  $('#chart').innerHTML=`<svg viewBox="0 0 370 170">${svg}</svg>`;
  $('#readout').innerHTML=out
 }
 sliders.forEach(s=>s.oninput=update);
 $('#reset').onclick=()=>{sliders.forEach(s=>s.value=s.defaultValue);update()};
 update()
}
const title=document.title;
function paperKey(year){return {2017:'transformer',2001:'mews',1952:'markowitz',2026:'fragility'}[year]||(location.hash.endsWith('ward')?'concern':'gates')}
function classic(initial=false){
 const [area,key]=location.hash.slice(1).split('/');
 const i=issues.findIndex(d=>d.id===key),reader=$('#reader'),home=$('#home'),story=area==='digest';
 if(i<0||(!story&&area!=='experiments')){
  const back=home.hidden;
  reader.hidden=true;home.hidden=false;reader.innerHTML='';document.title=title;
  const section=['about','digest','experiments'].includes(area)?document.getElementById(area):document.body;
  section.scrollIntoView({behavior:initial||back||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  if(back){section.tabIndex=-1;section.focus({preventScroll:true})}
  return
 }
 const d=issues[i],next=issues[(i+1)%issues.length];
 document.title=(story?d.title:d.lab)+' · Kasongoless Labs';
 home.hidden=true;reader.hidden=false;reader.style.setProperty('--accent',d.color);
 reader.innerHTML=`<article class="wrap"><div class="subnav"><a href="#${area}">← All ${story?'stories':'experiments'}</a><button id="share">Copy link ↗</button></div>
 ${story?`<div class="lead"><div>${tag(d.field+' / '+num(i))}<h1>${d.title}</h1><p>${d.deck}</p></div><div class="print">${plate(d.id)}</div></div>
 <div class="bridge"><div class="micro">Why these papers?</div><p>${d.bridge}</p></div>
 ${d.papers.map(paper).join('')}`:''}
 ${bench(d)}
 <div class="end"><a href="#${story?'experiments':'digest'}/${key}">${story?'Open experiment separately':'Read the research'} ↗</a>
 <a href="#${area}/${next.id}">Next ${story?'story':'experiment'} →<br><b>${story?next.title:next.lab}</b></a></div></article>`;
 initBench(d);
 const copy=$('#share');copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(location.href);copy.textContent='Link copied ✓';setTimeout(()=>copy.textContent='Copy link ↗',1800)}
  catch{window.prompt('Copy this link',location.href)}
 };
 window.scrollTo(0,0);
 const heading=reader.querySelector('h1,h2');heading.tabIndex=-1;heading.focus({preventScroll:true})
}
history.scrollRestoration='manual';
window.addEventListener('hashchange',()=>route());
document.addEventListener('click',event=>{
 const a=event.target.closest('a[href^="#"]');
 if(!a||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 event.preventDefault();if(location.hash!==a.hash)history.pushState(null,'',a.hash);route()
});
startLibrary();
