/* Portale 56 · Sh2-119 Conchiglia → ottobre 79 d.C.: l'eruzione del Vesuvio vista da Miseno.
   Poi l'atto del Rumore: il ragazzo scorre le pagine troppo in fretta e resta intrappolato tra i fotogrammi. Lux sparisce. */
window.PORTALE={
n:'56',nome:'Sh2-119 Conchiglia',costellazione:'Costellazione del Cigno',distanza:'≈ 1.946 anni luce (stima incerta)',scatto:'14 ottobre 2025',scattoAnno:2025,
clip:{file:'../asset/56/scena.mp4',audio:'../asset/56/ambiente.m4a',x:[.3,.7]},
asset:'../asset/56/',fuoco:[.5,.489],zoom:2,
sottotitolo:'Dalla nebulosa Conchiglia al golfo di Napoli, il giorno in cui il Vesuvio si risveglia.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta Sh2-119: una grande nube di gas rosso nel Cigno, accesa da una sola stella caldissima.'],
anniFa:1946,dataArrivo:'79 d.C.',arrivo:'L’eruzione del Vesuvio',etichettaArrivo:'La luce della Conchiglia parte',
dove:{tipo:'mappa',box:[13.4,40.2,15.2,41.3],punto:[14.08,40.79],etichetta:'qui: Capo Miseno',titolo:'Dove siamo',nota:'Sono le coste di oggi. Di fronte, il Vesuvio; ai suoi piedi Pompei ed Ercolano.',nomi:[['Vesuvio',14.43,40.82,'#3b2a1a'],['Pompei',14.49,40.75,'#3b2a1a'],['golfo di Napoli',14.2,40.66,'#bfe3ff']]},
capScena:'Il Vesuvio',epoca:'79 d.C. · Capo Miseno',
didascalie:['Capo Miseno, sul golfo di Napoli. All’una del pomeriggio una nube enorme si alza dal Vesuvio. Nessuno sa che è un vulcano.','Plinio il Vecchio, comandante della flotta e grande naturalista, salpa con le navi per salvare chi vive sulla costa. Non tornerà.','Suo nipote, Plinio il Giovane, ha diciassette anni. Resta a Miseno e, anni dopo, racconterà tutto in due lettere.'],
incontro:{clip:[{file:'../asset/56/scena2.mp4',audio:'../asset/56/ambiente2.m4a',x:.5},{file:'../asset/56/scena3.mp4',audio:'../asset/56/ambiente3.m4a',x:.5,da:14}],durata:30,momento:9,capitolo:'Tra i fotogrammi',epoca:'ottobre 79 d.C. · e poi?',rintocchi:[],
  didascalie:[[.6,5.4,'Le pagine girano da sole, sempre più in fretta: il ghiaccio, il pozzo, Betlemme. Tutto grigio, nessuno ha più la faccia.']],
  battute:[[5.6,8.6,'ragazzo','Fermati… fermati!'],[14.6,17.4,'ragazzo','Nonna?']],
  citazione:{t0:22,t1:29.4,testo:'Una nube si alzava dal monte. Nessun albero l’avrebbe disegnata meglio di un pino: saliva dritta come un tronco altissimo e poi si allargava in rami.',fonte:'Plinio il Giovane, Lettere, VI, 16 (traduzione libera)'}},
