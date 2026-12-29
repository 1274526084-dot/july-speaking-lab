'use strict'
const backend='https://cloudbase-d3gxxe4l88c3d5907-1431364187.ap-shanghai.app.tcloudbase.com/learningArchiveApi'
const room=new URLSearchParams(location.search).get('r')
const key='july.english.studio.'+room,device=localStorage.getItem(key)||Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
localStorage.setItem(key,device)
const $=s=>document.querySelector(s),main=$('section')
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let active=false,last='',stage,timer,workKey=''
main.insertAdjacentHTML('afterend','<p role="status" id="notice"></p><button id="retry" hidden>重新连接</button>')
function voiceBox(line,student=false){
 if(student&&!line)return ''
 return '<section class="card voice" data-voice><div class="between"><div><h2>'+(student?'听一听，再跟读':'口语示范')+'</h2><small>'+(student?'自愿练习，不计入成绩。':'一句英文，最多 23 个词。可输入或用英语口述。')+'</small></div>'+(student?'':'<button type="button" data-a="asr">口述例句</button>')+'</div>'+
 (student?'<p class="ref" lang="en">'+esc(line)+'</p>':'<textarea aria-label="英文示范句" rows="2" id="example" maxlength="130" lang="en">'+esc(line)+'</textarea>')+
 '<div class="voice-btn"><button type="button" data-a="play">▶ 听范读</button><button type="button" data-a="slow">慢速听</button><button type="button" data-a="assess">● '+(student?'开始跟读':'试读这句')+'</button></div>'+
 '<div class="vmsg" role="status"></div><div class="vmodel"></div><div class="vresult"></div><div class="vown"></div><small>录音最多 10 秒，发送至腾讯云识别或评测。仅当前页面可回听，平台不保存录音。'+(student?'老师可查看全班练习统计。':'请勿录入个人信息。预设范读不消耗语音额度。')+'</small></section>'
}
function bindVoice(scope,request){
 let clip,lastAudio,job,generation=0,cache=new Map(),utterance
 const stop=()=>{
  generation++
  if(clip){const old=clip;clip=null;old.finish(false)}
  lastAudio?.pause();lastAudio=null
  if(utterance){window.speechSynthesis?.cancel();utterance=null}
 }
 function show(box,s){box.querySelector('.vmsg').textContent=s}
 function replay(box,pcm){
   const head=new ArrayBuffer(44),w=new DataView(head),len=atob(pcm).length
   const chars=(at,s)=>[...s].forEach((c,i)=>w.setUint8(at+i,c.charCodeAt(0)))
   chars(0,'RIFF');w.setUint32(4,36+len,true);chars(8,'WAVEfmt ')
   w.setUint32(16,16,true);w.setUint16(20,1,true);w.setUint16(22,1,true)
   w.setUint32(24,16000,true);w.setUint32(28,32000,true)
   w.setUint16(32,2,true);w.setUint16(34,16,true);chars(36,'data');w.setUint32(40,len,true)
   const a=new Audio('data:audio/wav;base64,'+btoa(String.fromCharCode(...new Uint8Array(head))+atob(pcm)))
   a.controls=true;a.preload='metadata';a.setAttribute('aria-label','回听本次跟读')
   a.onplay=()=>{if(lastAudio!==a){stop();lastAudio=a}}
   const caption=document.createElement('small');caption.textContent='回听本次跟读'
   box.querySelector('.vown').replaceChildren(caption,a)
 }
 const setBusy=(box,busy,only)=>box.querySelectorAll('button[data-a]').forEach(b=>b.disabled=busy&&b!==only)
 function pack(blocks,len,rate){
  const raw=new Float32Array(len);let at=0
  for(const b of blocks){raw.set(b,at);at+=b.length}
  const step=rate/16000,n=Math.min(160000,Math.floor(len/step)),out=new DataView(new ArrayBuffer(n*2))
  for(let i=0;i<n;i++){
   const l=Math.floor(step*i),r=Math.max(l+1,Math.floor(step*(i+1)))
   let v=0;for(let j=l;j<r;j++)v+=raw[j]||0
   out.setInt16(i*2,Math.max(-32767,Math.min(32767,Math.round(v*32767/(r-l)))),true)
  }
  let s='';const bytes=new Uint8Array(out.buffer)
  for(let i=0;i<bytes.length;i+=12000)s+=String.fromCharCode(...bytes.subarray(i,i+12000))
  return btoa(s)
 }
 async function capture(box,b,id){
  if(!navigator.mediaDevices?.getUserMedia)throw Error('请用系统浏览器打开，允许麦克风后再试。')
  let stream,source,meter,out,timer,blocks=[],len=0,ctx
  const release=()=>{clearInterval(timer);if(meter)meter.onaudioprocess=null
    for(const item of [source,meter,out])try{item?.disconnect()}catch{}
    stream?.getTracks().forEach(t=>t.stop());ctx?.close().catch(()=>{})
  }
  try{
   ctx=new (window.AudioContext||window.webkitAudioContext)()
   await ctx.resume();stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true},video:false})
   if(id!==generation||!box.isConnected){release();return}
   source=ctx.createMediaStreamSource(stream);meter=ctx.createScriptProcessor(2048,1,1);out=ctx.createGain();out.gain.value=0
   source.connect(meter);meter.connect(out);out.connect(ctx.destination)
   const started=Date.now()
   return await new Promise((resolve,reject)=>{
     let done=false
     const finish=keep=>{
       if(done)return;done=true;clip=null
       const hz=ctx.sampleRate;release()
       if(!keep)return resolve()
       if(len<hz*.55)return reject(Error('录音太短，请重新读一句。'))
       try{resolve(pack(blocks,len,hz))}catch(e){reject(e)}
     }
     meter.onaudioprocess=e=>{const part=e.inputBuffer.getChannelData(0).slice();blocks.push(part);len+=part.length;if(len>=ctx.sampleRate*10)finish(true)}
     clip={finish,box};setBusy(box,true,b);b.textContent='■ 说完了';b.classList.add('recording')
     show(box,'正在聆听，请读英文。')
     timer=setInterval(()=>{if(!box.isConnected||document.hidden)return finish(false)
      const d=Math.ceil(10-(Date.now()-started)/1000)
      if(d<=0)finish(true);else show(box,'正在录音 · 剩余 '+d+' 秒')},250)
   })
  }catch(e){release();throw e}
 }
 scope.addEventListener('click',async event=>{
  const b=event.target.closest('button[data-a]');if(!b)return
  const box=b.closest('[data-voice]')
  if(clip?.box===box){clip.finish(true);return}
  if(job===box)return
  stop();job=box
  const slow=b.dataset.a==='slow'
  const id=generation,op=slow?'play':b.dataset.a,label=b.textContent,input=box.querySelector('#example'),line=(input?.value??box.querySelector('.ref').textContent).trim()
  const target=box.querySelector('.vresult'),modelBox=box.querySelector('.vmodel')
  let recorded
  modelBox.replaceChildren()
  if(op!=='play'){target.replaceChildren();box.querySelector('.vown').replaceChildren()}
  setBusy(box,true)
  try{
   if(op!=='asr'&&!line)throw Error('请先输入英文。')
   if(op==='play'){
    show(box,'正在准备英文范读…')
    let model=cache.get(line)
    if(!model){model=await request({audioOp:op,line});if(model.audio)cache.set(line,model)}
    const data=model.audio
    if(!data)throw Error('没有收到范读，请重试。')
    if(id!==generation||!box.isConnected)return
    const player=new Audio('data:audio/mpeg;base64,'+data);lastAudio=player
    player.defaultPlaybackRate=player.playbackRate=slow ? 0.8 : 1
    player.onplay=()=>{if(lastAudio!==player){stop();lastAudio=player}}
    player.onended=()=>{if(id===generation)show(box,'范读结束，可以跟读了。')}
    try{await player.play();show(box,(model.builtin?'正在播放 · 课程范读':'正在播放 · 腾讯云英文范读')+(slow?' · 0.8 倍速':''))}catch{if(id!==generation)return;modelBox.append(player);player.controls=true;show(box,'请点击播放器开始。')}
    return
   }
   show(box,'请允许使用麦克风…')
   const pcm=await capture(box,b,id)
   if(!pcm||id!==generation||!box.isConnected){show(box,'已停止录音。');return}
   if(op==='assess')recorded=pcm
   setBusy(box,true);b.textContent='处理中…';b.classList.remove('recording')
   show(box,op==='asr'?'正在转成英文…':'正在核对跟读…')
   const r=await request({audioOp:op,line,pcm})
   if(id!==generation||!box.isConnected)return
   if(op==='asr'){
    const t=document.createElement('p');t.textContent=r.text
    const use=document.createElement('button');use.type='button';use.textContent='用这句替换'
    use.onclick=()=>{input.value=r.text.slice(0,130);input.dispatchEvent(new Event('input',{bubbles:true}));target.replaceChildren();show(box,'已填入，请核对后保存。')}
    target.append(t,use);show(box,'识别结果请核对。')
   }else if(r.mode==='asr'){
    const heard=document.createElement('p'),hint=document.createElement('p')
    heard.textContent='听到的句子　'+r.text
    hint.textContent=r.words?.length?'再听一遍，核对这些词　'+r.words.join(' · '):'示范句中的词都识别到了。试试不看文字再读一次。'
    const label=document.createElement('strong');label.textContent='跟读文本核对 · 对上 '+r.matched+' / '+r.total+' 个词'
    target.append(label,heard,hint)
    show(box,'识别可能有误，不作发音评分。')
   }else{
    const scores=[['准确度',r.accuracy],['流利度',r.fluency],['完整度',r.complete]]
    if(!scores.every(([,v])=>Number.isFinite(v)))throw Error('没有取得完整结果。')
    target.innerHTML='<div class="vscore">'+scores.map(([n,v])=>'<span>'+n+' <b>'+v+'</b></span>').join('')+'</div>'
    show(box,r.complete<80?'先放慢语速，读完句尾。':r.accuracy<78?'再听一遍，留意重音和词尾。':r.fluency<75?'试着按意群连读，减少逐词停顿。':'读得很完整，试着脱离文字再说一遍。')
   }
  }catch(e){if(id!==generation||!box.isConnected)return
   show(box,e.name==='NotAllowedError'?'未获得麦克风权限。可继续听范读。':e.name==='NotFoundError'?'未检测到麦克风。':e.message||'语音连接暂不可用。')
   if(op==='play'&&window.speechSynthesis&&window.SpeechSynthesisUtterance&&line&&/^[a-zA-Z ,.!?\x27’\-]+$/.test(line)&&line.split(/\s+/).length<=23){
    const a=document.createElement('button');a.type='button';a.textContent='再听设备朗读'
    a.onclick=()=>{stop();const u=new SpeechSynthesisUtterance(line);utterance=u;u.lang='en-US';const voices=window.speechSynthesis.getVoices?.().filter(v=>/^en[-_]/i.test(v.lang))||[];const preferred=voices.find(v=>/natural|neural|premium|enhanced/i.test(v.name))||voices.find(v=>v.lang==='en-US')||voices[0];if(preferred){u.voice=preferred;u.lang=preferred.lang}u.rate=slow?.71:.88;u.onstart=()=>show(box,'云端范读暂不可用 · 正在用设备朗读');u.onend=()=>{if(utterance===u)show(box,'设备朗读结束，可以跟读了。')};u.onerror=()=>{if(utterance===u)show(box,'此设备无法朗读英语，可直接跟读。')};window.speechSynthesis.speak(u)};modelBox.append(a);show(box,'已切换到设备朗读，若未听到声音请点下方按钮。');a.click()
   }
  }finally{
   b.textContent=label;b.classList.remove('recording');setBusy(box,false);if(job===box)job=null
   if(recorded&&id===generation&&box.isConnected)replay(box,recorded)
  }
 })
 scope.addEventListener('input',e=>{
  if(e.target.id!=='example')return
  stop()
  const box=e.target.closest('[data-voice]')
  box.querySelectorAll('.vmodel,.vown,.vresult,.vmsg').forEach(el=>el.replaceChildren())
 })
 window.addEventListener('pagehide',()=>{stop();scope.querySelectorAll('.vown').forEach(el=>el.replaceChildren())})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 return stop
}

