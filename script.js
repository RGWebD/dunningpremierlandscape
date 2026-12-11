(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const phone="+19414084609";
// intro
const mow=$('#mow');
if(mow){ if(RM||sessionStorage.dplMow){mow.remove()}else{sessionStorage.dplMow=1;mow.hidden=false;mow.removeAttribute('aria-hidden');
 let done=false;const end=()=>{if(done)return;done=true;mow.classList.add('go');setTimeout(()=>mow.remove(),1900)};
 setTimeout(end,1500);mow.addEventListener('click',end);addEventListener('keydown',end,{once:true});}}
// nav
const burger=$('#burger'),nav=$('#nav');
burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu')});
$$('.dd-btn').forEach(b=>b.addEventListener('click',()=>{const h=b.parentElement;const o=h.classList.toggle('open');b.setAttribute('aria-expanded',o)}));
addEventListener('keydown',e=>{if(e.key==='Escape'){$$('.has-dd.open').forEach(h=>h.classList.remove('open'));nav.classList.remove('open');burger.setAttribute('aria-expanded','false')}});
document.addEventListener('click',e=>{if(!e.target.closest('.has-dd'))$$('.has-dd.open').forEach(h=>h.classList.remove('open'))});
// scroll meter + mobile bar
const bar=$('#mbar'),pr=$('.progress i'),root=document.documentElement;let tick=false;
function sc(){const h=root.scrollHeight-innerHeight;const p=h>0?scrollY/h:0;pr.parentElement.style.setProperty('--sp',p);pr.style.setProperty('--sp',p);root.style.setProperty('--sy',scrollY);bar&&bar.classList.toggle('show',scrollY>500);tick=false}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(sc)}},{passive:true});sc();
$('.progress').style.setProperty('--sp',0);
$$('.progress i').forEach(i=>i.style.width='calc(var(--sp)*100%)');
// demo pill
const dm=$('#demo');dm&&$('button',dm).addEventListener('click',()=>dm.remove());
// reveals
const rv=$$('[data-r]');
if(RM||!('IntersectionObserver' in window)){rv.forEach(e=>e.classList.add('in'))}else{const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});rv.forEach(e=>io.observe(e))}
// odometers
function odoRun(el){$$('.od-c',el).forEach((c,i)=>{const d=+c.dataset.d,s=$('.od-s',c);s.style.transitionDelay=(i*120)+'ms';s.style.transform=`translateY(-${d}em)`})}
const stats=$$('.stats');
if(stats.length){ if(RM){$$('.od-c').forEach(c=>{$('.od-s',c).style.transform=`translateY(-${+c.dataset.d}em)`})}else{const io2=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){odoRun(x.target);io2.unobserve(x.target)}}),{threshold:.3});stats.forEach(s=>io2.observe(s))}}
// magnetic buttons
if(!RM&&matchMedia('(hover:hover)').matches)$$('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.12}px,${(e.clientY-r.top-r.height/2)*.18}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});
// clippings canvas
const cv=$('.clips');
if(cv){const ctx=cv.getContext('2d');let W,H,ps=[],vis=true,raf;
 const sz=()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);const n=Math.min(70,Math.round(W*H/16000));ps=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,s:2+Math.random()*4,v:.3+Math.random()*1.1,a:Math.random()*6,c:Math.random()<.2?'#f3c81e':'#8fd14f'}))};
 const draw=(move)=>{ctx.clearRect(0,0,W,H);for(const p of ps){if(move){p.x+=p.v*1.6;p.y+=Math.sin(p.a+=.03)*.6+.15;if(p.x>W+10){p.x=-10;p.y=Math.random()*H}}ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle=p.c;ctx.globalAlpha=.55;ctx.fillRect(-p.s,-p.s/4,p.s*2,p.s/2);ctx.restore()}};
 const loop=()=>{draw(true);raf=requestAnimationFrame(loop)};sz();addEventListener('resize',()=>{sz();RM&&draw(false)});
 if(RM)draw(false);else{new IntersectionObserver(es=>{vis=es[0].isIntersecting;cancelAnimationFrame(raf);if(vis)loop()}).observe(cv)}}
// yard sign
const sg=$('.sign');
if(sg){const sl=$$('.sg-s',sg),cap=$('.sg-c',sg),idx=$('.sg-i',sg);let i=0,t,busy=false;
 sl.forEach((s,k)=>{const im=$('img',s);if(k>0)im.loading='lazy'; if(im.naturalHeight>im.naturalWidth)s.classList.add('portrait')});
 const show=n=>{n=(n+sl.length)%sl.length;if(n===i)return;const nx=sl[n],cu=sl[i];if(RM){cu.classList.remove('on');nx.classList.add('on')}else{nx.classList.add('in');setTimeout(()=>{cu.classList.remove('on');nx.classList.remove('in');nx.classList.add('on')},700)}i=n;cap.textContent=nx.dataset.cap;idx.textContent=String(n+1).padStart(2,'0')};
 $$('.sg-b',sg).forEach(b=>b.addEventListener('click',()=>{show(i+ +b.dataset.d);stop()}));
 const go=()=>{if(RM)return;t=setInterval(()=>show(i+1),5200)},stop=()=>{clearInterval(t);t=null};
 sg.addEventListener('mouseenter',stop);sg.addEventListener('focusin',stop);sg.addEventListener('mouseleave',()=>{if(!t)go()});
 new IntersectionObserver(es=>{es[0].isIntersecting?(!t&&go()):stop()}).observe(sg);
 sl.forEach(s=>{const im=$('img',s);im.style.objectPosition='center'})}
