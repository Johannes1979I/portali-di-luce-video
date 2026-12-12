/* Portale 28 · Doppio Ammasso del Perseo → Neolitico (≈ 5.500 a.C.): i primi contadini in Italia, La Marmotta e le sue canoe */
window.PORTALE={
n:'28',nome:'Doppio Ammasso del Perseo',costellazione:'Costellazione di Perseo',distanza:'≈ 7.500 anni luce',scatto:'23 novembre 2025',scattoAnno:2025,
clip:{file:'../asset/28/scena.mp4',audio:'../asset/28/ambiente.m4a',x:.45},
asset:'../asset/28/',fuoco:[.5,.496],zoom:1.6,spegni:false,
sottotitolo:'Dal Doppio Ammasso a un lago vicino a Roma, dove arrivano in canoa i primi contadini.',
stelle:['Due ammassi di stelle, uno accanto all’altro: con un cielo buio si vedono anche a occhio nudo.','Teniamole accese: la loro luce è partita 7.500 anni fa.'],
anniFa:7500,arrivo:'Neolitico: la luce del Doppio Ammasso parte',etichettaArrivo:'La luce del Doppio Ammasso parte',
dove:{tipo:'mappa',box:[8.5,39.8,16.5,44.8],punto:[12.2,42.1],etichetta:'qui: il lago di Bracciano (Roma)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Tirreno',10.8,41.2,'#bfe3ff'],['Roma',12.6,41.75,'#3b2a1a'],['Adriatico',15.2,43.4,'#bfe3ff']]},
capScena:'Neolitico',epoca:'circa 5.500 a.C. · lago di Bracciano',
didascalie:['Da qualche secolo, dal mare, arrivano in Italia contadini e pastori: portano il grano, le pecore e le capre.','Sulla riva del lago di Bracciano c’è un villaggio, La Marmotta. Le sue canoe, scavate in un tronco di quercia, sono lunghe più di dieci metri.','Le pentole sono decorate premendo nell’argilla conchiglie e unghie: è la «ceramica impressa», il segno dei primi contadini.'],
frase:['«Hanno portato tutto in canoa… anche le capre?»','«Anche le capre. Ed i semi, che erano il tesoro più grande.»'],pagina:'242',capitolo:'Capitolo VIII',
personaggi:{x:.18,u:.47,forma:.62,rimTop:'rgba(190,205,255,.85)',rimLow:'rgba(255,205,150,.85)'},
suono:{scena:[61.74,92.5,123.5,155.6,185],vento:.04,rombo:0,rumoreScena:['lowpass',500,400,.7,.04,3,3]},
scienza:['Il villaggio della Marmotta, oggi sotto le acque del lago di Bracciano (Anguillara Sabazia), è del Neolitico antico: circa 5.700 a.C.','La canoa «Marmotta 1», scavata in un tronco di quercia, è lunga 10,4 metri: è una delle più antiche imbarcazioni del Mediterraneo ed è esposta al Museo delle Civiltà di Roma.','Il Neolitico arriva in Italia via mare tra circa 6.000 e 5.500 a.C., con agricoltura, allevamento e la ceramica impressa.','Il Doppio Ammasso del Perseo (NGC 869 e NGC 884) si vede a occhio nudo come una macchiolina chiara nella Via Lattea.'],
verifiche:['Il Doppio Ammasso è a circa 7.500 anni luce (NGC 869 un po’ meno, NGC 884 un po’ di più).','La canoa della Marmotta è datata intorno al 5.700 a.C.: un paio di secoli prima della partenza della luce. Il villaggio però durò a lungo.','Il villaggio aveva grandi case rettangolari: il disegno è semplificato.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const hx2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,u)=>{const A=hx2(a),B=hx2(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')+')'};
const hills=x=>.56-.04*Math.sin(x*3+.5)-.015*Math.sin(x*11);
const GOAT={h:.5,rx:.36,ry:.17,collo:[.22,-1.0],testa:[.22,.11,.5],coda:[.1,-.8,.03],zl:.05,orecchie:true};
function canoa(k,x,y,s,t,col,rim,carico){const{g}=k;const b=Math.sin(t*1.1+x*.01)*s*.006;g.save();g.translate(x,y+b);
  const P=[[.35,.2],[.0,.0],[-.25,.6]];for(let i=0;i<carico.length;i++){const[c,dx]=carico[i];if(c==='p'){const r=Math.sin(t*1.8+i)*.4;k.umano(dx*s,-s*.015,s*.16,t,{dir:-1,seduto:1,china:.25+r*.2,a1:[1.4+r,.5],a2:[1.1-r*.6,.6],veste:.7,col,rim})}else if(c==='c'){k.beast(dx*s,-s*.02,s*.09,t*.4+i,GOAT,col,rim,1)}else if(c==='v'){g.fillStyle=col;g.beginPath();g.ellipse(dx*s,-s*.045,s*.025,s*.03,0,0,k.TAU);g.fill()}}
  g.fillStyle=col;g.beginPath();g.moveTo(-s*.5,-s*.035);g.quadraticCurveTo(-s*.53,s*.03,-s*.44,s*.04);g.lineTo(s*.44,s*.04);g.quadraticCurveTo(s*.54,s*.03,s*.5,-s*.04);g.lineTo(-s*.5,-s*.03);g.fill();g.strokeStyle=rim;g.lineWidth=1.5;g.beginPath();g.moveTo(-s*.5,-s*.03);g.lineTo(s*.5,-s*.035);g.stroke();g.restore()}
