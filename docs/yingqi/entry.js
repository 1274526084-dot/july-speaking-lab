(()=>{
'use strict'
const workbench=location.pathname.replace(/\/+$/,'').endsWith('/workbench'),site='/july-speaking-lab/'
const src=document.currentScript?.src||location.href
// Store only allowed destinations in this tab. No names, tokens or arbitrary return URLs.
function destination(restore){
 if(!workbench)return
 try{
  const key='yq.workbench.return.v1',q=new URLSearchParams(location.search)
  const target=new URLSearchParams()
  if(['studio','map','legacy','profile','proof','center','compare','impact','prep','analysis','teach','review'].includes(q.get('view')))target.set('view',q.get('view'))
  if(q.get('mode')==='course')target.set('mode','course')
  if(/^[1-9]\d?$/.test(q.get('unit'))&&/^[1-3]$/.test(q.get('lesson'))){target.set('unit',q.get('unit'));target.set('lesson',q.get('lesson'))}
  if(!restore){
   if(target.size)sessionStorage.setItem(key,JSON.stringify({q:target.toString(),at:Date.now()}))
   return
  }
  const saved=JSON.parse(sessionStorage.getItem(key)||'null')
  sessionStorage.removeItem(key)
  if(!target.size&&saved&&Date.now()-saved.at<900000&&Date.now()>=saved.at&&/^(?:(?:view=(?:studio|map|legacy|profile|proof|center|compare|impact|prep|analysis|teach|review)|mode=course|unit=[1-9]\d?|lesson=[1-3])(?:&|$)){1,4}$/.test(saved.q)){
   const url=new URL(location.href)
   new URLSearchParams(saved.q).forEach((v,k)=>url.searchParams.set(k,v))
   history.replaceState(history.state,'',url)
  }
 }catch{}
}
destination(false)

function install(){
 const slot=document.querySelector(workbench?'#root main header':'.at-top-actions')
 if(!slot||slot.querySelector('[data-yq]'))return
 const a=document.createElement('a')
 a.dataset.yq='ready';a.href=site+'workbench/'
 a.textContent='智联课堂 · 英启未来'
 a.style.cssText='display:inline-flex;align-items:center;padding:9px 13px;background:#135f51;color:white;border-radius:10px;text-decoration:none;font-weight:700;white-space:normal'
 slot.style.flexWrap='wrap'
 if(!workbench){slot.prepend(a);return}
 const signout=slot.querySelector(':scope>button')
 if(!signout)return
 destination(true)
 slot.insertBefore(a,signout)
 if(document.getElementById('desk-host'))return
 const css=document.createElement('style')
 css.textContent='body.desk-ready{margin:0;background:#f4f7f6}body.desk-ready:not(.desk-course) #root{display:none!important}#desk-host:not([hidden]){display:block}body.desk-ready.desk-course #root main header:has([data-yq]){display:none}body.desk-ready.desk-course #root main{padding-top:1px;background:#f4f7f6}'
 css.textContent+='body.desk-ready.desk-course #root main>div:has(>.course-board){display:flex;flex-direction:column}body.desk-ready.desk-course #root main>div>.course-board{order:-1;width:100%;margin-top:15px}body.desk-ready.desk-course #root main>div>.course-board .course-top{flex-wrap:wrap}'
 document.head.append(css)
 const host=document.createElement('div')
 host.id='desk-host';host.hidden=true
 document.body.insertBefore(host,document.getElementById('root'))
 const init=document.createElement('script')
 init.src=new URL('desk-v3.js?v=127.1',src).href
 init.onerror=()=>{window.dispatchEvent(new Event("desk-failed93"));a.textContent='重试加载智联课堂';a.onclick=e=>{e.preventDefault();location.reload()};const b=document.createElement('a');b.textContent='备用入口';b.href=document.querySelector('#backup73').href;b.target='_blank';b.rel='noopener noreferrer';a.after(b)}
 window.addEventListener('desk-loaded',()=>{
  host.hidden=false
  a.onclick=e=>{e.preventDefault();window.dispatchEvent(new Event('desk-return'))}
 },{once:true})
 document.head.append(init)
}
install()
new MutationObserver(install).observe(document.getElementById('root'),{childList:true,subtree:true})
})()
