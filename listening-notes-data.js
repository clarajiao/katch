// Editorial first edition. Source facts and criticism are paraphrased; cues are Katch's interpretation.
// Strings are [English, Chinese, Korean], consumed by the existing live translation system.
const source=(title,url)=>({title,url});
const melon=(id,title)=>source(`Melon · ${title} · label notes & credits`,`https://www.melon.com/album/detail.htm?albumId=${id}`);
const notes={};
const add=(id,lead,cues,distinct,credits,context,sources)=>{notes[id]={lead,cues,distinct,credits,context,sources};};
add('hype-boy',
 ['A light touch, with a chorus that lifts.','轻盈的底色，托起忽然明亮的副歌。','가볍게 흐르다가, 후렴에서 환해지는 곡.'],
 [
 ['Follow the vocal melody as it opens out in the chorus; energy can come from singing, not only heavier drums.','跟着副歌里舒展开的旋律走：能量可以来自人声，不一定要靠更重的鼓。','후렴에서 활짝 펼쳐지는 보컬 멜로디를 따라가 보세요. 에너지는 강한 드럼뿐 아니라 노래에서도 생겨요.'],
 ['Then follow the synths underneath. The busy backing and relaxed delivery pull in different directions.','再留意下面活跃的合成器。伴奏很忙，人声却自在，两种速度感彼此牵引。','그다음 아래에서 움직이는 신스를 들어 보세요. 분주한 반주와 편안한 보컬이 서로 다른 방향으로 당겨요.']
 ],
 ['Like Attention, its freshness is a matter of balance: familiar pop and R&B ideas, with the voices easy to follow. This is a useful example of renewal through presentation rather than inventing a genre.','和 Attention 一样，它的新鲜感在于比例：熟悉的流行与 R&B 语汇，把人声放在容易听清的位置。创新也可以是重新组织熟悉的东西。','Attention처럼 신선함의 핵심은 균형이에요. 익숙한 팝과 R&B 요소 속에서 목소리가 잘 들리죠. 새 장르의 발명보다 익숙한 재료를 새롭게 배치하는 방식이에요.'],
 ['250 and Ylva Dimberg composed the song; 250 handled production. Hanni shares a lyric credit. These are song-level roles, distinct from Min Hee-jin’s overarching creative direction.','作曲署名包括 250、Ylva Dimberg，音乐制作由 250 负责，Hanni 参与作词。这些是歌曲层面的工作，与闵熙珍的整体创意企划需要分开理解。','작곡은 250과 Ylva Dimberg, 프로덕션은 250이 맡았고 하니가 작사에 참여했어요. 곡별 음악 크레디트와 민희진의 전체 크리에이티브 디렉션은 구분해서 볼 필요가 있어요.'],
 ['NME’s debut review highlights the voice-led approach while finding the EP uneven overall: a distinctive direction does not make every choice equally successful.','NME 的出道专辑乐评注意到以人声为核心的处理，同时认为专辑表现并不均衡。有辨识度，也仍然可以讨论完成度。','NME의 데뷔 음반 리뷰는 보컬 중심의 접근을 짚으면서도 음반의 완성도에는 편차가 있다고 봤어요. 뚜렷한 방향성과 모든 선택의 성공은 같은 말이 아니죠.'],
 [source('New Jeans · composition & production credits','https://musicbrainz.org/release/41ee6991-56d8-4a38-a62f-d76d17a3b5b8'),source('NME · New Jeans review','https://www.nme.com/reviews/album/newjeans-new-jeans-review-hybe-3283059'),source('Genie · New Jeans release feature','https://www.genie.co.kr/magazine/subMain?ctid=1&mgz_seq=12241')]);
add('ditto',
 ['A dance rhythm holding a wistful melody.','让舞曲的节拍，承载舍不得的心情。','춤추는 리듬 위에 남아 있는 그리움.'],
 [
 ['Notice the humming and choir-like background: a soft, almost remembered space around the voice.','留意哼唱与像合唱团一样的背景音色，声音周围仿佛留着一层回忆。','허밍과 합창 같은 배경 음색을 들어 보세요. 목소리 주위에 기억 같은 공간이 생겨요.'],
 ['Under that softness, the drum pattern keeps moving. The rhythm and the emotional temperature need not match.','柔软的旋律下面，鼓点却一直在走。节奏的活跃与情绪的安静，可以同时存在。','그 부드러움 아래 드럼은 계속 움직여요. 리듬의 활기와 감정의 온도가 꼭 같을 필요는 없어요.']
 ],
 ['Its distinctive choice is the meeting of club rhythm and intimacy. Try comparing its emotional softness with ETA’s more outward-facing energy, rather than calling both simply “chill.”','它特别的地方，是把俱乐部节奏放进亲密的情绪里。可以和 ETA 更向外的活力对照，两首歌不必都被笼统地叫作“松弛”。','클럽 리듬과 친밀한 감정의 만남이 특징이에요. ETA의 바깥으로 뻗는 에너지와 비교하면 두 곡을 모두 그저 편안한 음악이라고 부르기 어려워져요.'],
 ['Composition: 250 and Ylva Dimberg. Instrumental and programming: 250. Minji, Oohyo and The Black Skirts are among the lyricists.','作曲：250、Ylva Dimberg；伴奏与编程：250。作词者包括 Minji、Oohyo 和 The Black Skirts。','작곡은 250과 Ylva Dimberg, 연주 및 프로그래밍은 250이에요. 작사에는 민지, 우효, 검정치마 등이 참여했어요.'],
 ['The label identifies Baltimore club as a starting point. Rolling Stone also hears a connection between club rhythms and turn-of-the-millennium vocal harmonies.','官方介绍以 Baltimore club 为起点；Rolling Stone 也从中听到俱乐部节奏与世纪之交女声和声的联系。','레이블은 볼티모어 클럽을 출발점으로 설명해요. Rolling Stone도 클럽 리듬과 2000년 전후의 보컬 화음 사이의 연결을 짚었어요.'],
 [melon('11127145','OMG'),source('Rolling Stone · Ditto','https://au.rollingstone.com/music/music-lists/-48674/newjeans-ditto-48756/')]);
