/* Portale 35 · M1 Nebulosa del Granchio → Neolitico (≈ 4.500 a.C.): i menhir di Carnac.
   Doppio portale: il lampo dell'esplosione arriva sulla Terra il 4 luglio 1054 e in Cina annotano la «stella ospite». */
window.PORTALE={
n:'35',nome:'M1 Nebulosa del Granchio',costellazione:'Costellazione del Toro',distanza:'≈ 6.500 anni luce',scatto:'25 maggio 2024',scattoAnno:2024,
clip:{file:'../asset/35/scena.mp4',audio:'../asset/35/ambiente.m4a',x:[.45,.5],poi:[{file:'../asset/35/scena2.mp4',audio:'../asset/35/ambiente2.m4a',x:[.4,.72],epoca:'4 luglio 1054 · Kaifeng, Cina',da:13}]},
asset:'../asset/35/',fuoco:[.495,.507],zoom:2.2,
sottotitolo:'Dalla Nebulosa del Granchio alle file di pietre di Carnac. E poi un salto: la notte in cui in Cina si accese una stella nuova.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta il Granchio: è ciò che rimane di una stella esplosa. I suoi filamenti corrono a più di mille chilometri al secondo.'],
anniFa:6500,arrivo:'Neolitico: la luce del Granchio parte',etichettaArrivo:'La luce del Granchio parte',
dove:{tipo:'mappa',box:[-6.2,46,.4,49.4],punto:[-3.08,47.59],etichetta:'qui: Carnac (Bretagna)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Atlantico',-5.2,46.8,'#bfe3ff'],['Bretagna',-2.6,48.3,'#3b2a1a']]},
capScena:'Il doppio lampo',epoca:'circa 4.500 a.C. · Carnac',
didascalie:['In Bretagna, a Carnac, migliaia di pietre in piedi, i menhir, corrono in file lunghe chilometri. Le alzano i contadini del Neolitico.','Ma la luce del Granchio ha un segreto. La stella che l’ha formato è esplosa, e il lampo dell’esplosione è arrivato sulla Terra molto più tardi…','…il 4 luglio 1054. In Cina gli astronomi di corte annotano una «stella ospite», così luminosa che per 23 giorni si vede anche di giorno.'],
frase:['«Quella stella è morta?»','«È esplosa. Ma niente si butta via: siamo tutti fatti della stessa materia delle stelle.»'],pagina:'314',capitolo:'Portale 35',
personaggi:{x:.16,u:.46,forma:.72,rimTop:'rgba(255,190,140,.9)',rimLow:'rgba(255,210,160,.85)'},
suono:{scena:[65.41,98,130.8,164.8,196],vento:.08,rombo:.03,rumoreScena:['bandpass',1800,1600,.8,.02,3,3]},
scienza:['A Carnac, in Bretagna, ci sono più di tremila menhir, disposti in lunghe file (gli allineamenti di Ménec, Kermario e Kerlescan). Furono alzati tra circa il 4.500 e il 3.300 a.C.','La Nebulosa del Granchio (M1) è il resto della supernova del 1054: la «stella ospite» annotata dagli astronomi cinesi della dinastia Song, vicino a una stella del Toro.','Secondo le cronache si vide di giorno per 23 giorni e di notte per quasi due anni. Al centro della nebulosa oggi c’è una pulsar, una stella di neutroni che ruota 30 volte al secondo.'],
verifiche:['M1 è a circa 6.500 anni luce: la luce della foto parte intorno al 4.500 a.C., all’inizio dei menhir di Carnac.','Il lampo della supernova è arrivato sulla Terra nel 1054; la nube che vediamo nella foto è la stessa stella circa mille anni dopo l’esplosione (nel suo tempo).','La data del 4 luglio 1054 è quella delle cronache cinesi (Song huiyao), convertita nel nostro calendario.','La terrazza e l’astronomo della seconda parte sono disegnati liberamente.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const hx2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,u)=>{const A=hx2(a),B=hx2(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')+')'};
const SALTO=10.2;
function menhir(k,x,y,h,w,sd,col,rim){const{g}=k;k.seed(sd);const a=k.rnd()*.1-.05,b=k.rnd()*.3;g.fillStyle=col;g.beginPath();g.moveTo(x-w*.5,y);g.lineTo(x-w*(.45+b*.2),y-h*.6);g.quadraticCurveTo(x-w*(.3-b*.2),y-h*1.02,x+w*(.1+a),y-h);g.quadraticCurveTo(x+w*.48,y-h*.75,x+w*.5,y);g.closePath();g.fill();
  if(rim){g.strokeStyle=rim;g.lineWidth=Math.max(1,w*.06);g.beginPath();g.moveTo(x-w*.5,y);g.lineTo(x-w*(.45+b*.2),y-h*.6);g.quadraticCurveTo(x-w*(.3-b*.2),y-h*1.02,x+w*(.1+a),y-h);g.stroke()}}
