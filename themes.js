// Editorial associations, not a claim that every song is a feminist manifesto.
// Song-level curation keeps “women's empowerment” distinct from female artist,
// loud production, or a group's overall image. Sources and scope live in docs.
const womenPower={
 'into-new-world':'Solidarity, hope and moving forward together.',
 'tomboy':'Refusing prescribed gender roles.',
 'hit-g-i-dle-1802482389':'Nxde: self-definition rather than objectification.',
 'queencard':'Self-worth beyond beauty standards.',
 'hit-g-i-dle-1801725652':'Super Lady: confidence and women standing together.',
 'hit-g-i-dle-1504618600':'LION: leadership and claiming your own space.',
 'hit-g-i-dle-1802620993':'Allergy: confronting comparison and insecurity.',
 'lovesick-girls':'Clara’s association: sisterhood and resilience through heartbreak.',
 'ddu-du':'Unapologetic self-assurance.',
 'itzy-wannabe':'Being yourself rather than someone else.',
 'complete-itzy-1581610446':'DALLA DALLA: individuality and self-acceptance.',
 'mamamoo-hip':'Self-expression despite outside judgment.',
 'hit-mamamoo-1888604292':'Yes I am: owning your individuality.',
 'solo-hwasa-1695485650':'Maria: self-compassion in the face of criticism.',
 'solo-hwasa-1840596810':'I Love My Body: body acceptance and self-worth.',
 'disc-boa-1439776262':'Woman: confidence in womanhood.',
 'hit-miss-a-1698479861':'I Don’t Need a Man: independence and agency.',
 'complete-clc-1451047661':'No: refusing imposed appearances and expectations.',
 'complete-clc-1465682220':'ME: celebrating your own identity.',
 '2ne1-i-am-the-best':'Bold self-confidence.',
 '2ne1-go-away':'Reclaiming agency after a breakup.',
 'hit-ive-1680047366':'I AM: trusting your own path.',
 'antifragile':'Growing stronger through adversity.',
 'hit-le-sserafim-1621089608':'FEARLESS: stepping forward with self-belief.',
 'solo-jennie-1772760254':'Mantra: celebrating women and self-confidence.',
 'this-is-for':'Encouragement, assertiveness and inner strength.',
 'feel-special':'Finding strength through mutual support.',
 'i':'Finding your own voice and freedom.',
 'palette':'Quiet self-knowledge and acceptance.'
};

export function withListeningThemes(song){
 const themes=Object.hasOwn(womenPower,song.id)?['women-power']:[];
 // This is a title/imagery connection, not an assertion about lyrics or genre.
 // Ignore album/OST names in parentheses and Korean 불꽃 (flame/fireworks).
 const title=song.title.replace(/\([^)]*\)/g,'').replace(/불꽃/g,'');
 if(/\b(?:flowers?|flowering|flowerbomb|sunflowers?|wildflowers?|wallflower|blossoms?|bloom(?:s|ing)?)\b|꽃/iu.test(title))themes.push('flowers');
 // Weather titles supply a concrete rainy-day connection. A floral shower is
 // not rain, and artist/album names do not determine a song’s scene.
 if(/\b(?:rain|rainy|raining|raindrops?)\b|\b(?:sudden|sun|sunny|april)\s+showers?\b|雨|(?:소나기|빗소리|장마)/iu.test(title))themes.push('rain');
 if(!themes.length)return song;
 const aliases=themes.includes('flowers')?['花朵','鲜花','開花','开花','꽃','flower','blossom']:[];
 if(song.id==='hit-bigbang-1358544592')aliases.push('花路','꽃길');
 if(themes.includes('rain'))aliases.push('雨天','下雨','rain','비 오는 날');
 const flowerAnchor=['solo-jisoo-1679414587','hit-bigbang-1358544592'].includes(song.id);
 const rainAnchor=['heize-1569744098','solo-taeyeon-1080296146'].includes(song.id);
 return {...song,tags:[...new Set([...song.tags,...themes])],searchAliases:[...new Set([...song.searchAliases||[],...aliases])],themeAffinity:{...song.themeAffinity,...flowerAnchor?{flowers:8}:{},...rainAnchor?{rain:8}:{}}};
}
