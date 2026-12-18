/* Jazz Companion v50 — original vector stage. Visuals follow the Web Audio clock. */
(() => {
 'use strict';
 const stage=document.getElementById('clubStage');
 if(!stage||!document.getElementById('clubBand')||stage.dataset.jc50)return;
 const $id=id=>document.getElementById(id);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const titles={piano:'Piano',bass:'Contrebasse',drums:'Batterie',sax:'Sax ténor',alto:'Sax alto',trumpet:'Trompette',muted:'Trompette sourdine',guitar:'Guitare',vibes:'Vibraphone',clarinet:'Clarinette',vocal:'Chant',vocalMale:'Chanteur',vocalFemale:'Chanteuse'};
 const skin={bass:'#dfad82',drums:'#b97c58',sax:'#a46d58',alto:'#a46d58',trumpet:'#d69a6b',muted:'#d69a6b',piano:'#dcac8e'};
 const jackets={bass:'#446873',drums:'#783b59',piano:'#3a6273',trumpet:'#934e37',muted:'#934e37',sax:'#5a527c',alto:'#5a527c'};
 const defs=(v)=>'<defs><linearGradient id="jc50-g-'+v+'" x2="95%" y2="100%"><stop stop-color="#f6db95"/><stop offset="1" stop-color="#aa692f"/></linearGradient></defs>';
 function card(v,zone){
  const el=document.createElement('div');el.className='club-player jc50-player';el.dataset.instrument=v;
  const g='url(#jc50-g-'+v+'-'+zone+')', c=skin[v]||'#cb9677',j=jackets[v]||'#4b6863';
  const face='<path d="M37 50q11-8 23 0l11 38H24z" fill="'+j+'" stroke="#b48b6b" stroke-width="1"/><path d="M47 48v8l4 4 4-5v-8" fill="#e1d3ac"/><path d="M38 31q2-17 16-14 16 2 12 16l-4 9-6 7-11-3-7-10z" fill="'+c+'"/><path d="M37 32q-3-11 5-16 9-7 22-1l6 10-13 1-3-3-3 6-7-2-2 8z" fill="#252127"/><path d="M55 32l4 1m-2 7 3 0" fill="none" stroke="#432e2b" stroke-width="1.15" stroke-linecap="round"/>';
  const arms=(paths)=>'<g class="jc50-hands" fill="none" stroke="'+c+'" stroke-width="6" stroke-linecap="round">'+paths+'</g>';
  let art='';
  if(v==='bass')art='<path d="M81 16v70" stroke="#976344" stroke-width="6"/><path d="M81 53c-7-7-17-1-15 12-15 9-15 27-4 34 11 8 34 4 41-9 5-11-10-19-9-28 1-6-4-10-13-9z" fill="#a4573f" stroke="#d69451" stroke-width="2"/><path d="m75 73 14 0m-6-52v76m3-79v75" fill="none" stroke="#eec88f" stroke-width="1"/><path d="M73 80q-6 3-4 10m22-9q6 2 3 8" stroke="#542f32" stroke-width="2" fill="none"/>'+arms('<path d="M60 56l22-21m-47 20 24 28 20-6"/>');
  else if(v==='drums')art='<path d="M22 64v28m70-29v26" fill="none" stroke="#bdb198" stroke-width="2"/><g class="jc50-metal"><ellipse cx="22" cy="63" rx="19" ry="3" fill="'+g+'"/><ellipse cx="92" cy="60" rx="16" ry="3" fill="'+g+'"/></g><path d="M16 83q11-5 24 0v9q-13 7-24 0zM74 81q12-6 24 0v9q-12 8-24 1z" fill="#8d5465" stroke="#dcbe95" stroke-width="1"/><ellipse cx="56" cy="90" rx="18" ry="15" fill="#382a42" stroke="#d8ae79" stroke-width="2"/><ellipse cx="56" cy="90" rx="14" ry="11" fill="none" stroke="#784660"/>'+arms('<path d="m33 58-11 14m42-14 20 14"/><path d="m22 72-15-9m77 9 15-12" stroke="#ead7a4" stroke-width="2"/>');
  else if(v==='piano')art='<path d="M9 74h94v20H9z" fill="#1e1b28" stroke="#ba8f62" stroke-width="2"/><path d="M13 85h85m-84 10v10m81-10v10" stroke="#795941" stroke-width="2"/><g class="jc50-keys"><path d="M12 74h88v9H12z" fill="#f3e5c4"/><path d="M18 74v5m8-5v5m13-5v5m8-5v5m8-5v5m13-5v5m8-5v5m13-5v5" stroke="#30242b" stroke-width="3"/></g>'+arms('<path d="m32 54 1 11 11 10m20-20 1 12 15 8"/>');
  else if(v==='trumpet'||v==='muted')art='<g class="jc50-horn"><path d="M61 35h31l13-8v22l-13-9H61z" fill="'+g+'" stroke="#ffe0a6" stroke-width="1"/><path d="M67 40v10h21V37m-13-1V27m6 9v-9m6 9v-9" fill="none" stroke="#efc787" stroke-width="2"/><path d="M72 27h6m0 0h6m0 0h6" stroke="#fff0bd" stroke-width="1.3"/>'+(v==='muted'?'<ellipse cx="104" cy="38" rx="5" ry="10" fill="#b5acb4" stroke="#f1dbc5"/>':'')+arms('<path d="m33 55 18 2 23-19m-11 18 17-11"/>')+'</g>';
  else if(v==='sax'||v==='alto')art='<g class="jc50-horn"><path d="M61 35q21 4 15 19l-9 22q-5 13 8 13 13 0 15-13l2-8" fill="none" stroke="'+g+'" stroke-linecap="round" stroke-width="7"/><path d="m80 69 16 3 1-8-15-4z" fill="'+g+'" stroke="#ffe1a0" stroke-width="1"/><path d="m73 53 5 2m-7 4 5 2m-7 4 5 2" stroke="#f9e3af" stroke-width="1.6"/>'+arms('<path d="m34 55 17 10 18-11m-6 3 10 14"/>')+'</g>';
  else {
   const orig=clubIcon(v);el.innerHTML=orig;el.querySelector('svg')?.classList.add('jc50-other');
  }
  if(art)el.innerHTML='<svg viewBox="0 0 112 112" aria-hidden="true">'+defs(v+'-'+zone)+'<ellipse cx="57" cy="103" rx="45" ry="5" fill="#0c0810" opacity=".62"/><g class="jc50-figure">'+face+art+'</g></svg>';
  const label=document.createElement('span');label.textContent=titles[v]||'Soliste';el.append(label);return el;
 }
 const style=document.createElement('style');style.textContent=`
 .jc50-scene{isolation:isolate;border-color:#77523e;background:radial-gradient(ellipse at 74% -35%,#9f693748 0%,transparent 58%),radial-gradient(ellipse at 18% 0%,#8c4f513d,transparent 58%),linear-gradient(180deg,#2c2029,#151721 72%,#241c25);padding:11px 11px 8px;box-shadow:inset 0 0 0 1px #ffbd7b12}
 .jc50-scene::before{content:'';position:absolute;inset:auto 0 23px;height:40px;z-index:-1;background:repeating-linear-gradient(90deg,transparent 0 43px,#c3976720 44px 45px),linear-gradient(0deg,#56342664,#83634112);border-top:1px solid #d59d691b;pointer-events:none}
 .jc50-scene .club-top{color:#edcfad;font-weight:650;letter-spacing:.065em;min-width:0}.jc50-scene .club-top>span:last-child{text-align:right}
 .jc50-scene .club-band{gap:5px;margin:6px 0 8px}.jc50-scene .jc50-player{border:1px solid #d5a17613;border-radius:10px;padding:3px 1px 5px;background:radial-gradient(ellipse at 65% 42%,#c4996330,transparent 75%),#24202b85;overflow:hidden;opacity:.78;transition:opacity .16s ease,background .22s ease}
 .jc50-scene .jc50-player.playing{opacity:1}.jc50-scene .jc50-player.jc50-off{opacity:.42}.jc50-scene .jc50-player.lead{filter:none;border-color:#d6ad6e76;background:radial-gradient(ellipse at 58% 30%,#eead5540,transparent 79%),#362735c0}
 .jc50-scene .jc50-player svg{max-width:92px;width:100%;height:auto}.jc50-scene .jc50-player span{font-size:clamp(8px,2.4vw,11px);font-weight:550;white-space:normal;line-height:1.13;color:#efdcc4}
 .jc50-scene .jc50-player.lead span{color:#ffe1a4}.jc50-scene .club-player .club-body,.jc50-scene .club-player .club-arm{animation:none!important}
 .jc50-hands,.jc50-horn,.jc50-metal,.jc50-keys,.jc50-figure,.jc50-other{transform-box:fill-box;transform-origin:50% 70%}
 .jc50-footer{display:flex;justify-content:space-between;align-items:center;gap:7px;min-height:20px;color:#e3c9b2;font-size:10px}
 .jc50-footer strong{overflow-wrap:anywhere;letter-spacing:.015em;font-weight:620}.jc50-beats{display:flex;align-items:center;gap:4px;padding-right:2px;white-space:nowrap;flex-shrink:0}
 .jc50-beats i{width:7px;height:7px;border-radius:50%;border:1px solid #d5a67a60;background:#d9aa8019}.jc50-beats i.on{background:#ffca76;border-color:#fff0ce}.jc50-beats i:first-child.on{background:#ffe5bd}
 .jc50-motion{font:inherit;font-size:9px;color:#efcfaf;padding:3px 6px;min-height:27px;border:1px solid #c3956754;border-radius:7px;background:#1a1821;white-space:nowrap}
 .jc50-studio{position:relative;overflow:hidden;border:1px solid #77523e;border-radius:10px;margin:7px 0 5px;color:#fff4d7}
 .jc50-studio .jc50-player svg{max-width:60px}.jc50-studio .club-band{margin:4px 0 5px}
 .jc50-scene .club-break{z-index:3}
 @media(max-width:390px){.jc50-scene{padding:7px 6px 5px}.jc50-scene .club-band{gap:3px}.jc50-scene .club-top{font-size:9px;gap:3px}.jc50-motion{font-size:8px}.jc50-footer{font-size:9px}}
 @media(prefers-reduced-motion:reduce){.jc50-scene *{animation:none!important;transition:none!important}}
 .jc50-scene[data-motion="off"] *{animation:none!important;transition:none!important}
 `;document.head.append(style);
 const old={paint:clubPaint,beat:setBeat,drum,bass:bassNote,piano:pianoTone,lead:leadTone,stop:clubStop};
 let queue=[], ticket=0,runningView=false, autoMotion=true, studioScene=null, lastStudio=''; const animations=new Map(), latest=new Map();
 try{autoMotion=localStorage.getItem('jazzclub-stage-motion-v50')!=='0';}catch{}
 const enabled=()=>!reduce.matches&&autoMotion;
 function barline(scene){
  const f=document.createElement('div');f.className='jc50-footer';
  const label=document.createElement('strong');label.textContent='En attente';f.append(label);
  const beats=document.createElement('div');beats.className='jc50-beats';beats.setAttribute('aria-hidden','true');
  beats.append(...Array.from({length:4},()=>document.createElement('i')));f.append(beats);scene.append(f);
  return {label,beats,row:scene.querySelector('.club-band'),scene,last:'',b:-1};
 }
 function mark(s,text,b){
  if(text!==s.last){s.last=text;s.label.textContent=text;}
  if(s.b!==b){s.b=b;[...s.beats.children].forEach((el,i)=>el.classList.toggle('on',i===b));}
 }
 stage.dataset.jc50='1';stage.classList.add('jc50-scene');
 const live=barline(stage);
 const toggle=document.createElement('button');toggle.type='button';toggle.className='jc50-motion';stage.querySelector('.club-top').append(toggle);
 function setMotion(){
  const m=enabled();stage.dataset.motion=m?'on':'off';if(studioScene)studioScene.scene.dataset.motion=stage.dataset.motion;
  toggle.textContent=reduce.matches?'Mouvement réduit':m?'Mouvements : oui':'Mouvements : non';
  toggle.setAttribute('aria-pressed',String(m));toggle.title=reduce.matches?'Ce réglage respecte la préférence de ton appareil.':'Activer ou couper les mouvements du groupe';toggle.disabled=reduce.matches;
  if(!m){queue=[];for(const a of animations.values())a.cancel();animations.clear();}
 }
 toggle.addEventListener('click',()=>{autoMotion=!autoMotion;try{localStorage.setItem('jazzclub-stage-motion-v50',autoMotion?'1':'0');}catch{}setMotion();});
 reduce.addEventListener?.('change',setMotion);
 window.addEventListener('focus',setMotion);
 function syncMotion(){if(stage.dataset.motion!==(enabled()?'on':'off')||toggle.disabled!==reduce.matches)setMotion();}
 setMotion();
 function fill(view,lead,playing,levels={},mode='live'){
  lead=titles[lead]?lead:'sax';
  const keys=['bass','drums',lead,'piano'], listKey=keys.join('|');
  if(view.row.dataset.cards!==listKey||view.row.children[0]?.dataset.instrument!=='bass'){view.row.replaceChildren(...keys.map(k=>card(k,mode)));view.row.dataset.cards=listKey;}
  view.row.childNodes.forEach((card,i)=>{
   const k=keys[i],off=(levels[k]??1)<=.004;
   card.classList.toggle('playing',playing&&!off);
   card.classList.toggle('lead',playing&&i===2&&!off);
   card.classList.toggle('jc50-off',playing&&off);
  });
 }
 function fire(view,k,accent=1){
  if(!enabled())return;
  const card=view.row.querySelector('[data-instrument="'+k+'"]');if(!card||card.classList.contains('jc50-off'))return;
  const q=k==='drums'?['.jc50-hands','.jc50-metal']:k==='piano'?['.jc50-hands','.jc50-keys']:k==='bass'?['.jc50-hands']:['.jc50-horn','.jc50-other'];
  const now=performance.now(), markKey=view.scene.id+':'+k;
  if(now-(latest.get(markKey)??-Infinity)<44)return;latest.set(markKey,now);
  const amt=.68+Math.min(1,Math.max(0,accent))*.32;
  q.forEach((sel,i)=>{
   const target=card.querySelector(sel);if(!target?.animate)return;const key=markKey+':'+i;animations.get(key)?.cancel();
   const motion=k==='drums'?(i?'rotate(-'+(4*amt)+'deg)':'rotate('+(10*amt)+'deg) translateY('+(3*amt)+'px)')
    :k==='piano'?'translateY('+(3.8*amt)+'px)'
    :k==='bass'?'translateX('+(4.5*amt)+'px) rotate(-'+(4*amt)+'deg)'
    :'translateY(-'+(2.4*amt)+'px) rotate(-'+(4*amt)+'deg)';
   animations.set(key,target.animate([{transform:'none'},{transform:motion,offset:.21},{transform:'none'}],{duration:k==='drums'?126:k==='piano'?174:k==='bass'?195:255,easing:'ease-out'}));
  });
 }
 function pump(){
  ticket=0;syncMotion();if(!running||!ctx||!enabled()||document.hidden){queue=[];return;}
  const clock=ctx.getOutputTimestamp?.(), elapsed=clock?.performanceTime>0?Math.max(0,Math.min(.11,(performance.now()-clock.performanceTime)/1000)):0;
  const at=clock?.contextTime>0?Math.min(ctx.currentTime,clock.contextTime+elapsed):ctx.currentTime-(ctx.baseLatency||0), due=[],future=[];
  for(const e of queue){if(e.t>at+.009)future.push(e);else if(e.t>=at-.12)due.push(e);}
  queue=future;if(due.length&&runningView&&!$id('clubBreak')?.matches(':not([hidden])'))for(const e of due)fire(live,e.k,e.vol);
  if(queue.length)ticket=requestAnimationFrame(pump);
 }
 function pulse(k,t,vol){
  if(!k||!Number.isFinite(t)||!running||!enabled()||document.hidden)return;
  queue.push({k,t,vol});if(queue.length>350)queue.splice(0,queue.length-350);if(!ticket)ticket=requestAnimationFrame(pump);
 }
 function liveLevels(v){
  const state=window.JazzMixer44?.stats?.(),m=state?.factor||{};
  return {bass:(m.bass??1)*(+$id('bass').value/100),drums:(m.drum??1)*(+$id('drums').value/100),piano:($id('pianoComp').checked||state?.focused==='piano')?(m.piano??1)*(+$id('pianoVol').value/100):0,[v]:$id('solo').checked?(m[v.startsWith('vocal')?'vocal':v]??1)*(+$id('soloVol').value/100):0};
 }
 let liveVoice='sax';
 clubPaint=function(v,playing){
  syncMotion();old.paint(v,playing);runningView=!!playing;liveVoice=v&&titles[v]?v:'sax';
  fill(live,liveVoice,runningView,liveLevels(liveVoice));
  if(!playing)mark(live,$id('clubBreak')&&!$id('clubBreak').hidden?'Entracte':'En attente',-1);
 };
 setBeat=function(n){
  old.beat(n);
  if(n<0){mark(live,$id('clubBreak')&&!$id('clubBreak').hidden?'Entracte':'En attente',-1);return;}
  if(!activeBar)return;
  const ch=activeBar.chart.g[activeBar.idx], isCount=activeBar.count;
  let str=isCount?'Décompte':phaseName(activeBar.round,activeBar.chart)+' · Mes. '+(ch?.measure||1)+' / '+(activeBar.chart.g.at(-1)?.measure||1);
  if(str!==live.last||n!==live.b){fill(live,liveVoice,runningView,liveLevels(liveVoice));mark(live,str,n);}
 };
 drum=function(t,b,s,d,g,c){const r=old.drum(t,b,s,d,g,c);if(!c)pulse('drums',t,b===0||b===2?1:.72);return r;};
 bassNote=function(n,t,d,g){const r=old.bass(n,t,d,g);pulse('bass',t,.75);return r;};
 pianoTone=function(n,t,d,a,g){const r=old.piano(n,t,d,a,g);pulse('piano',t,a*4);return r;};
 leadTone=function(n,t,d,a,g,v,ex){const r=old.lead(n,t,d,a,g,v,ex);pulse(v||$id('soloVoice').value,t,ex?.accent??a*2);return r;};
 clubStop=function(){old.stop();queue=[];if(ticket)cancelAnimationFrame(ticket);ticket=0;runningView=false;};
 clubPaint(null,false);
 function studio(frame){
  syncMotion();let s=studioScene;
  if(!s){
   const phase=$id('jcStudioPhase47');if(!phase)return;
   const box=document.createElement('div');box.id='jcStageStudio50';box.className='jc50-scene jc50-studio';box.dataset.motion=stage.dataset.motion;box.hidden=true;
   box.innerHTML='<div class="club-top"><span>SESSIONS · SUR SCÈNE</span><span class="jc50-studio-head"></span></div><div class="club-band"></div>';
   phase.after(box);s=studioScene=barline(box);s.threshold=Object.create(null);s.title=box.querySelector('.jc50-studio-head');
  }
  if(!frame){s.scene.hidden=true;s.threshold={};lastStudio='';return;}
  s.scene.hidden=false;
  const key=frame.lead+'|'+frame.phase+'|'+Object.entries(frame.volumes).map(([k,v])=>k+':'+(v>.004)).join(',');
  if(key!==lastStudio){fill(s,frame.lead,true,frame.volumes,'studio');s.title.textContent=titles[frame.lead]||'Soliste';lastStudio=key;s.threshold={};}
  mark(s,frame.phase+' · Mes. '+frame.measure+' / '+frame.total,frame.beat);
  for(const [k,v] of Object.entries(frame.rms||{})){
   const last=s.threshold[k]??0;s.threshold[k]=last*.66+v*.34;
   // Onsets and accents in the decoded tracks, not a free-running beat animation.
   if(v>.012&&v>last*1.65+.005)fire(s,k,Math.min(1,v*8));
  }
 }
 window.JCClubScene50={studio,stats:()=>({motion:enabled(),live:live.last,beat:live.b,studio:studioScene?.last,studioVisible:!!studioScene&&!studioScene.scene.hidden})};
})();
