/* Portale 34 · M16 Nebulosa Aquila → Neolitico (≈ 5.000 a.C.): Passo di Corvo (Foggia). Il pastore che vede il ragazzo: scena muta */
window.PORTALE={
n:'34',nome:'M16 Nebulosa Aquila',costellazione:'Costellazione del Serpente',distanza:'≈ 7.000 anni luce',scatto:'7 giugno 2024',scattoAnno:2024,
clip:{file:'../asset/34/scena.mp4',audio:'../asset/34/ambiente.m4a',x:[.3,.7]},
asset:'../asset/34/',fuoco:[.5,.5],zoom:2.2,
sottotitolo:'Dalla Nebulosa Aquila al Tavoliere delle Puglie, dove un pastore alza gli occhi al cielo. E vede qualcuno.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Nebulosa Aquila, con i «Pilastri della Creazione»: colonne di gas dove nascono nuove stelle.'],
anniFa:7000,arrivo:'Neolitico: la luce della Nebulosa Aquila parte',etichettaArrivo:'La luce della Nebulosa Aquila parte',
dove:{tipo:'mappa',box:[12.6,39.6,18.8,43.4],punto:[15.62,41.57],etichetta:'qui: Passo di Corvo (Foggia)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Adriatico',16.6,42.6,'#bfe3ff'],['Gargano',16.05,41.95,'#3b2a1a'],['Tavoliere',15.3,41.3,'#3b2a1a']]},
capScena:'Neolitico',epoca:'circa 5.000 a.C. · Passo di Corvo',
didascalie:['Nella grande pianura del Tavoliere c’è uno dei villaggi neolitici più grandi d’Europa: Passo di Corvo.','Le capanne stanno dentro recinti scavati a forma di C. Intorno, campi di grano e greggi di pecore e capre.','Viene la sera. Ai margini del villaggio un pastore riporta il gregge, e si ferma a guardare il cielo.'],
incontro:{clip:[{file:'../asset/34/scena2.mp4',audio:'../asset/34/ambiente2.m4a',x:[.5,.6]}],durata:20,momento:8,capitolo:'Lo sguardo',epoca:'circa 5.000 a.C. · Passo di Corvo',
  didascalie:[[1.2,6.6,'Un pastore guarda il cielo, come ogni sera.'],[12.4,18.6,'Per la prima volta, qualcuno del passato si accorge di lui.']]},
frase:['«Mi ha visto e mi ha salutato!»','«Chi guarda il cielo, a volte, vede anche chi viaggia nella luce.»'],pagina:'310',capitolo:'Portale 34',
personaggi:{x:.17,u:.47,forma:.74,rimTop:'rgba(190,205,255,.85)',rimLow:'rgba(255,205,150,.85)'},
suono:{scena:[61.74,92.5,123.5,155.6,185],vento:.07,rombo:0,rumoreScena:['bandpass',3800,3400,4,.012,3,3]},
scienza:['Passo di Corvo, vicino a Foggia, è uno dei più grandi villaggi neolitici d’Europa: circa 40 ettari, con un centinaio di recinti a forma di C scavati nel terreno. Fu abitato tra circa 6.000 e 5.000 a.C.','Il villaggio fu scoperto grazie alle fotografie aeree della Seconda guerra mondiale: dall’alto i fossati si vedono come segni nel grano.','I «Pilastri della Creazione» nella Nebulosa Aquila sono diventati famosi con la foto del telescopio Hubble del 1995.'],
verifiche:['M16 è a circa 7.000 anni luce: la luce parte intorno al 5.000 a.C., alla fine della vita di Passo di Corvo.','La scena dell’incontro è il racconto del libro: nessuno sa che cosa vedesse davvero un pastore neolitico.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.','La musica: questa è una scena muta, pensata per un momento solo di musica.']
};
window.SCENA=(()=>{
const SHEEP={h:.42,rx:.4,ry:.24,collo:[.12,-.5],testa:[.2,.13,.6],coda:[.1,1.4,.04],zl:.06,orecchie:true};
const hx2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,u)=>{const A=hx2(a),B=hx2(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')+')'};
const lerp=(a,b,u)=>a+(b-a)*u;
function capanna(k,x,y,s,col){const{g}=k;g.fillStyle=col;g.beginPath();g.moveTo(x-s*.5,y);g.lineTo(x-s*.45,y-s*.35);g.quadraticCurveTo(x,y-s*1.0,x+s*.45,y-s*.35);g.lineTo(x+s*.5,y);g.fill()}
function cielo(k,t,st,n,cam){const{g,W,H}=k;k.sky([[0,'#2e4070'],[.5,'#8a8aa6'],[.82,'#e8a882'],[1,'#ffcf98']],.64);g.save();g.globalAlpha=n;k.sky([[0,'#03061c'],[.6,'#0d1538'],[1,'#2a2a4a']],.64);g.restore();
  g.save();g.globalAlpha=k.sm(.2,.9,n);k.stars(t,380,.6,cam(.05),340,1);k.milkyWay(cam(.05),341,.09);g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const n=k.sm(4,18,st);cielo(k,t,st,n,cam);
  const sx=W*.15+cam(.1),sy=H*(.58+.08*k.sm(0,10,st));k.sun(sx,sy,H*.03,'255,230,190','255,150,90',1-k.sm(5,10,st));
  k.ridge(x=>.6-.02*Math.max(0,Math.sin(x*3-1.5))-.004*Math.sin(x*15),mix('#6a6070','#141628',n),cam(.15));
  g.fillStyle=mix('#9a8a5a','#1c1c24',n);g.fillRect(0,H*.6,W,H*.4);
  /* recinti a C e capanne, in prospettiva */
  for(const[x,y,s]of[[.3,.63,.05],[.48,.625,.045],[.66,.632,.055],[.82,.628,.045],[.4,.67,.08],[.62,.68,.09],[.85,.67,.075]]){const cx=W*x+cam(.3),cy=H*y;g.strokeStyle=mix('#5a4a30','#0c0c14',n);g.lineWidth=Math.max(1.5,s*H*.08);g.beginPath();g.ellipse(cx,cy,s*H*1.6,s*H*.32,0,.5,Math.PI*2-.5);g.stroke();capanna(k,cx-s*H*.3,cy,s*H,mix('#6a5030','#12121c',n));capanna(k,cx+s*H*.5,cy+s*H*.05,s*H*.8,mix('#5e4628','#10101a',n))}
  g.save();g.globalCompositeOperation='lighter';for(const x of[.42,.63,.85])k.glow(W*x+cam(.3),H*.675,H*.03,'255,160,80',.5*n);g.restore();
  /* il gregge che rientra e il pastore */
  const q=k.cl(st/18,0,1);for(let i=0;i<9;i++){const x=W*(.86-.3*q+(i%5)*.03)+cam(.5),y=H*(.8+.012*(i%3));k.beast(x,y,H*.07,st*4+i,SHEEP,mix('#8a7a64','#2a2834',n),`rgba(255,215,170,${.7*(1-n)+.15})`,-1)}
  const px=W*(.96-.3*q)+cam(.55),look=k.sm(14,17,st);k.umano(px,H*.84,H*.22,t,{dir:-1,passo:st*3.2,cammina:.8*(1-look),china:-.12*look,a1:[.2,.2],a2:[.6,-.4],veste:.75,col:'#1a1620',rim:`rgba(255,${210-30*n|0},${160+40*n|0},.8)`});
  g.strokeStyle='#2a2018';g.lineWidth=3;g.beginPath();g.moveTo(px-H*.05,H*.84);g.lineTo(px-H*.075,H*.6);g.stroke();
  g.fillStyle=mix('#2a261c','#08080e',n);g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.9);g.bezierCurveTo(W*.3,H*.88,W*.6,H*.9,W,H*.89);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,50,'230,235,255',343,.4,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.09,t,'#07070b',40,3);k.grass(W*.75,W,H*1.0,H*.08,t,'#07070b',35,5)},
