/* Portale 45 · M8 Laguna e M20 Trifida → circa 2.100 a.C.: Ur-Nammu, la ziggurat di Ur e la prima legge scritta */
window.PORTALE={
n:'45',nome:'M8 Laguna e M20 Trifida',costellazione:'Costellazione del Sagittario',distanza:'≈ 4.100 anni luce',scatto:'10 giugno 2025',scattoAnno:2025,
clip:{file:'../asset/45/scena.mp4',audio:'../asset/45/ambiente.m4a',x:[.4,.6]},
asset:'../asset/45/',fuoco:[.665,.714],zoom:2,
sottotitolo:'Da due nebulose vicine nel Sagittario alla città di Ur, dove un re fa scrivere le leggi sull’argilla.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Restano la Laguna, grande e rossa, e la Trifida, divisa in tre da strisce di polvere scura.'],
anniFa:4100,arrivo:'Ur: la luce della Laguna parte',etichettaArrivo:'La luce della Laguna parte',
dove:{tipo:'mappa',box:[41.6,28.6,50.2,34.2],punto:[46.1,30.96],etichetta:'qui: Ur (Iraq)',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora il mare arrivava più vicino a Ur.',nomi:[['Eufrate',43.4,32.2,'#bfe3ff'],['Tigri',45.6,33.4,'#bfe3ff'],['Golfo Persico',48.8,29.4,'#bfe3ff']]},
capScena:'Le leggi sull’argilla',epoca:'circa 2.100 a.C. · Ur',
didascalie:['A Ur, in Mesopotamia, il re Ur-Nammu fa costruire una grande ziggurat: una montagna di mattoni, con un tempio in cima.','E fa scrivere su tavolette d’argilla le più antiche leggi che ci siano rimaste: un elenco di colpe, e per ognuna la sua pena.','Per molte colpe la pena non è una vendetta, ma una multa in argento. La giustizia comincia a essere scritta, perché tutti possano conoscerla.'],
frase:['«Le prime leggi… scritte sull’argilla.»','«Scritte vuol dire uguali domani come oggi. È questo che le rende leggi.»'],pagina:'298',capitolo:'Portale 45',
personaggi:{x:.15,u:.45,forma:.72,rimTop:'rgba(255,195,140,.95)',rimLow:'rgba(255,210,160,.9)'},
suono:{vento:.06,rombo:0,rumoreScena:['bandpass',2600,2400,3,.015,3,3]},
scienza:['Il Codice di Ur-Nammu, re di Ur (circa 2.112–2.095 a.C.), è la più antica raccolta di leggi giunta fino a noi: più antica di tre secoli del più famoso Codice di Hammurabi.','Molte pene sono multe in argento, misurato in mine e sicli: per esempio, per chi rompe un osso a un altro.','La grande ziggurat di Ur, costruita da Ur-Nammu e da suo figlio Shulgi, è ancora in piedi nella parte bassa, restaurata nel Novecento.'],
verifiche:['M8 e M20 sono a circa 4.100 anni luce (le stime vanno da circa 4.000 a 5.200): la luce parte intorno al 2.075 a.C., negli anni di Ur-Nammu e di suo figlio.','Le tavolette del codice che conosciamo sono copie un po’ più tarde; alcuni studiosi lo attribuiscono a Shulgi.','Lo scriba e il cantiere della scena sono disegnati liberamente.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const hx2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,u)=>{const A=hx2(a),B=hx2(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')+')'};
function ziggurat(k,x,y,s,col,lite,d){const{g}=k;const T=[[1,.24],[.72,.2],[.46,.16]];let yy=y;T.forEach(([w,h],i)=>{g.fillStyle=mix(col[i],'#1a1620',d*.7);g.fillRect(x-s*w/2,yy-s*h,s*w,s*h);g.fillStyle='rgba(0,0,0,.14)';for(let j=0;j<12;j++)g.fillRect(x-s*w/2+j*s*w/12,yy-s*h,s*.008,s*h);g.fillStyle=lite;g.fillRect(x-s*w/2,yy-s*h,s*w,s*.006);yy-=s*h});
  g.fillStyle=mix('#c8a878','#2a2230',d*.7);g.fillRect(x-s*.12,yy-s*.1,s*.24,s*.1);g.fillStyle=`rgba(255,180,100,${.2+.6*d})`;g.fillRect(x-s*.02,yy-s*.07,s*.04,s*.07);
  g.fillStyle=mix('#a07a52','#1a1620',d*.7);g.beginPath();g.moveTo(x-s*.04,y);g.lineTo(x-s*.03,y-s*.6);g.lineTo(x+s*.03,y-s*.6);g.lineTo(x+s*.04,y);g.fill();g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=1;for(let i=1;i<16;i++){g.beginPath();g.moveTo(x-s*.04+i*s*.0005,y-i*s*.0375);g.lineTo(x+s*.04-i*s*.0005,y-i*s*.0375);g.stroke()}
  for(const o of[-1,1]){g.fillStyle=mix('#a88258','#1a1620',d*.7);g.beginPath();g.moveTo(x+o*s*.42,y);g.lineTo(x+o*s*.05,y-s*.24);g.lineTo(x+o*s*.08,y-s*.24);g.lineTo(x+o*s*.47,y);g.fill()}}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const d=k.sm(5,18,st);
  k.sky([[0,'#4a5c8e'],[.45,'#c09a86'],[.78,'#f4ac72'],[1,'#ffcc90']],.62);g.save();g.globalAlpha=d*.7;k.sky([[0,'#0c1236'],[.6,'#3e2e52'],[1,'#8a4a48']],.62);g.restore();
  g.save();g.globalAlpha=k.sm(10,18,st);k.stars(t,260,.5,cam(.05),450,1);k.milkyWay(cam(.05),451,.06);g.restore();
  k.sun(W*.2+cam(.1),H*(.56+.08*k.sm(0,14,st)),H*.04,'255,236,200','255,150,80',1-k.sm(10,15,st));
  g.fillStyle=mix('#b8946a','#241e22',d);g.fillRect(0,H*.62,W,H*.38);
  const ZX=W*.6+cam(.25),ZY=H*.66,lite=`rgba(255,${210-50*d|0},${150-30*d|0},.6)`;ziggurat(k,ZX,ZY,H*.6,['#b48a5c','#a88054','#9c7650'],lite,d);
  for(let i=0;i<10;i++){const x=W*(.25+i*.075)+cam(.25);if(Math.abs(x-ZX)<H*.32)continue;g.fillStyle=mix('#a07a52','#1c1820',d);g.fillRect(x-H*.03,ZY-H*.03,H*.06,H*.03)}
  /* i portatori di mattoni sulla scala */
  for(let i=0;i<4;i++){const u=((st*.05+i*.25)%1),x=ZX+(i%2?1:-1)*H*.6*(.42-.37*u),y=ZY-H*.6*.24*u;k.umano(x,y,H*.07,t,{dir:i%2?-1:1,passo:st*4+i,cammina:.8,china:.3,a1:[2.8,.1],a2:[2.8,.1],veste:.4,col:'#1e1814',rim:lite})}
  for(const[x,h,s]of[[.05,.18,.1],[.18,.14,.3],[.94,.2,.7]])k.palm(W*x+cam(.3),H*.66,H*h,s,t,mix('#3a3424','#0e0c10',d),.08);
  /* lo scriba con la tavoletta e lo stilo */
  const SX=W*.42+cam(.55),SY=H*.93,f=.85+.15*Math.sin(t*8);g.save();g.globalCompositeOperation='lighter';k.glow(SX+H*.13,SY-H*.06,H*.18*f,'255,170,90',.2+.35*d);g.restore();
  g.fillStyle='#4a3420';g.beginPath();g.ellipse(SX+H*.17,SY-H*.04,H*.015,H*.008,0,0,k.TAU);g.fill();g.fillStyle='rgba(255,200,120,.95)';g.beginPath();g.ellipse(SX+H*.18,SY-H*.052,H*.004,H*.01*f,0,0,k.TAU);g.fill();
  const rs=k.umano(SX,SY,H*.24,t,{dir:1,seduto:1,china:.35,a1:[1.0,.6],a2:[1.25+.08*Math.sin(t*5),.7],veste:.8,capelli:0,col:'#1c1410',rim:'rgba(255,190,120,.9)'});
  const tx=SX+H*.1,ty=SY-H*.1;g.fillStyle='#c49a6a';g.fillRect(tx,ty,H*.07,H*.05);g.fillStyle='rgba(60,40,20,.85)';const nW=Math.floor(k.sm(1,17,st)*28);for(let i=0;i<nW;i++){const cx=tx+H*(.006+(i%7)*.009),cy=ty+H*(.008+Math.floor(i/7)*.011);g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+H*.006,cy+H*.002);g.lineTo(cx,cy+H*.004);g.fill()}
  g.fillStyle=mix('#5a4228','#0e0c10',d);g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.95);g.bezierCurveTo(W*.3,H*.93,W*.6,H*.96,W,H*.94);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,40,'255,225,190',452,.5,.8);g.restore()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='44_crescent';window.PORTALE.succ='46_occhio_gatto';
