/* Portale 57 · IC 405 Stella Fiammeggiante → 524: Boezio in carcere a Pavia scrive la Consolazione della Filosofia.
   Video «spettacolare» dei personaggi guida (STILE.md § 8 bis): la cella, il cielo che si apre, la Filosofia; Lux torna. */
window.PORTALE={
n:'57',nome:'IC 405 Stella Fiammeggiante',costellazione:'Costellazione dell’Auriga',distanza:'≈ 1.500 anni luce',scatto:'25 maggio 2024',scattoAnno:2024,
asset:'../asset/57/',fuoco:[.57,.419],zoom:2,
sottotitolo:'Dalla Stella Fiammeggiante a una prigione di Pavia, dove un uomo che ha perso tutto scrive guardando le stelle.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la Stella Fiammeggiante: una stella velocissima, fuggita da Orione, che accende la nube di gas che attraversa.'],
anniFa:1500,arrivo:'Pavia: la luce della Stella Fiammeggiante parte',etichettaArrivo:'La luce della Stella Fiammeggiante parte',
dove:{tipo:'mappa',box:[7.8,44.4,10.6,46.2],punto:[9.16,45.19],etichetta:'qui: Pavia',titolo:'Dove siamo',nota:'Sono i confini di oggi.',nomi:[['Ticino',8.8,45.5,'#bfe3ff'],['Po',9.6,45.05,'#bfe3ff'],['Milano',9.19,45.46,'#3b2a1a']]},
capScena:'Pavia',epoca:'524 · Pavia',
didascalie:['Pavia, anno 524. L’Italia è un regno dei Goti, e il re è Teodorico. Severino Boezio è stato il suo uomo più importante.','Accusato di tradimento, Boezio ha perso tutto: la carica, la casa, la libertà. In prigione aspetta la condanna.','In cella scrive un libro: la Consolazione della Filosofia. Sarà uno dei libri più letti di tutto il Medioevo.'],
incontro:{durata:46,momento:14,capitolo:'La consolazione',epoca:'524 · Boezio in prigione',rintocchi:[9,27.5],
  didascalie:[[.6,6.4,'Nel libro, a Boezio che piange appare una donna luminosa: la Filosofia. Sulla sua veste ci sono due lettere, Π e Θ, unite da una scala.'],[7,12.6,'Lei non apre la porta della prigione. Apre il cielo.'],[26,30.8,'Una luce torna accanto al ragazzo. Piccola, poi sempre più forte.']],
  battute:[[14.6,17.8,'personaggio','Anche tu hai perso qualcuno.'],[18.1,21,'ragazzo','Sì. E non posso cambiare niente.'],[21.3,25.6,'personaggio','Nemmeno io. Ma il cielo, guarda: quello non me lo può togliere nessuno.'],[29.2,31.4,'lux','Sono qui.'],[42.4,45.6,'ragazzo','Anche lei mi accarezzava così…']],
  citazione:{t0:35.4,t1:41.2,testo:'O creatore del cielo pieno di stelle, che dal tuo trono eterno fai girare il cielo veloce e dai agli astri la loro legge…',fonte:'Boezio, La consolazione della filosofia, I, 5 (traduzione libera)'}},
