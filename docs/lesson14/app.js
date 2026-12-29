'use strict'
const $=id=>document.getElementById(id), put=(id,s)=>{$(id).textContent=s}, show=(id,b)=>{$(id).hidden=!b}
const params=new URLSearchParams(location.search)
const task=Number(params.get('task'))||5, lesson=lessons14[task-1]||lessons14[4], talk=task===5
if(!Number.isInteger(task)||!lessons14[task-1])location.replace('?task=5')
const lines=lesson.lines,KEY='july.course.identity.v1',accessKey='july.archive.access-request.v1'
let identity,mode='read',draft,index=0,busy=false,rec=null,clip=null,audio=null,playSeq=0,classes,coach={},voiceCache={},recordingTimer
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
function save(k,data){try{localStorage.setItem(k,JSON.stringify(data));return true}catch{return false}}
const storageKey=()=>['july.l14.v1',identity.student.id,task,mode].join('.')
const current=()=>identity&&read(KEY)?.token===identity.token
function note(s,error=false){put('status',s);$('status').className=error?'sub error':'sub'}
function lock(v){busy=v;document.querySelectorAll('main button').forEach(b=>b.disabled=v);if(!v)controls()}
async function request(action,payload={},token){
 const ctrl=new AbortController(),t=setTimeout(()=>ctrl.abort(),45000)
 try{
   const r=await fetch('https://cloudbase-d3gxxe4l88c3d5907-1431364187.ap-shanghai.app.tcloudbase.com/learningArchiveApi',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...payload,studentToken:token}),signal:ctrl.signal})
   const d=await r.json()
   if(!r.ok||!d.ok)throw Object.assign(Error(d.error||'网络繁忙，请重试。'),{status:r.status})
   return d
 }catch(e){if(e.status)throw e;throw Error('连接超时或网络不稳定，请重试。')}finally{clearTimeout(t)}
}
async function api(op,data={}){
 if(!current())throw Error('课堂身份已变更，请刷新页面。')
 const res=await request('lesson14',{task,mode,index,attempt:draft.id,op,...data},identity.token)
 if(!current())throw Error('课堂身份已切换，请刷新后再试。')
 return res
}
function persist(){
 if(!current())throw Error('课堂身份已变更，请刷新。')
 if(!save(storageKey(),draft))note('此浏览器不能保存进度，请勿刷新。',true)
}
function loadDraft(){
 clip=null;coach={};stopAudio()
 const old=identity?read(storageKey()):null
 draft=old?.id&&old.items&&(old.submission||Date.now()-old.at<6*86400000)?old:{items:{},id:crypto.randomUUID?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(18)),x=>x.toString(16).padStart(2,'0')).join(''),at:Date.now()}
 index=Math.max(0,lines.findIndex((_,i)=>!draft.items[i]))
 render()
}
function options(el,a,prompt){
 el.replaceChildren(new Option(prompt,''),...a.map(v=>new Option(v,v)))
}
$('college').onchange=()=>options($('group'),classes?.[$('college').value]||[],'请选择班级')
async function login(){
 if(busy||rec)return
 stopAudio()
 if(!$('signin').open)$('signin').showModal()
 if(classes)return
 put('err','正在加载班级…');$('join').disabled=true
 try{
   classes=(await request('lesson14',{op:'classes'})).classes
   options($('college'),Object.keys(classes).filter(c=>!c.includes('测试')),'请选择学院')
   $('college').onchange();put('err','');$('join').disabled=false
 }catch(e){put('err',e.message+' 请关闭后重试。')}
}
$('form').onsubmit=async e=>{
 e.preventDefault()
 const name=$('name').value.trim(),className=$('group').value
 if(!name||!className||!classes[$('college').value]?.includes(className))return put('err','请先填写真实姓名、学院和班级。')
 $('join').disabled=$('close').disabled=true;put('err','正在确认身份…')
 try{
   const d=await request('requestAccess',{name,className,practice:true})
   if(!d.practiceToken||!d.student?.id)throw Error('未取得课堂身份，请稍后重试。')
   const fresh={student:d.student,token:d.practiceToken,expiresAt:d.practiceExpiresAt,requestToken:d.requestToken,requestExpiresAt:d.expiresAt,verified:false}
   if(!save(KEY,fresh))throw Error('请使用系统浏览器并允许本地存储。')
   const pending={...d,name:d.student.name,className:d.student.className,remember:false}
   save('july.course.student.v1',{student:fresh.student,expiresAt:fresh.expiresAt})
   save(accessKey,pending)
   try{sessionStorage.setItem(accessKey,JSON.stringify(pending));for(const s of [sessionStorage,localStorage])s.removeItem('july.archive.student-session.v1')}catch{}
   put('err','');$('form').reset();$('college').onchange();$('signin').close()
   if(talk&&!identity)save('l14-mode-'+fresh.student.id,mode)
   use(fresh)
 }catch(e){put('err',e.message)}finally{$('join').disabled=$('close').disabled=false}
}
$('signin').oncancel=e=>{if($('close').disabled)e.preventDefault()}
$('close').onclick=()=>$('signin').close()
$('user').onclick=login
function use(id){
 identity=id
 show('grades',!!identity);show('gradeCard',false);$('gradeCard').replaceChildren()
 put('user',id?id.student.name+' · '+id.student.className+'  切换':'确认身份')
 if(talk&&id)mode=read('l14-mode-'+id.student.id)==='free'?'free':'read'
 loadDraft()
}
async function init(){
 const last=read(KEY)
 if(!last?.student?.id||!last.token)return use(null)
 lock(true);note('正在验证课堂身份…')
 try{
   if(last.expiresAt<=Date.now()&&last.requestToken&&last.requestExpiresAt>Date.now()){
     const r=await request('startPractice',{requestToken:last.requestToken})
     if(r.student?.id!==last.student.id||read(KEY)?.token!==last.token)throw Error('请确认课堂身份。')
     last.token=r.practiceToken;last.expiresAt=r.practiceExpiresAt;save(KEY,last)
   }
   const d=await request('courseSession',{},last.token)
   if(d.student.id!==last.student.id||read(KEY)?.token!==last.token)throw Error('身份不一致，请核对后再试。')
   use({...last,student:d.student,verified:d.verified})
 }catch(e){use(null);note(e.message,true)}finally{lock(false)}
}
function controls(){
 $('prev').disabled=index===0
 const all=lines.every((_,j)=>draft.items[j])
 put('next',all?'提交本项成绩':index===lines.length-1?'继续未完成项':talk?'下一轮':'下一句')
 $('next').disabled=!draft.items[index]
 put('recText',!identity?'确认身份，开始练习':draft.items[index]?'重新录音':'开始录音')
}
function render(){
 show('practice',!draft.submission);show('complete',!!draft.submission)
 for(const m of ['read','free'])$(m).setAttribute('aria-pressed',String(mode===m))
 if(draft.submission){
   put('points',draft.submission.score+' 分')
   put('receipt',draft.pending?'本项已提交，待老师核验身份后归入个人档案。':'已记入第 14 次课，本项以最新提交为准。')
   $('review').replaceChildren(...lines.map((l,j)=>{
     const p=document.createElement('p');p.textContent=(j+1)+'  ·  '+draft.items[j].score+' 分　'+(draft.items[j].spoken||l[1]);return p
   }))
   put('more',task===5?'回到英语平台':task===4?'练综合对话':'下一段跟读')
   $('more').href=task===5?'../':'?task='+(task+1)
   return
 }
 const [role,en,cn,q,qc,starter]=lines[index],r=draft.items[index],free=mode==='free'
 put('position','第 '+(index+1)+' / '+lines.length+(talk?' 轮':' 句'))
 $('steps').replaceChildren(...lines.map((l,j)=>{
   const btn=document.createElement('button')
   btn.textContent=j+1;btn.setAttribute('aria-current',String(index===j));btn.className=draft.items[j]?'rated':''
   btn.setAttribute('aria-label','第'+(j+1)+'句'+(draft.items[j]?'，已评分':''))
   btn.onclick=()=>go(j);btn.disabled=busy;return btn
 }))
 show('qbox',talk);put('q',q||'');put('qc',qc||'')
 put('role',role);put('guide',talk?(free?'自己回答':'跟读回答'):'跟读角色 '+role)
 put('line',free?starter:en);put('cn',cn)
 show('demo',!free);show('tips',talk);show('advice',!!coach[index]);put('advice',coach[index]||'')
 show('result',!!r);show('playMine',!!clip);show('again',false)
 if(r){
   const advice=r.tip|| (r.completion<80?'先听句尾，再把整句说完整。':r.fluency<80?'按意思分组，连起来再读一次。':r.accuracy<80?'听清重读词，再跟着示范试一次。':'读得不错，继续下一步。')
   put('result',[r.spoken?'听到你说　'+r.spoken:'','本句 '+r.score+' 分　·　语音 '+r.voiceScore+(talk?'　·　表达 '+r.content:''),'准确 '+r.accuracy+'　流利 '+r.fluency+'　完整 '+r.completion,(talk?'DeepSeek　':'')+advice,r.example?'参考　'+r.example:''].filter(Boolean).join('\n'))
 }
 note(!identity?'确认身份后可使用云端示范和语音评分。':r?'本句已评分，重录成功后会更新本句分数。':'点录音后直接说英语，说完点停止。最长 10 秒。')
 controls()
}
function go(i){if(busy||rec)return;stopAudio();clip=null;index=i;render();if($('practice').getBoundingClientRect().top<0)$('practice').scrollIntoView()}
for(const m of ['read','free'])$(m).onclick=()=>{
 if(!busy&&!rec&&mode!==m){
   mode=m;if(identity)save('l14-mode-'+identity.student.id,m);loadDraft()
 }
}
$('restart').onclick=()=>{
 if(!current())return login()
 localStorage.removeItem(storageKey());loadDraft()
}
$('grades').onclick=async()=>{
 if(!current())return login()
 const owner=identity.token
 lock(true);show('gradeCard',true);put('gradeCard','正在核对平台记录…')
 try{
   const d=await request('courseStudentScores',{},owner)
   if(!current()||identity.token!==owner||d.student.id!==identity.student.id)throw Error('请重新确认身份。')
   const record=d.courseProgress?.lessons?.find(x=>x.unit===5&&x.lesson===2)
   const rows=lessons14.map((entry,i)=>{
     const key='activity:lesson14-'+(i===4?'talk':'read-'+(i+1))+':'
     const item=record?.items.find(x=>x.key===key)
     const a=document.createElement('a')
     a.href='?task='+(i+1)
     a.textContent=entry.title+'　'+(item?'最近 '+item.latest+' 分 · 最高 '+item.best+' 分':'去练习 ›')
     return a
   })
   const heading=document.createElement('strong')
   heading.textContent=record?'第 14 次课 · 当前均分 '+record.latest+' 分':'第 14 次课 · 还没有提交记录'
   $('gradeCard').replaceChildren(heading,...rows)
 }catch(e){put('gradeCard',e.message)}finally{lock(false)}
}
$('prev').onclick=()=>go(index-1)
$('next').onclick=async()=>{
 if(!identity)return login()
 if(!lines.every((l,j)=>draft.items[j])){
   return go(index<lines.length-1?index+1:lines.findIndex((_,j)=>!draft.items[j]))
 }
 stopAudio();lock(true);note('正在提交第 14 次课成绩…')
 try{
   const d=await api('finish');draft.submission=d.submission;draft.pending=d.pendingVerification;show('gradeCard',false);clip=null;persist();render()
 }catch(e){note(e.message,true)}finally{lock(false)}
}
$('hint').onclick=async()=>{
 if(!identity)return login()
 lock(true);note('正在获取 DeepSeek 提示…')
 try{
  const v=await api('hint')
  coach[index]=v.tip+'\n'+v.example;put('advice',coach[index]);show('advice',true);note('可以换成你自己的职业或兴趣。')
 }catch(e){note(e.message,true)}finally{lock(false)}
}
function stopAudio(){
 playSeq++
 if(audio){audio.pause();audio=null}
 window.speechSynthesis?.cancel()
}
function nativeSpeak(s){
 if(!window.speechSynthesis)return note('当前浏览器不支持朗读，请更换浏览器。',true)
 const u=new SpeechSynthesisUtterance(s);u.lang='en-US';u.rate=.88
 note('正在使用设备朗读。');window.speechSynthesis.speak(u)
}
function play(url,seq,fallback){
 if(seq!==playSeq)return
 audio=new Audio(url)
 audio.onended=()=>{if(seq===playSeq)note('听完了，轮到你说了。')}
 audio.play().catch(()=>{if(seq===playSeq)fallback?nativeSpeak(fallback):note('请在系统浏览器中回听。',true)})
}
async function demo(part){
 stopAudio();const seq=playSeq,k=index+'-'+part,s=lines[index][part==='question'?3:1]
 if(!identity)return nativeSpeak(s)
 note('正在准备范读…')
 try{
   const clip=voiceCache[k]||(await api('demo',{part})).audio
   voiceCache[k]=clip
   play('data:audio/mpeg;base64,'+clip,seq,s)
 }catch{if(seq===playSeq)nativeSpeak(s)}
}
$('question').onclick=()=>demo('question');$('demo').onclick=()=>demo('answer')
function encode(bytes){
 let s=''
 for(let p=0;p<bytes.length;p+=16384)s+=String.fromCharCode(...bytes.subarray(p,p+16384))
 return btoa(s)
}
$('playMine').onclick=()=>{
 if(!clip)return
 stopAudio()
 const body=Uint8Array.from(atob(clip),c=>c.charCodeAt(0))
 const wav=new Uint8Array(44+body.length),v=new DataView(wav.buffer)
 wav.set(new TextEncoder().encode('RIFF    WAVEfmt '));wav.set(new TextEncoder().encode('data'),36)
 for(const [i,n] of [[4,36+body.length],[16,16],[24,16000],[28,32000],[40,body.length]])v.setUint32(i,n,true)
 for(const [i,n] of [[20,1],[22,1],[32,2],[34,16]])v.setUint16(i,n,true)
 wav.set(body,44);play('data:audio/wav;base64,'+encode(wav),playSeq)
}
function release(r){
 clearInterval(recordingTimer);r?.stream?.getTracks().forEach(t=>t.stop())
 r?.source?.disconnect();r?.node?.disconnect();r?.ctx?.close().catch(()=>{})
 $('record').classList.remove('live')
}
async function score(){
 if(!clip)return
 stopAudio();lock(true);show('again',false);note(talk?'正在识别语音并请 DeepSeek 点评…':'正在评测发音…')
 try{
   const res=await api('speak',{pcm:clip})
   draft.items[index]=res.result;persist();render()
 }catch(e){show('again',true);show('playMine',true);note(e.message+(draft.items[index]?' 仍保留上次的分数。':''),true)}
 finally{lock(false)}
}
$('again').onclick=score
function stop(abort=false){
 if(!rec)return
 const r=rec;rec=null;release(r);lock(false)
 if(abort)return note('已停止录音，本段未提交。')
 const len=Math.min(160000,Math.floor(r.samples*16000/r.rate))
 if(len<8000)return note('录音太短，请允许麦克风权限并说完整句。',true)
 const y=new Int16Array(len),x=new Float32Array(r.samples)
 let offset=0
 for(const c of r.chunks){x.set(c,offset);offset+=c.length}
 for(let j=0;j<len;j++){
   const from=Math.floor(j*r.rate/16000),to=Math.max(from+1,Math.floor((j+1)*r.rate/16000))
   let sum=0;for(let k=from;k<to;k++)sum+=x[k]
   y[j]=Math.max(-32768,Math.min(32767,Math.round(32767*sum/(to-from))))
 }
 clip=encode(new Uint8Array(y.buffer));score()
}
$('record').onclick=async()=>{
 if(rec)return stop()
 if(!identity)return login()
 if(!current())return note('课堂身份已变更，请刷新。',true)
 stopAudio();lock(true);note('请允许使用麦克风…')
 const r={chunks:[],samples:0}
 try{
   const AudioCtx=window.AudioContext||window.webkitAudioContext
   r.ctx=new AudioCtx();await r.ctx.resume()
   r.stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true}})
   if(document.hidden||!current()){release(r);lock(false);return}
   r.source=r.ctx.createMediaStreamSource(r.stream)
   r.node=r.ctx.createScriptProcessor(2048,1,1);r.rate=r.ctx.sampleRate
   r.node.onaudioprocess=e=>{
     if(r!==rec)return
     const part=e.inputBuffer.getChannelData(0).slice()
     r.chunks.push(part);r.samples+=part.length
     if(r.samples>=r.rate*10)stop()
   }
   rec=r;r.source.connect(r.node);r.node.connect(r.ctx.destination)
   $('record').classList.add('live');$('record').disabled=false
   const start=Date.now();put('recText','停止并评分');note('正在录音 · 0 / 10 秒')
   recordingTimer=setInterval(()=>{const sec=(Date.now()-start)/1000;note('正在录音 · '+sec.toFixed(1)+' / 10 秒');if(sec>10.2)stop()},150)
 }catch{rec=null;release(r);lock(false);note('无法使用麦克风。请用系统浏览器打开，允许录音后重试。',true)}
}
function pause(){stopAudio();stop(true)}
addEventListener('pageshow',e=>{if(e.persisted&&identity&&!current())location.reload()})
addEventListener('pagehide',pause)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
addEventListener('storage',e=>{if((e.key===KEY||e.key===null)&&identity&&!current()){pause();location.reload()}})
put('type',talk?'综合对话  ·  我的职业选择':'对话 0'+task+'  ·  '+lesson.title)
put('title',lesson.name);put('goal',lesson.goal);show('modes',talk)
put('rules',(talk?'每轮语音占 60%，DeepSeek 根据实际回答的切题程度和英语表达打分，占 40%。两种模式任选一种完成，计为同一项。':'逐句练习 A、B 两个角色，按各句语音分取平均。')+'语音分由准确度 50%、流利度 25%、完整度 25% 组成。')
lessons14.forEach((l,i)=>{const a=document.createElement('a');a.href='?task='+(i+1);a.textContent=(i+1)+'　'+l.title+(i===4?' · 综合对话':' · 跟读');$('links').append(a)})
use(null);init()