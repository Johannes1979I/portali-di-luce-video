/* Portale 73 · Giove → la luce è partita 38 minuti fa; la storia: Parigi, novembre 1676, Ole Rømer scopre che la luce ha una velocità.
   Video «spettacolare» (personaggio guida: Rømer, STILE.md § 8 bis): Io esce dall'ombra di Giove in ritardo. È il «trucco» del libro. */
window.PORTALE={
n:'73',nome:'Giove',costellazione:'Costellazione dei Gemelli',distanza:'≈ 38 minuti luce',scatto:'24 febbraio 2026',osservatorio:'foto di Angelo Cempanari, elaborazione Gianpaolo Zarletti',scattoAnno:2026,
clip:{file:'../asset/73/scena.mp4',audio:'../asset/73/ambiente.m4a',x:[.3,.65]},
asset:'../asset/73/',fuoco:[.497,.5],zoom:1.95,spegni:false,
sottotitolo:'Giove e una delle sue lune. Guardandole, nel 1676, si è scoperto che la luce viaggia: è il segreto di tutti i portali.',
stelle:['Giove con le sue bande di nuvole e, in basso a sinistra, un puntino: una delle sue lune.','Le lune di Giove passano nell’ombra del pianeta e spariscono, come in un’eclissi. Sono un orologio nel cielo.'],
anniFa:38/525960,luce:{n:38,unita:'minuti',testo:'38 minuti',nota:'prima dello scatto',ponte:'Ma la sua storia comincia prima'},dataArrivo:'9 novembre 1676',arrivo:'Rømer: la luce ha una velocità',etichettaArrivo:'La scena del romanzo',
dove:{tipo:'mappa',box:[-2.0,47.6,5.4,50.6],punto:[2.336,48.836],etichetta:'qui: Parigi, l’Osservatorio',titolo:'Dove siamo',nota:'Sono i confini di oggi.',nomi:[['Parigi',2.35,49.05,'#3b2a1a'],['Manica',-.6,50.1,'#bfe3ff'],['Senna',1.3,49.35,'#bfe3ff']]},
capScena:'L’orologio di Giove',epoca:'1676 · Osservatorio di Parigi',
didascalie:['Parigi, 1676. All’Osservatorio il giovane danese Ole Rømer cronometra le eclissi di Io, la luna di Giove che sparisce nell’ombra del pianeta.','Quando la Terra è lontana da Giove, Io esce dall’ombra in ritardo. Rømer capisce perché: la luce non arriva subito, ci mette tempo.','Annuncia che il 9 novembre Io uscirà dall’ombra con dieci minuti di ritardo sui calcoli. Ed è così.'],
incontro:{clip:[{file:'../asset/73/scena2.mp4',audio:'../asset/73/ambiente2.m4a',x:.5},{file:'../asset/73/scena3.mp4',audio:'../asset/73/ambiente3.m4a',x:[.35,.55],da:16.6}],durata:36,momento:16,capitolo:'La luce viaggia',epoca:'Parigi · 9 novembre 1676 · Ole Rømer, 32 anni',
  didascalie:[[1.8,7.4,'Secondo i calcoli Io dovrebbe uscire dall’ombra di Giove alle 5 e 25. Rømer guarda l’orologio a pendolo.'],[7.6,13.4,'Le 5 e 25. Niente. La luce di Io deve ancora attraversare lo spazio fino alla Terra…'],[13.6,15.8,'Le 5 e 35.']],
  battute:[[17.6,21.4,'lux','Non ci crederà mai. Ma alla luce non serve che le si creda.'],[21.7,25.6,'ragazzo','Dieci minuti. La luce non arriva subito: viaggia.'],[25.9,29.4,'ragazzo','Quindi è vero. È tutto vero.']],
  note:[[13.6,523.25,.09,3.4],[13.6,783.99,.06,3.4],[13.75,1046.5,.04,3]],
  citazione:{t0:29.8,t1:35.4,testo:'Démonstration touchant le mouvement de la lumière (Dimostrazione sul movimento della luce)',fonte:'Ole Rømer, titolo del suo articolo, Journal des sçavans, 7 dicembre 1676'}},
frase:['La capii lì, sulla terrazza, la differenza tra sentirsi dire una cosa e saperla.','«Te l’avevo detto. Adesso lo sai anche tu.»'],pagina:'577',capitolo:'Portale 73',
personaggi:{x:.15,u:.45,forma:.85,rimTop:'rgba(255,220,170,.9)',rimLow:'rgba(255,205,150,.85)'},
suono:{vento:.02,rombo:0,rumoreScena:['bandpass',2400,2200,5,.01,3,3]},
scienza:['Giove è il pianeta più grande. A fine febbraio 2026 era a circa 685 milioni di km: la sua luce arriva in circa 38 minuti.','Rømer stimò che la luce impiega circa 22 minuti ad attraversare l’orbita della Terra (oggi sappiamo che sono circa 16 e mezzo). Era la prima prova che la luce ha una velocità.','Oggi sappiamo che la luce viaggia a quasi 300.000 km al secondo: in un secondo farebbe più di sette volte il giro della Terra.'],
verifiche:['Giove era all’opposizione il 10 gennaio 2026 (circa 4,2 unità astronomiche); il 26 febbraio era a circa 4,58 unità astronomiche, cioè circa 38 minuti luce (il piano diceva ≈ 35, la prima versione del video 37).','Rømer annunciò all’Accademia delle Scienze, nel settembre 1676, che l’emersione di Io del 9 novembre sarebbe arrivata circa 10 minuti dopo i calcoli; l’articolo uscì il 7 dicembre 1676. Gli orari «5 e 25 / 5 e 35» del video sono illustrativi.','Le battute vengono dal libro (capitolo XVIII): Rømer non parla, parlano Lux e Rigel. La presenza di Cassini quella sera è una ricostruzione; il ritratto di Rømer è libero.'],
daDecidere:[]
};
window.SCENA=(()=>{
const P=window.PORTALE,FOTO=new Image();FOTO.src=P.asset+'foto.jpg';const lerp2=(a,b,u)=>a+(b-a)*u;
/* Rømer in piedi, di profilo verso destra, con la parrucca lunga; look: 0 = all'oculare, 1 = verso il ragazzo */
function romer(k,x,y,s,t,look,lx,ly){const{g}=k;const COL='#141018';
  const body=new Path2D();[[.0,-.68],[-.08,-.6],[-.09,-.36],[-.13,-.18],[-.11,0],[.11,0],[.12,-.18],[.08,-.36],[.08,-.6]].forEach(([a,b],i)=>i?body.lineTo(x+a*s,y+b*s):body.moveTo(x+a*s,y+b*s));body.closePath();g.fillStyle=COL;g.fill(body);
  g.save();g.clip(body);const gr=g.createRadialGradient(lx,ly,0,lx,ly,s*.9);gr.addColorStop(0,'rgba(255,200,120,.2)');gr.addColorStop(1,'rgba(255,170,90,0)');g.fillStyle=gr;g.fillRect(x-s,y-s,s*2,s*1.1);g.restore();
  /* i bottoni della giacca lunga e le calze */
  g.fillStyle='rgba(230,190,110,.8)';for(let i=0;i<6;i++){g.beginPath();g.arc(x+.05*s,y-(.56-i*.06)*s,s*.006,0,k.TAU);g.fill()}
  g.strokeStyle='rgba(170,195,255,.35)';g.lineWidth=2;g.beginPath();g.moveTo(x+.08*s,y-.6*s);g.lineTo(x+.12*s,y-.18*s);g.lineTo(x+.11*s,y);g.stroke();
  g.lineCap='round';g.strokeStyle=COL;g.lineWidth=s*.045;g.beginPath();g.moveTo(x+.03*s,y-.58*s);g.quadraticCurveTo(x+.14*s,y-.5*s,x+.2*s,lerp2(y-.62*s,y-.42*s,look));g.stroke();
  g.fillStyle='rgba(245,238,225,.95)';g.beginPath();g.moveTo(x+.02*s,y-.66*s);g.lineTo(x+.09*s,y-.66*s);g.lineTo(x+.06*s,y-.58*s);g.fill();
  g.save();g.translate(x+.01*s,y-.72*s);g.scale(lerp2(1,-1,k.sm(.3,.7,look)),1);
  /* la parrucca: riccioli che scendono sulle spalle */
  g.fillStyle='#2a2026';for(const[a,b,r]of[[-.05,-.12,.06],[-.07,-.05,.055],[-.08,.03,.05],[-.06,.09,.045],[.0,-.15,.055],[-.03,.12,.04]]){g.beginPath();g.arc(a*s,b*s,r*s,0,k.TAU);g.fill()}
  g.fillStyle=COL;g.beginPath();g.ellipse(.02*s,-.07*s,.055*s,.072*s,0,0,k.TAU);g.fill();g.beginPath();g.moveTo(.065*s,-.09*s);g.lineTo(.095*s,-.06*s);g.lineTo(.068*s,-.05*s);g.fill();
  g.fillStyle='rgba(255,196,130,.55)';g.beginPath();g.ellipse(.055*s,-.07*s,.018*s,.03*s,0,0,k.TAU);g.fill();
  g.fillStyle='rgba(255,220,170,.95)';g.beginPath();g.arc(.055*s,-.085*s,Math.max(1.1,.006*s),0,k.TAU);g.fill();g.restore()}
/* il telescopio lungo dell'Osservatorio (circa 5 metri) sul suo sostegno */
function tubo(k,x,y,s,ang){const{g}=k;g.strokeStyle='#120e10';g.lineWidth=s*.014;g.beginPath();g.moveTo(x+s*.3,y-s*.55);g.lineTo(x+s*.3,y+s*.4);g.moveTo(x+s*.2,y+s*.4);g.lineTo(x+s*.4,y+s*.4);g.stroke();
  g.save();g.translate(x,y);g.rotate(ang);g.fillStyle='#4a3420';g.fillRect(0,-s*.02,s*1.3,s*.04);g.fillStyle='#c8a060';for(const q of[.2,.5,.8,1.1])g.fillRect(s*q,-s*.022,s*.012,s*.044);g.fillStyle='#2a1e14';g.fillRect(-s*.05,-s*.012,s*.06,s*.024);g.restore()}
/* l'orologio a pendolo: ore e minuti illustrativi */
function orologio(k,x,y,r,min,t,warm){const{g,H}=k;g.fillStyle='#1c1418';g.fillRect(x-r*1.2,y-r*1.3,r*2.4,r*5.2);g.fillStyle='#e8dcc0';g.beginPath();g.arc(x,y,r,0,k.TAU);g.fill();g.strokeStyle='#3a2a1a';g.lineWidth=Math.max(1,r*.05);g.stroke();
  for(let i=0;i<12;i++){const a=i/12*k.TAU;g.beginPath();g.moveTo(x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8);g.lineTo(x+Math.cos(a)*r*.92,y+Math.sin(a)*r*.92);g.stroke()}
  const ha=(5+min/60)/12*k.TAU-Math.PI/2,ma=min/60*k.TAU-Math.PI/2;g.lineCap='round';g.lineWidth=r*.08;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(ha)*r*.5,y+Math.sin(ha)*r*.5);g.stroke();g.lineWidth=r*.05;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(ma)*r*.8,y+Math.sin(ma)*r*.8);g.stroke();
  const pa=Math.sin(t*Math.PI)*.25;g.strokeStyle='#c8a060';g.lineWidth=r*.04;g.beginPath();g.moveTo(x,y+r*1.2);g.lineTo(x+Math.sin(pa)*r*2.4,y+r*1.2+Math.cos(pa)*r*2.4);g.stroke();g.fillStyle='#d8b070';g.beginPath();g.arc(x+Math.sin(pa)*r*2.4,y+r*1.2+Math.cos(pa)*r*2.4,r*.22,0,k.TAU);g.fill();
  k.text('5:'+String(Math.floor(min)).padStart(2,'0'),x,y-r*1.55,`700 ${r*.55}px Manrope,system-ui,sans-serif`,warm?'#ffd27a':'#ffffff',1,'center')}
