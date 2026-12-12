/* Portale 31 · NGC 7380 Nebulosa Mago → Neolitico (≈ 5.175 a.C.): l'ossidiana di Lipari, il vetro nero che viaggia per il Mediterraneo */
window.PORTALE={
n:'31',nome:'NGC 7380 Nebulosa Mago',costellazione:'Costellazione di Cefeo',distanza:'≈ 7.200 anni luce',scatto:'17 luglio 2024',scattoAnno:2024,
clip:{file:'../asset/31/scena.mp4',audio:'../asset/31/ambiente.m4a',x:[.3,.62]},
asset:'../asset/31/',fuoco:[.46,.522],zoom:2,
sottotitolo:'Dalla Nebulosa del Mago alle isole Eolie, dove si raccoglie un vetro nero fatto dal vulcano.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Nebulosa del Mago: un ammasso di stelle giovani dentro una nube di gas.'],
anniFa:7200,arrivo:'Neolitico: la luce della Nebulosa del Mago parte',etichettaArrivo:'La luce della Nebulosa del Mago parte',
dove:{tipo:'mappa',box:[11.2,36.4,17.8,40.8],punto:[14.95,38.48],etichetta:'qui: Lipari, isole Eolie',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Tirreno',12.8,39.6,'#bfe3ff'],['Sicilia',13.9,37.55,'#3b2a1a'],['Calabria',16.4,39.1,'#3b2a1a']]},
capScena:'Neolitico',epoca:'circa 5.200 a.C. · Lipari',
didascalie:['A Lipari, nelle isole Eolie, c’è una roccia nera e lucida come il vetro: l’ossidiana. L’ha fatta il vulcano, raffreddando la lava di colpo.','Scheggiata, dà lame più taglienti di un bisturi. Per questo da qui parte in canoa verso tutta l’Italia, fino alla Francia e alla Dalmazia.','All’orizzonte fuma Stromboli. Per i naviganti di ogni tempo sarà un faro acceso in mezzo al mare.'],
frase:['«Vetro… fatto dal fuoco.»','«E portato a remi per centinaia di chilometri. Il primo commercio del Mediterraneo.»'],pagina:'249',capitolo:'Capitolo VIII',
personaggi:{x:.18,u:.47,forma:.68,rimTop:'rgba(255,170,110,.9)',rimLow:'rgba(255,205,150,.85)'},
suono:{scena:[61.74,92.5,123.5,155.6,185],vento:.07,rombo:.08,rumoreScena:['lowpass',500,400,.7,.05,3,3]},
scienza:['L’ossidiana è un vetro vulcanico: si forma quando una lava ricca di silice si raffredda così in fretta da non fare cristalli.','Nel Neolitico l’ossidiana di Lipari (soprattutto dalle colate di Monte Pelato e Gabellotto) arrivò in tutta l’Italia, in Francia meridionale e in Dalmazia: si riconosce la provenienza dalla sua chimica.','Le lame d’ossidiana hanno un filo più sottile di quello dei bisturi d’acciaio: ancora oggi se ne usano in alcune operazioni.'],
verifiche:['NGC 7380 è a circa 7.200 anni luce: la luce parte intorno al 5.175 a.C., in pieno commercio neolitico dell’ossidiana di Lipari.','Le colate che si vedono oggi a Rocche Rosse sono del Medioevo; nel Neolitico si usavano colate più antiche: il paesaggio è semplificato.','Che Stromboli fosse attivo proprio allora come oggi non è certo: il video lo mostra con un filo di fumo e un bagliore leggero.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
function canoa(k,x,y,s,t,col,rim,n){const{g}=k;const b=Math.sin(t*1.2+x*.01)*s*.006;g.save();g.translate(x,y+b);for(let i=0;i<n;i++){const r=Math.sin(t*1.8+i)*.4;k.umano(-s*.35+i*s*.25,-s*.015,s*.17,t,{dir:1,seduto:1,china:.25+r*.2,a1:[1.4+r,.5],a2:[1.1-r*.6,.6],veste:.6,col,rim})}
  g.fillStyle=col;g.beginPath();g.moveTo(-s*.5,-s*.035);g.quadraticCurveTo(-s*.53,s*.03,-s*.44,s*.04);g.lineTo(s*.44,s*.04);g.quadraticCurveTo(s*.54,s*.03,s*.5,-s*.04);g.fill();g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const n=k.sm(4,14,st);
  k.sky([[0,'#2e3a6a'],[.5,'#9a7a8e'],[.8,'#f09a6a'],[1,'#ffc488']],.62);g.save();g.globalAlpha=n*.9;k.sky([[0,'#05081e'],[.6,'#151a3c'],[1,'#4a2c40']],.62);g.restore();
  g.save();g.globalAlpha=k.sm(8,15,st);k.stars(t,260,.55,cam(.05),310,1);g.restore();
  const sx=W*.3+cam(.1),sy=H*(.56+.07*k.sm(0,10,st));k.sun(sx,sy,H*.035,'255,230,190','255,140,80',1-k.sm(6,10,st));
  /* Stromboli lontano, con il bagliore */
  const SX=W*.8+cam(.12),SY=H*.6;g.fillStyle='#3a2c3c';g.beginPath();g.moveTo(SX-W*.08,SY);g.lineTo(SX-W*.008,SY-H*.08);g.lineTo(SX+W*.008,SY-H*.08);g.lineTo(SX+W*.08,SY);g.fill();
  g.save();g.globalAlpha=.3;k.plume(SX,SY-H*.08,st,10,.05,.12,.25,311);g.restore();const bl=.5+.5*Math.max(0,Math.sin(st*1.7))**6;g.save();g.globalCompositeOperation='lighter';k.glow(SX,SY-H*.082,H*.03*(1+bl),'255,120,50',(.2+.5*bl)*(.3+.7*n));g.restore();
  k.water(.6,.8,'#d89a7e','#1c2238',st,'255,200,160',28,.25*(1-n)+.06);
  /* la costa di Lipari: colata nera e lucida */
  g.fillStyle='#120e12';g.beginPath();g.moveTo(0,H*.62);g.bezierCurveTo(W*.15,H*.48,W*.32,H*.5,W*.44,H*.6);g.bezierCurveTo(W*.55,H*.68,W*.75,H*.7,W,H*.72);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  k.seed(7380);for(let i=0;i<40;i++){const x=k.rnd()*W*.9,y=H*(.66+k.rnd()*.2),r=H*(.006+.014*k.rnd());g.fillStyle='#0a080b';g.beginPath();g.moveTo(x-r,y);g.lineTo(x-r*.3,y-r*1.2);g.lineTo(x+r,y-r*.4);g.lineTo(x+r*.8,y+r*.3);g.fill();g.strokeStyle=`rgba(255,${180-60*n|0},${140-40*n|0},${.55})`;g.lineWidth=1;g.beginPath();g.moveTo(x-r*.3,y-r*1.2);g.lineTo(x+r,y-r*.4);g.stroke()}
  /* un piccolo fuoco accanto a chi scheggia */
  {const fx=W*.5+cam(.55)+H*.07,fy=H*.805,f=.85+.15*Math.sin(t*9);g.save();g.globalCompositeOperation='lighter';k.glow(fx,fy-H*.02,H*.16*f,'255,140,60',.25+.35*n);for(let i=0;i<3;i++){const ph=t*2.6+i*1.4,hh=H*(.035+.015*Math.sin(ph*1.6));g.fillStyle=`rgba(255,${160+25*i},70,.6)`;g.beginPath();g.moveTo(fx-H*.012+i*H*.01,fy);g.quadraticCurveTo(fx-H*.014+i*H*.01+Math.sin(ph)*H*.006,fy-hh*.6,fx-H*.008+i*H*.01,fy-hh);g.quadraticCurveTo(fx-H*.004+i*H*.01,fy-hh*.5,fx+i*H*.01,fy);g.fill()}g.restore()}
  /* chi scheggia, con le lame che luccicano */
  const ch=Math.max(0,Math.sin(st*4.6));const kx=W*.5+cam(.55),ky=H*.8;k.umano(kx,ky,H*.17,t,{dir:-1,seduto:1,china:.35,a1:[1.2,.6],a2:[1.0+.6*ch,.4],veste:.6,col:'#1a1216',rim:'rgba(255,175,100,.95)'});
  g.fillStyle='#000';g.beginPath();g.ellipse(kx-H*.075,ky-H*.008,H*.02,H*.01,0,0,k.TAU);g.fill();
  for(let i=0;i<5;i++){const bx=kx-H*.12-i*H*.018,by=ky+H*.008;g.fillStyle='#050406';g.beginPath();g.moveTo(bx,by);g.lineTo(bx+H*.006,by-H*.03);g.lineTo(bx+H*.01,by);g.fill();g.save();g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,220,180,${.5+.3*Math.sin(t*2+i)})`;g.lineWidth=1;g.beginPath();g.moveTo(bx+H*.006,by-H*.03);g.lineTo(bx+H*.009,by-H*.002);g.stroke();g.restore()}
  if(ch>.9){g.save();g.globalCompositeOperation='lighter';k.glow(kx-H*.075,ky-H*.015,H*.012,'255,240,220',.8);g.restore()}
  /* le canoe che partono, cariche */
  const q=k.cl(st/20,0,1);canoa(k,W*(.72+.15*q)+cam(.4),H*.68,H*.38,t,'#0d0b10',`rgba(255,${190-60*n|0},140,.8)`,3);
  k.umano(W*.62+cam(.55),H*.77,H*.17,t,{dir:1,a1:[1.0,.9],a2:[.9,1.0],veste:.5,col:'#1a1216',rim:`rgba(255,${190-50*n|0},140,.85)`});
  g.fillStyle='#2a1e18';g.beginPath();g.ellipse(W*.62+cam(.55)+H*.035,H*.77-H*.1,H*.02,H*.016,0,0,k.TAU);g.fill();
  g.fillStyle='#08060a';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.9);g.bezierCurveTo(W*.3,H*.88,W*.6,H*.9,W,H*.89);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,40,'255,190,140',313,.6,.9);g.restore()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='30_anima';window.PORTALE.succ='32_bolla';
