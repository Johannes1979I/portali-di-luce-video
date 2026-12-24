/* Portale 07 · NGC 4565 → Eocene (≈ 40 milioni di anni fa): il Basilosaurus nel mare che copriva l'Egitto */
window.PORTALE={
n:'07',nome:'NGC 4565',costellazione:'Costellazione della Chioma di Berenice',distanza:'≈ 40 milioni di anni luce',scatto:'3 gennaio 2024',scattoAnno:2024,
clip:{file:'../asset/07/scena.mp4',audio:'../asset/07/ambiente.m4a',x:.48},
asset:'../asset/07/',fuoco:[.49,.485],zoom:2.4,
sottotitolo:'Dalla Galassia Ago al mare che copriva il deserto egiziano: una balena che ha ancora i piedi.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la luce di NGC 4565, la Galassia Ago: la vediamo di taglio.'],
anniFa:40e6,arrivo:'Eocene: la luce di NGC 4565 parte',etichettaArrivo:'La luce di NGC 4565 parte',
dove:{tipo:'mappa',box:[22,22,38,35],punto:[30.03,29.27],etichetta:'qui, oggi, Wadi Al-Hitan (Egitto)',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora qui c’era il mare della Tetide.',nomi:[['Mediterraneo',27,33.6,'#bfe3ff'],['Egitto',28,26,'#3b2a1a'],['Mar Rosso',36.2,24.2,'#bfe3ff']]},
capScena:'Eocene',epoca:'40 milioni di anni fa · Eocene',
didascalie:['Dove oggi c’è il deserto egiziano si stende il mare caldo della Tetide.','Nuota il Basilosaurus, lungo come un autobus e mezzo. Ha ancora due zampette posteriori, minuscole.','Intanto, lontano, l’India spinge contro l’Asia: l’Himalaya comincia a sollevarsi.'],
frase:['«Ha ancora i piedi!»','«Gli sono rimasti dalla terra. La storia lascia sempre una traccia.»'],pagina:'138',capitolo:'Capitolo VII',
personaggi:{x:.24,u:.44,y:1.02,forma:.1},
suono:{scena:[58.27,87.31,116.5,155.6,174.6],vento:.04,rombo:0,rumoreScena:['lowpass',420,380,.5,.09,3,3]},
scienza:['Wadi Al-Hitan, la «Valle delle balene», è un sito Patrimonio dell’Umanità UNESCO nel deserto egiziano.','Lì si trovano centinaia di scheletri di balene antiche, tra cui il Basilosaurus, lungo fino a circa 18 metri.','Le sue zampe posteriori erano lunghe circa mezzo metro: non servivano più per camminare.'],
verifiche:['NGC 4565 è a circa 40 milioni di anni luce; i fossili di Wadi Al-Hitan hanno circa 40–37 milioni di anni.','Lo scontro India-Asia è cominciato circa 50 milioni di anni fa ed è ancora in corso: la frase «comincia a sollevarsi» è una semplificazione accettabile.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const WL=.46;
function basilo(k,x,y,L,t){const{g}=k;const N=40,top=[],bot=[];
  const th=u=>L*.06*Math.pow(Math.sin(Math.PI*Math.min(1,(u+.08)/1.08)),.55)*(1-u*.55);
  const yy=u=>Math.sin(u*5-t*2.2)*L*.025*(.2+u);
  for(let i=0;i<=N;i++){const u=i/N,px=u*L,py=yy(u),w=th(u);top.push([px,py-w]);bot.push([px,py+w*.85])}
  g.save();g.translate(x,y);
  const body=new Path2D();body.moveTo(-L*.12,L*.004);body.lineTo(top[0][0],top[0][1]);for(const p of top)body.lineTo(p[0],p[1]);
  const tx=L,ty=yy(1);body.lineTo(tx+L*.05,ty-L*.035);body.lineTo(tx+L*.03,ty);body.lineTo(tx+L*.05,ty+L*.035);
  for(let i=N;i>=0;i--)body.lineTo(bot[i][0],bot[i][1]);body.lineTo(-L*.02,L*.03);body.lineTo(-L*.11,L*.012);body.closePath();
  g.fillStyle='#1d3b4d';g.fill(body);
  g.save();g.clip(body);g.fillStyle='rgba(170,235,255,.28)';g.fillRect(-L*.2,-L*.2,L*1.4,L*.2-L*.032);g.restore();
  g.strokeStyle='rgba(190,245,255,.55)';g.lineWidth=2;g.beginPath();for(const p of top)g.lineTo(p[0],p[1]);g.stroke();
  const fx=L*.14,fy=yy(.14)+th(.14)*.6,fa=.5+Math.sin(t*2.2)*.15;g.fillStyle='#173241';g.beginPath();g.ellipse(fx+Math.cos(fa)*L*.04,fy+Math.sin(fa)*L*.04,L*.045,L*.012,fa,0,7);g.fill();
  const hx=L*.64,hy=yy(.64)+th(.64)*.8;g.strokeStyle='#2a5266';g.lineWidth=Math.max(1.5,L*.004);for(const d of[0,L*.01]){g.beginPath();g.moveTo(hx+d,hy);g.lineTo(hx+d+L*.008,hy+L*.016);g.lineTo(hx+d+L*.016,hy+L*.017);g.stroke()}
  g.fillStyle='rgba(255,235,190,.9)';g.beginPath();g.arc(L*.005,-L*.008,Math.max(1.5,L*.004),0,7);g.fill();
  g.strokeStyle='rgba(10,25,35,.6)';g.lineWidth=1;g.beginPath();g.moveTo(-L*.11,L*.011);g.lineTo(L*.02,L*.015);g.stroke();
  g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#3b5d8f'],[.55,'#9fb6c4'],[.88,'#f5d7a4'],[1,'#ffe8bd']],WL+.02);
  const sx=W*.66+cam(.12),sy=H*(WL-.12);k.sun(sx,sy,H*.03,'255,248,225','255,205,140',.9);k.cloudBand(.18,.05,'rgba(255,245,230,.25)',cam(.12),st,14,9);
  const sea=g.createLinearGradient(0,H*WL,0,H);sea.addColorStop(0,'#4fb0b8');sea.addColorStop(.4,'#21768f');sea.addColorStop(1,'#0a2b42');g.fillStyle=sea;g.fillRect(0,H*WL,W,H*(1-WL));
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const x=((i*.13+st*.004)%1)*W;const gr=g.createLinearGradient(x,H*WL,x+W*.08,H);gr.addColorStop(0,'rgba(190,245,255,.11)');gr.addColorStop(1,'rgba(190,245,255,0)');g.fillStyle=gr;g.beginPath();g.moveTo(x,H*WL);g.lineTo(x+W*.03,H*WL);g.lineTo(x+W*.12,H);g.lineTo(x+W*.06,H);g.fill()}g.restore();
  g.fillStyle='#c9b48a';g.globalAlpha=.35;g.beginPath();g.moveTo(W*.3,H);for(let x=W*.3;x<=W;x+=10)g.lineTo(x,H*(.95+.02*Math.sin(x*.01)));g.lineTo(W,H);g.fill();g.globalAlpha=1;
  for(let i=0;i<10;i++){const x=(.36+i*.065)*W+cam(.7),y=H*(.955+.015*Math.sin(i*2));g.strokeStyle='rgba(60,120,100,.7)';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.sin(t+i)*8,y-H*.04,x+Math.sin(t*1.2+i)*12,y-H*.08);g.stroke()}
  k.fishes(t,W*.32,H*.55,W,H*.7,22,'rgba(220,240,255,.75)',71,.9);
  {const L=W*.55;basilo(k,W*(1.02-st*.04),H*.74+Math.sin(st*.5)*H*.01,L,t)}
  k.fishes(t*.9,W*.4,H*.8,W,H*.92,12,'rgba(255,210,130,.8)',81,1.3);
  g.strokeStyle='rgba(255,245,225,.6)';g.lineWidth=2;g.beginPath();for(let x=0;x<=W;x+=10)g.lineTo(x,H*WL+Math.sin(x*.02+t*1.5)*2);g.stroke();
  g.fillStyle='#3a2c2a';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.43);g.bezierCurveTo(W*.08,H*.42,W*.18,H*.44,W*.28,H*.5);g.bezierCurveTo(W*.33,H*.6,W*.36,H*.8,W*.38,H);g.fill();
  for(const[x,h,s]of[[.03,.22,.2],[.1,.27,.6],[.18,.2,.4]])k.palm(x*W+cam(.2),H*(.43+x*.1),h*H,s,t,'#3a2c2a',.12);
  for(let i=0;i<3;i++){const q=((st*.02+i*.4)%1.3)-.15;k.flyer(W*(1.05-q),H*(.12+.05*i),H*.018,t*1.4+i,'#4b4a5c',4)}
  k.motes(t,st,25,'210,245,255',37,.25,.8)},
primoPiano(k,t,st,cam){const{W,H}=k;k.fern(W*.02+cam(1),H*1.01,H*.18,.2,t,'#1a1312')}
}})();
window.PORTALE.prec='06_ngc3718';window.PORTALE.succ='08_ngc3628';
