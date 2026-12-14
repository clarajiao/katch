// Song-level scene associations and seven favorite musical profiles, reviewed
// 2026-12-14. Musical additions are supported separately from scene imagery.
// Scene imagery is independent of musical mood. Energy, when present, is an
// editorial intensity estimate, never a measurement or an inference from a title.
// Entries marked title-imagery intentionally omit energy. See the companion doc.
export const reviewedSceneProfiles = [
  {
    artist: 'YooA', titles: ['Bon voyage', 'Bon Voyage'],
    tags: ['nature', 'summer', 'travel'], energy: 74,
    sources: ['https://thekrazemag.com/latest-updates/2020/9/11/yooa-has-a-magical-bon-voyage-in-new-music-video'],
    note: 'Forest imagery and a sense of wandering through nature are explicitly described in the review. Summer preserves Clara’s stated association; it is not inferred from the artist or release month.'
  },
  {
    artist: 'YooA', titles: ['Selfish'], tags: ['ocean', 'travel'], energy: 75,
    sources: ['https://www.koreajoongangdaily.com/entertainment/singer-yooa-isnt-selfish-with-her-words-on-new-ep/11552968'],
    note: 'YooA describes the ocean concept as a child of the sea and discusses filming in Spain. This applies to this video, not every song on the EP.'
  },
  {
    artist: 'YooA', titles: ['Lay Low'], tags: ['travel'], energy: 78,
    sources: ['https://www.bloglabanana.com/2022/12/yooa-oh-my-girl-entrevista-selfish.html'],
    note: 'In her interview with BA NA NA, YooA specifically links this song and video to Spain. The location supports travel without automatically adding forest, ocean, or summer.'
  },
  {
    artist: 'YooA', titles: ['Melody'], tags: ['ocean', 'travel'], energy: 51,
    sources: ['https://www.bloglabanana.com/2022/12/yooa-oh-my-girl-entrevista-selfish.html'],
    note: 'YooA describes this particular song’s sea-child concept and Spanish ocean backdrop in the BA NA NA interview. Its gentler intensity is an editorial estimate.'
  },
  {
    artist: 'WINNER', titles: ['ISLAND'], tags: ['nature', 'summer', 'travel', 'ocean'], energy: 78,
    sources: ['https://yg-life.com/archives/92548?lang=en', 'https://www.soompi.com/article/1021727wpp/watch-winner-drops-love-love-island-mvs'],
    note: 'The Hawaii video and stated island-escape theme support sea and travel imagery. Nature and summer also preserve Clara’s explicit association with this recording.'
  },
  {
    artist: 'WINNER', titles: ['LOVE ME LOVE ME'], tags: ['summer', 'travel', 'ocean'], energy: 78,
    sources: ['https://yg-life.com/archives/92548?lang=en', 'https://khanh-tran-hsgb.squarespace.com/latest-updates/2020/6/18/throwback-thursday-summer-comebacks-part-2'],
    note: 'The Hawaii summer-vacation video supports this scene association. Its disco pulse is distinct from a claim that WINNER’s full catalog is summery.'
  },
  {
    artist: 'WINNER', titles: ['EVERYDAY'], tags: ['ocean', 'travel'], energy: 74,
    sources: ['https://yg-life.com/archives/101421?lang=en', 'https://yg-life.com/archives/102003?lang=en'],
    note: 'YG identifies Malibu Beach and sunset choreography in this video. Beach and travel are supported; release timing alone is not used to add summer.'
  },
  {
    artist: 'WINNER', titles: ['RAINING'], tags: ['rain'],
    sources: ['https://music.apple.com/us/song/1367370535'],
    note: 'Title-imagery only: the verified song title names rain. It supplies no softness, sadness, or intensity claim.'
  },
  {
    artist: 'AKMU', titles: ['DINOSAUR'], tags: ['dancefloor', 'dramatic', 'nostalgic', 'nature', 'travel'], energy: 79,
    sources: ['https://yg-life.com/archives/91880?lang=en', 'https://yg-life.com/archives/91948?lang=en', 'https://thebiaslist.com/2017/07/21/song-review-akdong-musician-akmu-dinosaur/'],
    note: 'Jeju and forest imagery are preserved. YG identifies EDM and childhood fear; the review describes an electronic build and anthemic refrain. Dancefloor and dramatic reflect that production, while nostalgic denotes the documented childhood recollection.'
  },
  {
    artist: 'AKMU', titles: ['Time and Fallen Leaves'], tags: ['nostalgic', 'bittersweet', 'nature'], energy: 29,
    sources: ['https://music.apple.com/us/song/time-and-fallen-leaves/1316836865', 'https://yg-life.com/archives/38643?lang=en', 'https://yg-life.com/archives/38672?lang=en'],
    note: 'Beyond the retained leaf imagery, YG describes tender strings and piano, sentimental reflection, and memories of letting go. These support a restrained nostalgic and bittersweet profile; the title itself does not determine intensity.'
  },
  {
    artist: 'AKMU', titles: ["How can I love the heartbreak, you're the one I love"], tags: ['heartbreak', 'bittersweet', 'late-night'], energy: 25,
    sources: ['https://thebiaslist.com/2019/09/25/song-review-akmu-akdong-musician-how-can-i-love-the-heartbreak-youre-the-one-i-love/', 'https://www.allkpop.com/article/2019/10/mv-album-review-akmu-sailing'],
    note: 'Reviews independently describe restrained delivery and a slow piano ballad about painful separation. Low intensity follows the arrangement; late-night is an editorial fit for its intimate atmosphere, not a literal lyric claim.'
  },
  {
    artist: 'AKMU', titles: ['NAKKA (with IU)'], tags: ['dancefloor', 'dramatic', 'late-night'], energy: 74,
    sources: ['https://www.asianjunkie.com/2021/08/04/review-akmu-iu-explore-the-upside-to-falling-on-nakka-an-addictive-rhythmic-gem/', 'https://thebiaslist.com/2021/07/26/song-review-akmu-nakka-ft-iu/', 'https://www.nme.com/reviews/akmu-next-episode-review-nakka-iu-zion-t-beenzino-3007344'],
    note: 'Reviews identify a bass-led synthwave groove, dark synth-pop atmosphere, and a tense rhythmic chorus. Its driving but controlled intensity is distinct from both a soft ballad and an all-out anthem; no generic uplifting label is inferred from the collaboration.'
  },
  {
    artist: 'AKMU', titles: ['Love Lee'], tags: ['sunshine', 'playful', 'crush'], energy: 74,
    sources: ['https://yg-life.com/archives/185272?lang=en', 'https://yg-life.com/archives/185410?lang=en'],
    note: 'YG’s coverage describes acoustic sound, rhythmic drums, witty everyday lyrics, playful musical color, and a Cupid/in-love concept. These support buoyant sunshine, playfulness, and crush tags without adding an unsupported summer scene.'
  },
  {
    artist: 'AKMU', titles: ['Chantey'], tags: ['ocean'], energy: 24,
    sources: ['https://www.allkpop.com/article/2019/10/mv-album-review-akmu-sailing', 'https://morningcalm.koreanair.com/en/issues/may-june-2025/akmu-all-grown-up'],
    note: 'The track is discussed specifically as a sailor’s song and a restrained album opening. Ocean applies to this track, not automatically to every song on Sailing.'
  },
  {
    artist: 'AKMU', titles: ['Whale'], tags: ['ocean', 'nature'], energy: 58,
    sources: ['https://www.allkpop.com/article/2019/10/mv-album-review-akmu-sailing'],
    note: 'The track review describes swimming, a whale’s shadow, and its song. This supports marine imagery beyond the album name, without making it a summer song.'
  },
  {
    artist: 'Heize', titles: ["Don't Know You"], tags: ['heartbreak', 'bittersweet'], energy: 58,
    sources: ['https://selective-hearing.com/heize-you-clouds-rain-review/', 'https://www.soompi.com/article/1003093wpp/watch-heize-dont-lose-mv', 'https://thekrazemag.com/latest-updates/2017/7/1/spend-your-rainy-days-with-heize'],
    note: 'The documented mid-tempo bounce and upbeat delivery coexist with a falling-out-of-love narrative. Moderate intensity keeps it distinct from You, Clouds, Rain; neither its album title nor Heize’s reputation adds rain or soft-ballad tags.'
  },
  {
    artist: 'Heize', titles: ['You, Clouds, Rain (feat. Shin Yong Jae)'], tags: ['heartbreak', 'bittersweet', 'late-night', 'rain'], energy: 28,
    sources: ['https://music.apple.com/us/song/you-clouds-rain-feat-shin-yong-jae/1569744098', 'https://www.koreajoongangdaily.com/lifestyle/new-release-heize/10375986', 'https://thekrazemag.com/latest-updates/2017/7/1/spend-your-rainy-days-with-heize'],
    note: 'The rain scene is preserved. Contemporary coverage describes quiet singing, plaintive emotion, soft instrumentation, and a melancholy blues-influenced ballad. Low intensity comes from that musical evidence; late-night is an editorial atmosphere association.'
  },
  {
    artist: 'Heize', titles: ['Umbrella Calls for Rain (feat. nafla)'], tags: ['rain'],
    sources: ['https://hiphopkr.com/music-release/heize-shes-fine-lp/'],
    note: 'Title-imagery only: the release track list confirms the rain title. This is not evidence that every Heize track belongs to rainy or soft listening.'
  },
  {
    artist: 'Heize', titles: ['From the Rain (feat. Ahn Ye Eun)'], tags: ['rain'],
    sources: ['https://music.apple.com/us/song/from-the-rain-feat-ahn-ye-eun/1571238737'],
    note: 'Title-imagery only: the verified track title supplies the rain association, without a lyrical interpretation or intensity estimate.'
  },
  {
    artist: 'Heize', titles: ['On Rainy Days (2021)'], tags: ['rain'],
    sources: ['https://www.youtube.com/watch?v=1ulChc11CJM'],
    note: 'Title-imagery only: the distributor-provided recording confirms the rain title. The soundtrack recording is not classified as soft merely because it is an OST.'
  },
  {
    artist: 'Heize', titles: ['Tree Only Look at You (feat. Jooyoung)'], tags: ['nature'],
    sources: ['https://music.apple.com/us/song/tree-only-look-at-you-feat-jooyoung/1611524160'],
    note: 'Title-imagery only: the named tree supports the tree/nature scene. No claim about calmness or the song’s lyrical meaning is made.'
  },
  {
    artist: 'Heize', titles: ['Falling Leaves are Beautiful'], tags: ['nature'],
    sources: ['https://www.youtube.com/watch?v=n57Dusg_ia8'],
    note: 'Title-imagery only: the official artist upload verifies falling-leaf imagery in the title. Nature is independent of musical mood.'
  },
  {
    artist: 'Heize', titles: ['Last Winter'], tags: ['winter'],
    sources: ['https://music.apple.com/us/song/last-winter/1719565533'],
    note: 'Title-imagery only: this is the title track itself, not a rule tagging the entire Last Winter album.'
  },
  {
    artist: 'BOL4', titles: ['Travel'], tags: ['travel', 'summer', 'ocean'], energy: 79,
    sources: ['https://www.youtube.com/watch?v=xRbPAVnqtcs', 'https://www.allkpop.com/article/2018/05/bolbbalgan4-get-hyped-for-summer-travel-and-starlight-in-sunny-mvs'],
    note: 'The release coverage explicitly describes the summer and beachside video concept. Travel is supported by the video context as well as the title.'
  },
  {
    artist: 'BOL4', titles: ['Starlight'], tags: ['summer', 'ocean'], energy: 47,
    sources: ['https://www.allkpop.com/article/2018/05/bolbbalgan4-get-hyped-for-summer-travel-and-starlight-in-sunny-mvs'],
    note: 'The release report specifically groups this video with Travel’s warm-weather and beachside concept. It does not extend the association to other star-titled songs.'
  },
  {
    artist: 'BOL4', titles: ['Stars over me'], tags: ['nature', 'travel'], energy: 58,
    sources: ['https://www.soompi.com/article/1314661wpp/watch-bol4-sings-bom-and-stars-over-me-in-sweet-comeback-mvs', 'https://www.youtube.com/watch?v=8n9wklIG9qU'],
    note: 'The release description specifically describes an outing to watch the stars with a loved one. Stargazing supports outdoor nature and an outing, not automatically summer.'
  },
  {
    artist: 'BOL4', titles: ['Freesia'], tags: ['flowers'],
    sources: ['https://music.apple.com/us/song/freesia/1446838181'],
    note: 'Title-imagery only: freesia names a flower. The title does not establish sweetness, brightness, comfort, or lyrical meaning.'
  },
  {
    artist: 'BOL4', titles: ['Dandelion'], tags: ['flowers'],
    sources: ['https://music.apple.com/us/song/dandelion/1606419104'],
    note: 'Title-imagery only: dandelion names a flower. No music mood or energy is inferred from it.'
  },
  {
    artist: 'BOL4', titles: ['Snowball'], tags: ['winter'],
    sources: ['https://www.youtube.com/watch?v=bV4YFddpGUE', 'https://bol4.jp/contents/886125'],
    note: 'Title-imagery only: the official release announcement and distributor video confirm the snow title. No automatic comforting or soft classification follows.'
  },
  {
    artist: 'TAEYEON', titles: ['I'], tags: ['nature', 'travel'], energy: 68,
    sources: ['https://www.soompi.com/article/776227wpp/taeyeon-goes-soul-searching-in-new-zealand-in-stunning-i-mv'],
    note: 'The New Zealand scenery and self-discovery journey support nature and travel. The expansive vocal chorus keeps this separate from a quiet-nature assumption.'
  },
  {
    artist: 'TAEYEON', titles: ['Why'], tags: ['summer', 'travel'], energy: 76,
    sources: ['https://www.soompi.com/article/868593wpp/taeyeon-explores-mix-rb-edm-2nd-mini-title', 'https://en.wikipedia.org/wiki/Why_(Taeyeon_song)'],
    note: 'The escape theme and Taeyeon’s documented summer description support these scenes. Tropical-house sound alone is not used as a rule for unrelated recordings.'
  },
  {
    artist: 'TAEYEON', titles: ['Stay'], tags: ['nature', 'travel'], energy: 64,
    sources: ['https://altselection.ouest-france.fr/taeyeon-stay-maroc/'],
    note: 'The Japanese single’s video explores Morocco, including desert and other natural scenery. This is a setting association, not an interpretation of the word stay.'
  },
  {
    artist: 'TAEYEON', titles: ['Rain'], tags: ['rain'],
    sources: ['https://music.apple.com/us/song/rain/1080296146'],
    note: 'Title-imagery only: the verified title supports rain. This review supplies no intensity or comforting claim.'
  },
  {
    artist: 'TAEYEON', titles: ['The Magic of Christmas Time'], tags: ['winter'], energy: 27,
    sources: ['https://music.bugs.co.kr/album/20135408?wl_ref=list_ab_01', 'https://www.youtube.com/watch?v=hsh54g9JmC0'],
    note: 'The official album description specifies a snow-covered setting for this pop ballad. Winter is supported at track level.'
  },
  {
    artist: 'TAEYEON', titles: ['This Christmas'], tags: ['winter'],
    sources: ['https://www.youtube.com/watch?v=hsh54g9JmC0'],
    note: 'Title-imagery only: the official SMTOWN video confirms the Christmas title. No mood or energy is derived from the holiday word.'
  },
  {
    artist: 'TAEYEON', titles: ['Let It Snow'], tags: ['winter'], energy: 70,
    sources: ['https://music.bugs.co.kr/album/20135408?wl_ref=list_ab_01', 'https://www.youtube.com/watch?v=hsh54g9JmC0'],
    note: 'The album description identifies an animated swing arrangement and Christmas excitement. The winter scene therefore coexists with an upbeat editorial intensity.'
  },
  {
    artist: 'TAEYEON', titles: ['Christmas without You'], tags: ['winter'], energy: 29,
    sources: ['https://music.bugs.co.kr/album/20135408?wl_ref=list_ab_01', 'https://www.youtube.com/watch?v=hsh54g9JmC0'],
    note: 'The track description places a wistful pop ballad against Christmas scenery. Holiday imagery does not mean a happy mood.'
  },
  {
    artist: 'TAEYEON', titles: ['I’m all ears'], tags: ['winter', 'nature'], energy: 28,
    sources: ['https://music.bugs.co.kr/album/20135408?wl_ref=list_ab_01', 'https://www.youtube.com/watch?v=PcYhtiJneHg'],
    note: 'The Korean title names a winter tree; the official description develops a tree enduring cold metaphor. These tags do not apply to every track on the winter album.'
  },
  {
    artist: 'KARD', titles: ['Hola Hola'], tags: ['summer', 'travel'], energy: 80,
    sources: ['https://envimedia.co/backstage-with-kard-a-sizzlin-summer-qa/', 'https://www.soompi.com/article/1013853wpp/watch-kard-energetically-says-hola-hola-much-anticipated-debut-mv'],
    note: 'Somin and J.Seph explicitly select this song as a summer-defining track; the video follows the members in Las Vegas and Los Angeles.'
  },
  {
    artist: 'KARD', titles: ['Ride on the Wind'], tags: ['nature', 'summer', 'travel', 'ocean'], energy: 72,
    sources: ['https://www.soompi.com/article/1205647wpp/kard-shares-thoughts-j-sephs-singing-stories-filming-mv-jeju-island'],
    note: 'The members describe a summer song and filming on Jeju beaches, meadows, and sunset terrain. This specific evidence supports all four scene tags.'
  },
  {
    artist: 'SISTAR', titles: ['Loving U'], tags: ['summer', 'travel', 'ocean'], energy: 82,
    sources: ['https://www.youtube.com/watch?v=oL2AlXWVbKU', 'https://www.soompi.com/article/401681wpp/sistar-reveals-images-from-loving-u-mv-filming-set-in-hawaii'],
    note: 'The label’s Hawaii shoot description specifies surfing, island scenery, and a summer concept for this song.'
  },
  {
    artist: 'SISTAR', titles: ['I Swear'], tags: ['summer', 'travel', 'ocean'], energy: 81,
    sources: ['https://www.soompi.com/article/644293wpp/sistar-is-back-again-with-i-swear-mv-from-special-album-sweet-sour', 'https://www.allkpop.com/article/2014/08/sistar-have-fun-in-saipan-for-follow-up-song-i-swear-mv'],
    note: 'The specific summer release and Saipan beach video support the vacation setting; this is not an artist-wide summer template.'
  },
  {
    artist: 'SISTAR', titles: ['Touch My Body'], tags: ['summer'], energy: 89,
    sources: ['https://www.soompi.com/article/875433wpp/sistar-summer-hit-favorite', 'https://www.soompi.com/article/644293wpp/sistar-is-back-again-with-i-swear-mv-from-special-album-sweet-sour'],
    note: 'Contemporary coverage identifies this recording as a summer hit. It supplies no basis for tagging every SISTAR track as beach or travel.'
  },
  {
    artist: 'SISTAR', titles: ['Shake It'], tags: ['summer'], energy: 88,
    sources: ['https://www.soompi.com/article/743267wpp/sistar-releases-colorful-teaser-video-for-shake-it', 'https://www.youtube.com/watch?v=0Z7UVf26KS0'],
    note: 'The official video and release coverage support this song’s energetic summer presentation. Summer is kept as a song-specific association.'
  },
  {
    artist: 'IU feat. SUGA', titles: ['eight'], tags: ['nature', 'travel'], energy: 68,
    sources: ['https://www.youtube.com/watch?v=TgOu00Mf3kI', 'https://rikkyo.repo.nii.ac.jp/record/2000500/files/AA12607699_11_06.pdf'],
    note: 'The video’s animated landscape, flight, and departure imagery support a fantasy journey association. No unverified interpretation about real people is attached to it.'
  },
  {
    artist: 'OH MY GIRL', titles: ['The Fifth Season (SSFWL)'], tags: ['nature', 'flowers'], energy: 77,
    sources: ['https://kpopreviewed.com/2019/05/09/the-fifth-season-ssfwl-oh-my-girl/', 'https://www.allkpop.com/article/2019/05/mv-album-review-oh-my-girl-the-fifth-season/1000'],
    note: 'Reviews describe the seasonal video’s fields and flowers. The floral imagery coexists with a large, dynamic chorus rather than implying soft music.'
  },
  {
    artist: 'V', titles: ['Christmas Tree'], tags: ['winter'],
    sources: ['https://music.apple.com/us/song/christmas-tree/1601381961'],
    note: 'Title-imagery only: Christmas supports winter. The drama title Our Beloved Summer is not evidence for a summer tag on this recording.'
  },
  {
    artist: 'Ailee', titles: ['I Will Go to You Like the First Snow'], tags: ['winter'],
    sources: ['https://music.apple.com/us/song/i-will-go-to-you-like-the-first-snow/1569425907'],
    note: 'Title-imagery only: first snow supports winter. Neither the title nor OST status supplies a soft or low-energy rating.'
  },
  {
    artist: 'LEE Mujin feat. Heize', titles: ['When it snows (feat. HEIZE)'], tags: ['winter'],
    sources: ['https://music.apple.com/us/song/when-it-snows-feat-heize/1598537212'],
    note: 'Title-imagery only: the verified snowfall title supports winter. No mood or intensity is inferred.'
  }
];
