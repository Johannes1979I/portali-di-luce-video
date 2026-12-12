/* Portale 49 · IC 5146 Nebulosa Bozzolo → 28 maggio 585 a.C.: l'eclissi di Talete.
   Video «spettacolare» dei personaggi guida (STILE.md § 8 bis): l'eclissi totale in diretta; Talete vede il ragazzo. */
window.PORTALE={
n:'49',nome:'IC 5146 Nebulosa Bozzolo',costellazione:'Costellazione del Cigno',distanza:'≈ 2.600 anni luce (stima incerta)',scatto:'31 maggio 2024',scattoAnno:2024,
clip:{file:'../asset/49/scena3.mp4',audio:'../asset/49/ambiente3.m4a',x:[.45,.75]},
asset:'../asset/49/',fuoco:[.555,.481],zoom:2,
sottotitolo:'Dalla nebulosa Bozzolo a Mileto, il giorno in cui il Sole si spense. Talete lo aveva previsto.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta il Bozzolo: una piccola nube rossa e azzurra in fondo a un lungo fiume di polvere scura.'],
anniFa:2608,dataArrivo:'28 maggio 585 a.C.',arrivo:'Il giorno dell’eclissi di Talete',etichettaArrivo:'La luce del Bozzolo parte',
dove:{tipo:'mappa',box:[25.6,35.8,36.4,42.4],punto:[27.28,37.53],etichetta:'qui: Mileto (Turchia)',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora Mileto era sul mare.',nomi:[['Egeo',26.2,38.9,'#bfe3ff'],['fiume Halys',34.4,40.6,'#bfe3ff'],['Anatolia',31.4,39,'#3b2a1a']]},
capScena:'Mileto',epoca:'28 maggio 585 a.C. · Mileto',
didascalie:['Mileto, sulla costa dell’Asia Minore. Qui vive Talete, il primo che prova a spiegare il mondo senza raccontare miti.','Secondo lo storico Erodoto, Talete aveva annunciato agli Ioni che quell’anno il giorno si sarebbe fatto notte.','È il 28 maggio 585 a.C. Lontano, sul fiume Halys, Lidi e Medi combattono da sei anni.'],
incontro:{clip:[{file:'../asset/49/scena.mp4',audio:'../asset/49/ambiente.m4a',x:[.5,.55]},{file:'../asset/49/scena4.mp4',audio:'../asset/49/ambiente4.m4a',x:[.3,.55],da:26.4},{file:'../asset/49/scena2.mp4',audio:'../asset/49/ambiente2.m4a',x:.5,da:31.2}],durata:38,momento:15,capitolo:'L’eclissi',epoca:'28 maggio 585 a.C. · Talete di Mileto',rintocchi:[13,25.2],
  didascalie:[[1,6.6,'Nel pomeriggio la Luna comincia a coprire il Sole. Sotto l’albero le macchie di luce diventano tante piccole falci.'],[7,12.2,'La luce si fa fredda e strana. Il vento cala, gli uccelli tacciono.'],[27,31.4,'Sul fiume Halys i soldati vedono il giorno farsi notte. Lasciano le armi, e fanno la pace.']],
  battute:[[16,19.4,'personaggio','Non avere paura. Il cielo non è arrabbiato: segue le sue regole.'],[19.7,22.4,'ragazzo','E lei… le sa leggere?'],[22.7,25.6,'personaggio','Si possono imparare. Basta guardare, e contare.']],
  citazione:{t0:31.7,t1:37.6,testo:'Mentre combattevano, il giorno all’improvviso divenne notte. Questo cambiamento del giorno Talete di Mileto lo aveva annunciato agli Ioni, fissandone il termine proprio nell’anno in cui avvenne.',fonte:'Erodoto, Storie, I, 74 (traduzione libera)'}},
frase:['«Il cielo si può leggere.»','«Come un libro. E tu hai appena imparato la prima riga.»'],pagina:'380',capitolo:'Portale 49',
personaggi:{x:.15,u:.45,forma:.74,rimTop:'rgba(255,225,180,.95)',rimLow:'rgba(255,225,180,.9)'},
suono:{vento:.06,rombo:0,rumoreScena:['bandpass',3600,3200,4,.014,3,3]},
scienza:['L’eclissi totale di Sole del 28 maggio 585 a.C. è la prima di cui si conosca la data grazie a un racconto storico: Erodoto scrive che fermò la battaglia tra Lidi e Medi sul fiume Halys, e che portò alla pace.','Erodoto racconta anche che Talete di Mileto l’aveva prevista. Come abbia fatto non si sa: forse conosceva i cicli delle eclissi annotati dai Babilonesi.','Durante un’eclissi le macchie di luce sotto gli alberi diventano piccole falci: ogni spiraglio tra le foglie fa da «camera oscura».','La foto del Bozzolo è stata scattata il 31 maggio 2024: tre giorni dopo l’anniversario dell’eclissi.'],
verifiche:['Regola delle distanze incerte: si usa il valore, dentro le stime pubblicate, che porta all’evento; nel video è indicato come «stima incerta». La forbice va ricontrollata sulle fonti prima della stampa.','La data dell’eclissi è calcolata (28 maggio 585 a.C., nel calendario giuliano). Se a Mileto sia stata totale non è sicuro: dipende dal lento rallentamento della rotazione della Terra. Il video la mostra totale.','Il dialogo è il racconto del libro; il ritratto di Talete è libero (non esistono suoi ritratti dal vero).','Sicurezza: il Sole parzialmente eclissato non si guarda mai a occhio nudo. Talete guarda le falci di luce per terra; alza gli occhi solo durante la totalità.'],
daDecidere:['Il dialogo e la battuta finale sono proposte: vanno presi dal testo del libro.','La traduzione di Erodoto è libera: si può sostituire con una traduzione pubblicata (con il permesso dell’editore).','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const lerp=(a,b,u)=>a+(b-a)*u,hx2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,u)=>{const A=hx2(a),B=hx2(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')+')'};
function colonna(k,x,y,h,col,rim){const{g}=k;const w=h*.09;g.fillStyle=col;g.fillRect(x-w*.6,y-h*.03,w*1.2,h*.03);g.fillRect(x-w/2,y-h*.95,w,h*.92);g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;for(let i=1;i<5;i++){g.beginPath();g.moveTo(x-w/2+i*w/5,y-h*.93);g.lineTo(x-w/2+i*w/5,y-h*.03);g.stroke()}
  g.fillRect(x-w*.85,y-h*.99,w*1.7,h*.045);g.strokeStyle=col;g.lineWidth=Math.max(1.5,w*.12);for(const o of[-1,1]){g.beginPath();g.arc(x+o*w*.7,y-h*.955,w*.22,0,k.TAU);g.stroke()}g.fillRect(x-w*.7,y-h*1.03,w*1.4,h*.04);
  if(rim){g.strokeStyle=rim;g.lineWidth=1;g.beginPath();g.moveTo(x-w/2,y-h*.03);g.lineTo(x-w/2,y-h*.93);g.stroke()}}