function carnac(k,t,st,cam){const{g,W,H}=k;const d=k.sm(0,10,st);
  k.sky([[0,'#384a7a'],[.5,'#a68a98'],[.82,'#f2a273'],[1,'#ffc98e']],.62);g.save();g.globalAlpha=d*.6;k.sky([[0,'#0a0e2a'],[.6,'#2a2a52'],[1,'#6a3a48']],.62);g.restore();
  g.save();g.globalAlpha=k.sm(5,10,st);k.stars(t,200,.5,cam(.05),350,1);g.restore();
  const vx=W*.74+cam(.12),vy=H*.6;k.sun(vx,vy-H*.012+H*.03*d,H*.032,'255,232,190','255,150,90',1-k.sm(6,9.5,st));
  k.ridge(x=>.6-.006*Math.sin(x*6),mix('#5a4a5a','#1a1828',d),cam(.15));
  g.fillStyle=mix('#6a5a44','#1c1a22',d);g.fillRect(0,H*.6,W,H*.4);
  /* le file di menhir, in prospettiva verso il tramonto */
  const items=[];for(let lane=0;lane<5;lane++)for(let i=0;i<16;i++){const z=1.45+i*.7;items.push([z,lane,i])}items.sort((a,b)=>b[0]-a[0]);
  for(const[z,lane,i]of items){const s=1/z,x=vx+((lane-2)*W*.2-W*.78)*s+cam(.3*s+.1),y=vy+H*.42*s;if(x<-60||x>W+60)continue;k.seed(lane*31+i);const hh=H*.3*s*(.6+.5*k.rnd()),ww=hh*(.38+.2*k.rnd());
    menhir(k,x,y,hh,ww,lane*97+i,mix(i<4?'#3a322c':i<9?'#4e443c':'#62564a',i<4?'#121016':'#1a1820',d),`rgba(255,${190-40*d|0},${140-20*d|0},${.55*(1-d)+.1})`)}
  /* chi trascina una pietra sui rulli */
  const pull=Math.sin(st*1.6)*.5+.5,px=W*.72+cam(.55)-st*H*.004,py=H*.9;
  g.fillStyle=mix('#3a3230','#0e0d12',d);g.beginPath();g.ellipse(px+H*.2,py-H*.03,H*.13,H*.035,-.03,0,k.TAU);g.fill();
  g.strokeStyle='#2a2018';g.lineWidth=H*.01;for(let r=0;r<3;r++){g.beginPath();g.arc(px+H*(.1+r*.09),py,H*.012,0,k.TAU);g.stroke()}
  g.strokeStyle='rgba(120,95,60,.9)';g.lineWidth=2;g.beginPath();g.moveTo(px+H*.08,py-H*.04);g.lineTo(px-H*.32,py-H*.15);g.stroke();
  for(let i=0;i<4;i++){const x=px-H*(.05+i*.08);k.umano(x,py+H*.005,H*.16,t,{dir:-1,china:.35+.08*pull,passo:st*1.6+i,cammina:.35,a1:[2.0,-.2],a2:[1.8,-.1],veste:.6,col:'#1a1418',rim:`rgba(255,${200-40*d|0},150,${.75-.4*d})`})}
  g.fillStyle=mix('#2a2420','#08080c',d);g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.93);g.bezierCurveTo(W*.3,H*.91,W*.6,H*.94,W,H*.92);g.lineTo(W,H);g.fill()}
/* tetti con le gronde all'insù */
function padiglione(k,x,y,w,h,col){const{g}=k;g.fillStyle=col;g.fillRect(x-w*.36,y-h*.55,w*.72,h*.55);for(let i=0;i<5;i++)g.fillRect(x-w*.34+i*w*.17,y-h*.62,w*.03,h*.62);
  g.beginPath();g.moveTo(x-w*.62,y-h*.78);g.quadraticCurveTo(x-w*.45,y-h*.6,x-w*.38,y-h*.62);g.lineTo(x-w*.2,y-h*1.05);g.lineTo(x+w*.2,y-h*1.05);g.lineTo(x+w*.38,y-h*.62);g.quadraticCurveTo(x+w*.45,y-h*.6,x+w*.62,y-h*.78);g.lineTo(x+w*.5,y-h*.58);g.lineTo(x-w*.5,y-h*.58);g.closePath();g.fill();
  g.beginPath();g.moveTo(x-w*.26,y-h*1.08);g.quadraticCurveTo(x-w*.2,y-h*1.0,x-w*.18,y-h*1.04);g.lineTo(x+w*.18,y-h*1.04);g.quadraticCurveTo(x+w*.2,y-h*1.0,x+w*.26,y-h*1.08);g.lineTo(x+w*.2,y-h*1.0);g.lineTo(x-w*.2,y-h*1.0);g.closePath();g.fill()}
