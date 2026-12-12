/* Portale 39 · IC 1795 Testa di Pesce → (≈ 4.000–3.600 a.C.): i templi megalitici di Malta, Ġgantija a Gozo */
window.PORTALE={
n:'39',nome:'IC 1795 Testa di Pesce',costellazione:'Costellazione di Cassiopea',distanza:'≈ 6.000 anni luce',scatto:'22 maggio 2024',scattoAnno:2024,
clip:{file:'../asset/39/scena.mp4',audio:'../asset/39/ambiente.m4a',x:[.3,.65]},
asset:'../asset/39/',fuoco:[.56,.533],zoom:2,
sottotitolo:'Dalla nebulosa Testa di Pesce a un’isola del Mediterraneo, dove si alzano templi di pietre così grandi che li chiameranno «dei giganti».',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Testa di Pesce: una nube di gas acceso, vicina alla grande nebulosa Cuore.'],
anniFa:6000,arrivo:'La luce della Testa di Pesce parte',etichettaArrivo:'La luce della Testa di Pesce parte',
dove:{tipo:'mappa',box:[11.6,35.3,16.4,38.3],punto:[14.27,36.05],etichetta:'qui: Ġgantija, isola di Gozo (Malta)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Sicilia',14.1,37.5,'#3b2a1a'],['Mediterraneo',12.7,35.8,'#bfe3ff']]},
capScena:'I templi dei giganti',epoca:'circa 3.600 a.C. · Gozo, Malta',
didascalie:['Sull’isola di Gozo, a Malta, si alzano templi di pietre enormi: alcune pesano decine di tonnellate. Sono tra gli edifici di pietra più antichi del mondo.','Sono più antichi di Stonehenge e delle piramidi d’Egitto. Molto più tardi la gente dell’isola li chiamerà Ġgantija: «dei giganti».','Le pietre forse si spostano su rulli di legno e su sfere di pietra. Dentro ci sono altari decorati a spirali e statuette di donne dalle forme abbondanti.'],
frase:['«I giganti… erano persone come noi.»','«Persone pazienti. Tutte insieme, una pietra alla volta.»'],pagina:'332',capitolo:'Portale 39',
personaggi:{x:.16,u:.46,forma:.7,rimTop:'rgba(255,205,150,.95)',rimLow:'rgba(255,220,170,.9)'},
suono:{scena:[65.41,98,130.8,164.8,196],vento:.08,rombo:0,rumoreScena:['lowpass',700,500,.6,.05,3,3]},
scienza:['Il complesso di Ġgantija, sull’isola di Gozo, risale a circa il 3.600–3.200 a.C.: è più antico di Stonehenge e delle piramidi di Giza. È patrimonio dell’UNESCO insieme agli altri templi megalitici di Malta.','Ogni tempio ha una facciata concava, un ingresso fatto di tre pietre (due in piedi e una sopra) e stanze a forma di trifoglio.','Nei templi maltesi sono stati trovati altari decorati con spirali e statuette di figure dalle forme abbondanti, come la «Signora addormentata» di Ħal Saflieni.'],
verifiche:['IC 1795 è a circa 6.000 anni luce: la luce parte intorno al 3.975 a.C.; i templi di Ġgantija sono di poco dopo, dal 3.600 a.C.','Come venissero spostate le pietre non è certo: vicino ai templi sono state trovate sfere di pietra, forse usate come rulli.','Il nome «Ġgantija» viene da una leggenda dell’isola, molto posteriore.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
function pietra(k,x,y,w,h,col,rim,sd){const{g}=k;k.seed(sd);const j=()=>(k.rnd()-.5)*w*.12;g.fillStyle=col;g.beginPath();g.moveTo(x-w/2+j(),y);g.lineTo(x-w/2+j(),y-h+j());g.quadraticCurveTo(x,y-h-w*.06,x+w/2+j(),y-h+j());g.lineTo(x+w/2+j(),y);g.closePath();g.fill();
  if(rim){g.strokeStyle=rim;g.lineWidth=Math.max(1,w*.04);g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2,y-h);g.stroke()}}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const d=k.sm(8,20,st);
  k.sky([[0,'#5c80b4'],[.5,'#b8b6c0'],[.8,'#f2c294'],[1,'#ffd8a6']],.58);g.save();g.globalAlpha=d*.5;k.sky([[0,'#1a2050'],[.6,'#6a4a62'],[1,'#c06a58']],.58);g.restore();
  const sx=W*.86+cam(.1),sy=H*(.44+.1*k.sm(0,20,st));k.sun(sx,sy,H*.035,'255,240,210','255,180,110',1-k.sm(16,20,st)*.5);
  k.water(.56,.64,'#9ab0c8','#3a5a7a',st,'255,220,170',22,.35);
  /* la collina dell'isola */
  g.fillStyle='#a08a62';g.beginPath();g.moveTo(0,H*.62);g.bezierCurveTo(W*.2,H*.54,W*.5,H*.56,W*.7,H*.6);g.bezierCurveTo(W*.85,H*.62,W*.95,H*.6,W,H*.62);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  /* la facciata concava del tempio, di pietre enormi */
  const TX=W*.56+cam(.3),TY=H*.74,lite=`rgba(255,${215-40*d|0},${160-20*d|0},.7)`;
  for(let i=-6;i<=6;i++){if(i==0)continue;const u=i/6,x=TX+u*H*.62,y=TY-H*.06*u*u,h=H*(.2-.05*Math.abs(u))*(i%2?1:.92),w=H*(.08+.02*(i%3));pietra(k,x,y,w,h,['#c4a878','#b69a6c','#ccb084'][Math.abs(i)%3],lite,390+i)}
  /* la porta a trilite */
  g.fillStyle='#2a1e16';g.fillRect(TX-H*.04,TY-H*.15,H*.08,H*.15);pietra(k,TX-H*.06,TY,H*.04,H*.17,'#c8ac7c',lite,399);pietra(k,TX+H*.06,TY,H*.04,H*.17,'#c0a474',lite,398);g.fillStyle='#d2b686';g.fillRect(TX-H*.095,TY-H*.2,H*.19,H*.035);
  g.fillStyle='rgba(255,190,110,.35)';g.fillRect(TX-H*.035,TY-H*.06,H*.07,H*.06);
  /* il piazzale */
  g.fillStyle='#b49a6e';g.beginPath();g.ellipse(TX,TY+H*.04,H*.7,H*.05,0,0,k.TAU);g.fill();
  /* la pietra che arriva, sui rulli e sulle sfere */
  const q=k.ease(k.cl(st/18,0,1)),PX=W*(.98-.12*q)+cam(.5),PY=H*.9;g.fillStyle='#c2a676';g.fillRect(PX-H*.18,PY-H*.075,H*.36,H*.06);g.fillStyle='rgba(0,0,0,.15)';g.fillRect(PX-H*.18,PY-H*.03,H*.36,H*.015);
  for(let i=0;i<4;i++){const rx=PX-H*.15+i*H*.1,a=-q*20+i;g.fillStyle='#8a7454';g.beginPath();g.arc(rx,PY-H*.004,H*.014,0,k.TAU);g.fill();g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=1;g.beginPath();g.moveTo(rx,PY-H*.004);g.lineTo(rx+Math.cos(a)*H*.014,PY-H*.004+Math.sin(a)*H*.014);g.stroke()}
  for(let i=0;i<4;i++){const x=PX-H*(.3+i*.08),pull=.5+.5*Math.sin(st*1.8+i*.4);k.umano(x,PY+H*.01,H*.15,t,{dir:-1,china:.4+.08*pull,passo:st*1.8+i,cammina:.3,a1:[2.0,-.2],a2:[1.8,-.1],veste:.5,col:'#2a1c14',rim:'rgba(255,215,160,.9)'})}
  g.strokeStyle='rgba(120,90,50,.9)';g.lineWidth=2;g.beginPath();g.moveTo(PX-H*.18,PY-H*.05);g.lineTo(PX-H*.6,PY-H*.12);g.stroke();
  for(let i=0;i<2;i++)k.umano(PX+H*(.24+i*.08),PY+H*.01,H*.15,t,{dir:-1,china:.5,a1:[1.6,.2],a2:[1.4,.3],veste:.5,col:'#2a1c14',rim:'rgba(255,215,160,.9)'});
  /* chi guarda dalla porta */
  k.umano(TX+H*.14,TY+H*.01,H*.12,t,{dir:1,a1:[.2,.2],a2:[.3,.3],veste:.95,capelli:.9,col:'#2a1c14',rim:lite});
  g.fillStyle='#4a3a24';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.95);g.bezierCurveTo(W*.3,H*.93,W*.6,H*.96,W,H*.94);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,40,'255,240,210',392,.5,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.07,t,'#1a140a',40,3)}
}})();
window.PORTALE.prec='38_tulipano';window.PORTALE.succ='40_palla_neve_blu';
