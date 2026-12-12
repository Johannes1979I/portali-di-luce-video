/* Portale 16 · M81 e M82 → Miocene (≈ 12 milioni di anni fa): Danuvius, la scimmia che camminava eretta sui rami */
window.PORTALE={
n:'16',nome:'M81 e M82',costellazione:'Costellazione dell’Orsa Maggiore',distanza:'≈ 12 milioni di anni luce',scatto:'18 febbraio 2026',scattoAnno:2026,
clip:{file:'../asset/16/scena.mp4',audio:'../asset/16/ambiente.m4a',x:.5},
asset:'../asset/16/',fuoco:[.5,.512],zoom:2,
sottotitolo:'Dalla foto a una foresta della Baviera, dove una scimmia cammina in piedi sui rami.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Restano due galassie vicine: M81, la spirale, e M82, piena di stelle che nascono.'],
anniFa:12e6,arrivo:'Miocene: la luce di M81 parte',etichettaArrivo:'La luce di M81 parte',
dove:{tipo:'mappa',box:[4.5,44.2,17.5,52.4],punto:[10.6,47.93],etichetta:'qui, oggi, Pforzen (Baviera)',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora a nord delle Alpi c’erano fiumi, laghi e foreste.',nomi:[['Adriatico',14.2,44.6,'#bfe3ff'],['Alpi',11.5,46.6,'#3b2a1a'],['Germania',10.5,50.6,'#3b2a1a'],['Francia',6.3,47.3,'#3b2a1a']]},
capScena:'Miocene',epoca:'12 milioni di anni fa · Miocene',
didascalie:['In Baviera un fiume scorre tra foreste calde e umide.','Sui rami cammina Danuvius: una scimmia alta circa un metro, che sta in piedi sulle gambe.','Con le braccia si tiene ai rami più alti. Forse il camminare eretto è cominciato così, sugli alberi.'],
frase:['«Cammina… come me?»','«Quasi. Ma su un ramo, a dieci metri da terra.»'],pagina:'217',capitolo:'Capitolo VIII',
personaggi:{x:.3,u:.5,forma:.33,rimTop:'rgba(220,255,190,.85)',rimLow:'rgba(255,225,160,.9)'},
suono:{scena:[73.42,110,146.8,185,220],vento:.03,rombo:0,rumoreScena:['bandpass',3400,3000,4,.018,3,3]},
scienza:['I resti di Danuvius guggenmosi vengono dalla cava di argilla di Hammerschmiede, vicino a Pforzen (Baviera), e hanno circa 11,6 milioni di anni.','È stato descritto nel 2019: gambe e braccia fanno pensare a una scimmia che camminava eretta sui rami, aggrappandosi con le braccia.','Pesava circa 17–31 chili, come un bambino di sei-dieci anni.'],
verifiche:['M81 è a circa 12 milioni di anni luce; M82 poco di più.','L’idea che Danuvius camminasse eretto è discussa: alcuni studiosi non sono d’accordo. Il video dice «forse».'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const bank=x=>.72-.012*Math.sin(x*9+1);
function trunk(k,x,w,col){const{g,H}=k;g.fillStyle=col;g.beginPath();g.moveTo(x-w,H);g.quadraticCurveTo(x-w*.6,H*.5,x-w*.4,-10);g.lineTo(x+w*.4,-10);g.quadraticCurveTo(x+w*.6,H*.5,x+w,H);g.fill()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#5d8a7a'],[.5,'#a8c4a0'],[.85,'#ecdfae'],[1,'#f8eccb']],.7);
  g.save();g.globalAlpha=.5;for(let i=0;i<8;i++)trunk(k,(i*.13+.05)*W+cam(.2),W*.012,'#7f9a84');g.restore();
  k.water(.62,.84,'#e4e2c0','#3e5a4c',st,'255,250,220',30,.3);
  for(const[x,h,s]of[[.05,.3,.3],[.16,.26,.7],[.62,.28,.1],[.75,.24,.6]])k.broadleaf(x*W+cam(.35),H*.63,h*H,s,t,'#5b7460');
  k.ridge(x=>x<.25?bank(x):.86,'#2d3d30',cam(.5),8);
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=(.35+i*.12)*W+cam(.3);const gr=g.createLinearGradient(x,0,x-W*.1,H);gr.addColorStop(0,'rgba(255,250,210,.12)');gr.addColorStop(1,'rgba(255,250,210,0)');g.fillStyle=gr;g.beginPath();g.moveTo(x,0);g.lineTo(x+W*.04,0);g.lineTo(x-W*.06,H);g.lineTo(x-W*.12,H);g.fill()}g.restore();
  const tx=W*.93+cam(.6);trunk(k,tx,W*.04,'#1f2a22');
  const by=H*.5,uy=H*.215;g.strokeStyle='#1f2a22';g.lineCap='round';g.lineWidth=H*.03;g.beginPath();g.moveTo(tx,by-H*.02);g.quadraticCurveTo(W*.7+cam(.6),by-H*.03,W*.42+cam(.6),by+H*.02);g.stroke();
  g.lineWidth=H*.016;g.beginPath();g.moveTo(tx,uy-H*.03);g.quadraticCurveTo(W*.72+cam(.6),uy-H*.02,W*.48+cam(.6),uy+H*.015);g.stroke();
  for(let i=0;i<7;i++){const x=W*(.5+i*.06)+cam(.6),y=uy+H*(.01-.002*i);k.fern(x,y+H*.005,H*.05,i*.4,t,'#1f2a22')}
  const q=k.cl((st-2)/16,0,1),ax=W*(.86-.3*q)+cam(.6),ay=by-H*.035+Math.sin(q*Math.PI)*-H*.01;
  k.ape(ax,ay,H*.24,t,{eretto:1,braccia:.95,passo:st*2.2,dir:-1,col:'#1a1a14',rim:'rgba(255,240,180,.85)'});
  for(let i=0;i<10;i++)k.fern((.4+i*.06)*W+cam(.7),H*(.88+.01*Math.sin(i)),H*(.08+.02*(i%3)),i*.3,t,'#152018');
  g.fillStyle='#0f1611';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.25,H*.86,W*.5,H*.87,W*.68,H*.9);g.bezierCurveTo(W*.82,H*.92,W*.93,H*.89,W,H*.88);g.lineTo(W,H);g.fill();
  k.motes(t,st,50,'230,255,190',127,.3,.8)},
primoPiano(k,t,st,cam){const{W,H}=k;k.fern(W*.03+cam(1),H*1.01,H*.24,.2,t,'#080d09');k.fern(W*.68+cam(1),H*1.02,H*.18,.6,t,'#080d09')}
}})();
window.PORTALE.prec='15_m94';window.PORTALE.succ='17_ic342';