/* l'incontro muto: il pastore abbassa lo sguardo dal cielo e vede il ragazzo */
incontro(k,t,it,cam){const{g,W,H}=k;const M=8,slow=it<M?t:it<M+6?t-(it-M)*.85:t-5.1;cielo(k,slow,it,1,cam);
  const Z=1+.06*k.ease(k.cl(it/18,0,1));g.save();g.translate(W*.6,H*.6);g.scale(Z,Z);g.translate(-W*.6,-H*.6);
  k.ridge(x=>.66-.01*Math.sin(x*4),'#121424',cam(.2));g.fillStyle='#101018';g.fillRect(0,H*.66,W,H*.34);
  g.save();g.globalCompositeOperation='lighter';k.glow(W*.42+cam(.3),H*.66,H*.05,'255,160,80',.5);g.restore();
  for(let i=0;i<6;i++){const x=W*(.7+i*.045)+cam(.5),y=H*(.82+.02*(i%2));k.beast(x,y,H*.11,i*.7+Math.sin(slow*.4+i)*.3,SHEEP,'#16141c','rgba(190,200,255,.3)',i%2?-1:1)}
  /* il pastore: prima guarda in su, poi abbassa lo sguardo; poi alza piano la mano */
  const look=k.ease(k.sm(M-1.5,M+.6,it)),wave=k.ease(k.sm(M+2.5,M+5,it)),GX=W*.66+cam(.55),GY=H*.88;
  const r=k.umano(GX,GY,H*.5,t,{dir:-1,china:lerp(-.32,.04,look),a1:[.15,.2],a2:[lerp(.55,2.55,wave),lerp(-.4,-.1,wave)],veste:.8,capelli:.5,col:'#17141c',rim:`rgba(${lerp(170,255,look)|0},${lerp(195,215,look)|0},${lerp(255,160,look)|0},.9)`});
  g.strokeStyle='#241c16';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(GX-H*.1,GY);g.lineTo(GX-H*.16,GY-H*.58);g.stroke();
  /* il ragazzo e Lux */
  const ox=W*.2+cam(1),u=H*.44,lxp=ox+u*.33,lyp=H*1.03-u*.74;k.orion(ox,H*1.03,u,t,{rimTop:'rgba(190,205,255,.85)',rimLow:'rgba(255,205,150,.85)'});k.lux(lxp,lyp,u,t,k.lerp(.74,1,k.sm(M,M+3,it)));
  /* un filo di luce tra i due sguardi, poi niente */
  const b=k.sm(M,M+1.2,it)*(1-k.sm(M+3,M+6,it));if(b>0){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const u2=((i/40)+it*.2)%1,cx=lerp(ox+u*.02,r.testa[0],u2),cy=lerp(H*1.03-u*.88,r.testa[1],u2)-Math.sin(u2*Math.PI)*H*.06;g.globalAlpha=b*(1-Math.abs(u2-.5)*1.3);k.glow(cx,cy,H*.014,'255,220,150',.5)}g.restore()}
  if(wave>0){g.save();g.globalCompositeOperation='lighter';k.glow(r.mano2[0],r.mano2[1],H*.03,'255,220,160',.35*wave);g.restore()}
  g.restore();g.save();g.globalAlpha*=.7;k.motes(slow,it,40,'220,230,255',344,.25,.8);g.restore()}
}})();
window.PORTALE.prec='33_sh2_237';window.PORTALE.succ='35_granchio';
