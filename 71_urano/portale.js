/* Portale 71 · Urano → la luce è partita meno di 3 ore fa; la storia: Bath, 13 marzo 1781, William Herschel trova un pianeta nuovo */
window.PORTALE={
n:'71',nome:'Urano',costellazione:'Costellazione dell’Ariete',distanza:'≈ 2,6 ore luce',scatto:'novembre 2022',scattoAnno:2022,
asset:'../asset/71/',fuoco:[.505,.504],zoom:2.6,spegni:false,
sottotitolo:'Un pianeta che nessuno, dalla preistoria, aveva mai visto: lo trova un musicista dal giardino di casa.',
stelle:['Al telescopio Urano non è un puntino: è un piccolo disco verde-azzurro.','È questo che lo tradisce. Le stelle, anche ingrandite, restano punti.'],
anniFa:2.6/8766,luce:{n:2.6,unita:'ore',testo:'2,6 ore',nota:'prima dello scatto',ponte:'Ma la sua storia comincia prima'},dataArrivo:'13 marzo 1781',arrivo:'Herschel trova un pianeta nuovo',etichettaArrivo:'La luce di Urano parte',
dove:{tipo:'mappa',box:[-5.8,50.0,1.8,53.2],punto:[-2.366,51.384],etichetta:'qui: Bath, in Inghilterra',titolo:'Dove siamo',nota:'Sono i confini di oggi.',nomi:[['Londra',-.12,51.5,'#3b2a1a'],['Galles',-3.6,52.3,'#3b2a1a'],['Manica',-2.4,50.3,'#bfe3ff']]},
capScena:'Il pianeta nuovo',epoca:'13 marzo 1781 · Bath, Inghilterra',
didascalie:['13 marzo 1781, Bath, Inghilterra. William Herschel, musicista e astronomo, guarda il cielo dal giardino di casa con un telescopio costruito da lui.','Vede una «stella» che non è un puntino ma un dischetto. Pensa a una cometa. È un pianeta nuovo: il primo scoperto dalla preistoria.','Lo chiameranno Urano. Sua sorella Caroline, che scrive ogni osservazione, diventerà una grande cacciatrice di comete.'],
frase:['«Un pianeta… dal giardino di casa?»','«Come tuo padre. Basta guardare più a lungo degli altri.»'],pagina:'…',capitolo:'Portale 71',
personaggi:{x:.15,u:.45,forma:.82,rimTop:'rgba(170,210,220,.85)',rimLow:'rgba(255,200,140,.85)'},
suono:{vento:.05,rombo:0,rumoreScena:['bandpass',1500,1300,3,.012,3,3]},
scienza:['Nel novembre 2022 Urano era a circa 2,8 miliardi di km: la sua luce arrivava in circa 2 ore e 35 minuti. Gira intorno al Sole in 84 anni, coricato su un fianco.','Herschel lo vide con un telescopio a specchio di 7 piedi (circa 2 metri), costruito da lui, dal giardino della sua casa al numero 19 di New King Street, a Bath.','Caroline Herschel scoprì otto comete e fu la prima donna pagata come astronoma.'],
verifiche:['La data esatta dello scatto non è nota: si usa novembre 2022, il mese dell’opposizione (9 novembre 2022), quando Urano era a circa 18,6 unità astronomiche, cioè circa 2,6 ore luce. Il piano diceva aprile 2022 e 2,7 ore, ma in aprile Urano era vicino al Sole e quasi invisibile.','La scoperta è del 13 marzo 1781; Herschel la annunciò come una cometa. Il nome Urano fu proposto da Johann Bode.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
function riflettore(k,x,y,s,ang){const{g}=k;/* il telescopio a specchio di 7 piedi sul suo cavalletto di legno */
  g.strokeStyle='#2a1e16';g.lineWidth=s*.014;g.beginPath();g.moveTo(x-s*.25,y);g.lineTo(x,y-s*.75);g.lineTo(x+s*.25,y);g.moveTo(x-s*.12,y-s*.35);g.lineTo(x+s*.12,y-s*.35);g.stroke();
  g.save();g.translate(x,y-s*.55);g.rotate(ang);g.fillStyle='#3a2c22';g.fillRect(-s*.45,-s*.05,s*.95,s*.1);g.fillStyle='#c8a060';g.fillRect(s*.4,-s*.055,s*.03,s*.11);g.fillRect(-s*.45,-s*.055,s*.03,s*.11);g.fillStyle='#d8b070';g.fillRect(s*.32,-s*.09,s*.03,s*.04);g.restore()}
function schiera(k,cam,st){const{g,W,H}=k;/* le case georgiane di pietra chiara, a schiera */
  const y=H*.66;g.fillStyle='#1a1a22';g.fillRect(-W*.05+cam(.2),y-H*.3,W*1.1,H*.3);for(let i=0;i<14;i++){const x=W*(.0+i*.075)+cam(.2);g.fillStyle='#14141a';g.fillRect(x,y-H*.34,W*.012,H*.04);
    for(let r=0;r<3;r++){const on=((i*7+r*3)%5)==0;g.fillStyle=on?`rgba(255,205,130,${.7+.2*Math.sin(st*.4+i)})`:'rgba(0,0,0,.35)';g.fillRect(x+W*.02,y-H*(.26-r*.08),W*.022,H*.05)}}
  /* la torre dell'abbazia */
  const AX=W*.86+cam(.15);g.fillStyle='#16161e';g.fillRect(AX,y-H*.48,W*.05,H*.48);for(let i=0;i<4;i++)g.fillRect(AX+i*W*.014,y-H*.51,W*.007,H*.03)}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#03061a'],[.55,'#0c1636'],[.85,'#1c2846'],[1,'#2a3048']],.75);k.stars(t,300,.6,cam(.05),710,1);k.milkyWay(cam(.05),711,.04);
  /* Urano: una «stella» che non è un punto */
  const UX=W*.62+cam(.07),UY=H*.18;k.glow(UX,UY,H*.02,'170,230,220',.5);g.fillStyle='#bff0e6';g.beginPath();g.arc(UX,UY,H*.0045,0,k.TAU);g.fill();
  const lz=k.sm(8,9.5,st)*(1-k.sm(15.5,16.5,st));if(lz>0){const LX=W*.74,LY=H*.3,R=H*.11;g.save();g.globalAlpha=lz;g.strokeStyle='rgba(255,210,122,.5)';g.lineWidth=1.2;g.setLineDash([3,4]);g.beginPath();g.moveTo(UX,UY);g.lineTo(LX-R*.7,LY-R*.7);g.stroke();g.setLineDash([]);
    g.fillStyle='rgba(2,4,14,.95)';g.beginPath();g.arc(LX,LY,R,0,k.TAU);g.fill();g.save();g.clip();k.seed(712);for(let i=0;i<10;i++){const sx=LX+(k.rnd()-.5)*R*1.7,sy=LY+(k.rnd()-.5)*R*1.7;g.fillStyle='#f0f4ff';g.beginPath();g.arc(sx,sy,1.2,0,k.TAU);g.fill()}
    const gr=g.createRadialGradient(LX-R*.05,LY-R*.05,0,LX,LY,R*.22);gr.addColorStop(0,'#d8fff4');gr.addColorStop(1,'#6ab8b0');g.fillStyle=gr;g.beginPath();g.arc(LX,LY,R*.2,0,k.TAU);g.fill();g.restore();
    g.strokeStyle='rgba(255,210,122,.85)';g.lineWidth=2.5;g.beginPath();g.arc(LX,LY,R,0,k.TAU);g.stroke();k.text('un dischetto, non un punto',LX,LY+R+H*.04,`600 ${H*.024}px Manrope,system-ui,sans-serif`,'#ffffff',lz*k.sm(10,11,st),'center');g.restore()}
  schiera(k,cam,st);g.fillStyle='#10120e';g.fillRect(0,H*.66,W,H*.34);
  /* il giardino: il muretto, il telescopio, William all'oculare, Caroline al tavolo con la candela */
  g.fillStyle='#1c1a16';g.fillRect(0,H*.7,W,H*.03);
  const TX=W*.66+cam(.45),TY=H*.95,s=H*.5;riflettore(k,TX,TY,s,-.55);
  const ex=TX+Math.cos(-.55)*s*.33-Math.sin(-.55)*s*.08,ey=TY-s*.55+Math.sin(-.55)*s*.33-s*.08;
  g.fillStyle='#1e1812';g.fillRect(TX+s*.36,TY-H*.06,H*.12,H*.06);const w=k.umano(TX+s*.48,TY-H*.06,H*.34,t,{dir:-1,china:.15,a1:[2.0,.4],a2:[1.7,.5],veste:.6,capelli:.6,col:'#16121a',rim:'rgba(255,205,140,.85)'});
  const CX=W*.42+cam(.45),f=.9+.1*Math.sin(t*12);g.fillStyle='#1e1612';g.fillRect(CX-H*.09,H*.84,H*.18,H*.015);g.fillRect(CX-H*.08,H*.855,H*.012,H*.1);g.fillRect(CX+H*.07,H*.855,H*.012,H*.1);
  g.save();g.globalCompositeOperation='lighter';k.glow(CX+H*.05,H*.82,H*.14*f,'255,180,90',.5);g.restore();g.fillStyle='#f0e6d0';g.fillRect(CX+H*.045,H*.81,H*.008,H*.03);g.fillStyle='#e8dcc0';g.fillRect(CX-H*.06,H*.83,H*.08,H*.01);
  k.umano(CX-H*.1,H*.95,H*.27,t,{dir:1,seduto:1,china:.35,a1:[.9,.6],a2:[.8+.12*Math.sin(st*5),.6],veste:1,capelli:1,col:'#1a1218',rim:'rgba(255,190,120,.9)'});
  g.fillStyle='#07080a';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.2;k.motes(t,st,30,'210,225,255',713,.2,.6);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.05,t,'#05070a',40,3)}
}})();
window.PORTALE.prec='70_nettuno';window.PORTALE.succ='72_saturno';
