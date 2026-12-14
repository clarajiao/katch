import {normalizeShare} from './share-state.js';

// Backups contain listener data only. They never change Clara's editorial picks.
export function mergeCollectionBackup(text,{known,memories=[],saved=[],years={},recent=[]}){
 if(typeof text!=='string'||text.length>2_000_000)throw new Error('Invalid backup');
 const data=JSON.parse(text);
 if(!data||!['Katch','on repeat','On Repeat'].includes(data.project)||!Array.isArray(data.savedSongIds)||data.savedSongIds.length>50000)throw new Error('Invalid backup');
 const savedSongIds=[...new Set([...saved,...data.savedSongIds].filter(id=>typeof id==='string'&&known.has(id)))];
 const allowedYears=new Set(memories.map(song=>song.id)),nextYears={...years};
 for(const item of Array.isArray(data.memories)?data.memories:[]){
  if(item&&allowedYears.has(item.id)&&!Object.hasOwn(nextYears,item.id)&&(item.lovedYear===null||Number.isInteger(item.lovedYear)&&item.lovedYear>=1900&&item.lovedYear<=new Date().getFullYear()))nextYears[item.id]=item.lovedYear;
 }
 const seen=new Set();
 const recentlyPlayed=[...recent,...(Array.isArray(data.recentlyPlayed)?data.recentlyPlayed:[])].filter(e=>e&&known.has(e.songId)&&Number.isFinite(e.playedAt)&&e.playedAt>0&&e.playedAt<=8640000000000000).sort((a,b)=>b.playedAt-a.playedAt).filter(e=>{if(seen.has(e.songId))return false;seen.add(e.songId);return true;}).slice(0,100).map(e=>({songId:e.songId,playedAt:e.playedAt,drawing:(normalizeShare({songId:e.songId,drawing:e.drawing},known)||normalizeShare({songId:e.songId},known)).drawing}));
 return {savedSongIds,years:nextYears,recentlyPlayed};
}
