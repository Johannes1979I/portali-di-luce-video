/* Portale 48 · Sh2-171 → 879 a.C.: Assurnasirpal II inaugura il palazzo di Nimrud */
window.PORTALE={
n:'48',nome:'Sh2-171',costellazione:'Costellazione di Cefeo',distanza:'≈ 2.900 anni luce (stima incerta)',scatto:'11 novembre 2024',scattoAnno:2024,
clip:{file:'../asset/48/scena.mp4',audio:'../asset/48/ambiente.m4a',x:.5},
asset:'../asset/48/',fuoco:[.495,.489],zoom:2,
sottotitolo:'Da una nube di Cefeo alla capitale degli Assiri, dove un re apre il suo palazzo con una festa enorme.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta Sh2-171: una grande nube di gas intorno a un giovane ammasso di stelle, Berkeley 59.'],
anniFa:2900,arrivo:'Assiria: la luce di Sh2-171 parte',etichettaArrivo:'La luce di Sh2-171 parte',
dove:{tipo:'mappa',box:[38,32.4,47.2,38.6],punto:[43.33,36.1],etichetta:'qui: Nimrud (Iraq)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Tigri',44.3,35,'#bfe3ff'],['Eufrate',40.2,35.2,'#bfe3ff'],['Assiria',42.6,37,'#3b2a1a']]},
capScena:'Il palazzo di Nimrud',epoca:'879 a.C. · Nimrud',
didascalie:['In Assiria il re Assurnasirpal II fa di Nimrud la sua capitale. Le porte del palazzo sono custodite da tori alati con la testa d’uomo.','Per l’inaugurazione, nell’879 a.C., offre un banchetto di dieci giorni. Secondo la sua stele, gli invitati furono 69.574.','Gli Assiri sono guerrieri temuti, ma i loro scribi sono anche attenti osservatori del cielo: annotano eclissi, comete e il moto dei pianeti.'],
frase:['«Settantamila invitati?»','«Lo dice il re. Sulle pietre, i re contavano sempre un po’ in grande.»'],pagina:'378',capitolo:'Portale 48',
personaggi:{x:.15,u:.45,forma:.72,rimTop:'rgba(255,190,130,.95)',rimLow:'rgba(255,205,150,.9)'},
suono:{vento:.04,rombo:0,rumoreScena:['bandpass',1200,1000,1.2,.03,3,3]},
scienza:['Assurnasirpal II regnò sull’Assiria dall’883 all’859 a.C. e spostò la capitale a Kalkhu, l’attuale Nimrud, sul fiume Tigri.','La «stele del banchetto», trovata nel 1951, racconta la festa per l’inaugurazione del palazzo (879 a.C.): 69.574 invitati per dieci giorni.','Le porte erano custodite dai lamassu, tori alati con la testa umana: hanno cinque zampe, per sembrare fermi visti di fronte e in cammino visti di lato.'],
verifiche:['Regola delle distanze incerte: si usa il valore, dentro le stime pubblicate, che porta all’evento; nel video è indicato come «stima incerta». La forbice va ricontrollata sulle fonti prima della stampa.','Sh2-171 è indicata a circa 2.900 anni luce: la luce parte intorno all’875 a.C., quattro anni dopo il banchetto.','Il numero degli invitati è quello scritto dal re: è probabile che sia gonfiato.','Nel 2015 parte di Nimrud è stata distrutta durante la guerra; molti rilievi si erano salvati perché erano già nei musei.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
function lamassu(k,x,y,s,dir,col,rim){const{g}=k;g.save();g.translate(x,y);g.scale(dir,1);
  g.fillStyle=col;g.fillRect(-s*.62,-s*1.02,s*1.24,s*1.02);/* blocco di pietra */
  g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.moveTo(-s*.5,-s*.08);g.lineTo(-s*.5,-s*.45);g.quadraticCurveTo(-s*.2,-s*.58,s*.28,-s*.52);g.lineTo(s*.32,-s*.08);g.lineTo(s*.22,-s*.08);g.lineTo(s*.2,-s*.38);g.lineTo(-s*.32,-s*.4);g.lineTo(-s*.34,-s*.08);g.closePath();g.fill();
  /* le ali, a piume lunghe */
  g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=Math.max(1,s*.012);for(let i=0;i<9;i++){g.beginPath();g.moveTo(-s*.3+i*s*.06,-s*.55);g.quadraticCurveTo(-s*.35+i*s*.05,-s*.75,-s*.5+i*s*.03,-s*.94);g.stroke()}
  /* la testa con la barba e la tiara */
  g.fillStyle='rgba(0,0,0,.28)';g.fillRect(s*.3,-s*.9,s*.18,s*.12);g.beginPath();g.moveTo(s*.3,-s*.78);g.lineTo(s*.48,-s*.78);g.lineTo(s*.45,-s*.52);g.lineTo(s*.33,-s*.52);g.fill();for(let i=0;i<4;i++){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(s*.33,-s*.76+i*s*.06,s*.12,s*.02)}
  /* le cinque zampe */
  g.fillStyle='rgba(0,0,0,.32)';for(const lx of[-.46,-.36,.12,.22,.3])g.fillRect(s*lx,-s*.36,s*.06,s*.34);
  g.strokeStyle=rim;g.lineWidth=Math.max(1,s*.01);g.beginPath();g.moveTo(-s*.62,-s*1.02);g.lineTo(s*.62,-s*1.02);g.moveTo(s*.62*1,-s*1.02);g.lineTo(s*.62,0);g.stroke();g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#03061a'],[.6,'#0e1638'],[1,'#2a2648']],.6);k.stars(t,320,.58,cam(.05),480,1);k.milkyWay(cam(.05),481,.07);
  const mx=W*.82+cam(.08),my=H*.18;g.save();g.globalCompositeOperation='lighter';k.glow(mx,my,H*.08,'230,230,255',.25);g.restore();g.fillStyle='#f2eedc';g.beginPath();g.arc(mx,my,H*.022,0,k.TAU);g.fill();g.fillStyle='#0e1638';g.beginPath();g.arc(mx+H*.01,my-H*.004,H*.019,0,k.TAU);g.fill();
  /* la cittadella sul Tigri */
  g.fillStyle='#1c1820';g.fillRect(0,H*.48,W,H*.2);for(let i=0;i<40;i++){g.fillRect(i*W/40,H*.46,W/80,H*.02)}
  g.fillStyle='#221c22';g.beginPath();g.moveTo(W*.7,H*.48);g.lineTo(W*.74,H*.34);g.lineTo(W*.82,H*.34);g.lineTo(W*.86,H*.48);g.fill();
  k.water(.68,.74,'#1a2244','#0a0e22',st,'255,190,130',14,.2);
  /* la porta con i due tori alati e le torce */
  const GX=W*.56+cam(.3),GY=H*.84,s=H*.36,f=.85+.15*Math.sin(t*9);g.fillStyle='#2a2028';g.fillRect(GX-s*1.3,GY-s*1.5,s*2.6,s*1.5);g.fillStyle='#0c0a10';g.beginPath();g.moveTo(GX-s*.32,GY);g.lineTo(GX-s*.32,GY-s*.95);g.arc(GX,GY-s*.95,s*.32,Math.PI,0);g.lineTo(GX+s*.32,GY);g.fill();
  g.save();g.globalCompositeOperation='lighter';k.glow(GX,GY-s*.6,s*.6,'255,170,90',.3);g.restore();
  lamassu(k,GX-s*.98,GY,s*.8,-1,'#3a302e','rgba(255,190,120,.6)');lamassu(k,GX+s*.98,GY,s*.8,1,'#3a302e','rgba(255,190,120,.6)');
  for(const o of[-1,1]){const tx=GX+o*s*.42,ty=GY-s*.85;g.save();g.globalCompositeOperation='lighter';k.glow(tx,ty,s*.3*f,'255,150,60',.5);g.fillStyle='rgba(255,210,120,.9)';g.beginPath();g.ellipse(tx,ty,s*.02,s*.05*f,0,0,k.TAU);g.fill();g.restore()}
  /* la folla della festa che entra */
  for(let i=0;i<10;i++){const u=((st*.04+i*.1)%1),x=W*(.98-.42*u)+cam(.5),y=H*(.92+.01*(i%2));const r=k.umano(x,y,H*.16,t,{dir:-1,passo:st*3+i,cammina:.7,a1:[.3,.2],a2:[i%3==0?2.8:.4,.2],veste:.95,capelli:.7,col:'#16121a',rim:'rgba(255,180,110,.8)'});
    if(i%3==0){g.fillStyle='#5a4228';g.beginPath();g.ellipse(r.testa[0],r.testa[1]-H*.022,H*.02,H*.01,0,0,k.TAU);g.fill()}}
  /* uno scriba sul tetto che guarda la Luna */
  const ox=W*.78+cam(.35),oy=H*.34;k.umano(ox,oy,H*.08,t,{dir:1,a1:[.2,.2],a2:[2.6,.2],veste:.95,col:'#0e0c12',rim:'rgba(220,225,255,.8)'});
  g.fillStyle='#08070c';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;g.globalCompositeOperation='lighter';k.motes(t,st,40,'255,180,110',482,1,.8);g.restore()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='47_sh2_140';window.PORTALE.succ='49_bozzolo';