/* Giove con il cono d'ombra e Io che ne esce; e = 0 Io nascosta, 1 uscita */
function gioveOmbra(k,x,y,r,t,e,flash){const{g}=k;const gr=g.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);gr.addColorStop(0,'#fbe8c8');gr.addColorStop(1,'#c8a070');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,k.TAU);g.fill();
  g.save();g.beginPath();g.arc(x,y,r,0,k.TAU);g.clip();for(const[b,h,c]of[[-.45,.12,'rgba(150,100,60,.5)'],[-.15,.16,'rgba(140,90,50,.55)'],[.2,.1,'rgba(160,110,70,.45)'],[.48,.08,'rgba(150,100,60,.4)']]){g.fillStyle=c;g.fillRect(x-r,y+b*r,r*2,h*r)}g.fillStyle='rgba(190,90,60,.6)';g.beginPath();g.ellipse(x+r*.3,y+r*.3,r*.14,r*.07,0,0,k.TAU);g.fill();g.restore();
  /* l'ombra che si allunga dietro Giove */
  const sg=g.createLinearGradient(x,y,x+r*5,y);sg.addColorStop(0,'rgba(0,0,6,.85)');sg.addColorStop(1,'rgba(0,0,6,0)');g.fillStyle=sg;g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r*5,y-r*.8);g.lineTo(x+r*5,y+r*.8);g.lineTo(x,y+r);g.fill();
  const ix=x+r*lerp2(2.2,3.6,e),iy=y-r*.1;if(e>.55){const v=k.sm(.55,.7,e);g.fillStyle=`rgba(255,250,235,${v})`;g.beginPath();g.arc(ix,iy,Math.max(1.5,r*.09),0,k.TAU);g.fill();k.glow(ix,iy,r*.5,'255,245,220',.5*v);if(flash>0){g.save();g.globalCompositeOperation='lighter';k.glow(ix,iy,r*2.5*flash,'255,240,200',.6*flash);g.restore()}}
  else{g.fillStyle='rgba(60,60,80,.35)';g.beginPath();g.arc(ix,iy,Math.max(1.5,r*.09),0,k.TAU);g.fill()}}
