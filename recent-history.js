import {normalizeShare} from './share-state.js';
export const HISTORY_KEY='on-repeat-recently-played';
export function createRecentHistory({known,storage,now=Date.now}){
 let entries=[],persistent=true,active=null;
 function readLatest(){
  if(!persistent)return;
  try{
   storage??=globalThis.localStorage;const stored=storage.getItem(HISTORY_KEY);let raw;try{raw=JSON.parse(stored||'[]');}catch{raw=[];}
   const seen=new Set();entries=Array.isArray(raw)?raw.filter(e=>e&&known.has(e.songId)&&Number.isFinite(e.playedAt)&&e.playedAt>0&&e.playedAt<=8640000000000000).sort((a,b)=>b.playedAt-a.playedAt).filter(e=>{if(seen.has(e.songId))return false;seen.add(e.songId);return true;}).slice(0,100).map(e=>({songId:e.songId,playedAt:e.playedAt,drawing:normalizeShare({songId:e.songId,drawing:e.drawing},known)?.drawing||normalizeShare({songId:e.songId},known).drawing})):[];
  }catch{persistent=false;}
 }
 readLatest();
 const persist=()=>{try{storage.setItem(HISTORY_KEY,JSON.stringify(entries));}catch{persistent=false;}};
 return {
  get persistent(){return persistent;},
  list(){readLatest();return structuredClone(entries);},
  observe({song,status},drawing){
   if(['ready','paused','ended','idle','error','blocked','unavailable'].includes(status)){active=null;return false;}
   if(status!=='playing'||!song?.preview||!known.has(song.id)||active===song.id)return false;
   readLatest();active=song.id;const snapshot=normalizeShare({songId:song.id,drawing},known);
   entries=[{songId:song.id,playedAt:now(),drawing:snapshot?.drawing||normalizeShare({songId:song.id},known).drawing},...entries.filter(e=>e.songId!==song.id)].slice(0,100);persist();return true;
  },
  clear(){entries=[];persist();}
 };
}
