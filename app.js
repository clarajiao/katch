import {renderListeningNote,hasListeningNote} from './listening-notes.js';
import {recommendationReason} from './recommendation-reason.js?v=remaining-22';
import {creatorNotesHTML} from './creator-notes.js?v=inline-credit';
import {songs,unfinished} from './data.js?v=samuel-seulgi-soyeon';
import {MOODS,songArtists,filterCatalog,browseCatalog,interpretFeeling,analyzeShape,groupMemories,prepareDrawing,smoothPath,SHAPE_PRESETS,makePresetPoints} from './engine.js?v=remaining-22';
import {createDiscoverySession,createPaletteCycle} from './discovery.js?v=remaining-22';
import {createShapeMotion} from './motion.js?v=latest-picks';
import {createPreviewPlayer} from './player.js?v=compact-player';
import {setupPlayerControls} from './player-controls.js';
import {setupLanguage} from './i18n.js?v=compact-player';
import {setupScrollHeader} from './header.js';
import {mergeCollectionBackup} from './collection-backup.js';
import {migratedURL} from './site-config.js';
import {HISTORY_KEY,createRecentHistory} from './recent-history.js';
import {defaultDrawing,normalizeShare} from './share-state.js';
import {palettes} from './discovery.js';
import {setupSharing,shareIcon} from './sharing.js';
import {shareCopy,languageNow} from './share-copy.js';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const known=new Map(songs.map(s=>[s.id,s]));
const memories=[...songs.filter(s=>s.favorite),...unfinished];
const recent=createRecentHistory({known});
const songDrawings=new Map();
let sharing,canvasDrawing=null,detailDrawing=null,drawingScene='flower';
function getSongDrawing(song,playing=false){if(playing)return songDrawings.get(song.id)||defaultDrawing(song);if($('#song-dialog').open&&currentSong?.id===song.id)return detailDrawing||defaultDrawing(song);if(!document.querySelector('dialog[open]')&&!['#archive','#library'].includes(location.hash)&&canvasDrawing&&matchSongs.some(s=>s.id===song.id))return canvasDrawing;return songDrawings.get(song.id)||defaultDrawing(song);}
function rememberDrawing(song,value){const snapshot=normalizeShare({songId:song.id,drawing:value||getSongDrawing(song)},known);if(snapshot)songDrawings.set(song.id,snapshot.drawing);}
function shareButton(song){return known.has(song.id)?`<button class="share-song-button" data-share-song="${song.id}" data-no-translate aria-label="${shareCopy[languageNow()].share}" title="${shareCopy[languageNow()].share}">${shareIcon()}</button>`:'';}
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// SVG controls keep their monochrome appearance across mobile emoji fonts.
const playbackPaths={
 play:'<path d="M8 5v14l11-7Z"/>',
 pause:'<path d="M6 5h4v14H6ZM14 5h4v14h-4Z"/>',
 previous:'<path d="M5 5h3v14H5ZM19 5v14L9 12Z"/>',
 next:'<path d="M16 5h3v14h-3ZM5 5l10 7-10 7Z"/>',
 loading:'<path d="M20 12a8 8 0 1 1-8-8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>'
};
function playbackIcon(name){return `<svg class="playback-icon${name==='loading'?' is-loading':''}" data-playback-icon="${name}" viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false">${playbackPaths[name]}</svg>`;}
$$('[data-playback-placeholder]').forEach(el=>{el.outerHTML=playbackIcon(el.dataset.playbackPlaceholder);});
// Interface marks use vector paths so mobile emoji fonts cannot replace them.
const uiPaths={
 asterisk:'<path d="M12 2v20M2 12h20M5 5l14 14M5 19L19 5"/>',
 heart:'<path d="M12 21S3 15.5 3 8.5C3 3 9 2 12 7c3-5 9-4 9 1.5C21 15.5 12 21 12 21Z"/>',
 'heart-filled':'<path d="M12 21S3 15.5 3 8.5C3 3 9 2 12 7c3-5 9-4 9 1.5C21 15.5 12 21 12 21Z" fill="currentColor"/>',
 share:'<path d="M12 15V3m-4 4 4-4 4 4M5 11v9h14v-9"/>',
 list:'<path d="M8.5 6h12M8.5 12h12M8.5 18h12"/><path stroke-width="3" d="M3.5 6h.1M3.5 12h.1M3.5 18h.1"/>',
 chevron:'<path d="m5 15 7-7 7 7"/>',
 volume:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/>',
 muted:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
 repeat:'<path d="M20 10a8 8 0 1 0-1 7M20 3v7h-7"/>',
 shuffle:'<path d="M3 6h3c5 0 7 12 12 12h3M3 18h3c5 0 7-12 12-12h3M17 2l4 4-4 4M17 14l4 4-4 4"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="1"/><path d="m2 5 10 8L22 5"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 empty:'<circle cx="12" cy="12" r="8"/><path d="M5 19 19 5"/>'
};
function uiIcon(name){return `<svg class="ui-icon" data-icon="${name}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${uiPaths[name]}</svg>`;}
function collectionLabel(isSaved){return `${uiIcon(isSaved?'heart-filled':'heart')}<span>${isSaved?'Kept in my collection':'Keep in my collection'}</span>`;}
$$('[data-ui-icon]').forEach(el=>{el.innerHTML=uiIcon(el.dataset.uiIcon);});

