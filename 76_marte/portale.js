/* Portale 76 · Marte → la luce è partita 5 minuti fa; la storia: Milano, settembre 1877, Schiaparelli e i «canali».
   Con il cameo di padre Angelo Secchi (STILE.md § 8 bis, Parte VIII): lo spettro della luce delle stelle che si apre come un arcobaleno. */
window.PORTALE={
n:'76',nome:'Marte',costellazione:'Costellazione del Toro',distanza:'≈ 5 minuti luce',scatto:'dicembre 2022',osservatorio:'foto di Angelo Cempanari, elaborazione Gianpaolo Zarletti',scattoAnno:2022,
clip:{file:'../asset/76/scena.mp4',audio:'../asset/76/ambiente.m4a',x:[.45,.65]},
asset:'../asset/76/',fuoco:[.5,.511],zoom:1.7,spegni:false,
sottotitolo:'Il pianeta rosso. Un astronomo italiano lo disegnò con i suoi «canali», e il mondo cominciò a sognare i marziani.',
stelle:['Marte al telescopio: un disco arancione, con macchie più scure.','Il suo colore viene dalla ruggine: le rocce e la polvere di Marte sono piene di ossido di ferro.'],
anniFa:5/525960,luce:{n:5,unita:'minuti',testo:'5 minuti',nota:'prima dello scatto',ponte:'Ma la sua storia comincia prima'},dataArrivo:'settembre 1877',arrivo:'Schiaparelli disegna i «canali» di Marte',etichettaArrivo:'La scena del romanzo',
dove:{tipo:'mappa',box:[9.2,40.2,16.2,43.8],punto:[12.48,41.899],etichetta:'qui: Roma, Sant’Ignazio',titolo:'Dove siamo',nota:'È l’Italia unita da pochi anni.',nomi:[['Tirreno',11.3,41.1,'#bfe3ff'],['Adriatico',15,42.8,'#bfe3ff'],['Appennini',13.6,42.3,'#3b2a1a']]},
capScena:'L’Ave Maria sul tetto',epoca:'settembre 1877 · Roma, Sant’Ignazio',
didascalie:['Roma, settembre 1877. Marte è vicinissimo alla Terra. Padre Angelo Secchi lo osserva dal tetto della chiesa di Sant’Ignazio, dove la cupola non fu mai costruita.','In quelle stesse notti, a Milano, Giovanni Schiaparelli disegna su Marte delle righe sottili. Le chiama «canali», una parola che Secchi aveva usato quasi vent’anni prima.','In inglese diventano «canals», canali scavati, e vent’anni dopo molti immagineranno i marziani. Poi suonano le campane della sera e padre Secchi si toglie la berretta.'],
incontro:{clip:[{file:'../asset/76/scena2.mp4',audio:'../asset/76/ambiente2.m4a',x:[.42,.5]}],durata:28,momento:10,capitolo:'Leggere la luce',epoca:'Roma · 1877 · padre Angelo Secchi, 59 anni',
  didascalie:[[1.8,8.6,'A Roma, sul tetto della chiesa di Sant’Ignazio, il gesuita Angelo Secchi fa passare la luce delle stelle in un prisma. La luce si apre come un arcobaleno, con tante righe scure.']],
  battute:[[11.2,14.8,'personaggio','Ogni riga è una lettera. La luce ci dice di che cosa sono fatte le stelle.'],[15.1,18.6,'ragazzo','Allora anche la luce si legge. È un libro.'],[18.9,22.4,'personaggio','Sì. Ma piano: una riga alla volta.']],
  citazione:{t0:22.8,t1:27.4,testo:'Le stelle. Saggio di astronomia siderale',fonte:'Angelo Secchi, il libro che pubblica nel 1877'}},
frase:['Abbassai la testa senza deciderlo, finché le campane non si spensero.','«Morirà quest’inverno. Lo sa.»'],pagina:'592',capitolo:'Portale 76',
personaggi:{x:.15,u:.45,forma:.85,rimTop:'rgba(255,190,150,.85)',rimLow:'rgba(255,205,160,.85)'},
suono:{vento:.02,rombo:0,rumoreScena:['bandpass',1800,1600,4,.01,3,3]},
scienza:['Marte gira intorno al Sole in quasi due anni. Ogni 26 mesi passa vicino alla Terra; ogni 15–17 anni c’è una «grande opposizione», come quella del 1877.','Giovanni Schiaparelli (1835–1910) diresse l’Osservatorio di Brera. I nomi che diede ai luoghi di Marte, presi dal Mediterraneo antico, sono usati ancora oggi.','Padre Angelo Secchi (1818–1878) fu tra i primi a dividere le stelle in classi secondo il loro spettro: è uno dei padri dell’astrofisica.'],
verifiche:['Lo scatto è di dicembre 2022 (giorno non noto, file del 14 dicembre; ripresa di Angelo Cempanari, elaborazione dell’autore): Marte era a circa 0,55–0,58 unità astronomiche, cioè 4,6–4,8 minuti luce.','La grande opposizione fu il 5 settembre 1877. La parola «canali» per Marte era già stata usata da Secchi nel 1858–59.','Il libro di Secchi «Le stelle. Saggio di astronomia siderale» uscì a Milano nel 1877: da confermare l’editore e il mese.','L’incontro con Secchi e il dialogo sono inventati (sono il racconto del libro); il ritratto è libero.'],
daDecidere:[]
};
window.SCENA=(()=>{
const lerp2=(a,b,u)=>a+(b-a)*u;
function notte(k,t,cx){k.sky([[0,'#04061a'],[.55,'#101a3a'],[.85,'#222c4a'],[1,'#3a3648']],.8);k.stars(t,280,.7,cx,760,1);k.milkyWay(cx,761,.04)}
function rifrattore(k,x,y,s,ang){const{g}=k;g.fillStyle='#16121a';g.fillRect(x-s*.04,y-s*.5,s*.08,s*.5);g.save();g.translate(x,y-s*.52);g.rotate(ang);g.fillStyle='#4a4a54';g.fillRect(-s*.35,-s*.035,s*.95,s*.07);g.fillStyle='rgba(200,210,255,.3)';g.fillRect(-s*.35,-s*.035,s*.95,s*.01);g.fillStyle='#4a4a50';g.fillRect(-s*.4,-s*.02,s*.06,s*.04);g.fillStyle='#c8a060';g.fillRect(s*.55,-s*.04,s*.04,s*.08);g.restore()}
/* la mappa di Marte che si disegna, con i canali */
function mappa(k,x,y,r,p,t){const{g}=k;if(p<=0)return;g.save();g.globalAlpha=k.cl(p*3,0,1);g.fillStyle='#ead9b8';g.fillRect(x-r*1.3,y-r*1.25,r*2.6,r*2.5);g.beginPath();g.arc(x,y,r,0,k.TAU);g.fillStyle='#e6b88a';g.fill();g.strokeStyle='#5a3a24';g.lineWidth=1.5;g.stroke();g.clip();
  g.fillStyle='rgba(120,70,40,.55)';for(const[a,b,rx,ry]of[[-.3,-.2,.5,.18],[.3,.25,.4,.15],[-.1,.5,.6,.12]]){g.beginPath();g.ellipse(x+a*r,y+b*r,rx*r,ry*r,0,0,k.TAU);g.fill()}
  k.seed(762);g.strokeStyle='rgba(70,40,24,.85)';g.lineWidth=1;const n=Math.floor(18*k.cl((p-.2)/.8,0,1));for(let i=0;i<18;i++){const x1=x+(k.rnd()-.5)*1.6*r,y1=y+(k.rnd()-.5)*1.6*r,x2=x+(k.rnd()-.5)*1.6*r,y2=y+(k.rnd()-.5)*1.6*r;if(i<n){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}}
  g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.ellipse(x,y-r*.86,r*.3,r*.12,0,0,k.TAU);g.fill();g.restore()}
/* padre Secchi: talare nera, di profilo verso destra; look: 0 = al telescopio, 1 = verso il ragazzo */
function secchi(k,x,y,s,t,look,lx,ly){const{g}=k;const COL='#0f0c12';
  const body=new Path2D();[[.0,-.7],[-.08,-.62],[-.1,-.3],[-.13,0],[.12,0],[.1,-.3],[.08,-.62]].forEach(([a,b],i)=>i?body.lineTo(x+a*s,y+b*s):body.moveTo(x+a*s,y+b*s));body.closePath();g.fillStyle=COL;g.fill(body);
  g.save();g.clip(body);const gr=g.createRadialGradient(lx,ly,0,lx,ly,s*.9);gr.addColorStop(0,'rgba(255,200,140,.18)');gr.addColorStop(1,'rgba(255,170,90,0)');g.fillStyle=gr;g.fillRect(x-s,y-s,s*2,s*1.1);g.restore();
  g.fillStyle='rgba(200,180,150,.5)';for(let i=0;i<9;i++){g.beginPath();g.arc(x+.06*s,y-(.6-i*.06)*s,s*.005,0,k.TAU);g.fill()}
  g.strokeStyle='rgba(170,195,255,.3)';g.lineWidth=2;g.beginPath();g.moveTo(x+.08*s,y-.62*s);g.lineTo(x+.1*s,y-.3*s);g.lineTo(x+.12*s,y);g.stroke();
  g.lineCap='round';g.strokeStyle=COL;g.lineWidth=s*.045;g.beginPath();g.moveTo(x+.03*s,y-.58*s);g.quadraticCurveTo(x+.14*s,y-.5*s,x+.2*s,lerp2(y-.6*s,y-.42*s,look));g.stroke();
  g.fillStyle='rgba(245,240,230,.95)';g.fillRect(x-.01*s,y-.69*s,.06*s,.018*s);
  g.save();g.translate(x+.01*s,y-.72*s);g.scale(lerp2(1,-1,k.sm(.3,.7,look)),1);g.fillStyle=COL;g.beginPath();g.ellipse(.01*s,-.07*s,.058*s,.074*s,0,0,k.TAU);g.fill();g.beginPath();g.moveTo(.055*s,-.09*s);g.lineTo(.085*s,-.06*s);g.lineTo(.058*s,-.05*s);g.fill();
  g.fillStyle='rgba(255,200,140,.55)';g.beginPath();g.ellipse(.045*s,-.07*s,.018*s,.03*s,0,0,k.TAU);g.fill();g.fillStyle='rgba(200,210,230,.35)';g.beginPath();g.arc(-.01*s,-.12*s,.03*s,Math.PI,0);g.fill();
  g.fillStyle='rgba(255,220,170,.95)';g.beginPath();g.arc(.045*s,-.085*s,Math.max(1.1,.006*s),0,k.TAU);g.fill();g.restore()}
/* lo spettro: una stella, un prisma, l'arcobaleno con le righe scure che compaiono una alla volta */
function spettro(k,x0,y0,x1,y1,h,p,t){const{g}=k;if(p<=0)return;const L=Math.hypot(x1-x0,y1-y0),an=Math.atan2(y1-y0,x1-x0),w=L*k.ease(k.cl(p*1.6,0,1));g.save();g.translate(x0,y0);g.rotate(an);
  const gr=g.createLinearGradient(0,0,L,0);['#6a2aff','#3a5aff','#30b0ff','#40e080','#f0f040','#ffa030','#ff3030'].forEach((c,i)=>gr.addColorStop(i/6,c));g.globalAlpha=.85;g.fillStyle=gr;g.fillRect(0,-h/2,w,h);
  k.seed(763);const n=Math.floor(22*k.cl((p-.35)/.65,0,1));g.fillStyle='rgba(0,0,0,.75)';for(let i=0;i<22;i++){const px=k.rnd()*L,lw=1+k.rnd()*2.5;if(i<n&&px<w)g.fillRect(px,-h/2,lw,h)}
  g.globalAlpha=.25;g.fillStyle='#fff';g.fillRect(0,-h/2,w,h*.12);g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;notte(k,t,cam(.05));
  const MX=W*.6+cam(.07),MY=H*.16;k.glow(MX,MY,H*.035,'255,130,80',.7);g.fillStyle='#ffb090';g.beginPath();g.arc(MX,MY,H*.006,0,k.TAU);g.fill();
  /* i tetti di Milano e la Specola di Brera con la torretta */
  for(let j=0;j<16;j++){const x=W*(j*.07)+cam(.15),h=H*(.06+.05*((j*.41)%1));g.fillStyle='#14121a';g.fillRect(x,H*.62-h,W*.068,h+H*.1);g.beginPath();g.moveTo(x-W*.003,H*.62-h);g.lineTo(x+W*.034,H*.62-h-H*.025);g.lineTo(x+W*.071,H*.62-h);g.fill()}
  const BX=W*.62+cam(.25);g.fillStyle='#18161e';g.fillRect(BX-W*.2,H*.52,W*.4,H*.2);g.fillRect(BX-W*.04,H*.4,W*.08,H*.12);g.beginPath();g.arc(BX,H*.4,W*.04,Math.PI,0);g.fill();g.fillStyle='rgba(255,200,120,.75)';g.fillRect(BX-W*.004,H*.36,W*.008,H*.04);
  for(let i=0;i<8;i++){g.fillStyle=i%3==1?'rgba(255,200,120,.6)':'rgba(255,200,120,.15)';g.fillRect(BX-W*.18+i*W*.048,H*.58,W*.016,H*.035)}
  g.fillStyle='#0e0d12';g.fillRect(0,H*.72,W,H*.28);g.fillStyle='rgba(255,200,140,.1)';g.fillRect(0,H*.72,W,2);
  /* Schiaparelli al rifrattore Merz, la lampada e il tavolo con la mappa */
  const SX=W*.78+cam(.45);g.save();g.globalCompositeOperation='lighter';k.glow(SX-H*.2,H*.8,H*.2,'255,180,100',.3);g.restore();rifrattore(k,SX,H*.95,H*.48,-.75);k.umano(SX-H*.2,H*.95,H*.3,t,{dir:1,china:-.15,a1:[2.2,.3],a2:[1.5,.4],veste:.7,capelli:.6,col:'#141018',rim:'rgba(255,205,150,.85)'});
  const TX=W*.44+cam(.45),f=.9+.1*Math.sin(t*10);g.fillStyle='#1e1612';g.fillRect(TX-H*.12,H*.84,H*.24,H*.014);g.fillRect(TX-H*.11,H*.854,H*.012,H*.1);g.fillRect(TX+H*.1,H*.854,H*.012,H*.1);g.save();g.globalCompositeOperation='lighter';k.glow(TX+H*.1,H*.8,H*.15*f,'255,180,90',.5);g.restore();g.fillStyle='#e8a050';g.fillRect(TX+H*.095,H*.8,H*.014,H*.04);
  mappa(k,W*.47+cam(.3),H*.42,H*.085,k.sm(7.6,14,st)*(1-k.sm(19,20,st)),t);
  const lb=k.sm(9,10,st)*(1-k.sm(14,15,st));if(lb>0)k.text('«canali»',W*.47+cam(.3),H*.55,`italic 600 ${H*.03}px Georgia,serif`,'#ffd27a',lb,'center');
  g.fillStyle='#06060a';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.2;k.motes(t,st,30,'255,215,190',764,.2,.6);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.05,t,'#05070a',40,3)},
incontro(k,t,it,cam){const{g,W,H}=k;const M=10,slow=it<M?t:it<M+5?t-(it-M)*.8:t-4;const Z=1+.06*k.ease(k.cl(it/26,0,1));g.save();g.translate(W*.55,H*.55);g.scale(Z,Z);g.translate(-W*.55,-H*.55);
  notte(k,slow,cam(.05));
  /* Sirio, il prisma e lo spettro che si apre nel cielo */
  const SX=W*.84+cam(.08),SY=H*.14;k.glow(SX,SY,H*.04,'200,220,255',.8);g.fillStyle='#fff';g.beginPath();g.arc(SX,SY,H*.006,0,k.TAU);g.fill();
  const sp=k.sm(1.2,9,it)*(1-k.sm(24,26,it)*.5),PX=W*.74+cam(.1),PY=H*.3;g.save();g.globalAlpha=k.sm(.8,1.6,it);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;g.beginPath();g.moveTo(SX,SY);g.lineTo(PX,PY);g.stroke();
  g.fillStyle='rgba(200,230,255,.35)';g.strokeStyle='rgba(230,240,255,.9)';g.beginPath();g.moveTo(PX,PY-H*.04);g.lineTo(PX-H*.035,PY+H*.025);g.lineTo(PX+H*.035,PY+H*.025);g.closePath();g.fill();g.stroke();g.restore();
  spettro(k,PX-H*.02,PY+H*.01,W*.36+cam(.1),H*.47,H*.06,sp,t);
  /* il tetto di Sant'Ignazio */
  g.fillStyle='#14121a';g.fillRect(0,H*.66,W,H*.1);for(let i=0;i<20;i++)g.fillRect(W*i*.05+cam(.2),H*.64,W*.025,H*.02);g.fillStyle='#0e0c10';g.fillRect(0,H*.76,W,H*.24);g.fillStyle='rgba(255,200,140,.1)';g.fillRect(0,H*.76,W,2);
  const look=k.ease(k.sm(M-.8,M+1.2,it)),RX=W*.72+cam(.6),RY=H*.98,LX=RX-H*.14,LY=RY-H*.16;rifrattore(k,RX+H*.14,RY,H*.6,-.8);g.save();g.globalCompositeOperation='lighter';k.glow(LX,LY,H*.2*(.9+.1*Math.sin(t*11)),'255,180,90',.4);g.restore();g.fillStyle='#e8a050';g.fillRect(LX-H*.012,LY-H*.02,H*.024,H*.05);
  secchi(k,RX,RY,H*.6,t,look,LX,LY);
  const ox=W*.2+cam(1),u=H*.42,lxp=ox+u*.33,lyp=H*1.03-u*.74;k.orion(ox,H*1.03,u,t,{rimTop:'rgba(200,180,255,.85)',rimLow:'rgba(255,200,130,.85)'});k.lux(lxp,lyp,u,t,k.lerp(.85,1,k.sm(M,M+3,it)));
  /* Lux si scompone anche lei: un piccolo arcobaleno dal ragazzo */
  const lr=k.sm(M+.5,M+2,it)*(1-k.sm(M+7,M+9,it));if(lr>0){g.save();g.globalCompositeOperation='lighter';['255,60,60','255,160,40','240,240,60','60,230,120','60,170,255','110,80,255'].forEach((c,i)=>{g.globalAlpha=lr*.5;g.strokeStyle=`rgb(${c})`;g.lineWidth=H*.006;g.beginPath();g.arc(lxp,lyp,H*(.08+i*.012),-Math.PI*.9,-Math.PI*.1);g.stroke()});g.restore()}
  const b=k.sm(M,M+1.5,it)*(1-k.sm(M+5,M+8,it));if(b>0){const tx=RX,ty=RY-H*.48;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<50;i++){const u2=((i/50)+it*.25)%1,cx=lerp2(lxp,tx,u2),cy=lerp2(lyp,ty,u2)-Math.sin(u2*Math.PI)*H*.1;g.globalAlpha=b*(1-Math.abs(u2-.5)*1.2);k.glow(cx,cy,H*.02,'255,215,130',.6)}g.restore()}
  g.save();g.globalAlpha*=.7;k.motes(slow,it,30,'255,220,200',765,.25,.8);g.restore();g.restore()}
}})();
window.PORTALE.prec='75_pons_brooks';window.PORTALE.succ='77_lemmon';
