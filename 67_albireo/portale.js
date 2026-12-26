/* Portale 67 · Albireo → dicembre 1592: Galileo arriva a Padova.
   Video «spettacolare» dei personaggi guida (STILE.md § 8 bis): Galileo, 28 anni, rivede il ragazzo undici anni dopo Pisa. */
window.PORTALE={
n:'67',nome:'Albireo',costellazione:'Costellazione del Cigno',distanza:'≈ 430 anni luce (stima incerta)',scatto:'30 aprile 2022',scattoAnno:2022,
clip:{file:'../asset/67/scena.mp4',audio:'../asset/67/ambiente.m4a',x:[.4,.65]},
asset:'../asset/67/',fuoco:[.495,.504],zoom:2.4,
sottotitolo:'Dalla stella doppia Albireo a Padova, dove un professore di 28 anni comincia a insegnare matematica.',
stelle:['Spegniamo le altre stelle: sono più vicine, la loro luce è partita più tardi.','Resta Albireo, il becco del Cigno. A occhio nudo è una stella sola; al telescopio sono due: una d’oro e una azzurra.'],
anniFa:430,dataArrivo:'dicembre 1592',arrivo:'Galileo arriva a Padova',etichettaArrivo:'La luce di Albireo parte',
dove:{tipo:'mappa',box:[10.6,44.7,13.2,46.0],punto:[11.876,45.408],etichetta:'qui: Padova, piazza dei Signori',titolo:'Dove siamo',nota:'Padova fa parte della Repubblica di Venezia.',nomi:[['Venezia',12.34,45.44,'#3b2a1a'],['Adriatico',12.75,45.05,'#bfe3ff'],['Colli Euganei',11.68,45.3,'#3b2a1a']]},
capScena:'Padova, 1592',epoca:'dicembre 1592 · Padova',
didascalie:['Dicembre 1592. Galileo Galilei, 28 anni, arriva a Padova: la Repubblica di Venezia gli ha dato la cattedra di matematica.','Il 7 dicembre tiene la prima lezione all’Università, nel palazzo del Bo. A Padova resterà diciotto anni.','Sulla piazza dei Signori un grande orologio mostra le ore, il Sole, la Luna e lo zodiaco: il cielo che gira, fatto di ingranaggi.'],
incontro:{clip:[{file:'../asset/67/scena2.mp4',audio:'../asset/67/ambiente2.m4a',x:[.45,.6]}],durata:34,momento:14,capitolo:'Di nuovo Galileo',epoca:'Padova · inverno 1592 · Galileo Galilei, 28 anni',
  didascalie:[[2.4,8.4,'Galileo non ha ancora un cannocchiale. Lo costruirà qui, a Padova, nel 1609, e cambierà per sempre il modo di guardare il cielo.'],[8.7,13.2,'Al telescopio Albireo si divide in due stelle: una d’oro e una azzurra.']],
  battute:[[15.4,19,'lux','Ti ha riconosciuto. Dopo undici anni.'],[19.3,22.6,'ragazzo','Il ragazzo dei gradini…'],[22.9,27,'lux','Resterà qui diciotto anni. Ed in una di queste notti punterà al cielo un occhio nuovo.']],
  citazione:{t0:27.4,t1:33.6,testo:'…in Padova, dove ho consumato li diciotto anni migliori di tutta la mia età.',fonte:'Galileo Galilei, lettera a Fortunio Liceti, 1640'}},
frase:['Alzò il gesso verso di me, un saluto piccolo, che nessuno capì.','«Resterà qui diciotto anni. Dirà che sono stati i migliori della sua vita.»'],pagina:'530',capitolo:'Portale 67',
personaggi:{x:.15,u:.45,forma:.76,rimTop:'rgba(255,205,150,.95)',rimLow:'rgba(255,215,170,.9)'},
suono:{vento:.04,rombo:0,rumoreScena:['bandpass',1200,900,1,.018,3,3]},
scienza:['Albireo è la stella doppia più bella del cielo: una gigante arancione e una stella azzurra più piccola. Non è chiaro se girino davvero l’una intorno all’altra.','Galileo insegnò matematica a Padova dal dicembre 1592 al 1610. Qui, nel 1609, costruì il suo cannocchiale.','L’orologio astronomico della Torre dell’Orologio di Padova (1437) riprende quello di Jacopo Dondi del 1344. Nel suo quadrante manca un segno: la Bilancia.'],
verifiche:['Regola delle distanze incerte: le stime per Albireo vanno da circa 380 a 430 anni luce. Con 430 anni luce la luce parte nel 1592, quando Galileo arriva a Padova: nel video è indicato come «stima incerta».','Galileo ottiene la cattedra il 26 settembre 1592 e tiene la prima lezione il 7 dicembre 1592.','La frase è dalla lettera a Fortunio Liceti del 23 giugno 1640: da controllare la grafia esatta sull’Edizione Nazionale.','L’incontro e il dialogo sono inventati (sono il racconto del libro); il ritratto di Galileo è libero.','Il quadrante senza Bilancia: da verificare sulla scheda del Comune di Padova.'],
daDecidere:[]
};
window.SCENA=(()=>{
const P=window.PORTALE,FOTO=new Image();FOTO.src=P.asset+'foto.jpg';
const lerp2=(a,b,u)=>a+(b-a)*u;
/* --- Galileo seduto, di profilo verso sinistra (dal 66), ora con la barba. look: 0 = in alto, 1 = verso il ragazzo; point: alza la lente --- */
function galileo(k,x,y,s,t,look,point,lx,ly){const{g}=k;const COL='#17121c';
  const lit=(path,a)=>{g.save();g.clip(path);const gr=g.createRadialGradient(lx,ly,0,lx,ly,s*1.1);gr.addColorStop(0,`rgba(255,200,120,${a})`);gr.addColorStop(1,'rgba(255,170,90,0)');g.fillStyle=gr;g.fillRect(x-s,y-s*1.2,s*2,s*1.4);g.restore()};
  const body=new Path2D(),pts=[[0,-.64],[-.08,-.56],[-.075,-.3],[-.12,-.245],[-.27,-.255],[-.28,-.06],[-.34,.01],[-.2,.01],[-.19,-.14],[-.04,-.13],[.17,0],[.13,-.36],[.075,-.6]];pts.forEach(([a,b],i)=>i?body.lineTo(x+a*s,y+b*s):body.moveTo(x+a*s,y+b*s));body.closePath();
  g.fillStyle=COL;g.fill(body);lit(body,.3);g.strokeStyle='rgba(170,195,255,.35)';g.lineWidth=2;g.beginPath();g.moveTo(x+.075*s,y-.6*s);g.lineTo(x+.13*s,y-.36*s);g.lineTo(x+.17*s,y);g.stroke();
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=s*.006;for(const f of[.02,.07,.11]){g.beginPath();g.moveTo(x+f*s,y-.5*s);g.quadraticCurveTo(x+(f+.03)*s,y-.25*s,x+(f+.05)*s,y);g.stroke()}
  const sh=[x-.01*s,y-.56*s];g.lineCap='round';g.strokeStyle=COL;g.lineWidth=s*.055;
  if(point>0){const hx=lerp2(x-.17*s,x-.3*s,point),hy=lerp2(y-.3*s,y-.88*s,point);g.beginPath();g.moveTo(sh[0],sh[1]);g.quadraticCurveTo(x-.12*s,lerp2(y-.4*s,y-.72*s,point),hx,hy);g.stroke();
    /* la lente da occhiali, tenuta controluce */
    g.fillStyle='rgba(190,220,255,.18)';g.beginPath();g.arc(hx-s*.01,hy-s*.035,s*.035,0,k.TAU);g.fill();g.strokeStyle='rgba(255,210,140,.9)';g.lineWidth=Math.max(1.2,s*.006);g.stroke();g.save();g.globalCompositeOperation='lighter';k.glow(hx-s*.02,hy-s*.05,s*.03,'255,240,210',.5*point);g.restore()}
  else{g.beginPath();g.moveTo(sh[0],sh[1]);g.quadraticCurveTo(x-.1*s,y-.38*s,x-.19*s,y-.3*s);g.stroke();g.save();g.translate(x-.2*s,y-.29*s);g.rotate(-.25);g.fillStyle='#2a1f18';g.fillRect(-s*.07,-s*.03,s*.14,s*.05);g.fillStyle='rgba(255,236,200,.9)';g.fillRect(-s*.065,-s*.035,s*.13,s*.018);g.restore()}
  /* colletto bianco */
  g.fillStyle='rgba(240,228,205,.95)';for(let i=0;i<9;i++){const a=Math.PI*(i/8),cx=x-.005*s+Math.cos(a)*.055*s,cy=y-.635*s+Math.sin(a)*.012*s;g.beginPath();g.arc(cx,cy,s*.016,0,k.TAU);g.fill()}
  const tilt=-.55+.63*look;g.save();g.translate(x-.005*s,y-.66*s);g.rotate(tilt);const hd=new Path2D();
  hd.moveTo(.02*s,-.02*s);hd.quadraticCurveTo(.07*s,-.1*s,.01*s,-.15*s);hd.quadraticCurveTo(-.05*s,-.16*s,-.07*s,-.11*s);hd.lineTo(-.085*s,-.085*s);hd.lineTo(-.073*s,-.075*s);hd.quadraticCurveTo(-.074*s,-.05*s,-.064*s,-.045*s);hd.lineTo(-.066*s,-.035*s);
  /* la barba corta */
  hd.quadraticCurveTo(-.075*s,-.005*s,-.05*s,.012*s);hd.quadraticCurveTo(-.02*s,.015*s,.0,.0);hd.closePath();
  g.fillStyle=COL;g.fill(hd);g.save();g.clip(hd);const gr=g.createLinearGradient(-.09*s,0,.03*s,0);gr.addColorStop(0,'rgba(255,196,130,.85)');gr.addColorStop(.35,'rgba(255,170,100,.25)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(-.1*s,-.2*s,.2*s,.24*s);g.restore();
  g.fillStyle='#0f0b12';for(const[a,b,r]of[[.0,-.14,.04],[.03,-.12,.04],[.045,-.085,.035],[-.03,-.15,.03],[.035,-.05,.025]]){g.beginPath();g.arc(a*s,b*s,r*s,0,k.TAU);g.fill()}
  g.fillStyle='rgba(255,215,160,.95)';g.beginPath();g.arc(-.05*s,-.09*s,Math.max(1.2,.007*s)*(.6+.6*look),0,k.TAU);g.fill();g.restore()}
function lanterna(k,x,y,s,t){const{g}=k;const f=.9+.1*Math.sin(t*13)+.05*Math.sin(t*31);k.glow(x,y-s*.12,s*2.2*f,'255,180,90',.35);g.fillStyle='#120d10';g.fillRect(x-s*.08,y-s*.22,s*.16,s*.22);g.fillStyle=`rgba(255,215,140,${.85*f})`;g.fillRect(x-s*.055,y-s*.19,s*.11,s*.15);g.fillStyle='#120d10';g.beginPath();g.moveTo(x-s*.1,y-s*.22);g.lineTo(x,y-s*.3);g.lineTo(x+s*.1,y-s*.22);g.fill()}
/* Albireo: a occhio nudo una stella; nel cerchio del «futuro telescopio» due, oro e azzurro */
function albireo(k,x,y,r,t,a=1){const{g}=k;const tw=.85+.15*Math.sin(t*3);g.save();g.globalAlpha*=a;k.glow(x,y,r*2.4,'255,200,120',.3*tw);g.fillStyle='#fff4dc';g.beginPath();g.arc(x,y,Math.max(1.5,r*.18),0,k.TAU);g.fill();g.restore()}
function lente(k,t,it,x,y,r){const{g}=k;const a=k.sm(2.4,3.6,it)*(1-k.sm(12.6,13.6,it));if(a<=0)return;const rr=r*(.6+.4*k.ease(k.sm(2.4,3.8,it)));g.save();g.globalAlpha*=a;
  g.fillStyle='rgba(2,4,14,.94)';g.beginPath();g.arc(x,y,rr,0,k.TAU);g.fill();g.save();g.clip();
  const ph=k.sm(10,11.6,it);if(ph>0&&FOTO.complete&&FOTO.naturalWidth){const iw=FOTO.naturalWidth,ih=FOTO.naturalHeight,sw=iw*.22;g.globalAlpha=a*ph;g.drawImage(FOTO,P.fuoco[0]*iw-sw/2,P.fuoco[1]*ih-sw/2,sw,sw,x-rr,y-rr,rr*2,rr*2);g.globalAlpha=a}
  /* lo sdoppiamento: da una stella a due */
  const sp=k.ease(k.sm(5,8.4,it))*(1-ph),d=rr*.36*sp;if(1-ph>0){g.save();g.globalAlpha*=1-ph;g.globalCompositeOperation='lighter';
    k.glow(x-d*.45,y+d*.25,rr*(.34-.08*sp),'255,190,90',.7);k.glow(x+d*.75,y-d*.4,rr*.22*sp,'110,160,255',.8*sp);
    g.fillStyle='#fff0d0';g.beginPath();g.arc(x-d*.45,y+d*.25,rr*.05,0,k.TAU);g.fill();g.fillStyle=`rgba(225,236,255,${sp})`;g.beginPath();g.arc(x+d*.75,y-d*.4,rr*.035,0,k.TAU);g.fill();g.restore()}
  g.restore();g.strokeStyle='rgba(255,210,122,.85)';g.lineWidth=2.5;g.beginPath();g.arc(x,y,rr,0,k.TAU);g.stroke();g.strokeStyle='rgba(255,210,122,.25)';g.lineWidth=8;g.stroke();g.restore()}
/* il cannocchiale che ancora non c'è: un tubo tratteggiato dall'occhio di Galileo verso la stella */
function futuro(k,it,ex,ey,sx,sy){const{g,H}=k;const a=k.sm(3.4,5,it)*(1-k.sm(11.6,13,it));if(a<=0)return;const ang=Math.atan2(sy-ey,sx-ex),L=Math.hypot(sx-ex,sy-ey)*.42,grow=k.ease(k.sm(3.4,6,it));
  g.save();g.translate(ex,ey);g.rotate(ang);g.globalAlpha=a*.7;g.setLineDash([6,6]);g.strokeStyle='rgba(255,236,200,.95)';g.lineWidth=1.6;g.beginPath();g.moveTo(H*.02,-H*.012);g.lineTo(H*.02+L*grow,-H*.02);g.lineTo(H*.02+L*grow,H*.02);g.lineTo(H*.02,H*.012);g.closePath();g.stroke();g.setLineDash([]);g.restore();
  k.text('1609…',ex+Math.cos(ang)*L*.55+H*.03,ey+Math.sin(ang)*L*.55+H*.06,`600 ${H*.026}px Manrope,system-ui,sans-serif`,'#ffffff',a*k.sm(5,6,it),'center')}
/* la torre dell'orologio di piazza dei Signori */
function torreOrologio(k,x,y,s,t,col,lum){const{g}=k;g.fillStyle=col;g.fillRect(x-s*.22,y-s*.55,s*.44,s*.55);g.fillRect(x-s*.13,y-s*1.05,s*.26,s*.52);
  for(let i=0;i<5;i++)g.fillRect(x-s*.13+i*s*.058,y-s*1.1,s*.035,s*.06);g.fillRect(x-s*.06,y-s*1.2,s*.12,s*.12);g.beginPath();g.moveTo(x-s*.08,y-s*1.2);g.lineTo(x,y-s*1.28);g.lineTo(x+s*.08,y-s*1.2);g.fill();
  g.fillStyle='rgba(10,8,14,.9)';g.beginPath();g.moveTo(x-s*.09,y);g.lineTo(x-s*.09,y-s*.24);g.arc(x,y-s*.24,s*.09,Math.PI,0);g.lineTo(x+s*.09,y);g.fill();
  /* il quadrante: azzurro con le stelle d'oro, lo zodiaco, la lancetta del Sole */
  const cx=x,cy=y-s*.4,R=s*.13;g.fillStyle='#1c3a78';g.beginPath();g.arc(cx,cy,R,0,k.TAU);g.fill();g.strokeStyle='rgba(230,190,100,.9)';g.lineWidth=Math.max(1,s*.008);g.stroke();g.beginPath();g.arc(cx,cy,R*.72,0,k.TAU);g.stroke();
  for(let i=0;i<24;i++){const a=i/24*k.TAU;g.beginPath();g.moveTo(cx+Math.cos(a)*R*.86,cy+Math.sin(a)*R*.86);g.lineTo(cx+Math.cos(a)*R*.96,cy+Math.sin(a)*R*.96);g.stroke()}
  k.seed(671);g.fillStyle='rgba(240,210,120,.9)';for(let i=0;i<14;i++){const a=k.rnd()*k.TAU,q=k.rnd()*.6;g.beginPath();g.arc(cx+Math.cos(a)*q*R,cy+Math.sin(a)*q*R,Math.max(.8,R*.025),0,k.TAU);g.fill()}
  const ha=-Math.PI/2+t*.08;g.strokeStyle='rgba(250,220,130,1)';g.lineWidth=Math.max(1.2,s*.01);g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(ha)*R*.92,cy+Math.sin(ha)*R*.92);g.stroke();g.fillStyle='#ffd870';g.beginPath();g.arc(cx+Math.cos(ha)*R*.8,cy+Math.sin(ha)*R*.8,R*.07,0,k.TAU);g.fill();
  g.save();g.globalCompositeOperation='lighter';k.glow(cx,cy,R*1.6,'120,160,255',.12*lum);g.restore()}
function palazzi(k,x0,x1,y,h,col,st,sd){const{g}=k;k.seed(sd);let x=x0;while(x<x1){const w=h*(.5+.4*k.rnd()),hh=h*(.7+.4*k.rnd());g.fillStyle=col;g.fillRect(x,y-hh,w,hh);
  for(let i=0;i<Math.floor(w/(h*.14));i++)g.fillRect(x+i*h*.14,y-hh-h*.03,h*.08,h*.03);
  for(let r=0;r<2;r++)for(let c=0;c<Math.floor(w/(h*.18));c++){const on=k.rnd()<.45;g.fillStyle=on?`rgba(255,${190+Math.floor(30*k.rnd())},120,${.55+.3*Math.sin(st*.3+c)})`:'rgba(0,0,0,.25)';g.fillRect(x+h*.06+c*h*.18,y-hh+h*(.18+r*.3),h*.06,h*.12)}
  /* i portici di Padova */
  g.fillStyle='rgba(0,0,0,.35)';for(let c=0;c<Math.floor(w/(h*.2));c++){g.beginPath();g.moveTo(x+h*.04+c*h*.2,y);g.lineTo(x+h*.04+c*h*.2,y-h*.16);g.arc(x+h*.11+c*h*.2,y-h*.16,h*.07,Math.PI,0);g.lineTo(x+h*.18+c*h*.2,y);g.fill()}
  x+=w+h*.02}}
/* le cupole del Santo, viste dall'altana */
function santo(k,x,y,s,col){const{g}=k;g.fillStyle=col;g.fillRect(x-s*.6,y-s*.32,s*1.2,s*.32);for(const[dx,r,h]of[[-.38,.13,.4],[-.12,.13,.42],[.14,.13,.42],[.4,.12,.38],[.0,.17,.55]]){g.beginPath();g.ellipse(x+dx*s,y-h*s,r*s,r*s*1.15,0,Math.PI,0);g.fill();g.fillRect(x+dx*s-s*.008,y-(h+r*1.15+.06)*s,s*.016,s*.07)}
  for(const dx of[-.55,.55]){g.fillRect(x+dx*s-s*.03,y-s*.62,s*.06,s*.62);g.beginPath();g.moveTo(x+dx*s-s*.035,y-s*.62);g.lineTo(x+dx*s,y-s*.76);g.lineTo(x+dx*s+s*.035,y-s*.62);g.fill()}}
function cielo(k,t,slow,cx){const{g,W,H}=k;k.sky([[0,'#03061a'],[.55,'#0c1638'],[.85,'#1c2a4c'],[1,'#2b3550']],.8);k.stars(slow,300,.7,cx,670,1);k.milkyWay(cx,671,.06);
  /* il Cigno, basso a ovest */
  const C=[[.33,.18],[.36,.28],[.39,.38],[.29,.3],[.44,.25]];g.fillStyle='#dfe8ff';for(const[a,b]of C.slice(0,0)){g.beginPath();g.arc(W*a+cx,H*b,1.5,0,k.TAU);g.fill()}}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const d=k.sm(0,16,st);
  k.sky([[0,'#2a3462'],[.5,'#7a6a8a'],[.82,'#e09a74'],[1,'#f2c090']],.62);g.save();g.globalAlpha=d*.85;k.sky([[0,'#070b24'],[.55,'#1a2246'],[.85,'#4a3a5a'],[1,'#7a5060']],.62);g.restore();
  g.save();g.globalAlpha=k.sm(6,14,st);k.stars(t,220,.5,cam(.05),672,1);g.restore();
  /* Albireo che compare sopra i tetti */
  albireo(k,W*.33+cam(.06),H*.16,H*.03,t,k.sm(8,12,st));
  palazzi(k,-W*.05+cam(.15),W*.4+cam(.15),H*.74,H*.22,'#1e1a28',st,673);palazzi(k,W*.7+cam(.15),W*1.1+cam(.15),H*.74,H*.22,'#1e1a28',st,674);
  torreOrologio(k,W*.55+cam(.2),H*.76,H*.55,t,'#241e2c',d);
  g.fillStyle='#2e2830';g.fillRect(0,H*.74,W,H*.26);for(let i=0;i<9;i++){g.fillStyle='rgba(255,220,170,.05)';g.fillRect(0,H*(.76+i*.025),W,1)}
  /* la nebbia del Bacchiglione */
  g.save();g.globalAlpha=.25+.15*d;k.cloudBand(.72,.05,'rgba(190,195,215,.6)',cam(.1),st,675,14);g.restore();
  /* studenti con le toghe nere e le lanterne */
  for(let i=0;i<5;i++){const x=W*(.3+i*.075)+cam(.4)+Math.sin(st*.3+i)*W*.01,r=k.umano(x,H*.86,H*.17,t,{dir:i%2?1:-1,passo:st*1.2+i,cammina:i%3?.4:0,a1:[i==2?1.8:.5,.4],a2:[.5,.3],veste:1,capelli:.7,col:'#141018',rim:'rgba(255,200,140,.75)'});if(i==2||i==4){g.save();g.globalCompositeOperation='lighter';k.glow(r.mano1[0],r.mano1[1],H*.03*(.9+.1*Math.sin(t*9+i)),'255,170,80',.6);g.restore()}}
  /* Galileo arriva: un mulo carico di casse di libri */
  const q=k.ease(k.sm(0,15,st)),gx=W*(1.05-.3*q)+cam(.5),walk=1-k.sm(13,15,st);k.beast(gx+H*.12,H*.92,H*.14,st*2.6*walk,.8,'#1e1612','rgba(255,210,160,.8)',-1);
  g.fillStyle='#3a2a1e';g.fillRect(gx+H*.06,H*.92-H*.2,H*.12,H*.07);g.fillStyle='#4a3626';g.fillRect(gx+H*.08,H*.92-H*.25,H*.08,H*.05);
  const gr=k.umano(gx,H*.94,H*.24,t,{dir:-1,passo:st*2.4,cammina:.7*walk,a1:[.6,.4],a2:[walk>.5?1.4:.4,.3],veste:1,capelli:.8,col:'#17121c',rim:'rgba(255,215,160,.95)'});
  g.fillStyle='#120e14';g.beginPath();g.ellipse(gr.testa[0],gr.testa[1]-H*.012,H*.024,H*.008,0,0,k.TAU);g.fill();
  g.fillStyle='#0e0c12';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.22;k.motes(t,st,40,'255,220,180',676,.3,.8);g.restore()},
primoPiano(k,t,st,cam){},
/* l'incontro: sull'altana, di notte, sopra i tetti di Padova */
incontro(k,t,it,cam){const{g,W,H}=k;const M=14,slow=it<M?t:it<M+5?t-(it-M)*.8:t-4;const Z=1+.08*k.ease(k.cl(it/30,0,1));g.save();g.translate(W*.55,H*.55);g.scale(Z,Z);g.translate(-W*.55,-H*.55);
  cielo(k,t,slow,cam(.05));const AX=W*.44+cam(.1),AY=H*.36;albireo(k,AX,AY,H*.04,slow);
  /* i tetti e le cupole del Santo */
  santo(k,W*.82+cam(.2),H*.66,H*.34,'#141a2c');palazzi(k,-W*.05+cam(.25),W*1.1+cam(.25),H*.72,H*.14,'#10141f',it,677);
  /* l'altana di legno */
  g.fillStyle='#1a1418';g.fillRect(0,H*.78,W,H*.22);g.fillStyle='rgba(255,200,140,.12)';g.fillRect(0,H*.78,W,2);
  g.strokeStyle='#241c20';g.lineWidth=H*.008;g.beginPath();g.moveTo(W*.35+cam(.6),H*.7);g.lineTo(W*1.05,H*.7);g.stroke();for(let i=0;i<12;i++){const x=W*(.36+i*.06)+cam(.6);g.beginPath();g.moveTo(x,H*.7);g.lineTo(x,H*.78);g.stroke()}
  const look=k.ease(k.sm(M-.8,M+1.2,it)),point=k.sm(1.2,2.6,it)*(1-k.sm(11.5,13,it)),gx=W*.67+cam(.6),gy=H*.79,LX=W*.57+cam(.6),LY=H*.785,s=H*.5;
  /* la panca */
  g.fillStyle='#120e12';g.fillRect(gx-s*.36,gy-s*.06,s*.5,s*.05);g.fillRect(gx-s*.32,gy-s*.02,s*.03,s*.04);g.fillRect(gx+s*.08,gy-s*.02,s*.03,s*.04);
  lanterna(k,LX,LY,H*.12,t);galileo(k,gx,gy-s*.06,s,t,look,point,LX,LY-H*.06);
  const ex=gx-s*.06,ey=gy-s*.06-s*.75;futuro(k,it,ex,ey,AX,AY);
  const ox=W*.2+cam(1),u=H*.42,lxp=ox+u*.33,lyp=H*1.03-u*.74;k.orion(ox,H*1.03,u,t,{rimTop:'rgba(170,200,255,.8)',rimLow:'rgba(255,200,130,.85)'});k.lux(lxp,lyp,u,t,k.lerp(.75,1,k.sm(M,M+3,it)));
  /* la scia di luce che li unisce */
  const b=k.sm(M,M+1.5,it)*(1-k.sm(M+6,M+9,it));if(b>0){const tx=gx-H*.04,ty=gy-H*.4;g.save();g.globalCompositeOperation='lighter';
    for(let i=0;i<60;i++){const u2=((i/60)+it*.25)%1,cx=lerp2(lxp,tx,u2),cy=lerp2(lyp,ty,u2)-Math.sin(u2*Math.PI)*H*.12;g.globalAlpha=b*(1-Math.abs(u2-.5)*1.2);k.glow(cx,cy,H*.02,'255,215,130',.6)}
    g.globalAlpha=b;const rr=H*.07*(1+(it-M)*2.2);g.strokeStyle=`rgba(255,215,130,${.35*(1-k.sm(M,M+1.6,it))})`;g.lineWidth=3;g.beginPath();g.arc(tx,ty,rr,0,k.TAU);g.stroke();k.glow(tx,ty,H*.1,'255,215,130',.35);g.restore()}
  lente(k,t,it,AX,AY+H*.02,H*.14);
  g.save();g.globalAlpha*=.8;k.motes(slow,it,40,'255,220,160',678,.25,.8);g.restore();g.restore()}
}})();
window.PORTALE.prec='66_pleiadi';window.PORTALE.succ='68_testa_cavallo_blu';
