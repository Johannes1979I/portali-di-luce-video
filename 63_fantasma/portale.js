/* Portale 63 · Sh2-136 Fantasma di Cefeo → 18 ottobre 875: Carlo il Calvo scende in Italia per la corona */
window.PORTALE={
n:'63',nome:'Sh2-136 Fantasma di Cefeo',costellazione:'Costellazione di Cefeo',distanza:'≈ 1.150 anni luce',scatto:'16 ottobre 2025',scattoAnno:2025,
clip:{file:'../asset/63/scena.mp4',audio:'../asset/63/ambiente.m4a',x:[.4,.7]},
asset:'../asset/63/',fuoco:[.485,.504],zoom:2,
sottotitolo:'Dal Fantasma di Cefeo a un passo delle Alpi, alla fine dell’estate, mentre un re scende verso Roma.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta il Fantasma: una nube di polvere scura e grigia che sembra una figura con le braccia alzate. L’abbiamo fotografata a ridosso di Halloween.'],
anniFa:1150,dataArrivo:'settembre 875',arrivo:'Carlo il Calvo scende in Italia',etichettaArrivo:'La luce del Fantasma parte',
dove:{tipo:'mappa',box:[5.8,44.8,9.4,46.6],punto:[7.17,45.87],etichetta:'qui: il passo del Gran San Bernardo',titolo:'Dove siamo',nota:'Sono i confini di oggi.',nomi:[['Aosta',7.32,45.74,'#3b2a1a'],['Monte Bianco',6.86,45.83,'#3b2a1a'],['Pavia',9.16,45.19,'#3b2a1a']]},
capScena:'Il passo delle Alpi',epoca:'settembre 875 · le Alpi',
didascalie:['Muore l’imperatore Ludovico II, senza figli maschi. Suo zio, il re dei Franchi Carlo detto il Calvo, scende subito in Italia attraverso le Alpi.','Vuole la corona di imperatore. Il papa, Giovanni VIII, lo aspetta a Roma.','La notte di Natale dell’875 Carlo viene incoronato in San Pietro: 75 anni esatti dopo suo nonno, Carlo Magno.'],
frase:['«Voleva la corona del nonno.»','«E l’avrà. La notte di Natale. Ma la terrà due anni.»'],pagina:'503',capitolo:'Portale 63',
personaggi:{x:.15,u:.45,forma:.72,rimTop:'rgba(255,200,150,.95)',rimLow:'rgba(255,215,170,.9)'},
suono:{vento:.16,rombo:0,rumoreScena:['highpass',2200,2600,.8,.025,3,3]},
scienza:['Sh2-136, il «Fantasma di Cefeo», è una nube di polvere che riflette debolmente la luce delle stelle vicine. Dista circa 1.150 anni luce.','Carlo il Calvo (823–877), nipote di Carlo Magno, fu re dei Franchi occidentali e imperatore dall’875.','Ludovico II, imperatore e re d’Italia, morì il 12 agosto 875 vicino a Brescia.'],
verifiche:['Sh2-136 è a circa 1.150 anni luce: la luce parte nell’875. Carlo risulta a Pavia già alla fine di settembre: il valico è di qualche settimana prima.','Il passo seguito da Carlo non è certo; il Gran San Bernardo era la via più usata dai Franchi.','Sull’origine del soprannome «il Calvo» ci sono ipotesi diverse.'],
daDecidere:[]
};
window.SCENA=(()=>{
return{
disegna(k,t,st,cam){const{g,W,H}=k;const d=k.sm(2,16,st);
  k.sky([[0,'#3a4a78'],[.5,'#9a90a8'],[.82,'#e0a07a'],[1,'#f0c090']],.62);g.save();g.globalAlpha=d*.8;k.sky([[0,'#0a0e2a'],[.6,'#2a2a48'],[1,'#6a4a50']],.62);g.restore();
  g.save();g.globalAlpha=k.sm(9,16,st);k.stars(t,280,.55,cam(.05),630,1);g.restore();
  /* le montagne innevate a picco */
  const tri=v=>1-2*Math.abs(((v%1)+1)%1-.5),P=x=>.46-.22*tri(x*1.6+.1)**1.6-.06*tri(x*5.1)**1.2;k.ridge(P,'#4a4a64',cam(.05),3);g.save();g.beginPath();g.rect(0,0,W,H*.38);g.clip();k.ridge(x=>P(x)+.002,'rgba(235,235,250,.95)',cam(.05),3);g.restore();
  k.ridge(x=>.66-.08*tri(x*2.3+.6)-.02*Math.sin(x*9),'#2a2a3a',cam(.12));
  /* la nebbia che sale: il «fantasma» */
  g.save();g.globalAlpha=.35+.2*d;k.cloudBand(.6,.06,'rgba(200,205,225,.7)',cam(.1),st,631,16);g.restore();
  /* la strada del passo e la colonna dei Franchi con le torce */
  g.fillStyle='#3a3644';g.beginPath();g.moveTo(W*1.05,H*.72);g.quadraticCurveTo(W*.6,H*.76,W*.3,H*.98);g.lineTo(W*.5,H*1.02);g.quadraticCurveTo(W*.7,H*.82,W*1.05,H*.78);g.fill();
  for(let i=0;i<7;i++){const u2=((st*.035+i*.14)%1),x=W*(1.05-.62*u2)+cam(.4),y=H*(.75+.22*u2*u2),s=H*(.08+.14*u2),f=.85+.15*Math.sin(t*9+i);
    if(i%3==0){k.beast(x,y,s,st*3+i,.6,'#14121a','rgba(255,190,130,.7)',-1);k.umano(x+s*.05,y-s*.75,s*.9,t,{dir:-1,seduto:1,a1:[.5,.3],a2:[i==0?2.7:.8,.2],veste:1,capelli:.6,col:'#14121a',rim:'rgba(255,190,130,.8)'})}
    else{const r=k.umano(x,y,s*1.2,t,{dir:-1,passo:st*2.5+i,cammina:.7,a1:[2.4,.2],a2:[.4,.3],veste:.7,capelli:.8,col:'#14121a',rim:'rgba(255,190,130,.8)'});g.save();g.globalCompositeOperation='lighter';k.glow(r.mano1[0],r.mano1[1]-s*.1,s*.5*f,'255,150,60',.5);g.restore()}}
  /* lo stendardo del re */
  const sx=W*(1.05-.62*((st*.035)%1))+cam(.4),sy=H*(.75+.22*((st*.035)%1)**2);g.strokeStyle='#6a5a3a';g.lineWidth=2;g.beginPath();g.moveTo(sx+H*.03,sy-H*.05);g.lineTo(sx+H*.03,sy-H*.3);g.stroke();g.fillStyle='#8a2a2a';g.beginPath();g.moveTo(sx+H*.03,sy-H*.3);g.quadraticCurveTo(sx+H*.08,sy-H*.29+Math.sin(t*3)*H*.01,sx+H*.12,sy-H*.27);g.lineTo(sx+H*.03,sy-H*.23);g.fill();
  /* la neve che comincia a cadere */
  g.save();g.globalAlpha=.6*k.sm(6,12,st);k.motes(t,st,90,'240,240,255',632,1.2,1);g.restore();
  g.fillStyle='#0a0a10';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='62_iris';window.PORTALE.succ='64_testa_strega';
