/* Portale 08 · NGC 3628 → fine dell'Eocene (≈ 35 milioni di anni fa): l'Antartide verde e i pinguini giganti */
window.PORTALE={
n:'08',nome:'NGC 3628',costellazione:'Costellazione del Leone',distanza:'≈ 35 milioni di anni luce',scatto:'29 marzo 2026',scattoAnno:2026,
clip:{file:'../asset/08/scena.mp4',audio:'../asset/08/ambiente.m4a',x:.38},
asset:'../asset/08/',fuoco:[.5,.496],zoom:2.4,
sottotitolo:'Dalla foto all’Antartide prima del ghiaccio: foreste di faggi australi e pinguini alti come una persona.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la luce di NGC 3628: è in viaggio da 35 milioni di anni.'],
anniFa:35e6,arrivo:'Eocene: la luce di NGC 3628 parte',etichettaArrivo:'La luce di NGC 3628 parte',
dove:{tipo:'globo',lon0:-60,lat0:-55,punto:[-56.7,-64.25],etichetta:'qui, oggi, l’isola di Seymour (Antartide)',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora l’Antartide era ancora vicina al Sud America.',nomi:[['Antartide',-15,-80,'#3b2a1a'],['Sud America',-64,-30,'#3b2a1a']]},
capScena:'Eocene',epoca:'35 milioni di anni fa · fine dell’Eocene',
didascalie:['L’Antartide è ancora verde: foreste di faggi australi, ma dalle montagne il ghiaccio comincia a scendere.','Sulla riva camminano pinguini giganti, alti quasi come una persona.','Proprio in questi anni due asteroidi cadono in Siberia e in America: lasciano crateri enormi, ma la vita va avanti.'],
frase:['«Pinguini alti come papà?»','«Il freddo non arriva mai tutto insieme. Arriva un passo alla volta, mentre nessuno guarda.»'],pagina:'146',capitolo:'Capitolo VII',
personaggi:{x:.36,u:.5,forma:.12,rimTop:'rgba(170,255,210,.7)',rimLow:'rgba(255,215,160,.8)'},
suono:{scena:[55,82.41,110,138.6,164.8],vento:.09,rombo:0,rumoreScena:['bandpass',600,450,.6,.05,3,3]},
scienza:['Sull’isola di Seymour si trovano fossili di Anthropornis e Palaeeudyptes, pinguini alti fino a circa 1,7 metri.','Foglie e legni fossili mostrano che in Antartide crescevano foreste di Nothofagus, i faggi australi.','Circa 34 milioni di anni fa, alla fine dell’Eocene, la calotta di ghiaccio antartica comincia a crescere.'],
verifiche:['NGC 3628 è a circa 35 milioni di anni luce.','Gli asteroidi di Popigai (Siberia, ≈ 35,7 milioni di anni) e di Chesapeake Bay (America, ≈ 35,5 milioni di anni) cadono in questa finestra.','La stella cadente nel cielo della scena è solo una meteora: gli impatti veri sono lontanissimi da qui.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const mts=x=>.5-.09*Math.exp(-(((x-.3)/.12)**2))-.12*Math.exp(-(((x-.7)/.1)**2))-.04*Math.sin(x*17);
const bank=x=>.7-.012*Math.sin(x*11+1);
function aurora(k,t,a){const{g,W,H}=k;g.save();g.globalCompositeOperation='lighter';
  for(let b=0;b<2;b++)for(let x=0;x<W;x+=6){const u=x/W,y=H*(.16+.06*Math.sin(u*5+t*.15+b*2)+.02*Math.sin(u*13-t*.3)),h=H*(.12+.06*Math.sin(u*9+t*.2+b));
    const gr=g.createLinearGradient(0,y,0,y+h);const al=a*(.35+.35*Math.sin(u*20+t*.8+b*3))*(b?.5:1);gr.addColorStop(0,`rgba(140,120,255,0)`);gr.addColorStop(.6,`rgba(90,255,170,${al*.5})`);gr.addColorStop(1,`rgba(90,255,170,0)`);g.fillStyle=gr;g.fillRect(x,y,6,h)}
  g.restore()}
function penguin(k,x,y,h,t,ph){const{g,H}=k;const w=h*.32,sw=Math.sin(t*2+ph)*.06;g.save();g.translate(x,y);g.rotate(sw);
  k.sil(add=>{add(q=>k.ell(q,0,-h*.42,w,h*.42));add(q=>k.ell(q,w*.1,-h*.86,w*.55,h*.14))},'#151a20','rgba(255,220,170,.8)');
  g.fillStyle='rgba(225,230,235,.85)';g.beginPath();g.ellipse(w*.35,-h*.42,w*.45,h*.33,0,0,7);g.fill();
  g.fillStyle='#151a20';g.beginPath();g.moveTo(w*.55,-h*.9);g.lineTo(w*1.05,-h*.86);g.lineTo(w*.55,-h*.83);g.fill();
  g.beginPath();g.ellipse(-w*.15,-h*.5,w*.18,h*.26,.25+Math.sin(t*3+ph)*.1,0,7);g.fill();
  g.fillStyle='rgba(255,235,190,.9)';g.beginPath();g.arc(w*.38,-h*.89,Math.max(1.2,h*.015),0,7);g.fill();g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#0a1230'],[.45,'#23345e'],[.78,'#7b6c8c'],[1,'#e6b28c']],.6);k.stars(t,200,.45,cam(.08),11,.9);aurora(k,t,.9);
  {const q=k.sm(45.2,45.5,t)*(1-k.sm(45.9,46.3,t)),p=k.sm(45.2,46.1,t);if(q>0){const x0=W*.78,y0=H*.08,x1=W*.62,y1=H*.22,x=x0+(x1-x0)*p,y=y0+(y1-y0)*p;const gr=g.createLinearGradient(x,y,x+(x0-x1)*.3,y+(y0-y1)*.3);gr.addColorStop(0,`rgba(255,250,230,${q})`);gr.addColorStop(1,'rgba(255,250,230,0)');g.strokeStyle=gr;g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+(x0-x1)*.3,y+(y0-y1)*.3);g.stroke()}}
  k.ridge(mts,'#5d6480',cam(.2));
  for(const c of[.3,.7]){const cx=c*W+cam(.2),ty=mts(c)*H;g.fillStyle='rgba(232,240,255,.9)';g.beginPath();g.moveTo(cx,ty);g.lineTo(cx-W*.07,ty+H*.07);g.lineTo(cx-W*.02,ty+H*.05);g.lineTo(cx+W*.01,ty+H*(c<.5?.11:.13));g.lineTo(cx+W*.04,ty+H*.05);g.lineTo(cx+W*.08,ty+H*.08);g.closePath();g.fill()}
  k.ridge(x=>mts(x)+.08,'rgba(60,66,92,.85)',cam(.3));
  k.water(.6,.8,'#a99bb4','#1e2a40',st,'255,225,200',26,.25);k.reflection(W*.5+cam(.15),H*.6,W*.08,W*.03,'160,255,200',.25);
  for(let i=0;i<4;i++){const x=((i*.23+st*.003)%1)*W;g.fillStyle='rgba(235,242,255,.7)';g.beginPath();g.moveTo(x,H*.64);g.lineTo(x+W*.02,H*.632);g.lineTo(x+W*.05,H*.634);g.lineTo(x+W*.06,H*.64);g.fill()}
  for(const[x,h,s]of[[.02,.3,.2],[.08,.36,.6],[.14,.28,.3],[.2,.33,.8],[.8,.3,.4],[.86,.36,.1],[.93,.29,.7],[.99,.34,.5]])k.broadleaf(x*W+cam(.5),bank(x)*H,h*H,s,t,'#1c2a26','rgba(200,255,220,.2)');
  k.ridge(x=>x<.26||x>.74?bank(x):.78,'#1c2a26',cam(.5),8);
  for(const[x,s,ph,dx]of[[.5,.115,0,.0015],[.56,.1,1.3,.0012],[.62,.12,2.1,.001],[.69,.095,.7,.0018]])penguin(k,(x+st*dx)*W+cam(.6),H*.775,H*s,t,ph);
  g.fillStyle='#0f1517';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.25,H*.85,W*.5,H*.87,W*.68,H*.9);g.bezierCurveTo(W*.82,H*.92,W*.93,H*.89,W,H*.88);g.lineTo(W,H);g.fill();
  k.motes(t,st,35,'235,245,255',47,.5,.7)},
primoPiano(k,t,st,cam){const{W,H}=k;k.fern(W*.03+cam(1),H*1.01,H*.2,.2,t,'#090d0e');k.fern(W*.95+cam(1),H*1.01,H*.22,.6,t,'#090d0e')}
}})();
window.PORTALE.prec='07_ngc4565';window.PORTALE.succ='09_tripletto_leone';
