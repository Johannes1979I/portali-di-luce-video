/* Portale 37 · WR 134 → Età del rame (≈ 4.000 a.C.): Uruk, la prima città */
window.PORTALE={
n:'37',nome:'WR 134',costellazione:'Costellazione del Cigno',distanza:'≈ 6.000 anni luce',scatto:'27 giugno 2026',scattoAnno:2026,
clip:{file:'../asset/37/scena.mp4',audio:'../asset/37/ambiente.m4a',x:[.35,.6]},
asset:'../asset/37/',fuoco:[.64,.45],zoom:2,
sottotitolo:'Dalla bolla soffiata da una stella enorme alla Mesopotamia, dove un villaggio diventa una delle prime città.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la bolla di WR 134: una stella così calda e violenta che il suo vento spinge via il gas tutto intorno.'],
anniFa:6000,arrivo:'Uruk: la luce di WR 134 parte',etichettaArrivo:'La luce di WR 134 parte',
dove:{tipo:'mappa',box:[40,28.4,50.6,35.4],punto:[45.64,31.32],etichetta:'qui: Uruk (Iraq)',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora il mare arrivava più vicino a Uruk.',nomi:[['Eufrate',42.6,32.3,'#bfe3ff'],['Tigri',45.2,33.4,'#bfe3ff'],['Golfo Persico',49,29.3,'#bfe3ff']]},
capScena:'Una delle prime città',epoca:'circa 4.000 a.C. · Uruk',
didascalie:['In Mesopotamia, tra il Tigri e l’Eufrate, il villaggio di Uruk cresce fino a diventare qualcosa di nuovo: una città.','Migliaia di persone vivono insieme: contadini, vasai, tessitori, sacerdoti. I canali portano l’acqua ai campi, le barche di canne portano le merci.','Su una grande terrazza di mattoni si alza un tempio bianco. Fra qualche secolo, qui, per contare il grano e le pecore, nascerà la scrittura.'],
frase:['«È… scrittura?»','«Non ancora. Ma è un ricordo che esce dalla testa di qualcuno e resta.»'],pagina:'265',capitolo:'Portale 37',
personaggi:{x:.16,u:.46,forma:.7,rimTop:'rgba(255,200,140,.95)',rimLow:'rgba(255,215,160,.9)'},
suono:{scena:[55,82.4,110,138.6,164.8],vento:.06,rombo:0,rumoreScena:['bandpass',2600,2400,3,.02,3,3]},
scienza:['Uruk, nel sud dell’attuale Iraq, è considerata una delle prime città della storia, forse la prima: tra il 4.000 e il 3.100 a.C. diventa un centro di decine di migliaia di abitanti, con mura lunghe quasi dieci chilometri.','Il «Tempio Bianco», intonacato di bianco su un’alta terrazza di mattoni crudi, risale a circa il 3.500 a.C.','A Uruk sono state trovate alcune delle più antiche tavolette scritte, di circa il 3.300–3.100 a.C.: sono conti di grano, birra e animali.'],
verifiche:['WR 134 è a circa 6.000 anni luce: la luce parte intorno al 3.975 a.C., all’inizio del «periodo di Uruk».','Il Tempio Bianco è di qualche secolo dopo (circa 3.500 a.C.): la scena mette insieme la città che cresce e il suo tempio. Anche le palle d’argilla con i segni sono di qualche secolo più tarde.','Il numero di abitanti è una stima degli archeologi; nel 4.000 a.C. la città era più piccola che alla fine del periodo.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
function barca(k,x,y,s,t,col,rim){const{g}=k;const b=Math.sin(t*1.3+x*.01)*s*.01;g.save();g.translate(x,y+b);g.fillStyle=col;g.beginPath();g.moveTo(-s*.5,-s*.12);g.quadraticCurveTo(-s*.46,s*.03,-s*.3,s*.04);g.lineTo(s*.3,s*.04);g.quadraticCurveTo(s*.46,s*.03,s*.5,-s*.12);g.quadraticCurveTo(s*.4,-s*.01,s*.3,-s*.01);g.lineTo(-s*.3,-s*.01);g.quadraticCurveTo(-s*.4,-s*.01,-s*.5,-s*.12);g.fill();
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(i*s*.07,-s*.01);g.lineTo(i*s*.07,s*.04);g.stroke()}
  const r=k.umano(s*.15,-s*.01,s*.42,t,{dir:-1,china:.15,a1:[1.4+.3*Math.sin(t*1.2),.2],a2:[1.6+.3*Math.sin(t*1.2),.1],veste:.7,col,rim});g.strokeStyle='#2a2018';g.lineWidth=2;g.beginPath();g.moveTo(r.mano1[0]+s*.1,r.mano1[1]-s*.25);g.lineTo(r.mano1[0]-s*.08,r.mano1[1]+s*.35);g.stroke();
  for(let i=0;i<3;i++){g.fillStyle='#4a3a26';g.beginPath();g.ellipse(-s*(.12+i*.1),-s*.04,s*.04,s*.035,0,0,k.TAU);g.fill()}g.restore()}
function casa(k,x,y,w,h,col,lit){const{g}=k;g.fillStyle=col;g.fillRect(x-w/2,y-h,w,h);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x+w*.25,y-h,w*.25,h);if(lit){g.fillStyle=lit;g.fillRect(x-w*.2,y-h*.55,w*.12,h*.22)}}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const d=k.sm(6,20,st);
  k.sky([[0,'#5a6c9a'],[.45,'#c4a08a'],[.78,'#f4b47a'],[1,'#ffd49a']],.64);g.save();g.globalAlpha=d*.55;k.sky([[0,'#141a40'],[.6,'#5a4060'],[1,'#a05a50']],.64);g.restore();
  g.save();g.globalAlpha=k.sm(12,20,st);k.stars(t,200,.45,cam(.05),370,1);g.restore();
  const sx=W*.3+cam(.1),sy=H*(.55+.08*k.sm(0,16,st));k.sun(sx,sy,H*.04,'255,236,200','255,160,90',1-k.sm(10,16,st));
  g.fillStyle='#b88a62';g.fillRect(0,H*.62,W,H*.38);
  /* la città: case di mattoni crudi, la terrazza e il Tempio Bianco */
  const TX=W*.66+cam(.22),TY=H*.62;k.seed(3975);
  for(let i=0;i<40;i++){const x=W*(.28+k.rnd()*.72)+cam(.22),y=TY+H*(.0+k.rnd()*.03),w=H*(.03+.03*k.rnd()),h=H*(.02+.02*k.rnd());casa(k,x,y,w,h,['#a8805a','#9a7452','#b48c66'][i%3],k.rnd()<.25?`rgba(255,180,90,${.3+.5*d})`:null)}
  g.fillStyle='#a07850';g.beginPath();g.moveTo(TX-H*.3,TY);g.lineTo(TX-H*.22,TY-H*.12);g.lineTo(TX+H*.22,TY-H*.12);g.lineTo(TX+H*.3,TY);g.fill();
  g.fillStyle='rgba(0,0,0,.16)';g.beginPath();g.moveTo(TX+H*.1,TY-H*.12);g.lineTo(TX+H*.22,TY-H*.12);g.lineTo(TX+H*.3,TY);g.lineTo(TX+H*.14,TY);g.fill();
  g.fillStyle='#8a6444';for(let i=0;i<7;i++){g.fillRect(TX-H*.04+i*H*.012,TY-H*.12+i*H*.017,H*.08-i*H*.024+H*.012*i,H*.004)}
  const wh=`rgb(${236-90*d|0},${226-90*d|0},${206-80*d|0})`;g.fillStyle=wh;g.fillRect(TX-H*.12,TY-H*.2,H*.24,H*.08);g.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<9;i++)g.fillRect(TX-H*.115+i*H*.028,TY-H*.2,H*.008,H*.08);
  g.fillStyle=`rgba(255,190,110,${.25+.6*d})`;g.fillRect(TX-H*.012,TY-H*.16,H*.024,H*.04);
  g.save();g.globalCompositeOperation='lighter';k.glow(TX,TY-H*.15,H*.08,'255,180,100',.15+.3*d);g.restore();
  /* le palme da dattero */
  for(const[x,h,s]of[[.06,.2,.1],[.3,.16,.3],[.44,.18,.5],[.94,.2,.7],[.86,.15,.9]])k.palm(W*x+cam(.3),H*.66,H*h,s,t,'#3a3428',.08);
  /* il canale con le barche di canne */
  k.water(.7,.82,'#c89a78','#4a3e4a',st,'255,210,160',22,.35*(1-d)+.1);
  barca(k,W*(.36+st*.008)+cam(.45),H*.77,H*.2,t,'#2a2018','rgba(255,200,140,.8)');barca(k,W*(.9-st*.006)+cam(.45),H*.735,H*.13,t+2,'#3a2e22','rgba(255,200,140,.6)');
  g.fillStyle='#6a5236';g.beginPath();g.moveTo(0,H*.84);g.bezierCurveTo(W*.3,H*.82,W*.6,H*.85,W,H*.83);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  /* chi porta le ceste sulla testa */
  for(let i=0;i<3;i++){const x=W*(.5+i*.08+st*.006)+cam(.55),r=k.umano(x,H*.9,H*.17,t,{dir:1,passo:st*3.2+i,cammina:.75,a1:[.2,.2],a2:[3.0,.2],veste:.9,capelli:.8,col:'#2a1e16',rim:'rgba(255,205,150,.85)'});g.fillStyle='#5a4228';g.beginPath();g.ellipse(r.testa[0],r.testa[1]-H*.025,H*.025,H*.014,0,0,k.TAU);g.fill()}
  k.grass(0,W,H*.86,H*.04,t,'#4a3e24',60,371);
  g.fillStyle='#1e180f';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.95);g.bezierCurveTo(W*.3,H*.93,W*.6,H*.96,W,H*.94);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,40,'255,230,190',372,.4,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.08,t,'#120e08',40,3);k.grass(W*.8,W,H*1.0,H*.07,t,'#120e08',30,5)}
}})();
window.PORTALE.prec='36_testa_scimmia';window.PORTALE.succ='38_tulipano';