// four passes
const pf=$('.pass-fig');
if(pf){const tabs=$$('.pass-tabs [role=tab]'),T=['Mow:Cuts the lawn down to an even, tidy height.','Blow:Blows clippings off walks, drives and beds.','Edge:Crisp lines where the lawn meets the walk and the beds.','Weed Eat:Trims the tight spots the mower can\'t reach: trunks, fence lines and corners.'];let cur=1,auto=null;
 const set=(n,user)=>{cur=n;pf.dataset.pass=0;void pf.getBBox;pf.dataset.pass=n;tabs.forEach((b,k)=>{const s=k+1===n;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1});const [h,t]=T[n-1].split(':');$('#ppn').textContent=n;$('#pph').textContent=h;$('#ppt').textContent=t;if(user&&auto){clearInterval(auto);auto=null}};
 tabs.forEach((b,k)=>{b.addEventListener('click',()=>set(k+1,true));b.addEventListener('keydown',e=>{let n=null;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(k+1)%4;if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(k+3)%4;if(e.key==='Home')n=0;if(e.key==='End')n=3;if(n!==null){e.preventDefault();set(n+1,true);tabs[n].focus()}})});
 if(RM){pf.dataset.pass=4;$('#ppn').textContent=4;}
 else{let started=false;new IntersectionObserver(es=>{if(es[0].isIntersecting&&!started){started=true;set(1);auto=setInterval(()=>set(cur%4+1),3600)}}).observe(pf)}
 if(RM){tabs.forEach((b,k)=>b.addEventListener('click',()=>{set(k+1,true)}))}}
// gallery lightbox
const lb=$('#lbx');
if(lb){const items=$$('.gi'),im=$('img',lb);let k=0,last=null;
 const open=n=>{k=(n+items.length)%items.length;im.src=items[k].dataset.full;im.alt=items[k].dataset.alt;lb.hidden=false;last=document.activeElement;$('.lbx-x',lb).focus()};
 const close=()=>{lb.hidden=true;im.removeAttribute('src');last&&last.focus()};
 items.forEach((a,n)=>a.addEventListener('click',e=>{e.preventDefault();open(n)}));
 $('.lbx-x',lb).onclick=close;$('.lbx-p',lb).onclick=()=>open(k-1);$('.lbx-n',lb).onclick=()=>open(k+1);lb.addEventListener('click',e=>{if(e.target===lb)close()});
 addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')open(k-1);if(e.key==='ArrowRight')open(k+1);if(e.key==='Tab'){const f=$$('button',lb);const a=f.indexOf(document.activeElement);e.preventDefault();f[(a+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
 let sx=0;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)open(k+(d<0?1:-1))})}
// areas map
const rt=$('#route');
if(rt){const pins=$$('.amap .pin'),dot=$('#mdot'),L=rt.getTotalLength?rt.getTotalLength():0;
 const lit=()=>pins.forEach(p=>p.classList.add('lit'));
 if(RM){rt.style.strokeDashoffset=0;lit()}else{let ran=false;new IntersectionObserver(es=>{if(es[0].isIntersecting&&!ran){ran=true;dot.style.opacity=1;const t0=performance.now(),D=3800;const st=now=>{let p=Math.min((now-t0)/D,1);rt.style.strokeDashoffset=1-p;const pt=rt.getPointAtLength(L*p);dot.setAttribute('transform',`translate(${pt.x} ${pt.y})`);pins.forEach((pn,i)=>{if(p>=i/(pins.length-1)-.01)pn.classList.add('lit')});if(p<1)requestAnimationFrame(st);else dot.style.opacity=0};requestAnimationFrame(st)}},{threshold:.4}).observe(rt.ownerSVGElement)}}
// estimate sheet
const f=$('#est');
if(f){const out=$('#out'),sms=$('#sms');
 const build=()=>{const nm=f.nm.value.trim(),pr=f.prop.value,tw=f.town.value,sv=$$('input[name=svc]:checked',f).map(x=>x.value),nt=f.note.value.trim();
  let m=`Hi Tyler, ${nm?'this is '+nm+'. ':''}I'd like a free estimate${tw?' in '+tw:''}`+` for a ${pr.toLowerCase()} property`+(sv.length?`: ${sv.join(', ')}`:'')+'.'+(nt?' '+nt:'');
  out.value=m;sms.href='sms:'+phone+'?&body='+encodeURIComponent(m);f._build=m};
 f.addEventListener('input',build);f.addEventListener('change',build);build();
 $('#cp').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(out.value);e.target.textContent='Copied'}catch(_){out.select();document.execCommand('copy');e.target.textContent='Copied'}setTimeout(()=>e.target.textContent='Copy text',1800)})}
// easter egg: type MOW
let seq='';addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select'))return;seq=(seq+e.key.toLowerCase()).slice(-3);if(seq==='mow'&&!RM){const g=document.createElement('div');g.className='egg';g.innerHTML=Array.from({length:8},(_,i)=>`<i style="--i:${i}"></i>`).join('')+'<b>MOWED!</b>';document.body.appendChild(g);setTimeout(()=>g.remove(),2200);seq=''}});
})();
