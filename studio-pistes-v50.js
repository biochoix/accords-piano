/* Jazz Companion v47. Mixer for every virtual arrangement + phase-aligned studio stems. */
(() => {
 'use strict';
 const url=new URL('.',document.currentScript.src), BASEKEY='jazzcompanion-mixer-v44';
 const names={piano:'Piano',bass:'Contrebasse',drum:'Batterie',vocal:'Chant',guitar:'Guitare',sax:'Sax ténor',alto:'Sax alto',trumpet:'Trompette',muted:'Trompette sourdine',clarinet:'Clarinette',vibes:'Vibraphone'};
 const lead=new Set(['sax','alto','trumpet','muted','clarinet','guitar','vibes','vocal']);
 const pans={guitar:-.22,sax:.08,alto:.12,trumpet:-.12,muted:-.12,clarinet:.12,vibes:.20,vocal:0};
 const base={refreshSliders,leadTone,killGate,start,stop,trioPlan,lockControls};
 let prefs={levels:{},muted:{},piano:true};
 try{const p=JSON.parse(localStorage.getItem(BASEKEY)||'null');if(p&&typeof p==='object')prefs={levels:p.levels||{},muted:p.muted||{},piano:p.piano!==false};}catch{}
 let focused=null, rows=new Map(), voiceSessions=new Map(), activeStudio=null, loadingStart=false;
 function save(){try{localStorage.setItem(BASEKEY,JSON.stringify(prefs));}catch{}}
 function range(n){return Math.max(0,Math.min(1,Number.isFinite(n)?n:1));}
 function level(k){return range(prefs.levels[k]??1);}
 function factor(k){return (focused?focused===k:!prefs.muted[k])?level(k):0;}
 function ramp(node,x){if(!node||!ctx)return;node.gain.cancelScheduledValues(ctx.currentTime);node.gain.setTargetAtTime(x,ctx.currentTime,.018);}
 function pianoEnabled(){return focused==='piano'||!!$('pianoComp').checked;}
 const bindVolume={piano:'pianoVol',bass:'bass',drum:'drums'};
 const fixed=['piano','bass','drum','vocal','guitar'];
 function updateMix(){
   base.refreshSliders();
   if(ctx){
    ramp(pianoGain,pianoEnabled()?Number($('pianoVol').value)/100*.65*factor('piano'):0);
    ramp(bassGain,Number($('bass').value)/100*.55*factor('bass'));
    ramp(drumGain,Number($('drums').value)/100*.42*factor('drum'));
    for(const map of voiceSessions.values())for(const [k,n] of map)ramp(n.g,factor(k));
    if(activeStudio)for(const [k,n] of activeStudio.tracks)ramp(n.g,factor(k)*(k==='piano'&&!pianoEnabled()?0:1)*(bindVolume[k]?Number($(bindVolume[k]).value)/100:1));
    if(activeStudio)ramp(activeStudio.master,Number($('master').value)/100);
   }
   for(const [k,r] of rows){
    r.mute.setAttribute('aria-pressed',String(!!prefs.muted[k]));r.mute.textContent=prefs.muted[k]?'Rétablir':'Muet';
    r.solo.setAttribute('aria-pressed',String(focused===k));
    const val=bindVolume[k]?Number($(bindVolume[k]).value):Math.round(level(k)*100);
    r.slider.value=String(val);r.mute.setAttribute('aria-label',(prefs.muted[k]?'Rétablir ':'Rendre muet : ')+names[k]);
   }
   const shortcut=$('jcPianoSolo44');if(shortcut)shortcut.setAttribute('aria-pressed',String(focused==='piano'));
 }
 refreshSliders=updateMix;
 function focus(k){focused=focused===k?null:k;updateMix();}
 function voiceOutput(gate,k){
  const key=gate||ctx;
  let m=voiceSessions.get(key);if(!m){m=new Map();voiceSessions.set(key,m);}
  let n=m.get(k);
  if(!n){const g=ctx.createGain(),pan=ctx.createStereoPanner?.();g.gain.value=factor(k);const dest=gate?.solo||soloGain;
   if(pan){pan.pan.value=pans[k]??0;g.connect(pan).connect(dest);}else g.connect(dest);
   n={g,pan};m.set(k,n);
  }
  return {...gate,solo:n.g};
 }
 leadTone=function(n,t,len,vel,gate,chosen,expr={}){
   let k=chosen||$('soloVoice').value;
   // Generated studio voices live on their own continuous track; do not reassemble sampled syllables.
   if(k==='vocalMale'||k==='vocalFemale')k='sax';
   if(!ctx||!lead.has(k))return base.leadTone(n,t,len,vel,gate,k,expr);
   return base.leadTone(n,t,len,vel,voiceOutput(gate,k),k,expr);
 };
 killGate=function(gate){
   const map=voiceSessions.get(gate);voiceSessions.delete(gate);base.killGate(gate);
   if(map)setTimeout(()=>{for(const n of map.values()){try{n.g.disconnect();n.pan?.disconnect();}catch{}}},520);
 };
 trioPlan=function(chart){
   if(!chart)return null;if(chart.arrangement)return chart.arrangement;
   const safe=chart.voice?.startsWith('vocal')?'sax':chart.voice;
   return chart.arrangement=makeTrioForm(chart.style,trioForm,safe||guideVoice(chart.style,chart.guideStep||0));
 };
 // Legacy vocal selector does not control new recorded-to-score studio tracks.
 $('vocalFrequency')?.closest('label')?.parentElement?.setAttribute('hidden','');
 const css=document.createElement('style');css.textContent=`
   #jcMixBtn44{white-space:nowrap} #jcMix44{width:min(640px,95vw);max-height:88dvh;overflow:auto;color:var(--ink,#222);background:var(--panel,#fffdf8);border:1px solid var(--line,#ddd);border-radius:14px;padding:18px}
   #jcMix44::backdrop{background:#12141cb0}#jcMix44 h2{margin:0}#jcMix44 .jcMixRows{margin:10px 0}#jcMix44 .jcMixRow{display:grid;grid-template-columns: minmax(88px,1fr) minmax(55px,1.3fr) repeat(2,auto);align-items:center;gap:7px;margin:6px 0}
   #jcMix44 .jcMixRow button{padding:5px 8px;white-space:nowrap}#jcMix44 button[aria-pressed=true],#jcPianoSolo44[aria-pressed=true]{background:var(--accent,#865629);color:#fff}
   #jcMix44 .jcStudioBox{padding:10px;border:1px solid var(--line,#ddd);border-radius:10px;margin-bottom:12px}#jcMix44 .jcStudioBox p{margin:4px 0 7px}
   #jcMix44 .jcControls{display:flex;flex-wrap:wrap;gap:7px;align-items:center}#jcStudioChord44{display:inline-block;font-size:1.15em;min-width:8ch} #jcMix44 [hidden]{display:none}
   @media(max-width:500px){#jcMix44{padding:11px}#jcMix44 .jcMixRow{gap:4px}#jcMix44 .jcMixRow button{padding:5px 6px}}
 `;document.head.append(css);
 const toolbar=$('start')?.closest('.transport')||$('start')?.parentElement;
 const open=document.createElement('button');open.id='jcMixBtn44';open.type='button';open.textContent='Mixage';
 const shortcut=document.createElement('button');shortcut.id='jcPianoSolo44';shortcut.type='button';shortcut.textContent='Piano seul'; shortcut.setAttribute('aria-pressed','false');
 if(toolbar&&toolbar.children.length<=6)toolbar.append(open,shortcut);else $('start')?.after(open,shortcut);
 shortcut.onclick=()=>focus('piano');
 const dlg=document.createElement('dialog');dlg.id='jcMix44';dlg.setAttribute('aria-labelledby','jcMixTitle44');document.body.append(dlg);
 dlg.innerHTML=`
 <div class="row"><h2 id="jcMixTitle44">Mixage</h2><button id="jcClose44" type="button">Fermer</button></div>
 <p class="small">Sur les morceaux joués par le groupe, coupe ou écoute seul n’importe quel instrument. Les MP3 que tu importes ne sont pas séparés.</p>
 <div class="jcControls"><label class="check"><input id="jcPiano44" type="checkbox"> Piano accompagnateur</label><button id="jcBand44" type="button">Sans piano</button><button id="jcAll44" type="button">Mix complet</button></div>
 <div id="jcRows44" class="jcMixRows"></div>
 <details id="jcMore44"><summary>Autres instruments solistes</summary><div id="jcMoreRows44" class="jcMixRows"></div></details>
 <div class="jcStudioBox"><strong>Sessions studio · pistes séparées</strong>
 <label class="field">Chercher un morceau studio<input id="jcStudioSearch46" type="search" placeholder="Titre, style ou chant"></label>
 <label class="field">Morceau pré-rendu<select id="jcStudioTune44"><option value="evening">Let the Evening Swing · chanté</option></select></label>
 <p id="jcStudioAbout44" class="small">Suis la grille et joue par-dessus, sans notation MIDI dans ce mode.</p>
 <label class="field">Forme de la session<select id="jcStudioMode47"><option value="suite">Thème → 2 solos → retour du thème</option><option value="head">Thème seul</option></select></label>
 <div class="jcControls"><button id="jcStudioPlay44" type="button" disabled>▶ Écouter / accompagner</button><button id="jcStudioStop44" type="button" disabled>Arrêter</button><strong id="jcStudioChord44">Fa · F7</strong></div><p id="jcStudioPhase47" class="small"></p>
 <p id="jcStudioState44" class="small" role="status">Préchargement des pistes…</p>
 <p class="small"><a href="credits-studio-v47.txt" target="_blank" rel="noopener">Crédits studio</a></p></div>`;
 const roomPanel=document.createElement('div');roomPanel.className='club-room-controls';
 $('jcStudioAbout44')?.parentElement?.append(roomPanel);window.JCClubRoom50?.control(roomPanel);
 const studioChords=['F6','F7','B♭7','F7','F7','B♭7','B°7','F7','D7','Gm7','C7','F7','F6'];
 const tracks=['piano','bass','drum','guitar','vocal'];
 const std={id:'evening',title:'Let the Evening Swing',tempo:104,vocals:'lyrics',chords:studioChords.map((name,i)=>({name,at:i*240/104})),sec:31.35,keys:tracks};
 const variations49={"uva3690":{"keys":["piano","bass","drum","trumpet"],"offsets":[0.08,50.177625,100.27525,150.372875],"returnOffsets":[200.4705,250.568125,300.66575,350.763375]},"uva4143":{"keys":["piano","bass","drum","sax"],"offsets":[0.08,56.1154687,112.1509375,168.1864063],"returnOffsets":[224.221875,280.2573438,336.2928125,392.3282812]},"uva3686":{"keys":["piano","bass","drum","muted"],"offsets":[0.08,38.6609375,77.241875,115.8228125],"returnOffsets":[154.40375,192.9846875,231.565625,270.1465625]},"uva3781":{"keys":["piano","bass","drum","trumpet"],"offsets":[0.08,72.681125,145.28225,217.883375],"returnOffsets":[290.4845,363.085625,435.68675,508.287875]}};
 let returnTracks=null;
 let suiteIndex={}, soloAssets=null, catalog=new Map([['evening',std]]), assets=new Map(), readyId='', pendingCatalog, generation=0, choiceToken=0, frame;
 function studioStop(ended=false){
  generation++;loadingStart=false;
  const previous=activeStudio;activeStudio=null;cancelAnimationFrame(frame);
  window.JCClubScene50?.studio(null);
  if(previous){for(const x of previous.tracks.values()){
    for(const src of x.sources){try{src.stop();src.disconnect();}catch{}}
    try{x.g.disconnect();x.pan?.disconnect();x.meter?.disconnect();}catch{}
   }try{previous.roomDispose?.();previous.master.disconnect();previous.limiter.disconnect();}catch{}}
  $('jcStudioStop44').disabled=true;$('jcStudioPlay44').disabled=!readyId;
  $('jcStudioMode47').disabled=!soloAssets;
  if(previous){$('jcStudioState44').textContent=ended?'Fin de la session.':'Session studio arrêtée.';$('jcStudioPhase47').textContent='';}
 }
 function displayClock(){
   if(!activeStudio)return;
   const s=activeStudio, chords=s.tune.chords, elapsed=Math.max(0,ctx.currentTime-s.at), which=Math.min(s.program.length-1,Math.floor(elapsed/s.cycle)), local=elapsed-which*s.cycle;
   const index=Math.max(0,chords.findLastIndex(c=>c.at<=local)), p=s.program[which];
   if(index!==s.bar||which!==s.phase){s.bar=index;s.phase=which;$('jcStudioChord44').textContent=chords[index].name;$('jcStudioState44').textContent='Accord '+(index+1)+' / '+chords.length;}
   const next=s.program[which+1], near=(s.cycle-local)<8*60/s.tune.tempo;
   const label=p.label+(next&&near?' · ensuite : '+next.label.toLowerCase():'');
   if($('jcStudioPhase47').textContent!==label)$('jcStudioPhase47').textContent=label;
   if(window.JCClubScene50&&ctx.currentTime-(s.lastScene||-1)>.032){
    s.lastScene=ctx.currentTime;
    const written=suiteIndex[s.tune.id]?.cycle??s.cycle,d=60/s.tune.tempo, offset=chords[0]?.at||0;
    const total=Math.max(1,Math.round(written/(4*d)));
    const pulse=Math.max(0,Math.floor((local-offset)/d)), measure=Math.min(total,Math.floor(pulse/4)+1);
    const lead=p.voice||s.tune.keys.findLast(k=>!['piano','bass','drum'].includes(k))||'sax';
    const volumes={},rms={};
    for(const k of ['bass','drum','piano',lead]){
      const x=s.tracks.get(k), alias=k==='drum'?'drums':k;
      volumes[alias]=(x?.g.gain.value||0)*s.master.gain.value;if(!x?.meter||volumes[alias]<=.004)continue;
      x.meter.getFloatTimeDomainData(x.samples);let sum=0;for(const z of x.samples)sum+=z*z;
      rms[alias]=Math.sqrt(sum/x.samples.length);
    }
    window.JCClubScene50.studio({lead,phase:p.label,measure,total,beat:local<offset||local>=written?-1:pulse%4,volumes,rms});
   }
   frame=requestAnimationFrame(displayClock);
 }
 async function startStudio(){
  if(loadingStart||activeStudio||!readyId||calibrating)return;
  loadingStart=true;const request=++generation,tune=catalog.get(readyId),suite=$('jcStudioMode47').value==='suite'?soloAssets:null;
  try{
   if(running)base.stop();document.getElementById('privateAudioPlayer')?.pause();
   await audio();
   if(request!==generation)return;
   const master=ctx.createGain(),lim=ctx.createDynamicsCompressor();lim.threshold.value=-5;lim.ratio.value=8;lim.attack.value=.008;lim.release.value=.13;
   master.connect(lim).connect(ctx.destination);
   let roomDispose;if(window.JCClubRoom50){const r=ctx.createConvolver(), wet=ctx.createGain();
    master.connect(r).connect(wet).connect(lim);roomDispose=JCClubRoom50.bind(ctx,r,wet,'studio');}
   const at=ctx.currentTime+.11, map=new Map();
   const program=suite?[{label:'Thème',n:-1},{label:'Solo · '+names[suite.keys[0]],n:0,voice:suite.keys[0]},{label:'Solo · '+names[suite.keys[1]],n:1,voice:suite.keys[1]},{label:'Retour du thème',n:-1}]:[{label:'Thème',n:-1}];
   const cycle=suite?.cycle||tune.sec;
   activeStudio={master,limiter:lim,roomDispose,at,tune,tracks:map,bar:-1,phase:-1,program,cycle};
   const baseKeys=tune.id==='evening'?new Set(['piano','bass','drum','guitar']):new Set(['piano','bass','drum']);
   function entry(k,channels){
     if(!map.has(k)){
      const g=ctx.createGain();let pan;
      if(channels===1&&ctx.createStereoPanner){pan=ctx.createStereoPanner();pan.pan.value=({piano:-.18,drum:.19,bass:0,...pans})[k]||0;g.connect(pan).connect(master);}
      else g.connect(master);
      const meter=ctx.createAnalyser();meter.fftSize=256;g.connect(meter);
      map.set(k,{g,pan,meter,samples:new Float32Array(meter.fftSize),sources:[]});
     }
     return map.get(k);
   }
   function schedule(k,b,offset,limit,pos,last=false){
     const x=entry(k,b.numberOfChannels), src=ctx.createBufferSource(), edge=ctx.createGain();
     src.buffer=b;src.connect(edge).connect(x.g);x.sources.push(src);
     const t=at+pos, len=Math.min(limit,b.duration-offset);
     if(len<=.025)throw Error('Piste de durée insuffisante');
     edge.gain.setValueAtTime(0,t);edge.gain.linearRampToValueAtTime(1,t+.005);
     edge.gain.setValueAtTime(1,t+Math.max(.006,len-(last?.08:.065)));edge.gain.linearRampToValueAtTime(0,t+len);
     src.start(t,offset,len);
     return src;
   }
   let ending;
   for(const [j,p] of program.entries()){
    const last=j===program.length-1, pos=j*cycle, limit=last?tune.sec:cycle+.032;
    const source=(j>0&&returnTracks)?returnTracks:assets;
    for(const [k,a] of source){
     if(p.n>=0&&!baseKeys.has(k))continue;
     const src=schedule(k,a.b,a.start,Math.min(limit,a.length),pos,last);
     if(k==='drum'&&last)ending=src;
    }
    if(p.n>=0){schedule(suite.keys[p.n],suite.buffer,suite.offsets[p.n],Math.min(limit,suite.sec),pos);}
   }
   updateMix();
   ending.onended=()=>{if(generation===request)studioStop(true);};
   $('jcStudioPlay44').disabled=true;$('jcStudioStop44').disabled=false;$('jcStudioMode47').disabled=true;
   displayClock();
  }catch(e){studioStop();$('jcStudioState44').textContent='Lecture audio impossible sur ce navigateur.';}finally{loadingStart=false;}
 }
 const pendingBlobs=new Map();
 async function loadBytes(path){
   if(!pendingBlobs.has(path)){
    const pending=fetch(new URL(path,url),{signal:AbortSignal.timeout(22000)}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status); return r.blob();}).catch(e=>{pendingBlobs.delete(path);throw e;});
    pendingBlobs.set(path,pending);
   }
   return (await pendingBlobs.get(path)).arrayBuffer();
 }
 async function chooseStudio(id){
  const token=++choiceToken;studioStop();readyId='';assets=new Map();returnTracks=null;soloAssets=null;$('jcStudioMode47').disabled=true;const tune=catalog.get(id);if(!tune)return;
  $('jcStudioPlay44').disabled=true;$('jcStudioChord44').textContent=tune.chords[0].name;
  $('jcStudioAbout44').textContent=tune.tempo+' BPM · '+tune.keys.map(k=>k==='vocal'?'Chant avec paroles':names[k]).join(' · ')+' · suis les accords sans notation MIDI dans ce mode.';
  $('jcStudioState44').textContent='Préchargement des pistes…';
  $('jcMore44').open=tune.keys.some(k=>!fixed.includes(k));
  try{
   await audio(true);
   let entries, nextReturn=null;
   if(id==='evening'){
    entries=await Promise.all(tracks.map(async k=>{
     let file=k==='drum'?'drums':k,b=await ctx.decodeAudioData(await loadBytes('studio/evening-'+file+'.mp3'));
     if(Math.abs(b.duration-31.35)>.09)throw Error('Pistes non synchronisées');
     return [k,{b,start:0,length:31.35}];
    }));
   }else if(variations49[id]){
    const v=variations49[id];
    const b=await ctx.decodeAudioData(await loadBytes('studio/v49-'+id+'.mp3'));
    if(b.duration<v.returnOffsets.at(-1)+tune.sec-.04)throw Error('Retour studio incomplet');
    entries=v.keys.map((k,i)=>[k,{b,start:v.offsets[i],length:tune.sec}]);
    nextReturn=new Map(v.keys.map((k,i)=>[k,{b,start:v.returnOffsets[i],length:tune.sec}]));
   }else{
    const b=await ctx.decodeAudioData(await studioBytes(tune,'studio/'+id+'-stems.mp3'+(id==='saints'||id==='chariot'?'?v=45':'')));
    if(!Array.isArray(tune.offsets)||tune.offsets.length!==tune.keys.length||b.duration<tune.offsets.at(-1)+tune.sec-.04)throw Error('Pistes non synchronisées');
    entries=tune.keys.map((k,i)=>[k,{b,start:tune.offsets[i],length:tune.sec}]);
   }
   if(token!==choiceToken)return;
   assets=new Map(entries);returnTracks=nextReturn;readyId=id;
   const jam=suiteIndex[id];
   if(jam?.keys?.length===2){
    try{
     const buffer=await ctx.decodeAudioData(await studioBytes(jam,'studio/'+id+'-solos-v47.mp3'));
     if(buffer.duration<jam.offsets[1]+jam.sec-.09||jam.cycle>jam.sec)throw Error('Durée solo');
     if(token!==choiceToken)return;
     soloAssets={...jam,buffer};
    }catch{if(token!==choiceToken)return;}
   }
   $('jcStudioMode47').disabled=!soloAssets;
   if(!soloAssets)$('jcStudioMode47').value='head';
   else $('jcStudioMode47').value=localStorage.getItem('jazzcompanion-form-v47')==='head'?'head':'suite';
   $('jcStudioState44').textContent=soloAssets?'Thème et deux solos prêts. Aucun chargement pendant la lecture.':entries.length+' pistes prêtes.';$('jcStudioPlay44').disabled=false;
  }catch(e){if(token===choiceToken)$('jcStudioState44').textContent='Pistes studio indisponibles. Le groupe virtuel reste utilisable.';}
 }
 async function studioBytes(record,path){
  if(!record.bundle)return loadBytes(path);
  if(!/^[st]47-[0-9]{2}\.bin$/.test(record.bundle)||!Number.isInteger(record.byteStart)||!Number.isInteger(record.byteEnd)||record.byteStart<0||record.byteEnd<=record.byteStart)throw Error('Paquet studio mal formé');
  const bytes=await loadBytes('studio/'+record.bundle);
  if(bytes.byteLength<record.byteEnd)throw Error('Paquet tronqué');
  return bytes.slice(record.byteStart,record.byteEnd);
 }
 function warm(){
  return pendingCatalog??=(async()=>{
   const select=$('jcStudioTune44');try{suiteIndex=await (await fetch(new URL('studio/catalog-solos-v47.json',url))).json();}catch{} const sources=await Promise.all(['studio/catalog-v45.json','studio/catalog-uv-v46.json','studio/catalog-uv-v47.json'].map(async p=>{try{return await (await fetch(new URL(p,url))).json();}catch{return [];}})), root=sources.flat();
   if(Array.isArray(root))for(const t of root){if(!/^[a-z][a-z0-9]+$/.test(t.id)||!t.chords?.length||!t.keys?.every(k=>names[k])||(t.keys.includes('vocal')&&t.vocals!=='lyrics'))continue;catalog.set(t.id,variations49[t.id]?{...t,keys:variations49[t.id].keys}:t);select.append(new Option(t.title+(t.vocals==='lyrics'?' · chanté':variations49[t.id]?' · nouvel arrangement':''),t.id));}
   await chooseStudio(select.value);
   // Fetch the rest as compressed audio in the background without inflating all the tracks into RAM.
   const todo=['saints','chariot'].filter(x=>catalog.has(x)&&x!==select.value);
   const worker=async()=>{while(todo.length){const id=todo.shift();try{await loadBytes('studio/'+id+'-stems.mp3'+(id==='saints'||id==='chariot'?'?v=45':''));}catch{}}};
   void Promise.all([worker(),worker()]);
   return assets.size;
  })().catch(async()=>{await chooseStudio('evening');return assets.size;});
 }
 $('jcStudioTune44').onchange=e=>void chooseStudio(e.target.value);
 $('jcStudioMode47').onchange=e=>localStorage.setItem('jazzcompanion-form-v47',e.target.value);
 function normal46(x){return x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,'');}
 $('jcStudioSearch46').oninput=e=>{
  const q=normal46(e.target.value),select=$('jcStudioTune44'), selected=select.value||readyId;
  const opts=[...catalog.values()].filter(t=>normal46([t.title,t.style||'',t.vocals==='lyrics'?'chanté':'instrumental'].join(' ')).includes(q));
  select.replaceChildren(...opts.map(t=>new Option(t.title+(t.vocals==='lyrics'?' · chanté':''),t.id)));
  if(opts.some(t=>t.id===selected))select.value=selected;
  else if(opts.length)void chooseStudio(opts[0].id);
  else{$('jcStudioPlay44').disabled=true;$('jcStudioState44').textContent='Aucun morceau studio ne correspond.';}
 };
 for(const [k,n] of Object.entries(names)){
   const box=document.createElement('div');box.className='jcMixRow';
   const label=document.createElement('label');label.htmlFor='jcvol44-'+k;label.textContent=n;
   const slider=document.createElement('input');slider.type='range';slider.id=label.htmlFor;slider.min=0;slider.max=100;slider.step=1;
   const mute=document.createElement('button'),solo=document.createElement('button');mute.type=solo.type='button';solo.textContent='Solo';solo.setAttribute('aria-label','Écouter seul : '+n);
   slider.oninput=()=>{if(bindVolume[k]){$(bindVolume[k]).value=slider.value;delete prefs.levels[k];}else prefs.levels[k]=Number(slider.value)/100;save();updateMix();};
   mute.onclick=()=>{prefs.muted[k]=!prefs.muted[k];if(focused===k)focused=null;save();updateMix();};solo.onclick=()=>focus(k);
   box.append(label,slider,mute,solo);$(fixed.includes(k)?'jcRows44':'jcMoreRows44').append(box);rows.set(k,{slider,mute,solo});
 }
 $('pianoComp').checked=prefs.piano;
 $('jcPiano44').checked=prefs.piano;
 $('jcPiano44').onchange=e=>{$('pianoComp').checked=e.target.checked; if(!e.target.checked&&focused==='piano')focused=null;prefs.piano=e.target.checked;save();updateMix();};
 function syncPiano(){prefs.piano=$('pianoComp').checked;$('jcPiano44').checked=prefs.piano;save();updateMix();}
 $('pianoComp').addEventListener('change',syncPiano);
 $('guidePiano')?.addEventListener('change',()=>queueMicrotask(syncPiano));
 $('jcBand44').onclick=()=>{$('jcPiano44').checked=false; $('jcPiano44').dispatchEvent(new Event('change'));};
 $('jcAll44').onclick=()=>{focused=null;prefs.muted={};$('jcPiano44').checked=true;$('jcPiano44').dispatchEvent(new Event('change'));};
 $('jcClose44').onclick=()=>dlg.close();
 dlg.addEventListener('close',()=>{if(activeStudio||loadingStart)studioStop();});
 open.onclick=()=>{if(!dlg.open)dlg.showModal();updateMix();};
 $('jcStudioPlay44').onclick=startStudio;$('jcStudioStop44').onclick=()=>studioStop();
 start=function(...args){studioStop();return base.start(...args);};
 // The existing MIDI listeners, tempo controls and grade calculation are not replaced.
 window.JazzMixer44={warm,stats:()=>({ready:assets.size,focused,playing:!!activeStudio,loaded:[...assets.keys()],catalog:catalog.size,readyId,preparedSolos:Object.keys(suiteIndex).length,activePhases:activeStudio?.program.map(x=>x.label)||[],soloReady:!!soloAssets,rearranged:!!returnTracks,variationCount:Object.keys(variations49).length,factor:Object.fromEntries(Object.keys(names).map(k=>[k,factor(k)])),virtual:Array.from(voiceSessions.values()).map(m=>Array.from(m.keys())), volumes:activeStudio?Object.fromEntries([...activeStudio.tracks].map(([k,v])=>[k,v.g.gain.value])):null})};
 updateMix();void warm();
})();
