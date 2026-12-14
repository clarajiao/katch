import {recommend,interpretFeeling,filterCatalog} from './engine.js?v=remaining-22';

// Strict relevance remains in recommend(). The UI may explicitly widen a search,
// but must disclose that decision instead of calling an unrelated song a match.
export function resolveDiscovery(library,options={}){
 const {text='',artist='all',era='all'}=options;
 const brief=text.trim()?interpretFeeling(text):null;
 const scopes=[{artist,era}];
 if(era!=='all')scopes.push({artist,era:'all'});
 if(artist!=='all')scopes.push({artist:'all',era});
 if(artist!=='all'&&era!=='all')scopes.push({artist:'all',era:'all'});
 const result=(matches,mode,notice,filters)=>({matches,mode,notice,filters,relaxedFilters:filters.artist!==artist||filters.era!==era});
 const blank={text:'',tags:[],shapeTags:[],energy:null};
 // Exhaust exact-intent searches before dropping any scene or theme. Widen
 // decade/favorites before artist; the controls themselves are never reset.
 for(const filters of scopes){
  const strict=recommend(library,{...options,...filters});
  if(strict.length)return result(strict,'matched','',filters);
  if(text.trim()){
   const catalog=filterCatalog(library,{query:text,...filters});
   const matches=recommend(catalog,{...options,...blank,...filters,includeInterludes:true});
   if(matches.length)return result(matches,'catalog','Matched by song or artist name.',filters);
  }
 }
 // Conflicting adjectives can leave no exact combination. Preserve the
 // concrete imagery first, and explain the wider musical range.
 const anchors=[...brief?.themes||[],...brief?.primary||[]];
 if(anchors.length){
  const related=library.filter(s=>anchors.every(tag=>s.tags.includes(tag)));
  for(const filters of scopes){
   const matches=recommend(related,{...options,...blank,...filters,tags:anchors});
   if(matches.length)return result(matches,'related','Same imagery, a wider range of moods.',filters);
  }
 }
 // Unknown text still lets the visitor explore their selected moods/drawing.
 // If those filters also have no candidates, offer a clearly labelled mix.
 for(const filters of scopes){
  const context=recommend(library,{...options,...filters,text:''});
  const matches=context.length?context:recommend(library,{...options,...blank,...filters});
  if(matches.length)return result(matches,'explore','Still getting to know this description — here are a few songs to explore.',filters);
 }
 return result([],'empty','',scopes.at(-1));
}

export const palettes=[
 {id:'pink',colors:['#f9cfdf','#f5aac9','#ee80b0','#df5792','#bf3476','#912454']},
 {id:'purple',colors:['#e5d5fa','#d0b6ee','#b896e1','#9971cd','#7951b1','#58378a']},
 {id:'blue',colors:['#cbdff9','#a6c8f2','#7ca9e9','#5489da','#356ac3','#234b97']},
 {id:'yellow',colors:['#faf0ac','#f6df7b','#eccb52','#d9b02f','#b18a20','#80611d']},
 {id:'orange',colors:['#f9d7b4','#f6b885','#ef965e','#e4753b','#c95724','#9e3e1c']},
 {id:'red',colors:['#f8d0c5','#f4aca0','#ee8577','#e55c4e','#c93d32','#9e2926']},
 {id:'green',colors:['#e1edbd','#c9df99','#aace73','#85b24f','#639039','#416c2d']},
 {id:'cyan',colors:['#c6ede8','#9bdcd6','#6ac6c2','#3eaaa9','#268d91','#196a73']}
];

// Shuffle bags use all eight palettes before refilling. At bag boundaries the
// last color is kept out of first position, including after a page reload.
export function createPaletteCycle(saved={},random=Math.random){
 const ids=palettes.map(p=>p.id);
 let remaining=Array.isArray(saved?.remaining)?[...new Set(saved.remaining)].filter(id=>ids.includes(id)):[];
 let last=ids.includes(saved?.last)?saved.last:null;
 return {next(){
  if(!remaining.length){
   remaining=[...ids];
   for(let i=remaining.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[remaining[i],remaining[j]]=[remaining[j],remaining[i]];}
  }
  if(remaining[0]===last&&remaining.length>1)[remaining[0],remaining[1]]=[remaining[1],remaining[0]];
  last=remaining.shift();return palettes.find(p=>p.id===last);
 },snapshot:()=>({remaining:[...remaining],last})};
}

export function createDiscoverySession(library,{history={},save=()=>{},seed=Math.floor(Math.random()*1000000)}={}){
 const valid=new Set(library.map(s=>s.id));
 const clean=(value,max)=>Array.isArray(value)?[...new Set(value)].filter(id=>valid.has(id)).slice(0,max):[];
 // Keep the complete, bounded catalog history. A 24-song window forgets
 // earlier picks long before a large matching collection has been explored.
 let recentLeads=clean(history?.recentLeads,library.length),recentSeen=clean(history?.recentSeen,library.length),sequence=seed;
 const snapshot=()=>({recentLeads:[...recentLeads],recentSeen:[...recentSeen]});
 const rememberLead=id=>{if(valid.has(id))recentLeads=[id,...recentLeads.filter(item=>item!==id)];};
 const rememberSeen=ids=>{recentSeen=[...new Set([...ids.filter(id=>valid.has(id)),...recentSeen])];};
 return {next(options={}){
  const request={...options,seed:++sequence,recentLeads,recentSeen};
  const resolved=options.allowFallback?resolveDiscovery(library,request):null;
  const mix=resolved?resolved.matches.map(m=>({...m,discovery:{mode:resolved.mode,notice:resolved.notice,filters:resolved.filters,relaxedFilters:resolved.relaxedFilters}})):recommend(library,request);
  if(mix.length){rememberLead((mix.find(m=>m.song.preview)||mix[0]).song.id);rememberSeen(mix.map(m=>m.song.id));save(snapshot());}
  return mix;
 },recordPlay(id){rememberLead(id);rememberSeen([id]);save(snapshot());},snapshot};
}
