/* Portale 80 · Luna → la luce è partita 1,2 secondi fa. Dalla Luna alla Terra, fino al giardino di casa la sera del 23 febbraio 2026:
   papà ha preparato due tazze ed aspetta sotto la finestra azzurra del figlio (capitolo XIX). */
window.PORTALE={
n:'80',nome:'Luna',costellazione:'La nostra Luna',distanza:'≈ 1,2 secondi luce',scatto:'23 febbraio 2026',scattoAnno:2026,
clip:{file:'../asset/80/scena.mp4',audio:'../asset/80/ambiente.m4a',x:.55},
asset:'../asset/80/',fuoco:[.48,.40],zoom:2.6,spegni:false,
sottotitolo:'L’ultimo portale: la luce più vicina di tutto il libro. Da qui si torna a casa.',
stelle:['La Luna crescente: i colori sono veri ma esaltati e raccontano le rocce. Il blu è il titanio del Mare della Tranquillità, dove nel 1969 scesero i primi uomini.','Lungo il confine tra luce e ombra i crateri si vedono meglio: le loro ombre sono lunghissime.'],
anniFa:1.2/31557600,luce:{n:1.2,unita:'secondi',testo:'1,2 secondi',nota:'prima dello scatto',ponte:'E la storia, adesso, sei tu'},dataArrivo:'23 febbraio 2026',arrivo:'Si torna a casa',etichettaArrivo:'La luce della Luna parte',
dove:{tipo:'globo',lon0:12,lat0:30,punto:[12.5,42.5],etichetta:'qui: casa',titolo:'Dove siamo',nota:'Un giardino, un telescopio ed una finestra accesa.'},
capScena:'La Terra vista dalla Luna',epoca:'adesso · dalla Luna',
didascalie:['La luce della Luna arriva in 1,2 secondi: è la luce più vicina di tutto il libro.','Da quassù la Terra è un globo azzurro. La luce che parte da lì ci mette lo stesso tempo ad arrivare: 1,2 secondi.','Laggiù c’è un giardino, con un telescopio. Il viaggio è durato poco più di un respiro.'],
incontro:{clip:[{file:'../asset/80/scena2.mp4',audio:'../asset/80/ambiente2.m4a',x:.5},{file:'../asset/80/scena3.mp4',audio:'../asset/80/ambiente3.m4a',x:[.4,.6],da:22.3}],durata:34,momento:14,capitolo:'Il ritorno',epoca:'23 febbraio 2026 · il giardino di casa',
  didascalie:[[1.4,6.6,'Una sera di febbraio. Papà ha messo a fuoco la Luna ed ha preparato due tazze.'],[7,12.6,'Al primo piano c’è una finestra accesa di azzurro. Papà aspetta che suo figlio scenda.']],
  battute:[[15.2,18.4,'ragazzo','Quanto ha aspettato?'],[18.7,22.6,'lux','Finché la Luna non è andata dietro i tetti.'],[23,27,'lux','Vai, grande ragazzo. Il resto tocca a te.']],
  citazione:{t0:27.6,t1:33.4,testo:'Questo portale lo scrivi tu.',fonte:'L’ultima pagina del libro, lasciata bianca'}},
frase:['«Quanto è durato il viaggio?»','«Un respiro. E tutta la storia del mondo.»'],pagina:'622',capitolo:'Portale 80',
personaggi:{x:.15,u:.45,forma:.9,rimTop:'rgba(200,215,255,.9)',rimLow:'rgba(255,215,170,.85)'},
suono:{vento:0,rombo:0,rumoreScena:['bandpass',400,300,1,.008,3,3]},
scienza:['La Luna è in media a 384.400 km: la luce impiega circa 1,3 secondi ad arrivare; la sera dello scatto era più vicina, a 364.000 km, e ne bastavano 1,2. Gli astronauti dell’Apollo, parlando con la Terra, sentivano le risposte con quasi 3 secondi di ritardo.','Dalla Luna la Terra resta quasi ferma nel cielo e mostra le fasi, come la Luna vista da noi.','Sulla Luna ci sono specchi lasciati dalle missioni Apollo: puntandoci un laser e misurando quanto torna indietro la luce, si misura la distanza con una precisione di pochi millimetri.'],
verifiche:['La sera del 23 febbraio 2026 la Luna era crescente, illuminata per circa il 42%, a circa 365.000 km: 1,2 secondi luce (calcolato con ephem). Nella foto sembra illuminata per circa due terzi, come il 25 febbraio: data da confermare con l’autore. In media è a 384.400 km, 1,3 secondi.','Il giardino, la casa e il papà sono il racconto del libro: il luogo non è precisato.','Quella notte la Luna è tramontata verso le 3:40 (calcolato con ephem).'],
daDecidere:[]
};
window.SCENA=(()=>{
function terra(k,x,y,r,t,ph){const{g}=k;const gr=g.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);gr.addColorStop(0,'#5aa0ff');gr.addColorStop(.7,'#1e5aa8');gr.addColorStop(1,'#0c2a5a');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,k.TAU);g.fill();
  g.save();g.beginPath();g.arc(x,y,r,0,k.TAU);g.clip();g.fillStyle='rgba(120,160,90,.75)';for(const[a,b,rx,ry]of[[-.3,-.2,.35,.25],[.25,.1,.25,.35],[-.1,.45,.2,.12]]){g.beginPath();g.ellipse(x+a*r+Math.sin(t*.02)*r*.05,y+b*r,rx*r,ry*r,.4,0,k.TAU);g.fill()}
  g.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<7;i++){g.beginPath();g.ellipse(x+Math.cos(i*2.1+t*.03)*r*.6,y+Math.sin(i*1.7)*r*.7,r*.3,r*.05,i,0,k.TAU);g.fill()}
  /* la parte in ombra */const sg=g.createLinearGradient(x-r,y,x+r,y);sg.addColorStop(0,'rgba(0,0,8,0)');sg.addColorStop(ph,'rgba(0,0,8,0)');sg.addColorStop(Math.min(1,ph+.15),'rgba(0,0,8,.85)');g.fillStyle=sg;g.fillRect(x-r,y-r,r*2,r*2);
  /* le luci delle città sul lato in ombra */g.fillStyle='rgba(255,200,120,.8)';k.seed(800);for(let i=0;i<40;i++){const a=k.rnd()*k.TAU,q=Math.sqrt(k.rnd())*r*.9,px=x+Math.cos(a)*q,py=y+Math.sin(a)*q;if(px>x+r*(ph*2-1)+r*.25)g.fillRect(px,py,1.5,1.5)}g.restore();
  k.glow(x,y,r*1.4,'120,180,255',.25)}
