/* Portale 32 · NGC 7635 Nebulosa Bolla → Eneolitico (≈ 5.075 a.C.): la prima fusione del rame a Belovode (Serbia) */
window.PORTALE={
n:'32',nome:'NGC 7635 Nebulosa Bolla',costellazione:'Costellazione di Cassiopea',distanza:'≈ 7.100 anni luce',scatto:'29 settembre 2025',scattoAnno:2025,
clip:{file:'../asset/32/scena.mp4',audio:'../asset/32/ambiente.m4a',x:[.5,.64]},
asset:'../asset/32/',fuoco:[.5,.5],zoom:2.2,
sottotitolo:'Dalla Nebulosa Bolla a un villaggio della Serbia, dove da una pietra verde esce per la prima volta il metallo.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Nebulosa Bolla: una stella enorme soffia un vento così forte da gonfiare il gas come una bolla.'],
anniFa:7100,arrivo:'La luce della Nebulosa Bolla parte',etichettaArrivo:'La luce della Nebulosa Bolla parte',
dove:{tipo:'mappa',box:[13.5,40,28.5,48.2],punto:[21.43,44.32],etichetta:'qui: Belovode (Serbia)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Danubio',22.6,45.3,'#bfe3ff'],['Adriatico',15.8,42.6,'#bfe3ff'],['Serbia',20.6,43.4,'#3b2a1a']]},
capScena:'L’età del rame',epoca:'circa 5.000 a.C. · Belovode',
didascalie:['In un villaggio della Serbia si scaldano pietre verdi, la malachite, in un fuoco chiuso e soffiato con lunghe canne.','Il fuoco diventa così caldo che dalla pietra cola qualcosa di nuovo: gocce rosse e lucenti. È rame.','È una delle più antiche fusioni di un metallo che conosciamo. Comincia l’età del rame.'],
frase:['«Dalla pietra… il metallo!»','«Il primo. Dopo verranno il bronzo, il ferro… ed i fili del tuo telefono.»'],pagina:'233',capitolo:'Capitolo VIII',
personaggi:{x:.17,u:.47,forma:.7,rimTop:'rgba(255,160,90,.95)',rimLow:'rgba(255,200,130,.9)'},
suono:{scena:[55,82.4,110,138.6,164.8],vento:.03,rombo:.05,rumoreScena:['bandpass',800,600,1.4,.05,2,2]},
scienza:['A Belovode, villaggio della cultura di Vinča vicino a Petrovac na Mlavi (Serbia), sono state trovate scorie di fusione del rame di circa 7.000 anni fa: tra le più antiche del mondo.','Il rame si ottiene scaldando minerali come la malachite (verde) oltre i 1.000 °C, in un fuoco chiuso e soffiato.','Non lontano, a Rudna Glava, c’è una delle più antiche miniere di rame d’Europa.'],
verifiche:['NGC 7635 è a circa 7.100 anni luce: la luce parte intorno al 5.075 a.C.; le scorie di Belovode sono datate circa 5.000 a.C.','Come fossero fatti i primi forni non è noto in dettaglio: il disegno (fossa e canne per soffiare) è una ricostruzione semplice.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
return{
disegna(k,t,st,cam){const{g,W,H}=k;const heat=k.sm(3,12,st),f=.85+.1*Math.sin(t*11)+.05*Math.sin(t*27);
  k.sky([[0,'#05071c'],[.6,'#121836'],[1,'#2c2440']],.62);k.stars(t,280,.55,cam(.05),320,1);k.milkyWay(cam(.05),321,.06);
  k.ridge(x=>.57-.03*Math.sin(x*3+1)-.01*Math.sin(x*12),'#14162a',cam(.15));
  /* case del villaggio */
  for(const[x,s]of[[.62,.08],[.72,.1],[.84,.085],[.94,.07]]){const cx=W*x+cam(.3),cy=H*.66;g.fillStyle='#1d1a24';g.fillRect(cx-s*H*.7,cy-s*H*.55,s*H*1.4,s*H*.55);g.beginPath();g.moveTo(cx-s*H*.8,cy-s*H*.5);g.lineTo(cx,cy-s*H*1.05);g.lineTo(cx+s*H*.8,cy-s*H*.5);g.fill();g.fillStyle=`rgba(255,150,80,${.25*f})`;g.fillRect(cx-s*H*.08,cy-s*H*.3,s*H*.16,s*H*.3)}
  k.ridge(x=>.68-.006*Math.sin(x*6),'#1a1418',cam(.3));
  /* il forno a fossa */
  const FX=W*.5+cam(.5),FY=H*.8;const lg=g.createRadialGradient(FX,FY-H*.05,0,FX,FY-H*.05,H*.55);lg.addColorStop(0,`rgba(255,140,60,${(.25+.4*heat)*f})`);lg.addColorStop(1,'rgba(255,100,40,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=lg;g.fillRect(0,0,W,H);g.restore();
  g.fillStyle='#2c1e18';g.beginPath();g.ellipse(FX,FY,H*.11,H*.035,0,0,k.TAU);g.fill();g.fillStyle='#3a2820';g.beginPath();g.moveTo(FX-H*.11,FY);g.quadraticCurveTo(FX,FY-H*.09,FX+H*.11,FY);g.fill();
  g.save();g.globalCompositeOperation='lighter';const core=g.createRadialGradient(FX,FY-H*.02,0,FX,FY-H*.02,H*.07);core.addColorStop(0,`rgba(255,240,200,${.4+.5*heat})`);core.addColorStop(.5,`rgba(255,150,60,${.5*heat+.2})`);core.addColorStop(1,'rgba(255,80,30,0)');g.fillStyle=core;g.beginPath();g.arc(FX,FY-H*.02,H*.07,0,k.TAU);g.fill();
  g.restore();
  /* la cupola d'argilla del forno, con la bocca e lo sfiato */
  g.fillStyle='#4a3022';g.beginPath();g.moveTo(FX-H*.1,FY);g.bezierCurveTo(FX-H*.1,FY-H*.1,FX-H*.03,FY-H*.13,FX,FY-H*.13);g.bezierCurveTo(FX+H*.03,FY-H*.13,FX+H*.1,FY-H*.1,FX+H*.1,FY);g.fill();
  g.strokeStyle=`rgba(255,170,90,${.5*f})`;g.lineWidth=2;g.beginPath();g.moveTo(FX-H*.1,FY);g.bezierCurveTo(FX-H*.1,FY-H*.1,FX-H*.03,FY-H*.13,FX,FY-H*.13);g.stroke();
  g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(255,${190+50*heat|0},${110+80*heat|0},${(.5+.5*heat)*f})`;g.beginPath();g.ellipse(FX,FY-H*.012,H*.03,H*.022,0,Math.PI,0);g.fill();k.glow(FX,FY-H*.02,H*.06,'255,160,70',.4+.4*heat);
  /* lo sfiato in cima: fiamme verdi del rame e scintille */
  for(let i=0;i<4;i++){const ph=t*3+i*1.2,hh=H*(.025+.035*heat+.012*Math.sin(ph*1.7)),gx=FX-H*.012+i*H*.008;g.fillStyle=i%2?`rgba(120,255,170,${.3+.4*heat})`:`rgba(255,${170+15*i},80,.6)`;g.beginPath();g.moveTo(gx-H*.006,FY-H*.125);g.quadraticCurveTo(gx-H*.008+Math.sin(ph)*H*.006,FY-H*.125-hh*.6,gx+Math.sin(ph*1.3)*H*.006,FY-H*.125-hh);g.quadraticCurveTo(gx+H*.004,FY-H*.125-hh*.5,gx+H*.006,FY-H*.125);g.fill()}
  k.glow(FX,FY-H*.14,H*.05,'170,255,200',.25*heat);
  k.motes(t,st,40,'255,180,90',322,2.2,.9);g.restore();
  /* chi soffia con le canne, da tre lati */
  for(const[i,dx,d]of[[0,-.2,1],[1,.2,-1],[2,.3,-1]]){const bl=.5+.5*Math.sin(t*2.2+i*2),x=FX+dx*H,y=H*.84;const r=k.umano(x,y,H*.2,t,{dir:d,seduto:1,china:.5+.05*bl,a1:[1.3,.3],a2:[1.2,.4],veste:.6,col:'#150e0c',rim:`rgba(255,170,90,${.9*f})`});
    g.strokeStyle='#5a4028';g.lineWidth=3;g.beginPath();g.moveTo(r.testa[0]+d*H*.01,r.testa[1]+H*.01);g.lineTo(FX-d*H*.05,FY-H*.025);g.stroke();
    if(bl>.7){g.save();g.globalCompositeOperation='lighter';k.glow(FX-d*H*.05,FY-H*.025,H*.02,'255,220,150',.5*(bl-.7)*3);g.restore()}}
  /* il rame che cola: gocce rosse e lucenti in una piccola forma */
  const cu=k.sm(8,13,st);if(cu>0){const mx=FX+H*.16,my=FY+H*.01;g.fillStyle='#2a1a14';g.beginPath();g.ellipse(mx,my,H*.03,H*.01,0,0,k.TAU);g.fill();g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(255,${120+80*cu|0},60,${.9*cu})`;g.beginPath();g.ellipse(mx,my,H*.024*cu,H*.007*cu,0,0,k.TAU);g.fill();k.glow(mx,my,H*.04,'255,140,60',.6*cu);g.restore()}
  /* la malachite verde, in un mucchietto */
  k.seed(5000);for(let i=0;i<9;i++){const x=FX-H*.3+k.rnd()*H*.06,y=FY+H*.03+k.rnd()*H*.02,r=H*(.006+.006*k.rnd());g.fillStyle=`rgb(${30+20*k.rnd()|0},${110+60*k.rnd()|0},${80+30*k.rnd()|0})`;g.beginPath();g.ellipse(x,y,r*1.3,r,0,0,k.TAU);g.fill()}
  g.fillStyle='#08060a';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.9);g.bezierCurveTo(W*.3,H*.88,W*.6,H*.9,W,H*.89);g.lineTo(W,H);g.fill()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='31_mago';window.PORTALE.succ='33_sh2_237';
