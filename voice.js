// Narration follows the visible story. No speech or model downloads until requested.
let narratorModel, soundContext, workerVoice, speechRequest=0;
async function renderLine(line,voice,speed,ready){
 if(window.Worker&&!narratorModel){
  try{
   workerVoice??=new Worker('speaker.js',{type:'module'});
   return await new Promise((resolve,reject)=>{
    const id=++speechRequest;
    const cleanup=()=>{workerVoice?.removeEventListener('message',receive);workerVoice?.removeEventListener('error',problem)};
    function problem(){cleanup();reject(new Error('Speech worker unavailable'))}
    function receive({data}){
     if(data.id!==id)return;
     if(data.ready){ready();return}
     cleanup();
     if(data.error)reject(new Error('Voice unavailable'));
     else resolve({audio:data.audio,sampling_rate:data.rate})
    }
    workerVoice.addEventListener('message',receive);
    workerVoice.addEventListener('error',problem);
    workerVoice.postMessage({id,line,voice,speed})
   })
  }catch{
   workerVoice?.terminate();workerVoice=null;
  }
 }
 narratorModel??=import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js')
  .then(({KokoroTTS})=>KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'wasm'}))
  .catch(e=>{narratorModel=null;throw e});
 const engine=await narratorModel;ready();
 return engine.generate(line,{voice,speed})
}
let voiceChoice='', speechRate=1;
const audioBar=()=>`<div class="audio-bar">
 <button class="listen" aria-pressed="false"><span aria-hidden="true">▏▎▍</span> Listen</button>
 <select class="narrator" aria-label="Narration voice"></select>
 <select class="pace" aria-label="Reading speed">${[.8,1,1.15,1.35].map(v=>`<option value="${v}" ${v===speechRate?'selected':''}>${v}×</option>`).join('')}</select>
 <span class="sound-status" role="status"></span></div>`;
function readerVoice(root,stopPlayer,current,advance,expanded){
 const listen=root.querySelector('.listen'),selector=root.querySelector('.narrator'),rate=root.querySelector('.pace'),info=root.querySelector('.sound-status');
 const system=window.speechSynthesis,capable=window.AudioContext&&window.WebAssembly;
 const label=listen.innerHTML;
 let playing=false,number=0,src=null,speech=null,guard=0,voices=[];
 function note(){
  info.textContent=selector.value.startsWith('neural:')?'AI voice · first listen downloads about 100 MB':voices.find(v=>v.name===selector.value)?.localService===false?'Online voice':'';
 }
 function list(){
  const rank=v=>/natural|neural|premium|enhanced/i.test(v.name)?3:/en-KE/i.test(v.lang)?2:v.default?1:0;
  voices=(system?.getVoices()||[]).filter(v=>/^en\b/i.test(v.lang)).sort((a,b)=>rank(b)-rank(a));
  selector.replaceChildren();
  if(system)selector.add(new Option('Device voice','device'));
  if(capable){
   selector.add(new Option('Heart · AI voice','neural:af_heart'));
   selector.add(new Option('George · AI voice','neural:bm_george'));
  }
  for(const v of voices)selector.add(new Option(v.name,v.name));
  if(!selector.length){listen.disabled=true;info.textContent='No voice support here. Use Play or Read all.';return}
  selector.value=Array.from(selector.options).some(o=>o.value===voiceChoice)?voiceChoice:voices[0]?.name||(system?'device':'neural:af_heart');
  if(!playing)note()
 }
 list();system?.addEventListener('voiceschanged',list);
 function stop(){
  ++number;clearTimeout(guard);
  if(speech){speech.onend=speech.onerror=null;system.cancel();speech=null}
  if(src){src.onended=null;src.stop();src=null}
  playing=false;listen.innerHTML=label;listen.setAttribute('aria-pressed','false');root.classList.remove('speaking');
  if(!listen.disabled)note()
 }
 function fail(id){
  if(id!==number)return;
  stop();info.textContent=selector.value.startsWith('neural:')?'AI voice unavailable. Try a device voice.':'No audio returned. Try another voice.';
 }
 function device(line,id){
  return new Promise((resolve,reject)=>{
   speech=new SpeechSynthesisUtterance(line);speech.rate=speechRate;speech.lang='en-GB';
   const v=voices.find(v=>v.name===selector.value);
   if(v){speech.voice=v;speech.lang=v.lang}
   guard=setTimeout(()=>fail(id),45000);
   speech.onend=()=>{clearTimeout(guard);speech=null;resolve()};
   speech.onerror=()=>{speech=null;reject()};
   system.speak(speech)
  })
 }
 async function natural(lines,id,voice){
  soundContext??=new AudioContext();
  await soundContext.resume();
  if(id!==number)return;
  const render=line=>renderLine(line,voice,speechRate,()=>{
   if(id===number&&!src)info.textContent='Preparing speech…'
  }).catch(()=>null);
  info.textContent='Loading AI voice…';
  let queued=render(lines[0]);
  for(let j=0;j<lines.length;j++){
   const wave=await queued;
   if(id!==number)return;
   if(!wave)throw new Error('No speech');
   if(j+1<lines.length)queued=render(lines[j+1]);
   await playWave(wave,j,lines.length);
   if(id!==number)return;
  }
 }
 async function playWave(wave,j,len){
  const buffer=soundContext.createBuffer(1,wave.audio.length,wave.sampling_rate);
  buffer.copyToChannel(wave.audio,0);
  src=soundContext.createBufferSource();src.buffer=buffer;src.connect(soundContext.destination);
  info.textContent='AI narration · '+(j+1)+' / '+len;
  await new Promise(resolve=>{src.onended=()=>{src=null;resolve()};src.start()})
 }
 async function narrate(){
  if(playing){stop();return}
  stopPlayer();
  const id=++number,mode=selector.value;
  listen.textContent='■ Stop';listen.setAttribute('aria-pressed','true');
  playing=true;root.classList.add('speaking');
  try{
   while(id===number){
    const panel=current();
    const parts=[...panel.querySelectorAll('h2,.thread-part>p,.narration>p,details[open] p')];
    const lines=parts.flatMap(el=>el.textContent.replaceAll('→',' then ').split(/(?<=[.!?])\s+(?=[A-Z“])/));
    if(mode.startsWith('neural:'))await natural(lines,id,mode.slice(7));
    else for(const sentence of lines){
     if(id!==number)return;
     await device(sentence,id);
    }
    if(id!==number)return;
    if(expanded()||panel.querySelector('details:not([open])')||!advance()){
     stop();if(panel.querySelector('details:not([open])'))info.textContent='Make a guess, then reveal the answer.';return
    }
   }
  }catch{fail(id)}
 }
 selector.onchange=()=>{voiceChoice=selector.value;stop()};
 rate.onchange=()=>{speechRate=Number(rate.value);stop()};
 listen.onclick=narrate;
 return {stop,close(){stop();system?.removeEventListener('voiceschanged',list)}}
}
