/* Portale 68 · IC 4592 Testa di Cavallo Blu → maggio 1605: Roma elegge Paolo V */
window.PORTALE={
n:'68',nome:'IC 4592 Testa di Cavallo Blu',costellazione:'Costellazione dello Scorpione',distanza:'≈ 420 anni luce (stima incerta)',scatto:'29 maggio 2025',scattoAnno:2025,
asset:'../asset/68/',fuoco:[.495,.496],zoom:1.7,
sottotitolo:'Dalla Testa di Cavallo Blu a Roma, nel giorno in cui la città festeggia un nuovo papa.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Testa di Cavallo Blu: una nube di polvere che riflette la luce azzurra di una stella dello Scorpione. Ha la forma di una testa di cavallo che guarda verso destra.'],
anniFa:420,dataArrivo:'maggio 1605',arrivo:'Roma: viene eletto Paolo V',etichettaArrivo:'La luce della Testa di Cavallo Blu parte',
dove:{tipo:'mappa',box:[11.6,41.3,13.4,42.4],punto:[12.457,41.902],etichetta:'qui: Roma, piazza San Pietro',titolo:'Dove siamo',nota:'Roma è la capitale dello Stato della Chiesa.',nomi:[['Tevere',12.3,41.78,'#bfe3ff'],['Tirreno',11.9,41.55,'#bfe3ff'],['Tivoli',12.8,41.96,'#3b2a1a']]},
capScena:'Roma, 1605',epoca:'maggio 1605 · Roma',
didascalie:['Roma, 16 maggio 1605. Il nuovo papa è il cardinale Camillo Borghese: si chiamerà Paolo V.','Dietro la grande cupola di Michelangelo c’è ancora un pezzo della vecchia basilica. Paolo V la farà abbattere e costruire la facciata che vediamo oggi.','Nello stesso anno in Spagna esce il Don Chisciotte, e a Praga Keplero scopre che Marte gira intorno al Sole su un’ellisse.'],
frase:['«È il papa che ce l’avrà con Galileo?»','«Sotto di lui, nel 1616, arriverà il primo avvertimento. Ma oggi nessuno lo sa ancora.»'],pagina:'…',capitolo:'Portale 68',
personaggi:{x:.15,u:.45,forma:.76,rimTop:'rgba(255,215,170,.95)',rimLow:'rgba(255,220,180,.9)'},
suono:{vento:.04,rombo:0,rumoreScena:['bandpass',700,600,1,.022,3,3]},
scienza:['La Testa di Cavallo Blu (IC 4592) è una nebulosa a riflessione: la sua polvere riflette la luce di Nu Scorpii, una stella calda e azzurra.','Paolo V (Camillo Borghese) fu papa dal 1605 al 1621. Fece completare San Pietro con la navata e la facciata di Carlo Maderno.','Keplero trovò l’orbita ellittica di Marte nel 1605 e la pubblicò nel 1609 nell’Astronomia nova. La prima parte del Don Chisciotte di Cervantes esce a Madrid nel gennaio 1605.'],
verifiche:['Regola delle distanze incerte: le stime per IC 4592 e Nu Scorpii vanno da circa 420 a 470 anni luce. Con 420 anni luce la luce parte nel 1605, l’anno di Paolo V: nel video è indicato come «stima incerta».','Camillo Borghese è eletto il 16 maggio 1605. La facciata di Maderno è del 1607–1614; la cupola è finita nel 1590, l’obelisco è al centro della piazza dal 1586.','Nel 1616, sotto Paolo V, il cardinale Bellarmino ammonisce Galileo di non sostenere la teoria di Copernico: non è ancora il processo, che è del 1633.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
function cupola(k,x,y,s,col,rim){const{g}=k;
  /* il tamburo con le colonne binate */
  g.fillStyle=col;g.fillRect(x-s*.42,y-s*.42,s*.84,s*.42);g.fillStyle=rim;for(let i=0;i<9;i++)g.fillRect(x-s*.4+i*s*.1,y-s*.4,s*.012,s*.38);
  g.fillStyle=col;g.beginPath();g.moveTo(x-s*.42,y-s*.42);g.bezierCurveTo(x-s*.42,y-s*.95,x-s*.1,y-s*1.05,x,y-s*1.06);g.bezierCurveTo(x+s*.1,y-s*1.05,x+s*.42,y-s*.95,x+s*.42,y-s*.42);g.fill();
  g.strokeStyle=rim;g.lineWidth=Math.max(1,s*.006);for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(x+i*s*.12,y-s*.43);g.quadraticCurveTo(x+i*s*.07,y-s*.95,x,y-s*1.05);g.stroke()}
  /* la lanterna */
  g.fillStyle=col;g.fillRect(x-s*.06,y-s*1.2,s*.12,s*.15);g.beginPath();g.moveTo(x-s*.07,y-s*1.2);g.quadraticCurveTo(x,y-s*1.3,x+s*.07,y-s*1.2);g.fill();g.fillRect(x-s*.006,y-s*1.36,s*.012,s*.08);g.fillRect(x-s*.025,y-s*1.33,s*.05,s*.01)}
