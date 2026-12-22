/* Portale 33 · Sh2-237 → Neolitico (≈ 5.000 a.C.): il cerchio di Goseck e l'alba del solstizio d'inverno */
window.PORTALE={
n:'33',nome:'Sh2-237',costellazione:'Costellazione dell’Auriga',distanza:'≈ 7.000 anni luce (stima incerta)',scatto:'10 novembre 2024',scattoAnno:2024,
clip:{file:'../asset/33/scena.mp4',audio:'../asset/33/ambiente.m4a',x:.5},
asset:'../asset/33/',fuoco:[.5,.5],zoom:2.2,
sottotitolo:'Da Sh2-237 a un cerchio di pali in Germania, dove il Sole del giorno più corto sorge dentro una porta.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta Sh2-237: una piccola nube di gas acceso da stelle giovani.'],
anniFa:7000,arrivo:'Neolitico: la luce di Sh2-237 parte',etichettaArrivo:'La luce di Sh2-237 parte',
dove:{tipo:'mappa',box:[4.5,46.8,18,55.2],punto:[11.86,51.2],etichetta:'qui: Goseck (Sassonia-Anhalt)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Mare del Nord',6.4,54.4,'#bfe3ff'],['Germania',9.4,50.2,'#3b2a1a'],['Elba',13.4,52.6,'#bfe3ff']]},
capScena:'Il solstizio',epoca:'circa 5.000 a.C. · Goseck · 21 dicembre',
didascalie:['In Germania, a Goseck, c’è un grande cerchio: un fossato e due palizzate di legno, con tre porte. È il giorno più corto dell’anno.','All’alba il Sole sorge proprio dentro la porta di sud-est. Al tramonto, tramonterà dentro quella di sud-ovest.','È uno dei più antichi «osservatori» del Sole che conosciamo: un calendario di legno e di terra, per sapere quando ricomincia la luce.'],
frase:['«Il giorno più corto… come lunedì.»','«Da settemila anni qualcuno aspetta che la luce ricominci.»'],pagina:'236',capitolo:'Capitolo VIII',
personaggi:{x:.17,u:.47,forma:.72,rimTop:'rgba(255,210,150,.95)',rimLow:'rgba(255,220,170,.9)'},
suono:{scena:[69.3,103.8,138.6,174.6,207.7],vento:.1,rombo:0,rumoreScena:['highpass',2600,3400,.6,.02,3,3]},
scienza:['Il cerchio di Goseck (Sassonia-Anhalt, Germania) fu costruito intorno al 4.900 a.C.: un fossato circolare di circa 75 metri con due palizzate di legno e tre porte.','Due porte sono allineate con il sorgere e il tramonto del Sole al solstizio d’inverno: è uno dei più antichi recinti «solari» conosciuti.','Oggi la palizzata è stata ricostruita e ogni anno, al solstizio, si può vedere il Sole sorgere nella porta.'],
verifiche:['Regola dell’8 dicembre 2026 per le distanze incerte: si usa il valore, dentro le stime pubblicate, che porta all’evento; nel video è indicato come «stima incerta». La forbice va ricontrollata sulle fonti prima della stampa.','La distanza di Sh2-237 è incerta (circa 6.000–8.000 anni luce): il piano editoriale usa 7.000, che porta al 5.000 a.C., cioè all’epoca di Goseck.','Gli allineamenti al solstizio sono la lettura più diffusa, ma alcuni studiosi li considerano discutibili.','La neve e la piccola folla della scena sono libere.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const hx2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,u)=>{const A=hx2(a),B=hx2(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')+')'};
return{
disegna(k,t,st,cam){const{g,W,H}=k;const dawn=k.sm(0,12,st),GX=W*.6+cam(.35);
  k.sky([[0,'#0b1236'],[.6,'#2a3460'],[1,'#5a5a80']],.62);g.save();g.globalAlpha=dawn;k.sky([[0,'#3a5486'],[.5,'#9aa0bc'],[.8,'#f2c294'],[1,'#ffd9a0']],.62);g.restore();
  g.save();g.globalAlpha=1-dawn;k.stars(t,240,.5,cam(.05),330,1);g.restore();
  /* il Sole che sorge proprio nella porta */
  const sy=H*(.66-.12*k.ease(k.sm(4,16,st)));const sa=k.sm(4,7,st);if(sa>0)k.sun(GX,sy,H*.04,'255,240,205','255,170,100',sa);
  k.ridge(x=>.6-.012*Math.sin(x*5),mix('#1c2040','#7a7890',dawn),cam(.15));
  /* il terreno innevato */
  g.fillStyle=mix('#3a4060','#d8d4dc',dawn);g.fillRect(0,H*.6,W,H*.4);
  /* raggi che passano dalla porta */
  if(sa>0){g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(GX,H*.6,GX-W*.15,H*.95);gr.addColorStop(0,`rgba(255,220,160,${.55*sa})`);gr.addColorStop(1,'rgba(255,220,160,0)');g.fillStyle=gr;g.beginPath();g.moveTo(GX-H*.03,H*.62);g.lineTo(GX+H*.03,H*.62);g.lineTo(GX-W*.05,H*.98);g.lineTo(GX-W*.28,H*.98);g.fill();g.restore()}
  /* le due palizzate: un arco di pali, con la porta al centro */
  for(const[ry,ph,hh,col]of[[.62,0,.12,mix('#141626','#4a3a30',dawn)],[.66,.5,.16,mix('#0f101c','#3a2c24',dawn)]]){const n=34;for(let i=0;i<n;i++){const u=i/(n-1)*2-1,x=GX+u*W*.62,gap=Math.abs(x-GX)<H*(ry>.63?.05:.04);if(gap||x<-20||x>W+20)continue;const y=H*(ry+.05*u*u),h=H*hh*(1-.25*Math.abs(u));g.fillStyle=col;g.fillRect(x-H*.007,y-h,H*.014,h);g.beginPath();g.moveTo(x-H*.007,y-h);g.lineTo(x,y-h-H*.012);g.lineTo(x+H*.007,y-h);g.fill()}}
  /* il fossato */
  g.strokeStyle=mix('#20243a','#a6a2b2',dawn);g.lineWidth=H*.008;g.beginPath();g.ellipse(GX,H*.72,W*.7,H*.06,0,Math.PI*1.05,Math.PI*1.95);g.stroke();
  /* le persone che guardano il Sole */
  const raise=k.sm(8,11,st);for(const[i,x,s]of[[0,.42,.16],[1,.5,.18],[2,.56,.14],[3,.7,.17],[4,.78,.15]]){k.umano(W*x+cam(.55),H*.84,H*s,t,{dir:x<.6?1:-1,a1:[.2+raise*2.4*(i%2),.1],a2:[.2+raise*2.6,.1],veste:.85,capelli:i%2?.9:.4,col:'#1b1720',rim:`rgba(255,${200+30*dawn|0},${150+40*dawn|0},${.4+.5*sa})`})}
  g.fillStyle=mix('#0c0d16','#2a2630',dawn);g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.9);g.bezierCurveTo(W*.3,H*.88,W*.6,H*.9,W,H*.89);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.5;k.motes(t,st,70,'240,245,255',333,.5,.7);g.restore()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='32_bolla';window.PORTALE.succ='34_aquila';
