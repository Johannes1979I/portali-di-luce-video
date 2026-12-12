/* Portale 47 · Sh2-140 → circa 900 a.C.: l'Italia villanoviana, da cui nasceranno gli Etruschi */
window.PORTALE={
n:'47',nome:'Sh2-140',costellazione:'Costellazione di Cefeo',distanza:'≈ 3.000 anni luce (stima incerta)',scatto:'6 agosto 2024',scattoAnno:2024,
clip:{file:'../asset/47/scena.mp4',audio:'../asset/47/ambiente.m4a',x:[.4,.72]},
asset:'../asset/47/',fuoco:[.5,.481],zoom:2,
sottotitolo:'Da una nube di Cefeo a un’altura di tufo in Etruria, dove vivono i nonni degli Etruschi.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta Sh2-140: il bordo di una nube scura, acceso da stelle che stanno nascendo al suo interno.'],
anniFa:3000,arrivo:'Età del ferro: la luce di Sh2-140 parte',etichettaArrivo:'La luce di Sh2-140 parte',
dove:{tipo:'mappa',box:[9.4,40.9,14.2,44.6],punto:[11.76,42.25],etichetta:'qui: Tarquinia (Lazio)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Tirreno',10.4,42.1,'#bfe3ff'],['Roma',12.55,41.75,'#3b2a1a'],['Etruria',11.3,43.2,'#3b2a1a']]},
capScena:'I villaggi di capanne',epoca:'circa 900 a.C. · Etruria',
didascalie:['In Italia centrale, sulle alture di tufo dell’Etruria, nascono grandi villaggi di capanne. Chiamiamo questa cultura «villanoviana».','Si lavorano il ferro e il bronzo. Le ceneri dei morti si mettono in urne a forma di capanna: piccole copie delle loro case.','Da questi villaggi, in pochi secoli, nasceranno le città degli Etruschi: Tarquinia, Veio, Cerveteri.'],
frase:['«Urne a forma di casa…»','«Per non lasciare nessuno senza una casa. Sono i nonni degli Etruschi.»'],pagina:'376',capitolo:'Portale 47',
personaggi:{x:.15,u:.45,forma:.72,rimTop:'rgba(255,200,150,.95)',rimLow:'rgba(255,215,170,.9)'},
suono:{vento:.06,rombo:0,rumoreScena:['bandpass',3000,2800,3.5,.014,3,3]},
scienza:['La cultura villanoviana (circa 900–720 a.C.) prende il nome da Villanova di Castenaso, vicino a Bologna, dove fu scoperta nel 1853. È la prima fase della civiltà etrusca.','I villaggi sorgevano su pianori di tufo facili da difendere, gli stessi dove poi nasceranno le città etrusche.','Le «urne a capanna» riproducono le case del tempo: pareti di rami e argilla, tetto di paglia con le travi incrociate sul colmo.'],
verifiche:['Regola delle distanze incerte: si usa il valore, dentro le stime pubblicate, che porta all’evento; nel video è indicato come «stima incerta». La forbice va ricontrollata sulle fonti prima della stampa.','Sh2-140 è indicata a circa 3.000 anni luce: la luce parte intorno al 975 a.C., all’inizio dell’età del ferro in Italia.','La scena (fabbro, urna, capanne) è ricostruita liberamente dai reperti.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const hx2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,u)=>{const A=hx2(a),B=hx2(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')+')'};
function capanna(k,x,y,s,col,roof,lit){const{g}=k;g.fillStyle=col;g.beginPath();g.ellipse(x,y-s*.2,s*.5,s*.2,0,Math.PI,0);g.lineTo(x+s*.5,y);g.lineTo(x-s*.5,y);g.fill();
  g.fillStyle=roof;g.beginPath();g.moveTo(x-s*.6,y-s*.25);g.lineTo(x,y-s*.95);g.lineTo(x+s*.6,y-s*.25);g.fill();g.strokeStyle=roof;g.lineWidth=Math.max(1.5,s*.03);g.beginPath();g.moveTo(x-s*.12,y-s*1.08);g.lineTo(x+s*.04,y-s*.9);g.moveTo(x+s*.12,y-s*1.08);g.lineTo(x-s*.04,y-s*.9);g.stroke();
  if(lit){g.fillStyle=lit;g.fillRect(x-s*.08,y-s*.3,s*.16,s*.3)}}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const d=k.sm(4,16,st);
  k.sky([[0,'#405a8a'],[.5,'#b0a4b0'],[.82,'#f0b088'],[1,'#ffd09c']],.58);g.save();g.globalAlpha=d*.7;k.sky([[0,'#0a1032'],[.6,'#2e2a50'],[1,'#7a4a50']],.58);g.restore();
  g.save();g.globalAlpha=k.sm(9,16,st);k.stars(t,260,.5,cam(.05),470,1);g.restore();
  k.sun(W*.15+cam(.1),H*(.52+.08*k.sm(0,12,st)),H*.035,'255,236,200','255,160,90',1-k.sm(8,12,st));
  k.ridge(x=>.56-.03*Math.sin(x*2.4+.8)-.01*Math.sin(x*11),mix('#6a7090','#141630',d),cam(.08));
  /* il pianoro di tufo con le pareti a picco */
  g.fillStyle=mix('#a86a3a','#2a1a1a',d);g.beginPath();g.moveTo(W*.22,H*.7);g.lineTo(W*.26,H*.63);g.lineTo(W*1.05,H*.62);g.lineTo(W*1.05,H*.78);g.lineTo(W*.22,H*.8);g.fill();
  g.fillStyle=mix('#7a8a52','#1a2018',d);g.fillRect(W*.25,H*.6,W*.8,H*.03);
  for(let i=0;i<12;i++){g.fillStyle=`rgba(0,0,0,${.12+.05*(i%3)})`;g.fillRect(W*(.27+i*.065),H*.635,W*.012,H*.13)}
  for(let i=0;i<8;i++){const x=W*(.32+i*.085)+cam(.25),s=H*(.08+.02*(i%2));capanna(k,x,H*.61,s,mix('#8a6a44','#1c1820',d),mix('#a88a50','#24202a',d),`rgba(255,170,90,${.15+.6*d})`);if(i%3==0){g.save();g.globalAlpha=.25;k.plume(x,H*.61-s*.9,st+i,10,.04,.1,.2,471+i);g.restore()}}
  for(let i=0;i<10;i++)k.broadleaf(W*(i*.1)+cam(.35),H*.82,H*(.08+.03*(i%3)),i*.4,t,mix('#3a4a2a','#0c100c',d));
  g.fillStyle=mix('#4a5228','#0e100c',d);g.fillRect(0,H*.8,W,H*.2);
  /* il fabbro: batte il ferro all'incudine */
  const FX=W*.56+cam(.55),FY=H*.92,hit=Math.max(0,Math.sin(st*4.6)),f=.85+.15*Math.sin(t*10);
  g.save();g.globalCompositeOperation='lighter';k.glow(FX+H*.12,FY-H*.04,H*.25*f,'255,140,60',.25+.3*d);g.restore();
  g.fillStyle='#2a2422';g.fillRect(FX+H*.07,FY-H*.06,H*.06,H*.06);g.fillStyle=`rgba(255,${120+60*hit|0},40,1)`;g.fillRect(FX+H*.075,FY-H*.068,H*.05,H*.008);
  if(hit>.9){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const a=-Math.PI*(.1+.8*((i*.37+st)%1)),r=H*(.02+.03*((i*.53)%1));g.fillStyle='rgba(255,220,140,.9)';g.fillRect(FX+H*.1+Math.cos(a)*r,FY-H*.07+Math.sin(a)*r,2,2)}g.restore()}
  k.umano(FX,FY,H*.24,t,{dir:1,china:.3,a1:[1.2,.4],a2:[1.6+1.2*(1-hit),-.3],veste:.5,col:'#1a1210',rim:`rgba(255,170,90,${.9*f})`});
  /* l'urna a capanna, appena modellata */
  const UX=W*.8+cam(.55),UY=H*.93;g.fillStyle='#6a4a2c';g.beginPath();g.ellipse(UX,UY-H*.035,H*.045,H*.035,0,0,k.TAU);g.fill();g.fillStyle='#5a3e24';g.beginPath();g.moveTo(UX-H*.05,UY-H*.06);g.lineTo(UX,UY-H*.11);g.lineTo(UX+H*.05,UY-H*.06);g.fill();g.strokeStyle='#5a3e24';g.lineWidth=2;g.beginPath();g.moveTo(UX-H*.012,UY-H*.125);g.lineTo(UX+H*.004,UY-H*.105);g.moveTo(UX+H*.012,UY-H*.125);g.lineTo(UX-H*.004,UY-H*.105);g.stroke();
  g.strokeStyle='rgba(255,210,160,.5)';g.lineWidth=1;g.beginPath();g.moveTo(UX-H*.05,UY-H*.06);g.lineTo(UX,UY-H*.11);g.stroke();
  k.umano(UX+H*.1,UY,H*.2,t,{dir:-1,seduto:1,china:.3,a1:[1.0,.5],a2:[1.3+.1*Math.sin(t*2),.5],veste:.9,capelli:.9,col:'#1a1210',rim:'rgba(255,200,140,.85)'});
  g.fillStyle=mix('#2a2a14','#08080a',d);g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,40,'255,220,180',472,.5,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.08,t,'#0a0a06',40,3)}
}})();
window.PORTALE.prec='46_occhio_gatto';window.PORTALE.succ='48_sh2_171';
