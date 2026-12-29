const road=document.querySelector('.road'),line=road.querySelector('.line'),[ghost,ink]=line.querySelectorAll('path'),stops=[...road.querySelectorAll('.stop')];
new IntersectionObserver(e=>document.querySelector('.hero').classList.toggle('away',!e[0].isIntersecting)).observe(document.querySelector('.hero h1'));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let pts=[],ys=[],amp=0,last=scrollY,busy=false;
function draw(){const r=road.getBoundingClientRect();
const p=stops.map(s=>{const b=s.querySelector('.dot').getBoundingClientRect();return[b.left+b.width/2-r.left,b.top+b.height/2-r.top]});
let d='M'+p[0];for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[x,y]=p[i],h=(y-b)/2;d+=`C${a},${b+h} ${x},${y-h} ${x},${y}`}
ghost.setAttribute('d',d);ys=p.map(q=>q[1]);const len=ghost.getTotalLength(),n=Math.ceil(len/7);pts=[];for(let i=0;i<=n;i++){const q=ghost.getPointAtLength(len*i/n);pts.push([q.x,q.y])}paint(0)}
// the red line is a string: scrolling plucks it, then it settles
function paint(t){const tip=innerHeight*.6-road.getBoundingClientRect().top,span=460;let d='';
for(const[x,y]of pts){if(y>tip)break;const k=tip-y,w=amp>.15&&k<span?amp*Math.sin(Math.PI*k/span)*Math.sin(k/19-t/70):0;d+=(d?'L':'M')+(x+w).toFixed(1)+' '+y.toFixed(1)}
ink.setAttribute('d',d);stops.forEach((s,n)=>s.classList.toggle('on',tip>=ys[n]-4))}
function hum(t){paint(t);amp*=.955;if(amp>.15)requestAnimationFrame(hum);else{amp=0;busy=false;paint(t)}}
addEventListener('scroll',()=>{const v=Math.abs(scrollY-last);last=scrollY;if(!calm)amp=Math.min(innerWidth<800?5:13,amp+v*.05);if(!busy){busy=true;requestAnimationFrame(hum)}},{passive:true});
new ResizeObserver(draw).observe(road);draw();
// Chladni figures: the sand is thrown into chaos, gathers on the still lines of a new tone, and is thrown again
const modes=[[2,5,-1],[1,4,1],[3,5,-1],[2,3,1],[3,7,-1],[1,3,1],[4,5,-1],[2,6,1],[1,6,-1],[3,4,1]];
document.querySelectorAll('[data-m]').forEach((c,ci)=>{const g=c.getContext('2d'),N=innerWidth<800?4200:6000,R=()=>new Float32Array(N),x=R(),y=R(),u=R(),ax=R(),ay=R(),bx=R(),by=R(),w=R();
let at=ci*3,on=false,t0=0,last=0,gone=0,flying=false;const P=Math.PI,FLY=1900,SIT=5000,WORK=4000;
for(let i=0;i<N;i++){x[i]=Math.random();y[i]=Math.random();u[i]=Math.random();w[i]=Math.random()*.35}
const step=()=>{const[m,n,q]=modes[at%10];
for(let i=0;i<N;i++){const a=x[i],b=y[i],na=n*P*a,ma=m*P*a,nb=n*P*b,mb=m*P*b,cna=Math.cos(na),cma=Math.cos(ma),cnb=Math.cos(nb),cmb=Math.cos(mb);
const f=cna*cmb+q*cma*cnb,fx=-P*(n*Math.sin(na)*cmb+q*m*Math.sin(ma)*cnb),fy=-P*(m*cna*Math.sin(mb)+q*n*cma*Math.sin(nb)),G=fx*fx+fy*fy+6,k=.0217*f/G,j=Math.abs(f)*.0117+.0011;
let X=a-k*fx+(Math.random()-.5)*j,Y=b-k*fy+(Math.random()-.5)*j;if(X<0)X=-X;if(X>1)X=2-X;if(Y<0)Y=-Y;if(Y>1)Y=2-Y;x[i]=X;y[i]=Y}};
const toss=()=>{for(let i=0;i<N;i++){ax[i]=x[i];ay[i]=y[i];bx[i]=Math.random();by[i]=Math.random()}};
const fly=k=>{for(let i=0;i<N;i++){const p=Math.min(1,Math.max(0,(k-w[i])/.65)),e=p*p*(3-2*p);x[i]=ax[i]+(bx[i]-ax[i])*e;y[i]=ay[i]+(by[i]-ay[i])*e}};
// the sand thins out unevenly towards the rim, so the lines end in tails of different length
const show=()=>{const s=Math.round(c.clientWidth*Math.min(1.5,devicePixelRatio));if(!s)return;if(c.width!==s)c.width=c.height=s;g.clearRect(0,0,s,s);g.fillStyle=c.dataset.c;const z=Math.max(1,s/400);
for(let i=0;i<N;i++){const a=x[i]-.5,b=y[i]-.5,h=Math.atan2(b,a),rim=.45+.045*Math.sin(3*h+ci*2)+.04*Math.sin(7*h+ci)+.03*Math.sin(13*h+ci*5);if(u[i]<(rim-Math.hypot(a,b))/.2)g.fillRect(x[i]*s,y[i]*s,z,z)}};
const run=t=>{if(!on)return;if(t-last>14){last=t;const d=t-t0;
if(flying){if(d<FLY)fly(d/FLY);else{fly(1);flying=false;at++;t0=t}}else if(d<WORK)step();else if(d<SIT)return requestAnimationFrame(run);else{toss();flying=true;t0=t}
show()}requestAnimationFrame(run)};
if(calm)for(let i=0;i<300;i++)step();new ResizeObserver(show).observe(c);show();if(calm)return;
new IntersectionObserver(q=>{const was=on;on=q[0].isIntersecting;if(on&&!was){t0=performance.now()-gone;requestAnimationFrame(run)}else if(!on&&was)gone=performance.now()-t0},{threshold:.15}).observe(c)});
// player: one track at a time, the waveform is the seek bar
{const au=new Audio(),rows=[...document.querySelectorAll('.track')];let cur=null;au.preload='auto';
const mm=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const ui=()=>{rows.forEach(r=>{const me=r===cur,b=r.querySelector('button');r.classList.toggle('now',me);r.classList.toggle('playing',me&&!au.paused);b.setAttribute('aria-label',(me&&!au.paused?'Pause ':'Play ')+r.dataset.t)})};
const pos=()=>{if(!cur)return;const d=+cur.dataset.d,k=au.currentTime/d;cur.style.setProperty('--k',Math.min(100,k*100)+'%');const i=cur.querySelector('input');i.value=au.currentTime;i.setAttribute('aria-valuetext',mm(au.currentTime));cur.querySelector('time').textContent=mm(au.currentTime)};
const load=r=>{if(cur===r)return;if(cur){cur.style.setProperty('--k','0%');cur.querySelector('input').value=0;cur.querySelector('time').textContent=mm(+cur.dataset.d)}cur=r;au.src='audio/'+r.dataset.id+'.m4a'};
const play=r=>{load(r);document.querySelectorAll('.live button.loud').forEach(b=>b.click());document.querySelectorAll('.pic video').forEach(v=>v.pause());au.play().catch(()=>{})};
rows.forEach(r=>{r.querySelector('button').addEventListener('click',()=>{r===cur&&!au.paused?au.pause():play(r)});r.querySelector('input').addEventListener('input',e=>{const v=+e.target.value;const fresh=r!==cur;if(fresh)play(r);const go=()=>{au.currentTime=v};au.readyState?go():au.addEventListener('loadedmetadata',go,{once:true})})});
au.addEventListener('timeupdate',pos);['play','pause'].forEach(e=>au.addEventListener(e,ui));au.addEventListener('ended',()=>{const n=cur.nextElementSibling;if(n)play(n);else ui()});
document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO'&&!e.target.muted)au.pause()},true);
document.querySelectorAll('.live button,.video').forEach(b=>b.addEventListener('click',e=>{if(e.isTrusted)au.pause()}))}
// one standing wave with its overtones
{const c=document.querySelector('.wave'),g=c.getContext('2d');let on=false;
const w=t=>{const z=Math.min(1.5,devicePixelRatio),W=c.clientWidth*z,H=c.clientHeight*z;if(c.width!==Math.round(W)||c.height!==Math.round(H)){c.width=W;c.height=H}g.clearRect(0,0,W,H);
[[3,.44,2600,'#cf2a1e',3],[6,.24,1300,'#000',1.2],[9,.13,867,'#000',1.2]].forEach(([k,a,T,col,lw])=>{g.beginPath();for(let x=0;x<=W;x+=4*z){const y=H/2+H*a*Math.sin(k*Math.PI*x/W)*Math.cos(2*Math.PI*t/T/2);x?g.lineTo(x,y):g.moveTo(x,y)}g.strokeStyle=col;g.lineWidth=lw*z;g.stroke()});if(on&&!calm)requestAnimationFrame(w)};
new IntersectionObserver(e=>{const was=on;on=e[0].isIntersecting;if(on&&!was)calm?w(0):requestAnimationFrame(w)}).observe(c)}
document.querySelectorAll('.video').forEach(v=>v.addEventListener('click',()=>{let f;if(v.dataset.film){f=document.createElement('video');f.src=v.dataset.film;f.controls=f.autoplay=f.playsInline=true}else{f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+v.dataset.yt+'?autoplay=1';f.title='Deus Fashion Show, live sound';f.allow='autoplay; fullscreen'}
v.replaceWith(f);f.focus()}));
const io=new IntersectionObserver(e=>e.forEach(x=>{const v=x.target;if(x.isIntersecting&&!v.dataset.off&&!calm)v.play().catch(()=>{});else v.pause()}),{threshold:.2});
document.querySelectorAll('.live button').forEach(b=>{const v=b.firstElementChild;io.observe(v);b.addEventListener('click',()=>{const on=v.muted;document.querySelectorAll('.live button').forEach(o=>{o.firstElementChild.muted=true;o.classList.remove('loud');o.lastElementChild.textContent='Play with sound'});if(on){v.muted=false;v.currentTime=0;b.classList.add('loud');b.lastElementChild.textContent='Sound off';v.play()}else if(calm)v.pause()})});
const box=document.querySelector('dialog'),big=box.querySelector('img');
document.querySelectorAll('[data-full]').forEach(b=>b.addEventListener('click',()=>{const i=b.querySelector('img');big.src=b.dataset.full;big.alt=i.alt;box.showModal()}));
box.addEventListener('click',()=>box.close());
