/* Portale 60 · M27 Nebulosa Manubrio → circa 666: l'imperatore Costante II a Siracusa, capitale dell'Impero */
window.PORTALE={
n:'60',nome:'M27 Nebulosa Manubrio',costellazione:'Costellazione della Volpetta',distanza:'≈ 1.360 anni luce',scatto:'27 luglio 2026',scattoAnno:2026,
asset:'../asset/60/',fuoco:[.505,.454],zoom:2.2,
sottotitolo:'Dalla nebulosa Manubrio a Siracusa, dove per cinque anni abita l’imperatore di Costantinopoli.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta il Manubrio: il gas soffiato via da una stella morente, a forma di clessidra. È stata la prima nebulosa planetaria mai scoperta.'],
anniFa:1360,arrivo:'Siracusa: la luce del Manubrio parte',etichettaArrivo:'La luce del Manubrio parte',
dove:{tipo:'mappa',box:[12.2,36.2,16.4,38.7],punto:[15.29,37.06],etichetta:'qui: Siracusa',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Ionio',15.9,36.7,'#bfe3ff'],['Etna',14.99,37.75,'#3b2a1a'],['Sicilia',13.9,37.5,'#3b2a1a']]},
capScena:'L’imperatore a Siracusa',epoca:'circa 666 · Siracusa',
didascalie:['L’imperatore bizantino Costante II lascia Costantinopoli e sceglie come capitale Siracusa: per qualche anno il centro dell’Impero è in Sicilia.','Passando da Roma ha fatto togliere le tegole di bronzo dorato del Pantheon. Le navi le portano qui.','Nel 666 concede alla Chiesa di Ravenna di non dipendere più da Roma. Due anni dopo sarà ucciso nelle terme del suo palazzo.'],
frase:['«Ha smontato il tetto del Pantheon?»','«Solo le tegole. Il Pantheon è ancora lì. L’imperatore ed il suo bronzo, no.»'],pagina:'…',capitolo:'Portale 60',
personaggi:{x:.15,u:.45,forma:.76,rimTop:'rgba(255,215,160,.95)',rimLow:'rgba(255,220,170,.9)'},
suono:{vento:.05,rombo:0,rumoreScena:['bandpass',2600,2200,2,.018,3,3]},
scienza:['La Nebulosa Manubrio (M27) fu la prima nebulosa planetaria scoperta: la trovò Charles Messier nel 1764. Dista circa 1.360 anni luce.','Costante II (630–668) governò l’Impero romano d’Oriente; dal 663 al 668 visse a Siracusa.','Nel 663 a Roma fece togliere le tegole di bronzo del Pantheon per portarle via: lo racconta il Liber Pontificalis.'],
verifiche:['M27 è a circa 1.360 anni luce: la luce parte intorno al 666.','L’autocefalia della Chiesa di Ravenna è datata al 1 marzo 666.','Il ritratto dell’imperatore è libero; le vesti seguono i mosaici bizantini.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#4e7ab8'],[.55,'#a8c0d8'],[.85,'#f0dcc0'],[1,'#f6e4c4']],.6);k.sun(W*.78+cam(.08),H*.18,H*.035,'255,250,235','255,230,180',.9);
  g.save();g.globalAlpha=.4;k.cloudBand(.26,.04,'rgba(255,255,255,.9)',cam(.06),st,600,12);g.restore();
  k.water(.5,.78,'#7aa8c8','#1a4a6e',st,'255,245,220',30,.45);
  /* Ortigia: il palazzo con le cupole */
  g.fillStyle='#d8c8a8';g.fillRect(W*.55+cam(.15),H*.38,W*.4,H*.14);for(const[cx,r]of[[.62,.05],[.75,.07],[.88,.045]]){g.beginPath();g.arc(W*cx+cam(.15),H*.38,W*r,Math.PI,0);g.fill()}
  g.strokeStyle='rgba(255,250,235,.8)';g.lineWidth=1;g.beginPath();g.arc(W*.75+cam(.15),H*.38,W*.07,Math.PI*1.1,Math.PI*1.5);g.stroke();for(let i=0;i<8;i++){g.fillStyle='rgba(90,70,50,.5)';g.fillRect(W*(.57+i*.047)+cam(.15),H*.43,W*.012,H*.05)}
  /* la nave che arriva da Roma con le tegole di bronzo */
  const q=k.ease(k.sm(0,10,st)),sx=W*(1.1-.55*q)+cam(.3),sy=H*.66,b=Math.sin(t*1.2)*H*.004;g.fillStyle='#2a1e14';g.beginPath();g.moveTo(sx-H*.22,sy-H*.03+b);g.quadraticCurveTo(sx,sy+H*.04+b,sx+H*.24,sy-H*.04+b);g.lineTo(sx+H*.2,sy-H*.08+b);g.lineTo(sx-H*.2,sy-H*.07+b);g.fill();
  g.strokeStyle='#2a1e14';g.lineWidth=2;g.beginPath();g.moveTo(sx,sy-H*.07+b);g.lineTo(sx,sy-H*.32+b);g.stroke();g.fillStyle='#e8dcc4';g.beginPath();g.moveTo(sx,sy-H*.31+b);g.lineTo(sx+H*.14,sy-H*.12+b);g.lineTo(sx,sy-H*.1+b);g.fill();
  for(let i=0;i<6;i++){g.fillStyle='#c8a048';g.fillRect(sx-H*.16+i*H*.045,sy-H*.1+b,H*.04,H*.025)}
  /* il molo: scaricatori con le tegole dorate */
  g.fillStyle='#a89070';g.fillRect(0,H*.78,W,H*.22);
  const load=k.sm(10,12,st);for(let i=0;i<4;i++){const u2=((st*.08+i*.25)%1),x=W*(.6-.25*u2)+cam(.5),r=k.umano(x,H*.92,H*.2,t,{dir:-1,passo:st*3+i,cammina:.8*load,a1:[2.8,.3],a2:[2.7,.3],veste:.5,col:'#2a1e18',rim:'rgba(255,230,190,.9)'});if(load>0){g.fillStyle='#d8b050';g.fillRect(r.mano1[0]-H*.03,r.mano1[1]-H*.02,H*.06,H*.018);g.save();g.globalCompositeOperation='lighter';k.glow(r.mano1[0],r.mano1[1]-H*.01,H*.03,'255,220,120',.4*load);g.restore()}}
  /* l'imperatore in porpora, con la corona, e la guardia */
  const EX=W*.74+cam(.55),er=k.umano(EX,H*.95,H*.3,t,{dir:-1,china:-.05,a1:[.3,.2],a2:[1.2,.3],veste:1,capelli:.6,col:'#4a1a3a',rim:'rgba(255,230,190,.95)'});
  g.fillStyle='#e8c050';g.fillRect(er.testa[0]-H*.022,er.testa[1]-H*.035,H*.044,H*.016);for(let i=0;i<3;i++){g.fillStyle='#fff6d8';g.beginPath();g.arc(er.testa[0]-H*.015+i*H*.015,er.testa[1]-H*.016,H*.003,0,k.TAU);g.fill()}
  g.strokeStyle='#e8c050';g.lineWidth=2;g.beginPath();g.moveTo(er.mano2[0],er.mano2[1]);g.lineTo(er.mano2[0]-H*.01,er.mano2[1]-H*.12);g.stroke();
  for(let i=0;i<2;i++){const r=k.umano(W*(.84+i*.06)+cam(.55),H*(.95+.01*i),H*.27,t,{dir:-1,a1:[2.6,.2],a2:[.4,.3],veste:.6,col:'#1e1a20',rim:'rgba(255,230,190,.85)'});g.strokeStyle='#5a4a32';g.lineWidth=2;g.beginPath();g.moveTo(r.mano1[0],r.mano1[1]+H*.15);g.lineTo(r.mano1[0],r.mano1[1]-H*.12);g.stroke()}
  g.fillStyle='#3a3020';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.25;k.motes(t,st,40,'255,245,220',601,.4,.8);g.restore()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='59_testa_cavallo';window.PORTALE.succ='61_orione';
