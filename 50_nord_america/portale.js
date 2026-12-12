/* Portale 50 · NGC 7000 Nord America → circa 565 a.C.: secondo la tradizione nasce Siddhartha Gautama, a Lumbini */
window.PORTALE={
n:'50',nome:'NGC 7000 Nord America',costellazione:'Costellazione del Cigno',distanza:'≈ 2.590 anni luce',scatto:'5 maggio 2025',scattoAnno:2025,
clip:{file:'../asset/50/scena.mp4',audio:'../asset/50/ambiente.m4a',x:[.3,.6]},
asset:'../asset/50/',fuoco:[.54,.621],zoom:1.9,
sottotitolo:'Dalla nebulosa Nord America a un giardino ai piedi dell’Himalaya, dove secondo la tradizione nasce un principe.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la nebulosa Nord America: una nube di gas acceso che ha davvero la forma del continente.'],
anniFa:2590,arrivo:'Lumbini: la luce della Nord America parte',etichettaArrivo:'La luce della Nord America parte',
dove:{tipo:'mappa',box:[79.6,24,90.2,30.6],punto:[83.28,27.47],etichetta:'qui: Lumbini (Nepal)',titolo:'Dove siamo',nota:'Sono i confini di oggi.',nomi:[['Himalaya',85.6,29.2,'#3b2a1a'],['Gange',84,25.3,'#bfe3ff'],['India',81.4,26,'#3b2a1a']]},
capScena:'Il giardino di Lumbini',epoca:'circa 565 a.C. · Lumbini',
didascalie:['Ai piedi dell’Himalaya, nel giardino di Lumbini, secondo la tradizione nasce un bambino: Siddhartha Gautama.','La tradizione racconta che sua madre, la regina Maya, era in viaggio e si fermò a riposare sotto un albero in fiore.','Da grande lascerà il palazzo per cercare la fine del dolore. Lo chiameranno Buddha: «il risvegliato».'],
frase:['«Un principe che lascia il palazzo?»','«Per cercare una risposta. Un po’ come te, che hai lasciato il telefono per questo libro.»'],pagina:'386',capitolo:'Portale 50',
personaggi:{x:.15,u:.45,forma:.72,rimTop:'rgba(255,215,170,.95)',rimLow:'rgba(255,225,180,.9)'},
suono:{vento:.04,rombo:0,rumoreScena:['bandpass',3600,3200,4,.014,3,3]},
scienza:['Lumbini, oggi in Nepal, è considerato il luogo di nascita di Siddhartha Gautama, il Buddha. È patrimonio dell’UNESCO.','Nel 249 a.C. l’imperatore Ashoka vi fece innalzare una colonna con un’iscrizione che ricorda la nascita del Buddha: è ancora lì.','Gli insegnamenti del Buddha si sono diffusi in tutta l’Asia; oggi il buddhismo è una delle grandi religioni del mondo.'],
verifiche:['NGC 7000 è a circa 2.590 anni luce: la luce parte intorno al 565 a.C.','Le date della vita del Buddha sono incerte: la tradizione più diffusa dà circa 563–483 a.C., molti studiosi oggi preferiscono circa un secolo dopo. Il video dice «secondo la tradizione».','La scena è rispettosa e senza ritratti: la regina e il bambino non sono mostrati.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
function albero(k,x,y,h,t,col,fiori,sd){const{g}=k;g.strokeStyle=col;g.lineWidth=h*.06;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-h*.04,y-h*.5,x+h*.02,y-h*.7);g.stroke();
  k.seed(sd);for(let i=0;i<12;i++){const a=-Math.PI*(.1+.8*k.rnd()),r=h*(.2+.25*k.rnd()),cx=x+Math.cos(a)*r,cy=y-h*.75+Math.sin(a)*r*.6,rr=h*(.12+.08*k.rnd());g.fillStyle=col;g.beginPath();g.arc(cx+Math.sin(t*.8+i)*h*.005,cy,rr,0,k.TAU);g.fill()}
  for(let i=0;i<40;i++){const a=-Math.PI*k.rnd(),r=h*(.1+.45*k.rnd()),cx=x+Math.cos(a)*r,cy=y-h*.75+Math.sin(a)*r*.6;g.fillStyle=fiori;g.beginPath();g.arc(cx,cy,h*.012,0,k.TAU);g.fill()}}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const day=k.sm(0,14,st);
  k.sky([[0,'#2c3c70'],[.5,'#a898b4'],[.82,'#f2b494'],[1,'#ffd4aa']],.6);g.save();g.globalAlpha=day;k.sky([[0,'#6e94c8'],[.5,'#bccad6'],[.85,'#f0e0c8'],[1,'#f6e6cc']],.6);g.restore();
  g.save();g.globalAlpha=1-k.sm(0,7,st);k.stars(t,220,.45,cam(.05),500,1);g.restore();
  k.sun(W*.7+cam(.08),H*(.56-.16*k.ease(k.sm(0,18,st))),H*.035,'255,242,215','255,190,140',.9);
  /* l'Himalaya, lontanissimo, con le cime innevate */
  const tri=v=>1-2*Math.abs(((v%1)+1)%1-.5);const P=x=>.4-.14*tri(x*1.7+.3)**1.5-.05*tri(x*5.3)**1.2-.015*tri(x*17);
  k.ridge(P,'rgba(150,160,196,.85)',cam(.05),3);g.save();g.beginPath();g.rect(0,0,W,H*.33);g.clip();k.ridge(x=>P(x)+.002,'rgba(250,248,255,.9)',cam(.05),3);g.restore();
  g.save();g.globalAlpha=.5;k.cloudBand(.47,.03,'rgba(255,245,235,.9)',cam(.08),st,501,16);g.restore();
  k.ridge(x=>.58-.02*Math.sin(x*3+1),'#6a8a62',cam(.15));g.fillStyle='#7a9a5a';g.fillRect(0,H*.6,W,H*.4);
  /* lo stagno con i fiori di loto */
  g.fillStyle='#5a7a8a';g.beginPath();g.ellipse(W*.4+cam(.3),H*.74,W*.2,H*.04,0,0,k.TAU);g.fill();g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.3;g.fillStyle='rgba(255,230,200,.6)';g.beginPath();g.ellipse(W*.4+cam(.3),H*.735,W*.15,H*.012,0,0,k.TAU);g.fill();g.restore();
  for(let i=0;i<7;i++){const x=W*(.28+i*.04)+cam(.3),y=H*(.73+.012*(i%3));g.fillStyle='#3a6a3a';g.beginPath();g.ellipse(x,y,H*.014,H*.005,0,0,k.TAU);g.fill();if(i%2==0){g.fillStyle='#f4c4d4';g.beginPath();g.moveTo(x-H*.008,y-H*.002);g.quadraticCurveTo(x,y-H*.022,x+H*.008,y-H*.002);g.fill()}}
  /* gli alberi di sal in fiore, con i petali che cadono */
  albero(k,W*.72+cam(.4),H*.8,H*.5,t,'#3a4a2a','rgba(250,235,170,.9)',502);albero(k,W*.95+cam(.4),H*.78,H*.36,t,'#3e4e2c','rgba(250,235,170,.85)',503);albero(k,W*.12+cam(.4),H*.76,H*.3,t,'#3e4e2c','rgba(250,235,170,.8)',504);
  k.seed(505);for(let i=0;i<30;i++){const x0=W*(.55+.35*k.rnd()),sp=.3+.4*k.rnd(),u=((st*.05*sp+k.rnd())%1);g.fillStyle='rgba(250,235,180,.85)';g.beginPath();g.ellipse(x0+Math.sin(t+i)*H*.02+cam(.4),H*(.35+.55*u),H*.005,H*.003,t+i,0,k.TAU);g.fill()}
  /* il corteo che si ferma all'ombra: un baldacchino e le ancelle */
  const q=k.ease(k.sm(0,10,st)),PX=W*(.98-.3*q)+cam(.5),PY=H*.9,walk=1-k.sm(8,10,st);
  g.fillStyle='#7a2a2a';g.fillRect(PX-H*.12,PY-H*.24,H*.24,H*.02);g.fillStyle='rgba(122,42,42,.6)';g.fillRect(PX-H*.12,PY-H*.22,H*.24,H*.05);g.strokeStyle='#3a2414';g.lineWidth=2;g.beginPath();g.moveTo(PX-H*.1,PY-H*.22);g.lineTo(PX-H*.1,PY-H*.1);g.moveTo(PX+H*.1,PY-H*.22);g.lineTo(PX+H*.1,PY-H*.1);g.stroke();
  for(let i=0;i<4;i++){const x=PX+H*(-.17+i*.11),r=k.umano(x,PY+H*.01*(i%2),H*.18,t,{dir:-1,passo:st*2.4+i,cammina:.6*walk,a1:[.2,.2],a2:[i==0||i==3?2.8:.4,.1],veste:1,capelli:.9,col:'#2a1e1a',rim:'rgba(255,235,200,.9)'})}
  k.grass(0,W,H*.9,H*.04,t,'#4a6a32',80,506);
  g.fillStyle='#2a3a1a';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,40,'255,245,220',507,.4,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.08,t,'#14200c',40,3)}
}})();
window.PORTALE.prec='49_bozzolo';window.PORTALE.succ='51_anello';
