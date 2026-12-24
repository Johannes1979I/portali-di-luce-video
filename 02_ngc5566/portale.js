/* Portale 02 · NGC 5566 → Cretaceo superiore (≈ 80 milioni di anni fa, stima incerta): "Antonio" a Trieste */
window.PORTALE={
n:'02',nome:'NGC 5566',costellazione:'Costellazione della Vergine',distanza:'≈ 80 milioni di anni luce (stima incerta)',scatto:'5 gennaio 2024',scattoAnno:2024,
clip:{file:'../asset/02/scena.mp4',audio:'../asset/02/ambiente.m4a',x:.5},
asset:'../asset/02/',fuoco:[.495,.496],zoom:3.6,
sottotitolo:'Dalla foto al Cretaceo: dove oggi c’è Trieste, un arcipelago tropicale e il dinosauro Antonio.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la luce di NGC 5566: è in viaggio da circa 80 milioni di anni.'],
anniFa:80e6,arrivo:'Cretaceo: la luce di NGC 5566 parte',etichettaArrivo:'La luce di NGC 5566 parte',
dove:{tipo:'mappa',box:[6,38.5,20,47.8],punto:[13.62,45.78],etichetta:'qui, oggi, Villaggio del Pescatore (Trieste)',titolo:'Dove siamo',nota:'Sono le coste di oggi: 80 milioni di anni fa l’Italia non esisteva ancora.',nomi:[['Adriatico',15.6,43.2,'#bfe3ff'],['Tirreno',11.4,40.2,'#bfe3ff']]},
capScena:'Cretaceo',epoca:'80 milioni di anni fa · Cretaceo superiore',
didascalie:['Dove oggi c’è Trieste ci sono lagune tropicali, in mezzo al mare della Tetide.','Qui vive Antonio, un Tethyshadros: un dinosauro erbivoro lungo circa 4 metri, ritrovato al Villaggio del Pescatore.','All’asteroide che chiuderà l’era dei dinosauri mancano ancora 14 milioni di anni.'],
frase:['«Tipo… un dinosauro a Trieste?»','«Trieste arriverà fra ottanta milioni di anni. Lui era qui prima.»'],pagina:'90',capitolo:'Capitolo V',
personaggi:{x:.36,u:.5,forma:.03},
suono:{scena:[65.41,98,130.8,164.8,196],vento:.06,rombo:0,rumoreScena:['bandpass',900,700,.5,.05,3,3]},
scienza:['Antonio è lo scheletro di dinosauro più completo trovato in Italia (Tethyshadros insularis, Villaggio del Pescatore, Duino-Aurisina).','Viveva tra le lagune di una piattaforma carbonatica nella Tetide; se fosse davvero un’isola è ancora discusso.','Gli pterosauri volano ancora nei cieli del Cretaceo.'],
verifiche:['Lo studio del 2021 (Chiarenza e colleghi) data il sito al Campaniano, circa 80 milioni di anni fa: con la distanza di NGC 5566 (66–100 milioni di anni luce) si sceglie 80, stima incerta.','Il T. rex del piano editoriale va corretto: compare circa 68 milioni di anni fa, poco dopo la partenza di questa luce.','L’asteroide di Chicxulub cade 66 milioni di anni fa.'],
daDecidere:['La battuta finale viene dal capitolo V del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const isl=x=>.66-.06*Math.exp(-(((x-.22)/.16)**2))-.03*Math.exp(-(((x-.8)/.1)**2))-.005*Math.sin(x*40);
const PALMS=[[.08,.2,.1],[.13,.15,.5],[.19,.23,.8],[.26,.17,.3],[.31,.12,.6],[.76,.14,.4],[.83,.19,.9]];
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#1b2350'],[.45,'#5d4a86'],[.75,'#e7928a'],[1,'#ffd3a0']],.62);k.stars(t,140,.3,cam(.1),4,.7);
  k.sun(W*.62+cam(.15),H*.6,H*.035,'255,240,210','255,170,120',.9);
  k.cloudBand(.38,.05,'rgba(255,190,170,.18)',cam(.15),st,41,10);
  k.water(.6,.8,'#e8a58a','#1e4d6b',st,'255,230,200',30,.3);k.reflection(W*.62+cam(.15),H*.6,W*.06,W*.03,'255,230,190',.6);
  k.ridge(isl,'#24203a',cam(.5),6);
  for(const[x,h,s]of PALMS)k.palm(x*W+cam(.5),isl(x)*H+2,h*H,s,t,'#24203a',x<.5?.12:-.12);
  for(let i=0;i<6;i++)k.fern((.03+i*.05)*W+cam(.5),isl(.03+i*.05)*H+4,H*.05,i*.3,t,'#24203a');
  const ph=st*2.2,x1=.5+st*.004,x2=.62+st*.0032;
  k.beast(x2*W+cam(.6),H*.7,W*.1,ph+1.3,{h:.5,rx:.42,ry:.17,collo:[.22,-.35],testa:[.24,.1,.15],coda:[.9,.08,.06],ant:.75,zl:.06},'#1a1628','rgba(255,200,160,.7)');
  k.beast(x1*W+cam(.65),H*.74,W*.15,ph,{h:.5,rx:.42,ry:.17,collo:[.22,-.35],testa:[.24,.1,.15],coda:[.9,.08,.06],ant:.75,zl:.06},'#16121f','rgba(255,200,160,.8)');
  g.fillStyle='#16121f';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.74);g.bezierCurveTo(W*.3,H*.73,W*.6,H*.75,W,H*.76);g.lineTo(W,H);g.fill();
  for(let i=0;i<2;i++){const q=((st*.03+i*.5)%1.3)-.15;k.flyer(W*(1.05-q),H*(.25+.06*i)+Math.sin(st+i)*H*.01,H*(.05-.015*i),t+i,'#2a2140',2.2,true)}
  g.fillStyle='#0d0a14';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.2,H*.85,W*.45,H*.86,W*.6,H*.9);g.bezierCurveTo(W*.8,H*.93,W*.9,H*.9,W,H*.9);g.lineTo(W,H);g.fill()},
primoPiano(k,t,st,cam){const{W,H}=k;k.fern(W*.03+cam(1),H*1.01,H*.2,.2,t,'#0d0a14');k.fern(W*.93+cam(1),H*1.01,H*.24,.7,t,'#0d0a14');k.fern(W*.99+cam(1),H*1.02,H*.16,.4,t,'#0d0a14')}
}})();
window.PORTALE.prec='01_quintetto';window.PORTALE.succ='03_m100';
