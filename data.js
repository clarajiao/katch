import {samuelSoloSongs,samuelSoloOverrides,reviewedSamuelSoloProfiles} from './samuel-solo.js';
import {seulgiSoloSongs,seulgiSoloOverrides,reviewedSeulgiSoloProfiles} from './seulgi-solo.js';
import {soyeonSoloSongs,soyeonSoloOverrides,reviewedSoyeonSoloProfiles} from './soyeon-solo.js';
import {audioListeningProfiles as threeSoloAudioListeningProfiles} from './three-solo-audio-profiles.js';
import {biSoloSongs,biSoloOverrides,reviewedBiSoloProfiles} from './bi-solo.js';
import {kangDanielSoloSongs,kangDanielSoloOverrides,reviewedKangDanielSoloProfiles} from './kang-daniel-solo.js';
import {audioListeningProfiles as soloAudioListeningProfiles} from './solo-audio-listening-profiles.js';
import {audioListeningProfiles} from './audio-listening-profiles.js?v=remaining-22';
import {reviewedUnavailableA} from './reviewed-unavailable-a.js';
import {reviewedUnavailableB} from './reviewed-unavailable-b.js';
import {reviewedRemainingAkmu} from './reviewed-remaining-akmu.js';
import {reviewedRemainingCollabs} from './reviewed-remaining-collabs.js';
import {reviewedRemainingSes} from './reviewed-remaining-ses.js';
import {reviewedBoyProfiles} from './reviewed-boy-profiles.js';
import {reviewedSceneProfiles} from './reviewed-scene-profiles.js';
import {reviewedGirlProfiles} from './reviewed-girl-profiles.js';
import {reviewedAdditionalProfiles} from './reviewed-additional-profiles.js';
import {calibrateCatalog} from './catalog-calibration.js?v=remaining-22';
import {jisooSongs} from './jisoo-catalog.js';
import {withListeningThemes} from './themes.js?v=remaining-22';
import {withSeasonalImagery} from './drawing-scenes.js?v=remaining-22';
import {listeningProfileCorrections} from './listening-profiles.js?v=remaining-22';
import {latestPicksSongs,latestPicksOverrides} from './latest-picks.js?v=newjeans-omg';
import {secondgenSongs,secondgenOverrides} from './secondgen.js';
import {girlgroupSongs,girlgroupOverrides} from './girlgroup-picks.js';
import {fiveGroupSongs,fiveGroupOverrides} from './five-groups.js';
import {firstGenerationSongs,firstGenerationOverrides} from './first-generation.js';
import {languageSongs,languageOverrides} from './language-versions.js';
import {photoSongs,photoOverrides} from './photo-favorites.js';
import {completionSongs,completionOverrides} from './completion.js';
import {repertoireSongs,repertoireOverrides} from './repertoire.js?v=beast-zea';
import {expansionSongs,expansionOverrides} from './expansion.js';
import {soloSongs,soloOverrides} from './solo.js';
import {discographySongs,discographyOverrides} from './discography.js';
import {ostSongs,ostOverrides,ostPending} from './ost.js';
import {media} from './media.js';
import {catalogSongs} from './catalog.js';
import {sceneSongs,sceneTags} from './scenes.js';
import {personalSongs,personalOverrides} from './personal.js?v=beast-zea';
// Mood and energy tags are editorial interpretations, not measured audio features.
const rows = [
 ['love-options','Love Options','BESTie',2013,'playful crush sunshine',78,'A sparkling little list of romantic possibilities.',true,2026,'NPqtL1dtrlA'],
 ['dance-night','Dance the Night Away','TWICE',2018,'sunshine dancefloor playful',88,'Bare feet, warm air, and one more chorus.',true,null,'Fm5iP0S1z9w'],
 ['super-shy','Super Shy','NewJeans',2023,'crush playful dreamy',72,'Butterflies with a skipping heartbeat.',true,null,'ArmDp-zijuc'],
 ['this-is-for','THIS IS FOR','TWICE',2025,'defiant dancefloor sunshine',86,'A bright little boost of confidence.',true],
 ['quit','I’ll Quit My Job','SOYEON',2026,'defiant playful dramatic',88,'For the days when your out-of-office wants a soundtrack.',true,2026],
 ['haru-haru','Haru Haru','BIGBANG',2008,'heartbreak dramatic nostalgic',70,'Big emotions that linger after the last chorus.',true,null,'MzCbEdtNbJ0'],
 ['lies','Lies','BIGBANG',2007,'heartbreak dancefloor nostalgic',78,'Heartache with somewhere to go.',true],
 ['tonight','Tonight','BIGBANG',2011,'dancefloor late-night dramatic',88,'Turn the night up a little louder.',true],
 ['blue','Blue','BIGBANG',2012,'heartbreak late-night bittersweet',40,'A cool shade of missing someone.',true],
 ['love-song','Love Song','BIGBANG',2011,'heartbreak dramatic bittersweet',65,'For the feelings that refuse to become small.',true],
 ['monster','Monster','BIGBANG',2012,'dramatic heartbreak defiant',83,'Tenderness with a storm around it.',true],
 ['loser','Loser','BIGBANG',2015,'heartbreak late-night bittersweet',34,'A late-night companion for complicated feelings.',true],
 ['last-dance','Last Dance','BIGBANG',2016,'bittersweet nostalgic comforting',30,'One more song before the lights come on.',true],
 ['still-life','Still Life','BIGBANG',2022,'bittersweet nostalgic comforting',25,'A quiet place for everything that has changed.',true],
 ['giiirip','GiiiRIP','BIGBANG',2026,'defiant dancefloor dramatic',92,'A new chapter, turned all the way up.',true],
 ['one-spark','ONE SPARK','TWICE',2024,'dramatic sunshine dancefloor',85,'A glowing chorus with its arms wide open.'],
 ['feel-special','Feel Special','TWICE',2019,'comforting dancefloor bittersweet',78,'A little reassurance under the disco lights.'],
 ['fancy','FANCY','TWICE',2019,'crush dancefloor playful',85,'Big crush energy, in full color.'],
 ['alcohol-free','Alcohol-Free','TWICE',2021,'sunshine crush dreamy',53,'A slow afternoon with nowhere else to be.'],
 ['what-is-love','What Is Love?','TWICE',2018,'crush playful nostalgic',80,'Daydreams with a very catchy question.'],
 ['ditto','Ditto','NewJeans',2022,'dreamy nostalgic bittersweet',50,'Like finding a photograph in an old notebook.'],
 ['hype-boy','Hype Boy','NewJeans',2022,'crush dancefloor sunshine',77,'An easy, buoyant kind of infatuation.'],
 ['attention','Attention','NewJeans',2022,'crush dreamy sunshine',58,'Open windows and a head full of someone.'],
 ['eta','ETA','NewJeans',2023,'playful dancefloor defiant',86,'A busy little burst of forward motion.'],
 ['gee','Gee','Girls’ Generation',2009,'crush playful nostalgic',88,'A sugar rush from the memory box.'],
 ['into-new-world','Into the New World','Girls’ Generation',2007,'dramatic comforting nostalgic',82,'For starting again with your whole heart.'],
 ['genie','Genie','Girls’ Generation',2009,'defiant dancefloor nostalgic',83,'Polished, buoyant, and ready for the spotlight.'],
 ['replay','Replay','SHINee',2008,'crush nostalgic dreamy',58,'A warm melody worth coming back to.'],
 ['view','View','SHINee',2015,'dreamy sunshine dancefloor',73,'Sunlight flickering through a moving window.'],
 ['sherlock','Sherlock (Clue + Note)','SHINee',2012,'dramatic defiant dancefloor',94,'Sharp turns and a theatrical heartbeat.'],
 ['red-flavor','Red Flavor','Red Velvet',2017,'sunshine playful dancefloor',91,'Summer, squeezed into a chorus.'],
 ['bad-boy','Bad Boy','Red Velvet',2018,'late-night defiant dreamy',55,'A velvet-soft groove with an edge.'],
 ['psycho','Psycho','Red Velvet',2019,'dramatic bittersweet late-night',63,'A beautiful tangle of big feelings.'],
 ['russian-roulette','Russian Roulette','Red Velvet',2016,'playful crush dancefloor',83,'Sweet on the surface, mischievous underneath.'],
 ['i','I','TAEYEON',2015,'comforting dramatic sunshine',68,'Room to breathe, and a chorus to grow into.'],
 ['four-seasons','Four Seasons','TAEYEON',2019,'bittersweet late-night heartbreak',43,'A change of season for the heart.'],
 ['palette','Palette','IU',2017,'comforting dreamy bittersweet',38,'Getting a little more comfortable being yourself.'],
 ['eight','eight','IU feat. SUGA',2020,'nostalgic sunshine bittersweet',68,'Bright skies with a little ache underneath.'],
 ['through-night','Through the Night','IU',2017,'comforting late-night dreamy',18,'The musical equivalent of leaving a light on.'],
 ['spring-day','Spring Day','BTS',2017,'nostalgic heartbreak comforting',47,'Missing someone, with a little hope in reserve.'],
 ['dynamite','Dynamite','BTS',2020,'sunshine playful dancefloor',88,'A pocket-sized disco for a better afternoon.'],
 ['run','Run','BTS',2015,'dramatic nostalgic defiant',87,'Run toward the feeling, even when it is messy.'],
 ['love-dive','LOVE DIVE','IVE',2022,'dreamy defiant crush',71,'A shimmering invitation to get a little lost.'],
 ['after-like','After LIKE','IVE',2022,'crush dancefloor sunshine',91,'That moment when a crush becomes a celebration.'],
 ['antifragile','ANTIFRAGILE','LE SSERAFIM',2022,'defiant dancefloor dramatic',93,'Shake the bad day off your shoulders.'],
 ['perfect-night','Perfect Night','LE SSERAFIM',2023,'sunshine dreamy dancefloor',63,'Good company is the whole plan.'],
 ['supernova','Supernova','aespa',2024,'defiant dramatic dancefloor',97,'Strange, bright, and unapologetically loud.'],
 ['fighting','Fighting','BSS feat. Lee Young Ji',2023,'defiant sunshine playful',94,'A pep talk with excellent timing.'],
 ['very-nice','VERY NICE','SEVENTEEN',2016,'playful sunshine dramatic',95,'The feeling of good news you cannot sit still for.'],
 ['dont-wanna-cry','Don’t Wanna Cry','SEVENTEEN',2017,'heartbreak dramatic bittersweet',62,'Hold the feeling just a little longer.'],
 ['touch-my-body','Touch My Body','SISTAR',2014,'sunshine dancefloor playful',89,'An instant change in the weather.'],
 ['step','STEP','KARA',2011,'sunshine dancefloor nostalgic',91,'Keep moving; the chorus will catch you.'],
 ['bang','BANG!','After School',2010,'defiant dramatic dancefloor',94,'A little more rhythm, a little more attitude.'],
 ['fiction','Fiction','BEAST',2011,'heartbreak dramatic nostalgic',69,'A story you are not quite ready to finish.'],
 ['bolero','Bolero','TVXQ!',2009,'dramatic heartbreak comforting',36,'Five voices, one sweeping promise to stay.',true,null,'s-WwbFyD98w'],
 ['mirotic','MIROTIC','TVXQ!',2008,'defiant dramatic dancefloor',88,'An electric pulse from the second-generation vault.'],
 ['hug','Hug','TVXQ!',2004,'crush comforting nostalgic',41,'An uncomplicated little moment of tenderness.'],
 ['candy','Candy','H.O.T.',1996,'playful crush nostalgic',84,'Bright colors from an earlier chapter.'],
 ['dreams-come-true','Dreams Come True','S.E.S.',1998,'dreamy nostalgic crush',51,'A soft-focus dream from the first-generation vault.'],
 ['boyfriend','To My Boyfriend','Fin.K.L',1998,'playful crush nostalgic',83,'A handwritten crush, set to a bright beat.'],
 ["as-if-last","As If It's Your Last","BLACKPINK",2017,"crush sunshine dancefloor",88,"A last-chance crush in neon colors."],
 ["playing-fire","PLAYING WITH FIRE","BLACKPINK",2016,"crush dramatic late-night",72,"A spark you know you should not follow."],
 ["ddu-du","DDU-DU DDU-DU","BLACKPINK",2018,"defiant dancefloor dramatic",94,"Confidence with a sharp silhouette."],
 ["lovesick-girls","Lovesick Girls","BLACKPINK",2020,"heartbreak dancefloor bittersweet",84,"Heartbreak with the windows down."],
 ["really-really","REALLY REALLY","WINNER",2017,"crush sunshine dancefloor",77,"The courage to finally say it."],
 ["winner-empty","EMPTY","WINNER",2014,"heartbreak late-night bittersweet",35,"A familiar room after someone leaves."],
 ["love-me-love-me","LOVE ME LOVE ME","WINNER",2017,"crush sunshine playful",78,"An easy crush under a disco sun."],
 ["winner-everyday","EVERYDAY","WINNER",2018,"crush dancefloor sunshine",74,"A bright day you want on repeat."],
 ["love-scenario","LOVE SCENARIO","iKON",2018,"bittersweet nostalgic comforting",53,"Remember the good parts of goodbye."],
 ["my-type","MY TYPE","iKON",2015,"crush playful sunshine",58,"A little smile you cannot hide."],
 ["rhythm-ta","RHYTHM TA","iKON",2015,"defiant dancefloor dramatic",94,"Leave the overthinking off the dance floor."],
 ["goodbye-road","GOODBYE ROAD","iKON",2018,"heartbreak bittersweet nostalgic",43,"A gentle wave at the end of a chapter."],
 ["exo-growl","Growl","EXO",2013,"crush dancefloor nostalgic",82,"A smooth groove from the school-day vault."],
 ["call-me-baby","CALL ME BABY","EXO",2015,"crush dancefloor dramatic",89,"Big harmonies, bigger crush energy."],
 ["love-me-right","LOVE ME RIGHT","EXO",2015,"sunshine dancefloor crush",87,"A bright chorus with a little swagger."],
 ["love-shot","Love Shot","EXO",2018,"late-night dramatic defiant",65,"A slow-burning spotlight after dark."],
 ["latata","LATATA","(G)I-DLE",2018,"dancefloor crush late-night",78,"Follow the heat into the night."],
 ["hann-alone","HANN (Alone)","(G)I-DLE",2018,"heartbreak dreamy defiant",57,"A cool goodbye with a hidden flame."],
 ["tomboy","TOMBOY","(G)I-DLE",2022,"defiant dramatic dancefloor",92,"Your rules, your volume."],
 ["queencard","Queencard","(G)I-DLE",2023,"defiant playful dancefloor",90,"A playful pep talk in the mirror."],
 ["starry-night","Starry Night","MAMAMOO",2018,"dreamy late-night bittersweet",58,"Wide skies and a lingering memory."],
 ["mamamoo-hip","HIP","MAMAMOO",2019,"defiant dancefloor playful",91,"Walk into the room as yourself."],
 ["decalcomanie","Décalcomanie","MAMAMOO",2016,"crush dramatic dancefloor",82,"Velvet voices and a sudden spark."],
 ["egotistic","Egotistic","MAMAMOO",2018,"defiant heartbreak dancefloor",83,"Let the goodbye burn a little brighter."],
 ["apink-nonono","NoNoNo","Apink",2013,"comforting sunshine nostalgic",74,"A bright promise that you are not alone."],
 ["mr-chu","Mr. Chu","Apink",2014,"crush playful sunshine",82,"A handwritten heart with a sugar coating."],
 ["apink-luv","LUV","Apink",2014,"bittersweet nostalgic heartbreak",63,"A sweet memory with an autumn edge."],
 ["im-so-sick","I'm So Sick","Apink",2018,"bittersweet dancefloor defiant",70,"When moving on finally finds its rhythm."],
 ["energetic","Energetic","Wanna One",2017,"crush dancefloor sunshine",89,"A first spark that fills the whole room."],
 ["wanna-beautiful","Beautiful","Wanna One",2017,"heartbreak nostalgic comforting",43,"A soft place to keep someone close."],
 ["boomerang","BOOMERANG","Wanna One",2018,"defiant dramatic dancefloor",96,"A sharp turn back into the spotlight."],
 ["spring-breeze","Spring Breeze","Wanna One",2018,"bittersweet nostalgic comforting",48,"A farewell that still believes in spring."],
 ["sorry-sorry","Sorry, Sorry","SUPER JUNIOR",2009,"dancefloor nostalgic defiant",86,"An unmistakable rhythm from the memory box."],
 ["mr-simple","Mr. Simple","SUPER JUNIOR",2011,"dancefloor defiant playful",92,"Keep it simple. Turn it up."],
 ["its-you","It's You","SUPER JUNIOR",2009,"heartbreak crush dramatic",64,"One name that keeps coming back."],
 ["black-suit","Black Suit","SUPER JUNIOR",2017,"dancefloor dramatic defiant",88,"A little theater dressed for the night."],
 ["four-walls","4 Walls","f(x)",2015,"dreamy dancefloor late-night",72,"A dream with room to dance inside."],
 ["electric-shock","Electric Shock","f(x)",2012,"playful dancefloor defiant",95,"A colorful jolt to the system."],
 ["rum-pum","Rum Pum Pum Pum","f(x)",2013,"playful crush dancefloor",81,"A crooked little grin in perfect rhythm."],
 ["red-light","Red Light","f(x)",2014,"defiant dramatic dancefloor",94,"A restless pulse in vivid red."]
];
const originalSongs=rows.map(([id,title,artist,year,tags,energy,description,favorite=false,lovedYear=null,video=null])=>({id,title,artist,year,tags:tags.split(' '),energy,description,favorite,lovedYear,video,...media[id],...(id==='love-options'?{revivalYear:2026,revivalSource:'https://news.sbs.co.kr/english/article.do?news_id=N1008773370'}:{}),...(id==='bolero'?{releaseDate:'2009-01-21'}:{})}));
const withSoloCatalogOverrides=song=>{
 const overrides=[biSoloOverrides,kangDanielSoloOverrides,samuelSoloOverrides,seulgiSoloOverrides,soyeonSoloOverrides].map(rows=>rows[song.id]).filter(Boolean);
 const override=Object.assign({},...overrides);
 return {...song,...override,
  ...(overrides.some(row=>row.artistFamilies)?{artistFamilies:[...new Set([...(song.artistFamilies||[]),...overrides.flatMap(row=>row.artistFamilies||[])])]}:{}),
  searchAliases:[...new Set([...(song.searchAliases||[]),...overrides.flatMap(row=>row.searchAliases||[])])]};
};
const assembledSongs=[...originalSongs,...catalogSongs,...sceneSongs,...personalSongs,...ostSongs,...discographySongs,...soloSongs,...expansionSongs,...repertoireSongs,...completionSongs,...photoSongs,...languageSongs,...firstGenerationSongs,...fiveGroupSongs,...girlgroupSongs,...secondgenSongs,...latestPicksSongs,...jisooSongs,...biSoloSongs,...kangDanielSoloSongs,...samuelSoloSongs,...seulgiSoloSongs,...soyeonSoloSongs].map(song=>({...song,...discographyOverrides[song.id],...personalOverrides[song.id],...ostOverrides[song.id],...soloOverrides[song.id],...expansionOverrides[song.id],...repertoireOverrides[song.id],...completionOverrides[song.id],...photoOverrides[song.id],...languageOverrides[song.id],...firstGenerationOverrides[song.id],...fiveGroupOverrides[song.id],...girlgroupOverrides[song.id],...secondgenOverrides[song.id],...latestPicksOverrides[song.id],searchAliases:latestPicksOverrides[song.id]?.searchAliases??secondgenOverrides[song.id]?.searchAliases??girlgroupOverrides[song.id]?.searchAliases??fiveGroupOverrides[song.id]?.searchAliases??firstGenerationOverrides[song.id]?.searchAliases??languageOverrides[song.id]?.searchAliases??[...new Set([...(song.searchAliases||[]),...(photoOverrides[song.id]?.searchAliases||[]),...(completionOverrides[song.id]?.searchAliases||[]),...(repertoireOverrides[song.id]?.searchAliases||[]),...(expansionOverrides[song.id]?.searchAliases||[]),...(soloOverrides[song.id]?.searchAliases||[]),...(discographyOverrides[song.id]?.searchAliases||[]),...(personalOverrides[song.id]?.searchAliases||[]),...(ostOverrides[song.id]?.searchAliases||[])])],tags:[...new Set([...(latestPicksOverrides[song.id]?.tags??secondgenOverrides[song.id]?.tags??girlgroupOverrides[song.id]?.tags??fiveGroupOverrides[song.id]?.tags??firstGenerationOverrides[song.id]?.tags??languageOverrides[song.id]?.tags??photoOverrides[song.id]?.tags??song.tags),...sceneTags[song.id]||[]])]})).map(withSoloCatalogOverrides).map(song=>({...song,...listeningProfileCorrections[song.id]})).map(withSeasonalImagery).map(withListeningThemes);
const curationOptions={editorialSongs:[...originalSongs,...catalogSongs,...sceneSongs,...personalSongs,...ostSongs,...photoSongs],corrections:listeningProfileCorrections,scenes:sceneTags,reviewedProfiles:[...reviewedSceneProfiles,...reviewedGirlProfiles,...reviewedBoyProfiles,...reviewedAdditionalProfiles,...reviewedUnavailableA,...reviewedUnavailableB,...reviewedRemainingAkmu,...reviewedRemainingCollabs,...reviewedRemainingSes,...reviewedBiSoloProfiles,...reviewedKangDanielSoloProfiles,...reviewedSamuelSoloProfiles,...reviewedSeulgiSoloProfiles,...reviewedSoyeonSoloProfiles]};
export const catalogWithoutAudio=()=>calibrateCatalog(assembledSongs,curationOptions);
export const songs=calibrateCatalog(assembledSongs,{...curationOptions,audioProfiles:[...audioListeningProfiles,...soloAudioListeningProfiles,...threeSoloAudioListeningProfiles]});
export const unfinished=[
 ...ostPending,
 {id:'neon-memory',title:'Neon',artist:'Artist to add',lovedYear:2026,note:'A favorite this year. The artist and version are still to be added.'},
 {id:'one-spot-memory',title:'One Spot',artist:'TWICE · title to confirm',lovedYear:null,note:'Saved as remembered. Possibly ONE SPARK; the exact track is still to be confirmed.'},
 {id:'hug-memory',title:'Hug',artist:'Artist / version to confirm',lovedYear:null,note:'Saved with the original H.O.T. reference. The best-known track with this title is by TVXQ!; keeping the memory open until confirmed.'},
 {id:'a-nation-memory',title:'a-nation memory',artist:'JYJ · performance to add',lovedYear:null,note:'A live-performance memory. The song, year, and recording will be added later.'}
];
export const sources=[
 ['TVXQ! — Bolero, original release','https://toho-jp.net/discography/detail.php?id=1003645'],
 ['BESTie — 2026 chart resurgence, SBS','https://news.sbs.co.kr/english/article.do?news_id=N1008773370'],
 ['Eigendrum — visual and interaction inspiration','https://eigendrum.com/#p=pentagon'],
 ['BESTie — Love Options, official video','https://www.youtube.com/watch?v=NPqtL1dtrlA'],
 ['BIGBANG — Haru Haru, official video','https://www.youtube.com/watch?v=MzCbEdtNbJ0'],
 ['BIGBANG — GiiiRIP release, KBS World','https://world.kbs.co.kr/service/contents_view.htm?board_seq=472956&lang=i'],
 ['SOYEON — 2026 solo release','https://biz.chosun.com/en/en-entertainment/2026/09/10/3HGEFGCFRNE4TAUXLVC2RPQ7FY/'],
 ['TVXQ! — artist catalog and Hug','https://www.melon.com/artist/detail.htm?artistId=108316']
];
