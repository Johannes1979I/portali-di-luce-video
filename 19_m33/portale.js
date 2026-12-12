/* Portale 19 · M33 Triangolo → Pliocene (≈ 2,7 milioni di anni fa): Panama si chiude, in Etiopia c'è uno dei primi Homo */
window.PORTALE={
n:'19',nome:'M33 Triangolo',costellazione:'Costellazione del Triangolo',distanza:'≈ 2,73 milioni di anni luce',scatto:'18 ottobre 2025',scattoAnno:2025,
clip:{file:'../asset/19/scena.mp4',audio:'../asset/19/ambiente.m4a',x:.47},
asset:'../asset/19/',fuoco:[.5,.5],zoom:1.9,
sottotitolo:'Dalla galassia del Triangolo all’Etiopia, dove cammina uno dei primi esseri umani.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta M33, la galassia del Triangolo: la sua luce viaggia da quasi 3 milioni di anni.'],
anniFa:2.73e6,arrivo:'Pliocene: la luce di M33 parte',etichettaArrivo:'La luce di M33 parte',
dove:{tipo:'globo',lon0:-20,lat0:12,punto:[40.85,11.35],etichetta:'qui, oggi, Ledi-Geraru (Etiopia)',titolo:'Dove siamo',nota:'Sono le coste di oggi. Dall’altra parte dell’oceano, Panama.',nomi:[['Africa',18,2,'#3b2a1a'],['Panama',-80,4,'#ffe7b8'],['Atlantico',-35,18,'#bfe3ff']]},
capScena:'Pliocene',epoca:'2,7 milioni di anni fa · Pliocene',
didascalie:['Tra le due Americhe il mare si chiude: nasce l’istmo di Panama, e le correnti degli oceani cambiano strada.','Il clima del mondo diventa più fresco e più secco. In Africa orientale le foreste lasciano posto alle praterie.','Qui, in Etiopia, cammina uno dei primi Homo, i primi della nostra famiglia. Di lui ci resta mezza mandibola.'],
frase:['«È… uno di noi?»','«Uno dei primi. Di lui resta mezza mandibola, ma è di famiglia.»'],pagina:'218',capitolo:'Capitolo VIII',
personaggi:{x:.2,u:.36,forma:.42,rimTop:'rgba(255,200,140,.95)',rimLow:'rgba(255,225,160,.9)'},
suono:{scena:[65.41,98,130.8,164.8,196],vento:.09,rombo:.04,rumoreScena:['lowpass',160,120,.7,.08,3,3]},
scienza:['La mandibola LD 350-1 è stata trovata nel 2013 a Ledi-Geraru, nella regione di Afar (Etiopia): ha circa 2,8 milioni di anni ed è il più antico resto attribuito al genere Homo.','Molti studiosi datano la chiusura dell’istmo di Panama a circa 2,8–3 milioni di anni fa: separa Atlantico e Pacifico e cambia le correnti, e con esse il clima.','A Ledi-Geraru, in quel periodo, c’erano praterie aperte, fiumi e laghi, con antilopi e altri animali da pascolo.'],
verifiche:['M33 è a circa 2,73 milioni di anni luce (le stime vanno da 2,6 a 3).','La data della chiusura di Panama è discussa: alcuni studiosi la anticipano di milioni di anni. Il video dice «si chiude», come la maggior parte dei testi.','La mandibola ha 2,8–2,75 milioni di anni: la luce di M33 parte poco dopo, dentro l’incertezza.','Del primo Homo di Ledi-Geraru abbiamo solo la mandibola: il corpo nel video è disegnato libero, come un Homo antico.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const far=x=>.6-.03*Math.sin(x*3.4+.5)-.01*Math.sin(x*13);
const gnd=x=>.75-.012*Math.sin(x*4+1);
const ANT={h:.6,rx:.4,ry:.17,collo:[.3,-1.05],testa:[.26,.1,.55],coda:[.2,1.3,.03],zl:.05,orecchie:true};
function acacia(k,x,y,h,s,t,col){const{g}=k;g.save();g.strokeStyle=col;g.fillStyle=col;g.lineCap='round';g.lineWidth=h*.05;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-h*.02,y-h*.4,x+h*.04,y-h*.62);g.stroke();
  g.lineWidth=h*.03;for(const[dx,dy]of[[-.36,-.8],[.42,-.84],[.05,-.9]]){g.beginPath();g.moveTo(x+h*.03,y-h*.55);g.quadraticCurveTo(x+h*dx*.4,y-h*.72,x+h*dx,y+h*dy);g.stroke()}
  const sw=Math.sin(t*.4+s*6)*h*.006;k.seed(Math.floor(s*1e4)+7);for(let i=0;i<9;i++){const cx=x+h*(-.55+1.1*i/8)+sw,cy=y-h*(.88+.05*k.rnd()-.05*Math.abs(i-4)/4),rx=h*(.18+.08*k.rnd()),ry=h*(.05+.025*k.rnd());g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,k.TAU);g.fill()}g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#2f3a63'],[.45,'#9a7f8e'],[.78,'#f0a66e'],[1,'#ffd394']],.66);
  const sx=W*.3+cam(.12),sy=H*.55-H*.04*k.sm(0,20,st)*0;k.sun(sx,sy,H*.04,'255,236,200','255,150,90',1);k.cloudBand(.3,.05,'rgba(255,190,150,.28)',cam(.12),st,57,10);
  /* vulcano lontano dell'Afar, con un filo di fumo */
  g.fillStyle='#8c6f78';g.beginPath();const vx=W*.78+cam(.18);g.moveTo(vx-W*.2,H*.62);g.lineTo(vx-W*.03,H*.47);g.lineTo(vx+W*.03,H*.47);g.lineTo(vx+W*.22,H*.62);g.fill();
  g.save();g.globalAlpha=.35;k.plume(vx,H*.47,st,20,.12,.2,.3,191);g.restore();
  k.ridge(far,'#7a5f62',cam(.22));
  k.water(.665,.73,'#f4c08a','#7a5a58',st,'255,215,160',22,.3);k.reflection(sx,H*.67,W*.05,W*.012,'255,220,170',.5);
  for(let i=0;i<9;i++)k.wader(W*(.52+i*.03)+cam(.3),H*(.695+.004*(i%3)),H*.045,t,'#5e4248',i*1.7,i%2?1:-1);
  for(const[x,h,s]of[[.08,.17,.2],[.44,.13,.6],[.9,.16,.3]])acacia(k,x*W+cam(.35),far(x)*H+H*.06,h*H,s,t,'#5a4246');
  k.ridge(gnd,'#5a4232',cam(.55));
  /* antilopi al pascolo */
  for(let i=0;i<6;i++){const x=W*(.6+i*.065)+cam(.55)-st*W*.004,y=gnd(.7)*H+H*(.004*(i%3)),ph=i%2?st*4+i:i*.7+Math.sin(st*.6+i)*.3;k.beast(x,y,H*(.085+.01*(i%2)),ph,ANT,'#2c1f1c','rgba(255,200,140,.8)',i%3?-1:1)}
  k.grass(0,W,gnd(.5)*H+H*.02,H*.04,t,'#3f2f24',110,19);
  acacia(k,W*.14+cam(.6),gnd(.14)*H+H*.03,H*.42,.8,t,'#2a1d18');
  /* due dei primi Homo, in cammino nella prateria */
  const q=k.cl(st/19,0,1);for(const[i,dx,s]of[[0,0,.21],[1,.07,.17]]){const x=W*(.95-.3*q+dx)+cam(.6),y=gnd(.55)*H+H*(.035+.006*i);
    k.ape(x,y,H*s,t,{eretto:1,braccia:0,passo:st*4.2+i*1.3,dir:-1,col:'#1d1410',rim:'rgba(255,205,150,.9)',lunghe:.9})}
  g.fillStyle='#150f0c';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.25,H*.86,W*.5,H*.87,W*.68,H*.9);g.bezierCurveTo(W*.82,H*.92,W*.93,H*.89,W,H*.88);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,50,'255,210,160',193,1,1.2);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.32,H*1.0,H*.1,t,'#0c0807',40,3);k.grass(W*.74,W,H*1.0,H*.09,t,'#0c0807',35,5)}
}})();
window.PORTALE.prec='18_ngc2403';window.PORTALE.succ='20_m31';
