/* Jazz Companion 54 — full human vocal performances, never note-by-note vocals. */
(() => {
 'use strict';
 const freqKey='jazzcompanion-vocal-frequency-v53', stateKey='jazzcompanion-real-vocals-v54';
 const licenseNC='https://creativecommons.org/licenses/by-nc/3.0/';
 const wm='https://upload.wikimedia.org/wikipedia/commons/';
 const commons=(file)=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file.replaceAll(' ','_'));
 const traditional=(id,title,artist,seconds,path,file,kind,gender)=>({id,title,artist,seconds,src:wm+path,source:commons(file),license:'Domaine public (voir la source)',kind,gender});
 const cc=(id,title,artist,seconds,bpm,user,gender)=>({id:String(id),title,artist,seconds,bpm,source:'https://ccmixter.org/files/'+user+'/'+id,license:'CC BY-NC 3.0 · usage non commercial',licenseUrl:licenseNC,kind:'Enregistrement / arrangement moderne',gender,cc:true});
 const records=[
  cc(43141,'Forever Alone','Jeris · avec unreal_dm et Admiral Bob',271,85,'VJ_Memes','male'),
  cc(47890,'The Colour of Blue','Jeris · chant : SackJo22',275,163,'VJ_Memes','female'),
  {...cc(10788,'Cidade Sol','Tamy · remix bossa de tigabeatz',237,102,'tigabeatz','female'),src:'https://ccmixter.org/contests/curve/tigabeatz/curve_-_tigabeatz_-_Cidade_Sol_swinging_bossa_Remix.mp3'},
  cc(47810,'Two 4 Seven','texasradiofish · chant : Loveshadow',207,86,'texasradiofish','male'),
  traditional('amazing','Amazing Grace','Airmen of Note · arrangement jazz d’Alan Baylock',385,'f/f0/Amazing_Grace_%28USAFB_jazz_vocal%29.ogg','Amazing Grace (USAFB jazz vocal).ogg','Enregistrement jazz',null),
  traditional('stlouis','St. Louis Blues','Original Dixieland Jazz Band · Al Bernard (1921)',190,'a/a6/OriginalDixielandJazzBandwithAlBernard_StLouisBlues.ogg','OriginalDixielandJazzBandwithAlBernard StLouisBlues.ogg','Archive historique · son d’époque','male'),
  traditional('aint','’Tain’t Nobody’s Business If I Do','Sara Martin · Fats Waller au piano (1922)',172,'e/e9/%27tain%27t_Nobody%27s_Bus%27ness_If_I_Do.ogg',"'tain't Nobody's Bus'ness If I Do.ogg",'Archive historique · son d’époque','female'),
  traditional('downhearted','Downhearted Blues','Bessie Smith (1923)',205,'2/27/Bessie_Smith_-_Downhearted_Blues_%281923%29.ogg','Bessie Smith - Downhearted Blues (1923).ogg','Archive historique · son d’époque','female')
 ];
 let prefs={gap:2,last:null,played:[],gender:null};try{const p=JSON.parse(localStorage.getItem(stateKey)||'null');if(p&&Number.isFinite(p.gap))prefs={...prefs,...p,played:Array.isArray(p.played)?p.played:[]};}catch{}
 const save=()=>{try{localStorage.setItem(stateKey,JSON.stringify(prefs));}catch{}};
 const frequency=()=>{try{const n=Number(localStorage.getItem(freqKey)??'.25');return [0,.25,.5,1].includes(n)?n:.25;}catch{return .25;}};
 const threshold=()=>Math.max(1,Math.round(1/frequency())-1);
 const eligible=()=>frequency()>0&&$('mode').value!=='silent'&&$('repeat').value==='playlist';
 const unavailable=new Set();let prepared=null,active=null,autoResume=false,timer=null,generation=0,sourceFallback=false,playedCurrent=false,previousLabels=null;
 const counted=new WeakSet();
 const panel=document.querySelector('.play-panel'), transport=$('start')?.closest('.transport'), guide=document.querySelector('.guide-card');
 if(!panel||!transport||!guide)return;
 const box=document.createElement('section');box.id='jcRealVoice54';box.hidden=true;box.setAttribute('aria-label','Enregistrement chanté');
 box.innerHTML='<div class="small" id="jcRealVoiceKind54">Voix humaine · enregistrement</div><h3 id="jcRealVoiceTitle54"></h3><p id="jcRealVoiceArtist54" class="small"></p><audio id="jcRealVoiceAudio54" controls preload="auto" style="width:100%" aria-label="Enregistrement original"></audio><p id="jcRealVoiceTime54" class="small" aria-live="polite"></p><label class="field">Vitesse de lecture (tonalité conservée si disponible)<select id="jcRealVoiceRate54"><option value="0.75">75 %</option><option value="0.9">90 %</option><option value="1" selected>100 % · original</option><option value="1.15">115 %</option></select></label><p class="small">Joue à l’oreille avec les musiciens. La grille virtuelle n’est pas synchronisée à cet enregistrement complet.</p><div class="row"><button id="jcRealVoicePlay54" type="button" class="primary">▶ Écouter</button><button id="jcRealVoiceSkip54" type="button">Morceau suivant</button></div><p class="small"><a id="jcRealVoiceSource54" target="_blank" rel="noopener noreferrer">Source et interprètes</a> · <span id="jcRealVoiceLicense54"></span></p>';
 transport.before(box);
 const css=document.createElement('style');css.textContent='#jcRealVoice54{padding:16px;border:1px solid var(--accent);border-radius:14px;background:var(--panel);margin:10px 0;overflow-wrap:anywhere}#jcRealVoice54[hidden]{display:none!important}#jcRealVoice54 h3{margin:4px 0;font-size:clamp(20px,4vw,30px)}#jcRealVoice54 p{margin:7px 0}#jcRealVoice54 a{color:var(--accent)}.jc-real-voice-active>.hero,.jc-real-voice-active>#grid,.jc-real-voice-active>#soloCue,.jc-real-voice-active>.stats,.jc-real-voice-active>.play-help,.jc-real-voice-active>.end{display:none!important}#jcSingerNow54{margin-top:5px;width:100%}';
 document.head.append(css);
 const settings=document.createElement('div');settings.style.marginTop='8px';settings.innerHTML='<label class="field">Vraies voix (enregistrements)<select id="vocalFrequency"><option value="0">Jamais</option><option value="0.25">Un morceau sur quatre</option><option value="0.5">Un morceau sur deux</option><option value="1">Après chaque instrumental</option></select></label><p class="small" id="vocalStatus" role="status">Les enregistrements se préchargent avant leur passage.</p>';
 ($('songDuration')||guide.lastElementChild).after(settings);
 const now=document.createElement('button');now.id='jcSingerNow54';now.type='button';now.textContent='♪ Écouter une vraie voix';settings.append(now);
 $('vocalFrequency').value=String(frequency());
 const media=$('jcRealVoiceAudio54'), status=$('vocalStatus'), progress=$('jcRealVoiceTime54');
 media.preservesPitch=true;media.webkitPreservesPitch=true;
 const baseStart=start, baseStop=stop, baseLock=lockControls;
 function setStatus(s){status.textContent=s;}
 function syncVolume(){media.volume=Math.max(0,Math.min(1,Number($('master').value)/100));}
 function duration(n){return Number.isFinite(n)?Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'):'—';}
 function pick(){
  let pool=records.filter(t=>t.src&&!unavailable.has(t.id)&&t.id!==prefs.last);
  if(!pool.length)pool=records.filter(t=>t.src&&!unavailable.has(t.id));
  const fresh=pool.filter(t=>!prefs.played.includes(t.id));if(fresh.length)pool=fresh;
  const alternating=pool.filter(t=>t.gender&&t.gender!==prefs.gender);
  if(alternating.length&&prefs.gender)pool=alternating;
  // Prefer modern material when starting; all available performances then rotate without repeats.
  if(!prefs.last){const modern=pool.filter(t=>t.cc||t.id==='amazing');if(modern.length)pool=modern;}
  return pool[Math.floor(Math.random()*pool.length)]||null;
 }
 function srcFor(t){
  if(t.src.endsWith('.ogg')&&!media.canPlayType('audio/ogg; codecs="vorbis"')){
   const p=t.src.split('/wikipedia/commons/')[1], name=p.split('/').at(-1);
   return wm+'transcoded/'+p+'/'+name+'.mp3';
  }
  return t.src;
 }
 function prepare(force=false){
  if(active)return prepared;
  if(prepared&&!force&&!unavailable.has(prepared.id))return prepared;
  prepared=pick();sourceFallback=false;
  if(!prepared){media.removeAttribute('src');media.load();setStatus('Aucun enregistrement joignable pour le moment. Le trio reste instrumental.');return null;}
  media.src=srcFor(prepared);media.preload='auto';media.load();
  setStatus('Prochain chant : '+prepared.title+' · '+duration(prepared.seconds)+'.');
  return prepared;
 }
 function available(){return records.some(t=>t.src&&!unavailable.has(t.id));}
 function due(chart){
  if(!eligible()||!chart||!available()||counted.has(chart))return false;
  counted.add(chart);prefs.gap++;save();
  return prefs.gap>=threshold();
 }
 function recordPlayed(t){
  prefs.gap=0;prefs.last=t.id;prefs.gender=t.gender; if(prefs.played.includes(t.id)||!records.some(r=>r.src&&!unavailable.has(r.id)&&!prefs.played.includes(r.id)))prefs.played=[];
  prefs.played.push(t.id);save();
 }
 function finish(resume=false,msg=''){
  if(!active)return;
  generation++;clearTimeout(timer);timer=null;
  const old=active;active=null;autoResume=false;playedCurrent=false;
  media.pause();box.hidden=true;panel.classList.remove('jc-real-voice-active');
  baseLock(false);$('newGrid').disabled=calibrating||connecting;
  if(!resume){$('barLabel').textContent='Prêt à jouer';feedback(msg||'Enregistrement arrêté.');}
  // Restore the genuine instrumental chart before showing the standard playing surface.
  if(resume){results=[];chooseGrid(true);}
  else{if(previousLabels){$('sessionLabel').textContent=previousLabels.session;$('phaseLabel').textContent=previousLabels.phase;}renderGrid();showChord();refreshGuide();} previousLabels=null;
  prepared=null;prepare(true);
  if(resume)void start();
  if(msg)setStatus(msg);
 }
 function errorFallback(){
  if(!prepared)return;
  if(active){
   if(!sourceFallback&&media.src!==prepared.src&&prepared.src.endsWith('.ogg')){
    sourceFallback=true;media.src=prepared.src;media.load();playMedia();return;
   }
   unavailable.add(active.id);prefs.gap=0;save();
   const resume=autoResume;finish(false,'Enregistrement indisponible : essai du suivant.');if(available())playNext({resume});else if(resume){results=[];chooseGrid(true);void start();}return;
  }
  // An unavailable source must not hold or repeat the playlist.
  if(!sourceFallback&&media.src!==prepared.src&&prepared.src.endsWith('.ogg')){
   sourceFallback=true;media.src=prepared.src;media.load();return;
  }
  unavailable.add(prepared.id);prepared=null;prepare(true);
 }
 function guardPlayback(){
  clearTimeout(timer);
  const token=generation;
  timer=setTimeout(()=>{if(active&&generation===token&&media.readyState<3&&media.paused===false)errorFallback();},10000);
 }
 function playMedia(){
  if(!active)return;
  const token=generation;syncVolume();guardPlayback();
  media.play().catch(e=>{
   if(!active||token!==generation)return;
   clearTimeout(timer);
   if(e?.name==='NotAllowedError'){progress.textContent='Appuie sur Écouter pour autoriser le son dans ce navigateur.';return;}
   if(e?.name==='AbortError')return;
   errorFallback();
  });
 }
 function playNext({resume=false}={}){
  if(calibrating||connecting||starting)return false;
  if(active){playMedia();return true;}
  const t=prepare();if(!t){if(resume){results=[];chooseGrid(true);void start();}return false;}
  if(running)baseStop(false);
  window.JazzMixer44?.stopStudio?.();$('privateAudioPlayer')?.pause();
  const dlg=$('privateLibrary');if(dlg?.open)dlg.close();
  previousLabels={session:$('sessionLabel').textContent,phase:$('phaseLabel').textContent};active=t;autoResume=resume;generation++;playedCurrent=false;
  panel.classList.add('jc-real-voice-active');box.hidden=false;
  $('jcRealVoiceTitle54').textContent=t.title;$('jcRealVoiceArtist54').textContent=t.artist;
  $('jcRealVoiceKind54').textContent='Voix humaine · '+t.kind;
  $('jcRealVoiceSource54').href=t.source;
  const license=$('jcRealVoiceLicense54');license.replaceChildren(document.createTextNode(t.license));
  if(t.licenseUrl){const a=document.createElement('a');a.href=t.licenseUrl;a.target='_blank';a.rel='noopener noreferrer';a.textContent=t.license;license.replaceChildren(a);}
  $('sessionLabel').textContent=t.title+' · voix humaine';
  $('phaseLabel').textContent='ENREGISTREMENT CHANTÉ';
  progress.textContent=(t.bpm?t.bpm+' BPM · ':'Tempo original · ')+duration(t.seconds)+' · préparation audio';
  media.playbackRate=Number($('jcRealVoiceRate54').value);try{media.currentTime=0;}catch{}
  baseLock(true);$('stop').disabled=false;$('start').disabled=true;$('newGrid').disabled=false;$('master').disabled=false;if($('guideVol'))$('guideVol').disabled=false;
  syncVolume();playMedia();return true;
 }
 function skip(){if(active){const resume=autoResume;finish(resume,'Morceau chanté passé.');return true;}return false;}
 media.addEventListener('error',errorFallback);
 media.addEventListener('playing',()=>{if(!active)return;clearTimeout(timer);if(!playedCurrent){playedCurrent=true;recordPlayed(active);}progress.textContent='Lecture · '+duration(media.currentTime)+' / '+duration(media.duration);});
 media.addEventListener('timeupdate',()=>{if(active&&playedCurrent)progress.textContent='Lecture · '+duration(media.currentTime)+' / '+duration(media.duration);});
 media.addEventListener('waiting',()=>{if(active){progress.textContent='Mise en mémoire tampon…';guardPlayback();}});
 media.addEventListener('pause',()=>{if(active&&playedCurrent)clearTimeout(timer);});
 media.addEventListener('ended',()=>{if(active)finish(autoResume);});
 $('jcRealVoicePlay54').onclick=playMedia;$('jcRealVoiceSkip54').onclick=skip;
 $('jcRealVoiceRate54').onchange=e=>media.playbackRate=Number(e.target.value);
 now.onclick=()=>playNext({resume:running&&$('repeat').value==='playlist'});
 $('vocalFrequency').onchange=e=>{try{localStorage.setItem(freqKey,e.target.value);}catch{}if(frequency()>0){prefs.gap=Math.max(prefs.gap,threshold()-1);save();prepare();}else if(!active)setStatus('Playlist 100 % instrumentale. Lecture chantée manuelle toujours disponible.');};
 document.addEventListener('input',e=>{if(e.target.id==='master'||e.target.id==='guideVol')syncVolume();});
 $('privateAudioPlayer')?.addEventListener('play',()=>{if(active)finish(false);});
 // Preserve all existing transport actions, including switching to a new selected song.
 start=function(...args){if(active)finish(false);return baseStart(...args);};
 stop=function(...args){if(active){finish(false);return;}return baseStop(...args);};
 window.JCHumanVocals54={due,playNext,skip,stop:()=>{if(active)finish(false);},isActive:()=>!!active,stats:()=>({gap:prefs.gap,active:active?.title||null,prepared:prepared?.title||null,available:records.filter(t=>t.src&&!unavailable.has(t.id)).length,unavailable:[...unavailable]})};
 const libraryVoice=document.createElement('button');libraryVoice.type='button';libraryVoice.textContent='♪ Écouter un enregistrement chanté';libraryVoice.onclick=()=>playNext({resume:false});
 $('privateLibrary')?.querySelector('.private-head')?.after(libraryVoice);
 // Source URLs of modern CC-licensed recordings are discovered through the documented ccMixter query API.
 // The directly linked Wikimedia recordings work without any API; unavailable sources are never synthesized.
 async function discoverModern(){
  try{
   const query=new URL('https://ccmixter.org/api/query');query.searchParams.set('ids',records.filter(t=>t.cc).map(t=>t.id).join(','));query.searchParams.set('f','json');query.searchParams.set('dataview','info');
   const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),6000);
   let data;try{const response=await fetch(query,{signal:controller.signal,credentials:'omit'});if(!response.ok)return;data=await response.json();}finally{clearTimeout(timeout);}
   if(!Array.isArray(data))return;
   for(const item of data){
    const t=records.find(t=>t.cc&&String(item.upload_id)===t.id);if(!t||!Array.isArray(item.files))continue;
    const f=item.files.find(f=>/\.mp3(?:$|\?)/i.test(f.download_url||'')&&/^https?:\/\/(?:[a-z0-9-]+\.)*ccmixter\.org\//i.test(f.download_url));if(f)t.src=f.download_url.replace(/^http:/,'https:');
   }
   if(!active&&prefs.last===null&&records.some(t=>t.cc&&t.src)){prepared=null;prepare(true);}
  }catch{}
 }
 prepare();void discoverModern();if(frequency()===0)setStatus('Playlist instrumentale. Tu peux écouter une vraie voix manuellement.');
})();