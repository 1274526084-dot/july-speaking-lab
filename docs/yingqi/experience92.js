(()=>{
'use strict'
if(window.railSounds92||window.top!==window.self)return
const src='/july-speaking-lab/yingqi/',page=location.pathname,student=page.includes('/archive/'),teacher=page.includes('/workbench/'),login=page.includes('/login/'),review=page.endsWith('/show.html')
if(!teacher&&!student&&!document.getElementById('start89'))return
const motion=matchMedia('(prefers-reduced-motion: reduce)'),sleepKey='yingqi.audio92',floating=document.createElement('div'),seen='yingqi.intro92.'+(student?'student':teacher?'teacher':review?'review':'home')
let pref=false,played=false,music,locked=false,blocked=false,focusUntil=0,muting=false,timer,broken=false
const root=floating.attachShadow({mode:'open'})
floating.id='railFX92';document.body.append(floating)
function get(s,k){try{return s.getItem(k)}catch{return null}}
function set(s,k,v){try{s.setItem(k,v)}catch{}}
pref=get(localStorage,sleepKey)==='on'
const css=`
:host{all:initial}*{box-sizing:border-box}button{font:600 13px "Microsoft YaHei UI",Arial,sans-serif;cursor:pointer}

.player93{position:fixed;z-index:2147483647;padding:15px;border:1px solid #c5ddd6;border-radius:18px;background:#fcffff;color:#133949;width:min(268px,calc(100vw - 20px));max-height:calc(100dvh - 20px);overflow:auto;overscroll-behavior:contain;box-shadow:0 12px 42px #05253238;font:14px/1.5 "Microsoft YaHei UI",Arial}
.player93 b{display:block;margin:0 0 10px;font-size:14px}.player93 button{border:0;color:#194558;background:none}
.player93 button:hover{background:#eef6f3}.player93 .dismiss{position:absolute;top:6px;right:9px;font-size:20px;font-weight:400;padding:7px 10px;border-radius:15px}
.player93 .record{display:flex;gap:12px;align-items:center;padding:11px;width:100%;margin-top:3px;border-radius:11px}.player93 .record:before{content:'';width:9px;height:9px;border-radius:50%;border:1px solid #7c9e9b}.player93 .record small{margin-left:auto;font:12px "Microsoft YaHei UI",Arial}
.player93 .record[aria-pressed=true]{background:#dff2ed;color:#0a6455}.player93 .record[aria-pressed=true]:before{background:#107667;border-color:#107667;box-shadow:0 0 0 3px #10766722}
.player93 label{display:flex;gap:8px;align-items:center;padding:14px 6px 1px;border-top:1px solid #dbe9e7;margin-top:11px;font-size:13px}
.player93 input{min-width:0;flex:1;accent-color:#13675f;cursor:pointer}.player93 output{width:34px;text-align:right;font:12px Arial}

.intro{pointer-events:none;position:fixed;inset:0;isolation:isolate;z-index:2147483636;background:#071e31;display:grid;place-items:center;color:white;font-family:Arial,"Microsoft YaHei UI",sans-serif;animation:lift 1.85s cubic-bezier(.6,.05,.25,1) both;overflow:hidden}
.intro:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(110deg,#04192df0,#071e3166),url(${src}liujiang91.webp) 67% 55% /cover;opacity:.72}
.ticket{width:min(80vw,760px);text-align:left}.motto{font-weight:600;font-size:clamp(10px,1.4vw,13px);letter-spacing:.22em;color:#97f0da;animation:fade .42s both}
.welcome{font-size:clamp(31px,5.4vw,68px);line-height:1.4;letter-spacing:.01em;font-weight:700;margin:14px auto 28px;animation:fade .42s .12s both}
.stripe{height:3px;position:relative;background:#ffffff38}
.stripe:before{content:"";display:block;background:linear-gradient(90deg,#61babb,#8fffe0 76%,#ffe0a0);height:100%;transform-origin:left;animation:drive 1.14s .1s both}
.stripe:after{content:"";position:absolute;left:0;top:-3px;background:white;box-shadow:0 0 16px 4px #fff1c5;border-radius:100%;width:9px;height:9px;animation:carry 1.14s .1s both}
.cities{display:flex;justify-content:space-between;font-size:13px;padding-top:16px;letter-spacing:.1em;color:#e1f5f6}
.cities span{animation:fade .36s both}.cities span:nth-child(2){animation-delay:.3s}.cities span:last-child{animation-delay:.6s}
.ripple{pointer-events:none;position:fixed;z-index:2147483645;border-radius:50%;background:#61c9b644;box-shadow:0 0 0 1px #f5d89f;width:50px;height:50px;margin:-25px 0 0 -25px;animation:ring .43s ease-out both}
@keyframes fade{from{opacity:0;transform:translateY(11px)}to{opacity:1;transform:none}}@keyframes drive{from{transform:scaleX(0)}to{transform:none}}
@keyframes carry{to{left:99%}}@keyframes ring{from{transform:scale(.18);opacity:1}to{transform:scale(1.45);opacity:0}}
@keyframes lift{0%,66%{opacity:1;clip-path:inset(0)}100%{opacity:0;clip-path:inset(0 0 100% 0)}}
@media(prefers-reduced-motion:reduce){.intro,.ripple{display:none}}
`
root.innerHTML='<style>'+css+'</style>'

const records93=[['柳江晨光','轻音乐','liujiang92.mp3'],['校园晴日','波萨诺瓦','rail93-0.mp3'],['山间晚车','钢琴','rail93-1.mp3']]
const recordKey93='yingqi.record93',volumeKey93='yingqi.volume93'
const validTrack93=k=>[0,1,2].includes(+k)?+k:0
const validLevel93=k=>k!==null&&Number.isFinite(+k)?Math.max(0,Math.min(100,+k)):31
let track93=validTrack93(get(localStorage,recordKey93)),level93=validLevel93(get(localStorage,volumeKey93)),anchor93=null
const player93=document.createElement('div')
player93.className='player93';player93.hidden=true
player93.innerHTML='<b>背景音乐</b><button type="button" class="dismiss" aria-label="收起音乐设置">×</button>'+records93.map(([name,style],i)=>'<button type="button" class="record" data-track="'+i+'"><span>'+name+'</span><small>'+style+'</small></button>').join('')+'<label>音量<input type="range" min="0" max="100" step="1" aria-label="音量"><output></output></label>'
root.append(player93)
const levels93=player93.querySelector('input')
function reflect93(){
 levels93.value=level93
 player93.querySelector('output').textContent=level93+'%'
 player93.querySelectorAll('[data-track]').forEach(b=>b.setAttribute('aria-pressed',String(track93===+b.dataset.track)))
}
function setVolume93(v){
 level93=validLevel93(v)
 if(music)music.volume=level93/100
 reflect93()
}
function setTrack93(i,active){
 const next=validTrack93(i),change=track93!==next
 track93=next
 if(active){pref=true;set(localStorage,sleepKey,'on');set(localStorage,recordKey93,String(next))}
 if(change||active){broken=blocked=false}
 if(change&&music){music.pause();music.src=src+records93[track93][2];locked=false;played=false}
 if(pref)start()
 reflect93();show()
}
levels93.oninput=()=>{setVolume93(levels93.value);set(localStorage,volumeKey93,String(level93))}
player93.querySelectorAll('[data-track]').forEach(b=>b.onclick=()=>setTrack93(+b.dataset.track,true))
function hide93(){
 anchor93?.setAttribute('aria-expanded','false')
 anchor93=null;player93.hidden=true
}
function align93(){
 if(!anchor93)return
 if(!anchor93.isConnected)return hide93()
 const a=anchor93.getBoundingClientRect(),r=player93.getBoundingClientRect()
 player93.style.left=Math.max(10,Math.min(a.right-r.width,innerWidth-r.width-10))+'px'
 player93.style.top=Math.max(10,Math.min(a.bottom+r.height+20>innerHeight?a.top-r.height-8:a.bottom+8,innerHeight-r.height-10))+'px'
}
function open93(b){
 const last=anchor93;hide93();if(b===last)return
 anchor93=b;player93.hidden=false;anchor93.setAttribute('aria-expanded','true')
 reflect93();align93()
}
player93.querySelector('.dismiss').onclick=hide93
document.addEventListener('pointerdown',e=>{if(anchor93&&!e.composedPath().includes(anchor93)&&!e.composedPath().includes(player93))hide93()},true)
document.addEventListener('keydown',e=>{if(anchor93&&e.key==='Escape'){const last=anchor93;hide93();last.focus()}},true)
addEventListener('resize',align93)
document.addEventListener('scroll',align93,true)

function intro(){
 if(motion.matches)return
 const box=document.createElement('section')
 box.className='intro';box.setAttribute('aria-hidden','true')
 box.innerHTML='<div class="ticket"><div class="motto">柳州铁道职业技术学院　 /　 RAIL ENGLISH</div><div class="welcome">'+(student?'今天，练一句新英语。':teacher?'老师好，准备出发。':review?'从课堂，看见成长。':'从柳州出发，开启英语之旅')+'</div><div class="stripe"></div><div class="cities"><span>课前 · Plan</span><span>课中 · Learn</span><span>课后 · Review</span></div></div>'
 root.querySelector('.intro')?.remove();root.append(box);setTimeout(()=>box.remove(),1900)
}
function cancelIntro(){root.querySelector('.intro')?.remove()}
const widgets=new Set(),hold=new Set()
const standby=document.createElement('button')
standby.type='button';standby.textContent='Ⅱ 关闭音乐';standby.hidden=true
standby.style.cssText='position:fixed;left:14px;bottom:14px;background:#103e4c;color:white;padding:8px 14px;border:1px solid #9adbd3;z-index:20001;border-radius:30px;box-shadow:0 3px 12px #09244322'
standby.onclick=()=>{pref=false;blocked=broken=false;music?.pause();set(localStorage,sleepKey,'off');clearInterval(timer);timer=0;show()}
root.append(standby)
const visible92=()=>{
 standby.hidden=!pref||!played||muting||Array.from(widgets).some(w=>{let b=w.getBoundingClientRect();return b.height>0&&b.width>0})
}
function show(){
 visible92()
 for(const w of widgets){
  const b=w.shadowRoot.querySelector('.listen'),t=pref?(broken?'重试音乐':blocked?'继续音乐':muting?'音乐暂歇':played?'音乐开':'载入中'):'音乐'
  b.dataset.play=String(!!(pref&&played&&!muting&&!blocked));b.setAttribute('aria-pressed',String(pref&&!blocked));b.querySelector('span').textContent=t
  b.title=muting?'课堂放映、听说和答题时暂歇，返回后自动恢复':pref&&!blocked?'关闭背景音乐':'播放背景音乐'
  b.setAttribute('aria-label',b.title+' · '+records93[track93][0]);align93()
 }
}
function play(){
 if(!pref||muting||locked||(music&&!music.paused)||document.hidden)return
 if(!music){music=new Audio();music.src=src+records93[track93][2];music.loop=true;music.preload='none';music.volume=level93/100
 music.addEventListener('playing',()=>{played=true;blocked=broken=false;show()})
 music.addEventListener('pause',()=>{played=false;show()})}
 locked=true
 music.play().catch(e=>{if(e.name!=='AbortError'){blocked=true;broken=e.name!=='NotAllowedError'}}).finally(()=>{locked=false;show()})
}
function focus(){
 hold.forEach(el=>{if(!el.isConnected||el.ended||el.paused)hold.delete(el)})
 const silent=hold.size>0||document.hidden||performance.now()<focusUntil||!!window.speechSynthesis?.speaking||!!document.querySelector('iframe[srcdoc]')||!!document.fullscreenElement||!!window.railQuiet92
 if(silent!==muting){muting=silent;show()}
 visible92()
 if(!pref||muting){if(music&&!music.paused)music.pause()}else if(!blocked)play()
}
function toggle(){
 pref=broken||blocked||!pref;blocked=broken=false
 set(localStorage,sleepKey,pref?'on':'off')
 if(!pref)music?.pause()
 if(!pref){clearInterval(timer);timer=0}else start()
 focus();show()
}
function start(){if(!timer)timer=setInterval(focus,300);focus()}
function listenEvents(node){
 node.addEventListener('play',e=>{if(e.target!==music&&e.target?.tagName&&['AUDIO','VIDEO'].includes(e.target.tagName)){hold.add(e.target);focus()}},true)
}
listenEvents(document)
customElements.define('rail-sound92',class extends HTMLElement{
 connectedCallback(){
 if(!this.shadowRoot){
 const panel=this.attachShadow({mode:'open'})
 panel.innerHTML=`<style>:host{display:inline-flex;align-items:center;vertical-align:middle;gap:5px;position:relative;flex:none}button{padding:8px 12px;margin:0;display:inline-flex;align-items:center;gap:8px;background:#fcffff;color:#184f55;border:1px solid #b9d5d8;border-radius:100px;font:600 13px "Microsoft YaHei UI",Arial;cursor:pointer;white-space:nowrap;min-height:35px}button:hover{background:#d8f4ee}button:active{transform:scale(.95)}b{display:flex;gap:2px;align-items:center;height:15px}i{background:#15766c;width:2.5px;height:7px;border-radius:2px}i:nth-child(2){height:14px;animation-delay:-.5s!important}i:nth-child(3){height:10px;animation-delay:-.25s!important}i:last-child{height:6px;animation-delay:-.6s!important}button[data-play=true]{background:#103e4c;color:white}button[data-play=true] i{animation:sound .71s infinite alternate ease-in-out;background:#80e9cf}.replay{padding:8px 11px;font-size:13px}@keyframes sound{to{height:4px}}@media(max-width:690px){button{padding:7px 10px;min-height:33px;font-size:12px}.replay{display:none}}@media(prefers-reduced-motion:reduce){i{animation:none!important}.replay{display:none}}.rack{display:inline-flex;align-items:stretch;border-radius:25px;overflow:hidden}.rack .listen{border-radius:25px 0 0 25px;padding-right:7px}.rack .more{border-radius:0 25px 25px 0;padding:4px 8px 4px 7px;border-left:0;font-size:14px}.rack .more[aria-expanded=true],.rack .more:hover{background:#d6ece9}.rack button:focus-visible{outline-offset:-4px;outline:2px solid #ed952f}@media(max-width:690px){.rack .listen{padding:6px 6px 6px 9px;gap:5px}.rack .more{padding:5px 7px 5px 6px}}@media(max-width:359px){.rack .listen b{display:none}}</style><div class="rack"><button type="button" class="listen"><b aria-hidden="true"><i></i><i></i><i></i><i></i></b><span>音乐</span></button><button type="button" class="more" title="音乐与音量" aria-label="选择音乐和音量" aria-expanded="false">⌄</button></div>`+(this.hasAttribute('replay')?'<button type="button" class="replay" title="重播开场动画" aria-label="重播开场动画">↻ 开场</button>':'')
 panel.querySelector('.listen').onclick=toggle
 panel.querySelector('.more').onclick=e=>open93(e.currentTarget)
 const replay=panel.querySelector('.replay');if(replay)replay.onclick=intro
 }
 widgets.add(this);show()
 }
 disconnectedCallback(){if(this.shadowRoot?.contains(anchor93))hide93();widgets.delete(this)}
})
function attach(){
 const nav=document.querySelector('#start89 .top89 nav')
 if(nav&&!nav.querySelector('rail-sound92'))nav.insertAdjacentHTML('afterbegin','<rail-sound92 replay></rail-sound92>')
 const head=document.querySelector('.welcome91')
 if(login&&head&&!head.querySelector('rail-sound92'))head.insertAdjacentHTML('beforeend','<rail-sound92 style="margin-top:14px"></rail-sound92>')
 if(student){
  let tries=0
  const watch=setInterval(()=>{
   const n=document.querySelector('.archive-rail-heading')
   if(n&&!n.querySelector('rail-sound92'))n.insertAdjacentHTML('beforeend','<rail-sound92 style="margin-top:10px"></rail-sound92>')
   if(n||++tries>35)clearInterval(watch)
  },300)
 }
}
window.railSounds92={listen:listenEvents,quiet(v){window.railQuiet92=Boolean(v);focus()},intro}
document.addEventListener('visibilitychange',focus)
addEventListener('storage',e=>{if(e.key===recordKey93)return setTrack93(e.newValue,false);if(e.key===volumeKey93)return setVolume93(e.newValue);if(e.key===sleepKey){pref=e.newValue==='on';if(pref)start();else music?.pause();show()}})
document.addEventListener('pointerdown',cancelIntro,true)
document.addEventListener('keydown',cancelIntro,true)
document.addEventListener('click',e=>{
 const path=e.composedPath(),b=path.find(x=>x.matches?.('button,a,summary,[role="button"]'))
 if(!b)return
 if(b===standby||path.includes(player93)||path.some(x=>x.localName==='rail-sound92'))return
 if(!motion.matches&&e.detail){
 const n=document.createElement('div');n.className='ripple';n.style.left=e.clientX+'px';n.style.top=e.clientY+'px';root.append(n);setTimeout(()=>n.remove(),455)
 if(!b.disabled&&b.animate&&b.getAnimations&&!b.getAnimations().length)b.animate([{scale:'.964'},{scale:'1'}],{duration:210,easing:'ease-out'})
 }
 if(/录音|听音|播放|听一遍|发音|朗读|跟读|麦克风|听示范/.test((b.textContent||'')+' '+(b.title||'')+' '+(b.getAttribute('aria-label')||''))||/speak|listen|audio|voice|read|play91/.test(b.dataset.j||''))focusUntil=performance.now()+4800
 if(pref){if(!broken)blocked=false;focus()}
},true)
attach()
if(pref)start()
const active=true
if(active&&!get(sessionStorage,seen)&&!document.querySelector('iframe[srcdoc]')){set(sessionStorage,seen,'1');intro()}
})()
