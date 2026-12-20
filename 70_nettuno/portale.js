/* Portale 70 · Nettuno → la luce è partita 4 ore fa; la sua storia comincia il 28 dicembre 1612, quando Galileo lo vede e lo prende per una stella.
   Video «spettacolare» (Galileo, STILE.md § 8 bis), con l'incontro breve. */
window.PORTALE={
n:'70',nome:'Nettuno',costellazione:'Costellazione dell’Aquario',distanza:'≈ 4 ore luce',scatto:'11 settembre 2022',scattoAnno:2022,
clip:{file:'../asset/70/scena.mp4',audio:'../asset/70/ambiente.m4a',x:[.3,.6]},
asset:'../asset/70/',fuoco:[.5,.496],zoom:3,spegni:false,
sottotitolo:'Il pianeta più lontano: la sua luce ha viaggiato solo quattro ore. Ma Galileo l’aveva già visto, senza saperlo.',
stelle:['In questa foto Nettuno è un puntino azzurro in mezzo alle stelle: sembra una stella anche lui.','Per riconoscerlo bisogna guardare per più notti: le stelle restano ferme, il pianeta si sposta.'],
anniFa:4/8766,luce:{n:4,unita:'ore',testo:'4 ore',nota:'prima dello scatto',ponte:'Ma la sua storia comincia prima'},dataArrivo:'28 dicembre 1612',arrivo:'Galileo vede Nettuno e non lo sa',etichettaArrivo:'La luce di Nettuno parte',
dove:{tipo:'mappa',box:[10.4,43.2,12.2,44.3],punto:[11.1,43.76],etichetta:'qui: vicino a Firenze',titolo:'Dove siamo',nota:'Siamo in Toscana, nel Granducato dei Medici.',nomi:[['Arno',10.75,43.68,'#bfe3ff'],['Firenze',11.36,43.8,'#3b2a1a'],['Pisa',10.5,43.7,'#3b2a1a']]},
capScena:'Galileo e la stellina',epoca:'dicembre 1612 · vicino a Firenze',
didascalie:['Dicembre 1612. Galileo, 48 anni, guarda Giove ogni notte con il cannocchiale e disegna le sue quattro lune.','Il 28 dicembre, accanto a Giove, disegna anche una stellina. Un mese dopo nota che si è spostata… e non ci pensa più.','Era Nettuno. Sarà scoperto 234 anni dopo, il 23 settembre 1846: quasi lo stesso giorno di calendario di questa foto.'],
incontro:{clip:[{file:'../asset/70/scena2.mp4',audio:'../asset/70/ambiente2.m4a',x:[.35,.55]}],durata:26,momento:9,capitolo:'La stellina',epoca:'gennaio 1613 · Galileo Galilei, 48 anni',
  didascalie:[[2.2,8.2,'Gennaio 1613: Galileo confronta i disegni di due notti. La stellina vicino a Giove non è più dov’era.']],
  battute:[[10.4,14,'personaggio','Questa stellina ieri era più in là. Le stelle non si muovono…'],[14.3,17.8,'ragazzo','L’aveva visto! L’aveva visto per primo!'],[18.1,22,'personaggio','Stella fissa. Scrivo così, e basta.']],
  citazione:{t0:22.4,t1:25.6,testo:'Stella fissa, scrive accanto al puntino. Era un pianeta.',fonte:'Dai quaderni di osservazione di Galileo, 1612–1613'}},
frase:['Le avevo viste tutte, quel giorno. Non ne avevo capita nessuna.','«L’aveva visto. Ma per scoprire una cosa bisogna anche capirla.»'],pagina:'547',capitolo:'Portale 70',
personaggi:{x:.15,u:.45,forma:.82,rimTop:'rgba(170,200,255,.85)',rimLow:'rgba(255,200,140,.85)'},
suono:{vento:.03,rombo:0,rumoreScena:['bandpass',1800,1600,4,.01,3,3]},
scienza:['Nettuno è a circa 4,3 miliardi di km: la sua luce (cioè la luce del Sole riflessa) arriva da noi in circa 4 ore.','Fu trovato il 23 settembre 1846 da Johann Galle a Berlino, nel punto calcolato da Urbain Le Verrier studiando i disturbi nell’orbita di Urano.','Nei disegni di Giove del 28 dicembre 1612 e del gennaio 1613 Galileo segna una «stella fissa» che era Nettuno. Lo si è capito solo nel 1980.'],
verifiche:['Nel settembre 2022 Nettuno era all’opposizione, a circa 28,9 unità astronomiche: la luce impiega circa 4 ore.','Le osservazioni di Galileo sono del 28 dicembre 1612 e del 27–28 gennaio 1613 (studio di Kowal e Drake, 1980). Il luogo esatto (Firenze o la villa delle Selve) è incerto: nel video «vicino a Firenze».','La «citazione» non è una frase di Galileo: riassume quello che segnò nel quaderno. Da sostituire con la trascrizione esatta se la si vuole.','Il dialogo è inventato (è il racconto del libro).'],
daDecidere:[]
};
window.SCENA=(()=>{
const lerp2=(a,b,u)=>a+(b-a)*u;
/* Galileo adulto, in piedi al cannocchiale, di profilo verso destra; look: 0 = all'oculare, 1 = si gira verso il ragazzo (a sinistra) */
function galileo(k,x,y,s,t,look,lx,ly){const{g}=k;const COL='#16121a';
  const body=new Path2D();[[.0,-.7],[-.09,-.62],[-.1,-.3],[-.14,0],[.12,0],[.09,-.32],[.09,-.62]].forEach(([a,b],i)=>i?body.lineTo(x+a*s,y+b*s):body.moveTo(x+a*s,y+b*s));body.closePath();g.fillStyle=COL;g.fill(body);
  g.save();g.clip(body);const gr=g.createRadialGradient(lx,ly,0,lx,ly,s*.9);gr.addColorStop(0,'rgba(255,200,120,.16)');gr.addColorStop(1,'rgba(255,170,90,0)');g.fillStyle=gr;g.fillRect(x-s,y-s,s*2,s*1.1);g.restore();
  g.strokeStyle='rgba(170,195,255,.35)';g.lineWidth=2;g.beginPath();g.moveTo(x+.09*s,y-.62*s);g.lineTo(x+.1*s,y-.32*s);g.lineTo(x+.12*s,y);g.stroke();
  g.lineCap='round';g.strokeStyle=COL;g.lineWidth=s*.05;g.beginPath();g.moveTo(x+.04*s,y-.6*s);g.quadraticCurveTo(x+.14*s,y-.5*s,x+.2*s,lerp2(y-.62*s,y-.45*s,look));g.stroke();
  g.fillStyle='rgba(240,228,205,.9)';g.fillRect(x-.06*s,y-.7*s,.13*s,.025*s);
  const tilt=lerp2(.25,-.5,look);g.save();g.translate(x+.01*s,y-.72*s);g.scale(lerp2(1,-1,k.sm(.3,.7,look)),1);g.rotate(tilt*(look>.5?-1:1)*.4);
  g.fillStyle=COL;g.beginPath();g.ellipse(0,-.08*s,.065*s,.08*s,0,0,k.TAU);g.fill();g.beginPath();g.moveTo(.05*s,-.1*s);g.lineTo(.085*s,-.07*s);g.lineTo(.06*s,-.06*s);g.fill();
  /* barba */
  g.beginPath();g.moveTo(-.02*s,-.04*s);g.quadraticCurveTo(.03*s,.06*s,.07*s,-.03*s);g.fill();
  g.fillStyle='rgba(255,196,130,.6)';g.beginPath();g.ellipse(.045*s,-.08*s,.018*s,.03*s,0,0,k.TAU);g.fill();
  g.fillStyle='rgba(255,220,170,.95)';g.beginPath();g.arc(.04*s,-.095*s,Math.max(1.1,.006*s),0,k.TAU);g.fill();g.restore()}
function cannocchiale(k,x,y,s,ang){const{g}=k;g.strokeStyle='#100c10';g.lineWidth=s*.012;g.beginPath();g.moveTo(x,y);g.lineTo(x-s*.08,y+s*.42);g.moveTo(x,y);g.lineTo(x+s*.08,y+s*.42);g.moveTo(x,y);g.lineTo(x,y+s*.42);g.stroke();
  g.save();g.translate(x,y);g.rotate(ang);g.fillStyle='#5a3a22';g.fillRect(-s*.16,-s*.022,s*.5,s*.044);g.fillStyle='#3a2414';g.fillRect(-s*.2,-s*.016,s*.06,s*.032);g.fillStyle='#c8a060';for(const q of[-.05,.12,.28])g.fillRect(s*q,-s*.024,s*.012,s*.048);g.restore()}
/* Giove con le quattro lune e la «stellina» */
function giove(k,x,y,r,t,nep){const{g}=k;k.glow(x,y,r*3,'255,230,190',.25);g.fillStyle='#fff2da';g.beginPath();g.arc(x,y,r,0,k.TAU);g.fill();
  for(const[d,ph]of[[2.2,.3],[3.4,1.8],[5.2,4.1],[8,2.6]]){const mx=x+Math.cos(t*.05+ph)*d*r;g.fillStyle='#f4f0ff';g.beginPath();g.arc(mx,y,Math.max(1,r*.22),0,k.TAU);g.fill()}
  if(nep){k.glow(x+r*11,y-r*1.6,r*1.4,'150,190,255',.4*nep);g.fillStyle=`rgba(200,225,255,${nep})`;g.beginPath();g.arc(x+r*11,y-r*1.6,Math.max(1,r*.25),0,k.TAU);g.fill()}}
function notte(k,t,cx){const{g,W,H}=k;k.sky([[0,'#03061a'],[.55,'#0c1638'],[.85,'#1c2a4c'],[1,'#2b3550']],.8);k.stars(t,300,.7,cx,700,1);k.milkyWay(cx,701,.05)}
function colline(k,cam,col){const{W,H}=k;k.ridge(x=>.64-.05*Math.sin(x*2.6+.5)-.02*Math.sin(x*9),col,cam(.1),4)}
/* il quaderno con i disegni: Giove, le lune, la stellina */
function quaderno(k,x,y,s,a,nep){const{g}=k;g.fillStyle='#1a1216';g.fillRect(x-s*.2,y+s*.95,s*1.8,s*.08);g.fillRect(x-s*.1,y+s,s*.06,s*1.2);g.fillRect(x+s*1.45,y+s,s*.06,s*1.2);if(a<=0)return;g.save();g.globalAlpha*=a;g.fillStyle='#e8dcc0';g.fillRect(x,y,s*1.4,s);g.strokeStyle='rgba(90,60,40,.4)';g.lineWidth=1;for(let i=1;i<4;i++){g.beginPath();g.moveTo(x+s*.05,y+i*s*.25);g.lineTo(x+s*1.35,y+i*s*.25);g.stroke()}
  g.fillStyle='#3a2414';for(let r=0;r<3;r++){const yy=y+s*(.14+r*.25);g.beginPath();g.arc(x+s*.55,yy,s*.035,0,k.TAU);g.fill();for(const d of[-.3,-.16,.14,.24])if((r+d*10)%3>.6){g.beginPath();g.arc(x+s*(.55+d),yy,s*.012,0,k.TAU);g.fill()}}
  if(nep>0){g.globalAlpha*=nep;g.fillStyle='#1a1a6a';g.beginPath();g.arc(x+s*1.15,y+s*.1,s*.014,0,k.TAU);g.fill();g.beginPath();g.arc(x+s*1.05,y+s*.6,s*.014,0,k.TAU);g.fill();g.strokeStyle='rgba(160,40,40,.9)';g.lineWidth=1.5;g.beginPath();g.arc(x+s*1.05,y+s*.6,s*.05,0,k.TAU);g.stroke()}g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;notte(k,t,cam(.05));
  const JX=W*.62+cam(.08),JY=H*.2,nep=k.sm(7,9,st);giove(k,JX,JY,H*.008,t,nep);
  if(nep>0&&st<15){const p=.6+.4*Math.sin(st*4);g.strokeStyle=`rgba(150,200,255,${.5*nep*p})`;g.lineWidth=1.5;g.beginPath();g.arc(JX+H*.088,JY-H*.013,H*.02,0,k.TAU);g.stroke()}
  colline(k,cam,'#121624');
  /* la villa sulla collina e la terrazza */
  const VX=W*.7+cam(.25);g.fillStyle='#16141e';g.fillRect(VX-W*.12,H*.56,W*.24,H*.14);g.beginPath();g.moveTo(VX-W*.13,H*.56);g.lineTo(VX,H*.5);g.lineTo(VX+W*.13,H*.56);g.fill();g.fillRect(VX+W*.06,H*.44,W*.03,H*.12);
  for(let i=0;i<5;i++){g.fillStyle=i==2?'rgba(255,200,120,.85)':'rgba(255,200,120,.25)';g.fillRect(VX-W*.1+i*W*.045,H*.6,W*.015,H*.03)}
  for(let i=0;i<6;i++){const x=W*(.08+i*.07)+cam(.3);g.fillStyle='#0c0e16';g.beginPath();g.moveTo(x,H*.7);g.quadraticCurveTo(x-W*.012,H*.6,x,H*.5-H*.02*(i%3));g.quadraticCurveTo(x+W*.012,H*.6,x,H*.7);g.fill()}
  g.fillStyle='#0e0f16';g.fillRect(0,H*.7,W,H*.3);
  const GX=W*.56+cam(.45),GY=H*.9;cannocchiale(k,GX+H*.1,GY-H*.42,H*.5,-.62);g.save();g.globalCompositeOperation='lighter';k.glow(GX-H*.12,GY-H*.08,H*.15*(.9+.1*Math.sin(t*11)),'255,180,90',.35);g.restore();
  g.fillStyle='#e8a050';g.fillRect(GX-H*.13,GY-H*.12,H*.02,H*.04);galileo(k,GX,GY,H*.5,t,0,GX-H*.12,GY-H*.1);
  quaderno(k,W*.34+cam(.5),H*.74,H*.1,k.sm(3,4.5,st),nep);
  g.fillStyle='#07080e';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.2;k.motes(t,st,30,'200,215,255',702,.2,.6);g.restore()},
primoPiano(k,t,st,cam){},
incontro(k,t,it,cam){const{g,W,H}=k;const M=9,slow=it<M?t:it<M+5?t-(it-M)*.8:t-4;const Z=1+.06*k.ease(k.cl(it/24,0,1));g.save();g.translate(W*.55,H*.55);g.scale(Z,Z);g.translate(-W*.55,-H*.55);
  notte(k,slow,cam(.05));const JX=W*.6+cam(.1),JY=H*.3;giove(k,JX,JY,H*.014,slow,1);
  /* il confronto: la stellina che si sposta tra due notti */
  const cmp=k.sm(1.6,3,it)*(1-k.sm(8,9,it));if(cmp>0){const nx=JX+H*.154,ny=JY-H*.022,ox=nx-H*.06,oy=ny+H*.03,ph=(Math.sin(it*2.2)+1)/2;g.save();g.globalAlpha=cmp;g.setLineDash([4,4]);g.strokeStyle='rgba(255,236,200,.8)';g.lineWidth=1.4;g.beginPath();g.arc(ox,oy,H*.018,0,k.TAU);g.stroke();g.setLineDash([]);
    g.strokeStyle='rgba(150,200,255,.9)';g.beginPath();g.arc(nx,ny,H*.022,0,k.TAU);g.stroke();g.beginPath();g.moveTo(ox+H*.016,oy-H*.008);g.lineTo(nx-H*.02,ny+H*.01);g.stroke();
    k.text('27 gennaio',ox,oy+H*.05,`600 ${H*.022}px Manrope,system-ui,sans-serif`,'#ffffff',cmp*(1-ph*.5),'center');k.text('28 gennaio',nx+H*.02,ny-H*.04,`600 ${H*.022}px Manrope,system-ui,sans-serif`,'#bfe3ff',cmp*(.5+ph*.5),'center');g.restore()}
  colline(k,cam,'#10131f');g.fillStyle='#120f16';g.fillRect(0,H*.76,W,H*.24);g.fillStyle='rgba(255,200,140,.1)';g.fillRect(0,H*.76,W,2);
  const look=k.ease(k.sm(M-.8,M+1.2,it)),GX=W*.68+cam(.6),GY=H*.95,LX=GX-H*.14,LY=GY-H*.14;
  cannocchiale(k,GX+H*.12,GY-H*.5,H*.62,-.62);g.save();g.globalCompositeOperation='lighter';k.glow(LX,LY,H*.2*(.9+.1*Math.sin(t*11)),'255,180,90',.4);g.restore();g.fillStyle='#e8a050';g.fillRect(LX-H*.012,LY-H*.02,H*.024,H*.05);
  galileo(k,GX,GY,H*.62,t,look,LX,LY);quaderno(k,W*.4+cam(.6),H*.72,H*.09,1,1);
  const ox=W*.2+cam(1),u=H*.42,lxp=ox+u*.33,lyp=H*1.03-u*.74;k.orion(ox,H*1.03,u,t,{rimTop:'rgba(170,200,255,.8)',rimLow:'rgba(255,200,130,.85)'});k.lux(lxp,lyp,u,t,k.lerp(.82,1,k.sm(M,M+3,it)));
  const b=k.sm(M,M+1.5,it)*(1-k.sm(M+5,M+8,it));if(b>0){const tx=GX,ty=GY-H*.48;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<50;i++){const u2=((i/50)+it*.25)%1,cx=lerp2(lxp,tx,u2),cy=lerp2(lyp,ty,u2)-Math.sin(u2*Math.PI)*H*.1;g.globalAlpha=b*(1-Math.abs(u2-.5)*1.2);k.glow(cx,cy,H*.02,'255,215,130',.6)}g.restore()}
  g.save();g.globalAlpha*=.7;k.motes(slow,it,30,'255,220,160',703,.25,.8);g.restore();g.restore()}
}})();
window.PORTALE.prec='69_luna_cinerea';window.PORTALE.succ='71_urano';
