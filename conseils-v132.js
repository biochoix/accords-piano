// Historical notes link to the recording or archive discussed.
// Piano exercises are original. Guide-tone principle: https://www.berklee.edu/news/contrapuntal-improvisation
const stories132={
 "leaves": [
  "Somethin’ Else · 1958",
  "Cannonball Adderley jouait dans le groupe de Miles Davis. Pour ce disque, les rôles s’inversent. C’est Miles qui vient jouer chez Cannonball.",
  "https://store.bluenote.com/products/cannonball-adderley-somethin-else",
  "Sur le disque, la sourdine Harmon donne à la trompette de Miles ce son très proche. Derrière elle, écoute le ruban continu que tisse la cymbale d’Art Blakey.",
  "https://www.cambridge.org/core/journals/popular-music/article/midcentury-modern-jazz-music-and-design-in-the-postwar-home/FC5940878C65435104761FB3B47A2FD0"
 ],
 "bossa": [
  "Page One · 1963",
  "Joe Henderson signe son premier album, mais les deux premiers morceaux sont du trompettiste Kenny Dorham. Blue Bossa ouvre le bal, suivi de La Mesha.",
  "https://shop.bluenote.com/products/page-one-classic-vinyl-series-vinyl-lp",
  "Sur le premier disque de Joe Henderson, Kenny Dorham joue de la trompette, compose Blue Bossa et signe même les notes de pochette.",
  "https://www.bluenote.com/spotlight/joe-henderson-kenny-dorham-a-profound-pairing/"
 ],
 "uva4345": [
  "W. C. Handy · St. Louis Blues",
  "Handy racontait avoir piégé les danseurs. Il leur donnait d’abord un tango, puis basculait brusquement dans le blues.",
  "https://blogs.loc.gov/now-see-hear/2017/04/bessie-smith-in-st-louis-blues-rko-1929/?loclr=blognsh",
  "En 1929, W. C. Handy choisit lui-même Bessie Smith pour chanter St. Louis Blues au cinéma. Ce sera son unique apparition dans un film.",
  "https://blogs.loc.gov/now-see-hear/2017/04/bessie-smith-in-st-louis-blues-rko-1929/?loclr=blognsh"
 ],
 "uva3822": [
  "Marion Harris · 1918",
  "Quand Marion Harris chante After You’ve Gone, la rupture n’a pas encore eu lieu. Elle prévient son amoureux de ce qu’il regrettera s’il part.",
  "https://www.loc.gov/static/programs/national-recording-preservation-board/documents/AfterYouveGone.pdf#page=1",
  "Écoute les mots « gone » et « time » dans la version de Marion Harris. Les longues notes leur donnent tout le poids de la phrase.",
  "https://www.loc.gov/static/programs/national-recording-preservation-board/documents/AfterYouveGone.pdf#page=1"
 ],
 "saints": [
  "Louis Armstrong · 1938",
  "Armstrong se présente en révérend Satchelmouth. Le trombone prêche, les musiciens répondent comme des fidèles, puis la trompette prend la parole.",
  "https://www.loc.gov/programs/national-recording-preservation-board/recording-registry/descriptions-and-essays/?loclr=blogloc"
 ],
 "chariot": [
  "Fisk Jubilee Quartet · 1909",
  "À Camden, quatre chanteurs de l’université Fisk entrent chez Victor avec douze titres de leur répertoire de concert. Swing Low est du voyage.",
  "https://www.loc.gov/static/programs/national-recording-preservation-board/documents/Swing-Low.pdf#page=1"
 ],
 "rb_misty_vol1": [
  "Play Misty for Me · 1971",
  "Pour le film de Clint Eastwood, Erroll Garner a dû faire court. Deux versions abrégées de Misty se glissent dans une même scène de radio.",
  "https://www.errollgarner.com/blog/play-misty-for-me",
  "L’imprésario de Garner a protesté contre le découpage de Misty. Pour le studio, chaque extrait devait durer juste assez pour la scène.",
  "https://www.errollgarner.com/blog/play-misty-for-me"
 ],
 "rb_overtherainbow": [
  "Le Magicien d’Oz · 1939",
  "On a failli couper cette chanson, jugée trop sophistiquée pour la jeune Judy Garland. Elle a fini par remporter l’Oscar de la meilleure chanson.",
  "https://loc.gov/exhibits/oz/ozsect2.html"
 ],
 "rb_blueingreen": [
  "Kind of Blue · 1959",
  "Avant Kind of Blue, Bill Evans jouait déjà les prémices de Blue in Green dans son introduction à Alone Together, auprès de Chet Baker.",
  "https://milesdavis.com/news/kind-of-blue-by-miles-davis-1959-jazz-standard-celebrates-50-years/"
 ],
 "ifall": [
  "Oscars · 1946",
  "Avant de devenir un standard, cette chanson de Jule Styne et Sammy Cahn a été nommée aux Oscars pour le film Anchors Aweigh.",
  "https://www.oscars.org/oscars/ceremonies/1946/K--O"
 ]
};
function note132(t,breakTime){
 const a=stories132[t.id];if(!a||t.recording76)return null;
 const i=!breakTime&&a[3]?3:1;
 return {date:a[0],fact:a[i],source:a[i+1],kind:'Anecdote'};
}
function lesson132(id,m,slow){
 switch(id){
 case 'leaves':
  if(m>=27&&m<=28)return 'Deux accords par mesure. Prépare le second pour le temps 3, sans accélérer.';
  if(m>=29)return 'Fais ressortir la note du dessus. Laisse-la se poser sur le dernier accord mineur.';
  if((m>=17&&m<=20)||m>=25)return 'Retour vers le mineur. Allège la dominante pour faire entendre sa résolution.';
  if(m>=21)return 'Retrouve la couleur majeure du début. Reprends le même rythme, un peu plus doucement.';
  if(m>=9)return 'La phrase revient. Reprends les mêmes positions et joue la réponse moins fort.';
  return m<=4?'Chante la note la plus haute de tes accords. Écoute où elle se pose à la troisième mesure.':'Retour au mineur. Écoute la tension se relâcher sur le troisième accord de cette phrase.';
 case 'bossa':
  if(m===16)return 'Dernière mesure, deux accords. Change sur 3 et garde les croches bien égales.';
  if(m>=13)return 'Retour au mineur. Raccourcis les deux premiers accords, puis laisse sonner le troisième.';
  if(m>=9)return 'Le morceau bascule au majeur. Garde le même rythme et éclaire la note du dessus.';
  if(m>=5)return 'Écoute la basse sur 1 et 3. Après ton accord, réponds doucement sur le « et » de 2.';
  return slow?'Compte « 1 et 2 et 3 et 4 et ». Place chaque « et » exactement à mi-chemin.':'Pose le premier accord avec la basse. Rejoue-le brièvement entre 2 et 3, sans swing.';
 case 'uva4345':
  if(m>=29)return 'Le blues revient. Retrouve les croches swing sans changer la vitesse de ta pulsation.';
  if(m>=13)return 'Habanera. Écoute la basse sur 1, le « et » de 2, 3 et 4. Pose ton accord sur 1.';
  return m>=9?'Garde le pied régulier. À la mesure 13, les croches deviennent égales.':'Joue ton accord doucement et laisse la fin de chaque phrase libre pour la réponse des cuivres.';
 case 'uva3822':return 'Écoute les notes longues de la mélodie. Réponds par un accord bref quand la phrase se termine.';
 case 'saints':return 'Pense à un chœur qui répond. Joue plus léger sous la mélodie et souligne la fin de sa phrase.';
 case 'chariot':return 'Fais chanter le haut de chaque accord. Garde les doigts du milieu plus légers, comme des voix de chœur.';
 case 'ifall':return 'Repère les mesures à deux accords. Prépare le second pendant le temps 2 et pose-le sur 3.';
 case 'rb_misty_vol1':return m<=4?'Écoute le passage du majeur au mineur entre les mesures 3 et 4. Fais entendre la tierce qui descend.':'Chante le haut de ton accord avant de le jouer. Cherche la position la plus proche.';
 case 'rb_overtherainbow':return 'Laisse la mélodie prendre de la hauteur. Garde tes accords au milieu du clavier et joue-les doucement.';
 case 'rb_blueingreen':return 'Écoute la dernière note de chaque accord résonner. Relève la pédale au changement pour garder les couleurs distinctes.';
 }
}
function pianoCue132(ch,next,slow){
 if(!next||!ch.req?.length||!next.req?.length)return '';
 if(ch.root===next.root&&ch.q===next.q)return slow&&ch.beats===4?'Même accord. Compte quatre temps.':'Même accord, attaque plus légère.';
 const from=ch.req.filter(n=>!next.req.includes(n));
 const to=next.req.filter(n=>!ch.req.includes(n));
 const name=(n,c)=>pc(n-c.root)===4?({1:'Do♯',3:'Ré♯',8:'Sol♯',10:'La♯'}[n]||fr[n]):fr[n];
 for(const d of [1,2])for(const n of from){
  const p=to.find(x=>pc(x-n)===d||pc(n-x)===d);
  if(p!==undefined)return name(n,ch)+' → '+name(p,next)+(d===1?' · un demi-ton':' · un ton');
 }
 return '';
}
function focus132(c,m){
 if(!c?.t)return '';
 if(typeof isMySolo==='function'&&isMySolo()){
  switch(c.t.id){
   case 'bossa':return m<9?'Invente trois notes en croches égales. Reprends leur rythme quand le morceau passe au majeur.':'Reprends le rythme de ton motif. Change seulement la dernière note à chaque réponse.';
   case 'leaves':return 'Joue une phrase de deux mesures. Reprends son contour sur les deux accords suivants.';
   case 'uva4345':return 'Chante une question sur deux mesures. Réponds au piano dans un registre plus grave.';
   default:return '';
  }
 }
 return lesson132(c.t.id,m,c.bpm<80)||'';
}
function showLesson132(ch){
 if($('mode').value==='silent')return;
 const c=running&&activeBar?activeBar.chart:{t:activeTune,bpm:+$('bpm').value,style:$('style').value};
 const tip=focus132(c,ch.measure);
 if(tip&&$('guideAdvice'))$('guideAdvice').textContent=tip;
 if(!$('hints').checked||isMySolo()||!ch.measure)return;
 const x=guessNext63();
 if(!x||x.label==='Morceau suivant'||x.idx===null)return;
 const cue=pianoCue132(ch,x.ch,c.bpm<80);
 if(cue)$('rhythmHint').textContent=cue;
}
