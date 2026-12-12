/* Portale 51 · M57 Nebulosa Anello → circa 545 a.C.: i Focei verso Velia; poi Pitagora a Crotone.
   Video «spettacolare» dei personaggi guida (STILE.md § 8 bis): il monocordo e la musica delle sfere, con note vere. */
window.PORTALE={
n:'51',nome:'M57 Nebulosa Anello',costellazione:'Costellazione della Lira',distanza:'≈ 2.560 anni luce (stima incerta)',scatto:'8 agosto 2026',scattoAnno:2026,
clip:{file:'../asset/51/scena.mp4',audio:'../asset/51/ambiente.m4a',x:[.45,.5]},
asset:'../asset/51/',fuoco:[.495,.496],zoom:2.4,
sottotitolo:'Dalla nebulosa Anello, nella Lira, alla costa del Cilento, dove arrivano navi greche. E poco più a sud, Pitagora fa suonare il cielo.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta l’Anello: il guscio di gas soffiato via da una stella alla fine della sua vita. Sta nella Lira, la costellazione di uno strumento musicale.'],
anniFa:2560,arrivo:'Velia: la luce dell’Anello parte',etichettaArrivo:'La luce dell’Anello parte',
dove:{tipo:'mappa',box:[13.6,38.3,18.4,41.4],punto:[15.15,40.16],etichetta:'qui: Velia (Cilento)',titolo:'Dove siamo',nota:'Sono le coste di oggi. Più a sud c’è Crotone, la città di Pitagora.',nomi:[['Tirreno',14.2,39.2,'#bfe3ff'],['Crotone',17.12,39.08,'#3b2a1a'],['Ionio',17.6,38.6,'#bfe3ff']]},
capScena:'Le navi dei Focei',epoca:'circa 545 a.C. · Cilento',
didascalie:['I Persiani conquistano la Ionia. Gli abitanti di Focea caricano tutto sulle navi e partono verso occidente.','Dopo anni di viaggio approdano sulla costa del Cilento e fondano una città: Elea, che i Romani chiameranno Velia.','A Elea nascerà Parmenide, uno dei più grandi filosofi greci. E pochi anni dopo, più a sud, a Crotone, arriva Pitagora.'],
incontro:{clip:[{file:'../asset/51/scena2.mp4',audio:'../asset/51/ambiente2.m4a',x:[.6,.65]},{file:'../asset/51/scena3.mp4',audio:'../asset/51/ambiente3.m4a',x:.5,da:16.8}],durata:38,momento:17,capitolo:'La musica delle sfere',epoca:'circa 530 a.C. · Pitagora a Crotone',rintocchi:[],
  note:[[2,196],[4.2,392],[6.4,294],[8.6,261.6],[10.8,196,.06],[11.7,220.5,.06],[12.6,248,.06],[13.5,261.6,.06],[14.4,294,.06],[15.3,330.8,.06],[16.2,372.1,.06],[27,98,.05,6],[27.05,196,.05,6],[27.1,294,.05,6],[27.15,392,.05,6]],
  didascalie:[[.6,5.4,'Qualche anno dopo, a Crotone. Pitagora tende una corda su una cassa di legno: è il monocordo.'],[5.6,10.3,'Metà corda: l’ottava. Due terzi: la quinta. Tre quarti: la quarta. Le note belle nascono da numeri semplici.'],[10.5,16.4,'Allora, pensa, anche i pianeti che girano nel cielo devono suonare. È la «musica delle sfere».'],[27.8,31.8,'Per Pitagora e i suoi allievi il mondo è ordine e numero. Lo chiamano «cosmo»: ordine, e bellezza.']],
  battute:[[17.6,20.4,'personaggio','La senti? Tutto il cielo suona.'],[20.7,23,'ragazzo','Io sento solo il vento.'],[23.3,26.6,'personaggio','Perché ascolti con le orecchie. Prova con i numeri.']],
  citazione:{t0:32.1,t1:37.6,testo:'Pensarono che gli elementi dei numeri fossero gli elementi di tutte le cose, e che il cielo intero fosse armonia e numero.',fonte:'Aristotele, Metafisica, I, 5, sui Pitagorici (traduzione libera)'}},
