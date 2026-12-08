/* Portale 69 · ISS su Deneb → «la soglia del ritorno»: nella stessa foto un millesimo di secondo e ventisei secoli.
   La striscia della Stazione Spaziale passa nel cielo come un sipario: dietro di lei torna il presente, davanti c'è ancora la Roma di 2.600 anni fa. */
window.PORTALE={
n:'69',nome:'ISS su Deneb',costellazione:'Costellazione del Cigno',distanza:'Deneb ≈ 2.600 anni luce (stima incerta) · Stazione Spaziale ≈ 1 millesimo di secondo luce',scatto:'20 maggio 2022',scattoAnno:2022,
asset:'../asset/69/',fuoco:[.488,.48],zoom:2.8,spegni:false,
sottotitolo:'Due luci nella stessa foto: una partita 26 secoli fa, l’altra un millesimo di secondo fa. Il viaggio sta tornando a casa.',
stelle:['In questa foto ci sono due luci vicinissime: una stella, Deneb, e la Stazione Spaziale che le passa accanto.','Deneb è una delle stelle più luminose della Galassia, lontanissima. La Stazione è a poche centinaia di chilometri sopra le nostre teste.'],
anniFa:2600,dataArrivo:'circa 580 a.C.',arrivo:'La luce di Deneb parte',etichettaArrivo:'La luce di Deneb parte',
dove:{tipo:'mappa',box:[11.6,41.3,13.4,42.4],punto:[12.485,41.892],etichetta:'qui: Roma, la valle del Foro',titolo:'Dove siamo',nota:'Sono i confini di oggi.',nomi:[['Tevere',12.3,41.78,'#bfe3ff'],['Tirreno',11.9,41.55,'#bfe3ff'],['Colli Albani',12.7,41.72,'#3b2a1a']]},
capScena:'La soglia',epoca:'adesso · e circa 580 a.C.',
didascalie:['La luce di Deneb è partita circa 2.600 anni fa. A Roma, dove c’era una palude, si scavano i canali e nasce la piazza del Foro.','Quella luce che passa è la Stazione Spaziale, a poche centinaia di chilometri da noi: la sua luce ha viaggiato circa un millesimo di secondo.','Nella stessa foto ci sono ventisei secoli e un millesimo di secondo. Dietro la Stazione torna il presente: il viaggio sta tornando a casa.'],
frase:['«Stiamo tornando a casa?»','«Guarda la Stazione: è la luce più giovane che abbiamo visto in tutto il viaggio.»'],pagina:'…',capitolo:'Portale 69',
personaggi:{x:.15,u:.45,forma:.8,rimTop:'rgba(190,210,255,.9)',rimLow:'rgba(255,210,160,.85)'},
suono:{vento:.04,rombo:0,rumoreScena:['bandpass',1600,1400,2,.012,3,3]},
scienza:['Deneb è una supergigante bianca, decine di migliaia di volte più luminosa del Sole: per questo la vediamo così brillante anche da lontanissimo.','La Stazione Spaziale Internazionale gira intorno alla Terra a circa 400 km di altezza, in 90 minuti. A 400 km la luce impiega 1,3 millesimi di secondo.','Secondo gli archeologi, intorno al 600 a.C. la valle del Foro romano viene bonificata e pavimentata per la prima volta. La tradizione attribuisce la Cloaca Massima al re Tarquinio Prisco.'],
verifiche:['Regola delle distanze incerte: le stime per Deneb vanno da circa 1.400 a più di 3.000 anni luce. Il piano usa 2.600 anni luce (la luce parte intorno al 580 a.C.): nel video è indicato come «stima incerta».','La Stazione nella foto non era necessariamente sopra la testa: vista più bassa sull’orizzonte è più lontana, fino a circa 1.500–2.000 km (5–7 millesimi di secondo). «Circa un millesimo di secondo» vale per il passaggio alto.','Le date dei re di Roma sono quelle della tradizione, non certe.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
/* Roma di 2.600 anni fa: la valle paludosa, le capanne sui colli, i fuochi, il primo canale */
function antica(k,t,st,cam){const{g,W,H}=k;
  k.ridge(x=>.62-.06*Math.sin(x*3.1+.8)-.02*Math.sin(x*11),'#1c2418',cam(.1),4);
  for(let i=0;i<9;i++){const x=W*(.08+i*.11)+cam(.15),y=H*(.6-.03*Math.sin(i*1.7)),s=H*.05;g.fillStyle='#2a2218';g.beginPath();g.ellipse(x,y,s*.5,s*.25,0,Math.PI,0);g.fill();g.beginPath();g.moveTo(x-s*.5,y);g.lineTo(x,y-s*.75);g.lineTo(x+s*.5,y);g.fill();
    if(i%3==1){const f=.85+.15*Math.sin(t*9+i);g.save();g.globalCompositeOperation='lighter';k.glow(x+s*.7,y-s*.05,s*.6*f,'255,150,60',.6);g.restore();g.save();g.globalAlpha=.25;k.plume(x+s*.7,y-s*.1,st+i,8,.02,.06,.2,690+i);g.restore()}}
  /* la palude con le canne e il canale dritto che la prosciuga */
  g.fillStyle='#141c1c';g.fillRect(0,H*.66,W,H*.34);k.water(.7,.86,'#2a3440','#141a20',st,'220,220,255',20,.25);
  g.strokeStyle='rgba(90,110,140,.45)';g.lineWidth=H*.01;g.beginPath();g.moveTo(W*.2+cam(.3),H*.98);g.lineTo(W*.62+cam(.3),H*.72);g.stroke();
  for(let i=0;i<40;i++){const x=(i*W*.031+cam(.35))%W,h=H*(.04+.03*((i*.37)%1));g.strokeStyle='#1a2014';g.lineWidth=1.5;g.beginPath();g.moveTo(x,H*.86);g.quadraticCurveTo(x+Math.sin(t+i)*H*.005,H*.86-h*.6,x+Math.sin(t*.8+i)*H*.01,H*.86-h);g.stroke()}
  for(let i=0;i<3;i++)k.umano(W*(.5+i*.06)+cam(.4),H*.82,H*.1,t,{dir:-1,china:.4,a1:[1.4+.5*Math.max(0,Math.sin(st*4+i*2)),.3],a2:[1.1,.3],veste:.5,col:'#141210',rim:'rgba(255,170,100,.6)'})}
/* adesso: i tetti, i lampioni, il giardino con il telescopio */
function oggi(k,t,st,cam){const{g,W,H}=k;
  g.fillStyle='rgba(255,170,90,.08)';g.fillRect(0,H*.5,W,H*.2);
  k.ridge(x=>.62-.06*Math.sin(x*3.1+.8)-.02*Math.sin(x*11),'#161a26',cam(.1),4);
  k.seed(693);for(let i=0;i<14;i++){const x=W*(i*.075)+cam(.15),w=W*(.05+.02*k.rnd()),h=H*(.05+.06*k.rnd()),y=H*(.62+.03*k.rnd());g.fillStyle='#10131e';g.fillRect(x,y-h,w,h+H*.05);g.beginPath();g.moveTo(x-W*.004,y-h);g.lineTo(x+w/2,y-h-H*.025);g.lineTo(x+w+W*.004,y-h);g.fill();
    for(let j=0;j<2;j++)if(k.rnd()<.6){g.fillStyle=`rgba(255,${200+Math.floor(30*k.rnd())},140,.8)`;g.fillRect(x+w*(.2+.4*j),y-h*.6,w*.16,h*.22)}}
  for(let i=0;i<6;i++){const x=W*(.1+i*.17)+cam(.25);g.fillStyle='#0a0c14';g.fillRect(x,H*.7,2,H*.1);g.save();g.globalCompositeOperation='lighter';k.glow(x+1,H*.7,H*.03,'255,190,110',.7);g.restore()}
  g.fillStyle='#0c1012';g.fillRect(0,H*.78,W,H*.22);
  /* il telescopio in giardino, sotto Deneb */
  const TX=W*.72+cam(.4),TY=H*.86;g.strokeStyle='#05070c';g.lineWidth=H*.006;g.beginPath();g.moveTo(TX,TY-H*.1);g.lineTo(TX-H*.04,TY);g.moveTo(TX,TY-H*.1);g.lineTo(TX+H*.04,TY);g.moveTo(TX,TY-H*.1);g.lineTo(TX,TY);g.stroke();g.save();g.translate(TX,TY-H*.11);g.rotate(-.75);g.fillStyle='#8a90a0';g.fillRect(-H*.015,-H*.013,H*.09,H*.026);g.fillStyle='#05070c';g.fillRect(H*.07,-H*.015,H*.012,H*.03);g.restore();
  g.save();g.globalCompositeOperation='lighter';k.glow(TX-H*.02,TY-H*.04,H*.012,'255,60,60',.6);g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#03061a'],[.6,'#0c1636'],[.85,'#1a2448'],[1,'#2a3050']],.75);k.stars(t,320,.65,cam(.05),690,1);k.milkyWay(cam(.05),691,.08);
  const DX=W*.72+cam(.06),DY=H*.3;
  /* la Stazione: un puntino che corre lasciando una scia; è il bordo del sipario */
  const q=k.sm(0,16,st),IX=W*(-.04+1.1*q)+cam(.06),IY=H*(.44-.12*Math.sin(q*Math.PI)),
    cut=IX;
  antica(k,t,st,cam);
  g.save();g.beginPath();g.rect(0,0,Math.max(0,cut),H);g.clip();k.sky([[0,'#03061a'],[.6,'#0c1636'],[.85,'#1a2448'],[1,'#2a3050']],.48);
  g.save();g.globalAlpha=.7;k.stars(t,140,.45,cam(.05),694,1);g.restore();oggi(k,t,st,cam);g.restore();
  /* il Cigno con Deneb */
  const C=[[0,0,1],[-.07,.1,.5],[-.14,.2,.6],[-.21,.31,.45],[-.25,.1,.45],[-.03,.24,.45]];for(const[a,b,m]of C){const x=DX+a*H,y=DY+b*H;g.fillStyle='#eef3ff';g.beginPath();g.arc(x,y,Math.max(1.2,H*.004*m*2),0,k.TAU);g.fill();k.glow(x,y,H*.02*m,'200,220,255',.4*m)}
  k.glow(DX,DY,H*.05*(.9+.1*Math.sin(t*2)),'210,225,255',.5);
  /* il bordo luminoso tra le due epoche */
  if(q>0&&q<1){g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(cut-W*.03,0,cut+W*.005,0);gr.addColorStop(0,'rgba(200,220,255,0)');gr.addColorStop(1,'rgba(200,220,255,.16)');g.fillStyle=gr;g.fillRect(cut-W*.03,IY,W*.035,H-IY);g.restore()}
  g.save();g.globalCompositeOperation='lighter';const tail=W*.18;const sg=g.createLinearGradient(IX-tail,0,IX,0);sg.addColorStop(0,'rgba(255,250,235,0)');sg.addColorStop(1,'rgba(255,250,235,.9)');g.strokeStyle=sg;g.lineWidth=H*.004;g.beginPath();
  for(let i=0;i<=20;i++){const qq=Math.max(0,q-(i/20)*.165),x=W*(-.04+1.1*qq)+cam(.06),y=H*(.44-.12*Math.sin(qq*Math.PI));i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
  if(q>0&&q<1){k.glow(IX,IY,H*.03,'255,250,235',.9);k.glow(IX,IY,H*.008,'255,255,255',1)}g.restore();
  /* il millesimo di secondo, scritto accanto alla Stazione */
  const lab=k.sm(8.6,9.6,st)*(1-k.sm(13.4,14.4,st));if(lab>0){k.text('≈ 0,001 s',IX,IY-H*.04,`600 ${H*.026}px Manrope,system-ui,sans-serif`,'#ffffff',lab,'center')}
  const lab2=k.sm(2.6,3.6,st)*(1-k.sm(7.6,8.6,st));if(lab2>0){k.text('≈ 2.600 anni',DX,DY-H*.045,`600 ${H*.026}px Manrope,system-ui,sans-serif`,'#ffffff',lab2,'center')}
  g.fillStyle='#06080c';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.2;k.motes(t,st,30,'220,230,255',695,.3,.7);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.06,t,'#05070a',40,3)}
}})();
window.PORTALE.prec='68_testa_cavallo_blu';window.PORTALE.succ='70_nettuno';