function casa(k,x,y,s,t,a){const{g}=k;/* s = altezza della casa; la finestra del ragazzo cambia azzurro ogni mezzo secondo */
  g.fillStyle='#0b0d18';g.fillRect(x-s*.62,y-s*.72,s*1.24,s*.72);g.beginPath();g.moveTo(x-s*.72,y-s*.7);g.lineTo(x,y-s*1.06);g.lineTo(x+s*.72,y-s*.7);g.closePath();g.fill();g.fillRect(x+s*.3,y-s*1.06,s*.1,s*.24);
  g.strokeStyle='rgba(190,205,255,.45)';g.lineWidth=1.5;g.beginPath();g.moveTo(x-s*.72,y-s*.7);g.lineTo(x,y-s*1.06);g.lineTo(x+s*.72,y-s*.7);g.stroke();
  g.fillStyle='#14172a';for(const[u,v]of[[-.42,-.28],[.28,-.28],[.28,-.6]])g.fillRect(x+s*u,y+s*v,s*.16,s*.18);g.fillStyle='#10121f';g.fillRect(x-s*.08,y-s*.3,s*.17,s*.3);
  k.seed(820+Math.floor(t*2));const b=.75+.25*k.rnd(),wx=x-s*.42,wy=y-s*.62,ww=s*.22,wh=s*.22;
  g.save();g.globalAlpha=a;g.fillStyle=`rgb(${70*b|0},${150*b|0},${255*b|0})`;g.fillRect(wx,wy,ww,wh);
  /* la testa con le cuffie, dietro la tenda */const cx=wx+ww*.55,cy=wy+wh*.66;g.fillStyle='#0a1020';g.beginPath();g.arc(cx,cy,ww*.17,0,k.TAU);g.fill();g.fillRect(cx-ww*.26,cy+ww*.16,ww*.52,wh*.2);g.strokeStyle='#0a1020';g.lineWidth=ww*.06;g.beginPath();g.arc(cx,cy,ww*.22,Math.PI,0);g.stroke();g.fillRect(cx-ww*.27,cy-ww*.05,ww*.09,ww*.16);g.fillRect(cx+ww*.18,cy-ww*.05,ww*.09,ww*.16);
  g.strokeStyle='#0b0d18';g.lineWidth=ww*.05;g.beginPath();g.moveTo(wx+ww/2,wy);g.lineTo(wx+ww/2,wy+wh*.3);g.stroke();g.globalCompositeOperation='lighter';k.glow(wx+ww/2,wy+wh/2,s*.34*b,'80,150,255',.5);g.restore();return[wx+ww/2,wy+wh/2]}
