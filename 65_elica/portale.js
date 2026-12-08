/* Portale 65 · NGC 7293 Nebulosa Elica → autunno 1373: Boccaccio legge Dante in pubblico a Firenze */
window.PORTALE={
n:'65',nome:'NGC 7293 Nebulosa Elica',costellazione:'Costellazione dell’Aquario',distanza:'≈ 651 anni luce (stima incerta)',scatto:'8 novembre 2024',scattoAnno:2024,
asset:'../asset/65/',fuoco:[.505,.409],zoom:1.8,
sottotitolo:'Dalla nebulosa Elica a una chiesa di Firenze, dove la gente si siede ad ascoltare Dante.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta l’Elica: il gas soffiato via da una stella morente. È così grande e rotonda che la chiamano «l’occhio di Dio».'],
anniFa:651,dataArrivo:'novembre 1373',arrivo:'Boccaccio legge Dante',etichettaArrivo:'La luce dell’Elica parte',
dove:{tipo:'mappa',box:[10.4,43.2,12.2,44.3],punto:[11.257,43.771],etichetta:'qui: Firenze, Santo Stefano di Badia',titolo:'Dove siamo',nota:'Sono i confini di oggi.',nomi:[['Arno',10.9,43.72,'#bfe3ff'],['Certaldo',11.04,43.55,'#3b2a1a'],['Toscana',11.6,43.4,'#3b2a1a']]},
capScena:'Boccaccio legge Dante',epoca:'autunno 1373 · Firenze',
didascalie:['Firenze, autunno 1373. Il Comune paga Giovanni Boccaccio per spiegare in pubblico la Commedia di Dante, morto da cinquant’anni.','Nella chiesa di Santo Stefano di Badia arriva gente di ogni tipo: mercanti, artigiani, ragazzi. Ascoltare un libro è una festa.','Boccaccio scrive spesso al suo amico Petrarca, che vive ad Arquà, sui Colli Euganei. Sono i padri della nostra lingua.'],
frase:['«Tutta quella gente per sentire leggere?»','«Allora pochi sapevano leggere. Un libro letto ad alta voce era di tutti.»'],pagina:'…',capitolo:'Portale 65',
personaggi:{x:.15,u:.45,forma:.78,rimTop:'rgba(255,200,140,.95)',rimLow:'rgba(255,210,160,.9)'},
suono:{vento:0,rombo:0,rumoreScena:['bandpass',800,700,.8,.02,3,3]},
scienza:['La Nebulosa Elica (NGC 7293) è una delle nebulose planetarie più vicine a noi, a circa 650 anni luce. Il suo anello è largo quasi tre anni luce.','Le «letture» di Boccaccio cominciarono il 23 ottobre 1373 e si interruppero all’inizio del 1374, al canto XVII dell’Inferno, perché si ammalò. Ne restano le sue Esposizioni.','Petrarca morì ad Arquà il 19 luglio 1374; Boccaccio a Certaldo il 21 dicembre 1375.'],
verifiche:['Regola delle distanze incerte: le stime per l’Elica sono intorno a 650 anni luce (circa 640–670). Con 651 anni luce la luce parte nel novembre del 1373, durante le letture di Boccaccio: nel video è indicato come «stima incerta». Il piano diceva novembre 1374, quando le letture erano già finite.','Le parole che salgono nell’aria sono il primo verso dell’Inferno di Dante (testo di pubblico dominio).'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const VERSO='Nel mezzo del cammin di nostra vita mi ritrovai per una selva oscura';
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  /* l'interno della chiesa: archi, travi, finestre alte con la luce della sera */
  g.fillStyle='#2a2026';g.fillRect(0,0,W,H);
  for(let i=0;i<4;i++){const x=W*(.1+i*.26)+cam(.1);g.fillStyle='rgba(255,190,120,.18)';g.fillRect(x,H*.12,W*.04,H*.14);g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(x,H*.26,x+W*.1,H*.9);gr.addColorStop(0,'rgba(255,190,120,.14)');gr.addColorStop(1,'rgba(255,190,120,0)');g.fillStyle=gr;g.beginPath();g.moveTo(x,H*.26);g.lineTo(x+W*.04,H*.26);g.lineTo(x+W*.2,H*.9);g.lineTo(x+W*.08,H*.9);g.fill();g.restore()}
  g.strokeStyle='#3a2e30';g.lineWidth=H*.02;for(let i=0;i<5;i++){const x=W*(i*.25)+cam(.15);g.beginPath();g.moveTo(x,H);g.lineTo(x,H*.42);g.arc(x+W*.125,H*.42,W*.125,Math.PI,0);g.stroke()}
  for(let i=0;i<7;i++){g.fillStyle='#1e161a';g.fillRect(0,H*(.02+i*.012),W,H*.004)}
  g.fillStyle='#3a2a24';g.fillRect(0,H*.82,W,H*.18);
  /* il pulpito con Boccaccio e il grande libro, alla luce delle candele */
  const PX=W*.7+cam(.35),PY=H*.62,f=.9+.1*Math.sin(t*8);g.save();g.globalCompositeOperation='lighter';k.glow(PX-H*.05,PY-H*.06,H*.28*f,'255,180,100',.45);g.restore();
  g.fillStyle='#4a3020';g.fillRect(PX-H*.1,PY,H*.2,H*.22);g.fillStyle='#5a3a26';g.fillRect(PX-H*.12,PY-H*.01,H*.24,H*.02);
  const br=k.umano(PX+H*.02,PY+H*.01,H*.3,t,{dir:-1,china:.15+.05*Math.sin(st*.7),a1:[1.3,.4],a2:[1.6+.5*Math.max(0,Math.sin(st*.9)),.2],veste:1,capelli:.4,col:'#2a1a20',rim:'rgba(255,200,130,.95)'});
  g.fillStyle='#8a2a2a';g.beginPath();g.ellipse(br.testa[0],br.testa[1]-H*.012,H*.022,H*.012,0,0,k.TAU);g.fill();
  g.fillStyle='#e8dcc0';g.save();g.translate(PX-H*.06,PY-H*.035);g.rotate(-.25);g.fillRect(-H*.05,-H*.012,H*.1,H*.03);g.restore();
  for(const o of[-1,1]){g.fillStyle='#f0e6d0';g.fillRect(PX+o*H*.13-H*.004,PY-H*.05,H*.008,H*.05);g.save();g.globalCompositeOperation='lighter';k.glow(PX+o*H*.13,PY-H*.06,H*.04*f,'255,200,120',.6);g.restore()}
  /* il primo verso che sale nell'aria, parola per parola */
  const words=VERSO.split(' ');words.forEach((w,i)=>{const t0=3+i*.9,ph=k.cl((st-t0)/7,0,1);if(ph<=0||ph>=1)return;const x=PX-H*.06+ph*W*.06+Math.sin(st*.8+i*1.7)*H*.05,y=PY-H*.1-ph*H*.42;k.text(w,x,y,`italic 400 ${H*.032}px Georgia,serif`,'#ffe2a8',Math.sin(ph*Math.PI)*.95,'center')});
  /* la folla seduta e in piedi che ascolta */
  for(let r=0;r<2;r++)for(let i=0;i<8;i++){const x=W*(.28+i*.055+r*.03)+cam(.5+.1*r),y=H*(.9+.06*r),s=H*(.18+.05*r);k.umano(x,y,s,t,{dir:1,seduto:r==0?1:(i%3==0?0:1),china:-.08+.04*Math.sin(t*.6+i),a1:[.6+.2*(i%2),.5],a2:[.8,.5],veste:.95,capelli:.6+.3*(i%2),col:r?'#120c10':'#1e1418',rim:`rgba(255,190,120,${.8-.3*r})`})}
  g.save();g.globalAlpha=.3;g.globalCompositeOperation='lighter';k.motes(t,st,40,'255,210,150',650,.3,.8);g.restore()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='64_testa_strega';window.PORTALE.succ='66_pleiadi';
