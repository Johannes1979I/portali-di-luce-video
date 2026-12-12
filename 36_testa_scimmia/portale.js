/* Portale 36 · NGC 2174 Testa di Scimmia → Eneolitico (≈ 4.400 a.C.): Varna e il primo oro lavorato della storia */
window.PORTALE={
n:'36',nome:'NGC 2174 Testa di Scimmia',costellazione:'Costellazione di Orione',distanza:'≈ 6.400 anni luce',scatto:'12 gennaio 2026',scattoAnno:2026,
clip:{file:'../asset/36/scena.mp4',audio:'../asset/36/ambiente.m4a',x:[.6,.75],poi:[{file:'../asset/36/scena2.mp4',audio:'../asset/36/ambiente2.m4a',x:[.35,.7],da:13}]},
asset:'../asset/36/',fuoco:[.505,.508],zoom:2.2,
sottotitolo:'Dalla nebulosa Testa di Scimmia alle rive del Mar Nero, dove qualcuno batte l’oro per la prima volta.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Testa di Scimmia: una nube di gas e polvere che stelle giovanissime scolpiscono con la loro luce.'],
anniFa:6400,arrivo:'Età del rame: la luce della Testa di Scimmia parte',etichettaArrivo:'La luce della Testa di Scimmia parte',
dove:{tipo:'mappa',box:[22,40.6,31.4,45.6],punto:[27.87,43.21],etichetta:'qui: Varna (Bulgaria)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Mar Nero',30,43.3,'#bfe3ff'],['Danubio',24.6,43.95,'#bfe3ff'],['Bulgaria',25.2,42.7,'#3b2a1a']]},
capScena:'Il primo oro',epoca:'circa 4.400 a.C. · Varna',
didascalie:['Sulle rive di un lago vicino al Mar Nero, dove oggi c’è la città di Varna, vive un popolo di contadini, pastori e artigiani.','Qui si lavora l’oro: perle, dischi, anelli, scettri. È il più antico oro lavorato che conosciamo al mondo.','Le persone più importanti vengono sepolte con i loro ori. Nel 1972 un operaio, scavando, trovò la necropoli: più di tremila oggetti d’oro.'],
frase:['«Oro… già allora.»','«L’oro dura. Ma non racconta niente: per quello ci vuole qualcuno che si ricordi.»'],pagina:'319',capitolo:'Portale 36',
personaggi:{x:.16,u:.46,forma:.7,rimTop:'rgba(255,200,120,.9)',rimLow:'rgba(255,215,150,.85)'},
suono:{scena:[58.27,87.3,116.5,146.8,174.6],vento:.05,rombo:0,rumoreScena:['lowpass',600,500,.7,.03,3,3]},
scienza:['La necropoli di Varna, sulla costa bulgara del Mar Nero, ha circa 300 tombe dell’età del rame, datate intorno al 4.500 a.C.','Vi sono stati trovati più di tremila oggetti d’oro, per circa sei chili: è il più antico oro lavorato del mondo. Una sola tomba (la numero 43) ne conteneva più di un chilo e mezzo.','La necropoli fu scoperta per caso nel 1972, durante i lavori per una linea elettrica. Gli ori oggi sono al Museo archeologico di Varna.'],
verifiche:['NGC 2174 è a circa 6.400 anni luce: la luce parte intorno al 4.375 a.C.; le tombe di Varna sono datate tra circa 4.600 e 4.400 a.C.','La processione e l’orafo sono disegnati liberamente; come si lavorasse l’oro (a martello, a freddo e a caldo) è ricostruito dagli oggetti.','Il lago della scena è l’attuale lago di Varna; allora la riva era diversa.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#03061a'],[.6,'#0e1638'],[1,'#26284a']],.6);k.stars(t,320,.58,cam(.05),360,1);k.milkyWay(cam(.05),361,.07);
  /* la Luna che sorge sul mare */
  const mx=W*.82+cam(.08),my=H*(.5-.04*k.sm(0,20,st));g.save();g.globalCompositeOperation='lighter';k.glow(mx,my,H*.12,'200,210,255',.25);g.restore();g.fillStyle='#f2efe4';g.beginPath();g.arc(mx,my,H*.03,0,k.TAU);g.fill();
  k.ridge(x=>.58-.025*Math.sin(x*2.5+.6)-.008*Math.sin(x*11),'#12142a',cam(.12));
  k.water(.6,.78,'#1c2448','#0a0e22',st,'220,225,255',24,.2);
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(230,235,255,.35)';for(let i=0;i<14;i++){const y=H*(.61+i*.012),w=H*(.01+i*.006)*(.7+.3*Math.sin(t*1.5+i));g.lineWidth=1;g.beginPath();g.moveTo(mx-w,y);g.lineTo(mx+w,y);g.stroke()}g.restore();
  /* la riva e la processione con le torce, riflessa nel lago */
  g.fillStyle='#0e0c14';g.beginPath();g.moveTo(0,H*.7);g.bezierCurveTo(W*.3,H*.66,W*.6,H*.7,W,H*.74);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  const q=k.cl(st/20,0,1);for(let i=0;i<8;i++){const x=W*(.95-.42*q-i*.055)+cam(.3),y=H*(.71-.004*i)+H*.008*Math.sin(i*1.7);const s=H*.12;
    const r=k.umano(x,y,s,t,{dir:-1,passo:st*3+i,cammina:.7,a1:[.2,.2],a2:[i%3==0?2.6:.3,.3],veste:.9,capelli:.6,col:'#120e14',rim:'rgba(255,170,90,.7)'});
    if(i%3==0){const fl=.8+.2*Math.sin(t*9+i);g.save();g.globalCompositeOperation='lighter';k.glow(r.mano2[0],r.mano2[1]-s*.06,s*.5*fl,'255,150,60',.4);g.fillStyle='rgba(255,200,110,.9)';g.beginPath();g.ellipse(r.mano2[0],r.mano2[1]-s*.07,s*.025,s*.05*fl,0,0,k.TAU);g.fill();
      k.glow(r.mano2[0],H*.78+(H*.78-r.mano2[1])*.15,s*.4,'255,150,60',.15*fl);g.restore()}
    if(i==3){/* lo scettro d'oro del capo */g.strokeStyle='#3a2a18';g.lineWidth=2;g.beginPath();g.moveTo(r.mano1[0],r.mano1[1]+s*.05);g.lineTo(r.mano1[0]-s*.04,r.mano1[1]-s*.25);g.stroke();g.save();g.globalCompositeOperation='lighter';k.glow(r.mano1[0]-s*.04,r.mano1[1]-s*.26,s*.08,'255,210,90',.8);g.restore()}}
  /* l'orafo, al fuoco, batte un disco d'oro */
  const OX=W*.6+cam(.55),OY=H*.9,hit=Math.max(0,Math.sin(st*4.4)),f=.85+.15*Math.sin(t*10);
  g.save();g.globalCompositeOperation='lighter';k.glow(OX+H*.14,OY-H*.03,H*.25*f,'255,140,60',.35);for(let i=0;i<3;i++){const ph=t*2.8+i*1.3,hh=H*(.05+.02*Math.sin(ph*1.5));g.fillStyle=`rgba(255,${170+20*i},80,.6)`;g.beginPath();g.moveTo(OX+H*(.12+i*.015),OY);g.quadraticCurveTo(OX+H*(.12+i*.015)+Math.sin(ph)*H*.01,OY-hh*.6,OX+H*(.125+i*.015),OY-hh);g.quadraticCurveTo(OX+H*(.13+i*.015),OY-hh*.5,OX+H*(.14+i*.015),OY);g.fill()}g.restore();
  g.fillStyle='#2a2422';g.beginPath();g.ellipse(OX-H*.08,OY-H*.012,H*.05,H*.02,0,0,k.TAU);g.fill();
  const gold=`rgba(255,${200+30*hit|0},${80+60*hit|0},1)`;g.fillStyle=gold;g.beginPath();g.ellipse(OX-H*.08,OY-H*.028,H*.022,H*.007,0,0,k.TAU);g.fill();
  g.save();g.globalCompositeOperation='lighter';k.glow(OX-H*.08,OY-H*.03,H*.05,'255,210,100',.35+.5*hit);if(hit>.92){for(let i=0;i<6;i++){const a=-Math.PI*(.2+.6*((i*.37+Math.floor(st*4.4/Math.PI))%1)),r=H*.03;g.fillStyle='rgba(255,230,150,.9)';g.fillRect(OX-H*.08+Math.cos(a)*r,OY-H*.03+Math.sin(a)*r,2,2)}}g.restore();
  k.umano(OX,OY,H*.24,t,{dir:-1,seduto:1,china:.4,a1:[1.1,.5],a2:[1.3+1.1*(1-hit),.2],veste:.6,col:'#150f10',rim:`rgba(255,175,95,${.9*f})`});
  /* gli ori finiti, su una pelle stesa */
  g.fillStyle='#2a1e18';g.beginPath();g.ellipse(OX-H*.26,OY+H*.01,H*.08,H*.018,0,0,k.TAU);g.fill();k.seed(4400);
  for(let i=0;i<14;i++){const x=OX-H*.32+k.rnd()*H*.12,y=OY+H*.005+k.rnd()*H*.012,r=H*(.003+.004*k.rnd()),tw=.5+.5*Math.sin(t*3+i*2.1);g.fillStyle='#e8b84a';g.beginPath();g.arc(x,y,r,0,k.TAU);g.fill();if(tw>.85){g.save();g.globalCompositeOperation='lighter';k.glow(x,y,H*.012,'255,230,140',.8*(tw-.85)*6);g.restore()}}
  g.fillStyle='#07060a';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.94);g.bezierCurveTo(W*.3,H*.92,W*.6,H*.95,W,H*.93);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.4;g.globalCompositeOperation='lighter';k.motes(t,st,40,'255,190,110',362,1.2,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.07,t,'#060508',40,3)}
}})();
window.PORTALE.prec='35_granchio';window.PORTALE.succ='37_wr134';
