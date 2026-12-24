import {generate} from './provider.mjs'
import assert from 'node:assert/strict'
const test=async (src='https://images.freepik.com/test.png',status='COMPLETED')=>{
 let requests=0
 const result=await generate('Sample graphic','test',async(url,options)=>{
 requests++
 if(requests===1){assert.equal(options.method,'POST');assert.equal(JSON.parse(options.body).enable_safety_checker,true);return Response.json({data:{task_id:'test-012345'}})}
 if(requests===2)return Response.json({data:{status:'IN_PROGRESS'}})
 if(requests===3)return Response.json({data:{status,generated:[src]}})
 assert.equal(options.headers,undefined)
 return new Response('test',{headers:{'content-type':'image/png'}})
 },async()=>{})
 assert.equal(await result.text(),'test')
}
await test()
await assert.rejects(test('https://example.org/file.png'),/unknown output/)
await assert.rejects(test(undefined,'FAILED'),/generation failed/)
await assert.rejects(generate('test',''),/unconfigured/)
console.log('4 adapter tests passed')
