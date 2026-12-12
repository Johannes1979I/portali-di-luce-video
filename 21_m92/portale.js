/* Portale 21 · M92 → Gravettiano (≈ 24.700 a.C.): la Grotta Paglicci sul Gargano, i cavalli dipinti e le mani */
window.PORTALE={
n:'21',nome:'M92',costellazione:'Costellazione di Ercole',distanza:'≈ 26.700 anni luce',scatto:'5 giugno 2024',scattoAnno:2024,
clip:{file:'../asset/21/scena.mp4',audio:'../asset/21/ambiente.m4a',x:.6},
asset:'../asset/21/',fuoco:[.49,.46],zoom:2.6,spegni:false,
sottotitolo:'Da un ammasso di stelle antichissime a una grotta del Gargano, dove qualcuno dipinge cavalli alla luce del fuoco.',
stelle:['M92 è un ammasso globulare: centinaia di migliaia di stelle, tra le più vecchie della nostra galassia.','Teniamole accese: qui la protagonista è proprio la loro luce, partita quasi 27.000 anni fa.'],
anniFa:26700,arrivo:'Gravettiano: la luce di M92 parte',etichettaArrivo:'La luce di M92 parte',
dove:{tipo:'mappa',box:[11,39.3,19.8,44.6],punto:[15.62,41.66],etichetta:'qui: Grotta Paglicci, Rignano Garganico (Foggia)',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora il mare era molto più basso e l’Adriatico più piccolo.',nomi:[['Adriatico',16.4,43.2,'#bfe3ff'],['Tirreno',12.2,40,'#bfe3ff'],['Gargano',16.3,41.35,'#3b2a1a']]},
capScena:'Gravettiano',epoca:'circa 24.700 a.C. · Gravettiano',
didascalie:['Sul Gargano fa freddo: il mondo va verso l’ultima grande glaciazione. In una grotta brucia un fuoco.','Qualcuno appoggia la mano alla roccia e soffia sopra polvere di ocra rossa: quando la toglie, resta l’impronta della mano.','Sulla parete ci sono cavalli dipinti. In quegli stessi secoli, in Emilia, qualcuno scolpisce la Venere di Savignano.'],
frase:['«Due mani sulla parete, una grande ed una piccola.»','«È una firma. Dice: io c’ero. La piccola dice: c’ero anch’io… Con lei.»'],pagina:'224',capitolo:'Capitolo VIII',
personaggi:{x:.17,u:.46,forma:.48,rimTop:'rgba(255,170,100,.95)',rimLow:'rgba(255,200,130,.9)'},
suono:{scena:[55,82.4,110,138.6,164.8],vento:.04,rombo:0,rumoreScena:['bandpass',900,700,1.2,.03,2,2]},
scienza:['La Grotta Paglicci, a Rignano Garganico (Foggia), è uno dei pochi luoghi d’Italia con pitture del Paleolitico: cavalli dipinti e mani «in negativo».','Le mani in negativo si fanno appoggiando la mano alla roccia e soffiando sopra il colore, per esempio ocra rossa: resta la sagoma della mano.','La Venere di Savignano è una statuetta di pietra (serpentino) trovata nel 1925 a Savignano sul Panaro (Modena): è del Gravettiano, come le pitture di Paglicci.','M92 è uno degli ammassi globulari più antichi della Via Lattea: le sue stelle hanno più di 12 miliardi di anni.'],
verifiche:['M92 è a circa 26.700 anni luce: la luce parte intorno al 24.700 a.C.','Le date delle pitture di Paglicci e della Venere di Savignano sono incerte: si parla in genere di 20.000–25.000 anni fa, nel Gravettiano. Il video dice «in quei secoli».','Che le mani e i cavalli siano stati dipinti proprio nello stesso momento non è sicuro: la scena li riunisce.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const lerp=(a,b,u)=>a+(b-a)*u;
/* una mano aperta (sagoma per il negativo) */
function mano(x,y,s,rot){const p=new Path2D(),m=new DOMMatrix().translate(x,y).rotate(rot*57.3),q=new Path2D();q.ellipse(0,0,s*.3,s*.34,0,0,Math.PI*2);
  for(const[a,l,w,r0]of[[-1.15,.36,.08,.18],[-.42,.6,.075,.3],[-.12,.68,.075,.32],[.18,.62,.072,.31],[.46,.48,.066,.28]]){const d=r0+l/2;q.moveTo(Math.sin(a)*d*s+w*s,-Math.cos(a)*d*s);q.ellipse(Math.sin(a)*d*s,-Math.cos(a)*d*s,w*s,l*s/2,a,0,Math.PI*2)}
  p.addPath(q,m);return p}
function spray(k,x,y,r,a,sd){const{g}=k;k.seed(sd);g.save();g.fillStyle=`rgba(190,60,30,${a})`;for(let i=0;i<260;i++){const an=k.rnd()*k.TAU,d=Math.sqrt(k.rnd())*r;g.beginPath();g.arc(x+Math.cos(an)*d,y+Math.sin(an)*d*.9,1+k.rnd()*1.6,0,k.TAU);g.fill()}g.restore()}
function stencil(k,x,y,s,rot,a,sd){const{g}=k;if(a<=0)return;g.save();const hp=mano(x,y,s,rot);g.save();const r=new Path2D();r.rect(x-s*2,y-s*2,s*4,s*4);r.addPath(hp);g.clip(r,'evenodd');spray(k,x,y-s*.15,s*.95,a*.5,sd);g.restore();g.restore()}
function cavallo(k,x,y,s,p,col){const{g}=k;if(p<=0)return;g.save();g.translate(x,y);g.strokeStyle=col;g.lineWidth=Math.max(2,s*.035);g.lineCap='round';g.lineJoin='round';
  const P=new Path2D();P.moveTo(-.55*s,-.05*s);P.quadraticCurveTo(-.4*s,-.32*s,-.05*s,-.3*s);P.quadraticCurveTo(.25*s,-.32*s,.35*s,-.42*s);P.quadraticCurveTo(.45*s,-.62*s,.58*s,-.66*s);P.quadraticCurveTo(.72*s,-.6*s,.7*s,-.5*s);P.quadraticCurveTo(.6*s,-.44*s,.5*s,-.3*s);P.quadraticCurveTo(.48*s,-.12*s,.38*s,-.02*s);
  P.lineTo(.4*s,.28*s);P.moveTo(.25*s,0);P.lineTo(.22*s,.28*s);P.moveTo(.1*s,.02*s);P.quadraticCurveTo(-.2*s,.06*s,-.42*s,.02*s);P.lineTo(-.44*s,.28*s);P.moveTo(-.55*s,-.05*s);P.lineTo(-.6*s,.26*s);P.moveTo(-.55*s,-.1*s);P.quadraticCurveTo(-.75*s,-.05*s,-.78*s,.12*s);
  P.moveTo(.36*s,-.44*s);P.quadraticCurveTo(.25*s,-.36*s,.15*s,-.33*s);
  g.setLineDash([s*4*p,s*4]);g.globalAlpha*=.85;g.stroke(P);g.restore()}
function persona(k,x,y,s,t,o){const{g}=k;/* figura accovacciata o in piedi, di profilo, con pelliccia */
  g.save();g.fillStyle=o.col;g.translate(x,y);g.scale(o.dir,1);g.beginPath();g.moveTo(-s*.16,0);g.quadraticCurveTo(-s*.2,-s*.45,-s*.1,-s*.66);g.quadraticCurveTo(0,-s*.72,s*.1,-s*.64);g.quadraticCurveTo(s*.18,-s*.4,s*.17,0);g.closePath();g.fill();
  g.beginPath();g.ellipse(s*.03,-s*.76,s*.075,s*.09,0,0,k.TAU);g.fill();
  g.strokeStyle=o.col;g.lineCap='round';g.lineWidth=s*.06;const ax=o.ax*s,ay=o.ay*s;g.beginPath();g.moveTo(s*.05,-s*.6);g.quadraticCurveTo((s*.05+ax)/2+s*.05,(-s*.6+ay)/2+s*.06,ax,ay);g.stroke();
  if(o.rim){g.strokeStyle=o.rim;g.lineWidth=2;g.beginPath();g.moveTo(s*.17,0);g.quadraticCurveTo(s*.18,-s*.4,s*.1,-s*.64);g.stroke();g.beginPath();g.arc(s*.03,-s*.76,s*.08,-1.3,.9);g.stroke()}
  g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const fl=.82+.1*Math.sin(t*9)+.06*Math.sin(t*23+1)+.04*Math.sin(t*41);
  g.fillStyle='#0b0706';g.fillRect(0,0,W,H);
  /* bocca della grotta, in alto a destra: la notte stellata con M92 */
  const mx=W*.83+cam(.15),my=H*.2;g.save();const mouth=new Path2D();mouth.ellipse(mx,my,W*.15,H*.16,-.15,0,k.TAU);g.clip(mouth);k.sky([[0,'#04061a'],[1,'#141a3a']],1);k.stars(t,1400,1,cam(.15),210,1);k.glow(mx+W*.03,my-H*.03,H*.03,'255,240,210',.5);k.seed(92);g.fillStyle='rgba(255,245,225,.9)';for(let i=0;i<60;i++){const an=k.rnd()*k.TAU,d=H*.022*Math.pow(k.rnd(),2);g.fillRect(mx+W*.03+Math.cos(an)*d,my-H*.03+Math.sin(an)*d,1.2,1.2)}g.restore();
  /* parete illuminata dal fuoco */
  const FX=W*.55+cam(.4),FY=H*.86;const wall=g.createRadialGradient(FX,FY-H*.15,0,FX,FY-H*.15,H*.95);wall.addColorStop(0,`rgba(176,108,62,${fl})`);wall.addColorStop(.45,`rgba(110,62,36,${.9*fl})`);wall.addColorStop(1,'rgba(20,12,10,0)');
  g.save();const rock=new Path2D();rock.moveTo(0,H);rock.lineTo(0,H*.05);rock.bezierCurveTo(W*.2,-H*.02,W*.5,H*.08,W*.66,H*.12);rock.bezierCurveTo(W*.7,H*.3,W*.8,H*.42,W,H*.46);rock.lineTo(W,H);rock.closePath();
  g.fillStyle='#2a1a14';g.fill(rock);g.clip(rock);g.fillStyle=wall;g.fillRect(0,0,W,H);
  k.seed(212);g.strokeStyle='rgba(30,16,12,.35)';g.lineWidth=2;for(let i=0;i<22;i++){const x=k.rnd()*W,y=k.rnd()*H*.7;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+W*.05*(k.rnd()-.5),y+H*.05,x+W*.08*(k.rnd()-.5),y+H*.12*k.rnd());g.stroke()}
  /* le pitture: due cavalli e le mani */
  const C1=`rgba(150,40,22,${.9*fl})`,C2=`rgba(40,22,18,${.85*fl})`;cavallo(k,W*.33+cam(.4),H*.32,H*.17,1,C1);cavallo(k,W*.5+cam(.4),H*.27,H*.13,k.sm(14,19,st),C2);
  stencil(k,W*.18+cam(.4),H*.22,H*.05,-.2,1.3*fl,5);stencil(k,W*.24+cam(.4),H*.16,H*.045,.15,1.3*fl,6);stencil(k,W*.12+cam(.4),H*.32,H*.04,-.4,fl,7);
  /* la mano nuova: appoggiata, spruzzata, poi tolta */
  const NX=W*.36+cam(.4),NY=H*.42,sp=k.sm(6.5,11,st),off=k.sm(11.5,12.5,st);stencil(k,NX,NY,H*.055,-.15,1.3*sp,8);g.restore();
  /* le persone */
  const blow=sp>0&&sp<1?1:0;persona(k,W*.44+cam(.6),H*.86,H*.42,t,{dir:-1,col:'#120a08',ax:k.lerp(.34,.12,off),ay:k.lerp(-1.0,-.32,off),rim:`rgba(255,170,90,${.7*fl})`});
  if(off<1){g.save();g.globalAlpha=1-off;g.fillStyle='#120a08';g.fill(mano(NX,NY,H*.055,-.15));g.restore()}
  if(blow){k.seed(Math.floor(t*30));g.save();g.fillStyle='rgba(200,70,35,.7)';for(let i=0;i<14;i++){const u=k.rnd();g.beginPath();g.arc(lerp(W*.425,NX,u),lerp(H*.53,NY,u)+(k.rnd()-.5)*H*.02,1.4,0,k.TAU);g.fill()}g.restore()}
  persona(k,W*.68+cam(.6),H*.88,H*.3,t,{dir:-1,col:'#100907',ax:-.15,ay:-.2,rim:`rgba(255,170,90,${.6*fl})`});
  /* il fuoco */
  g.save();g.globalCompositeOperation='lighter';k.glow(FX,FY-H*.03,H*.35*fl,'255,140,60',.45);for(let i=0;i<5;i++){const ph=t*2.5+i*1.3,hh=H*(.08+.04*Math.sin(ph*1.7));g.fillStyle=`rgba(255,${150+20*i},70,.5)`;g.beginPath();g.moveTo(FX-H*.035+i*H*.016,FY);g.quadraticCurveTo(FX-H*.04+i*H*.016+Math.sin(ph)*H*.01,FY-hh*.6,FX-H*.03+i*H*.016+Math.sin(ph*1.3)*H*.015,FY-hh);g.quadraticCurveTo(FX-H*.02+i*H*.016,FY-hh*.5,FX-H*.015+i*H*.016,FY);g.fill()}g.restore();
  g.save();g.globalAlpha=.7;k.motes(t,st,30,'255,170,80',213,1.4,.8);g.restore();
  g.fillStyle='#0a0605';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.9);g.bezierCurveTo(W*.3,H*.88,W*.6,H*.9,W,H*.89);g.lineTo(W,H);g.fill()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='20_m31';window.PORTALE.succ='22_m13';
