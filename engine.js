import {discoveryIdentity as discoveryKey} from './recording-identity.js?v=remaining-22';
import {TREE_PROFILES,recognizeTree,recognizeHeart} from './drawing-scenes.js?v=remaining-22';
export const MOODS = {sunshine:'Sunshine',crush:'A little crush',dreamy:'Daydreaming',dancefloor:'Dance floor',heartbreak:'Heartbreak',defiant:'Main character',nostalgic:'Throwback', 'late-night':'After midnight',comforting:'A soft landing',dramatic:'Big feelings',playful:'Sugar rush',bittersweet:'Bittersweet'};
// One registry supplies the visible choices, listening profiles, and translated names.
// These are editorial associations; colors continue to rotate independently.
export const SHAPE_PRESETS={
 flower:{name:'Bloom',label:'Sunshine with a little sugar.',tags:['sunshine','playful'],energy:76,energyRange:[55,92],neighbors:['summer','crush']},
 circle:{name:'Circle',label:'Soft around the edges.',tags:['dreamy','comforting'],energy:32,energyRange:[0,54],neighbors:['late-night','nostalgic','bittersweet']},
 star:{name:'Star',label:'A little louder. A little bolder.',tags:['defiant','dancefloor'],energy:92,energyRange:[75,100],neighbors:['dramatic']},
 heart:{name:'Heart',label:'Butterflies, in stereo.',tags:['crush','playful'],energy:66,energyRange:[35,88],neighbors:['dreamy','sunshine','bittersweet']},
 wave:{name:'Wave',label:'For the long way home.',tags:['late-night','bittersweet'],energy:40,energyRange:[20,64],neighbors:['dreamy','heartbreak','nostalgic']},
 triangle:{name:'Triangle',label:'Sharp, driving dance-pop',tags:['defiant','dancefloor'],energy:86,energyRange:[72,100],neighbors:['dramatic']},
 square:{name:'Square',label:'Steady beats, catchy loops',tags:['dancefloor','crush'],energy:72,energyRange:[55,88],neighbors:['playful','sunshine']},
 pentagon:{name:'Pentagon',label:'Full melodies, big choruses',tags:['dramatic','sunshine'],energy:80,energyRange:[65,95],neighbors:['dancefloor','playful']},
 lshape:{name:'L-Shape',label:'Surprising twists & contrasts',tags:['defiant','dramatic'],energy:87,energyRange:[70,100],neighbors:['dancefloor']},
 capsule:{name:'Capsule',label:'Smooth, cruising grooves',tags:['late-night','dancefloor'],energy:56,energyRange:[45,78],neighbors:['dreamy','sunshine']},
 mountain:{name:'Mountain',label:'Nature, summer & escape',tags:['nature','summer','travel'],energy:74,energyRange:[0,100],neighbors:['ocean','sunshine']},
};
// A clearly drawn sea wave is a scene, unlike the abstract night-time Wave
// preset. It still has a bounded profile and the same discovery cooldowns.
const OCEAN_PROFILE={tags:['ocean','summer','travel'],energy:68,energyRange:[45,90],neighbors:['nature','sunshine']};

// Both presets and freehand analysis already supply tags + target intensity.
// Resolve them to the same listening contract; tag order is not significant.
// Intensity distinguishes the sharper star from the driving triangle. Mountain
// themes deliberately admit quiet nature songs as well as upbeat summer songs.
function shapeListeningProfile(tags,energy){
 return [...Object.values(SHAPE_PRESETS),OCEAN_PROFILE,...Object.values(TREE_PROFILES)]
  .filter(p=>p.tags.length===tags.length&&p.tags.every(t=>tags.includes(t)))
  .sort((a,b)=>Math.abs(a.energy-(energy??a.energy))-Math.abs(b.energy-(energy??b.energy)))[0];
}

