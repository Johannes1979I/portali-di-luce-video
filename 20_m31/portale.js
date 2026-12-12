/* Portale 20 · M31 Andromeda → Pleistocene (≈ 2,5 milioni di anni fa): le pietre scheggiate di Gona, e Andromeda nel cielo */
window.PORTALE={
n:'20',nome:'M31 Andromeda',costellazione:'Costellazione di Andromeda',distanza:'≈ 2,5 milioni di anni luce',scatto:'12 novembre 2025',scattoAnno:2025,
clip:{file:'../asset/20/scena.mp4',audio:'../asset/20/ambiente.m4a',x:[.3,.66]},
asset:'../asset/20/',fuoco:[.495,.5],zoom:1.5,
sottotitolo:'Dalla galassia di Andromeda a un fiume dell’Etiopia, dove qualcuno scheggia pietre e poi alza gli occhi.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta Andromeda, la galassia più vicina alla nostra tra quelle grandi.'],
anniFa:2.5e6,arrivo:'Pleistocene: la luce di Andromeda parte',etichettaArrivo:'La luce di Andromeda parte',
dove:{tipo:'mappa',box:[30,-4,54,19],punto:[40.4,11.1],etichetta:'qui, oggi, Gona (Etiopia)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Mar Rosso',38.5,17.2,'#bfe3ff'],['Oceano Indiano',48,2,'#bfe3ff'],['Etiopia',38.3,7.6,'#3b2a1a']]},
capScena:'Pleistocene',epoca:'2,5 milioni di anni fa · Pleistocene',
didascalie:['Al nord cominciano le grandi glaciazioni. Qui in Etiopia, lungo un fiume, qualcuno batte una pietra contro un’altra.','Ne escono schegge taglienti: sono tra i primi attrezzi di pietra che conosciamo. Gli studiosi li chiamano «olduvaiani».','Viene la notte. In alto c’è una macchia chiara: Andromeda, la cosa più lontana che si vede a occhio nudo.'],
frase:['«Lui la vede… e non sa che cos’è.»','«Neanche tu lo sapevi, finché tuo padre non te l’ha mostrata. E la luce della foto parte adesso.»'],pagina:'220',capitolo:'Capitolo VIII',
personaggi:{x:.22,u:.48,forma:.45,rimTop:'rgba(170,190,255,.8)',rimLow:'rgba(255,200,140,.85)'},
suono:{scena:[61.74,92.5,123.5,155.6,185],vento:.06,rombo:0,rumoreScena:['bandpass',1800,1600,3,.015,3,3]},
scienza:['A Gona, nella regione di Afar (Etiopia), sono stati trovati attrezzi di pietra scheggiata di circa 2,6 milioni di anni: per molto tempo i più antichi conosciuti.','Circa 2,58 milioni di anni fa comincia il Quaternario: i ghiacci si allargano e si ritirano molte volte sull’emisfero nord.','Con un cielo buio la galassia di Andromeda si vede a occhio nudo come una macchiolina allungata: è l’oggetto più lontano che i nostri occhi possono vedere senza strumenti.','La luce che l’antenato vede è partita da Andromeda 2,5 milioni di anni prima di lui; quella della foto parte proprio in quel momento.'],
verifiche:['Andromeda è a circa 2,5 milioni di anni luce.','Esistono pietre lavorate più antiche (Lomekwi, Kenya, 3,3 milioni di anni; Nyayanga, Kenya, forse 2,9): il video dice «tra i primi», non «i primi».','Chi abbia fatto gli attrezzi di Gona non è certo (un Homo antico o un altro ominino): il disegno è libero.','In 2,5 milioni di anni Andromeda si è spostata pochissimo nel cielo: allora appariva quasi come oggi.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const far=x=>.58-.05*Math.sin(x*3+1.4)-.012*Math.sin(x*14)-.04*k0(x);const k0=x=>Math.max(0,1-Math.abs(x-.2)*5);
const bank=x=>.76-.012*Math.sin(x*5);
const hx2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,u)=>{const A=hx2(a),B=hx2(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')+')'};
function acacia(k,x,y,h,s,t,col){const{g}=k;g.save();g.strokeStyle=col;g.fillStyle=col;g.lineCap='round';g.lineWidth=h*.05;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-h*.02,y-h*.4,x+h*.04,y-h*.62);g.stroke();
  g.lineWidth=h*.03;for(const[dx,dy]of[[-.36,-.8],[.42,-.84],[.05,-.9]]){g.beginPath();g.moveTo(x+h*.03,y-h*.55);g.quadraticCurveTo(x+h*dx*.4,y-h*.72,x+h*dx,y+h*dy);g.stroke()}
  k.seed(Math.floor(s*1e4)+7);for(let i=0;i<9;i++){const cx=x+h*(-.55+1.1*i/8),cy=y-h*(.88+.05*k.rnd()-.05*Math.abs(i-4)/4),rx=h*(.18+.08*k.rnd()),ry=h*(.05+.025*k.rnd());g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,k.TAU);g.fill()}g.restore()}
