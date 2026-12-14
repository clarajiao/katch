// Playback follows real media events. Explicit selection replaces any automatic
// queue; pause/resume keeps it, and stale play promises cannot reclaim control.
export function createPreviewPlayer(audio,onChange=()=>{}) {
 let song=null,status='idle',request=0,wantsPlayback=false,continuation=null;
 const snapshot=()=>({song,status});
 const emit=()=>onChange(snapshot());
 const set=value=>{status=value;emit();};
 const playable=items=>[...new Map((items||[]).filter(s=>s?.preview).map(s=>[s.id,s])).values()];
 function clearQueue(){continuation=null;}
 function advance(allowRefill){
  const run=continuation,own=request;
  if(!run)return;
  let next=run.songs.slice(run.songs.findIndex(s=>s.id===song?.id)+1).find(s=>!run.failed.has(s.id));
  if(!next&&allowRefill&&run.nextBatch){
   const batch=playable(run.nextBatch()).filter(s=>s.id!==song?.id&&!run.failed.has(s.id));
   if(run!==continuation||own!==request)return;
   run.songs=batch;next=batch[0];
  }
  if(!next){clearQueue();return;}
  run.onAdvance?.(next);
  if(run===continuation&&own===request)start(next,true);
 }
 function fail(){
  const own=request;continuation?.failed.add(song?.id);set('error');
  if(own===request&&wantsPlayback)advance(false);
 }
 async function play(){
  if(!song?.preview){set('unavailable');return;}
  const own=++request;wantsPlayback=true;
  if(status==='ended'||audio.ended)audio.currentTime=0;
  set('loading');
  try{await audio.play();if(own===request&&!audio.paused)set('playing');}
  catch(error){
   if(own!==request)return;
   if(error.name==='NotAllowedError'||error.name==='AbortError'){
    wantsPlayback=false;set(error.name==='NotAllowedError'?'blocked':'paused');
   }else fail();
  }
 }
 function pause(){wantsPlayback=false;++request;audio.pause();if(song?.preview)set('paused');}
 function start(next,shouldPlay){
  wantsPlayback=false;++request;audio.pause();song=next;audio.currentTime=0;
  if(song?.preview)audio.src=song.preview;else audio.removeAttribute?.('src');
  audio.load();set(song?.preview?'ready':'unavailable');
  if(shouldPlay)return play();
 }
 function select(next,{play:shouldPlay=false,queue=null,nextBatch=null,onAdvance=null}={}){
  continuation=queue?{songs:playable(queue),nextBatch,onAdvance,failed:new Set()}:null;
  return start(next,shouldPlay);
 }
 audio.addEventListener('playing',()=>{if(wantsPlayback&&song?.preview&&!audio.paused)set('playing');});
 audio.addEventListener('pause',()=>{if(audio.paused&&status==='playing')set('paused');});
 audio.addEventListener('waiting',()=>{if(!audio.paused&&status==='playing')set('loading');});
 audio.addEventListener('ended',()=>{
  if(!wantsPlayback||audio.ended===false||!['playing','loading','paused'].includes(status))return;
  const own=request;set('ended');if(own===request&&wantsPlayback)advance(true);
 });
 audio.addEventListener('error',()=>{if(song?.preview&&audio.error!==null)fail();});
 return {select,play,pause,snapshot,clearQueue};
}
