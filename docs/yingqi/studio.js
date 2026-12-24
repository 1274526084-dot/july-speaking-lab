'use strict'
const $=s=>document.querySelector(s),app=$('#app'),nav=$('#nav'),fmt=n=>Number(n).toLocaleString('zh-CN')
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const tabNames=['全课统计','双班诊断','精准备课','课堂复测','写作复核','成效与复用']
const lesson=n=>+n>0?'第'+n+'课':+n<0?'学情问卷':'独立词单'
const btn=(s,k,v='',cls='')=>'<button class="'+cls+'" data-do="'+k+'" data-v="'+esc(v)+'">'+s+'</button>'
const opts=(a,x)=>a.map(([k,n])=>'<option value="'+esc(k)+'" '+(String(k)===String(x)?'selected':'')+'>'+esc(n)+'</option>').join('')
const select=(id,a,x)=>'<select aria-label="'+id+'" id="'+id+'">'+opts(a,x)+'</select>'
const bar=(s,a,n,end,warm=false)=>'<div class="brow '+(warm?'warm':'')+'"><span>'+esc(s)+'</span><div class="bar"><b style="width:'+(n?100*a/n:0)+'%"></b></div><span>'+esc(end)+'</span></div>'
const pct=(a,n)=>n?(100*a/n).toFixed(1)+'%':'—'
const card=(s,n,t)=>'<div class="card stat">'+s+'<div class="big">'+fmt(n)+'</div><small>'+t+'</small></div>'
const title=(s,t,b='')=>'<div class="title between"><div><span class="kicker">ENGLISH　 /　0'+(tab+1)+'</span><h1>'+s+'</h1><p class="muted">'+t+'</p></div><div class="row">'+b+'</div></div>'
let db,tab=0,one='26-机车125班',two='26-城轨运营68班',l=8,filterL='all',filterC='all',staff='all',plan,review='flags',selected,room,filterWeak=-1,poll,noticeTimer,syncTimer,dirty=false
const backend='https://cloudbase-d3gxxe4l88c3d5907-1431364187.ap-shanghai.app.tcloudbase.com/learningArchiveApi'
function staffToken(){
 try{const k='july-speaking-lab.teacher-session.v1',v=JSON.parse(localStorage.getItem(k)||sessionStorage.getItem(k)||'null');return v?.teacherToken||sessionStorage.getItem('july-speaking-lab.teacher-token')||''}catch{return ''}
}
const download=(v,file)=>{const link=document.createElement('a');link.href=URL.createObjectURL(v);link.download=file;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)}
const quoteCsv=x=>'"'+String(x??'').replace(/^[=+@\-\t\r]/,"'$&").replaceAll('"','""')+'"'
function writeCsv(rows,file){download(new Blob(['\ufeff',rows.map(row=>row.map(quoteCsv).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),file)}
async function call(op,values={},filename=''){
 if(op==='qr'){
   const url=new URL('join.html?r='+values.room,location.href).href
   const qr=await import('./qr.js')
   return {url,image:await qr.make(url)}
 }
 if(op==='export'){
   const maker=await import('./maic.js')
   return download(new Blob([await maker.maic({...plan,c:one})],{type:'application/zip'}),filename)
 }
 if(op==='csv')return writeCsv([['班级','课次','任务','分组','提交','末次均分','最近提交'],...db.bins.map(x=>[x.c,lesson(x.l),x.title,x.n,x.sub,x.mean,x.latest])],filename)
 const token=staffToken()
 if(!token)throw Error('请先在原教师工作台登录，再点击“智联课堂”。')
 const aborter=new AbortController(),timeout=setTimeout(()=>aborter.abort(),55000)
 try{
 const r=await fetch(backend,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...values,action:'englishStudio',op,token,projectId:'lzrtc-public-english-2026'}),signal:aborter.signal})
 const data=await r.json()
 if(!r.ok||!data.ok||data.payload===undefined)throw Error(data.error||'数据暂未返回，请稍后重试。')
 return data.payload
 }catch(e){if(e instanceof TypeError||e.name==='AbortError')throw Error('网络暂时中断，当前填写内容仍在本页，请稍后再试。');throw e}
 finally{clearTimeout(timeout)}
}
function applyData(d){
 db=d
 const list=classes()
 if(!list.length)throw Error('本账号暂时没有已提交的班级，请回原工作台核对分班。')
 if(!available(l).length)l=db.bins[0].l
 if(!available(l).includes(one))one=available(l)[0]
 if(!available(l).includes(two)||one===two)two=available(l).find(x=>x!==one)
 $('.staff').textContent=db.staff.name+' 教师'
}
function intro(){
 return '<section class="launch"><div class="lead"><span class="kicker">主案例　/　第 8 课</span><h2>同一份海报，两个班怎么教？</h2><p>先找首稿证据，选讲评重点，再换题看学生能否独立完成。</p><div class="row">'+btn('备课 · 比较两个班','compare')+btn('授课 · 开启复测','nav',3)+btn('反馈 · 看改稿','nav',4)+btn('成效 · 看配对','nav',5)+'</div></div><div class="links"><strong>原课堂入口</strong><a href="/july-Englishclass/unit3-mini-talks.html">07　Alex 情境口语 ↗</a><a href="/july-Englishclass/lesson-8-passive-homework.html?preview=1">08　语法与海报写作 ↗</a><a href="/july-Englishclass/lesson-10-railway-dialogue.html?mission=1">10　春运志愿者听力 ↗</a></div></section>'
}
function openPanel(){
 return '<div class="card"><h2>本轮教学安排</h2><p>课堂记录与原课程总评分开。选择实课或同事试用前，请核对原稿和班级。纯演练单独标记。</p><div class="row tools">'+select('kind',[['演练','仅演练'],['实课','真实课堂'],['同事试用','同事换班试用']],'演练')+(l===8?select('transfer',[['safety','换题 · 铁路实训中心安全体验日'],['poster','原题 · 校园火车模型展']],'safety'):'')+'</div><label>本轮讲评理由<textarea id="decision" maxlength="400">'+esc(plan.line+'。'+plan.sections[0])+'</textarea></label><label class="confirm"><input type="checkbox" id="checked"> 已抽查本班原稿或答题情况，并确认教学重点</label><p class="muted">开启后可出示本轮二维码，8 小时内有效，建议下课后结束本轮。</p></div>'
}
let report
async function effects(){
 const recent=(await call('rooms',{room})).rooms
 if(tab!==5)return
 if(!recent.some(r=>r.id===room))room=recent[0]?.id
 app.innerHTML=title('课堂成效与同事试用','每轮单独查看，演练和同事试用不计入实课。',btn('刷新','effectRefresh'))+
 (room?'<div class="row tools">'+select('effectChoice',recent.map(r=>[r.id,r.mode+' · '+r.c+' · '+r.created]),room)+'</div><div id="reportBody">正在读取本轮记录…</div>':'<section class="card"><h2>还没有课堂记录</h2><p>先在精准备课中确认两道题，选择演练或实课后开启一轮复测。</p>'+btn('去备课','nav',2,'pri')+'</section>')
 if(!room)return
 const x=await call('effect',{room})
 if(tab!==5||x.report.id!==room)return
 report=x;const r=x.report,e=r.effect
 const fraction=(v,n)=>n?v+' / '+n+' 　'+pct(v,n):'尚无配对'
 $('#reportBody').innerHTML='<div class="hero"><span class="tag">'+esc(r.mode)+'</span><h2>'+esc(r.c)+' · '+lesson(r.l)+'</h2><p>'+esc(r.decision)+'</p></div>'+
 '<div class="grid"><article class="card"><h2>同一浏览器的两次答题</h2><p>两次都提交 '+r.paired+' 组。初测 '+r.results[0].n+' 份，复测 '+r.results[1].n+' 份。</p>'+bar('初测正确',r.before,r.paired,fraction(r.before,r.paired))+bar('复测正确',r.after,r.paired,fraction(r.after,r.paired))+'<p>由错到对 '+r.up+' 组，由对到错 '+(r.before+r.up-r.after)+' 组。</p></article>'+
 '<article class="card"><h2>'+(!r.writing?'本轮未开启写作':r.task==='safety'?'铁路安全日 · 换题写作':'模型展 · 原题写作')+'</h2><p>独立首稿已评 '+e.first+' 份，可配对 '+e.both+' 组，未配对 '+e.held+' 组。待评 '+r.waiting+' 份。</p>'+bar('首稿达标',e.before,e.both,fraction(e.before,e.both))+bar('末稿达标',e.after,e.both,fraction(e.after,e.both))+'<p>提高 '+e.up+' 组，持平 '+e.same+' 组，下降 '+e.down+' 组。</p></article></div>'+
 '<section class="card"><h2>哪些同学还需要帮助？</h2><p>同题正文满分 5 分，以 4 分为本轮达标线。有教师复核的稿件取最新复核分。只配对独立首稿与正文有变化的末稿。提示后改稿仅反映修改表现。</p>'+(e.examples.length?table(['编号','首稿','末稿',''],e.examples.map(v=>[esc(v.code),v.left,v.right,btn('核对分项','view',v.id)])):'<p class="muted">本轮暂无持平或下降的可比作品。</p>')+'<div class="row tools">'+x.works.map(t=>btn(esc(t.index)+' · '+t.n+' 稿 · '+esc(t.tier),'view',t.id)).join('')+'</div>'+btn('导出匿名结果','effectCsv','','pri')+'</section>'+
 '<section class="card"><h2>留存试教观察</h2><p>请同事使用自己的教师账号选择本班或新题，完成后记录实际遇到的问题。每次保存单独留存。</p><label>课堂观察<textarea id="observation" maxlength="500"></textarea></label><label>遇到的问题<textarea id="problem" maxlength="300"></textarea></label><label>下次调整<textarea id="revise" maxlength="300"></textarea></label>'+btn('保存观察记录','observe','','pri')+(db.observations||[]).filter(v=>v.room===room).reverse().map(v=>'<div class="line"><small>'+esc(v.at)+' · '+esc(v.who)+'</small><p>'+esc(v.note)+'</p><p>问题　'+esc(v.issue)+'</p><p>调整　'+esc(v.next)+'</p></div>').join('')+'</section>'
}
function exportEffect(){
 const r=report.report,e=r.effect
 writeCsv([['记录类型','班级','课次','本轮开始','讲评依据','初测人数（浏览器）','复测人数（浏览器）','配对','配对初测正确','配对复测正确','错到对','写作主题','首稿已评','两稿配对','首稿达标','改稿达标','达标线（满分5）','提高','持平','下降','未配对'],[r.mode,r.c,lesson(r.l),r.created,r.decision,r.results[0].n,r.results[1].n,r.paired,r.before,r.after,r.up,!r.writing?'未开启':r.task==='safety'?'安全日':'模型展',e.first,e.both,e.before,e.after,4,e.up,e.same,e.down,e.held],[],['未提高匿名编号','首稿正文','末稿正文'],...e.examples.map(t=>[t.code,t.left,t.right]),[],['观察时间','教师','课堂观察','问题','调整'],...db.observations.filter(v=>v.room===room).map(v=>[v.at,v.who,v.note,v.issue,v.next])],r.mode+'_'+r.c+'_'+room.slice(0,6)+'_匿名结果.csv')
}

