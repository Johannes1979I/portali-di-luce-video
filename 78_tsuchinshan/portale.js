/* Portale 78 · Cometa C/2023 A3 Tsuchinshan-ATLAS → la luce è partita 4 minuti fa; la storia è adesso: ottobre 2024, tutta l'Italia alza gli occhi */
window.PORTALE={
n:'78',nome:'Cometa C/2023 A3 (Tsuchinshan-ATLAS)',costellazione:'Costellazione del Serpente',distanza:'≈ 4 minuti luce',scatto:'ottobre 2024',scattoAnno:2024,
asset:'../asset/78/',fuoco:[.515,.389],zoom:1.9,spegni:false,
sottotitolo:'La cometa dell’ottobre 2024: per qualche sera, in tutta Italia, la gente alza gli occhi al cielo.',
stelle:['La cometa Tsuchinshan-ATLAS: la testa luminosa, la coda larga verso l’alto e, verso il basso, una punta sottile.','Quella punta è l’«anti-coda»: polvere lungo l’orbita della cometa, che vediamo quasi di taglio.'],
anniFa:4/525960,luce:{n:4,unita:'minuti',testo:'4 minuti',nota:'prima dello scatto',ponte:'E la sua storia è adesso'},dataArrivo:'ottobre 2024',arrivo:'Tutta l’Italia guarda la cometa',etichettaArrivo:'La luce della cometa parte',
dove:{tipo:'globo',lon0:12,lat0:30,punto:[12.5,42.5],etichetta:'in tutta Italia',titolo:'Dove siamo',nota:'Si vedeva da ogni parte d’Italia, dopo il tramonto.'},
capScena:'Tutti con il naso all’insù',epoca:'ottobre 2024 · una piazza italiana',
didascalie:['Ottobre 2024. Dopo il tramonto, verso ovest, si vede a occhio nudo una cometa: la Tsuchinshan-ATLAS.','Ha la coda e anche una «anti-coda», una punta sottile che sembra rivolta verso il Sole: è polvere che vediamo di taglio.','L’ultima volta era passata decine di migliaia di anni fa. Per qualche sera, in tutta Italia, la gente si ferma e alza gli occhi.'],
frase:['«Tutti a guardare lo stesso cielo.»','«Succede di rado. Quando succede, è una festa.»'],pagina:'…',capitolo:'Portale 78',
personaggi:{x:.15,u:.45,forma:.85,rimTop:'rgba(255,200,160,.9)',rimLow:'rgba(255,210,170,.85)'},
suono:{vento:.03,rombo:0,rumoreScena:['bandpass',700,600,1,.025,3,3]},
scienza:['La cometa C/2023 A3 fu scoperta nel 2023 dall’osservatorio cinese di Zijinshan (Purple Mountain) e dal sistema ATLAS. Passò al perielio il 27 settembre 2024 e vicino alla Terra il 12 ottobre.','Il 12 ottobre 2024 era a circa 70 milioni di km (0,47 unità astronomiche): la luce impiega circa 4 minuti.','L’anti-coda si vede quando la Terra passa quasi sul piano dell’orbita della cometa: la polvere lasciata indietro appare come una punta dalla parte del Sole.'],
verifiche:['«Decine di migliaia di anni» è l’ordine di grandezza stimato per il passaggio precedente; dopo questo giro la cometa potrebbe anche lasciare il sistema solare. Sono stime incerte.','La piazza è inventata: rappresenta le tante piazze italiane dove la gente si fermò a guardarla.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
return{
disegna(k,t,st,cam){const{g,W,H}=k;const d=k.sm(0,14,st);
  k.sky([[0,'#1a2252'],[.45,'#5a4a7a'],[.75,'#e08a60'],[1,'#ffc080']],.66);g.save();g.globalAlpha=d*.75;k.sky([[0,'#060a24'],[.5,'#1c2048'],[.8,'#6a3a4a'],[1,'#c06a48']],.66);g.restore();
  g.save();g.globalAlpha=k.sm(4,12,st);k.stars(t,160,.45,cam(.05),780,1);g.restore();
  /* la cometa: coda verso l'alto, anti-coda sottile verso il basso */
  const a=k.sm(2,7,st),KX=W*.62+cam(.06),KY=H*.33;g.save();g.globalAlpha=a;g.globalCompositeOperation='lighter';
  const tg=g.createLinearGradient(KX,KY,KX+W*.08,KY-H*.3);tg.addColorStop(0,'rgba(255,240,215,.7)');tg.addColorStop(1,'rgba(255,240,215,0)');g.fillStyle=tg;g.beginPath();g.moveTo(KX-H*.006,KY);g.lineTo(KX+W*.03,KY-H*.32);g.lineTo(KX+W*.13,KY-H*.3);g.lineTo(KX+H*.006,KY);g.fill();
  const ag=g.createLinearGradient(KX,KY,KX-W*.06,KY+H*.25);ag.addColorStop(0,'rgba(255,240,215,.5)');ag.addColorStop(1,'rgba(255,240,215,0)');g.strokeStyle=ag;g.lineWidth=H*.003;g.beginPath();g.moveTo(KX,KY);g.lineTo(KX-W*.06,KY+H*.25);g.stroke();
  k.glow(KX,KY,H*.03,'255,245,225',.9);g.fillStyle='#fff';g.beginPath();g.arc(KX,KY,H*.004,0,k.TAU);g.fill();g.restore();
  /* la piazza: il campanile, i palazzi, i lampioni */
  const y=H*.7;k.seed(781);for(let i=0;i<12;i++){const x=W*(i*.09)+cam(.2),h=H*(.12+.1*k.rnd());g.fillStyle='#1a1620';g.fillRect(x,y-h,W*.085,h);for(let r=0;r<3;r++)for(let c=0;c<3;c++)if(k.rnd()<.4){g.fillStyle='rgba(255,210,150,.65)';g.fillRect(x+W*(.012+c*.025),y-h+H*(.03+r*.04),W*.01,H*.02)}}
  const CX=W*.32+cam(.2);g.fillStyle='#16121c';g.fillRect(CX,y-H*.36,W*.045,H*.36);g.beginPath();g.moveTo(CX-W*.004,y-H*.36);g.lineTo(CX+W*.0225,y-H*.42);g.lineTo(CX+W*.049,y-H*.36);g.fill();
  g.fillStyle='#2a2428';g.fillRect(0,y,W,H*.3);for(let i=0;i<6;i++){g.fillStyle='rgba(255,220,170,.05)';g.fillRect(0,y+H*(.02+i*.04),W,1)}
  for(let i=0;i<4;i++){const x=W*(.12+i*.26)+cam(.3);g.fillStyle='#0c0a10';g.fillRect(x,y-H*.08,3,H*.16);g.save();g.globalCompositeOperation='lighter';k.glow(x+1,y-H*.08,H*.035,'255,190,110',.65*(1-d*.2));g.restore()}
  /* la gente: si ferma, indica, qualcuno fotografa con il telefono */
  const stop=k.sm(3,6,st);for(let i=0;i<11;i++){const x=W*(.3+i*.06+.02*Math.sin(i*2.3))+cam(.45),walk=1-stop,up=stop*(.6+.4*Math.sin(i*1.7)),s=H*(.17+.03*(i%3));
    const r=k.umano(x+walk*Math.sin(st*.5+i)*W*.02,H*(.9+.015*(i%3)),s,t,{dir:i%2?1:-1,passo:st*1.5+i,cammina:walk*.6,china:-.25*up,a1:[i%3==0?2.6*up+.4:.5+1.4*up,.3],a2:[.4+.3*up,.3],veste:.6,capelli:.6+.3*(i%2),col:['#1a1420','#201822','#16121a'][i%3],rim:'rgba(255,190,140,.75)'});
    if(i%3==1&&stop>.5){g.fillStyle='rgba(190,220,255,.9)';g.fillRect(r.mano1[0]-H*.006,r.mano1[1]-H*.02,H*.012,H*.02);g.save();g.globalCompositeOperation='lighter';k.glow(r.mano1[0],r.mano1[1]-H*.01,H*.02,'170,210,255',.5);g.restore()}}
  g.fillStyle='#0e0c10';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.2;k.motes(t,st,30,'255,225,200',782,.2,.6);g.restore()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='77_lemmon';window.PORTALE.succ='79_ztf';