function tazza(k,x,y,s,t,vapore){const{g}=k;g.fillStyle='#c9ccd8';g.fillRect(x-s*.5,y-s,s,s);g.strokeStyle='#c9ccd8';g.lineWidth=s*.16;g.beginPath();g.arc(x+s*.55,y-s*.5,s*.28,-1.4,1.4);g.stroke();
  if(vapore>0){g.save();g.globalAlpha=vapore*.55;g.strokeStyle='#dfe6ff';g.lineWidth=s*.14;for(let i=0;i<2;i++){g.beginPath();for(let q=0;q<=10;q++){const yy=y-s*1.2-q*s*.28,xx=x+(i-.5)*s*.4+Math.sin(q*.7+t*2+i*2)*s*.12*(q/5);q?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}g.restore()}}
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
/* il ritorno: dalla Terra vista dalla Luna fino al giardino di casa, di notte */
incontro(k,t,it,cam){const{g,W,H}=k;const M=14,dive=k.ease(k.sm(0,5,it));
  if(it<4.2){g.save();g.globalAlpha=1-k.sm(2.6,4.2,it);g.fillStyle='#000';g.fillRect(0,0,W,H);k.stars(t,300,1,0,806,1);terra(k,W*.5,H*.45,H*(.13+.9*dive*dive),t,.58);g.restore()}
  const ca=k.sm(2.6,4.2,it);if(ca>0){g.save();g.globalAlpha=ca;
    k.sky([[0,'#040818'],[.55,'#0c1534'],[.85,'#18244a'],[1,'#22305a']],1);k.stars(t,220,.7,cam(.05),807,1);
    /* la Luna: scende piano verso i tetti mentre lui aspetta; alla fine la sua luce è dappertutto */
    const giu=k.ease(k.sm(15,23,it)),MX=W*(.72-.13*giu)+cam(.06),MY=H*(.14+.26*giu),R=H*.04,pieno=k.sm(27,31,it);
    g.fillStyle='#f2efe6';g.beginPath();g.arc(MX,MY,R,-Math.PI/2,Math.PI/2);g.ellipse(MX,MY,R*.3,R,0,Math.PI/2,Math.PI*1.5);g.fill();g.save();g.globalCompositeOperation='lighter';k.glow(MX,MY,H*(.14+.4*pieno),'215,225,255',.4);g.restore();
    /* la casa, in fondo al giardino */
    g.fillStyle='#070a14';g.beginPath();g.moveTo(0,H*.74);for(let i=0;i<=24;i++)g.lineTo(W*i/24,H*(.72-.025*Math.abs(Math.sin(i*1.9))));g.lineTo(W,H);g.lineTo(0,H);g.fill();
    const fin=casa(k,W*.56+cam(.2),H*.78,H*.4,t,1);
    /* il prato con la brina */
    const gr=g.createLinearGradient(0,H*.77,0,H);gr.addColorStop(0,'#1c2740');gr.addColorStop(1,'#0a0f1c');g.fillStyle=gr;g.fillRect(0,H*.77,W,H*.23);k.seed(810);g.fillStyle='rgba(215,228,255,.5)';for(let i=0;i<160;i++){const z=k.rnd();g.globalAlpha=ca*(.15+.5*k.rnd());g.fillRect(k.rnd()*W,H*(.78+.2*z),1+z*1.5,1+z)}g.globalAlpha=ca;
    /* il telescopio, la lucina rossa, il tavolino con le due tazze, i due sgabelli */
    const TX=W*.88+cam(.5),TY=H*.97;telescopio(k,TX,TY,H*.44);g.save();g.globalCompositeOperation='lighter';k.glow(TX,TY-H*.1,H*.05,'255,50,40',.7);g.restore();
    const bx=TX-H*.34,by=TY-H*.15;g.fillStyle='#151a2a';g.fillRect(bx-H*.085,by,H*.17,H*.012);g.fillRect(bx-H*.07,by,H*.01,H*.15);g.fillRect(bx+H*.06,by,H*.01,H*.15);
    const freddo=1-k.sm(16,24,it);tazza(k,bx-H*.035,by,H*.03,t,freddo);tazza(k,bx+H*.035,by,H*.03,t+3,freddo);
    for(const s of[bx-H*.17,bx+H*.15]){g.fillStyle='#1b2133';g.fillRect(s-H*.035,TY-H*.1,H*.07,H*.012);g.fillRect(s-H*.03,TY-H*.1,H*.008,H*.1);g.fillRect(s+H*.022,TY-H*.1,H*.008,H*.1)}
    /* papà: china la testa sull'oculare, poi si volta verso la finestra ed aspetta */
    const volta=k.sm(7,8.2,it),dad=k.umano(TX-H*.17,TY,H*.44,t,{dir:volta>.5?-1:1,china:volta>.5?-.06:.22,a1:[volta>.5?.35:1.15,.4],a2:[volta>.5?.2:.95,.5],veste:.45,capelli:0,col:'#1a2138',rim:'rgba(215,228,255,.95)'});
    /* il berretto */g.fillStyle='#1d2338';g.beginPath();g.ellipse(dad.testa[0],dad.testa[1]-H*.014,H*.033,H*.027,0,Math.PI,0);g.fill();
    /* Rigel guarda; Lux accanto a lui, che alla fine si scioglie nella luce della Luna */
    const ox=W*.17+cam(1),u=H*.42,lxp=ox+u*.33,lyp=H*1.03-u*.74;k.orion(ox,H*1.03,u,t,{rimTop:'rgba(205,220,255,.9)',rimLow:'rgba(170,190,235,.8)'});
    const lf=1-k.sm(27,31,it);if(lf>0){g.save();g.globalAlpha=ca*lf;k.lux(lxp,lyp,u,t,k.lerp(.9,1.25,k.sm(M,M+4,it)));g.restore()}
    if(pieno>0){g.save();g.globalCompositeOperation='lighter';k.glow(k.lerp(lxp,MX,pieno),k.lerp(lyp,MY,pieno),H*(.1+.3*pieno),'225,232,255',.5*(1-pieno*.5));const lg=g.createLinearGradient(0,0,0,H);lg.addColorStop(0,`rgba(190,205,255,${.05*pieno})`);lg.addColorStop(1,`rgba(190,205,255,${.2*pieno})`);g.fillStyle=lg;g.fillRect(0,0,W,H);g.restore()}
    g.save();g.globalAlpha=ca*.3;k.motes(t,it,24,'215,225,255',808,.2,.7);g.restore();g.restore()}}
}})();
window.PORTALE.prec='79_ztf';window.PORTALE.succ='';
