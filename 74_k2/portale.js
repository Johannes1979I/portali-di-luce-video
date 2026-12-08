/* Portale 74 · Cometa C/2017 K2 → la luce è partita 15 minuti fa; il viaggio della cometa è cominciato milioni di anni fa, nella Nube di Oort */
window.PORTALE={
n:'74',nome:'Cometa C/2017 K2 (PanSTARRS)',costellazione:'Costellazione dell’Ofiuco',distanza:'≈ 15 minuti luce',scatto:'luglio 2022',scattoAnno:2022,
asset:'../asset/74/',fuoco:[.515,.478],zoom:2.6,spegni:false,
sottotitolo:'Una cometa arrivata dai confini del sistema solare, dopo un viaggio di milioni di anni.',
stelle:['La cometa K2 è il batuffolo azzurro al centro, con una coda debole verso il basso.','È una palla di ghiaccio e polvere larga qualche chilometro: scaldandosi vicino al Sole, si circonda di gas.'],
anniFa:15/525960,luce:{n:15,unita:'minuti',testo:'15 minuti',nota:'prima dello scatto',ponte:'Ma il suo viaggio è cominciato prima'},dataArrivo:'milioni di anni fa',arrivo:'La cometa lascia la Nube di Oort',etichettaArrivo:'La luce della cometa parte',
dove:{tipo:'globo',lon0:12,lat0:28,punto:[12.5,42.5],etichetta:'noi la guardiamo da qui',titolo:'Da dove la guardiamo',nota:'La cometa era a circa 270 milioni di km da noi.'},
capScena:'Il viaggio della cometa',epoca:'il sistema solare · milioni di anni',
didascalie:['La cometa K2 viene dalla Nube di Oort: un guscio di miliardi di blocchi di ghiaccio, lontanissimo, ai confini del sistema solare.','È stata scoperta nel 2017, quando era ancora oltre l’orbita di Saturno: una cometa già attiva così lontano dal Sole non si era mai vista.','Il suo viaggio verso il Sole è durato milioni di anni. Nel luglio 2022 è passata alla minima distanza dalla Terra.'],
frase:['«Milioni di anni di viaggio, e passa in un’estate.»','«Per questo bisogna esserci, la notte giusta.»'],pagina:'…',capitolo:'Portale 74',
personaggi:{x:.15,u:.45,forma:.85,rimTop:'rgba(150,210,255,.85)',rimLow:'rgba(255,210,160,.8)'},
suono:{vento:0,rombo:.02,rumoreScena:['bandpass',300,200,1,.015,3,3]},
scienza:['La Nube di Oort è così lontana che la luce del Sole ci mette più di un anno per arrivarci. Nessuno l’ha mai vista: la conosciamo dalle comete che ne arrivano.','La cometa C/2017 K2 fu scoperta il 21 maggio 2017 dal telescopio Pan-STARRS, alle Hawaii, a circa 16 unità astronomiche dal Sole.','Il 14 luglio 2022 passò a circa 1,8 unità astronomiche dalla Terra (270 milioni di km): la luce impiega circa 15 minuti.'],
verifiche:['Distanza al 14 luglio 2022: circa 1,8 unità astronomiche, 15 minuti luce. Lo scatto è di luglio 2022.','«Milioni di anni» è un ordine di grandezza: le comete che arrivano dalla Nube di Oort impiegano milioni di anni a cadere verso il Sole. Per K2 non c’è una data precisa.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
return{
disegna(k,t,st,cam){const{g,W,H}=k;g.fillStyle='#02030a';g.fillRect(0,0,W,H);k.stars(t,380,1,cam(.03),740,1);k.milkyWay(cam(.03),741,.06);
  const CX=W*.6+cam(.08),CY=H*.58,sq=.34;
  /* la Nube di Oort: un guscio di puntini ghiacciati, lontanissimo */
  const oa=k.sm(0,3,st)*(1-k.sm(9,12,st)*.6);k.seed(742);for(let i=0;i<500;i++){const a=k.rnd()*k.TAU,r=H*(1.1+.5*k.rnd());const x=CX+Math.cos(a+st*.004)*r,y=CY+Math.sin(a+st*.004)*r*.62;if(x<0||x>W||y<0||y>H)continue;g.fillStyle=`rgba(180,210,240,${.5*oa*k.rnd()})`;g.fillRect(x,y,1.5,1.5)}
  /* il Sole e le orbite dei pianeti */
  k.glow(CX,CY,H*.1,'255,220,150',.8);g.fillStyle='#fff6d8';g.beginPath();g.arc(CX,CY,H*.012,0,k.TAU);g.fill();
  const orb=[[.05,'Mercurio'],[.08,''],[.11,'Terra'],[.15,'Marte'],[.25,'Giove'],[.36,'Saturno'],[.52,'Urano'],[.66,'Nettuno']];
  orb.forEach(([r,n],i)=>{g.strokeStyle=n=='Terra'?'rgba(120,180,255,.5)':'rgba(160,180,220,.22)';g.lineWidth=1;g.beginPath();g.ellipse(CX,CY,r*H,r*H*sq,0,0,k.TAU);g.stroke();
    const a=t*.6/Math.pow(r*10,1.5)+i*1.7,px=CX+Math.cos(a)*r*H,py=CY+Math.sin(a)*r*H*sq;g.fillStyle=n=='Terra'?'#7ab8ff':'#d8d0c0';g.beginPath();g.arc(px,py,Math.max(1.5,H*.004),0,k.TAU);g.fill();
    if(n&&k.sm(4,6,st)*(1-k.sm(13,14,st))>0)k.text(n,px,py-H*.02,`500 ${H*.018}px Manrope,system-ui,sans-serif`,'#c8d4ec',.6*k.sm(4,6,st)*(1-k.sm(13,14,st)),'center')});
  /* la cometa che cade dall'alto: la coda cresce vicino al Sole e punta sempre lontano dal Sole */
  const q=k.ease(k.sm(0,19,st)),r0=1.25,r1=.13,ang=lerp(-2.25,-1.15,q),rr=lerp(r0,r1,q*q*.6+q*.4);function lerp(a,b,u){return a+(b-a)*u}
  const kx=CX+Math.cos(ang)*rr*H,ky=CY+Math.sin(ang)*rr*H*sq*1.6,dx=kx-CX,dy=ky-CY,dl=Math.hypot(dx,dy)||1,tail=H*(.02+.3*Math.pow(1-rr/r0,2));
  g.save();g.globalCompositeOperation='lighter';const tg=g.createLinearGradient(kx,ky,kx+dx/dl*tail,ky+dy/dl*tail);tg.addColorStop(0,'rgba(150,220,255,.75)');tg.addColorStop(1,'rgba(150,220,255,0)');g.strokeStyle=tg;g.lineWidth=H*.012;g.lineCap='round';g.beginPath();g.moveTo(kx,ky);g.lineTo(kx+dx/dl*tail,ky+dy/dl*tail);g.stroke();
  k.glow(kx,ky,H*.03,'140,230,240',.8);g.fillStyle='#e8ffff';g.beginPath();g.arc(kx,ky,H*.004,0,k.TAU);g.fill();
  /* la scia del percorso fatto */
  g.globalAlpha=.35;g.strokeStyle='rgba(140,200,240,.5)';g.setLineDash([3,6]);g.lineWidth=1;g.beginPath();for(let i=0;i<=30;i++){const qq=q*i/30,a2=lerp(-2.25,-1.15,qq),r2=lerp(r0,r1,qq*qq*.6+qq*.4),x=CX+Math.cos(a2)*r2*H,y=CY+Math.sin(a2)*r2*H*sq*1.6;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.setLineDash([]);g.restore();
  const lb=k.sm(7.8,8.8,st)*(1-k.sm(13,14,st));if(lb>0)k.text('2017: scoperta qui',kx+H*.03,ky-H*.02,`600 ${H*.022}px Manrope,system-ui,sans-serif`,'#ffffff',lb,'left');
  const lb2=k.sm(15,16,st);if(lb2>0)k.text('luglio 2022',kx+H*.03,ky+H*.03,`600 ${H*.022}px Manrope,system-ui,sans-serif`,'#9fd0ff',lb2,'left');
  g.save();g.globalAlpha=.2;k.motes(t,st,30,'200,230,255',743,.15,.6);g.restore()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='73_giove';window.PORTALE.succ='75_pons_brooks';