frase:['«Si può essere liberi anche in prigione?»','«Lui lo era. Guardava in alto, e scriveva.»'],pagina:'…',capitolo:'Portale 57',
personaggi:{x:.15,u:.45,forma:.72,nascosti:true,rimTop:'rgba(255,200,150,.95)',rimLow:'rgba(255,210,170,.9)'},
suono:{vento:.05,rombo:0,rumoreScena:null},
scienza:['IC 405 è illuminata da AE Aurigae, una stella «fuggitiva»: è stata scagliata via dalla regione di Orione circa due milioni e mezzo di anni fa e corre a più di 100 km al secondo.','Boezio (circa 477–524) tradusse e commentò i libri dei Greci e scrisse trattati di aritmetica e di musica, studiati in tutte le scuole del Medioevo.','La Consolazione della filosofia, scritta in carcere, alterna prosa e poesia. Fu tradotta in molte lingue, anche in inglese antico da re Alfredo e poi da Chaucer.','Boezio è sepolto a Pavia, nella chiesa di San Pietro in Ciel d’Oro. Dante lo mette nel Paradiso, tra gli spiriti sapienti.'],
verifiche:['IC 405 è a circa 1.500 anni luce: la luce parte intorno al 524, l’anno della condanna di Boezio.','Il luogo della prigionia è incerto: la tradizione dice Pavia; un’antica fonte parla di un luogo detto «ager Calventianus».','La Filosofia con le lettere Π e Θ ricamate sulla veste, i libri e lo scettro è descritta da Boezio stesso (libro I, prosa 1). Il ritratto di Boezio è libero.','La citazione è l’inizio della poesia I, 5 («O stelliferi conditor orbis»), in traduzione libera.'],
daDecidere:['Il dialogo, la battuta di Lux e la frase finale sono proposte: vanno presi dal testo del libro.','Il primo indizio sulla nonna (storyboard, sezione 10: il sospetto comincia con Boezio): per ora una carezza di luce sui capelli e la battuta «Anche lei mi accarezzava così…». Gesto e parole vanno presi dal libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const lerp=(a,b,u)=>a+(b-a)*u;
function boezio(k,x,y,s,t,look,write,rim){const{g}=k;g.fillStyle='#2a1e14';g.fillRect(x-s*.12,y-s*.3,s*.26,s*.04);g.fillRect(x-s*.1,y-s*.26,s*.03,s*.26);g.fillRect(x+s*.1,y-s*.26,s*.03,s*.26);const ch=look<1?lerp(.42,-.25,look):lerp(-.25,.05,look-1);
  const r=k.umano(x,y,s,t,{dir:-1,seduto:1,china:ch,a1:[.95,.7],a2:[1.0+.12*write*Math.sin(t*5),.6],veste:1,capelli:.7,col:'#2a2030',rim});
  const[hx,hy]=r.testa;g.fillStyle='#2a2030';g.beginPath();g.ellipse(hx-s*.026,hy+s*.05,s*.03,s*.028,0,0,k.TAU);g.fill();return r}
/* la Filosofia: alta, di luce, con Π in basso e Θ in alto, unite da una scala; libri e scettro */
function filosofia(k,x,y,h,t,a){const{g}=k;if(a<=0)return;g.save();g.globalAlpha*=a;g.save();g.globalCompositeOperation='lighter';k.glow(x,y-h*.55,h*.7,'255,235,200',.35);g.restore();
  const gr=g.createLinearGradient(0,y-h,0,y);gr.addColorStop(0,'rgba(255,250,235,.95)');gr.addColorStop(1,'rgba(220,210,255,.55)');g.fillStyle=gr;
  g.beginPath();g.moveTo(x-h*.06,y-h*.84);g.quadraticCurveTo(x-h*.16,y-h*.4,x-h*.22,y);g.lineTo(x+h*.22,y);g.quadraticCurveTo(x+h*.16,y-h*.4,x+h*.06,y-h*.84);g.fill();
  g.beginPath();g.arc(x,y-h*.9,h*.055,0,k.TAU);g.fill();g.beginPath();g.moveTo(x-h*.05,y-h*.92);g.quadraticCurveTo(x-h*.1,y-h*.75,x-h*.08,y-h*.62);g.lineTo(x-h*.03,y-h*.84);g.fill();
  /* le braccia: libri a destra, scettro a sinistra */
  g.strokeStyle='rgba(255,248,230,.9)';g.lineWidth=h*.025;g.lineCap='round';g.beginPath();g.moveTo(x+h*.05,y-h*.78);g.quadraticCurveTo(x+h*.16,y-h*.66,x+h*.14,y-h*.56);g.stroke();g.beginPath();g.moveTo(x-h*.05,y-h*.78);g.quadraticCurveTo(x-h*.15,y-h*.7,x-h*.17,y-h*.6);g.stroke();
  g.fillStyle='rgba(200,160,90,.9)';g.fillRect(x+h*.1,y-h*.6,h*.08,h*.05);g.fillRect(x+h*.11,y-h*.645,h*.07,h*.045);
  g.strokeStyle='rgba(255,220,140,.95)';g.lineWidth=h*.01;g.beginPath();g.moveTo(x-h*.17,y-h*.75);g.lineTo(x-h*.17,y-h*.2);g.stroke();g.fillStyle='rgba(255,220,140,.95)';g.beginPath();g.arc(x-h*.17,y-h*.76,h*.018,0,k.TAU);g.fill();
  /* le lettere e la scala ricamate */
  const col='rgba(120,90,60,.8)';g.fillStyle=col;g.font=`700 ${h*.07}px Georgia,serif`;g.textAlign='center';g.fillText('Π',x,y-h*.05);g.fillText('Θ',x,y-h*.62);
  g.strokeStyle=col;g.lineWidth=Math.max(1,h*.005);g.beginPath();g.moveTo(x-h*.025,y-h*.13);g.lineTo(x-h*.02,y-h*.6);g.moveTo(x+h*.025,y-h*.13);g.lineTo(x+h*.02,y-h*.6);for(let i=0;i<9;i++){const yy=y-h*(.15+.05*i);g.moveTo(x-h*.024,yy);g.lineTo(x+h*.024,yy)}g.stroke();g.restore()}
function cielo(k,t,cam,rot){const{g,W,H}=k;k.sky([[0,'#010312'],[.6,'#07102e'],[1,'#141c3e']],1);g.save();g.translate(W*.5,H*.1);g.rotate(rot);g.translate(-W*.5,-H*.1);k.stars(t,420,1,cam(.03),570,1);k.milkyWay(cam(.03),571,.12);g.restore()}
return{
/* la scena: Pavia di notte, la torre con una finestrella accesa */
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#03051a'],[.6,'#0e1638'],[1,'#26284a']],.6);k.stars(t,300,.58,cam(.05),572,1);k.milkyWay(cam(.05),573,.07);
  k.water(.66,.8,'#1a2244','#080c20',st,'255,190,130',14,.22);
  /* le mura e le case lungo il Ticino */
  g.fillStyle='#16141e';g.fillRect(0,H*.56,W,H*.11);for(let i=0;i<50;i++)g.fillRect(i*W/50,H*.545,W/100,H*.016);
  for(let i=0;i<6;i++){const x=W*(.08+i*.09)+cam(.12);g.fillStyle='#1a1822';g.fillRect(x,H*.46-i%2*H*.03,W*.05,H*.1+i%2*H*.03);g.beginPath();g.moveTo(x-W*.005,H*.46-i%2*H*.03);g.lineTo(x+W*.025,H*.42-i%2*H*.03);g.lineTo(x+W*.055,H*.46-i%2*H*.03);g.fill()}
  /* la torre della prigione, con la finestrella e il lume */
  const TX=W*.7+cam(.2);g.fillStyle='#1e1a24';g.fillRect(TX-W*.05,H*.16,W*.1,H*.51);for(let i=0;i<6;i++)g.fillRect(TX-W*.05+i*W*.02,H*.14,W*.012,H*.025);
  g.strokeStyle='rgba(255,190,120,.25)';g.lineWidth=1;g.beginPath();g.moveTo(TX+W*.05,H*.16);g.lineTo(TX+W*.05,H*.67);g.stroke();
  const f=.85+.15*Math.sin(t*7);g.save();g.globalCompositeOperation='lighter';k.glow(TX,H*.3,H*.08*f,'255,170,90',.5);g.restore();g.fillStyle=`rgba(255,200,120,${.9*f})`;g.fillRect(TX-W*.008,H*.28,W*.016,H*.04);g.strokeStyle='#1e1a24';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(TX-W*.008+i*W*.008,H*.28);g.lineTo(TX-W*.008+i*W*.008,H*.32);g.stroke()}
  /* una guardia gota che passa con la torcia */
  const gx=W*(.95-.3*((st*.03)%1))+cam(.5);g.save();g.globalCompositeOperation='lighter';k.glow(gx+H*.04,H*.8,H*.1,'255,150,60',.4);g.restore();k.umano(gx,H*.92,H*.24,t,{dir:-1,passo:st*2.2,cammina:.6,a1:[2.3,.3],a2:[.3,.2],veste:.6,capelli:.8,col:'#12101a',rim:'rgba(255,170,100,.85)'});
  g.fillStyle='#08070c';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.96);g.bezierCurveTo(W*.3,H*.94,W*.6,H*.97,W,H*.95);g.lineTo(W,H);g.fill();
  /* il ragazzo è solo: Lux non c'è (si è persa nel portale 56) */
  k.orion(W*.15+cam(1),H*1.03,H*.45,t,{rimTop:'rgba(200,205,230,.8)',rimLow:'rgba(220,200,180,.7)'});
  g.save();g.globalAlpha=.25;g.globalCompositeOperation='lighter';k.motes(t,st,30,'255,190,130',574,.5,.8);g.restore()},