add('super-shy',
 ['Soft voices, restless drums.','人声轻轻说，鼓点不停跳。','부드러운 목소리, 가만있지 않는 드럼.'],
 [
 ['Follow the fast percussion first, then the light vocal. They carry different kinds of energy at once.','先追着密集的打击乐听，再单独听轻柔人声，两种能量同时存在。','빠른 타악 리듬을 먼저, 가벼운 보컬을 그다음 따라가 보세요. 서로 다른 에너지가 함께 흘러요.'],
 ['The repeated hook makes hesitation feel rhythmic. Repetition is doing emotional work as well as making the song memorable.','反复的短句，把欲言又止也变成了节奏。重复不只是为了洗脑，也在表达心情。','반복되는 훅은 망설임마저 리듬으로 만들어요. 반복은 기억에 남기 위한 장치이자 감정 표현이에요.']
 ],
 ['Quiet delivery does not mean low energy. Its appeal lies in letting a shy confession ride a dance-floor pulse without forcing a huge vocal climax.','轻声唱，不等于没有能量。它把害羞的告白放在舞池的脉搏上，不必靠一个巨大高音来证明情绪。','작게 부른다고 에너지가 낮은 건 아니에요. 거대한 고음 대신 댄스 리듬 위에 수줍은 고백을 얹는 방식이 매력이에요.'],
 ['Frankie Scoca handled instrumental and programming; composition credits include Scoca, Erika de Casier and Kristine Bogan. Danielle shares a lyric credit.','伴奏与编程由 Frankie Scoca 负责；作曲者包括 Scoca、Erika de Casier、Kristine Bogan，Danielle 参与作词。','연주와 프로그래밍은 Frankie Scoca가 맡았고, 작곡에는 Scoca, Erika de Casier, Kristine Bogan이 참여했어요. 다니엘도 작사에 이름을 올렸어요.'],
 ['Pitchfork connects its drum’n’bass and Jersey club movement to the flutter of a crush. Those styles have their own histories; the fresh element here is the combination and delivery.','Pitchfork 将 drum’n’bass 与 Jersey club 的律动联系到心动时的紧张感。这些风格都有历史，新鲜之处在组合与表达。','Pitchfork는 드럼 앤 베이스와 저지 클럽의 움직임을 설렘의 떨림과 연결해요. 기존 장르를 결합하고 표현하는 방식이 신선한 지점이에요.'],
 [melon('11281456','Get Up'),source('Pitchfork · Get Up EP · Joshua Minsoo Kim','https://pitchfork.com/reviews/albums/newjeans-get-up-ep/')]);
add('eta',
 ['A conversation carried by a bright, urgent beat.','把朋友间的急切，装进明亮的节拍。','밝고 다급한 비트에 실린 친구의 대화.'],
 [
 ['Listen for the recurring horn sound: a short instrumental phrase can be as recognizable as a sung chorus.','留意反复出现的铜管音色：很短的器乐片段，也可以像副歌一样有辨识度。','반복되는 브라스 소리를 찾아보세요. 짧은 악기 구절도 후렴만큼 강한 인상을 남길 수 있어요.'],
 ['Notice how conversational the vocals remain over the insistent rhythm. The music moves quickly without every line needing to be shouted.','节拍很急，人声却仍像在聊天。音乐可以很有冲劲，而不需要每句都喊出来。','끈질긴 리듬 위에서도 보컬은 대화처럼 들려요. 모든 문장을 외치지 않아도 음악은 힘 있게 움직일 수 있어요.']
 ],
 ['Compared with Ditto, this feels more like calling a friend into action. The shared club vocabulary produces a different social feeling, not a fixed “NewJeans mood.”','与 Ditto 相比，它更像在催朋友采取行动。同样有俱乐部音乐的语汇，却能长出不同的情绪，不是固定一种“NewJeans 氛围”。','Ditto와 비교하면 친구에게 행동하자고 재촉하는 느낌이에요. 비슷한 클럽 음악 어법도 하나의 고정된 뉴진스 분위기에 갇히지 않아요.'],
 ['250 and Ylva Dimberg composed ETA; 250 handled instrumental and programming. Sungbeen Lim (Beenzino), Gigi and Dimberg are credited for lyrics.','作曲为 250、Ylva Dimberg，伴奏与编程由 250 负责；作词包括 Sungbeen Lim（Beenzino）、Gigi 与 Dimberg。','작곡은 250과 Ylva Dimberg, 연주와 프로그래밍은 250이에요. 작사는 임성빈(Beenzino), Gigi, Dimberg가 맡았어요.'],
 ['NME frames Get Up’s dance influences as an extension of the group’s earlier sound. The relevant question is how a familiar rhythmic vocabulary is made intimate.','NME 把 Get Up 的舞曲元素看作前作声音的延伸。值得琢磨的是：熟悉的节奏语言，怎样被唱得这么亲近。','NME는 Get Up의 댄스 요소를 이전 사운드의 확장으로 봐요. 익숙한 리듬 언어를 어떻게 친근하게 만드는지 생각해 볼 수 있어요.'],
 [melon('11281456','Get Up'),source('NME · Get Up review · Rhian Daly','https://www.nme.com/reviews/album/newjeans-get-up-review-3471523')]);
