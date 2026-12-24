/* Portale 03 · M100 → inizio dell'Eocene (≈ 55 milioni di anni fa): l'Artico senza ghiaccio */
window.PORTALE={
n:'03',nome:'M100',costellazione:'Costellazione della Chioma di Berenice',distanza:'≈ 55 milioni di anni luce',scatto:'8 gennaio 2024',scattoAnno:2024,
clip:{file:'../asset/03/scena.mp4',audio:'../asset/03/ambiente.m4a',x:.4},
asset:'../asset/03/',fuoco:[.465,.483],zoom:2.6,
sottotitolo:'Dalla foto alla Terra più calda degli ultimi 60 milioni di anni: foreste e alligatori vicino al Polo Nord.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la luce di M100: è in viaggio da 55 milioni di anni.'],
anniFa:55e6,arrivo:'Eocene: la luce di M100 parte',etichettaArrivo:'La luce di M100 parte',
dove:{tipo:'globo',lon0:-75,lat0:58,punto:[-80,79.5],etichetta:'qui, oggi, l’isola di Ellesmere (Canada)',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora i continenti erano in posizioni un po’ diverse.',nomi:[['Groenlandia',-40,66,'#3b2a1a']]},
capScena:'Eocene',epoca:'55 milioni di anni fa · inizio dell’Eocene',
didascalie:['La Terra è appena uscita dal suo periodo più caldo degli ultimi 60 milioni di anni.','Ai poli non c’è ghiaccio: vicino al Polo Nord crescono foreste di metasequoie.','Nelle paludi artiche vivono tartarughe e parenti degli alligatori. D’estate il sole non tramonta mai.'],
frase:['«Fa caldo. Al Polo Nord.»','«La Terra ha cambiato clima tante volte. Guarda bene com’era.»'],pagina:'119',capitolo:'Capitolo VI',
personaggi:{x:.4,u:.5,forma:.05,rimTop:'rgba(255,200,120,.95)',rimLow:'rgba(255,225,150,.9)'},
suono:{scena:[73.42,110,138.6,185,220],vento:.03,rombo:0,rumoreScena:['bandpass',2400,2000,2,.015,3,3]},
scienza:['Il Massimo Termico Paleocene-Eocene, circa 56 milioni di anni fa, è stato il picco di caldo più forte degli ultimi 60 milioni di anni.','Sull’isola di Ellesmere (Canada artico) si trovano fossili di foreste, tartarughe e alligatori di circa 53–50 milioni di anni fa.','Le metasequoie esistono ancora oggi, in Cina.'],
verifiche:['M100 è a circa 55 milioni di anni luce: la luce parte subito dopo il picco di caldo (≈ 56 milioni di anni fa).','I fossili di Ellesmere sono un po’ più giovani (≈ 53–50 milioni di anni): stessa epoca calda, dentro la finestra di incertezza.'],
daDecidere:['La battuta finale viene dal capitolo VI del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const far=x=>.6-.025*Math.sin(x*7+1)-.015*Math.sin(x*19);
const bank=x=>.69-.01*Math.sin(x*13+2);
const TREES=[[.02,.3,.1],[.07,.24,.5],[.12,.33,.3],[.17,.22,.8],[.22,.27,.2],[.66,.2,.6],[.72,.3,.4],[.78,.25,.9],[.85,.34,.1],[.92,.27,.7],[.97,.3,.3]];
function gator(k,x,y,s,t){const{g}=k;g.save();g.translate(x,y);g.fillStyle='#1a1d22';g.beginPath();g.ellipse(0,0,s*.5,s*.05,0,Math.PI,0);g.fill();g.beginPath();g.ellipse(s*.6,-s*.005,s*.16,s*.035,0,Math.PI,0);g.fill();
  for(let i=0;i<7;i++){g.beginPath();g.arc(-s*.35+i*s*.1,-s*.04,s*.018,0,Math.PI,true);g.fill()}g.fillStyle='rgba(255,220,150,.9)';g.beginPath();g.arc(s*.5,-s*.035,s*.008,0,7);g.fill();
  g.strokeStyle='rgba(255,220,170,.35)';g.lineWidth=1.5;for(let i=1;i<4;i++){const r=((t*.4+i/3)%1);g.globalAlpha=1-r;g.beginPath();g.ellipse(s*.2,s*.005,s*(.6+r*.6),s*.04*(1+r),0,0,7);g.stroke()}g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#26406b'],[.5,'#7c8fb0'],[.8,'#f2c48d'],[1,'#ffe1a6']],.62);
  const sx=W*.58+cam(.15),sy=H*.575;k.sun(sx,sy,H*.03,'255,244,214','255,200,120',1);
  k.cloudBand(.3,.06,'rgba(255,230,200,.15)',cam(.15),st,7,9);
  k.ridge(far,'#7d8396',cam(.25));k.ridge(x=>far(x)+.03,'rgba(120,120,140,.5)',cam(.3));
  k.water(.62,.8,'#e9c79a','#2b3a46',st,'255,235,200',28,.28);k.reflection(sx,H*.62,W*.05,W*.04,'255,235,190',.7);
  g.save();g.globalAlpha*=.35;k.cloudBand(.64,.03,'rgba(255,240,220,.5)',cam(.3),st,9,12);g.restore();
  for(const[x,h,s]of TREES)k.conifer(x*W+cam(.5),bank(x)*H,h*H,s,t,'#283229');
  k.ridge(x=>x<.3||x>.62?bank(x):.8,'#283229',cam(.5),8);
  gator(k,W*(.52+st*.002)+cam(.6),H*.745,W*.13,t);
  g.fillStyle='#283229';g.fillRect(W*.62+cam(.6),H*.705,W*.12,H*.012);g.fillStyle='#1d241e';for(let i=0;i<3;i++){g.beginPath();g.ellipse(W*(.64+i*.035)+cam(.6),H*.704,W*.013,H*.012,0,Math.PI,0);g.fill()}
  g.fillStyle='#141a15';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.86);g.bezierCurveTo(W*.2,H*.83,W*.45,H*.85,W*.6,H*.88);g.bezierCurveTo(W*.8,H*.9,W*.9,H*.88,W,H*.87);g.lineTo(W,H);g.fill();
  k.motes(t,st,40,'255,240,190',23,.4,.8)},
primoPiano(k,t,st,cam){const{W,H}=k;k.fern(W*.04+cam(1),H*1.01,H*.22,.3,t,'#0f140f');k.fern(W*.9+cam(1),H*1.01,H*.2,.6,t,'#0f140f');k.horsetail(W*.97+cam(1),H*1.02,H*.4,1,t,'#0f140f')}
}})();
window.PORTALE.prec='02_ngc5566';window.PORTALE.succ='04_m87';
