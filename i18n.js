import {listeningNotesCopy} from './listening-notes.js';
import {messageRows,descriptionTranslations} from './translations.js?v=continuous-preview';
import {songs} from './data.js?v=samuel-seulgi-soyeon';
import {SHAPE_PRESETS} from './engine.js?v=remaining-22';

const supportedLanguages=['en','zh','ko'];
const nativeLanguageNames={en:'English',zh:'中文',ko:'한국어'};
const copyLookup=new Map([...messageRows,...listeningNotesCopy].map(([en,zh,ko])=>[en,{zh,ko}]));
for(const song of songs){const pair=descriptionTranslations[song.id];if(pair)copyLookup.set(song.description,{zh:pair[0],ko:pair[1]});}
const lowercaseLookup=new Map([...copyLookup].map(([en,copy])=>[en.toLowerCase(),copy]));
export function resolveLanguage(preference,languages=[]) {
 if(supportedLanguages.includes(preference))return preference;
 for(const tag of Array.isArray(languages)?languages:[]){const base=String(tag).toLowerCase().split(/[-_]/)[0];if(supportedLanguages.includes(base))return base;}
 return 'en';
}
function translateMoodList(text,lang){return text.split(/( \+ |, | and )/).map(part=>[' + ', ', ',' and '].includes(part)?(part===' and '?(lang==='zh'?'与':' · '):part):translate(part,lang)).join('');}
export function translate(text,lang='en') {
 if(lang==='en'||!supportedLanguages.includes(lang))return text;
 const content=text.trim();const padded=value=>text.slice(0,text.indexOf(content))+value+text.slice(text.indexOf(content)+content.length);
 if(!content)return text;
 const exact=copyLookup.get(content)||lowercaseLookup.get(content.toLowerCase());if(exact)return padded(exact[lang]);
 let m;
 if((m=content.match(/^Showing (\d+) of (\d+) favorites$/)))return padded(lang==='zh'?`显示 ${m[1]} 首 · 共 ${m[2]} 首心头好`:`전체 최애곡 ${m[2]}곡 중 ${m[1]}곡 표시`);
 if((m=content.match(/^(\d+) songs · (\d+) artists$/)))return padded(lang==='zh'?`${m[1]} 首歌 · ${m[2]} 组艺人`:`${m[1]}곡 · 아티스트 ${m[2]}팀`);
 if((m=content.match(/^(\d+) songs? found$/)))return padded(lang==='zh'?`找到 ${m[1]} 首歌`:`${m[1]}곡 검색됨`);
 if((m=content.match(/^Page (\d+) of (\d+)$/)))return padded(lang==='zh'?`第 ${m[1]} / ${m[2]} 页`:`${m[2]}페이지 중 ${m[1]}페이지`);

 if((m=content.match(/^(\d{4})s$/)))return padded(m[1]+(lang==='zh'?' 年代':'년대'));

 if((m=content.match(/^(\d+) handpicked songs\. A little serendipity\.$/)))return padded(lang==='zh'?`精选 ${m[1]} 首歌，留一点偶然。`:`직접 고른 ${m[1]}곡에 작은 우연을 더했어요.`);

 if((m=content.match(/^(Play|Pause) (.+)$/)))return padded(lang==='zh'?`${m[1]==='Play'?'播放':'暂停'} ${m[2]}`:`${m[2]} ${m[1]==='Play'?'재생':'일시 정지'}`);
 if((m=content.match(/^Rediscovered in (\d{4})$/)))return padded(lang==='zh'?`${m[1]} 年再度翻红`:`${m[1]}년 역주행`);
 if((m=content.match(/^(.+) album cover$/)))return padded(m[1]+(lang==='zh'?' 专辑封面':' 앨범 커버'));
 if((m=content.match(/^(.+) on iTunes$/)))return padded(lang==='zh'?`在 iTunes 查看 ${m[1]}`:`iTunes에서 ${m[1]} 보기`);

 if((m=content.match(/^Listen to (.+) by (.+)$/)))return padded(lang==='zh'?`收听 ${m[2]} 的 ${m[1]}`:`${m[2]}의 ${m[1]} 듣기`);
 if((m=content.match(/^(Unsave|Save) (.+)$/)))return padded(lang==='zh'?`${m[1]==='Save'?'收藏':'取消收藏'} ${m[2]}`:`${m[2]} ${m[1]==='Save'?'저장':'저장 취소'}`);
 if((m=content.match(/^My Collection (\d+)$/)))return padded(`${translate('My Collection',lang)} ${m[1]}`);
 if((m=content.match(/^(.+) · Released (\d{4})$/)))return padded(lang==='zh'?`${m[1]} · ${m[2]} 年发行`:`${m[1]} · ${m[2]}년 발매`);
 if((m=content.match(/^For your (.+)$/)))return padded(lang==='zh'?`心情匹配：${translateMoodList(m[1],lang)}`:`${translateMoodList(m[1],lang)}에 어울려요`);
 if((m=content.match(/^Similar sound: (.+)$/)))return padded(lang==='zh'?`听感相近：${translateMoodList(m[1],lang)}`:`비슷한 사운드: ${translateMoodList(m[1],lang)}`);
 if((m=content.match(/^Theme match: (.+)$/)))return padded(lang==='zh'?`主题相关：${translateMoodList(m[1],lang)}`:`주제 관련: ${translateMoodList(m[1],lang)}`);
 if((m=content.match(/^Nearby theme: (.+)$/)))return padded(lang==='zh'?`相近主题：${translateMoodList(m[1],lang)}`:`비슷한 주제: ${translateMoodList(m[1],lang)}`);
 if((m=content.match(/^Nearby feeling: (.+)$/)))return padded(lang==='zh'?`相近心情：${translateMoodList(m[1],lang)}`:`비슷한 기분: ${translateMoodList(m[1],lang)}`);
 if((m=content.match(/^Heard: (.+)\.$/)))return padded((lang==='zh'?'听到你的心情：':'이런 기분을 찾았어요: ')+translateMoodList(m[1],lang)+(lang==='zh'?'。':'.'));
 if((m=content.match(/^(.+) · (all eras|\d{4}s)$/))){const era=m[2]==='all eras'?translate(m[2],lang):m[2].slice(0,4)+(lang==='zh'?' 年代':'년대');return padded(translateMoodList(m[1],lang)+' · '+era);}
 if((m=content.match(/^Your drawing: (.+)$/)))return padded((lang==='zh'?'你的画作：':'직접 그린 모양: ')+translate(m[1],lang));
 if((m=content.match(/^([a-z]+) feeling shape: (.+)$/))&&Object.hasOwn(SHAPE_PRESETS,m[1]))return padded(translate(SHAPE_PRESETS[m[1]].name,lang)+' · '+translateMoodList(m[2],lang));
 if((m=content.match(/^(.+) official video artwork$/)))return padded(m[1]+(lang==='zh'?' 官方视频封面':' 공식 영상 이미지'));
 if((m=content.match(/^(.+) official music video$/)))return padded(m[1]+(lang==='zh'?' 官方 MV':' 공식 뮤직비디오'));
 if((m=content.match(/^There is no wrong shape\. This is a playful way into a handpicked collection of (\d+) K-pop songs\.$/)))return padded(lang==='zh'?`没有画错的形状。随手玩一玩，走进这份精选的 ${m[1]} 首 K-pop 歌单。`:`모양에는 정답이 없어요. 직접 고른 K-pop ${m[1]}곡을 가볍게 탐색해 보세요.`);
 if(content.includes(' + ')&&!content.includes(' · '))return padded(translateMoodList(content,lang));
 if(content.includes(' · '))return padded(content.split(' · ').map(part=>translate(part,lang)).join(' · '));
 return text;
}

