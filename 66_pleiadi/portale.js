/* Portale 66 · M45 Pleiadi → Pisa, 12 novembre 1581: l'incontro con Galileo diciassettenne.
   Video «spettacolare» dei personaggi guida (STILE.md § 8 bis): c'è l'atto in più, l'incontro. */
window.PORTALE={
n:'66',nome:'M45 Pleiadi',costellazione:'Costellazione del Toro',distanza:'≈ 444 anni luce',scatto:'12 novembre 2025',scattoAnno:2025,
clip:{file:'../asset/66/scena.mp4',audio:'../asset/66/ambiente.m4a',x:[.45,.65]},
asset:'../asset/66/',fuoco:[.5,.493],zoom:1.9,spegni:false,
sottotitolo:'La luce delle Pleiadi parte da Pisa nel novembre 1581. Sui gradini del Duomo c’è un ragazzo di 17 anni: Galileo.',
stelle:['Le Pleiadi sono vicine: a occhio nudo se ne vedono sei o sette.','Nella foto sono centinaia, avvolte da una nube di polvere che riflette la loro luce azzurra.'],
anniFa:444,dataArrivo:'12 novembre 1581',arrivo:'Pisa: Galileo ha 17 anni',etichettaArrivo:'La luce delle Pleiadi parte',
dove:{tipo:'mappa',box:[6.2,40.8,15.8,46.4],punto:[10.396,43.723],etichetta:'qui: Pisa, piazza del Duomo',titolo:'Dove siamo',nota:'Siamo in Toscana, nel Granducato dei Medici.',nomi:[['Tirreno',10.6,41.6,'#bfe3ff'],['Firenze',11.9,43.25,'#3b2a1a']]},
capScena:'Pisa, 1581',epoca:'Pisa · novembre 1581',
didascalie:['Pisa, 2 novembre 1581: nel Duomo si dice la Messa dei morti. In fondo, uno studente di 17 anni guarda una lampada che oscilla e conta i battiti del suo polso.','Per noi è il 12 novembre: in Italia il calendario è dieci giorni indietro. Fra un anno il papa li toglierà.','La sera lo stesso ragazzo è sui gradini del Duomo, con una lanterna e un libro, e guarda le Pleiadi. Si chiama Galileo Galilei.'],
incontro:{clip:[{file:'../asset/66/scena2.mp4',audio:'../asset/66/ambiente2.m4a',x:.55},{file:'../asset/66/scena3.mp4',audio:'../asset/66/ambiente3.m4a',x:[.5,.6],da:17.6}],durata:34,momento:14,capitolo:'L’incontro',epoca:'Pisa · novembre 1581 · Galileo Galilei, 17 anni',
  didascalie:[[2.4,8.4,'A occhio nudo le Pleiadi sono sei o sette stelle. Nel 1610, con il suo cannocchiale, Galileo ne disegnerà 36.'],[8.7,13.2,'Nella fotografia di questo libro sono centinaia.']],
  battute:[[15.4,18.4,'personaggio','Sono sette.'],[18.7,21.6,'ragazzo','Tu… tu mi vedi?'],[21.9,27,'personaggio','Bisogna guardare a lungo una cosa sola. Allora ti dice il suo segreto.']],
  citazione:{t0:27.4,t1:33.6,testo:'La filosofia è scritta in questo grandissimo libro che continuamente ci sta aperto innanzi a gli occhi (io dico l’universo), ma non si può intendere se prima non s’impara a intender la lingua, e conoscer i caratteri, ne’ quali è scritto.',fonte:'Galileo Galilei, Il Saggiatore, 1623'}},
frase:['«Lux. Mi ha visto.»','«Ti vede chi guarda il cielo.»'],pagina:'613',capitolo:'Portale 66',
personaggi:{x:.2,u:.42,forma:.75,rimTop:'rgba(170,200,255,.8)',rimLow:'rgba(255,200,130,.85)'},
suono:{scena:[73.42,110,146.8,185,220],vento:.03,rombo:0,rumoreScena:['bandpass',2200,2000,6,.01,3,3]},
scienza:['Le Pleiadi (M45) sono un ammasso di stelle giovani a circa 444 anni luce: la luce della foto è partita nel 1581.','Galileo si iscrive a medicina all’Università di Pisa nel settembre 1580; nel novembre 1581 ha 17 anni.','Nel Sidereus Nuncius (1610) Galileo disegna le Pleiadi con 36 stelle, viste con il cannocchiale.','A metà novembre sono attive le Tauridi: stelle cadenti che sembrano partire dal Toro, vicino alle Pleiadi, famose per i bolidi lenti e luminosi.','Con la bolla Inter gravissimas (1582) papa Gregorio XIII riforma il calendario: dopo giovedì 4 ottobre 1582 viene venerdì 15 ottobre.'],
verifiche:['La lampada misurata con il polso è un racconto di Vincenzo Viviani, non un fatto sicuro; la lampada di bronzo di oggi fu appesa nel 1587. La Messa dei morti cade sul 2 novembre giuliano, il giorno in cui parte la luce.','Distanza delle Pleiadi: circa 136 parsec, cioè circa 444 anni luce (misure di Gaia); con l’incertezza la data si sposta di qualche anno.','In Italia, nel 1581, si usava ancora il calendario giuliano: il nostro 12 novembre 1581 era il loro 2 novembre.','La citazione è vera ma Galileo la scrive nel 1623, a 59 anni: nel video compare come «parole che scriverà».','Le Tauridi sono attive in quei giorni; il bolido preciso del video è inventato.','L’incontro e il dialogo sono inventati (sono il racconto del libro); il ritratto di Galileo ragazzo è libero, non esistono suoi ritratti a 17 anni.'],
daDecidere:['La musica: questo video è pensato per un brano suo, che sale nel momento in cui Galileo si gira.']
};
window.SCENA=(()=>{
const P=window.PORTALE,FOTO=new Image();FOTO.src=P.asset+'foto.jpg';
const PLE=[[0,0,1],[-.9,.12,.8],[-.98,-.06,.6],[.5,.36,.8],[.9,.06,.75],[.55,-.32,.7],[.82,-.62,.6]];
function pleiadi(k,x,y,r,t,a=1){const{g}=k;g.save();g.globalAlpha*=a;k.glow(x,y,r*2.6,'120,160,255',.22);for(const[px,py,m]of PLE){const sx=x+px*r,sy=y+py*r,tw=.85+.15*Math.sin(t*3+px*9);k.glow(sx,sy,r*.55*m,'170,200,255',.5*tw);g.fillStyle='#f2f6ff';g.beginPath();g.arc(sx,sy,Math.max(1.2,r*.09*m),0,k.TAU);g.fill()}g.restore()}
function sky(k,t,slow){const{g,W,H}=k;k.sky([[0,'#03061a'],[.55,'#0c1638'],[.85,'#1c2a4c'],[1,'#2b3550']],.8);k.stars(slow,320,.7,0,66,1);k.milkyWay(0,67,.05)}
/* --- architetture della piazza (sagome con il filo di luce) --- */
const MARBLE='rgba(200,212,255,.22)';
function arches(k,x0,x1,y,h,n,col){const{g}=k;g.strokeStyle=col;g.lineWidth=Math.max(1,h*.08);const w=(x1-x0)/n;for(let i=0;i<n;i++){const cx=x0+w*(i+.5);g.beginPath();g.moveTo(cx-w*.35,y);g.lineTo(cx-w*.35,y-h*.55);g.arc(cx,y-h*.55,w*.35,Math.PI,0);g.lineTo(cx+w*.35,y);g.stroke()}}
function torre(k,x,y,h,tilt,col){const{g}=k;const w=h*.17;g.save();g.translate(x,y);g.rotate(tilt);g.fillStyle=col;g.fillRect(-w/2,-h,w,h);g.fillRect(-w*.38,-h*1.09,w*.76,h*.09);
  for(let i=0;i<7;i++){const yy=-h*(.12+i*.125);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-w/2,yy-h*.005,w,h*.01);arches(k,-w/2,w/2,yy+h*.11,h*.1,5,MARBLE)}arches(k,-w*.38,w*.38,-h*1.0,h*.07,4,MARBLE);
  g.fillStyle='rgba(200,212,255,.18)';g.fillRect(w*.38,-h,w*.12,h);g.restore()}
function battistero(k,x,y,s,col){const{g}=k;g.fillStyle=col;g.fillRect(x-s*.5,y-s*.62,s,s*.62);g.beginPath();g.moveTo(x-s*.5,y-s*.6);g.quadraticCurveTo(x-s*.45,y-s*1.02,x,y-s*1.1);g.quadraticCurveTo(x+s*.45,y-s*1.02,x+s*.5,y-s*.6);g.fill();
  g.fillRect(x-s*.04,y-s*1.22,s*.08,s*.14);arches(k,x-s*.5,x+s*.5,y-s*.05,s*.22,9,MARBLE);arches(k,x-s*.5,x+s*.5,y-s*.34,s*.16,14,MARBLE)}
function duomo(k,x,y,s,col){const{g}=k;g.fillStyle=col;g.fillRect(x,y-s*.5,s*1.25,s*.5);g.beginPath();g.moveTo(x-s*.02,y);g.lineTo(x-s*.02,y-s*.62);g.lineTo(x+s*.08,y-s*.62);g.lineTo(x+s*.1,y-s*.82);g.lineTo(x+s*.3,y-s*.9);g.lineTo(x+s*.5,y-s*.82);g.lineTo(x+s*.52,y-s*.62);g.lineTo(x+s*.62,y-s*.62);g.lineTo(x+s*.62,y);g.fill();
  g.fillRect(x+s*.85,y-s*.66,s*.24,s*.1);g.beginPath();g.ellipse(x+s*.97,y-s*.66,s*.12,s*.13,0,Math.PI,0);g.fill();g.fillRect(x+s*.965,y-s*.83,s*.01,s*.05);
  for(let i=0;i<4;i++)arches(k,x+(i>1?s*.1:0),x+s*.62-(i>1?s*.1:0),y-s*(.48+i*.1),s*.09,i>1?10:14,MARBLE);arches(k,x+s*.02,x+s*.6,y-s*.02,s*.3,7,'rgba(200,212,255,.16)')}
/* --- Galileo seduto, di profilo verso sinistra. look: 0 = guarda in alto le Pleiadi, 1 = guarda il ragazzo --- */
function galileo(k,x,y,s,t,look,point,lx,ly){const{g}=k;const COL='#17121c';
  const lit=(path,a)=>{g.save();g.clip(path);const gr=g.createRadialGradient(lx,ly,0,lx,ly,s*1.1);gr.addColorStop(0,`rgba(255,200,120,${a})`);gr.addColorStop(1,'rgba(255,170,90,0)');g.fillStyle=gr;g.fillRect(x-s,y-s*1.2,s*2,s*1.4);g.restore()};
  const body=new Path2D(),pts=[[0,-.64],[-.08,-.56],[-.075,-.3],[-.12,-.245],[-.27,-.255],[-.28,-.06],[-.34,.01],[-.2,.01],[-.19,-.14],[-.04,-.13],[.17,0],[.13,-.36],[.075,-.6]];pts.forEach(([a,b],i)=>i?body.lineTo(x+a*s,y+b*s):body.moveTo(x+a*s,y+b*s));body.closePath();
  g.fillStyle=COL;g.fill(body);lit(body,.5);g.strokeStyle='rgba(170,195,255,.35)';g.lineWidth=2;g.beginPath();g.moveTo(x+.075*s,y-.6*s);g.lineTo(x+.13*s,y-.36*s);g.lineTo(x+.17*s,y);g.stroke();
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=s*.006;for(const f of[.02,.07,.11]){g.beginPath();g.moveTo(x+f*s,y-.5*s);g.quadraticCurveTo(x+(f+.03)*s,y-.25*s,x+(f+.05)*s,y);g.stroke()}
  /* braccio: tiene il libro, oppure indica le Pleiadi */
  const sh=[x-.01*s,y-.56*s];g.lineCap='round';g.strokeStyle=COL;g.lineWidth=s*.055;
  if(point>0){const hx=lerp2(x-.17*s,x-.3*s,point),hy=lerp2(y-.3*s,y-.88*s,point);g.beginPath();g.moveTo(sh[0],sh[1]);g.quadraticCurveTo(lerp2(x-.12*s,x-.12*s,point),lerp2(y-.4*s,y-.72*s,point),hx,hy);g.stroke();g.fillStyle='rgba(255,200,140,.8)';g.beginPath();g.arc(hx,hy,s*.022,0,k.TAU);g.fill()}
  else{g.beginPath();g.moveTo(sh[0],sh[1]);g.quadraticCurveTo(x-.1*s,y-.38*s,x-.19*s,y-.3*s);g.stroke()}
  g.save();g.translate(x-.2*s,y-.29*s);g.rotate(-.25);g.fillStyle='#2a1f18';g.fillRect(-s*.07,-s*.03,s*.14,s*.05);g.fillStyle='rgba(255,236,200,.9)';g.fillRect(-s*.065,-s*.035,s*.13,s*.018);g.restore();
  /* gorgiera */
  g.fillStyle='rgba(240,228,205,.95)';for(let i=0;i<9;i++){const a=Math.PI*(i/8),cx=x-.005*s+Math.cos(a)*.055*s,cy=y-.635*s+Math.sin(a)*.012*s;g.beginPath();g.arc(cx,cy,s*.016,0,k.TAU);g.fill()}
  /* testa che ruota: tilt da -0,55 (in alto) a 0,08 (verso il ragazzo) */
  const tilt=-.55+.63*look;g.save();g.translate(x-.005*s,y-.66*s);g.rotate(tilt);const hd=new Path2D();
  hd.moveTo(.02*s,-.02*s);hd.quadraticCurveTo(.07*s,-.1*s,.01*s,-.15*s);hd.quadraticCurveTo(-.05*s,-.16*s,-.07*s,-.11*s);hd.lineTo(-.085*s,-.085*s);hd.lineTo(-.073*s,-.075*s);hd.quadraticCurveTo(-.074*s,-.05*s,-.064*s,-.045*s);hd.lineTo(-.066*s,-.035*s);hd.quadraticCurveTo(-.05*s,-.01*s,-.025*s,0);hd.closePath();
  g.fillStyle=COL;g.fill(hd);g.save();g.clip(hd);const gr=g.createLinearGradient(-.09*s,0,.03*s,0);gr.addColorStop(0,'rgba(255,196,130,.85)');gr.addColorStop(.35,'rgba(255,170,100,.25)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(-.1*s,-.2*s,.2*s,.22*s);g.restore();
  g.fillStyle='#0f0b12';for(const[a,b,r]of[[.0,-.14,.04],[.03,-.12,.04],[.045,-.085,.035],[-.03,-.15,.03],[.035,-.05,.025]]){g.beginPath();g.arc(a*s,b*s,r*s,0,k.TAU);g.fill()}
  g.fillStyle='rgba(255,215,160,.95)';g.beginPath();g.arc(-.05*s,-.09*s,Math.max(1.2,.007*s)*(.6+.6*look),0,k.TAU);g.fill();g.restore()}
const lerp2=(a,b,u)=>a+(b-a)*u;
function lanterna(k,x,y,s,t){const{g}=k;const f=.9+.1*Math.sin(t*13)+.05*Math.sin(t*31);k.glow(x,y-s*.12,s*2.2*f,'255,180,90',.35);g.fillStyle='#120d10';g.fillRect(x-s*.08,y-s*.22,s*.16,s*.22);g.fillStyle=`rgba(255,215,140,${.85*f})`;g.fillRect(x-s*.055,y-s*.19,s*.11,s*.15);g.fillStyle='#120d10';g.beginPath();g.moveTo(x-s*.1,y-s*.22);g.lineTo(x,y-s*.3);g.lineTo(x+s*.1,y-s*.22);g.fill()}
function lente(k,t,it,x,y,r){const{g}=k;const a=k.sm(2.4,3.6,it)*(1-k.sm(12.6,13.6,it));if(a<=0)return;const rr=r*(.6+.4*k.ease(k.sm(2.4,3.8,it)));g.save();g.globalAlpha*=a;
  g.fillStyle='rgba(2,4,14,.94)';g.beginPath();g.arc(x,y,rr,0,k.TAU);g.fill();g.save();g.clip();
  const ph=k.sm(8.4,10.4,it);if(ph>0&&FOTO.complete&&FOTO.naturalWidth){const iw=FOTO.naturalWidth,ih=FOTO.naturalHeight,sw=iw*.5;g.globalAlpha=a*ph;g.drawImage(FOTO,P.fuoco[0]*iw-sw/2,P.fuoco[1]*ih-sw/2,sw,sw,x-rr,y-rr,rr*2,rr*2);g.globalAlpha=a}
  const d=k.sm(4.6,7.2,it)*(1-ph);if(d>0){k.seed(1610);g.fillStyle=`rgba(235,240,255,${d})`;for(let i=0;i<36;i++){const an=k.rnd()*k.TAU,q=Math.sqrt(k.rnd())*.85,px=x+Math.cos(an)*q*rr,py=y+Math.sin(an)*q*rr*.8,m=k.rnd();if(i/36>k.sm(4.6,7.2,it))continue;g.beginPath();g.arc(px,py,rr*(.008+.01*m),0,k.TAU);g.fill();g.strokeStyle=`rgba(235,240,255,${d*.6})`;g.lineWidth=1;const l=rr*(.015+.012*m);g.beginPath();g.moveTo(px-l,py);g.lineTo(px+l,py);g.moveTo(px,py-l);g.lineTo(px,py+l);g.stroke()}}
  pleiadi(k,x,y,rr*.38,t,1-ph);g.restore();g.strokeStyle='rgba(255,210,122,.85)';g.lineWidth=2.5;g.beginPath();g.arc(x,y,rr,0,k.TAU);g.stroke();g.strokeStyle='rgba(255,210,122,.25)';g.lineWidth=8;g.stroke();g.restore()}
/* la mattina: la Messa dei morti in Duomo, la lampada che oscilla ed il ragazzo che conta con il polso */
function duomoDentro(k,t,st,cam,a){if(a<=0)return;const{g,W,H}=k;g.save();g.globalAlpha=a;
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#07050a');bg.addColorStop(.6,'#1a120d');bg.addColorStop(1,'#0c0907');g.fillStyle=bg;g.fillRect(0,0,W,H);
  for(let i=0;i<6;i++){const cx=W*(.06+i*.18)+cam(.3),cw=W*.035;for(let j=0;j<14;j++){g.fillStyle=j%2?'rgba(90,80,72,.55)':'rgba(170,160,150,.45)';g.fillRect(cx-cw/2,H*.08+j*H*.05,cw,H*.05)}}
  k.seed(1102);for(let i=0;i<18;i++){const x=W*k.rnd()+cam(.6),y=H*(.66+.12*k.rnd()),f=.8+.2*Math.sin(t*9+i*3);k.glow(x,y,H*.035*f,'255,170,80',.35);g.fillStyle=`rgba(255,220,150,${.9*f})`;g.fillRect(x-1.5,y-H*.012,3,H*.012)}
  for(let i=0;i<9;i++){const x=W*(.12+i*.1)+cam(.7),y=H*.93;g.fillStyle='#050405';g.beginPath();g.ellipse(x,y-H*.09,H*.045,H*.1,0,0,k.TAU);g.fill();g.beginPath();g.arc(x,y-H*.21,H*.03,0,k.TAU);g.fill()}
  const ox=W*.52+cam(.4),oy=-H*.02,L=H*.56,T=3.4,A=.2*Math.exp(-st*.06),th=A*Math.cos(k.TAU*st/T),lx=ox+Math.sin(th)*L,ly=oy+Math.cos(th)*L;
  g.strokeStyle='rgba(120,100,80,.9)';g.lineWidth=2;g.beginPath();g.moveTo(ox,oy);g.lineTo(lx,ly);g.stroke();
  k.glow(lx,ly+H*.03,H*.14,'255,180,90',.45);g.fillStyle='#2a1d12';g.beginPath();g.moveTo(lx-H*.05,ly);g.lineTo(lx+H*.05,ly);g.lineTo(lx+H*.025,ly+H*.05);g.lineTo(lx-H*.025,ly+H*.05);g.fill();k.glow(lx,ly+H*.02,H*.03,'255,230,170',.9);
  const gx=W*.2+cam(.7),gy=H*.97;galileo(k,gx,gy,H*.5,t,.6,0,lx,ly);
  const pu=.5+.5*Math.sin(t*k.TAU*1.2);k.glow(gx+H*.04,gy-H*.22,H*.02,'255,215,130',.35*pu);
  g.restore()}
return{
/* atto 5: la piazza, da lontano */
disegna(k,t,st,cam){const{g,W,H}=k;sky(k,t,t);
  pleiadi(k,W*.66+cam(.1),H*.18,H*.03,t);g.fillStyle='rgba(255,190,140,.9)';g.beginPath();g.arc(W*.56+cam(.1),H*.31,H*.004,0,k.TAU);g.fill();k.glow(W*.56+cam(.1),H*.31,H*.02,'255,170,110',.5);
  const yb=H*.8,COL='#121729';battistero(k,W*.1+cam(.4),yb,H*.3,COL);duomo(k,W*.3+cam(.45),yb,H*.4,COL);torre(k,W*.86+cam(.5),yb,H*.46,.07,COL);
  g.fillStyle='#0b0f1a';g.fillRect(0,yb,W,H-yb);g.fillStyle='rgba(200,212,255,.12)';g.fillRect(W*.29+cam(.45),yb-H*.012,W*.27,H*.012);
  const gx=W*.43+cam(.45);lanterna(k,gx-H*.03,yb-H*.004,H*.05,t);galileo(k,gx,yb-H*.006,H*.11,t,0,0,gx-H*.03,yb-H*.02);
  k.motes(t,st,30,'200,215,255',661,.2,.6);
  duomoDentro(k,t,st,cam,1-k.sm(7.6,9.6,st))},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.4,H*1.0,H*.05,t,'#05070d',40,3);k.grass(W*.7,W,H*1.0,H*.05,t,'#05070d',30,5)},
/* atto in più: l'incontro, da vicino */
incontro(k,t,it,cam){const{g,W,H}=k;const M=14,slow=it<M?t:it<M+5?t-(it-M)*.8:t-4;const Z=1+.08*k.ease(k.cl(it/30,0,1));g.save();g.translate(W*.55,H*.55);g.scale(Z,Z);g.translate(-W*.55,-H*.55);sky(k,t,slow);
  const PX=W*.3+cam(.1),PY=H*.2;pleiadi(k,PX,PY,H*.045,slow);
  torre(k,W*.06+cam(.2),H*.72,H*.36,.07,'#161c30');
  const COL='#101424';g.fillStyle=COL;g.fillRect(W*.5+cam(.5),H*.1,W*.6,H*.62);for(let i=0;i<3;i++)arches(k,W*.5+cam(.5),W*1.05+cam(.5),H*(.32+i*.13),H*.12,9-i,'rgba(200,212,255,.14)');
  arches(k,W*.5+cam(.5),W*1.05+cam(.5),H*.72,H*.36,3,'rgba(200,212,255,.2)');
  for(let i=0;i<4;i++){g.fillStyle=['#161a2a','#131726','#101322','#0c0f1b'][i];g.fillRect(W*.32+cam(.6)-i*W*.04,H*(.72+i*.045),W*.8,H*.05);g.fillStyle='rgba(200,212,255,.1)';g.fillRect(W*.32+cam(.6)-i*W*.04,H*(.72+i*.045),W*.8,2)}
  g.fillStyle='#070a12';g.fillRect(0,H*.9,W,H*.1);
  const look=k.ease(k.sm(M-.8,M+1.2,it)),point=k.sm(1.2,2.6,it)*(1-k.sm(6.5,8,it)),gx=W*.67+cam(.6),gy=H*.77,LX=W*.56+cam(.6),LY=H*.765;
  lanterna(k,LX,LY,H*.12,t);galileo(k,gx,gy,H*.56,t,look,point,LX,LY-H*.06);
  const ox=W*.2+cam(1),u=H*.42,lxp=ox+u*.33,lyp=H*1.03-u*.74;k.orion(ox,H*1.03,u,t,{rimTop:'rgba(170,200,255,.8)',rimLow:'rgba(255,200,130,.85)'});k.lux(lxp,lyp,u,t,k.lerp(.75,1,k.sm(M,M+3,it)));
  const b=k.sm(M,M+1.5,it)*(1-k.sm(M+6,M+9,it));if(b>0){const ex=gx-H*.04,ey=gy-H*.35;g.save();g.globalCompositeOperation='lighter';
    for(let i=0;i<60;i++){const u2=((i/60)+it*.25)%1,cx=lerp2(lxp,ex,u2),cy=lerp2(lyp,ey,u2)-Math.sin(u2*Math.PI)*H*.12;g.globalAlpha=b*(1-Math.abs(u2-.5)*1.2);k.glow(cx,cy,H*.02,'255,215,130',.6)}
    g.globalAlpha=b;const rr=H*.07*(1+(it-M)*2.2);g.strokeStyle=`rgba(255,215,130,${.35*(1-k.sm(M,M+1.6,it))})`;g.lineWidth=3;g.beginPath();g.arc(ex,ey,rr,0,k.TAU);g.stroke();k.glow(ex,ey,H*.1,'255,215,130',.35);g.restore()}
  const fb=k.cl((it-(M-1.7))/1.3,0,1);if(fb>0&&fb<1){const ax=PX+H*.12,ay=PY+H*.02,bx=gx-H*.02,by=H*.42,e=k.ease(fb),hx=lerp2(ax,bx,e),hy=lerp2(ay,by,e),tl=Math.min(e,.35),tx=lerp2(ax,bx,e-tl),ty=lerp2(ay,by,e-tl),br=Math.sin(fb*Math.PI);
    g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(tx,ty,hx,hy);gr.addColorStop(0,'rgba(140,255,200,0)');gr.addColorStop(1,`rgba(220,255,235,${.9*br})`);g.strokeStyle=gr;g.lineCap='round';g.lineWidth=H*.008;g.beginPath();g.moveTo(tx,ty);g.lineTo(hx,hy);g.stroke();
    k.glow(hx,hy,H*.05,'200,255,225',.9*br);k.glow(hx,hy,H*.012,'255,255,255',br);g.globalAlpha=.1*br;g.fillStyle='rgb(150,220,200)';g.fillRect(0,0,W,H);g.restore()}
  const sw=k.sm(M,M+1,it)*(1-k.sm(M+3,M+7,it));if(sw>0){g.save();g.globalCompositeOperation='lighter';k.glow(PX,PY,H*.25,'150,185,255',.35*sw);g.restore()}
  lente(k,t,it,PX,PY+H*.04,H*.17);
  g.save();g.globalAlpha*=.8;k.motes(slow,it,40,'255,220,160',662,.25,.8);g.restore();g.restore()}
}})();
window.PORTALE.prec='65_elica';window.PORTALE.succ='67_albireo';