frase:['«Dov’eri?! Cinque giorni!»','«Anche la cenere copre. Ma conserva.»'],pagina:'400',capitolo:'Portale 56',
personaggi:{x:.15,u:.45,forma:.72,rimTop:'rgba(255,190,140,.95)',rimLow:'rgba(255,205,160,.9)'},
suono:{vento:.06,rombo:.35,rumoreScena:['lowpass',140,90,.8,.08,3,3]},
scienza:['Sh2-119 è una grande nube di idrogeno nel Cigno, accesa da una sola stella azzurra, 68 Cygni, molto più calda e massiccia del Sole.','L’eruzione del 79 d.C. seppellì Pompei, Ercolano, Stabia e Oplontis. I manoscritti più antichi di Plinio dicono 24 agosto; alcuni indizi, tra cui un’iscrizione a carboncino trovata a Pompei nel 2018, fanno pensare all’autunno. La discussione è ancora aperta.','Le due lettere di Plinio il Giovane allo storico Tacito sono la prima descrizione scientifica di un’eruzione: ancora oggi le eruzioni con la colonna «a pino» si chiamano «pliniane».'],
verifiche:['Regola delle distanze incerte: le stime pubblicate per Sh2-119 vanno da circa 1.400 a 2.000 anni luce. Con 1.946 anni luce la luce parte nel 79 d.C., l’anno dell’eruzione: nel video è indicato come «stima incerta».','Il mese dell’eruzione è discusso, agosto o autunno (vedi la scheda scienza): il video dice solo l’anno.','L’atto «Tra i fotogrammi» è il racconto del libro (Capodanno, il Rumore), non un fatto storico.'],
daDecidere:[]
};
window.SCENA=(()=>{
const lerp=(a,b,u)=>a+(b-a)*u;
/* il Vesuvio e la colonna «a pino»: g = crescita 0..1 */
function vulcano(k,t,st,cam,gr,dark){const{g,W,H}=k;const VX=W*.62+cam(.08),VY=H*.5;
  g.fillStyle=`rgb(${lerp(110,40,dark)|0},${lerp(100,34,dark)|0},${lerp(120,44,dark)|0})`;g.beginPath();g.moveTo(VX-W*.3,H*.6);g.quadraticCurveTo(VX-W*.12,VY+H*.02,VX-W*.05,VY);g.lineTo(VX+W*.05,VY+H*.005);g.quadraticCurveTo(VX+W*.14,VY+H*.03,VX+W*.32,H*.6);g.fill();
  if(gr<=0)return;const top=VY-H*.4*gr,col=`rgba(${lerp(150,80,dark)|0},${lerp(140,72,dark)|0},${lerp(136,70,dark)|0},.95)`;
  /* il tronco */
  k.seed(560);g.fillStyle=col;for(let i=0;i<26;i++){const u=i/25,y=lerp(VY,top,u),r=H*(.025+.03*u)*(1+.15*Math.sin(st*.8+i)),x=VX+Math.sin(u*3+st*.3)*H*.01;g.beginPath();g.arc(x,y,r,0,k.TAU);g.fill()}
  /* i rami: l'ombrello che si allarga */
  const sp=k.sm(.45,1,gr);for(let i=0;i<34;i++){const a=k.rnd(),side=a<.5?-1:1,d=Math.abs(a-.5)*2,x=VX+side*W*.2*sp*d+(k.rnd()-.5)*H*.03,y=top+H*(.01+.05*d*d)+(k.rnd()-.5)*H*.03,r=H*(.03+.035*k.rnd())*(.5+.5*sp);
    g.fillStyle=i%3?col:`rgba(${lerp(190,90,dark)|0},${lerp(180,84,dark)|0},${lerp(172,80,dark)|0},.9)`;g.beginPath();g.arc(x+Math.sin(st*.4+i)*H*.004,y,r,0,k.TAU);g.fill()}
  g.save();g.globalCompositeOperation='lighter';k.glow(VX,VY-H*.01,H*.06,'255,120,50',.5*gr);g.restore()}
function nave(k,x,y,s,t){const{g}=k;const b=Math.sin(t*1.4+x*.01)*s*.02;g.fillStyle='#1e1812';g.beginPath();g.moveTo(x-s*.5,y-s*.08+b);g.quadraticCurveTo(x,y+s*.06+b,x+s*.55,y-s*.1+b);g.lineTo(x+s*.45,y-s*.16+b);g.lineTo(x-s*.45,y-s*.15+b);g.fill();
  g.strokeStyle='#1e1812';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y-s*.15+b);g.lineTo(x,y-s*.6+b);g.stroke();g.fillStyle='#b89870';g.fillRect(x-s*.2,y-s*.58+b,s*.4,s*.3);
  for(let i=0;i<10;i++){const ox=x-s*.4+i*s*.085,ph=Math.sin(t*3+i*.4);g.beginPath();g.moveTo(ox,y-s*.06+b);g.lineTo(ox-s*.05+ph*s*.02,y+s*.06+b);g.stroke()}}
/* un fotogramma di un portale già visto (cielo, orizzonte, astro), per l'atto del Rumore */
const FR=[['#f2b06a','#3a2a4a',1],['#7aa0d8','#2a3a2a',1],['#0c1440','#1a1820',0],['#ffcf9c','#6a5a40',1],['#2a1a3a','#0a0a14',0],['#c8e0f0','#e8eef6',1],['#4e78b8','#c8b28a',1],['#02051a','#1c1a22',0]];
function fotogramma(k,x,y,w,h,i,gray){const{g}=k;const[c1,c2,sun]=FR[i%FR.length];g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillRect(x,y,w,h);
  g.fillStyle=c2;g.beginPath();g.moveTo(x,y+h*.7);for(let j=0;j<=6;j++)g.lineTo(x+w*j/6,y+h*(.62+.08*Math.sin(i*3+j*1.7)));g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.fill();
  g.fillStyle=sun?'rgba(255,240,200,.9)':'rgba(240,240,255,.8)';g.beginPath();g.arc(x+w*(.3+.4*((i*.37)%1)),y+h*.3,h*.06,0,k.TAU);g.fill();
  if(gray>0){g.globalCompositeOperation='saturation';g.globalAlpha=gray;g.fillStyle='#808080';g.fillRect(x,y,w,h)}g.restore();
  g.strokeStyle='rgba(20,20,24,.9)';g.lineWidth=Math.max(2,h*.04);g.strokeRect(x,y,w,h)}
function notifica(k,x,y,s,a,tp){const{g}=k;g.save();g.globalAlpha*=a;g.fillStyle='rgba(235,235,240,.92)';const w=s*3.4,h=s;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,h*.3):g.rect(x,y,w,h);g.fill();
  g.fillStyle=['#e04a5a','#4a8ae0','#e0a040'][tp%3];g.beginPath();g.arc(x+h*.5,y+h*.5,h*.3,0,k.TAU);g.fill();g.fillStyle='rgba(80,80,90,.6)';g.fillRect(x+h,y+h*.28,w*.55,h*.14);g.fillRect(x+h,y+h*.56,w*.35,h*.12);
  g.fillStyle='#e03040';g.beginPath();g.arc(x+w,y,h*.24,0,k.TAU);g.fill();g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const gr=k.ease(k.sm(0,16,st)),dark=k.sm(10,20,st)*.5;
  k.sky([[0,'#4e78b8'],[.55,'#a8bcd6'],[.85,'#e8dcc4'],[1,'#f2e2c6']],.6);g.save();g.globalAlpha=dark;g.fillStyle='#3a3238';g.fillRect(0,0,W,H*.62);g.restore();
  k.water(.56,.8,'#7aa0c0','#1a3a5a',st,'255,235,200',30,.4*(1-dark));
  vulcano(k,t,st,cam,gr,dark);
  /* le navi della flotta che partono verso il vulcano */
  const q=k.ease(k.sm(6,20,st));for(let i=0;i<3;i++)nave(k,W*(.3+.25*q+.08*i)+cam(.3),H*(.68+.03*i),H*(.16-.025*i),t+i);
  /* la terrazza della villa a Miseno: il giovane Plinio legge, la madre indica il monte */
  g.fillStyle='#8a7a62';g.fillRect(0,H*.84,W,H*.16);g.fillStyle='#a8987a';g.fillRect(0,H*.835,W,H*.012);for(let i=0;i<14;i++){g.fillStyle='#9a8a6c';g.fillRect(W*(.4+i*.045)+cam(.55),H*.78,W*.012,H*.056)}g.fillStyle='#a8987a';g.fillRect(W*.39+cam(.55),H*.775,W*.62,H*.01);
  const r=k.umano(W*.62+cam(.6),H*.97,H*.28,t,{dir:1,seduto:1,china:.3-.5*k.sm(4,6,st),a1:[1.2,.6],a2:[1.4,.5],veste:1,capelli:.8,col:'#2a2026',rim:'rgba(255,220,180,.9)'});
  g.fillStyle='#e8dcc0';g.fillRect(r.mano2[0]-H*.03,r.mano2[1]-H*.01,H*.06,H*.015);
  k.umano(W*.74+cam(.6),H*.96,H*.3,t,{dir:-1,china:-.1,a1:[2.2,.1],a2:[.4,.3],veste:1,capelli:.9,col:'#2a1e24',rim:'rgba(255,220,180,.9)'});
  g.fillStyle='#2a2414';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.4*k.sm(10,18,st);k.motes(t,st,60,'90,84,84',561,.8,1.1);g.restore()},