const readStation=document.createElement('div');readStation.id='readStation';main.after(readStation);let lastLine='';
const stopVoice=bindVoice(readStation,async obj=>{const r=await fetch(backend,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({action:'englishStudio',op:'join',room,device,...obj})});const reply=await r.json();if(!r.ok||!reply.payload)throw Error(reply.error||'本轮课堂已关闭。');return reply.payload})
function drawVoice(d){const line=d.closed||d.writing?'':d.voice||'';if(line===lastLine)return;stopVoice();lastLine=line;readStation.innerHTML=voiceBox(line,true)}
let activeLevel=0
function practice(x){
 if(!x)return
 if(!x.ready)activeLevel=0
 const box=document.createElement('div')
 box.className='extraPractice'
 main.append(box)
 function draw(){
   const i=activeLevel,p=x.items[i],sent=p.answer!=null
   box.innerHTML='<h1>03　换个场景试一试</h1>'+
   (x.ready?'<p>推荐从「'+['','基础','巩固','提升'][x.recommended]+'」开始，也可自行切换。</p><div class="tier">'+['新题','基础','巩固','提升'].map((v,j)=>'<button type="button" data-level="'+j+'" aria-pressed="'+(i===j)+'">'+v+(x.items[j]?.answer!=null?' ✓':'')+'</button>').join('')+'</div>':'<p>请先独立选择。答完后可选分层练习，不计入平时成绩。</p>')+
   '<h2 lang="en">'+esc(p.stem)+'</h2>'+p.choices.map((v,j)=>'<button type="button" data-extra="'+j+'" '+(sent?'disabled':'')+' class="'+(p.answer===j?'chosen ':'')+(p.key===j?'right':'')+'"><b>'+('ABC'[j])+'</b>'+esc(v)+'</button>').join('')+
   (sent?'<aside>'+(p.key===p.answer?'答对了！':'正确答案 '+('ABC'[p.key]))+'　'+esc(p.why)+'</aside>'+(i===0?'<button class="chosen" data-level="'+x.recommended+'">开始推荐练习 →</button>':''):'')
 }
 box.onclick=e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return
  if(b.dataset.level!=null){activeLevel=+b.dataset.level;draw()}
  else if(b.dataset.extra!=null)send({extra:{level:activeLevel,answer:+b.dataset.extra}})
 }
 draw()
}

