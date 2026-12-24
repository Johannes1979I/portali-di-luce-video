/* Portale 79 · Cometa C/2022 E3 ZTF → la luce è partita 3,5 minuti fa; l'ultimo passaggio, circa 50.000 anni fa, lo videro i Neanderthal.
   La bambina indica la cometa. Poi la tempesta del Rumore ed il suo colpo di coda: i volti inghiottiti che gridano dal grigio, la tentazione del pane; «Basta che qualcuno cominci», Rigel si mette accanto a lei, alza il braccio e dice «Adesso.» (capitolo XIX, scena del 24 dicembre 2026). */
window.PORTALE={
n:'79',nome:'Cometa C/2022 E3 (ZTF)',costellazione:'Costellazione del Drago',distanza:'≈ 3,5 minuti luce',scatto:'23 gennaio 2023',scattoAnno:2023,
clip:{file:'../asset/79/scena.mp4',audio:'../asset/79/ambiente.m4a',x:[.3,.5]},
asset:'../asset/79/',fuoco:[.455,.437],zoom:2,spegni:false,
sottotitolo:'La cometa verde del 2023. L’ultima volta che era passata, sulla Terra c’erano i Neanderthal.',
stelle:['La cometa ZTF: una chioma verde smeraldo e una coda sottile verso sinistra.','Per fotografarla bisogna inseguirla: si muove tra le stelle anche in pochi minuti.'],
anniFa:3.5/525960,luce:{n:3.5,unita:'minuti',testo:'3,5 minuti',nota:'prima dello scatto',ponte:'Ma il suo ultimo passaggio è molto più antico'},dataArrivo:'circa 50.000 anni fa',arrivo:'I Neanderthal guardano la cometa verde',etichettaArrivo:'La luce della cometa parte',
dove:{tipo:'mappa',box:[11.6,40.8,14.2,42.2],punto:[13.08,41.23],etichetta:'qui: il Circeo, la grotta sul mare',titolo:'Dove siamo',nota:'Allora il mare era più basso e la costa più lontana.',nomi:[['Tirreno',12.6,41.05,'#bfe3ff'],['Roma',12.5,41.9,'#3b2a1a']]},
capScena:'La cometa dei Neanderthal',epoca:'circa 50.000 anni fa · Italia',
didascalie:['Gennaio 2023: la cometa ZTF passa vicino alla Terra, verde come uno smeraldo.','L’ultima volta che era passata, circa 50.000 anni fa, in Italia vivevano i Neanderthal.','Davanti al fuoco, una bambina di quattro anni alza gli occhi ed indica il cielo.'],
incontro:{clip:[{file:'../asset/79/scena2.mp4',audio:'../asset/79/ambiente2.m4a',x:[.4,.5]},{file:'../asset/79/scena3.mp4',audio:'../asset/79/ambiente3.m4a',x:[.6,.5],da:15.6}],durata:30,momento:16,capitolo:'La tempesta',epoca:'circa 50.000 anni fa · adesso',
  didascalie:[[.8,5.2,'Il Rumore sale dal mare, alto quanto il cielo. Si mangia le stelle, il fuoco, i volti.'],[5.4,10.4,'Dal grigio affiorano le facce di chi ha inghiottito, anche ragazzi di oggi. Gridano, ed il grido spegne ogni luce.'],[10.6,15.8,'Rigel non può ricordarli tutti. «Basta che qualcuno cominci»: riparte dalla bambina ed alza il braccio con lei.']],
  battute:[[16.2,19.4,'ragazzo','Adesso.'],[20.6,23.6,'ragazzo','Che cosa ho fatto?'],[24,28.6,'lux','Hai guardato dove guardava lei.']]},
frase:['«L’hanno vista anche loro.»','«Ed adesso l’avete vista voi. È lo stesso cielo.»'],pagina:'604',capitolo:'Portale 79',
personaggi:{x:.15,u:.45,forma:.85,rimTop:'rgba(150,255,190,.85)',rimLow:'rgba(255,200,140,.85)'},
suono:{vento:.08,rombo:.02,rumoreScena:['bandpass',500,400,1,.02,3,3]},
scienza:['La cometa C/2022 E3 fu scoperta il 2 marzo 2022 dalla Zwicky Transient Facility, in California. Il 1° febbraio 2023 passò a circa 42 milioni di km dalla Terra.','Il 25 gennaio 2023 era a circa 45 milioni di km: la luce impiega circa 2 minuti e mezzo.','In astrofotografia il rumore si vince sommando tante pose: con 100 pose il rumore diventa 10 volte più debole rispetto al segnale. È lo «stacking».'],
verifiche:['Il passaggio precedente «circa 50.000 anni fa» è la stima più citata; alcuni calcoli dicono che dopo questo giro la cometa potrebbe lasciare il sistema solare. Stima incerta.','Neanderthal in Italia circa 50.000 anni fa: sì (per esempio Grotta Guattari al Circeo e Grotta di Fumane). La grotta del video è una ricostruzione.','La regola dello stacking: il rumore cala come la radice quadrata del numero di pose.'],
daDecidere:[]
};
window.SCENA=(()=>{
const P=window.PORTALE,FOTO=new Image();FOTO.src=P.asset+'foto.jpg';
const NZ=document.createElement('canvas');NZ.width=192;NZ.height=108;const nz=NZ.getContext('2d');const ID=nz.createImageData(192,108);
function rumore(k,a,t){const{g,W,H}=k;if(a<=0)return;const d=ID.data;for(let i=0;i<d.length;i+=4){const v=Math.random()*255;d[i]=v;d[i+1]=v;d[i+2]=v*1.05;d[i+3]=255}nz.putImageData(ID,0,0);g.save();g.globalAlpha=a;g.imageSmoothingEnabled=false;g.drawImage(NZ,0,0,W,H);g.restore()}
const NOTE=['3 nuovi messaggi','Guarda subito!','▶ Video consigliato','Ti sei perso qualcosa','Livello sbloccato!','Scorri ancora','12 notifiche'];
function notifiche(k,it,a){const{g,W,H}=k;if(a<=0)return;NOTE.forEach((s,i)=>{const t0=1+i*.7,p=k.cl((it-t0)/.4,0,1);if(p<=0)return;const x=W*(.45+.35*((i*.37)%1)),y=H*(.27+.075*i)+(1-p)*H*.03;g.save();g.globalAlpha=a*p;g.fillStyle='rgba(30,30,40,.9)';const w=H*.36,h=H*.065;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,h*.3):g.rect(x,y,w,h);g.fill();g.fillStyle='#ff5a5a';g.beginPath();g.arc(x+h*.5,y+h*.5,h*.2,0,k.TAU);g.fill();g.restore();k.text(s,x+h,y+h*.66,`600 ${H*.026}px Manrope,system-ui,sans-serif`,'#ffffff',a*p,'left',false)})}
function foto(k,a){const{g,W,H}=k;if(a<=0||!FOTO.complete||!FOTO.naturalWidth)return;const iw=FOTO.naturalWidth,ih=FOTO.naturalHeight,s=Math.max(W/iw,H/ih)*1.15,cx=P.fuoco[0]*iw,cy=P.fuoco[1]*ih;const X=k.cl(W*.55-cx*s,W-iw*s,0),Y=k.cl(H*.42-cy*s,H-ih*s,0);g.save();g.globalAlpha=a;g.drawImage(FOTO,X,Y,iw*s,ih*s);g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#02040e'],[.6,'#0a1226'],[.9,'#182238'],[1,'#22283a']],.7);k.stars(t,360,.7,cam(.05),790,1);k.milkyWay(cam(.05),791,.09);
  /* la cometa verde */
  const a=k.sm(1,5,st),KX=W*.58+cam(.06),KY=H*.2;g.save();g.globalAlpha=a;g.globalCompositeOperation='lighter';const tg=g.createLinearGradient(KX,KY,KX-W*.2,KY+H*.02);tg.addColorStop(0,'rgba(120,255,170,.5)');tg.addColorStop(1,'rgba(120,255,170,0)');g.strokeStyle=tg;g.lineWidth=H*.005;g.beginPath();g.moveTo(KX,KY);g.lineTo(KX-W*.2,KY+H*.02);g.stroke();
  k.glow(KX,KY,H*.06,'80,255,140',.7);k.glow(KX,KY,H*.015,'220,255,230',.9);g.restore();
  /* il mare lontano, la costa, la grotta */
  k.water(.62,.72,'#16243a','#0a1222',st,'120,255,170',20,.18);
  g.fillStyle='#0c0c10';g.beginPath();g.moveTo(W*.55,H);g.lineTo(W*.55,H*.5);g.quadraticCurveTo(W*.7,H*.3,W*.95,H*.36);g.lineTo(W*1.05,H*.4);g.lineTo(W*1.05,H);g.fill();
  g.fillStyle='#050506';g.beginPath();g.ellipse(W*.8,H*.78,W*.12,H*.22,0,Math.PI,0);g.fill();
  g.fillStyle='#14120e';g.fillRect(0,H*.72,W,H*.28);
  /* il fuoco e il gruppo di Neanderthal: uno si alza e indica il cielo */
  const FX=W*.62+cam(.45),FY=H*.88,f=.85+.15*Math.sin(t*9)+.05*Math.sin(t*23);g.save();g.globalCompositeOperation='lighter';k.glow(FX,FY-H*.03,H*.22*f,'255,140,60',.55);k.glow(FX-H*.05,FY,H*.5,'255,130,60',.28);g.restore();g.save();g.globalAlpha=.35;k.plume(FX,FY-H*.05,st,10,.02,.12,.3,792);g.restore();
  g.fillStyle='#ffb050';g.beginPath();g.moveTo(FX-H*.03,FY);g.quadraticCurveTo(FX,FY-H*.09*f,FX+H*.03,FY);g.fill();
  const up=k.sm(6,9,st);for(let i=0;i<5;i++){const x=FX+H*(-.3+i*.15)-(i==1?H*.02*up:0),stand=i==1?up:0;
    k.umano(x,H*.92,H*(i==1?.115+.015*stand:.17),t,{dir:x<FX?1:-1,seduto:stand>.5?0:1,china:.25-.6*stand-(i==3?.3*up:0),a1:[i==1?.6+2.1*up:.9,.4],a2:[.8,.4],veste:.4,capelli:1,col:i==1?'#1c120a':'#150f0a',rim:'rgba(255,175,105,.95)'})}
  g.fillStyle='#060504';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.25;k.motes(t,st,40,'255,170,100',793,.3,.8);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.06,t,'#040404',40,3)},
