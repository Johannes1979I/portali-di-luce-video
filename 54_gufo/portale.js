/* Portale 54 · M97 Nebulosa Gufo → circa 7 a.C.: Betlemme. Centro spirituale del libro: trattato con delicatezza, senza ritratti. */
window.PORTALE={
n:'54',nome:'M97 Nebulosa Gufo',costellazione:'Costellazione dell’Orsa Maggiore',distanza:'≈ 2.030 anni luce',scatto:'20 marzo 2023',scattoAnno:2023,
clip:{file:'../asset/54/scena.mp4',audio:'../asset/54/ambiente.m4a',x:[.3,.45]},
asset:'../asset/54/',fuoco:[.475,.496],zoom:2.4,
sottotitolo:'Dalla nebulosa Gufo a una notte sulle colline di Betlemme, dove alcuni uomini hanno seguito una luce.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta il Gufo: il guscio di gas di una stella morente, con due «occhi» scuri. È nell’Orsa Maggiore, vicino al Gran Carro.'],
anniFa:2029,arrivo:'Betlemme: la luce del Gufo parte',etichettaArrivo:'La luce del Gufo parte',
dove:{tipo:'mappa',box:[33.6,30.4,37.2,33.6],punto:[35.2,31.7],etichetta:'qui: Betlemme',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Mediterraneo',34.1,32.4,'#bfe3ff'],['Mar Morto',35.55,31.45,'#bfe3ff'],['Gerusalemme',35.6,31.95,'#3b2a1a']]},
capScena:'Betlemme',epoca:'circa 7 a.C. · Betlemme',
didascalie:['La Giudea è sotto l’impero di Augusto. Per un censimento, racconta il Vangelo di Luca, le famiglie si mettono in viaggio verso il paese d’origine.','A Betlemme non c’è posto nell’alloggio. Un bambino nasce in una stalla, mentre i pastori vegliano nei campi.','Il Vangelo di Matteo racconta di Magi venuti da oriente seguendo una stella. Nel 7 a.C. Giove e Saturno si avvicinarono tre volte: Keplero si chiese se si fosse accesa anche una stella nuova.'],
incontro:{clip:[{file:'../asset/54/scena2.mp4',audio:'../asset/54/ambiente2.m4a',x:[.3,.75]}],durata:26,momento:9,capitolo:'La prima pace',epoca:'circa 7 a.C. · Betlemme',rintocchi:[16.5],
  didascalie:[[.8,7.8,'I Magi erano uomini che studiavano il cielo. Hanno fatto un lungo viaggio, seguendo una luce.'],[13.6,18.6,'Per la prima volta, il Rumore tace del tutto. Non c’è niente da fare, niente da capire. Solo restare.']],
  battute:[[9.4,12.8,'ragazzo','È strano… il rumore non c’è più.']],
  citazione:{t0:19.2,t1:25.4,testo:'Al vedere la stella, provarono una gioia grandissima.',fonte:'Vangelo di Matteo, 2, 10 (traduzione libera)'}},
frase:['«Perché ti sei inginocchiata?»','Lux sorride e non risponde. Ma quel gesto… lui lo conosce.'],pagina:'330',capitolo:'Portale 54',
personaggi:{x:.15,u:.45,forma:.76,rimTop:'rgba(255,215,160,.95)',rimLow:'rgba(255,220,170,.9)'},
suono:{vento:.04,rombo:0,rumoreScena:null},
scienza:['La Nebulosa Gufo (M97) è una nebulosa planetaria nell’Orsa Maggiore: il gas espulso da una stella simile al Sole alla fine della sua vita. Le due zone scure sembrano gli occhi di un gufo.','Nel 7 a.C. Giove e Saturno si avvicinarono tre volte nella costellazione dei Pesci (maggio, settembre-ottobre, dicembre). Keplero, nel 1604, vide accendersi una stella nuova vicino a Giove e Saturno e si chiese se anche allora fosse successa la stessa cosa.','Per la stella di Betlemme sono state proposte altre spiegazioni (una cometa, una nova); nessuna è certa.'],
verifiche:['M97 è a circa 2.030 anni luce; la foto è del 2023: la luce parte intorno al 7 a.C.','La data della nascita di Gesù non è certa: gli studiosi propongono tra il 7 e il 4 a.C. (Erode muore nel 4 a.C.).','Scena rispettosa e senza ritratti: la stalla si vede solo come una luce calda; la famiglia non è mostrata.','I Magi «astrofili» seguono la scelta dello storyboard (Personaggi, Betlemme).','Il gesto di Lux segue lo storyboard (sezione 10): a Betlemme il ragazzo vede in lei un gesto che faceva la nonna. Nel video, per un attimo, dentro la luce si vede la sagoma di una donna anziana inginocchiata con le mani giunte: solo una sagoma, senza volto.'],
daDecidere:['Quale gesto della nonna: per ora mani giunte e scialle. Va preso dal testo del libro.','La battuta e la frase finale sono proposte: vanno prese dal testo del libro (lì c’è anche la prima preghiera del protagonista, che il video non mostra).','Le tre figure sulla collina (capitoli X e XV): sagome lontane nella nebbia, senza volto; la più bassa con un lampo d’argento alla bocca. Vanno guardate nel video.']
};
window.SCENA=(()=>{
const lerp=(a,b,u)=>a+(b-a)*u;
function cielo(k,t,cam,warm){const{g,W,H}=k;k.sky([[0,'#02041a'],[.6,'#0a1236'],[1,'#1e2244']],.6);k.stars(t,360,.6,cam(.04),540,1);k.milkyWay(cam(.04),541,.1);
  /* Giove e Saturno vicini, nei Pesci */
  const jx=W*.66+cam(.04),jy=H*.16;g.save();g.globalCompositeOperation='lighter';k.glow(jx,jy,H*(.05+.03*warm),'255,245,220',.55+.3*warm);k.glow(jx+H*.03,jy+H*.012,H*.03,'255,225,170',.4+.2*warm);g.restore();
  g.fillStyle='#fffaf0';g.beginPath();g.arc(jx,jy,H*.006,0,k.TAU);g.fill();g.fillStyle='#ffe6b8';g.beginPath();g.arc(jx+H*.03,jy+H*.012,H*.004,0,k.TAU);g.fill()}
function colline(k,cam){const{g,W,H}=k;k.ridge(x=>.6-.04*Math.sin(x*2.6+.5)-.015*Math.sin(x*9),'#141626',cam(.1));
  /* il villaggio sulla collina, con qualche lume */
  for(let i=0;i<9;i++){const x=W*(.62+i*.035)+cam(.1),y=H*(.55-.012*Math.sin(i*1.7));g.fillStyle='#1c1c2c';g.fillRect(x,y,W*.03,H*.035);if(i%3==1){g.fillStyle='rgba(255,190,110,.8)';g.fillRect(x+W*.012,y+H*.012,W*.006,H*.01)}}}
function stalla(k,x,y,s,t,glow){const{g}=k;g.fillStyle='#1a1620';g.beginPath();g.moveTo(x-s*.7,y);g.quadraticCurveTo(x-s*.65,y-s*.75,x,y-s*.8);g.quadraticCurveTo(x+s*.7,y-s*.75,x+s*.75,y);g.fill();
  const f=.92+.08*Math.sin(t*3);g.save();g.globalCompositeOperation='lighter';k.glow(x,y-s*.2,s*(.9+.5*glow)*f,'255,200,120',.45+.35*glow);g.restore();
  g.fillStyle=`rgba(255,${200+30*glow|0},140,.95)`;g.beginPath();g.moveTo(x-s*.22,y);g.lineTo(x-s*.22,y-s*.3);g.quadraticCurveTo(x,y-s*.45,x+s*.22,y-s*.3);g.lineTo(x+s*.22,y);g.fill();
  /* la sagoma del bue, di profilo, dentro la luce */
  g.fillStyle='rgba(60,40,30,.7)';g.beginPath();g.ellipse(x+s*.08,y-s*.12,s*.12,s*.07,0,0,k.TAU);g.fill();g.beginPath();g.ellipse(x-s*.05,y-s*.16,s*.05,s*.04,-.3,0,k.TAU);g.fill()}
function magio(k,x,y,s,t,walk,col,dono){const{g}=k;const b=Math.abs(Math.sin(t*2.2))*s*.02*walk;g.fillStyle=col;
  g.beginPath();g.ellipse(x,y-s*.62+b,s*.32,s*.14,0,0,k.TAU);g.fill();g.beginPath();g.ellipse(x+s*.02,y-s*.76+b,s*.08,s*.1,0,0,k.TAU);g.fill();
  g.lineWidth=s*.07;g.strokeStyle=col;g.lineCap='round';g.beginPath();g.moveTo(x-s*.28,y-s*.6+b);g.quadraticCurveTo(x-s*.42,y-s*.75+b,x-s*.44,y-s*.95+b);g.stroke();g.beginPath();g.ellipse(x-s*.48,y-s*.97+b,s*.07,s*.035,0,0,k.TAU);g.fill();
  g.lineWidth=s*.04;for(let i=0;i<4;i++){const ph=t*2.2*walk+i*Math.PI/2;g.beginPath();g.moveTo(x+(i<2?-.2:.2)*s,y-s*.55+b);g.lineTo(x+(i<2?-.2:.2)*s+Math.sin(ph)*s*.08,y);g.stroke()}
  const r=k.umano(x+s*.02,y-s*.72+b,s*.5,t,{dir:-1,seduto:1,a1:[.5,.3],a2:[1.4,.3],veste:1,capelli:.8,col,rim:'rgba(200,215,255,.7)'});
  g.fillStyle=dono;g.fillRect(r.mano2[0]-s*.02,r.mano2[1]-s*.03,s*.05,s*.04);return r}
/* le tre figure sulla collina, nella nebbia, che guardano verso la casa con la lucerna (capitolo X; tornano nel XV). Una più alta ed una più bassa; la più bassa ha un lampo d'argento alla bocca. Nessun volto */
function tre(k,t,st,cam){const{g,W,H}=k;const a=k.sm(8,13,st);if(a<=0)return;const bx=W*.27+cam(.1),gy=H*.556;
  [[0,.075],[.026,.088],[.052,.098]].forEach(([dx,h],i)=>{k.umano(bx+W*dx,gy,H*h,t,{dir:1,a1:[.12,.15],a2:[-.08,.2],veste:.9,capelli:.5,col:`rgba(26,27,42,${.6*a})`,rim:`rgba(200,205,225,${.12*a})`})});
  g.save();g.globalCompositeOperation='lighter';const lampo=Math.max(0,Math.sin(t*.9))**24;k.glow(bx+H*.003,gy-H*.066,H*.005,'235,240,255',.9*a*lampo);
  for(let i=0;i<5;i++)k.glow(bx+W*(-.04+.035*i)+Math.sin(t*.2+i)*W*.01,gy-H*(.02+.015*(i%2)),H*.06,'190,195,215',.16*a);g.restore()}
/* la sagoma della nonna: di profilo, inginocchiata, scialle sul capo chino, mani giunte. Solo luce, senza volto */
function donna(k,x,gy,h,a){const{g}=k;const P=new Path2D();
  P.moveTo(x-h*.2,gy);P.lineTo(x+h*.24,gy);P.quadraticCurveTo(x+h*.24,gy-h*.1,x+h*.1,gy-h*.16);P.quadraticCurveTo(x+h*.02,gy-h*.3,x+h*.03,gy-h*.42);
  P.quadraticCurveTo(x+h*.07,gy-h*.62,x+h*.1,gy-h*.7);P.quadraticCurveTo(x+h*.15,gy-h*.86,x+h*.05,gy-h*.88);P.quadraticCurveTo(x-h*.06,gy-h*.88,x-h*.08,gy-h*.74);
  P.quadraticCurveTo(x-h*.16,gy-h*.56,x-h*.15,gy-h*.42);P.quadraticCurveTo(x-h*.22,gy-h*.3,x-h*.2,gy);P.closePath();
  const H2=new Path2D();H2.moveTo(x+h*.06,gy-h*.6);H2.quadraticCurveTo(x+h*.15,gy-h*.58,x+h*.2,gy-h*.62);H2.lineTo(x+h*.235,gy-h*.72);H2.lineTo(x+h*.19,gy-h*.66);H2.quadraticCurveTo(x+h*.12,gy-h*.64,x+h*.06,gy-h*.56);H2.closePath();
  g.save();g.globalCompositeOperation='lighter';k.glow(x,gy-h*.45,h*.65,'255,215,160',.34*a);
  const gr=g.createLinearGradient(0,gy-h*.9,0,gy);gr.addColorStop(0,`rgba(255,238,205,${.62*a})`);gr.addColorStop(1,`rgba(255,205,150,${.18*a})`);g.fillStyle=gr;g.fill(P);g.fill(H2);
  g.strokeStyle=`rgba(255,244,220,${.85*a})`;g.lineWidth=Math.max(1.5,h*.012);g.stroke(P);
  /* il bordo dello scialle */
  g.beginPath();g.moveTo(x+h*.12,gy-h*.72);g.quadraticCurveTo(x+h*.02,gy-h*.66,x-h*.15,gy-h*.42);g.stroke();
  k.glow(x+h*.21,gy-h*.67,h*.06,'255,250,230',.7*a);g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  cielo(k,t,cam,0);colline(k,cam);
  g.fillStyle='#10121c';g.fillRect(0,H*.62,W,H*.38);
  tre(k,t,st,cam);
  stalla(k,W*.56+cam(.3),H*.7,H*.2,t,0);
  /* i pastori intorno al fuoco, con il gregge */
  const FX=W*.84+cam(.5),FY=H*.9,f=.85+.15*Math.sin(t*9);g.save();g.globalCompositeOperation='lighter';k.glow(FX,FY-H*.03,H*.18*f,'255,150,70',.45);g.restore();g.fillStyle='rgba(255,210,120,.9)';g.beginPath();g.ellipse(FX,FY-H*.02,H*.012,H*.03*f,0,0,k.TAU);g.fill();
  const look=k.sm(9,12,st);for(let i=0;i<3;i++)k.umano(FX+H*(-.14+i*.14),FY+H*.02,H*.22,t,{dir:i==2?-1:1,seduto:i!=1,china:lerp(.25,-.3,look),a1:[.4,.3],a2:[i==1?2.4:1,.4],veste:.95,capelli:.8,col:'#16121a',rim:'rgba(255,170,100,.85)'});
  k.seed(542);for(let i=0;i<10;i++){const x=W*(.62+.15*k.rnd())+cam(.45),y=H*(.82+.06*k.rnd());g.fillStyle='#cfc8b8';g.beginPath();g.ellipse(x,y,H*.025,H*.015,0,0,k.TAU);g.fill();g.fillStyle='#2a2630';g.beginPath();g.arc(x+H*.024,y-H*.004,H*.007,0,k.TAU);g.fill()}
  /* i Magi in arrivo da oriente */
  const q=k.ease(k.sm(4,20,st));for(let i=0;i<3;i++)magio(k,W*(1.14-.36*q+i*.075)+cam(.35),H*(.62+.004*i),H*.17,t+i*.4,1,'#141220',['#e8c060','#d8d0c0','#a07850'][i]);
  g.fillStyle='#06070c';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.25;g.globalCompositeOperation='lighter';k.motes(t,st,30,'255,220,170',543,.3,.7);g.restore()},
primoPiano(k,t,st,cam){},
/* l'atto in più: davanti alla stalla. I Magi si inginocchiano; Lux si inginocchia; il Rumore tace */
incontro(k,t,it,cam){const{g,W,H}=k;const M=9,slow=t-Math.max(0,it-M)*.5;
  const Z=1+.08*k.ease(k.cl(it/24,0,1));g.save();g.translate(W*.55,H*.7);g.scale(Z,Z);g.translate(-W*.55,-H*.7);
  const warm=k.sm(M,M+4,it);cielo(k,slow,cam,warm);colline(k,cam);g.fillStyle='#10121c';g.fillRect(0,H*.62,W,H*.38);
  /* un filo di luce dalla coppia di pianeti alla stalla */
  const SX=W*.6+cam(.3),SY=H*.84;if(warm>0){g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(W*.66,H*.16,SX,SY-H*.2);gr.addColorStop(0,`rgba(255,240,210,${.25*warm})`);gr.addColorStop(1,'rgba(255,220,170,0)');g.fillStyle=gr;g.beginPath();g.moveTo(W*.655,H*.16);g.lineTo(SX-H*.1,SY-H*.2);g.lineTo(SX+H*.1,SY-H*.2);g.lineTo(W*.665,H*.16);g.fill();g.restore()}
  stalla(k,SX,SY,H*.36,slow,warm);
  /* i Magi scendono e si inginocchiano con i doni */
  const arr=k.ease(k.sm(0,7,it)),kn=k.sm(6.5,8.5,it);for(let i=0;i<3;i++){const x=W*(.98-.2*arr)+i*W*.065+cam(.45),y=H*(.92+.01*i);if(i==0){g.save();g.globalCompositeOperation='lighter';k.glow(x-H*.05,y-H*.12,H*.16,'255,190,110',.35);g.restore()}
    const r=k.umano(x,y+H*.03*kn,H*.26,slow,{dir:-1,passo:it*2,cammina:(1-kn)*.6,china:.15+.5*kn,seduto:kn>.5?1:0,a1:[.3+1*kn,.4],a2:[1.2,.4],veste:1,capelli:.8,col:'#16121e',rim:'rgba(255,225,175,1)'});
    g.fillStyle=['#e8c060','#d8d0c0','#a07850'][i];g.fillRect(r.mano2[0]-H*.01,r.mano2[1]-H*.012,H*.022,H*.018)}
  /* il ragazzo e Lux: Lux si inginocchia */
  const ox=W*.2+cam(1),u=H*.44,kneel=k.ease(k.sm(M+3,M+7,it));k.orion(ox,H*1.03,u,slow,{rimTop:`rgba(255,${210+20*warm|0},160,.9)`,rimLow:'rgba(255,215,170,.85)'});
  g.save();g.globalCompositeOperation='lighter';k.glow(ox+u*.36,H*1.03-u*(.74-.22*kneel),u*.5,'255,220,150',.25*kneel);g.restore();k.lux(ox+u*(.33+.04*kneel),H*1.03-u*(.74-.24*kneel),u,slow,.76+.14*warm);
  /* il gesto: per un attimo, dentro la luce inginocchiata, la sagoma di una donna anziana con lo scialle e le mani giunte. Il ragazzo la riconosce, e si volta */
  const eco=k.sm(16,16.9,it)*(1-k.sm(18.7,19.6,it));if(eco>0)donna(k,ox+u*.52,H*1.0,u*.78,eco);
  /* il ragazzo si volta verso di lei: un riflesso caldo gli accende il profilo */
  const volta=k.sm(16.6,17.6,it);if(volta>0){g.save();g.globalCompositeOperation='lighter';k.glow(ox+u*.07,H*1.03-u*.86,u*.13,'255,215,160',.35*volta);g.restore()}
  g.restore();g.save();g.globalAlpha=.4;g.globalCompositeOperation='lighter';k.motes(slow,it,60,'255,230,180',544,.25,.8);g.restore()}
}})();
window.PORTALE.prec='53_proboscide';window.PORTALE.succ='55_cuffie';
