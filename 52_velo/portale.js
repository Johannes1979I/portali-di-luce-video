/* Portale 52 · NGC 6992 Velo → 367 a.C.: Platone arriva a Siracusa per educare Dionisio II */
window.PORTALE={
n:'52',nome:'NGC 6992 Velo',costellazione:'Costellazione del Cigno',distanza:'≈ 2.390 anni luce (stima incerta)',scatto:'9 luglio 2024',scattoAnno:2024,
clip:{file:'../asset/52/scena.mp4',audio:'../asset/52/ambiente.m4a',x:.5},
asset:'../asset/52/',fuoco:[.475,.485],zoom:2,
sottotitolo:'Dalla nebulosa Velo a Siracusa, dove un filosofo prova a insegnare la geometria a un re.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta il Velo: i filamenti di gas lasciati da una stella esplosa migliaia di anni fa, ancora in espansione.'],
anniFa:2390,arrivo:'Siracusa: la luce del Velo parte',etichettaArrivo:'La luce del Velo parte',
dove:{tipo:'mappa',box:[12.2,36.2,16.4,38.7],punto:[15.29,37.06],etichetta:'qui: Siracusa (Sicilia)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Ionio',15.9,36.7,'#bfe3ff'],['Etna',14.99,37.75,'#3b2a1a'],['Sicilia',13.9,37.5,'#3b2a1a']]},
capScena:'Platone a Siracusa',epoca:'367 a.C. · Siracusa',
didascalie:['Siracusa è la città più potente dell’Occidente greco. Il nuovo tiranno, Dionisio II, è giovane: suo zio Dione chiama da Atene il filosofo Platone.','Platone vuole insegnare al giovane re la geometria e la giustizia. Per governare bene, dice, prima bisogna imparare a ragionare.','Per qualche mese, racconta Plutarco, la reggia si riempie di sabbia: tutti tracciano figure geometriche. Poi Dione viene esiliato, e il sogno finisce.'],
frase:['«Geometria per diventare re?»','«Platone diceva di sì. Il re, alla fine, ha preferito il potere.»'],pagina:'392',capitolo:'Portale 52',
personaggi:{x:.15,u:.45,forma:.72,rimTop:'rgba(255,205,150,.95)',rimLow:'rgba(255,215,170,.9)'},
suono:{vento:.05,rombo:0,rumoreScena:['bandpass',3400,3000,4,.014,3,3]},
scienza:['La nebulosa Velo è il resto di una supernova esplosa tra 10.000 e 20.000 anni fa nella costellazione del Cigno. NGC 6992 è il suo arco orientale.','Platone (circa 428–348 a.C.) andò tre volte in Sicilia. Nel secondo viaggio, nel 367 a.C., sperava di fare del giovane Dionisio II un «re filosofo».','Platone chiese ai suoi allievi di spiegare i moti strani dei pianeti usando soltanto cerchi: è il problema di «salvare i fenomeni», che l’astronomia si porterà dietro fino a Keplero.'],
verifiche:['Regola delle distanze incerte: si usa il valore, dentro le stime pubblicate, che porta all’evento; nel video è indicato come «stima incerta». Per il Velo le stime recenti danno circa 2.300–2.500 anni luce.','Con 2.390 anni luce la luce parte nel 367 a.C., l’anno del secondo viaggio di Platone a Siracusa.','La reggia piena di sabbia è un racconto di Plutarco (Vita di Dione, 13).'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
function tempio(k,x,y,h,n,col,rim){const{g}=k;const w=h*.1;for(let i=0;i<n;i++){const cx=x+i*h*.3;g.fillStyle=col;g.fillRect(cx-w/2,y-h,w,h);g.fillRect(cx-w*.75,y-h*1.04,w*1.5,h*.04);g.strokeStyle=rim;g.lineWidth=1;g.beginPath();g.moveTo(cx+w/2,y-h);g.lineTo(cx+w/2,y);g.stroke()}
  g.fillStyle=col;g.fillRect(x-h*.1,y-h*1.16,(n-1)*h*.3+h*.2,h*.12);g.beginPath();g.moveTo(x-h*.12,y-h*1.16);g.lineTo(x+(n-1)*h*.15,y-h*1.36);g.lineTo(x+(n-1)*h*.3+h*.12,y-h*1.16);g.fill()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const d=k.sm(2,16,st);
  k.sky([[0,'#3e5a96'],[.5,'#c0a0a8'],[.82,'#f4b080'],[1,'#ffd49a']],.6);g.save();g.globalAlpha=d*.75;k.sky([[0,'#0c1238'],[.55,'#4a3a68'],[1,'#c07a68']],.6);g.restore();
  g.save();g.globalAlpha=k.sm(8,16,st);k.stars(t,260,.5,cam(.05),520,1);g.restore();
  k.sun(W*.12+cam(.08),H*(.5+.1*k.sm(0,12,st)),H*.035,'255,236,200','255,160,90',1-k.sm(9,13,st));
  /* l'Etna lontano, con un filo di fumo */
  k.ridge(x=>.52-.12*Math.max(0,1-Math.abs(x-.3)*3.2)-.02*Math.sin(x*5),'rgba(120,110,140,.8)',cam(.05),3);g.save();g.globalAlpha=.25;k.plume(W*.3+cam(.05),H*.4,st,10,.05,.12,.25,521);g.restore();
  k.water(.58,.72,'#8a90b0','#1a2a4a',st,'255,200,150',24,.35*(1-d));
  /* Ortigia: il tempio e la reggia */
  g.fillStyle='#8a7a6a';g.fillRect(W*.48,H*.55,W*.6,H*.06);tempio(k,W*.56+cam(.15),H*.55,H*.18,6,'#d8ccb4','rgba(255,220,170,.7)');
  g.fillStyle='#6a5a4c';g.fillRect(W*.82+cam(.15),H*.46,W*.2,H*.09);for(let i=0;i<5;i++){g.fillStyle=`rgba(255,180,100,${.15+.6*d})`;g.fillRect(W*(.84+i*.03)+cam(.15),H*.49,W*.008,H*.02)}
  /* la nave di Platone attraccata */
  const sx=W*.4+cam(.3),sy=H*.66;g.fillStyle='#2a2018';g.beginPath();g.moveTo(sx-H*.14,sy-H*.02);g.quadraticCurveTo(sx,sy+H*.03,sx+H*.14,sy-H*.02);g.lineTo(sx+H*.17,sy-H*.06);g.lineTo(sx-H*.17,sy-H*.06);g.fill();g.strokeStyle='#2a2018';g.lineWidth=2;g.beginPath();g.moveTo(sx,sy-H*.05);g.lineTo(sx,sy-H*.2);g.stroke();
  /* il cortile della reggia: sabbia, e figure geometriche */
  g.fillStyle='#c4ac84';g.beginPath();g.moveTo(0,H*.74);g.lineTo(W,H*.72);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  const fig=[[.38,.86,0],[.58,.9,1],[.75,.84,2],[.92,.88,0]];fig.forEach(([fx,fy,tp],i)=>{const x=W*fx+cam(.5),y=H*fy,p=k.sm(i*2.5,i*2.5+5,st),r=H*.05;g.strokeStyle='rgba(90,66,40,.8)';g.lineWidth=1.6;g.beginPath();
    if(tp==0){g.ellipse(x,y,r,r*.3,0,0,k.TAU*p);g.stroke();g.beginPath();g.moveTo(x-r,y);g.lineTo(x-r+2*r*p,y);g.stroke()}else if(tp==1){g.moveTo(x-r,y+r*.2);g.lineTo(x-r+2*r*Math.min(1,p*2),y+r*.2);if(p>.5){g.lineTo(x-r+2*r,y-r*.4*(p-.5)*2)}g.stroke()}else{g.rect(x-r*.6,y-r*.2,r*1.2*p,r*.4*p);g.stroke()}});
  /* Platone in piedi che spiega, il giovane re accovacciato, i cortigiani */
  const PX=W*.62+cam(.55),PY=H*.95;k.umano(PX,PY,H*.3,t,{dir:-1,china:.1,a1:[.3,.2],a2:[1.2+.3*Math.sin(st*1.1),.3],veste:1,capelli:.6,col:'#2a2026',rim:'rgba(255,200,140,.9)'});
  const rr=k.umano(W*.5+cam(.55),H*.96,H*.24,t,{dir:1,seduto:1,china:.45,a1:[1.3,.4],a2:[1.5+.2*Math.sin(st*2),.3],veste:.9,capelli:.8,col:'#3a1e26',rim:'rgba(255,200,140,.9)'});
  g.fillStyle='#c8a040';g.beginPath();g.ellipse(rr.testa[0],rr.testa[1]-H*.016,H*.016,H*.005,0,0,k.TAU);g.fill();
  for(let i=0;i<4;i++)k.umano(W*(.76+i*.06)+cam(.55),H*(.93+.01*(i%2)),H*(.2+.02*(i%2)),t,{dir:-1,seduto:1,china:.3,a1:[.9,.6],a2:[1.1,.5],veste:.95,capelli:.7,col:'#221c22',rim:'rgba(255,200,140,.8)'});
  g.fillStyle='#2a2414';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,40,'255,225,180',522,.4,.8);g.restore()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='51_anello';window.PORTALE.succ='53_proboscide';