function andromeda(k,x,y,r,a){const{g}=k;if(a<=0)return;g.save();g.globalAlpha*=a;g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(-.6);g.scale(1,.3);
  for(const[rr,al]of[[1,.18],[.55,.3],[.22,.55]]){const gr=g.createRadialGradient(0,0,0,0,0,r*rr);gr.addColorStop(0,`rgba(225,225,255,${al})`);gr.addColorStop(1,'rgba(200,210,255,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,r*rr,0,k.TAU);g.fill()}g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const n=k.sm(3,12,st);
  k.sky([[0,'#3b3f6b'],[.5,'#b58b8a'],[.8,'#f3a86e'],[1,'#ffd39a']],.66);
  const sx=W*.72+cam(.12),sy=H*(.55+.1*k.sm(0,8,st));k.sun(sx,sy,H*.035,'255,230,190','255,140,80',1-k.sm(4,8,st));
  g.save();g.globalAlpha=n;k.sky([[0,'#03051a'],[.55,'#0b1233'],[.85,'#1f2547'],[1,'#3a2f4a']],.66);g.restore();
  g.save();g.globalAlpha=k.sm(6,13,st);k.stars(t,300,.6,cam(.05),20,1);k.milkyWay(cam(.05),21,.06);g.restore();
  const AX=W*.66+cam(.05),AY=H*.2,aa=k.sm(9,13,st);andromeda(k,AX,AY,H*.12,aa);
  if(aa>0){const p=k.win(st,10,16,1,1.5);g.save();g.globalAlpha=p*.8;g.strokeStyle='rgba(255,210,122,.8)';g.lineWidth=1.5;g.setLineDash([4,5]);g.beginPath();g.arc(AX,AY,H*.07,0,k.TAU);g.stroke();g.restore()}
  k.ridge(x=>far(x)-.04*Math.max(0,Math.sin(x*2.2-.4)),mix('#6e5566','#1a1d33',n),cam(.15));k.ridge(far,mix('#4d3c4a','#141629',n),cam(.2));
  k.water(.655,.74,mix('#e9a978','#2a3152',n),mix('#3c2c3a','#0c0e1c',n),st,'255,205,150',22,.28*(1-n)+.05);
  if(n>.3){g.save();g.globalAlpha=(n-.3)*.5;k.reflection(AX,H*.69,W*.012,W*.004,'200,210,255',.6);g.restore()}
  acacia(k,W*.86+cam(.4),far(.86)*H+H*.08,H*.2,.4,t,mix('#3e2c33','#0f1120',n));
  k.ridge(bank,mix('#3a2a28','#11111c',n),cam(.55));
  g.fillStyle=mix('#4a372f','#191826',n);g.beginPath();g.ellipse(W*.53+cam(.6),bank(.53)*H+H*.06,H*.05,H*.022,0,0,k.TAU);g.fill();
  /* ciottoli della riva */
  k.seed(2025);g.fillStyle=mix('#4e3a33','#1c1b28',n);for(let i=0;i<40;i++){const x=k.rnd()*W+cam(.6),y=bank(x/W)*H+H*(.01+.08*k.rnd()),r=H*(.004+.008*k.rnd());g.beginPath();g.ellipse(x,y,r*1.4,r,0,0,k.TAU);g.fill()}
  /* l'ominino accovacciato che scheggia, poi alza gli occhi */
  const hx=W*.6+cam(.6),hy=bank(.6)*H+H*.065,hy2=0,hit=Math.max(0,Math.sin(st*5.2)),work=1-k.sm(11,13,st);
  k.ape(hx,hy,H*.3,t,{eretto:.72+.28*(1-work),braccia:work*(.25+.25*hit)+(1-work)*.08,passo:0,dir:-1,col:'#1c1311',rim:`rgba(255,200,140,${.85*(1-n)+.25})`,lunghe:.9});
  g.fillStyle=mix('#6a554a','#2a2835',n);g.beginPath();g.ellipse(hx-H*.065,hy-H*.03,H*.016,H*.01,0,0,k.TAU);g.fill();
  if(work>0){const ph=(st*5.2/Math.PI)%2;if(ph<.5){k.seed(Math.floor(st*5.2/Math.PI)+77);g.fillStyle=`rgba(255,235,200,${.8*work})`;for(let i=0;i<4;i++){const a=-Math.PI*(.15+.7*k.rnd()),d=H*.04*ph*2;g.beginPath();g.arc(hx-H*.065+Math.cos(a)*d,hy-H*.04+Math.sin(a)*d,1.5,0,k.TAU);g.fill()}}}
  g.fillStyle='#120c0b';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.25,H*.86,W*.5,H*.87,W*.68,H*.9);g.bezierCurveTo(W*.82,H*.92,W*.93,H*.89,W,H*.88);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.25*(1-n)+.1;k.motes(t,st,40,'255,210,160',201,.6,1);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.09,t,'#0a0707',40,3);k.grass(W*.75,W,H*1.0,H*.08,t,'#0a0707',35,5)}
}})();
window.PORTALE.prec='19_m33';window.PORTALE.succ='21_m92';
