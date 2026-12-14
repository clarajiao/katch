import {listeningNotes,listeningNoteContentCopy} from './listening-notes-data.js';

export const listeningNotesCopy=[
 ['Listening notes','听歌笔记','리스닝 노트'],
 ['Listen while reading','边听边读','들으면서 읽기'],
 ['Notes to come','笔记待补充','노트 준비 중'],
 ['Close listening notes','关闭听歌笔记','리스닝 노트 닫기'],
 ['A CLOSER LISTEN','换个角度，听这首歌','한 걸음 더 가까이 듣기'],
 ['Listen for','可以这样听','이렇게 들어 보세요'],
 ['What makes it distinctive','特别在哪里','어떤 점이 특별할까요'],
 ['Behind the music','谁参与了制作','음악을 만든 사람들'],
 ['Context & perspectives','背景与观点','배경과 관점'],
 ['Sources & further reading','资料与延伸阅读','자료와 더 읽을거리'],
 ['Katch’s interpretation','Katch 的听感解读','Katch의 감상 해석'],
 ['Selected credits','部分制作署名','주요 크레디트'],
 ['Editorial draft · open to discussion','编辑初稿 · 欢迎交流','에디토리얼 초안 · 의견을 나눠 주세요'],
 ['Research-informed notes by Katch, not a personal review written by Clara.','Katch 结合资料整理的听歌笔记，并非 Clara 本人撰写的乐评。','Katch가 자료를 바탕으로 정리한 노트이며, Clara가 직접 쓴 리뷰는 아니에요.'],
 ['These cues refer to the full recording; a preview may not include every moment.','听歌线索针对完整录音，试听片段可能不包含每个段落。','전체 음원을 기준으로 한 단서예요. 미리듣기에는 일부 구간이 없을 수 있어요.'],
 ['This note is still being researched.','这首歌的笔记还在整理中。','이 곡의 노트는 아직 자료를 정리하고 있어요.'],
 ['No finished analysis yet. Explore the first notes using “With listening notes” in Clara’s Picks.','完整分析尚未写好。可以在 Clara 的心头好中勾选「已有听歌笔记」，看看第一批内容。','아직 완성된 분석이 없어요. Clara의 픽에서 ‘리스닝 노트가 있는 곡’을 선택해 첫 노트들을 살펴보세요.'],
 ['With listening notes','已有听歌笔记','리스닝 노트가 있는 곡'],
 ['First edition: 18 listening notes across NewJeans, BIGBANG, BLACKPINK, ITZY and AOA. More songs await their notes.','第一辑：18 篇听歌笔记，涵盖 NewJeans、BIGBANG、BLACKPINK、ITZY 与 AOA。其他歌曲的笔记待补充。','첫 에디션은 NewJeans, BIGBANG, BLACKPINK, ITZY, AOA의 노트 18편이에요. 나머지 곡은 차례로 채워 갈 예정이에요.'],
 ['A note on style','关于风格的小补充','스타일을 읽는 작은 팁'],
 ['Girl crush, teen crush and sexy describe concepts or attitudes. R&B, house and club styles describe musical traditions. A song can draw on several at once; none is a quality score.','Girl crush、Teen crush、性感，更多描述概念或态度；R&B、house 与各类 club 风格，则有各自的音乐脉络。一首歌可以同时拥有几种特点，它们都不是好坏评分。','걸크러시, 틴크러시, 섹시는 콘셉트나 태도를 설명해요. R&B, 하우스, 클럽 스타일에는 각각 음악적 계보가 있어요. 한 곡이 여러 특징을 가질 수 있으며, 어느 것도 작품의 점수는 아니에요.'],
 ...listeningNoteContentCopy
];
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const hasListeningNote=id=>Object.hasOwn(listeningNotes,id);
export function renderListeningNote(song){
 const n=listeningNotes[song.id];
 const heading=`<div class="note-heading"><p class="eyebrow" data-no-translate>${escape(song.artist)}${song.year?` · ${escape(song.year)}`:''}</p><h2 id="notes-title" data-no-translate>${escape(song.title)}</h2></div>`;
 if(!n)return `${heading}<div class="note-pending"><h3>This note is still being researched.</h3><p>No finished analysis yet. Explore the first notes using “With listening notes” in Clara’s Picks.</p></div>`;
 const cite=(source,i)=>`<a class="note-ref" href="${escape(source.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(source.title)}" data-no-translate>[${i+1}]</a>`;
 return `${heading}<p class="note-lead">${escape(n.lead[0])}</p><p class="note-status">Editorial draft · open to discussion</p>
 <section class="note-section note-cues"><h3>Listen for</h3><p class="note-label">Katch’s interpretation</p><ul>${n.cues.map(c=>`<li>${escape(c[0])}</li>`).join('')}</ul></section>
 <section class="note-section"><h3>What makes it distinctive</h3><p class="note-label">Katch’s interpretation</p><p>${escape(n.distinct[0])}</p></section>
 <section class="note-section"><h3>Behind the music</h3><p class="note-label">Selected credits</p><p>${escape(n.credits[0])} ${(n.creditSources||[0]).map(i=>cite(n.sources[i],i)).join(' ')}</p></section>
 <section class="note-section"><h3>Context &amp; perspectives</h3><p>${escape(n.context[0])} ${n.sources.slice(1).map((s,i)=>cite(s,i+1)).join(' ')}</p></section>
 <details class="note-glossary"><summary>A note on style</summary><p>Girl crush, teen crush and sexy describe concepts or attitudes. R&B, house and club styles describe musical traditions. A song can draw on several at once; none is a quality score.</p></details>
 <section class="note-section note-sources"><h3>Sources &amp; further reading</h3><ol>${n.sources.map(s=>`<li><a href="${escape(s.url)}" target="_blank" rel="noopener noreferrer" data-no-translate>${escape(s.title)}</a></li>`).join('')}</ol></section>
 <p class="note-editorial">Research-informed notes by Katch, not a personal review written by Clara.</p>`;
}
