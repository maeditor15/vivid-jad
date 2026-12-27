// Page engine for the Vivid Jad site: video players, the hero montage, the page
// timeline, the portfolio filter and the contact form.
// boot(view) runs after each route renders and returns a cleanup function.
export function boot(view){
const cleanups=[];let dead=false;
const iv=(f,t)=>{const i=setInterval(f,t);cleanups.push(()=>clearInterval(i));return i};
const on=(ev,f,o)=>{addEventListener(ev,f,o);cleanups.push(()=>removeEventListener(ev,f,o))};
const onEl=(el,ev,f,o)=>{el.addEventListener(ev,f,o);cleanups.push(()=>el.removeEventListener(ev,f,o))};

const $=id=>document.getElementById(id)||document.createElement('div');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const curView=()=>document.getElementById('v-'+view);
let J=null; /* the zoom journey on Home, null on other pages */
const p2=n=>String(n).padStart(2,'0');

/* ===== videos: native <video>, one click to play ===== */
const VID={fahad:["1Th7CPhBAgpzj45kc_l4bz8HhphCpu_tp","Fahad, talking-head reel"],v1reel:["1pX2DgRN_AkW32bEbWrQenUhyJi6yZB7z","Podcast-style talking head"],hook:["podcast-hook","Podcast hook"],loop:["1izbLf9_75VJm5pE9FzpW0a9mmaWEy3uS","Loop Subscriptions churn video"],holdout:["1tI0s3_AqkAEYVjzQSgbs04XZI3lh9mmp","How to set up a holdout test"],sydney:["15QF5v_BOJRt1jwuT8xFAY9fXdmj0CswF","Sydney Marathon teaser"],bradley:["1aVeay1xTE03yL5iD_WzTvZE0BNFeDNUP","Bradley Romp story"],reV1:["1wF3JOHd2ki3qFQ4i2sEJr6LXwTYUtVlF","On-camera property reel"],max:["1oLCwiGihlUNx2z65FjWQyprzA-z5EM5g","Max Bruhn Marbella"],lewis:["1y2diOzowrjTtdDrzml46--iqOj10PmkO","Lewisville pros & cons"],rev:["1EKMlZkqWuWH2zyEYea7TRCQCqcpfnLH4","Real estate long-form edit"],justin:["1wbt5kD64Vpligv3RFwmsB7FeSYqkvM0G","Moving to Justin"],yt1:["1njHo6esQsy0MxSMACgtbp9YoqVXfDU0I","Faceless YouTube, short edit"],yt2:["13at75v-hWXYNwzSk4-J-knaX6LuKqULV","Faceless YouTube, long-form"]};
/* running times in seconds, read from the files */
const DUR={"podcast-hook":30,"1zUS_IBZ4GpCwsVhWVDbMc2TNF_v-Gka1":54,"1Th7CPhBAgpzj45kc_l4bz8HhphCpu_tp":32,"1pX2DgRN_AkW32bEbWrQenUhyJi6yZB7z":86,"1izbLf9_75VJm5pE9FzpW0a9mmaWEy3uS":498,"1tI0s3_AqkAEYVjzQSgbs04XZI3lh9mmp":351,"15QF5v_BOJRt1jwuT8xFAY9fXdmj0CswF":62,"1aVeay1xTE03yL5iD_WzTvZE0BNFeDNUP":266,"1wF3JOHd2ki3qFQ4i2sEJr6LXwTYUtVlF":14,"1oLCwiGihlUNx2z65FjWQyprzA-z5EM5g":62,"1y2diOzowrjTtdDrzml46--iqOj10PmkO":586,"1EKMlZkqWuWH2zyEYea7TRCQCqcpfnLH4":659,"1wbt5kD64Vpligv3RFwmsB7FeSYqkvM0G":642,"1njHo6esQsy0MxSMACgtbp9YoqVXfDU0I":38,"13at75v-hWXYNwzSk4-J-knaX6LuKqULV":919};
const mmss=t=>{t=Math.max(0,Math.round(t||0));return `${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`};
const svi=(c,d)=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const IC={play:svi('i1','<path d="M8 5v14l11-7z"/>'),pause:svi('i2','<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>'),vol:svi('i1','<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2"/>'),mute:svi('i2','<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2"/>'),fs:svi('','<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2"/>')};
/* short clips are served by the site itself (public/media); a trailing + means there
   is also a sharper AV1 copy for browsers that can play it. Drive is the last resort. */
const HOST={"podcast-hook":"podcast-hook+","1zUS_IBZ4GpCwsVhWVDbMc2TNF_v-Gka1":"showreel+","15QF5v_BOJRt1jwuT8xFAY9fXdmj0CswF":"sydney","1oLCwiGihlUNx2z65FjWQyprzA-z5EM5g":"marbella","1Th7CPhBAgpzj45kc_l4bz8HhphCpu_tp":"fahad","1pX2DgRN_AkW32bEbWrQenUhyJi6yZB7z":"podcast","1wF3JOHd2ki3qFQ4i2sEJr6LXwTYUtVlF":"property-reel","1njHo6esQsy0MxSMACgtbp9YoqVXfDU0I":"youtube-short"};
const vsrcs=(id,v)=>{const h=HOST[id],n=h&&h.replace('+',''),l=[];if(h!==n&&h&&v.canPlayType('video/mp4; codecs="av01.0.08M.08, mp4a.40.2"')==='probably')l.push(`/media/${n}.av1.mp4`);if(h)l.push(`/media/${n}.mp4`);if(id.length>20)l.push(`/v/${id}`);return l};
/* vertical (9:16) files: shown whole on a blurred backdrop when the frame is landscape */
const TALL=new Set(["1Th7CPhBAgpzj45kc_l4bz8HhphCpu_tp","1pX2DgRN_AkW32bEbWrQenUhyJi6yZB7z","1wF3JOHd2ki3qFQ4i2sEJr6LXwTYUtVlF","1oLCwiGihlUNx2z65FjWQyprzA-z5EM5g"]);
const vplay=([id,t],tag='')=>`<div class="vp${TALL.has(id)?' tall':''}" data-id="${id}" style="--bg:url(/thumbs/${id}.jpg)"><video playsinline preload="none" poster="/thumbs/${id}.jpg"></video>
<button type="button" class="vposter" aria-label="Play ${t}"><span class="pl"></span><span class="vg">${tag?`<em>${tag}</em>`:''}<b>${t}</b>${DUR[id]?`<span>${mmss(DUR[id])}</span>`:''}</span></button>
<div class="vc"><button type="button" class="vpp" aria-label="Play or pause">${IC.play}${IC.pause}</button><div class="vbar" role="slider" aria-label="Seek" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><span class="vtime">0:00</span><button type="button" class="vmu" aria-label="Mute or unmute">${IC.vol}${IC.mute}</button><button type="button" class="vfs" aria-label="Full screen">${IC.fs}</button></div></div>`;
$('showreel').innerHTML=vplay(["1zUS_IBZ4GpCwsVhWVDbMc2TNF_v-Gka1","Showreel for Slvn."]);
const vpOf=el=>el&&el.closest('.vp');
const stopOthers=me=>document.querySelectorAll('.vp video').forEach(v=>{if(v!==me&&!v.paused)v.pause()});
const fallback=vp=>{const id=vp.dataset.id,t=(vp.querySelector('.vposter')||{}).ariaLabel||'Video';if(vp.classList.contains('fb'))return;
 /* a clip that is not on Drive goes back to its poster, ready for another try */
 if(id.length<=20){const v=vp.querySelector('video');v.removeAttribute('src');v.load();vp.classList.remove('on','ld','playing');return}
 vp.classList.add('fb');vp.innerHTML=`<iframe src="https://drive.google.com/file/d/${id}/preview" title="${t.replace(/^(Play|Pause) /,'')}" allow="autoplay; fullscreen" allowfullscreen></iframe>`};
const toggle=vp=>{const v=vp.querySelector('video');if(!v)return;
 if(!v.getAttribute('src')){v._next=vsrcs(vp.dataset.id,v);v.src=v._next.shift();v.preload='auto'}
 if(v.paused||v.ended){stopOthers(v);vp.classList.add('on','ld');const p=v.play();if(p&&p.catch)p.catch(err=>{if(err&&err.name==='NotAllowedError'){v.muted=true;vp.classList.add('mu');v.play().catch(()=>{})}})}
 else v.pause()};
onEl(document,'click',e=>{const t=e.target;const vp=vpOf(t);if(!vp||vp.classList.contains('fb'))return;
 const v=vp.querySelector('video');
 if(t.closest('.vmu')){v.muted=!v.muted;vp.classList.toggle('mu',v.muted);return}
 if(t.closest('.vfs')){const f=vp.requestFullscreen?()=>vp.requestFullscreen():v.webkitEnterFullscreen?()=>v.webkitEnterFullscreen():null;
  if(document.fullscreenElement)document.exitFullscreen();else if(f)f();return}
 if(t.closest('.vbar')){const r=t.closest('.vbar').getBoundingClientRect();if(v.duration)v.currentTime=clamp((e.clientX-r.left)/r.width)*v.duration;return}
 if(t.closest('.vc')&&!t.closest('.vpp'))return;
 e.preventDefault();toggle(vp)});
onEl(document,'keydown',e=>{const b=e.target.closest&&e.target.closest('.vbar');if(!b)return;const v=vpOf(b).querySelector('video');if(!v.duration)return;
 if(e.key==='ArrowRight'){v.currentTime=Math.min(v.duration,v.currentTime+5);e.preventDefault()}if(e.key==='ArrowLeft'){v.currentTime=Math.max(0,v.currentTime-5);e.preventDefault()}});
const vev=(ev,f)=>onEl(document,ev,e=>{const v=e.target;if(v&&v.tagName==='VIDEO'&&vpOf(v))f(v,vpOf(v))},true);
vev('play',(v,vp)=>{stopOthers(v);vp.classList.add('on','playing');const b=vp.querySelector('.vposter');b.setAttribute('aria-label',b.ariaLabel.replace(/^Play /,'Pause '))});
vev('playing',(v,vp)=>vp.classList.remove('ld'));
vev('waiting',(v,vp)=>vp.classList.add('ld'));
vev('pause',(v,vp)=>{vp.classList.remove('playing','ld');const b=vp.querySelector('.vposter');b.setAttribute('aria-label',b.ariaLabel.replace(/^Pause /,'Play '))});
vev('ended',(v,vp)=>vp.classList.remove('playing'));
vev('timeupdate',(v,vp)=>{const p=v.duration?v.currentTime/v.duration*100:0;vp.querySelector('.vbar i').style.width=p+'%';vp.querySelector('.vbar').setAttribute('aria-valuenow',Math.round(p));vp.querySelector('.vtime').textContent=mmss(v.currentTime)});
vev('error',(v,vp)=>{if(!v.getAttribute('src'))return;if(!v._next||!v._next.length)return fallback(vp);
 const t=v.currentTime;v.src=v._next.shift();if(t)v.currentTime=t;v.play().catch(()=>{})});
cleanups.push(()=>document.querySelectorAll('.vp video').forEach(v=>v.pause()));
/* the hero button scrolls to the showreel and starts it */
document.querySelectorAll('#hero a[href="#reel"]').forEach(a=>onEl(a,'click',ev=>{if(J){ev.preventDefault();J.go(document.getElementById('reel'))}const vp=document.querySelector('#showreel .vp');if(vp&&!vp.classList.contains('playing')&&!vp.classList.contains('fb'))toggle(vp)}));
/* colour demo slider */
{const g=document.getElementById('grade'),r=g&&g.querySelector('input');if(r)onEl(r,'input',()=>g.style.setProperty('--p',r.value+'%'))}

/* ===== hero: a silent loop of finished motion graphics, 3.6 s per project. The strip is its timeline.
   Stills stand in until it plays, and for reduced motion or data saver. ===== */
const HERO=[["villa","How to set up a holdout test"],["podcast","Faceless YouTube, short edit"],["bradley","Loop Subscriptions churn video"],["marathon","Faceless YouTube, long-form"],["justin","Real estate long-form maps"]];
{const bg=document.getElementById('bgv');if(bg){
 const SH=3600,N=HERO.length;let cur=-1,t0=performance.now(),raf=0,seen=true;
 bg.innerHTML=HERO.map(([k],i)=>`<img ${i?'data-':''}src="/hero/${k}.webp" alt="" width="1600" height="900">`).join('');
 const im=[...bg.children],hs=$('hs');
 hs.innerHTML=HERO.map(([k,n])=>`<button type="button" aria-label="Show a frame from ${n}" style="background-image:url(/hero/${k}-s.webp)"></button>`).join('')+'<i></i>';
 const bt=[...hs.querySelectorAll('button')],ph=hs.querySelector('i');
 let vid=null,live=false;const scene=bg.closest('.sc');
 if(!reduce&&!(navigator.connection&&navigator.connection.saveData)){
  vid=document.createElement('video');vid.muted=true;vid.loop=true;vid.playsInline=true;vid.setAttribute('playsinline','');vid.preload='auto';
  const px=innerWidth*(devicePixelRatio||1),list=[];
  if(px>1500&&vid.canPlayType('video/mp4; codecs="av01.0.12M.08"')==='probably')list.push('hero-1440');
  list.push(innerWidth<=860?'hero-720':'hero-1080');
  vid.src=`/media/${list.shift()}.mp4`;
  onEl(vid,'error',()=>{if(list.length)vid.src=`/media/${list.shift()}.mp4`;else live=false});
  onEl(vid,'playing',()=>{live=true;vid.classList.add('on')});
  bg.append(vid);cleanups.push(()=>{vid.pause();vid.removeAttribute('src');vid.load()})}
 const load=i=>{const m=im[i];if(m.dataset.src){m.src=m.dataset.src;delete m.dataset.src}};
 const cutTo=i=>{if(i===cur)return;cur=i;load(i);load((i+1)%N);im.forEach((m,j)=>m.classList.toggle('on',j===i));bt.forEach((b,j)=>b.classList.toggle('on',j===i));$('hname').textContent=HERO[i][1]};
 const frame=now=>{raf=0;if(dead)return;if(vid&&vid.paused&&vid.readyState>1&&(!J||scene.classList.contains('now')))vid.play().catch(()=>{});
  const t=live?Math.min(vid.currentTime*1000,SH*N-1):((now-t0)%(SH*N)+SH*N)%(SH*N),i=Math.floor(t/SH),b=bt[i];cutTo(i);
  ph.style.transform=`translateX(${(b.offsetLeft+b.offsetWidth*(t%SH)/SH).toFixed(1)}px)`;
  const f=Math.floor(t/1000*24);$('htc').textContent=`00:00:${p2(Math.floor(f/24))}:${p2(f%24)}`;
  if(seen&&!reduce)raf=requestAnimationFrame(frame)};
 bt.forEach((b,i)=>onEl(b,'click',()=>{t0=performance.now()-i*SH-1;if(live)vid.currentTime=i*SH/1000+.02;if(!raf)raf=requestAnimationFrame(frame)}));
 const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!raf)raf=requestAnimationFrame(frame)});io.observe(bg);
 cutTo(0);raf=requestAnimationFrame(frame);
 cleanups.push(()=>{io.disconnect();cancelAnimationFrame(raf)});
}}

