/* Portale 40 · NGC 7662 Palla di Neve Blu → Neolitico (≈ 3.800 a.C.): le palafitte dei laghi prealpini (Isolino Virginia, lago di Varese) */
window.PORTALE={
n:'40',nome:'NGC 7662 Palla di Neve Blu',costellazione:'Costellazione di Andromeda',distanza:'≈ 5.800 anni luce',scatto:'11 agosto 2024',scattoAnno:2024,
clip:{file:'../asset/40/scena.mp4',audio:'../asset/40/ambiente.m4a',x:[.45,.75]},
asset:'../asset/40/',fuoco:[.49,.504],zoom:2.6,
sottotitolo:'Da una stella che muore come morirà il Sole a un lago ai piedi delle Alpi, dove le case stanno sull’acqua.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Palla di Neve Blu: una stella come il Sole, alla fine della vita, ha soffiato via i suoi strati. Fra miliardi di anni anche il Sole farà così.'],
anniFa:5800,arrivo:'Neolitico: la luce della Palla di Neve Blu parte',etichettaArrivo:'La luce della Palla di Neve Blu parte',
dove:{tipo:'mappa',box:[6.8,44.6,11.4,46.9],punto:[8.73,45.81],etichetta:'qui: lago di Varese, Isolino Virginia',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Alpi',8.1,46.55,'#3b2a1a'],['Milano',9.25,45.4,'#3b2a1a'],['Po',9.6,45.05,'#bfe3ff']]},
capScena:'Le palafitte',epoca:'circa 3.800 a.C. · lago di Varese',
didascalie:['Sui laghi ai piedi delle Alpi la gente costruisce villaggi sull’acqua o sulle rive paludose, su pali piantati nel fango: le palafitte.','Si pesca, si coltivano grano e lino, si tesse. Nel fango, sott’acqua, legno, semi e perfino reti si sono conservati per migliaia di anni.','Contando gli anelli del legno dei pali, gli archeologi scoprono in che anno fu tagliato ogni albero: a volte, perfino la stagione.'],
frase:['«Case sull’acqua… ed i pali sono ancora lì?»','«Sotto il fango, sì. Il fango è un ottimo custode.»'],pagina:'335',capitolo:'Portale 40',
personaggi:{x:.16,u:.46,forma:.7,rimTop:'rgba(255,215,170,.9)',rimLow:'rgba(255,225,180,.85)'},
suono:{scena:[69.3,103.8,138.6,174.6,207.7],vento:.04,rombo:0,rumoreScena:['lowpass',900,700,.5,.04,3,3]},
scienza:['Le palafitte dell’arco alpino sono patrimonio dell’UNESCO dal 2011: 111 siti in sei paesi, tra il 5.000 e il 500 a.C. In Italia sono 19, tra cui l’Isolino Virginia sul lago di Varese.','L’Isolino Virginia fu abitato a più riprese a partire dal Neolitico (dal V millennio a.C.).','La dendrocronologia, cioè lo studio degli anelli degli alberi, permette di datare i pali delle palafitte all’anno, e a volte alla stagione in cui furono tagliati.'],
verifiche:['NGC 7662 è a circa 5.800 anni luce: la luce parte intorno al 3.775 a.C.','Il piano editoriale non indica un evento per questo portale: le palafitte del lago di Varese sono una proposta, coerente con il filo italiano del libro.','Molte «palafitte» erano su rive paludose più che in acqua aperta: la scena le mostra sull’acqua bassa.'],
daDecidere:['La scena: le palafitte sono una proposta (il piano non dava un evento).','La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const lerp=(a,b,u)=>a+(b-a)*u;
function capanna(k,x,y,w,h,col,roof,lit){const{g}=k;g.fillStyle=col;g.fillRect(x-w/2,y-h*.55,w,h*.55);g.fillStyle=roof;g.beginPath();g.moveTo(x-w*.62,y-h*.5);g.lineTo(x,y-h*1.1);g.lineTo(x+w*.62,y-h*.5);g.fill();g.strokeStyle='rgba(60,45,25,.5)';g.lineWidth=1;for(let i=1;i<6;i++){g.beginPath();g.moveTo(x-w*.62+i*w*.2,y-h*.5);g.lineTo(x,y-h*1.1);g.stroke()}
  if(lit){g.fillStyle=lit;g.fillRect(x-w*.08,y-h*.4,w*.16,h*.4)}}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const day=k.sm(0,14,st);
  k.sky([[0,'#3a4a78'],[.5,'#9a9ab4'],[.82,'#eab89a'],[1,'#f6d2aa']],.6);g.save();g.globalAlpha=day;k.sky([[0,'#7aa0cc'],[.5,'#bcc8d6'],[.85,'#e8dcc8'],[1,'#f0e4cc']],.6);g.restore();
  const sx=W*.72+cam(.1),sy=H*(.6-.14*k.ease(k.sm(0,18,st)));k.sun(sx,sy,H*.035,'255,240,210','255,190,130',.9);
  /* le Alpi lontane, innevate */
  k.ridge(x=>.42-.09*Math.max(0,Math.sin(x*7.2+.4))-.05*Math.max(0,Math.sin(x*13+1))-.02*Math.sin(x*29),'rgba(150,160,190,.9)',cam(.08),4);
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.25;k.ridge(x=>.42-.09*Math.max(0,Math.sin(x*7.2+.4))-.05*Math.max(0,Math.sin(x*13+1))-.02*Math.sin(x*29)+.002,'rgba(255,240,230,.6)',cam(.08),4);g.restore();
  k.ridge(x=>.56-.04*Math.sin(x*3+1)-.01*Math.sin(x*9),'#4a5a52',cam(.15));
  for(let i=0;i<22;i++)k.conifer(W*(i*.05)+cam(.2),H*(.58+.005*Math.sin(i)),H*(.06+.03*((i*7)%3)/2),i*.3,t,'rgba(40,58,48,.9)');
  k.water(.58,.86,'#c8c8c8','#4a5a6a',st,'255,230,190',30,.3);
  /* la nebbia del mattino sul lago */
  g.save();g.globalAlpha=.55*(1-day*.6);k.cloudBand(.6,.04,'rgba(235,235,240,.9)',cam(.2),st,401,18);g.restore();
  /* le palafitte: piattaforma su pali */
  const PX=W*.6+cam(.35),PY=H*.7;g.strokeStyle='#3a2c1c';g.lineWidth=Math.max(2,H*.006);for(let i=0;i<22;i++){const x=PX-H*.45+i*H*.043;g.beginPath();g.moveTo(x,PY-H*.005);g.lineTo(x+(i%3-1)*2,PY+H*.06);g.stroke()}
  g.fillStyle='#5a4428';g.fillRect(PX-H*.47,PY-H*.015,H*.94,H*.02);
  for(const[dx,w,h]of[[-.3,.16,.15],[-.08,.2,.18],[.17,.15,.14],[.36,.12,.12]])capanna(k,PX+dx*H,PY-H*.012,H*w,H*h,'#8a6a44','#a8884e',`rgba(255,180,100,${.4*(1-day)})`);
  for(let i=0;i<3;i++){g.save();g.globalAlpha=.25;k.plume(PX+H*(-.3+i*.22),PY-H*.17,st+i*3,10,.04,.12,.22,402+i);g.restore()}
  /* riflessi dei pali */
  g.strokeStyle='rgba(40,30,20,.25)';g.lineWidth=2;for(let i=0;i<22;i+=2){const x=PX-H*.45+i*H*.043;g.beginPath();g.moveTo(x,PY+H*.06);for(let j=0;j<6;j++)g.lineTo(x+Math.sin(t*2+j+i)*2,PY+H*(.06+j*.012));g.stroke()}
  /* chi è sulla piattaforma */
  k.umano(PX-H*.18,PY-H*.012,H*.1,t,{dir:1,a1:[.2,.2],a2:[1.2,.6],veste:.9,capelli:.9,col:'#2a1e16',rim:'rgba(255,225,180,.8)'});
  k.umano(PX+H*.3,PY-H*.012,H*.1,t,{dir:-1,seduto:1,china:.3,a1:[1.1,.5],a2:[1.3+.2*Math.sin(t*2),.4],veste:.6,col:'#2a1e16',rim:'rgba(255,225,180,.8)'});
  /* la piroga con il pescatore che getta la rete */
  const cx=W*(.36+st*.004)+cam(.5),cy=H*.8,thr=k.sm(8,9.5,st),b=Math.sin(t*1.3)*H*.003;g.fillStyle='#3a2a1a';g.beginPath();g.moveTo(cx-H*.16,cy-H*.01+b);g.quadraticCurveTo(cx,cy+H*.025+b,cx+H*.16,cy-H*.012+b);g.lineTo(cx+H*.14,cy+b);g.quadraticCurveTo(cx,cy+H*.03+b,cx-H*.14,cy+b);g.fill();
  const r=k.umano(cx+H*.03,cy+b,H*.16,t,{dir:1,china:.1-.2*thr,a1:[lerp(.8,2.6,thr),.3],a2:[lerp(.6,2.3,thr),.2],veste:.6,col:'#2a1e16',rim:'rgba(255,225,180,.85)'});
  if(thr>0){g.strokeStyle=`rgba(80,70,50,${.6*thr})`;g.lineWidth=1;const nx=r.mano1[0]+H*.12*thr,ny=cy-H*.02;for(let i=0;i<6;i++){g.beginPath();g.moveTo(r.mano1[0],r.mano1[1]);g.quadraticCurveTo(nx,ny-H*.1*thr,nx+H*(i-2.5)*.02*thr,cy+H*.01);g.stroke()}}
  g.save();g.globalAlpha=.6;for(let i=0;i<3;i++)k.flyer(W*(.2+i*.07+st*.01)+cam(.2),H*(.3+.02*i),H*.02,t+i,'#2a2a34',4);g.restore();
  /* la riva con le canne */
  g.fillStyle='#2e3220';g.beginPath();g.moveTo(0,H*.9);g.bezierCurveTo(W*.3,H*.88,W*.6,H*.91,W,H*.9);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,40,'255,245,225',403,.4,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.35,H*1.0,H*.14,t,'#12140c',50,3);k.grass(W*.75,W,H*1.0,H*.12,t,'#12140c',40,5)}
}})();
window.PORTALE.prec='39_testa_pesce';window.PORTALE.succ='41_omega';
