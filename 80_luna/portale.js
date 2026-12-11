/* Portale 80 · Luna → la luce è partita 1,2 secondi fa. Il finale: dalla Luna si vede la Terra di 1,2 secondi fa,
   un tetto della città, un telescopio e un papà all'oculare che cerca il figlio. Il viaggio è durato poco più di un respiro. */
window.PORTALE={
n:'80',nome:'Luna',costellazione:'La nostra Luna',distanza:'≈ 1,2 secondi luce',scatto:'25 febbraio 2026',scattoAnno:2026,
asset:'../asset/80/',fuoco:[.48,.40],zoom:2.6,spegni:false,
sottotitolo:'L’ultimo portale: la luce più vicina di tutto il libro. Da qui si torna a casa.',
stelle:['La Luna crescente: i colori sono veri ma esaltati e raccontano le rocce. Il blu è il titanio del Mare della Tranquillità, dove nel 1969 scesero i primi uomini.','Lungo il confine tra luce e ombra i crateri si vedono meglio: le loro ombre sono lunghissime.'],
anniFa:1.2/31557600,luce:{n:1.2,unita:'secondi',testo:'1,2 secondi',nota:'prima dello scatto',ponte:'E la storia, adesso, sei tu'},dataArrivo:'adesso',arrivo:'Si torna a casa',etichettaArrivo:'La luce della Luna parte',
dove:{tipo:'globo',lon0:12,lat0:30,punto:[12.5,42.5],etichetta:'qui: casa',titolo:'Dove siamo',nota:'Una città qualunque, piena di luci, rumori e schermi.'},
capScena:'La Terra vista dalla Luna',epoca:'adesso · dalla Luna',
didascalie:['La luce della Luna arriva in 1,2 secondi: è la luce più vicina di tutto il libro.','Da quassù la Terra è un globo azzurro. La luce che parte da lì ci mette lo stesso tempo ad arrivare: 1,2 secondi.','Laggiù c’è una città, un tetto, un telescopio. Il viaggio è durato poco più di un respiro.'],
incontro:{durata:34,momento:14,capitolo:'Il ritorno',epoca:'adesso · un tetto della città, all’alba',
  didascalie:[[1.4,6.6,'Laggiù, su un tetto della città, c’è un telescopio puntato sulla Luna.'],[7,12.6,'All’oculare c’è un papà. Sta cercando qualcosa nel cielo. Sta cercando te.']],
  battute:[[15.6,19.6,'lux','Io sono la prima luce. Sono in ogni foto di tuo padre, come sfondo.'],[19.9,23.2,'ragazzo','Papà… mi fai vedere come si fa?'],[23.5,27,'lux','Adesso sai leggere la luce.']],
  citazione:{t0:27.6,t1:33.4,testo:'Questo portale lo scrivi tu.',fonte:'L’ultima pagina del libro, lasciata bianca'}},
frase:['«Quanto è durato il viaggio?»','«Un respiro. E tutta la storia del mondo.»'],pagina:'…',capitolo:'Portale 80',
personaggi:{x:.15,u:.45,forma:.9,rimTop:'rgba(200,215,255,.9)',rimLow:'rgba(255,215,170,.85)'},
suono:{vento:0,rombo:0,rumoreScena:['bandpass',400,300,1,.008,3,3]},
scienza:['La Luna è in media a 384.400 km: la luce impiega circa 1,3 secondi ad arrivare; la sera dello scatto era più vicina, a 364.000 km, e ne bastavano 1,2. Gli astronauti dell’Apollo, parlando con la Terra, sentivano le risposte con quasi 3 secondi di ritardo.','Dalla Luna la Terra resta quasi ferma nel cielo e mostra le fasi, come la Luna vista da noi.','Sulla Luna ci sono specchi lasciati dalle missioni Apollo: puntandoci un laser e misurando quanto torna indietro la luce, si misura la distanza con una precisione di pochi millimetri.'],
verifiche:['La sera del 25 febbraio 2026 la Luna era crescente, illuminata per circa due terzi (come nella foto), a circa 364.000 km: 1,2 secondi luce (calcolato con astropy). In media è a 384.400 km, 1,3 secondi.','Il tetto, la città e il papà sono il racconto del libro: la città non è precisata (decisione dell’8 dicembre 2026).'],
daDecidere:['Le battute di Lux vengono dallo storyboard («Io sono la prima luce…», «Questo portale lo scrivi tu»): vanno prese dal testo definitivo del libro.','La voce di Lux nel finale: nello storyboard è la voce della nonna. Il video per ora non lo dice.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const lerp2=(a,b,u)=>a+(b-a)*u;
function terra(k,x,y,r,t,ph){const{g}=k;const gr=g.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);gr.addColorStop(0,'#5aa0ff');gr.addColorStop(.7,'#1e5aa8');gr.addColorStop(1,'#0c2a5a');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,k.TAU);g.fill();
  g.save();g.beginPath();g.arc(x,y,r,0,k.TAU);g.clip();g.fillStyle='rgba(120,160,90,.75)';for(const[a,b,rx,ry]of[[-.3,-.2,.35,.25],[.25,.1,.25,.35],[-.1,.45,.2,.12]]){g.beginPath();g.ellipse(x+a*r+Math.sin(t*.02)*r*.05,y+b*r,rx*r,ry*r,.4,0,k.TAU);g.fill()}
  g.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<7;i++){g.beginPath();g.ellipse(x+Math.cos(i*2.1+t*.03)*r*.6,y+Math.sin(i*1.7)*r*.7,r*.3,r*.05,i,0,k.TAU);g.fill()}
  /* la parte in ombra */const sg=g.createLinearGradient(x-r,y,x+r,y);sg.addColorStop(0,'rgba(0,0,8,0)');sg.addColorStop(ph,'rgba(0,0,8,0)');sg.addColorStop(Math.min(1,ph+.15),'rgba(0,0,8,.85)');g.fillStyle=sg;g.fillRect(x-r,y-r,r*2,r*2);
  /* le luci delle città sul lato in ombra */g.fillStyle='rgba(255,200,120,.8)';k.seed(800);for(let i=0;i<40;i++){const a=k.rnd()*k.TAU,q=Math.sqrt(k.rnd())*r*.9,px=x+Math.cos(a)*q,py=y+Math.sin(a)*q;if(px>x+r*(ph*2-1)+r*.25)g.fillRect(px,py,1.5,1.5)}g.restore();
  k.glow(x,y,r*1.4,'120,180,255',.25)}
