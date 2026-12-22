/* Portale 26 · IC 417 (Sh2-234) Ragno → Neolitico (≈ 8.000 a.C.): le prime mura e la torre di Gerico, al tramonto del solstizio */
window.PORTALE={
n:'26',nome:'IC 417 Ragno',costellazione:'Costellazione dell’Auriga',distanza:'≈ 10.000 anni luce (stima incerta)',scatto:'30 novembre 2024',scattoAnno:2024,
clip:{file:'../asset/26/scena.mp4',audio:'../asset/26/ambiente.m4a',x:[.35,.5]},
asset:'../asset/26/',fuoco:[.555,.515],zoom:2.2,
sottotitolo:'Dalla nebulosa del Ragno a Gerico, dove si alza una delle prime torri di pietra, al tramonto del giorno più lungo.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la nebulosa del Ragno: gas acceso da un gruppo di stelle giovani.'],
anniFa:10000,arrivo:'Neolitico: la luce del Ragno parte',etichettaArrivo:'La luce del Ragno parte',
dove:{tipo:'mappa',box:[32.2,29.2,38.2,34.2],punto:[35.44,31.87],etichetta:'qui: Gerico',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Mediterraneo',33.4,32.8,'#bfe3ff'],['Giordano',36.2,32.4,'#3b2a1a']]},
capScena:'Neolitico',epoca:'circa 8.000 a.C. · Gerico',
didascalie:['Vicino a una sorgente, nella valle del Giordano, c’è un villaggio di case rotonde. Intorno, qualcuno costruisce un muro di pietra.','Dentro il muro si alza una torre alta più di otto metri, con una scala interna: è una delle più antiche costruzioni in pietra del mondo.','Al tramonto del giorno più lungo dell’anno, l’ombra della montagna arriva proprio sulla torre. Forse non è un caso.'],
frase:['«Lux? Perché stanno zitti?»','«Aspettano l’ombra. Sapevano già che il cielo ha un calendario.»'],pagina:'220',capitolo:'Capitolo VIII',
personaggi:{x:.18,u:.47,forma:.58,rimTop:'rgba(255,190,130,.95)',rimLow:'rgba(255,215,160,.9)'},
suono:{scena:[65.41,98,130.8,164.8,196],vento:.06,rombo:0,rumoreScena:['bandpass',2600,2400,3,.015,3,3]},
scienza:['La torre di Gerico (Tell es-Sultan) è del Neolitico preceramico: circa 8.000 a.C. È alta circa 8,5 metri e ha una scala interna di 22 gradini.','Gerico nasce vicino alla sorgente di Ein es-Sultan, che ancora oggi dà acqua.','Nel 2011 due archeologi (Ran Barkai e Roy Liran) hanno notato che al tramonto del solstizio d’estate l’ombra del monte Quruntul cade proprio sulla torre: forse la torre fu costruita anche per questo.'],
verifiche:['Regola dell’8 dicembre 2026 per le distanze incerte: si usa il valore, dentro le stime pubblicate, che porta all’evento; nel video è indicato come «stima incerta». La forbice va ricontrollata sulle fonti prima della stampa.','La distanza di IC 417 (Sh2-234) è incerta, circa 7.000–10.000 anni luce: il piano editoriale usa 10.000.','A cosa servisse la torre è discusso (difesa, piene, rito, segnale): il video dice «forse», come l’ipotesi del solstizio.','La scena mette insieme in un solo tramonto il cantiere del muro e la torre già finita.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const mt=x=>.42+.2*Math.pow(x,1.4)-.02*Math.sin(x*14);/* il monte Quruntul, a ovest (sinistra) */
const east=x=>.6-.02*Math.sin(x*6+1);
function torre(k,x,y,s,t,lite){const{g}=k;const w=s*.5;g.fillStyle='#5a4130';g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w*.46,y-s);g.quadraticCurveTo(x,y-s*1.05,x+w*.46,y-s);g.lineTo(x+w/2,y);g.closePath();g.fill();
  g.save();g.clip();k.seed(8000);for(let r=0;r<16;r++)for(let c=0;c<7;c++){const bx=x-w/2+(c+(r%2)*.5)*w/6.5,by=y-s+r*s/16;g.fillStyle=`rgba(${120+30*k.rnd()|0},${90+20*k.rnd()|0},${60+15*k.rnd()|0},.6)`;g.beginPath();g.ellipse(bx,by,w/15,s/40,0,0,k.TAU);g.fill()}
  const lg=g.createLinearGradient(x-w/2,0,x+w/2,0);lg.addColorStop(0,lite);lg.addColorStop(.5,'rgba(0,0,0,0)');lg.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=lg;g.fillRect(x-w,y-s*1.1,w*2,s*1.1);g.restore();
  g.fillStyle='#1d140e';g.fillRect(x-w*.09,y-s*.22,w*.18,s*.22)}
function mura(k,x0,x1,y,h,col){const{g}=k;g.fillStyle=col;g.beginPath();g.moveTo(x0,y);for(let x=x0;x<=x1;x+=6)g.lineTo(x,y-h*(1+.06*Math.sin(x*.3)));g.lineTo(x1,y);g.fill()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const dusk=k.sm(4,18,st);
  k.sky([[0,'#304a7a'],[.45,'#c08a7a'],[.75,'#ffa860'],[1,'#ffd08a']],.6);g.save();g.globalAlpha=dusk*.7;k.sky([[0,'#0c1236'],[.6,'#3a3060'],[1,'#a0607a']],.6);g.restore();
  g.save();g.globalAlpha=k.sm(12,19,st);k.stars(t,160,.4,cam(.05),260,1);g.restore();
  const sx=W*.2+cam(.1),sy=H*(.36+.12*k.sm(0,10,st));k.sun(sx,sy,H*.04,'255,236,190','255,140,70',1-k.sm(8,12,st));
  k.ridge(east,'#8a6a68',cam(.18));
  /* la piana e l'oasi */
  k.ridge(x=>.66,'#a2774e',cam(.3));
  g.fillStyle='rgba(120,170,190,.8)';g.beginPath();g.ellipse(W*.78+cam(.4),H*.72,W*.06,H*.012,0,0,k.TAU);g.fill();
  for(const[x,h,s]of[[.72,.16,.2],[.76,.13,.6],[.84,.18,.3],[.9,.14,.8],[.95,.17,.1]])k.palm(W*x+cam(.4),H*.7,H*h,s,t,'#3d2c22',.12);
  for(const[x,s]of[[.3,.06],[.36,.07],[.66,.06]]){const cx=W*x+cam(.45);g.fillStyle='#7a5638';g.beginPath();g.ellipse(cx,H*.74,s*H*.7,s*H*.45,0,Math.PI,0);g.fill()}
  /* l'ombra del monte avanza sulla piana fino alla torre */
  const TX=W*.53+cam(.45),TY=H*.76,sh=k.ease(k.sm(5,15,st));
  mura(k,W*.26+cam(.45),W*.7+cam(.45),H*.77,H*.05,'#6e4e34');torre(k,TX,TY,H*.26,t,`rgba(255,180,110,${.6*(1-sh)})`);
  if(sh>0){g.save();const tip=k.lerp(W*.3,TX+H*.05,sh);const sg=g.createLinearGradient(W*.3,0,tip,0);sg.addColorStop(0,'rgba(28,20,48,.6)');sg.addColorStop(.85,'rgba(28,20,48,.5)');sg.addColorStop(1,'rgba(28,20,48,0)');g.fillStyle=sg;g.beginPath();g.moveTo(W*.3,H*.66);g.lineTo(tip,H*.7);g.lineTo(tip,H*.775);g.lineTo(W*.3,H*.84);g.closePath();g.fill();
    if(sh>.9){g.globalAlpha=(sh-.9)*10*.45;g.fillStyle='#1c1430';g.fillRect(TX-H*.065,TY-H*.26,H*.13,H*.26)}g.restore()}
  /* il monte, a sinistra, davanti al sole che tramonta */
  const mx=cam(.25);g.fillStyle='#3a2a2c';g.beginPath();g.moveTo(mx-W*.02,H*.69);g.lineTo(mx-W*.02,H*.42);g.bezierCurveTo(mx+W*.03,H*.38,mx+W*.07,H*.31,mx+W*.11,H*.3);g.bezierCurveTo(mx+W*.15,H*.31,mx+W*.17,H*.4,mx+W*.22,H*.5);g.bezierCurveTo(mx+W*.27,H*.6,mx+W*.31,H*.645,mx+W*.36,H*.665);g.lineTo(mx-W*.02,H*.69);g.closePath();g.fill();
  g.strokeStyle='rgba(255,170,110,.35)';g.lineWidth=2;g.beginPath();g.moveTo(mx+W*.11,H*.3);g.bezierCurveTo(mx+W*.15,H*.31,mx+W*.17,H*.4,mx+W*.22,H*.5);g.stroke();
  /* chi costruisce il muro, e uno sulla torre che guarda */
  const lift=Math.max(0,Math.sin(st*1.6));k.umano(W*.36+cam(.5),H*.8,H*.14,t,{dir:1,china:.3-.2*lift,a1:[1.2+.8*lift,.3],a2:[1+.8*lift,.4],veste:.6,col:'#24170f',rim:'rgba(255,200,140,.85)'});
  k.umano(W*.43+cam(.5),H*.8,H*.13,t,{dir:-1,passo:st*3.5,cammina:.8,a1:[1.4,1.6],a2:[1.3,1.7],veste:.5,col:'#24170f',rim:'rgba(255,200,140,.85)'});
  g.fillStyle='#6e5438';g.beginPath();g.ellipse(W*.41+cam(.5)-Math.sin(st*3.5)*0,H*.8-H*.13*.86,H*.012,H*.009,0,0,k.TAU);g.fill();
  k.umano(TX,TY-H*.26*1.02,H*.075,t,{dir:-1,a1:[.1,.1],a2:[2.4*k.sm(14,16,st),0],veste:.7,col:'#24170f',rim:'rgba(255,200,140,.85)'});
  g.fillStyle='#1c130d';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.25,H*.86,W*.5,H*.87,W*.68,H*.9);g.bezierCurveTo(W*.82,H*.92,W*.93,H*.89,W,H*.88);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,50,'255,210,160',263,.6,1);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.09,t,'#0e0907',40,3);k.grass(W*.75,W,H*1.0,H*.08,t,'#0e0907',35,5)}
}})();
window.PORTALE.prec='25_chela_aragosta';window.PORTALE.succ='27_pacman';