function notte(k,t,cx){k.sky([[0,'#03061a'],[.55,'#0c1638'],[.85,'#1c2a4c'],[1,'#2b3550']],.8);k.stars(t,300,.7,cx,730,1);k.milkyWay(cx,731,.05)}
function osservatorio(k,x,y,s,col){const{g}=k;g.fillStyle=col;g.fillRect(x-s*.9,y-s*.4,s*1.8,s*.4);g.fillRect(x-s*.9,y-s*.62,s*.38,s*.62);g.fillRect(x+s*.52,y-s*.62,s*.38,s*.62);g.fillRect(x-s*.2,y-s*.5,s*.4,s*.1);
  g.fillStyle='rgba(255,200,120,.6)';for(let i=0;i<7;i++)g.fillRect(x-s*.75+i*s*.24,y-s*.28,s*.06,s*.12);g.fillStyle='rgba(255,200,120,.25)';for(const o of[-.75,.65])g.fillRect(x+o*s,y-s*.52,s*.08,s*.12)}
return{
disegna(k,t,st,cam){const{g,W,H}=k;notte(k,t,cam(.05));
  const JX=W*.62+cam(.07),JY=H*.16;g.fillStyle='#fff6e0';g.beginPath();g.arc(JX,JY,H*.006,0,k.TAU);g.fill();k.glow(JX,JY,H*.03,'255,235,200',.6);for(const[d,ph]of[[1.8,.2],[2.6,1.6],[3.8,3.1],[5.6,2.2]])g.fillRect(JX+Math.cos(t*.04+ph)*d*H*.006,JY,1.5,1.5);
  /* lo schema: la Terra vicina e lontana, la luce che ci mette di più */
  const sch=k.sm(7.8,9,st)*(1-k.sm(14,15,st));if(sch>0){const CX=W*.74,CY=H*.36,R=H*.08;g.save();g.globalAlpha=sch;g.fillStyle='rgba(3,4,14,.75)';g.fillRect(CX-H*.3,CY-H*.16,H*.62,H*.32);
    g.fillStyle='#ffd870';g.beginPath();g.arc(CX-H*.12,CY,H*.018,0,k.TAU);g.fill();g.strokeStyle='rgba(143,211,255,.45)';g.lineWidth=1;g.beginPath();g.arc(CX-H*.12,CY,R,0,k.TAU);g.stroke();
    const JXs=CX+H*.22;g.fillStyle='#e8c8a0';g.beginPath();g.arc(JXs,CY,H*.016,0,k.TAU);g.fill();const ea=Math.PI*(.15+.85*k.sm(9,12,st)),ex=CX-H*.12+Math.cos(ea)*R,ey=CY-Math.sin(ea)*R;g.fillStyle='#6ab0ff';g.beginPath();g.arc(ex,ey,H*.01,0,k.TAU);g.fill();
    const ph=(st*.8)%1;g.strokeStyle='rgba(255,240,200,.8)';g.lineWidth=1.5;g.setLineDash([3,4]);g.beginPath();g.moveTo(JXs,CY);g.lineTo(ex,ey);g.stroke();g.setLineDash([]);g.fillStyle='#fff';g.beginPath();g.arc(lerp2(JXs,ex,ph),lerp2(CY,ey,ph),2.5,0,k.TAU);g.fill();
    k.text('Sole',CX-H*.12,CY+H*.05,`600 ${H*.022}px Manrope,system-ui,sans-serif`,'#ffd870',sch,'center');k.text('Giove',JXs,CY+H*.05,`600 ${H*.022}px Manrope,system-ui,sans-serif`,'#e8c8a0',sch,'center');k.text('Terra',ex,ey-H*.025,`600 ${H*.022}px Manrope,system-ui,sans-serif`,'#9fd0ff',sch,'center');g.restore()}
  k.ridge(x=>.64-.02*Math.sin(x*3)-.01*Math.sin(x*11),'#121420',cam(.1),4);
  osservatorio(k,W*.48+cam(.2),H*.68,H*.36,'#171822');
  g.fillStyle='#0f0f14';g.fillRect(0,H*.68,W,H*.32);
  /* gli astronomi con i telescopi lunghi sulla terrazza */
  tubo(k,W*.62+cam(.45),H*.78,H*.36,-.5);const r1=k.umano(W*.6+cam(.45),H*.95,H*.25,t,{dir:1,china:-.1,a1:[2.2,.3],a2:[1.6,.4],veste:1,capelli:1,col:'#141018',rim:'rgba(255,210,150,.85)'});
  k.umano(W*.38+cam(.45),H*.95,H*.22,t,{dir:1,seduto:1,china:.3,a1:[1.3,.5],a2:[1.1+.15*Math.sin(st*4),.5],veste:1,capelli:1,col:'#141018',rim:'rgba(255,190,120,.8)'});g.fillStyle='#1e1612';g.fillRect(W*.38+cam(.45)+H*.02,H*.86,H*.14,H*.012);
  g.save();g.globalCompositeOperation='lighter';k.glow(W*.38+cam(.45)+H*.12,H*.84,H*.1,'255,180,90',.45);g.restore();
  g.fillStyle='#06070a';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.2;k.motes(t,st,30,'220,225,255',732,.2,.6);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.05,t,'#05070a',40,3)},
