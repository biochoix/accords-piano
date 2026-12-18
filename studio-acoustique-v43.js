/* Jazz Companion V43. Recorded drum takes, loaded once; no per-tune audio fetch.
   Credits and sample manifest: credits-studio-v43.txt. */
(() => {
  'use strict';
  const slices = {"ride":[[0.055011,2.65,1],[2.760023,2.65,1],[5.465034,2.65,1],[8.170045,2.65,2],[10.875057,2.65,2],[13.580068,2.65,2]],"flat":[[16.285079,2.05,1],[18.390091,2.05,1]],"hat":[[20.495102,0.55,1],[21.100113,0.55,1]],"foot":[[21.705125,0.48,1],[22.240136,0.48,1],[22.775147,0.48,2],[23.310159,0.48,2]],"ghost":[[23.84517,0.65,1],[24.550181,0.65,3],[25.255193,0.65,7]],"stick":[[25.960204,0.65,1],[26.665215,0.65,4]],"buzz":[[27.370227,0.82,1],[28.245238,0.82,3]],"kick":[[29.120249,0.72,1],[29.895261,0.72,1],[30.670272,0.72,2],[31.445283,0.72,2]]};
  const original = {drum, noise, scheduleBar, bassNote, studioLeadBar};
  const sourceURL = new URL('club-drums-v43.mp3', document.currentScript.src);
  let atlas, loading, activeBar43, played = 0, lastTake = Object.create(null);
  const weights = {ride:1, flat:1.04, hat:.85, foot:.86, ghost:.78, stick:.86, buzz:.80, kick:.95};
  const spread = {ride:.29, flat:.24, hat:.40, foot:.36, ghost:.08, stick:.08, buzz:.10, kick:0};
  const later = (t,s) => t + s;
  const jitter = (n) => (Math.random()-.5)*n;
  const warm = () => loading ??= (async () => {
    try {
      const res = await fetch(sourceURL, {signal:AbortSignal.timeout(14000)});
      if (!res.ok) throw Error('HTTP '+res.status);
      const decoded = await ctx.decodeAudioData(await res.arrayBuffer());
      const end = Math.max(...Object.values(slices).flat().map(x=>x[0]+x[1]));
      if (decoded.duration + .015 < end) throw Error('banque audio tronquée');
      atlas = decoded;
    } catch (e) {
      console.warn('Batterie de studio : banque de secours', e.message);
    }
    return !!atlas;
  })();
  function take(name, when, intensity, gate) {
    const all = slices[name], tiers=[...new Set(all.map(x=>x[2]))];
    const tier = tiers[intensity>.53 ? tiers.length-1 : (intensity>.35 && tiers.length>2 ? 1 : 0)];
    let eligible = all.filter(x=>x[2]===tier && x!==lastTake[name]);
    if (!eligible.length) eligible = all.filter(x=>x[2]===tier);
    const rec = eligible[Math.floor(Math.random()*eligible.length)];
    lastTake[name]=rec;
    const [offset,length]=rec, src=ctx.createBufferSource(), gain=ctx.createGain();
    src.buffer=atlas;
    const at=Math.max(ctx.currentTime+.002,when);
    gain.gain.value=(.29+intensity*.89)*weights[name];
    src.connect(gain);
    const target=out('drum',gate);
    if(ctx.createStereoPanner){
      const pan=ctx.createStereoPanner();pan.pan.value=spread[name];gain.connect(pan).connect(target);
    } else gain.connect(target);
    src.start(at,offset,length);played++;
  }
  scheduleBar = function (bar) {
    activeBar43=bar;
    try { return original.scheduleBar(bar); } finally { activeBar43=null; }
  };
  // Drop the older generated fill when the acoustic kit supplies actual snare variations.
  noise = function (t,len,amp,filter,frequency,gate){
    if (atlas && activeBar43 && !activeBar43.count && filter==='bandpass' && frequency===2600) return;
    return original.noise(t,len,amp,filter,frequency,gate);
  };
  drum = function (t,beat,style,d,gate,count=false) {
    if(!atlas || count || !activeBar43) return original.drum(t,beat,style,d,gate,count);
    const m=activeBar43.chart.g[activeBar43.idx]?.measure ?? 1;
    const back=beat===1||beat===3, end=m%4===0, strong=m%4===1 && beat===0;
    const softTiming=Math.min(d*.038,.016);
    const tap=(name,q,dyn)=>take(name,later(t,q*d)+(q===0&&strong?0:jitter(softTiming)),Math.max(.05,dyn+jitter(.058)),gate);
    if(style==='swing'){
      const skip=d<.44?.58:d>.86?.68:.64;
      tap('ride',0,(back?.55:.39)+(strong?.06:0));
      if(back){tap('foot',.007,.39);if(beat===1||end||Math.random()>.19)tap('ride',skip,.26);}
      if(beat===0||beat===2)tap('kick',.013,beat===0?.34:.22);
      if(back&&((m+beat)%3===0||end))tap('ghost',.013,.29);
      if(beat===3&&end)tap('buzz',skip,.33);
    }else if(style==='bossa'){
      tap('hat',0,back?.28:.34);tap('hat',.5,.20);
      if((m%2===0&&back)||(m%2===1&&beat===2))tap('stick',0,.42);
      if(beat===0||beat===2)tap('kick',.006,.39);
      if(beat===1||beat===3)tap('kick',.5,.23);
    }else{
      if(beat===0||beat===2||back&&m%2===0)tap('flat',0,strong?.35:.23);
      if(back)tap('foot',.016,.26);
      if(beat===1||beat===3&&end)tap(beat===3?'buzz':'ghost',.035,.18);
      if(beat===0)tap('kick',.014,.23);
    }
  };
  bassNote = function(n,t,d,gate) {
    const bar=activeBar43;
    if(bar&&!bar.count&&bar.chart.style==='swing'){
      const beat=(t-bar.start)/bar.d;
      // Let the first note establish the harmony; release inner notes a little earlier.
      if(beat>.25){t+=.004;d*=beat<1.6?.97:.88;}
    }
    return original.bassNote(n,t,d,gate);
  };
  studioLeadBar = function(bar,gate) {
    if(!$('solo').checked) return;
    const round=prepareStudioArrangement(bar.chart).rounds[bar.round];
    if(!round) return;
    const notes=round.byCell[bar.idx]||[];
    const winds=/^(sax|alto|trumpet|muted|clarinet)$/.test(round.voice);
    if(!winds) return original.studioLeadBar(bar,gate);
    for(let i=0;i<notes.length;i++){
      const e=notes[i], next=notes[i+1];
      const time=bar.start+Math.max(0,e.local);
      const gap=next ? Math.max(.035,next.local-e.local) : Infinity;
      const connected=e.linked && !e.phraseEnd;
      const len=Math.max(.035,Math.min(e.len*(e.phraseEnd?.91:1),gap+(connected?.010:-.009)));
      const vel=e.vel*(connected?.92:1)*(e.phraseEnd?.89:1);
      leadTone(e.n,time,len,vel,gate,round.voice,e);
    }
  };
  const credits=document.createElement('a');
  credits.href='credits-studio-v43.txt';credits.target='_blank';credits.rel='noopener';
  credits.textContent='Batterie acoustique · crédits';
  const previous=[...document.querySelectorAll('a')].find(a=>a.textContent.includes('Crédits sons acoustiques'));
  if(previous)previous.after(document.createTextNode(' · '),credits);
  window.JazzStudio43={warm, stats:()=>({ready:!!atlas,played,takes:Object.values(slices).flat().length,duration:atlas?.duration??0})};
  void audio(true).then(warm).catch(()=>{});
})();