add('hit-newjeans-1744448416',
 ['A cool voice over an elastic beat.','冷静的人声，弹跳的节拍。','탄력 있는 비트 위의 차분한 목소리.'],
 [
 ['Separate the low-end bounce from the electronic accents; they create motion without a wall of sound.','试着把低频的弹跳，与电子音色的小重音分开听，声音不必堆满也能让人动起来。','저음의 탄력과 전자음의 작은 강세를 나눠 들어 보세요. 소리를 가득 채우지 않아도 몸을 움직이게 해요.'],
 ['Listen to the vocal’s unhurried attitude against that bounce. Its coolness comes from contrast.','留意鼓点之上不慌不忙的演唱，它的酷感来自这种反差。','튀는 비트와 달리 서두르지 않는 보컬의 태도를 들어 보세요. 그 대비가 쿨한 느낌을 만들어요.']
 ],
 ['This is a refinement of a recognizable sound. A song can be satisfying because it sharpens an identity, even when it is not the group’s biggest stylistic departure.','它更像一次对自身声音的打磨。一首歌可以因为把风格做得更准确而好听，不必每次都完成巨大的转型。','이미 알아볼 수 있는 사운드를 다듬는 곡이에요. 큰 변신이 아니어도 자기 색을 더 정확하게 표현하는 것만으로 매력적일 수 있어요.'],
 ['Produced by 250. The label describes a Miami bass foundation; songwriting is collaborative, with Sarah Aarons and other writers also credited.','音乐制作：250。官方说明以 Miami bass 为基础；歌曲由多人共同创作，署名也包括 Sarah Aarons 等作者。','프로덕션은 250이 맡았어요. 레이블은 마이애미 베이스를 바탕으로 설명하며, Sarah Aarons 등 여러 작가가 함께 참여했어요.'],
 ['NME found the single’s approach comparatively safe. That offers a useful distinction between a strong signature and a radical new direction.','NME 认为这次单曲的选择相对稳妥。这也提供了一个角度：鲜明的个人风格，与激进的新方向，不是同一回事。','NME는 이번 싱글의 선택을 비교적 안전하다고 봤어요. 강한 개성과 급진적인 새 방향을 구분해 볼 만해요.'],
 [melon('11475749','How Sweet'),source('NME · How Sweet / Bubble Gum review','https://www.nme.com/reviews/track/newjeans-how-sweet-bubble-gum-review-3760589')]);
add('hit-newjeans-1744448549',
 ['Air between the instruments.','让乐器之间，也有空气。','악기 사이에 남겨 둔 공기.'],
 [
 ['Follow the simple drum pattern, then the guitar and sustained synth background. Space helps each layer stay legible.','先听简单的鼓型，再听吉他和持续铺开的合成器，留白让每一层更容易被辨认。','단순한 드럼 패턴 다음에 기타와 길게 깔리는 신스를 들어 보세요. 여백 덕분에 각 층이 또렷해져요.'],
 ['Notice how gently the voices sit inside that texture. The interest is in small changes of color, not a sudden explosive drop.','人声轻轻嵌在这些音色里，有趣的是细小的色彩变化，不是突然炸开的 drop。','보컬은 그 질감 안에 부드럽게 자리해요. 갑자기 터지는 드롭보다 작은 음색 변화가 재미를 만들어요.']
 ],
 ['Its freshness is tactile: light, rounded sounds that invite repeat listening. “Easy listening” describes the result, not an absence of arranging decisions.','它的清爽更像一种触感：轻、圆润、愿意反复靠近。“好入耳”是编排产生的结果，不代表没有设计。','신선함이 촉감처럼 다가와요. 가볍고 둥근 소리가 다시 듣게 하죠. 편하게 들린다는 건 편곡의 선택이 없다는 뜻이 아니에요.'],
 ['Produced by 250; written with Oscar Bell and Sophie Simmons. The release notes specifically identify guitar, pad synths and a simple drum pattern.','由 250 制作，并与 Oscar Bell、Sophie Simmons 共同作曲。发行说明特别提到了吉他、铺底合成器和简单鼓型。','250이 프로듀싱하고 Oscar Bell, Sophie Simmons와 함께 작곡했어요. 발매 소개에는 기타, 패드 신스, 단순한 드럼 패턴이 명시돼 있어요.'],
 ['Read it alongside How Sweet: the paired songs show how a consistent vocal identity can sit in different rhythmic surroundings.','和 How Sweet 放在一起听，会更容易发现：相似的人声气质，可以放进不同的节奏环境。','How Sweet와 나란히 들으면, 비슷한 보컬의 개성이 다른 리듬 환경에서도 유지되는 방식을 볼 수 있어요.'],
 [melon('11475749','How Sweet'),source('Nylon · How Sweet single review','https://www.nylon.com/entertainment/newjeans-how-sweet-review-hybe-drama')]);
add('hit-newjeans-1750576834',
 ['An older dance vocabulary, worn lightly.','把旧日舞步，穿得轻盈。','지난 시절의 댄스 어법을 가볍게 입다.'],
 [
 ['Listen for the swinging, bouncing drum feel associated with new jack swing, rather than an evenly marching pulse.','留意 new jack swing 那种有摆动、会弹跳的鼓感，而不是齐步走般均匀的脉搏。','일정하게 행진하는 박자와 다른, 뉴 잭 스윙 특유의 흔들리고 튀는 드럼 감각을 들어 보세요.'],
 ['The softer vocal delivery changes how that retro rhythm feels: buoyant rather than aggressively punchy.','柔和的演唱改变了复古节奏的触感，像浮起来，而不是一下下猛击。','부드러운 보컬은 복고 리듬의 촉감을 바꿔요. 세게 밀어붙이기보다 가볍게 떠오르는 느낌이에요.']
 ],
 ['This is a conversation with an existing tradition. Its appeal is not that new jack swing is new, but how NewJeans gives it their own vocal scale and atmosphere.','它是在与已有传统对话。不是 new jack swing 本身新，而是 NewJeans 给它换上了自己的演唱尺度与空气感。','이미 존재하는 전통과 대화하는 곡이에요. 뉴 잭 스윙이 새로운 것이 아니라, 뉴진스의 보컬과 분위기로 다시 들려주는 점이 매력이에요.'],
 ['250 produced the track. Pharrell Williams shares writing credits through its use of material from Manami’s Back of My Mind; that is different from calling him the sole producer.','音乐制作由 250 负责。歌曲使用了 Manami 的 Back of My Mind 中的素材，Pharrell Williams 因此有创作署名；这不等于他是唯一制作人。','프로덕션은 250이 맡았어요. Manami의 Back of My Mind 소재를 사용해 Pharrell Williams도 창작 크레디트에 올라 있지만, 그가 단독 프로듀서라는 뜻은 아니에요.'],
 ['Yonhap relays ADOR’s new jack swing description; Stereogum likewise places the sound in an early-1990s dance-pop lineage.','韩联社转述了 ADOR 对 new jack swing 的定位；Stereogum 也把它放在九十年代初舞曲流行的脉络中。','연합뉴스는 ADOR의 뉴 잭 스윙 설명을 전했고, Stereogum도 1990년대 초 댄스 팝의 계보에서 곡을 바라봐요.'],
 [source('Bugs · Supernatural · label notes & credits','https://music.bugs.co.kr/album/4102781'),source('Yonhap · Supernatural release background','https://en.yna.co.kr/view/AEN20240621003900315'),source('Stereogum · Supernatural','https://lede-v2.stereogum.com/2269088/newjeans-supernatural-prod-pharrell/music')]);
