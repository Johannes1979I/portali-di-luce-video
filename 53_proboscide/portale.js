/* Portale 53 · VdB 142 Proboscide d'Elefante → 390 a.C.: i Galli di Brenno a Roma, le oche del Campidoglio */
window.PORTALE={
n:'53',nome:'VdB 142 Proboscide d’Elefante',costellazione:'Costellazione di Cefeo',distanza:'≈ 2.415 anni luce (stima incerta)',scatto:'3 dicembre 2026',scattoAnno:2026,
clip:{file:'../asset/53/scena.mp4',audio:'../asset/53/ambiente.m4a',x:[.25,.65]},
asset:'../asset/53/',fuoco:[.48,.444],zoom:2,
sottotitolo:'Dalla Proboscide d’Elefante a Roma assediata: una notte sul Campidoglio, e delle oche che non dormono.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Proboscide d’Elefante: una lunga colonna di gas e polvere, scolpita dalla luce di stelle giovani.'],
anniFa:2415,arrivo:'Roma: la luce della Proboscide parte',etichettaArrivo:'La luce della Proboscide parte',
dove:{tipo:'mappa',box:[10.9,40.7,14.3,42.9],punto:[12.48,41.89],etichetta:'qui: Roma, il Campidoglio',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Tirreno',11.6,41.3,'#bfe3ff'],['Tevere',12.2,42.3,'#bfe3ff'],['Lazio',13.2,41.9,'#3b2a1a']]},
capScena:'Le oche del Campidoglio',epoca:'390 a.C. · Roma',
didascalie:['I Galli Senoni, guidati da Brenno, sconfiggono i Romani sul fiume Allia ed entrano in Roma. Gli ultimi difensori si chiudono sul Campidoglio.','Una notte i Galli si arrampicano sulla rupe. I cani non abbaiano, ma le oche sacre di Giunone starnazzano e svegliano Marco Manlio.','Alla fine Roma paga un riscatto in oro. Quando i Romani protestano per i pesi truccati, Brenno getta la spada sulla bilancia: «Vae victis», guai ai vinti.'],
frase:['«Salvati dalle oche?»','«Così racconta Livio. A volte basta qualcuno che non si stanca di fare rumore: quello giusto.»'],pagina:'394',capitolo:'Portale 53',
personaggi:{x:.15,u:.45,forma:.72,rimTop:'rgba(255,190,130,.95)',rimLow:'rgba(255,205,150,.9)'},
suono:{vento:.07,rombo:0,rumoreScena:['bandpass',900,1400,2.5,.03,2,3]},
scienza:['VdB 142, la Proboscide d’Elefante, è una nube di gas e polvere dentro la grande regione IC 1396, in Cefeo. Nella sua punta stanno nascendo nuove stelle.','Il sacco di Roma dei Galli è datato dalla tradizione al 390 a.C.; molti storici oggi preferiscono il 387 o il 386 a.C.','Il racconto delle oche, di Marco Manlio e del «vae victis» è dello storico Tito Livio (Storia di Roma, libro V), scritto più di tre secoli dopo.'],
verifiche:['Regola delle distanze incerte: si usa il valore, dentro le stime pubblicate (circa 2.400–3.000 anni luce), che porta all’evento; nel video è indicato come «stima incerta».','Con 2.415 anni luce la luce parte nel 390 a.C., la data tradizionale del sacco di Roma.','L’episodio delle oche è leggenda storica (Livio): il video lo racconta come tale.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
function oca(k,x,y,s,t,ph,alarm){const{g}=k;const fl=alarm?Math.sin(t*14+ph):0;g.fillStyle='#e8e4dc';g.beginPath();g.ellipse(x,y-s*.3,s*.42,s*.24,0,0,k.TAU);g.fill();
  g.strokeStyle='#e8e4dc';g.lineWidth=s*.12;g.lineCap='round';const nx=x+s*.32,ny=y-s*.42,hx=nx+s*.12,hy=ny-s*(.4+.1*alarm);g.beginPath();g.moveTo(nx,ny);g.quadraticCurveTo(nx+s*.18,ny-s*.2,hx,hy);g.stroke();
  g.fillStyle='#e8a040';g.beginPath();g.moveTo(hx+s*.05,hy-s*.02);g.lineTo(hx+s*.2,hy+s*.02*(1+fl));g.lineTo(hx+s*.05,hy+s*.05);g.fill();
  if(alarm){g.fillStyle='#d8d4cc';for(const o of[-1,1]){g.beginPath();g.moveTo(x-s*.1,y-s*.42);g.lineTo(x-s*.5,y-s*(.7+.25*fl*o));g.lineTo(x+s*.2,y-s*.45);g.fill()}}
  g.strokeStyle='rgba(255,210,150,.6)';g.lineWidth=1;g.beginPath();g.ellipse(x,y-s*.3,s*.42,s*.24,0,Math.PI,Math.PI*1.6);g.stroke()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#02041a'],[.6,'#0c1434'],[1,'#22203e']],.6);k.stars(t,320,.58,cam(.05),530,1);k.milkyWay(cam(.05),531,.06);
  const mx=W*.2+cam(.08),my=H*.16;g.fillStyle='#ece6d4';g.beginPath();g.arc(mx,my,H*.024,0,k.TAU);g.fill();g.fillStyle='#0c1434';g.beginPath();g.arc(mx-H*.012,my,H*.022,0,k.TAU);g.fill();
  /* la città in basso, con i fuochi dei Galli */
  g.fillStyle='#14121c';g.fillRect(0,H*.62,W,H*.38);for(let i=0;i<9;i++){const x=W*(.05+i*.06)+cam(.12),f=.8+.2*Math.sin(t*8+i);g.save();g.globalCompositeOperation='lighter';k.glow(x,H*.66,H*.05*f,'255,140,60',.4);g.restore()}
  /* la rupe del Campidoglio e il tempio di Giove in cima */
  const RX=W*.52+cam(.25);g.fillStyle='#24202a';g.beginPath();g.moveTo(RX-W*.12,H);g.lineTo(RX-W*.1,H*.7);g.lineTo(RX-W*.06,H*.52);g.lineTo(RX+W*.55,H*.48);g.lineTo(RX+W*.55,H);g.fill();
  g.strokeStyle='rgba(200,210,255,.25)';g.lineWidth=1;g.beginPath();g.moveTo(RX-W*.1,H*.7);g.lineTo(RX-W*.06,H*.52);g.lineTo(RX+W*.55,H*.48);g.stroke();
  g.fillStyle='#2e2a36';g.fillRect(RX+W*.2,H*.33,W*.24,H*.15);g.beginPath();g.moveTo(RX+W*.19,H*.33);g.lineTo(RX+W*.32,H*.25);g.lineTo(RX+W*.45,H*.33);g.fill();for(let i=0;i<6;i++){g.fillStyle='#3a3644';g.fillRect(RX+W*(.21+i*.042),H*.35,W*.012,H*.13)}
  /* i Galli che si arrampicano */
  const climb=k.ease(k.sm(2,9,st)),fall=k.sm(10.5,12.5,st);for(let i=0;i<3;i++){const u=Math.min(1,climb*(1-.15*i)),x=RX-W*(.11-.05*u)-i*W*.015,y=H*(1.05-.5*u)+H*.05*i+H*.3*fall*(i==0?1:0),r=k.umano(x,y,H*.17,t,{dir:1,china:.5,a1:[2.6+.3*Math.sin(st*3+i),.3],a2:[2.2+.3*Math.cos(st*3+i),.3],veste:.5,capelli:.9,col:'#100e14',rim:'rgba(255,170,100,.6)'})}
  /* le oche sacre: dormono, poi l'allarme */
  const al=k.sm(8.5,9.2,st)*(1-k.sm(15,17,st)*.5);for(let i=0;i<4;i++)oca(k,RX+W*(.03+i*.06),H*.52,H*.075,t,i,al);
  if(al>.3){for(let i=0;i<4;i++){const ph=(st*1.4+i*.3)%1;k.text(i%2?'qua!':'quaa!',RX+W*(.06+i*.06),H*(.4-.06*ph),`700 ${H*.022}px Manrope,system-ui,sans-serif`,'#fff2d0',al*(1-ph),'center')}}
  /* Marco Manlio accorre e respinge il primo Gallo */
  const mm=k.ease(k.sm(9.2,11,st)),MX=RX+W*(.36-.32*mm);g.save();g.globalCompositeOperation='lighter';k.glow(MX+H*.04,H*.4,H*.1,'255,150,70',.45*k.sm(9,10,st));g.restore();
  k.umano(MX,H*.51,H*.2,t,{dir:-1,passo:st*4,cammina:mm<1?.9:0,a1:[mm>.9?1.6:.4,.1],a2:[2.5,.3],veste:.6,col:'#1a1418',rim:'rgba(255,180,110,.9)'});
  g.fillStyle='#08070c';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;g.globalCompositeOperation='lighter';k.motes(t,st,30,'255,170,100',532,1,.8);g.restore()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='52_velo';window.PORTALE.succ='54_gufo';
