/* Portale 58 · Sh2-274 Nebulosa Medusa → 20 marzo 526: Ravenna, gli ultimi mesi di Teodorico */
window.PORTALE={
n:'58',nome:'Sh2-274 Nebulosa Medusa',costellazione:'Costellazione dei Gemelli',distanza:'≈ 1.500 anni luce',scatto:'20 marzo 2026',scattoAnno:2026,
asset:'../asset/58/',fuoco:[.51,.504],zoom:2,
sottotitolo:'Dalla nebulosa Medusa a Ravenna, la capitale dei Goti, in un giorno di primavera.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Medusa: il guscio di gas di una stella vecchia che si sta spegnendo, con lunghi filamenti che sembrano tentacoli.'],
anniFa:1500,dataArrivo:'20 marzo 526',arrivo:'Ravenna, l’equinozio di primavera',etichettaArrivo:'La luce della Medusa parte',
dove:{tipo:'mappa',box:[11.2,43.8,13.2,45.0],punto:[12.2,44.42],etichetta:'qui: Ravenna',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora Ravenna era molto più vicina al mare.',nomi:[['Adriatico',12.8,44.3,'#bfe3ff'],['Classe',12.25,44.36,'#3b2a1a'],['Po',11.9,44.9,'#bfe3ff']]},
capScena:'Ravenna',epoca:'20 marzo 526 · Ravenna',
didascalie:['Ravenna, capitale del regno dei Goti. Teodorico è vecchio e sospettoso: dopo Boezio ha fatto imprigionare anche papa Giovanni I.','Fuori dalle mura è pronta la sua tomba: un mausoleo coperto da un’unica pietra d’Istria di circa 230 tonnellate, arrivata per mare.','Il papa morirà in prigione il 18 maggio, Teodorico il 30 agosto. Il regno dei Goti comincia a sgretolarsi.'],
frase:['«Una pietra di duecento tonnellate per una tomba?»','«Voleva essere ricordato. Lo è: la tomba c’è ancora. Il suo regno no.»'],pagina:'…',capitolo:'Portale 58',
personaggi:{x:.15,u:.45,forma:.78,rimTop:'rgba(255,225,185,.95)',rimLow:'rgba(255,225,185,.9)'},
suono:{vento:.05,rombo:0,rumoreScena:['bandpass',2400,2000,2,.02,3,3]},
scienza:['La Nebulosa Medusa (Sh2-274, detta anche Abell 21) è una nebulosa planetaria nei Gemelli: il gas soffiato via da una stella simile al Sole alla fine della sua vita.','Il Mausoleo di Teodorico è coperto da un solo blocco di pietra d’Istria largo quasi 11 metri, con dodici anse per sollevarlo. Nessuno sa con certezza come fu messo lassù.','Il 20 marzo è l’equinozio di primavera: giorno e notte durano quasi uguali.'],
verifiche:['Sh2-274 (Abell 21) è indicata a circa 1.500 anni luce: la luce parte nel 526. Confermato: la foto è Sh2-274 (da non confondere con IC 443, a volte chiamata anch’essa «Medusa»).','Date dal Liber Pontificalis e dalle cronache: papa Giovanni I muore a Ravenna il 18 maggio 526, Teodorico il 30 agosto 526.','Il peso della cupola è stimato tra 230 e 300 tonnellate a seconda delle fonti.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
function mausoleo(k,x,y,s,col,rim){const{g}=k;
  /* il piano basso a dieci lati, con le arcate */
  g.fillStyle=col;g.fillRect(x-s*.5,y-s*.45,s,s*.45);g.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<5;i++){const ax=x-s*.42+i*s*.2;g.beginPath();g.moveTo(ax,y);g.lineTo(ax,y-s*.25);g.arc(ax+s*.05,y-s*.25,s*.05,Math.PI,0);g.lineTo(ax+s*.1,y);g.fill()}
  /* il piano alto, più stretto */
  g.fillStyle=col;g.fillRect(x-s*.4,y-s*.78,s*.8,s*.33);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x-s*.4,y-s*.5,s*.8,s*.03);
  /* la cupola monolitica con le dodici anse */
  g.fillStyle=col;g.beginPath();g.ellipse(x,y-s*.78,s*.44,s*.14,0,Math.PI,0);g.fill();for(let i=0;i<7;i++){const a=Math.PI*(1.08+.84*i/6),ax=x+Math.cos(a)*s*.44,ay=y-s*.78+Math.sin(a)*s*.14;g.fillRect(ax-s*.02,ay-s*.05,s*.04,s*.05)}
  g.strokeStyle=rim;g.lineWidth=Math.max(1,s*.006);g.beginPath();g.ellipse(x,y-s*.78,s*.44,s*.14,0,Math.PI*1.1,Math.PI*1.6);g.stroke();g.beginPath();g.moveTo(x-s*.5,y-s*.45);g.lineTo(x-s*.5,y);g.stroke()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#6a92c8'],[.55,'#b8c8dc'],[.85,'#eee2cc'],[1,'#f4e6cc']],.6);k.sun(W*.2+cam(.08),H*.2,H*.035,'255,250,235','255,230,180',.9);
  g.save();g.globalAlpha=.5;k.cloudBand(.26,.04,'rgba(255,255,255,.9)',cam(.06),st,580,12);g.restore();
  /* il porto di Classe, lontano, con le navi */
  k.water(.52,.58,'#8ab0cc','#5a8aaa',st,'255,250,230',20,.3);for(let i=0;i<5;i++){const x=W*(.05+i*.07)+cam(.1);g.strokeStyle='#3a3028';g.lineWidth=1.5;g.beginPath();g.moveTo(x,H*.55);g.lineTo(x,H*.48);g.stroke();g.fillStyle='rgba(235,225,205,.9)';g.fillRect(x-H*.012,H*.485,H*.024,H*.03)}
  g.fillStyle='#8a9a6a';g.fillRect(0,H*.57,W,H*.43);
  /* le mura di Ravenna e il campanile tondo di Sant'Apollinare */
  g.fillStyle='#a8765a';g.fillRect(W*.4,H*.5,W*.62,H*.08);for(let i=0;i<30;i++)g.fillRect(W*.4+i*W*.021,H*.49,W*.011,H*.012);
  g.fillStyle='#9a6a50';g.fillRect(W*.86+cam(.12),H*.34,W*.03,H*.18);g.beginPath();g.moveTo(W*.855+cam(.12),H*.34);g.lineTo(W*.875+cam(.12),H*.3);g.lineTo(W*.895+cam(.12),H*.34);g.fill();
  /* il mausoleo, appena finito; gli scalpellini lucidano la pietra */
  mausoleo(k,W*.6+cam(.25),H*.8,H*.42,'#d8cdb4','rgba(255,250,235,.85)');
  for(let i=0;i<2;i++){const x=W*(.49+i*.21)+cam(.25),r=k.umano(x,H*.82,H*.14,t,{dir:i?-1:1,china:.2,a1:[1.4+.5*Math.sin(st*5+i*2),.2],a2:[.6,.3],veste:.5,col:'#3a2a22',rim:'rgba(255,240,210,.8)'})}
  /* un corteo goto a cavallo che passa */
  const q=k.ease(k.sm(2,18,st));for(let i=0;i<3;i++){const x=W*(1.1-.5*q+i*.08)+cam(.5),y=H*.92;k.beast(x,y,H*.13,st*3+i,1,'#3a2a20','rgba(255,235,200,.7)',-1);k.umano(x,y-H*.1,H*.13,t,{dir:-1,seduto:1,a1:[.5,.3],a2:[i==0?2.6:.7,.2],veste:.6,col:'#2a1e1a',rim:'rgba(255,235,200,.8)'})}
  k.grass(0,W,H*.94,H*.04,t,'#5a6a3a',80,581);
  g.fillStyle='#3a3a1c';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.25;k.motes(t,st,40,'255,250,230',582,.4,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.08,t,'#1a2010',40,3)}
}})();
window.PORTALE.prec='57_stella_fiammeggiante';window.PORTALE.succ='59_testa_cavallo';