add('lies',
 ['Heartbreak with a dance-floor engine.','伤心的旋律，也可以一路向前。','실연의 멜로디를 밀어 나가는 댄스 비트.'],
 [
 ['Follow the repeating piano figure as the beat grows around it: one small motif anchors the whole emotional world.','留意循环的钢琴动机，鼓点逐渐围绕它展开，小小一段旋律撑起整首歌的情绪世界。','반복되는 피아노 구절 주위로 비트가 붙는 방식을 들어 보세요. 작은 모티프가 곡의 감정을 지탱해요.'],
 ['Compare the rapid rap delivery with the melodic chorus. Their contrast gives the hook room to land.','比较快速说唱与旋律化副歌的区别，正是这种反差，让副歌落下时更鲜明。','빠른 랩과 멜로디 중심의 후렴을 비교해 보세요. 그 대비가 훅을 더욱 선명하게 만들어요.']
 ],
 ['The useful innovation lens is synthesis: a breakup song can retain pop immediacy while moving like dance music. Familiar parts become a recognizable group identity.','这里值得看的创新是融合：分手歌保留流行旋律的直接，又像舞曲一样向前。熟悉的部分，拼出了鲜明的团体身份。','여기서 볼 만한 혁신은 결합이에요. 이별 노래의 직접적인 멜로디와 댄스 음악의 추진력이 만나 그룹의 정체성을 만들어요.'],
 ['G-DRAGON is credited as composer and lyricist. YG describes the song as originally intended for his solo project before becoming a BIGBANG title track.','G-DRAGON 是作曲与作词者。YG 的介绍提到，它原本为他的个人作品准备，后来成为 BIGBANG 的主打歌。','G-DRAGON이 작곡과 작사를 맡았어요. YG에 따르면 원래 그의 솔로 작업을 위해 준비했다가 BIGBANG의 타이틀곡이 됐어요.'],
 ['This is why track-specific credits matter: “a BIGBANG sound I love” does not automatically mean “a TEDDY composition.”','所以制作人要逐首核对：“我喜欢的 BIGBANG 味道”，并不自动等于“TEDDY 作曲”。','그래서 곡별 크레디트가 중요해요. 좋아하는 BIGBANG의 색깔이 곧 TEDDY의 작곡을 뜻하지는 않아요.'],
 [source('YG · ALWAYS release notes','https://www.ygfamily.co.kr/en/artists/bigbang/discography/270'),source('The Bias List · BIGBANG retrospective','https://thebiaslist.com/2026/06/02/bigbang-a-career-in-song-ratings/')]);
add('haru-haru',
 ['A piano melody that makes the beat ache.','钢琴一响，节拍也有了心事。','피아노가 울리면 비트에도 그리움이 생겨요.'],
 [
 ['Hold onto the piano line while the rhythm moves forward. The melody carries sadness even when the beat invites movement.','抓住钢琴线条，再听节奏往前走。身体想动，旋律却仍然是伤心的。','리듬이 앞으로 나가도 피아노 선율을 놓치지 말아 보세요. 몸은 움직이고 싶지만 멜로디에는 슬픔이 남아요.'],
 ['Hear the handover from lower, more spoken rap to the chorus’s open singing: emotional scale changes with the voice.','留意偏低、接近诉说的 rap，怎样交给打开的人声副歌。音色的变化，也在改变情绪的尺寸。','낮고 말하듯 흐르는 랩이 활짝 열린 후렴으로 넘어가는 순간을 들어 보세요. 목소리에 따라 감정의 크기가 바뀌어요.']
 ],
 ['It joins dance momentum to melodrama without treating either as a joke. The piano supplies continuity while different voices stage different responses to loss.','它认真地把舞曲推进感与情节剧式的伤感放在一起。钢琴维持连贯，不同的人声则像失去之后不同的反应。','댄스의 추진력과 멜로드라마의 감정을 진지하게 결합해요. 피아노가 흐름을 이어 주고 서로 다른 목소리가 상실에 대한 다른 반응을 보여 줘요.'],
 ['G-DRAGON and Japanese producer DAISHI DANCE collaborated on this song. YG’s Stand Up notes place their partnership within a wider, multi-producer album.','这首歌由 G-DRAGON 与日本制作人 DAISHI DANCE 合作。YG 的 Stand Up 介绍，也说明整张专辑有多位制作人参与。','G-DRAGON과 일본 프로듀서 DAISHI DANCE가 협업한 곡이에요. YG의 Stand Up 소개에서도 여러 프로듀서가 참여한 음반임을 확인할 수 있어요.'],
 ['Rolling Stone emphasizes the combination of piano-driven dance music and the members’ contrasting emotional performances.','Rolling Stone 特别关注钢琴舞曲底色，以及成员们彼此不同的情绪表达。','Rolling Stone은 피아노 중심의 댄스 음악과 멤버들의 대조적인 감정 표현에 주목했어요.'],
 [source('YG · Stand Up release notes','https://www.ygfamily.com/en/artists/bigbang/discography/276'),source('Rolling Stone · Haru Haru','https://au.rollingstone.com/music/music-lists/-48674/bigbang-haru-haru-48768/')]);
