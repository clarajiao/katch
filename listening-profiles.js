// Reviewed exceptions to broad catalog mood templates. These numbers are
// editorial intensity, not measured audio features. Sources and rationale:
// docs/shape-recommendation-contracts.md#recording-profile-corrections
const rough={tags:['dramatic','dancefloor','nostalgic','bittersweet'],energy:82};
const paperCuts={tags:['comforting','bittersweet','dreamy'],energy:30,description:'A softer place to sit with a lingering feeling.'};
const lupin={tags:['defiant','dancefloor','dramatic'],energy:88,description:'Sharp beats and a fearless burst of energy.'};
// Keyword QA source notes: docs/keyword-audit-2026-12-14.md.
export const listeningProfileCorrections={
 'complete-exo-cbx-1458326042':paperCuts,
 'complete-exo-cbx-1479735315':paperCuts,
 'latest-1391576694':lupin,
 'latest-1443123280':lupin,
 'hit-twice-1515404862':{tags:['dancefloor','summer','crush'],energy:82},
 'hit-winner-1367370216':{tags:['sunshine','summer','dancefloor','crush'],energy:74},
 'hit-aespa-1600008461':{tags:['dreamy','dancefloor','crush'],energy:68},
 'girls-1754048194':rough,
 'girls-1381781562':rough,
};
