import {SITE_LABEL} from './site-config.js';
import {palettes} from './discovery.js';
import {smoothPath,MOODS} from './engine.js';
import {translate} from './i18n.js';
import {shareCopy,shapeMeaning,colorMeaning} from './share-copy.js';
import {songURL} from './share-state.js';
import {songQR} from './song-qr.js';
export const xml=text=>String(text??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
export function songNote(song,lang){return song.description?translate(song.description,lang):(song.tags||[]).slice(0,3).map(t=>translate(MOODS[t]||t,lang)).join(' · ')||translate('A song to come back to.',lang);}
const font='Arial, Noto Sans CJK SC, Noto Sans CJK KR, sans-serif';
function approximate(text,size){return Array.from(text).reduce((n,c)=>n+(/[^\x00-\xff]/.test(c)?size:size*.55),0);}
export function wrapText(text,width,size,maxLines=3,measure=approximate){
 const words=String(text||'').replace(/\s+/g,' ').trim().match(/[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}]|[^\s\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}]+\s*|\s+/gu)||[];
 const lines=[];let line='';
 for(const word of words){for(const piece of measure(word,size)>width?Array.from(word):[word]){if(line&&measure(line+piece,size)>width){lines.push(line.trim());line='';}line+=piece;}}
 if(line)lines.push(line.trim());
 if(lines.length>maxLines){lines.length=maxLines;let last=lines.at(-1);while(last&&measure(last+'…',size)>width)last=Array.from(last).slice(0,-1).join('');lines[maxLines-1]=last.replace(/[ .,;:]+$/,'')+'…';}
 return lines;
}
export function renderShareCard(song,snapshot,{measure=approximate}={}){
 const {drawing:d,lang,style,note}=snapshot,c=shareCopy[lang],colors=palettes.find(p=>p.id===d.palette).colors;
 const dark=style==='poster',ink=dark?'#f1eee5':'#20241f',muted=dark?'#b9c1b4':'#5c645a',paper=dark?'#191f1c':'#f1eee5';
 let parts=[];
 const text=(value,x,y,size=28,color=ink,weight=400,extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" ${extra}>${xml(value)}</text>`;
 const block=(value,x,y,width,size=30,max=3,color=ink,weight=400)=>wrapText(value,width,size,max,measure).map((line,i)=>text(line,x,y+i*size*1.4,size,color,weight)).join('');
 const noteBlock=(y,end)=>{const value=note||c.poem;let size=38;while(size>16){const lines=wrapText(value,1048,size,120,measure);if(lines.length<=3&&(lines.length-1)*size*1.4<=end-y)break;size-=2;}return block(value,76,y,1048,size,120,ink,500);};
 const line=(y,color=muted)=>`<path d="M76 ${y}H1124" stroke="${color}" stroke-width="1" opacity=".5"/>`;
 const logo=(x,y)=>`<g transform="translate(${x} ${y}) scale(.66)">${Array.from({length:6},(_,i)=>`<ellipse cx="50" cy="29" rx="12" ry="20" fill="#ee4e38" transform="rotate(${i*60} 50 50)"/>`).join('')}<path d="M5 50H50" stroke="${ink}" stroke-width="3"/><circle cx="50" cy="50" r="9" fill="${paper}"/></g>${text('Katch.',x+79,y+49,48,ink,700)}`;
 const path=d.handdrawn?smoothPath(d.points,d.closed):'M'+d.points.map(p=>`${p.x},${p.y}`).join('L')+(d.closed?'Z':'');
 const artwork=(x,y,w,h)=>{const scale=Math.min(w/500,h/430);return `<g transform="translate(${x+(w-500*scale)/2} ${y+(h-430*scale)/2}) scale(${scale})">${d.closed?`<defs><clipPath id="card-clip"><path d="${path}"/></clipPath></defs><g clip-path="url(#card-clip)">${colors.map((color,i)=>`<path d="${path}" fill="${color}" transform="translate(250 215) scale(${1-i*.125}) translate(-250 -215)"/>`).join('')}</g><path d="${path}" fill="none" stroke="${dark?'#c2c9b8':'#20241f'}" stroke-width="1.2"/>`:colors.map((color,i)=>`<path d="${path}" fill="none" stroke="${color}" stroke-width="${78-i*13}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`;};
 const description=songNote(song,lang);
 parts.push(`<rect width="1200" height="1600" fill="${paper}"/>`);
 if(dark){
  parts.push(logo(70,55),text('DRAW A BEAT / KEEP A FEELING',1124,100,20,muted,400,'text-anchor="end"'),line(145));
  const titleLines=wrapText(song.title,1048,76,3,measure);
  parts.push(titleLines.map((t,i)=>text(t,76,242+i*87,76,ink,700)).join(''));
  const artistY=242+(titleLines.length-1)*87+55;
  parts.push(block(`${song.artist} · ${song.year||''}`,78,artistY,1048,29,2,muted));
  const artTop=artistY+42;
  parts.push(artwork(155,artTop,890,900-artTop),text(d.suggested?c.suggested:c.drawn,76,920,18,muted),noteBlock(970,1037),line(1055));
  parts.push(text(c.sound,76,1098,20,muted,700),block(description,76,1141,1048,27,2));
  parts.push(text(c.shape,76,1220,20,muted,700),block(shapeMeaning(d,lang),76,1262,475,26,2),text(c.color,650,1220,20,muted,700),block(colorMeaning(d.palette,lang),650,1262,474,26,2));
 }else{
  parts.push(`<rect width="1200" height="590" fill="${colors[0]}"/>`,logo(70,55),text('MUSIC / MEMORY / COLOR',1124,100,20,'#20241f',400,'text-anchor="end"'),artwork(170,145,860,390));
  parts.push(text(d.suggested?c.suggested:c.drawn,76,560,18,'#5c645a'));
  parts.push(...colors.map((col,i)=>`<circle cx="${978+i*26}" cy="560" r="7" fill="${col}"/>`));
  const titleLines=wrapText(song.title,1048,68,3,measure);
  parts.push(titleLines.map((t,i)=>text(t,76,692+i*78,68,ink,700)).join(''));
  const artistY=692+(titleLines.length-1)*78+50;
  parts.push(block(`${song.artist} · ${song.year||''}`,78,artistY,1048,28,2,muted));
  parts.push(noteBlock(Math.max(935,artistY+74),1020),line(1038));
  parts.push(text(c.sound,76,1085,20,muted,700),block(description,306,1085,816,26,3));
  parts.push(line(1170),text(c.shape,76,1210,20,muted,700),block(shapeMeaning(d,lang),306,1210,816,26,2),line(1255),text(c.color,76,1290,20,muted,700),block(colorMeaning(d.palette,lang),306,1290,816,26,1));
 }
 parts.push(line(1330),text(c.scan,76,1400,32,ink,700),block(c.scanHelp,76,1450,730,24,2,muted),text(SITE_LABEL,76,1540,22,muted),songQR(songURL(song.id)));
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1600" viewBox="0 0 1200 1600" role="img" aria-label="${xml(song.title+' — '+song.artist)}"><title>${xml(song.title+' — '+song.artist)}</title><g font-family="${font}">${parts.join('')}</g></svg>`;
}
