import {profileKeys,isChangedArrangement} from './recording-identity.js';
import {withListeningThemes} from './themes.js?v=remaining-22';
import {withSeasonalImagery} from './drawing-scenes.js?v=remaining-22';

const sceneTags=new Set(['nature','summer','travel','ocean','rain','winter','flowers','women-power']);
const acousticTags=new Set(['sunshine','dreamy','dancefloor','defiant','late-night','comforting','dramatic','playful']);
const validTags=new Set(['sunshine','crush','dreamy','dancefloor','heartbreak','defiant','nostalgic','late-night','comforting','dramatic','playful','bittersweet',...sceneTags]);
const unique=values=>[...new Set(values)];

// All old import-template labels are discarded here. Only explicit song-level
// curation or source-bound preview analysis can restore musical labels.
// Unknown intensity stays null; importer defaults are never used.
export function calibrateCatalog(library,{editorialSongs=[],reviewedProfiles=[],audioProfiles=[],corrections={},scenes={}}={}){
 const byId=new Map(),byKey=new Map();
 const audioById=new Map(audioProfiles.map(profile=>[profile.id,profile]));
 const register=(profile,song,exactOnly=false)=>{
  if(!profile.tags.every(tag=>validTags.has(tag)))throw new Error(`Invalid listening tags: ${song.title}`);
  if(!exactOnly)for(const key of profileKeys(song)){if(!byKey.has(key))byKey.set(key,[]);byKey.get(key).push(profile);}
  if(song.id){if(!byId.has(song.id))byId.set(song.id,[]);byId.get(song.id).push(profile);}
 };
 for(const song of editorialSongs){
  const correction=corrections[song.id]||{};
  const profile={...song,...correction,tags:unique([...(correction.tags||song.tags),...(scenes[song.id]||[])]),status:'editorial',basis:song.id,sources:[]};
  register(profile,song);
 }
 for(const [id,correction]of Object.entries(corrections)){
  const song=library.find(s=>s.id===id);if(!song)continue;
  register({...correction,id,status:'editorial',basis:id,sources:[],tags:correction.tags},song);
 }
 for(const [index,profile]of reviewedProfiles.entries()){
  if(!profile.sources?.length||!profile.note)throw new Error(`Missing review provenance: ${profile.artist}`);
  if(profile.energy!=null&&(!Number.isFinite(profile.energy)||profile.energy<0||profile.energy>100))throw new Error('Invalid editorial intensity');
  const reviewed={...profile,status:'reviewed',basis:`reviewed:${index}`};
  if(profile.recordingIds?.length){for(const id of profile.recordingIds)register({...reviewed,id},{id},true);}
  else for(const title of profile.titles)register(reviewed,{artist:profile.artist,title});
 }
 return library.map(song=>{
  const matches=unique([...(byId.get(song.id)||[]),...profileKeys(song).flatMap(key=>byKey.get(key)||[])]);
  // Do not use a recordingTitle without its live/remix modifier to inherit the
  // studio profile. An explicitly reviewed arrangement can still match exactly.
  const eligible=isChangedArrangement(song)?matches.filter(p=>p.id===song.id||p.titles?.some(title=>isChangedArrangement({title})&&profileKeys({artist:p.artist,title}).some(k=>profileKeys({artist:song.artist,title:song.title}).includes(k)))):matches;
  const musicalCandidates=eligible.filter(p=>Number.isFinite(p.energy));
  const fullProfiles=musicalCandidates.filter(p=>p.tags.some(t=>!sceneTags.has(t)));
  const musical=(fullProfiles.length?fullProfiles:musicalCandidates).sort((a,b)=>Number(a.status==='reviewed')-Number(b.status==='reviewed')).at(-1);
  // A scene-focused review may still explicitly calibrate intensity; retaining
  // previously curated musical tags must not hide that newer estimate.
  const intensity=musicalCandidates.filter(p=>p.status==='reviewed').at(-1)||musical;
  const themes=withListeningThemes(withSeasonalImagery({...song,tags:[]}));
  const imagery=unique([...themes.tags,...eligible.flatMap(p=>p.tags.filter(t=>sceneTags.has(t)))]);
  const nonSong=/^(?:interlude|skit)(?:\b|\s*:)/i.test(song.title);
  // A sourced lyrical/campaign theme can be known even when the arrangement
  // cannot support an intensity estimate. Preserve that evidence separately;
  // it does not supply a numeric energy or inherit an importer template.
  const partialThemes=eligible.filter(p=>p.status==='reviewed'&&p.energy==null).flatMap(p=>p.tags);
  const tags=nonSong?[]:unique([...(musical?.tags||[]),...partialThemes,...imagery]);
  const energy=nonSong?null:intensity?.energy??null;
  const status=nonSong?'non-song':intensity?.status||(tags.length?'imagery-only':'unreviewed');
  const sources=unique(eligible.flatMap(p=>p.sources||[]));
  const calibrated={...themes,tags,energy,
   description:nonSong||!musical?'':musical.description||'',
   listeningProfile:{status,basis:unique(eligible.map(p=>p.basis)),sources,intensityBasis:Number.isFinite(energy)?'editorial estimate, not measured BPM':null}
  };
  const audio=audioById.get(song.id);
  // The model measures this preview's sound, not the words, narrative or MV.
  // Never transfer measurements to another recording or override curation.
  const verifiedExternal=!song.preview&&audio?.analyzedPreview&&audio.recordingEvidence?.artist===song.artist&&audio.recordingEvidence?.title===song.title&&audio.recordingEvidence?.sourceUrl;
  const usable=!nonSong&&!Number.isFinite(energy)&&(song.preview||verifiedExternal)&&audio?.preview===song.preview&&audio.audioHash&&audio.model&&audio.revision&&Number.isFinite(audio.energy)&&audio.energy>=0&&audio.energy<=100&&Number.isFinite(audio.confidence)&&audio.confidence>=0&&audio.confidence<=1;
  const musicalTags=usable?unique((audio.tags||[]).filter(tag=>acousticTags.has(tag))):[];
  if(!musicalTags.length)return calibrated;
  return {...calibrated,tags:unique([...tags,...musicalTags]),energy:audio.energy,listeningProfile:{...calibrated.listeningProfile,status:'audio-estimated',confidence:audio.confidence,model:audio.model,revision:audio.revision,calibration:audio.calibration,audioHash:audio.audioHash,basis:[...calibrated.listeningProfile.basis,`preview:${song.id}`],sources:unique([...sources,audio.analyzedPreview||song.preview,...(audio.recordingEvidence?[audio.recordingEvidence.sourceUrl]:[])]),intensityBasis:'model estimate from preview audio, not measured BPM'}};
 });
}