export function makePresetPoints(name){
 if(!Object.hasOwn(SHAPE_PRESETS,name))throw new RangeError(`Unknown shape: ${name}`);
 const polygon=vertices=>vertices.flatMap((a,i)=>{
  const b=vertices[(i+1)%vertices.length],steps=Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/12);
  return Array.from({length:steps},(_,j)=>({x:a.x+(b.x-a.x)*j/steps,y:a.y+(b.y-a.y)*j/steps}));
 });
 const regular=(sides,radius)=>Array.from({length:sides},(_,i)=>{const a=i*Math.PI*2/sides-Math.PI/2;return {x:250+Math.cos(a)*radius,y:215+Math.sin(a)*radius};});
 if(name==='triangle')return polygon(regular(3,175));
 if(name==='pentagon')return polygon(regular(5,170));
 if(name==='square')return polygon([{x:100,y:65},{x:400,y:65},{x:400,y:365},{x:100,y:365}]);
 if(name==='lshape')return polygon([{x:105,y:65},{x:250,y:65},{x:250,y:195},{x:395,y:195},{x:395,y:365},{x:105,y:365}]);
 if(name==='mountain')return polygon([{x:65,y:345},{x:215,y:70},{x:295,y:225},{x:355,y:145},{x:435,y:345}]);
 if(name==='capsule'){
  const arc=(cx,start)=>Array.from({length:33},(_,i)=>{const a=start+i*Math.PI/32;return {x:cx+100*Math.cos(a),y:215+100*Math.sin(a)};});
  return polygon([...arc(330,-Math.PI/2),...arc(170,Math.PI/2)]);
 }
 if(name==='star')return polygon(Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,r=i%2?79:173;return {x:250+Math.cos(a)*r,y:208+Math.sin(a)*r};}));
 return Array.from({length:144},(_,i)=>{
  const t=i/144*Math.PI*2;
  if(name==='heart')return {x:250+160*Math.sin(t)**3,y:215-10*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))};
  const r=name==='flower'?140+27*Math.cos(t*5):name==='wave'?112+18*Math.cos(t*3):155;
  return {x:250+Math.cos(t)*r*(name==='wave'?1.5:1),y:210+Math.sin(t)*r*(name==='wave'?.68:1)};
 });
}
const words = {sunshine:['sun','sunlight','sunny','sunshine','summer','beach','bright','sunset','warm','happy'],crush:['crush','flirt','butterflies','falling in love','romantic','romance'],dreamy:['dream','dreamy','float','floating','cloud','gentle','soft'],dancefloor:['dance','dancing','party','club','workout','running','energetic'],heartbreak:['sad','cry','crying','breakup','heartbreak','broken heart','lonely','miss you'],defiant:['quit','resign','angry','rage','confident','confidence','bold','rebellious','main character'],nostalgic:['nostalgia','nostalgic','school','old days','childhood','throwback','memories'], 'late-night':['night','midnight','night drive','dark'],comforting:['comfort','hug','tired','rest','healing','calm','quiet','safe'],dramatic:['dramatic','drama','cinematic','epic','anthem','powerful'],playful:['cute','fun','playful','bubblegum','sweet','sugar'],bittersweet:['bittersweet','goodbye','moving on','last time','grow up','growing up']};
const multilingualWords={
 sunshine:['阳光','晴天','夏天','夏日','海边','太阳','日落','开心','햇살','맑은','여름','바다','해변','노을','행복'],
 crush:['心动','暗恋','恋爱','喜欢你','蝴蝶','浪漫','설렘','설레','짝사랑','두근','로맨틱','사랑에'],
 dreamy:['梦幻','白日梦','漂浮','云朵','温柔','做梦','몽환','꿈','둥둥','구름','부드러'],
 dancefloor:['跳舞','舞蹈','舞曲','舞池','派对','蹦迪','运动','跑步','活力','신나는','신나','춤','댄스','파티','클럽','운동','달리'],
 heartbreak:['难过','伤心','心碎','失恋','分手','想哭','孤独','想念你','슬픈','슬프','슬퍼','이별','외로','눈물','울고','보고 싶'],
 defiant:['辞职','下班','生气','愤怒','自信','主角','叛逆','퇴사','퇴근','화나','분노','자신감','당당','주인공','반항'],
 nostalgic:['怀旧','回忆','从前','小时候','童年','放学','青春','추억','그때','옛날','어린 시절','학창','향수'],
 'late-night':['夜晚','深夜','午夜','夜车','兜风','밤','새벽','자정','드라이브'],
 comforting:['安慰','拥抱','累了','休息','治愈','平静','安心','安静','위로','포근','안아','지친','쉬고','휴식','치유','편안','조용'],
 dramatic:['戏剧','史诗','震撼','大合唱','情绪满格','벅찬','벅차','극적','웅장','강렬','대합창'],
 playful:['可爱','好玩','甜甜','糖果','甜蜜','俏皮','귀여','재밌','재미','달콤','장난','사탕'],
 bittersweet:['酸甜','苦甜','告别','再见','最后一次','长大','放下','달콤쌉싸름','쓸쓸','작별','마지막','성장','떠나보내']
};
Object.assign(MOODS,{flowers:'Flowers & blossoms',nature:'Into nature',summer:'Summer days',travel:'Wanderlust',ocean:'Sea breeze',rain:'Rainy days',winter:'Christmas & winter','women-power':"Women's empowerment"});
Object.assign(words,{
 flowers:['flower','flowers','floral','blossom','blossoms','bloom','blooming','petals','flower road'],
 'women-power':["women's empowerment",'women empowerment','female empowerment','girl power','girls power','girlpower','female solidarity','women solidarity','sisterhood','independent women','strong women','girls supporting girls'],
 nature:['tree','nature','mountain','mountains','forest','forests','woods','trees','hills','hiking','fresh air','outdoors'],
 summer:['summer','summertime','tropical','holiday','vacation'],
 travel:['travel','trip','journey','adventure','escape','wander','road trip','island','voyage'],
 rain:['rain','rainy','raining','rainfall','drizzle'],
 winter:['christmas','winter','snow','snowy','festive'],
 ocean:['ocean','sea','seaside','beach','waves','island','sailing','coast']
});
Object.assign(multilingualWords,{
 flowers:['花朵','鲜花','鮮花','开花','開花','花开','花開','花瓣','花路','花海','꽃'],
 'women-power':['女性力量','女性的力量','女性力','女性赋权','女性賦權','女性独立','女性獨立','独立女性','獨立女性','女性团结','女性團結','女性互助','女孩力量','女孩的力量','女生力量','女生的力量','女人的力量','姐妹力量','姐妹情谊','姐妹情誼','姐妹一起','女生也可以','女孩也可以','女性主义','女性主義','여성의 힘','여성 파워','여성의힘','여성 독립','여성 연대','여성연대','여성 임파워먼트','걸 파워','걸파워','당당한 여성','주체적인 여성'],
 nature:['树','自然','山','森林','树林','户外','登山','大地','草原','자연','산','숲','삼림','나무','등산','초원'],
 summer:['夏天','夏日','夏季','盛夏','暑假','热带','여름','휴가','열대'],
 travel:['旅行','旅游','出走','远方','旅途','冒险','海岛','出发','여행','떠나','모험','섬'],
 rain:['雨天','下雨','小雨','雨夜','雨声','阵雨','비 오는','비 내리는','빗소리'],
 winter:['圣诞','冬天','冬日','冬季','下雪','雪花','크리스마스','겨울','눈 오는'],
 ocean:['海洋','海岸','海滩','看海','大海','海边','海浪','海岛','海风','沙滩','바다','바닷가','해양','파도','해변','해안','섬']
});
// Normalize common mood vocabulary consistently across phrases and style modifiers.
const traditionalMoodCharacters=Object.fromEntries('陽阳 夢梦 溫温 輕轻 戀恋 動动 傷伤 過过 淚泪 獨独 愛爱 憤愤 氣气 懷怀 舊旧 憶忆 從从 時时 學学 雲云 靜静 適适 鬆松 擁拥 點点 開开 鮮鲜 團团 結结 賦赋 權权 樹树 遠远 遊游 邊边 風风 灘滩 聖圣 誕诞 歸归'.split(' ').map(pair=>[...pair]));
function normalizeFeeling(text){
 return text.normalize('NFKC').toLowerCase().replace(/[陽夢溫輕戀動傷過淚獨愛憤氣懷舊憶從時學雲靜適鬆擁點開鮮團結賦權樹遠遊邊風灘聖誕歸]/g,c=>traditionalMoodCharacters[c]).replace(/[’‘]/g,"'").replace(/\bchristmas\s+trees?\b/gi,'christmas').replace(/圣诞树/g,'圣诞').replace(/크리스마스\s*트리/g,'크리스마스').replace(/\b(?:not|no|without|avoid)\s+(?:too\s+|anything\s+)?[a-z-]+/g,'');
}
export function interpret(text='') {
 const clean=normalizeFeeling(text);
 const hasPositiveTerm=term=>{let at=-1;while((at=clean.indexOf(term,at+1))!==-1){const before=clean.slice(Math.max(0,at-5),at),after=clean.slice(at+term.length,at+term.length+12);if(term==='산'&&(/[가-힣]$/.test(before)||!/^(?:$|[^가-힣]|에|을|이|과|도|만|속|으로|들)/.test(after)))continue;if(/(?:不想|不要|不太|没有|不是|别|不)\s*$/.test(before)||/안\s*$/.test(before))continue;if(/^[^,，。.!?！？]{0,8}(?:말고|싫|않|원하지)/.test(after))continue;return true;}return false;};
 return Object.entries(words).filter(([tag,terms])=>terms.some(term=>new RegExp('\\b'+term+'\\b').test(clean))||multilingualWords[tag].some(hasPositiveTerm)).map(([tag])=>tag);
}
const themeTags=['women-power','flowers'];
const sceneTags=['nature','ocean','summer','travel','winter','rain'];
const sceneNeighbors={rain:[],winter:[],nature:['ocean'],ocean:['nature'],summer:['nature','ocean','travel'],travel:['nature','ocean']};
const textStyles=[
 {id:'dance',label:'Danceable & rhythmic',range:[55,100],target:78,tags:['dancefloor'],terms:['dance','dancing','跳舞','舞蹈','舞曲','춤','댄스']},
 {id:'fresh',label:'Fresh & breezy',range:[35,85],target:65,tags:['sunshine'],terms:['fresh','refreshing','breezy','airy','清新','清爽','清凉','轻盈','산뜻','상쾌','청량']},
 {id:'gentle',label:'Soft & calm',range:[0,54],target:32,tags:['comforting','dreamy'],terms:['gentle','soft','calm','quiet','soothing','relax','relaxing','peaceful','tranquil','温柔','舒缓','安静','平静','轻柔','放松','放空','平和','평온','잔잔','조용','부드러','편안','차분']},
 {id:'bold',label:'Bold & energetic',range:[75,100],target:86,tags:['dancefloor','defiant'],terms:['bold','loud','energetic','powerful','intense','party','club','workout','punchy','蹦迪','强烈','冲击力','炸裂','劲爆','派对','강렬','신나는','신나','파티','클럽']}
];

