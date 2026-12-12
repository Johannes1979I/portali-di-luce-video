/* Portale 41 · M17 Nebulosa Omega → Età del rame (≈ 3.500 a.C.): la ruota */
window.PORTALE={
n:'41',nome:'M17 Nebulosa Omega',costellazione:'Costellazione del Sagittario',distanza:'≈ 5.500 anni luce',scatto:'data da verificare',scattoAnno:2025,
clip:{file:'../asset/41/scena.mp4',audio:'../asset/41/ambiente.m4a',x:[.35,.72]},
asset:'../asset/41/',fuoco:[.47,.481],zoom:2,
sottotitolo:'Dalla Nebulosa Omega a una pianura d’Europa, dove passa un carro su ruote di legno. Una delle invenzioni più importanti di sempre.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Nebulosa Omega, detta anche Cigno: una delle nubi più luminose dove nascono stelle nella nostra galassia.'],
anniFa:5500,arrivo:'Età del rame: la luce della Nebulosa Omega parte',etichettaArrivo:'La luce della Nebulosa Omega parte',
dove:{tipo:'mappa',box:[10,44.4,25,53],punto:[20.33,50.33],etichetta:'qui: Bronocice (Polonia)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Vistola',21.4,52,'#bfe3ff'],['Danubio',17.6,47.6,'#bfe3ff'],['Lubiana',14.5,46.3,'#3b2a1a']]},
capScena:'La ruota',epoca:'circa 3.500 a.C. · Europa centrale',
didascalie:['Intorno al 3.500 a.C., quasi nello stesso tempo in Mesopotamia e in Europa, compare un’invenzione nuova: la ruota.','Le prime ruote sono dischi pieni di legno, fatti di tavole unite. Le tirano i buoi: carri lenti, ma capaci di portare carichi pesanti.','Su un vaso trovato a Bronocice, in Polonia, qualcuno ha disegnato un carro con quattro ruote: è uno dei più antichi disegni di un veicolo.'],
frase:['«La ruota! Questa la conosco.»','«Tutti la conoscono. Ma qualcuno, un giorno, l’ha vista girare per la prima volta.»'],pagina:'338',capitolo:'Portale 41',
personaggi:{x:.16,u:.46,forma:.7,rimTop:'rgba(255,210,160,.9)',rimLow:'rgba(255,220,170,.85)'},
suono:{scena:[58.27,87.3,116.5,146.8,174.6],vento:.06,rombo:.02,rumoreScena:['bandpass',2800,2600,3.5,.015,3,3]},
scienza:['Le più antiche prove della ruota e del carro compaiono tra il 3.600 e il 3.400 a.C., quasi insieme in Mesopotamia, nel Caucaso e in Europa centrale.','Il vaso di Bronocice (Polonia), datato tra circa il 3.600 e il 3.400 a.C., porta il disegno di un carro a quattro ruote.','La più antica ruota di legno con il suo asse è stata trovata nelle paludi di Lubiana (Slovenia): ha circa 5.150 anni.'],
verifiche:['M17 è a circa 5.500 anni luce: la luce parte intorno al 3.500 a.C., proprio quando compare la ruota.','Le prime ruote erano piene, di tavole; quelle a raggi arriveranno molto più tardi, intorno al 2.000 a.C.','La data dello scatto di M17 non è indicata nel piano editoriale: nel video l’anno è provvisorio (2025).'],
daDecidere:['La data dello scatto di M17 va inserita.','La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const OX={h:.44,rx:.52,ry:.25,collo:[.16,-.22],testa:[.24,.16,.9],coda:[.34,1.45,.02],zl:.08,orecchie:true,ant:[.14,.8]};
function ruota(k,x,y,r,a,col){const{g}=k;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,k.TAU);g.fill();g.save();g.translate(x,y);g.rotate(a);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=Math.max(1,r*.05);for(const o of[-.35,.35]){g.beginPath();g.moveTo(o*r,-Math.sqrt(1-o*o)*r);g.lineTo(o*r,Math.sqrt(1-o*o)*r);g.stroke()}
  g.lineWidth=Math.max(1,r*.12);g.beginPath();g.moveTo(-r*.75,-r*.15);g.lineTo(r*.75,-r*.15);g.stroke();g.restore();g.fillStyle='#2a1c10';g.beginPath();g.arc(x,y,r*.2,0,k.TAU);g.fill();g.strokeStyle='rgba(255,215,160,.6)';g.lineWidth=1.5;g.beginPath();g.arc(x,y,r,-Math.PI*.9,-Math.PI*.3);g.stroke()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#6a90c4'],[.55,'#b8c2cc'],[.85,'#ead8b4'],[1,'#f2e2c0']],.6);const sx=W*.78+cam(.1);k.sun(sx,H*.34,H*.035,'255,248,225','255,215,160',.8);
  g.save();g.globalAlpha=.5;k.cloudBand(.3,.05,'rgba(250,250,245,.8)',cam(.08),st,410,12);g.restore();
  k.ridge(x=>.58-.03*Math.sin(x*2.3+1)-.01*Math.sin(x*8),'#7a8a76',cam(.12));
  for(let i=0;i<10;i++)k.broadleaf(W*(.04+i*.11)+cam(.2),H*.6,H*(.08+.03*(i%3)),i*.4,t,'rgba(80,96,74,.85)');
  k.ridge(x=>.62-.004*Math.sin(x*5),'#a09a62',cam(.25));g.fillStyle='#a6985a';g.fillRect(0,H*.62,W,H*.38);
  /* la pista di terra battuta */
  g.fillStyle='#8a7a4c';g.beginPath();g.moveTo(0,H*.86);g.bezierCurveTo(W*.3,H*.8,W*.6,H*.78,W,H*.74);g.lineTo(W,H*.79);g.bezierCurveTo(W*.6,H*.84,W*.3,H*.87,0,H*.93);g.fill();
  /* il carro con i buoi, che avanza da destra */
  const q=k.cl(st/20,0,1),CX=W*(1.02-.5*q)+cam(.5),CY=H*(.84-.06*(CX/W)),R=H*.05,a=-q*W*.5/R;
  for(let i=0;i<2;i++)k.beast(CX-H*(.28+i*.06),CY+H*.005-i*H*.004,H*.13,st*3+i*1.3,OX,i?'#3a2a1e':'#4a3424','rgba(255,225,170,.85)',-1);
  g.strokeStyle='#4a3420';g.lineWidth=H*.008;g.beginPath();g.moveTo(CX-H*.04,CY-R*.9);g.lineTo(CX-H*.24,CY-H*.09);g.stroke();
  ruota(k,CX+H*.13,CY-R*.15,R*.95,a,'#6a4a2a');
  g.fillStyle='#5a3e22';g.fillRect(CX-H*.06,CY-R*1.7,H*.26,R*.75);for(let i=0;i<4;i++){g.fillStyle='#7a5a30';g.beginPath();g.ellipse(CX-H*.02+i*H*.055,CY-R*1.75,H*.03,H*.02,0,0,k.TAU);g.fill()}
  ruota(k,CX,CY,R,a,'#7a5432');
  /* chi guida i buoi, e un bambino che corre accanto alla ruota */
  k.umano(CX-H*.48,CY+H*.01,H*.17,t,{dir:-1,passo:st*3,cammina:.7,a1:[.3,.2],a2:[1.7,.3],veste:.7,col:'#2a1e14',rim:'rgba(255,225,170,.9)'});
  g.strokeStyle='#3a2a18';g.lineWidth=2;g.beginPath();g.moveTo(CX-H*.46,CY-H*.11);g.lineTo(CX-H*.38,CY-H*.2);g.stroke();
  const kid=k.sm(6,9,st);k.umano(CX+H*.06+H*.25*(1-kid),CY+H*.05,H*.1,t,{dir:-1,passo:st*6,cammina:1,a1:[.4,.3],a2:[1.4+.3*Math.sin(t*6),.2],veste:.5,capelli:.6,col:'#2a1e14',rim:'rgba(255,225,170,.9)'});
  /* la polvere delle ruote */
  g.save();g.globalAlpha=.35;for(let i=0;i<8;i++){const u=((st*.6+i/8)%1);g.fillStyle=`rgba(200,180,130,${.5*(1-u)})`;g.beginPath();g.arc(CX+H*.05+u*H*.25,CY+H*.01-u*H*.03,H*.01+u*H*.03,0,k.TAU);g.fill()}g.restore();
  /* il vasaio che disegna il carro su un vaso */
  const VX=W*.76+cam(.6),VY=H*.97;k.umano(VX,VY,H*.22,t,{dir:1,seduto:1,china:.25,a1:[1.2,.5],a2:[1.5+.12*Math.sin(t*2.6),.5],veste:.7,capelli:.8,col:'#241a12',rim:'rgba(255,225,170,.9)'});
  g.fillStyle='#b4864e';g.beginPath();g.moveTo(VX+H*.12,VY);g.bezierCurveTo(VX+H*.07,VY-H*.05,VX+H*.08,VY-H*.11,VX+H*.11,VY-H*.13);g.lineTo(VX+H*.19,VY-H*.13);g.bezierCurveTo(VX+H*.22,VY-H*.11,VX+H*.23,VY-H*.05,VX+H*.18,VY);g.fill();
  const dr=k.sm(10,16,st);g.strokeStyle=`rgba(50,30,15,${.9*dr})`;g.lineWidth=1.3;g.strokeRect(VX+H*.125,VY-H*.085,H*.05,H*.02);for(const[dx,dy]of[[0,0],[.05,0],[0,.03],[.05,.03]]){g.beginPath();g.arc(VX+H*(.125+dx),VY-H*(.06-dy*.3),H*.007,0,k.TAU);g.stroke()}
  g.fillStyle='#3a321a';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,40,'255,245,215',412,.4,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.28,H*1.0,H*.08,t,'#1c1a0c',40,3);k.grass(W*.82,W,H*1.0,H*.08,t,'#1c1a0c',30,5)}
}})();
window.PORTALE.prec='40_palla_neve_blu';window.PORTALE.succ='42_rosetta';