function citta(k,cam,t,dawn){const{g,W,H}=k;k.seed(801);for(let i=0;i<18;i++){const x=W*(i*.06-.02)+cam(.15),h=H*(.12+.2*k.rnd()),w=W*(.045+.02*k.rnd());g.fillStyle=`rgb(${18+20*dawn|0},${18+18*dawn|0},${30+20*dawn|0})`;g.fillRect(x,H*.72-h,w,h+H*.1);
  for(let r=0;r<6;r++)for(let c=0;c<3;c++)if(k.rnd()<.35){g.fillStyle=`rgba(255,${200+40*k.rnd()|0},150,${.7*(1-dawn*.6)})`;g.fillRect(x+w*(.15+c*.28),H*.72-h+H*(.02+r*.03),w*.12,H*.014)}
  if(k.rnd()<.3){g.fillStyle=`rgba(255,60,60,${.8*(.5+.5*Math.sin(t*3+i))})`;g.fillRect(x+w*.5,H*.72-h-2,3,3)}}}
function telescopio(k,x,y,s){const{g}=k;g.strokeStyle='#0a0a12';g.lineWidth=s*.014;g.beginPath();g.moveTo(x,y-s*.36);g.lineTo(x-s*.12,y);g.moveTo(x,y-s*.36);g.lineTo(x+s*.12,y);g.moveTo(x,y-s*.36);g.lineTo(x,y);g.stroke();
  g.save();g.translate(x,y-s*.4);g.rotate(-.9);g.fillStyle='#6a7080';g.fillRect(-s*.12,-s*.06,s*.5,s*.12);g.fillStyle='#14161e';g.fillRect(s*.36,-s*.065,s*.04,s*.13);g.fillStyle='#3a3e48';g.fillRect(-s*.16,-s*.02,s*.05,s*.04);g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;g.fillStyle='#000';g.fillRect(0,0,W,H);k.stars(t,420,1,cam(.03),802,1);k.milkyWay(cam(.03),803,.08);
  /* la Terra che sorge sull'orizzonte della Luna */
  const ER=H*.13,EX=W*.64+cam(.06),EY=H*(.62-.36*k.ease(k.sm(0,12,st)));terra(k,EX,EY,ER,t,.58);
  const lb=k.sm(8.6,9.6,st)*(1-k.sm(13.6,14.6,st));if(lb>0){g.save();g.globalAlpha=lb;g.strokeStyle='rgba(255,255,255,.7)';g.setLineDash([4,6]);g.lineWidth=1.5;g.beginPath();g.moveTo(EX,EY+ER);g.lineTo(W*.45,H*.82);g.stroke();g.setLineDash([]);g.restore();k.text('1,2 secondi',W*.56,H*.6,`600 ${H*.028}px Manrope,system-ui,sans-serif`,'#ffffff',lb,'center')}
  /* il suolo della Luna con i crateri */
  g.fillStyle='#3a3a40';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.72);g.bezierCurveTo(W*.3,H*.66,W*.6,H*.74,W,H*.68);g.lineTo(W,H);g.fill();
  k.seed(804);for(let i=0;i<14;i++){const x=k.rnd()*W+cam(.3),y=H*(.75+.22*k.rnd()),r=H*(.01+.04*k.rnd());g.fillStyle='rgba(20,20,26,.6)';g.beginPath();g.ellipse(x,y,r,r*.3,0,0,k.TAU);g.fill();g.strokeStyle='rgba(200,200,210,.35)';g.lineWidth=1;g.beginPath();g.ellipse(x,y-r*.04,r,r*.3,0,Math.PI,k.TAU);g.stroke()}
  const gr=g.createLinearGradient(0,H*.7,0,H);gr.addColorStop(0,'rgba(200,200,215,.18)');gr.addColorStop(1,'rgba(0,0,0,.4)');g.fillStyle=gr;g.fillRect(0,H*.66,W,H*.34);
  /* le impronte che portano verso il bordo */
  g.fillStyle='rgba(15,15,20,.5)';for(let i=0;i<10;i++){const x=W*(.3+i*.03)+cam(.4),y=H*(.95-i*.018);g.beginPath();g.ellipse(x+(i%2)*H*.008,y,H*.006,H*.003,0,0,k.TAU);g.fill()}
  g.save();g.globalAlpha=.15;k.motes(t,st,20,'220,230,255',805,.1,.5);g.restore()},
