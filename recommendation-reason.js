import {MOODS} from './engine.js?v=remaining-22';

// Explain the actual evidence used for this result, including nearby themes.
export function recommendationReason({song,matched=[],nearby=[],relevance,discovery}){
 if(discovery?.mode==='explore')return 'A few songs to explore';
 if(discovery?.mode==='catalog')return 'Matched by song or artist name.';
 const labels=tags=>tags.slice(0,2).map(tag=>MOODS[tag].toLowerCase()).join(' + ');
 const fallback='A different shade of your mix';
 if(song.listeningProfile?.status==='imagery-only'){
  const themes=matched.length?matched:nearby;
  return themes.length?(relevance===1?'Nearby theme: ':'Theme match: ')+labels(themes):fallback;
 }
 if(song.listeningProfile?.status==='audio-estimated'){
  const cues=matched.length?matched:nearby;
  return cues.length?'Similar sound: '+labels(cues):fallback;
 }
 if(relevance===1&&nearby.length)return 'Nearby feeling: '+labels(nearby);
 return matched.length?'For your '+labels(matched):fallback;
}
