/* Portale 09 · Tripletto del Leone → fine dell'Eocene (≈ 35 milioni di anni fa): il Fayum, in Egitto */
window.PORTALE={
n:'09',nome:'Tripletto del Leone',costellazione:'Costellazione del Leone',distanza:'≈ 35 milioni di anni luce',scatto:'21 maggio 2022',scattoAnno:2022,
clip:{file:'../asset/09/scena.mp4',audio:'../asset/09/ambiente.m4a',x:[.36,.72]},
asset:'../asset/09/',fuoco:[.39,.37],zoom:2.6,
sottotitolo:'La galassia del portale 08 torna qui: stesso momento, dall’altra parte del mondo, tra le paludi d’Egitto.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Restano tre galassie. Quella grande in alto la conosci già: è NGC 3628, il portale di prima.'],
anniFa:35e6,arrivo:'Eocene: la luce del Tripletto parte',etichettaArrivo:'La luce del Tripletto parte',
dove:{tipo:'globo',lon0:28,lat0:22,punto:[30.6,29.4],etichetta:'qui, oggi, il Fayum (Egitto)',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora il mare arrivava quasi fin qui.',nomi:[['Africa',20,8,'#3b2a1a'],['Arabia',45,22,'#3b2a1a']]},
capScena:'Eocene',epoca:'35 milioni di anni fa · fine dell’Eocene',
didascalie:['Dove oggi c’è il deserto egiziano scorre un grande fiume tra paludi e foreste, vicino al mare.','Nell’acqua bassa pascola l’Arsinoitherium, grande come un rinoceronte, con due enormi corna sul naso.','Sui rami saltano piccole scimmie: tra i loro parenti ci sono gli antenati delle scimmie, e i nostri.'],
frase:['«Ma questa galassia l’abbiamo già vista!»','«Stessa luce, stesso momento. Il mondo è grande: guardiamone un altro pezzo.»'],pagina:'143',capitolo:'Capitolo VII',
personaggi:{x:.28,u:.4,forma:.15,rimTop:'rgba(255,190,120,.95)',rimLow:'rgba(255,220,150,.9)'},
suono:{scena:[61.74,92.5,123.5,164.8,185],vento:.03,rombo:0,rumoreScena:['bandpass',2800,2400,3,.02,3,3]},
scienza:['Nel Fayum (Egitto) si trovano fossili di foreste e paludi di circa 37–30 milioni di anni fa: alberi, coccodrilli, i primi parenti degli elefanti e tantissimi primati.','L’Arsinoitherium aveva due grandi corna affiancate sul naso; non era un rinoceronte ma un animale di un gruppo oggi estinto.','Nel Fayum vivevano alcune delle scimmie più antiche conosciute, vicine all’antenato comune delle scimmie africane e dell’uomo.'],
verifiche:['Le galassie del Tripletto sono a circa 35 milioni di anni luce, come NGC 3628 (portale 08): è il «ponte» tra i due capitoli.','Il sito L-41 del Fayum (Catopithecus, Proteopithecus) ha circa 34,5 milioni di anni; l’Arsinoitherium vive circa 36–27 milioni di anni fa.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const bank=x=>.66-.012*Math.sin(x*9+2);
function arsino(k,x,y,s,ph,dir){const{g}=k;const h=k.beast(x,y,s,ph,{h:.36,rx:.5,ry:.25,collo:[.12,-.15],testa:[.3,.17,.35],coda:[.15,.6,.03],zl:.1},'#1b1410','rgba(255,190,120,.8)',dir);
  g.fillStyle='#1b1410';for(const[o,l]of[[-.4,1],[.15,.8]]){const bx=h.x+dir*h.rx*o,by=h.y-h.ry*.7;g.beginPath();g.moveTo(bx-dir*s*.04,by+s*.02);g.quadraticCurveTo(bx+dir*s*.06*l,by-s*.04*l,bx+dir*s*.14*l,by-s*.17*l);g.quadraticCurveTo(bx+dir*s*.05*l,by-s*.01,bx+dir*s*.05,by+s*.03);g.fill()}}
function monkey(k,x,y,s,t,ph){k.ape(x,y,s,t,{eretto:.1,passo:t*4+ph,col:'#1c1712',rim:'rgba(255,200,130,.7)',lunghe:.85});const{g}=k;g.strokeStyle='#1c1712';g.lineWidth=s*.04;g.beginPath();g.moveTo(x-s*.18,y-s*.42);g.quadraticCurveTo(x-s*.5,y-s*.3,x-s*.55,y+s*.1+Math.sin(t*2+ph)*s*.05);g.stroke()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#2c2f5a'],[.5,'#b0707a'],[.82,'#f6b37a'],[1,'#ffd9a0']],.62);
  const sx=W*.7+cam(.12),sy=H*.56;k.sun(sx,sy,H*.04,'255,240,205','255,170,100',1);k.cloudBand(.3,.05,'rgba(255,200,170,.22)',cam(.12),st,19,10);
  k.ridge(x=>.6-.008*Math.sin(x*20),'#6c5a6a',cam(.2));
  k.water(.61,.86,'#f2b98a','#3a4a52',st,'255,220,180',30,.3);k.reflection(sx,H*.61,W*.06,W*.04,'255,220,170',.7);
  for(let i=0;i<9;i++){const x=(.5+i*.06)*W+cam(.3);k.palm(x,H*.62,H*(.09+.03*(i%3)),i*.7,t,'#4b3b44',i%2?.18:-.1)}
  for(const[x,h,s]of[[.02,.26,.3],[.1,.22,.7],[.18,.27,.1],[.9,.24,.5],[.99,.28,.8]])k.broadleaf(x*W+cam(.5),bank(x)*H,h*H,s,t,'#241a1a','rgba(255,200,140,.25)');
  k.ridge(x=>x<.25||x>.86?bank(x):.9,'#241a1a',cam(.5),8);
  {const x0=W*1.02+cam(.5),x1=W*.6+cam(.5),y=H*.35;g.strokeStyle='#241a1a';g.lineWidth=H*.02;g.beginPath();g.moveTo(W*.97+cam(.5),H*.7);g.lineTo(W*.99+cam(.5),y-H*.05);g.stroke();g.lineWidth=H*.012;g.beginPath();g.moveTo(x0,y-H*.03);g.quadraticCurveTo((x0+x1)/2,y-H*.025,x1,y+H*.008);g.stroke();
    const q=(st*.012)%1;monkey(k,x0-W*.05-(x0-x1-W*.08)*q,y-H*.018-Math.sin(q*Math.PI)*H*.006,H*.075,t,0);monkey(k,x0-W*.1-(x0-x1-W*.14)*((q+.45)%1),y-H*.016,H*.06,t,2)}
  {const x0=-W*.02+cam(.5),x1=W*.34+cam(.5),y=H*.37;g.strokeStyle='#241a1a';g.lineWidth=H*.018;g.beginPath();g.moveTo(W*.02+cam(.5),H*.7);g.lineTo(W*.0+cam(.5),y-H*.05);g.stroke();g.lineWidth=H*.011;g.beginPath();g.moveTo(x0,y-H*.02);g.quadraticCurveTo((x0+x1)/2,y-H*.025,x1,y+H*.006);g.stroke();
    const j=k.sm(38,41,t)-k.sm(45,48,t);monkey(k,x0+W*(.06+.16*j),y-H*.02-Math.abs(Math.sin(j*Math.PI))*H*.03,H*.065,t,1)}
  const ax=.64+st*.002;arsino(k,ax*W+cam(.6),H*.8,H*.15,st*1.6,-1);
  g.fillStyle='rgba(58,74,82,.55)';g.fillRect(0,H*.79,W,H*.01);
  for(let i=0;i<2;i++){const x=W*(.78+i*.07)+cam(.6),y=H*(.75+i*.02);g.fillStyle='#1b1410';g.beginPath();g.ellipse(x,y,W*.03,H*.012,0,Math.PI,0);g.fill();g.beginPath();g.ellipse(x+W*.028,y-H*.002,W*.01,H*.008,0,Math.PI,0);g.fill()}
  k.croc(W*(.08+st*.004)+cam(.6),H*.7,W*.16,t,1);
  g.fillStyle='#130d0c';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.25,H*.85,W*.5,H*.87,W*.68,H*.9);g.bezierCurveTo(W*.82,H*.92,W*.93,H*.89,W,H*.88);g.lineTo(W,H);g.fill();
  k.motes(t,st,30,'255,220,160',53,.3,.8)},
primoPiano(k,t,st,cam){const{W,H}=k;k.fern(W*.03+cam(1),H*1.01,H*.2,.2,t,'#0b0707');k.palm(W*1.0+cam(1),H*1.04,H*.45,.4,t,'#0b0707',-.25)}
}})();
window.PORTALE.prec='08_ngc3628';window.PORTALE.succ='10_m104';
