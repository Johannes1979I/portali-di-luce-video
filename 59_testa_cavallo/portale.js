/* Portale 59 · IC 434 Testa di Cavallo → novembre 643: l'Editto di Rotari, la prima legge scritta dei Longobardi (Pavia) */
window.PORTALE={
n:'59',nome:'IC 434 Testa di Cavallo',costellazione:'Costellazione di Orione',distanza:'≈ 1.382 anni luce (stima incerta)',scatto:'28 novembre 2025',scattoAnno:2025,
clip:{file:'../asset/59/scena.mp4',audio:'../asset/59/ambiente.m4a',x:.52},
asset:'../asset/59/',fuoco:[.505,.49],zoom:2.4,
sottotitolo:'Dalla Testa di Cavallo a Pavia, dove un re longobardo fa scrivere le leggi del suo popolo.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Testa di Cavallo: una nube di polvere scura, davanti a una cortina di gas rosso. Ha davvero la forma di un cavallo.'],
anniFa:1382,dataArrivo:'novembre 643',arrivo:'L’Editto di Rotari',etichettaArrivo:'La luce della Testa di Cavallo parte',
dove:{tipo:'mappa',box:[7.8,44.4,10.6,46.2],punto:[9.16,45.19],etichetta:'qui: Pavia',titolo:'Dove siamo',nota:'Sono i confini di oggi.',nomi:[['Ticino',8.8,45.5,'#bfe3ff'],['Po',9.6,45.05,'#bfe3ff'],['Milano',9.19,45.46,'#3b2a1a']]},
capScena:'L’Editto di Rotari',epoca:'novembre 643 · Pavia',
didascalie:['Pavia è la capitale del regno dei Longobardi. Il re Rotari fa mettere per iscritto, in latino, le leggi del suo popolo: 388 capitoli.','Le leggi vengono lette davanti all’assemblea dei guerrieri. Per approvarle, battono le lance sugli scudi: è il «gairethinx».','Per i torti un prezzo c’era già, ma spesso non bastava. Rotari lo alza, perché chi lo accetta rinunci alla vendetta. E adesso è scritto: domani sarà uguale a oggi.'],
frase:['Un rumore che cancella, uno che sveglia. E questo: quello che dice sì.','«Rumoroso. Ma funzionava.»'],pagina:'491',capitolo:'Portale 59',
personaggi:{x:.15,u:.45,forma:.72,nascosti:true,rimTop:'rgba(255,190,130,.95)',rimLow:'rgba(255,205,150,.9)'},
suono:{vento:.05,rombo:0,rumoreScena:['bandpass',1800,1600,2,.02,3,3]},
scienza:['La Testa di Cavallo (Barnard 33) è una nube di polvere fredda davanti alla nebulosa a emissione IC 434, in Orione. È una delle immagini più famose del cielo.','L’Editto di Rotari fu promulgato il 22 novembre 643 a Pavia. È la prima raccolta scritta delle leggi dei Longobardi.','Al posto della faida (la vendetta tra famiglie) l’Editto fissa un prezzo per ogni offesa, più alto di prima; per la vita di un uomo è il guidrigildo, che cambia con il suo rango.'],
verifiche:['Regola delle distanze incerte: le stime per la Testa di Cavallo vanno da circa 1.300 a 1.500 anni luce. Con 1.382 anni luce la luce parte nel novembre del 643, il mese dell’Editto: nel video è indicato come «stima incerta».','Il gairethinx (approvazione con le armi) è citato nell’Editto stesso, capitolo 386; come si svolgesse di preciso si discute ancora.','Lux qui ha l’aspetto di un bambino longobardo (dallo storyboard): figura di luce, senza volto.'],
daDecidere:[]
};
window.SCENA=(()=>{
/* Lux prende l'aspetto di un bambino longobardo: tunica corta, capelli lunghi, fatto di luce */
function bambino(k,ox,u,t,a){const{g,H}=k;const x=ox+u*.42,y=H*1.03,s=u*.66;if(a<=0)return;g.save();g.globalAlpha*=a;
  g.save();g.globalCompositeOperation='lighter';k.glow(x,y-s*.55,s*.6,'255,220,160',.28);g.restore();
  k.umano(x,y,s,t,{dir:-1,china:-.05,a1:[.2,.2],a2:[.5+.1*Math.sin(t*.9),.3],veste:.55,capelli:.95,col:'rgba(255,230,190,.6)',rim:'rgba(255,250,236,.95)'});g.restore();k.lux(x,y-s*.58,u*.55,t,.2*a)}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#2a3458'],[.5,'#7a6e88'],[.82,'#d8987a'],[1,'#f0b88a']],.6);
  g.save();g.globalAlpha=.6;k.cloudBand(.3,.05,'rgba(120,110,140,.8)',cam(.06),st,590,14);g.restore();
  /* il palazzo regio e le chiese di Pavia */
  g.fillStyle='#3a3040';g.fillRect(W*.45,H*.36,W*.3,H*.24);g.beginPath();g.moveTo(W*.44,H*.36);g.lineTo(W*.6,H*.28);g.lineTo(W*.76,H*.36);g.fill();for(let i=0;i<6;i++){g.fillStyle='rgba(255,180,110,.75)';g.fillRect(W*(.48+i*.045),H*.42,W*.012,H*.04)}
  g.fillStyle='#342a38';g.fillRect(W*.82,H*.24,W*.05,H*.36);g.beginPath();g.moveTo(W*.815,H*.24);g.lineTo(W*.845,H*.19);g.lineTo(W*.875,H*.24);g.fill();g.fillRect(W*.2,H*.4,W*.14,H*.2);
  g.fillStyle='#4a4030';g.fillRect(0,H*.6,W,H*.4);
  /* l'assemblea: guerrieri con lance e scudi tondi */
  const beat=Math.max(0,Math.sin(st*7))*k.sm(8,9,st)*(1-k.sm(15.5,16.5,st));
  for(let i=0;i<9;i++){const x=W*(.36+i*.07)+cam(.45),y=H*(.86+.03*(i%2)),r=k.umano(x,y,H*(.22+.02*(i%2)),t,{dir:i<4?1:-1,china:.05,a1:[2.5+.25*beat,.2],a2:[1.1,.4],veste:.55,capelli:.9,col:'#1e1814',rim:'rgba(255,190,130,.85)'});
    g.strokeStyle='#5a4a32';g.lineWidth=2;g.beginPath();g.moveTo(r.mano1[0],r.mano1[1]+H*.1);g.lineTo(r.mano1[0]+(i<4?1:-1)*H*.02,r.mano1[1]-H*.14);g.stroke();g.fillStyle='#c8c0b0';g.beginPath();g.moveTo(r.mano1[0]+(i<4?1:-1)*H*.02,r.mano1[1]-H*.17);g.lineTo(r.mano1[0]+(i<4?1:-1)*H*.026,r.mano1[1]-H*.13);g.lineTo(r.mano1[0]+(i<4?1:-1)*H*.014,r.mano1[1]-H*.13);g.fill();
    g.fillStyle=['#7a3a22','#3a4a6a','#6a5a2a'][i%3];g.beginPath();g.arc(r.mano2[0],r.mano2[1],H*.04,0,k.TAU);g.fill();g.fillStyle='#c8a050';g.beginPath();g.arc(r.mano2[0],r.mano2[1],H*.01,0,k.TAU);g.fill()}
  if(beat>.85){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<9;i++)k.glow(W*(.36+i*.07)+cam(.45),H*.72,H*.03,'255,220,160',.4);g.restore()}
  /* il re sul palco e il notaio che legge la pergamena */
  const KX=W*.6+cam(.4);g.fillStyle='#2a2028';g.fillRect(KX-H*.15,H*.64,H*.3,H*.04);
  const kr=k.umano(KX+H*.06,H*.64,H*.26,t,{dir:-1,china:-.05,a1:[.3,.2],a2:[.4,.2],veste:1,capelli:.9,col:'#2a1a22',rim:'rgba(255,200,140,.95)'});g.fillStyle='#e0b040';g.fillRect(kr.testa[0]-H*.018,kr.testa[1]-H*.03,H*.036,H*.012);
  const nr=k.umano(KX-H*.08,H*.64,H*.22,t,{dir:1,china:.2,a1:[1.4,.6],a2:[1.5,.6],veste:1,capelli:.6,col:'#221a1e',rim:'rgba(255,200,140,.9)'});
  const unr=k.sm(1,4,st);g.fillStyle='#e8dcc0';g.fillRect(nr.mano1[0]-H*.005,nr.mano1[1]-H*.01,H*.05,H*(.02+.06*unr));
  /* il ragazzo, e Lux bambino longobardo */
  const ox=W*.15+cam(1),u=H*.45,mf=k.ease(k.sm(2,6,st));k.orion(ox,H*1.03,u,t,{rimTop:'rgba(255,190,130,.95)',rimLow:'rgba(255,205,150,.9)'});if(mf<1)k.lux(ox+u*.33,H*1.03-u*.74,u,t,.72*(1-mf));bambino(k,ox,u,t,mf);
  g.save();g.globalAlpha=.25;g.globalCompositeOperation='lighter';k.motes(t,st,30,'255,190,130',591,.5,.8);g.restore()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='58_medusa';window.PORTALE.succ='60_manubrio';
