/* Portale 62 · NGC 7023 Nebulosa Iris → 28 aprile 726: la laguna veneta e il primo doge */
window.PORTALE={
n:'62',nome:'NGC 7023 Nebulosa Iris',costellazione:'Costellazione di Cefeo',distanza:'≈ 1.300 anni luce',scatto:'26 aprile 2026',scattoAnno:2026,
clip:{file:'../asset/62/scena.mp4',audio:'../asset/62/ambiente.m4a',x:[.45,.7]},
asset:'../asset/62/',fuoco:[.505,.526],zoom:2,
sottotitolo:'Dalla nebulosa Iris alla laguna di Venezia, dove la gente delle isole sceglie il suo primo capo.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta l’Iris: una nube di polvere azzurra che riflette la luce di una stella vicina, come un fiore che si apre.'],
anniFa:1300,dataArrivo:'28 aprile 726',arrivo:'La laguna e il primo doge',etichettaArrivo:'La luce dell’Iris parte',
dove:{tipo:'mappa',box:[11.6,44.9,13.2,45.9],punto:[12.62,45.53],etichetta:'qui: Eraclea, nella laguna',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora la laguna era più grande.',nomi:[['Adriatico',12.9,45.2,'#bfe3ff'],['Venezia',12.33,45.44,'#3b2a1a'],['Piave',12.5,45.75,'#bfe3ff']]},
capScena:'La laguna',epoca:'726 · laguna di Venezia',
didascalie:['Sulle isole della laguna vivono pescatori, barcaioli e salinari, scappati dalle città della terraferma. Dipendono ancora da Bisanzio.','Quando a Costantinopoli l’imperatore comincia a distruggere le immagini sacre, le genti della laguna si ribellano e scelgono un capo loro.','Lo chiamano «dux», doge: si chiama Orso. Il doge di Venezia durerà più di mille anni, fino al 12 maggio 1797.'],
frase:['Una ragazza con un secchio di sale gridava più forte di tutti.','«Tutto quello che diventerà Venezia comincia qui. Da qualche barca ed un po’ di sale.»'],pagina:'499',capitolo:'Portale 62',
personaggi:{x:.15,u:.45,forma:.76,rimTop:'rgba(255,205,160,.95)',rimLow:'rgba(255,215,170,.9)'},
suono:{vento:.05,rombo:0,rumoreScena:['bandpass',900,700,1,.02,3,3]},
scienza:['La Nebulosa Iris (NGC 7023) è una nebulosa a riflessione: la polvere non brilla da sola, ma riflette la luce azzurra di una stella giovane.','Nel 726 l’imperatore Leone III comincia la lotta contro le immagini sacre, l’«iconoclastia», che durerà più di un secolo.','Orso Ipato è il primo doge che gran parte degli storici considera reale: sedeva a Eraclea, prima che la capitale passasse a Malamocco e poi a Rialto.'],
verifiche:['NGC 7023 è a circa 1.300 anni luce: la luce parte nel 726.','Le cronache veneziane mettono prima un doge più antico, Paoluccio Anafesto (697), ma gli storici lo considerano leggendario. L’elezione di Orso è del 726 o 727.'],
daDecidere:[]
};
window.SCENA=(()=>{
function barca(k,x,y,s,t,col,ppl){const{g}=k;const b=Math.sin(t*1.3+x*.02)*s*.02;g.fillStyle=col;g.beginPath();g.moveTo(x-s*.5,y-s*.04+b);g.quadraticCurveTo(x,y+s*.05+b,x+s*.55,y-s*.08+b);g.lineTo(x+s*.5,y-s*.1+b);g.lineTo(x-s*.48,y-s*.08+b);g.fill();
  for(let i=0;i<ppl;i++){const r=k.umano(x-s*.25+i*s*.2,y-s*.08+b,s*.42,t,{dir:1,china:.1,a1:[i==0?2.7:.4,.2],a2:[i==ppl-1?1.2:.5,.3],veste:.8,capelli:.8,col:'#1a1614',rim:'rgba(255,210,160,.85)'});if(i==ppl-1){g.strokeStyle='#3a2a1a';g.lineWidth=2;g.beginPath();g.moveTo(r.mano2[0],r.mano2[1]);g.lineTo(r.mano2[0]+s*.25,y+s*.06+b);g.stroke()}}}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const d=k.sm(2,16,st);
  k.sky([[0,'#4e74b0'],[.5,'#b8a8b8'],[.82,'#f4b48a'],[1,'#ffd4a0']],.6);g.save();g.globalAlpha=d*.7;k.sky([[0,'#1a1e48'],[.55,'#6a4a6a'],[1,'#e08a5a']],.6);g.restore();
  g.save();g.globalAlpha=k.sm(10,16,st);k.stars(t,200,.45,cam(.05),620,1);g.restore();
  k.sun(W*.78+cam(.08),H*(.48+.08*k.sm(0,14,st)),H*.035,'255,236,200','255,160,90',1-k.sm(10,14,st));
  /* le Alpi lontane */
  k.ridge(x=>.46-.04*Math.max(0,Math.sin(x*6+1))-.02*Math.sin(x*13),'rgba(150,140,170,.6)',cam(.04),3);
  k.water(.5,.92,'#8a9ab8','#2a3a5a',st,'255,200,150',34,.5);
  /* le isole: case di legno su pali, canneti, la chiesa */
  for(let i=0;i<4;i++){const x=W*(.12+i*.2)+cam(.15),y=H*(.55+.01*i);g.fillStyle='#5a6a4a';g.beginPath();g.ellipse(x,y,W*.07,H*.012,0,0,k.TAU);g.fill();for(let j=0;j<3;j++){g.fillStyle='#4a3828';g.fillRect(x-W*.04+j*W*.03,y-H*.04,W*.022,H*.035);g.beginPath();g.moveTo(x-W*.043+j*W*.03,y-H*.04);g.lineTo(x-W*.029+j*W*.03,y-H*.06);g.lineTo(x-W*.015+j*W*.03,y-H*.04);g.fill()}}
  g.fillStyle='#6a5a4a';g.fillRect(W*.56+cam(.15),H*.47,W*.06,H*.08);g.fillRect(W*.6+cam(.15),H*.42,W*.015,H*.13);
  /* le saline a specchio */
  for(let i=0;i<5;i++){g.fillStyle='rgba(240,230,220,.35)';g.fillRect(W*(.05+i*.08)+cam(.2),H*.62,W*.07,H*.015)}
  /* le barche che convergono verso la chiesa per l'assemblea */
  const q=k.ease(k.sm(0,14,st));for(let i=0;i<5;i++){const x=W*(.95-.25*q-.16*i+.08*(i%2))+cam(.35),y=H*(.68+.05*(i%3));barca(k,x,y,H*(.22+.04*(i%3)),t+i,'#2a1e16',1+(i%3))}
  /* gli acclamanti sul pontile: alzano le braccia per il doge */
  const acc=k.sm(12,13.5,st);for(let i=0;i<5;i++){k.umano(W*(.5+i*.05)+cam(.4),H*.6,H*.06,t,{dir:-1,a1:[.3+2.4*acc*(i%2?1:.7),.1],a2:[.3+2.2*acc,.1],veste:.8,col:'#1a1614',rim:'rgba(255,200,150,.7)'})}
  g.fillStyle='#14161e';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.25;k.motes(t,st,40,'255,230,200',621,.4,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.08,t,'#10140c',40,3)}
}})();
window.PORTALE.prec='61_orione';window.PORTALE.succ='63_fantasma';