frase:['«Il cielo suona davvero?»','«Non con le orecchie. Ma prova a contare le stelle che tornano: è una musica lenta.»'],pagina:'388',capitolo:'Portale 51',
personaggi:{x:.15,u:.45,forma:.74,nascosti:true,rimTop:'rgba(255,215,170,.95)',rimLow:'rgba(255,225,180,.9)'},
suono:{vento:.05,rombo:0,rumoreScena:['bandpass',3600,3200,4,.014,3,3]},
scienza:['La Nebulosa Anello (M57) è una nebulosa planetaria: il gas che una stella come il Sole ha soffiato via alla fine della sua vita. Sta nella costellazione della Lira.','Il monocordo è una corda tesa su una cassa: spostando un ponticello si sente che l’ottava, la quinta e la quarta corrispondono ai rapporti 2:1, 3:2 e 4:3.','La «musica delle sfere» è un’idea dei Pitagorici: i pianeti, girando, producono suoni in rapporti armonici. Quasi due millenni dopo, Keplero la riprenderà nell’Armonia del mondo (1619).','In questo video le note del monocordo e delle sfere sono intonate con i rapporti pitagorici.'],
verifiche:['Regola delle distanze incerte: si usa il valore, dentro le stime pubblicate (circa 2.000–2.600 anni luce), che porta all’evento; nel video è indicato come «stima incerta».','Con 2.560 anni luce la luce parte intorno al 535 a.C.: Elea è stata fondata dai Focei da pochi anni (circa 540 a.C.) e Pitagora arriva a Crotone (circa 530 a.C.).','L’esperimento del monocordo è attribuito a Pitagora dalla tradizione antica: è una leggenda istruttiva, non un fatto documentato.','La citazione è di Aristotele (Metafisica, 985b–986a), che parla dei Pitagorici: Pitagora non ha lasciato scritti. Il ritratto è libero.'],
daDecidere:['Il dialogo e la battuta finale sono proposte: vanno presi dal testo del libro.','Lux qui prende l’aspetto di una ragazza greca di Velia (dallo storyboard): è disegnata come figura di luce, senza volto.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const lerp=(a,b,u)=>a+(b-a)*u;
function nave(k,x,y,s,t,col,sail){const{g}=k;const b=Math.sin(t*1.3+x)*s*.02;g.fillStyle=col;g.beginPath();g.moveTo(x-s*.55,y-s*.05+b);g.quadraticCurveTo(x,y+s*.1+b,x+s*.5,y-s*.04+b);g.lineTo(x+s*.62,y-s*.16+b);g.lineTo(x+s*.5,y-s*.1+b);g.quadraticCurveTo(x,y-s*.02+b,x-s*.5,y-s*.12+b);g.lineTo(x-s*.62,y-s*.22+b);g.fill();
  g.fillStyle='#e8e0d0';g.beginPath();g.arc(x+s*.44,y-s*.08+b,s*.018,0,k.TAU);g.fill();/* l'occhio dipinto a prua */
  g.strokeStyle=col;g.lineWidth=Math.max(1.5,s*.012);g.beginPath();g.moveTo(x,y-s*.05+b);g.lineTo(x,y-s*.62+b);g.stroke();
  g.fillStyle=sail;g.fillRect(x-s*.26,y-s*.6+b,s*.52,s*.38);g.strokeStyle='rgba(0,0,0,.15)';for(let i=1;i<4;i++){g.beginPath();g.moveTo(x-s*.26,y-s*.6+b+i*s*.095);g.lineTo(x+s*.26,y-s*.6+b+i*s*.095);g.stroke()}
  g.strokeStyle=col;g.lineWidth=1;for(let i=0;i<9;i++){const ox=x-s*.4+i*s*.09,ph=Math.sin(t*2+i*.3);g.beginPath();g.moveTo(ox,y-s*.06+b);g.lineTo(ox-s*.06+ph*s*.02,y+s*.08+b);g.stroke()}}
/* Lux prende l'aspetto di una ragazza greca di Velia: chitone, capelli lunghi raccolti da un nastro, fatta di luce */
function ragazza(k,ox,u,t,a,lum){const{g,H}=k;const x=ox+u*.44,y=H*1.03,s=u*.9;if(a<=0)return;g.save();g.globalAlpha*=a;
  g.save();g.globalCompositeOperation='lighter';k.glow(x,y-s*.55,s*.55,'255,220,160',.22+.15*lum);g.restore();
  const r=k.umano(x,y,s,t,{dir:-1,china:.05,a1:[.15,.2],a2:[.35+.08*Math.sin(t*.7),.3],veste:1,capelli:1,col:`rgba(255,${226+10*lum|0},${188+20*lum|0},.6)`,rim:'rgba(255,250,236,.95)'});
  const[hx,hy]=r.testa;g.strokeStyle='rgba(255,200,120,.9)';g.lineWidth=Math.max(1.5,s*.012);g.beginPath();g.arc(hx,hy,s*.06,Math.PI*1.05,Math.PI*1.95);g.stroke();
  g.restore();k.lux(x,y-s*.58,u*.6,t,.2*a)}
function pitagora(k,x,y,s,t,look,rim,pluck){const{g}=k;const ch=look<1?lerp(.38,-.32,look):lerp(-.32,.05,look-1);
  const r=k.umano(x,y,s,t,{dir:-1,china:ch,a1:[.85+.12*pluck,.35],a2:[.7,.5],veste:1,capelli:.6,col:'#7c766c',rim});
  const[hx,hy]=r.testa;g.fillStyle='#9a948a';g.beginPath();g.ellipse(hx-s*.028,hy+s*.06,s*.036,s*.034,0,0,k.TAU);g.fill();
  g.strokeStyle='rgba(120,90,50,.55)';g.lineWidth=Math.max(1.5,s*.012);g.beginPath();g.moveTo(hx+s*.05,hy-s*.02);g.quadraticCurveTo(hx,hy-s*.07,hx-s*.06,hy-s*.02);g.stroke();/* la corona di alloro */
  return r}
return{
/* la scena: le navi dei Focei approdano sotto il promontorio dove sorgerà Elea */
disegna(k,t,st,cam){const{g,W,H}=k;const d=k.sm(0,16,st);
  k.sky([[0,'#1c2a5a'],[.5,'#8a7aa0'],[.82,'#f0a880'],[1,'#ffd09a']],.6);g.save();g.globalAlpha=d;k.sky([[0,'#4e78b8'],[.55,'#a8bcd6'],[.85,'#f2dcc0'],[1,'#f8e4c4']],.6);g.restore();
  g.save();g.globalAlpha=1-k.sm(0,6,st);k.stars(t,200,.45,cam(.05),510,1);g.restore();
  k.sun(W*.78+cam(.08),H*(.58-.14*k.ease(k.sm(0,18,st))),H*.035,'255,240,210','255,180,120',.9);
  /* il promontorio di Elea e le colline del Cilento */
  k.ridge(x=>.5-.06*Math.sin(x*2.2+1.2)-.02*Math.sin(x*7),'#6a7488',cam(.06));
  g.fillStyle='#4a5440';g.beginPath();g.moveTo(-W*.05,H*.62);g.quadraticCurveTo(W*.12,H*.4,W*.3,H*.42);g.quadraticCurveTo(W*.42,H*.44,W*.48,H*.62);g.fill();
  /* le prime mura in costruzione sull'altura */
  const wall=k.ease(k.sm(4,18,st));g.fillStyle='#b8a888';for(let i=0;i<Math.floor(10*wall);i++){g.fillRect(W*(.12+i*.025)+cam(.2),H*(.43-.004*Math.sin(i)),W*.022,H*.018)}
  k.water(.6,.82,'#7aa0c0','#1a4a6a',st,'255,235,200',30,.45);
  for(let i=0;i<4;i++){const q=k.ease(k.sm(i*1.5,10+i*1.5,st)),x=W*(1.15-.45*q-.12*i)+cam(.3),y=H*(.7+.025*i);nave(k,x,y,H*(.26-.03*i),t+i,'#2a2018',i%2?'#d8c8a8':'#c8a080')}
  /* la spiaggia: i coloni scaricano le anfore */
  g.fillStyle='#c8b28a';g.beginPath();g.moveTo(0,H*.84);g.quadraticCurveTo(W*.4,H*.8,W*.6,H*.86);g.lineTo(W*.6,H);g.lineTo(0,H);g.fill();
  for(let i=0;i<4;i++){const x=W*(.32+i*.06)+cam(.5),car=i%2==0,r=k.umano(x,H*.92+H*.01*(i%2),H*.18,t,{dir:i%2?1:-1,passo:st*2.2+i,cammina:.5,a1:[car?2.7:.3,.2],a2:[car?2.8:.5,.2],veste:.9,capelli:.8,col:'#2a201c',rim:'rgba(255,220,170,.85)'});
    if(car){g.fillStyle='#a8603a';g.beginPath();g.ellipse(r.mano1[0],r.mano1[1]-H*.02,H*.012,H*.028,.3,0,k.TAU);g.fill()}}
  for(let i=0;i<5;i++){g.fillStyle='#a8603a';g.beginPath();g.ellipse(W*(.5+i*.018)+cam(.5),H*.93,H*.01,H*.024,0,0,k.TAU);g.fill()}
  g.fillStyle='#2a2414';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  /* il ragazzo; Lux nasce come luce e diventa una ragazza di Velia */
  const ox=W*.15+cam(1),u=H*.45,mf=k.ease(k.sm(2,6,st));k.orion(ox,H*1.03,u,t,{rimTop:'rgba(255,215,170,.95)',rimLow:'rgba(255,225,180,.9)'});
  if(mf<1)k.lux(ox+u*.33,H*1.03-u*.74,u,t,.74*(1-mf));ragazza(k,ox,u,t,mf,0);
  g.save();g.globalAlpha=.3;k.motes(t,st,40,'255,240,215',511,.4,.8);g.restore()},
primoPiano(k,t,st,cam){},
/* l'atto in più: Crotone, il monocordo e la musica delle sfere */
incontro(k,t,it,cam){const{g,W,H}=k;const M=17,slow=it<M?t:it<M+8?t-(it-M)*.7:t-5.6;
  const Z=1+.05*k.ease(k.cl(it/30,0,1));g.save();g.translate(W*.55,H*.6);g.scale(Z,Z);g.translate(-W*.55,-H*.6);
  k.sky([[0,'#02051a'],[.55,'#0c1840'],[1,'#2a2a58']],.66);k.stars(slow,340,.62,cam(.04),512,1);k.milkyWay(cam(.04),513,.08);
  /* le sfere: sette cerchi, sette pianeti, sette note */
  const CX=W*.6+cam(.05),CY=H*.86,NM=['Luna','Mercurio','Venere','Sole','Marte','Giove','Saturno'],PC=['230,230,240','200,190,170','255,245,210','255,220,140','255,140,100','250,220,180','230,210,160'];
  const sph=k.sm(10,11,it);if(sph>0){for(let i=0;i<7;i++){const R=H*(.24+.075*i),on=k.sm(10.8+i*.9,11.1+i*.9,it),hit=Math.max(0,1-Math.abs(it-(10.8+i*.9))*1.6);
    g.strokeStyle=`rgba(200,215,255,${(.08+.2*on+.5*hit)*sph})`;g.lineWidth=1+2*hit;g.beginPath();g.arc(CX,CY,R,Math.PI*1.05,Math.PI*1.95);g.stroke();
    const a=Math.PI*(1.24+.08*i)+Math.sin(it*.12+i)*.04,px=CX+Math.cos(a)*R,py=CY+Math.sin(a)*R;
    if(on>0){g.save();g.globalCompositeOperation='lighter';k.glow(px,py,H*(.02+.04*hit),PC[i],.6*on*sph);g.restore();g.fillStyle=`rgba(${PC[i]},${on*sph})`;g.beginPath();g.arc(px,py,H*.009,0,k.TAU);g.fill();
      k.text(NM[i],px,py-H*.025,`600 ${H*.022}px Manrope,system-ui,sans-serif`,'rgba(230,235,255,.85)',on*sph*(1-k.sm(26,28,it)),'center')}}
    const ch=k.sm(26.8,27.3,it)*(1-k.sm(29,33,it));if(ch>0){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<7;i++){g.strokeStyle=`rgba(255,230,170,${.35*ch})`;g.lineWidth=2;g.beginPath();g.arc(CX,CY,H*(.24+.075*i),Math.PI*1.05,Math.PI*1.95);g.stroke()}g.restore()}}
  /* la terrazza sul promontorio: una colonna dorica, il mare sotto */
  k.water(.7,.78,'#0c1636','#060a1c',slow,'200,215,255',14,.25);
  g.fillStyle='#1c1a22';g.fillRect(0,H*.78,W,H*.22);
  const KX=W*.86+cam(.3);g.fillStyle='#2a2630';g.fillRect(KX-H*.05,H*.18,H*.1,H*.6);g.fillRect(KX-H*.07,H*.16,H*.14,H*.03);g.strokeStyle='rgba(0,0,0,.25)';for(let i=1;i<5;i++){g.beginPath();g.moveTo(KX-H*.05+i*H*.02,H*.19);g.lineTo(KX-H*.05+i*H*.02,H*.78);g.stroke()}
  g.strokeStyle='rgba(200,210,255,.35)';g.lineWidth=1;g.beginPath();g.moveTo(KX-H*.05,H*.19);g.lineTo(KX-H*.05,H*.78);g.stroke();
  /* la lucerna */
  const LX=W*.42+cam(.5),LY=H*.8,f=.9+.1*Math.sin(t*9);g.save();g.globalCompositeOperation='lighter';k.glow(LX,LY-H*.02,H*.25*f,'255,170,90',.35);g.restore();
  /* il monocordo: la corda, il ponticello, la vibrazione */
  const X0=W*.44+cam(.55),X1=W*.72+cam(.55),MY=H*.82;g.fillStyle='#5a3a20';g.fillRect(X0-H*.01,MY,X1-X0+H*.02,H*.04);g.fillStyle='#3a2414';g.fillRect(X0-H*.01,MY+H*.04,X1-X0+H*.02,H*.012);
  g.fillStyle='#4a3020';g.fillRect(X0-H*.012,MY-H*.02,H*.012,H*.02);g.fillRect(X1,MY-H*.02,H*.012,H*.02);
  const P=[[2,1],[4.2,.5],[6.4,2/3],[8.6,.75]],LB=['1 · la corda intera','1/2 · l’ottava','2/3 · la quinta','3/4 · la quarta'];let cur=0,ci=-1;for(let i=0;i<4;i++)if(it>=P[i][0]-.6){cur=P[i][1];ci=i}
  const prev=ci>0?P[ci-1][1]:1,bpos=ci<0?1:lerp(prev,cur,k.ease(k.sm(P[ci][0]-.6,P[ci][0]-.1,it))),BX=X0+(X1-X0)*bpos;
  if(bpos<.99){g.fillStyle='#d8c098';g.beginPath();g.moveTo(BX-H*.008,MY);g.lineTo(BX,MY-H*.024);g.lineTo(BX+H*.008,MY);g.fill()}
  const pl=ci<0?0:Math.max(0,1-(it-P[ci][0])*.6)*(it>=P[ci][0]?1:0),amp=H*.008*pl;
  g.strokeStyle='rgba(255,235,190,.95)';g.lineWidth=1.4;g.beginPath();for(let i=0;i<=40;i++){const u=i/40,x=X0+(BX-X0)*u,y=MY-H*.02+Math.sin(u*Math.PI)*amp*Math.sin(t*60);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
  if(bpos<.99){g.strokeStyle='rgba(255,235,190,.5)';g.beginPath();g.moveTo(BX,MY-H*.02);g.lineTo(X1,MY-H*.02);g.stroke()}
  if(pl>0){g.save();g.globalCompositeOperation='lighter';k.glow((X0+BX)/2,MY-H*.02,H*.06*pl,'255,220,150',.5*pl);g.restore()}
  if(ci>=0)k.text(LB[ci],(X0+X1)/2,MY+H*.1,`600 ${H*.03}px Manrope,system-ui,sans-serif`,'#ffe7b8',k.sm(P[ci][0]-.3,P[ci][0]+.2,it)*(1-k.sm(9.8,10.5,it)),'center');
  /* Pitagora: guarda la corda, poi il cielo, poi il ragazzo */
  const look=it<10?0:it<M?k.ease(k.sm(10,11.2,it)):1+k.ease(k.sm(M,M+1.4,it)),r=pitagora(k,W*.755+cam(.55),H*.97,H*.54,slow,look,'rgba(255,200,140,.95)',pl);
  /* il ragazzo e Lux, e il filo di luce */
  const ox=W*.17+cam(1),u=H*.44;k.orion(ox,H*1.03,u,slow,{rimTop:'rgba(200,215,255,.85)',rimLow:'rgba(255,200,140,.85)'});ragazza(k,ox,u,slow,1,k.sm(M,M+3,it));
  const b=k.sm(M,M+1.2,it)*(1-k.sm(M+9,M+12,it));if(b>0){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const u2=((i/40)+it*.2)%1,cx=lerp(ox+u*.02,r.testa[0],u2),cy=lerp(H*1.03-u*.88,r.testa[1],u2)-Math.sin(u2*Math.PI)*H*.08;g.globalAlpha=b*(1-Math.abs(u2-.5)*1.3);k.glow(cx,cy,H*.014,'255,225,160',.5)}g.restore()}
  g.restore();g.save();g.globalAlpha=.35;g.globalCompositeOperation='lighter';k.motes(slow,it,40,'255,220,170',514,.3,.8);g.restore()}
}})();
window.PORTALE.prec='50_nord_america';window.PORTALE.succ='52_velo';
