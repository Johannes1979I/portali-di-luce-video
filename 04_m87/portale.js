/* Portale 04 · M87 e l'Ammasso della Vergine → Eocene (≈ 53 milioni di anni fa): il mare tropicale del Veneto */
window.PORTALE={
n:'04',nome:'M87 e Ammasso della Vergine',costellazione:'Costellazione della Vergine',distanza:'≈ 53 milioni di anni luce',scatto:'8 aprile 2026',scattoAnno:2026,
clip:{file:'../asset/04/scena.mp4',audio:'../asset/04/ambiente.m4a',x:.4},
asset:'../asset/04/',fuoco:[.495,.504],zoom:3,
sottotitolo:'Dalla foto al mare tropicale che copriva il Veneto, dove nasceranno i pesci fossili di Bolca.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la luce di M87: al suo centro c’è il buco nero fotografato per la prima volta nel 2019.'],
anniFa:53.5e6,arrivo:'Eocene: la luce di M87 parte',etichettaArrivo:'La luce di M87 parte',
dove:{tipo:'mappa',box:[6,40.5,18.5,47.8],punto:[11.2,45.6],etichetta:'qui, oggi, Bolca (Verona)',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora qui c’era il mare.',nomi:[['Adriatico',15.4,43.3,'#bfe3ff']]},
capScena:'Eocene',epoca:'53 milioni di anni fa · Eocene',
didascalie:['Il Veneto è sott’acqua: un mare tropicale, caldo e poco profondo, pieno di barriere coralline.','Ci nuotano pesci molto simili a quelli dei mari tropicali di oggi, e piccoli squali.','Fra qualche milione di anni, nel fango di una laguna qui vicino, si formeranno i pesci fossili perfetti di Bolca.'],
frase:['«Il nonno puliva un vetro già pulito.»','«Ci sono cose che si puliscono per non farle sparire.»'],pagina:'124',capitolo:'Capitolo VI',
personaggi:{x:.3,u:.46,y:1.03,forma:.07},
suono:{scena:[69.3,103.8,138.6,174.6,207.7],vento:.03,rombo:0,rumoreScena:['bandpass',700,500,.4,.06,3,3]},
scienza:['La Pesciara di Bolca (Verona) è uno dei giacimenti di pesci fossili più famosi del mondo.','Molti fossili di Bolca sono esposti al Museo di Storia Naturale di Verona.','Nella foto si vede il getto di M87: materia spinta via dal buco nero quasi alla velocità della luce.'],
verifiche:['M87 è a circa 53,5 milioni di anni luce (16,4 megaparsec).','I fossili della Pesciara hanno circa 49,5 milioni di anni: 4 milioni di anni dopo la partenza della luce. Per questo il video dice che si formeranno «fra qualche milione di anni».'],
daDecidere:['Tenere Bolca (≈ 49,5 milioni di anni) per questa luce di 53 milioni, come «la laguna che nascerà»?','La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const WL=.5;
function coral(k,x,y,s,col,sd){const{g}=k;k.seed(sd);g.fillStyle=col;for(let i=0;i<7;i++){const a=-Math.PI*(.15+.7*k.rnd()),l=s*(.4+.6*k.rnd());g.save();g.translate(x,y);g.rotate(a+Math.PI/2);g.beginPath();g.ellipse(0,-l/2,s*.08,l/2,0,0,7);g.fill();g.beginPath();g.arc(0,-l,s*.12,0,7);g.fill();g.restore()}g.beginPath();g.ellipse(x,y,s*.5,s*.2,0,Math.PI,0);g.fill()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#28356b'],[.5,'#b0688a'],[.85,'#ffb27a'],[1,'#ffd49a']],WL+.02);
  const sx=W*.7+cam(.15),sy=H*(WL-.03);k.sun(sx,sy,H*.03,'255,240,205','255,160,100',1);k.cloudBand(.22,.05,'rgba(255,180,160,.22)',cam(.15),st,4,9);
  const sea=g.createLinearGradient(0,H*WL,0,H);sea.addColorStop(0,'#3f9fb0');sea.addColorStop(.35,'#1c6f8d');sea.addColorStop(1,'#0b2f4a');g.fillStyle=sea;g.fillRect(0,H*WL,W,H*(1-WL));
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const x=((i*.13+st*.004)%1)*W;const gr=g.createLinearGradient(x,H*WL,x+W*.08,H);gr.addColorStop(0,'rgba(180,240,255,.12)');gr.addColorStop(1,'rgba(180,240,255,0)');g.fillStyle=gr;g.beginPath();g.moveTo(x,H*WL);g.lineTo(x+W*.03,H*WL);g.lineTo(x+W*.12,H);g.lineTo(x+W*.06,H);g.fill()}g.restore();
  for(let i=0;i<9;i++)coral(k,(.42+i*.07)*W+cam(.7),H*(.93+.02*Math.sin(i*3)),H*(.08+.03*(i%3)),['#d46a7a','#e59a5c','#b05a8c','#4f9c8f'][i%4],i+3);
  k.fishes(t,W*.38,H*.6,W,H*.86,26,'rgba(255,214,120,.85)',51,1.1);k.fishes(t*.8,W*.35,H*.64,W,H*.9,14,'rgba(120,210,255,.8)',61,1.6);
  {const q=((st*.035)%1.4)-.2,x=W*(1.1-q),y=H*.74,s=H*.05;g.save();g.fillStyle='rgba(30,60,80,.75)';g.translate(x,y);g.beginPath();g.ellipse(0,0,s*1.6,s*.35,0,0,7);g.fill();g.beginPath();g.moveTo(-s*.2,-s*.25);g.lineTo(s*.2,-s*.75);g.lineTo(s*.5,-s*.2);g.fill();g.beginPath();g.moveTo(s*1.4,0);g.lineTo(s*2.1,-s*.6+Math.sin(t*5)*s*.15);g.lineTo(s*1.9,s*.1);g.lineTo(s*2.1,s*.5);g.fill();g.restore()}
  g.strokeStyle='rgba(255,240,220,.55)';g.lineWidth=2;g.beginPath();for(let x=0;x<=W;x+=10)g.lineTo(x,H*WL+Math.sin(x*.02+t*1.5)*2);g.stroke();
  g.fillStyle='#2a1e2e';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.47);g.bezierCurveTo(W*.1,H*.45,W*.24,H*.47,W*.36,H*.53);g.bezierCurveTo(W*.42,H*.62,W*.45,H*.8,W*.48,H);g.fill();
  for(const[x,h,s]of[[.04,.24,.2],[.09,.3,.6],[.16,.22,.4],[.23,.27,.9]])k.palm(x*W+cam(.2),H*(.47+x*.12),h*H,s,t,'#2a1e2e',.1);
  k.motes(t,st,30,'255,220,170',29,.3,.8)},
primoPiano(k,t,st,cam){const{W,H}=k;k.fern(W*.02+cam(1),H*1.01,H*.2,.1,t,'#140e16')}
}})();
window.PORTALE.prec='03_m100';window.PORTALE.succ='05_m61';
