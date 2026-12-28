/* Portale 17 · IC 342 → Miocene (≈ 10,7 milioni di anni fa): i cavalli Hipparion arrivano in Eurasia */
window.PORTALE={
n:'17',nome:'IC 342',costellazione:'Costellazione della Giraffa',distanza:'≈ 10,7 milioni di anni luce',scatto:'5 gennaio 2024',scattoAnno:2024,
clip:{file:'../asset/17/scena.mp4',audio:'../asset/17/ambiente.m4a',x:.5},
asset:'../asset/17/',fuoco:[.504,.509],zoom:2.4,
sottotitolo:'Dalla «galassia nascosta» alle praterie della Catalogna, dove galoppano cavalli con tre dita.',
stelle:['Qui le stelle sono tantissime: guardiamo attraverso il disco della nostra galassia. Spegniamole.','Resta IC 342, la «galassia nascosta» dietro la polvere della Via Lattea.'],
anniFa:10.7e6,arrivo:'Miocene: la luce di IC 342 parte',etichettaArrivo:'La luce di IC 342 parte',
dove:{tipo:'mappa',box:[-5,37.6,8.5,45.2],punto:[2.0,41.55],etichetta:'qui, oggi, il Vallès-Penedès (Catalogna)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Mediterraneo',5,39.6,'#bfe3ff'],['Spagna',-2.5,40.2,'#3b2a1a'],['Francia',2.5,44.4,'#3b2a1a']]},
capScena:'Miocene',epoca:'10,7 milioni di anni fa · Miocene',
didascalie:['Dall’America del Nord, attraverso un ponte di terra all’estremo nord, arrivano in Eurasia nuovi cavalli.','Sono gli Hipparion: hanno tre dita per zampa e corrono in branco.','Le praterie si allargano: il clima diventa un po’ più fresco e più secco.'],
frase:['«Tre dita per zampa… ed i cavalli di oggi?»','«Uno solo, lo zoccolo. Le altre due dita sono diventate ossicini nascosti.»'],pagina:'200',capitolo:'Capitolo VIII',
personaggi:{x:.3,u:.5,forma:.36,rimTop:'rgba(255,205,140,.95)',rimLow:'rgba(255,225,160,.9)'},
suono:{scena:[69.3,103.8,138.6,174.6,207.7],vento:.08,rombo:.05,rumoreScena:['lowpass',140,120,.7,.1,3,3]},
scienza:['Gli Hipparion arrivano in Europa circa 11 milioni di anni fa dal Nord America, passando per la Beringia: i paleontologi lo chiamano «l’evento Hipparion».','Nel Vallès-Penedès, vicino a Barcellona, questo arrivo è datato con precisione a circa 11,1 milioni di anni fa.','Il cavallo di oggi ha un solo dito per zampa; le altre due dita sono rimaste come piccole ossa lungo lo stinco.'],
verifiche:['La distanza di IC 342 è incerta (circa 7–11 milioni di anni luce) perché la vediamo attraverso la polvere della Via Lattea: il valore usato è 10,7.','Con una distanza minore la luce partirebbe più tardi, ma gli Hipparion restano in Europa fino a circa 2 milioni di anni fa: la scena va bene comunque.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const far=x=>.57-.035*Math.sin(x*4+1)-.012*Math.sin(x*15);
const gnd=x=>.74-.01*Math.sin(x*5+2);
const HIP={h:.55,rx:.45,ry:.21,collo:[.28,-.95],testa:[.32,.13,.75],coda:[.38,1.15,.05],orecchie:true,zl:.075,gobba:.15};
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#3e5a86'],[.5,'#a2a4b2'],[.8,'#f2c590'],[1,'#ffdca6']],.62);
  const sx=W*.22+cam(.12),sy=H*.5;k.sun(sx,sy,H*.035,'255,244,215','255,190,120',.95);k.cloudBand(.25,.05,'rgba(255,230,200,.25)',cam(.12),st,47,10);
  k.ridge(far,'#8d8794',cam(.2));k.ridge(x=>far(x)+.06,'#76705e',cam(.3));
  for(const[x,h,s]of[[.12,.1,.2],[.38,.08,.6],[.7,.11,.3],[.9,.09,.8]])k.broadleaf(x*W+cam(.3),(far(x)+.06)*H,h*H,s,t,'#66604e');
  k.ridge(gnd,'#4a4232',cam(.6));
  g.save();g.globalCompositeOperation='lighter';k.glow(sx,gnd(.25)*H,W*.3,'255,200,130',.12);g.restore();
  for(let i=0;i<7;i++){const sp=.012+.002*(i%3),x=((.15+i*.13+st*sp)%1.25)-.1,s=H*(.14+.03*((i*5)%3)),y=gnd(.5)*H+H*(.01*((i*3)%4)-.005);
    k.beast(x*W+cam(.6),y,s,st*(5.5+.4*(i%2))+i,HIP,'#2c241c','rgba(255,215,150,.8)')}
  k.grass(0,W,gnd(.5)*H+H*.025,H*.035,t,'#3a3226',100,13);
  k.broadleaf(W*.88+cam(.65),gnd(.88)*H+H*.02,H*.42,.3,t,'#2a241a','rgba(255,215,150,.25)');
  g.fillStyle='#17140e';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);g.bezierCurveTo(W*.25,H*.86,W*.5,H*.87,W*.68,H*.9);g.bezierCurveTo(W*.82,H*.92,W*.93,H*.89,W,H*.88);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.25;k.motes(t,st,60,'255,220,170',139,1.2,1.4);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.1,t,'#0d0b08',40,3);k.grass(W*.72,W,H*1.0,H*.09,t,'#0d0b08',35,5)}
}})();
window.PORTALE.prec='16_m81_m82';window.PORTALE.succ='18_ngc2403';