const toast=s=>{clearTimeout(noticeTimer);$('#toast').textContent=s;$('#toast').hidden=false;noticeTimer=setTimeout(()=>$('#toast').hidden=true,4800)}
const error=e=>toast(e.message||'暂时无法读取，请重新打开。')
const classes=()=>Object.keys(db.classes).sort((a,b)=>a.localeCompare(b,'zh',{numeric:true}))
const pairs=a=>a.map(c=>[c,c])
const lessons=()=>db.summary.lessons.map(x=>[x.l,lesson(x.l)])
const fmtStaff=c=>db.classes[c].teachers.map(t=>t[0].toUpperCase()+t.slice(1)).join(' / ')||'待分配'
const table=(headers,lines)=>'<div class="scroll"><table><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+lines.map(r=>'<tr>'+r.map(s=>'<td>'+s+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
const tabs=()=>nav.innerHTML=tabNames.map((s,i)=>btn(s,'nav',i,i===tab?'on':'')).join('')
async function refresh(){applyData(await call('home'))}
async function show(i=tab){
 clearInterval(poll);tab=+i;tabs();window.scrollTo(0,0)
 if(!db)await refresh()
 if(tab===0)home()
 if(tab===1)compare()
 if(tab===2){const c=one;const p=await call('plan',{c,l});if(tab===2&&one===c){plan=p;edit()}}
 if(tab===3){await refresh();if(tab===3)await rooms()}
 if(tab===4){await refresh();if(tab===4)writing()}
 if(tab===5)await effects()
}
function home(){
 const s=db.summary
 app.innerHTML=intro()+title('全课教学记录','统计上限 2026 年 12 月 31 日　·　当前最后一笔纳入记录 '+s.latest,btn('同步云端记录','sync')+btn('导出全课明细','csv','','pri'))+
 '<div class="grid four">'+card('有记录班级',s.classes,s.participating.length+' 位教师有对应班级')+card('参与学生分组',s.n,'同班同名归组，待核验标识保留')+card('已纳入记录',s.sub,'含问卷 '+s.modules['问卷'].sub+' 份，复练保留')+card('海报写作提交',s.writing.sub,s.writing.n+' 组 · 可逐稿复核')+'</div>'+
 '<div class="notice" id="syncInfo">'+esc(s.sync||db.sync)+'　已读取 '+fmt(s.raw)+' 条。'+(s.pending!=null?'身份待核的 '+fmt(s.pending)+' 条仅供教学分析。':'仅显示账号负责的班级。')+''+(db.syncing?'正在同步…':'')+'</div>'+
 '<div class="grid"><section class="card"><div class="between"><h2>各课提交分布</h2><small>按提交次数</small></div>'+s.lessons.map(x=>bar(lesson(x.l),x.sub,Math.max(...s.lessons.map(y=>y.sub)),fmt(x.sub))).join('')+'</section>'+
 '<section class="card"><h2>本周备课建议</h2><p class="muted">第8课　·　同一份英文海报，两个班怎么教？</p>'+[...new Set(['26-机车125班','26-城轨运营68班',...classes()])].filter(c=>db.classes[c]?.ids.length).slice(0,2).map(c=>{let t=db.classes[c];return '<div class="line"><strong>'+c+'</strong>'+[1,0].map(i=>bar(t.fields[i].name,t.fields[i].lost,t.fields[i].n,t.fields[i].lost+' / '+t.fields[i].n,i===1)).join('')+'</div>'}).join('')+'<p class="muted">横条表示首稿分项未得满分的组数。请结合原句判断原因。</p><div class="row pad">'+btn('对照两班 →','compare','','pri')+btn('复核 '+s.paired+' 组分差','flags')+'</div></section></div>'+
 '<div class="card"><div class="between"><h2>班级与任务明细</h2><small>分数按各任务末次记录汇总。无分数显示 —</small></div><div id="filters" class="row tools"></div><div id="rows"></div></div>'+
 '<details class="card"><summary>核对统计范围与暂未纳入的记录</summary><p>'+s.first+' 至 '+s.latest+'。按平台课次归类，历史第二课沿用平台映射。独立词单 '+s.unmapped+' 次已计入总量，尚无唯一课次。没有提交的课次不计零分。'+(s.old!=null?'早期英语记录 '+s.old+' 条。':'')+'</p>'+
 Object.entries(s.excluded).map(([k,n])=>'<p>'+k+'　'+n+' 条</p>').join('')+'<p>班级及姓名匹配不等于学籍核验。疑似同名学号冲突的记录单列，未删除原数据。语法与写作分别统计，未变更正式成绩。</p></details>'
 rows()
 if(db.syncing)watchSync()
}
function rows(){
 const cl=classes().filter(c=>staff==='all'||db.classes[c].teachers.includes(staff))
 $('#filters').innerHTML=select('staff',[['all','全部教师'],...db.summary.teachers.map(x=>[x,x[0].toUpperCase()+x.slice(1)])],staff)+select('filterC',[['all','全部班级'],...pairs(cl)],filterC)+select('filterL',[['all','全部课次'],...lessons()],filterL)
 const bins=db.bins.filter(x=>cl.includes(x.c)&&(filterL==='all'||x.l==filterL)&&(filterC==='all'||x.c===filterC)).sort((a,b)=>a.l-b.l||a.c.localeCompare(b.c,'zh',{numeric:true}))
 $('#rows').innerHTML='<p class="muted">'+new Set(bins.map(r=>r.c)).size+' 个班 · '+fmt(bins.reduce((n,x)=>n+x.sub,0))+' 条记录</p>'+table(['课次','班级','教师','任务','分组','次数','末次均分','最近提交',''],bins.map(x=>[lesson(x.l),esc(x.c),esc(fmtStaff(x.c)),esc(x.title),x.n,x.sub,x.mean??'—',x.latest,btn('备课','prep',x.c+'|'+x.l)]))
}
function watchSync(){clearInterval(syncTimer);syncTimer=setInterval(async()=>{try{const r=await call('syncStatus');if(!r.syncing){clearInterval(syncTimer);await refresh();if(tab===0)home();toast(r.sync)}}catch(e){clearInterval(syncTimer);error(e)}},6000)}
const available=n=>classes().filter(c=>db.bins.some(x=>x.c===c&&x.l==n))
function priority(t){
 const high=t.difficulties.filter(x=>x.l==l&&x.n>=3&&x.lost>0).slice(0,3)
 if(!high.length)return ''
 return '<h2>优先讲评</h2><small>首答错误率较高的题目，每题至少 3 组作答</small>'+high.map(x=>'<div class="line"><small>'+esc(x.task)+'</small><p class="wrap">'+esc(x.prompt)+'</p>'+bar('首答有误',x.lost,x.n,x.lost+' / '+x.n+' · '+pct(x.lost,x.n),true)+'</div>').join('')+'<hr>'
}
function compare(){
 const cl=available(l);if(!cl.includes(one))one=cl[0];if(!cl.includes(two)||two===one)two=cl.find(x=>x!==one)
 app.innerHTML=title('同一课，两个班怎么教？','选择课次，查看同一任务在不同班级的表现。',select('lesson',lessons(),l))+
 '<div class="grid">'+[one,two].map((c,i)=>{
 if(!c)return '<section class="card">该课仅有一个班级提交。</section>'
 const t=db.classes[c],bins=db.bins.filter(x=>x.c===c&&x.l==l)
 return '<section class="card">'+select('class'+i,pairs(cl),c)+'　<span class="tag">'+esc(fmtStaff(c))+'</span><hr>'+
 (l===8&&t.ids.length?'<h2>海报首稿 · '+t.ids.length+' 组</h2><p class="muted">各分项未得满分的组数 / 首稿组数</p>'+t.fields.map((f,j)=>'<div class="between">'+btn(esc(f.name),'weak',c+'|'+j,'btnlink')+'<div style="flex:1;min-width:90px" class="bar"><b style="width:'+pct(f.lost,f.n)+'"></b></div><span>'+f.lost+' / '+f.n+'　'+pct(f.lost,f.n)+'</span></div>').join('')+'<div class="notice pad">'+(t.fields[1].lost/t.ids.length>=.25?'先抽查被动句。区分漏写 be、分词错误和句数不足。':'先检查信息是否完整，再请访客找出仍需追问的内容。')+'</div><small>点击分项查看待核原稿。25% 为本次备课建议阈值，可在下一步更换重点。</small><hr>':'')+
 (l===8&&t.ids.length?'<div class="row tools"><label>本班试教时间<input type="datetime-local" min="2026-12-01T00:00" max="2026-12-31T23:59" id="at'+esc(c)+'" value="'+esc(db.schedule[c])+'"></label>'+btn('保存时间','time',c)+'</div>':'')+priority(t)+bins.map(b=>'<div class="line"><strong>'+esc(b.title)+'</strong><p>'+b.n+' 组 · '+b.sub+' 次 · 末次均分 '+(b.mean??'—')+'</p></div>').join('')+'<div class="row pad">'+btn('为本班备课 →','prep',c+'|'+l,'pri')+'</div></section>'
 }).join('')+'</div>'
}
const phases=['教学目标','课前诊断','重点讲解','小组任务','离堂检测','课后巩固']
function edit(){
 const p=plan;dirty=false
 app.innerHTML=title('精准备课','先核对数据与题目，再确认、导出或进入课堂。',select('lesson',lessons(),l)+select('class0',pairs(available(l)),one))+
 '<div class="hero"><div class="between"><h2>'+esc(p.title)+'</h2><span class="tag">'+esc(p.source)+'</span></div><p>'+esc(p.line)+'</p></div>'+
 (p.stale?'<div class="notice attention">学情数据已更新，请核对后重新确认。</div>':'')+
 '<div class="row tools">'+select('topic',l===8?[['passive','被动句运用'],['content','海报信息完整'],['time','时间表达'],['general','按任务主题']]:[['general','按任务主题']],p.topic)+btn('使用教学模板','preset')+btn('DeepSeek 生成本班方案与新题','ai','','pri')+'<small>仅向模型发送课题和汇总，不发送姓名和原文。</small></div>'+
 '<div class="grid">'+phases.map((s,i)=>'<div class="card compact"><h3>0'+(i+1)+'　'+s+'</h3><textarea id="s'+i+'" aria-label="'+s+'" maxlength="500" rows="3">'+esc(p.sections[i])+'</textarea></div>').join('')+'</div><h2 class="pad">初测与复测</h2>'+
 '<div class="grid">'+[0,1].map(i=>{const q=p.questions[i]||{choices:['','','','']};return '<div class="card"><h3>'+(i?'换题复测':'课堂初测')+'</h3><label>英文题干</label><textarea id="q'+i+'" maxlength="450">'+esc(q.stem)+'</textarea>'+q.choices.map((v,j)=>'<label>'+('ABCD'[j])+'</label><input id="v'+i+j+'" value="'+esc(v)+'" maxlength="450">').join('')+'<div class="row pad">正确答案 '+select('key'+i,[['','请选择'],...[...'ABCD'].map((v,j)=>[j,v])],q.key??'')+'</div><label>讲评依据</label><textarea id="why'+i+'" maxlength="450">'+esc(q.reason)+'</textarea></div>'}).join('')+'</div>'+
 openPanel()+'<div class="sticky row">'+btn('确认并保存','save','','pri')+btn('导出 OpenMAIC 课堂包','export')+btn('开一轮复测 →','open')+'<small id="status">学生入口需教师单独开启。</small></div><p class="muted">导出的 .maic.zip 可在原 OpenMAIC 教师端选择「导入课堂」。含已确认的教学内容和测验，未导出学生资料。</p>'
}
function payload(){
 const questions=[0,1].map(i=>({stem:$('#q'+i).value.trim(),choices:[0,1,2,3].map(j=>$('#v'+i+j).value.trim()),key:$('#key'+i).value===''?null:+$('#key'+i).value,reason:$('#why'+i).value.trim()}))
 return {sections:phases.map((s,i)=>$('#s'+i).value.trim()),c:one,l,topic:$('#topic').value,basedOn:plan.line,questions:questions.every(q=>!q.stem&&!q.choices.some(Boolean)&&!q.reason&&q.key===null)?[]:questions}
}


