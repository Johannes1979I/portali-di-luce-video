/* Portale 23 · NGC 1893 e IC 410 (Girini) → fine dell'era glaciale (≈ 10.000 a.C.): Göbekli Tepe, e le incisioni dell'Addaura */
window.PORTALE={
n:'23',nome:'NGC 1893 e IC 410',costellazione:'Costellazione dell’Auriga',distanza:'≈ 12.000 anni luce',scatto:'7 dicembre 2026',scattoAnno:2026,
asset:'../asset/23/',fuoco:[.41,.606],zoom:2.2,
sottotitolo:'Dalla nebulosa dei Girini a una collina della Turchia, dove qualcuno alza pilastri di pietra in cerchio.',
stelle:['Spegniamo le stelle: sono vicine, la loro luce è partita da poco.','Resta la nebulosa dei Girini: gas che brilla attorno a stelle giovanissime.'],
anniFa:12000,arrivo:'Fine dell’era glaciale: la luce dei Girini parte',etichettaArrivo:'La luce dei Girini parte',
dove:{tipo:'mappa',box:[24,30.5,47,43],punto:[38.92,37.22],etichetta:'qui: Göbekli Tepe (Turchia)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Mediterraneo',30,33.6,'#bfe3ff'],['Anatolia',33,39.3,'#3b2a1a'],['Eufrate',40.6,35.2,'#3b2a1a']]},
capScena:'Fine dell’era glaciale',epoca:'circa 10.000 a.C. · fine dell’era glaciale',
didascalie:['L’era glaciale finisce: i ghiacci si ritirano e il mare risale. Sulle colline della Turchia cresce il grano selvatico.','Qui, a Göbekli Tepe, cacciatori e raccoglitori alzano pilastri di pietra in cerchio e ci scolpiscono volpi, cinghiali e avvoltoi.','Nello stesso millennio, in Sicilia, nella Grotta dell’Addaura, qualcuno incide sulla roccia figure umane che sembrano danzare.'],
frase:['«Non hanno nemmeno le case… e costruiscono questo?»','«Prima il cielo e le storie. Le case verranno dopo.»'],pagina:'…',capitolo:'Portale 23',
personaggi:{x:.19,u:.46,forma:.52,rimTop:'rgba(255,190,140,.9)',rimLow:'rgba(255,215,160,.9)'},
suono:{scena:[69.3,103.8,138.6,174.6,207.7],vento:.08,rombo:0,rumoreScena:['bandpass',600,500,1.5,.02,2,2]},
scienza:['Göbekli Tepe, vicino a Şanlıurfa (Turchia), è uno dei più antichi luoghi monumentali conosciuti: i primi recinti di pilastri a T risalgono a circa 9.500 a.C.','I pilastri più alti superano i 5 metri e pesano fino a 10 tonnellate; molti sono scolpiti con animali: volpi, cinghiali, serpenti, avvoltoi.','Lo costruirono gruppi di cacciatori e raccoglitori, prima dell’agricoltura vera e propria; il grano monococco selvatico cresceva sulle colline vicine.','La Grotta dell’Addaura, sul Monte Pellegrino (Palermo), ha incisioni del Paleolitico finale con figure umane e animali.'],
verifiche:['La distanza dei Girini (NGC 1893 e IC 410) è stimata intorno ai 12.000 anni luce, con un’incertezza di qualche migliaio di anni.','Con 12.000 anni luce la luce parte intorno al 10.000 a.C.: il video mostra Göbekli Tepe all’inizio, qualche secolo dopo, dentro l’incertezza.','La datazione delle incisioni dell’Addaura è discussa (circa 13.000–10.000 anni fa): il video dice «nello stesso millennio».','Come alzassero i pilastri non è noto con certezza: corde, leve e slitte sono l’ipotesi più semplice.'],
daDecidere:['La battuta finale è una proposta: va presa dal testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
const hill=x=>.66-.05*Math.cos((x-.6)*3);
/* pilastro a T; incl = rotazione; scol = intaglio (0..1) */
function pilastro(k,x,y,h,incl,col,lite,anim){const{g}=k;g.save();g.translate(x,y);g.rotate(incl);const w=h*.18;g.fillStyle=col;g.fillRect(-w/2,-h*.82,w,h*.82);g.fillRect(-w*1.6,-h,w*2.6,h*.2);
  g.fillStyle=lite;g.fillRect(w*.32,-h*.82,w*.18,h*.82);g.fillRect(-w*1.6,-h,w*2.6,h*.025);
  if(anim){g.strokeStyle=lite;g.lineWidth=Math.max(1.2,h*.012);g.lineCap='round';const a=anim.a;g.globalAlpha*=a;
    if(anim.tipo==='volpe'){g.beginPath();g.moveTo(-w*.35,-h*.55);g.lineTo(w*.25,-h*.55);g.lineTo(w*.35,-h*.62);g.lineTo(w*.3,-h*.52);g.moveTo(-w*.3,-h*.55);g.lineTo(-w*.35,-h*.45);g.moveTo(w*.15,-h*.55);g.lineTo(w*.2,-h*.45);g.moveTo(-w*.35,-h*.56);g.quadraticCurveTo(-w*.48,-h*.5,-w*.4,-h*.44);g.stroke()}
    if(anim.tipo==='braccia'){g.beginPath();g.moveTo(-w*.45,-h*.75);g.quadraticCurveTo(-w*.4,-h*.4,w*.2,-h*.33);g.moveTo(-w*.45,-h*.3);g.lineTo(w*.45,-h*.3);g.stroke()}
    if(anim.tipo==='avvoltoio'){g.beginPath();g.moveTo(-w*.35,-h*.7);g.lineTo(0,-h*.62);g.lineTo(w*.35,-h*.7);g.moveTo(0,-h*.62);g.lineTo(0,-h*.5);g.moveTo(-w*.12,-h*.62);g.lineTo(-w*.08,-h*.66);g.stroke();g.beginPath();g.arc(0,-h*.42,w*.07,0,k.TAU);g.stroke()}}
  g.restore()}
return{
disegna(k,t,st,cam){const{g,W,H}=k;const n=k.sm(10,19,st);
  k.sky([[0,'#33406e'],[.5,'#b89a96'],[.82,'#f6b37c'],[1,'#ffd9a0']],.66);g.save();g.globalAlpha=n*.85;k.sky([[0,'#060a24'],[.6,'#1a1f44'],[1,'#3d3352']],.66);g.restore();
  g.save();g.globalAlpha=k.sm(13,19,st);k.stars(t,260,.55,cam(.05),230,1);g.restore();
  const sx=W*.82+cam(.1),sy=H*(.6+.08*k.sm(0,14,st));k.sun(sx,sy,H*.035,'255,232,195','255,150,90',1-k.sm(8,14,st));
  k.ridge(x=>.62-.03*Math.sin(x*4+1)-.015*Math.sin(x*11),'#7a6170',cam(.15));
  k.ridge(hill,'#5a4236',cam(.3));
  /* recinto: muretto curvo e pilastri */
  const cx=W*.6+cam(.4),cy=H*.74,COL='#3b2a22',LITE='rgba(255,205,150,.55)';
  g.fillStyle='#4a362b';g.beginPath();g.ellipse(cx,cy,W*.25,H*.05,0,Math.PI,0);g.lineTo(cx+W*.25,cy+H*.03);g.ellipse(cx,cy+H*.03,W*.25,H*.05,0,0,Math.PI,true);g.fill();
  for(const[i,dx,dy,h,an]of[[0,-.22,-.01,.16,'volpe'],[1,-.13,-.04,.15,'avvoltoio'],[2,.14,-.04,.15,null],[3,.23,-.01,.16,'volpe']])pilastro(k,cx+dx*W,cy+dy*H,h*H,0,COL,LITE,an?{tipo:an,a:1}:null);
  pilastro(k,cx-W*.04,cy+H*.02,H*.26,0,'#33241d',LITE,{tipo:'braccia',a:1});
  /* il pilastro nuovo, alzato con le corde: da sdraiato a dritto */
  const up=k.ease(k.sm(1,15,st)),inc=-(1-up)*1.35,px=cx+W*.07,py=cy+H*.03;pilastro(k,px,py,H*.25,inc,'#3a2820',LITE,{tipo:'volpe',a:k.sm(16,19,st)});
  const top=[px+Math.sin(inc)*H*.25*.9,py-Math.cos(inc)*H*.25*.9];
  g.strokeStyle='rgba(60,40,28,.95)';g.lineWidth=2;const pull=[];for(let i=0;i<3;i++){const hx=cx+W*(.22+i*.045),hy=cy+H*.06;pull.push([hx,hy])}
  pull.forEach(([hx,hy],i)=>{const r=k.umano(hx,hy,H*.15,t,{dir:1,china:-.25,a1:[1.45,.15],a2:[1.25,.25],passo:st*1.2+i,cammina:.15*(1-up),veste:.5,col:'#1e140f',rim:'rgba(255,200,140,.85)'});g.strokeStyle='rgba(70,48,32,.95)';g.beginPath();g.moveTo(top[0],top[1]);g.quadraticCurveTo((top[0]+r.mano2[0])/2,(top[1]+r.mano2[1])/2+H*.02,r.mano2[0],r.mano2[1]);g.stroke()});
  /* chi scolpisce */
  const ch=Math.sin(st*7);k.umano(cx-W*.19,cy+H*.06,H*.15,t,{dir:-1,china:.1,a1:[1.1,.5],a2:[1.6+.25*ch,.3],veste:.5,col:'#1e140f',rim:'rgba(255,200,140,.85)'});
  k.umano(cx-W*.3,cy+H*.07,H*.14,t,{dir:1,a1:[.2,.2],a2:[.9,.9],veste:.7,capelli:.8,col:'#1e140f',rim:'rgba(255,200,140,.85)'});
  for(let i=0;i<2;i++){const fx=((st*.012+i*.5)%1.2-.1)*W,fy=H*(.25+.05*i)+Math.sin(st*.6+i)*H*.02;k.flyer(fx,fy,H*.03,t+i,'#2a1d1d',1.2)}
  /* grano selvatico */
  k.seed(231);g.strokeStyle='#3e2c20';g.lineCap='round';for(let i=0;i<90;i++){const x=k.rnd()*W,b=H*(.86+.04*k.rnd()),h=H*(.06+.05*k.rnd()),sw=Math.sin(t*1.1+x*.02)*H*.008;g.lineWidth=1.2;g.beginPath();g.moveTo(x,b);g.quadraticCurveTo(x,b-h*.6,x+sw,b-h);g.stroke();g.fillStyle='#5a4029';g.beginPath();g.ellipse(x+sw,b-h-H*.012,H*.004,H*.014,sw/H*4,0,k.TAU);g.fill()}
  g.fillStyle='#140d0a';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.9);g.bezierCurveTo(W*.3,H*.88,W*.6,H*.9,W,H*.89);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;k.motes(t,st,50,'255,210,160',233,.8,1);g.restore()},
primoPiano(k,t,st,cam){const{W,H}=k;k.grass(0,W*.3,H*1.0,H*.09,t,'#0a0706',40,3);k.grass(W*.78,W,H*1.0,H*.08,t,'#0a0706',35,5)}
}})();
window.PORTALE.prec='22_m13';window.PORTALE.succ='24_elmo_thor';
