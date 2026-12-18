/* Piano: Salamander Grand Piano, Alexander Holm (CC BY 3.0). */
(() => {
 'use strict';
 const index=[[45,0.06,2.1],[57,2.22,2.1],[69,4.38,2.1],[81,6.54,2.1],[48,8.7,2.1],[60,10.86,2.1],[72,13.02,2.1],[51,15.18,2.1],[63,17.34,2.1],[75,19.5,2.1],[54,21.66,2.1],[66,23.82,2.1],[78,25.98,2.1]], file=new URL('studio/piano-salamander-v46.mp3',document.currentScript.src);
 let ready=false;
 void audio(true).then(async()=>{
  const r=await fetch(file,{signal:AbortSignal.timeout(18000)});if(!r.ok)throw Error('HTTP '+r.status);
  const a=await ctx.decodeAudioData(await r.arrayBuffer()), raw=a.getChannelData(0), piano={};
  if(a.duration<index.at(-1)[1]+index.at(-1)[2]-.01)throw Error('Banque piano incomplète.');
  for(const [n,b,d] of index){const start=Math.round(b*a.sampleRate),length=Math.round(d*a.sampleRate),sample=ctx.createBuffer(1,length,a.sampleRate);sample.copyToChannel(raw.subarray(start,start+length),0);piano[n]=sample;}
  sampleBanks.piano=piano;ready=true;
 }).catch(e=>console.warn('Piano acoustique : son de secours',e.message));
 window.JCPiano46={ready:()=>ready};
})();
