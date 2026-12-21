// Use the original mixer controls so gains, mute memory and Studio stay in sync.
(()=>{
 'use strict';
 const get=id=>document.getElementById(id);
 if(!window.JazzMixer44)return;
 const style=document.createElement('style');
 style.textContent=`
 .jc50-player[role=button]{cursor:pointer;touch-action:manipulation}
 .jc50-player[role=button]:focus-visible{outline:2px solid #ffd78b;outline-offset:1px}
 #mix126{position:fixed;inset:auto;margin:0;box-sizing:border-box;width:min(280px,calc(100vw - 16px));padding:10px 14px 12px;border:1px solid #936a44;border-radius:14px;background:#20191e;color:#ffe4b9;box-shadow:0 10px 30px #0008;z-index:2147483646;font:14px system-ui}
 #mix126[hidden]{display:none!important}
 #mix126 header{display:flex;align-items:center;gap:8px;background:none;padding:0;position:static;box-shadow:none;border:0}
 #mix126 b{flex:1}
 #mix126 output{font-variant-numeric:tabular-nums;color:#f5c27b}
 #mix126 button{cursor:pointer;min-height:38px;border-radius:9px;font:600 14px system-ui;padding:0 10px;background:#493129;color:#ffe3b2;border:1px solid #986d4b}
 #mix126 button:first-of-type[aria-label]{width:36px;font-size:21px;border:0;background:transparent;color:#ffe3b2}
 #mix126>button{width:100%}
 #mix126 input{display:block;box-sizing:border-box;width:100%;height:38px;margin:2px 0 7px;accent-color:#eeb364;cursor:pointer;touch-action:pan-y}
 `;
 document.head.append(style);
 const box=document.createElement('div');
 box.id='mix126';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-labelledby','mix126name');
 box.innerHTML='<header><b id="mix126name"></b><output></output><button type="button" aria-label="Fermer">×</button></header><input type="range" min="0" max="100" step="1"><button type="button"></button>';
 document.body.append(box);
 const watch=new MutationObserver(()=>{if(current&&!current.card.isConnected)close()});
 const [closeBtn,mute]=box.querySelectorAll('button'),slider=box.querySelector('input'),value=box.querySelector('output');
 const native=typeof box.showPopover==='function';
 if(native)box.popover='manual';
 let current=null,rows,focusKey;
 function close(back=false){
  if(!current)return;
  const card=current.card;current=null;watch.disconnect();
  card.setAttribute('aria-expanded','false');
  if(native&&box.matches(':popover-open'))box.hidePopover();
  box.hidden=true;
  if(back&&card.isConnected)card.focus({preventScroll:true});
 }
 function place(){
  if(!current)return;
  const r=current.card.getBoundingClientRect();
  if(!r.width||r.bottom<0||r.top>innerHeight)return close();
  const w=box.offsetWidth,h=box.offsetHeight;
  box.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+(r.width-w)/2))+'px';
  box.style.top=Math.max(8,Math.min(innerHeight-h-8,r.top>h+14?r.top-h-8:r.bottom+8))+'px';
 }
 function state(){
  const {key,row,live}=current;
  const isolated=focusKey&&focusKey!==key;
  const muted=row.mute.getAttribute('aria-pressed')==='true'&&focusKey!==key;
  const piano=key==='piano'&&!get('pianoComp').checked&&focusKey!==key;
  const lead=live&&!['piano','bass','drum'].includes(key);
  const off=lead&&(!get('solo').checked||+get('soloVol').value===0);
  return {isolated,muted,piano,lead,off};
 }
 function sync(){
  if(!current)return;
  if(!current.card.isConnected)return close();
  const {row}=current,{isolated,muted,piano,off}=state();
  slider.value=row.slider.value;
  value.textContent=slider.value+' %';
  mute.textContent=isolated?'Quitter le solo et activer':muted||off||piano||+slider.value===0?'Activer le son':'Couper le son';
 }
 window.mix126=(map,key)=>{rows=map;focusKey=key;sync()};
 function enable(){
  const {row,key}=current;
  if(state().isolated)rows.get(focusKey).solo.click();
  if(state().muted)row.mute.click();
  if(state().piano)get('jcPiano44').click();
  if(state().off){
   if(!get('solo').checked)get('solo').click();
   if(+get('soloVol').value===0){
    get('soloVol').value=100;get('soloVol').dispatchEvent(new Event('input',{bubbles:true}));
   }
  }
  refreshSliders();
 }
 function setVolume(n){
  const r=current.row.slider;
  r.value=n;r.dispatchEvent(new Event('input',{bubbles:true}));
 }
 slider.oninput=()=>{
  const n=+slider.value;
  if(n>0)enable();
  setVolume(n);
 };
 mute.onclick=()=>{
  const {isolated,muted,piano,off}=state();
  if(isolated||muted||piano||off||+slider.value===0){
   enable();if(+slider.value===0)setVolume(75);
  }else{
   if(focusKey===current.key)current.row.solo.click();
   if(!state().muted)current.row.mute.click();
  }
  sync();
 };
 closeBtn.onclick=()=>close(true);
 function open(card,keyboard){
  if(current?.card===card)return close();
  close();
  const v=card.dataset.instrument,key=v==='drums'?'drum':v.startsWith('vocal')?'vocal':v;
  const row=rows?.get(key);if(!row)return;
  const name=card.querySelector('span').textContent;
  watch.observe(card.parentElement,{childList:true});
  current={card,key,row,live:!!card.closest('#clubStage')};
  card.setAttribute('aria-expanded','true');
  get('mix126name').textContent=name;
  slider.setAttribute('aria-label','Volume · '+name);
  const host=card.closest('dialog')||document.body;
  if(box.parentNode!==host)host.append(box);
  box.hidden=false;sync();if(native)box.showPopover();place();
  if(keyboard)slider.focus({preventScroll:true});
 }
 window.card126=card=>{
  if(card.hasAttribute('aria-controls'))return;
  card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-haspopup','dialog');
  card.setAttribute('aria-controls',box.id);card.setAttribute('aria-expanded','false');
  card.addEventListener('click',()=>open(card,false));
  card.addEventListener('keydown',e=>{
   if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();if(!e.repeat)open(card,true)}
  });
 };
 document.querySelectorAll('.jc50-player').forEach(window.card126);
 refreshSliders();
 document.addEventListener('pointerdown',e=>{
  if(current&&!box.contains(e.target)&&!current.card.contains(e.target))close();
 },true);
 document.addEventListener('keydown',e=>{
  if(current&&e.key==='Escape'){e.preventDefault();e.stopPropagation();close(true)}
 },true);
 box.addEventListener('keydown',e=>e.stopPropagation());
 document.addEventListener('close',e=>{if(current&&e.target.contains(current.card))close()},true);
 addEventListener('resize',place);
 document.addEventListener('scroll',place,true);
})();