// Text needs a compound listening brief, not an OR-list of mood words. Keep
// concrete scenes separate from tone so "forest + fresh" cannot become romance
// merely through sunshine's neighbor tags. These are explicit editorial rules.
export function interpretFeeling(text=''){
 const clean=normalizeFeeling(text);
 const positive=term=>{
  const pattern=/^[a-z -]+$/i.test(term)?new RegExp('\\b'+term+'\\b','g'):new RegExp(term,'g');
  for(const match of clean.matchAll(pattern)){
   const before=clean.slice(Math.max(0,match.index-6),match.index),after=clean.slice(match.index+term.length,match.index+term.length+12);
   if(/(?:不想|不要|不太|没有|不是|别|不|안)\s*$/.test(before)||/^[^,，。.!?！？]{0,8}(?:말고|싫|않|원하지)/.test(after))continue;
   return true;
  }return false;
 };
 const styles=textStyles.filter(style=>style.terms.some(positive));
 const tags=[...new Set([...interpret(text),...styles.flatMap(style=>style.tags)])];
 const themes=tags.filter(tag=>themeTags.includes(tag));
 const scenes=tags.filter(tag=>sceneTags.includes(tag));
 const locations=scenes.filter(tag=>tag==='nature'||tag==='ocean');
 const primary=scenes.includes('winter')?['winter']:locations.length?locations:scenes.includes('rain')?['rain']:scenes.includes('travel')?['travel']:scenes.includes('summer')?['summer']:[];
 // Summer and travel add context to a concrete place, rather than replacing it.
 const required=scenes.filter(tag=>tag==='summer'||!primary.includes(tag));
 const tones=tags.filter(tag=>!themeTags.includes(tag)&&!sceneTags.includes(tag)&&!(primary.length&&tag==='sunshine')&&!styles.some(s=>s.tags.includes(tag)));
 const labels=[...themes.map(tag=>MOODS[tag]),...scenes.map(tag=>MOODS[tag]),...styles.map(style=>style.label),...tones.map(tag=>MOODS[tag])];
 return {tags,styles,themes,primary,required,tones,labels:[...new Set(labels)],recognized:tags.length>0};
}

