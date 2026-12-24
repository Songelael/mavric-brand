// Server-side only. Call after authenticating a customer and reserving their credit.
const base='https://api.magnific.com/v1/ai/text-to-image/flux-2-turbo'
export async function generate(prompt,key,send=fetch,wait=ms=>new Promise(r=>setTimeout(r,ms))){
 if(!key)throw Error('unconfigured')
 if(typeof prompt!=='string'||prompt.trim().length<3||prompt.length>1500)throw Error('invalid brief')
 async function request(path,body){
  let r=await send(base+path,{method:body?'POST':'GET',redirect:'error',signal:AbortSignal.timeout(20000),headers:{'x-magnific-api-key':key,'Content-Type':'application/json'},body:body&&JSON.stringify(body)})
  if(!r.ok)throw Error('provider '+r.status)
  return (await r.json()).data
 }
 const task=await request('',{prompt:prompt.trim(),enable_safety_checker:true})
 if(!/^[a-z0-9-]{8,80}$/i.test(task?.task_id||''))throw Error('bad task')
 for(let n=0;n<45;n++){
  await wait(2500)
  const result=await request('/'+task.task_id)
  if(['FAILED','ERROR','CANCELLED'].includes(result.status))throw Error('generation failed')
  const src=result.generated?.[0]
  if(!src)continue
  let u=new URL(src)
  if(u.protocol!=='https:'||u.username||u.password||u.port||!/(^|\.)(freepik\.com|magnific\.com|freepik\.es)$/i.test(u.hostname))throw Error('unknown output host')
  let img=await send(u,{redirect:'error',signal:AbortSignal.timeout(20000)})
  if(!img.ok||!/^image\/(png|jpeg|webp)$/i.test(img.headers.get('content-type')))throw Error('invalid image')
  return img
 }
 throw Error('timeout')
}
