/* Portale 77 · Cometa C/2025 A6 Lemmon → la luce è partita 5 minuti fa; il suo passaggio precedente, più di mille anni fa,
   cade nell'Alto Medioevo: sopra i cavalieri bulgari del Molise (portale 61). Il ragazzo la riconosce. */
window.PORTALE={
n:'77',nome:'Cometa C/2025 A6 (Lemmon)',costellazione:'Costellazione del Serpente',distanza:'≈ 5 minuti luce',scatto:'28 ottobre 2025',scattoAnno:2025,
clip:{file:'../asset/77/scena.mp4',audio:'../asset/77/ambiente.m4a',x:[.3,.72]},
asset:'../asset/77/',fuoco:[.455,.353],zoom:1.9,spegni:false,
sottotitolo:'Una cometa che torna dopo più di mille anni: l’ultima volta passò sopra il Medioevo che abbiamo già visto.',
stelle:['La cometa Lemmon: la testa verde in alto e una lunga coda di gas, sottile e mossa dal vento del Sole.','Nei riquadri, la stessa cometa elaborata per mostrare i filamenti della coda.'],
anniFa:5/525960,luce:{n:5,unita:'minuti',testo:'5 minuti',nota:'prima dello scatto',ponte:'Ma l’ultima volta era passata molto prima'},dataArrivo:'circa 682',arrivo:'La cometa passa sopra il Molise dei cavalieri',etichettaArrivo:'La luce della cometa parte',
dove:{tipo:'mappa',box:[13.4,40.9,15.6,42.2],punto:[14.52,41.48],etichetta:'qui: Campochiaro, tra Boiano e Sepino',titolo:'Dove siamo',nota:'Lo stesso posto del portale 61.',nomi:[['Matese',14.3,41.43,'#3b2a1a'],['Benevento',14.78,41.13,'#3b2a1a'],['Adriatico',15.3,42.05,'#bfe3ff']]},
capScena:'La cometa del Medioevo',epoca:'circa 682 · Molise',
didascalie:['Ottobre 2025: la cometa Lemmon passa a circa 90 milioni di km dalla Terra. Si vede anche a occhio nudo.','Il suo giro intorno al Sole dura più di mille anni: l’ultima volta era passata intorno al 682 (stima incerta), nell’Alto Medioevo.','Quelle notti i cavalieri bulgari del Molise potevano vederla sopra il Matese, come l’abbiamo vista noi.'],
frase:['Qualcuno la guardava. Ci stavamo tutti.','«È il suo cuore. Si consuma un po’. Ma è così che si vede.»'],pagina:'677',capitolo:'Portale 77',
personaggi:{x:.15,u:.45,forma:.85,rimTop:'rgba(150,240,200,.85)',rimLow:'rgba(255,210,160,.85)'},
suono:{vento:.08,rombo:0,rumoreScena:['bandpass',600,500,1,.02,3,3]},
scienza:['La cometa C/2025 A6 fu scoperta il 3 gennaio 2025 dal Mount Lemmon Survey, in Arizona. Passò alla minima distanza dalla Terra il 21 ottobre 2025 e al perielio l’8 novembre.','Il suo periodo, prima di questo passaggio, era stimato in circa 1.300–1.400 anni; dopo il passaggio vicino ai pianeti si è un po’ accorciato.','Il 28 ottobre 2025 era a circa 0,6 unità astronomiche: la luce impiega circa 5 minuti.'],
verifiche:['Regola delle stime incerte: con un periodo di circa 1.350 anni il passaggio precedente cade tra il 625 ed il 725 circa (periodo di 1.300–1.400 anni), quando i Bulgari di Alzeco erano in Molise. Nel libro e nel video è «circa 682», un anno dopo il portale 61 (marzo 681): è una stima, non una data registrata.','Non ci sono cronache che parlino di una cometa vista in Molise in quegli anni: la scena è una ricostruzione.'],
daDecidere:[]
};
window.SCENA=(()=>{
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#03061a'],[.55,'#0e1636'],[.85,'#1e2442'],[1,'#30304a']],.7);k.stars(t,300,.65,cam(.05),770,1);k.milkyWay(cam(.05),771,.05);
  /* la cometa sopra il Matese */
  const a=k.sm(0,4,st),KX=W*.62+cam(.06),KY=H*.2;g.save();g.globalAlpha=a;g.globalCompositeOperation='lighter';
  for(let i=0;i<5;i++){const off=(i-2)*H*.012,tg=g.createLinearGradient(KX,KY,KX+W*.18,KY-H*.2);tg.addColorStop(0,'rgba(150,220,255,.45)');tg.addColorStop(1,'rgba(150,220,255,0)');g.strokeStyle=tg;g.lineWidth=H*.004;g.beginPath();g.moveTo(KX,KY);g.quadraticCurveTo(KX+W*.08+off,KY-H*.08+Math.sin(st*.4+i)*H*.01,KX+W*.2+off*2,KY-H*.2+off);g.stroke()}
  k.glow(KX,KY,H*.045,'110,255,180',.8);g.fillStyle='#eafff4';g.beginPath();g.arc(KX,KY,H*.005,0,k.TAU);g.fill();g.restore();
  /* il Matese con la prima neve e le colline */
  const tri=v=>1-2*Math.abs(((v%1)+1)%1-.5),P=x=>.46-.1*tri(x*1.3+.2)**1.4-.03*tri(x*4.7);k.ridge(P,'#20243a',cam(.05),3);g.save();g.beginPath();g.rect(0,0,W,H*.39);g.clip();k.ridge(x=>P(x)+.002,'rgba(200,205,230,.6)',cam(.05),3);g.restore();
  k.ridge(x=>.6-.03*Math.sin(x*3+.4)-.01*Math.sin(x*9),'#141a14',cam(.12));g.fillStyle='#10140e';g.fillRect(0,H*.64,W,H*.36);
  /* il villaggio di legno con i fuochi */
  for(let i=0;i<5;i++){const x=W*(.6+i*.065)+cam(.2);g.fillStyle='#16120e';g.fillRect(x,H*.6,W*.04,H*.04);g.beginPath();g.moveTo(x-W*.005,H*.6);g.lineTo(x+W*.02,H*.57);g.lineTo(x+W*.045,H*.6);g.fill();if(i%2==0){const f=.85+.15*Math.sin(t*9+i);g.save();g.globalCompositeOperation='lighter';k.glow(x+W*.05,H*.63,H*.03*f,'255,150,60',.6);g.restore()}}
  /* i cavalieri fermi che guardano in alto; uno indica la cometa */
  for(let i=0;i<3;i++){const x=W*(.38+i*.11)+cam(.45),y=H*(.86+.03*(i%2));k.beast(x,y,H*.15,st*.4+i,.1,'#120e0c','rgba(150,220,200,.55)',-1);
    k.umano(x+H*.01,y-H*.11,H*.14,t,{dir:-1,seduto:1,china:-.25,a1:[i==1?2.7:.8,.2],a2:[.9,.3],veste:.5,capelli:.9,col:'#0e0a08',rim:'rgba(150,220,200,.75)'})}
  /* il ricordo: un'eco tratteggiata del portale 61 */
  const eco=k.sm(14.4,15.4,st);if(eco>0)k.text('Portale 61 · i cavalieri del Molise',W*.68,H*.4,`600 ${H*.022}px Manrope,system-ui,sans-serif`,'#bff5dc',eco*.9,'center');
  k.grass(0,W,H*.94,H*.05,t,'#0a0e08',90,772);g.fillStyle='#06080a';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.2;k.motes(t,st,30,'200,255,230',773,.2,.6);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.06,t,'#05070a',40,3)}
}})();
window.PORTALE.prec='76_marte';window.PORTALE.succ='78_tsuchinshan';