// Preview estimates carry uncertainty even when neighboring examples agree.
// Keep borderline estimates out of sharply bounded listening requests.
function audioUncertainty(song){return song.listeningProfile?.status==='audio-estimated'?5+12*(1-Math.max(0,Math.min(1,song.listeningProfile.confidence??0))):0;}
function withinListeningRange(song,range){
 // Mountain's 0–100 range describes imagery, not an acoustic constraint.
 // A documented theme can match it without pretending unknown energy is zero.
 if(range[0]===0&&range[1]===100&&song.listeningProfile?.status==='imagery-only')return true;
 const margin=audioUncertainty(song);return Number.isFinite(song.energy)&&song.energy>=(range[0]===0?0:range[0]+margin)&&song.energy<=(range[1]===100?100:range[1]-margin);
}
function textCompatibility(song,brief){
 // Scene membership and a numeric intensity alone do not make a track danceable.
 if(brief.styles.some(style=>style.id==='dance')&&!song.tags.includes('dancefloor'))return 2;
 if(brief.styles.some(style=>style.id==='bold')&&!song.tags.some(tag=>['dancefloor','defiant'].includes(tag)))return 2;
 if(brief.styles.some(style=>!withinListeningRange(song,style.range)))return 2;
 // A restrained heartbreak track is not necessarily fresh and breezy.
 if(brief.styles.some(style=>style.id==='fresh')&&
  (!song.tags.some(tag=>['sunshine','playful','dreamy','comforting'].includes(tag))||
   (song.tags.some(tag=>['heartbreak','late-night','bittersweet'].includes(tag))&&!song.tags.some(tag=>['sunshine','playful'].includes(tag)))))return 2;
 if(brief.required.some(tag=>!song.tags.includes(tag)))return 2;
 if(brief.primary.length&&brief.tones.length&&!brief.tones.some(tag=>song.tags.includes(tag)||(moodNeighbors[tag]||[]).some(t=>song.tags.includes(t))))return 2;
 if(!brief.primary.length)return 0;
 if(brief.primary.some(tag=>song.tags.includes(tag)))return 0;
 return brief.primary.some(tag=>sceneNeighbors[tag].some(t=>song.tags.includes(t)))?1:2;
}
export const songArtists=song=>[...new Set([song.artistFamily||song.artist,...song.artistFamilies||[]])];
// Editorial neighbors, one hop only. Never expand neighbors recursively: a
// nature drawing may reach sunshine, but not sunshine's dance-floor neighbors.
const moodNeighbors={
 sunshine:['summer','playful','crush'],crush:['playful','dreamy','sunshine'],
 dreamy:['comforting','late-night'],dancefloor:['defiant','playful','sunshine'],
 heartbreak:['bittersweet','late-night'],defiant:['dancefloor','dramatic'],
 nostalgic:['bittersweet','comforting'],'late-night':['dreamy','bittersweet'],
 comforting:['dreamy','nostalgic'],dramatic:['defiant','heartbreak'],
 playful:['sunshine','crush','dancefloor'],bittersweet:['heartbreak','nostalgic','late-night'],
 nature:['ocean','sunshine'],summer:['ocean','sunshine'],travel:['ocean','sunshine'],
 rain:[],winter:[],ocean:['nature','summer','travel','sunshine']
};
const moodEnergy={sunshine:74,crush:60,dreamy:32,dancefloor:86,heartbreak:30,defiant:88,nostalgic:45,'late-night':40,comforting:32,dramatic:80,playful:76,bittersweet:40,winter:42,nature:70,summer:74,travel:74,ocean:68,rain:40};
// Discovery treats alternate recordings as one song. Keep the credited artist
// (not its umbrella group) so unrelated solo/subunit songs are not combined.
// This changes recommendations only; every recording stays in the library.
export function recommend(library, {text='',tags=[],shapeTags=[],era='all',artist='all',energy=null,seed=0,limit=6,recentLeads=[],recentSeen=[],currentId=null,includeInterludes=false}={}) {
 const brief=text.trim()?interpretFeeling(text):null;
 if(brief&&!brief.recognized)return [];
 const decade=parseInt(era); const wanted=[...new Set([...tags,...brief?.tags||[]])]; const shapeWanted=wanted.length?[]:[...new Set(shapeTags)];
 const cues=wanted.length?wanted:shapeWanted;
 const requiredThemes=cues.filter(tag=>themeTags.includes(tag));
 const profile=wanted.length?null:shapeListeningProfile(shapeWanted,energy);
 const nearbyTags=[...new Set(brief?.primary.length?brief.primary.flatMap(tag=>sceneNeighbors[tag]):profile?.neighbors??cues.flatMap(tag=>moodNeighbors[tag]||[]))].filter(tag=>!cues.includes(tag));
 const cueEnergy=cues.map(tag=>moodEnergy[tag]).filter(Number.isFinite);
 // Explicit feelings take precedence over conflicting drawing energy.
 const targetEnergy=brief?.styles.length?brief.styles.reduce((sum,s)=>sum+s.target,0)/brief.styles.length:!wanted.length&&Number.isFinite(energy)?energy:cueEnergy.length?cueEnergy.reduce((a,b)=>a+b,0)/cueEnergy.length:null;
 // Album interludes stay searchable in the library, but are not standalone recommendations.
 const ranked=library.filter(s=>includeInterludes||(s.listeningProfile?.status!=='non-song'&&!/^interlude\b/i.test(s.title))).filter(s=>era!=='favorites'||s.favorite===true).filter(s=>artist==='all'||s.artist===artist||songArtists(s).includes(artist)).filter(s=>!Number.isFinite(decade)||(s.year>=decade&&s.year<decade+10)).map((song,index)=>{
  const explicit=wanted.filter(t=>song.tags.includes(t));
  const shapeMatched=shapeWanted.filter(t=>song.tags.includes(t));
  const matched=[...new Set([...explicit,...shapeMatched])];
  const nearby=nearbyTags.filter(tag=>song.tags.includes(tag));
  const direct=!cues.length||cues.some(tag=>song.tags.includes(tag));
  const closeEnergy=targetEnergy!==null&&Number.isFinite(song.energy)&&Math.abs(song.energy-targetEnergy)<=22;
  // A broad label such as dreamy or dancefloor cannot bypass the shape's
  // intensity range. Apply it to every candidate, even after exhausting a pool.
  const inStyleRange=!profile||withinListeningRange(song,profile.energyRange);
  const textFit=brief?textCompatibility(song,brief):0;
  const relevance=requiredThemes.some(tag=>!song.tags.includes(tag))||!inStyleRange||textFit===2?2:brief?.primary.length?textFit:direct?0:nearby.length&&closeEnergy?1:2;
  const themeAffinity=cues.reduce((sum,tag)=>sum+(song.themeAffinity?.[tag]||0),0);
  const reliabilityPenalty=song.listeningProfile?.status==='audio-estimated'?4*(1-song.listeningProfile.confidence):0;
  const base=themeAffinity-reliabilityPenalty+explicit.length*24+shapeMatched.length*6+(targetEnergy===null||!Number.isFinite(song.energy)?0:5-Math.abs(song.energy-targetEnergy)/10)+(song.favorite?0.6:0);
  let hash=seed*137+index*31; for(const c of song.id)hash=(hash*33+c.charCodeAt(0))>>>0;
  const variety=seed ? (hash%1000)/500 : 0;
  return {song,key:discoveryKey(song),matched,explicit,nearby,relevance,affinity:base,score:base+variety};
 }).filter(item=>item.relevance<2).sort((a,b)=>a.relevance-b.relevance||b.score-a.score);
 if(!ranked.length||limit<1)return [];
 // Map old ID-based history onto song identities, including alternate versions.
 const keysById=new Map(library.map(song=>[song.id,discoveryKey(song)]));
 const historyMap=ids=>{const result=new Map();for(const id of ids){const key=keysById.get(id);if(key&&!result.has(key))result.set(key,result.size);}return result;};
 const seen=historyMap(recentSeen),led=historyMap(recentLeads),currentKey=keysById.get(currentId);
 const cooling=new Set([...led.keys()].slice(0,50));if(currentKey)cooling.add(currentKey);
 // Even after history is exhausted, stay inside this fixed mood neighborhood.
 // Artist, era and favorites remain hard filters for both matching tiers.
 const versions=new Map();
 for(const item of ranked){const previous=versions.get(item.key);if(!previous||(!previous.song.preview&&item.song.preview))versions.set(item.key,item);}
 const pool=[...versions.values()];
 const artistKey=song=>song.artistFamily||song.artist;
 const artistsById=new Map(library.map(song=>[song.id,artistKey(song)]));
 const recentArtists=new Set(recentLeads.slice(0,2).map(id=>artistsById.get(id)));
 // Unseen songs always precede repeats. After exhaustion, revisit the oldest
 // suggestions first; affinity only ranks songs at the same discovery stage.
 const exposureOrder=(a,b)=>Number(seen.has(a.key))-Number(seen.has(b.key))
  ||(seen.has(a.key)?seen.get(b.key)-seen.get(a.key):0);
 const relevanceOrder=(a,b)=>a.relevance-b.relevance;
 let leads=[...pool];
 if(leads.some(item=>item.song.preview))leads=leads.filter(item=>item.song.preview);
 if(leads.some(item=>item.key!==currentKey))leads=leads.filter(item=>item.key!==currentKey);
 leads.sort((a,b)=>Number(led.has(a.key))-Number(led.has(b.key))
  ||relevanceOrder(a,b)
  ||(led.has(a.key)?led.get(b.key)-led.get(a.key):0)
  ||exposureOrder(a,b)
  ||Number(recentArtists.has(artistKey(a.song)))-Number(recentArtists.has(artistKey(b.song)))
  ||b.score-a.score);
 const lead=leads[0],remaining=pool.filter(item=>item!==lead).sort((a,b)=>relevanceOrder(a,b)||exposureOrder(a,b)||b.score-a.score);
 const selected=[lead],counts=new Map([[artistKey(lead.song),1]]);
 // Diversify artists within each discovery stage, without choosing an old song
 // just to enforce an artist cap while fresh, relevant songs are still waiting.
 // Heard songs also take a back seat in the sidebar. Only backfill from the
 // cooldown when the chosen filters leave too few alternatives for a full mix.
 const stage=item=>cooling.has(item.key)?2:seen.has(item.key)?1:0;
 for(const priority of [0,1,2]){
  const group=remaining.filter(item=>stage(item)===priority);
  for(const cap of [2,Infinity])for(const item of group){
   if(selected.length>=limit)break;
   const key=artistKey(item.song);
   if(selected.includes(item)||(artist==='all'&&(counts.get(key)||0)>=cap))continue;
   selected.push(item);counts.set(key,(counts.get(key)||0)+1);
  }
 }
 return selected;
}
const artistAliases={BLACKPINK:'블랙핑크 black pink 粉墨',WINNER:'위너 温拿',iKON:'아이콘',EXO:'엑소 茶蛋','(G)I-DLE':'gidle idle i-dle 여자아이들 아이들 女娃',MAMAMOO:'마마무 妈妈木',Apink:'에이핑크 阿粉','Wanna One':'워너원 碗','SUPER JUNIOR':'슈퍼주니어 sj 蓝家','f(x)':'에프엑스 函数',TWICE:'트와이스 兔瓦斯',BIGBANG:'빅뱅 大爆炸',NewJeans:'뉴진스 新牛仔','TVXQ!':'동방신기 東方神起 东方神起 dbsk tohoshinki','Girls’ Generation':'소녀시대 少女时代 snsd',SHINee:'샤이니 闪闪','Red Velvet':'레드벨벳 红贝贝',BTS:'방탄소년단 防弹少年团',SEVENTEEN:'세븐틴 十七 svt',IVE:'아이브','LE SSERAFIM':'르세라핌 炽天使',aespa:'에스파 吒'};
const searchable=value=>String(value||'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
export function filterCatalog(library,{query='',artist='all',era='all'}={}){
 const decade=parseInt(era),terms=query.trim().split(/\s+/).map(searchable).filter(Boolean);
 return library.filter(s=>{
  if(era==='favorites'&&s.favorite!==true)return false;
  if(artist!=='all'&&s.artist!==artist&&!songArtists(s).includes(artist))return false;
  if(Number.isFinite(decade)&&(s.year<decade||s.year>=decade+10))return false;
  const text=searchable([s.title,s.recordingTitle,s.artist,...songArtists(s),artistAliases[s.artistFamily||s.artist],s.album,s.soundtrack,...s.searchAliases||[]].join(' '));
  return terms.every(term=>text.includes(term));
 });
}
export function browseCatalog(library,{query='',artist='all',era='all',sort='artist',page=1,pageSize=24}={}){
 const matched=filterCatalog(library,{query,artist,era}).sort((a,b)=>{const year=sort==='newest'?b.year-a.year:sort==='oldest'?a.year-b.year:0;return year||(sort==='artist'?(a.artistFamily||a.artist).localeCompare(b.artistFamily||b.artist):0)||a.title.localeCompare(b.title)||a.id.localeCompare(b.id);});
 const size=Math.max(1,Math.min(100,Math.floor(pageSize)||24)),pages=Math.max(1,Math.ceil(matched.length/size)),current=Math.max(1,Math.min(pages,Math.floor(page)||1));
 return {songs:matched.slice((current-1)*size,current*size),total:matched.length,page:current,pages};
}
export function analyzeShape(input,{meaning='auto'}={}) {
 const points=input.filter(p=>Number.isFinite(p?.x)&&Number.isFinite(p?.y)).filter((p,i,all)=>!i||Math.hypot(p.x-all[i-1].x,p.y-all[i-1].y)>.1);
 if(points.length<4)return null;
 const xs=points.map(p=>p.x),ys=points.map(p=>p.y),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);
 if(Math.max(w,h)<20)return null;
 const closed=Math.hypot(points[0].x-points.at(-1).x,points[0].y-points.at(-1).y)<Math.hypot(w,h)*.18;
 const smooth=sampleDrawing(points,closed,Math.max(w,h));
 const corners=countDrawingCorners(smooth,closed);
 const scene=meaning==='geometry'?null:meaning!=='auto'?meaning:recognizeTree(points)||(recognizeHeart(smooth,closed)?'heart':null)||outlineScene(smooth,w,h,corners,closed);
 const result=(profile,label)=>({tags:[...profile.tags],energy:profile.energy,label,scene});
 if(Object.hasOwn(TREE_PROFILES,scene))return result(TREE_PROFILES[scene],TREE_PROFILES[scene].label);
 if(scene==='heart')return result(SHAPE_PRESETS.heart,'Butterflies, in stereo');
 if(scene==='mountain')return result(SHAPE_PRESETS.mountain,'Mountains, fresh air, summer');
 if(scene==='ocean')return result(OCEAN_PROFILE,'Sea breeze, somewhere new');
 // True concentrated corners matter, not perimeter/area: jitter, narrow ovals
 // and smooth petals can have low compactness without any sharp corners.
 if(corners>=2)return result(SHAPE_PRESETS.star,'Electric edges');
 const stretched=Math.max(w,h)/Math.max(1,Math.min(w,h));
 if(!closed&&stretched>2.5)return result(SHAPE_PRESETS.wave,'Wandering wave');
 return result(SHAPE_PRESETS.circle,'Soft around the edges');
}

