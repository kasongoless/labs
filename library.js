function teachingSections(slides){
 const names=['Fact','Analogy','Explanation','Worked example','Prediction','Takeaway'];
 return Object.fromEntries(slides.map(([,heading,copy],i)=>[names[i],(i<3?'':heading+' ')+copy.replace('~',' ')]));
}
// Research library, daily edition and local, source-linked passage search.
const fields={
 ai:['AI','Artificial intelligence','#9cbcff','attention'],
 care:['Care','Clinical care','#ff9975','ward'],
 markets:['Markets','Quantitative finance','#c2f57c','risk'],
 learning:['Learning','Learning science','#d5aeff','memory'],
 climate:['Climate','Climate science','#68e4ce','climate']
};
let guides=[], editions=[], shelf='ai', ready=false;
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const words=s=>s.toLowerCase().match(/[\p{L}0-9]+/gu)||[];
function art(domain,i=0){
 const n=fields[domain][3];
 if(['attention','ward','risk'].includes(n))return plate(n);
 const line=n==='memory'
 ?series(20,j=>`<rect x="${16+10*j}" y="${-96+10*j}" width="${460-20*j}" height="${460-20*j}" rx="${18+j*3}" transform="rotate(${j*3-12} 245 135)" stroke-width="5"/>`)
 :series(47,j=>`<path d="M-15 ${j*9-60} Q110 ${j*9+90} 246 ${j*7-58} T530 ${j*10-60}" stroke-width="${2+Math.sin(j*.17)*1.4}"/>`);
 return `<svg class="plate" viewBox="0 0 500 280" aria-hidden="true" fill="none" stroke="#0c1011" preserveAspectRatio="xMidYMid slice">${line}</svg>`
}
function shelves(){
 $('#shelves').innerHTML=Object.entries(fields).map(([id,[label,name,color]])=>`<button data-shelf="${id}" aria-label="${name}" aria-pressed="${id===shelf}" style="--accent:${color}"><span>${art(id)}</span>${label} <small>06</small></button>`).join('')+
 '<button data-shelf="all" style="--accent:var(--acid)" aria-pressed="'+(shelf==='all')+'">All 30</button>';
}
function showList(){
 const find=words($('#find').value),list=guides.filter(p=>(shelf==='all'||shelf===p.domain)&&find.every(w=>[...Object.values(p),...lessons[p.id].slides.flat()].join(' ').toLowerCase().includes(w))).sort((a,b)=>a.year-b.year);
 all('[data-shelf]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.shelf===shelf));
 $('#results').innerHTML=`<span class="micro">${shelf==='all'?'All fields':fields[shelf][1]} &nbsp; / &nbsp; ${list.length} ${list.length===1?'guide':'guides'}</span><span>Oldest first &nbsp; ↓</span>`;
 $('#covers').hidden=true;
 let rack=$('#rack');
 if(!rack){rack=document.createElement('div');rack.id='rack';$('#results').after(rack)}
 rack.innerHTML=list.map(p=>`<div class="entry" style="--accent:${fields[p.domain][2]}">
 <a href="#paper/${p.id}" class="book"><span class="volume">${p.year}<small>${fields[p.domain][0]}</small></span>
 <div><h3>${p.headline}</h3><p>${p.by} · ${p.term}</p></div><span class="go">↗</span></a>
 <a class="original" target="_blank" rel="noopener" href="${p.url}">Original paper ↗</a></div>`).join('')||'<p class="empty">No guide matched. Try a shorter phrase or <button id="clear">show every paper</button>.</p>';
 if($('#clear'))$('#clear').onclick=()=>{shelf='all';$('#find').value='';showList()};
}
function chart(p){
 if(!p.chart)return '';
 const [label,...items]=p.chart, max=Math.max(...items.filter((_,i)=>i%2));
 return `<figure class="bars"><figcaption>${label}</figcaption>${series(items.length/2,i=>`<div><span>${items[i*2]}</span><b style="width:${items[i*2+1]/max*100}%"></b><strong>${items[i*2+1]}</strong></div>`)}<small>Reported values · bars start at zero</small></figure>`
}
function cite(p){
 const pdf=p.url.includes('arxiv.org/abs/')?p.url.replace('/abs/','/pdf/'):'';
 return `<div class="source"><div class="micro">Original research · ${p.year}</div>
 <a class="citation" target="_blank" rel="noopener" href="${p.url}">${p.title} ↗</a><p>${p.by} · ${p.venue}</p>
 <a class="sourceLink" href="${p.url}" target="_blank" rel="noopener">Read original paper ↗</a>
 ${pdf?`<a class="sourceLink" href="${pdf}" target="_blank" rel="noopener">PDF ↗</a>`:''}
 ${p.correction?`<a class="sourceLink" href="${p.correction}" target="_blank" rel="noopener">Correction ↗</a>`:''}</div>`
}
function question(q){
 const first=Math.random()>.5?1:2;
 return `<div class="challenge"><h3>${escapeText(q[0])}</h3>${[first,3-first].map(i=>`<button type="button" data-choice="${i}">${escapeText(q[i])}</button>`).join('')}<p aria-live="polite"></p></div>`
}
function bindQuiz(q){
 all('[data-choice]').forEach(b=>b.onclick=()=>{
  all('[data-choice]').forEach(btn=>btn.setAttribute('aria-pressed',b===btn));
  $('.challenge p').textContent=(b.dataset.choice==='1'?'Correct. ':'Try again. ')+q[3]})
}
const queryBox=()=>`<section class="ask"><h3>Query the library</h3>
 <p>Search the 30 guides and recent paper records. Answers come from matching passages. Your question stays on this device.</p>
 <form id="ask"><input type="search" aria-label="Ask the library" required placeholder="What did the study find?"><button>Search ↗</button></form>
 <div class="suggest">`+
 ['What did they find?','How was it tested?','What are the limits?'].map(t=>`<button>${t}</button>`).join('')+'</div><div id="answers" aria-live="polite"></div></section>';
function bindQuery(p){
 const f=$('#ask'),out=$('#answers');
 $('.suggest').onclick=e=>{if(e.target.tagName==='BUTTON'){f.querySelector('input').value=e.target.textContent;f.requestSubmit()}};
 f.onsubmit=e=>{
  e.preventDefault();
  const q=f.querySelector('input').value.trim().toLowerCase();
  const intent=/limit|weakness|caution/.test(q)?'limit':/how was|method|tested|sample size/.test(q)?'method':/find|result|outcome/.test(q)?'result':/use case|apply|example/.test(q)?'case':'';
  const skip='what is are be the how i we and or of in an for with a they their did does do it this about was were study research paper results findings find method tested limits explain'.split(' ');
  const keys=words(q).filter(w=>!skip.includes(w));
  const hits=[];
  guides.forEach(g=>{
   const match=t=>keys.filter(k=>words(t).some(w=>w===k||(k.length>4&&w.startsWith(k.slice(0,-1))))).length;
   const meta=match([g.title,g.term,g.headline,g.by,g.year,fields[g.domain][1]].join(' '));
   const sections={brief:g.brief,result:g.result,method:g.method,why:g.why,limit:g.limit,case:g.case};
   Object.assign(sections,teachingSections(lessons[g.id].slides));
   const parts=Object.keys(sections).map(field=>{
    let score=match(sections[field])*3+meta*2;
    if(!keys.length&&intent&&p===g)score=1;
    return {score:score?score+(intent===field?4:0)+(p===g?1:0):0,text:sections[field],field}
   }).sort((a,b)=>b.score-a.score);
   if(parts[0].score)hits.push({...parts[0],title:g.headline,href:'#paper/'+g.id,url:g.url})
  });
  editions.forEach(ed=>ed.papers.forEach(row=>{
   const story=row.story;
   const sections=story?{brief:row.teach,method:story.method,result:story.result,limit:story.limit,case:row.apply,technical:story.explain,...teachingSections(story.slides)}:{daily:row.quote||row.teach};
   const meta=keys.filter(k=>(row.title+' '+row.term).toLowerCase().includes(k)).length;
   const best=Object.entries(sections).map(([field,t])=>{
    const matches=keys.filter(k=>t.toLowerCase().includes(k)).length;
    const score=matches*3+meta*2+((matches||meta||(!keys.length&&p===row))&&field===intent?5:0);
    return {field,score:score+(score&&p===row?2:0),text:t}
   }).sort((a,b)=>b.score-a.score)[0];
   if(best.score)hits.push({...best,title:row.title,href:'#daily/'+ed.date+'/'+row.domain,url:'https://doi.org/'+row.doi})
  }));
  out.innerHTML=hits.sort((a,b)=>b.score-a.score).slice(0,3).map(h=>`<div class="hit"><div class="micro">${h.field}</div><a href="${h.href}">${escapeText(h.title)}</a><p>${escapeText(h.text)}</p><a href="${escapeText(h.url)}" target="_blank" rel="noopener">Source ↗</a></div>`).join('')||'<p>No matching passage. Try one specific term such as “retrieval” or “heatwave”.</p>'
 }
}
function shell(name,color,html,back='#digest'){
 const r=$('#reader');$('#home').hidden=true;r.hidden=false;r.style.setProperty('--accent',color);
 document.title=name+' · Kasongoless Labs';
 r.innerHTML=`<article class="wrap reading"><div class="subnav"><a href="${back}">← Research Digest</a><button id="share">Copy link ↗</button></div>${html}</article>`;
 $('#share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);$('#share').textContent='Copied ✓'}catch{window.prompt('Copy this link',location.href)}};
 window.scrollTo(0,0);
 const h=r.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true})
}
function article(p){
 const [,name,color,paired]=fields[p.domain],group=guides.filter(g=>g.domain===p.domain),i=group.indexOf(p),next=group[(i+1)%group.length];
 const lab=issues.find(d=>d.id===paired);
 shell(p.headline,color,`<div class="story-title">${tag(name+' / '+num(i)+' of 06')}<h1>${p.headline}</h1></div>
 ${teaching(p)}
 ${cite(p)}
 <div class="study"><aside><span class="micro">Study notes</span><strong>${p.number}</strong><p>${p.caption}</p>
 <button class="jump" data-jump=".practice">Jump to the case ↓</button><button class="jump" data-jump=".ask">Ask a question ↓</button></aside>
 <div class="copy"><h2>${p.term}</h2><p>${p.brief}</p><p>${p.why}</p><h3>How they did it</h3><p>${p.method}</p><h3>What they found</h3><p>${p.result}</p>
 ${chart(p)}<h3>Where the evidence stops</h3><p>${p.limit}</p></div></div>
 <div class="study practice"><aside><span class="micro">02 / Apply</span><p>Illustrative exercise</p></aside><div class="copy"><h2>Try the idea.</h2><p>${p.case}</p>
 ${lab?`<a href="#experiments/${lab.id}" class="sourceLink">Related experiment · ${lab.lab} ↗</a>`:''}</div></div>
 <div class="study"><aside><span class="micro">03 / Query</span><p>Check your reasoning</p></aside><div class="copy">${question(p.quiz)}${queryBox()}</div></div>
 <div class="end"><a href="#digest">All papers ↗</a><a href="#paper/${next.id}">Next in ${name} →<br><b>${next.headline}</b></a></div>`);
 bindLesson();bindQuiz(p.quiz);bindQuery(p);
 all('[data-jump]').forEach(b=>b.onclick=()=>$(b.dataset.jump).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}))
}
function evidenceQuiz(row){
 // Retrieval practice uses an exact excerpt. Distractors are never presented as study results.
 const tokens=row.quote.match(/\b\d+(?:[.,]\d+)*%?|[a-zA-Z]{6,}/g)||[];
 const answer=tokens.find(t=>/\d/.test(t))||tokens.sort((a,b)=>b.length-a.length)[0];
 if(!answer)return '';
 const blank=escapeText(row.quote.replace(answer,'_____'));
 return `<form id="recall"><h3>Recall the evidence</h3><p>Without looking back, fill in one missing detail from the abstract.</p>
 <blockquote>“${blank}”</blockquote><input aria-label="Missing detail" placeholder="Missing word or number" autocomplete="off">
 <button>Check answer ↗</button><p role="status"></p></form>`
}
function daily(date,domain){
 const ed=editions.find(e=>e.date===date)||editions[0];
 if(!ed){
  const p=guides[Math.floor((Date.now()+10800000)/86400000)%guides.length];
  shell('Daily lesson',fields[p.domain][2],`<div class="lead"><div>${tag('From the library')}<h1>Daily lesson</h1><p>New paper records are unavailable. Explore a featured guide from the collection.</p><a class="sourceLink" href="#paper/${p.id}">${p.headline} ↗</a></div><div class="print">${art(p.domain)}</div></div>`);return
 }
 const row=ed.papers.find(r=>r.domain===domain)||ed.papers[0],d=row.domain;
 const partner=guides.find(g=>g.id===ed.partner&&g.domain===d)||guides.filter(g=>g.domain===d)[Number(ed.date.slice(-2))%6];
 const topic=escapeText(row.title),story=row.story;
 const version=story?`<div class="study"><aside><span class="micro">Study notes</span>
 <p>${escapeText(story.basis)} · ${story.editorial?'Editorial lesson':story.review?.final?.reviewer==='ChatGPT'?'Qwen draft · Gemma check · ChatGPT editorial review':story.review?.editor?'Qwen draft · Gemma review · '+escapeText(story.review.passes)+' '+(story.review.passes===1?'pass':'passes'):'AI-written · automated checks'}</p>
 <p>Check the source for details and qualifications.</p>
 ${/^PMC\d+$/.test(row.pmc)?`<a class="sourceLink" target="_blank" rel="noopener" href="https://europepmc.org/articles/${row.pmc}">Full article ↗</a>`:''}</aside>
 <div class="copy"><h2>${escapeText(row.term)}</h2><p>${escapeText(story.why)}</p>
 <h3>How they did it</h3><p>${escapeText(story.method)}</p>
 <h3>What they found</h3><p>${escapeText(story.result)}</p>
 <h3>Where the evidence stops</h3><p>${escapeText(story.limit)}</p>
 <div class="example inside"><div class="micro">Under the hood · ${escapeText(story.kind)}</div>
 <pre>${escapeText(story.demo)}</pre><p>${escapeText(story.explain)}</p></div>
 </div></div><div class="study practice"><aside><span class="micro">02 / Apply</span><p>Practice scenario</p></aside>
 <div class="copy"><h2>Try the idea.</h2><p>${escapeText(row.apply)}</p></div></div>`:'';

 shell(story?.headline||'Daily lesson',fields[d][2],`<div class="datebar">${tag('Daily lesson / '+fields[d][1])}<label>Edition <select id="dates">${editions.map(entry=>`<option ${ed.date===entry.date?'selected':''}>${entry.date}</option>`).join('')}</select></label></div>
 <div class="daylinks">${ed.papers.map(item=>`<a href="#daily/${ed.date}/${item.domain}" aria-current="${item===row?'page':'false'}">${fields[item.domain][0]}</a>`).join('')}</div>
 <div class="story-title"><h1>${escapeText(story?.headline||row.term)}</h1></div>
 ${teaching(row,true)}
 <div class="source"><div class="micro">New discovery · ${escapeText(row.source)} · ${row.date}</div>
 <a class="citation" href="https://doi.org/${escapeText(row.doi)}" target="_blank" rel="noopener">${topic} ↗</a><p>${escapeText(row.authors)} · ${escapeText(row.journal)}</p></div>
 ${version||`<div class="study"><aside><span class="micro">Study notes</span><p>Automatic reading prompt based on the title and abstract. Check the original for context.</p></aside>
 <div class="copy"><h2>Read the claim.</h2><p>${escapeText(row.teach)}</p>
 ${row.quote?`<div class="example"><h3 class="micro">From the abstract</h3><p>“${escapeText(row.quote)}”</p></div>`:'<p>Open the original paper and select one sentence from its results.</p>'}
 <p>Look for the measurement behind the authors’ claim. Who or what was included, and what was left out?</p>
 <h3>Connect it to ${partner.term.toLowerCase()}</h3><p>${partner.brief}</p><a class="sourceLink" href="#paper/${partner.id}">Explore the guide ↗</a></div></div>
 <div class="study practice"><aside><span class="micro">02 / Apply</span></aside><div class="copy"><h2>Make the connection.</h2><p>${escapeText(row.apply)}</p>
 <p>Compare your answer with the example below. Which part of the reasoning carries over to today’s paper, and which depends on the setting?</p>
 <div class="example"><h3 class="micro">Practice case · ${partner.year}</h3><p>${partner.case}</p></div></div></div>`}
 <div class="study"><aside><span class="micro">03 / Query</span></aside><div class="copy">${evidenceQuiz(row)}${question(row.quiz)}${queryBox()}</div></div>`);
 $('#dates').onchange=e=>location.hash='daily/'+e.target.value+'/'+d;
 bindLesson();bindQuiz(row.quiz);bindQuery(story?row:partner);
 const form=document.getElementById('recall');
 if(form&&row.quote){
  form.onsubmit=event=>{
   event.preventDefault();
   const tokens=row.quote.match(/\b\d+(?:[.,]\d+)*%?|[a-zA-Z]{6,}/g)||[];
   const answer=tokens.find(t=>/\d/.test(t))||tokens.sort((a,b)=>b.length-a.length)[0];
   const tidy=s=>s.trim().toLowerCase().replaceAll(',','');
   form.querySelector('[role=status]').textContent=(tidy(form.querySelector('input').value)===tidy(answer)?'Correct. ':'The missing detail is “'+answer+'”. ')+row.quote;
  }
 }
 if(!story)all('.suggest button').forEach((b,i)=>b.textContent=[row.term,partner.term,fields[d][1]][i])
}
function route(initial=false){
 if(!ready)return;
 closeLesson();
 if(!guides.length){classic(initial);return}
 const [area,key,domain]=location.hash.slice(1).split('/');
 if(area==='daily')return daily(key,domain);
 if(area==='paper'){
  const p=guides.find(g=>g.id===key);
  if(p){shelf=p.domain;$('#find').value='';showList();return article(p)}
 }
 classic(initial)
}
function readable(s){
 return !s||(Array.isArray(s.slides)&&s.slides.length===6&&s.slides.every(v=>Array.isArray(v)&&v.length===3&&v.every(t=>typeof t==='string'))&&s.slides[4][2].includes('~')&&
 'headline why method result limit kind demo explain icon basis'.split(' ').every(k=>typeof s[k]==='string'))
}
function valid(ed){
 return Array.isArray(ed)&&ed.every(e=>/^\d{4}-\d\d-\d\d$/.test(e.date)&&Array.isArray(e.papers)&&e.papers.length>0&&e.papers.length<=5&&e.papers.every(p=>readable(p.story)&&Object.hasOwn(fields,p.domain)&&/^10\.\d{4,9}\/[-a-z0-9._()/+:]+$/i.test(p.doi)&&/^\d{4}-\d\d-\d\d$/.test(p.date)&&Array.isArray(p.quiz)&&p.quiz.length===4&&['title','authors','journal','source','quote','term','teach','apply'].every(k=>typeof p[k]==='string')))
}
async function startLibrary(){
 $('#results').textContent='Loading research guides…';
 $('#covers').hidden=true;
 try{
  guides=await fetch('catalog.json').then(res=>res.json());
  shelves();showList();
  $('#shelves').onclick=e=>{const b=e.target.closest('[data-shelf]');if(b){shelf=b.dataset.shelf;$('#find').value='';showList()}};
  $('#find').oninput=()=>{shelf='all';showList()};
 }catch{
  $('#results').textContent='Could not load all guides. Reload to retry. The original three stories are available below.';
  $('#covers').hidden=false;ready=true;classic(true);return
 }
 const update=arr=>{
  if(!valid(arr)||!arr.length||editions[0]?.date>arr[0].date||(editions[0]?.date===arr[0].date&&editions[0].papers.length>=arr[0].papers.length))return;
  for(const issue of arr){
   for(const paper of issue.papers){
    if(!paper.story&&Object.hasOwn(launchStories,paper.doi))Object.assign(paper,launchStories[paper.doi]);
    if(issue.date==='2026-12-29'&&paper.story&&Object.hasOwn(revisedScenes,paper.doi))paper.story.slides=revisedScenes[paper.doi];
   }
  }
  editions=arr;
  $('#today').textContent='Daily lesson · '+arr[0].date+' ↗';
  if(ready&&location.hash.startsWith('#daily'))route(true)
 };
 ready=true;
 route(true);
 // Actions pushes do not trigger branch-based Pages builds. Retrieve the data commit directly.
 for(const url of ['daily.json','https://raw.githubusercontent.com/kasongoless/labs/main/daily.json']){
  fetch(url,{cache:'no-cache',referrerPolicy:'no-referrer'}).then(r=>r.json()).then(update).catch(()=>{})
 }
}