/* ===== home: work by category ===== */
$('ph2').innerHTML=[VID.fahad,VID.v1reel].map(v=>`<div class="fv" data-z="${v===VID.fahad?.45:0}">${vplay(v)}</div>`).join('')+`<div class="say" data-z=".7"><div class="fw">${vplay(VID.hook)}</div><p class="lead">Real people, real pauses. I keep the breath in and cut the rest.</p></div>`;
const CUTS={ecom:[VID.loop,VID.holdout],doc:[VID.sydney,VID.bradley],estate:[VID.lewis,VID.justin,VID.rev],yt:[VID.yt1,VID.yt2]};
$('reels').innerHTML=[VID.max,VID.reV1].map((v,i)=>`<div class="fv" data-z="${i?.45:.2}">${vplay(v)}</div>`).join('');
document.querySelectorAll('[data-cut]').forEach(c=>{const v=CUTS[c.dataset.cut];if(!v)return;const st=c.querySelector('.stage'),bin=c.querySelector('.bin');
 bin.innerHTML=v.map(([id,t])=>`<li tabindex="0" role="button" aria-label="Play ${t}"><img src="/thumbs/${id}.jpg" alt="" width="104" height="60" loading="lazy"><div><b>${t}</b><span class="tc">${mmss(DUR[id])}</span></div></li>`).join('');
 const li=[...bin.children];
 const show=(k,go)=>{st.querySelectorAll('video').forEach(x=>x.pause());st.innerHTML=vplay(v[k]);li.forEach((l,j)=>l.classList.toggle('on',j===k));
  if(go){const r=st.getBoundingClientRect();if(!J&&(r.top<70||r.bottom>innerHeight))st.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'});toggle(st.querySelector('.vp'))}};
 li.forEach((l,k)=>{onEl(l,'click',()=>show(k,1));onEl(l,'keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(k,1)}})});
 show(0)});
document.querySelectorAll('.fmt div').forEach(d=>d.style.backgroundImage='url(/thumbs/1y2diOzowrjTtdDrzml46--iqOj10PmkO.jpg)');

/* services */
$('notes').innerHTML=[["Short-form reels","Hooks in the first second and captions that hold attention."],["Talking head","Founders and creators, cut tight."],["YouTube editing","Long-form, paced for retention."],["Documentary","Real stories with a real arc."],["Real estate","Aerials to front door, reels to long-form."],["Colour and sound","Grade, clean-up and a proper mix."]].map(s=>`<div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');

/* timeline: V2 titles, V1 picture, A1 voice, A2 music, A3 effects */
{const th=v=>`background-image:url(/thumbs/${v[0]}.jpg)`;
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const wave=(n,f)=>{let d='';for(let i=0;i<n;i++){const h=clamp(f(i/n)*(.45+rnd()*.55),.04,1)*46;d+=`M${i*3} ${(25-h/2).toFixed(1)}h2v${h.toFixed(1)}h-2z`}return `<svg viewBox="0 0 ${n*3} 50" preserveAspectRatio="none"><path d="${d}"/></svg>`};
 const at=(l,w)=>`left:${l}%;width:calc(${w}% - 3px)`;
 const V2=[[3,13,"Hook title"],[31,12,"Lower third"],[58,14,"Location title"],[88,12,"End card"]].map(([l,w,t])=>`<i class="cl g" style="${at(l,w)}">${t}</i>`).join('');
 const V1=[[0,22,VID.lewis],[22,16,VID.justin],[38,24,VID.rev],[62,18,VID.bradley],[80,20,VID.sydney]].map(([l,w,v])=>`<i class="cl f" style="${at(l,w)};${th(v)}"><b>${v[1]}</b></i>`).join('');
 const A1=[[0,36],[38,40],[80,20]].map(([l,w])=>`<i class="cl w" style="${at(l,w)}">${wave(w*5,x=>Math.abs(Math.sin(x*w*.9))*(.35+.65*Math.abs(Math.sin(x*w*.23))))}</i>`).join('');
 const A2=`<i class="cl w m" style="${at(0,100)}">${wave(420,x=>.25+.35*x+.2*Math.abs(Math.sin(x*60)))}</i>`;
 const A3=[[2,6],[21,4],[37,5],[61,4],[79,6],[94,5]].map(([l,w])=>`<i class="cl w" style="${at(l,w)}">${wave(w*6,x=>Math.exp(-x*4))}</i>`).join('');
 $('tracks').innerHTML=[["V2","",V2],["V1","v",V1],["A1","a",A1],["A2","a",A2],["A3","a",A3]].map(([n,c,h])=>`<div class="tr"><span>${n}</span><div class="tk ${c}">${h}</div></div>`).join('');}

/* ===== portfolio: categories (PC) and projects (PJ: title, category, type, shape, id) ===== */
const PC=[
 {t:"Talking head",n:"Real people, real pauses. I keep the breath in."},
 {t:"E-commerce explainers",n:"Data that’s easy to follow, without the lecture."},
 {t:"Documentary",n:"Music, pacing and a real arc."},
 {t:"Real estate",n:"From the aerial to the front door in one move."},
 {t:"YouTube automation",n:"Paced for retention from the first second."}
];
const PJ=[
 ["Fahad, talking-head reel",0,"Reel","9:16","t","1Th7CPhBAgpzj45kc_l4bz8HhphCpu_tp"],["Podcast-style talking head",0,"Reel","9:16","t","1pX2DgRN_AkW32bEbWrQenUhyJi6yZB7z"],["Podcast hook",0,"Hook","16:9","w","podcast-hook"],
 ["Loop Subscriptions churn video",1,"Long-form","16:9","w","1izbLf9_75VJm5pE9FzpW0a9mmaWEy3uS"],["How to set up a holdout test",1,"Long-form","16:9","w","1tI0s3_AqkAEYVjzQSgbs04XZI3lh9mmp"],
 ["Sydney Marathon teaser",2,"Teaser","16:9","w","15QF5v_BOJRt1jwuT8xFAY9fXdmj0CswF"],["Bradley Romp story",2,"Story","16:9","w","1aVeay1xTE03yL5iD_WzTvZE0BNFeDNUP"],
 ["On-camera property reel",3,"Reel","9:16","t","1wF3JOHd2ki3qFQ4i2sEJr6LXwTYUtVlF"],["Max Bruhn Marbella",3,"Reel","9:16","t","1oLCwiGihlUNx2z65FjWQyprzA-z5EM5g"],["Lewisville pros & cons",3,"Long-form","16:9","w","1y2diOzowrjTtdDrzml46--iqOj10PmkO"],["Real estate long-form edit",3,"Long-form","16:9","w","1EKMlZkqWuWH2zyEYea7TRCQCqcpfnLH4"],["Moving to Justin",3,"Long-form","16:9","w","1wbt5kD64Vpligv3RFwmsB7FeSYqkvM0G"],
 ["Faceless YouTube, short edit",4,"YouTube","16:9","w","1njHo6esQsy0MxSMACgtbp9YoqVXfDU0I"],["Faceless YouTube, long-form",4,"YouTube","16:9","w","13at75v-hWXYNwzSk4-J-knaX6LuKqULV"]
];
$('tabs').innerHTML='<button role="tab" aria-selected="true" data-c="all">All work</button>'+PC.map((c,i)=>`<button role="tab" aria-selected="false" data-c="${i}">${c.t}</button>`).join('');
$('groups').innerHTML=PC.map((c,ci)=>{const mine=PJ.filter(p=>p[1]===ci),ta=mine.filter(p=>p[4]==='t'),wi=mine.filter(p=>p[4]==='w');
 const fig=(p,full)=>`<div${full?' class="full"':''}><div class="${p[4]==='t'?'fv':'fw'}">${vplay([p[5],p[0]])}</div><div class="cap"><b>${p[0]}</b><span>${p[2]}, ${p[3]}</span></div></div>`;
 return `<div class="grp" data-c="${ci}" data-seg="${c.t}"><div class="wrap"><div class="gtop${ta.length?' ht':''}"><div><h2>${c.t}</h2><p class="lead">${c.n}</p></div>${ta.length?`<div class="talls">${ta.map(p=>fig(p)).join('')}</div>`:''}</div>${wi.length?`<div class="wides">${wi.map((p,i)=>fig(p,wi.length%2&&!i)).join('')}</div>`:''}</div></div>`}).join('');
const grps=[...document.querySelectorAll('.grp')];
onEl($('tabs'),'click',e=>{const b=e.target.closest('button');if(!b)return;
 [...$('tabs').children].forEach(x=>x.setAttribute('aria-selected',x===b));
 grps.forEach(g=>g.hidden=b.dataset.c!=='all'&&g.dataset.c!==b.dataset.c);
 document.querySelectorAll('.grp[hidden] video').forEach(v=>v.pause());
 measure();
 const top=document.querySelector('.bins').getBoundingClientRect().top+scrollY-70;if(scrollY>top)scrollTo({top,behavior:reduce?'auto':'smooth'})});

/* ===== about ===== */
$('vcards').innerHTML=[["Story first","Structure before effects, always."],["Hook in one second","If the first frame is weak, nothing else matters."],["Cut to the beat","Pace follows breath, music and meaning."],["One clean look","A grade that makes every shot one film."],["Sound is half","Music, effects and a mix you can feel."],["On time, every time","Clear timelines and honest updates."]].map(v=>`<div><h3>${v[0]}</h3><p>${v[1]}</p></div>`).join('');
const APPS=[["Pr","Premiere Pro"],["Ae","After Effects"],["Ps","Photoshop"],["DR","DaVinci Resolve"],["Au","Audition"]];
$('kr3').innerHTML=APPS.map(a=>`<li><i>${a[0]}</i>${a[1]}</li>`).join('');
$('strip').innerHTML=[["Brief","Goal, audience, platform and references agreed before a single cut."],["Story cut","Selects and structure first: the hook, the arc and the payoff."],["Polish","Pacing, colour, sound design, captions and motion graphics."],["Delivery","Exports for every platform, with revisions until it feels right."]].map((s,i)=>`<div><span class="n">${i+1}</span><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');

/* ===== contact form ===== */
let lastMsg='';
onEl($('slate'),'submit',e=>{e.preventDefault();
 const v=id=>$(id).value.trim();
 if(!v('f-name')){$('ferr').textContent='Add your name so Asjad knows who it’s from.';$('f-name').focus();return}
 $('ferr').textContent='';
 lastMsg=[`Hi Asjad, this is ${v('f-name')}.`,`Project: ${v('f-type')}`,v('f-count')&&`Videos: ${v('f-count')}`,v('f-date')&&`Deadline: ${v('f-date')}`,v('f-link')&&`Footage: ${v('f-link')}`,v('f-msg')&&`Notes: ${v('f-msg')}`].filter(Boolean).join('\n');
 $('outtx').textContent=lastMsg;
 $('wa').href='https://wa.me/923192423938?text='+encodeURIComponent(lastMsg);
 $('out').hidden=false;$('cpst').textContent='Nothing is sent from this page. WhatsApp opens with the message filled in, and you press send.';
 measure();
 $('out').scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});
});
onEl($('cp'),'click',async()=>{try{await navigator.clipboard.writeText(lastMsg);$('cpst').textContent='Copied. Paste it into WhatsApp, email or Upwork.'}catch(err){$('cpst').textContent='Copy was blocked here. Select the text above and copy it.'}});


/* local time in the footer */
const clock=()=>{const d=new Date(Date.now()+5*3600e3);$('pk').textContent=`Pakistan, ${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())} local time`};
clock();iv(clock,30000);

/* ===== zoom journey (Home): scrolling moves a camera forward through the scenes.
   Every [data-z] piece is drawn in perspective from the centre of the screen, so
   near pieces rush past first and the next scene arrives from inside the last. ===== */
{const F=document.getElementById('fly');if(F&&!reduce){
 F.classList.add('on');document.documentElement.classList.add('zooming');
 const cam=F.firstElementChild,sc=[...cam.querySelectorAll('.sc')],N=sc.length,ease=x=>{x=clamp(x);return x*x*(3-2*x)};
 let STEP=1000,pos=0,raf=0,act=-1,cw=0,ch=0,sets=[],settle=0,dir=1,lastY=0,touch=false;
 /* real frames that fly past between scenes */
 const ids=[VID.lewis,VID.max,VID.bradley,VID.rev,VID.fahad,VID.sydney,VID.justin,VID.v1reel,VID.yt2,VID.reV1,VID.loop,VID.yt1].map(v=>v[0]);
 const spots=[[-.34,-.24],[.36,.2],[.3,-.3],[-.36,.26]],fl=[];
 for(let i=0;i<N-1;i++)for(let k=0;k<3;k++){const id=ids[(i*3+k)%ids.length],q=spots[(i+k)%4];fl.push({id,tall:TALL.has?TALL.has(id):!!TALL[id],x:q[0],y:q[1],at:i+.46+k*.09})}
 $('flyers').innerHTML=fl.map(f=>`<img src="/thumbs/${f.id}.jpg" alt="" class="${f.tall?'t':''}">`).join('');
 fl.forEach((f,i)=>f.el=$('flyers').children[i]);
 $('rings').innerHTML='<i></i>'.repeat(6);const rings=[...$('rings').children];
 const lay=()=>{STEP=innerWidth<=860?620:950;cw=cam.clientWidth;ch=cam.clientHeight;F.style.height=(N-1)*STEP+ch+'px';
  const c=cam.getBoundingClientRect();
  sets=sc.map(s=>{s.style.visibility='visible';const it=[...s.querySelectorAll('[data-z]')];it.forEach(x=>x.style.transform='');
   const inn=s.querySelector('.in');let z=1;
   if(inn){inn.style.zoom='';const cs=getComputedStyle(s),room=ch-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
    for(let n=0;n<5;n++){const h=inn.getBoundingClientRect().height;if(h<=room+1)break;z=Math.max(.55,z*room/h*.99);inn.style.zoom=z}}
   return it.map(x=>{const b=x.getBoundingClientRect();return{el:x,d:+x.dataset.z,x:(b.left+b.width/2-c.left-cw/2)/z,y:(b.top+b.height/2-c.top-ch/2)/z}})});
  act=-1;draw()};
 const draw=()=>{
  sets.forEach((it,i)=>{const u=pos-i,a=Math.abs(u),s=sc[i];
   if(a>(u<0?.7:.66)){if(s.style.visibility!=='hidden')s.style.visibility='hidden';return}
   s.style.visibility='visible';
   it.forEach(o=>{let k,op;
    if(u>=0){k=1/Math.max(.1,1-a*1.25*(1+o.d));op=(1-ease((k-1.6)/2.8))*ease((.66-a)/.24)}
    else{k=1/(1+a*3*(1+o.d*.6));op=ease((.7-a)/.4)}
    o.el.style.transform=a?`translate(${(o.x*(k-1)).toFixed(1)}px,${(o.y*(k-1)).toFixed(1)}px) scale(${k.toFixed(4)})`:'';
    o.el.style.opacity=a?op.toFixed(3):''})});
  fl.forEach(f=>{const v=pos-f.at;if(v<-.34||v>.33){if(f.el.style.visibility!=='hidden')f.el.style.visibility='hidden';return}
   const k=.5/Math.max(.06,1-v*2.4);f.el.style.visibility='visible';f.el.style.opacity=(clamp((v+.34)/.3)*clamp((.33-v)/.12)).toFixed(3);
   f.el.style.transform=`translate(-50%,-50%) translate(${(f.x*cw*k*1.5).toFixed(1)}px,${(f.y*ch*k*1.5).toFixed(1)}px) scale(${k.toFixed(4)})`});
  rings.forEach((g,i)=>{const t=((pos*1.3+i/6)%1+1)%1;g.style.transform=`scale(${(.07*Math.pow(22,t)).toFixed(4)})`;g.style.opacity=(Math.sin(t*Math.PI)*.8).toFixed(3)});
  const n=clamp(Math.round(pos),0,N-1);
  if(n!==act){act=n;sc.forEach((s,i)=>{s.inert=i!==n;s.classList.toggle('now',i===n);if(i!==n){s.querySelectorAll('video').forEach(v=>{if(!v.paused)v.pause()});s.querySelectorAll('.vp iframe').forEach(f=>{const vp=f.closest('.vp'),id=(f.src.match(/\/d\/([^/]+)/)||[])[1];if(id&&vp)vp.outerHTML=vplay([id,f.title])})}})}
  J.u=i=>pos-i;render()};
 /* one spring drives the camera, so its speed never jumps. Wheel and keys set the goal
    (always a whole scene) and the scrollbar follows; a finger or the scrollbar leads instead. */
 let goal=0,vel=0,raw=0,wrote=0,native=false,wheelAt=0,W0=6,last=0;
 const near=(p,d)=>clamp(d>0?Math.ceil(p-.06):Math.floor(p+.06),0,N-1);
 const frame=now=>{raf=0;if(dead)return;const dt=(last?Math.min(50,now-last):16)/1000,w=native?14:W0,x=pos-goal,c=vel+w*x,e=Math.exp(-w*dt);
  pos=clamp(goal+(x+c*dt)*e,0,N-1);vel=(vel-w*c*dt)*e;
  const done=Math.abs(pos-goal)<.0006&&Math.abs(vel)<.004;if(done){pos=goal;vel=0}
  if(!native){scrollTo({top:pos*STEP,behavior:'instant'});wrote=scrollY}
  draw();if(done)last=0;else{last=now;raf=requestAnimationFrame(frame)}};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
 const aim=(p,w=6)=>{clearTimeout(settle);native=false;W0=w;goal=clamp(p,0,N-1);kick()};
 on('wheel',ev=>{if(ev.ctrlKey||Math.abs(ev.deltaX)>Math.abs(ev.deltaY)||!ev.deltaY)return;ev.preventDefault();
  const dy=ev.deltaY*(ev.deltaMode===1?33:ev.deltaMode===2?innerHeight:1),d=dy>0?1:-1,t=performance.now();
  if(t-wheelAt>200||d!==dir)raw=pos;wheelAt=t;dir=d;
  raw=clamp(raw+dy/(Math.abs(dy)<50?700:420),Math.max(0,pos-1.2),Math.min(N-1,pos+1.2));
  const g=near(raw,d);aim(native||(goal-pos)*d<=0?g:d>0?Math.max(goal,g):Math.min(goal,g))},{passive:false});
 on('keydown',ev=>{if(ev.defaultPrevented||ev.ctrlKey||ev.metaKey||ev.altKey||ev.target.closest('input,textarea,select,[role=slider]'))return;const k=ev.key;
  if(k===' '&&ev.target.closest('button,a'))return;
  const d=k==='ArrowDown'||k==='PageDown'||(k===' '&&!ev.shiftKey)?1:k==='ArrowUp'||k==='PageUp'||k===' '?-1:0;
  if(d){ev.preventDefault();dir=d;aim(Math.round(goal)+d)}else if(k==='Home'||k==='End'){ev.preventDefault();aim(k==='Home'?0:N-1,3)}});
 /* a finger lifted between two scenes: the same spring carries on to the next one */
 const rest=()=>{if(!touch&&!dead&&native)aim(near(scrollY/STEP,dir))};
 on('scroll',()=>{const y=scrollY;if(Math.abs(y-wrote)<2)return;if(y!==lastY)dir=y>lastY?1:-1;lastY=y;wrote=-9;native=true;goal=clamp(y/STEP,0,N-1);clearTimeout(settle);settle=setTimeout(rest,90);kick()},{passive:true});
 on('touchstart',()=>{touch=true;clearTimeout(settle);if(!native&&raf){native=true;goal=scrollY/STEP;wrote=-9}lastY=scrollY},{passive:true});
 const lift=()=>{touch=false;clearTimeout(settle);settle=setTimeout(rest,90)};on('touchend',lift,{passive:true});on('touchcancel',lift,{passive:true});
 const jump=i=>{clearTimeout(settle);native=false;pos=goal=raw=i;vel=0;scrollTo({top:i*STEP,behavior:'instant'});wrote=scrollY;draw()};
 J={N,sc,lay,jump,same:()=>cam.clientWidth===cw&&cam.clientHeight===ch,at:()=>Math.round(goal),u:()=>0,top:s=>Math.max(0,sc.indexOf(s))*STEP,step:()=>STEP,go:s=>{const i=Math.max(0,sc.indexOf(s));aim(i,6/(1+.1*Math.max(0,Math.abs(i-pos)-1)))}};
 /* get the pictures decoded before their scene arrives */
 {const all=[...cam.querySelectorAll('img')];all.forEach(m=>{if(m.loading==='lazy')m.loading='eager'});const t=setTimeout(async()=>{for(const m of all){if(dead)return;try{if(m.src)await m.decode()}catch(err){}}},900);cleanups.push(()=>clearTimeout(t))}
 cleanups.push(()=>{clearTimeout(settle);cancelAnimationFrame(raf);document.documentElement.classList.remove('zooming')});
}}

/* ===== page timeline: sections are clips, scrolling moves the playhead ===== */
const rail=$('rail');let segs=[],rh=null,W=0,max=1;
function measure(soft){
 /* a phone's address bar sliding away is not a new layout */
 if(J&&soft===true&&J.same())return;
 const keep=J&&soft===true?J.at():-1;
 const s=curView()?[...curView().querySelectorAll('[data-seg]')].filter(e=>!e.hidden):[];
 if(J)J.lay();rail.innerHTML='';segs=[];rh=null;
 if(s.length>1){W=document.documentElement.clientWidth;const tops=s.map(e=>J?J.top(e):e.getBoundingClientRect().top+scrollY),end=document.documentElement.scrollHeight;
  max=Math.max(1,end-innerHeight);
  /* each clip spans the scroll range in which its section is the one on screen */
  const st=tops.map((t,i)=>i?Math.min(t-(J?J.step()*.5:innerHeight*.4),max*(J?.94:.985)):0);
  s.forEach((e,i)=>{const a=document.createElement('a');a.href='#'+(e.id||'');a.textContent=e.dataset.seg;const w=((i+1<s.length?st[i+1]:max)-st[i])/max*W;a.style.flex='0 0 '+Math.max(0,w)+'px';
   a.addEventListener('click',ev=>{ev.preventDefault();if(J)J.go(e);else scrollTo({top:i?tops[i]-60:0,behavior:reduce?'auto':'smooth'})});rail.append(a);segs.push([st[i],a])});
  rh=document.createElement('i');rail.append(rh)}
 if(keep>=0)J.jump(keep);
 render()}
function render(){
 const y=scrollY;
 if(rh){rh.style.transform=`translateX(${(clamp(y/max)*(W-2)).toFixed(1)}px)`;let k=0;segs.forEach((g,i)=>{if(y>=g[0]-1)k=i});segs.forEach((g,i)=>g[1].classList.toggle('on',i===k))}
 const tl=document.getElementById('tl');if(tl){const r=tl.getBoundingClientRect(),ph=$('phd'),t=J?clamp(J.u(J.sc.indexOf(tl.closest('.sc')))/.5+.5):clamp((innerHeight-r.top)/(innerHeight+r.height));ph.style.transform=`translateX(${(t*(tl.offsetWidth-ph.offsetLeft-18)).toFixed(1)}px)`}}
let tick=0;on('scroll',()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;if(!dead)render()})},{passive:true});
let rz;on('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(!dead)measure(true)},120)});
const fromHash=()=>{const h=decodeURIComponent(location.hash.slice(1));return h?document.getElementById(h):null};
if(!J){const el=fromHash();if(el)el.scrollIntoView();else scrollTo(0,0)}
measure();
if(J){const jump=()=>{const el=fromHash();J.jump(el?Math.max(0,J.sc.indexOf(el.closest('.sc')||el)):0)};jump();on('hashchange',jump)}
if(document.fonts)document.fonts.ready.then(()=>{if(!dead)measure()});
{const ro=new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(()=>{if(!dead)measure(true)},120)});ro.observe($('page'));cleanups.push(()=>{ro.disconnect();clearTimeout(rz);rail.innerHTML=''})}

