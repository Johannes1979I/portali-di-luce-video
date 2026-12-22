/* Portale 01 · Quintetto di Stephan → Permiano inferiore (≈ 290 milioni di anni fa) */
window.PORTALE={
n:'01',nome:'Quintetto di Stephan',costellazione:'Costellazione di Pegaso',distanza:'≈ 290 milioni di anni luce',scatto:'28-30 settembre 2024',scattoAnno:2024,
clip:{file:'../asset/01/scena.mp4',audio:'../asset/01/ambiente.m4a',x:.47},
asset:'../asset/01/',fuoco:[.512,.52],zoom:3.5,
sottotitolo:'Dalla foto alla Terra di 290 milioni di anni fa: la Pangea, i vulcani di Bolzano, i Dimetrodon.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la luce del Quintetto: è in viaggio da 290 milioni di anni.'],
anniFa:290e6,arrivo:'Permiano: la luce del Quintetto parte',etichettaArrivo:'La luce del Quintetto parte',
dove:{tipo:'globo',terre:'pangea',capitolo:'Pangea',lon0:3,lat0:12,punto:[12,9],etichetta:'qui, un giorno, Bolzano',titolo:'La Terra, 290 milioni di anni fa',nota:'mappa semplificata',nomi:[['Pangea',-15,42,'#fff3dc'],['Tetide',62,4,'#bfe3ff'],['Panthalassa',-80,-12,'#bfe3ff']]},
capScena:'Permiano',epoca:'290 milioni di anni fa · Permiano inferiore',
didascalie:['Tutte le terre emerse formano un solo continente: la Pangea.','Dove un giorno sorgerà Bolzano eruttano i vulcani atesini. Dalle loro ceneri nascerà il porfido rosso.','Il Dimetrodon sembra un dinosauro, ma è un lontano parente dei mammiferi. I dinosauri arriveranno fra 50 milioni di anni.'],
frase:['«Chi ha acceso tutto questo?»','«Lo scoprirai alla fine del tuo viaggio…»'],pagina:'30',capitolo:'Capitolo III',
personaggi:{x:.4,u:.5,forma:0},
scienza:['Quattro galassie del Quintetto (NGC 7317, 7318 A e B, 7319) sono a circa 290 milioni di anni luce.','La quinta, NGC 7320, è molto più vicina: circa 40 milioni di anni luce. La sua luce è partita nell’Eocene.','Il Gruppo Vulcanico Atesino fu attivo tra circa 290 e 275 milioni di anni fa.','Il Dimetrodon è un sinapside: è più vicino ai mammiferi che ai dinosauri.'],
verifiche:['290 milioni di anni fa è il Permiano inferiore (confine Sakmariano-Artinskiano).','I primi dinosauri risalgono a circa 245–230 milioni di anni fa.','Le libellule giganti (Meganeuridi) vivono ancora nel Permiano inferiore.','La scena è composita: i Dimetrodon europei sono noti in Germania, non a Bolzano.'],
daDecidere:['Pagina 26 = inizio del capitolo III nel manoscritto di oggi (la battuta è a pagina 39): va riallineata quando il libro sarà impaginato.']
};
window.SCENA=(()=>{
const ridge=x=>{let y=.6-.03*Math.sin(x*9+1)-.02*Math.sin(x*23+2)-.01*Math.sin(x*57);const v=(c,w,h)=>{const d=(x-c)/w;return h*Math.exp(-d*d)*(1-.35*Math.exp(-d*d*9))};return y-v(.71,.1,.2)-v(.93,.06,.1)};
const shore=x=>.705-.012*Math.sin(x*11+.5)-.008*Math.sin(x*29);
const TREES=[[.01,.17,.2],[.04,.12,.6],[.06,.19,.1],[.09,.14,.8],[.12,.2,.3],[.15,.11,.5],[.17,.16,.9],[.2,.13,.4],[.23,.18,.7],[.26,.12,.2],[.28,.15,.6],[.85,.17,.3],[.88,.13,.8],[.91,.2,.5],[.94,.12,.1],[.97,.16,.9]];
function dimetro(k,x,y,s,ph,kk){const{g}=k;g.save();g.translate(x,y);
  const sail=g.createLinearGradient(0,-s*.5,0,-s*.12);sail.addColorStop(0,`rgba(255,150,90,${.55*kk})`);sail.addColorStop(1,'rgba(40,22,40,1)');g.fillStyle=sail;g.beginPath();g.moveTo(-s*.17,-s*.15);g.bezierCurveTo(-s*.12,-s*.42,s*.12,-s*.46,s*.2,-s*.16);g.closePath();g.fill();
  g.strokeStyle='rgba(30,16,30,.8)';g.lineWidth=Math.max(1,s*.006);for(let i=0;i<11;i++){const bx=k.lerp(-s*.15,s*.18,i/10),top=-s*(.17+.24*Math.sin(Math.PI*(i/10*.9+.05)));g.beginPath();g.moveTo(bx,-s*.15);g.lineTo(bx+s*.01,top);g.stroke()}
  g.strokeStyle='#170f1f';g.lineCap='round';g.lineWidth=s*.035;for(const[lx,o]of[[s*.17,0],[-s*.15,Math.PI],[s*.13,Math.PI*.5],[-s*.19,Math.PI*1.5]]){const sw=Math.sin(ph+o)*s*.04;g.beginPath();g.moveTo(lx,-s*.09);g.lineTo(lx+s*.03+sw*.5,-s*.035);g.lineTo(lx+sw,0);g.stroke()}
  k.sil(add=>{add(q=>k.ell(q,0,-s*.11,s*.27,s*.065));add(q=>{q.moveTo(-s*.24,-s*.13);q.quadraticCurveTo(-s*.5,-s*.1,-s*.78,-s*.05);q.quadraticCurveTo(-s*.5,-s*.06,-s*.24,-s*.07);q.closePath()});add(q=>{q.moveTo(s*.22,-s*.15);q.quadraticCurveTo(s*.33,-s*.2,s*.43,-s*.13);q.lineTo(s*.44,-s*.09);q.quadraticCurveTo(s*.34,-s*.05,s*.22,-s*.07);q.closePath()})},'#170f1f',`rgba(255,170,110,${.75*kk})`,-s*.004,s*.009);
  g.restore()}
function griffin(k,t,cx){const{g,W,H}=k,a=k.win(t,39.5,47.5,.5,.5);if(a<=0)return;const q=(t-39.5)/8,x=W*(1.05-q*1.2)+cx,y=H*(.4+.05*Math.sin(q*9)),s=H*.05,f=Math.sin(t*38);
  g.save();g.globalAlpha*=a;g.translate(x,y);g.fillStyle='rgba(170,230,255,.3)';g.strokeStyle='rgba(200,240,255,.5)';g.lineWidth=1;const fl=.35+.35*f;for(const d of[-1,1])for(const[wx,ln]of[[-s*.05,1.1],[s*.2,1]]){g.save();g.translate(wx,-s*.05);g.rotate(-d*(.25+fl));g.beginPath();g.ellipse(0,-s*ln*.5,s*.13,s*ln*.5,0,0,7);g.fill();g.stroke();g.restore()}
  g.strokeStyle='#120b18';g.lineWidth=s*.12;g.lineCap='round';g.beginPath();g.moveTo(-s*1.4,0);g.lineTo(s*.6,0);g.stroke();g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#0b0a20'],[.45,'#2c2150'],[.78,'#7a3f5c'],[1,'#d77048']],.65);k.milkyWay(cam(.1));k.stars(t,300,.55,cam(.1));
  const vx=.71*W+cam(.3),vy=(ridge(.71)-.005)*H,glow=.75+.25*Math.sin(t*.9);k.glow(vx,vy,H*.35,'255,150,70',.55*glow);k.plume(vx,vy,st);
  k.ridge(x=>ridge(x),'#43284a',cam(.3));
  g.save();g.strokeStyle=`rgba(255,140,60,${.3*glow})`;g.lineWidth=2;g.shadowColor='rgba(255,120,50,.9)';g.shadowBlur=12;g.beginPath();g.moveTo(vx-W*.012,vy+H*.01);g.quadraticCurveTo(vx-W*.03,vy+H*.06,vx-W*.06,vy+H*.12);g.moveTo(vx+W*.01,vy+H*.01);g.quadraticCurveTo(vx+W*.02,vy+H*.07,vx+W*.045,vy+H*.13);g.stroke();g.restore();
  k.water(.62,.73,'#b25a48','#2a1a38',st);k.reflection(vx,.62*H,W*.09,W*.03,'255,170,90',.55*glow);
  k.ridge(shore,'#1c1226',cam(.6),8);
  for(const[x,h,s]of TREES)k.conifer(x*W+cam(.6),shore(x)*H+2,h*H,s,t,'#1c1226');
  const x1=.64+st*.003,x2=.85+st*.002;dimetro(k,x2*W+cam(.6),shore(x2)*H+3,W*.1,st*2.4+1.3,.8);dimetro(k,x1*W+cam(.6),shore(x1)*H+5,W*.2,st*2.1,1);
  griffin(k,t,cam(.6));
  g.fillStyle='#0b0710';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.15,H*.84,W*.3,H*.83,W*.45,H*.86);g.bezierCurveTo(W*.6,H*.89,W*.75,H*.9,W,H*.88);g.lineTo(W,H);g.fill();
  k.horsetail(W*.04+cam(1),H*1.02,H*.62,0,t,'#0b0710');k.horsetail(W*.1+cam(1),H*1.02,H*.45,1,t,'#0b0710');k.horsetail(W*.95+cam(1),H*1.02,H*.56,2,t,'#0b0710');
  k.motes(t,st,80,'255,170,90')}
}})();
window.PORTALE.prec='';window.PORTALE.succ='02_ngc5566';