let liveTask
async function rooms(){
 if(!db.rooms.some(x=>x.id===room))room=db.rooms[0]?.id
 app.innerHTML=title('课堂讲评与复测','每轮分为初测、讲评、换题复测。匿名参与，不写入正式成绩。',btn('选择教案','nav',2,'pri'))+
 (room?'<div class="row tools">'+select('room',db.rooms.map(x=>[x.id,x.mode+' · '+x.c+' · '+lesson(x.l)+' · '+x.created]),room)+btn('刷新','reload')+'</div><div id="roomview"></div>':'<div class="card empty">先在「精准备课」确认两道题，然后点击「开一轮复测」。</div>')
 if(!room)return
 db.rooms=(await call('rooms',{room})).rooms
 const publish=async()=>{
  const r=db.rooms.find(x=>x.id===room);if(!r)return
  const qr=r.step<3?await call('qr',{room}):null
  if(tab!==3||r.id!==room)return
  $('#roomview').innerHTML='<section class="card"><div class="between"><div><span class="tag">'+esc(r.mode)+' · '+['正在初测','讲评阶段','换题复测','本轮已结束'][r.step]+'</span><h2>'+esc(r.c)+' · '+lesson(r.l)+'</h2></div><div class="row">'+(r.step<3?btn(['结束初测，展示讲评','开始复测','结束本轮'][r.step],'step',r.step,'pri'):'')+'</div></div>'+
   (qr?'<div class="row"><img class="roomcode" src="'+qr.image+'" alt="本轮课堂二维码"><div style="flex:1;min-width:170px"><a class="btn" href="'+esc(qr.url)+'" target="_blank" rel="noopener">打开学生页 ↗</a><p>请本班学生扫码，在同一浏览器完成两次作答。本轮 8 小时内有效。</p></div></div>':'')+'<small>每5秒刷新。同一浏览器在本轮只计一次初测和一次复测。请勿把匿名浏览器数当作学生名册人数。</small></section>'+
   '<div class="grid">'+r.questions.map((q,i)=>'<section class="card"><div class="kicker">'+(i?'02　复测':'01　初测')+'</div><h3>'+esc(q.stem)+'</h3><div id="stats'+i+'"></div></section>').join('')+'</div><div id="pair"></div>'
  if(r.l===8&&r.step>=2)$('#pair').insertAdjacentHTML('afterend','<section class="card"><h2>'+(r.task==='safety'?'铁路实训中心安全体验日':'火车模型展')+' · 匿名改稿</h2>'+(r.writing?'<div id="queue"></div><div class="row">'+btn('点评本批待评稿','markQueue',r.id,'pri')+btn('查看作品与复核','nav',5)+'</div><p id="markStatus" class="muted">点评会将学生提交的匿名英文练习交给 DeepSeek。学生在同一页面查看反馈和修改。请等改稿完成再结束本轮。</p>':r.step===2?'<p>答完复测即可写作。沿用本轮二维码，每人最多三稿。只提交虚构的练习内容，不填个人信息。</p>'+btn('开启本轮匿名写作','enableWriting',r.id,'pri'):'本轮未安排改稿。')+'</section>')
  if(r.comment)$('#pair').insertAdjacentHTML('beforebegin','<section class="card"><h2>本轮讲评</h2><p>'+esc(r.comment)+'</p></section>')
  if(r.step===1)$('#pair').insertAdjacentHTML('beforebegin','<section class="card" id="explain"><h2>根据初测结果调整讲评</h2><p class="muted">至少3份初测回答后，可根据选项分布生成新的讲评与同考点复测题。确认采用前保留原题。</p>'+btn('生成讲评与复测题','explain',r.id,'pri')+'<div id="proposal"></div></section>')
  update(r)
 }
 function update(r){
  if(!$('#pair'))return
  if($('#queue'))$('#queue').textContent='待评 '+r.waiting+' 份 · 已有点评 '+r.graded+' 组'
  r.questions.forEach((q,i)=>{
    const z=r.results[i],visible=i===0?r.step>=1:r.step===3
    $('#stats'+i).innerHTML='<p class="muted">'+z.n+' 份回答　答对 '+z.correct+' 份　'+pct(z.correct,z.n)+'</p>'+q.choices.map((v,k)=>'<p>'+('ABCD'[k])+'. '+esc(v)+'</p>'+bar(visible&&k===q.key?'参考答案':'选择分布',z.counts[k],z.n,z.counts[k]+' 份',visible&&k!==q.key)).join('')+(visible?'<div class="notice">'+esc(q.reason)+'</div>':'')
  })
  $('#pair').innerHTML='<div class="card"><h2>同一批参与者的变化</h2>'+(r.paired?'<p>两次均作答 '+r.paired+' 组。初测正确 '+r.before+' 组，复测正确 '+r.after+' 组，答错后改对 '+r.up+' 组。</p>':'<p>两次都已作答后显示配对结果。</p>')+'</div>'
 }
 await publish()
 clearInterval(poll);if(tab===3)poll=setInterval(async()=>{try{let d=await call('rooms',{room}),x=d.rooms.find(x=>x.id===room);if(tab!==3||!x)return;if(x.step!==db.rooms.find(y=>y.id===room)?.step||db.ip!==d.ip){Object.assign(db,d);await publish()}else update(x)}catch{toast('暂时未能刷新，保留上次结果。')}},5000)
}
function writing(){
 let cl=classes().filter(c=>db.classes[c].ids.length)
 let all=cl.flatMap(c=>db.classes[c].ids)
 const flags=db.pairs
 let list=review==='flags'?flags:review==='five'?flags.filter(e=>db.notes[e.id]):review==='edited'?all.filter(r=>r.changed):review==='all'?all:all.filter(e=>e.c===review&&(filterWeak===-1||e.weak.includes(filterWeak)))
 const seen=new Set(db.reviews.map(r=>r.id))
 app.innerHTML=title('写作轨迹与教师复核','信息栏 5 分，正文 5 分。教师复核只另存意见，原始分数与综合成绩不变。',btn('匿名试写与评分','trial','','pri'))+
 '<div class="grid four">'+card('写作分组',all.length,'共 '+db.summary.writing.sub+' 份提交')+card('多次提交',all.filter(x=>x.count>1).length,'每组保留全部版本')+card('同文分差',flags.length,'共 '+db.summary.anomalies+' 次评分不同')+card('已留复核意见',flags.filter(x=>seen.has(x.id)).length,'本机试用记录')+'</div>'+
 '<div class="notice attention">同一课堂身份、同一题目及评分版本、五栏和正文完全相同，系统给出的正文分数却不同。此类分差单独标记，不能作为进步证据。</div>'+
 '<div class="card"><div class="row tools">'+select('review',[['flags','全部同文分差'],['five','最初核查的 5 组'],['edited','正文发生变化'],['all','全部作品'],...pairs(cl)],review)+'<span>'+list.length+' 组</span>'+(filterWeak>=0?btn('清除分项筛选 ×','clearWeak'):'')+'</div>'+
 table(['班级','作品','版本数','首稿正文 / 5','末次正文 / 5','标记',''],list.map(e=>[e.c,e.index,e.count,e.first,e.last,[e.alerts.length?'同文分差':'',e.mixed?'跨身份待核':'',seen.has(e.id)?'已有意见':''].filter(Boolean).join(' · ')||'—',btn('逐稿对照','view',e.id)]))+'</div>'
 if(Object.keys(db.trials).length)app.innerHTML+='<section class="card"><h2>匿名试写</h2><div class="row">'+Object.values(db.trials).map(t=>btn(esc(t.index)+' · '+t.drafts.length+' 稿','view',t.id)).join('')+'</div></section>'
}
function diff(a,b){
 const tokens=s=>s.match(/[a-zA-Z]+(?:['’][a-zA-Z]+)*|\s+|[^\sa-zA-Z]/g)||[]
 const x=tokens(a),y=tokens(b)
 if(x.length*y.length>1300000)return [esc(a),esc(b)]
 const table=Array.from({length:x.length+1},()=>new Uint16Array(y.length+1))
 for(let i=x.length-1;i>=0;i--)for(let j=y.length-1;j>=0;j--)table[i][j]=x[i]===y[j]?table[i+1][j+1]+1:Math.max(table[i+1][j],table[i][j+1])
 let left='',right='',i=0,j=0
 while(i<x.length||j<y.length){
  if(i<x.length&&j<y.length&&x[i]===y[j]){left+=esc(x[i++]);right+=esc(y[j++])}
  else if(i<x.length&&(j===y.length||table[i+1][j]>=table[i][j+1]))left+='<del>'+esc(x[i++])+'</del>'
  else right+='<mark>'+esc(y[j++])+'</mark>'
 }
 return [left,right]
}
const names=['内容完整','将来时被动','语言表达','篇章组织']
function drafts(e,i=e.alerts[0]?.[0]??0,j=e.alerts[0]?.[1]??e.drafts.length-1){
 selected=e;const a=e.drafts[i],b=e.drafts[j],text=diff(a.essay,b.essay)
 const options=e.drafts.map((d,k)=>[k,'第 '+(k+1)+' 稿 · '+d.at])
 app.innerHTML=title(esc(e.c)+'　'+esc(e.index),'红色标注原稿中删改的内容，绿色标注新稿中增加的内容。',(tab===5?btn('返回本轮','nav',5):btn('返回列表','back'))+(e.c==='试写区'&&e.id.startsWith('try-')?btn('继续修改','trial',e.id,'pri'):''))+
 (e.mixed?'<div class="notice attention">该组跨不同课堂身份，需核实名册后再判断是否为同一学生。</div>':'')+
 (db.notes[e.id]?'<div class="notice">初步复核　'+esc(db.notes[e.id])+'</div>':'')+
 (e.alerts.length?'<div class="row tools">定位分差 '+e.alerts.map(([x,y])=>btn('第'+(x+1)+'稿 ↔ 第'+(y+1)+'稿','pair',x+','+y)).join('')+'</div>':'')+
 '<div class="grid">'+[a,b].map((d,k)=>'<section class="card">'+select('ver'+k,options,k?j:i)+'<p>'+esc(d.tier||'')+'　信息 '+d.blank+'/5　正文 '+d.points+'/5　合计 '+d.total+'/10</p><div class="essay">'+text[k]+'</div><details><summary>核对五项填答</summary>'+d.feedback.map(f=>'<p>'+esc(f[0])+'　'+esc(f[1])+'　'+(f[2]?'✓':'待核')+'</p>').join('')+'</details><h3 class="pad">AI 原点评</h3><p>'+esc(d.overall)+'</p>'+d.rubric.map(([v,m,s],idx)=>'<div class="line"><b>'+names[idx]+'　'+v+' / '+m+'</b><p class="muted">'+esc(s)+'</p></div>').join('')+d.tips.map(t=>'<p>'+esc(t[0])+' → '+esc(t[1])+'<br><small>'+esc(t[2])+'</small></p>').join('')+'<p>'+esc(d.next)+'</p>'+(d.reason?'<div class="notice">修改理由　'+esc(d.reason)+'</div>':'')+'</section>').join('')+'</div>'+
 '<section class="card"><h2>复核右侧第 '+(j+1)+' 稿</h2><div class="grid four">'+b.rubric.map(([v,m],k)=>'<label>'+names[k]+' / '+m+'<input type="number" id="score'+k+'" min="0" step="0.5" max="'+m+'" value="'+v+'"></label>').join('')+'</div><label>复核依据<textarea id="reason" maxlength="400" placeholder="引用原句，简要说明保留或调整分数的原因。"></textarea></label>'+btn('另存复核意见','reviewSave',b.id,'pri')+db.reviews.filter(r=>r.id===e.id).map(r=>'<div class="line">第 '+(1+e.drafts.findIndex(d=>d.id===r.draft))+' 稿 · '+r.time+'　原 '+r.old+' 分 → 复核 '+r.points+' 分　'+esc(r.reason)+'</div>').join('')+'</section>'
}
function trial(id){
 const t=id&&db.trials[id],d=t?t.drafts.at(-1):null
 app.innerHTML=title('匿名试写 · Campus Open Day','试写数据单独保存，不进入线上成绩库。仅使用模拟英文稿。',btn('返回列表','back'))+
 '<section class="card"><h2>火车模型展 · Train Model Exhibition</h2><p>学生会邀请中外学生下周五 15:00–17:00 到实训中心参加火车模型展，联系 Li Ming 报名。写 4—5 句，至少两句使用 will be + 过去分词。</p><div class="grid three"><label>匿名编号<input id="tryid" value="'+esc(t?.index||'draft-'+Date.now().toString(36))+'" readonly></label>'+['DATE','TIME','PLACE','ORGANIZER','SIGN-UP'].map((n,i)=>'<label>'+n+'<input id="blank'+i+'" maxlength="140" value="'+esc(d?.feedback[i][1])+'"></label>').join('')+'</div><label>海报正文<textarea id="essay" rows="6" maxlength="3000">'+esc(d?.essay)+'</textarea></label><label>修改说明<textarea id="change" placeholder="首次写作可不填。改稿请说明采纳了哪些意见。"></textarea></label><p class="muted">提交后使用已购 DeepSeek 批改匿名英文。请勿录入姓名、学号等个人资料。相同内容复用此前评分。</p>'+btn('提交匿名稿并点评','grade','','pri')+'</section>'
}
function leave(){return !dirty||confirm('当前修改还未保存，确定放弃这些修改吗？')}
document.addEventListener('input',ev=>{if(tab===2&&ev.target.closest('main')&&!['class0','lesson'].includes(ev.target.id)){dirty=true;if($('#status'))$('#status').textContent='已修改，请重新确认。'}})
document.addEventListener('change',async e=>{
 const s=e.target.id,v=e.target.value
 try{
 if(s==='staff'){staff=v;filterC='all';rows()}
 if(s==='filterL'){filterL=v;rows()}
 if(s==='filterC'){filterC=v;rows()}
 if(['lesson','class0','class1'].includes(s)){
 if(!leave()){e.target.value=s==='lesson'?l:s==='class0'?one:two;return}
 dirty=false
 if(s==='lesson'){l=+v;if(!available(l).includes(one))one=available(l)[0]}
 if(s==='class0')one=v
 if(s==='class1'){if(v===one){e.target.value=two;return toast('请选择不同的两个班。')}two=v}
 await show()}
 if(s==='room'){room=v;await show(3)}
 if(s==='effectChoice'){room=v;await show(5)}
 if(s==='review'){review=v;filterWeak=-1;writing()}
 if(s==='ver0'||s==='ver1')drafts(selected,+$('#ver0').value,+$('#ver1').value)
 }catch(e){error(e)}
})
document.addEventListener('click',async ev=>{
 const b=ev.target.closest('button[data-do]');if(!b)return
 const {do:k,v}=b.dataset;b.disabled=true
 try{
 if(k==='nav'){if(!leave())return;dirty=false;await show(+v)}
 if(k==='compare'){l=available(8).length?8:l;one='26-机车125班';two='26-城轨运营68班';await show(1)}
 if(k==='flags'){review='flags';filterWeak=-1;await show(4)}
 if(k==='prep'){const [c,n]=v.split('|');one=c;l=+n;await show(2)}
 if(k==='weak'){const [c,n]=v.split('|');review=c;filterWeak=+n;await show(4)}
 if(k==='clearWeak'){filterWeak=-1;writing()}
 if(k==='csv')await call('csv',{},'公共英语_全课班级明细.csv')
 if(k==='sync'){$('#syncInfo').textContent='正在从腾讯云核对最新记录，请稍候…';try{applyData(await call('sync'));if(tab===0)home()}catch(e){if($('#syncInfo'))$('#syncInfo').textContent='本次没有完成同步，保留此前统计。';throw e}}
 if(k==='preset'||k==='ai'){
  if(!leave())return
  const c=one,n=l
  $('#status').textContent=k==='ai'?'DeepSeek 正在生成本班教学活动与检测题…':'读取模板…'
  try{const p=await call(k==='ai'?'generate':'preset',{c,l:n,topic:$('#topic').value});if(tab===2&&c===one&&n===l){plan=p;edit();dirty=true;toast('请核对并保存方案。')}}finally{if($('#status'))$('#status').textContent='请核对后确认。'}
 }
 if(k==='save'){plan=await call('savePlan',payload());edit();toast('教学方案已保存在教师账号中。')}
 if(k==='export'||k==='open'){
  if(dirty||!plan.approved||plan.stale)return toast('请先确认并保存本版教案。')
  if(k==='export')await call('export',{c:one,l},one+'_第'+l+'课.maic.zip')
  else{room=(await call('open',{c:one,l,task:$('#transfer')?.value,mode:$('#kind').value,decision:$('#decision').value,checked:$('#checked').checked})).id;await show(3)}
 }
 if(k==='reload')await show(3)
 if(k==='effectRefresh'){await refresh();await show(5)}
 if(k==='effectCsv')exportEffect()
 if(k==='observe'){await call('observe',{room,note:$('#observation').value,issue:$('#problem').value,next:$('#revise').value});await refresh();await show(5);toast('已另存教学观察。')}
 if(k==='explain'){
  b.textContent='正在生成…'
  try{
   const d=await call('explain',{room:v})
   if(tab!==3||room!==v||!$('#proposal'))return
   liveTask={...d,room:v}
   const q=d.question
   $('#proposal').innerHTML='<div class="notice pad">'+esc(d.comment)+'</div><h3>'+esc(q.stem)+'</h3>'+q.choices.map((x,i)=>'<p>'+('ABCD'[i])+'. '+esc(x)+'</p>').join('')+'<p>参考答案 '+('ABCD'[q.key])+' · '+esc(q.reason)+'</p>'+btn('已核对，替换本轮复测题','adopt',v,'pri')
  }finally{b.textContent='生成讲评与复测题'}
 }
 if(k==='adopt'&&liveTask?.room===room){await call('adopt',liveTask);await show(3);toast('已替换本轮复测题。')}
 if(k==='enableWriting'){await call('enableWriting',{room:v});await show(3)}
 if(k==='markQueue'){
   const r=(await call('rooms',{room})).rooms.find(x=>x.id===v)
   if(!r?.waiting)return toast('暂无待评稿。')
   if(!confirm('使用 DeepSeek 点评本批 '+r.waiting+' 份匿名练习，会消耗本项目模型额度。'))return
   for(let i=0;i<r.waiting;i++){
     if(!$('#markStatus')||room!==v)break
     $('#markStatus').textContent='正在点评第 '+(i+1)+' / '+r.waiting+' 份…'
     const z=await call('checkNext',{room:v})
     if(!z.remaining)break
   }
   if(tab===3&&room===v)await show(3)
   toast('已完成本批处理，请核对剩余份数。')
 }
 if(k==='time'){db.schedule=await call('time',{c:v,l:8,at:document.getElementById('at'+v).value});toast('试教时间已在线上保存。')}
 if(k==='step'){await call('step',{room,from:+v});await show(3)}
 if(k==='lan'){
  if(v==='on'&&!confirm('仅向同一局域网开放匿名答题页。结束后请关闭入口。'))return
  await call('lan',{ip:v==='on'?$('#ip').value:''});await show(3)}
 if(k==='view'){const d=await call('draft',{id:v});drafts(d);window.scrollTo(0,0)}
 if(k==='pair'){const [x,y]=v.split(',').map(Number);drafts(selected,x,y)}
 if(k==='reviewSave'){
  const x=+$('#ver0').value,y=+$('#ver1').value
  const note=await call('saveReview',{id:selected.id,draft:v,reason:$('#reason').value,values:names.map((_,i)=>$('#score'+i).valueAsNumber)})
  db.reviews.push(note);drafts(selected,x,y);toast('已另存复核意见，未改原始成绩。')
 }
 if(k==='back'){await refresh();writing()}
 if(k==='trial')trial(v)
 if(k==='grade'){
  b.textContent='点评中…'
  try{const d=await call('grade',{trial:$('#tryid').value,essay:$('#essay').value,answers:[0,1,2,3,4].map(i=>$('#blank'+i).value),reason:$('#change').value})
    db.trials[d.trial.id]=d.trial;drafts(d.trial);window.scrollTo(0,0);toast(d.reuse?'答卷相同，已复用原评分。':'匿名试写已评分。')
  }finally{b.textContent='提交匿名稿并点评'}
 }
 }catch(e){error(e)}finally{b.disabled=false}
})
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}})
show().catch(e=>app.innerHTML='<section class="card"><h2>教师专用</h2><p>'+esc(e.message)+'</p><div class="row"><a class="btn" href="../workbench/">前往原教师工作台登录</a><a class="btn" href="review.html">免登录评审体验</a><a class="btn" href="index.html">重试</a></div></section>')