primoPiano(k,t,st,cam){},
/* il ritorno: dalla Terra vista dalla Luna fino a un tetto della città, all'alba */
incontro(k,t,it,cam){const{g,W,H}=k;const M=14,slow=it<M?t:it<M+5?t-(it-M)*.8:t-4;
  const dive=k.ease(k.sm(0,5,it)),dawn=k.sm(8,30,it);
  if(it<4.2){g.save();g.globalAlpha=1-k.sm(2.6,4.2,it);g.fillStyle='#000';g.fillRect(0,0,W,H);k.stars(slow,300,1,0,806,1);terra(k,W*.5,H*.45,H*(.13+.9*dive*dive),t,.58);g.restore()}
  const ca=k.sm(2.6,4.2,it);if(ca>0){g.save();g.globalAlpha=ca;
    k.sky([[0,'#060a22'],[.55,'#18204a'],[.85,'#3a3058'],[1,'#5a4058']],.75);g.save();g.globalAlpha=ca*dawn;k.sky([[0,'#2a3a6a'],[.5,'#8a7a9c'],[.8,'#f0a878'],[1,'#ffd09a']],.75);g.restore();
    g.save();g.globalAlpha=ca*(1-dawn*.8);k.stars(slow,200,.5,cam(.05),807,1);g.restore();
    /* la Luna nel cielo: da lì siamo appena tornati */
    const MX=W*.7+cam(.06),MY=H*.18;g.fillStyle='#eeeae0';g.beginPath();g.arc(MX,MY,H*.04,0,k.TAU);g.fill();g.fillStyle='rgba(10,12,30,.85)';g.beginPath();g.arc(MX-H*.016,MY,H*.04,Math.PI*.5,Math.PI*1.5);g.fill();k.glow(MX,MY,H*.1,'230,235,255',.25);
    const sun=k.sm(20,32,it);if(sun>0){g.save();g.globalCompositeOperation='lighter';k.glow(W*.42,H*.62,H*.5*sun,'255,170,100',.35*sun);g.restore();k.sun(W*.42,H*(.66-.12*sun),H*.045,'255,240,210','255,170,100',sun)}
    citta(k,cam,t,dawn);
    /* il tetto: la terrazza, il telescopio, il papà */
    g.fillStyle='#0c0c14';g.fillRect(0,H*.76,W,H*.24);g.fillStyle='rgba(255,210,170,.12)';g.fillRect(0,H*.76,W,2);g.strokeStyle='#14141c';g.lineWidth=H*.006;g.beginPath();g.moveTo(W*.35,H*.72);g.lineTo(W,H*.72);g.stroke();for(let i=0;i<12;i++){g.beginPath();g.moveTo(W*(.36+i*.055),H*.72);g.lineTo(W*(.36+i*.055),H*.76);g.stroke()}
    const look=k.ease(k.sm(M-.8,M+1.2,it)),TX=W*.84+cam(.5),TY=H*.97;telescopio(k,TX,TY,H*.48);
    const px=TX-H*.2,dad=k.umano(px,TY,H*.46,t,{dir:look>.5?-1:1,china:look>.5?.05:.25,a1:[look>.5?.5:1.9,.4],a2:[look>.5?.4+1.2*k.sm(M+2,M+4,it):1.5,.5],veste:.6,capelli:.7,col:'#14121a',rim:`rgba(255,${200+30*dawn|0},${150+40*dawn|0},.9)`});
    const ox=W*.2+cam(1),u=H*.42,lxp=ox+u*.33,lyp=H*1.03-u*.74;k.orion(ox,H*1.03,u,t,{rimTop:'rgba(255,215,170,.9)',rimLow:'rgba(255,205,160,.85)'});
    /* Lux: cresce mentre parla, poi si scioglie nella luce dell'alba */
    const lf=1-k.sm(27,31,it);if(lf>0){g.save();g.globalAlpha=lf;k.lux(lxp,lyp,u,t,k.lerp(.9,1.25,k.sm(M,M+4,it)));g.restore()}
    const fade=k.sm(27,31,it);if(fade>0){g.save();g.globalCompositeOperation='lighter';k.glow(lxp,lyp-H*.1*fade,H*(.1+.4*fade),'255,220,170',.4*(1-fade*.5));g.restore()}
    const b=k.sm(M,M+1.5,it)*(1-k.sm(M+8,M+11,it));if(b>0){const tx=dad.testa[0],ty=dad.testa[1];g.save();g.globalCompositeOperation='lighter';for(let i=0;i<60;i++){const u2=((i/60)+it*.22)%1,cx=lerp2(lxp,tx,u2),cy=lerp2(lyp,ty,u2)-Math.sin(u2*Math.PI)*H*.12;g.globalAlpha=b*(1-Math.abs(u2-.5)*1.2);k.glow(cx,cy,H*.022,'255,215,140',.6)}g.restore()}
    /* il sole che sorge, alla fine */
    g.save();g.globalAlpha=.3;k.motes(slow,it,30,'255,225,190',808,.2,.7);g.restore();g.restore()}}
}})();
window.PORTALE.prec='79_ztf';window.PORTALE.succ='';
