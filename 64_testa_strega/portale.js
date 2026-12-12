/* Portale 64 · NGC 1909 Testa di Strega → circa 1125: Pisa repubblica marinara, il Duomo di marmo (e niente torre, ancora) */
window.PORTALE={
n:'64',nome:'NGC 1909 Testa di Strega',costellazione:'Costellazione di Eridano',distanza:'≈ 900 anni luce (stima incerta)',scatto:'4 febbraio 2025',scattoAnno:2025,
clip:{file:'../asset/64/scena.mp4',audio:'../asset/64/ambiente.m4a',x:[.35,.8]},
asset:'../asset/64/',fuoco:[.595,.421],zoom:1.6,
sottotitolo:'Dalla Testa di Strega a Pisa, una città di mercanti e marinai che si governa da sola.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Testa di Strega: una nube di polvere azzurra che riflette la luce di Rigel, in Orione. Sembra il profilo di una strega con il naso lungo.'],
anniFa:900,arrivo:'Pisa: la luce della Testa di Strega parte',etichettaArrivo:'La luce della Testa di Strega parte',
dove:{tipo:'mappa',box:[9.6,43.2,11.6,44.2],punto:[10.4,43.72],etichetta:'qui: Pisa',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora il mare era più vicino a Pisa.',nomi:[['Tirreno',9.9,43.45,'#bfe3ff'],['Arno',10.75,43.7,'#bfe3ff'],['Lucca',10.5,43.84,'#3b2a1a']]},
capScena:'Pisa',epoca:'circa 1125 · Pisa',
didascalie:['Dopo una lunga lotta tra il papa e l’imperatore, le città italiane cominciano a governarsi da sole, con i loro consoli: nascono i Comuni.','Pisa è una delle grandi repubbliche marinare: le sue navi arrivano in Sardegna, in Spagna, in Oriente. Con le ricchezze del mare costruisce un duomo tutto di marmo.','Manca ancora qualcosa: il campanile. Lo cominceranno nel 1173… e comincerà subito a pendere.'],
frase:['Dove avrebbe dovuto esserci la torre c’era soltanto erba. Ed una capra.','«Ha vinto sul mare ed ha speso tutto per questa.»'],pagina:'606',capitolo:'Portale 64',
personaggi:{x:.15,u:.45,forma:.78,rimTop:'rgba(255,225,185,.95)',rimLow:'rgba(255,225,185,.9)'},
suono:{vento:.05,rombo:0,rumoreScena:['bandpass',2600,2200,2,.018,3,3]},
scienza:['La Testa di Strega (IC 2118, con NGC 1909) è una nebulosa a riflessione nella costellazione di Eridano: la sua polvere riflette la luce azzurra di Rigel, una stella di Orione.','Il Duomo di Pisa fu cominciato nel 1064 e consacrato nel 1118, con le ricchezze della vittoria navale di Palermo.','Il campanile, la famosa torre pendente, fu cominciato nel 1173 e cominciò a inclinarsi già durante i lavori, perché il terreno è morbido.'],
verifiche:['Regola delle distanze incerte: le stime per la Testa di Strega vanno da circa 700 a 1.000 anni luce. Con 900 anni luce la luce parte intorno al 1125: nel video è indicato come «stima incerta».','Il Concordato di Worms (1122) chiude la lotta per le investiture; i Comuni nascono nello stesso periodo (a Pisa i consoli sono attestati dal 1085).'],
daDecidere:[]
};
window.SCENA=(()=>{
function duomo(k,x,y,s,t,st){const{g}=k;const M='#ecebe4',S='#8a8a90';
  /* la navata con le fasce di marmo bianco e grigio */
  g.fillStyle=M;g.fillRect(x-s*.9,y-s*.42,s*1.8,s*.42);for(let i=0;i<3;i++){g.fillStyle=S;g.fillRect(x-s*.9,y-s*.3-i*s*.04,s*1.8,s*.008)}for(let i=0;i<16;i++){const ax=x-s*.86+i*s*.11;g.fillStyle='rgba(120,120,130,.35)';g.beginPath();g.moveTo(ax,y-s*.02);g.lineTo(ax,y-s*.2);g.arc(ax+s*.035,y-s*.2,s*.035,Math.PI,0);g.lineTo(ax+s*.07,y-s*.02);g.fill()}
  g.fillStyle=M;g.beginPath();g.moveTo(x-s*.92,y-s*.42);g.lineTo(x-s*.6,y-s*.55);g.lineTo(x+s*.92,y-s*.55);g.lineTo(x+s*.92,y-s*.42);g.fill();
  /* la cupola */
  g.beginPath();g.ellipse(x+s*.2,y-s*.55,s*.16,s*.2,0,Math.PI,0);g.fill();g.fillStyle=S;g.fillRect(x+s*.04,y-s*.56,s*.32,s*.012);
  /* la facciata con le loggette, ancora con le impalcature in alto */
  const fx=x-s*.9;g.fillStyle=M;g.fillRect(fx-s*.02,y-s*.7,s*.36,s*.7);g.beginPath();g.moveTo(fx-s*.02,y-s*.7);g.lineTo(fx+s*.16,y-s*.85);g.lineTo(fx+s*.34,y-s*.7);g.fill();
  for(let r=0;r<3;r++)for(let c=0;c<5;c++){g.fillStyle='rgba(60,60,70,.45)';g.beginPath();const ax=fx+s*(.02+c*.064),ay=y-s*(.32+r*.12);g.moveTo(ax,ay);g.lineTo(ax,ay-s*.06);g.arc(ax+s*.02,ay-s*.06,s*.02,Math.PI,0);g.lineTo(ax+s*.04,ay);g.fill()}
  g.fillStyle='rgba(40,30,30,.8)';for(let i=0;i<3;i++)g.fillRect(fx+s*(.05+i*.1),y-s*.18,s*.05,s*.18);
  g.strokeStyle='rgba(90,64,40,.9)';g.lineWidth=Math.max(1,s*.006);for(let i=0;i<5;i++){g.beginPath();g.moveTo(fx+s*(i*.085),y-s*.62);g.lineTo(fx+s*(i*.085),y-s*.92);g.stroke()}for(let j=0;j<3;j++){g.beginPath();g.moveTo(fx-s*.02,y-s*(.68+j*.08));g.lineTo(fx+s*.36,y-s*(.68+j*.08));g.stroke()}
  /* l'argano che solleva un blocco di marmo */
  const up=(st*.08)%1;g.beginPath();g.moveTo(fx+s*.3,y-s*.92);g.lineTo(fx+s*.3,y-s*(.2+.6*up));g.stroke();g.fillStyle=M;g.fillRect(fx+s*.27,y-s*(.2+.6*up),s*.06,s*.04)}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#5a86c2'],[.55,'#a8c2dc'],[.85,'#ecdec6'],[1,'#f4e4c8']],.6);k.sun(W*.82+cam(.08),H*.16,H*.035,'255,250,235','255,230,180',.9);
  g.save();g.globalAlpha=.45;k.cloudBand(.24,.04,'rgba(255,255,255,.9)',cam(.06),st,640,12);g.restore();
  /* le mura e le torri della città, i Monti Pisani dietro */
  k.ridge(x=>.5-.06*Math.sin(x*2.2+.6)-.015*Math.sin(x*8),'rgba(120,130,150,.75)',cam(.05),3);
  for(let i=0;i<9;i++){const x=W*(.62+i*.045)+cam(.12),h=H*(.1+.05*((i*.37)%1));g.fillStyle='#b8987a';g.fillRect(x,H*.56-h,W*.02,h)}
  g.fillStyle='#7a9a5a';g.fillRect(0,H*.56,W,H*.44);
  duomo(k,W*.56+cam(.25),H*.72,H*.42,t,st);
  /* il prato vuoto dove sorgerà la torre: solo un picchetto e una corda */
  const TX=W*.88+cam(.3),TY=H*.76;g.strokeStyle='rgba(80,60,40,.8)';g.lineWidth=1.5;g.beginPath();g.ellipse(TX,TY,H*.06,H*.015,0,0,k.TAU);g.stroke();g.beginPath();g.moveTo(TX,TY);g.lineTo(TX,TY-H*.05);g.stroke();
  const hint=k.sm(12.6,13.6,st)*(1-k.sm(17,18.5,st));if(hint>0){g.save();g.globalAlpha=hint*.45;g.setLineDash([5,5]);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1.5;g.save();g.translate(TX,TY);g.rotate(.07);g.strokeRect(-H*.05,-H*.5,H*.1,H*.5);g.restore();g.setLineDash([]);g.restore();k.text('1173…',TX+H*.07,TY-H*.48,`600 ${H*.026}px Manrope,system-ui,sans-serif`,'#ffffff',hint,'left')}
  /* scalpellini e un mercante con le stoffe che torna dal porto */
  for(let i=0;i<2;i++)k.umano(W*(.36+i*.07)+cam(.5),H*.9,H*.2,t,{dir:1,china:.3,a1:[1.3+.5*Math.max(0,Math.sin(st*5+i*2)),.3],a2:[1,.4],veste:.5,col:'#3a2a22',rim:'rgba(255,240,210,.85)'});
  const mq=(st*.04)%1,mr=k.umano(W*(.95-.3*mq)+cam(.5),H*.93,H*.24,t,{dir:-1,passo:st*2.4,cammina:.7,a1:[2.7,.3],a2:[.4,.2],veste:1,capelli:.7,col:'#5a2a3a',rim:'rgba(255,240,210,.9)'});g.fillStyle='#c84a3a';g.fillRect(mr.mano1[0]-H*.03,mr.mano1[1]-H*.03,H*.06,H*.03);g.fillStyle='#3a6a9a';g.fillRect(mr.mano1[0]-H*.025,mr.mano1[1]-H*.05,H*.05,H*.02);
  g.fillStyle='#4a5a2a';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.25;k.motes(t,st,40,'255,250,230',641,.4,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.08,t,'#1a2010',40,3)}
}})();
window.PORTALE.prec='63_fantasma';window.PORTALE.succ='65_elica';
