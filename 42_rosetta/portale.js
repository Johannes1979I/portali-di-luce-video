/* Portale 42 · NGC 2237 Nebulosa Rosetta → circa 3.200 a.C.: Ötzi sul Similaun.
   Video «spettacolare» dei personaggi guida (STILE.md § 8 bis). Qui il personaggio NON vede il ragazzo:
   la freccia arriva, il tempo si ferma un attimo prima del peggio, poi cinquemila anni di neve e il ritrovamento del 1991. */
window.PORTALE={
n:'42',nome:'NGC 2237 Nebulosa Rosetta',costellazione:'Costellazione dell’Unicorno',distanza:'≈ 5.200 anni luce',scatto:'12 gennaio 2026',scattoAnno:2026,
clip:{file:'../asset/42/scena.mp4',audio:'../asset/42/ambiente.m4a',x:[.3,.7]},
asset:'../asset/42/',fuoco:[.535,.474],zoom:2,
sottotitolo:'Dalla Nebulosa Rosetta a un valico delle Alpi, a più di tremila metri. Un uomo sale verso il ghiacciaio. Lo conosceremo come Ötzi.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Rosetta: un fiore di gas acceso, con al centro un ammasso di stelle giovani che lo svuota con il suo vento.'],
anniFa:5200,arrivo:'Sulle Alpi: è il tempo di Ötzi',etichettaArrivo:'La luce della Rosetta parte',
dove:{tipo:'mappa',box:[9.4,45.7,12.8,47.7],punto:[10.84,46.78],etichetta:'qui: Giogo di Tisa, Similaun (3.210 m)',titolo:'Dove siamo',nota:'Oggi qui passa il confine tra Italia e Austria.',nomi:[['Bolzano',11.35,46.42,'#3b2a1a'],['Austria',11.6,47.35,'#3b2a1a'],['Italia',10.3,46.15,'#3b2a1a']]},
capScena:'Il valico',epoca:'circa 3.200 a.C. · Similaun',
didascalie:['Primavera, circa 5.200 anni fa. Un uomo sale verso un valico delle Alpi, a più di tremila metri. Ha circa 45 anni.','Ha un’ascia di rame, un arco più alto di lui, una faretra con le frecce e l’occorrente per il fuoco. Le scarpe sono imbottite di fieno.','Il suo nome non lo sappiamo. Noi lo chiamiamo Ötzi. È una persona, non una data.'],
incontro:{clip:[{file:'../asset/42/scena4.mp4',audio:'../asset/42/ambiente4.m4a',x:[.35,.6]},{file:'../asset/42/scena2.mp4',audio:'../asset/42/ambiente2.m4a',x:.45,da:8.6},{file:'../asset/42/scena3.mp4',audio:'../asset/42/ambiente3.m4a',x:[.3,.7],da:26.4}],durata:36,momento:10.3,capitolo:'Il silenzio',epoca:'circa 3.200 a.C. · Similaun',
  didascalie:[[1,7,'Si ferma tra le rocce, al riparo dal vento, a mangiare. Non si accorge di nessuno.'],[17.8,23.6,'La neve lo copre. Poi il ghiaccio. Per più di cinquemila anni nessuno sa che è lì.'],[27.4,34,'19 settembre 1991: due escursionisti lo trovano nel ghiaccio che si scioglie. Oggi riposa a Bolzano, nel Museo archeologico dell’Alto Adige.']],
  battute:[[9.3,11.6,'ragazzo','No! Attento!'],[12.2,15.6,'ragazzo','Se c’è qualcuno… perché non lo salva?']]},
