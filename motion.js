import {smoothPath} from './engine.js';

// A playback-driven visual interpretation, not a measured audio spectrum. Use
// media time so pause/seek are faithful and motion never drives audio playback.
export function morphLayer(points,{time=0,layer=1,energy=65,closed=true,impulse=0}={}) {
 if(layer===0)return points.map(p=>({...p}));
 const intensity=.45+Math.max(0,Math.min(100,energy))/180;
 const phase=time*(.9+energy/150)+layer*.8;
 if(!closed)return points.map((p,i)=>{
  const before=points[Math.max(0,i-1)],after=points[Math.min(points.length-1,i+1)],dx=after.x-before.x,dy=after.y-before.y,length=Math.hypot(dx,dy)||1;
  const envelope=Math.sin(i/Math.max(1,points.length-1)*Math.PI);
  const offset=Math.sin(i/Math.max(1,points.length-1)*Math.PI*4-phase)*Math.min(layer*6.5-2,12)*intensity*envelope;
  return {x:p.x-dy/length*offset,y:p.y+dx/length*offset};
 });
 const scale=1-layer*.125;
 return points.map(p=>{
  const dx=p.x-250,dy=p.y-215,angle=Math.atan2(dy,dx),r=Math.hypot(dx,dy);
  const wave=Math.sin(angle*3+phase)*.095+Math.sin(angle*5-phase*.77)*.045;
  const radial=scale*(1+wave*intensity+Math.sin(phase*1.5)*.035+impulse*.035);
  const twist=Math.sin(phase*.6)*.11*(layer/5),a=angle+twist;
  return {x:250+Math.cos(a)*r*radial+Math.sin(phase*.8)*layer*2.7,y:215+Math.sin(a)*r*radial+Math.cos(phase*.67)*layer*2.2};
 });
}
export function shouldAnimate({status,hasShape,visible,reducedMotion,drawing}) {
 return status==='playing'&&hasShape&&visible&&!reducedMotion&&!drawing;
}
export function createShapeMotion({audio,layers,getStatus,getEnergy,isDrawing,isVisible}) {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let shape=null,paths=[],frame=0,lastFrame=0,struckAt=-100;
 const eligible=()=>shouldAnimate({status:getStatus(),hasShape:!!shape,visible:!document.hidden&&isVisible(),reducedMotion:reduced.matches,drawing:isDrawing()});
 function tick(timestamp){
  frame=0;if(!eligible())return;
  if(timestamp-lastFrame>=32){
   lastFrame=timestamp;const time=audio.currentTime||0,energy=getEnergy()??65,impulse=Math.exp(-(time-struckAt)*4);
   for(const path of paths){const layer=Number(path.dataset.flowLayer);path.removeAttribute('transform');path.setAttribute('d',smoothPath(morphLayer(shape.points,{time,layer,energy,closed:shape.closed,impulse:Number.isFinite(impulse)&&impulse<=1?impulse:0}),shape.closed));}
  }
  frame=requestAnimationFrame(tick);
 }
 function sync(){
  if(eligible()){if(!frame)frame=requestAnimationFrame(tick);}
  else if(frame){cancelAnimationFrame(frame);frame=0;}
  layers.dataset.motion=eligible()?'playing':'still';
 }
 function setShape(points,closed){
  // Cap dense hand drawings without allowing sampling density to affect cost.
  const stride=Math.max(1,Math.ceil(points.length/120));
  const sampled=points.filter((_,i)=>i%stride===0);if(sampled.at(-1)!==points.at(-1))sampled.push(points.at(-1));
  shape={points:sampled,closed};paths=[...layers.querySelectorAll('[data-flow-layer]')];sync();
 }
 function clear(){shape=null;paths=[];sync();}
 function strike(){struckAt=audio.currentTime||0;sync();}
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
 audio.addEventListener('seeking',sync);
 return {setShape,clear,sync,strike};
}
