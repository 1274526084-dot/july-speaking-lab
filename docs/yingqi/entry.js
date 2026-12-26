(()=>{
'use strict'
const workbench=location.pathname.replace(/\/+$/,'').endsWith('/workbench'),site='/july-speaking-lab/'
const src=document.currentScript?.src||location.href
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
 init.src=new URL('desk-v3.js?v=23.1',src).href
 init.onerror=()=>{a.textContent='重试加载智联课堂'}
 window.addEventListener('desk-loaded',()=>{
  host.hidden=false
  a.onclick=e=>{e.preventDefault();window.dispatchEvent(new Event('desk-return'))}
 },{once:true})
 document.head.append(init)
}
install()
new MutationObserver(install).observe(document.getElementById('root'),{childList:true,subtree:true})
})()