add('loser',
 ['A restrained beat leaves room for vulnerability.','节拍退后一点，脆弱就走近一点。','절제된 비트가 연약함을 드러내는 곡.'],
 [
 ['Notice how the pulse remains steady while the voices sound exposed. Restraint can hold attention as strongly as a drop.','留意稳定的脉搏，与毫无遮掩般的人声。克制也能像 drop 一样抓住注意力。','안정적인 박자와 드러난 듯한 목소리를 함께 들어 보세요. 절제도 드롭만큼 강하게 시선을 붙들 수 있어요.'],
 ['Compare the rap and sung sections as different kinds of confession, rather than only “rapper versus vocalist.”','把说唱与演唱段落听成不同方式的自白，而不只是“rapper 对 vocal”。','랩과 노래를 단순한 역할 분담보다 서로 다른 방식의 고백으로 들어 보세요.']
 ],
 ['The contrast with BANG BANG BANG is revealing: the same production circle can make both spectacle and self-doubt. A producer’s signature is larger than one loud sound.','和 BANG BANG BANG 对照会很有意思：相近的创作班底，也能写热闹和自我怀疑。制作人的特点，不是一种固定的大音量。','BANG BANG BANG과 비교하면 흥미로워요. 비슷한 창작진이 화려함과 자기 의심을 모두 만들죠. 프로듀서의 개성은 한 가지 강한 소리보다 넓어요.'],
 ['Composition: TEDDY and TAEYANG. Lyrics: TEDDY, T.O.P and G-DRAGON. Arrangement: TEDDY.','作曲：TEDDY、TAEYANG；作词：TEDDY、T.O.P、G-DRAGON；编曲：TEDDY。','작곡은 TEDDY와 TAEYANG, 작사는 TEDDY·T.O.P·G-DRAGON, 편곡은 TEDDY예요.'],
 ['Contemporary coverage connected the song to BIGBANG’s melancholy R&B and hip-hop side. That context is more precise than treating all of their work as party music.','当时的报道将它联系到 BIGBANG 忧郁的 R&B 与 hip-hop 一面，比把他们的歌一概当成派对音乐更准确。','당시 보도는 BIGBANG의 우울한 R&B와 힙합 감성에 주목했어요. 이들의 음악을 모두 파티 음악으로 묶는 것보다 정확한 맥락이에요.'],
 [source('Financial News · original LOSER credit announcement','https://www.fnnews.com/news/201504281043144041'),source('YG LIFE · contemporary LOSER coverage','https://yg-life.com/archives/50384?lang=en')]);
add('hit-bigbang-1313176083',
 ['The jolt is part of the hook.','突然一转，也能成为记忆点。','갑작스러운 전환 자체가 훅이 되는 곡.'],
 [
 ['Compare the forward drive of the verse with the heavier, more spacious title refrain. The perceived pace changes sharply.','比较主歌向前冲的感觉，与歌名口号段落更重、更疏的落点，体感速度会突然改变。','앞으로 달리는 벌스와 더 무겁고 성긴 제목 후렴을 비교해 보세요. 체감 속도가 확 바뀌어요.'],
 ['Treat the short shouted phrase like a rhythmic instrument. It invites a crowd to answer immediately.','把简短的喊唱当成一种节奏乐器，它让人群几乎不用思考就能接上。','짧은 구호를 리듬 악기처럼 들어 보세요. 관객이 바로 응답하도록 만드는 장치예요.']
 ],
 ['Its force comes from arranging contrast, not simply keeping everything loud. The abrupt shift can feel thrilling or jarring; both reactions describe the same compositional decision.','冲击力来自段落反差，不只是全程很响。突然转向可以让人兴奋，也可能让人觉得突兀，两种反应指向同一个编排选择。','힘은 계속 큰 소리를 내는 데보다 구간의 대비에서 나와요. 급격한 전환은 짜릿하거나 낯설 수 있는데, 둘 다 같은 구성에 대한 반응이에요.'],
 ['The label-distributed recording credits TEDDY and G-DRAGON for composition, TEDDY for arrangement, and TEDDY, G-DRAGON and T.O.P for lyrics.','厂牌发布的录音署名：TEDDY、G-DRAGON 作曲，TEDDY 编曲，TEDDY、G-DRAGON、T.O.P 作词。','레이블 배포 음원의 크레디트는 작곡 TEDDY·G-DRAGON, 편곡 TEDDY, 작사 TEDDY·G-DRAGON·T.O.P예요.'],
 ['Listen alongside LOSER to hear how a shared creative team can organize energy in almost opposite ways.','和 LOSER 接着听，可以比较同一创作圈怎样用几乎相反的方式组织能量。','LOSER와 이어서 들으면 같은 창작진이 거의 반대 방식으로 에너지를 구성하는 모습을 비교할 수 있어요.'],
 [source('YG · BANG BANG BANG recording credits','https://www.youtube.com/watch?v=r_6ekIR_OQo'),source('Fuse · contemporary review (archived by BIGBANG Music)','https://bigbangmusic.de/index.php/fuse-listen-to-bigbang-s-trappy-new-banger-bang-bang-bang')]);
