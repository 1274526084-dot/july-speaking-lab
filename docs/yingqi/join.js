'use strict'
const backend='https://cloudbase-d3gxxe4l88c3d5907-1431364187.ap-shanghai.app.tcloudbase.com/learningArchiveApi'
const room=new URLSearchParams(location.search).get('r')
const key='july.english.studio.'+room,device=localStorage.getItem(key)||Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
localStorage.setItem(key,device)
const $=s=>document.querySelector(s),main=$('section')
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let active=false,last='',stage,timer,workKey=''
main.insertAdjacentHTML('afterend','<p role="status" id="notice"></p><button id="retry" hidden>重新连接</button>')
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
async function send(extra={}){
 if(active){if(Object.keys(extra).length)setTimeout(()=>send(extra),350);return}
 active=true
 try{
  const abort=new AbortController(),tm=setTimeout(()=>abort.abort(),20000)
  const res=await fetch(backend,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({action:'englishStudio',op:'join',room,device,stage,...extra}),signal:abort.signal})
  clearTimeout(tm)
  const json=await res.json()
  if(!res.ok)throw Error(json.error||'暂时无法提交，请重试。')
  const d=json.payload
  $('#notice').textContent='';$('#retry').hidden=true
  if(d.closed){clearInterval(timer);main.innerHTML='<h1>本轮已结束</h1><p>谢谢参与。</p>';return}
  const marker=JSON.stringify(d)
  if(last===marker)return
  last=marker;stage=d.step
  if(d.writing){draft();if(d.pending)sessionStorage.removeItem(workKey);showWriting(d);return}
  const sent=d.answer!=null
  main.innerHTML='<h1>'+['01　先试一题','一起看答案','02　换题再试'][stage]+'</h1><h2>'+esc(d.stem)+'</h2>'+d.choices.map((x,i)=>'<button data-i="'+i+'" '+(sent||stage===1?'disabled':'')+' class="'+(d.answer===i?'chosen ':'')+(d.key===i?'right':'')+'"><b>'+('ABCD'[i])+'</b>'+esc(x)+'</button>').join('')+(d.reason?'<aside>参考答案 '+('ABCD'[d.key])+'　'+esc(d.reason)+'</aside>':sent?'<aside>已经收到，等待讲评。</aside>':'<p>点选一个答案提交。</p>')
 }catch(e){$('#notice').textContent=(e.name==='Error'?e.message:'暂时连不上，未提交的内容仍保留在本页。')+' 请重新连接并确认提交状态。';$('#retry').hidden=false}
 finally{active=false}
}
main.onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled&&b.dataset.i!=null)send({choice:+b.dataset.i});if(b?.dataset.h)send({hint:+b.dataset.h})}
$('#retry').onclick=()=>send()
if(!/^[a-f0-9]{32}$/.test(room||''))main.textContent='请扫描本轮课堂二维码。'
else{timer=setInterval(()=>{if(!document.hidden&&!$('form'))send()},6500);send()}

