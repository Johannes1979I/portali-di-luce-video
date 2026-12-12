/* Portale 11 · M51 Vortice → Oligocene (≈ 28 milioni di anni fa): la Provenza si spacca, Sardegna e Corsica stanno per partire */
window.PORTALE={
n:'11',nome:'M51 Vortice',costellazione:'Costellazione dei Cani da Caccia',distanza:'≈ 28 milioni di anni luce',scatto:'27 febbraio 2025',scattoAnno:2025,
clip:{file:'../asset/11/scena.mp4',audio:'../asset/11/ambiente.m4a',x:.4},
asset:'../asset/11/',fuoco:[.5,.496],zoom:2.6,
sottotitolo:'Dalla Galassia Vortice alla Provenza, dove la terra si spacca e Sardegna e Corsica si preparano a partire.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Galassia Vortice, con la piccola galassia che le sta passando accanto.'],
anniFa:28e6,arrivo:'Oligocene: la luce di M51 parte',etichettaArrivo:'La luce di M51 parte',
dove:{tipo:'mappa',box:[0.5,38.2,13.5,46.6],punto:[5.45,43.53],etichetta:'qui, oggi, Aix-en-Provence',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora Sardegna e Corsica erano attaccate alla Provenza.',nomi:[['Corsica',10.5,42.3,'#f4f1ea'],['Sardegna',10.9,40.0,'#f4f1ea'],['Mediterraneo',5.2,40.6,'#bfe3ff']]},
capScena:'Oligocene',epoca:'28 milioni di anni fa · Oligocene',
didascalie:['Sardegna e Corsica sono ancora attaccate alla Francia, proprio qui, in Provenza.','Ma la crosta si sta spaccando: nascono lunghe valli con laghi, palme, pesci e insetti.','Da questa crepa nascerà un mare. Sardegna e Corsica si staccheranno e ruoteranno fino al loro posto di oggi.'],
frase:['«Quindi la Sardegna era attaccata qui?»','«Proprio qui. Anche le isole, a volte, partono per un viaggio.»'],pagina:'153',capitolo:'Capitolo VII',
personaggi:{x:.36,u:.5,forma:.2,rimTop:'rgba(255,210,170,.9)',rimLow:'rgba(255,225,170,.85)'},
suono:{scena:[65.41,98,130.8,174.6,196],vento:.05,rombo:.08,rumoreScena:['bandpass',3000,2600,4,.012,3,3]},
scienza:['Circa 30 milioni di anni fa la crosta tra Provenza e Sardegna-Corsica comincia ad allungarsi e a spaccarsi.','Nei laghi di queste valli, ad Aix-en-Provence, si sono conservati insetti, pesci e foglie di palma dell’Oligocene.','Tra circa 21 e 16 milioni di anni fa Sardegna e Corsica si staccano e ruotano in senso antiorario: si apre il mare tra Francia e Sardegna.'],
verifiche:['M51 è a circa 23–31 milioni di anni luce secondo le misure: 28 è il valore centrale.','Il piano editoriale dice che il blocco «comincia a ruotare» a 28 milioni di anni fa: in realtà a quell’epoca c’è la spaccatura, la rotazione vera viene più tardi (≈ 21–16 milioni di anni fa). Il video dice così.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const farL=x=>.55-.04*Math.sin(x*5+1)-.012*Math.sin(x*21);
function scarp(k,x0,x1,top,base,col,face,dir,cam){const{g,W,H}=k;g.save();g.translate(cam,0);g.fillStyle=col;g.beginPath();g.moveTo(x0*W,H);g.lineTo(x0*W,top*H);
  for(let i=0;i<=8;i++){const u=i/8;g.lineTo((x0+(x1-x0)*u*.8)*W,(top-.01*Math.sin(i*2.3))*H)}g.lineTo(x1*W,base*H);g.lineTo(x1*W,H);g.closePath();g.fill();
  g.fillStyle=face;g.beginPath();const fx=(x0+(x1-x0)*.8)*W;g.moveTo(fx,top*H);for(let i=0;i<=6;i++){const u=i/6;g.lineTo(fx+(x1*W-fx)*u+Math.sin(i*3.1)*W*.004,(top+(base-top)*u)*H)}g.lineTo(fx+(x1*W-fx)*.4,base*H);g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;for(let i=1;i<4;i++){g.beginPath();g.moveTo(fx+(x1*W-fx)*i/5,(top+.005)*H);g.lineTo(fx+(x1*W-fx)*(i/5+.15),base*H);g.stroke()}g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#3d5a8a'],[.5,'#9fb0c8'],[.8,'#f3d0b0'],[1,'#ffe2c0']],.6);
  const sx=W*.55+cam(.12),sy=H*.45;k.sun(sx,sy,H*.03,'255,246,225','255,200,150',.9);k.cloudBand(.22,.05,'rgba(255,240,230,.3)',cam(.12),st,27,10);
  k.ridge(farL,'#8d8aa6',cam(.2));
  k.water(.58,.8,'#f0d2b6','#4a6a78',st,'255,240,220',30,.3);k.reflection(sx,H*.58,W*.05,W*.03,'255,235,210',.6);
  scarp(k,-.05,.32,.47,.6,'#3c3542','#5a4c54',1,cam(.35));
  g.save();g.scale(-1,1);g.translate(-W,0);scarp(k,-.05,.3,.5,.6,'#433b49','#5f5059',1,-cam(.35));g.restore();
  for(let i=0;i<6;i++){const x=(.04+i*.045)*W+cam(.35);k.palm(x,H*.47+Math.sin(i*2.3)*H*.01,H*(.08+.02*(i%3)),i*.5,t,'#4a4450',.12)}
  for(let i=0;i<5;i++){const x=(.75+i*.05)*W+cam(.35);k.palm(x,H*.5+Math.sin(i*1.7)*H*.008,H*(.07+.02*(i%2)),i*.9,t,'#4f4856',-.12)}
  k.fishes(t,W*.3,H*.66,W*.75,H*.78,10,'rgba(230,245,255,.35)',91,.8);
  for(let i=0;i<5;i++){const x=W*(.42+i*.05+Math.sin(st*.05+i)*.01)+cam(.5);k.wader(x,H*(.72+.008*(i%2)),H*(.07+.01*(i%3)),t,'#3a3036',i,i%2?1:-1)}
  g.fillStyle='#2a2228';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.8);g.bezierCurveTo(W*.2,H*.78,W*.35,H*.8,W*.5,H*.84);g.bezierCurveTo(W*.7,H*.86,W*.85,H*.82,W,H*.8);g.lineTo(W,H);g.fill();
  for(let i=0;i<10;i++)k.horsetail((.55+i*.045)*W+cam(.7),H*(.83+.01*Math.sin(i)),H*(.08+.02*(i%3)),i*.3,t,'#2a2228');
  g.fillStyle='#17121a';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.9);g.bezierCurveTo(W*.25,H*.87,W*.5,H*.88,W*.68,H*.91);g.bezierCurveTo(W*.82,H*.93,W*.93,H*.9,W,H*.9);g.lineTo(W,H);g.fill();
  k.motes(t,st,40,'255,240,200',71,.7,.7)},
primoPiano(k,t,st,cam){const{W,H}=k;k.palm(W*.02+cam(1),H*1.05,H*.5,.3,t,'#0e0b10',.2);k.fern(W*.95+cam(1),H*1.01,H*.22,.6,t,'#0e0b10')}
}})();
window.PORTALE.prec='10_m104';window.PORTALE.succ='12_m106';
