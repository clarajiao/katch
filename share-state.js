import {SITE_URL} from './site-config.js';
import {makePresetPoints,SHAPE_PRESETS} from './engine.js';
import {palettes} from './discovery.js';

const meanings=new Set([...Object.keys(SHAPE_PRESETS),'tree','christmas-tree','ocean','sun','moon','rain','rounded','angular','freehand','auto']);
export function defaultDrawing(song){
 const tags=song.tags||[];
 const kind=tags.some(t=>['nature','summer','travel'].includes(t))?'mountain':song.energy<=54?'circle':song.energy>=85?'star':tags.includes('crush')?'heart':'flower';
 return {kind,palette:kind==='mountain'?'cyan':kind==='circle'?'purple':kind==='star'?'red':'pink',meaning:kind,closed:true,handdrawn:false,suggested:true,points:makePresetPoints(kind)};
}
export function cleanNote(value){return Array.from(typeof value==='string'?value:'').filter(c=>{const n=c.codePointAt(0);return n===9||n===10||n===13||(n>=32&&n<=0x10ffff&&!(n>=0xd800&&n<=0xdfff)&&n!==0xfffe&&n!==0xffff);}).slice(0,120).join('');}
export function normalizeShare(input,known){
 if(!input||typeof input!=='object'||(input.v!==undefined&&input.v!==1)||!known.has(input.songId))return null;
 const d=input.drawing||defaultDrawing(known.get(input.songId));
 if(!d||!palettes.some(p=>p.id===d.palette)||!Array.isArray(d.points)||d.points.length<2||d.points.length>20000)return null;
 if(d.points.some(p=>!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<0||p.x>500||p.y<0||p.y>430))return null;
 const count=Math.min(d.points.length,240),points=Array.from({length:count},(_,i)=>d.points[Math.round(i*(d.points.length-1)/(count-1))]).map(p=>({x:Math.round(p.x*10)/10,y:Math.round(p.y*10)/10}));
 return {v:1,songId:input.songId,style:input.style==='archive'?'archive':'poster',lang:['zh','ko'].includes(input.lang)?input.lang:'en',note:cleanNote(input.note),drawing:{kind:Object.hasOwn(SHAPE_PRESETS,d.kind)?d.kind:'draw',palette:d.palette,meaning:meanings.has(d.meaning)?d.meaning:'freehand',closed:d.closed!==false,handdrawn:!!d.handdrawn,suggested:!!d.suggested,points}};
}
export function encodeShare(s){
 const d=s.drawing,payload=[1,s.songId,s.style,s.lang,s.note,[d.kind,d.palette,d.meaning,d.closed?1:0,d.handdrawn?1:0,d.suggested?1:0,d.points.flatMap(p=>[Math.round(p.x*10),Math.round(p.y*10)])]];
 const bytes=new TextEncoder().encode(JSON.stringify(payload));
 return btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
export function decodeShare(value,known){
 try{
  const token=String(value).replace(/^#share=/,'');
  if(token.length>15000||!token.length||!/^[\w-]+$/.test(token))return null;
  const p=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(token.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
  if(!Array.isArray(p)||p.length!==6||p[0]!==1||!Array.isArray(p[5])||p[5].length!==7)return null;
  const d=p[5],coords=d[6];if(!Array.isArray(coords)||coords.length<4||coords.length>480||coords.length%2||coords.some(n=>!Number.isInteger(n)))return null;
  return normalizeShare({v:p[0],songId:p[1],style:p[2],lang:p[3],note:p[4],drawing:{kind:d[0],palette:d[1],meaning:d[2],closed:!!d[3],handdrawn:!!d[4],suggested:!!d[5],points:Array.from({length:coords.length/2},(_,i)=>({x:coords[i*2]/10,y:coords[i*2+1]/10}))}},known);
 }catch{return null;}
}
export function shareURL(snapshot,base=SITE_URL){const url=new URL(base);url.search='';url.hash='share='+encodeShare(snapshot);return url.href;}

// A short, permanent recording link keeps exported-image QR codes easy to scan.
// Full #share= links continue to carry the drawing, color and personal note.
export function songURL(songId){return SITE_URL+'#song='+encodeURIComponent(songId);}
export function decodeSongLink(hash,known){
 try{
  if(typeof hash!=='string'||!hash.startsWith('#song=')||hash.length>506)return null;
  return known.get(decodeURIComponent(hash.slice(6)))||null;
 }catch{return null;}
}