function tempio(k,x,y,h,n,col,rim){const{g}=k;for(let i=0;i<n;i++)colonna(k,x+i*h*.32,y,h,col,rim);g.fillStyle=col;g.fillRect(x-h*.1,y-h*1.14,(n-1)*h*.32+h*.2,h*.11);g.beginPath();g.moveTo(x-h*.12,y-h*1.14);g.lineTo(x+(n-1)*h*.16,y-h*1.34);g.lineTo(x+(n-1)*h*.32+h*.12,y-h*1.14);g.fill()}
/* Talete: chitone e mantello, barba, bastone. look: 0 guarda a terra, 1 guarda il cielo, 2 guarda il ragazzo */
function talete(k,x,y,s,t,look,rim,staff){const{g}=k;const ch=look<1?lerp(.32,-.3,look):lerp(-.3,.04,look-1);
  const r=k.umano(x,y,s,t,{dir:-1,china:ch,a1:[.25,.2],a2:[.9,-.5],veste:1,capelli:.55,col:'#1c1620',rim});
  const[hx,hy]=r.testa;g.fillStyle='#1c1620';g.beginPath();g.ellipse(hx-s*.03,hy+s*.055,s*.035,s*.03,0,0,k.TAU);g.fill();g.strokeStyle=rim;g.lineWidth=1;g.beginPath();g.ellipse(hx-s*.03,hy+s*.055,s*.035,s*.03,0,Math.PI*.4,Math.PI*1.1);g.stroke();
  g.strokeStyle='rgba(255,235,200,.28)';g.lineWidth=Math.max(1.5,s*.018);g.beginPath();g.moveTo(x+s*.06,y-s*.78);g.quadraticCurveTo(x,y-s*.55,x-s*.07,y-s*.3);g.stroke();
  if(staff){const[bx,by]=r.mano2;g.strokeStyle='#4a3420';g.lineWidth=Math.max(2,s*.014);g.beginPath();g.moveTo(bx-s*.03,y);g.lineTo(bx+s*.01,by-s*.2);g.stroke()}return r}
