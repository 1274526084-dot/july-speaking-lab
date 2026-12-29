'use strict'
// Same-origin Tesseract worker. Switch only its two public dictionary requests.
// No slide data or page credentials are sent to the alternate host.
const files74 = {"eng.traineddata.gz":"45b4cb346724ac1774f1c36f42f182b887bcdb28ebe63e6fff90ac41f3fcff91","chi_sim.traineddata.gz":"b8a23f10c7de500891eb458a8adc9cc58ab7f242f08b7d149f5e9aea4ad5db7c"}
const local74 = new URL('.', self.location.href)
const cloud74 = 'https://cloudbase-d3gxxe4l88c3d5907-1431364187.tcloudbaseapp.com'
const site74 = 'https://1274526084-dot.github.io'
const ordinary74 = self.fetch.bind(self)
self.fetch = (input, init) => {
 const url = new URL(typeof input === 'string' ? input : input.url, local74)
 const file = url.pathname.split('/').pop()
 if (url.href !== local74.href + file || !Object.hasOwn(files74,file)) return ordinary74(input,init)
 const hosts = [cloud74, local74.origin === cloud74 ? site74 : local74.origin]
 return new Promise((resolve,reject) => {
  const tasks = [new AbortController(),new AbortController()]
  let started = false, done = false, failures = 0
  const other = setTimeout(()=>start(1),4200)
  const expiry = setTimeout(()=>finish(-1),54000)
  function finish(i,data){
   if(done)return
   done=true
   clearTimeout(other); clearTimeout(expiry)
   tasks.forEach((a,j)=>{if(i!==j)a.abort()})
   if(i<0)reject(Error('Language pack unavailable'))
   else resolve(new Response(data,{status:200}))
  }
  async function start(i){
   if(done || (i===1 && started))return
   if(i===1)started=true
   try{
    const r=await ordinary74(hosts[i]+url.pathname,{credentials:'omit',referrerPolicy:'no-referrer',signal:tasks[i].signal})
    if(!r.ok)throw Error('status')
    const data=await r.arrayBuffer()
    const sum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),n=>n.toString(16).padStart(2,'0')).join('')
    if(sum!==files74[file])throw Error('checksum')
    finish(i,data)
   }catch{
    if(done)return
    if(++failures===2)finish(-1)
    else start(1)
   }
  }
  start(0)
 })
}
importScripts('./worker.min.js')