function vecchia(k,x,y,s,col,rim){const{g}=k;
  /* la vecchia basilica: un fronte basso con il tetto a capanna e il campanile */
  g.fillStyle=col;g.fillRect(x-s*.5,y-s*.3,s,s*.3);g.beginPath();g.moveTo(x-s*.52,y-s*.3);g.lineTo(x,y-s*.46);g.lineTo(x+s*.52,y-s*.3);g.fill();
  g.fillRect(x+s*.56,y-s*.62,s*.12,s*.62);g.beginPath();g.moveTo(x+s*.55,y-s*.62);g.lineTo(x+s*.62,y-s*.72);g.lineTo(x+s*.69,y-s*.62);g.fill();
  g.fillStyle='rgba(255,220,160,.5)';for(let i=0;i<5;i++)g.fillRect(x-s*.4+i*s*.18,y-s*.22,s*.05,s*.09);g.fillStyle=rim;g.fillRect(x-s*.5,y-s*.3,s,2)}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#4e7cc0'],[.5,'#a8bcd8'],[.84,'#f2d2b0'],[1,'#f8dcbc']],.62);k.sun(W*.86+cam(.08),H*.2,H*.035,'255,248,230','255,220,170',.9);
  g.save();g.globalAlpha=.4;k.cloudBand(.22,.04,'rgba(255,255,255,.9)',cam(.06),st,680,12);g.restore();
  /* i colli dietro, la cupola, la vecchia basilica, il palazzo */
  k.ridge(x=>.6-.04*Math.sin(x*2.4+.3)-.01*Math.sin(x*9),'#8a9a7a',cam(.05),3);
  const CX=W*.6+cam(.15);cupola(k,CX,H*.5,H*.36,'#c8bfae','rgba(120,110,100,.55)');
  g.fillStyle='#c0b49e';g.fillRect(CX-H*.36,H*.5,H*.72,H*.14);vecchia(k,W*.47+cam(.2),H*.66,H*.3,'#a8967e','rgba(255,240,210,.6)');
  g.fillStyle='#b8a68c';g.fillRect(W*.76+cam(.2),H*.46,W*.3,H*.2);for(let r=0;r<3;r++)for(let c=0;c<8;c++){g.fillStyle='rgba(60,50,45,.5)';g.fillRect(W*.78+c*W*.03+cam(.2),H*(.49+r*.055),W*.012,H*.03)}
  /* la piazza e l'obelisco */
  g.fillStyle='#cdbb9c';g.fillRect(0,H*.66,W,H*.34);for(let i=0;i<6;i++){g.fillStyle='rgba(120,100,80,.12)';g.fillRect(0,H*(.7+i*.05),W,1)}
  const OX=W*.6+cam(.35);g.fillStyle='#8a7a66';g.fillRect(OX-H*.025,H*.8,H*.05,H*.03);g.beginPath();g.moveTo(OX-H*.016,H*.8);g.lineTo(OX-H*.01,H*.44);g.lineTo(OX,H*.42);g.lineTo(OX+H*.01,H*.44);g.lineTo(OX+H*.016,H*.8);g.fill();g.fillStyle='rgba(255,245,220,.6)';g.fillRect(OX+H*.008,H*.45,H*.006,H*.35);g.fillStyle='#d8b050';g.beginPath();g.arc(OX,H*.415,H*.008,0,k.TAU);g.fill();
  /* l'annuncio: stendardi che si alzano, la folla che applaude */
  const ann=k.sm(1.5,3,st);for(let i=0;i<3;i++){const bx=W*(.38+i*.07)+cam(.2),by=H*.6;g.strokeStyle='#5a4a3a';g.lineWidth=2;g.beginPath();g.moveTo(bx,by);g.lineTo(bx,by-H*.14*ann);g.stroke();if(ann>0){g.fillStyle=i==1?'#e8c048':'#a02a2a';g.beginPath();g.moveTo(bx,by-H*.14*ann);g.quadraticCurveTo(bx+H*.04,by-H*.13*ann+Math.sin(t*3+i)*H*.008,bx+H*.07,by-H*.12*ann);g.lineTo(bx,by-H*.08*ann);g.fill()}}
  for(let r=0;r<3;r++)for(let i=0;i<12;i++){const x=W*(.3+i*.06+r*.025)+cam(.4+.1*r),y=H*(.8+.06*r),s=H*(.1+.04*r),cheer=ann*Math.max(0,Math.sin(st*(2.2+i*.13)+i*1.7));
    k.umano(x,y,s,t,{dir:i%3?1:-1,a1:[.4+2.2*cheer,.2],a2:[.4+1.8*cheer*(i%2),.2],veste:.8,capelli:.7,col:['#3a2a2a','#2a2030','#2a1a1a','#3a3020'][(i+r)%4],rim:'rgba(255,240,210,.7)'})}
  /* una carrozza di cardinale che arriva */
  const cq=k.ease(k.sm(4,16,st)),cx=W*(1.1-.35*cq)+cam(.5);k.beast(cx-H*.1,H*.9,H*.13,st*3*(1-k.sm(14,16,st)),.8,'#2a1e18','rgba(255,240,210,.8)',-1);g.fillStyle='#5a1a20';g.fillRect(cx,H*.78,H*.16,H*.1);g.fillStyle='#d8b050';g.fillRect(cx,H*.78,H*.16,H*.01);g.strokeStyle='#2a1a14';g.lineWidth=3;for(const wx of[cx+H*.03,cx+H*.13]){g.beginPath();g.arc(wx,H*.9,H*.025,0,k.TAU);g.stroke()}
  /* i piccioni che si alzano al suono delle campane */
  for(let i=0;i<14;i++){const p=k.cl((st-2-i*.08)/5,0,1);if(p<=0||p>=1)continue;const bx=W*(.5+.03*i)+p*W*.25+cam(.3),by=H*(.62-.4*p-.02*(i%3)),fl=Math.sin(t*14+i)*H*.006;g.strokeStyle='rgba(60,60,70,.8)';g.lineWidth=1.5;g.beginPath();g.moveTo(bx-H*.01,by-fl);g.lineTo(bx,by);g.lineTo(bx+H*.01,by-fl);g.stroke()}
  g.fillStyle='#5a4a38';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.25;k.motes(t,st,40,'255,245,220',681,.4,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.06,t,'#2a2414',40,3)}
}})();
window.PORTALE.prec='67_albireo';window.PORTALE.succ='69_luna_cinerea';
