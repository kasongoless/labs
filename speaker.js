// Keep model inference off the UI thread. Only sentence text and public voice IDs enter this worker.
let model;
self.onmessage=async({data:{id,line,voice,speed}})=>{
 try{
  model??=import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js')
   .then(({KokoroTTS})=>KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'wasm'}));
  const engine=await model;
  self.postMessage({id,ready:true});
  const result=await engine.generate(line,{voice,speed});
  const audio=new Float32Array(result.audio);
  self.postMessage({id,audio,rate:result.sampling_rate},[audio.buffer]);
 }catch(e){
  model=null;self.postMessage({id,error:true})
 }
}
