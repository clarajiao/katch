// Fast, local suggestions for a small vocabulary of doodles. This is geometry,
// not a vision model: keep the guess visible and let listeners correct it.
export const TREE_PROFILES={
 tree:{name:'Tree / forest',label:'Trees, forest & fresh air',tags:['nature'],energy:50,energyRange:[0,85],neighbors:[]},
 'christmas-tree':{name:'Christmas tree',label:'Christmas & winter warmth',tags:['winter'],energy:42,energyRange:[0,90],neighbors:[]}
};

// A closed heart has two upper lobes, a central notch, and one centered lower
// point. Its notch and tip are meaningful, not evidence of aggressive music.
export function recognizeHeart(input,closed){
 if(!closed||input.length<12)return false;
 const xs=input.map(p=>p.x),ys=input.map(p=>p.y),minX=Math.min(...xs),minY=Math.min(...ys);
 const w=Math.max(...xs)-minX,h=Math.max(...ys)-minY;
 if(w/h<.65||w/h>1.8)return false;
 const points=input.map(p=>({x:(p.x-minX)/w,y:(p.y-minY)/h}));
 const top=(lo,hi)=>Math.min(...points.filter(p=>p.x>lo&&p.x<hi).map(p=>p.y));
 const left=top(.12,.4),right=top(.6,.88),notch=top(.45,.55);
 if(![left,right,notch].every(Number.isFinite)||left>.18||right>.18||notch>.5||notch-Math.max(left,right)<.045)return false;
 const bottom=points.filter(p=>p.y>.86),lower=points.filter(p=>p.y>.75);
 const width=band=>Math.max(...band.map(p=>p.x))-Math.min(...band.map(p=>p.x));
 return bottom.length>=3&&width(bottom)<.4&&width(lower)<.65&&bottom.every(p=>Math.abs(p.x-.5)<.24);
}

export function recognizeTree(input){
 if(input.length<4)return null;
 const minX=Math.min(...input.map(p=>p.x)),minY=Math.min(...input.map(p=>p.y));
 const w=Math.max(...input.map(p=>p.x))-minX,h=Math.max(...input.map(p=>p.y))-minY;
 if(w/h<.3||w/h>1.2||Math.min(w,h)<20)return null;
 // Intersect the actual stroke with horizontal bands. Retracing a branch,
 // starting at the trunk, and varying drawing speed must not change the guess.
 const points=input.map(p=>({x:(p.x-minX)/w,y:(p.y-minY)/h}));
 const rows=Array.from({length:60},(_,i)=>{
  const y=(i+.5)/60,xs=[];
  for(let j=1;j<points.length;j++){
   const a=points[j-1],b=points[j];
   if(y<Math.min(a.y,b.y)||y>Math.max(a.y,b.y)||Math.abs(a.y-b.y)<1e-6)continue;
   xs.push(a.x+(b.x-a.x)*(y-a.y)/(b.y-a.y));
  }
  const lo=xs.length?Math.min(...xs):0,hi=xs.length?Math.max(...xs):0;
  return {width:hi-lo,center:(lo+hi)/2,present:xs.length>0};
 });
 const lower=rows.slice(51,59);
 if(lower.some(r=>!r.present||r.width>.28||Math.abs(r.center-.5)>.17))return null;
 if(Math.max(...lower.map(r=>r.width))-Math.min(...lower.map(r=>r.width))>.09)return null;
 // A crown ends above a narrow, centered trunk. This abrupt transition keeps
 // ordinary circles, hearts and mountain triangles out of the tree category.
 const boundary=rows.findIndex((r,i)=>i>=30&&i<=50&&r.width>.48&&rows[i+5]?.width<.25&&rows.slice(i+5,59).every(q=>q.present&&q.width<.3));
 if(boundary<0)return null;
 const crown=rows.slice(0,boundary+1);
 if(crown.filter(r=>r.width>.5).length<10||crown.filter(r=>r.width>.5).some(r=>Math.abs(r.center-.5)>.2))return null;
 // Two or more widening tiers with clear inward notches suggest a fir tree.
 // A single rounded crown is a forest association, not automatically Christmas.
 let tiers=0,peak=0,waiting=false;
 for(const r of crown){
  if(waiting){if(r.width>peak+.12){waiting=false;peak=r.width;}else peak=Math.min(peak,r.width);}
  else {peak=Math.max(peak,r.width);if(peak-r.width>.16){tiers++;waiting=true;peak=r.width;}}
 }
 return tiers>=2?'christmas-tree':'tree';
}

// Seasonal imagery is editorial metadata from explicit titles, not a claim
// about a recording's genre or release season. Do not tag every winter release.
export function withSeasonalImagery(song){
 const title=song.title||'';
 const winter=/\b(?:christmas|winter|first snow|miracles in december|merry\s*&\s*happy)\b|크리스마스|겨울|첫\s?눈|初雪|圣诞/i.test(title);
 return winter?{...song,tags:[...new Set([...song.tags,'winter'])]}:song;
}