primoPiano(k,t,st,cam){},
/* l'atto in più: la cella si apre sul cielo */
incontro(k,t,it,cam){const{g,W,H}=k;const M=14,slow=it<M?t:it<M+10?t-(it-M)*.6:t-6;
  const open=k.ease(k.sm(7,13,it)),Z=1+.05*k.ease(k.cl(it/30,0,1));g.save();g.translate(W*.55,H*.6);g.scale(Z,Z);g.translate(-W*.55,-H*.6);
  cielo(k,slow,cam,it*.004);
  /* la cella: pietre, la finestrella con le sbarre; poi si dissolve */
  if(open<1){g.save();g.globalAlpha*=1-open;g.fillStyle='#2a2430';g.fillRect(-W,-H,W*3,H*3);k.seed(575);for(let r=0;r<14;r++)for(let c=0;c<16;c++){const x=c*W/14-(r%2)*W/28,y=r*H/13;g.fillStyle=`rgba(${40+20*k.rnd()|0},${34+16*k.rnd()|0},${44+16*k.rnd()|0},1)`;g.fillRect(x+2,y+2,W/14-4,H/13-4)}
    g.save();g.globalCompositeOperation='destination-out';g.restore();
    const WX=W*.6,WY=H*.12,ww=W*.11,wh=H*.18;g.save();g.beginPath();g.rect(WX,WY,ww,wh);g.clip();cielo(k,slow,cam,it*.004);g.restore();g.strokeStyle='#1a161e';g.lineWidth=H*.012;for(let i=1;i<4;i++){g.beginPath();g.moveTo(WX+ww*i/4,WY);g.lineTo(WX+ww*i/4,WY+wh);g.stroke()}g.strokeRect(WX,WY,ww,wh);
    g.save();g.globalCompositeOperation='lighter';const sh=g.createLinearGradient(WX,WY,WX-W*.2,H);sh.addColorStop(0,'rgba(180,200,255,.18)');sh.addColorStop(1,'rgba(180,200,255,0)');g.fillStyle=sh;g.beginPath();g.moveTo(WX,WY+wh);g.lineTo(WX+ww,WY+wh);g.lineTo(WX-W*.05,H);g.lineTo(WX-W*.3,H);g.fill();g.restore();g.restore()}
  /* il pavimento e il tavolo con le tavolette e la lucerna */
  g.fillStyle=`rgba(26,22,30,${1-.5*open})`;g.fillRect(-W,H*.88,W*3,H*.3);
  const LX=W*.53+cam(.5),LY=H*.8,fl=.9+.1*Math.sin(t*8);g.fillStyle='#3a2a1c';g.fillRect(LX-H*.12,LY,H*.3,H*.02);g.fillRect(LX-H*.1,LY+H*.02,H*.015,H*.1);g.fillRect(LX+H*.14,LY+H*.02,H*.015,H*.1);
  g.fillStyle='#7a6a40';g.fillRect(LX,LY-H*.008,H*.08,H*.008);g.fillRect(LX+H*.09,LY-H*.008,H*.06,H*.008);
  g.save();g.globalCompositeOperation='lighter';k.glow(LX-H*.08,LY-H*.03,H*.25*fl,'255,170,90',.45);g.restore();g.fillStyle='rgba(255,210,130,.95)';g.beginPath();g.ellipse(LX-H*.08,LY-H*.025,H*.007,H*.018*fl,0,0,k.TAU);g.fill();
  /* la Filosofia appare, poi la sua luce passa al ragazzo e diventa Lux */
  const FA=k.sm(1,5,it)*(1-k.sm(25,29,it)),FX=W*.36+cam(.4),FH=H*lerp(.55,.8,k.ease(k.sm(4,13,it)));filosofia(k,FX,H*.93,FH,slow,FA);
  /* Boezio: scrive, poi alza gli occhi al cielo, poi guarda il ragazzo */
  const look=it<8?0:it<M?k.ease(k.sm(8,9.5,it)):1+k.ease(k.sm(M,M+1.4,it)),r=boezio(k,W*.67+cam(.55),H*.95,H*.5,slow,look,it<7?1:0,'rgba(255,195,130,.95)');
  /* il ragazzo; Lux torna */
  /* la carezza: lenta (due passaggi in circa 4 secondi) e calda */
  const car=k.sm(29,30.2,it)*(1-k.sm(33.8,35,it));
  const ox=W*.15+cam(1),u=H*.44,LXx=ox+u*.33,LYy=H*1.03-u*.74;k.orion(ox,H*1.03,u,slow,{rimTop:`rgba(255,${lerp(lerp(205,225,open),185,car)|0},${lerp(lerp(230,180,open),110,car)|0},${.85+.15*car})`,rimLow:'rgba(255,210,170,.85)'});
  const back=k.sm(25.5,30,it);if(it>25&&it<31){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<30;i++){const u2=k.cl((it-25-i*.05)/4,0,1);if(u2<=0||u2>=1)continue;const cx=lerp(FX,LXx,u2),cy=lerp(H*.93-FH*.6,LYy,u2)-Math.sin(u2*Math.PI)*H*.1;k.glow(cx,cy,H*.012,'255,225,160',.5*(1-u2*.5))}g.restore()}
  /* il gesto: Lux, appena tornata, gli passa due volte la luce sui capelli, come una carezza */
  const hx0=ox+u*.02,hy0=H*1.03-u*.98,sw=Math.sin((it-29.6)*Math.PI*.5)*u*.075;
  const lx=lerp(LXx,hx0+sw,car),ly=lerp(LYy,hy0-Math.abs(sw)*.25,car);
  if(car>0){g.save();g.globalCompositeOperation='lighter';k.glow(hx0,hy0+u*.1,u*.34,'255,150,70',.32*car);k.glow(hx0+sw*.6,hy0+u*.06,u*.2,'255,195,120',.6*car);k.glow(lx,ly,u*.1,'255,225,170',.5*car);
    for(let i=0;i<16;i++){const ph=((it*.35+i/16)%1),mx=hx0+Math.sin(i*2.7+it*.6)*u*.13,my=hy0-u*.04+ph*u*.3;g.fillStyle=`rgba(255,205,130,${.6*car*(1-ph)})`;g.beginPath();g.arc(mx,my,1.5+(i%3),0,k.TAU);g.fill()}g.restore()}
  if(back>0)k.lux(lx,ly,u,slow,lerp(.2,.78,back));
  /* il filo di luce tra Boezio e il ragazzo */
  const b=k.sm(M,M+1.2,it)*(1-k.sm(M+10,M+12,it));if(b>0){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const u2=((i/40)+it*.2)%1,cx=lerp(ox+u*.02,r.testa[0],u2),cy=lerp(H*1.03-u*.88,r.testa[1],u2)-Math.sin(u2*Math.PI)*H*.08;g.globalAlpha=b*(1-Math.abs(u2-.5)*1.3);k.glow(cx,cy,H*.014,'255,225,160',.5)}g.restore()}
  g.restore();g.save();g.globalAlpha=.35*open;g.globalCompositeOperation='lighter';k.motes(slow,it,50,'220,230,255',576,.2,.8);g.restore()}
}})();
window.PORTALE.prec='56_conchiglia';window.PORTALE.succ='58_medusa';
