(()=>{
 const add=()=>{
 const workbench=location.pathname.includes('/workbench/')
 const host=document.querySelector(workbench?'#root main header':'.at-top-actions')
 if(!host||host.querySelector('[data-yq]'))return
 const a=document.createElement('a');a.dataset.yq='ready';a.textContent='智联课堂 · 英启未来';a.href='/july-speaking-lab/yingqi/index.html'
 a.style.cssText='display:inline-flex;align-items:center;padding:9px 13px;background:#135f51;color:white;border-radius:10px;text-decoration:none;font-weight:700;white-space:normal'
 host.style.flexWrap='wrap'
 if(workbench){
 const logout=host.querySelector(':scope > button')
 if(!logout)return
 host.insertBefore(a,logout)
 }else host.prepend(a)
 }
 add();new MutationObserver(add).observe(document.getElementById('root'),{childList:true,subtree:true})
})()
