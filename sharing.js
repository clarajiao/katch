import {normalizeShare,defaultDrawing,shareURL,decodeShare,decodeSongLink,cleanNote} from './share-state.js';
import {renderShareCard,xml,songNote} from './share-card.js';
import {shareCopy,languageNow,shapeMeaning,colorMeaning,platformOrder,platformURL} from './share-copy.js';
import {HISTORY_KEY} from './recent-history.js';
import {translate} from './i18n.js';
const icon=path=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
export const shareIcon=()=>icon('<path d="M12 16V3m-4 4 4-4 4 4M5 12v8h14v-8"/>');
export const historyIcon=()=>icon('<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v5l3 2"/>');
const pauseIcon=()=>icon('<path d="M8 5v14M16 5v14" stroke-width="4"/>');
const closeIcon=()=>icon('<path d="m6 6 12 12M6 18 18 6"/>');
const playIcon=()=>icon('<path d="m8 5 11 7-11 7Z" fill="currentColor"/>');
const heartIcon=on=>icon(`<path d="M12 21S3 15.5 3 8.5C3 3 9 2 12 7c3-5 9-4 9 1.5C21 15.5 12 21 12 21Z" ${on?'fill="currentColor"':''}/>`);
export function setupSharing({known,getDrawing,play,save,isSaved,openDialog,toast,recent,restore,onHistoryPlay,replay,getPlayback,onSongOpen}){
 const dialog=document.querySelector('#share-dialog'),historyDialog=document.querySelector('#recent-dialog');
 let state=null,song=null,png=null,revision=0,confirmClear=false;
 function playbackChanged(){if(!song||!dialog.open)return;const current=getPlayback();const active=current.song?.id===song.id&&current.status==='playing',loading=current.song?.id===song.id&&current.status==='loading';const button=dialog.querySelector('[data-share-action="play"]');if(button)button.innerHTML=(active?pauseIcon():playIcon())+xml(active?translate('Pause',languageNow()):loading?translate('Cancel',languageNow()):t().play);const label=dialog.querySelector('#share-play-status');if(label)label.textContent=current.song?.id===song.id?translate(current.message||'',languageNow()):'';}
 function renderPlatforms(){const names={wechat:state.lang==='zh'?'微信':'WeChat',xiaohongshu:state.lang==='zh'?'小红书':'Xiaohongshu',weibo:state.lang==='zh'?'微博':'Weibo',instagram:'Instagram',x:'X',linkedin:'LinkedIn',kakao:'KakaoTalk'};dialog.querySelector('.share-platforms').innerHTML=platformOrder(state.lang).map(p=>`<button data-platform="${p}">${xml(names[p])}</button>`).join('');}
 const t=()=>shareCopy[languageNow()];
 const say=message=>{const el=dialog.querySelector('#share-status');if(el)el.textContent=message;};
 const caption=()=>`${song.title} — ${song.artist}\n${songNote(song,state.lang)}\n${shapeMeaning(state.drawing,state.lang)}\n${colorMeaning(state.drawing.palette,state.lang)}${state.note?'\n'+state.note:''}\n\n${shareCopy[state.lang].caption}\n${shareURL(state)}`;
 const filename=()=>`Katch-${song.title.replace(/[^\p{L}\p{N} _-]/gu,'').slice(0,65)||'song'}-${state.style}.png`;
 function measure(text,size){const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');ctx.font=`${size}px Arial, sans-serif`;return ctx.measureText(text).width;}
 function updateArtwork(){
  const token=++revision;png=null;
  const svg=renderShareCard(song,state,{measure});dialog.querySelector('#share-art').innerHTML=svg;
  const status=dialog.querySelector('#image-status');status.textContent=t().working;
  dialog.querySelector('[data-share-action="download"]').disabled=true;
  dialog.querySelectorAll('[data-card-style]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cardStyle===state.style)));
  const source=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));const image=new Image();
  image.onload=()=>{URL.revokeObjectURL(source);if(token!==revision)return;try{const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=1600;canvas.getContext('2d').drawImage(image,0,0);canvas.toBlob(blob=>{if(token!==revision)return;if(!blob){status.textContent=t().exportError;return;}png=blob;status.textContent=t().ready;dialog.querySelector('[data-share-action="download"]').disabled=false;},'image/png');}catch{status.textContent=t().exportError;}};
  image.onerror=()=>{URL.revokeObjectURL(source);if(token===revision)status.textContent=t().exportError;};image.src=source;
 }
 function renderComposer(shared=false){
  const c=t();const fullSong=song.listenUrl||(song.video?'https://www.youtube.com/watch?v='+encodeURIComponent(song.video):'https://www.youtube.com/results?search_query='+encodeURIComponent(song.artist+' '+song.title+' official'));
  dialog.innerHTML=`<div class="dialog-top"><span class="eyebrow">KATCH / ${xml(c.share)}</span><button class="icon-button" data-close aria-label="${xml(c.close)}">${closeIcon()}</button></div><div class="share-layout"><div><div id="share-art" class="share-art"></div><p class="share-small muted">${xml(state.drawing.suggested?c.suggested:c.drawn)}</p></div><div class="share-controls"><h2 id="share-title">${xml(shared?c.shared:c.title)}</h2><p class="muted">${xml(c.intro)}</p><div class="card-style-options" role="group" aria-label="${xml(c.share)}"><button data-card-style="poster">${xml(c.poster)}</button><button data-card-style="archive">${xml(c.archive)}</button></div><label for="share-language">${xml(c.language)}</label><select id="share-language"><option value="en">English</option><option value="zh">中文</option><option value="ko">한국어</option></select><label for="share-note">${xml(c.note)}</label><textarea id="share-note" rows="2" maxlength="240" placeholder="${xml(c.placeholder)}">${xml(state.note)}</textarea><p class="share-small muted">${xml(c.hint)}</p><div class="share-actions"><button class="share-primary" data-share-action="download">${xml(c.download)}</button><button data-share-action="link">${xml(c.copyLink)}</button><button data-share-action="caption">${xml(c.copyText)}</button>${navigator.share?`<button data-share-action="native">${xml(c.native)}</button>`:''}</div><p class="share-small muted" id="image-status" aria-live="polite"></p><p class="share-small muted">${xml(c.qrHint)}</p><div class="share-listen">${song.preview?`<button data-share-action="play">${playIcon()}${xml(c.play)}</button>`:`<a href="${xml(fullSong)}" target="_blank" rel="noopener noreferrer">${xml(c.fallback)}</a>`}<button data-share-action="save" aria-pressed="${isSaved(song.id)}">${heartIcon(isSaved(song.id))}<span>${xml(isSaved(song.id)?c.saved:c.save)}</span></button></div><p class="share-small muted" id="share-play-status" aria-live="polite"></p><h3>${xml(c.platforms)}</h3><div class="share-platforms"></div><p id="share-status" class="share-small" role="status"></p><textarea id="share-copy-fallback" readonly rows="3" hidden aria-label="${xml(c.copyFail)}"></textarea></div></div>`;
  dialog.querySelector('#share-language').value=state.lang;renderPlatforms();updateArtwork();
 }
 function open(selected,input,shared=false){song=selected;if(!song||!known.has(song.id))return;state=normalizeShare(input?.drawing?{...input,songId:song.id}:{songId:song.id,drawing:input||getDrawing(song)||defaultDrawing(song),lang:languageNow()},known);if(!state)return;renderComposer(shared);openDialog('#share-dialog');playbackChanged();dialog.scrollTop=0;}
 async function copy(value){try{await navigator.clipboard.writeText(value);say(t().copied);}catch{const field=dialog.querySelector('#share-copy-fallback');field.hidden=false;field.value=value;field.focus();field.select();say(t().copyFail);}}
 function download(){if(!png)return;const url=URL.createObjectURL(png),a=document.createElement('a');a.href=url;a.download=filename();a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);}
 dialog.addEventListener('input',e=>{if(e.target.id==='share-note'){state.note=cleanNote(e.target.value);if(state.note!==e.target.value)e.target.value=state.note;updateArtwork();}});
 dialog.addEventListener('change',e=>{if(e.target.id==='share-language'){state.lang=e.target.value;renderPlatforms();updateArtwork();}});
 dialog.addEventListener('click',async e=>{
  const style=e.target.closest('[data-card-style]');if(style){state.style=style.dataset.cardStyle;updateArtwork();return;}
  const platform=e.target.closest('[data-platform]');if(platform){const url=platformURL(platform.dataset.platform,shareURL(state),caption().replace(/\nhttps:\/\/[^\n]+$/,''));if(url)window.open(url,'_blank','noopener,noreferrer');else say(t().manual);return;}
  const action=e.target.closest('[data-share-action]')?.dataset.shareAction;
  if(action==='download')download();
  if(action==='link')await copy(shareURL(state));
  if(action==='caption')await copy(caption());
  if(action==='play')play(song,state.drawing);
  if(action==='save'){save(song.id);const button=dialog.querySelector('[data-share-action="save"]');button.setAttribute('aria-pressed',String(isSaved(song.id)));button.innerHTML=heartIcon(isSaved(song.id))+`<span>${xml(isSaved(song.id)?t().saved:t().save)}</span>`;}
  if(action==='native'){
   const link=shareURL(state),file=png?new File([png],filename(),{type:'image/png'}):null;
   const payload=file&&navigator.canShare?.({files:[file]})?{files:[file],title:song.title,text:caption()}:{title:song.title,text:state.note||shareCopy[state.lang].caption,url:link};
   try{await navigator.share(payload);}catch(error){if(error.name!=='AbortError')say(t().nativeFail);}
  }
 });
 function renderHistory(){
  const focused=historyDialog.contains(document.activeElement)?document.activeElement:null;const focusKey=focused?[...focused.attributes].find(a=>a.name.startsWith('data-recent-')||a.name==='data-history-clear'):null;
  const c=t(),entries=recent.list(),locale={en:'en-US',zh:'zh-CN',ko:'ko-KR'}[languageNow()];
  historyDialog.innerHTML=`<div class="dialog-top"><span class="eyebrow">KATCH / ${xml(c.recent)}</span><button class="icon-button" data-close aria-label="${xml(c.close)}">${closeIcon()}</button></div><h2 id="recent-title">${xml(c.recent)}</h2><p class="muted">${xml(c.recentIntro)}</p><p class="share-small muted">${xml(recent.persistent?c.local:c.memory)}</p>${entries.length?`<div class="history-clear">${confirmClear?`<span>${xml(c.confirm)}</span><button data-history-clear="yes">${xml(c.clear)}</button><button data-history-clear="cancel">${xml(c.cancel)}</button>`:`<button class="text-button" data-history-clear="ask">${xml(c.clear)}</button>`}</div><ol class="recent-list">${entries.map(entry=>{const s=known.get(entry.songId),time=new Intl.DateTimeFormat(locale,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}).format(entry.playedAt);return `<li><div class="recent-song"><strong>${xml(s.title)}</strong><span>${xml(s.artist)} · ${s.year||''}</span><time datetime="${new Date(entry.playedAt).toISOString()}">${xml(time)}</time></div><div class="recent-actions"><button data-recent-play="${xml(s.id)}" aria-label="${xml(c.replay+' '+s.title)}">${playIcon()}</button><button data-recent-save="${xml(s.id)}" aria-label="${xml(c.save+' '+s.title)}" aria-pressed="${isSaved(s.id)}">${heartIcon(isSaved(s.id))}</button><button data-recent-share="${xml(s.id)}" aria-label="${xml(c.share+' '+s.title)}">${shareIcon()}</button></div></li>`;}).join('')}</ol>`:`<div class="empty-state">${historyIcon()}<h3>${xml(c.empty)}</h3><p>${xml(c.emptyBody)}</p></div>`}`;
  if(focusKey){const next=focusKey.name==='data-history-clear'?historyDialog.querySelector(`[data-history-clear="${confirmClear?'cancel':'ask'}"]`):[...historyDialog.querySelectorAll(`[${focusKey.name}]`)].find(e=>e.getAttribute(focusKey.name)===focusKey.value);(next||historyDialog.querySelector('[data-close]'))?.focus({preventScroll:true});}else if(focused)historyDialog.querySelector('[data-close]')?.focus({preventScroll:true});
 }
 function openHistory(){confirmClear=false;renderHistory();openDialog('#recent-dialog');historyDialog.scrollTop=0;}
 historyDialog.addEventListener('click',e=>{
  const clear=e.target.closest('[data-history-clear]')?.dataset.historyClear;
  if(clear){if(clear==='yes'){recent.clear();confirmClear=false;}else confirmClear=clear==='ask';renderHistory();return;}
  const saveButton=e.target.closest('[data-recent-save]');if(saveButton){save(saveButton.dataset.recentSave);renderHistory();return;}
  const share=e.target.closest('[data-recent-share]');const replayButton=e.target.closest('[data-recent-play]');const id=share?.dataset.recentShare||replayButton?.dataset.recentPlay;if(!id)return;
  const entry=recent.list().find(s=>s.songId===id);if(!entry)return;
  if(share)open(known.get(id),entry.drawing);else{onHistoryPlay?.(recent.list().map(e=>known.get(e.songId)));replay(known.get(id),entry.drawing);}
 });
 function localize(){document.querySelectorAll('[data-sharing-label]').forEach(el=>{el.textContent=t()[el.dataset.sharingLabel];});document.querySelectorAll('[data-share-song]').forEach(el=>{el.setAttribute('aria-label',t().share);el.title=t().share;});if(historyDialog.open)renderHistory();if(dialog.open){renderComposer();playbackChanged();}}
 function fromLocation(){if(location.hash.startsWith('#song=')){const selected=decodeSongLink(location.hash,known);if(!selected){toast(t().invalid);return;}restore(selected,defaultDrawing(selected));onSongOpen(selected.id);return;}if(!location.hash.startsWith('#share='))return;const incoming=decodeShare(location.hash,known);if(!incoming){toast(t().invalid);return;}restore(known.get(incoming.songId),incoming.drawing);open(known.get(incoming.songId),incoming,true);}
 document.addEventListener('click',e=>{const share=e.target.closest('[data-share-song]');if(share)open(known.get(share.dataset.shareSong));if(e.target.closest('[data-open-recent]'))openHistory();if(e.target.closest('[data-share-current]')){const selected=document.querySelector('#player-title')?.dataset.id;if(known.has(selected))open(known.get(selected),getDrawing(known.get(selected),true));}});
 window.addEventListener('storage',e=>{if((e.key===HISTORY_KEY||e.key===null)&&historyDialog.open)renderHistory();});
 window.addEventListener('katch:languagechange',localize);window.addEventListener('hashchange',fromLocation);localize();
 return {open,openHistory,fromLocation,playbackChanged,historyChanged(){if(historyDialog.open)renderHistory();}};
}
