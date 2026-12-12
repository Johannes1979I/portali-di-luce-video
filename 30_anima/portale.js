/* Portale 30 · IC 1848 Nebulosa Anima → Neolitico (≈ 5.475 a.C.): la ceramica lineare e le case lunghe in Europa centrale */
window.PORTALE={
n:'30',nome:'IC 1848 Nebulosa Anima',costellazione:'Costellazione di Cassiopea',distanza:'≈ 7.500 anni luce',scatto:'26 febbraio 2026',scattoAnno:2026,
clip:{file:'../asset/30/scena.mp4',audio:'../asset/30/ambiente.m4a',x:.5},
asset:'../asset/30/',fuoco:[.5,.46],zoom:2,
sottotitolo:'Dalla nebulosa Anima a una radura nel cuore dell’Europa, dove sorgono le prime case lunghe.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la nebulosa Anima: una grande nube di gas dove nascono stelle.'],
anniFa:7500,arrivo:'Neolitico: la luce della nebulosa Anima parte',etichettaArrivo:'La luce della nebulosa Anima parte',
dove:{tipo:'mappa',box:[3,45.2,20,54.8],punto:[10.14,49.92],etichetta:'qui: Schwanfeld (Baviera)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Danubio',13,48.3,'#bfe3ff'],['Reno',7.2,50.8,'#bfe3ff'],['Alpi',11,46.9,'#3b2a1a']]},
capScena:'Neolitico',epoca:'circa 5.500 a.C. · Europa centrale',
didascalie:['L’agricoltura risale il Danubio e arriva nel cuore dell’Europa. Nelle foreste si aprono radure per i campi.','Si costruiscono case lunghe anche trenta metri, di legno e d’argilla, con il tetto di paglia. Sotto lo stesso tetto vivono famiglie e animali.','Le pentole hanno fasce di linee e di spirali incise: per questo gli archeologi chiamano questa gente «della ceramica lineare».'],
frase:['«Trenta metri… ci sta tutta la mia scuola.»','«Ci stava tutto un villaggio piccolo. E l’inverno era lungo.»'],pagina:'247',capitolo:'Capitolo VIII',
personaggi:{x:.17,u:.47,forma:.66,rimTop:'rgba(255,220,170,.9)',rimLow:'rgba(255,225,170,.85)'},
suono:{scena:[65.41,98,130.8,164.8,196],vento:.05,rombo:0,rumoreScena:['bandpass',3200,2800,4,.015,3,3]},
scienza:['La cultura della ceramica lineare (in tedesco Linearbandkeramik) si diffonde in Europa centrale tra circa 5.500 e 4.900 a.C., dall’Ungheria alla Francia.','Le sue case lunghe misuravano spesso 20–40 metri: cinque file di pali di legno, pareti di rami intrecciati coperti d’argilla, tetto di paglia.','Schwanfeld, in Baviera, è uno dei villaggi più antichi di questa cultura.'],
verifiche:['IC 1848 è a circa 7.500 anni luce: la luce parte intorno al 5.475 a.C., proprio all’inizio della ceramica lineare.','Il disegno delle case è semplificato; che uomini e animali dormissero sotto lo stesso tetto è probabile, non certo.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const COW={h:.42,rx:.5,ry:.23,collo:[.18,-.3],testa:[.26,.15,.9],coda:[.32,1.4,.02],zl:.075,orecchie:true};
function casaLunga(k,x,y,L,h,t,sd,col){const{g}=k;/* vista di tre quarti: fianco lungo e timpano */
  g.fillStyle=col.wall;g.fillRect(x,y-h*.45,L,h*.45);g.fillStyle=col.dark;for(let i=0;i<9;i++)g.fillRect(x+L*(i/8)-1,y-h*.45,2,h*.45);
  g.fillStyle=col.roof;g.beginPath();g.moveTo(x-h*.08,y-h*.42);g.lineTo(x+h*.25,y-h*1.05);g.lineTo(x+L+h*.25,y-h*1.05);g.lineTo(x+L+h*.08,y-h*.42);g.fill();
  g.strokeStyle=col.line;g.lineWidth=1;for(let i=0;i<24;i++){const u=i/23;g.beginPath();g.moveTo(x+L*u,y-h*.43);g.lineTo(x+h*.25+L*u,y-h*1.04);g.stroke()}
  g.fillStyle=col.gable;g.beginPath();g.moveTo(x+L+h*.08,y-h*.42);g.lineTo(x+L+h*.25,y-h*1.05);g.lineTo(x+L+h*.5,y-h*.4);g.lineTo(x+L+h*.42,y);g.lineTo(x+L,y);g.closePath();g.fill();
  g.fillStyle='#1a120c';g.fillRect(x+L+h*.18,y-h*.3,h*.12,h*.3);g.save();g.globalAlpha=.3;k.plume(x+L*.55,y-h*1.04,t*.5+sd,12,.05,.16,.25,sd);g.restore()}
function quercia(k,x,y,h,s,t,col){k.broadleaf(x,y,h,s,t,col)}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#7a96bc'],[.5,'#c2c8cc'],[.82,'#ead6b4'],[1,'#f4e2c0']],.6);const sx=W*.8+cam(.1),sy=H*(.4-.05*k.sm(0,20,st));k.sun(sx,sy,H*.035,'255,248,225','255,215,160',.8);
  /* la foresta tutt'intorno */
  for(let i=0;i<16;i++)quercia(k,W*(i*.07-.02)+cam(.15),H*.56,H*(.14+.04*((i*5)%3)),i*.31,t,'rgba(90,104,92,.85)');
  g.save();g.globalAlpha=.5;k.cloudBand(.55,.03,'rgba(235,235,230,.9)',cam(.15),st,301,16);g.restore();
  k.ridge(x=>.6-.006*Math.sin(x*7),'#8a8a62',cam(.25));
  /* case lunghe */
  const C={wall:'#a48a62',dark:'rgba(70,52,36,.5)',roof:'#b6964e',line:'rgba(110,84,40,.6)',gable:'#8c7048'};
  casaLunga(k,W*.36+cam(.35),H*.62,W*.2,H*.09,t,302,C);casaLunga(k,W*.66+cam(.4),H*.655,W*.24,H*.11,t,303,C);
  k.ridge(x=>.67-.006*Math.sin(x*5),'#6f7448',cam(.45));
  /* campo arato, bovini e persone */
  g.strokeStyle='rgba(60,50,30,.35)';g.lineWidth=1;for(let i=0;i<9;i++){g.beginPath();g.moveTo(W*.02,H*(.7+i*.012));g.lineTo(W*.35,H*(.69+i*.013));g.stroke()}
  for(let i=0;i<3;i++)k.beast(W*(.5+i*.08)+cam(.5),H*(.76+.01*(i%2)),H*.1,i*.9+Math.sin(st*.4+i)*.2,COW,'#3a2a1e','rgba(255,230,180,.8)',i%2?-1:1);
  k.umano(W*.88+cam(.55),H*.8,H*.17,t,{dir:-1,a1:[.2,.2],a2:[2.6,.5],veste:.9,capelli:.9,col:'#2a1e16',rim:'rgba(255,230,180,.85)'});
  g.fillStyle='#6a4a30';const px=W*.88+cam(.55)-H*.03,py=H*.8-H*.17*1.0;g.beginPath();g.ellipse(px,py,H*.022,H*.02,0,0,k.TAU);g.fill();g.strokeStyle='rgba(30,20,12,.8)';g.lineWidth=1;for(let j=0;j<3;j++){g.beginPath();g.moveTo(px-H*.02,py-H*.008+j*H*.007);g.bezierCurveTo(px-H*.007,py-H*.014+j*H*.007,px+H*.007,py+j*H*.007,px+H*.02,py-H*.008+j*H*.007);g.stroke()}
  k.umano(W*(.3+st*.004)+cam(.55),H*.81,H*.18,t,{dir:1,passo:st*3.4,cammina:.8,a1:[.2,.2],a2:[1.3,1.2],veste:.6,col:'#2a1e16',rim:'rgba(255,230,180,.85)'});
  g.strokeStyle='#3a2a1e';g.lineWidth=3;const ax=W*(.3+st*.004)+cam(.55);g.beginPath();g.moveTo(ax+H*.03,H*.69);g.lineTo(ax+H*.06,H*.75);g.stroke();
  k.grass(0,W,H*.84,H*.04,t,'#4c5230',100,304);
  g.fillStyle='#1c1d12';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.9);g.bezierCurveTo(W*.3,H*.88,W*.6,H*.9,W,H*.89);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,40,'255,245,215',305,.4,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.fern(W*.03+cam(1),H*1.01,H*.2,.2,t,'#0e100a');k.grass(W*.75,W,H*1.0,H*.09,t,'#0e100a',35,5)}
}})();
window.PORTALE.prec='29_cuore';window.PORTALE.succ='31_mago';