function cina(k,t,st,cam){const{g,W,H}=k;const u=st-SALTO,dawn=k.sm(2,10,u);
  k.sky([[0,'#04071c'],[.55,'#0e1840'],[.85,'#2a3a6a'],[1,'#3a4a78']],.66);g.save();g.globalAlpha=dawn*.7;k.sky([[0,'#1a2a5a'],[.6,'#5a6a9a'],[.88,'#e8a888'],[1,'#ffc898']],.66);g.restore();
  g.save();g.globalAlpha=1-.7*dawn;k.stars(t,300,.6,cam(.05),351,1);k.milkyWay(cam(.05),352,.05);g.restore();
  /* la stella ospite: compare, cresce, resta anche quando il cielo schiarisce */
  const sx=W*.6+cam(.06),sy=H*.27,a=k.sm(.4,2.4,u),tw=.92+.08*Math.sin(t*7);g.save();g.globalCompositeOperation='lighter';k.glow(sx,sy,H*.16*a,'255,240,215',.35*a*tw);k.glow(sx,sy,H*.05*a,'255,250,240',.8*a);
  g.strokeStyle=`rgba(255,245,225,${.6*a*tw})`;g.lineWidth=1.5;for(const[dx,dy]of[[1,0],[0,1],[.7,.7],[.7,-.7]]){const r=H*(dx*dy?.05:.11)*a;g.beginPath();g.moveTo(sx-dx*r,sy-dy*r);g.lineTo(sx+dx*r,sy+dy*r);g.stroke()}g.restore();
  g.fillStyle='#fffaf0';g.beginPath();g.arc(sx,sy,Math.max(2,H*.006)*a,0,k.TAU);g.fill();
  k.ridge(x=>.7-.03*Math.sin(x*2.4+1)-.01*Math.sin(x*9),mix('#0e1226','#2a3050',dawn),cam(.12));
  /* la terrazza dell'osservatorio */
  const TY=H*.82;padiglione(k,W*.84+cam(.4),TY,H*.5,H*.3,'#0c0b14');
  g.fillStyle='#0f0e18';g.fillRect(0,TY,W,H-TY);g.strokeStyle='rgba(160,170,220,.25)';g.lineWidth=1;g.beginPath();g.moveTo(0,TY);g.lineTo(W,TY);g.stroke();
  for(let i=0;i<14;i++){const x=W*(.3+i*.05)+cam(.5);g.fillStyle='#0c0b14';g.fillRect(x,TY-H*.05,H*.008,H*.05)}g.fillRect(W*.3+cam(.5),TY-H*.05,W*.7,H*.008);
  /* l'astronomo: guarda, poi scrive */
  const AX=W*.5+cam(.55),AY=TY+H*.06,look=1-k.sm(5,6.5,u);const f=.85+.15*Math.sin(t*8);
  g.save();g.globalCompositeOperation='lighter';k.glow(AX+H*.09,AY-H*.03,H*.12*f,'255,180,100',.35);g.restore();
  g.fillStyle='#e8dcc0';g.fillRect(AX+H*.03,AY-H*.008,H*.1,H*.012);g.fillStyle='rgba(40,30,20,.8)';for(let i=0;i<5;i++)g.fillRect(AX+H*(.04+i*.018),AY-H*.007,H*.004,H*.01*k.sm(6+i*.6,7+i*.6,u));
  g.fillStyle='#ffb868';g.beginPath();g.arc(AX+H*.15,AY-H*.03,H*.008*f,0,k.TAU);g.fill();
  const ra=k.umano(AX,AY,H*.24,t,{dir:1,seduto:1,china:lerp(-.3,.35,1-look),a1:[lerp(2.6,1.3,1-look),lerp(.2,.6,1-look)],a2:[1.2,.6],veste:1,capelli:.2,col:'#14101a',rim:`rgba(${lerp(220,255,1-look)|0},${lerp(225,190,1-look)|0},${lerp(255,130,1-look)|0},.85)`});
  g.fillStyle='#14101a';const hx=ra.testa[0],hy=ra.testa[1]-H*.012;g.fillRect(hx-H*.02,hy-H*.012,H*.04,H*.016);g.fillRect(hx-H*.006,hy-H*.03,H*.012,H*.02);
  const lab=k.sm(1,2.5,u);if(lab>0)k.text('4 luglio 1054 · Cina, dinastia Song',W*.95,H*.09,`600 ${H*.026}px Manrope,system-ui,sans-serif`,'#ffd27a',lab,'right')}
const lerp=(a,b,u)=>a+(b-a)*u;
return{
disegna(k,t,st,cam){const{g,W,H}=k;if(st<SALTO)carnac(k,t,st,cam);else cina(k,t,st,cam);
  /* il salto: il lampo della supernova */
  const f=k.sm(SALTO-1.4,SALTO,st)*(1-k.sm(SALTO,SALTO+1.8,st));if(f>0){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(W*.6,H*.27,0,W*.6,H*.27,Math.max(W,H));gr.addColorStop(0,`rgba(255,250,235,${f})`);gr.addColorStop(.4,`rgba(200,220,255,${.7*f})`);gr.addColorStop(1,`rgba(120,150,255,${.3*f})`);g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
  g.save();g.globalAlpha=.25;k.motes(t,st,40,'255,230,200',353,.4,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;if(st<SALTO){k.grass(0,W*.35,H*1.0,H*.07,t,'#0a090c',40,3);k.grass(W*.8,W,H*1.0,H*.06,t,'#0a090c',25,5)}}
}})();
window.PORTALE.prec='34_aquila';window.PORTALE.succ='36_testa_scimmia';
