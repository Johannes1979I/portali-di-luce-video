/* Portale 61 · M42 Nebulosa di Orione → 19 marzo 681: i Bulgari di Alzeco in Molise */
window.PORTALE={
n:'61',nome:'M42 Nebulosa di Orione',costellazione:'Costellazione di Orione',distanza:'≈ 1.344 anni luce',scatto:'19 marzo 2025',scattoAnno:2025,
asset:'../asset/61/',fuoco:[.495,.5],zoom:2,
sottotitolo:'Dalla grande nebulosa di Orione alle colline del Molise, dove vivono cavalieri arrivati dalle steppe.',
stelle:['Spegniamo le stelle in primo piano: sono vicine, la loro luce è partita da poco.','Resta la Nebulosa di Orione: la fabbrica di stelle più vicina a noi. Si vede anche a occhio nudo, nella spada di Orione.'],
anniFa:1344,dataArrivo:'19 marzo 681',arrivo:'I Bulgari in Molise',etichettaArrivo:'La luce di Orione parte',
dove:{tipo:'mappa',box:[13.4,40.9,15.6,42.2],punto:[14.52,41.48],etichetta:'qui: Campochiaro, tra Boiano e Sepino',titolo:'Dove siamo',nota:'Sono i confini di oggi.',nomi:[['Matese',14.3,41.43,'#3b2a1a'],['Benevento',14.78,41.13,'#3b2a1a'],['Adriatico',15.3,42.05,'#bfe3ff']]},
capScena:'I cavalieri del Molise',epoca:'marzo 681 · Molise',
didascalie:['Tra Boiano e Sepino vivono da qualche anno cavalieri venuti da lontanissimo, dalle steppe: i Bulgari del capo Alzeco.','Il duca longobardo di Benevento ha dato loro queste terre. Allevano cavalli e, quando muoiono, vengono sepolti con il loro cavallo.','Intanto a Costantinopoli si chiude un grande concilio, e sul Danubio nasce il primo regno dei Bulgari.'],
frase:['«Sepolti con il cavallo?»','«Era il loro compagno di tutta la vita. Li hanno ritrovati insieme, milletrecento anni dopo.»'],pagina:'…',capitolo:'Portale 61',
personaggi:{x:.15,u:.45,forma:.76,rimTop:'rgba(255,205,160,.95)',rimLow:'rgba(255,215,170,.9)'},
suono:{vento:.08,rombo:0,rumoreScena:['bandpass',600,500,1,.02,3,3]},
scienza:['La Nebulosa di Orione (M42) è una nube enorme dove nascono stelle; al centro c’è il Trapezio, quattro stelle giovanissime che la illuminano.','Lo storico Paolo Diacono racconta che il duca Alzeco e i suoi Bulgari ebbero terre «spaziose e deserte» intorno a Sepino, Boiano e Isernia.','Nella necropoli di Vicenne, a Campochiaro, scoperta nel 1987, sono state trovate tombe di cavalieri sepolti insieme al loro cavallo.'],
verifiche:['M42 è a circa 1.344 anni luce: la luce parte nel marzo del 681.','Il terzo Concilio di Costantinopoli si chiude nel settembre del 681; il primo regno bulgaro sul Danubio è riconosciuto da Bisanzio nello stesso anno.','L’arrivo dei Bulgari in Molise è datato intorno al 667–668.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
return{
disegna(k,t,st,cam){const{g,W,H}=k;const d=k.sm(0,14,st);
  k.sky([[0,'#1a2450'],[.5,'#8a7a9c'],[.82,'#f0a87c'],[1,'#ffd09a']],.6);g.save();g.globalAlpha=d;k.sky([[0,'#5a82be'],[.55,'#b0c0d6'],[.85,'#eedcc4'],[1,'#f6e2c4']],.6);g.restore();
  g.save();g.globalAlpha=1-k.sm(0,6,st);k.stars(t,220,.45,cam(.05),610,1);g.restore();
  k.sun(W*.25+cam(.08),H*(.56-.12*k.ease(k.sm(0,18,st))),H*.035,'255,240,210','255,180,120',.9);
  /* il Matese ancora innevato e le colline */
  const tri=v=>1-2*Math.abs(((v%1)+1)%1-.5),P=x=>.42-.1*tri(x*1.3+.2)**1.4-.03*tri(x*4.7);k.ridge(P,'rgba(130,130,160,.9)',cam(.05),3);g.save();g.beginPath();g.rect(0,0,W,H*.36);g.clip();k.ridge(x=>P(x)+.002,'rgba(245,245,255,.9)',cam(.05),3);g.restore();
  k.ridge(x=>.56-.03*Math.sin(x*3+.4)-.01*Math.sin(x*9),'#6a7a4a',cam(.12));g.fillStyle='#7a8a4e';g.fillRect(0,H*.6,W,H*.4);
  /* il villaggio di legno con il fumo */
  for(let i=0;i<5;i++){const x=W*(.62+i*.06)+cam(.2);g.fillStyle='#4a3a2a';g.fillRect(x,H*.56,W*.04,H*.04);g.fillStyle='#5a4a30';g.beginPath();g.moveTo(x-W*.005,H*.56);g.lineTo(x+W*.02,H*.53);g.lineTo(x+W*.045,H*.56);g.fill();if(i%2==0){g.save();g.globalAlpha=.3;k.plume(x+W*.02,H*.53,st+i,8,.03,.08,.2,611+i);g.restore()}}
  /* i cavalieri al galoppo sulla collina */
  const q=k.ease(k.sm(0,16,st));for(let i=0;i<4;i++){const x=W*(1.15-.75*q+i*.09)+cam(.45),y=H*(.82+.03*(i%2));k.beast(x,y,H*.16,st*6+i,1,'#2a1e16','rgba(255,220,170,.8)',-1);
    const r=k.umano(x+H*.01,y-H*.12,H*.15,t,{dir:-1,seduto:1,china:.25,a1:[i==0?2.6:.9,.2],a2:[.9,.3],veste:.5,capelli:.9,col:'#1e1612',rim:'rgba(255,220,170,.85)'});
    if(i==0){g.strokeStyle='#6a4a2a';g.lineWidth=2;g.beginPath();g.arc(r.mano1[0]+H*.02,r.mano1[1]+H*.02,H*.035,-1.2,1.2);g.stroke()}}
  /* un puledro e la madre al pascolo */
  k.beast(W*.42+cam(.5),H*.9,H*.12,st*.5,.15,'#3a2a1c','rgba(255,220,170,.7)',1);k.beast(W*.47+cam(.5),H*.91,H*.08,st*.5+1,.15,'#4a3422','rgba(255,220,170,.7)',1);
  k.grass(0,W,H*.94,H*.05,t,'#4a5a2a',90,612);
  g.fillStyle='#2a3014';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.25;k.motes(t,st,40,'255,240,215',613,.4,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.08,t,'#14180c',40,3)}
}})();
window.PORTALE.prec='60_manubrio';window.PORTALE.succ='62_iris';
