/* Portale 29 · Melotte 15 (Nebulosa Cuore) → Neolitico (≈ 5.500 a.C.): l'ipotesi del «diluvio» del Mar Nero */
window.PORTALE={
n:'29',nome:'Melotte 15 · Nebulosa Cuore',costellazione:'Costellazione di Cassiopea',distanza:'≈ 7.500 anni luce',scatto:'5 novembre 2025',scattoAnno:2025,
clip:{file:'../asset/29/scena.mp4',audio:'../asset/29/ambiente.m4a',x:.6},
asset:'../asset/29/',fuoco:[.455,.406],zoom:2,
sottotitolo:'Dalla nebulosa Cuore al Bosforo, dove forse il mare sta per riempire un grande lago.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la nebulosa Cuore, con al centro Melotte 15: stelle giovani che fanno brillare il gas.'],
anniFa:7500,arrivo:'Neolitico: la luce della nebulosa Cuore parte',etichettaArrivo:'La luce della nebulosa Cuore parte',
dove:{tipo:'mappa',box:[21,37.5,42,47.5],punto:[29.05,41.12],etichetta:'qui: il Bosforo (oggi Istanbul)',titolo:'Dove siamo',nota:'Sono le coste di oggi. Allora, secondo un’ipotesi, il Mar Nero era un lago più piccolo e più basso.',nomi:[['Mar Nero',34.5,43.4,'#bfe3ff'],['Egeo',24.6,38.8,'#bfe3ff']]},
capScena:'Il Bosforo',epoca:'circa 5.500 a.C. · il Bosforo',
didascalie:['Alcuni studiosi pensano che in questi secoli il mare abbia superato il Bosforo e riempito un grande lago d’acqua dolce: il Mar Nero.','Se è andata così, ogni giorno l’acqua del lago saliva, e chi abitava sulle rive doveva andarsene, portando con sé quello che poteva.','Altri studiosi pensano che il Mar Nero si sia riempito piano piano, in molti secoli. Il dibattito è ancora aperto.'],
frase:['«Che cosa c’è sulla pietra?»','«Sono i segni della casa. Le cose importanti si portano via.»'],pagina:'244',capitolo:'Capitolo VIII',
personaggi:{x:.18,u:.47,forma:.64,rimTop:'rgba(200,215,240,.85)',rimLow:'rgba(255,215,170,.85)'},
suono:{scena:[55,82.4,110,138.6,164.8],vento:.08,rombo:.2,rumoreScena:['lowpass',300,250,.8,.2,3,3]},
scienza:['Nel 1997 i geologi William Ryan e Walter Pitman proposero che intorno al 5.600 a.C. il Mediterraneo, salito con lo scioglimento dei ghiacci, avesse superato la soglia del Bosforo riversandosi nel Mar Nero, allora un lago più basso.','Secondo la loro ipotesi il livello si alzò di decine di metri in pochi anni, sommergendo migliaia di chilometri quadrati di coste.','Altri studi trovano un riempimento più lento e meno drammatico: la questione è ancora discussa.'],
verifiche:['La nebulosa Cuore e l’ammasso Melotte 15 sono a circa 7.500 anni luce.','L’ipotesi di Ryan e Pitman è controversa: il video la presenta come «forse» e dice che il dibattito è aperto.','Il legame con i racconti del diluvio (come quello di Noè o di Gilgamesh) è solo un’idea suggestiva, non una prova.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#41557e'],[.5,'#8e9ab0'],[.8,'#d8c0a8'],[1,'#ecd6b8']],.6);k.cloudBand(.22,.08,'rgba(220,225,235,.45)',cam(.1),st,291,12);k.cloudBand(.32,.05,'rgba(120,130,150,.35)',cam(.12),st,292,10);
  /* le colline del Bosforo e la gola */
  const GX=W*.56+cam(.2),gw=W*.07;
  g.fillStyle='#6b6a70';g.beginPath();g.moveTo(0,H*.62);g.bezierCurveTo(W*.2,H*.42,W*.4,H*.38,GX-gw,H*.4);g.lineTo(GX-gw*.6,H*.62);g.lineTo(0,H*.66);g.fill();
  g.beginPath();g.moveTo(W,H*.6);g.bezierCurveTo(W*.85,H*.42,W*.7,H*.36,GX+gw,H*.39);g.lineTo(GX+gw*.6,H*.62);g.lineTo(W,H*.64);g.fill();
  /* il mare oltre la soglia, e la cascata */
  g.fillStyle='#8aa4b8';g.beginPath();g.moveTo(GX-gw,H*.4);g.lineTo(GX+gw,H*.39);g.lineTo(GX+gw*.9,H*.42);g.lineTo(GX-gw*.9,H*.43);g.fill();
  const fall=g.createLinearGradient(0,H*.42,0,H*.63);fall.addColorStop(0,'rgba(220,235,245,.95)');fall.addColorStop(1,'rgba(240,248,255,.9)');g.fillStyle=fall;g.beginPath();g.moveTo(GX-gw*.9,H*.43);g.lineTo(GX+gw*.9,H*.42);g.lineTo(GX+gw*.7,H*.63);g.lineTo(GX-gw*.7,H*.63);g.fill();
  g.save();g.strokeStyle='rgba(120,150,175,.5)';g.lineWidth=1.5;for(let i=0;i<14;i++){const x=GX-gw*.8+i*gw*.12,o=((st*1.6+i*.37)%1);g.beginPath();g.moveTo(x,H*(.43+o*.12));g.lineTo(x-gw*.02,H*(.47+o*.12));g.stroke()}g.restore();
  g.save();g.globalAlpha=.55;for(let i=0;i<10;i++){const o=(st*.05+i*.1)%1;k.glow(GX+(i-5)*gw*.25,H*(.62-.12*o),H*(.04+.06*o),'235,240,248',.35*(1-o))}g.restore();
  /* il lago che sale */
  const rise=k.sm(0,20,st),wl=.665-.02*rise;k.water(wl,.86,'#a6b4bc','#3c4c58',st,'255,240,220',26,.2);
  g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1;g.beginPath();for(let x=0;x<=W;x+=8)g.lineTo(x,wl*H+Math.sin(x*.05+st*2)*1.5);g.stroke();
  /* la riva con il villaggio che si svuota */
  g.fillStyle='#4a4038';g.beginPath();g.moveTo(W*.6,H);g.lineTo(W*.64,H*.72);g.bezierCurveTo(W*.75,H*.7,W*.9,H*.71,W,H*.7);g.lineTo(W,H);g.fill();
  for(const[x,s]of[[.72,.06],[.79,.075],[.86,.065]]){const cx=W*x+cam(.4),cy=H*.715;g.fillStyle='#3a2f28';g.fillRect(cx-s*H*.55,cy-s*H*.5,s*H*1.1,s*H*.5);g.beginPath();g.moveTo(cx-s*H*.65,cy-s*H*.45);g.lineTo(cx,cy-s*H);g.lineTo(cx+s*H*.65,cy-s*H*.45);g.fill()}
  const P=[[.0,1],[.06,.8],[.12,1.1],[.2,.9]];P.forEach(([o,sz],i)=>{const x=W*(.7+o+st*.006)+cam(.55);k.umano(x,H*.82,H*.15*sz,t,{dir:1,passo:st*3.2+i,cammina:.85,china:.12,a1:[2.9,.1],a2:i%2?[2.8,.2]:[.4,.6],veste:.7,capelli:i%2?.8:.3,col:'#1d1714',rim:'rgba(255,225,190,.8)'});if(i%2===0){g.fillStyle='#2a201a';g.beginPath();g.ellipse(x+H*.005,H*.82-H*.15*sz*1.08,H*.02*sz,H*.016*sz,0,0,k.TAU);g.fill()}});
  k.beast(W*(.95+st*.006)+cam(.55),H*.83,H*.07,st*4,{h:.5,rx:.36,ry:.17,collo:[.22,-1.0],testa:[.22,.11,.5],coda:[.1,-.8,.03],zl:.05,orecchie:true},'#1d1714','rgba(255,225,190,.7)',1);
  g.fillStyle='#14100d';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.9);g.bezierCurveTo(W*.3,H*.88,W*.6,H*.9,W,H*.89);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.25;k.motes(t,st,50,'235,240,250',293,.5,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.28,H*1.0,H*.09,t,'#0a0807',40,3)}
}})();
window.PORTALE.prec='28_doppio_ammasso';window.PORTALE.succ='30_anima';
