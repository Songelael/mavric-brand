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
function tile(g,idx,label){
 const item=items[idx]
 return '<a class="tile" href="#'+setName(g)+'/'+g+'">'+pic(art[g])+'<strong>'+label+' ↗</strong><small>'+w(13)+' '+money(item.p)+'</small></a>'
}
function home(){
 const top=app?'<div class="wrap"><p class="sub">'+w(0)+'</p><h1>'+t('Unahitaji nini leo?','What do you need today?','Que souhaitez-vous créer ?')+'</h1><a href="#studio" class="appBanner"><div class="heroPic"></div><strong>'+t('Tengeneza tangazo','Make a poster','Créez une affiche')+'</strong><span class="pill">Studio '+icon(5)+'</span></a><a class="search row" href="#all">'+icon(2)+searchText()+'</a></div>':
 '<section class="hero"><div class="wrap"><div class="copy"><h1>'+t('Karibu','Welcome to','Bienvenue chez')+' <br><em>MAVRIC!</em></h1><p>'+w(1)+'</p><div class="actions"><a class="pill" href="#products">'+w(6)+icon(5)+'</a><a class="plain" href="#services">'+w(97)+'</a></div></div></div><div class="heroPic" role="img" aria-label="Kilele • MAVRIC"></div></section>'
 const featured=[[6,54,t('Kadi 100 za biashara','100 business cards','100 cartes de visite')],[14,126,'T-shirt'],[10,90,t('Stika 100','100 stickers','100 autocollants')],[12,109,'Roll-up'],[0,0,w(8)],[20,178,w(10)],[22,194,w(11)],[23,206,w(12)]]
 return top+'<section class="wrap block"><div class="title"><h2>'+t('Chaguo maarufu','Popular picks','Nos sélections')+'</h2><a href="#all">'+t('Angalia zote','View all','Tout voir')+' ↗</a></div><div class="grid">'+featured.map(a=>tile(...a)).join('')+'</div></section><section class="wrap feature"><a href="#courses">'+pic(12)+'<span>'+w(59)+'<small>'+w(65)+' ↗</small></span></a><a href="#digital">'+pic(14)+'<span>'+labels().digital+'<small>'+w(97)+' ↗</small></span></a></section>'
}
const searchText=()=>t('Tafuta bidhaa au huduma','Search products and services','Rechercher un produit ou service')
const note=()=>t('Bei za kuanzia ni za mfano. Makadirio haya si oda wala ankara.','Illustrative starting prices. Estimates are not orders or invoices.','Tarifs indicatifs. Cette estimation ne vaut ni commande ni facture.')
function catalogue(){
 let key=mode(),g=location.hash.split('/')[1]
 let intro=key==='courses'?w(62):key==='digital'?w(70):key==='special'?w(82):note()
 return '<div class="wrap block"><h1>'+((g&&groups[g])?w(groups[g].title):labels()[key])+'</h1><p class="sub">'+intro+'</p><input class="search" id="search" type="search" value="'+esc(query)+'" placeholder="'+searchText()+'" aria-label="'+searchText()+'"><nav class="tabs">'+['all',...Object.keys(sets)].map(k=>'<a class="chip '+(key===k&&!g?'on':'')+'" href="#'+k+'">'+labels()[k]+'</a>').join('')+'</nav><div class="muted" id="count"></div><div class="sheet" id="results"></div></div>'
}
const simple=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function results(){
 const key=mode(),g=location.hash.split('/')[1],qs=simple(query).trim().split(/\s+/)
 let count=0,phrase=simple(query).trim(),exact=phrase&&items.some(it=>it.n.some(label=>simple(label).includes(phrase)))
 $('#results').innerHTML=groups.map(group=>{
 const {img,start,len,title,id}=group
 if(!query.trim()&&(g?id!==Number(g):key==='services'?sets.products.includes(id):sets[key]&&!sets[key].includes(id)))return ''
 const rows=items.slice(start,start+len).map(({n,p},j)=>{
 let text=simple([...n,...words[title],...words[id<18?24+3*Math.floor(id/2):title-1]].join(' '))
 if(exact?!n.some(label=>simple(label).includes(phrase)):!qs.every(s=>text.includes(s)))return ''
 count++
 return '<button class="price" data-pick="'+(start+j)+'"><span>'+n[lang]+'</span><b>'+money(p)+'</b></button>'
 }).join('')
 return rows?'<section class="group"><h3>'+pic(img)+w(title)+'</h3>'+rows+'</section>':''
 }).join('')||'<p>'+t('Hakuna matokeo. Jaribu neno jingine.','No results. Try another word.','Aucun résultat. Essayez un autre mot.')+'</p>'
 $('#count').textContent=count+'  ·  '+(query.trim()?searchText():w(13)+' TZS')+'  /  '+t('Gusa bei kukadiria gharama','Choose a price to estimate costs','Choisissez un tarif pour estimer le coût')
}
function tray(){
 $('.tray')?.remove()
 document.querySelectorAll('nav a[href="#estimate"]').forEach(el=>el.innerHTML=(el.closest('.dock')?icon(4):'')+labels().estimate+(ids().length?' ('+ids().length+')':''))
 if(ids().length&&mode()!=='estimate')$('main').insertAdjacentHTML('beforeend','<a href="#estimate" class="tray pill">'+icon(4)+money(total())+' →</a>')
}
function pick(i){
 let it=items[i],d=$('dialog')
 d.innerHTML='<form><div class="title"><h2>'+labels().estimate+'</h2><button type="button" id="close" aria-label="Close">×</button></div><p>'+it.n[lang]+'</p><p class="sub">'+money(it.p)+' × '+t('idadi ya seti','number of sets','nombre de lots')+'</p><input type="number" aria-label="'+w(101)+'" min="1" max="10000" required value="'+(basket[i]||1)+'"><p class="price" id="subtotal"></p><button class="pill">'+t('Hifadhi','Save','Enregistrer')+' +</button></form>'
 $('#close').onclick=()=>d.close()
 const qty=$('dialog input');qty.oninput=()=>$('#subtotal').textContent=qty.validity.valid?money(it.p*Number(qty.value)):'—';qty.oninput()
 $('dialog form').onsubmit=e=>{e.preventDefault();basket[i]=Number(qty.value);save('estimate',basket);d.close();if(mode()==='estimate')render();else tray()}
 d.showModal()
}
function estimate(){
 return '<section class="wrap block"><div class="basket"><h1>'+labels().estimate+'</h1><p class="sub">'+note()+'</p>'+ids().map(i=>'<div class="line"><div><b>'+items[i].n[lang]+'</b><p>'+basket[i]+' × '+money(items[i].p)+'</p></div><b>'+money(items[i].p*basket[i])+'</b><button class="chip" data-pick="'+i+'">'+t('Badili','Edit','Modifier')+'</button><button data-remove="'+i+'" aria-label="'+t('Ondoa','Remove','Retirer')+'">×</button></div>').join('')+'<div class="sum"><b>'+t('Jumla','Total','Total')+'</b><b>'+money(total())+'</b></div><div class="actions"><a class="light" href="#all">+ '+w(2)+'</a>'+(ids().length?'<button id="print" class="pill">'+t('Chapisha / PDF','Print / PDF','Imprimer / PDF')+'</button>':'')+'</div><p class="sub">'+t('Huhifadhiwa kwenye kifaa hiki pekee.','Saved only on this device.','Enregistré uniquement sur cet appareil.')+'</p></div></section>'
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
 function line(text,y,size){ctx.font='700 '+size+'px Poppins,Arial';ctx.fillText(text,54,top+y,970)}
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
 const cat=['all','services',...Object.keys(sets)].includes(view)
 $('main').innerHTML=cat?catalogue():view==='studio'?studio():view==='estimate'?estimate():home()
 $('footer').innerHTML='<nav class="dock">'+nav(['home','products','services','studio','estimate'],true)+'</nav><div class="foot"><div class="wrap"><b>MAVRIC BRAND</b><small>'+note()+' '+t('Picha ni mifano ya ubunifu.','Images are design concepts.','Visuels de démonstration.')+'</small><a href="./app/">MAVRIC App ↗</a></div></div>'
 if(app&&view==='home')$('main').insertAdjacentHTML('beforeend','<div class="wrap"><details><summary>'+t('Weka app kwenye simu','Install the app','Installer l’application')+'</summary><p class="sub">'+t('Chagua Add to Home Screen kwenye menyu ya browser au kwenye Share ya Safari.','Choose Add to Home Screen in your browser menu or Safari Share.','Choisissez Sur l’écran d’accueil dans le menu du navigateur ou Partager dans Safari.')+'</p></details><p class="sub">'+note()+'</p></div>')
 if(cat){results();$('#search').oninput=e=>{query=e.target.value;results()}}
 if(view==='studio')setupStudio()
 if($('#print'))$('#print').onclick=()=>print()
 tray()
}
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-pick],[data-remove],a');if(!target)return
 if(target.dataset.pick!==undefined)pick(Number(target.dataset.pick))
 if(target.dataset.remove!==undefined){delete basket[target.dataset.remove];save('estimate',basket);render()}
 if(target.getAttribute('href')===location.hash){query='';render();scrollTo(0,0)}
})
window.onhashchange=()=>{query='';$('dialog').close();render();scrollTo(0,0)}
window.onpageshow=()=>{lang=read('lang',lang);basket=read('estimate',basket);render()}
render()
if(app&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})

