/* Portale 22 · M13 → Ultimo massimo glaciale (≈ 20.200 a.C.): l'Adriatico del nord è una pianura asciutta. Lo specchio di Arecibo (1974) */
window.PORTALE={
n:'22',nome:'M13',costellazione:'Costellazione di Ercole',distanza:'≈ 22.200 anni luce',scatto:'30 settembre 2025',scattoAnno:2025,
clip:{file:'../asset/22/scena.mp4',audio:'../asset/22/ambiente.m4a',x:.42},
asset:'../asset/22/',fuoco:[.5,.504],zoom:2.4,spegni:false,
sottotitolo:'Dal grande ammasso di Ercole alla pianura dove oggi c’è l’Adriatico: è il momento più freddo dell’ultima glaciazione.',
stelle:['M13 è il grande ammasso di Ercole: centinaia di migliaia di stelle strette insieme.','Teniamole accese: la loro luce è partita più di 22.000 anni fa.'],
anniFa:22200,arrivo:'Ultima glaciazione: la luce di M13 parte',etichettaArrivo:'La luce di M13 parte',
dove:{tipo:'mappa',box:[7.5,41.6,18.5,47.6],punto:[13.1,44.9],etichetta:'qui, oggi, in mezzo all’Adriatico',titolo:'Dove siamo',nota:'Sono le coste di oggi: allora il mare era circa 120 metri più basso, e qui c’era terra.',nomi:[['Alpi',10.6,46.6,'#3b2a1a'],['Adriatico',15.2,43.2,'#bfe3ff']]},
capScena:'Glaciazione',epoca:'circa 20.200 a.C. · ultima glaciazione',
didascalie:['È il momento più freddo dell’ultima glaciazione. Il mare è così basso che il nord dell’Adriatico è una grande pianura.','Ci passano fiumi, bisonti e cavalli selvatici. Sulle Alpi i ghiacciai scendono fino alla pianura.','Il 16 novembre 1974, dal radiotelescopio di Arecibo, partirà un messaggio proprio verso M13. Arriverà fra 25.000 anni.'],
frase:['«Allora qualcuno, laggiù, potrebbe leggerci…»','«Come tu leggi loro. Anche voi state mandando luce a qualcuno.»'],pagina:'212',capitolo:'Capitolo VIII',
personaggi:{x:.2,u:.48,forma:.5,rimTop:'rgba(190,205,255,.85)',rimLow:'rgba(255,205,150,.85)'},
suono:{scena:[58.27,87.3,116.5,146.8,174.6],vento:.12,rombo:0,rumoreScena:['highpass',2400,3200,.6,.02,3,3]},
scienza:['Circa 26.000–19.000 anni fa, durante l’ultimo massimo glaciale, il livello del mare era più basso di circa 120 metri: il nord dell’Adriatico era una pianura attraversata dal Po e dai suoi affluenti.','I ghiacciai delle Alpi arrivavano fino allo sbocco delle valli: i laghi di Garda, Como e Maggiore sono stati scavati da loro.','Il 16 novembre 1974 il radiotelescopio di Arecibo (Porto Rico) ha trasmesso verso M13 un messaggio di 1679 bit, preparato da Frank Drake e Carl Sagan: arriverà fra circa 25.000 anni.'],
verifiche:['M13 è a circa 22.200 anni luce (stime tra 22.000 e 25.000).','Bisonti delle steppe e cavalli selvatici sono documentati nella pianura padana del Pleistocene finale.','Nel video la Luna non c’è e il cielo è senza nuvole: è una scelta per far vedere le stelle.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const tri=v=>1-Math.abs(((v%1)+1)%1*2-1);const alps=x=>.55-.13*Math.pow(tri(x*3.1+.2),1.6)-.05*tri(x*8.3+.4)-.02*tri(x*19)-.03*Math.sin(x*2);
const gnd=x=>.7-.008*Math.sin(x*5+1);
const hx2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,u)=>{const A=hx2(a),B=hx2(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')+')'};
const BIS={h:.38,rx:.48,ry:.27,collo:[.12,-.15],testa:[.3,.24,1.25],coda:[.3,1.3,.03],zl:.1,gobba:1.1};
const HOR={h:.5,rx:.44,ry:.2,collo:[.28,-.9],testa:[.3,.13,.8],coda:[.38,1.15,.06],orecchie:true,zl:.07,gobba:.1};
function tenda(k,x,y,s,col){const{g}=k;g.fillStyle=col;g.beginPath();g.moveTo(x-s*.5,y);g.lineTo(x-s*.05,y-s*.75);g.lineTo(x+s*.05,y-s*.75);g.lineTo(x+s*.5,y);g.fill();g.strokeStyle=col;g.lineWidth=s*.03;g.beginPath();g.moveTo(x-s*.1,y-s*.9);g.lineTo(x+s*.02,y-s*.7);g.moveTo(x+s*.1,y-s*.9);g.lineTo(x-s*.02,y-s*.7);g.stroke()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const n=k.sm(2,11,st);
  k.sky([[0,'#2c3a66'],[.5,'#9c8fa6'],[.82,'#f0b48c'],[1,'#ffd7aa']],.62);
  g.save();g.globalAlpha=n;k.sky([[0,'#02041a'],[.6,'#0a1233'],[1,'#1c2448']],.62);g.restore();
  g.save();g.globalAlpha=k.sm(5,12,st);k.stars(t,340,.58,cam(.05),220,1);k.milkyWay(cam(.05),221,.07);g.restore();
  /* M13, il «messaggio» del 1974 */
  const MX=W*.7+cam(.05),MY=H*.16,ma=k.sm(8,12,st);if(ma>0){g.save();g.globalAlpha=ma;k.glow(MX,MY,H*.03,'235,240,255',.55);k.seed(13);g.fillStyle='rgba(255,250,240,.9)';for(let i=0;i<40;i++){const a=k.rnd()*k.TAU,d=H*.014*Math.pow(k.rnd(),2);g.fillRect(MX+Math.cos(a)*d,MY+Math.sin(a)*d,1.1,1.1)}g.restore();
    const r=k.win(st,13.5,19.5,1,1);if(r>0){g.save();g.globalAlpha=r;g.strokeStyle='rgba(255,210,122,.85)';g.lineWidth=1.5;g.setLineDash([4,5]);g.beginPath();g.arc(MX,MY,H*.05,0,k.TAU);g.stroke();
      /* il bit-pattern di Arecibo: 23 colonne che compaiono come un'eco */
      g.setLineDash([]);k.seed(1679);const c=H*.006;for(let j=0;j<12;j++)for(let i=0;i<23;i++){if(k.rnd()<.6)continue;g.fillStyle=`rgba(255,210,122,${.7*k.sm(14+j*.25,15+j*.25,st)})`;g.fillRect(MX+H*.07+i*c*1.3,MY-H*.04+j*c*1.3,c,c)}g.restore()}}
  /* le Alpi con i ghiacciai */
  k.ridge(alps,mix('#9a8ea8','#2a3050',n),cam(.12));
  g.save();const cap=new Path2D();cap.moveTo(0,H);for(let x=0;x<=W+6;x+=6)cap.lineTo(x+cam(.12),alps(x/W)*H);cap.lineTo(W+20,H);cap.closePath();g.clip(cap);g.fillStyle=`rgba(255,${238-50*n|0},${228-20*n|0},${.8-.4*n})`;g.beginPath();g.moveTo(0,H*.44);for(let x=0;x<=W;x+=8)g.lineTo(x,H*(.45+.015*Math.sin(x*.07)+.01*Math.sin(x*.21)));g.lineTo(W,0);g.lineTo(0,0);g.fill();g.restore();
  g.save();g.globalAlpha=.25;k.ridge(x=>alps(x)+.03,mix('#7d7290','#1f2442',n),cam(.14));g.restore();
  k.ridge(x=>.6-.012*Math.sin(x*9),mix('#6f6a7e','#1a1f38',n),cam(.2));
  /* il paleo-Po che scorre nella pianura */
  k.ridge(x=>.635,mix('#8a7d6e','#20233a',n),cam(.3));
  g.save();g.fillStyle=mix('#f2c79c','#38406a',n);g.beginPath();g.moveTo(W*.1,H*.66);g.bezierCurveTo(W*.4,H*.64,W*.6,H*.68,W*1.05,H*.645);g.lineTo(W*1.05,H*.655);g.bezierCurveTo(W*.6,H*.69,W*.4,H*.655,W*.1,H*.665);g.fill();g.restore();
  k.ridge(gnd,mix('#5a5046','#14162a',n),cam(.5));
  /* bisonti e cavalli */
  for(let i=0;i<4;i++){const x=W*(.55+i*.07)+cam(.5),y=gnd(.6)*H+H*.005*(i%2);k.beast(x,y,H*.1,i*.8+Math.sin(st*.5+i)*.2,BIS,mix('#2b2420','#0b0c16',n),`rgba(255,200,150,${.8*(1-n)+.1})`,i%2?1:-1)}
  for(let i=0;i<3;i++){const x=W*(.33+i*.06)+cam(.5)-st*W*.003,y=gnd(.35)*H+H*.01;k.beast(x,y,H*.09,st*4+i,HOR,mix('#3a2e26','#0c0d18',n),`rgba(255,200,150,${.8*(1-n)+.1})`,-1)}
  /* un piccolo accampamento con il fuoco */
  const cx=W*.9+cam(.55),cy=gnd(.9)*H+H*.03;tenda(k,cx,cy,H*.09,mix('#3a2c22','#0d0c14',n));g.save();g.globalCompositeOperation='lighter';k.glow(cx-H*.07,cy-H*.01,H*.06*(1+.1*Math.sin(t*11)),'255,150,70',.3+.4*n);g.restore();
  k.grass(0,W,gnd(.5)*H+H*.02,H*.035,t,mix('#4a4038','#10111c',n),110,22);
  g.fillStyle='#0c0d14';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.25,H*.86,W*.5,H*.87,W*.68,H*.9);g.bezierCurveTo(W*.82,H*.92,W*.93,H*.89,W,H*.88);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.35;k.motes(t,st,70,'235,240,255',223,.5,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.09,t,'#07080d',40,3);k.grass(W*.74,W,H*1.0,H*.08,t,'#07080d',35,5)}
}})();
window.PORTALE.prec='21_m92';window.PORTALE.succ='23_girini';
