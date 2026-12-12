/* Portale 44 · NGC 6888 Crescent → circa 3.000 a.C.: il primo cerchio di Stonehenge */
window.PORTALE={
n:'44',nome:'NGC 6888 Nebulosa Crescent',costellazione:'Costellazione del Cigno',distanza:'≈ 5.000 anni luce',scatto:'26 luglio 2026',scattoAnno:2026,
clip:{file:'../asset/44/scena.mp4',audio:'../asset/44/ambiente.m4a',x:.48},
asset:'../asset/44/',fuoco:[.5,.5],zoom:2.2,
sottotitolo:'Dalla Nebulosa Crescent a una pianura dell’Inghilterra, dove si scava il primo cerchio di Stonehenge.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Crescent: un guscio di gas soffiato da una stella gigante che sta per esplodere.'],
anniFa:5000,arrivo:'La luce della Crescent parte',etichettaArrivo:'La luce della Crescent parte',
dove:{tipo:'mappa',box:[-6.4,49.6,2.2,54.2],punto:[-1.826,51.179],etichetta:'qui: Stonehenge (Inghilterra)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Inghilterra',-1,52.8,'#3b2a1a'],['Galles',-3.9,52.3,'#3b2a1a'],['Manica',-2.4,50.2,'#bfe3ff']]},
capScena:'Il primo cerchio',epoca:'circa 3.000 a.C. · Stonehenge',
didascalie:['Nella piana di Salisbury, in Inghilterra, si scava un grande cerchio: un fossato e un terrapieno bianco di gesso, largo più di cento metri.','Si scava con picconi fatti di corna di cervo. Dentro il cerchio si piantano pali, o forse le prime pietre, in 56 buche.','Le grandi pietre arriveranno cinque secoli dopo. Alcune verranno da più di 200 chilometri, dalle colline del Galles.'],
frase:['«Stonehenge… senza le pietre?»','«Prima viene il cerchio. Le cose grandi cominciano sempre da un segno per terra.»'],pagina:'370',capitolo:'Portale 44',
personaggi:{x:.15,u:.45,forma:.72,rimTop:'rgba(255,195,150,.95)',rimLow:'rgba(255,210,170,.9)'},
suono:{vento:.12,rombo:0,rumoreScena:['bandpass',3000,2600,3,.015,3,3]},
scienza:['La prima Stonehenge, intorno al 3.000 a.C., era un recinto circolare di circa 110 metri: un fossato e un terrapieno di gesso, con 56 buche lungo il bordo (le «buche di Aubrey»).','Nel fossato sono stati trovati picconi di corna di cervo usati per scavare: alcuni sono serviti a datare il monumento.','I grandi blocchi di arenaria (i sarsen) arrivano verso il 2.500 a.C.; le «pietre blu» vengono dalle colline di Preseli, in Galles, a circa 225 km.'],
verifiche:['NGC 6888 è a circa 5.000 anni luce: la luce parte intorno al 2.975 a.C., quando si scava il primo cerchio.','Che nelle buche di Aubrey ci fossero già alcune pietre blu è un’ipotesi di alcuni archeologi: per questo il video dice «pali, o forse le prime pietre».','La scena del cantiere è ricostruita liberamente.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const hx2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,u)=>{const A=hx2(a),B=hx2(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')+')'};
return{
disegna(k,t,st,cam){const{g,W,H}=k;const d=k.sm(4,18,st);
  k.sky([[0,'#4a6290'],[.5,'#b0a0a8'],[.82,'#f2b080'],[1,'#ffd09a']],.6);g.save();g.globalAlpha=d*.6;k.sky([[0,'#121a40'],[.6,'#4a3a58'],[1,'#a05a50']],.6);g.restore();
  g.save();g.globalAlpha=k.sm(12,19,st);k.stars(t,220,.5,cam(.05),440,1);g.restore();
  g.save();g.globalAlpha=.45;k.cloudBand(.32,.05,'rgba(255,215,190,.8)',cam(.06),st,441,14);g.restore();
  k.sun(W*.25+cam(.1),H*(.54+.08*k.sm(0,16,st)),H*.035,'255,236,200','255,160,90',1-k.sm(12,17,st));
  k.ridge(x=>.6-.008*Math.sin(x*3+1),mix('#6a7a5a','#1a1e24',d),cam(.12));g.fillStyle=mix('#7a8a52','#1e2418',d);g.fillRect(0,H*.6,W,H*.4);
  /* il cerchio: fossato e terrapieno di gesso, in prospettiva */
  const CX=W*.58+cam(.3),CY=H*.72,RX=W*.36,RY=H*.075,prog=k.sm(0,18,st)*.35+.65;
  g.strokeStyle=mix('#f0ece0','#7a7a84',d*.8);g.lineWidth=H*.022;g.beginPath();g.ellipse(CX,CY,RX,RY,0,Math.PI*.98,Math.PI*.98+k.TAU*prog);g.stroke();
  g.strokeStyle=mix('#3a3a28','#0e1014',d);g.lineWidth=H*.012;g.beginPath();g.ellipse(CX,CY,RX*1.07,RY*1.12,0,Math.PI*.98,Math.PI*.98+k.TAU*prog);g.stroke();
  /* i 56 pali dentro il cerchio */
  for(let i=0;i<56;i++){const a=i/56*k.TAU,x=CX+Math.cos(a)*RX*.9,y=CY+Math.sin(a)*RY*.9,s=.6+.4*(Math.sin(a)+1)/2;if(i/56>prog+.05)continue;g.fillStyle=mix('#4a3a2a','#141218',d);g.fillRect(x-1.5*s,y-H*.035*s,3*s,H*.035*s)}
  /* chi scava con i picconi di corno, e chi porta il gesso */
  for(let i=0;i<5;i++){const a=Math.PI*(.15+i*.16),x=CX+Math.cos(a)*RX*1.02+cam(.2),y=CY+Math.sin(a)*RY*1.05+H*.02,dig=Math.max(0,Math.sin(st*3.2+i*1.3)),s=H*(.13+.05*Math.sin(a));
    const r=k.umano(x,y,s,t,{dir:i%2?-1:1,china:.3+.25*dig,a1:[2.6-1.6*dig,.2],a2:[2.4-1.5*dig,.3],veste:.5,col:mix('#2a2018','#0e0c10',d),rim:`rgba(255,${210-50*d|0},${160-20*d|0},${.85-.4*d})`});
    g.strokeStyle='#d8ccb4';g.lineWidth=2;g.beginPath();g.moveTo(r.mano1[0],r.mano1[1]);g.lineTo(r.mano1[0]+(i%2?-1:1)*s*.18,r.mano1[1]+s*.12*(1-dig)-s*.15*dig);g.stroke()}
  const q=(st*.07)%1;for(let i=0;i<2;i++){const u=(q+i*.5)%1,x=W*(.95-.3*u)+cam(.45);const r=k.umano(x,H*.86,H*.16,t,{dir:-1,passo:st*3+i,cammina:.7,a1:[.3,.2],a2:[2.8,.2],veste:.6,col:mix('#2a2018','#0e0c10',d),rim:`rgba(255,210,160,${.85-.4*d})`});g.fillStyle='#e8e0cc';g.beginPath();g.ellipse(r.testa[0],r.testa[1]-H*.02,H*.022,H*.012,0,0,k.TAU);g.fill()}
  /* un fuoco al tramonto */
  const fx=W*.45+cam(.4),fy=H*.83,f=.85+.15*Math.sin(t*9);g.save();g.globalCompositeOperation='lighter';k.glow(fx,fy-H*.02,H*.12*f,'255,150,60',.15+.45*d);for(let i=0;i<3;i++){const ph=t*2.7+i,hh=H*(.03+.01*Math.sin(ph*1.7));g.fillStyle=`rgba(255,${170+20*i},80,.6)`;g.beginPath();g.moveTo(fx-H*.01+i*H*.008,fy);g.quadraticCurveTo(fx-H*.012+i*H*.008+Math.sin(ph)*H*.004,fy-hh*.6,fx-H*.006+i*H*.008,fy-hh);g.quadraticCurveTo(fx-H*.003+i*H*.008,fy-hh*.5,fx+i*H*.008,fy);g.fill()}g.restore();
  g.fillStyle=mix('#3a4224','#0a0c0a',d);g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.93);g.bezierCurveTo(W*.3,H*.91,W*.6,H*.94,W,H*.92);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,40,'255,235,210',442,.5,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.35,H*1.0,H*.09,t,'#0a0c08',50,3);k.grass(W*.78,W,H*1.0,H*.08,t,'#0a0c08',35,5)}
}})();
window.PORTALE.prec='43_testa_delfino';window.PORTALE.succ='45_laguna_trifida';
