/* Portale 69 · Luna cinerea → la luce della Luna è partita 1,3 secondi fa; la sua storia comincia a Padova nell'inverno 1609–1610,
   quando Galileo guarda la Luna con il cannocchiale e spiega la «luce cinerea»: la parte buia brilla perché la illumina la Terra.
   È la soglia del ritorno: la nostra luce che torna indietro. */
window.PORTALE={
n:'69',nome:'Luna cinerea',costellazione:'La nostra Luna',distanza:'≈ 1,3 secondi luce',scatto:'maggio 2023',scattoAnno:2023,
asset:'../asset/69/',fuoco:[.42,.5],zoom:1.7,spegni:false,
sottotitolo:'Una Luna sottile, e accanto la parte buia che brilla appena: è la luce della Terra che torna indietro. Il viaggio sta tornando a casa.',
stelle:['Questa è la Luna di pochi giorni: una falce accesa dal Sole e, accanto, il resto del disco, grigio, che si vede lo stesso.','Quella parte grigia è illuminata dalla Terra: la luce del Sole rimbalza sui nostri mari e sulle nostre nuvole, va fino alla Luna e torna.'],
anniFa:1.3/31557600,luce:{n:1.3,unita:'secondi',testo:'1,3 secondi',nota:'prima dello scatto',ponte:'Ma la sua storia comincia prima'},dataArrivo:'inverno 1609–1610',arrivo:'Galileo guarda la Luna',etichettaArrivo:'La luce della Luna parte',
dove:{tipo:'mappa',box:[10.9,44.9,12.9,45.9],punto:[11.876,45.408],etichetta:'qui: Padova',titolo:'Dove siamo',nota:'Siamo nella Repubblica di Venezia.',nomi:[['Venezia',12.33,45.44,'#3b2a1a'],['Brenta',11.95,45.33,'#bfe3ff'],['Colli Euganei',11.7,45.3,'#3b2a1a']]},
capScena:'La luce cinerea',epoca:'inverno 1609–1610 · Padova',
didascalie:['Padova, inverno del 1609. Galileo ha costruito un cannocchiale che ingrandisce venti volte e la prima cosa che punta è la Luna.','Vede montagne, valli, ombre lunghe: la Luna non è liscia e perfetta, come si credeva. Ed accanto alla falce vede la parte buia, che brilla appena.','Nel marzo 1610, nel Sidereus Nuncius, spiega perché: quella luce grigia è la luce della Terra. La Terra brilla nel cielo, come gli altri pianeti.'],
frase:['«Stiamo tornando a casa?»','«Quella luce grigia è la nostra. Va fin lassù e torna indietro.»'],pagina:'…',capitolo:'Portale 69',
personaggi:{x:.15,u:.45,forma:.82,rimTop:'rgba(190,210,255,.9)',rimLow:'rgba(255,210,160,.85)'},
suono:{vento:.03,rombo:0,rumoreScena:['bandpass',1700,1500,3,.01,3,3]},
scienza:['La luce cinerea è la luce del Sole riflessa dalla Terra verso la Luna e poi dalla Luna di nuovo verso di noi: si vede bene quando la Luna è una falce sottile, pochi giorni prima o dopo la Luna nuova.','La Luna è a circa 384.000 km: la sua luce arriva in circa 1,3 secondi. La luce cinerea fa il viaggio due volte, dalla Terra alla Luna e ritorno: circa 2,6 secondi.','Leonardo da Vinci aveva già capito la luce cinerea intorno al 1510, nel Codice Leicester, ma i suoi quaderni non erano pubblicati. Galileo la spiega a tutti nel Sidereus Nuncius, a Venezia, il 13 marzo 1610.'],
verifiche:['Data dello scatto: i dati del file dicono 24 maggio 2023 (elaborazione); la Luna nuova era il 19 maggio 2023, quindi la falce di 4–5 giorni è della sera del 23 o del 24 maggio. Da confermare con l’autore.','Galileo osserva la Luna con il cannocchiale dalla fine di novembre 1609; i suoi acquerelli della Luna sono di quei mesi. Il Sidereus Nuncius esce il 13 marzo 1610.','Anche Michael Maestlin, il maestro di Keplero, aveva spiegato la luce cinerea alla fine del Cinquecento: Galileo non fu il primo a capirla, ma il primo a mostrarla al mondo con le osservazioni al cannocchiale.'],
daDecidere:['La battuta finale va presa dal testo del libro, quando il capitolo XVIII sarà scritto.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const lerp2=(a,b,u)=>a+(b-a)*u;
/* Galileo adulto, in piedi al cannocchiale, di profilo verso destra; look: 0 = all'oculare, 1 = si gira verso il ragazzo (a sinistra) */
function galileo(k,x,y,s,t,look,lx,ly){const{g}=k;const COL='#16121a';
  const body=new Path2D();[[.0,-.7],[-.09,-.62],[-.1,-.3],[-.14,0],[.12,0],[.09,-.32],[.09,-.62]].forEach(([a,b],i)=>i?body.lineTo(x+a*s,y+b*s):body.moveTo(x+a*s,y+b*s));body.closePath();g.fillStyle=COL;g.fill(body);
  g.save();g.clip(body);const gr=g.createRadialGradient(lx,ly,0,lx,ly,s*.9);gr.addColorStop(0,'rgba(255,200,120,.16)');gr.addColorStop(1,'rgba(255,170,90,0)');g.fillStyle=gr;g.fillRect(x-s,y-s,s*2,s*1.1);g.restore();
  g.strokeStyle='rgba(170,195,255,.35)';g.lineWidth=2;g.beginPath();g.moveTo(x+.09*s,y-.62*s);g.lineTo(x+.1*s,y-.32*s);g.lineTo(x+.12*s,y);g.stroke();
  g.lineCap='round';g.strokeStyle=COL;g.lineWidth=s*.05;g.beginPath();g.moveTo(x+.04*s,y-.6*s);g.quadraticCurveTo(x+.14*s,y-.5*s,x+.2*s,lerp2(y-.62*s,y-.45*s,look));g.stroke();
  g.fillStyle='rgba(240,228,205,.9)';g.fillRect(x-.06*s,y-.7*s,.13*s,.025*s);
  const tilt=lerp2(.25,-.5,look);g.save();g.translate(x+.01*s,y-.72*s);g.scale(lerp2(1,-1,k.sm(.3,.7,look)),1);g.rotate(tilt*(look>.5?-1:1)*.4);
  g.fillStyle=COL;g.beginPath();g.ellipse(0,-.08*s,.065*s,.08*s,0,0,k.TAU);g.fill();g.beginPath();g.moveTo(.05*s,-.1*s);g.lineTo(.085*s,-.07*s);g.lineTo(.06*s,-.06*s);g.fill();
  /* barba */
  g.beginPath();g.moveTo(-.02*s,-.04*s);g.quadraticCurveTo(.03*s,.06*s,.07*s,-.03*s);g.fill();
  g.fillStyle='rgba(255,196,130,.6)';g.beginPath();g.ellipse(.045*s,-.08*s,.018*s,.03*s,0,0,k.TAU);g.fill();
  g.fillStyle='rgba(255,220,170,.95)';g.beginPath();g.arc(.04*s,-.095*s,Math.max(1.1,.006*s),0,k.TAU);g.fill();g.restore()}
function cannocchiale(k,x,y,s,ang){const{g}=k;g.strokeStyle='#100c10';g.lineWidth=s*.012;g.beginPath();g.moveTo(x,y);g.lineTo(x-s*.08,y+s*.42);g.moveTo(x,y);g.lineTo(x+s*.08,y+s*.42);g.moveTo(x,y);g.lineTo(x,y+s*.42);g.stroke();
  g.save();g.translate(x,y);g.rotate(ang);g.fillStyle='#5a3a22';g.fillRect(-s*.16,-s*.022,s*.5,s*.044);g.fillStyle='#3a2414';g.fillRect(-s*.2,-s*.016,s*.06,s*.032);g.fillStyle='#c8a060';for(const q of[-.05,.12,.28])g.fillRect(s*q,-s*.024,s*.012,s*.048);g.restore()}
/* la falce con la luce cinerea */
function luna(k,x,y,r,t,a){const{g}=k;g.save();g.globalAlpha*=a;k.glow(x,y,r*2.4,'200,215,255',.18);
  g.fillStyle='rgba(120,135,160,.55)';g.beginPath();g.arc(x,y,r,0,k.TAU);g.fill();
  k.seed(1610);g.fillStyle='rgba(70,80,100,.35)';for(let i=0;i<9;i++){const an=k.rnd()*k.TAU,q=Math.sqrt(k.rnd())*.7;g.beginPath();g.arc(x+Math.cos(an)*q*r,y+Math.sin(an)*q*r,r*(.08+.12*k.rnd()),0,k.TAU);g.fill()}
  g.fillStyle='#f6f4ee';g.beginPath();g.arc(x,y,r,-Math.PI/2,Math.PI/2);g.bezierCurveTo(x+r*.55,y+r*.55,x+r*.55,y-r*.55,x,y-r);g.fill();k.glow(x+r*.8,y,r*1.2,'255,250,235',.35);g.restore()}
function notte(k,t,cx){const{g,W,H}=k;k.sky([[0,'#03061a'],[.55,'#0c1638'],[.85,'#1c2a4c'],[1,'#2b3550']],.8);k.stars(t,260,.7,cx,690,1)}
/* l'acquerello della Luna sul tavolo */
function foglio(k,x,y,s,a){const{g}=k;if(a<=0)return;g.save();g.globalAlpha*=a;g.fillStyle='#e8dcc0';g.fillRect(x,y,s*1.3,s);
  for(let i=0;i<3;i++){const cx=x+s*(.25+i*.4),cy=y+s*.5,r=s*.16;g.fillStyle='rgba(60,50,40,.55)';g.beginPath();g.arc(cx,cy,r,0,k.TAU);g.fill();g.fillStyle='rgba(245,235,210,.95)';g.beginPath();g.arc(cx,cy,r,-Math.PI/2,Math.PI/2);g.bezierCurveTo(cx+r*(.2+.25*i),cy+r*.5,cx+r*(.2+.25*i),cy-r*.5,cx,cy-r);g.fill()}g.restore()}
/* la Terra lontana che manda la sua luce: una freccia di luce che va e torna */
function rimbalzo(k,ax,ay,bx,by,u,a){const{g}=k;if(a<=0)return;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;
  const go=u<.5,v=go?u*2:(u-.5)*2,x=go?lerp2(ax,bx,v):lerp2(bx,ax,v),y=go?lerp2(ay,by,v):lerp2(by,ay,v);k.glow(x,y,k.H*.025,go?'150,200,255':'210,220,255',.8);g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;notte(k,t,cam(.05));
  const LX=W*.66+cam(.08),LY=H*.24,LR=H*.075;luna(k,LX,LY,LR,t,1);
  /* i tetti di Padova */
  for(let i=0;i<9;i++){const x=W*(i*.12-.02)+cam(.25),w=W*.13,h=H*(.1+.05*((i*7)%3));g.fillStyle=i%2?'#14121c':'#110f18';g.fillRect(x,H*.72-h,w,h+H*.05);g.beginPath();g.moveTo(x-W*.005,H*.72-h);g.lineTo(x+w/2,H*.68-h);g.lineTo(x+w+W*.005,H*.72-h);g.fill();
    if(i%3==1){g.fillStyle='rgba(255,200,120,.6)';g.fillRect(x+w*.4,H*.72-h*.6,W*.012,H*.025)}}
  g.fillStyle='#0d0c13';g.fillRect(0,H*.74,W,H*.26);
  const GX=W*.52+cam(.45),GY=H*.94;cannocchiale(k,GX+H*.1,GY-H*.42,H*.5,-.7);g.save();g.globalCompositeOperation='lighter';k.glow(GX-H*.12,GY-H*.08,H*.15*(.9+.1*Math.sin(t*11)),'255,180,90',.35);g.restore();
  g.fillStyle='#e8a050';g.fillRect(GX-H*.13,GY-H*.12,H*.02,H*.04);galileo(k,GX,GY,H*.5,t,0,GX-H*.12,GY-H*.1);
  foglio(k,W*.2+cam(.5),H*.78,H*.1,k.sm(3,4.5,st));
  /* la luce della Terra che va sulla Luna e torna */
  const rb=k.sm(13,14.5,st);if(rb>0){for(let i=0;i<3;i++)rimbalzo(k,W*.5,H*.92,LX-LR*.3,LY,((st*.35)+i/3)%1,rb*.9);g.save();g.globalAlpha=rb*.5;g.strokeStyle='rgba(170,200,255,.5)';g.setLineDash([3,6]);g.lineWidth=1.2;g.beginPath();g.moveTo(W*.5,H*.92);g.lineTo(LX-LR*.3,LY);g.stroke();g.setLineDash([]);g.restore()}
  g.fillStyle='#07080e';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.2;k.motes(t,st,30,'200,215,255',692,.2,.6);g.restore()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='68_testa_cavallo_blu';window.PORTALE.succ='70_nettuno';