add('hit-blackpink-1313151083',
 ['Confidence through empty space.','留白，也可以很有气场。','여백으로 만드는 자신감.'],
 [
 ['Try following the whistle motif and bass separately. With fewer competing sounds, a small gesture becomes conspicuous.','把口哨动机与低音分别听一遍。没有很多声音争抢，小小的动作也会很显眼。','휘파람 모티프와 베이스를 따로 따라가 보세요. 경쟁하는 소리가 적을수록 작은 움직임도 눈에 띄어요.'],
 ['Notice the contrast between conversational rap and more melodic passages. Character comes from delivery as much as volume.','留意聊天般的说唱与旋律段落的区别。个性不只来自音量，也来自怎样开口。','말하듯 흐르는 랩과 멜로디 구간의 대비를 들어 보세요. 개성은 음량만큼이나 전달 방식에서 나와요.']
 ],
 ['“Girl crush” can describe an attitude and visual concept, not a single genre. Here, swagger is achieved with restraint: an instructive contrast to BLACKPINK’s maximalist singles.','Girl crush 更接近态度与视觉概念，不是一种固定曲风。这首歌靠克制建立气场，正好可以和 BLACKPINK 更铺张的单曲对照。','걸크러시는 하나의 장르라기보다 태도와 비주얼 콘셉트에 가까워요. 이 곡은 절제로 자신감을 만들어, BLACKPINK의 더 화려한 싱글과 좋은 대비를 이뤄요.'],
 ['The songwriting team includes TEDDY, FUTURE BOUNCE and Bekuh BOOM. This is collaborative production, not a one-person explanation of the group’s identity.','创作署名包括 TEDDY、FUTURE BOUNCE、Bekuh BOOM。团体的声音来自合作，不能只用一个名字概括。','창작진에는 TEDDY, FUTURE BOUNCE, Bekuh BOOM이 포함돼요. 그룹의 사운드는 협업의 결과이므로 한 사람만으로 설명할 수는 없어요.'],
 ['In The Korea Herald, producer Azodi explains how the sparse arrangement prioritizes the instrumental hook. That is a concrete production reason for its immediate recognizability.','The Korea Herald 采访的制作人 Azodi 指出，稀疏的编排把器乐 hook 放在优先位置。这让“一听就认得”有了具体的制作解释。','The Korea Herald 인터뷰에서 프로듀서 Azodi는 성긴 편곡이 악기 훅을 우선한다고 설명해요. 곧바로 알아듣게 되는 데에는 구체적인 제작 선택이 있어요.'],
 [source('Apple Music · WHISTLE credits','https://music.apple.com/tt/song/1315917629'),source('The Korea Herald · BLACKPINK production analysis with Azodi','https://www.koreaherald.com/article/2354982')]);
add('lovesick-girls',
 ['A big chorus with a vulnerable center.','副歌很大，里面却是柔软的。','큰 후렴 안에 담긴 연약한 마음.'],
 [
 ['Listen to the acoustic-guitar color against the electronic pulse. The texture connects personal confession with a communal dance song.','听木吉他的色彩怎样与电子节拍并存，把私人的告白连到可以一起跳舞的歌里。','어쿠스틱 기타의 색과 전자 비트가 공존하는 방식을 들어 보세요. 개인적인 고백이 함께 춤출 수 있는 노래로 이어져요.'],
 ['The chorus is a singable melodic release. Compare that with the more instrument-led hook of WHISTLE.','副歌是可以一起唱的旋律释放，和 WHISTLE 以器乐动机为重心的 hook 对照着听。','후렴은 함께 부를 수 있는 멜로디로 풀려나요. 악기 모티프가 중심인 WHISTLE의 훅과 비교해 보세요.']
 ],
 ['The interesting move is emotional breadth within a recognizable identity. Strength and hurt coexist; a confident group concept does not require every song to sound invulnerable.','有意思的是，在鲜明身份里打开更宽的情绪。力量与受伤可以共存，自信的概念不要求每首歌都坚不可摧。','뚜렷한 정체성 안에서 감정의 폭을 넓힌 점이 흥미로워요. 강함과 상처가 함께 있고, 자신감 있는 콘셉트라고 늘 무적일 필요는 없어요.'],
 ['Jisoo and Jennie share lyric credits. The wider writing and production team also includes TEDDY, 24 and R.Tee, among others.','Jisoo 与 Jennie 都参与作词；更完整的创作与制作团队还包括 TEDDY、24、R.Tee 等人。','지수와 제니가 작사에 참여했어요. 더 넓은 창작·제작진에는 TEDDY, 24, R.Tee 등도 포함돼요.'],
 ['TIME singled out the track in its 2020 K-pop selections. Its discussion also notes how this album makes space for sounds beyond the group’s hardest-hitting singles.','TIME 在 2020 年 K-pop 选曲中提到了它；对专辑的讨论也注意到，这张作品不只有最强硬的一面。','TIME은 2020년 K-pop 선정곡으로 이 곡을 꼽았어요. 음반에 대한 논의에서도 강한 싱글 외의 다양한 사운드를 짚었어요.'],
 [source('TIME · The Album: songwriting and musical range','https://time.com/5896487/blackpink-the-album/'),source('TIME · 2020 K-pop selections','https://time.com/5920059/best-kpop-2020/'),source('YG · Lovesick Girls official recording','https://www.youtube.com/watch?v=dyRsYk0LyA8')]);
