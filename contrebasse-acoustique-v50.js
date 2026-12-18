/* V50 — VSCO 2 CE sampled arco-free upright bass pizzicato, Versilian Studios/Sam Gossner (CC0 1.0).
   Trimmed, measured pitch, packaged in mono. Source: https://github.com/sgossner/VSCO-2-CE */
(() => {
 'use strict';
 const url=new URL('studio/contrebasse-acoustique-v50.mp3',document.currentScript.src);
 const manifest=[[28,27.9475,1,1,0.105,2.402813],[28,27.9042,1,2,2.612812,2.339625],[30,29.9061,1,1,5.057437,1.452719],[30,29.8878,1,2,6.615156,1.684469],[31,30.7101,1,1,8.404625,0.961094],[31,30.7184,1,2,9.470719,1.3635],[34,33.9634,1,1,10.939219,1.951406],[34,33.978,1,2,12.995625,1.849594],[36,35.8764,1,1,14.950219,1.534125],[36,35.7371,1,2,16.589344,2.296937],[38,38.0627,1,1,18.991281,2.74],[38,38.0002,1,2,21.836281,2.74],[40,39.8564,1,1,24.681281,1.668125],[40,40.0539,1,2,26.454406,1.786781],[42,41.8621,1,1,28.346187,2.74],[42,41.8781,1,2,31.191188,2.74],[44,43.7335,1,1,34.036187,2.74],[44,43.8386,1,2,36.881188,2.74],[45,45.3025,1,1,39.726188,2.74],[45,45.2696,1,2,42.571188,2.74],[49,48.9766,1,1,45.416187,2.74],[49,49.0294,1,2,48.261187,2.74],[52,52.0017,1,1,51.106187,2.482656],[52,51.9783,1,2,53.693844,2.74],[56,55.9498,1,1,56.538844,2.131219],[56,56.001,1,2,58.775062,1.548312],[59,58.1679,1,1,60.428375,2.366062],[59,58.222,1,2,62.899437,1.882656],[28,27.9546,2,1,64.887094,2.74],[28,27.9518,2,2,67.732094,2.74],[30,29.9662,2,1,70.577094,2.74],[30,29.9652,2,2,73.422094,2.74],[31,30.833,2,1,76.267094,2.74],[31,30.8404,2,2,79.112094,2.74],[34,34.0066,2,1,81.957094,2.365375],[34,34.0112,2,2,84.427469,2.598031],[36,35.7081,2,1,87.1305,2.26925],[36,35.795,2,2,89.50475,2.1815],[40,39.9033,2,1,91.79125,2.74],[40,39.9169,2,2,94.63625,2.523563]];
 let loading;
 window.loadJCBass50=ctx=>loading??=(async()=>{
   const r=await fetch(url,{signal:AbortSignal.timeout(14000)});
   if(!r.ok)throw Error('Banque contrebasse : HTTP '+r.status);
   const sound=await ctx.decodeAudioData(await r.arrayBuffer());
   const last=manifest[manifest.length-1],s=sound.sampleRate,raw=sound.getChannelData(0);
   if(sound.duration<last[4]+last[5]-.012)throw Error('Banque contrebasse tronquée.');
   const result=[];
   for(const [root,note,layer,rr,t,d] of manifest){
    const from=Math.round(t*s),length=Math.round((t+d)*s)-from;
    const bank=ctx.createBuffer(1,length,s);
    bank.copyToChannel(raw.subarray(from,from+length),0);
    result.push({buf:bank,root,note,layer,rr});
   }
   return result;
 })().catch(e=>{loading=null;throw e;});
})();
