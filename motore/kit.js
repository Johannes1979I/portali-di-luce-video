/* Kit di disegno condiviso dai video di "Portali di luce".
   KIT(g,W,H) restituisce funzioni che disegnano in coordinate del canvas.
   Regola di stile: sagome a strati, una luce dell'epoca + la luce di Lux, filo di luce sui bordi. */
window.KIT=function(g,W,H){
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
const sm=(a,b,t)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x)};
const win=(t,a,b,fi=.6,fo=.6)=>Math.min(sm(a,a+fi,t),1-sm(b-fo,b,t));
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
let s0=7;const seed=v=>{s0=v},rnd=()=>(s0=s0*16807%2147483647)/2147483647;
const SANS='Manrope, system-ui, sans-serif',SERIF='Fraunces, Georgia, serif';
const k={g,W,H,cl,lerp,sm,win,ease,seed,rnd,SANS,SERIF,TAU:Math.PI*2};

k.wrap=(txt,maxW)=>{const w=txt.split(' '),out=[];let l='';for(const x of w){const t=l?l+' '+x:x;if(g.measureText(t).width>maxW&&l){out.push(l);l=x}else l=t}if(l)out.push(l);return out};
k.text=(s,x,y,font,col,al=1,align='left',shadow=true)=>{if(al<=0)return;g.save();g.globalAlpha*=al;g.font=font;g.textAlign=align;g.textBaseline='alphabetic';if(shadow){g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=18}g.fillStyle=col;g.fillText(s,x,y);g.restore()};
k.scrim=(x,y,w,h,a)=>{g.save();g.translate(x,y);g.scale(w*1.4,h*1.4);const gr=g.createRadialGradient(0,0,0,0,0,1);gr.addColorStop(0,`rgba(3,3,10,${a})`);gr.addColorStop(.6,`rgba(3,3,10,${a*.45})`);gr.addColorStop(1,'rgba(3,3,10,0)');g.fillStyle=gr;g.fillRect(-1,-1,2,2);g.restore()};
k.glow=(x,y,r,rgb,a)=>{g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${rgb},${a})`);gr.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r);g.restore()};

/* cielo verticale: stops = [[0,'#..'],[.5,'#..'],[1,'#..']] fino a yMax (frazione di H) */
k.sky=(stops,yMax=.7)=>{const gr=g.createLinearGradient(0,0,0,H*yMax);for(const[s,c]of stops)gr.addColorStop(s,c);g.fillStyle=gr;g.fillRect(0,0,W,H)};
/* stelle del cielo antico (le costellazioni di oggi non esistono): n stelle sopra yMax */
k.stars=(t,n=260,yMax=.55,camx=0,sd=3,al=1)=>{seed(sd);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const x=rnd(),y=rnd()*yMax,r=.6+rnd()*1.8,p=rnd()*6,f=.5+rnd()*2;const a=al*(1-y/yMax)*(.55+.45*Math.sin(t*f+p));g.fillStyle=`rgba(235,235,255,${cl(a)})`;g.fillRect(((x*W+camx)%W+W)%W,y*H,r,r)}g.restore()};
k.milkyWay=(camx=0,sd=5,a=.07)=>{seed(sd);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const m=i/40+rnd()*.03,o=(rnd()-.5)*.08,r=(.03+rnd()*.06)*W,x=(m*1.2-.1)*W+camx,y=(m*.5+.02+o)*H;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(170,160,220,${a})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}g.restore()};
/* un sole o una luna bassa */
k.sun=(x,y,r,core='255,236,200',halo='255,170,110',a=1)=>{k.glow(x,y,r*9,halo,.35*a);k.glow(x,y,r*3,core,.5*a);g.save();g.globalAlpha*=a;g.fillStyle=`rgb(${core})`;g.beginPath();g.arc(x,y,r,0,k.TAU);g.fill();g.restore()};

/* profilo di terreno: f(xNorm) -> yNorm; riempie fino in fondo */
k.ridge=(f,col,camx=0,step=6)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+step;x+=step)g.lineTo(x,f((x-camx)/W)*H);g.lineTo(W,H);g.fill()};
k.wave=(x,base,a)=>base-a.reduce((s,[amp,fr,ph])=>s+amp*Math.sin(x*fr+ph),0);
/* acqua: banda con riflessi che scorrono */
k.water=(y0,y1,top,bottom,t,shine='255,200,150',n=26,a=.25)=>{const gr=g.createLinearGradient(0,y0*H,0,y1*H);gr.addColorStop(0,top);gr.addColorStop(1,bottom);g.fillStyle=gr;g.fillRect(0,y0*H,W,(y1-y0)*H);g.strokeStyle=`rgba(${shine},${a})`;g.lineWidth=2;for(let i=0;i<n;i++){const y=y0*H+(y1-y0)*H*(i+.5)/n,x=((i*.37+t*.01*(i%3+1))%1)*W;g.beginPath();g.moveTo(x,y);g.lineTo(x+W*(.02+.02*(i%4)),y);g.stroke()}};
k.reflection=(x,y,rx,ry,rgb,a)=>{g.save();g.translate(x,y);g.scale(1,ry/rx);const gr=g.createRadialGradient(0,0,0,0,0,rx);gr.addColorStop(0,`rgba(${rgb},${a})`);gr.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=gr;g.fillRect(-rx,0,2*rx,rx);g.restore()};

/* sagoma con filo di luce: build(path2d) disegna la forma, dx/dy = da dove NON arriva la luce */
k.sil=(build,col,rim,dx=-.004*H,dy=.006*H)=>{const P=new Path2D(),add=f=>{const q=new Path2D();f(q);P.addPath(q)};build(add,P);g.fillStyle=col;g.fill(P);if(rim){g.save();g.clip(P);g.fillStyle=rim;g.fillRect(0,0,W,H);g.translate(dx,dy);g.fillStyle=col;g.fill(P);g.restore()}return P};
k.ell=(q,x,y,rx,ry,r=0)=>q.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),r,0,k.TAU);

/* vegetazione */
k.conifer=(x,y,h,s,t,col)=>{g.save();g.strokeStyle=col;g.fillStyle=col;g.lineWidth=Math.max(2,h*.03);g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h*.96);g.stroke();const sw=Math.sin(t*.7+s*6)*h*.01;
  for(let i=0;i<12;i++){const yy=y-h*(.28+i*.058),L=h*(.42-.032*i)*(.8+.4*((s*7+i*.37)%1));for(const d of[-1,1]){g.lineWidth=Math.max(1,h*.012);g.beginPath();g.moveTo(x,yy);g.quadraticCurveTo(x+d*L*.6,yy-h*.01,x+d*L+sw,yy+h*.03);g.stroke();
    for(let j=1;j<5;j++){const px=x+d*L*j/5+sw*j/5,py=yy+h*.006*j;g.beginPath();g.moveTo(px,py);g.lineTo(px+d*h*.008,py+h*.03);g.stroke()}}}
  g.beginPath();g.arc(x,y-h,h*.03,0,k.TAU);g.fill();g.restore()};
k.palm=(x,y,h,s,t,col,lean=.15)=>{g.save();g.strokeStyle=col;g.fillStyle=col;g.lineCap='round';const tx=x+h*lean,ty=y-h;g.lineWidth=h*.035;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+h*lean*.2,y-h*.6,tx,ty);g.stroke();
  for(let i=0;i<9;i++){const an=-Math.PI*(.05+.9*i/8)+Math.sin(t*.8+s*5+i)*.04,L=h*(.38+.1*((i*.37+s)%1)),ex=tx+Math.cos(an)*L,ey=ty+Math.sin(an)*L*.55+L*.35;g.lineWidth=h*.012;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(tx+Math.cos(an)*L*.5,ty+Math.sin(an)*L*.6,ex,ey);g.stroke();
    for(let j=2;j<9;j++){const u=j/9,px=lerp(tx,ex,u),py=lerp(ty,ey,u)-Math.sin(u*Math.PI)*L*.12;g.lineWidth=h*.005;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(an+1.2)*h*.05,py+h*.05);g.moveTo(px,py);g.lineTo(px+Math.cos(an-1.2)*h*.05,py+h*.05);g.stroke()}}g.restore()};
k.broadleaf=(x,y,h,s,t,col,lite)=>{g.save();g.fillStyle=col;g.strokeStyle=col;g.lineWidth=h*.04;g.beginPath();g.moveTo(x,y);g.lineTo(x+h*.02,y-h*.55);g.stroke();seed(Math.floor(s*1e6)+1);const sw=Math.sin(t*.6+s*4)*h*.008;
  const C=new Path2D();for(let i=0;i<9;i++){const bx=x+sw+(rnd()-.5)*h*.5,by=y-h*(.55+rnd()*.4),r=h*(.13+rnd()*.1);C.moveTo(bx+r,by);C.arc(bx,by,r,0,k.TAU)}g.fill(C);
  if(lite){g.save();g.clip(C);g.fillStyle=lite;g.fillRect(x-h*.5,y-h*1.3,h,h*.3);g.translate(-h*.01,h*.02);g.fillStyle=col;g.fill(C);g.restore()}g.restore()};
k.fern=(x,y,h,s,t,col)=>{g.save();g.strokeStyle=col;g.lineCap='round';for(let i=0;i<7;i++){const an=-Math.PI*(.15+.7*i/6)+Math.sin(t*.9+s*3+i)*.05,L=h*(.6+.4*Math.sin(i*1.7+s*4)**2),ex=x+Math.cos(an)*L,ey=y+Math.sin(an)*L;g.lineWidth=h*.025;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(an)*L*.6,y+Math.sin(an)*L*.9,ex,ey+L*.15);g.stroke();
  for(let j=1;j<10;j++){const u=j/10,px=lerp(x,ex,u),py=lerp(y,ey+L*.15,u)-Math.sin(u*Math.PI)*L*.08;g.lineWidth=h*.01;g.beginPath();g.moveTo(px,py);g.lineTo(px+h*.06*(1-u)*Math.cos(an+1.4),py+h*.06*(1-u)*Math.sin(an+1.4));g.moveTo(px,py);g.lineTo(px+h*.06*(1-u)*Math.cos(an-1.4),py+h*.06*(1-u)*Math.sin(an-1.4));g.stroke()}}g.restore()};
k.horsetail=(x,y,h,s,t,col)=>{g.save();g.strokeStyle=col;g.lineCap='round';const sw=Math.sin(t*.6+s)*h*.02;g.lineWidth=h*.025;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+sw*.5,y-h*.5,x+sw,y-h);g.stroke();
  for(let i=1;i<9;i++){const yy=y-h*i/9.2,xx=x+sw*i/9;g.lineWidth=h*.005;for(let j=0;j<7;j++){const an=Math.PI*(.15+.7*j/6);g.beginPath();g.moveTo(xx,yy);g.lineTo(xx-Math.cos(an)*h*.07,yy+Math.sin(an)*h*.05-h*.03);g.stroke()}}g.restore()};
k.grass=(x0,x1,y,h,t,col,n=60,sd=9)=>{seed(sd);g.save();g.strokeStyle=col;g.lineCap='round';for(let i=0;i<n;i++){const x=lerp(x0,x1,rnd()),hh=h*(.5+rnd()*.8),sw=Math.sin(t*1.1+x*.01)*hh*.15;g.lineWidth=Math.max(1,h*.04);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+sw*.3,y-hh*.6,x+sw+hh*.15*(rnd()-.5),y-hh);g.stroke()}g.restore()};

/* particelle che salgono (braci, lucciole, polline): rgb, quante, velocità */
k.motes=(t,st,n=80,rgb='255,170,90',sd=21,spd=1,size=1)=>{seed(sd);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const x0=rnd(),y0=rnd(),v=(.01+rnd()*.025)*spd,p=rnd()*6,s=(.6+rnd()*1.6)*size;const y=((y0-st*v)%1+1)%1,x=x0+.01*Math.sin(st*.8+p),fl=.5+.5*Math.sin(t*3+p*3);g.fillStyle=`rgba(${rgb},${.55*fl*(y<.15?y/.15:1)})`;g.beginPath();g.arc(x*W,y*H*.95,s,0,k.TAU);g.fill()}g.restore()};
/* fumo o nuvole che salgono da (x,y) */
k.plume=(x,y,st,n=46,spread=.28,height=.42,a=.38,sd=31)=>{seed(sd);for(let i=0;i<n;i++){const o=rnd(),dx=rnd(),rr=.5+rnd();const q=((o+st*.018)%1+1)%1,px=x+(q*spread+dx*.04-.02)*W,py=y-q*H*height,r=H*(.03+.11*q)*rr;const c=g.createRadialGradient(px,py+r*.4,0,px,py,r);c.addColorStop(0,`rgba(255,${140+60*q|0},${90+70*q|0},${a*(1-q)})`);c.addColorStop(.6,`rgba(120,80,110,${a*.47*(1-q)})`);c.addColorStop(1,'rgba(70,45,80,0)');g.fillStyle=c;g.beginPath();g.arc(px,py,r,0,k.TAU);g.fill()}};
k.cloudBand=(y,h,col,camx,st,sd=41,n=14)=>{seed(sd);g.save();g.fillStyle=col;for(let i=0;i<n;i++){const x=((rnd()*1.4-.2)*W+camx+st*W*.004*(1+rnd()))%(W*1.4)-W*.2,yy=(y+(rnd()-.5)*h)*H,rx=W*(.06+rnd()*.12),ry=H*h*(.25+rnd()*.3);g.beginPath();g.ellipse(x,yy,rx,ry,0,0,k.TAU);g.fill()}g.restore()};

/* il protagonista, di spalle (u = altezza da piedi a testa, x,y = piedi) */
k.orion=(x,y,u,t,o={})=>{const body=o.col||'#120c18',rimTop=o.rimTop||'rgba(255,170,100,.95)',rimLow=o.rimLow||'rgba(255,214,140,.9)';const b=Math.sin(t*1.1)*u*.004;g.save();g.translate(x,y+b);
  const P=new Path2D(),E=(x,y,rx,ry,r)=>{const q=new Path2D();q.ellipse(x,y,rx,ry,r,0,k.TAU);P.addPath(q)};
  P.moveTo(-.21*u,0);P.lineTo(-.2*u,-.5*u);P.quadraticCurveTo(-.2*u,-.66*u,-.13*u,-.7*u);P.lineTo(-.05*u,-.74*u);P.lineTo(.05*u,-.74*u);P.lineTo(.13*u,-.7*u);P.quadraticCurveTo(.2*u,-.66*u,.2*u,-.5*u);P.lineTo(.21*u,0);P.closePath();
  E(0,-.86*u,.085*u,.1*u,0);{const q=new Path2D();q.rect(-.04*u,-.8*u,.08*u,.08*u);P.addPath(q)}
  for(let i=0;i<8;i++){const an=-Math.PI*(.02+.96*i/7),hx=Math.cos(an)*.085*u,hy=-.875*u+Math.sin(an)*.09*u;E(hx,hy,.045*u,.028*u,an+Math.PI/2+(i%2?.3:-.3))}
  E(-.088*u,-.83*u,.022*u,.05*u,.25);E(.09*u,-.83*u,.022*u,.05*u,-.25);E(-.215*u,-.32*u,.035*u,.3*u,.06);E(.22*u,-.33*u,.035*u,.29*u,-.1);
  g.fillStyle=body;g.fill(P);g.save();g.clip(P);const gr=g.createLinearGradient(0,-u,0,0);gr.addColorStop(0,rimTop);gr.addColorStop(.45,rimLow);gr.addColorStop(1,'rgba(255,214,140,.15)');g.fillStyle=gr;g.fillRect(-u,-u*1.2,2*u,1.3*u);
  g.translate(-.014*u,.009*u);g.fillStyle=body;g.fill(P);g.restore();
  g.strokeStyle='#2a2236';g.lineWidth=.018*u;g.beginPath();g.ellipse(0,-.725*u,.085*u,.03*u,0,0,Math.PI);g.stroke();g.fillStyle='#262033';for(const d of[-1,1]){g.beginPath();g.ellipse(d*.085*u,-.735*u,.022*u,.032*u,0,0,k.TAU);g.fill()}
  g.fillStyle=`rgba(120,230,255,${.6+.4*Math.sin(t*2)})`;g.beginPath();g.arc(-.09*u,-.74*u,.005*u,0,k.TAU);g.fill();
  g.save();g.translate(.24*u,-.1*u);g.rotate(-.12);g.fillStyle='#1d1522';g.fillRect(-.045*u,-.06*u,.09*u,.12*u);g.fillStyle='rgba(255,225,160,.8)';g.fillRect(.045*u,-.06*u,.006*u,.12*u);
  const bk=g.createRadialGradient(0,0,0,0,0,.14*u);bk.addColorStop(0,`rgba(255,220,150,${.45+.15*Math.sin(t*1.7)})`);bk.addColorStop(1,'rgba(255,220,150,0)');g.globalCompositeOperation='lighter';g.fillStyle=bk;g.fillRect(-.15*u,-.15*u,.3*u,.3*u);g.restore();
  g.restore()};
/* Lux: forma 0 = solo un bagliore, 1 = figura di luce compiuta (cresce lungo il libro) */
k.lux=(x,y,u,t,forma=0)=>{const p=.85+.15*Math.sin(t*1.3),fx=x+Math.sin(t*.5)*u*.02,fy=y+Math.sin(t*.8)*u*.025;g.save();g.globalCompositeOperation='lighter';
  let gr=g.createRadialGradient(fx,fy,0,fx,fy,u*.42*p);gr.addColorStop(0,'rgba(255,236,190,.55)');gr.addColorStop(.35,'rgba(255,210,122,.18)');gr.addColorStop(1,'rgba(255,210,122,0)');g.fillStyle=gr;g.fillRect(fx-u,fy-u,2*u,2*u);
  const fa=.35+.4*forma;gr=g.createRadialGradient(fx,fy,0,fx,fy,u*.12);gr.addColorStop(0,`rgba(255,240,205,${fa})`);gr.addColorStop(1,'rgba(255,230,170,0)');g.fillStyle=gr;g.save();g.translate(fx,fy+u*.06*(1+forma));g.scale(.5,1.7+forma*1.6);g.translate(-fx,-fy);g.fillRect(fx-u*.12,fy-u*.12,u*.24,u*.24);g.restore();
  gr=g.createRadialGradient(fx,fy,0,fx,fy,u*.05);gr.addColorStop(0,'rgba(255,255,250,1)');gr.addColorStop(.4,'rgba(255,240,200,.6)');gr.addColorStop(1,'rgba(255,230,170,0)');g.fillStyle=gr;g.fillRect(fx-u*.05,fy-u*.05,u*.1,u*.1);
  for(let i=0;i<14;i++){const an=t*(.6+i*.05)+i*2.1,r=u*(.08+.12*((i*.37)%1)),mx=fx+Math.cos(an)*r,my=fy+Math.sin(an)*r*.55-u*.05*Math.sin(t+i);g.fillStyle=`rgba(255,235,180,${.35+.35*Math.sin(t*2+i)})`;g.beginPath();g.arc(mx,my,1.5+(i%3),0,k.TAU);g.fill()}
  g.restore()};
/* quadrupede generico, di profilo, rivolto a destra (dir=-1 a sinistra). s = lunghezza del corpo in px.
   o: {h:altezza zampe, rx,ry:corpo, collo:[lung,ang], testa:[lung,alt,ang], coda:[lung,ang,spess], ant:zampe anteriori (frazione), gobba, orecchie, zanne} */
k.beast=(x,y,s,ph,o,col='#140e1c',rim='rgba(255,190,130,.7)',dir=1)=>{const O=Object.assign({h:.45,rx:.5,ry:.22,collo:[.3,-.7],testa:[.25,.12,.3],coda:[.4,.4,.05],ant:1,zl:.07},o);g.save();g.translate(x,y);g.scale(dir,1);
  const L=O.h*s,by=-L-O.ry*s*.4,fx=O.rx*s*.7,bx=-O.rx*s*.7;g.strokeStyle=col;g.lineCap='round';
  for(const[lx,o2,back]of[[fx,0,0],[bx,Math.PI,1],[fx-s*.06,Math.PI,0],[bx+s*.06,0,1]]){const sw=Math.sin(ph+o2)*s*.08,top=by+O.ry*s*.3,foot=back?0:top+(0-top)*O.ant,lift=Math.max(0,Math.cos(ph+o2))*s*.03;g.lineWidth=s*O.zl*(back?1.15:1);g.beginPath();g.moveTo(lx,top);g.lineTo(lx+sw*.4+(back?-s*.03:s*.02),(top+foot)/2);g.lineTo(lx+sw,foot-lift);g.stroke()}
  k.sil(add=>{add(q=>k.ell(q,0,by,O.rx*s,O.ry*s,0));if(O.gobba)add(q=>k.ell(q,O.rx*s*.25,by-O.ry*s*.6,O.rx*s*.45,O.ry*s*.6*O.gobba,0));
    const nx=O.rx*s*.8,ny=by-O.ry*s*.3,ca=O.collo[1],cl2=O.collo[0]*s,hx=nx+Math.cos(ca)*cl2,hy=ny+Math.sin(ca)*cl2;
    add(q=>{q.moveTo(nx-O.ry*s*.5,ny+O.ry*s*.4);q.lineTo(nx+O.ry*s*.3,ny-O.ry*s*.2);q.lineTo(hx+s*.04,hy);q.lineTo(hx-s*.04,hy+s*.06);q.closePath()});
    add(q=>k.ell(q,hx+Math.cos(O.testa[2])*O.testa[0]*s*.45,hy+Math.sin(O.testa[2])*O.testa[0]*s*.45,O.testa[0]*s*.55,O.testa[1]*s*.5,O.testa[2]));
    if(O.orecchie)add(q=>{q.moveTo(hx-s*.02,hy-s*.03);q.lineTo(hx-s*.05,hy-s*.12);q.lineTo(hx+s*.02,hy-s*.05);q.closePath()});
    const tx=-O.rx*s*.9,ty=by-O.ry*s*.2,ta=O.coda[1]+Math.sin(ph*.5)*.08,tl=O.coda[0]*s;add(q=>{q.moveTo(tx,ty-O.coda[2]*s);q.quadraticCurveTo(tx-tl*.5,ty+Math.sin(ta)*tl*.3,tx-Math.cos(ta)*tl,ty+Math.sin(ta)*tl);q.quadraticCurveTo(tx-tl*.5,ty+Math.sin(ta)*tl*.3+O.coda[2]*s,tx,ty+O.coda[2]*s);q.closePath()})},col,rim,-s*.004,s*.012);
  g.restore();const nx=O.rx*s*.8,ny=by-O.ry*s*.3,hx=nx+Math.cos(O.collo[1])*O.collo[0]*s,hy=ny+Math.sin(O.collo[1])*O.collo[0]*s,cx=hx+Math.cos(O.testa[2])*O.testa[0]*s*.45,cy=hy+Math.sin(O.testa[2])*O.testa[0]*s*.45;
  return{x:x+dir*cx,y:y+cy,rx:O.testa[0]*s*.55,ry:O.testa[1]*s*.5,a:O.testa[2],dir,muso:{x:x+dir*(cx+Math.cos(O.testa[2])*O.testa[0]*s*.5),y:y+cy+Math.sin(O.testa[2])*O.testa[0]*s*.5}}};
/* primate: s = altezza in piedi; o.eretto 0 (a quattro zampe) → 1 (in piedi); o.braccia 0 (giù) → 1 (alzate a un ramo); o.passo = fase del cammino */
k.ape=(x,y,s,t,o={})=>{const O=Object.assign({eretto:1,braccia:0,passo:0,dir:1,col:'#140e1c',rim:'rgba(255,200,140,.75)',lunghe:1},o),d=O.dir,ph=O.passo;
  const leg=s*.42*(.75+.25*O.eretto),hip=[0,-leg*(.92+.08*O.eretto)],tilt=(1-O.eretto)*1.25+.12,ts=s*.3,sh=[hip[0]+d*Math.sin(tilt)*ts,hip[1]-Math.cos(tilt)*ts],arm=s*.42*O.lunghe;
  const hd=[sh[0]+d*s*(.05+.05*(1-O.eretto)),sh[1]-s*.07*(.3+.7*O.eretto)];g.save();g.strokeStyle=O.col;g.lineCap='round';g.lineJoin='round';
  const limb=(a,b,c,w)=>{g.lineWidth=w;g.beginPath();g.moveTo(x+a[0],y+a[1]);g.lineTo(x+b[0],y+b[1]);g.lineTo(x+c[0],y+c[1]);g.stroke()};
  const legK=k2=>{const sw=Math.sin(ph+k2*Math.PI)*s*.07,ft=[hip[0]+sw*d+(O.eretto<.5?-d*s*.05:0),0-Math.max(0,Math.cos(ph+k2*Math.PI))*s*.02],kn=[(hip[0]+ft[0])/2+d*s*.05,(hip[1]+ft[1])/2];limb(hip,kn,ft,s*.085)};
  const armK=k2=>{const sw=Math.sin(ph+k2*Math.PI+1)*s*.05*(1-O.braccia),down=[sh[0]+d*(s*.05+sw),sh[1]+arm],up=[sh[0]+d*s*(.12+.08*k2),sh[1]-arm*.92],h=[down[0]+(up[0]-down[0])*O.braccia,down[1]+(up[1]-down[1])*O.braccia];
    if(O.eretto<.5)h[1]=Math.min(h[1],0);const el=[(sh[0]+h[0])/2+d*s*(.06*O.braccia-.04*(1-O.braccia)),(sh[1]+h[1])/2];limb(sh,el,h,s*.07)};
  legK(0);armK(0);
  k.sil(add=>{add(q=>k.ell(q,x+(hip[0]+sh[0])/2,y+(hip[1]+sh[1])/2,s*.12,ts*.6,d*tilt));add(q=>k.ell(q,x+hd[0],y+hd[1],s*.085,s*.09));add(q=>k.ell(q,x+hd[0]+d*s*.07,y+hd[1]+s*.03,s*.05,s*.035))},O.col,O.rim,-d*s*.012,s*.01);
  g.strokeStyle=O.col;legK(1);armK(1);
  g.fillStyle='rgba(255,235,190,.85)';g.beginPath();g.arc(x+hd[0]+d*s*.045,y+hd[1]-s*.015,Math.max(1,s*.01),0,k.TAU);g.fill();g.restore()};
/* persona (Homo sapiens), di profilo. s = altezza. o.dir 1 → destra; o.passo = fase del cammino; o.cammina 0..1 = ampiezza del passo;
   o.a1/o.a2 = [angolo, piega] del braccio lontano/vicino (0 = giù, + verso dove guarda, π = in alto); o.china = inclinazione del busto (+ in avanti);
   o.veste 0..1 = lunghezza della tunica; o.col, o.rim; o.capelli 0..1 (lunghi); o.seduto (gambe piegate) */
k.umano=(x,y,s,t,o={})=>{const O=Object.assign({dir:1,passo:0,cammina:0,a1:[.15,.15],a2:[-.1,.2],china:0,veste:.6,col:'#140e14',rim:'rgba(255,200,140,.8)',capelli:.3,seduto:0},o),d=O.dir;
  const hip=[0,-s*(.49-.2*O.seduto)],L=s*.25;g.save();g.translate(x,y);g.scale(d,1);g.strokeStyle=O.col;g.fillStyle=O.col;g.lineCap='round';g.lineJoin='round';
  const leg=(k2,shade)=>{const ph=O.passo+k2*Math.PI,sw=Math.sin(ph)*O.cammina*.45,lift=Math.max(0,Math.cos(ph))*O.cammina*s*.04;let kn,ft;
    if(O.seduto){kn=[s*.22,hip[1]-s*.02];ft=[s*.24+k2*s*.03,0]}else{kn=[hip[0]+Math.sin(sw)*L+s*.015,hip[1]+Math.cos(sw)*L-lift*.5];const sw2=sw-Math.max(0,-Math.sin(ph))*O.cammina*.5;ft=[kn[0]+Math.sin(sw2)*L,kn[1]+Math.cos(sw2)*L-lift]}
    g.strokeStyle=shade||O.col;g.lineWidth=s*.075;g.beginPath();g.moveTo(hip[0],hip[1]);g.lineTo(kn[0],kn[1]);g.lineTo(ft[0],ft[1]);g.stroke();g.lineWidth=s*.05;g.beginPath();g.moveTo(ft[0]-s*.01,ft[1]);g.lineTo(ft[0]+s*.06,ft[1]);g.stroke()};
  const c=Math.cos(O.china),sn=Math.sin(O.china);
  const rot=(px,py)=>{const dx=px-hip[0],dy=py-hip[1];return[hip[0]+dx*c-dy*sn,hip[1]+dx*sn+dy*c]};
  const sh=rot(s*.01,-s*.8),hd=rot(s*.02,-s*.915);
  const arm=(A,k2,shade)=>{const a=A[0]+(O.cammina?Math.sin(O.passo+k2*Math.PI+Math.PI)*O.cammina*.35:0),b=A[1]||0,ua=s*.17,fa=s*.16;const el=[sh[0]+Math.sin(a+O.china)*ua,sh[1]+Math.cos(a+O.china)*ua],ha=[el[0]+Math.sin(a+O.china+b)*fa,el[1]+Math.cos(a+O.china+b)*fa];
    g.strokeStyle=shade||O.col;g.lineWidth=s*.06;g.beginPath();g.moveTo(sh[0],sh[1]);g.lineTo(el[0],el[1]);g.lineTo(ha[0],ha[1]);g.stroke();g.fillStyle=shade||O.col;g.beginPath();g.arc(ha[0],ha[1],s*.028,0,k.TAU);g.fill();return ha};
  leg(1);const h1=arm(O.a1,1);
  k.sil(add=>{add(q=>{const a=rot(-s*.07,-s*.82),b=rot(s*.075,-s*.82),cB=rot(s*.07+O.veste*s*.04,hip[1]+O.veste*s*.24+s*.0),dB=rot(-s*.075-O.veste*s*.05,hip[1]+O.veste*s*.24);q.moveTo(a[0],a[1]);q.lineTo(b[0],b[1]);q.quadraticCurveTo(b[0]+s*.03,(b[1]+cB[1])/2,cB[0],cB[1]);q.lineTo(dB[0],dB[1]);q.quadraticCurveTo(a[0]-s*.03,(a[1]+dB[1])/2,a[0],a[1]);q.closePath()});
    add(q=>k.ell(q,hd[0],hd[1],s*.062,s*.072,O.china));add(q=>k.ell(q,hd[0]+s*.045,hd[1]+s*.012,s*.028,s*.02,O.china));
    add(q=>{const n0=rot(-s*.02,-s*.86),n1=rot(s*.03,-s*.86);q.rect(Math.min(n0[0],n1[0]),n0[1]-s*.01,s*.05,s*.05)});
    if(O.capelli>0)add(q=>k.ell(q,hd[0]-s*.035,hd[1]+s*.02*O.capelli,s*.05,s*(.05+.08*O.capelli),O.china))},O.col,O.rim,-s*.012,s*.008);
  leg(0);const h2=arm(O.a2,0);
  g.fillStyle='rgba(255,230,190,.8)';g.beginPath();g.arc(hd[0]+s*.03,hd[1]-s*.012,Math.max(.8,s*.007),0,k.TAU);g.fill();g.restore();
  const W2=p=>[x+d*p[0],y+p[1]];return{mano1:W2(h1),mano2:W2(h2),testa:W2(hd)}};
/* coccodrillo che affiora dall'acqua */
k.croc=(x,y,s,t,dir=1)=>{g.save();g.translate(x,y);g.scale(dir,1);g.fillStyle='#1a1d22';g.beginPath();g.ellipse(0,0,s*.5,s*.05,0,Math.PI,0);g.fill();g.beginPath();g.ellipse(s*.6,-s*.005,s*.16,s*.035,0,Math.PI,0);g.fill();
  for(let i=0;i<7;i++){g.beginPath();g.arc(-s*.35+i*s*.1,-s*.04,s*.018,0,Math.PI,true);g.fill()}g.fillStyle='rgba(255,220,150,.9)';g.beginPath();g.arc(s*.5,-s*.035,s*.008,0,k.TAU);g.fill();
  g.strokeStyle='rgba(255,220,170,.35)';g.lineWidth=1.5;for(let i=1;i<4;i++){const r=((t*.4+i/3)%1);g.globalAlpha=1-r;g.beginPath();g.ellipse(s*.2,s*.005,s*(.6+r*.6),s*.04*(1+r),0,0,k.TAU);g.stroke()}g.restore()};
/* uccello trampoliere (fenicottero, airone): s = altezza */
k.wader=(x,y,s,t,col,ph=0,dir=1)=>{g.save();g.translate(x,y);g.scale(dir,1);g.strokeStyle=col;g.fillStyle=col;g.lineCap='round';g.lineWidth=Math.max(1,s*.02);const dip=(Math.sin(t*.5+ph)+1)/2;
  g.beginPath();g.moveTo(0,0);g.lineTo(0,-s*.5);g.moveTo(s*.03,0);g.lineTo(s*.05,-s*.25);g.lineTo(0,-s*.5);g.stroke();g.beginPath();g.ellipse(-s*.02,-s*.56,s*.14,s*.07,-.15,0,k.TAU);g.fill();
  g.lineWidth=Math.max(1,s*.025);g.beginPath();g.moveTo(s*.1,-s*.6);g.bezierCurveTo(s*.25,-s*.9,s*.05,-s*1,s*.2,-s*(.95-dip*.55));g.stroke();g.beginPath();g.ellipse(s*.22,-s*(.95-dip*.55),s*.035,s*.02,.6,0,k.TAU);g.fill();g.restore()};
/* pesci: un banco che nuota in un rettangolo [x0,y0,x1,y1] */
k.fishes=(t,x0,y0,x1,y1,n,col,sd=51,size=1)=>{seed(sd);g.save();g.fillStyle=col;for(let i=0;i<n;i++){const sp=(.02+rnd()*.03)*(rnd()<.5?1:-1),bx=rnd(),by=rnd(),ss=(6+rnd()*10)*size*H/1100,ph=rnd()*6;const x=x0+(((bx+t*sp)%1)+1)%1*(x1-x0),y=y0+by*(y1-y0)+Math.sin(t*1.5+ph)*ss;const d=sp>0?1:-1;g.beginPath();g.ellipse(x,y,ss,ss*.42,0,0,k.TAU);g.fill();g.beginPath();g.moveTo(x-d*ss*.8,y);g.lineTo(x-d*ss*1.6,y-ss*.5*(1+.3*Math.sin(t*8+ph)));g.lineTo(x-d*ss*1.6,y+ss*.5);g.closePath();g.fill()}g.restore()};
/* uccello o rettile volante: ali che battono */
k.flyer=(x,y,s,t,col,flap=3,ptero=false)=>{const f=Math.sin(t*flap);g.save();g.translate(x,y);g.fillStyle=col;g.beginPath();g.moveTo(-s*.15,0);g.quadraticCurveTo(-s*.5,-s*.35*f-s*.05,-s*(ptero?1:.9),-s*.25*f+s*.08);g.lineTo(-s*.1,s*.05);g.lineTo(s*.1,s*.05);g.lineTo(s*(ptero?1:.9),-s*.25*f+s*.08);g.quadraticCurveTo(s*.5,-s*.35*f-s*.05,s*.15,0);g.closePath();g.fill();
  g.beginPath();g.ellipse(0,s*.02,s*.18,s*.06,0,0,k.TAU);g.fill();if(ptero){g.beginPath();g.moveTo(s*.15,0);g.lineTo(s*.45,-s*.02);g.lineTo(s*.15,s*.05);g.fill();g.beginPath();g.moveTo(s*.2,-s*.02);g.lineTo(s*.05,-s*.14);g.lineTo(s*.12,0);g.fill()}g.restore()};
return k};