primoPiano(k,t,st,cam){},
/* l'atto del Rumore */
incontro(k,t,it,cam){const{g,W,H}=k;const M=9;
  const ox=W*.2,u=H*.44;
  if(it<M+1){/* A. la cenere, poi le pagine che scorrono sempre più veloci */
    const ash=k.sm(0,4,it),fast=k.sm(4.5,M,it);
    k.sky([[0,'#2a2428'],[.6,'#4a3e3a'],[1,'#6a4a3a']],.6);vulcano(k,t,20,cam,1,.8);g.fillStyle='#2a2422';g.fillRect(0,H*.6,W,H*.4);
    for(let i=0;i<8;i++){g.fillStyle='#3a3230';g.fillRect(W*(.08+i*.11)+cam(.3),H*(.62-.03*(i%3)),W*.08,H*.06)}
    g.save();g.globalAlpha=ash;k.motes(t*3,it*3,200,'120,110,108',562,2,1.3);g.restore();
    if(fast>0){const sp=lerp(.6,9,fast*fast),off=(it*sp)%1;for(let j=-1;j<5;j++){const x=W*(-.2+(j+off)*.32);fotogramma(k,x,H*.16,W*.3,H*.5,j+Math.floor(it*sp)*3,0)}
      g.save();g.globalAlpha=.6*fast;g.fillStyle='rgba(20,20,24,.9)';g.fillRect(0,H*.1,W,H*.06);g.fillRect(0,H*.66,W,H*.06);g.fillStyle='rgba(220,220,230,.6)';for(let i=0;i<30;i++){const x=((i/30)+off*.32)%1*W;g.fillRect(x,H*.12,W*.012,H*.025);g.fillRect(x,H*.68,W*.012,H*.025)}g.restore()}
    k.orion(ox+cam(1),H*1.03,u,t,{rimTop:'rgba(255,180,130,.85)',rimLow:'rgba(255,200,150,.85)'});k.lux(ox+cam(1)+u*.33,H*1.03-u*.74,u,t,.72);
  }else{/* B–C. intrappolato: tutto si ferma, grigio, notifiche; Lux si spegne */
    const b=k.sm(M+1,M+3,it),fade=1-k.sm(M+2,M+5.5,it);
    g.fillStyle='#4a4a50';g.fillRect(0,0,W,H);
    k.seed(563);for(let i=0;i<14;i++){const fx=k.rnd(),fy=k.rnd(),dr=Math.sin(it*.2+i)*W*.01;fotogramma(k,W*(fx*1.1-.1)+dr,H*(fy*.9-.05),W*.2,H*.22,i,.9*b)}
    /* la nebbia grigia */
    g.save();for(let i=0;i<6;i++){const gr=g.createRadialGradient(W*(.2+.15*i)+Math.sin(it*.3+i)*W*.05,H*(.4+.1*Math.sin(i)),0,W*(.2+.15*i),H*.5,W*.4);gr.addColorStop(0,`rgba(150,150,156,${.35*b})`);gr.addColorStop(1,'rgba(150,150,156,0)');g.fillStyle=gr;g.fillRect(0,0,W,H)}g.restore();
    /* le notifiche che spuntano */
    const n=Math.floor(k.cl((it-M-1)*2.2,0,40));k.seed(564);for(let i=0;i<n;i++){const x=W*(.25+.68*k.rnd()),y=H*(.05+.78*k.rnd()),born=M+1+i/2.2,a=k.sm(born,born+.3,it)*(1-k.sm(born+4,born+5,it)*.6);notifica(k,x,y,H*(.04+.02*k.rnd()),a,i)}
    /* glitch */
    const gl=k.sm(M+.8,M+2,it)*(1-k.sm(20,24,it)*.7);if(gl>0){const fr=Math.floor(it*12);k.seed(fr*7+5);for(let i=0;i<Math.floor(3+8*gl);i++){g.save();g.globalAlpha*=.25*gl;g.fillStyle=k.rnd()<.5?'rgba(0,255,240,.5)':'rgba(255,40,140,.5)';g.fillRect((k.rnd()-.5)*W*.06,k.rnd()*H,W,H*(.004+.015*k.rnd()));g.restore()}}
    /* il ragazzo, piccolo, solo; Lux si spegne */
    const sh=lerp(1,.8,k.sm(M+1,M+8,it));k.orion(ox,H*1.03,u*sh,t,{rimTop:'rgba(200,200,210,.6)',rimLow:'rgba(200,200,210,.5)'});
    if(fade>0){g.save();g.globalAlpha*=fade;k.lux(ox+u*sh*.33,H*1.03-u*sh*.74,u*sh,t,.72*fade+.1);g.restore();
      if(fade<.9){g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=fade;k.motes(t,it,30,'255,220,150',565,1.5,.8);g.restore()}}
    g.save();g.globalAlpha=.5;g.fillStyle='rgba(30,30,36,.5)';g.fillRect(0,0,W,H*.06);g.restore()}
}
}})();
window.PORTALE.prec='55_cuffie';window.PORTALE.succ='57_stella_fiammeggiante';
