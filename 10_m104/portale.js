/* Portale 10 · M104 Sombrero → Oligocene (≈ 31 milioni di anni fa): il Paraceratherium in Asia centrale */
window.PORTALE={
n:'10',nome:'M104 Sombrero',costellazione:'Costellazione della Vergine',distanza:'≈ 31 milioni di anni luce',scatto:'5 maggio 2025',scattoAnno:2025,
clip:{file:'../asset/10/scena.mp4',audio:'../asset/10/ambiente.m4a',x:.42},
asset:'../asset/10/',fuoco:[.495,.496],zoom:3,
sottotitolo:'Dalla Galassia Sombrero all’Asia centrale, dove bruca uno dei più grandi mammiferi di terra mai esistiti.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Galassia Sombrero, con il suo anello di polvere: la sua luce viaggia da 31 milioni di anni.'],
anniFa:31e6,arrivo:'Oligocene: la luce di M104 parte',etichettaArrivo:'La luce di M104 parte',
dove:{tipo:'globo',lon0:65,lat0:38,punto:[63.5,48.5],etichetta:'qui, oggi, il Kazakistan',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora i continenti erano in posizioni un po’ diverse.',nomi:[['Asia',90,55,'#3b2a1a'],['India',78,20,'#3b2a1a']]},
capScena:'Oligocene',epoca:'31 milioni di anni fa · Oligocene',
didascalie:['In Asia centrale il mondo è più fresco e più secco di prima: boschi radi e grandi spazi aperti.','Qui vive il Paraceratherium, uno dei più grandi mammiferi di terra mai esistiti: pesa quanto tre elefanti.','Non ha corna e ha il collo lungo: bruca le foglie in cima agli alberi, con la testa a circa 7 metri d’altezza.'],
frase:['«È… un rinoceronte giraffa?»','«Un rinoceronte senza corno, alto come una casa. La Terra sa esagerare.»'],pagina:'143',capitolo:'Capitolo VII',
personaggi:{x:.3,u:.46,forma:.18,rimTop:'rgba(255,200,130,.95)',rimLow:'rgba(255,220,160,.9)'},
suono:{scena:[55,82.41,110,146.8,164.8],vento:.09,rombo:0,rumoreScena:['bandpass',800,600,.5,.04,3,3]},
scienza:['Il Paraceratherium era un rinoceronte senza corno: alto circa 4,8 metri alla spalla, pesava 15–20 tonnellate.','I suoi fossili si trovano in Asia, dal Kazakistan alla Mongolia, alla Cina e al Pakistan, in rocce di circa 34–23 milioni di anni fa.','Dopo il raffreddamento di 34 milioni di anni fa il clima dell’Asia centrale diventa più secco e più aperto.'],
verifiche:['M104 è a circa 31 milioni di anni luce (9,5 megaparsec).','Il Paraceratherium vive per quasi tutto l’Oligocene (≈ 34–23 milioni di anni fa): la data cade nella finestra.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const far=x=>.56-.05*Math.exp(-(((x-.25)/.12)**2))-.035*Math.exp(-(((x-.8)/.15)**2))-.01*Math.sin(x*23);
const gnd=x=>.74-.01*Math.sin(x*7+1);
const PARA={h:.68,rx:.55,ry:.3,collo:[.34,-.6],testa:[.32,.17,.5],coda:[.2,1.3,.025],zl:.11,orecchie:true,gobba:.35};
function para(k,x,y,s,ph,bite,col,rim){const{g}=k;const O=Object.assign({},PARA,{collo:[.34,-.6-bite]});const h=k.beast(x,y,s,ph,O,col,rim);
  const by=-O.h*s-O.ry*s*.4,nx=x+O.rx*s*.7,ny=y+by-O.ry*s*.1;g.save();g.strokeStyle=col;g.lineCap='round';g.lineWidth=s*.17;g.beginPath();g.moveTo(nx-s*.05,ny+s*.05);g.quadraticCurveTo(nx+s*.12,ny-s*.08,h.x-s*.06,h.y+s*.02);g.stroke();
  g.lineWidth=2;g.strokeStyle=rim;g.beginPath();g.moveTo(nx-s*.1,ny-s*.04);g.quadraticCurveTo(nx+s*.08,ny-s*.17,h.x-s*.08,h.y-s*.06);g.stroke();g.restore();return h}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#33406a'],[.5,'#9b8a96'],[.8,'#f0c28c'],[1,'#ffdca6']],.62);
  const sx=W*.15+cam(.12),sy=H*.5;k.sun(sx,sy,H*.035,'255,244,215','255,190,120',.95);k.cloudBand(.24,.05,'rgba(255,230,200,.25)',cam(.12),st,23,9);
  k.ridge(far,'#8a7f8e',cam(.2));k.ridge(x=>far(x)+.05,'#6e6274',cam(.28));
  k.ridge(x=>.66-.012*Math.sin(x*11),'#5b4a4a',cam(.38));
  for(const[x,h,s]of[[.08,.16,.2],[.46,.12,.6],[.6,.14,.3]])k.broadleaf(x*W+cam(.38),H*.66,h*H,s,t,'#5b4a4a');
  k.ridge(gnd,'#3a2c2c',cam(.6));
  k.broadleaf(W*.8+cam(.6),gnd(.8)*H,H*.5,.4,t,'#3a2c2c','rgba(255,200,130,.3)');
  const bite=Math.sin(st*.8)*.06;para(k,W*(.48+st*.0012)+cam(.6),gnd(.5)*H+4,H*.4,st*.9,bite,'#2a1e1e','rgba(255,200,130,.85)');
  para(k,W*(.2-st*.0008)+cam(.5),H*.68,H*.15,st*1.1+2,0,'#4a3a3c','rgba(255,200,130,.5)');
  k.grass(0,W,gnd(.5)*H+H*.01,H*.035,t,'#3a2c2c',90,7);
  g.fillStyle='#1c1515';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.25,H*.86,W*.5,H*.87,W*.68,H*.9);g.bezierCurveTo(W*.82,H*.92,W*.93,H*.89,W,H*.88);g.lineTo(W,H);g.fill();
  for(let i=0;i<4;i++){const q=((st*.02+i*.3)%1.3)-.15;k.flyer(W*q,H*(.2+.04*i),H*.015,t*1.5+i,'#4a4050',4)}
  k.motes(t,st,40,'255,215,160',61,.5,.9)},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.25,H*1.0,H*.08,t,'#120d0d',35,3);k.grass(W*.78,W,H*1.0,H*.09,t,'#120d0d',35,5)}
}})();
window.PORTALE.prec='09_tripletto_leone';window.PORTALE.succ='11_m51';