return{
/* la scena: Talete disegna figure nella sabbia, sulla terrazza sopra il porto */
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#5e8ac4'],[.5,'#a8c0d8'],[.85,'#e8e0cc'],[1,'#f2e6cc']],.6);k.sun(W*.6+cam(.06),H*.16,H*.035,'255,250,235','255,230,180',.9);
  g.save();g.globalAlpha=.5;k.cloudBand(.3,.04,'rgba(255,255,255,.85)',cam(.06),st,490,12);g.restore();
  k.water(.56,.72,'#8ab0cc','#2a5a7a',st,'255,245,220',30,.35);
  for(let i=0;i<3;i++){const x=W*(.25+i*.12)+cam(.2),b=Math.sin(t*1.2+i)*H*.003;g.fillStyle='#2a2218';g.beginPath();g.moveTo(x-H*.05,H*.62+b);g.quadraticCurveTo(x,H*.645+b,x+H*.05,H*.62+b);g.fill();g.strokeStyle='#2a2218';g.lineWidth=1.5;g.beginPath();g.moveTo(x,H*.625+b);g.lineTo(x,H*.55+b);g.stroke();g.fillStyle='rgba(240,232,214,.9)';g.beginPath();g.moveTo(x+1,H*.555+b);g.lineTo(x+H*.03,H*.6+b);g.lineTo(x+1,H*.6+b);g.fill()}
  g.fillStyle='#c8b490';g.beginPath();g.moveTo(0,H*.72);g.lineTo(W,H*.7);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  tempio(k,W*.7+cam(.3),H*.74,H*.36,4,'#e4dccc','rgba(255,250,230,.8)');
  /* le figure disegnate nella sabbia: un cerchio, poi un triangolo dentro */
  const TX=W*.52+cam(.5),TY=H*.88,cDraw=k.sm(1,8,st),tDraw=k.sm(8,14,st);g.strokeStyle='rgba(90,70,40,.8)';g.lineWidth=2;g.beginPath();g.ellipse(TX,TY,H*.1,H*.03,0,0,k.TAU*cDraw);g.stroke();
  if(tDraw>0){const P=[[TX-H*.1,TY],[TX+H*.1,TY],[TX+H*.03,TY-H*.0286]];g.beginPath();g.moveTo(...P[0]);const L=tDraw*3;for(let i=1;i<=Math.ceil(L);i++){const a=P[(i-1)%3],b=P[i%3],u=Math.min(1,L-(i-1));g.lineTo(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u)}g.stroke()}
  const phase=(st*.9)%1,draw=st<14?1:0;const r=k.umano(TX+H*.2,TY+H*.02,H*.3,t,{dir:-1,seduto:1,china:.35,a1:[.9,.6],a2:[1.4+(draw?.25*Math.sin(st*2):0),.2],veste:1,capelli:.55,col:'#1c1620',rim:'rgba(255,245,220,.85)'});
  g.strokeStyle='#4a3420';g.lineWidth=2.5;g.beginPath();g.moveTo(r.mano2[0],r.mano2[1]);g.lineTo(TX+H*.1*Math.cos(phase*k.TAU*draw),TY+H*.02);g.stroke();
  g.fillStyle='#1c1620';g.beginPath();g.ellipse(r.testa[0]-H*.012,r.testa[1]+H*.017,H*.01,H*.009,0,0,k.TAU);g.fill();
  /* due allievi che guardano */
  k.umano(TX-H*.22,TY+H*.03,H*.2,t,{dir:1,seduto:1,china:.2,a1:[.9,.5],a2:[1.0,.6],veste:.9,col:'#2a2228',rim:'rgba(255,245,220,.85)'});k.umano(TX-H*.33,TY+H*.04,H*.26,t,{dir:1,china:.15,a1:[.2,.2],a2:[.4,.4],veste:.95,col:'#2a2228',rim:'rgba(255,245,220,.85)'});
  g.save();g.globalAlpha=.3;k.motes(t,st,40,'255,250,230',491,.4,.8);g.restore()},
