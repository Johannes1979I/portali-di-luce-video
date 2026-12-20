/* Portale 55 · Jones-Emberson 1, la Nebulosa Cuffie → circa 25 d.C.: il lago di Galilea al tempo di Tiberio */
window.PORTALE={
n:'55',nome:'Nebulosa Cuffie (Jones-Emberson 1)',costellazione:'Costellazione della Lince',distanza:'≈ 2.000 anni luce (stima incerta)',scatto:'3 febbraio 2025',scattoAnno:2025,
clip:{file:'../asset/55/scena.mp4',audio:'../asset/55/ambiente.m4a',x:[.3,.72]},
asset:'../asset/55/',fuoco:[.5,.5],zoom:2.4,
sottotitolo:'Dalla Nebulosa Cuffie al lago di Galilea, all’alba, mentre i pescatori tirano su le reti.',
stelle:['Spegniamo le stelle in primo piano: sono vicine, la loro luce è partita da poco.','Resta la Nebulosa Cuffie: il guscio di gas soffiato via da una stella alla fine della sua vita. Ai lati, due macchie chiare: i padiglioni.'],
anniFa:2000,dataArrivo:'fine degli anni Venti d.C.',arrivo:'Galilea: la luce delle Cuffie parte',etichettaArrivo:'La luce delle Cuffie parte',
dove:{tipo:'mappa',box:[34.4,31.6,36.6,33.6],punto:[35.55,32.8],etichetta:'qui: il lago di Galilea',titolo:'Dove siamo',nota:'Sono i confini di oggi.',nomi:[['Mediterraneo',34.8,32.6,'#bfe3ff'],['Giordano',35.58,32.3,'#bfe3ff'],['Galilea',35.3,33.05,'#3b2a1a']]},
capScena:'Il lago di Galilea',epoca:'fine degli anni Venti d.C. · Galilea',
didascalie:['L’impero romano è nelle mani di Tiberio, che governa da Capri. In Galilea il re Erode Antipa ha costruito una città nuova in suo onore: Tiberiade.','Sul lago i pescatori lavorano di notte e tirano su le reti all’alba. Le barche sono di legno, lunghe circa otto metri.','In questi anni, secondo i Vangeli, Gesù comincia a predicare proprio qui, tra i pescatori del lago.'],
frase:['«Pescatori qualsiasi?»','«Così sembrava. Alcuni di loro hanno cambiato la storia.»'],pagina:'349',capitolo:'Portale 55',
personaggi:{x:.15,u:.45,forma:.76,rimTop:'rgba(255,210,160,.95)',rimLow:'rgba(255,220,180,.9)'},
suono:{vento:.05,rombo:0,rumoreScena:['bandpass',700,500,.8,.02,3,3]},
scienza:['Jones-Emberson 1 è una nebulosa planetaria nella Lince: il gas lasciato da una stella simile al Sole alla fine della sua vita. La scoprirono nel 1939 Rebecca Jones e Richard Emberson, sulle lastre fotografiche di Harvard.','Nel 1986, durante una siccità, nel fango del lago di Galilea è riemersa una barca di legno del I secolo, lunga 8,2 metri: oggi è in un museo a Ginosar.','Tiberiade fu fondata intorno al 20 d.C. ed esiste ancora: è una città di Israele.'],
verifiche:['Distanza: stima incerta. Le misure vanno da circa 1.600 a circa 3.200 anni luce (Gaia EDR3: 0,97 kpc); il libro usa 2.000, quindi la luce parte intorno al 25 d.C.; la scena è verso la fine degli anni Venti (Luca 3 mette l’inizio della predicazione di Giovanni nel quindicesimo anno di Tiberio), dentro l’incertezza.','La barca è disegnata sul modello della «barca di Galilea» ritrovata nel 1986.','Scena rispettosa: Gesù non è mostrato; la didascalia dice «secondo i Vangeli».'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
function barca(k,x,y,s,t,col){const{g}=k;const b=Math.sin(t*1.1+x*.01)*s*.015;g.fillStyle=col;g.beginPath();g.moveTo(x-s*.5,y-s*.1+b);g.quadraticCurveTo(x,y+s*.06+b,x+s*.5,y-s*.1+b);g.lineTo(x+s*.46,y-s*.16+b);g.lineTo(x-s*.46,y-s*.16+b);g.fill();
  g.strokeStyle=col;g.lineWidth=Math.max(1.5,s*.012);g.beginPath();g.moveTo(x-s*.1,y-s*.15+b);g.lineTo(x-s*.1,y-s*.7+b);g.stroke();g.beginPath();g.moveTo(x-s*.36,y-s*.62+b);g.lineTo(x+s*.2,y-s*.66+b);g.stroke();return b}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const d=k.sm(0,16,st);
  k.sky([[0,'#1a2650'],[.5,'#8a7ca0'],[.82,'#f0a884'],[1,'#ffcf9c']],.58);g.save();g.globalAlpha=d;k.sky([[0,'#5a82be'],[.55,'#b0c0d6'],[.85,'#f4dcc0'],[1,'#fae4c6']],.58);g.restore();
  g.save();g.globalAlpha=1-k.sm(0,6,st);k.stars(t,220,.45,cam(.05),550,1);g.restore();
  k.sun(W*.68+cam(.08),H*(.58-.12*k.ease(k.sm(0,18,st))),H*.035,'255,240,210','255,170,110',.9);
  /* le colline del Golan oltre il lago */
  k.ridge(x=>.5-.03*Math.sin(x*2.4+1)-.01*Math.sin(x*8),'rgba(110,100,130,.85)',cam(.05),3);
  k.water(.52,.84,'#8a9cbc','#2a4466',st,'255,215,170',34,.45);
  /* Tiberiade, nuova e bianca, sulla riva */
  for(let i=0;i<10;i++){const x=W*(.02+i*.03)+cam(.12),h=H*(.025+.012*(i%3));g.fillStyle=`rgba(${220-6*i},${210-6*i},${196-6*i},.9)`;g.fillRect(x,H*.53-h,W*.026,h)}g.fillStyle='#d8d0c0';g.fillRect(W*.1+cam(.12),H*.48,W*.05,H*.05);
  /* le barche: i pescatori tirano su le reti piene */
  const pull=k.ease(k.sm(4,14,st));for(let i=0;i<2;i++){const x=W*(.48+i*.26)+cam(.3),y=H*(.7+.04*i),s=H*(.34+.06*i),b=barca(k,x,y,s,t+i,'#2a1e16');
    for(let j=0;j<2;j++){const r=k.umano(x+s*(.1+j*.18),y-s*.14+b,s*.42,t,{dir:-1,china:.45-.25*pull,a1:[.9+.6*pull,.3],a2:[1.1+.6*pull,.4],veste:.5,capelli:.8,col:'#1a1210',rim:'rgba(255,210,160,.85)'});
      if(j==0){const nx=x+s*.45,ny=y-s*.05+b;g.strokeStyle='rgba(60,50,40,.7)';g.lineWidth=1;for(let n=0;n<7;n++){g.beginPath();g.moveTo(r.mano1[0],r.mano1[1]);g.quadraticCurveTo(nx+s*.05*n,ny+s*.06,nx+s*.08*n-s*.1,ny+s*(.12-.1*pull));g.stroke()}
        if(pull>.4){g.save();g.globalCompositeOperation='lighter';for(let n=0;n<10;n++){g.fillStyle=`rgba(230,240,255,${.6*(pull-.4)})`;g.beginPath();g.ellipse(nx+s*(.02+.06*((n*.37)%1)),ny+s*(.04+.05*((n*.61)%1))-s*.06*pull,s*.02,s*.006,Math.sin(t*6+n),0,k.TAU);g.fill()}g.restore()}}}}
  /* la riva in primo piano, con le reti stese ad asciugare */
  g.fillStyle='#6a5a40';g.beginPath();g.moveTo(0,H*.88);g.quadraticCurveTo(W*.5,H*.84,W,H*.88);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  g.strokeStyle='rgba(40,30,20,.5)';g.lineWidth=1;for(let i=0;i<12;i++){g.beginPath();g.moveTo(W*(.62+i*.02)+cam(.6),H*.82);g.lineTo(W*(.62+i*.02)+cam(.6),H*.9);g.stroke()}for(let j=0;j<5;j++){g.beginPath();g.moveTo(W*.62+cam(.6),H*(.82+j*.018));g.lineTo(W*.84+cam(.6),H*(.82+j*.018));g.stroke()}
  g.fillStyle='#2a2414';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,40,'255,240,215',551,.4,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.08,t,'#14180c',40,3)}
}})();
window.PORTALE.prec='54_gufo';window.PORTALE.succ='56_conchiglia';