function draft(){
 if(!$('#essay'))return
 const entry={essay:$('#essay').value,reason:$('#why')?.value,answers:[0,1,2,3,4].map(i=>$('#f'+i).value)}
 try{sessionStorage.setItem(workKey,JSON.stringify(entry))}catch{}
 return entry
}
function showWriting(d){
 const b=d.drafts.at(-1),safety=d.task==='safety'
 workKey=key+'.paper.'+d.drafts.length
 let v;try{v=JSON.parse(sessionStorage.getItem(workKey)||'null')}catch{}
 const hints=d.topic==='passive'?['先圈出动作承受者。谁被展示，什么活动被举办？','时间用 next …，将来被动用 will be + 过去分词。','The event will be ____ at ____. / ____ will be displayed.']:['设想一位新生想报名。能从海报上找出日期、地点和联系人吗？','依次检查主办方、对象、日期、时间、地点、活动与报名方式。','____ will be held at ____ from ____ to ____. / Contact ____ to sign up.']
 const field=(name,i)=>'<label>'+name+'<input id="f'+i+'" required maxlength="140" value="'+esc(v?.answers?.[i]??b?.answers[i])+'"></label>'
 main.innerHTML='<h1>'+(safety?'Rail Safety Day':'Train Model Exhibition')+'</h1><p>匿名编号 '+esc(d.code)+' · 本轮练习不计入原成绩</p><p>学生会邀请中外学生'+(safety?'下周二 14:00–16:00 到铁路实训中心（Railway Training Center）参加安全体验日，观看列车安全演示及安全设备展示。联系陈林（Chen Lin）报名。':'下周五 15:00–17:00 到实训中心参加火车模型展，联系 Li Ming 报名。')+'</p>'+
 (d.drafts.length>1?'<details><summary>查看独立首稿</summary>'+esc(d.drafts[0].essay)+'</details>':'')+
 (b?'<aside>'+esc(b.tier)+' · '+b.total+' / 10<p style="color:#fff">'+esc(b.essay)+'</p><hr>'+esc(b.notice)+'<br>'+esc(b.next)+b.reviews.map(v=>'<br>教师复核正文 '+v[0]+' / 5　'+esc(v[1])).join('')+'</aside><details><summary>四项点评</summary>'+b.feedback.map(x=>'<p>'+esc(x)+'</p>').join('')+'</details>':'')+
 (d.pending?'<aside>已交稿，请留在本页等待教师发回点评。</aside>':d.drafts.length>=3?'<p>三稿已完成。</p>':
 '<form><h2>'+(b?'Revise your poster':'Write your poster')+'</h2>'+(b?'<p>可按需打开分层提示，改稿请说明理由。</p>'+hints.map((x,i)=>i<d.hint?'<p>'+esc(x)+'</p>':i===d.hint?'<button type="button" data-h="'+(i+1)+'">打开提示 '+(i+1)+'</button>':'').join(''):'<p>请独立写首稿，交稿并收到点评后可查看提示。</p>')+
 ['Date','Time','Place','Organizer','Sign-up'].map(field).join('')+
 '<label>用 4—5 句英语发出邀请，含 2 句 will be + 过去分词。<textarea required id="essay" maxlength="1800" rows="6">'+esc(v?.essay??b?.essay)+'</textarea></label>'+
 (b?'<label>简要写出修改理由<textarea id="why" required maxlength="120">'+esc(v?.reason)+'</textarea></label>':'')+
 '<p>只用题目中的虚构信息。勿写真实姓名、电话或学号。老师会用 DeepSeek 点评匿名练习。</p><button type="submit" class="chosen">'+(b?'提交改稿':'提交独立首稿')+'</button></form>')
 if($('form')){$('form').oninput=draft;$('form').onsubmit=e=>{e.preventDefault();send({write:draft()})}}
}
function complete62(d){
 clearInterval(timer)
 stopVoice()
 readStation.replaceChildren()
 const foot=main.parentElement.querySelector(':scope > p:last-of-type')
 if(foot&&foot.id!=='notice')foot.textContent='本轮已结束，可以关闭页面。'
 const list=d.recap?.filter(Boolean)||[]
 if(!list.length){
  main.innerHTML='<h1>本轮已结束</h1><p>当前浏览器没有可显示的本轮回顾。请向老师确认课堂安排。</p>'
  return
 }
 const right=list.filter(q=>q.answer===q.key).length
 const early=d.recap[0],late=d.recap[1]
 const guide=list.length<2?'本次只完成一题。看完解析，试着用自己的话说说理由。':
 right===2?'两题都答对了。试着换一个铁路场景，把今天的表达说给同伴听。':
 late.answer===late.key?'复测答对了。再看一次初测，说说你这次用到了哪条线索。':
 early.answer===early.key?'初测答对了。比较两题中变化的条件，再独立回答复测题。':'先找出每题的关键词，遮住答案再做一遍，和同伴核对理由。'
 main.innerHTML='<div class="done62"><small>QUICK CHECK　/　'+esc(d.skill)+'</small><h1>本轮已结束</h1><p>完成 '+list.length+' / 2 题　·　答对 '+right+' 题</p><b>'+guide+'</b></div>'+
 d.recap.map((q,i)=>'<article class="answer62"><b>'+['01　初测','02　复测'][i]+'　'+(!q?'未作答':q.key===q.answer?'✓ 正确':'再看一下')+'</b>'+(q?'<h2>'+esc(q.stem)+'</h2>'+(q.answer===q.key?'':'<p>你的选择　'+('ABCD'[q.answer])+'. '+esc(q.choices[q.answer])+'</p>')+'<p class="right62">正确答案　'+('ABCD'[q.key])+'. '+esc(q.choices[q.key])+'</p><aside>'+esc(q.reason)+'</aside>':'')+'</article>').join('')+
 '<small>匿名练习，仅展示本浏览器的作答，不计入正式成绩。</small>'
}

