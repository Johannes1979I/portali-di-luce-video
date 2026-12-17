/* Portale 06 · NGC 3718 → Eocene (≈ 52 milioni di anni fa): Pakicetus, l'antenato delle balene che camminava */
window.PORTALE={
n:'06',nome:'NGC 3718',costellazione:'Costellazione dell’Orsa Maggiore',distanza:'≈ 52 milioni di anni luce (stima incerta)',scatto:'8 gennaio 2024',scattoAnno:2024,
clip:{file:'../asset/06/scena.mp4',audio:'../asset/06/ambiente.m4a',x:.4},
asset:'../asset/06/',fuoco:[.505,.496],zoom:3.2,
sottotitolo:'Dalla foto alla riva della Tetide, dove l’antenato delle balene cammina ancora sulle zampe.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la luce di NGC 3718: è in viaggio da 52 milioni di anni.'],
anniFa:52e6,arrivo:'Eocene: la luce di NGC 3718 parte',etichettaArrivo:'La luce di NGC 3718 parte',
dove:{tipo:'mappa',box:[52,12,92,42],punto:[71.6,33.6],etichetta:'qui, oggi, il Pakistan',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora l’India era ancora separata dall’Asia da un braccio di mare.',nomi:[['India',78,22,'#3b2a1a'],['Asia',80,38,'#3b2a1a'],['Mar Arabico',63,17,'#bfe3ff']]},
capScena:'Eocene',epoca:'52 milioni di anni fa · Eocene',
didascalie:['L’India viaggia verso nord come un’enorme zattera: sta per scontrarsi con l’Asia.','Sulla riva caccia il Pakicetus, grande come un lupo: è un antenato delle balene.','Le ossa delle sue orecchie sono già quelle di una balena. I suoi discendenti, un giorno, lasceranno la terra.'],
frase:['«Lo sa che cosa diventerà?»','«No. Ma l’acqua lo chiama. E lui, adesso, ha cominciato a rispondere.»'],pagina:'127',capitolo:'Capitolo VI',
personaggi:{x:.38,u:.5,forma:.08},
suono:{scena:[65.41,98,130.8,174.6,196],vento:.05,rombo:0,rumoreScena:['lowpass',500,450,.5,.08,3,3]},
scienza:['Il Pakicetus visse circa 50 milioni di anni fa in quello che oggi è il Pakistan.','Si riconosce come antenato delle balene dalla forma dell’orecchio interno e del cranio.','L’India comincia a urtare l’Asia circa 50 milioni di anni fa: da quello scontro nascerà l’Himalaya.'],
verifiche:['NGC 3718 è a circa 52 milioni di anni luce: con un’incertezza del 5% la finestra arriva a ≈ 49 milioni di anni, l’età del Pakicetus.'],
daDecidere:['La battuta finale viene dal capitolo VI del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const hills=x=>.58-.03*Math.sin(x*6+2)-.02*Math.sin(x*15);
const shore=x=>.72+.03*Math.sin(x*4+1);
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#2d4f7a'],[.5,'#8fa7b8'],[.8,'#f3cf9b'],[1,'#ffe6b5']],.62);
  const sx=W*.25+cam(.12),sy=H*.5;k.sun(sx,sy,H*.035,'255,246,220','255,200,130',.9);k.cloudBand(.3,.05,'rgba(255,240,220,.25)',cam(.12),st,12,10);
  k.ridge(hills,'#8e8a9c',cam(.25));k.ridge(x=>hills(x)+.025,'#6f6a7e',cam(.3));
  k.water(.6,.85,'#f1d7a8','#3a6075',st,'255,245,220',30,.3);k.reflection(sx,H*.6,W*.06,W*.04,'255,240,200',.6);
  g.fillStyle='#3d3442';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=8)g.lineTo(x,shore((x-cam(.6))/W)*H);g.lineTo(W,H);g.fill();
  g.strokeStyle='rgba(255,250,235,.6)';g.lineWidth=2;g.beginPath();for(let x=0;x<=W;x+=8)g.lineTo(x,shore((x-cam(.6))/W)*H-2+Math.sin(x*.03+t*2)*2);g.stroke();
  const pk={h:.33,rx:.42,ry:.15,collo:[.16,-.2],testa:[.34,.09,.08],coda:[.65,.15,.05],zl:.05,orecchie:true};
  const x1=.6+st*.003;k.beast(x1*W+cam(.6),shore(x1)*H+4,W*.13,st*2.6,pk,'#1e1824','rgba(255,215,160,.8)');
  const x2=.84-st*.0018;k.beast(x2*W+cam(.6),shore(x2)*H+2,W*.09,st*2.3+1,pk,'#241d2a','rgba(255,215,160,.6)',-1);
  for(let i=0;i<3;i++){const q=((st*.025+i*.33)%1.3)-.15;k.flyer(W*(q+.1),H*(.22+.05*i),H*.02,t*1.3+i,'#5a5468',5)}
  g.fillStyle='#17121b';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.25,H*.86,W*.5,H*.87,W*.65,H*.9);g.bezierCurveTo(W*.8,H*.92,W*.92,H*.9,W,H*.89);g.lineTo(W,H);g.fill()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.2,H*1.0,H*.07,t,'#0f0b12',30,3);k.grass(W*.82,W,H*1.0,H*.08,t,'#0f0b12',30,5)}
}})();
window.PORTALE.prec='05_m61';window.PORTALE.succ='07_ngc4565';
