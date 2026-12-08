/* Portale 72 · Saturno → la luce è partita 74 minuti fa; la storia: Padova, luglio 1610, Galileo vede Saturno «triplo».
   Video «spettacolare» (Galileo, STILE.md § 8 bis): le «orecchie» di Saturno che diventano l'anello, poi la divisione di Cassini. */
window.PORTALE={
n:'72',nome:'Saturno',costellazione:'Costellazione del Capricorno',distanza:'≈ 74 minuti luce',scatto:'settembre 2022',scattoAnno:2022,
asset:'../asset/72/',fuoco:[.54,.547],zoom:3.2,spegni:false,
sottotitolo:'Il pianeta con l’anello. Il primo a vederlo, Galileo, non capì che cosa fosse.',
stelle:['Saturno con il suo anello, fotografato con il telescopio: un disco giallo e un anello sottile intorno.','Quattrocento anni fa, con un cannocchiale piccolo, l’anello sembrava un’altra cosa.'],
anniFa:74/525960,luce:{n:74,unita:'minuti',testo:'74 minuti',nota:'prima dello scatto',ponte:'Ma la sua storia comincia prima'},dataArrivo:'luglio 1610',arrivo:'Galileo vede Saturno «triplo»',etichettaArrivo:'La luce di Saturno parte',
dove:{tipo:'mappa',box:[10.6,44.7,13.2,46.0],punto:[11.873,45.4],etichetta:'qui: Padova, la casa di Galileo',titolo:'Dove siamo',nota:'Padova fa parte della Repubblica di Venezia.',nomi:[['Venezia',12.34,45.44,'#3b2a1a'],['Adriatico',12.75,45.05,'#bfe3ff'],['Colli Euganei',11.68,45.3,'#3b2a1a']]},
capScena:'Le orecchie di Saturno',epoca:'luglio 1610 · Padova',
didascalie:['Luglio 1610, Padova. Galileo punta il cannocchiale su Saturno e vede una cosa strana: tre stelle attaccate, una grande e due piccole ai lati.','Per non farsi rubare la scoperta la scrive in un anagramma, una frase con le lettere mescolate. Poi la svela: «Ho osservato il pianeta più alto triplo».','Nel 1659 Huygens capisce che è un anello. Nel 1675 l’italiano Cassini, a Parigi, vede che l’anello ha una riga scura: la «divisione di Cassini».'],
incontro:{durata:28,momento:10,capitolo:'Il pianeta triplo',epoca:'Padova · estate 1610 · Galileo Galilei, 46 anni',
  didascalie:[[2.2,8.6,'Nel cannocchiale di Galileo l’anello appare come due «orecchie». Con un telescopio più grande diventa quello che è: un anello sottile, fatto di ghiaccio e polvere.']],
  battute:[[11.4,15,'personaggio','Saturno non è solo. Ha due servitori che non lo lasciano mai.'],[15.3,18.8,'ragazzo','Non sono servitori. È un anello: lo vedrete tra cinquant’anni.'],[19.1,22.4,'personaggio','Un anello? Allora devo costruire un occhio più grande.']],
  citazione:{t0:22.8,t1:27.6,testo:'La stella di Saturno non è una sola, ma un composto di 3, le quali quasi si toccano.',fonte:'Galileo Galilei, lettera a Belisario Vinta, 30 luglio 1610'}},
frase:['«Anche Galileo poteva sbagliare?»','«Non sbagliava: scriveva quello che vedeva. Capire è venuto dopo, con occhi più grandi.»'],pagina:'…',capitolo:'Portale 72',
personaggi:{x:.15,u:.45,forma:.82,rimTop:'rgba(255,215,160,.9)',rimLow:'rgba(255,200,140,.85)'},
suono:{vento:.02,rombo:0,rumoreScena:['bandpass',2600,2400,5,.012,3,3]},
scienza:['Saturno è a circa 1,3 miliardi di km: la sua luce arriva in poco più di un’ora. I suoi anelli sono larghi 270.000 km ma spessi spesso meno di un chilometro.','L’anagramma di Galileo era SMAISMRMILMEPOETALEUMIBUNENUGTTAUIRAS: «Altissimum planetam tergeminum observavi», ho osservato il pianeta più alto triplo.','Nel 1612 le «orecchie» sparirono: la Terra vedeva gli anelli di taglio. Christiaan Huygens spiegò l’anello nel 1659; Giovanni Domenico Cassini, ligure, trovò la divisione nel 1675.'],
verifiche:['Nel settembre 2022 Saturno era a circa 8,9 unità astronomiche: la luce impiega circa 74 minuti (il piano diceva ≈ 1,2 ore).','La lettera a Belisario Vinta è del 30 luglio 1610: da controllare la grafia esatta sull’Edizione Nazionale.','Il dialogo è inventato (è il racconto del libro).'],
daDecidere:['Il dialogo e la battuta finale sono proposte: vanno presi dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const P=window.PORTALE,FOTO=new Image();FOTO.src=P.asset+'foto.jpg';const lerp2=(a,b,u)=>a+(b-a)*u;
function galileo(k,x,y,s,t,look,lx,ly){const{g}=k;const COL='#16121a';
  const body=new Path2D();[[.0,-.7],[-.09,-.62],[-.1,-.3],[-.14,0],[.12,0],[.09,-.32],[.09,-.62]].forEach(([a,b],i)=>i?body.lineTo(x+a*s,y+b*s):body.moveTo(x+a*s,y+b*s));body.closePath();g.fillStyle=COL;g.fill(body);
  g.save();g.clip(body);const gr=g.createRadialGradient(lx,ly,0,lx,ly,s*.9);gr.addColorStop(0,'rgba(255,200,120,.16)');gr.addColorStop(1,'rgba(255,170,90,0)');g.fillStyle=gr;g.fillRect(x-s,y-s,s*2,s*1.1);g.restore();
  g.strokeStyle='rgba(170,195,255,.35)';g.lineWidth=2;g.beginPath();g.moveTo(x+.09*s,y-.62*s);g.lineTo(x+.09*s,y-.32*s);g.lineTo(x+.12*s,y);g.stroke();
  g.lineCap='round';g.strokeStyle=COL;g.lineWidth=s*.05;g.beginPath();g.moveTo(x+.04*s,y-.6*s);g.quadraticCurveTo(x+.14*s,y-.5*s,x+.2*s,lerp2(y-.62*s,y-.45*s,look));g.stroke();
  g.fillStyle='rgba(240,228,205,.9)';g.fillRect(x-.06*s,y-.7*s,.13*s,.025*s);
  g.save();g.translate(x+.01*s,y-.72*s);g.scale(lerp2(1,-1,k.sm(.3,.7,look)),1);
  g.fillStyle=COL;g.beginPath();g.ellipse(0,-.08*s,.065*s,.08*s,0,0,k.TAU);g.fill();g.beginPath();g.moveTo(.05*s,-.1*s);g.lineTo(.085*s,-.07*s);g.lineTo(.06*s,-.06*s);g.fill();
  g.beginPath();g.moveTo(-.02*s,-.04*s);g.quadraticCurveTo(.03*s,.06*s,.07*s,-.03*s);g.fill();
  g.fillStyle='rgba(255,196,130,.6)';g.beginPath();g.ellipse(.045*s,-.08*s,.018*s,.03*s,0,0,k.TAU);g.fill();
  g.fillStyle='rgba(255,220,170,.95)';g.beginPath();g.arc(.04*s,-.095*s,Math.max(1.1,.006*s),0,k.TAU);g.fill();g.restore()}
function cannocchiale(k,x,y,s,ang){const{g}=k;g.strokeStyle='#100c10';g.lineWidth=s*.012;g.beginPath();g.moveTo(x,y);g.lineTo(x-s*.08,y+s*.42);g.moveTo(x,y);g.lineTo(x+s*.08,y+s*.42);g.moveTo(x,y);g.lineTo(x,y+s*.42);g.stroke();
  g.save();g.translate(x,y);g.rotate(ang);g.fillStyle='#5a3a22';g.fillRect(-s*.16,-s*.022,s*.5,s*.044);g.fillStyle='#3a2414';g.fillRect(-s*.2,-s*.016,s*.06,s*.032);g.fillStyle='#c8a060';for(const q of[-.05,.12,.28])g.fillRect(s*q,-s*.024,s*.012,s*.048);g.restore()}
/* Saturno disegnato: f = 0 «triplo» (le orecchie di Galileo), 1 = l'anello vero; cas = la divisione di Cassini */
function saturno(k,x,y,r,f,cas){const{g}=k;
  if(f<1){g.save();g.globalAlpha*=1-f;g.fillStyle='#f4e6c4';g.beginPath();g.arc(x,y,r*.5,0,k.TAU);g.fill();for(const o of[-1,1]){g.beginPath();g.arc(x+o*r*.92,y,r*.26,0,k.TAU);g.fill()}k.glow(x,y,r*1.6,'255,230,190',.25);g.restore()}
  if(f>0){g.save();g.globalAlpha*=f;g.save();g.translate(x,y);g.rotate(-.18);g.strokeStyle='#e8d6ae';g.lineWidth=r*.16;g.beginPath();g.ellipse(0,0,r*1.25,r*.36,0,Math.PI,k.TAU);g.stroke();
    g.fillStyle='#f0dcb0';g.beginPath();g.arc(0,0,r*.55,0,k.TAU);g.fill();g.fillStyle='rgba(180,140,90,.35)';g.fillRect(-r*.55,-r*.08,r*1.1,r*.06);g.fillRect(-r*.5,r*.14,r*1,r*.05);
    g.beginPath();g.ellipse(0,0,r*1.25,r*.36,0,0,Math.PI);g.stroke();if(cas>0){g.strokeStyle=`rgba(10,8,20,${cas})`;g.lineWidth=r*.03;g.beginPath();g.ellipse(0,0,r*1.27,r*.37,0,0,k.TAU);g.stroke()}g.restore();k.glow(x,y,r*2,'255,230,190',.2);g.restore()}}
function lente(k,t,it,x,y,r,f,ph){const{g}=k;g.save();g.fillStyle='rgba(2,4,14,.95)';g.beginPath();g.arc(x,y,r,0,k.TAU);g.fill();g.save();g.clip();
  saturno(k,x,y,r*.38,f,0);if(ph>0&&FOTO.complete&&FOTO.naturalWidth){const iw=FOTO.naturalWidth,ih=FOTO.naturalHeight,sw=iw*.14;g.globalAlpha=ph;g.drawImage(FOTO,P.fuoco[0]*iw-sw/2,P.fuoco[1]*ih-sw/2,sw,sw,x-r,y-r,r*2,r*2)}g.restore();
  g.strokeStyle='rgba(255,210,122,.85)';g.lineWidth=2.5;g.beginPath();g.arc(x,y,r,0,k.TAU);g.stroke();g.strokeStyle='rgba(255,210,122,.25)';g.lineWidth=8;g.stroke();g.restore()}
const ANA='SMAISMRMILMEPOETALEUMIBUNENUGTTAUIRAS',SOL='ALTISSIMUM PLANETAM TERGEMINUM OBSERVAVI';
function anagramma(k,x,y,st,a){const{g,H}=k;if(a<=0)return;const m=k.ease(k.sm(10.6,12.6,st));const fs=H*.021;g.save();g.globalAlpha*=a;g.fillStyle='rgba(232,220,192,.92)';g.fillRect(x-H*.42,y-H*.04,H*.84,H*.08);g.restore();
  k.text(ANA,x,y+H*.008+Math.sin(st*3)*H*.002*(1-m),`600 ${fs}px Georgia,serif`,'#3a2414',a*(1-m),'center',false);k.text(SOL,x,y+H*.008,`600 ${fs}px Georgia,serif`,'#3a2414',a*m,'center',false)}
function notte(k,t,cx){k.sky([[0,'#04071c'],[.55,'#101a3c'],[.85,'#24304e'],[1,'#3a3a50']],.8);k.stars(t,300,.7,cx,720,1);k.milkyWay(cx,721,.07)}
return{
disegna(k,t,st,cam){const{g,W,H}=k;notte(k,t,cam(.05));
  const SX=W*.6+cam(.07),SY=H*.17;g.fillStyle='#fff0d0';g.beginPath();g.arc(SX,SY,H*.004,0,k.TAU);g.fill();k.glow(SX,SY,H*.02,'255,230,180',.5);
  const lz=k.sm(1.5,3,st)*(1-k.sm(15.5,16.5,st));if(lz>0){g.save();g.globalAlpha=lz;lente(k,t,st,W*.78,H*.3,H*.12,k.sm(14,15.5,st),0);g.restore();if(st>14.4){g.save();g.globalAlpha=lz*k.sm(15,15.8,st);saturno(k,W*.78,H*.3,H*.12*.38,1,1);g.restore()}}
  k.ridge(x=>.66-.04*Math.sin(x*2+.4)-.015*Math.sin(x*7),'#12141e',cam(.1),4);
  /* l'orto della casa in Borgo dei Vignali, la casa, la pergola */
  const HX=W*.18+cam(.25);g.fillStyle='#14121a';g.fillRect(HX,H*.48,W*.26,H*.22);g.beginPath();g.moveTo(HX-W*.01,H*.48);g.lineTo(HX+W*.13,H*.42);g.lineTo(HX+W*.27,H*.48);g.fill();for(let i=0;i<4;i++){g.fillStyle=i==1?'rgba(255,200,120,.8)':'rgba(255,200,120,.2)';g.fillRect(HX+W*(.03+i*.06),H*.55,W*.018,H*.04)}
  g.fillStyle='#0e100c';g.fillRect(0,H*.7,W,H*.3);for(let i=0;i<8;i++){const x=W*(.5+i*.06)+cam(.35);g.strokeStyle='#161a10';g.lineWidth=2;g.beginPath();g.moveTo(x,H*.72);g.lineTo(x,H*.6);g.stroke()}g.fillStyle='rgba(30,40,20,.9)';g.fillRect(W*.48+cam(.35),H*.58,W*.5,H*.025);
  const GX=W*.6+cam(.45),GY=H*.95,LX=GX-H*.13,LY=GY-H*.13;cannocchiale(k,GX+H*.1,GY-H*.42,H*.5,-.72);g.save();g.globalCompositeOperation='lighter';k.glow(LX,LY,H*.15*(.9+.1*Math.sin(t*11)),'255,180,90',.35);g.restore();g.fillStyle='#e8a050';g.fillRect(LX-H*.01,LY-H*.02,H*.02,H*.04);
  galileo(k,GX,GY,H*.5,t,0,LX,LY);
  anagramma(k,W*.46+cam(.4),H*.87,st,k.sm(7.6,8.6,st)*(1-k.sm(14.2,15,st)));
  g.fillStyle='#06070a';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.25;k.motes(t,st,40,'255,230,170',722,.25,.7);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.05,t,'#05070a',40,3)},
incontro(k,t,it,cam){const{g,W,H}=k;const M=10,slow=it<M?t:it<M+5?t-(it-M)*.8:t-4;const Z=1+.06*k.ease(k.cl(it/26,0,1));g.save();g.translate(W*.55,H*.55);g.scale(Z,Z);g.translate(-W*.55,-H*.55);
  notte(k,slow,cam(.05));
  /* la lente grande: le orecchie diventano l'anello, poi la foto vera */
  const LXc=W*.67+cam(.1),LYc=H*.37,R=H*.2,a=k.sm(.6,1.8,it)*(1-k.sm(9.4,10.4,it));if(a>0){g.save();g.globalAlpha=a;lente(k,t,it,LXc,LYc,R*(.7+.3*k.ease(k.sm(.6,2,it))),k.ease(k.sm(3,6,it)),k.sm(6.6,8,it));g.restore()}
  const s2=k.sm(9.6,10.6,it);if(s2>0){g.fillStyle=`rgba(255,240,208,${s2})`;g.beginPath();g.arc(LXc,H*.2,H*.004,0,k.TAU);g.fill();k.glow(LXc,H*.2,H*.025,'255,230,180',.5*s2)}
  k.ridge(x=>.7-.04*Math.sin(x*2+.4),'#10121c',cam(.1),4);g.fillStyle='#0e0f12';g.fillRect(0,H*.78,W,H*.22);
  const look=k.ease(k.sm(M-.8,M+1.2,it)),GX=W*.72+cam(.6),GY=H*.98,LX=GX-H*.14,LY=GY-H*.14;cannocchiale(k,GX+H*.12,GY-H*.5,H*.62,-.72);g.save();g.globalCompositeOperation='lighter';k.glow(LX,LY,H*.2*(.9+.1*Math.sin(t*11)),'255,180,90',.4);g.restore();g.fillStyle='#e8a050';g.fillRect(LX-H*.012,LY-H*.02,H*.024,H*.05);
  galileo(k,GX,GY,H*.62,t,look,LX,LY);
  const ox=W*.2+cam(1),u=H*.42,lxp=ox+u*.33,lyp=H*1.03-u*.74;k.orion(ox,H*1.03,u,t,{rimTop:'rgba(255,215,160,.85)',rimLow:'rgba(255,200,130,.85)'});k.lux(lxp,lyp,u,t,k.lerp(.82,1,k.sm(M,M+3,it)));
  const b=k.sm(M,M+1.5,it)*(1-k.sm(M+5,M+8,it));if(b>0){const tx=GX,ty=GY-H*.48;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<50;i++){const u2=((i/50)+it*.25)%1,cx=lerp2(lxp,tx,u2),cy=lerp2(lyp,ty,u2)-Math.sin(u2*Math.PI)*H*.1;g.globalAlpha=b*(1-Math.abs(u2-.5)*1.2);k.glow(cx,cy,H*.02,'255,215,130',.6)}g.restore()}
  g.save();g.globalAlpha*=.7;k.motes(slow,it,30,'255,220,160',723,.25,.8);g.restore();g.restore()}
}})();
window.PORTALE.prec='71_urano';window.PORTALE.succ='73_giove';
