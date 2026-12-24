'use strict'
const $=s=>document.querySelector(s),app=document.body.classList.contains('app')
const read=(key,d)=>{try{return JSON.parse(localStorage.getItem('mavric1-'+key))??d}catch{return d}}
function save(key,v){try{localStorage.setItem('mavric1-'+key,JSON.stringify(v))}catch{}}
let lang=read('lang',0),basket=read('estimate',{}),query='',draft={title:'KILELE',offer:'20% OFF',note:'Morogoro • Tanzania',color:'#D70B19',layout:0},photo,installEvent
const t=(...xs)=>xs[lang],w=i=>words[i][lang],money=n=>'TZS '+n.toLocaleString(['en-US','en-US','fr-FR'][lang]),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const paths=['M3 10 12 3l9 7v11h-6v-7H9v7H3Z','M3 7l9-4 9 4v11l-9 4-9-4ZM3 7l9 4 9-4M12 11v11','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','M4 16 17 3l4 4-13 13-5 1ZM14 6l4 4','M5 3h14v18l-3-2-4 2-4-2-3 2ZM9 8h6M9 13h4','M4 12h16m-7-7 7 7-7 7','M7 17 17 7M7 7h10v10']
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'
const brand='<a href="#home" class="brand" aria-label="MAVRIC BRAND"><svg viewBox="0 0 80 50"><path fill="#e20817" d="M0 48 17 3h17l8 21L60 3h20L65 45H47l6-17-17 21-10-24-4 13Z"/><path fill="#a30610" d="m17 3 19 46 6-25-8-21Z"/></svg><span>MAVRIC<small>BRAND</small></span></a>'
const pic=k=>'<span class="gridPic" style="--x:'+[1.1,33.7,66.3,98.9][k%4]+'%;--y:'+[1.1,33.7,66.3,98.9][Math.floor(k/4)]+'%"></span>'
const art=[3,0,2,4,1,5,0,11,4,2,5,15,6,7,8,15,9,10,2,3,12,13,13,14,14,7]
const groups=art.map((img,i)=>({img,id:i,start:i<18?i*9:162+(i-18)*8,len:i<18?9:8,title:i<18?25+3*Math.floor(i/2)+i%2:52+(i-18)*4}))
const sets={products:[6,7,8,9,10,11,12,13,14,15,16,17],design:[0,1,2,3,4,5,18,19],courses:[20,21],digital:[22,23,24],special:[25]}
const labels=()=>({home:w(17),products:w(2),services:w(3),design:t('Ubunifu','Design','Graphisme'),courses:t('Mafunzo','Training','Formations'),digital:t('Tovuti na app','Web & apps','Web et applis'),special:w(79),all:t('Zote','All','Tout'),studio:'Studio',estimate:t('Makadirio','Estimate','Estimation')})
const ids=()=>Object.keys(basket).map(Number),total=()=>ids().reduce((sum,i)=>sum+items[i].p*basket[i],0)
const mode=()=>location.hash.slice(1).split('/')[0]||'home'
const nav=(ks,icons=false)=>ks.map(k=>'<a href="#'+k+'" '+(mode()===k?'aria-current="page"':'')+'>'+(icons?icon(['home','products','services','studio','estimate'].indexOf(k)):'')+labels()[k]+(k==='estimate'&&ids().length?' ('+ids().length+')':'')+'</a>').join('')
const language=()=>'<select aria-label="Language / Lugha / Langue" class="lang">'+['Kiswahili','English','Français'].map((l,i)=>'<option value="'+i+'" '+(lang===i?'selected':'')+'>'+l+'</option>').join('')+'</select>'
const setName=i=>Object.keys(sets).find(k=>sets[k].includes(i))
const fast=[1,9,10,12,15,16,18,20,22,23,28,30,54,55,58,63,64,65,66,86,87,90,99,100,101,108,126,135,136,137,139,144,158,161,162,163,224,225]
function eta(i){
 if(fast.includes(i))return t('Saa 12–24','12–24 hours','12–24 h')
 if(i>=178&&i<=193)return t('Tarehe kwa makubaliano','Date by arrangement','Date à convenir')
 if(i>=210&&i<=212)return t('Mwanzo kwa makubaliano','Start by arrangement','Début à convenir')
 let n=i>=205&&i<210?'30–60':i>=195&&i<205?'7–21':i>=194&&i<=217?'3–7':(i>=36&&i<43||i>=118&&i<126||i>=170&&i<=172)?'5–10':(i>=96&&i<=98||i>=153&&i<158||i>=67&&i<=71||[4,5,6,7,53,73,88,89,129,133,168].includes(i))?'3–7':'2–3'
 return t('Siku '+n,n+' days',n+' jours')
}
const timing=()=>t('Bei na muda ni makadirio baada ya kuidhinisha kazi. Tutathibitisha kulingana na idadi na maelezo yako. Usafirishaji hutegemea eneo.','Prices and preparation times are estimates from approval. We confirm based on quantity and details. Shipping depends on location.','Prix et délais indicatifs après validation, à confirmer selon la quantité et les détails. Livraison selon la destination.')
const note=()=>timing()
const searchText=()=>t('Tafuta bidhaa au huduma','Search products and services','Chercher un produit ou service')
const extra={11:0,56:0,16:1,60:1,61:1,13:2,14:2,67:2,68:2,59:3,80:3,90:4,91:4,93:4,94:4,88:5,89:5,50:6,96:6,47:7,48:7,97:7,24:8,84:8,30:9,79:9,132:10,131:11,133:12,148:13,149:14,150:15,151:16,152:17,157:18,159:19,160:19,118:20,119:20,120:20,112:21,167:22,168:22,169:22,190:22,128:23,130:24,143:24}
const blanks={9:8,15:15,25:10,34:0,45:13,46:12,54:8,55:9,58:15,62:7,69:7,92:13,98:12,108:11,109:10,110:10,113:11,126:0,127:1,128:2,129:14,130:3,134:6,144:4,145:4,146:5,147:5}
function sample(i){
 if(i in extra){let j=extra[i];return '<span class="gridPic more" style="--x:'+(1+j%5*24.5)+'%;--y:'+(1+Math.floor(j/5)*24.5)+'%"></span>'}
 if(i in blanks&&![54,9,126,144,109,45,92].includes(i)){let k=blanks[i];return '<span class="gridPic" style="background-image:url('+mock.src+');--x:'+(1+k%4*32.66)+'%;--y:'+(1+Math.floor(k/4)*32.66)+'%"></span>'}
 return pic(({34:8,108:6,186:13,187:13,188:14,189:14,203:14,204:14})[i]??groups.find(g=>i>=g.start&&i<g.start+g.len).img)
}
const chips=()=>'<nav class="tabs">'+['all','express',...Object.keys(sets)].map(k=>'<a class="chip '+(mode()===k?'on':'')+'" href="#'+k+'">'+(k==='express'?t('Saa 24','24 hours','24 h'):labels()[k])+'</a>').join('')+'</nav>'
const search=()=>'<input class="search" type="search" id="search" placeholder="'+searchText()+'" aria-label="'+searchText()+'" value="'+esc(query)+'">'+chips()+'<div id="count" class="muted" role="status"></div><div id="results" class="grid"></div>'
function card(i){
 let it=items[i]
 return '<button class="tile" data-pick="'+i+'">'+sample(i)+'<strong>'+it.n[lang]+'</strong><span class="rate">'+w(13)+' '+money(it.p)+'</span><span class="time">'+eta(i)+'</span><span class="go">'+t('Angalia','View','Voir')+' '+icon(5)+'</span></button>'
}
function home(){
 return '<div class="wrap"><section class="splash"><div class="redArt"></div><div class="welcome"><h1>'+t('Karibu<br>MAVRIC!','Welcome to<br>MAVRIC!','Bienvenue chez<br>MAVRIC !')+'</h1><p>'+w(1)+'</p><a class="light" href="#all">'+t('Chagua huduma','Explore services','Voir les services')+icon(5)+'</a></div></section>'+search()+'<div id="picks"><div class="title"><h2>'+t('Chaguo maarufu','Popular picks','Nos sélections')+'</h2><a href="#all">'+t('Zote','View all','Tout voir')+' ↗</a></div><div class="grid">'+[126,54,144,90,109,0,18,130,178,194,206,36].map(card).join('')+'</div><p class="sub">'+note()+'</p></div></div>'
}
function catalogue(){
 let k=mode()
 return '<div class="wrap block"><h1>'+(k==='express'?t('Omba ndani ya saa 24','Request within 24 hours','Demande sous 24 h'):labels()[k])+'</h1><p class="sub">'+note()+'</p>'+search()+'</div>'
}
const simple=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[- ]/g,'')
function results(){
 let k=mode(),q=query.trim(),a=[]
 if($('#picks'))$('#picks').hidden=!!q
 if(!$('#picks')||q)items.forEach(({n},i)=>{
 let g=groups.find(g=>i>=g.start&&i<g.start+g.len),cat=setName(g.id)
 if(k==='express'&&!fast.includes(i)||k==='services'&&cat==='products'||sets[k]&&cat!==k)return
 let names=[...n,i===126?'tishe fulana':'',i===54?'business card':''].join(' ')
 if(!q||q.split(/\s+/).every(s=>simple(names).includes(simple(s))))a.push(i)
 })
 $('#count').textContent=$('#picks')&&!q?'':a.length+' · '+t('Chagua ili kuona mfano na kuandika ombi','Select to preview and describe your request','Choisissez un exemple et précisez votre demande')
 $('#results').innerHTML=a.map(card).join('')
 if(q&&!a.length)$('#results').innerHTML='<button class="chip" data-pick="-1">'+t('Eleza hitaji lingine','Describe another need','Autre demande')+'</button>'
}
function tray(){
 $('.tray')?.remove()
 document.querySelectorAll('nav a[href="#estimate"]').forEach(el=>el.innerHTML=(el.closest('.dock')?icon(4):'')+labels().estimate+(ids().length?' ('+ids().length+')':''))
 if(ids().length&&mode()!=='estimate')$('main').insertAdjacentHTML('beforeend','<a href="#estimate" class="tray pill">'+icon(4)+money(total())+' →</a>')
}
const review=()=>t('Hakiki ombi','Review request','Vérifier la demande')
function share(msg,back){
 const d=$('dialog')
 d.innerHTML='<div class="title"><h2>'+review()+'</h2><button id="close" aria-label="Close">×</button></div><pre>'+esc(msg)+'</pre><p class="sub">'+t('Ombi bado halijatumwa. Fungua WhatsApp, ambatisha picha yako ukipenda, kisha tuma kwa MAVRIC 0682 185 005.','Nothing sent yet. Open WhatsApp, attach your image if needed and send to MAVRIC 0682 185 005.','Rien envoyé pour le moment. Ouvrez WhatsApp, joignez votre image si nécessaire et envoyez à MAVRIC 0682 185 005.')+'</p><div class="actions"><a target="_blank" rel="noopener noreferrer" class="pill" href="https://wa.me/255682185005?text='+encodeURIComponent(msg)+'">WhatsApp ↗</a><a class="chip" href="mailto:?subject=MAVRIC%20Brand&body='+encodeURIComponent(msg)+'">Email ↗</a><button id="back" class="chip">← '+t('Hariri','Edit','Modifier')+'</button></div>'
 $('#close').onclick=()=>d.close()
 $('#back').onclick=back
 if(!d.open)d.showModal()
 d.scrollTop=0
}
const intro=()=>t('Habari MAVRIC, naomba bei na muda wa kazi hii.','Hello MAVRIC, please confirm price and timing.','Bonjour MAVRIC, merci de confirmer le prix et le délai.')
function pick(i,state={}){
 const it=items[i],d=$('dialog'),k=blanks[i],name=it?it.n[lang]:w(79),label=t('Jina kwenye bidhaa','Name on product','Nom sur le produit')
 d.innerHTML='<form><div class="title"><h2>'+name+'</h2><button type="button" id="close" aria-label="Close">×</button></div><div class="columns"><div>'+(k!=null?'<canvas id="preview" width="800" height="800"></canvas><label>'+label+'<input type="text" id="mark" maxlength="32" placeholder="MAVRIC"></label><label>'+t('Weka nembo','Add logo','Ajouter un logo')+'<input type="file" id="file" accept="image/png,image/jpeg,image/webp"></label><button type="button" class="chip" id="png">'+t('Pakua mfano','Save preview','Enregistrer')+' ↓</button>':it?sample(i):'')+'<p class="sub">'+(it?t('Mfano tu. Muonekano wa mwisho utathibitishwa.','Illustration only. Final design subject to approval.','Exemple indicatif. Visuel final à valider.'):'')+'</p></div><div>'+(it?'<b class="time">'+eta(i)+'</b><label>'+t('Idadi ya bidhaa au seti','Units or sets','Unités ou lots')+'<input type="number" id="qty" required min="1" max="10000" value="'+(state.qty||basket[i]||1)+'"></label><strong id="subtotal"></strong>':'')+'<label>'+t('Unahitaji nini?','What do you need?','Que souhaitez-vous ?')+'<textarea rows="3" maxlength="650" id="brief" '+(it?'':'required')+' placeholder="'+t('Eleza ukubwa, rangi au huduma unayotaka','Describe sizes, colours or services','Précisez les tailles, couleurs ou services')+'"></textarea></label><label>'+t('Mahali na muda unaopendelea','Location and preferred date','Lieu et date souhaités')+'<input id="place" type="text" maxlength="120"></label>'+(fast.includes(i)?'<label><input type="checkbox" id="rush"> '+t('Naomba ndani ya saa 24','Request within 24 h','Demander sous 24 h')+'</label>':'')+'<p class="sub">'+timing()+'</p></div></div><div class="actions"><button class="pill">'+review()+' →</button>'+(it?'<button type="button" class="chip" id="save">+ '+labels().estimate+'</button>':'')+'</div></form>'
 $('#close').onclick=()=>d.close()
 const qty=$('#qty'),brief=$('#brief'),place=$('#place'),rush=$('#rush')
 brief.value=state.brief??(it?'':query);place.value=state.place||''
 if(rush)rush.checked=state.rush??(mode()==='express')
 if(it){
 qty.oninput=()=>$('#subtotal').textContent=qty.validity.valid?qty.value+' × '+money(it.p)+' = '+money(it.p*qty.value):'—';qty.oninput()
 $('#save').onclick=()=>{if(!qty.reportValidity())return;basket[i]=Number(qty.value);save('estimate',basket);d.close();if(mode()==='estimate')render();else tray()}
 }
 if(k!=null){
 const cv=$('#preview'),ctx=cv.getContext('2d'),mark=$('#mark')
 mark.value=state.mark||''
 function draw(){
 if(!mock.naturalWidth)return
 let u=mock.width/4,v=mock.height/4
 ctx.drawImage(mock,k%4*u+3,Math.floor(k/4)*v+3,u-6,v-6,0,0,800,800)
 let [x,y,width,h]=({3:[400,285,200,115],4:[348,400,270,225],5:[400,406,148,228],6:[400,532,370,218],10:[400,400,270,440],13:[400,511,186,196],15:[400,523,184,144]})[k]||[400,[0,1,2,14].includes(k)?353:400,[0,1,2,14].includes(k)?297:350,168]
 let logo=state.logo,txt=mark.value.trim()||(logo?'':'MAVRIC')
 if(logo){let r=Math.min(width/logo.width,(h-(txt?54:0))/logo.height);ctx.drawImage(logo,x-logo.width*r/2,y-logo.height*r/2-(txt?27:0),logo.width*r,logo.height*r)}
 ctx.fillStyle='#b50819';ctx.font='700 '+(logo?40:62)+'px Inter,Arial';ctx.textAlign='center';ctx.fillText(txt,x,y+(logo?h/2:20),width)
 }
 mark.oninput=draw;mock.decode().then(draw);document.fonts.ready.then(draw)
 $('#file').onchange=e=>{let file=e.target.files[0];if(!file)return;let img=new Image();img.src=URL.createObjectURL(file);img.onload=()=>{URL.revokeObjectURL(img.src);state.logo=img;draw()};img.onerror=()=>alert(t('Jaribu picha nyingine','Try another image','Essayez une autre image'))}
 $('#png').onclick=()=>{let a=document.createElement('a');a.download='MAVRIC-'+i+'.png';a.href=cv.toDataURL();a.click()}
 }
 $('dialog form').onsubmit=e=>{
 e.preventDefault()
 Object.assign(state,{qty:qty?.value,mark:$('#mark')?.value,brief:brief.value,place:place.value,rush:rush?.checked})
 share([intro(),name,it&&qty.value+' × '+money(it.p)+' = '+money(it.p*qty.value),state.mark&&label+' • '+state.mark,brief.value,place.value,state.rush?'24 h':it&&eta(i)].filter(Boolean).join('\n'),()=>pick(i,state))
 }
 if(!d.open)d.showModal()
 d.scrollTop=0
}
function estimate(){
 return '<section class="wrap block"><div class="basket"><h1>'+labels().estimate+'</h1><p class="sub">'+note()+'</p>'+ids().map(i=>'<div class="line"><div><b>'+items[i].n[lang]+'</b><p>'+basket[i]+' × '+money(items[i].p)+' · '+eta(i)+'</p></div><b>'+money(items[i].p*basket[i])+'</b><button class="chip" data-pick="'+i+'">'+t('Badili','Edit','Modifier')+'</button><button data-remove="'+i+'" aria-label="'+t('Ondoa','Remove','Retirer')+'">×</button></div>').join('')+'<div class="sum"><b>'+t('Jumla','Total','Total')+'</b><b>'+money(total())+'</b></div><div class="actions"><a class="light" href="#all">+ '+w(2)+'</a>'+(ids().length?'<textarea id="details" maxlength="600" placeholder="'+t('Maelezo ya ombi','Request details','Votre demande')+'"></textarea><button id="print"  class="pill">'+t('Chapisha / PDF','Print / PDF','Imprimer / PDF')+'</button>':'')+'</div><p class="sub">'+t('Huhifadhiwa kwenye kifaa hiki pekee.','Saved only on this device.','Enregistré uniquement sur cet appareil.')+'</p></div></section>'
}
function studio(){
 let lab=(k,label,max)=>'<label for="'+k+'">'+label+'</label><input id="'+k+'" maxlength="'+max+'" type="text" value="'+esc(draft[k])+'">'
 return '<div class="wrap block editor"><div><h1>Studio<em>.</em></h1><p class="sub">'+t('Tengeneza bango lako kwa kiolezo. Picha yako inabaki kwenye kifaa hiki.','Create a poster from a template. Your photo stays on this device.','Créez une affiche à partir d’un modèle. Votre photo reste sur cet appareil.')+'</p>'+lab('title',t('Jina','Name','Nom'),38)+lab('offer',t('Kichwa cha tangazo','Headline','Titre'),48)+lab('note',t('Maelezo','Details','Détails'),65)+'<label for="image">'+t('Weka picha','Add a photo','Ajouter une image')+'</label><input id="image" type="file" accept="image/png,image/jpeg,image/webp"><div class="row"><label for="color">'+t('Rangi','Colour','Couleur')+'</label><input id="color" type="color" value="'+draft.color+'"><button class="chip" id="swap">'+t('Badili mtindo','Switch layout','Autre modèle')+'</button></div><div class="actions"><button class="pill" id="export">'+t('Pakua PNG','Save PNG','Télécharger PNG')+'</button><button class="plain" id="reset">'+t('Futa','Reset','Effacer')+'</button></div></div><canvas width="1080" height="1080"></canvas></div>'
}
function setupStudio(){
 const cv=$('canvas'),ctx=cv.getContext('2d')
 function draw(){
 const {color,title,offer,note,layout}=draft
 ctx.fillStyle=color;ctx.fillRect(0,0,1080,1080)
 let yy=layout?540:0
 if(photo){let s=Math.max(1080/photo.width,540/photo.height)
 ctx.save();ctx.beginPath();ctx.rect(0,yy,1080,540);ctx.clip();ctx.drawImage(photo,(1080-photo.width*s)/2,yy+(540-photo.height*s)/2,photo.width*s,photo.height*s);ctx.restore()}
 else{ctx.fillStyle='#171616';ctx.fillRect(0,yy,1080,540);for(let j=0;j<12;j++){ctx.fillStyle=j%2?color:'#fff';ctx.beginPath();ctx.arc(93+j*84,yy+264+Math.sin(j*.65)*94,82,0,7);ctx.fill()}}
 const top=layout?0:540;ctx.fillStyle=parseInt(color.slice(1,3),16)*.299+parseInt(color.slice(3,5),16)*.587+parseInt(color.slice(5),16)*.114>145?'#111':'#fff'
 function line(text,y,size){ctx.font='700 '+size+'px Inter,Arial';ctx.fillText(text,54,top+y,970)}
 line(title,118,67);line(offer,326,176);line(note,471,44)
 }
 for(let k of ['title','offer','note','color'])$('#'+k).oninput=e=>{draft[k]=e.target.value;draw()}
 $('#image').onchange=e=>{let file=e.target.files[0];if(!file)return;let img=new Image(),url=URL.createObjectURL(file)
 img.onload=()=>{URL.revokeObjectURL(url);photo=img;draw()}
 img.onerror=()=>{URL.revokeObjectURL(url);alert(t('Jaribu picha nyingine','Try another image','Essayez une autre image'))};img.src=url}
 $('#swap').onclick=()=>{draft.layout=1-draft.layout;draw()}
 $('#reset').onclick=()=>{photo=null;draft={title:'',offer:'',note:'',color:'#D70B19',layout:0};render()}
 $('#export').onclick=()=>{let a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download='MAVRIC.png';a.click()}
 draw();document.fonts.ready.then(draw)
}
function render(){
 document.documentElement.lang=['sw','en','fr'][lang]
 $('header').innerHTML='<div class="nav">'+brand+'<nav>'+nav(['products','services','courses','studio','estimate'])+'</nav><div class="row">'+language()+(app?'<a href="../" class="chip">'+w(11)+'</a>':'<a class="dark" href="./app/">'+w(23)+icon(6)+'</a>')+'</div></div>'
 $('.lang').onchange=e=>{lang=Number(e.target.value);save('lang',lang);render()}
 let view=mode()
 const cat=['all','express','services',...Object.keys(sets)].includes(view)
 $('main').innerHTML=cat?catalogue():view==='studio'?studio():view==='estimate'?estimate():home()
 $('footer').innerHTML='<nav class="dock">'+nav(['home','products','services','studio','estimate'],true)+'</nav><div class="foot"><div class="wrap"><b>MAVRIC BRAND</b><small>'+note()+' '+t('Picha ni mifano ya ubunifu.','Images are design concepts.','Visuels de démonstration.')+'</small><a href="./app/">MAVRIC App ↗</a></div></div>'
 if(app&&view==='home')$('main').insertAdjacentHTML('beforeend','<div class="wrap"><details><summary>'+t('Weka app kwenye simu','Install the app','Installer l’application')+'</summary><p class="sub">'+t('Chagua Add to Home Screen kwenye menyu ya browser au kwenye Share ya Safari.','Choose Add to Home Screen in your browser menu or Safari Share.','Choisissez Sur l’écran d’accueil dans le menu du navigateur ou Partager dans Safari.')+'</p></details><p class="sub">'+note()+'</p></div>')
 if($('#search')){results();$('#search').oninput=e=>{query=e.target.value;results()}}
 if(view==='studio')setupStudio()
 if(view==='home'||cat)$('main').insertAdjacentHTML('beforeend','<div class="wrap other"><button class="chip" data-pick="-1">'+t('Eleza hitaji lingine','Describe another need','Autre demande')+' ↗</button> · WhatsApp 0682 185 005</div>')
 if($('#print')){
 $('#print').onclick=()=>print()
 $('#print').insertAdjacentHTML('beforebegin','<button class="pill" id="multi">'+review()+'</button>')
 $('#multi').onclick=()=>share([intro(),...ids().map(i=>basket[i]+' × '+items[i].n[lang]+' • '+eta(i)),money(total()),$('#details').value].join('\n'),()=>$('dialog').close())
 }
 tray()
}
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-pick],[data-remove],a');if(!target)return
 if(target.dataset.pick!==undefined)pick(Number(target.dataset.pick))
 if(target.dataset.remove!==undefined){delete basket[target.dataset.remove];save('estimate',basket);render()}
 if(target.getAttribute('href')===location.hash){query='';render();scrollTo(0,0)}
})
window.onhashchange=()=>{query='';$('dialog').close();render();scrollTo(0,0)}
window.onpageshow=e=>{if(!e.persisted)return;lang=read('lang',lang);basket=read('estimate',basket);render()}
render()
if(app&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})

