/* Portale 12 · M106 → fine dell'Oligocene (≈ 24 milioni di anni fa): il mare entra nella spaccatura, i vulcani della Sardegna */
window.PORTALE={
n:'12',nome:'M106',costellazione:'Costellazione dei Cani da Caccia',distanza:'≈ 24 milioni di anni luce',scatto:'data da verificare',scattoAnno:2025,
clip:{file:'../asset/12/scena.mp4',audio:'../asset/12/ambiente.m4a',x:.5},
asset:'../asset/12/',fuoco:[.49,.496],zoom:2.8,
sottotitolo:'Dalla foto alla Sardegna dei vulcani: il mare entra nella spaccatura e l’isola si prepara a partire.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta M106: la sua luce viaggia da 24 milioni di anni.'],
anniFa:24e6,arrivo:'Oligocene: la luce di M106 parte',etichettaArrivo:'La luce di M106 parte',
dove:{tipo:'mappa',box:[0.5,37.6,14,46.4],punto:[8.7,40.6],etichetta:'qui, oggi, la Sardegna',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora la Sardegna era ancora vicina alla Francia.',nomi:[['Mediterraneo',5.2,40.6,'#bfe3ff'],['Tirreno',12.2,39.6,'#bfe3ff']]},
capScena:'Oligocene',epoca:'24 milioni di anni fa · fine dell’Oligocene',
didascalie:['La spaccatura tra Francia e Sardegna si allarga: il mare comincia a entrare.','Sulla Sardegna fumano i vulcani: le loro rocce si vedono ancora oggi in molte zone dell’isola.','Sta finendo l’Oligocene e sta per cominciare il Miocene: la Sardegna si prepara al suo viaggio.'],
frase:['«Un’isola che viaggia… davvero?!»','«Pochi centimetri all’anno. Ma per milioni di anni.»'],pagina:'155',capitolo:'Capitolo VII',
personaggi:{x:.34,u:.5,forma:.22,rimTop:'rgba(255,150,90,.95)',rimLow:'rgba(255,200,140,.85)'},
suono:{scena:[58.27,87.31,116.5,146.8,174.6],vento:.06,rombo:.14,rumoreScena:['lowpass',300,260,.6,.06,3,3]},
scienza:['Tra circa 32 e 15 milioni di anni fa in Sardegna ci sono molti vulcani: le loro rocce (andesiti e ignimbriti) affiorano ancora in tante zone dell’isola.','Il confine tra Oligocene e Miocene è a 23 milioni di anni fa.','Tra circa 21 e 16 milioni di anni fa Sardegna e Corsica ruotano e si allontanano dalla Francia, aprendo il mare tra loro.'],
verifiche:['M106 è a circa 24 milioni di anni luce (7,6 megaparsec).','Manca la data di scatto della foto: va presa dai metadati.','La spaccatura che si allarga e l’ingresso del mare sono semplificati: il mare vero e proprio si apre con la rotazione, poco dopo questa data.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const far=x=>.58-.16*Math.max(0,1-Math.abs(x-.72)/.13)**1.4-.02*Math.exp(-(((x-.45)/.1)**2))-.006*Math.sin(x*29);
const near=x=>.7-.01*Math.sin(x*8+1);
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#1a1a3a'],[.45,'#4a3560'],[.75,'#c0607a'],[1,'#f09a78']],.6);k.stars(t,140,.35,cam(.08),13,.7);
  const vx=W*.72+cam(.2),vy=H*.42;k.glow(vx,vy,H*.12,'255,120,60',.45+.1*Math.sin(t*2));
  k.plume(vx,vy,st,46,.22,.4,.35,37);
  k.ridge(far,'#3a2a3e',cam(.2));
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,120,50,.8)';g.lineWidth=H*.004;for(const d of[-1,1]){g.beginPath();g.moveTo(vx,vy+H*.005);for(let i=1;i<=8;i++)g.lineTo(vx+d*W*.012*i+Math.sin(i*2+d)*W*.004,vy+H*.018*i);g.stroke()}g.restore();
  k.water(.58,.8,'#d98a7a','#22263e',st,'255,170,130',28,.3);k.reflection(vx,H*.58,W*.03,W*.05,'255,130,70',.45);
  k.ridge(x=>x<.26?near(x):.82,'#241c28',cam(.5),8);
  for(let i=0;i<5;i++){const x=(.02+i*.05)*W+cam(.5);k.palm(x,near(.02+i*.05)*H,H*(.12+.03*(i%3)),i*.6,t,'#241c28',.12)}
  for(let i=0;i<7;i++){const x=W*(.44+i*.06+Math.sin(st*.04+i)*.008)+cam(.55);k.wader(x,H*(.76+.01*(i%3)),H*(.08+.012*(i%3)),t,'#2a2030',i*1.3,i%3?1:-1)}
  g.fillStyle='#150f18';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.25,H*.85,W*.5,H*.87,W*.68,H*.9);g.bezierCurveTo(W*.82,H*.92,W*.93,H*.89,W,H*.88);g.lineTo(W,H);g.fill();
  k.motes(t,st,30,'255,150,90',83,.4,.8)},
primoPiano(k,t,st,cam){const{W,H}=k;k.fern(W*.04+cam(1),H*1.01,H*.2,.3,t,'#0b080d');k.palm(W*.99+cam(1),H*1.05,H*.42,.5,t,'#0b080d',-.2)}
}})();
window.PORTALE.prec='11_m51';window.PORTALE.succ='13_m101';
