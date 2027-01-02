/* Motore comune dei video di "Portali di Luce" (vedi ../STILE.md).
   Ogni portale definisce window.PORTALE (testi e numeri) e window.SCENA ({disegna, primoPiano?}).
   Fasi: foto che respira 0–8 · stelle spente 8–15 · contatore 15–27 · dove 27–31 · scena 31–51 · frase 51–57 · invito 57–59,5 */
(function(){
const P=window.PORTALE,S=window.SCENA||{},IN=P.incontro||null,E=IN?IN.durata||30:0,DUR=59.5+E;
/* Con la clip filmata (P.clip) dalla foto si passa direttamente alla scena: il tratto SA–SB (contatore e mappa) non esiste.
   t è il tempo interno del montaggio, T quello che si vede: disp(t)=T, inte(T)=t. */
const SA=15.2,SB=30.2,SALTO=P.clip?SB-SA:0,disp=t=>!SALTO||t<=SA?t:Math.max(SA,t-SALTO),inte=T=>!SALTO||T<SA?T:T+SALTO,DT=DUR-SALTO;
const app=document.getElementById('app');
/* nella mostra (viaggio di Lux) il video è dentro un riquadro: parte da solo, riempie lo spazio e alla fine lo dice alla mostra */
const MOSTRA=new URLSearchParams(location.search).has('mostra')&&window.parent!==window;if(MOSTRA)document.documentElement.classList.add('in-mostra');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CHAPS=[[0,'La foto'],[8.3,'Stelle spente'],...(SALTO?[]:[[15,'Indietro'],[27.2,P.dove&&P.dove.capitolo||'Dove']]),[31,P.capScena||'La scena'],...(IN?[[51,IN.capitolo||'L’incontro']]:[]),[51.4+E,'La frase']];
app.innerHTML=`<div class="top"><h1>Portale ${esc(P.n)} · ${esc(P.nome)}</h1><nav><a href="../index.html">Tutti i portali</a>${P.prec?`<a href="../${esc(P.prec)}/index.html">← ${esc(P.prec.slice(0,2))}</a>`:''}${P.succ?`<a href="../${esc(P.succ)}/index.html">${esc(P.succ.slice(0,2))} →</a>`:''}</nav></div>
<p class="sub">${esc(P.sottotitolo||'')}</p>
<div class="frame" id="frame"><canvas id="cv" aria-label="Video del portale ${esc(P.n)}"></canvas><button class="start" id="start" type="button"><span><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>Guarda il video · ${Math.round(DT)} s</span></button><button class="fs" id="fs" type="button" aria-label="Schermo intero" title="Schermo intero (F)"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="apri" d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><path class="chiudi" d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg></button></div>
<div class="bar"><button class="b" id="play" type="button" aria-label="Riproduci">▶</button><button class="b" id="again" type="button">Dall'inizio</button><div class="track"><input id="seek" type="range" min="0" max="${DT}" step="0.01" value="0" aria-label="Posizione nel video"></div><span class="time" id="time">0:00 / ${Math.floor(DT/60)}:${String(Math.floor(DT%60)).padStart(2,"0")}</span><button class="b" id="snd" type="button" aria-pressed="true">Audio sì</button><button class="b" id="recb" type="button">Registra video</button></div>
<div class="chap" id="chap"></div>
<p class="rec" id="rec">«Registra video» riproduce il filmato in tempo reale e ne salva un file (MP4 o WebM, secondo il browser). Tieni la pagina in primo piano durante la registrazione.</p>
<section class="facts"><div><h2>Che cosa si vede</h2><ul>${(P.scienza||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><h2>Verifiche</h2><ul>${(P.verifiche||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></section>`;

const img0=new Image(),img1=new Image();img0.src=P.asset+'foto.jpg';img1.src=P.asset+'starless.jpg';
const cv=document.getElementById('cv'),g=cv.getContext('2d');
let W=1800,H=1166,k=null;
function size(){const ar=img0.naturalWidth?img0.naturalWidth/img0.naturalHeight:(P.aspetto||1.5);if(ar>=1){W=1800;H=Math.round(1800/ar)}else{H=1800;W=Math.round(1800*ar)}cv.width=W;cv.height=H;document.getElementById('frame').style.aspectRatio=W+'/'+H;if(ar<1)document.getElementById('frame').style.maxWidth=Math.round(78*ar)+'vh';k=KIT(g,W,H)}
size();
const {cl,lerp,sm,win,ease,SANS,SERIF}=k;
const F={x:P.fuoco[0],y:P.fuoco[1]},ZM=P.zoom||3.5;
const fmtA=n=>n<1e6?Math.round(n).toLocaleString('it-IT')+' anni':(n/1e6).toLocaleString('it-IT',{maximumFractionDigits:1})+' milioni di anni';
const yearTxt=y=>y>0?String(y):(-y).toLocaleString('it-IT')+' a.C.';
/* tappe del contatore: y = anno di calendario, a = anni fa */
const MILES=[{y:1969,t:'Il primo passo sulla Luna'},{y:1846,t:'Viene scoperto Nettuno'},{y:1676,t:'Rømer misura la velocità della luce'},{y:1609,t:'Galileo punta il cannocchiale al cielo'},{y:1054,t:'Gli astronomi cinesi vedono la «stella ospite»'},{y:79,t:'Il Vesuvio seppellisce Pompei'},{y:-20,t:'Roma, l’età di Augusto'},{y:-2560,t:'In Egitto si alza la Grande Piramide'},{y:-3230,t:'Ötzi cammina sulle Alpi'},{a:11700,t:'Finisce l’ultima era glaciale'},{a:40000,t:'Gli ultimi Neanderthal'},{a:300000,t:'I primi Homo sapiens'},{a:2.6e6,t:'I primi strumenti di pietra'},{a:66e6,t:'L’asteroide: fine dei dinosauri'},{a:233e6,t:'I primi dinosauri'},{a:252e6,t:'La Grande Estinzione'}].map(m=>({a:m.a!=null?m.a:P.scattoAnno-m.y,t:m.t})).filter(m=>m.a<P.anniFa*.97).sort((a,b)=>a.a-b.a);
MILES.push({a:P.anniFa,t:P.arrivo,fine:true});

/* ---------- 1-2 ---------- */
function zoomAt(t){const z1=1+(ZM-1)*.32;let z=t<8?1+(z1-1)*ease(cl(t/8)):z1+(ZM-z1)*ease(cl((t-8)/7.5));return z*(1+.012*Math.sin(t*.8))}
function drawImg(im,z,al){if(!im.complete||!im.naturalWidth)return;const iw=im.naturalWidth,ih=im.naturalHeight,sw=iw/z,sh=ih/z,q=sm(1,Math.min(3.5,ZM),z);let cx=lerp(iw/2,F.x*iw,q),cy=lerp(ih/2,F.y*ih,q);cx=cl(cx,sw/2,iw-sw/2);cy=cl(cy,sh/2,ih-sh/2);g.globalAlpha=al;g.drawImage(im,cx-sw/2,cy-sh/2,sw,sh,0,0,W,H);g.globalAlpha=1;return{sx:(F.x*iw-(cx-sw/2))/sw*W,sy:(F.y*ih-(cy-sh/2))/sh*H}}
function caption(t,a,b,s){const al=win(t,a,b,.7,.7);if(al<=0)return;g.font=`400 ${H*.034}px ${SANS}`;const ls=k.wrap(s,W*.8),y0=H*.9-(ls.length-1)*H*.048;g.save();g.globalAlpha=al*.6;const gr=g.createLinearGradient(0,H*.7,0,H);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.85)');g.fillStyle=gr;g.fillRect(0,H*.7,W,H*.3);g.restore();ls.forEach((l,i)=>k.text(l,W/2,y0+i*H*.048,`400 ${H*.034}px ${SANS}`,'#f4f1ea',al,'center'))}
function photo(t){if(SALTO&&t>=SB)t=SA+(t-SB);if(SALTO&&t>SA+1.6)return;const a=sm(0,1.4,t)*(SALTO?1:1-sm(14,16,t));if(a<=0)return;const z=zoomAt(t)*(SALTO?1+1.3*Math.pow(cl((t-13.8)/2.8),3):1),s=P.spegni===false?0:sm(8.6,12.6,t);const p=drawImg(img1,z,a)||{sx:W/2,sy:H/2};drawImg(img0,z,a*(1-s));
  const gl=sm(11.5,15.2,t)*(1-sm(16.5,17.5,t));if(gl>0){g.save();g.globalCompositeOperation='lighter';const r=H*(.08+.25*gl),gr=g.createRadialGradient(p.sx,p.sy,0,p.sx,p.sy,r);gr.addColorStop(0,`rgba(255,244,220,${.9*gl})`);gr.addColorStop(.25,`rgba(190,215,255,${.35*gl})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
  const pa=win(t,.8,7.6,.8,.8);if(pa>0){const s0=Math.min(W,H*1.5)/1800,fs=H*.058*Math.min(1,s0*1.5);k.scrim(0,0,W*.62,H*.36,pa*.55);g.font=`600 ${fs}px ${SERIF}`;const nl=k.wrap(P.nome,W*.88);
    k.text('Portale '+P.n,W*.05,H*.095,`600 ${H*.026}px ${SANS}`,'#8fd3ff',pa);nl.forEach((l,i)=>k.text(l,W*.05,H*.165+i*fs*1.05,`600 ${fs}px ${SERIF}`,'#f4f1ea',pa));const y2=H*.165+(nl.length-1)*fs*1.05;
    k.text(P.costellazione+' · '+P.distanza,W*.05,y2+H*.05,`400 ${H*.028}px ${SANS}`,'#f4f1ea',pa);g.font=`400 ${H*.026}px ${SANS}`;k.wrap('Scatto '+P.scatto+(P.osservatorio?' · '+P.osservatorio:''),W*.9).forEach((l,i)=>k.text(l,W*.05,y2+H*.093+i*H*.036,`400 ${H*.026}px ${SANS}`,'#a9a6b8',pa))}
  caption(t,8.8,12.6,P.stelle[0]);caption(t,12.9,16.2,P.stelle[1])}

/* ---------- 3 ---------- */
k.seed(11);const STREAK=Array.from({length:190},()=>({a:k.rnd()*Math.PI*2,o:k.rnd(),v:.25+k.rnd()*.6,w:.6+k.rnd()*1.8}));
const L10=Math.log10(P.anniFa+1);
function counter(t){if(SALTO)return;const a=sm(14.6,15.8,t)*(1-sm(27.3,28.6,t));if(a<=0)return;const p=cl((t-15.5)/11),yrs=p<=0?0:Math.pow(10,L10*p)-1;const cx=W/2,cy=H*.46,R=Math.hypot(W,H)*.6,warm=sm(.7,1,p),fs=Math.min(H*.12,W*.075);
  g.save();g.globalAlpha=a;g.globalCompositeOperation='lighter';for(const s of STREAK){const ph=(s.o+(t-15)*s.v*(.4+1.4*Math.sin(Math.PI*cl(p*1.05))))%1,r0=ph*ph*R,len=R*(.02+.12*ph*(1-Math.abs(p-.55)));g.strokeStyle=`rgba(${lerp(200,255,warm)|0},${lerp(225,205,warm)|0},${lerp(255,150,warm)|0},${.55*ph})`;g.lineWidth=s.w*(1+ph*2);g.beginPath();g.moveTo(cx+Math.cos(s.a)*r0,cy+Math.sin(s.a)*r0);g.lineTo(cx+Math.cos(s.a)*(r0+len),cy+Math.sin(s.a)*(r0+len));g.stroke()}
  const gr=g.createRadialGradient(cx,cy,0,cx,cy,H*.22);gr.addColorStop(0,'rgba(255,244,220,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore();
  g.save();g.globalAlpha=a*.55;g.fillStyle='#03030a';g.fillRect(0,H*.28,W,H*.42);g.restore();
  if(P.luce){/* Parte VIII: la luce è partita da ore o minuti; poi il salto alla storia */const L=P.luce,p1=ease(cl((t-15.5)/5)),sw=sm(21.4,22.4,t),v=L.n*p1,num=L.n<10?v.toLocaleString('it-IT',{minimumFractionDigits:1,maximumFractionDigits:1}):Math.round(v).toLocaleString('it-IT');
    g.save();g.globalAlpha=1-sw;k.text(p1<1?'La luce è partita':L.etichetta||'La luce è partita',cx,H*.36,`600 ${H*.03}px ${SANS}`,'#8fd3ff',a,'center');k.text('− '+(p1<1?num+' '+L.unita:L.testo),cx,H*.5,`700 ${fs}px ${SANS}`,'#f4f1ea',a,'center');k.text(L.nota||'prima dello scatto',cx,H*.565,`400 ${H*.032}px ${SANS}`,'#a9a6b8',a,'center');g.restore();
    if(sw>0){g.save();g.globalAlpha=sw;k.text(L.ponte||'Ma la sua storia comincia prima',cx,H*.36,`600 ${H*.03}px ${SANS}`,'#8fd3ff',a,'center');k.text(P.dataArrivo,cx,H*.5,`700 ${fs}px ${SANS}`,'#f4f1ea',a,'center');k.text(P.arrivo,cx,H*.7,`600 ${H*.032}px ${SANS}`,'#ffd27a',a,'center');g.restore()}return}
  k.text(p<1?'Indietro nel tempo':P.etichettaArrivo,cx,H*.36,`600 ${H*.03}px ${SANS}`,'#8fd3ff',a,'center');
  if(P.anniFa>=1e5){k.text('− '+Math.round(yrs).toLocaleString('it-IT'),cx,H*.5,`700 ${fs}px ${SANS}`,'#f4f1ea',a,'center');k.text('anni',cx,H*.565,`400 ${H*.032}px ${SANS}`,'#a9a6b8',a,'center')}
  else{const y=Math.round(P.scattoAnno-yrs);k.text(p>=1&&P.dataArrivo?P.dataArrivo:yearTxt(y<=0?y-1:y),cx,H*.5,`700 ${fs}px ${SANS}`,'#f4f1ea',a,'center');k.text(fmtA(yrs)+' fa',cx,H*.565,`400 ${H*.032}px ${SANS}`,'#a9a6b8',a,'center')}
  let j=-1;MILES.forEach((m,i)=>{if(yrs>=m.a*.999)j=i});for(let i=Math.max(0,j-2);i<=j;i++){const m=MILES[i],age=j-i,al=a*(age===0?1:age===1?.45:.18);k.text((m.fine?'':fmtA(m.a)+' fa · ')+m.t,cx,H*(.7-.048*age),`${age===0?600:400} ${H*(age===0?.032:.026)}px ${SANS}`,m.fine?'#ffd27a':'#f4f1ea',al,'center')}}

/* ---------- 4: dove siamo ---------- */
function proj(lon,lat,l0,p0){const r=Math.PI/180;lon*=r;lat*=r;l0*=r;p0*=r;const x=Math.cos(lat)*Math.sin(lon-l0),y=Math.cos(p0)*Math.sin(lat)-Math.sin(p0)*Math.cos(lat)*Math.cos(lon-l0),c=Math.sin(p0)*Math.sin(lat)+Math.cos(p0)*Math.cos(lat)*Math.cos(lon-l0);if(c<0){const n=Math.hypot(x,y)||1;return[x/n,-y/n,false]}return[x,-y,true]}
const dens=poly=>{const o=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];for(let j=0;j<6;j++)o.push([lerp(a[0],b[0],j/6),lerp(a[1],b[1],j/6)])}return o};
const PANG=dens(MONDO.pangea),TERRE=MONDO.terre.map(dens);
function pin(bx,by,t,lab,al){const pu=.5+.5*Math.sin(t*5);g.fillStyle='#ffd27a';g.beginPath();g.arc(bx,by,H*.009,0,7);g.fill();g.strokeStyle=`rgba(255,210,122,${.8-.6*pu})`;g.lineWidth=2;g.beginPath();g.arc(bx,by,H*(.015+.02*pu),0,7);g.stroke();g.font=`600 ${H*.026}px ${SANS}`;const right=bx+g.measureText(lab).width+H*.04<W*.96;k.text(lab,right?bx+H*.03:bx-H*.03,by+H*.05,`600 ${H*.026}px ${SANS}`,'#ffd27a',al,right?'left':'right')}
function dove(t){const D=P.dove;if(!D||SALTO)return;const a=sm(27.2,28.3,t)*(1-sm(30.9,31.6,t));if(a<=0)return;const zin=ease(sm(30.1,31.5,t));g.save();g.globalAlpha=a;
  if(D.tipo==='globo'){const l0=lerp(D.lon0+7,D.lon0-7,cl((t-27)/4)),p0=D.lat0||12,B=proj(D.punto[0],D.punto[1],l0,p0);const R=H*.3*(1+5*zin),cx=W/2-B[0]*R*zin,cy=H*.5-B[1]*R*zin;
    const oc=g.createRadialGradient(cx-R*.3,cy-R*.3,R*.1,cx,cy,R);oc.addColorStop(0,'#1d4f86');oc.addColorStop(1,'#071a33');g.fillStyle=oc;g.beginPath();g.arc(cx,cy,R,0,7);g.fill();g.save();g.clip();
    g.strokeStyle='rgba(143,211,255,.12)';g.lineWidth=1;for(let lo=-180;lo<180;lo+=30){g.beginPath();for(let la=-90;la<=90;la+=5){const q=proj(lo,la,l0,p0);if(q[2])g.lineTo(cx+q[0]*R,cy+q[1]*R);else g.moveTo(cx+q[0]*R,cy+q[1]*R)}g.stroke()}
    const polys=D.terre==='pangea'?[PANG]:TERRE;const ld=g.createRadialGradient(cx-R*.2,cy-R*.3,R*.1,cx,cy,R);ld.addColorStop(0,'#d8a865');ld.addColorStop(.7,'#9d6b3e');ld.addColorStop(1,'#5a4a2a');g.fillStyle=ld;
    for(const poly of polys){const Q=poly.map(d=>proj(d[0],d[1],l0,p0));if(!Q.some(q=>q[2]))continue;g.beginPath();Q.forEach((q,i)=>i?g.lineTo(cx+q[0]*R,cy+q[1]*R):g.moveTo(cx+q[0]*R,cy+q[1]*R));g.closePath();g.fill()}
    const sh=g.createRadialGradient(cx-R*.35,cy-R*.35,R*.2,cx,cy,R*1.05);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,10,.6)');g.fillStyle=sh;g.fillRect(cx-R,cy-R,2*R,2*R);g.restore();
    for(const[s,lo,la,c]of D.nomi||[]){const q=proj(lo,la,l0,p0);if(q[2])k.text(s,cx+q[0]*R,cy+q[1]*R,`600 ${H*.028}px ${SANS}`,c||'#fff3dc',a*(1-zin),'center')}
    pin(cx+B[0]*R,cy+B[1]*R,t,D.etichetta,a*(1-zin))}
  else{const[x0,y0,x1,y1]=D.box,lc=(y0+y1)/2,kx=Math.cos(lc*Math.PI/180),sc=Math.min(W*.9/((x1-x0)*kx),H*.8/(y1-y0))*(1+.06*cl((t-27)/4))*(1+6*zin);const mx=(x0+x1)/2,my=lc;
    let px=W/2+(D.punto[0]-mx)*kx*sc,py=H*.52-(D.punto[1]-my)*sc;const ox=(W/2-px)*zin,oy=(H*.5-py)*zin;const X=lo=>W/2+(lo-mx)*kx*sc+ox,Y=la=>H*.52-(la-my)*sc+oy;px+=ox;py+=oy;
    const oc=g.createLinearGradient(0,0,0,H);oc.addColorStop(0,'#0f3a66');oc.addColorStop(1,'#061a33');g.fillStyle=oc;g.fillRect(0,0,W,H);
    g.strokeStyle='rgba(143,211,255,.1)';g.lineWidth=1;const st=(x1-x0)>60?20:(x1-x0)>20?10:5;for(let lo=Math.ceil(x0/st)*st-st*4;lo<=x1+st*4;lo+=st){g.beginPath();g.moveTo(X(lo),0);g.lineTo(X(lo),H);g.stroke()}for(let la=Math.ceil(y0/st)*st-st*4;la<=y1+st*4;la+=st){g.beginPath();g.moveTo(0,Y(la));g.lineTo(W,Y(la));g.stroke()}
    g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=20;g.fillStyle=D.vecchia?'rgba(201,169,120,.92)':'#c9a978';for(let pass=0;pass<2;pass++){if(pass)g.shadowColor='rgba(0,0,0,0)';for(const poly of TERRE){g.beginPath();poly.forEach((d,i)=>i?g.lineTo(X(d[0]),Y(d[1])):g.moveTo(X(d[0]),Y(d[1])));g.closePath();g.fill()}}g.restore();
    g.fillStyle='#0d3158';for(const poly of MONDO.acque){g.beginPath();poly.forEach((d,i)=>i?g.lineTo(X(d[0]),Y(d[1])):g.moveTo(X(d[0]),Y(d[1])));g.closePath();g.fill()}
    for(const[s,lo,la,c]of D.nomi||[])k.text(s,X(lo),Y(la),`600 ${H*.026}px ${SANS}`,c||'#3b2a1a',a*(1-zin),'center',false);
    pin(px,py,t,D.etichetta,a*(1-zin))}
  k.text(D.titolo,W/2,H*.1,`600 ${H*.04}px ${SERIF}`,'#f4f1ea',a*(1-zin),'center');if(D.nota)k.text(D.nota,W/2,H*.95,`400 ${H*.024}px ${SANS}`,'#d9d4e8',a*(1-zin),'center');g.restore()}

/* ---------- clip filmata (facoltativa): P.clip={file,x,audio,volume} ----------
   La clip (generata in Google Flow e portata a 21 s) prende il posto della scena disegnata; Rigel e Lux sono già dentro.
   x = punto del quadro da tenere al centro del ritaglio (0–1), oppure [da,a] per una panoramica lenta.
   Se il file non si carica si torna da soli alla scena disegnata. */
const CL=typeof P.clip==='string'?{file:P.clip}:(P.clip||null),CT=30.7;let vid=null,clipOn=null;
if(CL){vid=document.createElement('video');vid.muted=vid.defaultMuted=true;vid.playsInline=true;vid.setAttribute('playsinline','');vid.preload='auto';vid.src=CL.file;vid.addEventListener('seeked',()=>{if(!playing&&inte(T)>CT-.5)render(T)});vid.addEventListener('loadeddata',()=>{if(!playing&&inte(T)>CT-.5)render(T)})}
function clipSync(t){if(!vid)return;if(t<CT-.2||t>53.2){clipOn=null;if(!vid.paused&&vid.primed!==1)vid.pause();if(t<CT-.2&&vid.readyState>1&&vid.currentTime>.05&&vid.primed!==1)vid.currentTime=0;return}
  const vt=cl(t-CT,0,Math.max(0,(vid.duration||21)-.06));if(playing){if(vid.paused&&!vid.ended&&vt<(vid.duration||21)-.1)vid.play().catch(()=>{});if(Math.abs(vid.currentTime-vt)>.3)vid.currentTime=vt}
  else{vid.pause();if(Math.abs(vid.currentTime-vt)>.05&&!vid.seeking)vid.currentTime=vt}}
function drawClip(t){const vw=vid.videoWidth,vh=vid.videoHeight,ar=W/H,q=cl((t-CT)/21),z=1+.05*ease(q),fx=Array.isArray(CL.x)?lerp(CL.x[0],CL.x[1],ease(q)):(CL.x==null?.5:CL.x);let sw=vw,sh=vw/ar;if(sh>vh){sh=vh;sw=vh*ar}sw/=z;sh/=z;
  g.drawImage(vid,cl(fx*vw-sw/2,0,vw-sw),cl((CL.y==null?.5:CL.y)*vh-sh/2,0,vh-sh),sw,sh,0,0,W,H)}

/* ---------- clip successive ----------
   P.clip.poi=[{file,audio,x,da,epoca}]  altre clip dentro la scena («epoca» cambia la data scritta sotto); «da» = secondi dall'inizio della scena (0–21)
   P.incontro.clip={…} o [{…,da}]        clip dell'incontro; «da» = secondi dall'inizio dell'incontro (la prima di solito parte da 0: se ha «da», prima si vede l'incontro disegnato)
   Ognuna entra in dissolvenza e, quando finisce, resta sull'ultimo fotogramma finché non arriva la successiva. */
const lista=v=>v?[].concat(v):[],CX=[];
lista(CL&&CL.poi).forEach((c,i,a)=>CX.push({...c,atto:0,da:31+c.da,a:a[i+1]?32.6+a[i+1].da:(IN?52.6:999)}));
lista(CL&&IN&&IN.clip).forEach((c,i,a)=>CX.push({...c,atto:1,da:i||c.da?51+(c.da||0):50.4,a:a[i+1]?52.8+a[i+1].da:53.4+E}));
const XIN=CX.filter(c=>c.atto);let xIn=null;
CX.forEach(c=>{const v=c.v=document.createElement('video');v.muted=v.defaultMuted=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.src=c.file;const r=()=>{if(!playing&&inte(T)>c.da-.5)render(T)};v.addEventListener('seeked',r);v.addEventListener('loadeddata',r)});
function syncX(t){for(const c of CX){const v=c.v;if(t<c.da-.2||t>c.a+.2){if(!v.paused&&v.primed!==1)v.pause();if(t<c.da-.2&&v.readyState>1&&v.currentTime>.05&&v.primed!==1)v.currentTime=0;continue}
  const D=v.duration||21,vt=cl(t-c.da,0,Math.max(0,D-.06));if(playing){if(v.paused&&!v.ended&&vt<D-.1)v.play().catch(()=>{});if(Math.abs(v.currentTime-vt)>.3)v.currentTime=vt}else{v.pause();if(Math.abs(v.currentTime-vt)>.05&&!v.seeking)v.currentTime=vt}}}
function drawX(t,atto){for(const c of CX){if(c.atto!==atto||t<c.da||t>c.a||c.v.readyState<2)continue;const v=c.v,vw=v.videoWidth,vh=v.videoHeight,ar=W/H,q=cl((t-c.da)/(c.a-c.da)),z=1+.07*ease(q),fx=Array.isArray(c.x)?lerp(c.x[0],c.x[1],ease(q)):(c.x==null?.5:c.x);let sw=vw,sh=vw/ar;if(sh>vh){sh=vh;sw=vh*ar}sw/=z;sh/=z;
  g.save();g.globalAlpha=sm(c.da,c.da+1.6,t);g.drawImage(v,cl(fx*vw-sw/2,0,vw-sw),cl((c.y==null?.5:c.y)*vh-sh/2,0,vh-sh),sw,sh,0,0,W,H);g.restore()}}

/* ---------- 5: scena ---------- */
const C=Object.assign({x:.4,u:.5,y:1.03,lux:.33,forma:0},P.personaggi||{});
function scene(t){clipSync(t);const a=sm(30.7,31.6,t);if(a<=0)return;if(clipOn===null)clipOn=!!(vid&&vid.readyState>1);if(!playing&&vid&&vid.readyState>1)clipOn=true;if(clipOn)return sceneClip(t,a);const st=t-31,cam=f=>lerp(.02,-.02,cl(st/26))*W*f;g.save();g.globalAlpha=a;
  if(S.disegna)S.disegna(k,t,st,cam);
  if(C.x!=null&&!C.nascosti){const ox=W*C.x+cam(1),u=H*C.u;k.orion(ox,H*C.y,u,t,C);k.lux(ox+u*C.lux,H*C.y-u*.74,u,t,C.forma)}
  if(S.primoPiano)S.primoPiano(k,t,st,cam);g.restore();
  const capA=win(t,32.6,51.4,.8,.8);if(capA>0){k.scrim(0,0,W*.6,H*.34,.65*capA);k.text(P.epoca,W*.05,H*.09,`600 ${H*.026}px ${SANS}`,'#8fd3ff',capA)}
  const fs=Math.min(H*.036,W*.04),cw=W<H?W*.88:W*.5;(P.didascalie||[]).forEach((c,i)=>{const t0=33+i*6.2,al=win(t,t0,t0+5.8,.7,.7);if(al<=0)return;g.font=`400 ${fs}px ${SANS}`;k.wrap(c,cw).forEach((l,j)=>k.text(l,W*.05,H*.15+j*fs*1.45,`400 ${fs}px ${SANS}`,'#f4f1ea',al))})}
function sceneClip(t,a){g.save();g.globalAlpha=a;drawClip(t);g.restore();drawX(t,0);
  const al0=win(t,32.6,51.2,.8,.8),fs=Math.min(H*.036,W*.04);if(al0>0){g.save();g.globalAlpha=al0*.8;const gr=g.createLinearGradient(0,H*.66,0,H);gr.addColorStop(0,'rgba(3,3,10,0)');gr.addColorStop(.55,'rgba(3,3,10,.6)');gr.addColorStop(1,'rgba(3,3,10,.88)');g.fillStyle=gr;g.fillRect(0,H*.66,W,H*.34);g.restore()}
  const ep=CX.reduce((v,c)=>!c.atto&&c.epoca&&t>=c.da?c.epoca:v,P.epoca);(P.didascalie||[]).forEach((c,i)=>{const t0=33+i*6.1,al=win(t,t0,t0+5.8,.7,.7);if(al<=0)return;g.font=`400 ${fs}px ${SANS}`;const ls=k.wrap(c,W*.86),y0=H*.935-(ls.length-1)*fs*1.4;k.text(ep,W/2,y0-fs*1.65,`600 ${H*.025}px ${SANS}`,'#8fd3ff',al,'center');ls.forEach((l,j)=>k.text(l,W/2,y0+j*fs*1.4,`400 ${fs}px ${SANS}`,'#f4f1ea',al,'center'))})}
function ending(t){const d=sm(51.3,53,t)*.62+sm(56.2,57.6,t)*.38;if(d>0){g.fillStyle=`rgba(3,3,10,${d})`;g.fillRect(0,0,W,H)}
  const q1=win(t,51.8,56.6,.8,.7),q2=win(t,53.4,56.6,.8,.7),fs=Math.min(H*.058,W*.042);
  const line=(s,y,col,al)=>{g.font=`italic 400 ${fs}px ${SERIF}`;k.wrap(s,W*.9).forEach((l,i,arr)=>k.text(l,W/2,y+(i-(arr.length-1)/2)*fs*1.15,`italic 400 ${fs}px ${SERIF}`,col,al,'center'))};
  line(P.frase[0],H*.43,'#f4f1ea',q1);line(P.frase[1],H*.58,'#ffd27a',q2);
  const e=win(t,57.1,DUR+1,.9,.1);k.text('Continua il viaggio a pagina '+(P.pagina||'…'),W/2,H*.5,`600 ${Math.min(H*.052,W*.04)}px ${SERIF}`,'#f4f1ea',e,'center');k.text('Portali di Luce · '+P.capitolo,W/2,H*.57,`400 ${H*.028}px ${SANS}`,'#8fd3ff',e,'center')}
function flash(t){const f=sm(30.3,31,t)*(1-sm(31,32.2,t));if(f>0){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.max(W,H)*.7);gr.addColorStop(0,`rgba(255,240,205,${f})`);gr.addColorStop(1,`rgba(255,200,120,${f*.6})`);g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}}
/* ---------- 5 bis: l'incontro (solo nei portali con P.incontro, vedi STILE.md) ---------- */
const VOCI={personaggio:'#ffe7b8',ragazzo:'#cfe6ff',lux:'#ffd27a'};
function incontro(t){if(t<50.3)xIn=null;else if(xIn===null||(!playing&&!xIn))xIn=XIN.length>0&&XIN.every(c=>c.v.readyState>1);if(xIn)return incontroClip(t);const a=sm(50.6,52.4,t);if(a<=0||!S.incontro)return;const it=t-51,cam=f=>lerp(.015,-.015,cl(it/E))*W*f;g.save();g.globalAlpha=a;S.incontro(k,t,it,cam);g.restore();
  const fs=Math.min(H*.036,W*.04),cw=W<H?W*.88:W*.5;let top=0;(IN.didascalie||[]).forEach(([t0,t1,c])=>{const al=win(it,t0,t1,.7,.7);if(al<=0)return;top=Math.max(top,al);g.font=`400 ${fs}px ${SANS}`;k.wrap(c,cw).forEach((l,j)=>k.text(l,W*.05,H*.15+j*fs*1.45,`400 ${fs}px ${SANS}`,'#f4f1ea',al))});
  if(top>0){k.text(IN.epoca||P.epoca,W*.05,H*.09,`600 ${H*.026}px ${SANS}`,'#8fd3ff',top)}
  parole(it)}
function parole(it){const bs=Math.min(H*.044,W*.034);(IN.battute||[]).forEach(([t0,t1,chi,c])=>{const al=win(it,t0,t1,.5,.6);if(al<=0)return;g.save();g.globalAlpha=al*.7;const gr=g.createLinearGradient(0,H*.72,0,H);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.8)');g.fillStyle=gr;g.fillRect(0,H*.72,W,H*.28);g.restore();
    g.font=`italic 400 ${bs}px ${SERIF}`;const ls=k.wrap('«'+c+'»',W*.8);ls.forEach((l,j)=>k.text(l,W/2,H*.9-(ls.length-1-j)*bs*1.25,`italic 400 ${bs}px ${SERIF}`,VOCI[chi]||'#f4f1ea',al,'center'))});
  const Q=IN.citazione;if(Q){const al=win(it,Q.t0,Q.t1,1.2,1.2);if(al>0){g.fillStyle=`rgba(3,3,10,${.72*al})`;g.fillRect(0,0,W,H);const qs=Math.min(H*.05,W*.04);g.font=`italic 400 ${qs}px ${SERIF}`;const ls=k.wrap('«'+Q.testo+'»',W*.78);const y0=H*.46-(ls.length-1)*qs*.62;
    ls.forEach((l,j)=>k.text(l,W/2,y0+j*qs*1.25,`italic 400 ${qs}px ${SERIF}`,'#f4f1ea',al,'center'));k.text(Q.fonte,W/2,y0+ls.length*qs*1.25+H*.04,`600 ${H*.028}px ${SANS}`,'#ffd27a',al,'center')}}}
/* l'incontro con le clip: le didascalie stanno in basso, al centro, come nella scena */
function incontroClip(t){const it=t-51;
  /* se la prima clip non parte da 0, fino ad allora si vede l'incontro disegnato */
  if(S.incontro&&XIN[0].da>51&&t<XIN[0].da+1.8){g.save();g.globalAlpha=sm(50.6,52.4,t);S.incontro(k,t,it,f=>lerp(.015,-.015,cl(it/E))*W*f);g.restore()}
  drawX(t,1);const fs=Math.min(H*.036,W*.04);
  (IN.didascalie||[]).forEach(([t0,t1,c])=>{const al=win(it,t0,t1,.7,.7);if(al<=0)return;g.save();g.globalAlpha=al*.8;const gr=g.createLinearGradient(0,H*.66,0,H);gr.addColorStop(0,'rgba(3,3,10,0)');gr.addColorStop(.55,'rgba(3,3,10,.6)');gr.addColorStop(1,'rgba(3,3,10,.88)');g.fillStyle=gr;g.fillRect(0,H*.66,W,H*.34);g.restore();
    g.font=`400 ${fs}px ${SANS}`;const ls=k.wrap(c,W*.86),y0=H*.935-(ls.length-1)*fs*1.4;k.text(IN.epoca||P.epoca,W/2,y0-fs*1.65,`600 ${H*.025}px ${SANS}`,'#8fd3ff',al,'center');ls.forEach((l,j)=>k.text(l,W/2,y0+j*fs*1.4,`400 ${fs}px ${SANS}`,'#f4f1ea',al,'center'))});
  parole(it)}
function render(T){const t=inte(T);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,W,H);photo(t);counter(t);dove(t);syncX(t);if(!IN||t<52.6)scene(t);if(IN)incontro(t);flash(t);ending(t-E)}

/* ---------- audio generato (nessun file esterno) ---------- */
let AC=null,master=null,fx=null,mus=null,recDest=null,live=[],soundOn=true,NB=null;
/* musica: P.musica = 'musica.mp3' oppure {file,volume,effetti,inizio}. Con la musica gli effetti scendono (effetti, default .35). */
/* I video con la clip filmata hanno tutti la stessa musica dell'autore («Luminous Deep Space»); P.musica la sostituisce, P.musica=false la toglie.
   Quando suona, tace la musica sintetica e restano solo i rumori (stelle che si spengono, risucchio, colpo del lampo, ambiente della clip). */
const MCLIP={file:'../asset/musica/luminous_deep_space.m4a',volume:.55,effetti:.8};
const M=typeof P.musica==='string'?{file:P.musica}:(P.musica||(CL&&P.musica!==false?MCLIP:null));const MV=Object.assign({volume:.85,effetti:.35,inizio:0},M||{});let MB=null,MBp=null;
function loadMusic(){if(!M||MBp)return MBp;MBp=fetch(M.file).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>AC.decodeAudioData(b)).then(b=>{MB=b;fx.gain.value=MV.effetti;return b}).catch(()=>{MB=null;fx.gain.value=1});return MBp}
function initAudio(){if(AC)return;AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.8;const comp=AC.createDynamicsCompressor();master.connect(comp);comp.connect(AC.destination);recDest=AC.createMediaStreamDestination();comp.connect(recDest);
  fx=AC.createGain();fx.gain.value=M?MV.effetti:1;fx.connect(master);mus=AC.createGain();mus.connect(master);loadMusic();loadAmb();loadAmbX()}
/* il suono d'ambiente della clip (vento, acqua, passi…), 21 s da CT */
let AB=null;function loadAmb(){if(!CL||!CL.audio)return;fetch(CL.audio).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>AC.decodeAudioData(b)).then(b=>{AB=b;if(playing&&soundOn)startAmb(inte(T))}).catch(()=>{AB=null})}
function startAmb(off){if(!AB)return;const p1=lista(CL.poi)[0],a=CT,b=Math.min(CT+AB.duration,p1?33+p1.da:1e9);if(off>=b-.1)return;const s=Math.max(AC.currentTime+.05,AC.currentTime+.05+disp(a)-disp(off)),src=AC.createBufferSource(),gn=AC.createGain(),pos=Math.max(0,off-a),v=CL.volume==null?(MB?.9:.6):CL.volume;src.buffer=AB;src.connect(gn);gn.connect(master);gn.gain.setValueAtTime(0,s);gn.gain.linearRampToValueAtTime(v,s+(pos>0?.3:1.2));const e=s+b-a-pos;gn.gain.setValueAtTime(v,Math.max(s+1.2,e-2));gn.gain.linearRampToValueAtTime(0,Math.max(s+1.3,e));src.start(s,pos);src.stop(Math.max(s+1.4,e+.1));live.push(src)}
function loadAmbX(){CX.forEach(c=>{if(c.audio)fetch(c.audio).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>AC.decodeAudioData(b)).then(b=>{c.b=b;if(playing&&soundOn)startAmbX(inte(T),c)}).catch(()=>{})})}
function startAmbX(off,solo){for(const c of CX){if(!c.b||(solo&&solo!==c))continue;const fine=Math.min(c.a,c.da+c.b.duration);if(off>=fine-.2)continue;const n0=AC.currentTime+.05,s=Math.max(n0,n0+disp(c.da)-disp(off)),pos=Math.max(0,off-c.da),e=s+fine-c.da-pos,v=c.volume==null?(MB?.9:.6):c.volume,src=AC.createBufferSource(),gn=AC.createGain();src.buffer=c.b;src.connect(gn);gn.connect(master);gn.gain.setValueAtTime(0,s);gn.gain.linearRampToValueAtTime(v,Math.min(e-.1,s+(pos>0?.3:1.4)));gn.gain.setValueAtTime(v,Math.max(s+1.4,e-2));gn.gain.linearRampToValueAtTime(0,Math.max(s+1.5,e));src.start(s,pos);src.stop(Math.max(s+1.6,e+.1));live.push(src)}}
function startMusic(off){if(!MB)return;const s=AC.currentTime+.05,src=AC.createBufferSource(),gn=AC.createGain();src.buffer=MB;src.connect(gn);gn.connect(mus);const pos=MV.inizio+disp(off);if(pos>=MB.duration)return;
  const fin=s+(DUR-off-(off<SA?SALTO:0));gn.gain.setValueAtTime(0,s);gn.gain.linearRampToValueAtTime(MV.volume,s+(off<.5?1.5:.4));gn.gain.setValueAtTime(MV.volume,Math.max(s+.5,fin-2.5));gn.gain.linearRampToValueAtTime(0,fin);src.start(s,pos);src.stop(fin+.1);live.push(src)}
/* ---------- la colonna sonora segue l'arco del libro ----------
   Ogni portale ha un «umore» (ARCO, dallo storyboard; si può forzare con P.suono.umore).
   L'umore decide tonalità, scala, tappeto, arpeggio, battito e accordo finale; «dopo» cambia umore al momento dell'incontro
   (o alla terza didascalia), «silenzio» toglie la musica di colpo e la riporta dopo qualche secondo. */
const SC={lid:[0,2,4,6,7,9,11],mag:[0,2,4,5,7,9,11],mix:[0,2,4,5,7,9,10],dor:[0,2,3,5,7,9,10],eol:[0,2,3,5,7,8,10],fri:[0,1,3,5,7,8,10],pen:[0,2,4,7,9]};
const UMORI={
 meraviglia:{r:146.83,sc:'lid',arp:.9,av:.018,pv:.06,lp:1000,fine:[0,7,14,16,23]},
 inquietudine:{r:146.83,sc:'eol',arp:1.2,irr:.5,av:.014,pv:.05,lp:650,pulse:.05,bp:1.4,dis:1,fine:[0,7,14,17]},
 casa:{r:174.61,sc:'mag',arp:.7,av:.02,pv:.06,lp:1200,fine:[0,7,12,16,19]},
 scoperta:{r:146.83,sc:'dor',arp:.5,av:.018,pv:.055,lp:1400,fine:[0,7,12,14,19]},
 incanto:{r:164.81,sc:'lid',arp:1.1,av:.018,pv:.07,lp:900,fine:[0,7,11,16,23]},
 crescendo:{r:110,sc:'mix',arp:.42,av:.02,pv:.06,lp:1800,fine:[0,7,12,16,19,24]},
 ferita:{r:146.83,sc:'eol',arp:0,pv:.045,lp:600,pulse:.06,bp:1.2,accel:1,silenzio:1,dopo:'lamento',fine:[0,7,15,26]},
 lamento:{r:146.83,sc:'eol',arp:1.5,av:.02,pv:.05,lp:800,motivo:[4,3,2,1,2,0,-1,0,2,1,0,-2,-1,0],fine:[0,7,15,26]},
 ombra:{r:130.81,sc:'fri',arp:.85,av:.015,pv:.055,lp:700,pulse:.04,bp:1.3,dis:1,fine:[0,7,12,15]},
 speranza:{r:130.81,sc:'eol',arp:.75,av:.016,pv:.055,lp:900,dopo:'luce',fine:[0,7,12,16,19]},
 luce:{r:130.81,sc:'mag',arp:.6,av:.018,pv:.06,lp:1500,fine:[0,7,12,16,19,24]},
 svolta:{r:146.83,sc:'eol',arp:.7,av:.016,pv:.055,lp:900,dopo:'svelato',fine:[0,7,12,16,19,24]},
 svelato:{r:146.83,sc:'lid',arp:.45,av:.02,pv:.065,lp:1800,fine:[0,7,12,16,19,24]},
 nostra:{r:196,sc:'mag',arp:.5,av:.018,pv:.055,lp:1300,fine:[0,7,12,16,19]},
 armonia:{r:130.81,sc:'pen',arp:.4,av:.02,pv:.055,lp:1600,fine:[0,7,12,19,24]},
 sacro:{r:155.56,sc:'mag',arp:1.3,av:.014,pv:.07,lp:800,fine:[0,7,12,16,19,28]},
 smarrimento:{r:138.59,sc:'fri',arp:.2,irr:.8,av:.012,pv:.05,lp:2200,pulse:.06,bp:.7,dis:1,fine:[0,6,13]},
 consolazione:{r:110,sc:'eol',arp:.8,av:.016,pv:.06,lp:900,dopo:'conforto',fine:[0,7,12,16,19]},
 conforto:{r:110,sc:'mag',arp:.65,av:.018,pv:.06,lp:1300,fine:[0,7,12,16,19,24]},
 vivace:{r:146.83,sc:'mix',arp:.26,av:.016,pv:.045,lp:1700,fine:[0,7,12,16,19]},
 festa:{r:196,sc:'mag',arp:.3,av:.018,pv:.05,lp:1800,fine:[0,7,12,16,19,24]},
 trionfo:{r:146.83,sc:'lid',arp:.55,av:.018,pv:.06,lp:1300,dopo:'gloria',fine:[0,7,12,16,19,24,28]},
 gloria:{r:164.81,sc:'mag',arp:.32,av:.022,pv:.07,lp:2200,ott:2,fine:[0,7,12,16,19,24,28]},
 ritorno:{r:155.56,sc:'lid',arp:.55,av:.018,pv:.06,lp:1400,fine:[0,7,11,16,23]},
 climax:{r:164.81,sc:'mag',arp:.4,av:.02,pv:.06,lp:2000,fine:[0,7,12,16,19,24]},
 assalto:{r:130.81,sc:'fri',arp:.22,irr:.6,av:.014,pv:.06,lp:2400,pulse:.06,bp:.8,dis:1,dopo:'luce',fine:[0,7,12,16,19,24]},
 alba:{r:146.83,sc:'mag',arp:.6,av:.02,pv:.07,lp:1600,motivo:[0,1,2,4,5,6,7,8,9,8,7,6,5,4],fine:[0,7,12,16,19,24,28]}};
/* Atto I meraviglia (primo segno del Rumore al 14, gancio al 20) · Atto II scoperta che cresce fino a Ötzi (42), poi l'ombra, la svolta di Talete (49),
   Betlemme (54), lo smarrimento del Vesuvio (56) · Atto III consolazione (57), Medioevo vivace, Galileo (66) · Climax 70–79 · l'alba (80) */
const ARCO=n=>n<=13?'meraviglia':n==14?'inquietudine':n==15?'meraviglia':n<=19?'casa':n==20?'inquietudine':n<=33?'scoperta':n==34?'incanto':n<=41?'crescendo':n==42?'ferita':n==46?'speranza':n<=48?'ombra':n==49?'svolta':n==51?'armonia':n==54?'sacro':n==56?'smarrimento':n<=55?'nostra':n==57?'consolazione':n<=64?'vivace':n==65?'festa':n==66?'trionfo':n<=69?'ritorno':n<=78?'climax':n==79?'assalto':'alba';
function umore(k){const n=+P.n||1;k=k||(P.suono&&P.suono.umore)||ARCO(n);const u=Object.assign({nome:k,ott:1},UMORI[k]||UMORI.meraviglia);
  if(k==='crescendo')u.arp=.46-(n-35)*.022;if(k==='climax'){u.arp=.42-(n-70)*.014;u.pv=.058+(n-70)*.0015}return u}
function noise(){if(NB)return NB;NB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return NB}
function startAudio(off){stopAudio();if(!soundOn||!AC)return;const SOLO=!!(CL&&MB);startMusic(off);startAmb(off);startAmbX(off);const T0=AC.currentTime+.05-disp(off),at=v=>Math.max(AC.currentTime+.05,T0+disp(v));
  const env=(node,a,b,peak,fi=2,fo=2)=>{const gn=AC.createGain();node.connect(gn);gn.connect(fx);const s=at(a),e=at(b);gn.gain.setValueAtTime(0,s);gn.gain.linearRampToValueAtTime(peak,Math.min(e,s+fi));gn.gain.setValueAtTime(peak,Math.max(s+fi,e-fo));gn.gain.linearRampToValueAtTime(0,e);return{s,e}};
  const pad=(a,b,fr,peak)=>{if(SOLO||b<=off)return;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=700;const lfo=AC.createOscillator(),lg=AC.createGain();lfo.frequency.value=.07;lg.gain.value=350;lfo.connect(lg);lg.connect(lp.frequency);const{s,e}=env(lp,a,b,peak,2.5,2.5);fr.forEach((f,i)=>{for(const dt of[-4,4]){const o=AC.createOscillator();o.type=i%2?'triangle':'sine';o.frequency.value=f;o.detune.value=dt;o.connect(lp);o.start(s);o.stop(e+.1);live.push(o)}});lfo.start(s);lfo.stop(e+.1);live.push(lfo)};
  const nz=(a,b,type,f0,f1,q,peak,fi=1.5,fo=1.5)=>{if(b<=off)return;const src=AC.createBufferSource();src.buffer=noise();src.loop=true;const bp=AC.createBiquadFilter();bp.type=type;bp.Q.value=q;src.connect(bp);const{s,e}=env(bp,a,b,peak,fi,fo);bp.frequency.setValueAtTime(f0,s);bp.frequency.exponentialRampToValueAtTime(f1,e);src.start(s);src.stop(e+.1);live.push(src)};
  const chime=(v,fr,peak=.08,dec=3)=>{if(v<off||(SOLO&&v>12.9))return;const s=at(v);fr.forEach((f,i)=>{const o=AC.createOscillator(),gn=AC.createGain();o.frequency.value=f;o.connect(gn);gn.connect(fx);gn.gain.setValueAtTime(0,s+i*.09);gn.gain.linearRampToValueAtTime(peak,s+i*.09+.02);gn.gain.exponentialRampToValueAtTime(.0001,s+i*.09+dec);o.start(s+i*.09);o.stop(s+i*.09+dec+.1);live.push(o)})};
  const boom=v=>{if(v<off)return;const s=at(v),o=AC.createOscillator(),gn=AC.createGain();o.frequency.setValueAtTime(70,s);o.frequency.exponentialRampToValueAtTime(32,s+2.5);o.connect(gn);gn.connect(fx);gn.gain.setValueAtTime(0,s);gn.gain.linearRampToValueAtTime(.5,s+.05);gn.gain.exponentialRampToValueAtTime(.0001,s+3);o.start(s);o.stop(s+3.1);live.push(o)};
  const A=Object.assign({scena:[73.42,110,146.8,185,220],vento:.05,rombo:.22,rumoreScena:null},P.suono||{});if(CL&&CL.audio){A.vento=0;A.rombo*=.4;A.rumoreScena=null}
  pad(0,31,[55,82.41,110,164.8],.07);for(let i=0;i<16;i++)chime(8.8+i*.25+((i*7)%3)*.04,[2093-i*45],.03*(1-i/18),.9);
  if(SALTO){nz(12.4,31.2,'bandpass',300,2600,1.1,.13,2.6,.8)}else{nz(14.5,28.5,'bandpass',2600,180,1.2,.16,2,1.5);nz(19,31,'lowpass',90,160,.7,.35,4,1)}boom(30.9);{const U=umore(),h=x=>U.r*Math.pow(2,x/12),sc=SC[U.sc];chime(31,[sc[0]+24,sc[2]+24,sc[4]+24,36].map(h),.06,4)}
  if(A.vento)nz(31,DUR,'bandpass',500,420,.6,A.vento,3,3);if(A.rombo)nz(31,57+E,'lowpass',70,70,.8,A.rombo,3,3);if(A.rumoreScena)nz(31,57+E,...A.rumoreScena);
  const U=umore(),U2=U.dopo?umore(U.dopo):null,F=U2||U,hz=(u,x)=>u.r*Math.pow(2,x/12),deg=(u,d)=>{const sc=SC[u.sc],L=sc.length,o=Math.floor(d/L);return sc[((d%L)+L)%L]+12*o};
  const tappeto=(a,b,u,fi,fo)=>{if(SOLO||b<=off)return;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=u.lp;const lfo=AC.createOscillator(),lg=AC.createGain();lfo.frequency.value=.07;lg.gain.value=u.lp*.35;lfo.connect(lg);lg.connect(lp.frequency);const{s,e}=env(lp,a,b,u.pv,fi,fo);
    const fr=[-12,0,deg(u,4),deg(u,2)+12,deg(u,1)+12].map(x=>hz(u,x));if(u.dis)fr.push(hz(u,1));fr.forEach((f,i)=>{for(const dt of[-4,4]){const o=AC.createOscillator();o.type=i%2?'triangle':'sine';o.frequency.value=f;o.detune.value=dt;o.connect(lp);o.start(s);o.stop(e+.1);live.push(o)}});lfo.start(s);lfo.stop(e+.1);live.push(lfo)};
  const nota=(v,f,peak,dec,lpf,vera)=>{if((SOLO&&!vera)||v<off||peak<=0)return;const s=at(v),o=AC.createOscillator(),gn=AC.createGain(),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=lpf;o.type='triangle';o.frequency.value=f;o.connect(lp);lp.connect(gn);gn.connect(fx);gn.gain.setValueAtTime(0,s);gn.gain.linearRampToValueAtTime(peak,s+.015);gn.gain.exponentialRampToValueAtTime(.0001,s+dec);o.start(s);o.stop(s+dec+.05);live.push(o)};
  const arpeggio=(a,b,u)=>{if(!u.arp||b<=a)return;let v=a,d=4,i=0,sd=(+P.n||1)*977+u.nome.length;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
    while(v<b){if(v>=off){const dd=u.motivo?u.motivo[i%u.motivo.length]:d,f=hz(u,deg(u,dd)+12)*u.ott,pk=u.av*sm(a,a+3,v)*(1-sm(b-3,b,v));nota(v,f,pk,Math.max(.7,u.arp*3),u.lp*2.2);if(i%8==0)nota(v,f*2,pk*.4,Math.max(.7,u.arp*3),u.lp*3)}
      if(!u.motivo){const st=[-2,-1,1,1,2][Math.floor(rn()*5)];d=Math.max(0,Math.min(11,d+st))}i++;v+=u.arp*(1+(u.irr?(rn()-.5)*u.irr:0))}};
  const battito=(a,b,u)=>{if(SOLO||!u.pulse)return;let v=a;while(v<b){for(const dd of[0,.22]){const w=v+dd;if(w<off||w>b)continue;const s=at(w),o=AC.createOscillator(),gn=AC.createGain();o.frequency.setValueAtTime(62,s);o.frequency.exponentialRampToValueAtTime(40,s+.25);o.connect(gn);gn.connect(fx);const pk=u.pulse*(dd?.6:1)*sm(a,a+4,w);gn.gain.setValueAtTime(0,s);gn.gain.linearRampToValueAtTime(pk,s+.02);gn.gain.exponentialRampToValueAtTime(.0001,s+.35);o.start(s);o.stop(s+.4);live.push(o)}
      v+=u.bp*(u.accel?lerp(1,.5,cl((v-a)/Math.max(1,b-a))):1)}};
  const voce=(u,a,b,fi=2.5,fo=2.5)=>{tappeto(a,b,u,fi,fo);arpeggio(a+1.5,Math.min(b,56+E)-.5,u);battito(a,b,u)};
  const m=IN?51+(IN.momento||9):45.4;
  if(U2){if(U.silenzio){voce(U,31,m,2.5,.25);voce(U2,m+4,DUR,4,3)}else{voce(U,31,m+1.2,2.5,2.4);voce(U2,m-1,DUR,2.4,3)}}else voce(U,31,DUR);
  if(IN){nz(m-3,m+2,'bandpass',400,3000,1.5,.08,2.5,1.5);const V=F;if(U.silenzio)chime(m+.05,[hz(U,-12)],.05,4);else{chime(m,[0,2,4,7,9].map(x=>hz(V,deg(V,x)+24)),.06,6);chime(m+.6,[hz(V,deg(V,7)+24),hz(V,deg(V,9)+24)],.03,4)}
    (IN.rintocchi||[]).forEach(v=>chime(51+v,[hz(V,deg(V,4)+24),hz(V,deg(V,6)+24)],.03,2.5));
    /* note precise dell'incontro (es. il monocordo di Pitagora): [tempo, Hz, volume, durata] */
    (IN.note||[]).forEach(([v,f,pk,dc])=>{nota(51+v,f,pk||.07,dc||2.6,4200,1);nota(51+v,f*2,(pk||.07)*.25,(dc||2.6)*.6,5000,1)})}
  chime(37,[hz(U,deg(U,4)+24),hz(U,deg(U,6)+24)],.03,2.5);chime(44,[hz(U,deg(U,5)+24),hz(U,deg(U,2)+24)],.03,2.5);
  const fv=Math.min(1,4/F.fine.length);chime(51.8+E,[hz(F,F.fine[0]+12),hz(F,F.fine[1]+12)],.04,3);chime(53.4+E,F.fine.slice(1,4).map(x=>hz(F,x+12)),.05,4);chime(57.2+E,F.fine.map(x=>hz(F,x)),.05*fv,5)}
function stopAudio(){for(const n of live){try{n.stop()}catch(e){}}live=[]}

/* ---------- riproduzione ---------- */
const seek=document.getElementById('seek'),tm=document.getElementById('time'),play=document.getElementById('play'),start=document.getElementById('start'),chap=document.getElementById('chap');
let T=0,playing=false,p0=0,t0=0,rec=null;const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
chap.innerHTML=CHAPS.map(c=>`<button type="button" data-t="${disp(c[0])}"><b>${mmss(disp(c[0]))}</b>${esc(c[1])}</button>`).join('');
function ui(){seek.value=T;seek.style.setProperty('--p',(T/DT*100)+'%');tm.textContent=mmss(T)+' / '+mmss(DT);play.textContent=playing?'❚❚':'▶';play.setAttribute('aria-label',playing?'Pausa':'Riproduci');let j=0;CHAPS.forEach((c,i)=>{if(T>=disp(c[0])+(c[0]>SA&&SALTO?-.1:0))j=i});[...chap.children].forEach((b,i)=>b.classList.toggle('on',i===j))}
function go(){initAudio();AC.resume&&AC.resume();if(vid&&!vid.primed){vid.primed=1;vid.play().then(()=>{vid.primed=2;if(inte(T)<CT)vid.pause()}).catch(()=>{vid.primed=2})}for(const c of CX){const v=c.v;if(!v.primed){v.primed=1;v.play().then(()=>{v.primed=2;if(inte(T)<c.da)v.pause()}).catch(()=>{v.primed=2})}}if(M&&!MB&&MBp&&!go.w){go.w=1;start.hidden=true;MBp.finally(()=>go());return}playing=true;start.hidden=true;sveglia();p0=performance.now();t0=T>=DT?0:T;T=t0;startAudio(inte(t0));requestAnimationFrame(loop)}
function pause(){playing=false;sveglia();stopAudio();if(vid)vid.pause();CX.forEach(c=>c.v.pause());ui()}
function loop(now){if(!playing)return;T=t0+(now-p0)/1000;if(T>=DT){T=DT;render(T);pause();if(MOSTRA)parent.postMessage({portale:'fine',n:P.n},'*');if(rec&&rec.state==='recording')setTimeout(()=>rec.stop(),300);return}render(T);ui();requestAnimationFrame(loop)}
function jump(t){T=cl(t,0,DT);render(T);ui();if(playing){p0=performance.now();t0=T;startAudio(inte(T))}}
start.onclick=go;play.onclick=()=>playing?pause():go();document.getElementById('again').onclick=()=>{T=0;playing?jump(0):go()};
seek.oninput=()=>jump(+seek.value);chap.onclick=e=>{const b=e.target.closest('button');if(b){jump(+b.dataset.t);if(!playing)go()}};
const snd=document.getElementById('snd');snd.onclick=()=>{soundOn=!soundOn;snd.setAttribute('aria-pressed',soundOn);snd.textContent=soundOn?'Audio sì':'Audio no';if(playing)startAudio(inte(T));else stopAudio()};
document.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'&&e.key!==' ')return;if(e.key===' '){e.preventDefault();playing?pause():go()}if(e.key==='ArrowRight')jump(T+5);if(e.key==='ArrowLeft')jump(T-5)});
/* ---------- schermo intero: quello vero del browser; su iPhone, dove non c'è, il riquadro riempie la finestra ---------- */
const frame=document.getElementById('frame'),fsb=document.getElementById('fs');let quieto=0;
const fsVero=()=>document.fullscreenElement||document.webkitFullscreenElement,fsOn=()=>!!fsVero()||frame.classList.contains('pieno');
function fsUi(){if(fsVero()&&frame.classList.contains('pieno')){frame.classList.remove('pieno');document.documentElement.classList.remove('bloccata')}const on=fsOn(),l=on?'Esci dallo schermo intero':'Schermo intero';frame.classList.toggle('aperto',on);fsb.setAttribute('aria-label',l);fsb.title=l+' (F)';sveglia()}
function fsFinto(on){frame.classList.toggle('pieno',on);document.documentElement.classList.toggle('bloccata',on);fsUi()}
function fsToggle(){if(fsVero()){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}if(frame.classList.contains('pieno'))return fsFinto(false);
  const f=frame.requestFullscreen||frame.webkitRequestFullscreen;if(!f)return fsFinto(true);
  setTimeout(()=>{if(!fsOn())fsFinto(true)},900);
  try{const q=f.call(frame);if(q&&q.then)q.then(()=>{if(W>H&&screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{})}).catch(()=>fsFinto(true))}catch(e){fsFinto(true)}}
function sveglia(){frame.classList.remove('quieto');clearTimeout(quieto);quieto=setTimeout(()=>{if(playing)frame.classList.add('quieto')},2500)}
fsb.onclick=e=>{e.stopPropagation();fsToggle()};['pointermove','pointerdown'].forEach(n=>frame.addEventListener(n,sveglia));
cv.onclick=()=>playing?pause():go();
['fullscreenchange','webkitfullscreenchange'].forEach(n=>document.addEventListener(n,fsUi));
document.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='f'||e.key==='F')fsToggle();if(e.key==='Escape'&&frame.classList.contains('pieno'))fsFinto(false)});
const recb=document.getElementById('recb'),recp=document.getElementById('rec');
recb.onclick=()=>{if(!window.MediaRecorder||!cv.captureStream){recp.textContent='Questo browser non può registrare il video.';return}initAudio();if(M&&MBp&&!MB&&!recb.w){recb.w=1;recp.textContent='Carico la musica…';MBp.finally(()=>recb.onclick());return}recb.w=0;const types=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm'],mt=types.find(x=>MediaRecorder.isTypeSupported(x))||'';
  const st=new MediaStream([...cv.captureStream(30).getVideoTracks(),...recDest.stream.getAudioTracks()]);rec=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:12e6});const parts=[];rec.ondataavailable=e=>e.data.size&&parts.push(e.data);
  rec.onstop=async()=>{const bl=new Blob(parts,{type:mt||'video/webm'}),ext=(mt||'').includes('mp4')?'mp4':'webm',name='portale'+P.n+'.'+ext,lbl='Salva il video ('+ext.toUpperCase()+', '+(bl.size/1e6).toFixed(1)+' MB)';recp.textContent='Registrazione pronta: ';
    const dl=window.claude&&window.claude.use?await window.claude.use('downloads').catch(()=>null):null;
    if(dl){const b=document.createElement('button');b.className='b';b.type='button';b.textContent=lbl;b.onclick=()=>dl.save({filename:name,data:bl}).then(()=>{recp.textContent='Video salvato: '+name}).catch(e=>{if(e&&e.code!=='declined')recp.append(' Salvataggio non riuscito qui: apri la pagina dal file locale.')});recp.append(b)}
    else{const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=name;a.textContent=lbl;recp.append(a)}};
  T=0;rec.start(500);recp.textContent='Registrazione in corso: lascia la pagina in primo piano per '+Math.round(DT)+' secondi…';if(playing)jump(0);else go()};
const poster=()=>{size();T=4.2;render(T);T=0;ui()};
Promise.all(['600 40px Fraunces','italic 400 40px Fraunces','600 40px Manrope','400 40px Manrope'].map(f=>document.fonts.load(f))).catch(()=>{}).finally(()=>{if(img0.complete&&img0.naturalWidth)poster();img0.onload=poster;img1.onload=()=>{if(!playing)poster()};if(MOSTRA){document.getElementById('frame').classList.add('aperto');setTimeout(go,400)}});
window.__render=t=>{T=t;render(t);ui()};
})();
