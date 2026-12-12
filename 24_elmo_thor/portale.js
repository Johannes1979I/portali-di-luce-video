/* Portale 24 · NGC 2359 Elmo di Thor → Epigravettiano (≈ 12.000 a.C.): la sepoltura del cacciatore di Riparo Villabruna (Belluno) */
window.PORTALE={
n:'24',nome:'NGC 2359 Elmo di Thor',costellazione:'Costellazione del Cane Maggiore',distanza:'≈ 14.000 anni luce (stima incerta)',scatto:'23 maggio 2024',scattoAnno:2024,
clip:{file:'../asset/24/scena.mp4',audio:'../asset/24/ambiente.m4a',x:[.64,.72]},
asset:'../asset/24/',fuoco:[.523,.53],zoom:2.2,
sottotitolo:'Dall’Elmo di Thor a un riparo sotto la roccia, nelle Dolomiti, dove si saluta un cacciatore.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta l’Elmo di Thor: una bolla di gas soffiata dal vento di una stella enorme.'],
anniFa:14000,arrivo:'Epigravettiano: la luce dell’Elmo di Thor parte',etichettaArrivo:'La luce dell’Elmo di Thor parte',
dove:{tipo:'mappa',box:[9.2,44.6,14.8,47.4],punto:[11.83,46.08],etichetta:'qui: Riparo Villabruna, Sovramonte (Belluno)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Dolomiti',12.1,46.55,'#3b2a1a'],['Adriatico',13.4,45.1,'#bfe3ff'],['Belluno',12.22,46.3,'#3b2a1a']]},
capScena:'Epigravettiano',epoca:'circa 12.000 a.C. · Dolomiti',
didascalie:['I ghiacciai si sono ritirati e nelle valli delle Dolomiti crescono i primi boschi. Qui vivono cacciatori di stambecchi e di cervi.','Sotto un riparo di roccia, il gruppo saluta un giovane cacciatore. Gli mettono accanto i suoi attrezzi: una lama di selce, un punteruolo, l’ocra.','Sopra la tomba appoggiano pietre dipinte con l’ocra rossa. Le ritroveremo nel 1988, quasi intatte.'],
frase:['«Quale viaggio?»','«Quello che fanno tutti, alla fine. Ricordare è molto antico, ma sperare lo è altrettanto.»'],pagina:'233',capitolo:'Capitolo VIII',
personaggi:{x:.17,u:.34,forma:.54,rimTop:'rgba(190,200,255,.8)',rimLow:'rgba(255,200,140,.85)'},
suono:{scena:[55,82.4,110,130.8,164.8],vento:.06,rombo:0,rumoreScena:['bandpass',700,600,1.2,.02,2,2]},
scienza:['Il Riparo Villabruna è in Val Rosna, a Sovramonte (Belluno). Nel 1988 vi fu trovata la sepoltura di un uomo di circa 25 anni, vissuto circa 14.000 anni fa.','Accanto a lui c’erano una lama e un nucleo di selce, un punteruolo d’osso, un coltello, ocra e resina; sopra la tomba, pietre dipinte con l’ocra.','Il DNA di Villabruna ha dato il nome a una popolazione di cacciatori-raccoglitori che si diffuse in Europa alla fine dell’era glaciale.'],
verifiche:['Regola dell’8 dicembre 2026 per le distanze incerte: si usa il valore, dentro le stime pubblicate, che porta all’evento; nel video è indicato come «stima incerta». La forbice va ricontrollata sulle fonti prima della stampa.','La distanza di NGC 2359 è incerta: le stime vanno da circa 11.000 a 16.000 anni luce. Il video usa 14.000, che porta all’età della sepoltura di Villabruna.','Scelta dell’8 dicembre 2026: si usa 14.000 anni luce, un valore dentro le stime pubblicate che porta all’età della sepoltura di Villabruna (il piano editoriale indicava 12.000 e «circa 10.000 a.C.»).','Il corredo è quello pubblicato dagli archeologi; la scena del rito è ricostruita liberamente.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const mnt=x=>.5-.16*Math.pow(Math.max(0,1-Math.abs(x-.62)*3.2),1.2)-.05*Math.abs(Math.sin(x*9))-.02*Math.sin(x*23);
function larice(k,x,y,h,col){const{g}=k;g.fillStyle=col;g.beginPath();g.moveTo(x,y-h);for(let i=0;i<=6;i++){const u=i/6;g.lineTo(x+h*.16*u*(i%2?1:.7),y-h+h*u*.95)}g.lineTo(x,y);for(let i=6;i>=0;i--){const u=i/6;g.lineTo(x-h*.16*u*(i%2?1:.7),y-h+h*u*.95)}g.fill()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const fl=.85+.1*Math.sin(t*8)+.05*Math.sin(t*19);
  k.sky([[0,'#0a1030'],[.5,'#2c3460'],[.8,'#7a6a86'],[1,'#c99a8a']],.6);k.stars(t,220,.45,cam(.05),240,k.sm(0,10,st)*.9+.1);
  const rs=k.sm(2,9,st);g.save();g.globalAlpha=rs;k.glow(W*.86,H*.12,H*.02,'255,255,240',.8);g.restore();
  k.ridge(mnt,'#3f4466',cam(.12));
  g.save();const P=new Path2D();P.moveTo(0,H);for(let x=0;x<=W+6;x+=6)P.lineTo(x+cam(.12),mnt(x/W)*H);P.lineTo(W+20,H);P.closePath();g.clip(P);g.fillStyle='rgba(225,230,255,.55)';g.beginPath();g.moveTo(0,H*.4);for(let x=0;x<=W;x+=8)g.lineTo(x,H*(.41+.02*Math.sin(x*.05)));g.lineTo(W,0);g.lineTo(0,0);g.fill();g.restore();
  for(let i=0;i<22;i++){const x=(i*.047+.01)*W+cam(.25);larice(k,x,H*(.62+.01*Math.sin(i)),H*(.07+.03*((i*7)%3)/2),'#1f2338')}
  k.ridge(x=>.66-.01*Math.sin(x*6),'#1a1b2a',cam(.3));
  /* il riparo sotto la roccia, a destra */
  const R=W*.44+cam(.5),fire=[W*.72+cam(.55),H*.82];
  /* volta del riparo: la roccia sopra, la parete di fondo illuminata dal fuoco */
  const ceil=new Path2D();ceil.moveTo(R+W*.04,H*.44);ceil.bezierCurveTo(R+W*.2,H*.36,R+W*.4,H*.38,W*1.02,H*.46);ceil.lineTo(W*1.02,H*.92);ceil.lineTo(R-W*.08,H*.92);ceil.bezierCurveTo(R-W*.02,H*.7,R+W*.02,H*.55,R+W*.04,H*.44);ceil.closePath();
  g.save();g.clip(ceil);const bw=g.createLinearGradient(R-W*.05,0,W,0);bw.addColorStop(0,'rgba(60,45,40,0)');bw.addColorStop(.35,`rgba(120,80,55,${.75*fl})`);bw.addColorStop(1,`rgba(150,100,65,${.9*fl})`);g.fillStyle=bw;g.fillRect(0,0,W,H);
  g.restore();
  g.fillStyle='#1b1512';g.beginPath();g.moveTo(R-W*.02,0);g.bezierCurveTo(R+W*.03,H*.15,R-W*.06,H*.3,R+W*.04,H*.44);g.bezierCurveTo(R+W*.2,H*.36,R+W*.4,H*.38,W*1.02,H*.46);g.lineTo(W*1.02,0);g.closePath();g.fill();
  g.strokeStyle=`rgba(255,170,100,${.35*fl})`;g.lineWidth=2;g.beginPath();g.moveTo(R+W*.04,H*.44);g.bezierCurveTo(R+W*.2,H*.36,R+W*.4,H*.38,W*1.02,H*.46);g.stroke();
  g.fillStyle='#231a15';g.beginPath();g.moveTo(R-W*.12,H);g.lineTo(R-W*.08,H*.76);g.bezierCurveTo(R+W*.2,H*.74,R+W*.4,H*.76,W,H*.75);g.lineTo(W,H);g.fill();
  g.save();g.globalCompositeOperation='lighter';const lg=g.createRadialGradient(fire[0],fire[1]-H*.08,0,fire[0],fire[1]-H*.08,H*.45);lg.addColorStop(0,`rgba(255,150,70,${.3*fl})`);lg.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=lg;g.fillRect(0,0,W,H);g.restore();
  /* la tomba e le pietre dipinte */
  const TX=W*.6+cam(.55),TY=H*.79;g.fillStyle='#120d0b';g.beginPath();g.ellipse(TX,TY,W*.09,H*.028,0,0,k.TAU);g.fill();
  const cover=k.sm(6,12,st);g.fillStyle='#4a3627';g.beginPath();g.ellipse(TX,TY,W*.09*cover,H*.028*cover,0,0,k.TAU);g.fill();
  if(cover<1){g.fillStyle='rgba(210,190,160,.6)';g.beginPath();g.ellipse(TX,TY-H*.004,W*.055,H*.01,0,0,k.TAU);g.fill()}
  k.seed(1988);for(let i=0;i<7;i++){const a=k.sm(12.5+i*.5,13.3+i*.5,st);if(a<=0)continue;const px=TX+(k.rnd()-.5)*W*.14,py=TY+(k.rnd()-.5)*H*.03,r=H*(.012+.006*k.rnd());g.save();g.globalAlpha=a;g.fillStyle='#6a5a4c';g.beginPath();g.ellipse(px,py,r*1.4,r,k.rnd(),0,k.TAU);g.fill();g.strokeStyle='rgba(185,55,30,.95)';g.lineWidth=r*.3;for(let j=-1;j<=1;j++){g.beginPath();g.moveTo(px-r*.8,py+j*r*.45);g.lineTo(px+r*.8,py+j*r*.45);g.stroke()}g.restore()}
  /* il gruppo */
  const placing=k.win(st,12,16,.6,.6);
  const P2=[[.5,1,.17,{a1:[.1,.2],a2:[.05,.2],china:.18,veste:.7}],[.53,1,.15,{a1:[.15,.1],a2:[.6,1.6],china:.12,veste:.8,capelli:.9}],[.68,-1,.17,{a1:[.2,.1],a2:[.4+placing*.6,.3],china:.15+placing*.35,veste:.6}],[.76,-1,.13,{a1:[.1,.1],a2:[.2,.4],china:.1,veste:.5,capelli:.6}],[.82,-1,.16,{a1:[.15,.2],a2:[1.3,1.5],china:.05,veste:.7}]];
  for(const[x,d,s,o]of P2)k.umano(W*x+cam(.55),H*.83,H*s,t,Object.assign({dir:d,col:'#140d0a',rim:`rgba(255,170,90,${.85*fl})`},o));
  /* il fuoco */
  g.save();g.globalCompositeOperation='lighter';k.glow(fire[0],fire[1]-H*.02,H*.12*fl,'255,150,70',.6);for(let i=0;i<4;i++){const ph=t*2.6+i*1.4,hh=H*(.05+.025*Math.sin(ph*1.6));g.fillStyle=`rgba(255,${150+25*i},70,.55)`;g.beginPath();g.moveTo(fire[0]-H*.02+i*H*.012,fire[1]);g.quadraticCurveTo(fire[0]-H*.024+i*H*.012+Math.sin(ph)*H*.008,fire[1]-hh*.6,fire[0]-H*.016+i*H*.012+Math.sin(ph*1.3)*H*.01,fire[1]-hh);g.quadraticCurveTo(fire[0]-H*.01+i*H*.012,fire[1]-hh*.5,fire[0]-H*.006+i*H*.012,fire[1]);g.fill()}g.restore();
  g.save();g.globalAlpha=.6;k.motes(t,st,24,'255,170,80',241,1.2,.8);g.restore();
  g.fillStyle='#0b0807';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.9);g.bezierCurveTo(W*.3,H*.88,W*.6,H*.9,W,H*.89);g.lineTo(W,H);g.fill()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.28,H*1.0,H*.08,t,'#07060a',40,3)}
}})();
window.PORTALE.prec='23_girini';window.PORTALE.succ='25_chela_aragosta';
