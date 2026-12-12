/* Portale 27 · NGC 281 Pacman → Neolitico (≈ 7.500 a.C.): Çatalhöyük, le case senza porte */
window.PORTALE={
n:'27',nome:'NGC 281 Pacman',costellazione:'Costellazione di Cassiopea',distanza:'≈ 9.500 anni luce',scatto:'22 maggio 2024',scattoAnno:2024,
clip:{file:'../asset/27/scena.mp4',audio:'../asset/27/ambiente.m4a',x:.5},
asset:'../asset/27/',fuoco:[.425,.522],zoom:2.2,
sottotitolo:'Dalla nebulosa Pacman a Çatalhöyük, un villaggio senza strade dove si entra in casa dal tetto.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la nebulosa Pacman: una nube di gas che brilla attorno a un ammasso di stelle giovani.'],
anniFa:9500,arrivo:'Neolitico: la luce di Pacman parte',etichettaArrivo:'La luce di Pacman parte',
dove:{tipo:'mappa',box:[25,33.5,42,42.5],punto:[32.83,37.67],etichetta:'qui: Çatalhöyük (Turchia)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Mediterraneo',30,34.6,'#bfe3ff'],['Mar Nero',34.5,42.2,'#bfe3ff'],['Anatolia',36.5,39.2,'#3b2a1a']]},
capScena:'Neolitico',epoca:'circa 7.500 a.C. · Çatalhöyük',
didascalie:['Nella piana di Konya, in Turchia, migliaia di persone vivono in case di mattoni crudi, attaccate l’una all’altra.','Non ci sono strade e non ci sono porte: si cammina sui tetti e si entra in casa da un buco, scendendo con una scala.','Dentro dipingono tori e avvoltoi. E forse un vulcano che erutta: potrebbe essere una delle prime mappe.'],
frase:['«Una città… sui tetti!»','«Il tetto era la piazza. Le scale erano le porte.»'],pagina:'240',capitolo:'Capitolo VIII',
personaggi:{x:.17,u:.47,forma:.6,rimTop:'rgba(255,195,140,.95)',rimLow:'rgba(255,215,160,.9)'},
suono:{scena:[69.3,103.8,138.6,174.6,207.7],vento:.06,rombo:0,rumoreScena:['bandpass',1200,1000,1.5,.018,3,3]},
scienza:['Çatalhöyük, nella piana di Konya (Turchia), fu abitata da circa 7.100 a 5.950 a.C.: vi vissero fino a qualche migliaio di persone.','Le case non avevano porte: si entrava da un’apertura nel tetto, con una scala di legno. I tetti facevano da strade e da piazze.','Una pittura murale con una fila di case e un monte a due punte è stata letta come una mappa del villaggio con il vulcano Hasan Dağı; altri studiosi pensano che sia solo una decorazione.'],
verifiche:['NGC 281 è a circa 9.200–9.500 anni luce: la luce parte intorno al 7.500 a.C., all’inizio della storia di Çatalhöyük (gli strati più antichi sono di poco successivi, dentro l’incertezza).','La «mappa» con il vulcano è un’ipotesi: il video dice «forse».'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
function casa(k,x,y,w,h,d,top,front,side,hole,t,sd){const{g}=k;g.fillStyle=front;g.fillRect(x,y-h,w,h);g.fillStyle=side;g.beginPath();g.moveTo(x+w,y-h);g.lineTo(x+w+d*.6,y-h-d*.4);g.lineTo(x+w+d*.6,y-d*.4);g.lineTo(x+w,y);g.fill();
  g.fillStyle=top;g.beginPath();g.moveTo(x,y-h);g.lineTo(x+d*.6,y-h-d*.4);g.lineTo(x+w+d*.6,y-h-d*.4);g.lineTo(x+w,y-h);g.fill();
  if(hole){const hx=x+w*.45,hy=y-h-d*.2;g.fillStyle='#1d120c';g.beginPath();g.ellipse(hx,hy,w*.09,d*.07,0,0,k.TAU);g.fill();g.strokeStyle='#3a2616';g.lineWidth=Math.max(1.5,w*.02);g.beginPath();g.moveTo(hx-w*.04,hy+d*.03);g.lineTo(hx-w*.05,hy-h*.35);g.moveTo(hx+w*.04,hy+d*.03);g.lineTo(hx+w*.03,hy-h*.35);for(let i=1;i<4;i++){g.moveTo(hx-w*.045,hy-h*.09*i);g.lineTo(hx+w*.035,hy-h*.09*i)}g.stroke();
    if(hole===2){g.save();g.globalAlpha=.35;k.plume(hx,hy-h*.3,t*.6+Math.abs(sd),10,.04,.15,.25,Math.abs(sd)+1);g.restore()}}}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#3d4f80'],[.45,'#b8949a'],[.78,'#f4b07a'],[1,'#ffd9a2']],.62);
  const sx=W*.15+cam(.1),sy=H*(.5+.06*k.sm(0,20,st));k.sun(sx,sy,H*.035,'255,236,200','255,150,90',.95);
  /* Hasan Dağı, il vulcano a due punte */
  const vx=W*.72+cam(.14);g.fillStyle='#8a7488';g.beginPath();g.moveTo(vx-W*.32,H*.6);g.lineTo(vx-W*.06,H*.37);g.lineTo(vx-W*.035,H*.4);g.lineTo(vx+W*.0,H*.33);g.lineTo(vx+W*.03,H*.36);g.lineTo(vx+W*.3,H*.6);g.fill();
  g.fillStyle='rgba(255,240,235,.55)';g.beginPath();g.moveTo(vx-W*.07,H*.385);g.lineTo(vx-W*.06,H*.37);g.lineTo(vx-W*.035,H*.4);g.lineTo(vx,H*.33);g.lineTo(vx+W*.03,H*.36);g.lineTo(vx+W*.045,H*.38);g.lineTo(vx+W*.01,H*.375);g.lineTo(vx-W*.03,H*.41);g.closePath();g.fill();
  g.save();g.globalAlpha=.25;k.plume(vx,H*.33,st,14,.08,.14,.25,271);g.restore();
  k.ridge(x=>.6-.008*Math.sin(x*9),'#a08060',cam(.2));
  /* il villaggio a nido d'ape, file dal fondo al davanti */
  k.seed(7500);const rows=[[.6,.055,'#c9a070','#a07a52','#8a6444'],[.65,.065,'#c39868','#98714a','#82603f'],[.71,.08,'#bb905f','#8d6843','#765638'],[.78,.1,'#b0855a','#7f5c3a','#6a4c31']];
  rows.forEach(([y,s,tp,fr,sd2],r)=>{let x=-W*.05+cam(.3+r*.1)-k.rnd()*W*.05;while(x<W*1.05){const w=s*H*(1.1+.6*k.rnd()),h=s*H*(.55+.35*k.rnd()),hole=k.rnd()<.55?(k.rnd()<.35?2:1):0;casa(k,x,y*H+(k.rnd()-.5)*H*.008,w,h,s*H*.6,tp,fr,sd2,hole,t,r*10+Math.floor(x));x+=w*(.98+.06*k.rnd())}});
  /* gente sui tetti */
  const P=[[.42,.74,.075,1,0],[.47,.74,.07,-1,1],[.6,.665,.055,1,2],[.83,.6,.045,-1,3]];
  for(const[x,y,s,d,i]of P){const walk=i===0?1:0,xx=W*x+cam(.6)+(walk?st*W*.008:0);k.umano(xx,H*y,H*s*2.2,t,{dir:d,passo:st*3.5+i,cammina:walk?.8:0,a1:[.15,.1],a2:i===3?[2.2,.2]:[.2,.3],veste:.7,capelli:i%2?.8:.3,col:'#2a1a10',rim:'rgba(255,210,150,.85)'})}
  /* chi sale dalla scala */
  const cl2=k.sm(9,14,st);k.umano(W*.3+cam(.6),H*(.795+.06*(1-cl2)),H*.15,t,{dir:1,a1:[2.6,.2],a2:[2.4*(1-cl2)+.2,.2],veste:.6,col:'#2a1a10',rim:'rgba(255,210,150,.85)'});
  for(let i=0;i<2;i++){const fx=((st*.015+i*.5)%1.2-.1)*W,fy=H*(.2+.06*i)+Math.sin(st*.7+i)*H*.02;k.flyer(fx,fy,H*.03,t+i,'#3b2a2a',1.1)}
  g.fillStyle='#24160d';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.9);g.bezierCurveTo(W*.3,H*.88,W*.6,H*.9,W,H*.89);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,50,'255,215,170',273,.6,1);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.28,H*1.0,H*.08,t,'#120b07',40,3);k.grass(W*.78,W,H*1.0,H*.08,t,'#120b07',35,5)}
}})();
window.PORTALE.prec='26_ragno';window.PORTALE.succ='28_doppio_ammasso';
