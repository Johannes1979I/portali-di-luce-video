/* Portale 25 · Sh2-157 Chela d'Aragosta → Neolitico (≈ 9.000 a.C.): i primi cereali coltivati nella Mezzaluna fertile */
window.PORTALE={
n:'25',nome:'Sh2-157 Chela d’Aragosta',costellazione:'Costellazione di Cassiopea',distanza:'≈ 11.000 anni luce (stima incerta)',scatto:'11 agosto 2024',scattoAnno:2024,
clip:{file:'../asset/25/scena.mp4',audio:'../asset/25/ambiente.m4a',x:[.3,.85]},
asset:'../asset/25/',fuoco:[.495,.496],zoom:2,
sottotitolo:'Dalla Chela d’Aragosta a un mattino d’estate nella Mezzaluna fertile, dove qualcuno miete il primo grano seminato.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Chela d’Aragosta: una nube di gas illuminata da stelle calde e giovani.'],
anniFa:11000,arrivo:'Neolitico: la luce della Chela d’Aragosta parte',etichettaArrivo:'La luce della Chela d’Aragosta parte',
dove:{tipo:'mappa',box:[30,27.5,50,40.5],punto:[39.8,37.65],etichetta:'qui: i monti Karacadağ (Turchia)',titolo:'Dove siamo',nota:'Sono le coste di oggi. La «Mezzaluna fertile» è l’arco di terre tra il Mediterraneo, il Tigri e l’Eufrate.',nomi:[['Mediterraneo',32.2,33.2,'#bfe3ff'],['Tigri',44.6,34.6,'#3b2a1a'],['Eufrate',41,34.2,'#3b2a1a'],['Golfo Persico',49,29.2,'#bfe3ff']]},
capScena:'Neolitico',epoca:'circa 9.000 a.C. · Mezzaluna fertile',
didascalie:['Fino a poco fa il grano si raccoglieva dove cresceva da solo. Qui, ai piedi dei monti, qualcuno ha cominciato a seminarlo.','Si miete con falcetti di selce, si macina tra due pietre. I semi migliori si tengono da parte per l’anno dopo.','Anno dopo anno il grano cambia: le spighe non si sgranano più da sole. È nato il primo grano coltivato.'],
frase:['«Hanno piantato… per restare.»','«Con il grano comincia un’altra storia: le case, i villaggi, le città.»'],pagina:'222',capitolo:'Capitolo VIII',
personaggi:{x:.18,u:.48,forma:.56,rimTop:'rgba(255,220,160,.95)',rimLow:'rgba(255,230,170,.9)'},
suono:{scena:[73.42,110,146.8,185,220],vento:.1,rombo:0,rumoreScena:['highpass',3000,4000,.5,.025,3,3]},
scienza:['Il farro piccolo (monococco) fu addomesticato nel sud-est della Turchia: il suo DNA è più vicino a quello delle piante selvatiche dei monti Karacadağ.','Il grano selvatico perde i chicchi appena maturo; quello coltivato tiene la spiga intera: è il segno della coltivazione, perché i contadini ne seminavano i semi.','Falcetti di selce, macine di pietra e granai sono tra le prime tracce del Neolitico, fra 11.000 e 9.000 anni fa.'],
verifiche:['Regola dell’8 dicembre 2026 per le distanze incerte: si usa il valore, dentro le stime pubblicate, che porta all’evento; nel video è indicato come «stima incerta». La forbice va ricontrollata sulle fonti prima della stampa.','La distanza di Sh2-157 è incerta: alcune stime danno circa 8.000–9.000 anni luce, altre di più. Il piano editoriale usa 11.000.','La nascita dell’agricoltura nella Mezzaluna fertile fu lenta, tra circa 9.500 e 8.000 a.C.: «circa 9.000 a.C.» cade nel mezzo.','Il luogo preciso della scena è un’ipotesi ragionevole, non un sito scavato.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.']
};
window.SCENA=(()=>{
const far=x=>.56-.06*Math.pow(Math.max(0,Math.sin(x*2.4+.3)),2)-.015*Math.sin(x*11);
function casa(k,x,y,s,col,roof){const{g}=k;g.fillStyle=col;g.beginPath();g.ellipse(x,y,s*.5,s*.18,0,Math.PI,0);g.lineTo(x+s*.5,y+s*.08);g.lineTo(x-s*.5,y+s*.08);g.fill();g.fillStyle=roof;g.beginPath();g.moveTo(x-s*.55,y-s*.05);g.quadraticCurveTo(x,y-s*.75,x+s*.55,y-s*.05);g.fill();g.fillStyle='#1a120c';g.fillRect(x-s*.07,y-s*.02,s*.14,s*.1)}
function grano(k,t,x0,x1,y0,y1,n,col,head,sd){const{g}=k;k.seed(sd);g.save();g.lineCap='round';for(let i=0;i<n;i++){const u=k.rnd(),x=x0+(x1-x0)*k.rnd(),b=y0+(y1-y0)*u,h=(y1-y0)*.25+(.04+.04*k.rnd())*k.H*(.4+u),sw=Math.sin(t*1.3+x*.015+u*2)*h*.08;g.strokeStyle=col;g.lineWidth=.8+u;g.beginPath();g.moveTo(x,b);g.quadraticCurveTo(x+sw*.3,b-h*.6,x+sw,b-h);g.stroke();g.fillStyle=head;g.beginPath();g.ellipse(x+sw*1.05,b-h-h*.06,1+u*1.4,h*.07,sw/h,0,k.TAU);g.fill()}g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#6d93c4'],[.5,'#b9c6d6'],[.8,'#f3d9b0'],[1,'#ffe7bf']],.6);
  const sx=W*.2+cam(.1),sy=H*(.42-.05*k.sm(0,20,st));k.sun(sx,sy,H*.035,'255,250,230','255,210,150',.9);k.cloudBand(.2,.05,'rgba(255,250,240,.35)',cam(.1),st,251,9);
  k.ridge(far,'#5d5a6a',cam(.15));k.ridge(x=>far(x)+.05-.01*Math.sin(x*7),'#7a6a58',cam(.22));
  /* villaggio di case rotonde */
  for(const[x,s]of[[.66,.07],[.73,.09],[.81,.075],[.88,.065]])casa(k,W*x+cam(.3),H*.64,H*s,'#8a6c4c','#a88a58');
  g.fillStyle='rgba(200,180,150,.4)';for(let i=0;i<2;i++){const x=W*(.71+i*.1)+cam(.3);g.beginPath();g.ellipse(x,H*.6-((st*.8+i*3)%6)*H*.02,H*.012,H*.008,0,0,k.TAU);g.fill()}
  k.ridge(x=>.66-.006*Math.sin(x*5),'#a8875a',cam(.35));
  grano(k,t,0+cam(.4),W+cam(.4),H*.66,H*.74,320,'#b8924e','#d8b46a',252);
  /* chi macina, davanti alle case */
  const gr=Math.sin(st*2.4);k.umano(W*.78+cam(.4),H*.7,H*.12,t,{dir:-1,seduto:1,china:.45+.1*gr,a1:[1.5+.3*gr,.2],a2:[1.4+.3*gr,.3],veste:.9,capelli:.9,col:'#2c1d14',rim:'rgba(255,235,190,.85)'});
  g.fillStyle='#5b5045';g.beginPath();g.ellipse(W*.745+cam(.4),H*.698,H*.03,H*.008,0,0,k.TAU);g.fill();
  grano(k,t,0+cam(.55),W+cam(.55),H*.72,H*.84,300,'#a07a3c','#e0bb6c',253);
  /* mietitori nel campo */
  for(const[i,x,d]of[[0,.4,1],[1,.53,1],[2,.68,-1]]){const cut=Math.max(0,Math.sin(st*2+i*2));k.umano(W*x+cam(.6),H*.82,H*.2,t,{dir:d,china:.42+.06*cut,a1:[.25,.5],a2:[.15+.55*cut,.35],veste:.7,capelli:i===1?.9:.3,col:'#2a1b12',rim:'rgba(255,235,190,.9)'})}
  /* covoni */
  g.fillStyle='#c79e55';for(const x of[.36,.7]){const cx=W*x+cam(.6);g.beginPath();g.moveTo(cx-H*.025,H*.83);g.lineTo(cx,H*.76);g.lineTo(cx+H*.025,H*.83);g.fill()}
  grano(k,t,0+cam(.75),W+cam(.75),H*.82,H*.92,240,'#8a6430','#e8c470',254);
  for(let i=0;i<3;i++){const fx=((st*.02+i*.37)%1.2-.1)*W,fy=H*(.18+.04*i)+Math.sin(st+i)*H*.01;k.flyer(fx,fy,H*.012,t*3+i,'#3b3448',6)}
  g.save();g.globalAlpha=.35;k.motes(t,st,50,'255,240,200',255,.4,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.1,t,'#3a2a16',40,3);k.grass(W*.75,W,H*1.0,H*.09,t,'#3a2a16',35,5)}
}})();
window.PORTALE.prec='24_elmo_thor';window.PORTALE.succ='26_ragno';