// Equal arc-length samples remove drawing-speed bias. A short symmetric kernel
// suppresses hand jitter without counting it as musical intensity. Raw points
// remain untouched for rendering. Bound the sample count for long scribbles.
function sampleDrawing(input,closed,scale){
 const path=closed?[...input,input[0]]:input;
 const distances=[0];for(let i=1;i<path.length;i++)distances.push(distances.at(-1)+Math.hypot(path[i].x-path[i-1].x,path[i].y-path[i-1].y));
 const length=distances.at(-1),count=Math.max(16,Math.min(512,Math.ceil(length/(scale/80)))),step=length/count;
 let segment=1;
 const sampled=Array.from({length:closed?count:count+1},(_,i)=>{
  const distance=i*step;while(segment<path.length-1&&distances[segment]<distance)segment++;
  const a=path[segment-1],b=path[segment],t=(distance-distances[segment-1])/(distances[segment]-distances[segment-1]||1);
  return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};
 });
 const at=index=>sampled[closed?(index+sampled.length)%sampled.length:Math.max(0,Math.min(sampled.length-1,index))];
 return sampled.map((_,i)=>{
  let x=0,y=0;for(let j=-2;j<=2;j++){const weight=3-Math.abs(j),p=at(i+j);x+=p.x*weight;y+=p.y*weight;}
  return {x:x/9,y:y/9};
 });
}
function countDrawingCorners(points,closed){
 const n=points.length,at=index=>points[(index+n)%n];
 const turn=(i,span)=>{const a=at(i-span),p=at(i),b=at(i+span),ux=p.x-a.x,uy=p.y-a.y,vx=b.x-p.x,vy=b.y-p.y;
  return Math.acos(Math.max(-1,Math.min(1,(ux*vx+uy*vy)/(Math.hypot(ux,uy)*Math.hypot(vx,vy)||1))));};
 const candidates=[];
 for(let i=closed?0:10;i<(closed?n:n-10);i++){
  const near=turn(i,3),wide=turn(i,10);
  // Curves turn gradually: their small-scale angle is much lower. A corner
  // concentrates most of its turn locally. Require both scales to reject noise.
  if(near>.8&&wide>.9&&near/wide>.7)candidates.push({i,angle:near});
 }
 const peaks=[];
 for(const p of candidates.sort((a,b)=>b.angle-a.angle))if(peaks.every(q=>{const gap=Math.abs(p.i-q.i);return (closed?Math.min(gap,n-gap):gap)>6;}))peaks.push(p);
 return peaks.length;
}

