// Directional travel prevents tiny trackpad movements from flickering the header.
export function createHeaderVisibility({hideAfter=96,revealAfter=8}={}) {
 let visible=true,lastY=0,direction=0,travel=0;
 function reveal(y=lastY){visible=true;lastY=y;direction=0;travel=0;return visible;}
 function update(y,{topBoundary=96,keepVisible=false}={}) {
  y=Math.max(0,y);
  if(y<=topBoundary||keepVisible)return reveal(y);
  const delta=y-lastY;lastY=y;
  if(delta===0)return visible;
  const nextDirection=Math.sign(delta);
  travel=nextDirection===direction?travel+Math.abs(delta):Math.abs(delta);
  direction=nextDirection;
  if(visible&&direction===1&&travel>=hideAfter){visible=false;travel=0;}
  else if(!visible&&direction===-1&&travel>=revealAfter){visible=true;travel=0;}
  return visible;
 }
 return {update,reveal};
}

export function setupScrollHeader(header) {
 if(!header)return;
 const state=createHeaderVisibility();
 let height=header.offsetHeight,frame=0;
 const position=()=>Math.max(0,Math.min(window.scrollY,document.documentElement.scrollHeight-window.innerHeight));
 const render=visible=>header.classList.toggle('is-scrolled-away',!visible);
 const reveal=()=>render(state.reveal(position()));
 const measure=()=>{height=header.offsetHeight;document.documentElement.style.setProperty('--header-height',height+'px');reveal();};
 window.addEventListener('scroll',()=>{
  if(frame)return;
  frame=requestAnimationFrame(()=>{
   frame=0;
   const keepVisible=!!header.querySelector(':focus-visible');
   render(state.update(position(),{topBoundary:height,keepVisible}));
  });
 },{passive:true});
 // Offscreen links remain reachable: keyboard focus reveals them immediately.
 header.addEventListener('focusin',reveal);
 window.addEventListener('hashchange',reveal);
 window.addEventListener('pageshow',reveal);
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(measure).observe(header);
 else window.addEventListener('resize',measure);
 measure();
}
