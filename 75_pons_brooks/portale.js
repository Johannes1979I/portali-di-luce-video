/* Portale 75 · Cometa 12P/Pons-Brooks → la luce è partita 13 minuti fa; la cometa torna ogni 71 anni: sotto di lei il mondo cambia, lei no */
window.PORTALE={
n:'75',nome:'Cometa 12P/Pons-Brooks',costellazione:'Costellazione di Andromeda',distanza:'≈ 13 minuti luce',scatto:'12 marzo 2024',scattoAnno:2024,
clip:{file:'../asset/75/scena.mp4',audio:'../asset/75/ambiente.m4a',x:[.35,.6]},
asset:'../asset/75/',fuoco:[.69,.574],zoom:2.2,spegni:false,
sottotitolo:'Una cometa che torna ogni 71 anni: ogni volta trova sotto di sé un mondo diverso.',
stelle:['La cometa 12P è la testa verde a destra, con la coda che si allunga verso sinistra.','Il verde viene da un gas, il carbonio biatomico, che brilla quando la luce del Sole lo colpisce.'],
anniFa:13/525960,luce:{n:13,unita:'minuti',testo:'13 minuti',nota:'prima dello scatto',ponte:'Ma la sua storia comincia prima'},dataArrivo:'12 luglio 1812',arrivo:'Pons scopre la cometa a Marsiglia',etichettaArrivo:'La luce della cometa parte',
dove:{tipo:'globo',lon0:-20,lat0:30,punto:[5.37,43.3],etichetta:'Marsiglia, 1812',titolo:'Dove fu scoperta',nota:'Poi fu ritrovata negli Stati Uniti nel 1883.'},
capScena:'La messaggera',epoca:'1457 · 1812 · 1883 · 1954 · 2024',
didascalie:['La cometa 12P torna vicino al Sole ogni 71 anni. Nel marzo 2024 l’abbiamo fotografata così.','L’ultima volta era passata nel 1954, prima ancora nel 1883; Jean-Louis Pons la scoprì a Marsiglia nel 1812. Forse la videro anche nel 1385 e nel 1457.','È una messaggera: torna sempre uguale, e ogni volta trova sotto di sé un mondo diverso.'],
frase:['Le cose grandi non chiedono il permesso a nessuno per farsi trovare.','«In questo osservatorio è entrato come portinaio. Ha imparato guardando.»'],pagina:'669',capitolo:'Portale 75',
personaggi:{x:.15,u:.45,forma:.85,rimTop:'rgba(150,240,200,.85)',rimLow:'rgba(255,210,160,.8)'},
suono:{vento:.03,rombo:0,rumoreScena:['bandpass',900,800,1,.015,3,3]},
scienza:['La 12P/Pons-Brooks è larga circa 30 km. Nel 2023 ebbe delle esplosioni di gas che le diedero per qualche giorno la forma di due «corna».','Fu scoperta da Jean-Louis Pons il 12 luglio 1812 all’osservatorio di Marsiglia e ritrovata da William Brooks il 2 settembre 1883 a Phelps, negli Stati Uniti.','È passata al perielio, il punto più vicino al Sole, il 21 aprile 2024; il prossimo passaggio sarà nel 2095.'],
verifiche:['Il 12 marzo 2024 la cometa era a circa 1,6 unità astronomiche dalla Terra: circa 13 minuti luce.','I passaggi del 1385 e del 1457 sono ipotesi degli studiosi, basate su cronache cinesi ed europee: nel video sono detti «forse».','Le scene degli anni (1457, 1812, 1883, 1954, 2024) sono ricostruzioni libere di come poteva essere il cielo sopra luoghi diversi.'],
daDecidere:[]
};
window.SCENA=(()=>{
const EPO=[{y:'1457',t:'forse la vedono da una città del Quattrocento'},{y:'1812',t:'Pons la scopre a Marsiglia'},{y:'1883',t:'Brooks la ritrova negli Stati Uniti'},{y:'1954',t:'passa sopra l’Italia della prima televisione'},{y:'2024',t:'la fotografiamo noi'}];
function terra(k,i,cam,t,a){const{g,W,H}=k;if(a<=0)return;g.save();g.globalAlpha=a;const y=H*.72;g.fillStyle='#0c0e14';g.fillRect(0,y,W,H-y);
  if(i==0){for(let j=0;j<10;j++){const x=W*(.25+j*.075)+cam(.2),h=H*(.06+.08*((j*.37)%1));g.fillStyle='#14121a';g.fillRect(x,y-h,W*.05,h);if(j%3==0){g.fillRect(x+W*.015,y-h-H*.1,W*.02,H*.1);g.beginPath();g.moveTo(x+W*.012,y-h-H*.1);g.lineTo(x+W*.025,y-h-H*.14);g.lineTo(x+W*.038,y-h-H*.1);g.fill()}}
    g.fillStyle='#14121a';g.fillRect(W*.2+cam(.2),y-H*.05,W*.8,H*.05);for(let j=0;j<20;j++)g.fillRect(W*(.2+j*.04)+cam(.2),y-H*.07,W*.02,H*.02)}
  if(i==1){/* il porto di Marsiglia e l'osservatorio con la cupola */g.fillStyle='#10141c';g.fillRect(0,y+H*.02,W,H);for(let j=0;j<5;j++){const x=W*(.3+j*.12)+cam(.25);g.strokeStyle='#14141c';g.lineWidth=2;g.beginPath();g.moveTo(x,y+H*.02);g.lineTo(x,y-H*.18);g.moveTo(x-W*.03,y-H*.12);g.lineTo(x+W*.03,y-H*.12);g.stroke();g.fillStyle='#14141c';g.beginPath();g.moveTo(x-W*.05,y+H*.02);g.lineTo(x+W*.05,y+H*.02);g.lineTo(x+W*.04,y+H*.05);g.lineTo(x-W*.04,y+H*.05);g.fill()}
    const ox=W*.85+cam(.2);g.fillStyle='#16141c';g.fillRect(ox-W*.08,y-H*.12,W*.16,H*.14);g.beginPath();g.arc(ox,y-H*.12,W*.04,Math.PI,0);g.fill()}
  if(i==2){/* una fattoria americana con il mulino a vento */const fx=W*.6+cam(.25);g.fillStyle='#14121a';g.fillRect(fx,y-H*.1,W*.12,H*.1);g.beginPath();g.moveTo(fx-W*.01,y-H*.1);g.lineTo(fx+W*.06,y-H*.16);g.lineTo(fx+W*.13,y-H*.1);g.fill();g.fillStyle='rgba(255,200,120,.7)';g.fillRect(fx+W*.02,y-H*.07,W*.015,H*.03);
    const mx=W*.82+cam(.25);g.strokeStyle='#14121a';g.lineWidth=2;g.beginPath();g.moveTo(mx-W*.02,y);g.lineTo(mx,y-H*.22);g.lineTo(mx+W*.02,y);g.stroke();for(let j=0;j<8;j++){const a=j/8*k.TAU+t*.5;g.beginPath();g.moveTo(mx,y-H*.22);g.lineTo(mx+Math.cos(a)*H*.05,y-H*.22+Math.sin(a)*H*.05);g.stroke()}
    for(let j=0;j<6;j++){g.beginPath();g.moveTo(W*(.3+j*.04)+cam(.25),y);g.lineTo(W*(.3+j*.04)+cam(.25),y-H*.03);g.stroke()}}
  if(i==3){/* tetti italiani con le prime antenne della televisione */for(let j=0;j<12;j++){const x=W*(.2+j*.07)+cam(.25),h=H*(.08+.05*((j*.53)%1));g.fillStyle='#15131a';g.fillRect(x,y-h,W*.065,h);g.beginPath();g.moveTo(x-W*.004,y-h);g.lineTo(x+W*.032,y-h-H*.03);g.lineTo(x+W*.069,y-h);g.fill();
      if(j%2==0){g.strokeStyle='#15131a';g.lineWidth=1.5;g.beginPath();g.moveTo(x+W*.03,y-h-H*.03);g.lineTo(x+W*.03,y-h-H*.09);for(let q=0;q<3;q++){g.moveTo(x+W*.018,y-h-H*(.06+q*.012));g.lineTo(x+W*.042,y-h-H*(.06+q*.012))}g.stroke()}
      if(j%3==1){g.fillStyle='rgba(170,200,255,.55)';g.fillRect(x+W*.02,y-h*.6,W*.015,H*.025)}}}
  if(i==4){/* la città di oggi, piena di luci */for(let j=0;j<14;j++){const x=W*(.18+j*.06)+cam(.25),h=H*(.1+.14*((j*.61)%1));g.fillStyle='#121420';g.fillRect(x,y-h,W*.055,h);for(let r=0;r<5;r++)for(let c=0;c<3;c++)if(((j+r*c)%3)==0){g.fillStyle='rgba(255,220,160,.6)';g.fillRect(x+W*(.008+c*.016),y-h+H*(.02+r*.035),W*.008,H*.014)}}
    g.fillStyle='rgba(255,170,90,.12)';g.fillRect(0,y-H*.3,W,H*.3)}
  g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  const seg=Math.max(0,Math.min(4,Math.floor(st/3.8))),ph=Math.max(0,st/3.8-seg),fade=k.sm(0,.5,ph),cur=seg,prev=Math.max(0,seg-1);
  const night=[['#04061a','#141a3a','#2a2a48'],['#05081c','#16203e','#3a3448'],['#04071a','#121a38','#2a2c44'],['#05071a','#141a36','#2a2a40'],['#0a0c20','#1e2240','#5a4040']];
  const sk=night[cur];k.sky([[0,sk[0]],[.6,sk[1]],[1,sk[2]]],.75);k.stars(t,cur==4?90:320,.7,cam(.04),750,1);if(cur<4)k.milkyWay(cam(.04),751,.05);
  /* la cometa: sempre la stessa, sempre nello stesso punto del racconto */
  const KX=W*.8+cam(.06),KY=H*.24;g.save();g.globalCompositeOperation='lighter';const tg=g.createLinearGradient(KX,KY,KX-W*.26,KY+H*.08);tg.addColorStop(0,'rgba(160,255,210,.6)');tg.addColorStop(.3,'rgba(255,220,170,.25)');tg.addColorStop(1,'rgba(255,220,170,0)');g.fillStyle=tg;g.beginPath();g.moveTo(KX,KY-H*.01);g.lineTo(KX-W*.26,KY+H*.04);g.lineTo(KX-W*.26,KY+H*.12);g.lineTo(KX,KY+H*.01);g.fill();
  k.glow(KX,KY,H*.05,'120,255,190',.8);g.fillStyle='#e8fff4';g.beginPath();g.arc(KX,KY,H*.005,0,k.TAU);g.fill();g.restore();
  terra(k,prev,cam,t,1-fade);terra(k,cur,cam,t,fade);
  const E=EPO[cur],la=k.sm(0,.4,ph)*(cur<4?1-k.sm(.85,1,ph):1);k.text(E.y,W*.72,H*.46,`700 ${H*.07}px Manrope,system-ui,sans-serif`,'#ffffff',la,'center');k.text(E.t,W*.72,H*.52,`400 ${H*.026}px Manrope,system-ui,sans-serif`,'#d8e8ff',la,'center');
  const tl=k.sm(.5,1.5,st);for(let j=0;j<5;j++){const x=W*(.52+j*.09),on=j<=cur;g.fillStyle=on?'#ffd27a':'rgba(255,255,255,.25)';g.beginPath();g.arc(x,H*.6,H*(j==cur?.008:.005),0,k.TAU);g.fill();k.text(EPO[j].y,x,H*.635,`500 ${H*.018}px Manrope,system-ui,sans-serif`,on?'#ffd27a':'#a9a6b8',tl*.9,'center')}
  g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=1;g.beginPath();g.moveTo(W*.52,H*.6);g.lineTo(W*.88,H*.6);g.stroke();
  g.fillStyle='#05060a';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.05,t,'#05070a',40,3)}
}})();
window.PORTALE.prec='74_k2';window.PORTALE.succ='76_marte';
