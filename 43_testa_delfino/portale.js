/* Portale 43 · Sh2-308 Testa di Delfino → circa 3.100 a.C.: Narmer riunisce l'Alto e il Basso Egitto */
window.PORTALE={
n:'43',nome:'Sh2-308 Testa di Delfino',costellazione:'Costellazione del Cane Maggiore',distanza:'≈ 5.200 anni luce',scatto:'20 febbraio 2026',scattoAnno:2026,
clip:{file:'../asset/43/scena.mp4',audio:'../asset/43/ambiente.m4a',x:[.45,.7]},
asset:'../asset/43/',fuoco:[.5,.5],zoom:2.2,
sottotitolo:'Dalla bolla della Testa di Delfino alle rive del Nilo, dove un re porta prima una corona, poi l’altra.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Testa di Delfino: una bolla di gas soffiata dal vento di una stella caldissima.'],
anniFa:5200,arrivo:'Egitto: la luce della Testa di Delfino parte',etichettaArrivo:'La luce della Testa di Delfino parte',
dove:{tipo:'mappa',box:[27.6,22.2,35.4,32.6],punto:[32.78,25.1],etichetta:'qui: Nekhen (Ieracompoli), Alto Egitto',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Nilo',30.6,27.6,'#bfe3ff'],['Mar Rosso',34.4,26.4,'#bfe3ff'],['Mediterraneo',29.6,32.1,'#bfe3ff']]},
capScena:'Le due corone',epoca:'circa 3.100 a.C. · Egitto',
didascalie:['Lungo il Nilo ci sono due regni: l’Alto Egitto, a sud, e il Basso Egitto, sul delta. Ognuno ha la sua corona: una bianca, una rossa.','Intorno al 3.100 a.C. un re dell’Alto Egitto, Narmer, li riunisce. Sulla sua «tavolozza» di pietra porta prima una corona, poi l’altra.','Nasce l’Egitto dei faraoni, che durerà tremila anni. E proprio in questi secoli si comincia a scrivere con i geroglifici.'],
frase:['«Due corone su una testa sola.»','«E tremila anni di faraoni. Le piramidi arriveranno fra cinque secoli.»'],pagina:'293',capitolo:'Portale 43',
personaggi:{x:.15,u:.45,forma:.72,rimTop:'rgba(255,210,150,.95)',rimLow:'rgba(255,220,170,.9)'},
suono:{vento:.06,rombo:0,rumoreScena:['lowpass',600,500,.6,.04,3,3]},
scienza:['La «tavolozza di Narmer», trovata a Nekhen (Ieracompoli) nel 1898, mostra il re con la corona bianca dell’Alto Egitto su un lato e con la corona rossa del Basso Egitto sull’altro. Oggi è al Museo Egizio del Cairo.','Narmer è considerato il primo re dell’Egitto unito, intorno al 3.100 a.C.: l’inizio della I dinastia.','Sulla tavolozza ci sono anche alcuni dei più antichi geroglifici, tra cui il nome del re: un pesce gatto (nar) e uno scalpello (mer).'],
verifiche:['Sh2-308 è a circa 5.200 anni luce: la luce parte intorno al 3.175 a.C., negli anni dell’unificazione.','Come sia avvenuta l’unificazione (guerra, alleanze, un processo lungo) è discusso: la tavolozza è un’immagine celebrativa, non una cronaca.','La processione sul fiume è disegnata liberamente.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
function corone(k,x,y,s,u,rim){const{g}=k;/* u: 0 = corona bianca, 1 = corona rossa */
  if(u<1){g.save();g.globalAlpha*=1-u;g.fillStyle='#ece6d6';g.beginPath();g.moveTo(x-s*.05,y);g.quadraticCurveTo(x-s*.06,y-s*.12,x-s*.025,y-s*.17);g.quadraticCurveTo(x,y-s*.22,x+s*.025,y-s*.17);g.quadraticCurveTo(x+s*.06,y-s*.12,x+s*.05,y);g.fill();g.strokeStyle=rim;g.lineWidth=1.5;g.stroke();g.restore()}
  if(u>0){g.save();g.globalAlpha*=u;g.fillStyle='#b8342a';g.beginPath();g.moveTo(x-s*.055,y);g.lineTo(x-s*.055,y-s*.07);g.lineTo(x+s*.03,y-s*.07);g.lineTo(x+s*.045,y-s*.2);g.lineTo(x+s*.065,y-s*.2);g.lineTo(x+s*.06,y);g.fill();g.strokeStyle='#d8b060';g.lineWidth=Math.max(1.2,s*.008);g.beginPath();g.moveTo(x+s*.0,y-s*.07);g.quadraticCurveTo(x-s*.04,y-s*.14,x-s*.01,y-s*.15);g.stroke();g.restore()}}
function barca(k,x,y,s,t,col,rim){const{g}=k;const b=Math.sin(t*1.1)*s*.008;g.save();g.translate(x,y+b);g.fillStyle=col;g.beginPath();g.moveTo(-s*.55,-s*.14);g.quadraticCurveTo(-s*.45,s*.04,-s*.2,s*.05);g.lineTo(s*.25,s*.05);g.quadraticCurveTo(s*.5,s*.04,s*.55,-s*.16);g.quadraticCurveTo(s*.4,-s*.01,s*.2,-s*.01);g.lineTo(-s*.2,-s*.01);g.quadraticCurveTo(-s*.42,-s*.01,-s*.55,-s*.14);g.fill();
  g.fillRect(-s*.12,-s*.11,s*.2,s*.1);g.strokeStyle=rim;g.lineWidth=1;g.strokeRect(-s*.12,-s*.11,s*.2,s*.1);
  g.strokeStyle=col;g.lineWidth=Math.max(1,s*.008);for(let i=0;i<6;i++){const a=Math.sin(t*1.6+i*.2)*.3;g.beginPath();g.moveTo(-s*.3+i*s*.11,-s*.0);g.lineTo(-s*.3+i*s*.11-Math.sin(a+.4)*s*.12,s*.12);g.stroke()}g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const day=k.sm(0,12,st);
  k.sky([[0,'#28366a'],[.5,'#9a86a6'],[.82,'#f0a878'],[1,'#ffc890']],.6);g.save();g.globalAlpha=day;k.sky([[0,'#5e86c0'],[.5,'#b6bcc8'],[.85,'#f2d2a4'],[1,'#f8dcae']],.6);g.restore();
  g.save();g.globalAlpha=1-k.sm(0,6,st);k.stars(t,200,.45,cam(.05),430,1);g.restore();
  const sx=W*.72+cam(.08),sy=H*(.58-.18*k.ease(k.sm(0,18,st)));k.sun(sx,sy,H*.04,'255,240,205','255,170,100',1);
  /* le falesie del deserto orientale */
  k.ridge(x=>.56-.03*Math.min(1,Math.max(0,Math.sin(x*2.2+.4))*3)-.006*Math.sin(x*21),'#b08a68',cam(.1),4);
  g.fillStyle='rgba(255,200,150,.18)';g.fillRect(0,H*.5,W,H*.06);
  k.water(.58,.74,'#e0b48a','#4a6a7a',st,'255,220,170',26,.35);
  /* papiro e palme sulla riva */
  for(let i=0;i<16;i++){const x=W*(i*.065)+cam(.3);for(let j=0;j<5;j++){const a=-.3+j*.15+.03*Math.sin(t*1.2+i+j),h=H*(.06+.015*((i+j)%3));g.strokeStyle='#3a4a26';g.lineWidth=1.3;g.beginPath();g.moveTo(x,H*.745);g.lineTo(x+Math.sin(a)*h,H*.745-Math.cos(a)*h);g.stroke();g.fillStyle='#4a5a2a';g.beginPath();g.arc(x+Math.sin(a)*h,H*.745-Math.cos(a)*h,H*.008,0,k.TAU);g.fill()}}
  for(const[x,h,s]of[[.08,.2,.1],[.3,.17,.3],[.9,.22,.7]])k.palm(W*x+cam(.3),H*.76,H*h,s,t,'#3a3424',.1);
  barca(k,W*(.4+st*.006)+cam(.4),H*.66,H*.32,t,'#3a2a1a','rgba(255,210,160,.7)');
  g.fillStyle='#c09a6a';g.beginPath();g.moveTo(0,H*.76);g.bezierCurveTo(W*.3,H*.75,W*.6,H*.77,W,H*.76);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  /* la processione: portatori di stendardi e il re */
  const crown=k.ease(k.sm(8.5,11,st)),q=k.cl(st/20,0,1),rim='rgba(255,220,170,.9)';
  for(let i=0;i<4;i++){const x=W*(.36+i*.07+.06*q)+cam(.55),r=k.umano(x,H*.9,H*.17,t,{dir:1,passo:st*2.4+i,cammina:.6,a1:[.2,.2],a2:[2.7,.1],veste:.4,col:'#2a1e14',rim});
    g.strokeStyle='#2a1e14';g.lineWidth=2;g.beginPath();g.moveTo(r.mano2[0],r.mano2[1]+H*.04);g.lineTo(r.mano2[0],r.mano2[1]-H*.08);g.stroke();g.fillStyle='#2a1e14';g.beginPath();g.ellipse(r.mano2[0],r.mano2[1]-H*.095,H*.014,H*.018,0,0,k.TAU);g.fill()}
  const KX=W*(.7+.06*q)+cam(.55),KY=H*.92,kr=k.umano(KX,KY,H*.26,t,{dir:1,passo:st*2.4,cammina:.5,a1:[.2,.2],a2:[1.2,-.3],veste:.4,capelli:0,col:'#241a12',rim});
  corone(k,kr.testa[0],kr.testa[1]-H*.012,H*.26,crown,rim);
  g.strokeStyle='#4a3420';g.lineWidth=3;g.beginPath();g.moveTo(kr.mano2[0],kr.mano2[1]);g.lineTo(kr.mano2[0]+H*.05,kr.mano2[1]-H*.06);g.stroke();g.fillStyle='#d8c8a8';g.beginPath();g.arc(kr.mano2[0]+H*.055,kr.mano2[1]-H*.065,H*.012,0,k.TAU);g.fill();
  /* dietro il re, il portatore di sandali */
  k.umano(KX-H*.11,KY,H*.15,t,{dir:1,passo:st*2.4+1,cammina:.5,a1:[.2,.2],a2:[1.3,.5],veste:.4,col:'#2a1e14',rim});
  g.fillStyle='#8a6a40';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,40,'255,235,200',432,.4,.8);g.restore()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='42_rosetta';window.PORTALE.succ='44_crescent';
