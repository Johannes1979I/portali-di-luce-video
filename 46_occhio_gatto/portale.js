/* Portale 46 · NGC 6543 Occhio di Gatto → 1274 a.C.: Qadesh, poi il primo trattato di pace. E Thuban, la stella polare degli Egizi, nel Drago */
window.PORTALE={
n:'46',nome:'NGC 6543 Occhio di Gatto',costellazione:'Costellazione del Drago',distanza:'≈ 3.300 anni luce',scatto:'25 settembre 2026',scattoAnno:2026,
clip:{file:'../asset/46/scena.mp4',audio:'../asset/46/ambiente.m4a',x:.5},
asset:'../asset/46/',fuoco:[.49,.496],zoom:2.8,spegni:false,
sottotitolo:'Dall’Occhio di Gatto, nel Drago, al campo di Ramses II a Qadesh. Dopo la battaglia verrà il primo trattato di pace della storia.',
stelle:['Questa volta lasciamo accese le stelle: guardiamo il Drago.','L’Occhio di Gatto è una stella come il Sole alla fine della vita: ha soffiato via i suoi gusci, uno dopo l’altro.'],
anniFa:3300,arrivo:'Qadesh: la luce dell’Occhio di Gatto parte',etichettaArrivo:'La luce dell’Occhio di Gatto parte',
dove:{tipo:'mappa',box:[32.6,31.4,40.4,37.6],punto:[36.52,34.56],etichetta:'qui: Qadesh, sul fiume Oronte (Siria)',titolo:'Dove siamo',nota:'Sono le coste di oggi.',nomi:[['Oronte',36.9,35.7,'#bfe3ff'],['Mediterraneo',33.8,34.1,'#bfe3ff'],['Siria',38.4,35.2,'#3b2a1a']]},
capScena:'Qadesh',epoca:'1274 a.C. · Qadesh',
didascalie:['Qadesh, in Siria, 1274 a.C. Gli eserciti di Ramses II e degli Ittiti si sono scontrati con migliaia di carri da guerra. Nessuno ha vinto davvero.','Quindici anni dopo i due regni firmano un patto, inciso su tavolette d’argento: il più antico trattato di pace di cui abbiamo il testo.','Lassù, nel Drago, c’è Thuban. Mille anni prima era la stella polare, e gli Egizi ci orientavano le piramidi. Anche il nord cambia.'],
frase:['«Anche la stella polare cambia?»','«Anche il nord cambia. Ma c’è sempre un nord.»'],pagina:'374',capitolo:'Portale 46',
personaggi:{x:.15,u:.45,forma:.72,rimTop:'rgba(190,205,255,.85)',rimLow:'rgba(255,195,140,.85)'},
suono:{vento:.06,rombo:.04,rumoreScena:['bandpass',3400,3000,4,.012,3,3]},
scienza:['La battaglia di Qadesh (1274 a.C.), tra l’Egitto di Ramses II e gli Ittiti di Muwatalli II, è forse la più grande battaglia di carri da guerra della storia. Finì senza un vero vincitore.','Nel 1259 a.C. Ramses II e il re ittita Hattusili III firmarono un trattato di pace. Ne abbiamo il testo in due versioni, in egiziano e in accadico; una copia della tavoletta ittita è esposta alla sede delle Nazioni Unite a New York.','Thuban (alfa del Drago) era la stella polare intorno al 2.800 a.C. Per la precessione, cioè la lenta trottola dell’asse terrestre, il polo nord celeste si sposta: oggi è vicino alla Stella Polare, fra 12.000 anni sarà vicino a Vega.'],
verifiche:['NGC 6543 è a circa 3.300 anni luce: la luce parte intorno al 1.275 a.C., l’anno di Qadesh.','Che i condotti della Grande Piramide puntassero su Thuban è un’ipotesi diffusa ma discussa: il video dice soltanto che gli Egizi «ci orientavano le piramidi», da verificare.','Il campo e il messaggero con la tavoletta d’argento sono nella stessa scena anche se fra loro passano quindici anni.'],
daDecidere:['La frase di Thuban: da verificare (vedi le verifiche) o da rendere più prudente.','La battuta finale riprende la frase di Lux nello storyboard: va confermata con il testo del libro.','Il numero di pagina va fissato con l’impaginato.']
};
window.SCENA=(()=>{
/* il Drago: una catena di stelle; Thuban e l'Occhio di Gatto evidenziati */
const DRAGO=[[0,0,1],[.12,.06,.8],[.1,.16,.9],[.0,.2,.8],[.06,.34,.7],[.22,.44,.8],[.4,.42,.7],[.55,.5,.8],[.64,.64,.9],[.82,.7,.8],[.98,.66,1.1],[1.1,.74,.7]];
function drago(k,x,y,s,t,a){const{g}=k;g.save();g.globalAlpha*=a;g.strokeStyle='rgba(170,190,255,.2)';g.lineWidth=1;g.beginPath();DRAGO.forEach(([px,py],i)=>i?g.lineTo(x+px*s,y+py*s):g.moveTo(x+px*s,y+py*s));g.moveTo(x,y);g.lineTo(x+.12*s,y+.16*s);g.stroke();
  for(const[px,py,m]of DRAGO){const tw=.85+.15*Math.sin(t*3+px*9);g.save();g.globalCompositeOperation='lighter';k.glow(x+px*s,y+py*s,s*.05*m,'200,215,255',.5*tw);g.restore();g.fillStyle='#f2f4ff';g.beginPath();g.arc(x+px*s,y+py*s,Math.max(1.2,s*.01*m),0,k.TAU);g.fill()}g.restore()}
function carro(k,x,y,s,t,col,rim,dir){const{g}=k;g.save();g.translate(x,y);g.scale(dir,1);g.strokeStyle=col;g.lineWidth=Math.max(1.5,s*.02);g.beginPath();g.arc(0,-s*.18,s*.18,0,k.TAU);g.stroke();for(let i=0;i<6;i++){const a=i/6*Math.PI;g.beginPath();g.moveTo(-Math.cos(a)*s*.18,-s*.18-Math.sin(a)*s*.18);g.lineTo(Math.cos(a)*s*.18,-s*.18+Math.sin(a)*s*.18);g.stroke()}
  g.fillStyle=col;g.fillRect(-s*.2,-s*.48,s*.36,s*.24);g.beginPath();g.moveTo(s*.16,-s*.3);g.lineTo(s*.9,-s*.42);g.lineTo(s*.9,-s*.39);g.lineTo(s*.16,-s*.26);g.fill();g.strokeStyle=rim;g.lineWidth=1;g.strokeRect(-s*.2,-s*.48,s*.36,s*.24);g.restore()}
const HORSE={h:.5,rx:.42,ry:.2,collo:[.24,-.55],testa:[.2,.1,.3],coda:[.3,1.3,.03],zl:.06,orecchie:true};
return{
disegna(k,t,st,cam){const{g,W,H}=k;
  k.sky([[0,'#02041a'],[.6,'#0a1236'],[1,'#26264a']],.64);k.stars(t,360,.62,cam(.04),460,1);k.milkyWay(cam(.04),461,.09);
  /* il Drago, con Thuban e l'Occhio di Gatto */
  const DX=W*.56+cam(.04),DY=H*.1,ds=H*.42;drago(k,DX,DY,ds,t,.5+.5*k.sm(1,6,st));
  const th=[DX+DRAGO[6][0]*ds,DY+DRAGO[6][1]*ds],cat=[DX+DRAGO[3][0]*ds+H*.05,DY+DRAGO[3][1]*ds+H*.02],l1=k.sm(13.4,15,st),l2=k.sm(2,4,st)*(1-k.sm(12,13.4,st))+k.sm(15,17,st);
  g.save();g.setLineDash([5,5]);g.lineWidth=1.5;if(l1>0){g.globalAlpha=l1;g.strokeStyle='rgba(255,210,122,.9)';g.beginPath();g.arc(th[0],th[1],H*.035,0,k.TAU);g.stroke();g.setLineDash([]);k.text('Thuban',th[0]+H*.045,th[1]+H*.01,`600 ${H*.024}px Manrope,system-ui,sans-serif`,'#ffd27a',l1)}
  g.setLineDash([5,5]);if(l2>0){g.globalAlpha=l2;g.strokeStyle='rgba(143,211,255,.9)';g.beginPath();g.arc(cat[0],cat[1],H*.03,0,k.TAU);g.stroke();g.setLineDash([]);k.text('Occhio di Gatto',cat[0]+H*.04,cat[1]+H*.01,`600 ${H*.024}px Manrope,system-ui,sans-serif`,'#8fd3ff',l2)}g.restore();
  g.fillStyle='#e8f4ff';g.beginPath();g.arc(cat[0],cat[1],1.6,0,k.TAU);g.fill();
  k.ridge(x=>.62-.03*Math.sin(x*2+1)-.01*Math.sin(x*9),'#12142a',cam(.12));
  k.water(.64,.7,'#1a2244','#0a0e22',st,'200,210,255',14,.15);
  g.fillStyle='#0f0d14';g.fillRect(0,H*.7,W,H*.3);
  /* il campo: tende, carri, cavalli, fuochi */
  for(let i=0;i<9;i++){const x=W*(.3+i*.08)+cam(.3),y=H*(.72+.01*(i%2)),s=H*(.05+.01*(i%3));g.fillStyle='#16131c';g.beginPath();g.moveTo(x-s,y);g.lineTo(x,y-s*.9);g.lineTo(x+s,y);g.fill();g.strokeStyle='rgba(255,170,100,.35)';g.lineWidth=1;g.beginPath();g.moveTo(x,y-s*.9);g.lineTo(x+s,y);g.stroke()}
  for(const[x,y,s]of[[.5,.79,.09],[.72,.8,.08]]){const fx=W*x+cam(.4),fy=H*y,f=.85+.15*Math.sin(t*9+x*20);g.save();g.globalCompositeOperation='lighter';k.glow(fx,fy-H*.02,H*s*1.4*f,'255,150,60',.45);for(let i=0;i<3;i++){const ph=t*2.7+i+x*9,hh=H*(.03+.01*Math.sin(ph*1.7));g.fillStyle=`rgba(255,${170+20*i},80,.6)`;g.beginPath();g.moveTo(fx-H*.01+i*H*.008,fy);g.quadraticCurveTo(fx-H*.012+i*H*.008+Math.sin(ph)*H*.004,fy-hh*.6,fx-H*.006+i*H*.008,fy-hh);g.quadraticCurveTo(fx-H*.003+i*H*.008,fy-hh*.5,fx+i*H*.008,fy);g.fill()}g.restore()}
  for(const[dx,d]of[[-.07,1],[.07,-1]])k.umano(W*.5+cam(.4)+dx*H,H*.8,H*.11,t,{dir:d,seduto:1,china:.15,a1:[.9,.5],a2:[1.1,.4],veste:.5,col:'#141018',rim:'rgba(255,170,100,.85)'});
  carro(k,W*.86+cam(.5),H*.86,H*.3,t,'#110e14','rgba(255,170,100,.5)',-1);for(let i=0;i<2;i++)k.beast(W*.95+cam(.5)+i*H*.04,H*.86-i*H*.005,H*.16,i*.8+Math.sin(t*.6+i)*.2,HORSE,'#121016','rgba(255,170,100,.5)',1);
  carro(k,W*.32+cam(.5),H*.84,H*.24,t,'#110e14','rgba(255,170,100,.4)',1);
  /* il messaggero con la tavoletta d'argento */
  const m=k.sm(7,10,st),mx=W*(1.05-.38*k.ease(k.sm(7,16,st)))+cam(.55);if(m>0){const r=k.umano(mx,H*.93,H*.2,t,{dir:-1,passo:st*2.6,cammina:.7*(1-k.sm(15,16.5,st)),a1:[.3,.2],a2:[1.6,.6],veste:.9,col:'#16121a',rim:'rgba(220,230,255,.85)'});
    g.fillStyle='#c8ccd8';g.fillRect(r.mano2[0]-H*.03,r.mano2[1]-H*.05,H*.035,H*.045);g.save();g.globalCompositeOperation='lighter';k.glow(r.mano2[0]-H*.012,r.mano2[1]-H*.028,H*.07,'210,225,255',.5*m);g.restore()}
  g.fillStyle='#08070c';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.95);g.bezierCurveTo(W*.3,H*.93,W*.6,H*.96,W,H*.94);g.lineTo(W,H);g.fill();
  g.save();g.globalAlpha=.3;g.globalCompositeOperation='lighter';k.motes(t,st,40,'255,180,110',462,1,.8);g.restore()},
primoPiano(k,t,st,cam){}
}})();
window.PORTALE.prec='45_laguna_trifida';window.PORTALE.succ='47_sh2_140';
