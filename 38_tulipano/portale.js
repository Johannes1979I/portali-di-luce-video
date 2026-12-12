/* Portale 38 · Sh2-101 Tulipano (e Cygnus X-1) → Età del rame (≈ 4.000 a.C.): i grandi villaggi ad anello della cultura di Cucuteni-Trypillia */
window.PORTALE={
n:'38',nome:'Sh2-101 Nebulosa Tulipano',costellazione:'Costellazione del Cigno',distanza:'≈ 6.000 anni luce',scatto:'26 luglio 2026',scattoAnno:2026,
clip:{file:'../asset/38/scena.mp4',audio:'../asset/38/ambiente.m4a',x:[.3,.6]},
asset:'../asset/38/',fuoco:[.515,.492],zoom:2,spegni:false,
sottotitolo:'Dalla nebulosa Tulipano alle pianure dell’Ucraina, dove sorgono villaggi grandi come città. E lì accanto, nel cielo, si nasconde un buco nero.',
stelle:['Questa volta lasciamo accese le stelle: in questa foto ce n’è una speciale.','Accanto al Tulipano c’è Cygnus X-1: una stella che gira intorno a un buco nero. È il primo buco nero mai scoperto.'],
anniFa:6000,arrivo:'Età del rame: la luce del Tulipano parte',etichettaArrivo:'La luce del Tulipano parte',
dove:{tipo:'mappa',box:[24,44.6,36,51.6],punto:[30.6,48.8],etichetta:'qui: Tal’janky (Ucraina)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Dnepr',32.7,49,'#bfe3ff'],['Mar Nero',32.4,45.3,'#bfe3ff'],['Ucraina',27.4,50.2,'#3b2a1a']]},
capScena:'Il villaggio ad anello',epoca:'circa 4.000 a.C. · Ucraina',
didascalie:['Nelle pianure dell’Ucraina sorgono villaggi enormi: più di mille case disposte in grandi anelli. In uno solo vivevano migliaia di persone.','Fanno vasi dipinti a spirali rosse, bianche e nere. E spesso le loro case finiscono bruciate, forse apposta: gli archeologi discutono ancora perché.','Sopra di loro brilla il Cigno. Lì accanto c’è Cygnus X-1, un buco nero. Lo scopriremo nel 1971: allora nessuno poteva saperlo.'],
frase:['«Come si scopre una cosa che non si vede?»','«Da quello che fa intorno.»'],pagina:'328',capitolo:'Portale 38',
personaggi:{x:.16,u:.46,forma:.72,rimTop:'rgba(190,205,255,.85)',rimLow:'rgba(255,200,140,.85)'},
suono:{scena:[61.74,92.5,123.5,155.6,185],vento:.07,rombo:0,rumoreScena:['bandpass',3600,3200,4,.012,3,3]},
scienza:['La cultura di Cucuteni-Trypillia (tra Romania, Moldavia e Ucraina) costruisce tra circa il 4.100 e il 3.600 a.C. i più grandi abitati d’Europa: Tal’janky, Majdanec’ke, Nebelivka. Tal’janky copre più di 300 ettari.','Le case, spesso a due piani, erano disposte in anelli concentrici intorno a una grande piazza vuota. Molte furono incendiate, e non si sa se per incidente, per rito o per ricominciare.','Cygnus X-1 è un buco nero di circa 21 masse solari che divora una stella supergigante blu. Fu scoperto nel 1971–72 grazie al satellite a raggi X Uhuru. Stephen Hawking scommise che non fosse un buco nero, e nel 1990 ammise di aver perso.'],
verifiche:['Sh2-101 è a circa 6.000 anni luce: la luce parte intorno al 3.975 a.C., quando Tal’janky e Nebelivka sono abitati.','Cygnus X-1 è un po’ più lontano, circa 7.200 anni luce: la sua luce nella foto è partita circa 1.200 anni prima di quella del Tulipano.','Il piano editoriale non indica un evento storico per questo portale: la scena di Tal’janky è una proposta.','La posizione del Cigno in cielo è semplificata.'],
daDecidere:['La scena: i villaggi ad anello dell’Ucraina sono una proposta (il piano non dava un evento).','La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const lerp=(a,b,u)=>a+(b-a)*u;
const hx2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,u)=>{const A=hx2(a),B=hx2(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')+')'};
/* il Cigno: la Croce del Nord, con Cygnus X-1 accanto a eta Cygni */
const CIGNO=[[0,0,1.3],[.2,.22,.8],[.42,.46,.9],[.62,.72,.85],[.86,.98,.9],[-.05,.5,.85],[.88,.38,.8],[1.15,.3,.6],[-.3,.58,.6]];
function cigno(k,x,y,s,t,a){const{g}=k;g.save();g.globalAlpha*=a;g.strokeStyle='rgba(170,190,255,.18)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);for(const i of[1,2,3,4])g.lineTo(x+CIGNO[i][0]*s,y+CIGNO[i][1]*s);g.moveTo(x+CIGNO[8][0]*s,y+CIGNO[8][1]*s);g.lineTo(x+CIGNO[5][0]*s,y+CIGNO[5][1]*s);g.lineTo(x+CIGNO[2][0]*s,y+CIGNO[2][1]*s);g.lineTo(x+CIGNO[6][0]*s,y+CIGNO[6][1]*s);g.lineTo(x+CIGNO[7][0]*s,y+CIGNO[7][1]*s);g.stroke();
  for(const[px,py,m]of CIGNO){const tw=.85+.15*Math.sin(t*3+px*7);g.save();g.globalCompositeOperation='lighter';k.glow(x+px*s,y+py*s,s*.08*m,'200,215,255',.6*tw);g.restore();g.fillStyle='#f4f6ff';g.beginPath();g.arc(x+px*s,y+py*s,Math.max(1.2,s*.014*m),0,k.TAU);g.fill()}g.restore()}
function casa(k,x,y,s,col,fire){const{g}=k;g.fillStyle=col;g.fillRect(x-s*.5,y-s*.42,s,s*.42);g.beginPath();g.moveTo(x-s*.6,y-s*.38);g.lineTo(x,y-s*.9);g.lineTo(x+s*.6,y-s*.38);g.fill();if(fire>0){g.fillStyle=`rgba(255,170,90,${fire})`;g.fillRect(x-s*.08,y-s*.3,s*.16,s*.3)}}
function vaso(k,x,y,s,t,paint){const{g}=k;g.fillStyle='#c27a4a';g.beginPath();g.moveTo(x-s*.22,y);g.bezierCurveTo(x-s*.6,y-s*.35,x-s*.45,y-s*.8,x-s*.2,y-s*.9);g.lineTo(x+s*.2,y-s*.9);g.bezierCurveTo(x+s*.45,y-s*.8,x+s*.6,y-s*.35,x+s*.22,y);g.closePath();g.fill();
  g.save();g.beginPath();g.rect(x-s*.6,y-s*.9,s*1.2,s*.9);g.clip();g.lineWidth=Math.max(1.2,s*.05);for(let i=0;i<3;i++){const cx=x+(i-1)*s*.3,cy=y-s*.5;g.strokeStyle=i%2?'#f2e8d6':'#2a1a14';g.beginPath();for(let a=0;a<paint*9;a+=.2){const r=s*.02*a;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.7)}g.stroke()}g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const n=k.sm(0,10,st);
  k.sky([[0,'#1e2a58'],[.5,'#5a5a86'],[.85,'#c48a7a'],[1,'#e8a888']],.64);g.save();g.globalAlpha=n;k.sky([[0,'#03051a'],[.6,'#0c1438'],[1,'#22264a']],.64);g.restore();
  g.save();g.globalAlpha=.3+.7*n;k.stars(t,340,.6,cam(.05),380,1);k.milkyWay(cam(.05),381,.1);g.restore();
  /* il Cigno e il buco nero */
  const CX=W*.52+cam(.05),CY=H*.1,cs=H*.32,ca=k.sm(2,8,st);cigno(k,CX,CY,cs,t,.4+.6*ca);
  const bx=CX+CIGNO[3][0]*cs+H*.035,by=CY+CIGNO[3][1]*cs-H*.01,ring=k.sm(11,13,st);if(ring>0){g.save();g.globalAlpha=ring;g.strokeStyle='rgba(255,210,122,.85)';g.setLineDash([5,5]);g.lineWidth=1.5;g.beginPath();g.arc(bx,by,H*.035,0,k.TAU);g.stroke();g.setLineDash([]);
    g.fillStyle='#e8eeff';g.beginPath();g.arc(bx,by,1.6,0,k.TAU);g.fill();k.text('Cygnus X-1',bx+H*.045,by+H*.01,`600 ${H*.024}px Manrope,system-ui,sans-serif`,'#ffd27a',ring);g.restore()}
  k.ridge(x=>.62-.006*Math.sin(x*4),mix('#3a3a52','#0e1022',n),cam(.12));
  g.fillStyle=mix('#5a5038','#141420',n);g.fillRect(0,H*.62,W,H*.38);
  /* l'anello di case, in prospettiva */
  const RX=W*.62+cam(.3),RY=H*.69,items=[];for(let i=0;i<46;i++){const a=i/46*k.TAU,z=Math.sin(a);items.push([z,a,i])}items.sort((p,q)=>p[0]-q[0]);
  for(const[z,a,i]of items){const x=RX+Math.cos(a)*W*.48,y=RY+z*H*.055,s=H*(.05+.025*(z+1));if(x<-40||x>W+40)continue;k.seed(i*13);casa(k,x,y,s,mix(k.rnd()<.5?'#8a7050':'#7a6246','#2a2630',n*.7),k.rnd()<.35?(.25+.5*n)*(.8+.2*Math.sin(t*4+i)):0)}
  /* la piazza: un fuoco e qualcuno intorno */
  const FX=W*.6+cam(.4),FY=H*.73,f=.85+.15*Math.sin(t*9);g.save();g.globalCompositeOperation='lighter';k.glow(FX,FY-H*.02,H*.12*f,'255,150,60',.2+.4*n);for(let i=0;i<3;i++){const ph=t*2.7+i,hh=H*(.03+.01*Math.sin(ph*1.7));g.fillStyle=`rgba(255,${170+20*i},80,.6)`;g.beginPath();g.moveTo(FX-H*.01+i*H*.008,FY);g.quadraticCurveTo(FX-H*.012+i*H*.008+Math.sin(ph)*H*.004,FY-hh*.6,FX-H*.006+i*H*.008,FY-hh);g.quadraticCurveTo(FX-H*.003+i*H*.008,FY-hh*.5,FX+i*H*.008,FY);g.fill()}g.restore();
  for(const[dx,d]of[[-.07,1],[.08,-1],[.13,-1]])k.umano(FX+dx*H,FY+H*.01,H*.1,t,{dir:d,seduto:1,china:.1,a1:[.8,.5],a2:[1.1,.4],veste:.8,col:'#15111a',rim:`rgba(255,170,100,${.5+.4*n})`});
  /* in primo piano: chi dipinge un vaso a spirali */
  const VX=W*.82+cam(.55),VY=H*.92,paint=k.sm(1,16,st);g.save();g.globalCompositeOperation='lighter';k.glow(VX-H*.05,VY-H*.08,H*.2,'255,170,90',.25+.3*n);g.fillStyle='rgba(255,200,120,.9)';g.beginPath();g.ellipse(VX-H*.04,VY-H*.005,H*.006,H*.012,0,0,k.TAU);g.fill();g.restore();vaso(k,VX-H*.1,VY,H*.12,t,paint);vaso(k,VX-H*.24,VY+H*.01,H*.08,t,1);
  k.umano(VX,VY,H*.22,t,{dir:-1,seduto:1,china:.3,a1:[1.0,.5],a2:[1.5+.15*Math.sin(t*3),.5],veste:.8,capelli:.9,col:'#1a1418',rim:'rgba(255,180,110,.95)'});
  g.fillStyle=mix('#2a2418','#08080e',n);g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.94);g.bezierCurveTo(W*.3,H*.92,W*.6,H*.95,W,H*.93);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.25;k.motes(t,st,40,'230,235,255',382,.4,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.08,t,'#07070b',40,3)}
}})();
window.PORTALE.prec='37_wr134';window.PORTALE.succ='39_testa_pesce';