add('hit-blackpink-1644440674',
 ['A violin loop becomes a statement.','一段小提琴，变成鲜明的宣言。','바이올린 루프가 선언이 되는 순간.'],
 [
 ['Follow the violin figure as a repeating hook, not as background decoration. Its recurrence makes the track instantly identifiable.','把小提琴片段当成反复出现的 hook 来听，而不只是背景装饰。它不断回来，塑造了歌曲的识别度。','바이올린을 배경 장식이 아닌 반복되는 훅으로 들어 보세요. 되돌아오는 구절이 곡의 정체성을 만들어요.'],
 ['Then listen to the rap rhythm against that loop: the voices provide changing emphasis over a familiar frame.','再听说唱节奏怎样贴着循环移动：框架熟悉，人声不断更换重心。','그 루프 위의 랩 리듬을 들어 보세요. 익숙한 틀 위에서 목소리가 강세를 계속 바꿔요.']
 ],
 ['Borrowing older music is not automatically innovation. The interesting question is what the sample does here: it gives hip-hop swagger a deliberately theatrical setting.','使用古典素材并不自动等于创新。值得看的是素材在这里做了什么：它给 hip-hop 的气场搭了一个戏剧性的舞台。','오래된 음악을 가져오는 것 자체가 혁신은 아니에요. 여기서는 샘플이 힙합의 자신감에 연극적인 무대를 만들어 준다는 점을 볼 수 있어요.'],
 ['Composition: TEDDY and 24; arrangement: 24. The violin material draws on Paganini’s La campanella.','作曲：TEDDY、24；编曲：24。小提琴素材来自帕格尼尼的 La campanella。','작곡은 TEDDY와 24, 편곡은 24예요. 바이올린 소재는 파가니니의 La campanella에서 가져왔어요.'],
 ['NME reads Born Pink as a consolidation of identity, while TIME asks for more evolution. Recognizability and reinvention are useful, separate questions to bring to this song.','NME 将 Born Pink 理解为巩固身份，TIME 则希望看到更多演变。可以把“够不够有辨识度”和“有没有突破”分开讨论。','NME는 Born Pink를 정체성의 강화로, TIME은 더 많은 진화가 필요한 작품으로 봐요. 알아볼 수 있는 개성과 새로운 변화는 따로 질문할 수 있어요.'],
 [source('YG · Shut Down credits','https://www.youtube.com/watch?v=950BdJKBhGo'),source('NME · Born Pink review','https://www.nme.com/reviews/album/blackpink-born-pink-review-3315781'),source('TIME · Born Pink analysis','https://time.com/6214390/blackpink-born-pink-analysis/')]);
add('itzy-wannabe',
 ['Self-assertion you can move to.','把“做自己”，唱成身体的动作。','몸으로 따라갈 수 있는 자기 선언.'],
 [
 ['Notice the crisp attacks in the vocal delivery: words can work like percussion as well as melody.','留意人声利落的起音，字句既是旋律，也像打击乐一样落下。','보컬이 또렷하게 치고 들어오는 순간을 들어 보세요. 말은 멜로디이면서 타악기처럼 작동해요.'],
 ['Compare the insistent verses with the more open chorus. A change in melodic shape makes the self-assertion feel collective.','比较主歌的紧迫感与更打开的副歌，旋律形状的变化，让个人宣言变得可以一起唱。','밀어붙이는 벌스와 더 열린 후렴을 비교해 보세요. 멜로디의 변화가 개인의 선언을 함께 부를 수 있게 만들어요.']
 ],
 ['“Teen crush” is useful shorthand for the youthful confidence, not a strict musical genre. Here the personality lives in accents, delivery and choreography working together.','Teen crush 可以帮助描述青春、自信的概念，但不是严格的音乐类型。它的个性来自重音、演唱和编舞的协同。','틴크러시는 젊고 당당한 콘셉트를 설명하는 말이지 엄격한 음악 장르는 아니에요. 강세, 보컬 전달, 안무가 함께 개성을 만들어요.'],
 ['Composition is credited to GALACTIKA’s 별들의전쟁 and 우빈; the official instrumental credits team GALACTIKA for arrangement.','作曲署名为 GALACTIKA 的 별들의전쟁 与 우빈；官方伴奏音源署名 team GALACTIKA 编曲。','작곡은 GALACTIKA의 별들의전쟁과 우빈, 공식 인스트루멘털의 편곡 크레디트는 team GALACTIKA예요.'],
 ['TIME places WANNABE in ITZY’s run of self-empowerment songs and notes its widely shared shoulder choreography. The dance helps make the musical accents visible.','TIME 把 WANNABE 放在 ITZY 自我赋权的作品脉络中，也提到了广为传播的肩部舞蹈。舞蹈把音乐里的重音变得可见。','TIME은 이 곡을 ITZY의 자기 확신을 담은 노래들과 연결하고 널리 퍼진 어깨 안무도 언급해요. 춤은 음악의 강세를 눈에 보이게 만들어요.'],
 [source('JYP · WANNABE recording credits','https://www.youtube.com/watch?v=xgiN9zNZCuM'),source('TIME · ITZY in its 2020 K-pop selections','https://time.com/5920059/best-kpop-2020/'),source('JYP · WANNABE instrumental credits','https://www.youtube.com/watch?v=n7BTTe9vJMs')]);
add('itzy-not-shy',
 ['The confession is already in motion.','还没告白完，身体已经向前。','고백하는 순간부터 이미 움직이는 곡.'],
 [
 ['Follow the repeated saxophone figure; its bright bite adds urgency before you even follow the words.','追着反复的萨克斯片段听，它明亮而有棱角的声音，在听懂词之前就制造了急切。','반복되는 색소폰 구절을 따라가 보세요. 밝고 날카로운 음색이 가사를 따라가기 전부터 다급함을 만들어요.'],
 ['Listen to the group-name call as a rhythmic answer. The chant and melody take turns claiming the foreground.','把团名的呼喊当成节奏上的回应，口号与旋律交替站到前面。','그룹 이름을 외치는 소리를 리듬의 응답처럼 들어 보세요. 구호와 멜로디가 번갈아 전면에 나와요.']
 ],
 ['The song turns a hesitant subject—a crush—into decisive action. Its freshness is in the attitude of the arrangement, not in needing every ingredient to be unprecedented.','它把原本容易犹豫的心动，变成果断的行动。新鲜感在编排的态度里，不需要每个元素都前所未有。','망설이기 쉬운 짝사랑을 단호한 행동으로 바꿔요. 모든 재료가 전례 없을 필요 없이 편곡의 태도에서 신선함이 생겨요.'],
 ['Composed by Kobee and Charlotte Wilson. J.Y. Park wrote the lyrics and shares arrangement credits with Kobee and earattack.','Kobee、Charlotte Wilson 作曲；J.Y. Park 作词，并与 Kobee、earattack 共同编曲。','Kobee와 Charlotte Wilson이 작곡했어요. J.Y. Park가 작사하고 Kobee, earattack과 함께 편곡에 참여했어요.'],
 ['The label’s release notes highlight an uptempo R&B dance track driven by saxophone and fast beats. “Teen crush” describes its presentation, not that full musical recipe.','发行说明强调萨克斯与快速节拍推动的 R&B 舞曲。Teen crush 描述的是它的呈现气质，不能替代具体的音乐配方。','발매 소개는 색소폰과 빠른 비트의 업템포 R&B 댄스곡이라고 설명해요. 틴크러시는 표현의 분위기를 말하며 음악적 구성을 모두 설명하지는 못해요.'],
 [melon('10476630','Not Shy'),source('laut.de · Not Shy review · Yannik Gölz','https://laut.de/ITZY/Alben/Not-Shy-114912')]);
