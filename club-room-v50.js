/* Jazz Companion v50 — acoustic room choices; entirely local procedural impulse responses. */
(() => {
 'use strict';
 const profiles={
  sec:{label:'Studio sec',live:0,studio:0,tail:.18,damp:.52},
  club:{label:'Petit club',live:.16,studio:.105,tail:.72,damp:.69},
  salle:{label:'Salle feutrée',live:.24,studio:.17,tail:1.55,damp:.82}
 };
 const key='jazzcompanion-room-v50',controls=new Set(),bindings=new Set(),irs=new WeakMap();
 let current='club';try{const v=localStorage.getItem(key);if(Object.hasOwn(profiles,v))current=v;}catch{}
 function impulse(ctx,name){
  let bank=irs.get(ctx);if(!bank)irs.set(ctx,bank={});if(bank[name])return bank[name];
  const p=profiles[name],sr=ctx.sampleRate,n=Math.max(128,Math.ceil(p.tail*sr)),ir=ctx.createBuffer(2,n,sr);
  for(let c=0;c<2;c++){
   const a=ir.getChannelData(c);let rng=0x791cc+20011*c,last=0;
   for(let i=0;i<n;i++){rng=(Math.imul(1664525,rng)+1013904223)>>>0;last=last*p.damp+(rng/2147483648-1)*(1-p.damp);
    const t=i/sr;if(t>.032)a[i]=.15*last*Math.min(1,(t-.032)/.019)*Math.pow(1-i/n,2.7);}
   const reflections=(name==='salle'?[.020,.036,.058,.081]:[.012,.025,.041,.054]).map((t,j)=>[t+(c===0?.002:.005)*j,(j%2?-1:1)*.26*Math.pow(.74,j)]);
   for(const [t,g] of reflections){const i=Math.round(t*sr);if(i+3<n){a[i]+=g;a[i+1]+=.22*g;a[i+3]-=.12*g;}}
  }
  bank[name]=ir;return ir;
 }
 function gainParam(param,v,t,c=.025){
  if(typeof param.cancelAndHoldAtTime==='function')param.cancelAndHoldAtTime(t);
  else {param.cancelScheduledValues(t);param.setValueAtTime(param.value,t);}
  param.setTargetAtTime(v,t,c);
 }
 function apply(b,immediate=false){
  if(b.disposed)return;
  clearTimeout(b.timer);const p=profiles[current],level=p[b.kind],now=b.ctx.currentTime;
  b.level=level;b.name=current;
  if(immediate||b.ctx.state!=='running'){
   if(level>0)b.conv.buffer=impulse(b.ctx,current);
   b.wet.gain.value=level;return;
  }
  if(level===0){gainParam(b.wet.gain,0,now);return;}
  if(b.conv.buffer===impulse(b.ctx,current)){gainParam(b.wet.gain,level,now);return;}
  gainParam(b.wet.gain,0,now,.018);
  const target=current;
  b.timer=setTimeout(()=>{
   if(b.disposed||target!==current)return;
   b.conv.buffer=impulse(b.ctx,target);
   gainParam(b.wet.gain,level,b.ctx.currentTime,.033);
  },78);
 }
 function bind(ctx,conv,wet,kind){
  const b={ctx,conv,wet,kind,name:current,disposed:false};bindings.add(b);apply(b,true);
  return ()=>{clearTimeout(b.timer);b.disposed=true;bindings.delete(b);try{conv.disconnect();wet.disconnect();}catch{}};
 }
 function set(name){
  if(!Object.hasOwn(profiles,name))return;current=name;
  try{localStorage.setItem(key,name);}catch{}
  for(const s of controls){if(s.isConnected)s.value=name;else controls.delete(s);}
  for(const b of bindings)apply(b);
 }
 function control(parent){
  if(!parent||parent.querySelector('[data-jc-room50]'))return;
  const label=document.createElement('label');label.className='field jc-room50';
  const text=document.createElement('span');text.textContent='Acoustique';label.append(text);
  const select=document.createElement('select');select.dataset.jcRoom50='';select.setAttribute('aria-label','Acoustique du groupe');
  for(const [v,p] of Object.entries(profiles))select.add(new Option(p.label,v));
  select.value=current;select.addEventListener('change',()=>set(select.value));label.append(select);parent.append(label);controls.add(select);
 }
 window.JCClubRoom50={bind,set,control,stats:()=>({current,levels:[...bindings].map(b=>({kind:b.kind,level:b.level,seconds:b.level?b.conv.buffer?.duration||0:0}))})};
})();