function load(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}}
const rawSaved=load('on-repeat-saved',[]);
let saved=new Set(Array.isArray(rawSaved)?rawSaved.filter(id=>known.has(id)):[]);
// Recommendation history is independent of favorites and survives reloads.
function saveDiscovery(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch{ /* In-memory rotation still works in private browsing. */ }}
const discovery=createDiscoverySession(songs,{history:load('on-repeat-discovery',{}),save:value=>saveDiscovery('on-repeat-discovery',value)});
const paletteCycle=createPaletteCycle(load('on-repeat-palettes',{}));
let lastPlayedId=null;
function nextColors(){const palette=paletteCycle.next();saveDiscovery('on-repeat-palettes',paletteCycle.snapshot());$('#shape-stage').dataset.palette=palette.id;return palette.colors;}
let archiveOrder=load('on-repeat-archive-order','newest');
if(!['newest','oldest'].includes(archiveOrder))archiveOrder='newest';
$('#archive-order').value=archiveOrder;
$('#archive-order').onchange=e=>{archiveOrder=e.target.value;saveDiscovery('on-repeat-archive-order',archiveOrder);renderTimeline();};
const rawYears=load('on-repeat-years',{});
let years=Object.fromEntries(Object.entries(rawYears&&typeof rawYears==='object'?rawYears:{}).filter(([id,y])=>memories.some(s=>s.id===id)&&(y===null||(Number.isInteger(y)&&y>=1900&&y<=2026))));
let matchSongs=[],librarySongs=[],archiveSongs=[],libraryPage=1,playbackQueue=[];
let tags=new Set(),sentenceTags=[],sentenceText='',shapeTags=['sunshine','playful'],energy=76,shapeName='flower',drawing=false,points=[],currentSong=null,editYear=null,archiveFilter='all',toastTimer;
function persist(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{toast('Your browser could not save this change. Export your years to keep a copy.');return false;}}
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3500);}
function art(song,large=false){return `<span class="song-art${large?' large':''}">${song.cover?`<img src="${escape(song.cover)}" alt="${escape(song.album||song.title)} ${song.coverType==='official-video-artwork'?'official video artwork':'album cover'}" loading="lazy" referrerpolicy="no-referrer">`:'<span class="cover-pending">Cover to add</span>'}</span>`;}
function storeBadge(song){return song.store?`<a class="store-badge" href="${escape(song.store)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(song.title)} on iTunes"><img src="itunes-badge.svg" alt="Get it on iTunes" width="140" height="41"></a>`:'';}
function storeLink(song){return song.store?`<a class="store-link" href="${escape(song.store)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(song.title)} on iTunes"><span data-no-translate>iTunes</span></a>`:'';}
function playButton(song){if(!song.preview&&song.listenUrl)return `<a class="text-button" href="${escape(song.listenUrl)}" target="_blank" rel="noopener noreferrer">Listen to the original</a>`;return `<button class="row-play" data-play="${song.id}" aria-label="Play ${escape(song.title)}">${playbackIcon('play')}</button>`;}
function heart(song){return `<button class="save-button${saved.has(song.id)?' saved':''}" data-save="${song.id}" aria-label="${saved.has(song.id)?'Unsave':'Save'} ${escape(song.title)}" aria-pressed="${saved.has(song.id)}">${uiIcon(saved.has(song.id)?'heart-filled':'heart')}</button>`;}
function songRow(song,reason=''){return `<div class="song-row" data-track="${song.id}"><button class="song-main" data-song="${song.id}" aria-label="Listen to ${escape(song.title)} by ${escape(song.artist)}">${art(song)}<span class="song-text"><span class="song-title" data-no-translate>${escape(song.title)}</span><span class="song-artist">${escape(song.artist)} · ${song.year}</span>${song.soundtrack?`<span class="song-reason">${escape(song.soundtrack)} · OST</span>`:''}${reason?`<span class="song-reason">${escape(reason)}</span>`:''}</span></button><div class="song-row-actions">${playButton(song)}${heart(song)}${shareButton(song)}</div><div class="row-store">${storeLink(song)}</div></div>`;}
const audio=$('#preview-audio');
const controls=setupPlayerControls($('#player-bar'),audio,{uiIcon,toast});
const player=createPreviewPlayer(audio,renderPlayer,{canAdvance:controls.canAdvance});
const shapeMotion=createShapeMotion({audio,layers:$('#shape-layers'),getStatus:()=>player.snapshot().status,getEnergy:()=>player.snapshot().song?.energy??energy,isDrawing:()=>drawing,isVisible:()=>!$('#discover-view').hidden});
const statusCopy={idle:'Draw a shape, then hear a match.',ready:'Ready to preview',loading:'Loading preview…',playing:'Playing preview',paused:'Preview paused',ended:'Preview finished · explore the full song',blocked:'Tap Play to enable sound in this browser.',error:'Preview unavailable. Try again or open the full song.',unavailable:'No preview here yet. Open the full song.'};
function syncTrackButtons(){const {song,status}=player.snapshot();$$('[data-play]').forEach(button=>{const active=button.dataset.play===song?.id&&status==='playing';button.classList.toggle('is-playing',active);if(button.classList.contains('row-play'))button.innerHTML=playbackIcon(active?'pause':'play');button.setAttribute('aria-label',`${active?'Pause':'Play'} ${known.get(button.dataset.play)?.title||''}`);});$$('[data-track]').forEach(el=>el.classList.toggle('is-current',el.dataset.track===song?.id));}
function syncPlayerSave(song){
 const button=$('#player-save');button.disabled=!song;
 if(!song){delete button.dataset.save;return;}
 const on=saved.has(song.id);button.dataset.save=song.id;
 button.classList.toggle('saved',on);button.setAttribute('aria-pressed',String(on));
 button.title=`${on?'Unsave':'Save'} ${song.title}`;
 button.setAttribute('aria-label',button.title);
 button.innerHTML=uiIcon(on?'heart-filled':'heart');
}
function renderPlayer({song,status}){
 syncPlayerSave(song);
 controls.update(song,status);
 if(recent.observe({song,status},song?songDrawings.get(song.id):null))sharing?.historyChanged();sharing?.playbackChanged();
 if(!song){
  $('#player-title').dataset.id='';
  $('#player-bar').classList.remove('playing');
  $('#shape-stage').classList.remove('music-playing');
  shapeMotion.sync();syncTrackButtons();return;
 }
 if(status==='playing'&&song.id!==lastPlayedId){lastPlayedId=song.id;discovery.recordPlay(song.id);}
 if($('#player-title').dataset.id!==song.id){
  $('#player-title').dataset.id=song.id;
  $('#player-title').textContent=$('#player-title').title=song.title;
  $('#player-artist').textContent=$('#player-artist').title=song.artist;
  $('#player-art').innerHTML=art(song);
  const store=$('#player-store');
  store.innerHTML=storeLink(song);store.hidden=!song.store;
  if(song.store){
   const link=store.querySelector('a');
   link.textContent='Preview by iTunes';
   link.title='Previews provided courtesy of iTunes.';
  }
  const full=$('#player-full');
  full.textContent=song.listenUrl?'Listen to the original':'YouTube';
  full.title=song.listenUrl?'Listen to the original':song.video?'Watch on YouTube':'Find full song on YouTube';
  full.href=song.listenUrl||(song.video?`https://www.youtube.com/watch?v=${song.video}`:`https://www.youtube.com/results?search_query=${encodeURIComponent(song.artist+' '+song.title+' official')}`);
  updateProgress();
 }
 $('#player-status').textContent=statusCopy[status];
 const active=status==='playing',loading=status==='loading';
 $('#toggle-play').innerHTML=`${playbackIcon(active?'pause':loading?'loading':'play')}<span>${active?'Pause':loading?'Cancel':'Play preview'}</span>`;$('#toggle-play').disabled=!song.preview;$('#player-bar').classList.toggle('playing',active);$('#shape-stage').classList.toggle('music-playing',active);shapeMotion.sync();syncTrackButtons();}