// Only objective choices may be retried automatically. Confirm state again after any ambiguous response.
let waiting73=null,closed73=false,delay73,failures73=0,readAgain73=false
const slot73='pending-choice-v1-'+room+'-'+device
function remember73(x){
 waiting73=x
 try{if(x)sessionStorage.setItem(slot73,JSON.stringify(x));else sessionStorage.removeItem(slot73)}catch{}
}
try{
 const x=JSON.parse(sessionStorage.getItem(slot73))
 if(x&&[0,2].includes(x.stage)&&[0,1,2,3].includes(x.choice)&&Date.now()-x.at<8*3600000)waiting73=x
}catch{}
function hint73(s,retry=true){
 $('#notice').textContent=s;$('#retry').hidden=!retry
}
function next73(ms){
 clearTimeout(delay73)
 if(!closed73)delay73=setTimeout(()=>{if(!document.hidden&&!$('form'))send()},ms)
}
async function talk73(extra,s){
 const a=new AbortController(),t=setTimeout(()=>a.abort(),15500)
 try{
  const res=await fetch(backend,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({action:'englishStudio',op:'join',room,device,stage:s,...extra}),signal:a.signal})
  const json=await res.json()
  if(!res.ok||!json.payload)throw Object.assign(Error(json.error||'暂时无法提交，请重试。'),{code:res.status})
  return json.payload
 }finally{clearTimeout(t)}
}
async function send(extra={}){
 const choice=extra.choice!=null,writes=Object.keys(extra).length>0
 if(closed73)return
 if(choice){
  if(waiting73||![0,2].includes(stage))return
  remember73({stage,choice:extra.choice,at:Date.now()})
  main.querySelectorAll('[data-i]').forEach(x=>x.disabled=true)
  hint73('正在确认选项 '+('ABCD'[extra.choice])+'…',false)
 }
 if(active){
  if(choice||!writes)readAgain73=true
  else hint73('上一项正在处理，请稍后再提交。')
  return
 }
 const queued=waiting73
 active=true;clearTimeout(delay73)
 try{
  let d=await talk73(extra,stage)
  if(queued&&!choice&&!writes&&!d.closed&&!d.writing&&d.answer==null&&d.step===queued.stage){
   d=await talk73({choice:queued.choice},queued.stage)
  }
  let note=''
  if(queued&&waiting73===queued){
   if(d.closed||d.step!==queued.stage){
    const checked=d.closed?d.recap?.[queued.stage===2?1:0]?.answer:queued.stage===0&&d.step===1?d.answer:null
    note=checked!=null?'本轮已记录选项 '+('ABCD'[checked])+'。':'课堂已进入下一阶段，未再次提交上一题。'
   }else if(!d.writing&&d.answer==null)throw Error('未收到确认')
   else if(d.answer!=null&&d.answer!==queued.choice)note='已收到第一次提交的选项 '+('ABCD'[d.answer])+'。'
   remember73(null)
  }
  failures73=0
  drawVoice(d)
  if(!waiting73)hint73(note,false)
  if(d.closed){closed73=true;clearTimeout(delay73);complete62(d);return}
  const marker=JSON.stringify(d)
  if(last===marker)return
  last=marker;stage=d.step
  if(d.writing){draft();if(d.pending)sessionStorage.removeItem(workKey);showWriting(d);return}
    const sent=d.answer!=null
  main.innerHTML='<h1>'+['01　先试一题','一起看答案','02　换题再试'][stage]+'</h1><h2>'+esc(d.stem)+'</h2>'+d.choices.map((x,i)=>'<button data-i="'+i+'" '+(sent||stage===1?'disabled':'')+' class="'+(d.answer===i?'chosen ':'')+(d.key===i?'right':'')+'"><b>'+('ABCD'[i])+'</b>'+esc(x)+'</button>').join('')+(d.reason?'<aside>参考答案 '+('ABCD'[d.key])+'　'+esc(d.reason)+'</aside>':sent?'<aside>已经收到，等待讲评。</aside>':'<p>点选一个答案提交。</p>')
  practice(d.practice)
 }catch(e){
  const permanent=e.code>=400&&e.code<500&&e.code!==429
  if(permanent&&queued===waiting73){remember73(null);last=''}
  failures73++
  hint73(permanent?e.message:waiting73?'选项 '+('ABCD'[waiting73.choice])+' 待确认，网络恢复后将自动核对。':writes?'提交状态未确认，请先点击重试核对记录。':'暂时连不上课堂，正在尝试恢复。')
  if(!permanent&&failures73<5&&!$('form'))next73(Math.min(13000,950*2**failures73)+Math.random()*650)
  if(permanent&&queued)next73(1100)
 }finally{
  active=false
  if(readAgain73&&!closed73){readAgain73=false;if(!failures73&&!$('form'))next73(45)}
 }
}
main.onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled&&b.dataset.i!=null)send({choice:+b.dataset.i});if(b?.dataset.h)send({hint:+b.dataset.h})}
$('#retry').onclick=()=>send()
if(!/^[a-f0-9]{32}$/.test(room||''))main.textContent='请扫描本轮课堂二维码。'
else{
 const resume=()=>{if(!document.hidden&&!closed73&&!$('form'))next73(Math.random()*400)}
 window.addEventListener('online',resume);document.addEventListener('visibilitychange',resume)
 window.addEventListener('offline',()=>{if(!closed73)hint73(waiting73?'已保留选项，联网后自动核对。':'网络已断开，请保留当前页面。')})
 timer=setInterval(()=>{if(!document.hidden&&!active&&!$('form')&&navigator.onLine!==false)send()},6000+Math.random()*1800)
 send()
}