add('disc-aoa-1085466017',
 ['A small groove can carry a strong presence.','不需要很大声，也能让人移不开耳朵。','작은 그루브가 만드는 강한 존재감.'],
 [
 ['Listen for the rounded keyboard chords and vocal handovers. The song’s pull is in its measured movement.','听圆润的键盘和弦，以及成员间的人声接力。吸引力在有分寸的移动里。','둥근 건반 화음과 보컬이 이어지는 순간을 들어 보세요. 곡의 끌림은 절제된 움직임에 있어요.'],
 ['Notice breathy delivery alongside the firmer rhythmic pulse: softness can be active, not passive.','留意带气息的演唱与更明确的节拍并存，柔软也可以很主动。','숨결 섞인 보컬과 분명한 박자를 함께 들어 보세요. 부드러움도 수동적이지 않고 적극적일 수 있어요.']
 ],
 ['The “sexy” concept is only one layer. Musically, repeatable hooks, controlled pacing and vocal texture explain more than that label alone.','“性感”只是其中一层。音乐上，可反复记住的动机、克制的推进与人声音色，比一个概念标签解释得更多。','섹시 콘셉트는 한 겹일 뿐이에요. 반복되는 훅, 절제된 진행, 보컬 질감을 보면 음악을 더 구체적으로 이해할 수 있어요.'],
 ['FNC’s official release description credits Brave Brothers’ writing. Contemporary production coverage also identifies Elephant Kingdom and Chakun as collaborators.','FNC 的官方发行介绍提到 Brave Brothers 的创作，当时的制作报道也列出了 Elephant Kingdom、Chakun 的参与。','FNC 공식 발매 소개는 용감한 형제의 창작을 설명해요. 당시 제작 관련 글에는 코끼리왕국과 차쿤의 참여도 나와요.'],
 ['Selective Hearing emphasizes the keyboard bed and harmonies; The Bias List hears a restrained groove beneath the provocative presentation. Both direct attention back to the music.','Selective Hearing 关注键盘底色与和声；The Bias List 则注意到醒目视觉背后克制的律动。两个角度都把注意力带回音乐。','Selective Hearing은 건반과 화음을, The Bias List는 자극적인 이미지 아래의 절제된 그루브를 짚어요. 두 관점 모두 음악으로 시선을 돌려줘요.'],
 [source('FNC · Miniskirt official release description','https://www.youtube.com/watch?v=q6f-LLM1H6U'),source('Selective Hearing · Miniskirt review','https://selective-hearing.com/aoa-miniskirt-review/'),source('The Bias List · Miniskirt review · Nick','https://thebiaslist.com/2019/02/24/random-shuffle-review-aoa-miniskirt/')]);
add('disc-aoa-1492981654',
 ['A hook that becomes stronger when the track steps back.','伴奏退开时，记忆点反而更近。','반주가 물러날수록 선명해지는 훅.'],
 [
 ['Follow the wordless refrain as the accompaniment thins.','留意伴奏变薄时的无词哼唱。','반주가 얇아질 때 말 없는 후렴을 따라가 보세요.'],
 ['Compare that moment with the fuller ending.','再与更饱满的结尾对照。','그 순간과 더 풍성한 마지막을 비교해 보세요.']
 ],
 ['Its craft is subtraction and return: repetition feels different when its surroundings change.','它的手艺在减去、再放回：同一句旋律，周围变了，感受也变了。','덜어 내고 다시 더하는 기술이에요. 주변이 바뀌면 같은 반복도 다르게 느껴져요.'],
 ['Brave Brothers, Chakun and JS are credited for composition. The Korean title 사뿐사뿐 evokes light, quiet steps.','作曲署名包括 Brave Brothers、Chakun、JS。韩文歌名 사뿐사뿐 带着轻轻、悄悄迈步的意思。','용감한 형제, 차쿤, JS가 작곡에 참여했어요. 제목 사뿐사뿐은 가볍고 조용한 발걸음을 떠올리게 해요.'],
 ['The Bias List points to this contrast in arrangement as a strength.','The Bias List 将这种编曲反差视为亮点。','The Bias List는 이런 편곡의 대비를 강점으로 봐요.'],
 [source('AllMusic · Like a Cat credits','https://www.allmusic.com/album/like-a-cat-mw0002830320'),source('The Bias List · Like a Cat review · Nick','https://thebiaslist.com/2019/08/02/random-shuffle-review-aoa-like-a-cat/')]);
notes['lovesick-girls'].creditSources=[0,2];
notes['itzy-wannabe'].creditSources=[0,2];
export const listeningNotes=Object.freeze(notes);
export const listeningNoteContentCopy=Object.values(notes).flatMap(n=>[n.lead,...n.cues,n.distinct,n.credits,n.context]);