primoPiano(k,t,st,cam){},
/* l'atto in più: l'eclissi */
incontro(k,t,it,cam){const{g,W,H}=k;const M=15,slow=it<M?t:it<M+8?t-(it-M)*.8:t-6.4;
  const cover=k.ease(k.sm(0,13,it)),out=k.ease(k.sm(25,37,it)),tot=k.sm(12.8,13.5,it)*(1-k.sm(24.8,25.5,it)),dark=Math.min(1,cover*1.05)*(1-out);
  const Z=1+.06*k.ease(k.cl(it/26,0,1));g.save();g.translate(W*.5,H*.6);g.scale(Z,Z);g.translate(-W*.5,-H*.6);
  k.sky([[0,'#5e8ac4'],[.5,'#a8c0d8'],[.85,'#e8e0cc'],[1,'#f2e6cc']],.62);
  /* il buio dell'eclissi: prima sul cielo, con le stelle e il tramonto tutto intorno all'orizzonte */
  g.fillStyle=`rgba(6,10,30,${.88*dark})`;g.fillRect(-W,-H,W*3,H*3);
  if(dark>.3){g.save();g.globalAlpha=k.cl((dark-.6)*2.5,0,1);k.stars(slow,240,.55,0,492,1);for(const[px,py,m]of[[.4,.3,1.3],[.75,.12,.9]]){g.save();g.globalCompositeOperation='lighter';k.glow(W*px,H*py,H*.02*m,'255,250,230',.7);g.restore()}g.restore()}
  k.water(.58,.72,mix('#8ab0cc','#141a30',dark),mix('#2a5a7a','#080c1c',dark),slow,'255,245,220',30,.35*(1-dark));
  if(dark>.3){g.save();g.globalCompositeOperation='lighter';const hz=g.createLinearGradient(0,H*.45,0,H*.64);hz.addColorStop(0,'rgba(255,150,80,0)');hz.addColorStop(1,`rgba(255,160,90,${.5*(dark-.3)})`);g.fillStyle=hz;g.fillRect(-W,H*.45,W*3,H*.19);g.restore()}
  const GR=mix('#c8b490','#2a2630',dark);g.fillStyle=GR;g.beginPath();g.moveTo(0,H*.72);g.lineTo(W,H*.7);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  tempio(k,W*.78+cam(.3),H*.76,H*.42,3,mix('#e4dccc','#3a3c4c',dark),`rgba(${lerp(255,190,dark)|0},${lerp(250,205,dark)|0},${lerp(230,255,dark)|0},.6)`);
  /* l'albero e le falci di luce per terra */
  const SX=W*.58+cam(.04),SY=H*.2,R=H*.045,mo=it<13?2.05*R*(1-cover):it<25?R*lerp(.04,-.04,(it-13)/12):-2.05*R*out;
  const fal=(1-tot)*(1-dark*.85);if(fal>0){k.seed(4900);for(let i=0;i<70;i++){const x=W*(.04+.42*k.rnd())+cam(.5),y=H*(.78+.18*k.rnd()),r=H*(.006+.006*k.rnd());g.fillStyle=`rgba(255,250,225,${.55*fal})`;g.beginPath();g.ellipse(x,y,r,r*.5,0,0,k.TAU);g.fill();if(Math.abs(mo)<2*R){g.fillStyle=GR;g.beginPath();g.ellipse(x-mo/R*r,y,r,r*.5,0,0,k.TAU);g.fill()}}}
  g.fillStyle=mix('#2a3022','#06080e',dark);g.strokeStyle=mix('#2a2218','#06070c',dark);g.lineWidth=H*.02;g.beginPath();g.moveTo(W*.2+cam(.45),H*.82);g.quadraticCurveTo(W*.18+cam(.45),H*.55,W*.24+cam(.45),H*.4);g.stroke();
  k.seed(4901);for(let i=0;i<16;i++){g.beginPath();g.arc(W*(.08+.3*k.rnd())+cam(.45),H*(.18+.2*k.rnd()),H*(.05+.05*k.rnd()),0,k.TAU);g.fill()}
  /* Talete: guarda le falci, poi il cielo nella totalità, poi il ragazzo */
  const look=it<13?0:it<M?k.ease(k.sm(13,14,it)):1+k.ease(k.sm(M,M+1.4,it)),lit=`rgba(${lerp(255,200,dark)|0},${lerp(240,215,dark)|0},${lerp(215,255,dark)|0},.95)`;
  const GX=W*.62+cam(.55),GY=H*.95,r=talete(k,GX,GY,H*.56,slow,look,lit,1);
  /* il Sole, la Luna, la corona */
  const sa=1-tot;if(sa>0){g.save();g.globalCompositeOperation='lighter';k.glow(SX,SY,R*(2+5*(1-dark)),'255,240,210',.55*sa*(1-dark*.6));g.restore();g.fillStyle='#fffbef';g.beginPath();g.arc(SX,SY,R,0,k.TAU);g.fill()}
  if(tot>0){g.save();g.globalCompositeOperation='lighter';const cg=g.createRadialGradient(SX,SY,R*.95,SX,SY,R*4);cg.addColorStop(0,`rgba(235,240,255,${.9*tot})`);cg.addColorStop(.25,`rgba(210,220,255,${.35*tot})`);cg.addColorStop(1,'rgba(200,210,255,0)');g.fillStyle=cg;g.fillRect(SX-R*4,SY-R*4,R*8,R*8);
    k.seed(4902);for(let i=0;i<36;i++){const a=k.rnd()*k.TAU,l=R*(1.6+2.8*k.rnd()*k.rnd());g.strokeStyle=`rgba(230,235,255,${.18*tot})`;g.lineWidth=1+2*k.rnd();g.beginPath();g.moveTo(SX+Math.cos(a)*R,SY+Math.sin(a)*R);g.quadraticCurveTo(SX+Math.cos(a+.08)*l*.6,SY+Math.sin(a+.08)*l*.6,SX+Math.cos(a)*l,SY+Math.sin(a)*l);g.stroke()}
    for(const a of[.6,2.4,4.1]){g.fillStyle=`rgba(255,90,120,${.7*tot})`;g.beginPath();g.arc(SX+Math.cos(a)*R*1.02,SY+Math.sin(a)*R*1.02,R*.06,0,k.TAU);g.fill()}g.restore()}
  g.fillStyle=`rgb(${lerp(140,8,dark)|0},${lerp(170,10,dark)|0},${lerp(210,26,dark)|0})`;g.beginPath();g.arc(SX+mo,SY,R*1.005,0,k.TAU);g.fill();
  /* l'anello di diamante, all'inizio e alla fine della totalità */
  for(const[c,side]of[[13,-1],[25,1]]){const dr=k.sm(c-.9,c,it)*(1-k.sm(c,c+.9,it));if(dr>0){g.save();g.globalCompositeOperation='lighter';const dx=SX+side*R*.95,dy=SY-R*.2;k.glow(dx,dy,R*2.2,'255,255,245',.9*dr);g.strokeStyle=`rgba(255,255,250,${.8*dr})`;g.lineWidth=1.5;g.beginPath();g.moveTo(dx-R*2.4*dr,dy);g.lineTo(dx+R*2.4*dr,dy);g.moveTo(dx,dy-R*1.6*dr);g.lineTo(dx,dy+R*1.6*dr);g.stroke();g.restore()}}
  /* il ragazzo e Lux; quando Talete lo vede, un filo di luce li unisce */
  const ox=W*.17+cam(1),u=H*.44;k.orion(ox,H*1.03,u,slow,{rimTop:`rgba(${lerp(255,200,dark)|0},${lerp(225,215,dark)|0},${lerp(180,255,dark)|0},.85)`,rimLow:'rgba(255,215,170,.85)'});k.lux(ox+u*.33,H*1.03-u*.74,u,slow,lerp(.74,1,k.sm(M,M+3,it)));
  const b=k.sm(M,M+1.2,it)*(1-k.sm(M+8,M+11,it));if(b>0){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const u2=((i/40)+it*.2)%1,cx=lerp(ox+u*.02,r.testa[0],u2),cy=lerp(H*1.03-u*.88,r.testa[1],u2)-Math.sin(u2*Math.PI)*H*.07;g.globalAlpha=b*(1-Math.abs(u2-.5)*1.3);k.glow(cx,cy,H*.014,'255,225,160',.5)}g.restore()}
  g.restore();g.save();g.globalAlpha*=.5*(1-dark*.7);k.motes(slow,it,40,'255,250,230',493,.3,.8);g.restore()}
}})();
window.PORTALE.prec='48_sh2_171';window.PORTALE.succ='50_nord_america';
