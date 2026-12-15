import {createPreviewVolume} from './player.js?v=compact-player';

export function setupPlayerControls(bar,audio,{uiIcon,toast}){
 const find=selector=>bar.querySelector(selector);
 const settings=find('#player-settings'),toggle=find('#settings-toggle');
 const autoplayNext=find('#autoplay-next');
 const volumeButton=find('#volume-toggle'),volumeControls=find('.player-volume');
 const range=find('#volume'),volume=createPreviewVolume(audio);

 for(const checkbox of [find('#autoplay-draw'),autoplayNext]){
  const key='katch-'+checkbox.id;
  try{checkbox.checked=localStorage.getItem(key)!=='false';}catch{}
  checkbox.addEventListener('change',()=>{
   try{localStorage.setItem(key,String(checkbox.checked));}catch{}
  });
 }

 // Keep the last song on the page reachable when the drawer or language changes.
 function measure(){
  document.documentElement.style.setProperty('--player-height',bar.offsetHeight+'px');
 }
 if(globalThis.ResizeObserver)new ResizeObserver(measure).observe(bar);
 else window.addEventListener('resize',measure);

 function showSettings(open){
  settings.hidden=!open;
  toggle.setAttribute('aria-expanded',String(open));
  measure();
 }
 toggle.addEventListener('click',()=>showSettings(settings.hidden));

 const volumeOpen=()=>volumeButton.getAttribute('aria-expanded')==='true';
 function showVolume(open){
  volumeButton.setAttribute('aria-expanded',String(open));
  bar.classList.toggle('volume-open',open);
  if(open)range.focus({preventScroll:true});
 }
 volumeButton.addEventListener('click',()=>showVolume(!volumeOpen()));
 function dismissVolume(event){
  if(volumeOpen()&&!volumeControls.contains(event.target))showVolume(false);
 }
 document.addEventListener('pointerdown',dismissVolume);
 document.addEventListener('focusin',dismissVolume);
 matchMedia('(max-width: 740px)').addEventListener('change',()=>showVolume(false));
 bar.addEventListener('keydown',event=>{
  if(event.key!=='Escape')return;
  if(volumeOpen()){
   showVolume(false);
   volumeButton.focus({preventScroll:true});
  }else if(!settings.hidden){
   showSettings(false);
   toggle.focus({preventScroll:true});
  }
 });

 function displayVolume(){
  range.value=Math.round(volume.value*100);
  const percent=range.value+'%';
  range.setAttribute('aria-valuetext',percent);
  range.style.setProperty('--played',percent);
  find('.volume-value').textContent=percent;
  const icon=range.value==='0'?'muted':'volume';
  for(const mark of volumeControls.querySelectorAll('[data-ui-icon]')){
   if(mark.dataset.uiIcon!==icon){
    mark.dataset.uiIcon=icon;
    mark.innerHTML=uiIcon(icon);
   }
  }
 }
 displayVolume();
 range.addEventListener('input',async()=>{
  try{await volume.set(range.valueAsNumber/100);}
  catch{toast('Use your device’s volume buttons.');}
  displayVolume();
 });

 return {
  canAdvance:()=>autoplayNext.checked,
  update(song,status){
   const wasHidden=bar.hidden;
   bar.hidden=!song;
   bar.dataset.status=status;
   if(!song){showVolume(false);showSettings(false);}
   else if(wasHidden||!globalThis.ResizeObserver)measure();
  }
 };
}
