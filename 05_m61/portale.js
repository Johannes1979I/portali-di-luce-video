/* Portale 05 · M61 → Eocene (≈ 52 milioni di anni fa): la foresta tropicale dove oggi c'è Londra */
window.PORTALE={
n:'05',nome:'M61',costellazione:'Costellazione della Vergine',distanza:'≈ 52 milioni di anni luce (stima incerta)',scatto:'5 gennaio 2024',scattoAnno:2024,
clip:{file:'../asset/05/scena.mp4',audio:'../asset/05/ambiente.m4a',x:.6},
asset:'../asset/05/',fuoco:[.49,.474],zoom:2.8,
sottotitolo:'Dalla foto a una foresta tropicale dove oggi c’è Londra: i primi cavalli e i primi primati.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la luce di M61: è in viaggio da 52 milioni di anni.'],
anniFa:52e6,arrivo:'Eocene: la luce di M61 parte',etichettaArrivo:'La luce di M61 parte',
dove:{tipo:'mappa',box:[-11,44.5,13,57.5],punto:[-.1,51.5],etichetta:'qui, oggi, Londra',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora il mare copriva gran parte di questa zona.',nomi:[['Mare del Nord',3.5,55.6,'#bfe3ff'],['Atlantico',-8,47,'#bfe3ff']]},
capScena:'Eocene',epoca:'52 milioni di anni fa · Eocene',
didascalie:['Dove oggi c’è Londra cresce una foresta tropicale, con le palme sulla riva del mare.','Tra le felci passa l’Hyracotherium, uno dei primi cavalli: è grande come una volpe.','Sui rami salta un piccolo primate: un lontano parente delle scimmie, e anche nostro.'],
frase:['«C’era un’altra strada. Venti passi.»','«Le strade più corte non sono sempre quelle che si misurano.»'],pagina:'127',capitolo:'Capitolo VI',
personaggi:{x:.42,u:.5,forma:.08,rimTop:'rgba(200,255,200,.6)',rimLow:'rgba(255,225,150,.85)'},
suono:{scena:[61.74,92.5,123.5,155.6,185],vento:.04,rombo:0,rumoreScena:['bandpass',3200,3000,6,.012,3,3]},
scienza:['L’Argilla di Londra (London Clay) conserva semi e frutti di una foresta tropicale, comprese palme di mangrovia (Nypa).','I primi resti di Hyracotherium furono trovati proprio nell’Argilla di Londra, nel Kent.','In Inghilterra si trovano anche alcuni dei primati più antichi d’Europa (Cantius).'],
verifiche:['M61 è a circa 45–52 milioni di anni luce secondo le misure: la London Clay (≈ 54–50 milioni di anni) cade nella finestra.','La scena è composita: animali e piante della stessa epoca e della stessa zona.'],
daDecidere:['La battuta finale viene dal capitolo VI del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const gnd=x=>.74-.015*Math.sin(x*9+1);
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#14203a'],[.5,'#2f5a5a'],[.85,'#c4b27a'],[1,'#f0d39a']],.66);k.stars(t,120,.3,cam(.1),8,.6);
  k.sun(W*.78+cam(.12),H*.2,H*.022,'255,250,235','220,230,255',.8);
  k.water(.6,.7,'#c9b88a','#2f4a48',st,'255,240,200',20,.25);
  for(let i=0;i<7;i++){const x=(.45+i*.08)*W+cam(.3);k.palm(x,H*.615,H*(.1+.03*(i%3)),i*.4,t,'#3b4f45',i%2?.2:-.15)}
  k.ridge(gnd,'#1f3329',cam(.55));
  for(const[x,h,s]of[[.02,.5,.1],[.12,.42,.6],[.2,.55,.3],[.88,.5,.7],[.97,.45,.2]])k.broadleaf(x*W+cam(.55),gnd(x)*H,h*H,s,t,'#1a2a22','rgba(230,220,150,.25)');
  {const x=W*.86+cam(.55),y=H*.46;g.strokeStyle='#1a2a22';g.lineWidth=H*.02;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-W*.1,y-H*.02,x-W*.2,y+H*.02);g.stroke();
   const q=k.sm(36,38,t)-k.sm(46,48,t),px=x-W*(.05+.1*q),py=y-H*.012-Math.abs(Math.sin(q*Math.PI))*H*.04;g.save();g.translate(px,py);g.fillStyle='#1a2a22';g.beginPath();g.ellipse(0,0,H*.022,H*.013,0,0,7);g.fill();g.beginPath();g.arc(-H*.022,-H*.008,H*.01,0,7);g.fill();g.fillStyle='rgba(255,230,150,.95)';g.beginPath();g.arc(-H*.026,-H*.01,H*.003,0,7);g.fill();g.strokeStyle='#1a2a22';g.lineWidth=H*.005;g.beginPath();g.moveTo(H*.02,0);g.quadraticCurveTo(H*.05,H*.03,H*.06,H*.06);g.stroke();g.restore()}
  const hx=(.56+st*.0025)*W+cam(.6);k.beast(hx,gnd(.56)*H+3,W*.07,st*3,{h:.5,rx:.45,ry:.2,collo:[.25,-.9],testa:[.25,.1,.5],coda:[.25,.8,.03],gobba:.5,orecchie:true,zl:.05},'#13201a','rgba(240,230,160,.75)');
  for(let i=0;i<8;i++)k.fern((.25+i*.09)*W+cam(.6),gnd(.25+i*.09)*H+6,H*.06,i*.3,t,'#13201a');
  g.fillStyle='#0b120e';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.25,H*.85,W*.5,H*.86,W*.7,H*.89);g.bezierCurveTo(W*.85,H*.91,W*.95,H*.89,W,H*.88);g.lineTo(W,H);g.fill();
  k.motes(t,st,45,'210,255,150',33,.25,1)},
primoPiano(k,t,st,cam){const{W,H}=k;k.fern(W*.05+cam(1),H*1.01,H*.26,.3,t,'#070c09');k.fern(W*.95+cam(1),H*1.01,H*.28,.6,t,'#070c09');k.palm(W*1.01+cam(1),H*1.05,H*.5,.2,t,'#070c09',-.2)}
}})();
window.PORTALE.prec='04_m87';window.PORTALE.succ='06_ngc3718';