/* la tempesta: il Rumore copre tutto; al «Adesso.» ogni granello torna una stella */
incontro(k,t,it,cam){const{g,W,H}=k;const A=16.4;g.fillStyle='#02030a';g.fillRect(0,0,W,H);
  const luce=k.ease(k.sm(A,A+3.2,it)),buio=k.sm(0,5.5,it)*(1-luce);
  k.sky([[0,'#02040e'],[.6,'#0a1226'],[.9,'#182238'],[1,'#22283a']],1);k.stars(t,420,1,0,790,1);foto(k,(1-buio)*(.35+.65*luce));
  /* il suolo davanti alla grotta */
  const suolo=()=>{g.fillStyle='#0a0906';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.9);g.bezierCurveTo(W*.3,H*.88,W*.6,H*.91,W,H*.88);g.lineTo(W,H);g.fill()};
  /* la muraglia di grana che sale dal mare */
  const alto=H*(1-1.1*k.ease(k.sm(0,5.5,it)));
  if(buio>0||luce<1){g.save();g.beginPath();g.rect(0,Math.max(0,alto),W,H);g.clip();rumore(k,.8*(1-luce),t);
    const gl=k.sm(.5,2,it)*(1-luce);k.seed(Math.floor(t*12));for(let i=0;i<14;i++){g.fillStyle=`rgba(${120+Math.floor(k.rnd()*100)},${120+Math.floor(k.rnd()*100)},${140+Math.floor(k.rnd()*100)},${.35*gl})`;g.fillRect(k.rnd()*W,k.rnd()*H,W*(.05+.2*k.rnd()),H*(.006+.02*k.rnd()))}g.restore()}
  {const s=.9*k.sm(0,1.5,it)*(1-luce);if(s>0){const lg=g.createLinearGradient(0,0,0,H*.34);lg.addColorStop(0,`rgba(2,3,10,${s})`);lg.addColorStop(.7,`rgba(2,3,10,${s*.92})`);lg.addColorStop(1,'rgba(2,3,10,0)');g.fillStyle=lg;g.fillRect(0,0,W,H*.34)}}notifiche(k,it,1-k.sm(7,9,it));suolo();
  /* la bambina, con il braccio alzato; accanto a lei Rigel */
  const su=k.ease(k.sm(11.5,15,it)),BX=W*.6,RX=BX-H*.16,BY=H*.955,bordo=luce>0?`rgba(${200-40*luce|0},255,${200+20*luce|0},.95)`:'rgba(190,190,200,.75)';
  const ra=k.sm(9.6,11.4,it);if(ra>0){g.save();g.globalAlpha=ra;const m=k.umano(RX,BY,H*.4,t,{dir:1,china:-.08*su,a1:[.15+2.25*su,.12],a2:[-.1,.2],veste:.15,capelli:.35,col:'#0d1018',rim:luce>0?'rgba(255,250,225,.95)':'rgba(210,215,235,.8)'});
    /* la fiammella nel petto che diventa un'onda */const px=RX+H*.005,py=BY-H*.3,f=k.sm(13,A,it);g.globalCompositeOperation='lighter';k.glow(px,py,H*(.03+.05*f),'255,240,200',.35+.5*f);g.restore()}
  k.umano(BX,BY,H*.22,t,{dir:1,china:-.12,a1:[2.35,.15],a2:[.1,.2],veste:.4,capelli:.9,col:'#14100c',rim:bordo});
  const on=it-A;if(on>0){const q=k.ease(k.cl(on/3.2,0,1)),cx=RX,cy=BY-H*.3;g.save();g.globalCompositeOperation='lighter';
    k.glow(cx,cy,H*(.1+1.5*q),'255,248,225',.95*(1-q));g.strokeStyle=`rgba(255,248,220,${.8*(1-q)})`;g.lineWidth=H*.02*(1-q)+1;g.beginPath();g.arc(cx,cy,W*1.05*q,0,k.TAU);g.stroke();
    const w=k.sm(0,.3,on)*(1-k.sm(.45,1.5,on));g.fillStyle=`rgba(255,252,240,${.92*w})`;g.fillRect(0,0,W,H);
    /* ogni granello era una stella: la neve di luce */k.seed(795);for(let i=0;i<90;i++){const x=k.rnd()*W,y=k.rnd()*H*.85,s=k.rnd();g.globalAlpha=(1-k.sm(3+3*s,7+4*s,on))*k.sm(.3,1,on)*(.4+.6*Math.abs(Math.sin(t*(1+s*2)+i)));g.fillStyle='#fffbe8';const z=H*(.0015+.0025*s);g.fillRect(x,y-on*H*.006*s,z,z)}g.restore()}
  /* Lux: quasi spenta nella tempesta, poi piena */
  const lx=k.lerp(k.lerp(1,.3,k.sm(0,6,it)),1.15,luce);k.lux(W*.2,H*.5+Math.sin(t*.8)*H*.008,H*.42,t,lx);
  g.save();g.globalAlpha=.5*luce;k.motes(t,it,30,'200,255,220',794,.2,.6);g.restore()}
}})();
window.PORTALE.prec='78_tsuchinshan';window.PORTALE.succ='80_luna';