incontro(k,t,it,cam){const{g,W,H}=k;const M=16,slow=it<M?t:it<M+5?t-(it-M)*.8:t-4;const Z=1+.07*k.ease(k.cl(it/32,0,1));g.save();g.translate(W*.55,H*.55);g.scale(Z,Z);g.translate(-W*.55,-H*.55);
  notte(k,slow,cam(.05));
  /* il minuto sull'orologio: 5:18 → 5:25 (niente) → 5:35 (Io esce) */
  const min=it<7.4?18+7*k.ease(k.cl(it/7.4)):it<13.6?25+9*k.cl((it-7.4)/6.2):35;
  const e=it<13.6?0:k.cl((it-13.6)/6),flash=k.sm(13.5,13.9,it)*(1-k.sm(14,16,it));
  /* Giove grande nel cerchio del telescopio, con l'ombra e Io */
  const GX=W*.64+cam(.1),GY=H*.3,R=H*.17;g.save();g.fillStyle='rgba(2,3,10,.96)';g.beginPath();g.arc(GX,GY,R,0,k.TAU);g.fill();g.clip();
  const ph=k.sm(26,28,it);gioveOmbra(k,GX-R*.45,GY,R*.32,slow,e,flash);if(ph>0&&FOTO.complete&&FOTO.naturalWidth){const iw=FOTO.naturalWidth,ih=FOTO.naturalHeight,sw=iw*.52;g.globalAlpha=ph;g.drawImage(FOTO,P.fuoco[0]*iw-sw/2,P.fuoco[1]*ih-sw/2,sw,sw,GX-R,GY-R,R*2,R*2);g.globalAlpha=1}g.restore();
  g.strokeStyle='rgba(255,210,122,.85)';g.lineWidth=2.5;g.beginPath();g.arc(GX,GY,R,0,k.TAU);g.stroke();g.strokeStyle='rgba(255,210,122,.25)';g.lineWidth=8;g.stroke();
  /* il ritardo: dieci minuti segnati sull'arco */
  const late=k.sm(7.4,8.2,it)*(1-k.sm(16,17,it));if(late>0){k.text(it<13.6?'5:25 … non esce':'5:35 · dieci minuti di ritardo',GX,GY+R+H*.05,`600 ${H*.028}px Manrope,system-ui,sans-serif`,it<13.6?'#ffffff':'#ffd27a',late,'center')}
  if(flash>0){g.save();g.globalAlpha=.12*flash;g.fillStyle='#fff6e0';g.fillRect(0,0,W,H);g.restore()}
  g.fillStyle='#100f14';g.fillRect(0,H*.78,W,H*.22);g.fillStyle='rgba(255,200,140,.1)';g.fillRect(0,H*.78,W,2);
  /* la stanza: la finestra aperta sul cielo e l'orologio */
  orologio(k,W*.92+cam(.5),H*.66,H*.042,min,t,it>=13.6);
  const look=k.ease(k.sm(M-.8,M+1.2,it)),RX=W*.72+cam(.6),RY=H*.98,LX=RX-H*.14,LY=RY-H*.16;tubo(k,RX+H*.05,RY-H*.46,H*.42,-.62);g.save();g.globalCompositeOperation='lighter';k.glow(LX,LY,H*.2*(.9+.1*Math.sin(t*11)),'255,180,90',.4);g.restore();g.fillStyle='#e8a050';g.fillRect(LX-H*.012,LY-H*.02,H*.024,H*.05);
  romer(k,RX,RY,H*.6,t,look,LX,LY);
  const ox=W*.2+cam(1),u=H*.42,lxp=ox+u*.33,lyp=H*1.03-u*.74;k.orion(ox,H*1.03,u,t,{rimTop:'rgba(255,220,170,.85)',rimLow:'rgba(255,200,130,.85)'});k.lux(lxp,lyp,u,t,k.lerp(.85,1,k.sm(M,M+3,it)));
  /* quando Io riappare, una scia di luce va da Io al ragazzo: «la luce viaggia» */
  const tr=k.sm(14,15,it)*(1-k.sm(19,21,it));if(tr>0){const sx=GX-R*.45+R*.32*lerp2(2.2,3.6,e),sy=GY-R*.32*.1;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const u2=((i/40)+it*.3)%1,cx=lerp2(sx,lxp,u2),cy=lerp2(sy,lyp,u2)-Math.sin(u2*Math.PI)*H*.08;g.globalAlpha=tr*(1-Math.abs(u2-.5)*1.3);k.glow(cx,cy,H*.016,'255,240,200',.6)}g.restore()}
  const b=k.sm(M,M+1.5,it)*(1-k.sm(M+5,M+8,it));if(b>0){const tx=RX,ty=RY-H*.48;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<50;i++){const u2=((i/50)+it*.25)%1,cx=lerp2(lxp,tx,u2),cy=lerp2(lyp,ty,u2)-Math.sin(u2*Math.PI)*H*.1;g.globalAlpha=b*(1-Math.abs(u2-.5)*1.2);k.glow(cx,cy,H*.02,'255,215,130',.6)}g.restore()}
  g.save();g.globalAlpha*=.7;k.motes(slow,it,30,'255,220,160',733,.25,.8);g.restore();g.restore()}
}})();
window.PORTALE.prec='72_saturno';window.PORTALE.succ='74_k2';
