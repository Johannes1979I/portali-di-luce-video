/* Portale 15 · M94 → Miocene (≈ 16 milioni di anni fa): i mastodonti Gomphotherium arrivano in Europa */
window.PORTALE={
n:'15',nome:'M94',costellazione:'Costellazione dei Cani da Caccia',distanza:'≈ 16 milioni di anni luce',scatto:'11 giugno 2024',scattoAnno:2024,
clip:{file:'../asset/15/scena.mp4',audio:'../asset/15/ambiente.m4a',x:[.4,.76]},
asset:'../asset/15/',fuoco:[.5,.5],zoom:3.2,
sottotitolo:'Dalla foto ai boschi d’Europa, dove arrivano dall’Africa i mastodonti con quattro zanne.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta M94, con il suo anello luminoso di stelle giovani.'],
anniFa:16e6,arrivo:'Miocene: la luce di M94 parte',etichettaArrivo:'La luce di M94 parte',
dove:{tipo:'globo',lon0:15,lat0:30,punto:[0.6,43.5],etichetta:'qui, oggi, la Francia del sud',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora l’Africa e l’Arabia avevano appena toccato l’Asia.',nomi:[['Africa',18,8,'#3b2a1a'],['Arabia',45,22,'#3b2a1a']]},
capScena:'Miocene',epoca:'16 milioni di anni fa · Miocene',
didascalie:['L’Africa e l’Arabia hanno toccato l’Asia: tra i continenti c’è un ponte di terra.','Da lì arrivano in Europa i Gomphotherium: mastodonti con quattro zanne, due sopra e due sotto.','Sono lontani parenti degli elefanti di oggi: con la proboscide e le zanne strappano rami, cortecce e radici.'],
frase:['«Quattro zanne? È un elefante potenziato.»','«Gli elefanti di oggi ne hanno solo due. A volte l’evoluzione toglie.»'],pagina:'210',capitolo:'Capitolo VIII',
personaggi:{x:.3,u:.5,forma:.3,rimTop:'rgba(255,215,150,.95)',rimLow:'rgba(255,225,160,.9)'},
suono:{scena:[61.74,92.5,123.5,155.6,185],vento:.05,rombo:0,rumoreScena:['bandpass',2600,2300,3,.015,3,3]},
scienza:['Circa 19–17 milioni di anni fa l’Africa-Arabia si salda all’Asia: proboscidati africani come il Gomphotherium passano in Eurasia.','Il Gomphotherium angustidens era alto circa 3 metri alla spalla, con due zanne superiori e due inferiori a forma di pala.','In Francia è famoso il sito di Sansan (Gers), ricchissimo di mammiferi del Miocene.'],
verifiche:['M94 è a circa 15–16 milioni di anni luce.','Il sito di Sansan ha circa 15–14 milioni di anni, un po’ più giovane della luce: la scena mostra la Francia del sud in generale, non Sansan.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const far=x=>.58-.025*Math.sin(x*6+.5)-.01*Math.sin(x*17);
const gnd=x=>.75-.012*Math.sin(x*6+2);
const GO={h:.48,rx:.48,ry:.32,collo:[.1,-.25],testa:[.3,.26,.5],coda:[.25,1.25,.02],zl:.13,gobba:.25};
function gompho(k,x,y,s,ph,col,rim,dir=1,reach=0){const{g}=k;const h=k.beast(x,y,s,ph,GO,col,rim,dir);const mx=h.muso.x,my=h.muso.y;g.save();g.lineCap='round';
  g.fillStyle=col;g.beginPath();g.ellipse(h.x-dir*h.rx*.35,h.y-h.ry*.1,s*.13,s*.16,dir*.2,0,k.TAU);g.fill();
  g.strokeStyle='rgba(240,230,205,.9)';g.lineWidth=s*.035;g.beginPath();g.moveTo(mx-dir*s*.05,my);g.quadraticCurveTo(mx+dir*s*.12,my+s*.08,mx+dir*s*.2,my+s*.02);g.stroke();
  g.lineWidth=s*.03;g.beginPath();g.moveTo(mx-dir*s*.06,my+s*.1);g.lineTo(mx+dir*s*.14,my+s*.12);g.stroke();
  const sw=Math.sin(ph*.7)*.15+reach;g.strokeStyle=col;g.lineWidth=s*.06;g.beginPath();g.moveTo(mx,my-s*.02);g.bezierCurveTo(mx+dir*s*.06,my+s*.15,mx+dir*s*(.02+sw*.2),my+s*(.3-reach*.5),mx+dir*s*(.08+sw*.3),my+s*(.38-reach*.7));g.stroke();g.restore();return h}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#5175a3'],[.5,'#a9c0cf'],[.8,'#f3dcb4'],[1,'#ffefcf']],.62);
  const sx=W*.8+cam(.12),sy=H*.38;k.sun(sx,sy,H*.03,'255,250,230','255,215,150',.9);k.cloudBand(.2,.05,'rgba(255,255,250,.35)',cam(.12),st,43,10);
  k.ridge(far,'#8e9aa8',cam(.2));k.ridge(x=>far(x)+.05,'#71806f',cam(.3));
  for(const[x,h,s]of[[.08,.2,.2],[.22,.16,.6],[.55,.18,.3],[.68,.14,.8],[.9,.2,.1]])k.broadleaf(x*W+cam(.3),(far(x)+.06)*H,h*H,s,t,'#5f6e5d');
  k.ridge(gnd,'#3a4230',cam(.6));k.grass(0,W,gnd(.5)*H+H*.005,H*.03,t,'#3a4230',90,11);
  k.broadleaf(W*.86+cam(.6),gnd(.86)*H,H*.48,.5,t,'#2c3426','rgba(255,235,170,.3)');
  const reach=k.sm(44,46,t)*(1-k.sm(50,52,t));
  gompho(k,W*(.6+st*.0015)+cam(.6),gnd(.6)*H+4,H*.34,st*1.2,'#2f2a26','rgba(255,220,160,.85)',1,reach*.8);
  gompho(k,W*(.45+st*.0012)+cam(.55),gnd(.45)*H-H*.01,H*.22,st*1.3+1.5,'#3b352f','rgba(255,220,160,.6)',1);
  gompho(k,W*(.28+st*.0018)+cam(.5),gnd(.3)*H-H*.03,H*.14,st*1.5+3,'#4a4540','rgba(255,220,160,.5)',1);
  g.fillStyle='#1a1d16';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.25,H*.86,W*.5,H*.87,W*.68,H*.9);g.bezierCurveTo(W*.82,H*.92,W*.93,H*.89,W,H*.88);g.lineTo(W,H);g.fill();
  for(let i=0;i<4;i++){const q=((st*.02+i*.3)%1.3)-.15;k.flyer(W*(1-q),H*(.16+.04*i),H*.014,t*1.5+i,'#5e6a70',4)}
  k.motes(t,st,35,'255,240,190',113,.4,.8)},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.09,t,'#0e100c',40,3);k.grass(W*.75,W,H*1.0,H*.08,t,'#0e100c',35,5)}
}})();
window.PORTALE.prec='14_m64';window.PORTALE.succ='16_m81_m82';
