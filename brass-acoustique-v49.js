/* V49 — VSCO 2 CE sampled trumpet, Versilian Studios/Sam Gossner (CC0 1.0).
   Trimmed, measured pitch, and packaged mono. Primary source: https://github.com/sgossner/VSCO-2-CE */
(() => {
 'use strict';
 const url=new URL('studio/brass-acoustique-v49.mp3',document.currentScript.src);
 const manifest=[["trumpet",52.9115,1,0.105,3.65,"F2"],["trumpet",52.9218,2,3.86,3.65,"F2"],["trumpet",56.9478,1,7.615,3.65,"A2"],["trumpet",56.882,2,11.37,3.65,"A2"],["trumpet",59.9006,1,15.125,3.65,"C3"],["trumpet",59.8979,2,18.88,3.65,"C3"],["trumpet",62.8294,1,22.635,3.65,"D#3"],["trumpet",63.1348,2,26.39,3.65,"D#3"],["trumpet",65.1,1,30.145,3.65,"F3"],["trumpet",65.0963,2,33.9,3.65,"F3"],["trumpet",66.9253,1,37.655,3.65,"G3"],["trumpet",67.0321,2,41.41,3.65,"G3"],["trumpet",70.01,1,45.165,3.65,"A#3"],["trumpet",69.9425,2,48.92,3.65,"A#3"],["trumpet",73.8336,1,52.675,3.65,"D4"],["trumpet",73.9849,2,56.43,3.65,"D4"],["trumpet",77.0026,1,60.185,3.65,"F4"],["trumpet",77.0516,2,63.94,3.65,"F4"],["trumpet",81.0261,1,67.695,3.65,"A4"],["trumpet",81.112,2,71.45,3.65,"A4"],["trumpet",84.0058,1,75.205,3.65,"C5"],["trumpet",83.9849,2,78.96,3.65,"C5"],["muted",57.9262,1,82.715,3.65,"A#2"],["muted",57.9059,2,86.47,3.65,"A#2"],["muted",59.9023,1,90.225,3.65,"C3"],["muted",60.0993,2,93.98,3.65,"C3"],["muted",62.929,1,97.735,3.65,"D#3"],["muted",63.0888,2,101.49,3.65,"D#3"],["muted",67.9344,1,105.245,3.65,"G#3"],["muted",67.9171,2,109.0,3.65,"G#3"],["muted",69.9271,1,112.755,3.65,"A#3"],["muted",70.0044,2,116.51,3.65,"A#3"],["muted",74.0038,1,120.265,3.65,"D4"],["muted",74.102,2,124.02,3.65,"D4"],["muted",77.1215,1,127.775,3.65,"F4"],["muted",77.1128,2,131.53,3.65,"F4"],["muted",81.066,1,135.285,3.65,"A4"],["muted",81.1573,2,139.04,3.65,"A4"]];
 let loading;
 window.loadJCBrass49=ctx=>loading??=(async()=>{
   const r=await fetch(url,{signal:AbortSignal.timeout(14000)});
   if(!r.ok)throw Error('Banque cuivres : HTTP '+r.status);
   const sound=await ctx.decodeAudioData(await r.arrayBuffer());
   const last=manifest[manifest.length-1],s=sound.sampleRate,raw=sound.getChannelData(0);
   if(sound.duration<last[3]+last[4]-.012)throw Error('Banque cuivres tronquée.');
   const result={trumpet:[],muted:[]};
   for(const [name,note,layer,t,d] of manifest){
    const from=Math.round(t*s),length=Math.round((t+d)*s)-from;
    const bank=ctx.createBuffer(1,length,s);
    bank.copyToChannel(raw.subarray(from,from+length),0);
    result[name].push({buf:bank,note,layer,rr:1});
   }
   return result;
 })().catch(e=>{loading=null;throw e;});
})();
