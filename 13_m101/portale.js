/* Portale 13 · M101 e la supernova SN 2023ixf → Miocene (≈ 21 milioni di anni fa): la stella esplode, gli Appennini emergono */
window.PORTALE={
n:'13',nome:'M101 e supernova SN 2023ixf',costellazione:'Costellazione dell’Orsa Maggiore',distanza:'≈ 21 milioni di anni luce',scatto:'21 maggio 2023',scattoAnno:2023,
clip:{file:'../asset/13/scena.mp4',audio:'../asset/13/ambiente.m4a',x:.5},
asset:'../asset/13/',fuoco:[.51,.5],zoom:2.4,
sottotitolo:'Nella foto c’è una stella che esplode. È successo 21 milioni di anni fa: la notizia è arrivata il 19 maggio 2023.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Galassia Girandola. In uno dei suoi bracci c’è la supernova del 2023.'],
anniFa:21e6,arrivo:'Miocene: la stella esplode',etichettaArrivo:'La stella esplode',
dove:{tipo:'mappa',box:[5.5,36.4,19.5,47.6],punto:[13.4,42.4],etichetta:'qui, oggi, l’Appennino',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora gran parte dell’Italia era ancora sotto il mare.',nomi:[['Tirreno',11.2,40.2,'#bfe3ff'],['Adriatico',15.6,43.3,'#bfe3ff']]},
capScena:'Miocene',epoca:'21 milioni di anni fa · Miocene',
didascalie:['In una galassia lontana una stella enorme esplode. Sulla Terra nessuno lo sa.','Intanto qui, dal mare, cominciano a sollevarsi gli Appennini: le prime isole della futura Italia.','Il lampo di quella stella arriverà sulla Terra il 19 maggio 2023: una notizia vecchia 21 milioni di anni.'],
frase:['«Quindi quella stella esplode… adesso?»','«Adesso. E fra 21 milioni di anni qualcuno la fotograferà.»'],pagina:'177',capitolo:'Capitolo VIII',
personaggi:{x:.34,u:.5,forma:.25,rimTop:'rgba(150,190,255,.9)',rimLow:'rgba(255,220,160,.85)'},
suono:{scena:[69.3,103.8,138.6,185,207.7],vento:.05,rombo:0,rumoreScena:['lowpass',600,500,.5,.07,3,3]},
scienza:['La supernova SN 2023ixf è stata scoperta il 19 maggio 2023 da Koichi Itagaki, in Giappone: è una delle supernove più vicine degli ultimi decenni.','È esplosa una stella supergigante rossa, molte volte più grande del Sole.','Gli Appennini cominciano a formarsi tra Oligocene e Miocene, quando la placca africana spinge contro l’Europa e la Sardegna ruota.'],
verifiche:['M101 è a circa 21 milioni di anni luce (6,4 megaparsec).','Il «finestrino» nel cielo è un’invenzione del racconto (la magia di Lux): dalla Terra l’esplosione non si poteva vedere.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const isl=x=>.6-.07*Math.exp(-(((x-.62)/.08)**2))-.045*Math.exp(-(((x-.82)/.06)**2))-.03*Math.exp(-(((x-.45)/.05)**2))-.004*Math.sin(x*41);
function finestra(k,t,x,y,r){const{g}=k;const a=k.sm(32,34,t)*(1-k.sm(50,52,t));if(a<=0)return;g.save();g.globalAlpha=a;
  g.fillStyle='rgba(4,5,14,.92)';g.beginPath();g.arc(x,y,r,0,k.TAU);g.fill();g.save();g.clip();
  k.glow(x,y,r*.35,'220,225,255',.5);g.fillStyle='rgba(220,230,255,.5)';for(let arm=0;arm<2;arm++)for(let i=0;i<70;i++){const u=i/70,an=arm*Math.PI+u*5+t*.02,rr=r*(.08+.7*u);g.globalAlpha=a*(1-u)*.8;g.beginPath();g.arc(x+Math.cos(an)*rr,y+Math.sin(an)*rr*.85,r*.025*(1-u*.5),0,k.TAU);g.fill()}
  g.globalAlpha=a;const sn=k.sm(35,36,t)*(1-.6*k.sm(40,48,t)),sx=x+r*.38,sy=y-r*.22;if(sn>0){k.glow(sx,sy,r*.35*sn,'190,215,255',.9*sn);g.fillStyle=`rgba(255,255,255,${sn})`;g.beginPath();g.arc(sx,sy,r*.03,0,k.TAU);g.fill()}
  g.restore();g.strokeStyle='rgba(255,210,122,.8)';g.lineWidth=2;g.beginPath();g.arc(x,y,r,0,k.TAU);g.stroke();k.glow(x,y,r*1.25,'255,210,122',.12);g.restore()}
function dolphin(k,t,x,y,s,t0){const{g}=k;const u=(t-t0)/1.4;if(u<0||u>1)return;const px=x+s*2*(u-.5),py=y-Math.sin(u*Math.PI)*s*.9,an=-Math.cos(u*Math.PI)*.9;g.save();g.translate(px,py);g.rotate(an);g.fillStyle='#1a2030';g.beginPath();g.ellipse(0,0,s*.5,s*.11,0,0,k.TAU);g.fill();g.beginPath();g.moveTo(s*.45,0);g.lineTo(s*.62,-s*.03);g.lineTo(s*.45,s*.04);g.fill();g.beginPath();g.moveTo(-s*.05,-s*.1);g.lineTo(-s*.15,-s*.24);g.lineTo(-s*.2,-s*.08);g.fill();g.beginPath();g.moveTo(-s*.45,0);g.lineTo(-s*.6,-s*.12);g.lineTo(-s*.56,0);g.lineTo(-s*.6,s*.12);g.fill();g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#0b1130'],[.5,'#22345c'],[.82,'#6f6f8e'],[1,'#c89c8e']],.62);k.stars(t,220,.5,cam(.08),17,.9);k.milkyWay(cam(.08),19,.06);
  finestra(k,t,W*.78+cam(.1),H*.22,H*.13);
  k.water(.6,.86,'#8f8fa6','#141c30',st,'200,210,255',30,.22);
  g.save();g.beginPath();g.rect(0,0,W,H*.602);g.clip();k.ridge(isl,'#1f2433',cam(.3),6);g.restore();k.reflection(W*.62+cam(.3),H*.6,W*.06,H*.03,'40,50,80',.6);
  for(let i=0;i<12;i++){const x=.55+i*.012;k.conifer(x*W+cam(.3),isl(x)*H+3,H*(.025+.01*(i%3)),i*.4,t,'#1f2433')}
  dolphin(k,t,W*.48+cam(.5),H*.7,H*.09,41.5);dolphin(k,t,W*.55+cam(.5),H*.72,H*.075,42.2);dolphin(k,t,W*.7+cam(.5),H*.68,H*.08,47);
  g.fillStyle='#10131c';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.74);g.bezierCurveTo(W*.15,H*.72,W*.3,H*.76,W*.42,H*.86);g.bezierCurveTo(W*.5,H*.92,W*.8,H*.9,W,H*.9);g.lineTo(W,H);g.fill();
  for(let i=0;i<4;i++)k.palm((.03+i*.07)*W+cam(.6),H*(.735+i*.02),H*(.12+.03*(i%2)),i*.7,t,'#10131c',.1);
  k.motes(t,st,25,'200,215,255',97,.4,.7)},
primoPiano(k,t,st,cam){const{W,H}=k;k.fern(W*.96+cam(1),H*1.01,H*.22,.5,t,'#07090e')}
}})();
window.PORTALE.prec='12_m106';window.PORTALE.succ='14_m64';