function playTrack(song,drawing){if(drawing||player.snapshot().song?.id!==song.id)rememberDrawing(song,drawing);const state=player.snapshot();if(state.song?.id===song.id){if(state.status==='playing'||state.status==='loading')player.pause();else player.play();}else player.select(song,{play:true});}
// A submitted search explicitly requests its top match. The drawing-autoplay
// preference only governs automatic playback after drawing or choosing a shape.
function playMatch({fromSearch=false}={}){
 playbackQueue=matchSongs;const song=matchSongs.find(s=>s.preview)||matchSongs[0],drawingSnapshot=canvasDrawing;
 if(!song){player.select(null);return;}
 const prepare=next=>rememberDrawing(next,drawingSnapshot||defaultDrawing(next));
 prepare(song);
 player.select(song,{play:Boolean(song.preview)&&(fromSearch||$('#autoplay-draw').checked),queue:matchSongs,onAdvance:prepare,nextBatch:()=>{
  // The same relevance + listening-history rules select the next batch.
  renderResults({continuation:true});playbackQueue=matchSongs;return matchSongs;
 }});
}
function stepTrack(direction){const list=(playbackQueue.length?playbackQueue:matchSongs.length?matchSongs:songs).filter(s=>s.preview);if(!list.length)return;const index=list.findIndex(s=>s.id===player.snapshot().song?.id),next=index<0?0:(index+direction+list.length)%list.length;rememberDrawing(list[next]);player.select(list[next],{play:true});}
function timeLabel(seconds){return `${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,'0')}`;}
function updateProgress(){
 const d=Number.isFinite(audio.duration)?audio.duration:0,t=audio.currentTime||0;
 $('#elapsed').textContent=timeLabel(t);$('#duration').textContent=timeLabel(d);
 const seek=$('#seek');
 seek.value=d?t/d*100:0;seek.disabled=!d;
 seek.style.setProperty('--played',seek.value+'%');
}
$('#toggle-play').onclick=()=>{const state=player.snapshot();if(state.status==='playing'||state.status==='loading')player.pause();else player.play();};
$('#previous-track').onclick=()=>stepTrack(-1);$('#next-track').onclick=()=>stepTrack(1);
$('#player-art').onclick=()=>{const song=player.snapshot().song;if(song)openSong(song.id);};
$('#seek').oninput=e=>{if(Number.isFinite(audio.duration))audio.currentTime=Number(e.target.value)/100*audio.duration;};
for(const event of ['timeupdate','loadedmetadata','durationchange','emptied'])audio.addEventListener(event,updateProgress);
document.addEventListener('error',e=>{if(e.target.matches?.('.song-art img')){const placeholder=document.createElement('span');placeholder.className='cover-pending';placeholder.textContent='Cover unavailable';e.target.replaceWith(placeholder);}},true);

