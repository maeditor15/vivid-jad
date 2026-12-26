// Scroll engine for the Vivid Jad site: parallax, the scroll-drawn green wire,
// tickers, generated props, the portfolio filter and the contact slate.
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

/* tickers */
const tick=(id,w)=>{const s=w.map(x=>`<span>${x}</span>`).join('');$(id).innerHTML=s+s+s+s};
tick('t1',["About me","Video editor","About me","Storyteller"]);
tick('t2',["Showreel","Best pieces","Showreel","Press play"]);
tick('t3',["The edit","Cut","Grade","Mix","Export"]);

/* services */
const sv=[["Short-form reels","hooks in the first second, captions that pop"],["Talking head","founders and creators, cut tight"],["YouTube editing","long-form paced for retention"],["Documentary","real stories with a real arc"],["Real estate","aerials to front door, reels to long-form"],["Colour + sound","grade, clean-up and a proper mix"]];
const rot=[-3,2,-1.5,2.5,-2,1.5];
$('notes').innerHTML=sv.map((s,i)=>`<div class="sn px" data-s="${[0.04,-0.06,0.08,-0.04,0.06,-0.08][i]}" style="--r:${rot[i]}deg" ${i===1||i===4?'data-node=".5,0"':''}><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');

/* phones */
const phoneArt=[
 ['#4e745f','#22332a','The edit is where the <span>story</span> happens'],
 ['#a8946b','#292116','3 tips that <span>doubled</span> our sales'],
 ['#415d53','#131d19','Marbella, <span>sea view</span>, 4 beds'],
 ['#d8d0bf','#4f412b','Stop doing <span>this</span> on camera'],
 ['#755f3f','#0e1210','Why founders <span>fail</span> on video'],
 ['#3e5a4a','#17211b','Day 1 of <span>building</span> in public']
];
const phone=([a,b,c],k)=>`<div class="phone"><div class="s"><svg viewBox="0 0 90 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="pg${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="90" height="190" fill="url(#pg${k})"/><circle cx="45" cy="78" r="20" fill="#cbb99f"/><path d="M8 190 C10 136 30 116 45 116 S80 136 82 190Z" fill="#212d26"/><path d="M25 72 C26 52 64 50 65 72 C61 60 29 60 25 72Z" fill="#131916"/></svg><div class="cap">${c}</div></div></div>`;
/* video players: native <video> streamed from Drive, one click to play */
const VID={fahad:["1Th7CPhBAgpzj45kc_l4bz8HhphCpu_tp","Fahad, talking-head reel"],v1reel:["1pX2DgRN_AkW32bEbWrQenUhyJi6yZB7z","Podcast-style talking head"],loop:["1izbLf9_75VJm5pE9FzpW0a9mmaWEy3uS","Loop Subscriptions churn video"],holdout:["1tI0s3_AqkAEYVjzQSgbs04XZI3lh9mmp","How to set up a holdout test"],sydney:["15QF5v_BOJRt1jwuT8xFAY9fXdmj0CswF","Sydney Marathon teaser"],bradley:["1aVeay1xTE03yL5iD_WzTvZE0BNFeDNUP","Bradley Romp story"],reV1:["1wF3JOHd2ki3qFQ4i2sEJr6LXwTYUtVlF","On-camera property reel"],max:["1oLCwiGihlUNx2z65FjWQyprzA-z5EM5g","Max Bruhn Marbella"],lewis:["1y2diOzowrjTtdDrzml46--iqOj10PmkO","Lewisville pros & cons"],rev:["1EKMlZkqWuWH2zyEYea7TRCQCqcpfnLH4","Real estate long-form edit"],justin:["1wbt5kD64Vpligv3RFwmsB7FeSYqkvM0G","Moving to Justin"],yt1:["1njHo6esQsy0MxSMACgtbp9YoqVXfDU0I","Faceless YouTube, short edit"],yt2:["13at75v-hWXYNwzSk4-J-knaX6LuKqULV","Faceless YouTube, long-form"]};
/* running times in seconds, read from the files */
const DUR={"1zUS_IBZ4GpCwsVhWVDbMc2TNF_v-Gka1":54,"1Th7CPhBAgpzj45kc_l4bz8HhphCpu_tp":32,"1pX2DgRN_AkW32bEbWrQenUhyJi6yZB7z":86,"1izbLf9_75VJm5pE9FzpW0a9mmaWEy3uS":498,"1tI0s3_AqkAEYVjzQSgbs04XZI3lh9mmp":351,"15QF5v_BOJRt1jwuT8xFAY9fXdmj0CswF":62,"1aVeay1xTE03yL5iD_WzTvZE0BNFeDNUP":266,"1wF3JOHd2ki3qFQ4i2sEJr6LXwTYUtVlF":14,"1oLCwiGihlUNx2z65FjWQyprzA-z5EM5g":62,"1y2diOzowrjTtdDrzml46--iqOj10PmkO":586,"1EKMlZkqWuWH2zyEYea7TRCQCqcpfnLH4":659,"1wbt5kD64Vpligv3RFwmsB7FeSYqkvM0G":642,"1njHo6esQsy0MxSMACgtbp9YoqVXfDU0I":38,"13at75v-hWXYNwzSk4-J-knaX6LuKqULV":919};
const mmss=t=>{t=Math.max(0,Math.round(t||0));return `${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`};
const svi=(c,d)=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const IC={play:svi('i1','<path d="M8 5v14l11-7z"/>'),pause:svi('i2','<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>'),vol:svi('i1','<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2"/>'),mute:svi('i2','<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2"/>'),fs:svi('','<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2"/>')};
const vsrc=id=>`/v/${id}`;
/* vertical (9:16) files: shown whole on a blurred backdrop when the frame is landscape */
const TALL=new Set(["1Th7CPhBAgpzj45kc_l4bz8HhphCpu_tp","1pX2DgRN_AkW32bEbWrQenUhyJi6yZB7z","1wF3JOHd2ki3qFQ4i2sEJr6LXwTYUtVlF","1oLCwiGihlUNx2z65FjWQyprzA-z5EM5g"]);
const vplay=([id,t],tag='')=>`<div class="vp${TALL.has(id)?' tall':''}" data-id="${id}" style="--bg:url(/thumbs/${id}.jpg)"><video playsinline preload="none" poster="/thumbs/${id}.jpg"></video>
<button type="button" class="vposter" aria-label="Play ${t}"><span class="pl"></span><span class="vg">${tag?`<em>${tag}</em>`:''}<b>${t}</b>${DUR[id]?`<i>${mmss(DUR[id])}</i>`:''}</span></button>
<div class="vc"><button type="button" class="vpp" aria-label="Play or pause">${IC.play}${IC.pause}</button><div class="vbar" role="slider" aria-label="Seek" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><span class="vtime">0:00</span><button type="button" class="vmu" aria-label="Mute or unmute">${IC.vol}${IC.mute}</button><button type="button" class="vfs" aria-label="Full screen">${IC.fs}</button></div></div>`;
const phoneV=v=>`<div class="phone vt"><div class="s">${vplay(v)}</div></div>`;
$('showreel').innerHTML=vplay(["1zUS_IBZ4GpCwsVhWVDbMc2TNF_v-Gka1","Showreel for Slvn."],"Edited by Vivid Jad");
$('phones').innerHTML=[VID.fahad,VID.max,VID.reV1].map(phoneV).join('');
$('ph2').innerHTML=[VID.fahad,VID.v1reel].map(phoneV).join('');
const vpOf=el=>el&&el.closest('.vp');
const stopOthers=me=>document.querySelectorAll('.vp video').forEach(v=>{if(v!==me&&!v.paused)v.pause()});
const fallback=vp=>{const id=vp.dataset.id,t=(vp.querySelector('.vposter')||{}).ariaLabel||'Video';if(vp.classList.contains('fb'))return;
 vp.classList.add('fb');vp.innerHTML=`<iframe src="https://drive.google.com/file/d/${id}/preview" title="${t.replace(/^(Play|Pause) /,'')}" allow="autoplay; fullscreen" allowfullscreen></iframe>`};
const toggle=vp=>{const v=vp.querySelector('video');if(!v)return;
 if(!v.getAttribute('src')){v.src=vsrc(vp.dataset.id);v.preload='auto'}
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
vev('error',(v,vp)=>{if(v.getAttribute('src'))fallback(vp)});
cleanups.push(()=>document.querySelectorAll('.vp video').forEach(v=>v.pause()));
/* the hero buttons scroll to the showreel and start it */
document.querySelectorAll('#hero a[href="#reel"]').forEach(a=>onEl(a,'click',()=>{const vp=document.querySelector('#showreel .vp');if(vp&&!vp.classList.contains('playing')&&!vp.classList.contains('fb'))toggle(vp)}));
/* colour demo slider */
{const g=document.getElementById('grade'),r=g&&g.querySelector('input');if(r)onEl(r,'input',()=>g.style.setProperty('--p',r.value+'%'))}
/* talking head: the list names play their phone */
{const c=document.querySelector('.cut');if(c){const vps=[...c.querySelectorAll('#ph2 .vp')];[...c.querySelectorAll('.plist li')].forEach((l,k)=>{if(!vps[k])return;l.classList.add('pick');l.tabIndex=0;
 const go=()=>{c.querySelectorAll('.plist li').forEach((x,j)=>x.classList.toggle('on',j===k));toggle(vps[k])};
 onEl(l,'click',go);onEl(l,'keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})})}}
const cutEls=[...document.querySelectorAll('.cut')];
cutEls.forEach(c=>c.querySelector('.soon')&&c.querySelector('.soon').remove());
const wireCut=(i,sel,vids)=>{const c=cutEls[i];if(!c)return;const h=c.querySelector(sel);if(!h)return;
 if(sel==='#wall'){h.classList.remove('pl');h.classList.add('vh');h.closest('.wall').classList.add('flat')}
 const lis=[...c.querySelectorAll('.plist li')];
 const show=(k,go)=>{h.querySelectorAll('video').forEach(v=>v.pause());h.innerHTML=vplay(vids[k]);lis.forEach((l,j)=>l.classList.toggle('on',j===k));if(go)toggle(h.querySelector('.vp'))};
 lis.forEach((l,k)=>{l.classList.add('pick');l.tabIndex=0;onEl(l,'click',()=>show(k,1));onEl(l,'keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(k,1)}})});
 show(0)};
wireCut(1,'.lap .scr .in',[VID.loop,VID.holdout]);
wireCut(2,'.camf .v',[VID.sydney,VID.bradley]);
wireCut(3,'.map',[VID.max,VID.reV1,VID.lewis,VID.justin,VID.rev]);
wireCut(4,'#wall',[VID.yt1,VID.yt2]);

/* map blocks */
let bl='';for(let i=0;i<60;i++){const x=(i*53)%320,y=(i*37)%200;bl+=`<rect x="${x}" y="${y}" width="${14+(i%4)*6}" height="${10+(i%3)*6}" opacity="${.5+(i%5)/10}"/>`}
$('blocks').innerHTML=bl;

/* timeline */
const tracks=[
 ["V2",[[6,16,"logo_sting.mov","#dcd6c8"],[44,18,"lower_third.png","#dcd6c8"],[74,14,"cta_end.mov","#dcd6c8"]]],
 ["V1",[[0,22,"fahad_reel_A.mp4","#c4bba8"],[23,19,"marathon_km30.mp4","#c4bba8"],[43,24,"marbella_aerial.mp4","#c4bba8"],[68,20,"holdout_test.mp4","#c4bba8"],[89,11,"broll.mp4","#c4bba8"]]],
 ["A1",[[0,100,"","a"]]],
 ["A2",[[10,36,"music_bed.wav","#d8d0bf"],[52,40,"sfx_whoosh.wav","#d8d0bf"]]]
];
$('tracks').innerHTML=tracks.map(([n,cl])=>`<div class="tr"><span>${n}</span><div class="tk">${cl.map(([l,w,t,c])=>`<i class="cl${c==='a'?' au':''}" style="left:${l}%;width:${w}%;background:${c==='a'?'':c}">${t}</i>`).join('')}</div></div>`).join('');

/* keys */
const k1=[["Cut","C"],["Ripple","delete"],["J-cut","audio first"],["L-cut","audio after"],["Speed","ramp"]];
const k2=[["Grade","colour",1],["Captions","burn-in",1],["Mix","−14 LUFS",1],["Motion","titles",1],["Export","4K",2]];
$('kr1').innerHTML=k1.map(k=>`<div class="key">${k[0]}<small>${k[1]}</small></div>`).join('');
$('kr2').innerHTML=k2.map(k=>`<div class="key ${k[2]===2?'o':'b'}">${k[0]}<small>${k[1]}</small></div>`).join('');
const keys=[...document.querySelectorAll('.key')];
let ki=0;if(!reduce&&keys.length)iv(()=>{keys.forEach(k=>k.classList.remove('dn'));keys[ki%keys.length].classList.add('dn');ki+=3},900);

/* ===== portfolio data ===== */
const PC=[
 {t:"Talking head",k:"talking",to:"Cut to:",n:"real people, real pauses. I keep the breath in.",a:"#4e745f",b:"#22332a"},
 {t:"E-commerce explainers",k:"ecom",to:"Match cut to:",n:"data that’s easy to follow, without the lecture.",a:"#344a3e",b:"#17211b"},
 {t:"Documentary",k:"doc",to:"Smash cut to:",n:"music, pacing and a real arc.",a:"#a8946b",b:"#292116"},
 {t:"Real estate",k:"estate",to:"Jump cut to:",n:"from the aerial to the front door in one move.",a:"#415d53",b:"#131d19"},
 {t:"YouTube automation",k:"yt",to:"Fade to:",n:"paced for retention from the first second.",a:"#755f3f",b:"#0e1210"}
];
const PJ=[
 ["Fahad, talking-head reel",0,"Reel","9:16","t","1Th7CPhBAgpzj45kc_l4bz8HhphCpu_tp"],["Podcast-style talking head",0,"Reel","9:16","t","1pX2DgRN_AkW32bEbWrQenUhyJi6yZB7z"],
 ["Loop Subscriptions churn video",1,"Long-form","16:9","w","1izbLf9_75VJm5pE9FzpW0a9mmaWEy3uS"],["How to set up a holdout test",1,"Long-form","16:9","w","1tI0s3_AqkAEYVjzQSgbs04XZI3lh9mmp"],
 ["Sydney Marathon teaser",2,"Teaser","16:9","w","15QF5v_BOJRt1jwuT8xFAY9fXdmj0CswF"],["Bradley Romp story",2,"Story","16:9","w","1aVeay1xTE03yL5iD_WzTvZE0BNFeDNUP"],
 ["On-camera property reel",3,"Reel","9:16","t","1wF3JOHd2ki3qFQ4i2sEJr6LXwTYUtVlF"],["Max Bruhn Marbella",3,"Reel","9:16","t","1oLCwiGihlUNx2z65FjWQyprzA-z5EM5g"],["Lewisville pros & cons",3,"Long-form","16:9","w","1y2diOzowrjTtdDrzml46--iqOj10PmkO"],["Real estate long-form edit",3,"Long-form","16:9","w","1EKMlZkqWuWH2zyEYea7TRCQCqcpfnLH4"],["Moving to Justin",3,"Long-form","16:9","w","1wbt5kD64Vpligv3RFwmsB7FeSYqkvM0G"],
 ["Faceless YouTube, short edit",4,"YouTube","16:9","w","1njHo6esQsy0MxSMACgtbp9YoqVXfDU0I"],["Faceless YouTube, long-form",4,"YouTube","16:9","w","13at75v-hWXYNwzSk4-J-knaX6LuKqULV"]
];
const PA={
 talking:'<circle cx="80" cy="46" r="17" fill="#cbb99f"/><path d="M40 122 C42 84 62 72 80 72 S118 84 120 122Z" fill="#212d26"/><path d="M63 42 C64 24 96 24 97 42 C93 33 67 33 63 42Z" fill="#131916"/><rect x="34" y="96" width="92" height="11" rx="2" fill="#d8d0bf"/>',
 ecom:'<rect x="24" y="22" width="112" height="72" rx="6" fill="#f4f2ec"/><rect x="38" y="66" width="12" height="20" rx="2" fill="#dcd6c8"/><rect x="56" y="54" width="12" height="32" rx="2" fill="#c4bba8"/><rect x="74" y="44" width="12" height="42" rx="2" fill="#4f6b5b"/><rect x="92" y="34" width="12" height="52" rx="2" fill="#344a3e"/><path d="M38 58 L62 46 L80 38 L120 26" stroke="#8f7a55" stroke-width="2.4" fill="none"/><circle cx="120" cy="26" r="3.5" fill="#8f7a55"/>',
 doc:'<circle cx="112" cy="40" r="18" fill="#e3dacc"/><path d="M0 90 C40 76 70 84 100 72 S150 68 160 70 V120 H0Z" fill="#56462e"/><path d="M0 120 L70 80 L84 80 L160 120Z" fill="#282116"/><path d="M77 82 L78 120" stroke="#d8d0bf" stroke-width="1.5" stroke-dasharray="4 4"/><circle cx="60" cy="64" r="4" fill="#14100a"/><path d="M60 68 L58 80 M58 74 L52 78 M58 74 L64 71 M58 80 L54 88 M58 80 L64 86" stroke="#14100a" stroke-width="2.4" stroke-linecap="round"/>',
 estate:'<path d="M0 96 H160 V120 H0Z" fill="#0f1714"/><rect x="14" y="44" width="22" height="52" fill="#1e2c27"/><rect x="124" y="36" width="26" height="60" fill="#1e2c27"/><path d="M48 66 L80 38 L112 66 V96 H48Z" fill="#f3f1eb"/><path d="M44 68 L80 34 L116 68" stroke="#8f7a55" stroke-width="3" fill="none" stroke-linejoin="round"/><rect x="72" y="74" width="16" height="22" fill="#344a3e"/><rect x="56" y="72" width="11" height="10" fill="#344a3e"/><rect x="93" y="72" width="11" height="10" fill="#344a3e"/>',
 yt:'<g opacity=".5" fill="#17211b"><rect x="14" y="18" width="40" height="24" rx="3"/><rect x="60" y="18" width="40" height="24" rx="3"/><rect x="106" y="18" width="40" height="24" rx="3"/><rect x="14" y="78" width="40" height="24" rx="3"/><rect x="106" y="78" width="40" height="24" rx="3"/></g><rect x="52" y="40" width="56" height="40" rx="10" fill="#fff"/><path d="M74 50 L90 60 L74 70Z" fill="#baa380"/>'
};
const pposter=(c,i,tall)=>`<svg viewBox="${tall?'0 0 90 160':'0 0 160 120'}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="pp${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.a}"/><stop offset="1" stop-color="${c.b}"/></linearGradient></defs><rect width="${tall?90:160}" height="${tall?160:120}" fill="url(#pp${i})"/>${tall?`<g transform="translate(-35 20)">${PA[c.k]}</g>`:PA[c.k]}</svg>`;
tick('t4',["Selected work","Any format","Reels","Long-form","Stories"]);
$('tabs').innerHTML=`<button role="tab" aria-selected="true" data-c="all">All <span>${PJ.length}</span></button>`+PC.map((c,i)=>`<button role="tab" aria-selected="false" data-c="${i}">${c.t} <span>${PJ.filter(p=>p[1]===i).length}</span></button>`).join('');
$('groups').innerHTML=PC.map((c,ci)=>`<div class="grp${PJ.filter(p=>p[1]===ci).every(p=>p[4]==='t')?' tonly':''}" data-c="${ci}"><div class="wrap">
 <div class="gh"><div><span class="to">${c.to}</span><h2 class="big shadow-ink tilt" data-wire="-.02,.55">${c.t}</h2></div><p class="hand">${c.n}</p></div>
 <div class="clips">${PJ.map((p,pi)=>[p,pi]).filter(([p])=>p[1]===ci).map(([p,pi],j)=>{const vid=p[5],tg=vid?'div':'a';return `<${tg} class="clipc ${p[4]} px" data-s="${[0.03,-0.04,0.05,-0.02][j%4]}" ${vid?'':`href="#portfolio" aria-label="${p[0]}, video coming soon"`}>
  <span class="tp"></span>
  <div class="fr" style="transform:rotate(${[-1.5,1.2,-0.8,1.6][j%4]}deg)"><div class="sc">${vid?vplay([vid,p[0]],p[2]):`${pposter(c,pi,p[4]==='t')}
   <div class="hud"><b>REC</b><span>${p[3]}</span></div><span class="pl"></span><span class="soon">Video soon</span>`}</div></div>
  <h3>${p[0]}</h3><div class="ch"><span>${c.t}</span><span>${p[2]}</span><span>${p[3]}</span></div></${tg}>`}).join('')}</div>
</div></div>`).join('');
const grps=[...document.querySelectorAll('.grp')];
onEl($('tabs'),'click',e=>{const b=e.target.closest('button');if(!b)return;
 [...$('tabs').children].forEach(x=>x.setAttribute('aria-selected',x===b));
 grps.forEach(g=>g.hidden=b.dataset.c!=='all'&&g.dataset.c!==b.dataset.c);
 measure();kick();
 const top=document.querySelector('.bins').getBoundingClientRect().top+scrollY-70;if(scrollY>top)scrollTo({top,behavior:reduce?'auto':'smooth'});});

/* ===== about data ===== */
tick('t5',["About me","The editor","Asjad Ali","Vivid Jad"]);
const VALS=[["Story first","structure before effects. always."],["Hook in 1 second","if the first frame is weak, nothing else matters."],["Cut to the beat","pace follows breath, music and meaning."],["One clean look","a grade that makes every shot one film."],["Sound is half","music, effects and a mix you can feel."],["On time, every time","clear timelines and honest updates."]];
$('vcards').innerHTML=VALS.map((v,i)=>`<div class="vc px" data-s="${[0.04,-0.05,0.07,-0.03,0.05,-0.06][i]}" style="--r:${[-2,1.5,-1,2,-1.5,1][i]}deg"><h3>${v[0]}</h3><p>${v[1]}</p></div>`).join('');
const APPS=[["Pr","Premiere Pro","#d4cfc4","#24372d"],["Ae","After Effects","#d1ccbf","#24372d"],["Ps","Photoshop","#558068","#16201a"],["DR","DaVinci Resolve","#fff","#1b1b1b"],["Au","Audition","#d4cfc4","#24372d"]];
$('kr3').innerHTML=APPS.map(a=>`<div class="key app"><i style="color:${a[2]};background:${a[3]}">${a[0]}</i>${a[1]}</div>`).join('');
const STEPS=[["Brief","Goal, audience, platform and references agreed before a single cut.","#344a3e"],["Story cut","Selects and structure first: the hook, the arc and the payoff.","#4e745f"],["Polish","Pacing, colour, sound design, captions and motion graphics.","#8f7a55"],["Delivery","Exports for every platform, with revisions until it feels right.","#3d5c51"]];
$('strip').innerHTML=STEPS.map((s,i)=>`<div class="fr4" style="background:linear-gradient(150deg,${s[2]},#17211b)"><span class="mono">FRAME ${i+1} / 4</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div></div>`).join('');

/* ===== contact form ===== */
tick('t6',["Let’s cut","Contact","Call sheet","Let’s talk"]);
let lastMsg='';
onEl($('slate'),'submit',e=>{e.preventDefault();
 const v=id=>$(id).value.trim();
 if(!v('f-name')){$('ferr').textContent='Add your name so Asjad knows who it’s from.';$('f-name').focus();return}
 $('ferr').textContent='';
 lastMsg=[`Hi Asjad, this is ${v('f-name')}.`,`Project: ${v('f-type')}`,v('f-count')&&`Videos: ${v('f-count')}`,v('f-date')&&`Deadline: ${v('f-date')}`,v('f-link')&&`Footage: ${v('f-link')}`,v('f-msg')&&`Notes: ${v('f-msg')}`].filter(Boolean).join('\n');
 $('outtx').textContent=lastMsg;
 $('wa').href='https://wa.me/923192423938?text='+encodeURIComponent(lastMsg);
 $('out').hidden=false;$('cpst').textContent='Nothing is sent from this page. WhatsApp opens with the message filled in, and you press send.';
 measure();kick();
 $('out').scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});
});
onEl($('cp'),'click',async()=>{try{await navigator.clipboard.writeText(lastMsg);$('cpst').textContent='Copied. Paste it into WhatsApp, email or Upwork.'}catch(err){$('cpst').textContent='Copy was blocked here. Select the text above and copy it.'}});

/* timecode + clocks */
let fr=0;iv(()=>{fr++;const f=fr%24,s=Math.floor(fr/24),p=n=>String(n).padStart(2,'0');const tcs=`00:${p(Math.floor(s/60)%60)}:${p(s%60)}:${p(f)}`;$('tc').textContent=tcs;document.querySelectorAll('.tc2').forEach(e=>e.textContent=tcs)},1000/24);
const clocks=()=>{const d=new Date(Date.now()+5*3600e3),h=d.getUTCHours(),m=String(d.getUTCMinutes()).padStart(2,'0');$('clk').textContent=`${h%12||12}:${m} ${h<12?'AM':'PM'}`;$('pk').textContent=`PAKISTAN · ${String(h).padStart(2,'0')}:${m} PKT`};
clocks();iv(clocks,30000);

/* cable */
const page=$('page'),cable=$('cable'),cl=$('cl'),cg=$('cg'),hdot=$('hdot'),hg=$('hg');
let len=0,samples=[];
function drawCable(S,D,H,W){
 cable.setAttribute('height',H);cable.style.height=H+'px';cable.setAttribute('viewBox',`0 0 ${W} ${H}`);
 let d=`M${S[0][0].toFixed(1)} ${S[0][1].toFixed(1)}`;
 for(let i=1;i<S.length;i++){const a=S[i-1],b=S[i],dy=b[1]-a[1],k=Math.min(dy*0.5,260);
  d+=` C${a[0].toFixed(1)} ${(a[1]+k).toFixed(1)} ${b[0].toFixed(1)} ${(b[1]-k).toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`}
 cl.setAttribute('d',d);cg.setAttribute('d',d);
 $('nodes').innerHTML=D.map(p=>`<circle class="nd" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="6"/>`).join('');
 len=cl.getTotalLength();samples=[];
 const N=900;for(let i=0;i<=N;i++){const l=len*i/N,pt=cl.getPointAtLength(l);samples.push([l,pt.x,pt.y])}
 [cl,cg].forEach(p=>{p.style.strokeDasharray=len;p.style.strokeDashoffset=reduce?0:len});
}
function buildWire(){
 const pr=page.getBoundingClientRect(),W=page.clientWidth,H=page.scrollHeight;
 const pts=[...curView().querySelectorAll('[data-wire]')].filter(e=>e.offsetParent).map(el=>{const r=el.getBoundingClientRect(),[fx,fy]=el.dataset.wire.split(',').map(Number);
  let x=r.left-pr.left+r.width*fx;if(fx<0)x=Math.max(10,(el.closest('.wrap')?el.closest('.wrap').getBoundingClientRect().left-pr.left:0)+parseFloat(getComputedStyle(el.closest('.wrap')||el).paddingLeft)/2);
  return [x,r.top-pr.top+r.height*fy]});
 if(!pts.length){cl.setAttribute('d','');cg.setAttribute('d','');$('nodes').innerHTML='';len=0;return}
 const S=[[pts[0][0],0]];pts.forEach(p=>{if(p[1]>S[S.length-1][1]+24)S.push(p)});
 drawCable(S,S.slice(1),H,W);
}
function buildCable(){
 /* drop the old height first, or a taller page's cable keeps this page long */
 cable.setAttribute('height',0);cable.style.height='0px';
 if(view!=='home'){buildWire();return}
 const pr=page.getBoundingClientRect(),W=page.clientWidth,H=page.scrollHeight;
 const R=el=>{const r=el.getBoundingClientRect();return{l:r.left-pr.left,r:r.right-pr.left,t:r.top-pr.top,b:r.bottom-pr.top,w:r.width,h:r.height}};
 const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
 const mobile=W<760,edge=W-Math.max(W*0.03,12);
 const P=[],D=[];
 const add=(x,y,dot)=>{P.push([clamp(x,10,W-10),y]);if(dot)D.push(P[P.length-1])};
 /* hero: drop between title and badge, plug into the tape, then into the TV */
 const ttl=R(q('.ttl')),bd=R(q('.badge .card')),tape=R(q('.tape')),tv=R(q('.tv'));
 if(mobile){add(W-24,0);add(W-24,tape.t-30);add(tape.r+2,tape.t+tape.h/2,1);add(W-24,tv.t-40);add(tv.r-30,tv.t+4,1);}
 else{const gx=(Math.max(ttl.l+R(q('.ttl .l1')).w,ttl.l+R(q('.ttl .l2')).w)+bd.l)/2;
  add(gx,0);add(gx,tape.t-60);add(tape.r+2,tape.t+tape.h/2,1);add(tv.l-2,tv.t+tv.h*0.55,1);}
 /* about: run down the gutter between the paper and the tags */
 const pa=R(q('.paper')),tg=R(q('.tags'));
 const ag=mobile?edge:(pa.r+tg.l)/2;
 add(ag,pa.t+20,1);add(ag,pa.b-20);
 /* services: beside the heading, then down the gap between note columns */
 const sh=R(q('.svh h2')),ns=qa('.sn').map(R);
 const sg=mobile?edge:(ns[1].r+ns[2].l)/2;
 add(Math.min(sh.r+40,W-20),sh.t+sh.h/2,1);add(sg,ns[0].t-30);add(sg,ns[ns.length-1].b+10);
 /* reel: gap between monitor and the right column */
 const mo=R(q('.mon .bz')),rr=R(q('.rr'));
 const rg=mobile?edge:(mo.r+rr.l)/2;
 add(rg,Math.min(mo.t,rr.t)+10,1);add(rg,Math.max(mo.b,rr.b));
 /* cuts: through each CUT TO label, then down the gap in its row */
 qa('.cut').forEach(c=>{const to=R(c.querySelector('.to')),row=c.querySelector('.row2'),kids=[...row.children].map(R),rw=R(row);
  add(to.l-18,to.t+to.h/2,1);
  const gx=mobile?edge:(kids[0].r+kids[1].l)/2;
  add(gx,rw.t+10);add(gx,rw.b-10);});
 /* timeline, keyboard, finale */
 const tl=R(q('#tl')),kb=R(q('.kb')),nw=R(q('.now')),th=R(q('.lets'));
 add(tl.l+tl.w*0.5,tl.t-2,1);add(tl.l+tl.w*0.5,tl.b+2);
 add(mobile?edge:Math.min(kb.r+40,edge),kb.t+kb.h*0.3);add(nw.l-2,nw.t+nw.h/2,1);
 add(th.l+th.w/2,th.t-2,1);
 /* keep it moving downward only */
 const S=[P[0]];for(const p of P.slice(1)){if(p[1]>S[S.length-1][1]+24)S.push(p)}
 cable.setAttribute('height',H);cable.style.height=H+'px';cable.setAttribute('viewBox',`0 0 ${W} ${H}`);
 let d=`M${S[0][0].toFixed(1)} ${S[0][1].toFixed(1)}`;
 for(let i=1;i<S.length;i++){const a=S[i-1],b=S[i],dy=b[1]-a[1],k=Math.min(dy*0.5,260);
  d+=` C${a[0].toFixed(1)} ${(a[1]+k).toFixed(1)} ${b[0].toFixed(1)} ${(b[1]-k).toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`}
 cl.setAttribute('d',d);cg.setAttribute('d',d);
 $('nodes').innerHTML=D.filter(p=>S.includes(p)).map(p=>`<circle class="nd" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="6"/>`).join('');
 len=cl.getTotalLength();samples=[];
 const N=900;for(let i=0;i<=N;i++){const l=len*i/N,pt=cl.getPointAtLength(l);samples.push([l,pt.x,pt.y])}
 [cl,cg].forEach(p=>{p.style.strokeDasharray=len;p.style.strokeDashoffset=reduce?0:len});
}
function lenAtY(y){let m=0;for(const t of samples){if(t[2]<=y)m=t[0];else break}return m}

/* scroll engine */
let px=[];
const mEls=[...document.querySelectorAll('[data-m]')];
let vh=innerHeight,vw=innerWidth,sy=scrollY,ty=scrollY,mx=0,my=0,smx=0,smy=0,tops=[];
function measure(){
 vh=innerHeight;vw=innerWidth;
 px=[...curView().querySelectorAll('.px')];
 px.forEach(e=>e.style.transform='');
 tops=px.map(e=>{const r=e.getBoundingClientRect();return [r.top+scrollY,r.height]});
 buildCable();
}
function render(y){
 px.forEach((e,i)=>{
  const [t,h]=tops[i],c=t+h/2-y-vh/2;
  let tx=0,tyy=0,rot='';
  if(e.dataset.s)tyy=c*+e.dataset.s;
  if(e.dataset.x)tx=e.closest('#hero,.pfh,.abh,.cth')?y*+e.dataset.x:(y-t+vh)*+e.dataset.x*0.4-(+e.dataset.x>0?vw*0.6:0);
  if(e.dataset.m){tx+=-smx*+e.dataset.m;tyy+=-smy*+e.dataset.m*0.6}
  if(e.style.getPropertyValue('--r'))rot=` rotate(${e.style.getPropertyValue('--r')})`;
  else if(e.classList.contains('sn'))rot='';
  e.style.transform=`translate3d(${tx.toFixed(1)}px,${tyy.toFixed(1)}px,0)${rot}`;
 });
 if(len&&!reduce){
  const target=y+vh*0.72-page.getBoundingClientRect().top-scrollY+y*0;
  const L=lenAtY(y+vh*0.72);
  const off=Math.max(0,len-L);
  cl.style.strokeDashoffset=off;cg.style.strokeDashoffset=off;
  const pt=cl.getPointAtLength(Math.max(0.1,L));
  hdot.setAttribute('cx',pt.x);hdot.setAttribute('cy',pt.y);hg.setAttribute('cx',pt.x);hg.setAttribute('cy',pt.y);
 }
 if(view==='home'){const tl=$('tl'),r=tl.getBoundingClientRect();
 const tp=clamp((vh-r.top)/(vh+r.height));
 $('phd').style.transform=`translate3d(${(tp*(r.width-80)).toFixed(1)}px,0,0)`;}
}
let running=false;
function loop(){
 if(dead)return;
 ty=scrollY;sy=reduce?ty:sy+(ty-sy)*0.12;
 smx+=(mx-smx)*0.08;smy+=(my-smy)*0.08;
 const done=Math.abs(ty-sy)<0.3&&Math.abs(mx-smx)<0.002&&Math.abs(my-smy)<0.002;
 if(done){sy=ty;smx=mx;smy=my}
 render(sy);
 if(!done)requestAnimationFrame(loop);else running=false;
}
function kick(){if(!running){running=true;requestAnimationFrame(loop)}}
function show(v,el){
 measure();
 const y=el?el.getBoundingClientRect().top+scrollY-70:0;
 scrollTo(0,y);sy=y;render(sy);kick();
}
const fromHash=()=>{const h=decodeURIComponent(location.hash.slice(1));return h?document.getElementById(h):null};
on('hashchange',()=>{const el=fromHash();if(el)show(view,el)});
on('scroll',kick,{passive:true});
let rz;on('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(!dead){measure();kick()}},120)});
show(view,fromHash());

if(document.fonts)document.fonts.ready.then(()=>{if(!dead){measure();kick()}});
if(!reduce&&matchMedia('(pointer:fine)').matches){
 on('pointermove',e=>{if(scrollY<vh*1.2){mx=(e.clientX/vw-0.5)*2;my=(e.clientY/vh-0.5)*2;kick()}});
}
/* wordmark: a silver spotlight fills the outline letters under the cursor */
curView()&&curView().querySelectorAll('.wm svg').forEach(svg=>{
 const g=svg.querySelector('radialGradient'),f=svg.querySelector('.wmf'),o=svg.querySelector('.wmo');
 const fit=()=>{try{const b=o.getBBox();if(b.width){svg.setAttribute('viewBox',`${(b.x-6).toFixed(1)} ${(b.y-4).toFixed(1)} ${(b.width+12).toFixed(1)} ${(b.height+8).toFixed(1)}`);g.setAttribute('r',(b.width*.2).toFixed(1))}}catch(err){}};
 fit();if(document.fonts)document.fonts.ready.then(()=>{if(!dead){fit();measure();kick()}});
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
return ()=>{dead=true;running=false;cleanups.forEach(f=>f())};
}