frase:['«Non è un gioco. Non c’è il respawn.»','Lux non risponde. Gli resta accanto, in silenzio.'],pagina:'340',capitolo:'Portale 42',
personaggi:{x:.14,u:.44,forma:.72,rimTop:'rgba(255,190,170,.9)',rimLow:'rgba(255,210,170,.85)'},
suono:{scena:[55,82.4,110,130.8,164.8],vento:.16,rombo:0,rumoreScena:['highpass',2400,3000,.8,.03,3,3]},
scienza:['Ötzi è stato trovato il 19 settembre 1991 da due escursionisti al Giogo di Tisa (3.210 m), sul confine tra Italia e Austria, in Val Senales. Il ghiaccio lo ha conservato per più di 5.000 anni.','Morì intorno al 3.230 a.C., a circa 45 anni, in primavera o all’inizio dell’estate. Nel 2001 le radiografie hanno trovato una punta di freccia nella sua spalla sinistra.','Con lui c’erano un’ascia di rame, un arco di tasso di 1,82 m non finito, una faretra con 14 frecce, un berretto di pelliccia d’orso, una giacca di strisce di pelle e scarpe imbottite di fieno. Sul corpo ha 61 tatuaggi.','Più o meno negli stessi anni, a Uruk in Mesopotamia, nascono le prime tavolette scritte.'],
verifiche:['NGC 2237 è a circa 5.200 anni luce: la luce parte intorno al 3.175 a.C.; la morte di Ötzi è datata tra circa il 3.350 e il 3.100 a.C.','Ötzi oggi è conservato a Bolzano, nel Museo archeologico dell’Alto Adige, dal 1998.','Chi lo colpì e perché non si sa. L’incontro è il racconto del libro: si ferma un attimo prima del peggio, senza mostrare la ferita.','Il ritratto di Ötzi è libero; gli abiti e gli oggetti seguono quelli ritrovati.'],
daDecidere:['Le battute del ragazzo e la frase finale sono proposte: vanno prese dal testo del libro.','La freccia si vede arrivare e si ferma a mezz’aria: da valutare se va bene così per i lettori più giovani.','Il numero di pagina va fissato con l’impaginato.','La musica: silenzio e vento fino alla freccia, poi un brano lento durante la neve e il ritrovamento.']
};
window.SCENA=(()=>{
const lerp=(a,b,u)=>a+(b-a)*u;
const hx2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,u)=>{const A=hx2(a),B=hx2(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')+')'};
const COL='#1a1410';
/* Ötzi: giacca a strisce di pelle, berretto di pelliccia, faretra, ascia di rame, arco lungo */
function otzi(k,x,y,s,t,o){const{g}=k;const d=o.dir||1,sed=o.seduto?1:0;
  /* la faretra, dietro la schiena */
  g.save();g.translate(x-d*s*.1,y-s*(.86-.1*sed));g.rotate(-d*.32);g.fillStyle='#3a2416';g.fillRect(-s*.025,0,s*.05,s*.42);g.strokeStyle='#2a1a10';g.lineWidth=Math.max(1,s*.006);for(let i=0;i<3;i++){g.beginPath();g.moveTo(-s*.012+i*s*.012,0);g.lineTo(-s*.016+i*s*.014,-s*.09);g.stroke()}
  g.fillStyle='rgba(210,190,150,.7)';for(let i=0;i<3;i++){g.beginPath();g.moveTo(-s*.016+i*s*.014,-s*.09);g.lineTo(-s*.03+i*s*.014,-s*.07);g.lineTo(-s*.016+i*s*.014,-s*.06);g.fill()}g.restore();
  const r=k.umano(x,y,s,t,{dir:d,passo:o.passo||0,cammina:o.cammina||0,seduto:sed,china:o.china||0,a1:o.a1,a2:o.a2,veste:.75,capelli:.6,col:COL,rim:o.rim});
  /* le strisce chiare e scure della giacca */
  g.save();g.translate(x,y);g.scale(d,1);const hipY=-s*(.49-.2*sed);g.translate(0,hipY);g.rotate(o.china||0);g.translate(0,-hipY);g.beginPath();g.rect(-s*.08,-s*.8,s*.16,s*.55-s*.0+(-hipY-s*.49)*0);g.clip();
  for(let i=0;i<8;i++){g.fillStyle=i%2?'rgba(170,130,90,.22)':'rgba(40,26,16,.25)';g.fillRect(-s*.08+i*s*.02,-s*.8,s*.02,s*.6)}g.restore();
  /* il berretto di pelliccia d'orso */
  const[hx,hy]=r.testa;g.fillStyle='#2a1c12';g.beginPath();g.ellipse(hx-d*s*.005,hy-s*.03,s*.07,s*.055,0,Math.PI,0);g.fill();g.strokeStyle=o.rim;g.lineWidth=Math.max(1,s*.006);g.beginPath();g.ellipse(hx-d*s*.005,hy-s*.03,s*.07,s*.055,0,Math.PI*1.05,Math.PI*1.6);g.stroke();
  g.fillStyle='#2a1c12';for(let i=0;i<7;i++){g.beginPath();g.arc(hx-d*s*.07+d*i*s*.022,hy-s*.03,s*.011,0,k.TAU);g.fill()}
  /* l'ascia di rame alla cintura */
  const ax=x+d*s*.06,ay=y-s*(.47-.2*sed);g.strokeStyle='#4a3018';g.lineWidth=Math.max(1.5,s*.012);g.beginPath();g.moveTo(ax,ay);g.lineTo(ax+d*s*.02,ay+s*.15);g.stroke();g.fillStyle='#c87a3a';g.beginPath();g.moveTo(ax-d*s*.005,ay-s*.005);g.lineTo(ax+d*s*.05,ay-s*.02);g.lineTo(ax+d*s*.05,ay+s*.025);g.closePath();g.fill();
  g.save();g.globalCompositeOperation='lighter';k.glow(ax+d*s*.04,ay,s*.03,'255,170,100',.4);g.restore();
  /* l'arco, tenuto come un bastone */
  if(o.arco){const[bx,by]=r.mano2;g.strokeStyle='#5a3a1e';g.lineWidth=Math.max(2,s*.016);g.lineCap='round';g.beginPath();g.moveTo(bx+d*s*.06,y);g.quadraticCurveTo(bx+d*s*.01,by,bx-d*s*.06,y-s*1.14);g.stroke();g.strokeStyle=o.rim;g.lineWidth=1;g.beginPath();g.moveTo(bx+d*s*.06,y);g.quadraticCurveTo(bx+d*s*.01,by,bx-d*s*.06,y-s*1.14);g.stroke()}
  return r}
/* le montagne: creste innevate con l'enrosadira */
const tri=v=>1-2*Math.abs(((v%1)+1)%1-.5);
function monti(k,t,cam,glow,night){const{g,W,H}=k;
  const P1=x=>.42-.17*tri(x*2.1+.15)**1.6-.07*tri(x*6.3+.4)**1.3-.02*tri(x*19);
  k.ridge(P1,mix('#6c7090','#161830',night),cam(.06),3);
  /* la neve sulle cime */
  g.save();g.beginPath();g.rect(0,0,W,H*.34);g.clip();k.ridge(x=>P1(x)+.002,mix('#e8e6f2','#3a3c5a',night),cam(.06),3);g.restore();
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.6*glow;g.beginPath();g.rect(0,0,W,H*.34);g.clip();k.ridge(x=>P1(x)+.003,'rgba(255,120,130,.85)',cam(.06),3);g.restore();
  g.save();g.globalAlpha=.45*(1-night*.6);k.cloudBand(.47,.03,'rgba(255,225,215,.9)',cam(.08),t*.3,421,16);g.restore();
  const P2=x=>.56-.11*tri(x*1.4+.62)**1.4-.035*tri(x*5.1+.2)-.01*tri(x*23);k.ridge(P2,mix('#bcbccc','#24263e',night),cam(.15),4);
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.35*glow;k.ridge(x=>P2(x)+.002,'rgba(255,160,150,.8)',cam(.15),4);g.restore()}
function cielo(k,t,cam,dusk,night){const{g}=k;k.sky([[0,'#4a6aa4'],[.5,'#a8a4c4'],[.8,'#f0b8a4'],[1,'#ffd4b0']],.62);g.save();g.globalAlpha=dusk;k.sky([[0,'#1c2454'],[.5,'#6a5a8a'],[.82,'#e0907e'],[1,'#f6b48e']],.62);g.restore();
  g.save();g.globalAlpha=night;k.sky([[0,'#02041a'],[.6,'#0a1236'],[1,'#1c2244']],.62);g.restore();g.save();g.globalAlpha=k.cl(night*1.3-.2,0,1);k.stars(t,340,.6,cam(.04),420,1);k.milkyWay(cam(.04),421,.08);g.restore()}
/* la conca tra le rocce */
function conca(k,cam,col,lite){const{g,W,H}=k;g.fillStyle=col;g.beginPath();g.moveTo(0,H*.66);g.lineTo(W*.22,H*.7);g.quadraticCurveTo(W*.45,H*.86,W*.7,H*.74);g.lineTo(W,H*.62);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  k.seed(4242);for(let i=0;i<14;i++){const left=i<7,x=left?W*(.02+k.rnd()*.24):W*(.7+k.rnd()*.3),y=H*(left?.72+k.rnd()*.08:.66+k.rnd()*.1),r=H*(.04+.06*k.rnd());g.fillStyle=col;g.beginPath();g.moveTo(x-r,y+r*.3);g.lineTo(x-r*.7,y-r*.5);g.lineTo(x+r*.1,y-r*.8);g.lineTo(x+r*.9,y-r*.2);g.lineTo(x+r,y+r*.3);g.fill();
    g.strokeStyle=lite;g.lineWidth=1.5;g.beginPath();g.moveTo(x-r*.7,y-r*.5);g.lineTo(x+r*.1,y-r*.8);g.lineTo(x+r*.9,y-r*.2);g.stroke()}}
function neve(k,cam,lvl,col){const{g,W,H}=k;if(lvl<=0)return;g.fillStyle=col;g.beginPath();g.moveTo(0,H*(.66-.06*lvl));g.quadraticCurveTo(W*.45,H*(.86-.2*lvl),W,H*(.62-.06*lvl));g.lineTo(W,H);g.lineTo(0,H);g.fill()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const dusk=k.sm(2,14,st),night=k.sm(12,20,st)*.6;
  cielo(k,t,cam,dusk,night);monti(k,t,cam,k.sm(3,9,st)*(1-k.sm(14,19,st)),night);
  /* il pendio innevato verso il valico */
  g.fillStyle=mix('#e8e2ec','#5a5a78',dusk*.7);g.beginPath();g.moveTo(0,H*.92);g.bezierCurveTo(W*.35,H*.86,W*.65,H*.74,W,H*.66);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.3*(1-dusk*.5);g.fillStyle='rgba(255,190,170,.5)';g.beginPath();g.moveTo(W*.3,H*.88);g.bezierCurveTo(W*.55,H*.8,W*.75,H*.72,W,H*.66);g.lineTo(W,H*.7);g.bezierCurveTo(W*.75,H*.76,W*.55,H*.84,W*.3,H*.9);g.fill();g.restore();
  k.seed(4201);for(let i=0;i<10;i++){const x=W*(.25+k.rnd()*.75)+cam(.4),y=H*(.95-.28*((x-cam(.4))/W)),r=H*(.015+.03*k.rnd());g.fillStyle=mix('#3a3038','#141424',dusk);g.beginPath();g.ellipse(x,y,r*1.4,r*.7,0,Math.PI,0);g.fill()}
  /* le orme nella neve e Ötzi che sale */
  const q=k.cl(st/20,0,1),OX=W*(.42+.3*q)+cam(.5),OY=H*(.92-.28*((OX-cam(.5))/W)+.0);
  g.fillStyle='rgba(60,60,90,.35)';for(let i=1;i<14;i++){const x=OX-i*H*.035,y=H*(.92-.28*((x-cam(.5))/W));g.beginPath();g.ellipse(x,y+H*.006,H*.008,H*.003,0,0,k.TAU);g.fill()}
  otzi(k,OX,OY,H*.3,t,{dir:1,passo:st*2.6,cammina:.75,china:.08,a1:[.3,.2],a2:[.9,-.4],rim:`rgba(255,${200-30*dusk|0},${170+30*night|0},.9)`,arco:1});
  /* il vento che solleva la neve */
  g.save();g.globalAlpha=.55;k.motes(t,st,90,'245,245,255',422,1.6,.7);g.restore()},
primoPiano(k,t,st,cam){},
/* l'atto in più: il silenzio */
incontro(k,t,it,cam){const{g,W,H}=k;const FZ=10.3,frozen=it>=FZ,tt=frozen?51+FZ:t,iz=Math.min(it,FZ);
  const white=k.sm(13.6,16.2,it)*(1-k.sm(16.6,18.2,it));
  if(it<16.6){
    /* A. la conca: Ötzi mangia, si alza, la freccia */
    cielo(k,tt,cam,.55,0);monti(k,tt,cam,.8,0);
    const Z=1+.1*k.ease(k.sm(0,FZ,iz));g.save();g.translate(W*.6,H*.7);g.scale(Z,Z);g.translate(-W*.6,-H*.7);
    conca(k,cam,'#2a2430','rgba(255,190,160,.55)');
    g.fillStyle='rgba(236,232,244,.9)';g.beginPath();g.moveTo(W*.24,H*.74);g.quadraticCurveTo(W*.45,H*.86,W*.68,H*.77);g.quadraticCurveTo(W*.45,H*.9,W*.24,H*.74);g.fill();
    const GX=W*.6+cam(.5),GY=H*.84,s=H*.44,up=k.sm(7.4,8.8,iz),sit=up<.5;
    /* l'arco appoggiato alla roccia, finché non lo prende */
    if(up<.5){g.strokeStyle='#5a3a1e';g.lineWidth=Math.max(2,s*.016);g.beginPath();g.moveTo(GX+s*.36,GY);g.lineTo(GX+s*.5,GY-s*1.1);g.stroke()}
    if(sit){g.fillStyle='#2a2430';g.beginPath();g.moveTo(GX-s*.2,GY+s*.02);g.lineTo(GX-s*.16,GY-s*.26);g.lineTo(GX+s*.08,GY-s*.29);g.lineTo(GX+s*.14,GY+s*.02);g.fill();g.strokeStyle='rgba(255,190,160,.55)';g.lineWidth=1.5;g.beginPath();g.moveTo(GX-s*.16,GY-s*.26);g.lineTo(GX+s*.08,GY-s*.29);g.stroke()}
    const eat=sit?Math.max(0,Math.sin(tt*1.4)):0;
    const r=otzi(k,GX,GY,s,tt,sit?{dir:1,seduto:1,china:.12,a1:[.9,.6],a2:[.8+.25*eat,2.3],rim:'rgba(255,200,160,.9)'}:{dir:1,china:lerp(.1,-.05,up),a1:[.25,.2],a2:[.7,-.5],rim:'rgba(255,200,160,.9)',arco:1});
    /* il respiro nell'aria fredda */
    if(!frozen){const b=(tt*.5)%1;g.save();g.globalAlpha=.25*(1-b);g.fillStyle='#f4f6ff';g.beginPath();g.arc(r.testa[0]+H*.03+b*H*.05,r.testa[1]+H*.005-b*H*.02,H*(.008+.02*b),0,k.TAU);g.fill();g.restore()}
    /* la freccia: arriva da dietro, passa sopra il ragazzo e si ferma a mezz'aria */
    const p=k.cl((it-8.9)/1.7,0,1)*.8,A=[-W*.06,H*.38],B=[GX-s*.06,GY-s*.72],ax=lerp(A[0],B[0],p),ay=lerp(A[1],B[1],p)-Math.sin(p*Math.PI)*H*.04,ang=Math.atan2(B[1]-A[1]+H*.02,B[0]-A[0]);
    if(p>0){if(!frozen){g.save();g.globalCompositeOperation='lighter';const tr=g.createLinearGradient(ax-Math.cos(ang)*W*.25,ay-Math.sin(ang)*W*.25,ax,ay);tr.addColorStop(0,'rgba(255,240,220,0)');tr.addColorStop(1,'rgba(255,240,220,.5)');g.strokeStyle=tr;g.lineWidth=2;g.beginPath();g.moveTo(ax-Math.cos(ang)*W*.25,ay-Math.sin(ang)*W*.25);g.lineTo(ax,ay);g.stroke();g.restore()}
      g.save();g.translate(ax,ay);g.rotate(ang);g.strokeStyle='#2a1c10';g.lineWidth=2.5;g.beginPath();g.moveTo(-H*.09,0);g.lineTo(0,0);g.stroke();g.fillStyle='#1a1410';g.beginPath();g.moveTo(H*.012,0);g.lineTo(-H*.004,-H*.005);g.lineTo(-H*.004,H*.005);g.fill();
      g.fillStyle='rgba(220,200,170,.9)';g.beginPath();g.moveTo(-H*.09,0);g.lineTo(-H*.075,-H*.008);g.lineTo(-H*.07,0);g.lineTo(-H*.075,H*.008);g.fill();if(frozen){g.strokeStyle='rgba(200,220,255,.6)';g.lineWidth=1;g.beginPath();g.moveTo(-H*.09,-1.5);g.lineTo(H*.01,-1.5);g.stroke()}g.restore()}
    g.restore();
    /* il ragazzo e Lux: lei si fa piccola */
    const ox=W*.17+cam(1),u=H*.44;k.orion(ox,H*1.03,u,tt,{rimTop:'rgba(255,190,170,.85)',rimLow:'rgba(255,205,160,.85)'});g.save();g.globalAlpha*=1-.6*k.sm(FZ,FZ+2,it);k.lux(ox+u*.33,H*1.03-u*.74,u,tt,.72);g.restore();
    if(!frozen){g.save();g.globalAlpha*=.5;k.motes(tt,it,70,'245,245,255',423,1.4,.7);g.restore()}
    /* il tempo si ferma: i colori se ne vanno, arriva il Rumore */
    const fz=k.sm(FZ,FZ+.8,it);if(fz>0){g.save();g.globalCompositeOperation='saturation';g.globalAlpha*=.85*fz;g.fillStyle='#808080';g.fillRect(0,0,W,H);g.restore();g.save();g.globalAlpha*=.3*fz;g.fillStyle='#0a1430';g.fillRect(0,0,W,H);g.restore();
      const gl=k.sm(FZ+.5,14,it)*(1-k.sm(15,16.4,it));if(gl>0){const fr=Math.floor(it*12);k.seed(fr*7+1);for(let i=0;i<Math.floor(4+14*gl);i++){const y=k.rnd()*H,h=H*(.004+.02*k.rnd()),dx=(k.rnd()-.5)*W*.08*gl;g.save();g.globalAlpha*=.35*gl;g.fillStyle=k.rnd()<.5?'rgba(0,255,240,.5)':'rgba(255,40,140,.5)';g.fillRect(dx,y,W,h);g.restore()}
        g.save();g.globalAlpha*=.4*gl;for(let i=0;i<60*gl;i++){g.fillStyle=k.rnd()<.5?'#fff':'#000';g.fillRect(k.rnd()*W,k.rnd()*H,3,3)}g.restore()}}
  }else if(it<27){
    /* B. cinquemila anni di neve e di ghiaccio, in pochi secondi */
    const u=k.sm(16.6,26.5,it),cyc=.5+.5*Math.sin(it*5.2),night=k.sm(.35,.75,1-cyc);
    cielo(k,t*8,c=>0,.3+.4*night,night);monti(k,t,c=>0,.3*(1-night),night);
    g.save();g.globalAlpha=night*.5;g.strokeStyle='rgba(220,230,255,.4)';g.lineWidth=1;k.seed(77);for(let i=0;i<90;i++){const r=H*(.05+k.rnd()*.7),a0=k.rnd()*k.TAU;g.beginPath();g.arc(W*.5,-H*.1,r,a0,a0+.25);g.stroke()}g.restore();
    conca(k,c=>0,mix('#2a2430','#4a4a64',u),'rgba(220,230,255,.4)');
    const lvl=k.sm(17,20.5,it)*(1-k.sm(25.5,27,it)*.7);neve(k,c=>0,lvl*1.4,mix('#f0eef6','#bcd0ec',k.sm(19,22,it)));
    if(lvl>.5){g.save();g.globalAlpha=.35*k.sm(19,22,it)*(1-k.sm(25,27,it));g.strokeStyle='rgba(120,160,210,.6)';g.lineWidth=1;for(let i=0;i<9;i++){g.beginPath();g.moveTo(0,H*(.62+i*.035));g.quadraticCurveTo(W*.45,H*(.72+i*.03),W,H*(.58+i*.035));g.stroke()}g.restore()}
    g.save();g.globalAlpha=.6*(1-k.sm(24,27,it));k.motes(t*3,it*3,140,'250,250,255',424,2.2,.8);g.restore();
    /* il contatore degli anni */
    const yr=Math.round(lerp(-3230,1991,k.ease(k.sm(17.8,26.4,it)))),txt=yr<0?(-yr).toLocaleString('it-IT')+' a.C.':String(yr),ca=k.sm(17.2,18,it)*(1-k.sm(26.3,27,it));
    k.text(txt,W/2,H*.56,`700 ${Math.min(H*.09,W*.07)}px Manrope,system-ui,sans-serif`,'#f4f1ea',ca,'center');
  }else{
    /* C. 19 settembre 1991: il ghiaccio si scioglie, due escursionisti si fermano */
    const c=k.sm(27,29,it);cielo(k,t,cam,.15,0);monti(k,t,cam,.15,0);
    conca(k,cam,'#3a3440','rgba(255,240,220,.6)');neve(k,cam,.3,'#e6eef6');
    g.fillStyle='rgba(140,180,220,.55)';g.beginPath();g.ellipse(W*.46+cam(.5),H*.82,W*.12,H*.02,0,0,k.TAU);g.fill();
    g.save();g.globalCompositeOperation='lighter';k.glow(W*.46+cam(.5),H*.81,H*.12,'255,225,170',.35*k.sm(29,32,it));g.restore();
    const hx=W*(.86-.06*k.sm(27,30,it))+cam(.6),point=k.sm(29.5,31,it);
    for(let i=0;i<2;i++){const x=hx+i*H*.08,r=k.umano(x,H*.76-i*H*.01,H*.2,t,{dir:-1,passo:it*3,cammina:.7*(1-point),china:.08*point,a1:[.2,.2],a2:[i?.3:lerp(.3,1.7,point),.1],veste:.3,capelli:.3,col:'#1e1c26',rim:'rgba(255,240,215,.9)'});
      g.fillStyle=i?'#5a2a2a':'#2a3a5a';g.fillRect(x+H*.02,H*.76-i*H*.01-H*.17,H*.04,H*.07)}
    k.text('19 settembre 1991',W*.95,H*.09,`600 ${H*.026}px Manrope,system-ui,sans-serif`,'#ffd27a',c,'right');
    const ox=W*.17+cam(1),u=H*.44;k.orion(ox,H*1.03,u,t,{rimTop:'rgba(255,225,190,.85)',rimLow:'rgba(255,215,170,.85)'});g.save();g.globalAlpha*=.4+.6*k.sm(30,34,it);k.lux(ox+u*.33,H*1.03-u*.74,u,t,.72);g.restore();
    g.save();g.globalAlpha=.25;k.motes(t,it,40,'255,250,235',425,.4,.8);g.restore()}
  /* la neve bianca che chiude il racconto un attimo prima del peggio */
  if(white>0){g.save();g.globalAlpha*=white;g.fillStyle='#f4f6fb';g.fillRect(0,0,W,H);g.restore()}}
}})();
window.PORTALE.prec='41_omega';window.PORTALE.succ='43_testa_delfino';