function renderMoods(){ $('#mood-chips').innerHTML=Object.entries(MOODS).map(([id,name])=>`<button class="mood-chip${tags.has(id)?' active':''}" data-mood="${id}" aria-pressed="${tags.has(id)}">${name}</button>`).join('');}
function renderResults({continuation=false}={}){
 if(!continuation)player.clearQueue();
 $('#drawing-priority').hidden=!(tags.size||sentenceText);
 const explicit=[...tags,...sentenceTags],brief=sentenceText?interpretFeeling(sentenceText):null;
 const unique=[...new Set(explicit.length?explicit:shapeTags)],era=$('#era').value;
 const matches=discovery.next({allowFallback:true,text:sentenceText,tags:explicit,shapeTags,era,artist:$('#artist').value,energy,currentId:player.snapshot().song?.id});
 matchSongs=matches.map(m=>m.song);
 const resolution=matches[0]?.discovery;
 const filters=resolution?.filters||{era,artist:$('#artist').value};
 const notices=[resolution?.notice,resolution?.relaxedFilters?'Showing matches beyond your artist or era filters.':''].filter(Boolean);
 $('#result-notice').replaceChildren(...notices.map(message=>{const line=document.createElement('span');line.textContent=message;line.style.display='block';return line;}));
 $('#result-notice').hidden=!notices.length;
 if(sentenceText)$('#sentence-feedback').textContent=resolution?.notice||(brief?.recognized?'Heard: '+brief.labels.join(', ')+'.':'A few words are all you need.');
 const context=brief?(brief.labels.join(' + ')||'Your description'):(unique.length?unique.slice(0,3).map(t=>MOODS[t].toLowerCase()).join(' + '):'A little bit of everything');
 $('#result-context').textContent=(resolution?.mode==='explore'?'A few songs to explore':context)+(filters.era==='all'?' · all eras':' · '+(filters.era==='favorites'?'Clara’s Picks':filters.era))+(filters.artist==='all'?'':' · '+filters.artist);
 $('#results').innerHTML=matches.length?matches.map(match=>songRow(match.song,recommendationReason(match))).join(''):`<div class="empty-state"><span class="empty-icon">${uiIcon('empty')}</span><p>${brief&&!brief.recognized?"I haven't understood this description yet.":brief?'No close matches for this description.':'No songs match these filters.'}</p><p>${brief&&!brief.recognized?"Try a scene, feeling or theme, such as forest, heartbreak or women's empowerment.":brief?'Try a simpler description or adjust the artist and era filters.':'Try another mood, artist, or decade.'}</p></div>`;
 if(!player.snapshot().song&&matchSongs.length){const first=matchSongs.find(s=>s.preview)||matchSongs[0];rememberDrawing(first,canvasDrawing||defaultDrawing(first));player.select(first);}syncTrackButtons();
}
function renderSaveState(){ $('#save-count').textContent=saved.size;$('#show-saved').setAttribute('aria-label','My Collection '+saved.size);$$('[data-save]').forEach(el=>{const song=known.get(el.dataset.save);const on=saved.has(song.id);el.classList.toggle('saved',on);el.setAttribute('aria-pressed',String(on));el.setAttribute('aria-label',`${on?'Unsave':'Save'} ${song.title}`);if(el.id==='player-save')el.title=el.getAttribute('aria-label');el.innerHTML=uiIcon(on?'heart-filled':'heart');});if(currentSong&&$('#song-dialog').open){const button=$('#detail-save');if(button){button.innerHTML=collectionLabel(saved.has(currentSong.id));button.setAttribute('aria-pressed',String(saved.has(currentSong.id)));}}if($('#saved-dialog').open)renderSaved();}
function toggleSave(id){if(!known.has(id))return;const was=saved.has(id);was?saved.delete(id):saved.add(id);const stored=persist('on-repeat-saved',[...saved]);renderSaveState();if(stored)toast(was?'Removed from your collection.':'A new obsession, saved for later.');}
function renderSaved(){ $('#saved-list').innerHTML=saved.size?[...saved].map(id=>songRow(known.get(id))).join(''):`<div class="empty-state"><span class="empty-icon">${uiIcon('heart')}</span><h3>A little room for your next obsession.</h3><p>Tap the heart beside a song to keep it here.</p></div>`;}
function openDialog(id){$$('dialog[open]').forEach(d=>d.close());$(id).showModal();}
function openSong(id){const song=known.get(id);if(!song)return;detailDrawing=getSongDrawing(song);currentSong=song;const q=encodeURIComponent(`${song.artist} ${song.title}`);const youtube=song.video?`https://www.youtube.com/watch?v=${song.video}`:`https://www.youtube.com/results?search_query=${q}%20official`;$('#song-content').innerHTML=`<div class="detail-hero">${art(song,true)}<div><h2 id="song-title" data-no-translate>${escape(song.title)}</h2><p>${escape(song.artist)} · ${song.year}</p></div></div>${storeBadge(song)}${song.preview?`<button class="detail-preview" data-play="${song.id}">${playbackIcon('play')} Play preview</button>`:`<p class="small muted">No preview available here. Open the original recording.</p><a class="detail-preview" href="${escape(song.listenUrl||youtube)}" target="_blank" rel="noopener noreferrer">Listen to the original</a>`}<p class="detail-description">${escape(song.description)}</p><div class="detail-tags">${song.tags.map(t=>`<span>${MOODS[t]}</span>`).join('')}</div>${song.video?'<div class="preview-area"><button id="play-video">Play the music video</button><p class="small muted">YouTube player · sound starts when you press play</p></div>':''}<div class="listen-links">${shareButton(song)}<a href="${youtube}" target="_blank" rel="noopener noreferrer">${song.video?'Open on YouTube':'Find on YouTube'}</a><a href="https://open.spotify.com/search/${q}" target="_blank" rel="noopener noreferrer">Find on Spotify</a></div><p class="small muted">${song.video?'If the video is unavailable here, open it on YouTube.':'Choose your preferred recording on a music service.'}</p><button class="detail-save" id="detail-save" aria-pressed="${saved.has(song.id)}">${collectionLabel(saved.has(song.id))}</button>${song.favorite?'<p class="small muted" style="margin-top:17px">From Clara’s Picks.</p>':''}`;openDialog('#song-dialog');$('#detail-save').onclick=()=>toggleSave(song.id);if(song.video)$('#play-video').onclick=()=>{player.pause();const el=$('.preview-area');el.classList.add('loaded');el.innerHTML=`<iframe title="${escape(song.title)} official music video" src="https://www.youtube-nocookie.com/embed/${song.video}?autoplay=1&rel=0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;};}
function openListeningNotes(id){const song=memories.find(s=>s.id===id);if(!song)return;$('#notes-content').innerHTML=renderListeningNote(song);$('#notes-preview').innerHTML=song.preview?`${playButton(song)}<span>Listen while reading</span><p>These cues refer to the full recording; a preview may not include every moment.</p>`:'';syncTrackButtons();openDialog('#notes-dialog');$('#notes-dialog').scrollTop=0;}
function renderTimeline(){let list=filterCatalog(memories,{query:$('#archive-search').value,artist:$('#archive-artist').value});if(archiveFilter==='undated')list=list.filter(s=>!s.year);if($('#archive-notes').checked)list=list.filter(s=>hasListeningNote(s.id));const groups=groupMemories(list,{order:archiveOrder});archiveSongs=groups.flatMap(group=>group.songs);$('#archive-count').textContent=`Showing ${list.length} of ${memories.length} favorites`;$('#timeline').innerHTML=groups.map(({year,songs:entries})=>`<section class="year-group"><div class="year-label${year===null?' undated':''}"><span class="eyebrow">${year===null?'DETAILS TO ADD':'ORIGINAL RELEASE'}</span><h2>${year===null?'A few memories<br>to fill in.':year}</h2><p>${year===null?'The songs are here. The details can come later.':'A small collection of things that stayed.'}</p></div><div class="memory-list">${entries.map(s=>`<article class="memory-row" data-track="${s.id}">${art(s)}<div class="memory-info"><h3><span data-no-translate>${escape(s.title)}</span>${s.note?'<span class="pending-label">A detail to add</span>':''}</h3><span class="meta">${escape(s.artist)}${s.year?' · Released '+s.year:''}</span>${s.revivalYear?`<a class="revival-badge" href="${s.revivalSource}" target="_blank" rel="noopener noreferrer">Rediscovered in ${s.revivalYear}</a>`:''}<p>${escape(s.note||s.description)}</p>${storeLink(s)}</div><div class="memory-actions">${s.note?'':`${playButton(s)}${shareButton(s)}<button class="text-button" data-song="${s.id}">Song details</button>`}<button class="notes-button${hasListeningNote(s.id)?' has-note':''}" data-notes="${s.id}" aria-haspopup="dialog"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 6h16M4 12h10M4 18h13"/><circle cx="19" cy="13" r="2"/></svg><span>${hasListeningNote(s.id)?'Listening notes':'Notes to come'}</span></button></div></article>`).join('')}</div></section>`).join('')||'<div class="empty-state"><h2>No favorites match these filters.</h2><p>Try another title or artist, or clear the filters.</p></div>';$$('[data-archive]').forEach(b=>{const active=b.dataset.archive===archiveFilter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});syncTrackButtons();}
function renderLibrary(){const result=browseCatalog(songs,{query:$('#library-search').value,artist:$('#library-artist').value,era:$('#library-era').value,sort:$('#library-sort').value,page:libraryPage});libraryPage=result.page;librarySongs=result.songs;$('#library-count').textContent=`${result.total} ${result.total===1?'song':'songs'} found`;$('#library-page').textContent=`Page ${result.page} of ${result.pages}`;$('#library-prev').disabled=result.page<=1;$('#library-next').disabled=result.page>=result.pages;$('#library-results').innerHTML=result.songs.length?result.songs.map(song=>songRow(song)).join(''):'<div class="empty-state"><h2>No songs found.</h2><p>Try a different title, artist, or era.</p></div>';syncTrackButtons();}
function route(){const view=['#archive','#library'].includes(location.hash)?location.hash.slice(1):'discover';for(const name of ['discover','library','archive'])$('#'+name+'-view').hidden=name!==view;$$('[data-nav]').forEach(a=>{const active=a.dataset.nav===view;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});if(view==='archive')renderTimeline();if(view==='library')renderLibrary();shapeMotion.sync();}
$('#archive-form').onsubmit=e=>{e.preventDefault();renderTimeline();};
$('#archive-search').oninput=renderTimeline;
$('#archive-notes').onchange=renderTimeline;
$('#archive-artist').onchange=renderTimeline;
$('#archive-reset').onclick=()=>{$('#archive-search').value='';$('#archive-artist').value='all';$('#archive-notes').checked=false;archiveFilter='all';renderTimeline();};
$('#library-form').onsubmit=e=>{e.preventDefault();libraryPage=1;renderLibrary();};
$('#library-search').oninput=()=>{libraryPage=1;renderLibrary();};
for(const id of ['#library-artist','#library-era','#library-sort'])$(id).onchange=()=>{libraryPage=1;renderLibrary();};
$('#library-reset').onclick=()=>{$('#library-search').value='';$('#library-artist').value='all';$('#library-era').value='all';$('#library-sort').value='artist';libraryPage=1;renderLibrary();};
for(const [id,delta] of [['#library-prev',-1],['#library-next',1]])$(id).onclick=()=>{libraryPage+=delta;renderLibrary();$('#library-form').scrollIntoView({block:'start',behavior:'instant'});};

// A shared, solid icon family; display icons do not change canvas geometry.
const shapeIcons={
 draw:'<path d="M5 21.5V27h5.5L25.7 11.8l-5.5-5.5L5 21.5ZM22 4.5l1.8-1.8a2.2 2.2 0 0 1 3.1 0l2.4 2.4a2.2 2.2 0 0 1 0 3.1L27.5 10 22 4.5Z"/>',
 flower:'<path fill-rule="evenodd" d="M16.000,2.800L16.345,2.811L16.689,2.846L17.031,2.903L17.368,2.983L17.700,3.086L18.026,3.211L18.343,3.358L18.651,3.527L18.949,3.717L19.235,3.928L19.507,4.161L19.765,4.413L20.007,4.685L20.231,4.977L20.437,5.288L20.622,5.618L20.786,5.966L20.926,6.333L21.040,6.718L21.125,7.123L21.180,7.547L21.200,7.993L21.179,8.464L21.109,8.968L21.567,8.746L22.008,8.580L22.439,8.461L22.859,8.382L23.270,8.339L23.672,8.328L24.064,8.348L24.445,8.396L24.816,8.470L25.176,8.570L25.523,8.693L25.856,8.839L26.176,9.006L26.481,9.193L26.771,9.400L27.044,9.624L27.299,9.865L27.537,10.121L27.757,10.392L27.957,10.676L28.137,10.973L28.297,11.280L28.436,11.596L28.554,11.921L28.650,12.253L28.723,12.591L28.774,12.933L28.802,13.279L28.808,13.626L28.789,13.974L28.747,14.322L28.682,14.667L28.593,15.009L28.480,15.346L28.344,15.677L28.183,16.000L27.999,16.314L27.791,16.618L27.559,16.910L27.302,17.188L27.022,17.451L26.716,17.697L26.385,17.925L26.027,18.131L25.640,18.314L25.222,18.471L24.767,18.597L24.267,18.686L24.620,19.052L24.913,19.422L25.160,19.794L25.365,20.169L25.533,20.547L25.667,20.926L25.769,21.304L25.842,21.682L25.886,22.058L25.902,22.431L25.892,22.799L25.856,23.161L25.796,23.517L25.712,23.865L25.605,24.204L25.477,24.533L25.326,24.851L25.156,25.156L24.966,25.448L24.758,25.727L24.532,25.990L24.290,26.237L24.031,26.467L23.759,26.679L23.473,26.873L23.174,27.047L22.864,27.201L22.544,27.335L22.215,27.447L21.879,27.537L21.535,27.605L21.187,27.650L20.834,27.670L20.479,27.667L20.122,27.640L19.765,27.587L19.409,27.509L19.056,27.405L18.707,27.274L18.363,27.116L18.026,26.930L17.697,26.716L17.379,26.471L17.072,26.195L16.778,25.884L16.500,25.535L16.239,25.141L16.000,24.692L15.761,25.141L15.500,25.535L15.222,25.884L14.928,26.195L14.621,26.471L14.303,26.716L13.974,26.930L13.637,27.116L13.293,27.274L12.944,27.405L12.591,27.509L12.235,27.587L11.878,27.640L11.521,27.667L11.166,27.670L10.813,27.650L10.465,27.605L10.121,27.537L9.785,27.447L9.456,27.335L9.136,27.201L8.826,27.047L8.527,26.873L8.241,26.679L7.969,26.467L7.710,26.237L7.468,25.990L7.242,25.727L7.034,25.448L6.844,25.156L6.674,24.851L6.523,24.533L6.395,24.204L6.288,23.865L6.204,23.517L6.144,23.161L6.108,22.799L6.098,22.431L6.114,22.058L6.158,21.682L6.231,21.304L6.333,20.926L6.467,20.547L6.635,20.169L6.840,19.794L7.087,19.422L7.380,19.052L7.733,18.686L7.233,18.597L6.778,18.471L6.360,18.314L5.973,18.131L5.615,17.925L5.284,17.697L4.978,17.451L4.698,17.188L4.441,16.910L4.209,16.618L4.001,16.314L3.817,16.000L3.656,15.677L3.520,15.346L3.407,15.009L3.318,14.667L3.253,14.322L3.211,13.974L3.192,13.626L3.198,13.279L3.226,12.933L3.277,12.591L3.350,12.253L3.446,11.921L3.564,11.596L3.703,11.280L3.863,10.973L4.043,10.676L4.243,10.392L4.463,10.121L4.701,9.865L4.956,9.624L5.229,9.400L5.519,9.193L5.824,9.006L6.144,8.839L6.477,8.693L6.824,8.570L7.184,8.470L7.555,8.396L7.936,8.348L8.328,8.328L8.730,8.339L9.141,8.382L9.561,8.461L9.992,8.580L10.433,8.746L10.891,8.968L10.821,8.464L10.800,7.993L10.820,7.547L10.875,7.123L10.960,6.718L11.074,6.333L11.214,5.966L11.378,5.618L11.563,5.288L11.769,4.977L11.993,4.685L12.235,4.413L12.493,4.161L12.765,3.928L13.051,3.717L13.349,3.527L13.657,3.358L13.974,3.211L14.300,3.086L14.632,2.983L14.969,2.903L15.311,2.846L15.655,2.811Z M19.5 16a3.5 3.5 0 1 0-7 0a3.5 3.5 0 1 0 7 0Z"/>',
 circle:'<circle cx="16" cy="16" r="10.5"/>',
 star:'<path d="m16 2.8 4.1 8.5 9.4 1.4-6.8 6.6 1.6 9.3-8.3-4.4-8.3 4.4 1.6-9.3-6.8-6.6 9.4-1.4Z"/>',
 heart:'<path d="M16 28C14.5 26.5 4 19 4 11.5 4 5 11.5 2.5 16 8c4.5-5.5 12-3 12 3.5C28 19 17.5 26.5 16 28Z"/>',
 wave:'<path d="M2.5 18.2C5.4 7.5 9.8 5.9 13.6 9c2.3 1.9 3 5 4.8 9 1.9 4.1 4 5.9 5.7 1.7l1.6-4.2q1.2-3.2 3.3-1.5 1 .8.2 3.1c-2.9 10.6-7.6 11.9-11.5 8.7-2.7-2.4-3.7-5.9-5.4-9.3-2.2-4.5-4.1-5-5.6 2.3q-.9 3.4-3.3 2.4-1.5-.5-.9-3Z"/>',
 triangle:'<path d="M14.3 4.9a2 2 0 0 1 3.4 0l12 20.8a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3Z"/>',
 square:'<rect x="6" y="6" width="20" height="20" rx="2.5"/>',
 pentagon:'<path d="M14.8 4.2q1.2-.9 2.4 0l10.3 7.5q1.2.9.7 2.3l-3.9 12q-.5 1.5-2 1.5H9.7q-1.5 0-2-1.5L3.8 14q-.5-1.4.7-2.3Z"/>',
 lshape:'<path d="M6 4h7q2 0 2 2v12h11q2 0 2 2v6q0 2-2 2H6q-2 0-2-2V6q0-2 2-2Z"/>',
 capsule:'<rect x="3" y="9.5" width="26" height="13" rx="6.5"/>',
 mountain:'<path d="m2.7 25.8 9.5-20.2q.8-1.6 1.8 0l6 11.7 3-4.6q1-1.5 2 .3l5 12.7q1 2.3-1.4 2.3H4.4q-2.9 0-1.7-2.2Z"/>',
};
function shapeIcon(name){return `<svg class="shape-icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${shapeIcons[name]}</svg>`;}
function renderShapePresets(){
 $('.shape-presets').innerHTML=`<button data-shape="draw" aria-pressed="false">${shapeIcon('draw')}Draw a beat</button>`+Object.entries(SHAPE_PRESETS).map(([id,preset])=>`<button data-shape="${id}" aria-pressed="false" title="${escape(preset.label)}">${shapeIcon(id)}${preset.name}</button>`).join('');
 $$('[data-shape-icon]').forEach(el=>{el.innerHTML=shapeIcon(el.dataset.shapeIcon);});
}
function paint(points,colors,{closed=true,handdrawn=false}={}){canvasDrawing={kind:shapeName,palette:$('#shape-stage').dataset.palette||'pink',meaning:handdrawn?drawingScene:shapeName,closed,handdrawn,suggested:false,points:points.map(p=>({...p}))};const path=handdrawn?smoothPath(points,closed):'M'+points.map(p=>`${p.x.toFixed(2)},${p.y.toFixed(2)}`).join('L')+'Z';const layers=$('#shape-layers');layers.style.display='';layers.classList.toggle('handdrawn',handdrawn);layers.innerHTML=closed?`<defs><clipPath id="draw-clip"><path d="${path}"/></clipPath></defs><g clip-path="url(#draw-clip)">`+colors.map((c,i)=>`<path ${i?`data-flow-layer="${i}"`:""} d="${path}" fill="${c}" transform="translate(250 215) scale(${1-i*.125}) translate(-250 -215)"/>`).join('')+`</g><path d="${path}" fill="none" stroke="var(--shape-outline)" stroke-width="1.5"/>`:colors.map((c,i)=>`<path ${i?`data-flow-layer="${i}"`:""} d="${path}" fill="none" stroke="${c}" stroke-width="${78-i*13}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');$('#draw-path').setAttribute('d','');shapeMotion.setShape(points,closed);}
function selectShape(name){player.clearQueue();if(name==='draw')player.pause();$('#drawing-meaning').hidden=true;$('#meaning-editor').open=false;drawingMeaning='auto';shapeName=name;$$('[data-shape]').forEach(b=>{const on=b.dataset.shape===name;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));});const svg=$('#shape-svg');svg.classList.toggle('drawing',name==='draw');svg.setAttribute('role',name==='draw'?'img':'button');svg.setAttribute('tabindex',name==='draw'?'-1':'0');if(name==='draw'){
 // Entering draw mode always starts with an empty, inactive shape.
 drawing=false;points=[];shapeTags=[];energy=null;canvasDrawing=null;
 shapeMotion.clear();
 const layers=$('#shape-layers');layers.replaceChildren();layers.style.display='';layers.classList.remove('handdrawn');
 $('#draw-path').setAttribute('d','');
 $('#draw-hint').textContent='Draw a shape here. Lift your finger to find a song.';$('#shape-feeling').textContent='Your turn. Make a little mark.';svg.setAttribute('aria-label','Freehand feeling canvas. Draw with a pointer, or use a shape preset.');return;}const p=SHAPE_PRESETS[name];shapeTags=p.tags;energy=p.energy;paint(makePresetPoints(name),nextColors());$('#shape-feeling').textContent=p.label;$('#draw-hint').textContent='Tap the shape to play. Watch the colors move.';svg.setAttribute('aria-label',`${name} feeling shape: ${p.tags.map(t=>MOODS[t]).join(' and ')}`);renderResults();}
let drawingMeaning='auto';
function applyDrawingMeaning(result){
 shapeTags=result.tags;energy=result.energy;drawingScene=result.scene||(result.energy>=75?'angular':result.energy<=50?'rounded':'freehand');if(canvasDrawing?.handdrawn)canvasDrawing.meaning=drawingScene;
 const suggested={heart:'Looks like a heart: romance & butterflies.',tree:'Looks like a tree: forest & fresh air.','christmas-tree':'Looks like a Christmas tree: Christmas & winter warmth.',mountain:'Looks like mountains: nature, summer & escape.',ocean:'Looks like waves: sea breeze & escape.'};
 const chosen={heart:'Heart: romance & butterflies.',tree:'Tree / forest: nature & fresh air.','christmas-tree':'Christmas tree: Christmas & winter warmth.',mountain:'Mountains: nature, summer & escape.',ocean:'Sea / waves: sea breeze & escape.'};
 $('#shape-feeling').textContent=(drawingMeaning==='auto'?suggested[result.scene]:chosen[drawingMeaning])||result.label+'.';
 $('#drawing-meaning').hidden=false;
 $$('[data-meaning]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.meaning===drawingMeaning)));
 $('#shape-svg').setAttribute('aria-label',`Your drawing: ${result.label}`);
}
$$('[data-meaning]').forEach(button=>button.onclick=()=>{
 drawingMeaning=button.dataset.meaning;const result=analyzeShape(points,{meaning:drawingMeaning});
 if(!result)return;applyDrawingMeaning(result);renderResults();playMatch();
});
function canvasPoint(e){const svg=$('#shape-svg');const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return {x:Math.max(0,Math.min(500,p.x)),y:Math.max(0,Math.min(430,p.y))};}
const svg=$('#shape-svg');
svg.addEventListener('pointerdown',e=>{if(shapeName!=='draw')return;e.preventDefault();player.clearQueue();player.pause();drawing=true;drawingMeaning='auto';$('#drawing-meaning').hidden=true;$('#meaning-editor').open=false;shapeMotion.sync();points=[canvasPoint(e)];svg.setPointerCapture(e.pointerId);$('#shape-layers').style.display='none';$('#draw-path').setAttribute('d',`M${points[0].x},${points[0].y}`);$('#draw-hint').textContent='Let the line wander.';});
svg.addEventListener('pointermove',e=>{if(!drawing)return;const p=canvasPoint(e),last=points.at(-1);if(Math.hypot(p.x-last.x,p.y-last.y)<3)return;points.push(p);$('#draw-path').setAttribute('d','M'+points.map(p=>`${p.x},${p.y}`).join('L'));});
svg.addEventListener('pointerup',e=>{if(!drawing)return;drawing=false;points.push(canvasPoint(e));const result=analyzeShape(points);if(!result){shapeMotion.sync();$('#shape-layers').style.display='';$('#draw-path').setAttribute('d','');$('#draw-hint').textContent='Try a bigger outline, or choose a preset.';return;}applyDrawingMeaning(result);const drawingShape=prepareDrawing(points);paint(drawingShape.points,nextColors(),{closed:drawingShape.closed,handdrawn:true});$('#draw-hint').textContent='Your shape. Your soundtrack. Draw again anytime.';svg.setAttribute('aria-label',`Your drawing: ${result.label}`);renderResults();playMatch();});
svg.addEventListener('pointercancel',()=>{drawing=false;shapeMotion.sync();$('#shape-layers').style.display='';$('#draw-path').setAttribute('d','');$('#draw-hint').textContent='Draw an outline, then lift your finger.';});
function strikeShape(){if(shapeName==='draw'||!shapeName)return;shapeMotion.strike();if(player.snapshot().status!=='playing'){const current=player.snapshot().song;const song=matchSongs.find(s=>s.id===current?.id)||matchSongs.find(s=>s.preview);if(song)playTrack(song);}}
svg.addEventListener('click',strikeShape);svg.addEventListener('keydown',e=>{if(shapeName!=='draw'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();strikeShape();}});
document.addEventListener('click',e=>{const mood=e.target.closest('[data-mood]');if(mood){const id=mood.dataset.mood;tags.has(id)?tags.delete(id):tags.add(id);renderMoods();renderResults();}const shape=e.target.closest('[data-shape]');if(shape){selectShape(shape.dataset.shape);if(shape.dataset.shape!=='draw')playMatch();}const play=e.target.closest('[data-play]');if(play){const s=known.get(play.dataset.play);playbackQueue=location.hash==='#archive'?archiveSongs:location.hash==='#library'?librarySongs:matchSongs;if(s?.preview){if(!play.closest('#notes-dialog'))$$('dialog[open]').forEach(d=>d.close());playTrack(s);}else if(s)openSong(s.id);}const notes=e.target.closest('[data-notes]');if(notes)openListeningNotes(notes.dataset.notes);const song=e.target.closest('[data-song]');if(song)openSong(song.dataset.song);const save=e.target.closest('[data-save]');if(save)toggleSave(save.dataset.save);const close=e.target.closest('[data-close]');if(close)close.closest('dialog').close();const filter=e.target.closest('[data-archive]');if(filter){archiveFilter=filter.dataset.archive;renderTimeline();}});
$$('dialog').forEach(dialog=>{dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>{if(dialog.id==='song-dialog'){const frame=dialog.querySelector('iframe');if(frame)frame.remove();}});});
for(const id of ['#era','#artist'])$(id).addEventListener('change',()=>{renderResults();if(id==='#era')playMatch();});
$('#sentence-form').addEventListener('submit',e=>{e.preventDefault();sentenceText=$('#sentence').value.trim();const brief=interpretFeeling(sentenceText);sentenceTags=brief.tags;$('#sentence-feedback').textContent=!sentenceText?'A few words are all you need.':brief.recognized?'Heard: '+brief.labels.join(', ')+'.':"I haven't understood this description yet.";renderResults();playMatch({fromSearch:true});});
$('#shuffle').onclick=()=>{renderResults();playMatch();};
$('#reset').onclick=()=>{tags.clear();sentenceTags=[];sentenceText='';$('#sentence').value='';$('#era').value='all';$('#artist').value='all';$('#sentence-feedback').textContent='A few words are all you need.';renderMoods();selectShape('flower');};
$('#clear-shape').onclick=()=>{selectShape('draw');renderResults();};
$('#show-saved').onclick=()=>{renderSaved();openDialog('#saved-dialog');};
function info(about=false){$('#info-kicker').textContent=about?'FROM CLARA':'A QUICK GUIDE';$('#info-content').innerHTML=about?creatorNotesHTML:`<div class="info-copy"><h2 id="info-title">Draw a feeling.<br>Find its soundtrack.</h2><p>There is no wrong shape. This is a playful way into a handpicked collection of ${songs.length} K-pop songs.</p><ul><li><strong>Pick a mood.</strong> Mix a few feelings together.</li><li><strong>Choose a decade.</strong> This filters the song’s release year.</li><li><strong>Write a sentence.</strong> Familiar mood words in English, Chinese, or Korean help find a match.</li><li><strong>Make a shape.</strong> Freehand drawings follow the same rules: rounded contours lean gentle, many sharp corners lean bold, mountains suggest nature and summer, and smooth sea waves suggest ocean breezes. Mood buttons can steer your drawing’s meaning.</li></ul><p>The inner colors flow while a song plays and settle when it pauses. This is a playful animation driven by playback, not a measured audio spectrum.</p><p>Every shape keeps its character: circles stay gentle, stars stay bold, and each shape has its own listening range. We explore unheard matches first, then nearby feelings within that range. Mountains stay close to nature, summer, travel, sea breeze and sunshine. Once suitable new songs run out, older matches return. Your chosen mood takes priority; artist, era and Clara’s Picks filters stay in place. Alternate versions share a cooldown, and this browser remembers your discovery history.</p><p>In Playback settings, choose whether to play after drawing and whether to autoplay the next recommendation. With autoplay next on, similar songs follow when the list ends. Draw again or pick a different song to change course.</p><p>Press a play button to hear a preview. Drawing or choosing a shape starts a matching preview when enabled. Full songs are linked on music services. If autoplay is blocked, tap the large play button.</p></div>`;openDialog('#info-dialog');}
$('#how-button').onclick=()=>info();$('#about-button').onclick=()=>info(true);
function exportCollection(){const data={project:'Katch',exportedAt:new Date().toISOString(),memories:memories.map(s=>({id:s.id,title:s.title,artist:s.artist,lovedYear:Object.hasOwn(years,s.id)?years[s.id]:s.lovedYear??null,releaseYear:s.year??null,revivalYear:s.revivalYear??null})),savedSongIds:[...saved],recentlyPlayed:recent.list()};const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='katch-collection.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Your listening memories have been exported.');}
$('#export').onclick=exportCollection;
$('#collection-export').onclick=exportCollection;
$('#collection-import').onclick=()=>$('#collection-file').click();
$('#collection-file').onchange=async event=>{
 const file=event.target.files[0];if(!file)return;
 try{
  if(file.size>2_000_000)throw new Error('Too large');
  const merged=mergeCollectionBackup(await file.text(),{known,memories,saved:[...saved],years,recent:recent.list()});
  saved=new Set(merged.savedSongIds);years=merged.years;
  const stored=[persist('on-repeat-saved',[...saved]),persist('on-repeat-years',years),persist(HISTORY_KEY,merged.recentlyPlayed)].every(Boolean);
  renderSaveState();sharing?.historyChanged();
  if(stored)toast('Collection imported. Existing saves were kept.');
 }catch{toast('Please choose a valid Katch collection JSON file.');}
 finally{event.target.value='';}
};
if(location.hostname.endsWith('.chatgpt.site')||location.hostname==='clarajiao.github.io'){
 $('#migration-notice').hidden=false;const updateMigrationLink=()=>{$('#migration-link').href=migratedURL(location.hash);};updateMigrationLink();window.addEventListener('hashchange',updateMigrationLink);
 for(const link of document.querySelectorAll('.collection-recovery a')){
  if(link.hostname===location.hostname)link.hidden=true;
 }
}
$('#personal-picks').innerHTML=['love-options','haru-haru','still-life'].map((id,i)=>{const song=known.get(id);return `<div class="pick-card-wrap"><button class="pick-card" data-song="${id}">${art(song)}<span><span class="pick-label">${['This year’s obsession','From the memory box','Still coming back'][i]}</span><span class="song-title" data-no-translate>${escape(song.title)}</span><span class="song-artist">${escape(song.artist)}</span></span></button>${storeLink(song)}</div>`;}).join('');
window.addEventListener('hashchange',()=>{route();window.scrollTo({top:0,behavior:'instant'});});
// The whole brand is a home link, including when Discover is already open.
$('.brand').addEventListener('click',event=>{
 if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 if(location.hash!=='#discover')location.hash='discover';
 else {route();window.scrollTo({top:0,behavior:'instant'});}
});
$('#artist').innerHTML='<option value="all">All artists</option>'+[...new Set(songs.flatMap(songArtists))].sort((a,b)=>a.localeCompare(b)).map(name=>`<option value="${escape(name)}">${escape(name)}</option>`).join('');
$('#archive-artist').innerHTML='<option value="all">All artists</option>'+[...new Set(memories.flatMap(songArtists))].sort((a,b)=>a.localeCompare(b)).map(name=>`<option value="${escape(name)}" data-no-translate>${escape(name)}</option>`).join('');
$('#library-artist').innerHTML=$('#artist').innerHTML;$('#library-era').innerHTML=$('#era').innerHTML;$('#library-stats').textContent=`${songs.length} songs · ${new Set(songs.flatMap(songArtists)).size} artists`;
$('#catalog-note').textContent=`${songs.length} handpicked songs. A little serendipity.`;
renderShapePresets();renderMoods();selectShape('flower');renderSaveState();route();
setupLanguage();
setupScrollHeader($('.masthead'));
sharing=setupSharing({onSongOpen:openSong,known,getDrawing:getSongDrawing,play:playTrack,save:toggleSave,isSaved:id=>saved.has(id),openDialog,toast,recent,getPlayback:()=>({...player.snapshot(),message:statusCopy[player.snapshot().status]}),replay(song,drawing){rememberDrawing(song,drawing);player.select(song,{play:true});},onHistoryPlay:list=>{playbackQueue=list;},restore(song,drawing){selectShape(drawing.kind);if(drawing.kind==='draw'){points=drawing.points.map(p=>({...p}));const result=analyzeShape(points,{meaning:['heart','tree','christmas-tree','mountain','ocean'].includes(drawing.meaning)?drawing.meaning:'auto'});if(result)applyDrawingMeaning(result);$('#draw-hint').textContent='Your shape. Your soundtrack. Draw again anytime.';renderResults();}drawingScene=drawing.meaning;$('#shape-stage').dataset.palette=drawing.palette;paint(drawing.points,palettes.find(p=>p.id===drawing.palette).colors,drawing);rememberDrawing(song,drawing);player.select(song,{play:false});}});
sharing.fromLocation();
