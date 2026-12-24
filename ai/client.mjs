// Mount inside Studio once an authenticated generation endpoint is configured.
export function mount(root,endpoint,lang=0){
 const t=(...s)=>s[lang]
 const path=new URL(endpoint)
 if(path.protocol!=='https:')throw Error('HTTPS required')
 root.innerHTML='<h1>AI Studio</h1><form><label>'+t('Eleza picha unayotaka','Describe your image','Décrivez votre image')+'<textarea rows="6" required maxlength="1500" minlength="3"></textarea></label><p class="sub">'+t('Maelezo yatatumwa kwa Magnific. Epuka kuweka taarifa za siri.','Your prompt goes to Magnific. Avoid private details.','Votre demande sera envoyée à Magnific. Évitez les informations privées.')+'</p><label>'+t('Msimbo wa matumizi moja','Single-use code','Code à usage unique')+'<input type="password" required autocomplete="off" minlength="24"></label><button class="pill">'+t('Tengeneza picha','Generate image','Générer')+'</button></form><p class="sub" role="status"></p><div></div>'
 const q=s=>root.querySelector(s),button=q('button'),status=q('[role=status]'),result=q('div')
 q('form').onsubmit=async e=>{
  e.preventDefault()
  const prompt=q('textarea').value.trim()
  if(prompt.length<3||button.disabled)return
  button.disabled=true
  status.textContent=t('Picha inaandaliwa…','Creating image…','Création en cours…')
  let src
  try{
   const r=await fetch(path,{method:'POST',credentials:'omit',redirect:'error',headers:{Authorization:'Bearer '+q('input').value,'Content-Type':'application/json'},body:JSON.stringify({prompt}),signal:AbortSignal.timeout(160000)})
   if(!r.ok||!/^image\/(png|jpeg|webp)$/i.test(r.headers.get('content-type')))throw Error()
   src=URL.createObjectURL(await r.blob())
   let img=new Image();img.src=src;await img.decode()
   const canvas=document.createElement('canvas');canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;canvas.style.cssText='display:block;width:100%;max-width:700px;margin:15px 0;border-radius:14px'
   canvas.getContext('2d').drawImage(img,0,0)
   const save=document.createElement('button');save.className='pill';save.textContent=t('Pakua PNG','Download PNG','Télécharger PNG')
   save.onclick=()=>canvas.toBlob(blob=>{const link=document.createElement('a');link.download='MAVRIC.png';link.href=URL.createObjectURL(blob);link.click();setTimeout(()=>URL.revokeObjectURL(link.href),60000)})
   result.replaceChildren(canvas,save)
   status.textContent=t('Picha iko tayari','Image ready','Image prête')
  }catch{status.textContent=t('Picha mpya haikupatikana. Hakiki hali ya ombi kabla ya kujaribu tena.','No new image. Check your request before retrying.','Aucune nouvelle image. Vérifiez la demande avant de réessayer.')}
  finally{if(src)URL.revokeObjectURL(src);button.disabled=false}
 }
}
