/* Portale 14 · M64 Occhio Nero → Miocene (≈ 17 milioni di anni fa): l'Ottimo climatico, coccodrilli e palme in Europa */
window.PORTALE={
n:'14',nome:'M64 Occhio Nero',costellazione:'Costellazione della Chioma di Berenice',distanza:'≈ 17 milioni di anni luce',scatto:'3 gennaio 2024',scattoAnno:2024,
clip:{file:'../asset/14/scena.mp4',audio:'../asset/14/ambiente.m4a',x:.62},
asset:'../asset/14/',fuoco:[.47,.493],zoom:3,
sottotitolo:'Dalla Galassia Occhio Nero a un’Europa tropicale: palme e coccodrilli in Germania, nel periodo più caldo del Miocene.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Galassia Occhio Nero, con la sua striscia di polvere scura.'],
anniFa:17e6,arrivo:'Miocene: la luce di M64 parte',etichettaArrivo:'La luce di M64 parte',
dove:{tipo:'globo',lon0:12,lat0:36,punto:[9.5,48.6],etichetta:'qui, oggi, la Germania del sud',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora il mare copriva parte dell’Europa.',nomi:[['Africa',18,10,'#3b2a1a']]},
capScena:'Miocene',epoca:'17 milioni di anni fa · Miocene',
didascalie:['La Terra vive l’Ottimo climatico del Miocene: è di parecchi gradi più calda di oggi.','In Europa crescono palme e alberi della canfora, e nei laghi nuotano i coccodrilli, fino in Germania.','Il ghiaccio dell’Antartide si riduce e il livello del mare è più alto di oggi.'],
frase:['«Coccodrilli in Germania. Ormai non mi stupisco più.»','«Il clima della Terra è sempre cambiato. Conta quanto in fretta.»'],pagina:'185',capitolo:'Capitolo VIII',
personaggi:{x:.36,u:.5,forma:.28,rimTop:'rgba(255,230,160,.9)',rimLow:'rgba(255,225,160,.9)'},
suono:{scena:[65.41,98,130.8,164.8,196],vento:.03,rombo:0,rumoreScena:['bandpass',3600,3200,5,.015,3,3]},
scienza:['L’Ottimo climatico del Miocene va da circa 17 a 15 milioni di anni fa: la temperatura media della Terra era di diversi gradi più alta di oggi.','In Germania si trovano fossili di coccodrilli (Diplocynodon), palme e alberi della canfora di quest’epoca.','La calotta dell’Antartide in quel periodo si riduce e si allarga più volte.'],
verifiche:['M64 è a circa 17 milioni di anni luce.','La scena è un lago dell’Europa centrale: composita, con piante e animali di questa stessa epoca.'],
daDecidere:['La battuta finale è una proposta e tocca il tema del clima di oggi: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const far=x=>.56-.03*Math.sin(x*5+2)-.01*Math.sin(x*19);
const bank=x=>.66-.01*Math.sin(x*12+1);
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#4a6e9a'],[.5,'#a8bfc4'],[.8,'#f4ddb0'],[1,'#fff0c8']],.62);
  const sx=W*.6+cam(.12),sy=H*.3;k.sun(sx,sy,H*.035,'255,252,235','255,225,160',.9);k.cloudBand(.2,.05,'rgba(255,255,245,.35)',cam(.12),st,31,10);
  k.ridge(far,'#93a0a0',cam(.2));g.save();g.globalAlpha=.5;k.cloudBand(.55,.03,'rgba(255,250,235,.6)',cam(.25),st,33,10);g.restore();
  k.water(.6,.84,'#e8dcb8','#3d5a50',st,'255,250,225',30,.3);k.reflection(sx,H*.6,W*.04,W*.06,'255,245,215',.5);
  for(const[x,h,s]of[[.02,.36,.3],[.11,.3,.8],[.19,.38,.2],[.86,.34,.6],[.95,.4,.1]])k.broadleaf(x*W+cam(.5),bank(x)*H,h*H,s,t,'#24342a','rgba(255,240,180,.3)');
  for(let i=0;i<6;i++){const x=[.25,.28,.78,.82,.9,.23][i];k.palm(x*W+cam(.5),bank(x)*H,H*(.2+.05*(i%3)),i*.8,t,'#24342a',x<.5?.15:-.15)}
  k.ridge(x=>x<.3||x>.76?bank(x):.86,'#24342a',cam(.5),8);
  k.croc(W*(.48+st*.003)+cam(.6),H*.72,W*.16,t,1);k.croc(W*(.66-st*.002)+cam(.6),H*.77,W*.11,t+1,-1);
  g.fillStyle='#24342a';g.fillRect(W*.6+cam(.6),H*.655,W*.12,H*.012);for(let i=0;i<3;i++){g.beginPath();g.ellipse(W*(.62+i*.035)+cam(.6),H*.654,W*.012,H*.011,0,Math.PI,0);g.fill()}
  for(let i=0;i<3;i++)k.wader(W*(.33+i*.04)+cam(.6),H*(.7+.01*i),H*.1,t,'#24342a',i*2,1);
  g.fillStyle='#121a15';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.25,H*.85,W*.5,H*.87,W*.68,H*.9);g.bezierCurveTo(W*.82,H*.92,W*.93,H*.89,W,H*.88);g.lineTo(W,H);g.fill();
  for(let i=0;i<3;i++){const q=((st*.03+i*.35)%1.3)-.15;k.flyer(W*q,H*(.18+.05*i),H*.015,t*1.4+i,'#5a6660',3.5)}
  k.motes(t,st,40,'255,250,200',101,.35,.8)},
primoPiano(k,t,st,cam){const{W,H}=k;k.palm(W*.0+cam(1),H*1.05,H*.55,.2,t,'#09100c',.25);k.fern(W*.95+cam(1),H*1.01,H*.24,.7,t,'#09100c')}
}})();
window.PORTALE.prec='13_m101';window.PORTALE.succ='15_m94';