// Keep each rendered English source alongside its latest translation. Replacing a
// song list or status message gives us a fresh source; switching languages does not
// rebuild controls, clear user input, restart playback, or change recommendation IDs.
export function setupLanguage() {
 const select=document.querySelector('#language-select');
 const storageKey='on-repeat-language';
 const browserLanguages=()=>navigator.languages?.length?navigator.languages:[navigator.language];
 const readPreference=()=>{try{const value=localStorage.getItem(storageKey);return supportedLanguages.includes(value)?value:'auto';}catch{return 'auto';}};
 let preference=readPreference(),language=resolveLanguage(preference,browserLanguages());
 const sourceNodes=new WeakMap(),sourceAttributes=new WeakMap();
 const originalTitle=document.title,description=document.querySelector('meta[name="description"]'),originalDescription=description?.content;
 let observer,lastAnnounced;
 function translatedValue(node,key,current){let records=key===null?sourceNodes:sourceAttributes;let record=records.get(node);if(key!==null){if(!record){record=new Map();records.set(node,record);}let entry=record.get(key);if(!entry||current!==entry.last)entry={source:current,last:current};entry.last=translate(entry.source,language);record.set(key,entry);return entry.last;}if(!record||current!==record.last)record={source:current,last:current};record.last=translate(record.source,language);records.set(node,record);return record.last;}
 function localize() {
  observer?.disconnect();
  document.documentElement.lang=language==='zh'?'zh-Hans':language;
  document.title=translate(originalTitle,language);if(description)description.content=translate(originalDescription,language);
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(node){return node.parentElement?.closest('script,style,textarea,[data-no-translate]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}});
  let node;while((node=walker.nextNode())){const next=translatedValue(node,null,node.nodeValue);if(next!==node.nodeValue)node.nodeValue=next;}
  document.querySelectorAll('[aria-label],[placeholder],[title],[alt]').forEach(el=>{if(el.closest('[data-no-translate]'))return;for(const attr of ['aria-label','placeholder','title','alt']){if(!el.hasAttribute(attr))continue;const current=el.getAttribute(attr),next=translatedValue(el,attr,current);if(next!==current)el.setAttribute(attr,next);}});
  select.setAttribute('aria-label',language==='zh'?'界面语言':language==='ko'?'화면 언어':'Interface language');
  const auto=select.querySelector('[value="auto"]');auto.textContent=(language==='zh'?'自动':language==='ko'?'자동':'Auto')+' · '+nativeLanguageNames[resolveLanguage('auto',browserLanguages())];
  select.value=preference;
  if(lastAnnounced!==language){lastAnnounced=language;window.dispatchEvent(new CustomEvent('katch:languagechange',{detail:{language}}));}
  observer?.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder','title','alt']});
 }
 observer=new MutationObserver(localize);
 select.addEventListener('change',()=>{preference=select.value;language=resolveLanguage(preference,browserLanguages());try{localStorage.setItem(storageKey,preference);}catch{/* Switching still works for this visit. */}localize();});
 window.addEventListener('languagechange',()=>{if(preference==='auto'){language=resolveLanguage(preference,browserLanguages());localize();}});
 window.addEventListener('storage',e=>{if(e.key===storageKey){preference=readPreference();language=resolveLanguage(preference,browserLanguages());localize();}});
 localize();
}