/* sections rise in once as they arrive */
if(!reduce&&!J&&curView()){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 curView().querySelectorAll('.head,.row,.pair,.bento,.tl,.intro,.crow,#reel .fw,.talls,.wides,.cells,.apps').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('rv');io.observe(e)}});cleanups.push(()=>io.disconnect())}

/* wordmark: a silver spotlight fills the outline letters under the cursor */
curView()&&curView().querySelectorAll('.wm svg').forEach(svg=>{
 const g=svg.querySelector('radialGradient'),f=svg.querySelector('.wmf'),o=svg.querySelector('.wmo');
 const fit=()=>{try{const b=o.getBBox();if(b.width){svg.setAttribute('viewBox',`${(b.x-6).toFixed(1)} ${(b.y-4).toFixed(1)} ${(b.width+12).toFixed(1)} ${(b.height+8).toFixed(1)}`);g.setAttribute('r',(b.width*.2).toFixed(1))}}catch(err){}};
 fit();if(document.fonts)document.fonts.ready.then(()=>{if(!dead){fit()}});
 const auto=!matchMedia('(hover:hover) and (pointer:fine)').matches;
 let tx=0,ty=0,cx=null,cy=null,a=0,ta=0,raf=0,vis=false;
 const vb=()=>svg.viewBox.baseVal;
 const pt=e=>{const m=svg.getScreenCTM();if(!m)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());tx=p.x;ty=p.y;if(cx===null){cx=tx;cy=ty}};
 const step=t=>{raf=0;if(dead)return;
  if(auto&&vis){const b=vb();tx=b.x+b.width*(.5+.44*Math.sin(t/1700));ty=b.y+b.height*(.5+.3*Math.sin(t/1150));if(cx===null){cx=tx;cy=ty}ta=.85}
  if(cx===null)return;
  const k=reduce?1:.14;cx+=(tx-cx)*k;cy+=(ty-cy)*k;a+=(ta-a)*(reduce?1:.08);
  g.setAttribute('cx',cx.toFixed(1));g.setAttribute('cy',cy.toFixed(1));f.style.opacity=a.toFixed(3);
  if((auto&&vis&&!reduce)||Math.abs(ta-a)>.003||Math.abs(tx-cx)>.4||Math.abs(ty-cy)>.4)raf=requestAnimationFrame(step)};
 const go=()=>{if(!raf)raf=requestAnimationFrame(step)};
 cleanups.push(()=>cancelAnimationFrame(raf));
 if(auto){if(reduce){const b=vb();tx=cx=b.x+b.width/2;ty=cy=b.y+b.height/2;ta=.5;go()}
  else{const io=new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(!vis)ta=0;go()});io.observe(svg);cleanups.push(()=>io.disconnect())}}
 else{onEl(svg,'pointerenter',e=>{pt(e);ta=1;go()});onEl(svg,'pointermove',e=>{pt(e);go()});onEl(svg,'pointerleave',()=>{ta=0;go()})}
});
return ()=>{dead=true;cleanups.forEach(f=>f())};
}