// Simplify noisy pointer samples before interpreting an outline. These are
// suggestions from geometry, not general-purpose object recognition.
function simplifyOutline(input,tolerance=.035){
 if(input.length<=2)return input;
 const a=input[0],b=input.at(-1),dx=b.x-a.x,dy=b.y-a.y,length2=dx*dx+dy*dy;
 let farthest=0,index=0;
 for(let i=1;i<input.length-1;i++){
  const p=input[i],t=length2?Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/length2)):0;
  const distance=Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy);
  if(distance>farthest){farthest=distance;index=i;}
 }
 return farthest>tolerance?[...simplifyOutline(input.slice(0,index+1),tolerance).slice(0,-1),...simplifyOutline(input.slice(index),tolerance)]:[a,b];
}
function outlineScene(input,w,h,corners,closed){
 if(w<30||h<20)return null;
 const minX=Math.min(...input.map(p=>p.x)),minY=Math.min(...input.map(p=>p.y));
 const normalized=input.map(p=>({x:(p.x-minX)/w,y:(p.y-minY)/h}));
 let ridge=simplifyOutline(normalized);
 if(closed){
  const ring=normalized,left=ring.reduce((best,p,i)=>p.x<ring[best].x?i:best,0),right=ring.reduce((best,p,i)=>p.x>ring[best].x?i:best,0);
  const arc=direction=>{const result=[];for(let i=left;;i=(i+direction+ring.length)%ring.length){result.push(ring[i]);if(i===right)break;}return simplifyOutline(result);};
  const a=arc(1),b=arc(-1),mean=path=>path.reduce((total,p)=>total+p.y,0)/path.length;
  ridge=mean(a)<mean(b)?a:b;const base=ridge===a?b:a;
  if(base.some(p=>p.y<.72))return null;
 }
 const xTravel=ridge.slice(1).reduce((n,p,i)=>n+Math.abs(p.x-ridge[i].x),0);
 const monotone=Math.abs(ridge.at(-1).x-ridge[0].x)/Math.max(.001,xTravel)>.82;
 const peaks=ridge.slice(1,-1).filter((p,i)=>{
  const a=ridge[i],b=ridge[i+2],dx=p.x-a.x,dy=p.y-a.y,ex=b.x-p.x,ey=b.y-p.y;
  const bend=(dx*ex+dy*ey)/(Math.hypot(dx,dy)*Math.hypot(ex,ey)||1);
  return p.y<.6&&a.y-p.y>.16&&b.y-p.y>.16&&bend<.78;
 });
 if(!closed&&corners<2&&monotone&&w/h>2.5&&ridge.length>=5&&peaks.length>=1)return 'ocean';
 if(corners>=1&&monotone&&w/h>.55&&w/h<4.5&&ridge[0].y>.65&&ridge.at(-1).y>.65&&peaks.length>=1&&peaks.length<=4)return 'mountain';
 return null;
}
export function groupMemories(songs,{order='newest'}={}) {
 const direction=order==='oldest'?1:-1;
 const groups=new Map();
 for(const song of songs){const year=Number.isInteger(song.year)?song.year:null;if(!groups.has(year))groups.set(year,[]);groups.get(year).push(song);}
 return [...groups].sort(([a],[b])=>a===null?1:b===null?-1:direction*(a-b)).map(([year,songs])=>({year,songs:songs.slice().sort((a,b)=>direction*(a.releaseDate||String(a.year)).localeCompare(b.releaseDate||String(b.year))||a.title.localeCompare(b.title))}));
}
// A gesture is an open stroke unless its endpoints actually meet. Never close a
// doodle across the canvas: that produces the large straight seam users saw.
export function prepareDrawing(input) {
 const points=input.filter((p,i)=>!i||Math.hypot(p.x-input[i-1].x,p.y-input[i-1].y)>.1);
 if(points.length<2)return {points,closed:false};
 const xs=points.map(p=>p.x),ys=points.map(p=>p.y),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);
 const closed=points.length>5&&Math.hypot(points[0].x-points.at(-1).x,points[0].y-points.at(-1).y)<Math.hypot(w,h)*.18;
 const cx=(Math.max(...xs)+Math.min(...xs))/2,cy=(Math.max(...ys)+Math.min(...ys))/2,scale=Math.min(320/(w||1),280/(h||1));
 return {closed,points:points.map(p=>({x:250+(p.x-cx)*scale,y:215+(p.y-cy)*scale}))};
}
export function smoothPath(points,closed=false) {
 if(points.length<2)return '';
 const mid=(a,b)=>`${((a.x+b.x)/2).toFixed(2)},${((a.y+b.y)/2).toFixed(2)}`;
 if(closed)return 'M'+mid(points.at(-1),points[0])+points.map((p,i)=>`Q${p.x.toFixed(2)},${p.y.toFixed(2)} ${mid(p,points[(i+1)%points.length])}`).join('')+'Z';
 return `M${points[0].x},${points[0].y}`+points.slice(1,-1).map((p,i)=>`Q${p.x.toFixed(2)},${p.y.toFixed(2)} ${mid(p,points[i+2])}`).join('')+`L${points.at(-1).x},${points.at(-1).y}`;
}
