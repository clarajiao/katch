// Profile inheritance is deliberately narrower than repeat suppression.
// Matching titles by album/search aliases or umbrella artist families is unsafe.
const normalized=value=>String(value||'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const artistGroups=[['Girls’ Generation',"Girls' Generation",'SNSD','少女時代'],['TVXQ!','東方神起','東方神起(Korea)','Tohoshinki'],['(G)I-DLE','I-DLE','IDLE'],['KANG SEUNG YOON','YOON'],['ROSÉ','ROSE']];
const artistAliases=new Map(artistGroups.flatMap(group=>group.map(name=>[normalized(name),normalized(group[0])])));
export const recordingArtistKey=artist=>artistAliases.get(normalized(artist))||normalized(artist);
const language=/^(?:(?:japanese|korean|chinese|mandarin|english|japan|china)(?:\s+(?:version|ver\.?))?|(?:일본어|한국어|중국어|日本語|日文|韩文|韓文|中文版|日本語版|한국어 버전))$/i;
const arrangement=/\b(?:remix|remaster(?:ed)?|live|acoustic|instrumental|sped\s*up|slowed|piano|orchestra(?:l)?|unplugged|rearranged|bare|unveiled)\b/i;
const edition=/\b(?:bare|unveiled|\d+(?:\.\d+)?x|extended|remix|remaster(?:ed)?|live|acoustic|instrumental|sped\s*up|slowed|version|ver\.?|edit)\b/i;
const stripEditions=(title,predicate)=>String(title||'').replace(/\([^)]*\)|\[[^\]]*\]/g,part=>predicate(part.slice(1,-1).trim())?'':part).replace(/\s+-\s+(.+)$/, (part,suffix)=>predicate(suffix.trim())?'':part).trim();
export function isChangedArrangement(song){
 return [song.title,song.recordingTitle].some(title=>{
  const parts=String(title||'').match(/\([^)]*\)|\[[^\]]*\]|\s+-\s+.+$/g)||[];
  return parts.some(part=>arrangement.test(part));
 });
}
export function profileKeys(song){
 // Altered arrangements may still be reviewed explicitly by exact title.
 const changed=isChangedArrangement(song);
 const titles=[song.title,song.recordingTitle].filter(title=>title&&(!changed||isChangedArrangement({title})));
 return [...new Set(titles.map(title=>recordingArtistKey(song.artist)+':'+normalized(changed?title:stripEditions(title,s=>language.test(s)))))];
}
export const discoveryIdentity=song=>recordingArtistKey(song.artist)+':'+(normalized(stripEditions(song.title||song.id,s=>edition.test(s)||language.test(s)))||song.id);
