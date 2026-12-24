/* Portale 18 · NGC 2403 → Miocene (≈ 8 milioni di anni fa): l'Oreopithecus, la scimmia dell'isola tosco-sarda */
window.PORTALE={
n:'18',nome:'NGC 2403',costellazione:'Costellazione della Giraffa',distanza:'≈ 8 milioni di anni luce',scatto:'3 marzo 2025',scattoAnno:2025,
clip:{file:'../asset/18/scena.mp4',audio:'../asset/18/ambiente.m4a',x:.42},
asset:'../asset/18/',fuoco:[.5,.496],zoom:2.6,
sottotitolo:'Dalla foto alla Toscana quando era un’isola: paludi, foreste e la «scimmia di Monte Bamboli».',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta NGC 2403: la sua luce viaggia da 8 milioni di anni.'],
anniFa:8e6,arrivo:'Miocene: la luce di NGC 2403 parte',etichettaArrivo:'La luce di NGC 2403 parte',
dove:{tipo:'mappa',box:[6.8,38.2,14.6,45.2],punto:[10.95,43.03],etichetta:'qui, oggi, Monte Bamboli (Grosseto)',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora Toscana e Sardegna erano un arcipelago di isole.',nomi:[['Tirreno',11.4,40.6,'#bfe3ff'],['Sardegna',9.0,40.1,'#3b2a1a'],['Toscana',11.3,43.5,'#3b2a1a']]},
capScena:'Miocene',epoca:'8 milioni di anni fa · Miocene',
didascalie:['Toscana e Sardegna sono un arcipelago di isole, con paludi e foreste.','Qui vive l’Oreopithecus, la «scimmia di Monte Bamboli». Sulle isole non ci sono grandi predatori.','Il suo scheletro più famoso è stato trovato nel 1958, in una miniera di lignite della Maremma.'],
frase:['«Una scimmia toscana!»','«Toscana prima della Toscana. E tutta per lei.»'],pagina:'202',capitolo:'Capitolo VIII',
personaggi:{x:.3,u:.5,forma:.4,rimTop:'rgba(210,240,200,.85)',rimLow:'rgba(255,225,160,.9)'},
suono:{scena:[65.41,98,130.8,164.8,196],vento:.03,rombo:0,rumoreScena:['bandpass',2800,2500,3,.02,3,3]},
scienza:['L’Oreopithecus bambolii prende il nome da Monte Bamboli, vicino a Massa Marittima, dove fu trovato nell’Ottocento.','Lo scheletro quasi completo fu scoperto il 2 agosto 1958 da Johannes Hürzeler nella miniera di lignite di Baccinello (Grosseto).','La lignite è un carbone giovane: si forma dai resti delle foreste di palude come quella del video.'],
verifiche:['NGC 2403 è a circa 8–10 milioni di anni luce.','L’Oreopithecus vive circa 8,3–6,7 milioni di anni fa: dentro la finestra.','Alcuni studiosi pensano che camminasse spesso in piedi, altri no: il video non lo dice.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const bank=x=>.7-.01*Math.sin(x*8+1);
function cypress(k,x,y,h,s,t,col){const{g}=k;g.save();g.fillStyle=col;g.beginPath();g.moveTo(x-h*.06,y);g.quadraticCurveTo(x-h*.025,y-h*.08,x-h*.012,y-h*.2);g.lineTo(x-h*.008,y-h);g.lineTo(x+h*.008,y-h);g.lineTo(x+h*.012,y-h*.2);g.quadraticCurveTo(x+h*.025,y-h*.08,x+h*.06,y);g.fill();
  k.seed(Math.floor(s*1e5)+3);for(let i=0;i<14;i++){const yy=y-h*(.32+i*.047+.02*k.rnd()),w=h*(.15-.008*i)*(.5+.7*k.rnd()),sw=Math.sin(t*.5+s*5+i)*h*.005,dx=(k.rnd()-.5)*h*.08;g.beginPath();g.ellipse(x+sw+dx,yy,w,h*(.035+.03*k.rnd()),(k.rnd()-.5)*.3,0,k.TAU);g.fill()}g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#5a7f86'],[.5,'#a9bfb2'],[.85,'#e9dcb0'],[1,'#f6ebc8']],.66);
  const sx=W*.7+cam(.12),sy=H*.34;k.sun(sx,sy,H*.03,'255,252,230','255,230,170',.8);
  for(let i=0;i<9;i++)cypress(k,(i*.12+.03)*W+cam(.2),H*.62,H*(.22+.05*(i%3)),i*.3,t,'rgba(120,150,135,.7)');
  g.save();g.globalAlpha=.55;k.cloudBand(.58,.04,'rgba(240,248,235,.8)',cam(.25),st,51,12);g.restore();
  k.water(.62,.86,'#e2dfc0','#304a40',st,'255,250,220',30,.28);k.reflection(sx,H*.62,W*.04,W*.06,'255,245,210',.4);
  for(const[x,h,s]of[[.04,.5,.2],[.14,.42,.6],[.8,.46,.4],[.9,.54,.8],[.97,.44,.1]])cypress(k,x*W+cam(.5),bank(x)*H,h*H,s,t,'#22332a');
  for(let i=0;i<9;i++){const x=.32+i*.05;g.fillStyle='#22332a';g.beginPath();g.moveTo(x*W+cam(.55),H*.78);g.lineTo(x*W+cam(.55)+H*.006,H*(.74-.01*(i%3)));g.lineTo(x*W+cam(.55)+H*.012,H*.78);g.fill()}
  g.fillStyle='#22332a';g.save();g.translate(W*.6+cam(.6),H*.76);g.rotate(-.04);g.fillRect(-W*.12,-H*.012,W*.24,H*.024);g.restore();
  const q=k.sm(36,44,t),ox=W*(.53+.06*q)+cam(.6);k.ape(ox,H*.745,H*.2,t,{eretto:.85,braccia:.15+.5*k.sm(45,47,t)*(1-k.sm(51,53,t)),passo:q*9,dir:1,col:'#18231c',rim:'rgba(255,240,190,.85)',lunghe:1.05});
  for(let i=0;i<3;i++)k.wader(W*(.7+i*.05)+cam(.6),H*(.8+.01*i),H*.09,t,'#22332a',i*2,-1);
  g.fillStyle='#101812';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.25,H*.86,W*.5,H*.87,W*.68,H*.9);g.bezierCurveTo(W*.82,H*.92,W*.93,H*.89,W,H*.88);g.lineTo(W,H);g.fill();
  k.motes(t,st,45,'230,255,200',151,.3,.8)},
primoPiano(k,t,st,cam){const{W,H}=k;k.fern(W*.03+cam(1),H*1.01,H*.22,.2,t,'#080d09');k.horsetail(W*.95+cam(1),H*1.02,H*.36,.6,t,'#080d09')}
}})();
window.PORTALE.prec='17_ic342';window.PORTALE.succ='19_m33';