function doppio(k,x,y,r,a){const{g}=k;if(a<=0)return;g.save();g.globalAlpha=a;for(const[dx,dy,sd]of[[-r,0,869],[r,r*.2,884]]){k.glow(x+dx,y+dy,r*1.1,'200,215,255',.25);k.seed(sd);g.fillStyle='rgba(235,240,255,.95)';for(let i=0;i<26;i++){const an=k.rnd()*k.TAU,d=r*.8*Math.pow(k.rnd(),1.6);g.beginPath();g.arc(x+dx+Math.cos(an)*d,y+dy+Math.sin(an)*d,.6+k.rnd()*1.1,0,k.TAU);g.fill()}}g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const dawn=k.sm(4,19,st);
  k.sky([[0,'#04071c'],[.55,'#0e1a3e'],[.85,'#26305a'],[1,'#4a4a6c']],.6);g.save();g.globalAlpha=dawn;k.sky([[0,'#1c2c5c'],[.5,'#5a6690'],[.82,'#d9a08e'],[1,'#ffcf9a']],.6);g.restore();
  g.save();g.globalAlpha=1-dawn*.85;k.stars(t,320,.58,cam(.05),280,1);k.milkyWay(cam(.05),281,.07);doppio(k,W*.7+cam(.05),H*.16,H*.022,1);g.restore();
  const p=k.win(st,1.5,9,1,1.5);if(p>0){g.save();g.globalAlpha=p*(1-dawn);g.strokeStyle='rgba(255,210,122,.8)';g.lineWidth=1.5;g.setLineDash([4,5]);g.beginPath();g.ellipse(W*.7+cam(.05),H*.162,H*.06,H*.04,0,0,k.TAU);g.stroke();g.restore()}
  k.ridge(hills,'#1e2440',cam(.15));g.save();g.globalAlpha=dawn;k.ridge(hills,'#5c5a74',cam(.15));g.restore();
  /* il lago */
  const lc=dawn;k.water(.6,.86,mix('#3a4670','#d6b4a4',lc),'#0e1428',st,'255,220,190',30,.12+.25*dawn);
  /* il villaggio sulla riva, a destra */
  for(const[x,s]of[[.78,.07],[.85,.09],[.93,.075]]){const cx=W*x+cam(.3),cy=H*.6;g.fillStyle=mix('#151627','#3c2f34',dawn);g.fillRect(cx-s*H*.6,cy-s*H*.5,s*H*1.2,s*H*.5);g.beginPath();g.moveTo(cx-s*H*.7,cy-s*H*.45);g.lineTo(cx,cy-s*H*1.05);g.lineTo(cx+s*H*.7,cy-s*H*.45);g.fill()}
  g.save();g.globalCompositeOperation='lighter';k.glow(W*.85+cam(.3),H*.59,H*.04,'255,160,80',.5);g.restore();
  /* le canoe che arrivano */
  const q=k.ease(k.cl(st/18,0,1)),cc='#0f0d14',rr=`rgba(255,${200+30*dawn|0},${150+40*dawn|0},.85)`;
  canoa(k,W*(.25+.33*q)+cam(.5),H*.72,H*.62,t,cc,rr,[['p',-.38],['c',-.22],['p',-.07],['v',.04],['v',.08],['c',.2],['p',.36]]);
  canoa(k,W*(.12+.3*q)+cam(.6),H*.8,H*.5,t+1,cc,rr,[['p',-.36],['v',-.2],['c',-.05],['p',.12],['p',.33]]);
  /* scia e riflessi */
  g.save();g.strokeStyle=`rgba(255,230,200,${.2+.2*dawn})`;g.lineWidth=1;for(const[x0,y0]of[[W*(.25+.33*q)+cam(.5)-H*.31,H*.725],[W*(.12+.3*q)+cam(.6)-H*.25,H*.805]]){for(let i=1;i<4;i++){g.beginPath();g.moveTo(x0,y0);g.lineTo(x0-H*.08*i,y0+H*.006*i);g.stroke()}}g.restore();
  g.fillStyle='#07080e';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.9);g.bezierCurveTo(W*.3,H*.88,W*.6,H*.9,W,H*.89);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.25;k.motes(t,st,40,'220,230,255',283,.3,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.26,H*1.0,H*.1,t,'#05060a',40,3);k.grass(W*.8,W,H*1.0,H*.09,t,'#05060a',35,5)}
}})();
window.PORTALE.prec='27_pacman';window.PORTALE.succ='29_cuore';
