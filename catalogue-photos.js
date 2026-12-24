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
const labels=()=>({home:w(17),products:w(2),services:w(3),design:t('Ubunifu','Design','Graphisme'),courses:t('Mafunzo','Training','Formations'),digital:t('Tovuti na app','Web & apps','Web et applis'),special:w(79),all:t('Zote','All','Tout'),studio:'AI Studio',estimate:t('Makadirio','Estimate','Estimation')})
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
const photoIndex=[0,0,0,18,18,18,0,0,18,45,45,45,1,45,45,45,45,45,23,23,23,23,1,24,24,2,2,1,34,24,34,34,2,1,8,24,24,24,24,24,24,24,24,24,1,18,36,36,36,36,36,8,18,36,45,45,45,45,45,45,45,46,46,46,18,47,18,45,45,24,50,24,34,34,34,34,34,45,45,45,45,45,24,24,24,2,2,2,45,45,15,15,15,15,16,8,36,36,36,45,45,50,50,50,18,18,18,18,2,2,2,2,2,2,15,16,15,2,2,2,2,2,2,2,16,16,8,8,8,8,5,8,8,8,8,3,3,3,4,3,4,4,8,5,13,13,13,13,45,45,15,0,0,49,49,49,49,49,0,0,0,0,0,0,0,1,1,1,1,1,23,23,23,1,1,24,24,24,1,1,1,1,1,3,4,18,31,31,29,31,1,1,30,30,29,29,29,30,29,29,29,29,30,29,27,27,27,27,27,27,23,31,27,23,31,29,29,31,2,2,2,2,3,3,46,18]
function sample(i){
 if(!app && Number.isInteger(i) && i>=0 && i<photoIndex.length){
  const file=photoIndex[i]||'studio'
  return '<img alt="" loading="lazy" decoding="async" class="gridPic servicePhoto" src="./photos/'+file+'.jpg">'
 }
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
 return '<div class="wrap"><section class="splash"><div class="redArt"></div><div class="welcome"><h1>'+t('Karibu<br>MAVRIC!','Welcome to<br>MAVRIC!','Bienvenue chez<br>MAVRIC !')+'</h1><p>'+w(1)+'</p><a class="light" href="#all">'+t('Chagua huduma','Explore services','Voir les services')+icon(5)+'</a></div></section>'+(app?'':'<p class="photoNote">'+t('Picha ni mifano ya huduma.','Stock photos illustrate our services.','Photos d’illustration des services.')+'</p>')+search()+'<div id="picks"><div class="title"><h2>'+t('Chaguo maarufu','Popular picks','Nos sélections')+'</h2><a href="#all">'+t('Zote','View all','Tout voir')+' ↗</a></div><div class="grid">'+[126,54,144,90,109,0,18,130,178,194,206,36].map(card).join('')+'</div><p class="sub">'+note()+'</p></div></div>'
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
const examples=()=>[
 t('Bango la mgahawa "PILAU HOUSE", rangi ya machungwa na nyeusi, punguzo 20%, Morogoro','Orange and black restaurant poster "PILAU HOUSE", 20% off, Morogoro','Affiche orange et noire pour le restaurant "PILAU HOUSE", remise 20%, Morogoro'),
 t('Logo ya kilimo "Kijani Fresh" yenye jani la kijani','Green leaf farming logo "Kijani Fresh"','Logo agricole "Kijani Fresh" avec feuille verte'),
 t('Kadi ya biashara "NOVA TECH" bluu, 0712 345 678','Blue business card "NOVA TECH", 0712 345 678','Carte de visite bleue "NOVA TECH", 0712 345 678')]
let description='',variation=0,design=null
function studio(){
return '<section class="wrap block"><style>.create{display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:start}.create>*{min-width:0}.create textarea{margin:14px 0;background:#faf9f9;font-size:18px}.create canvas{width:100%;max-height:65vh;object-fit:contain;display:block;margin-bottom:14px}.create .chip{text-align:left}.create label{font-weight:bold;display:block}.create input{margin:4px 0 12px}.create details,.create .actions{margin:16px 0}.create summary{cursor:pointer;font-weight:bold}.create .pill{padding:15px 22px}.create .empty{padding:12%;border-radius:24px;min-height:260px;display:grid;align-content:center;background:radial-gradient(ellipse at top right,#ff8b50,transparent 58%),linear-gradient(140deg,#a10029,#fa1a24);color:white;font-size:clamp(28px,4vw,54px);font-weight:bold;letter-spacing:-.04em;line-height:1.1}.app .create{grid-template-columns:1fr}@media(max-width:820px){.create{grid-template-columns:1fr;gap:18px}}</style><div class="create"><div><h1>AI Studio<em>.</em></h1><p class="sub">'+t('Eleza unachotaka. Weka maneno ya kuchapisha ndani ya alama “ ”.','Describe your design. Put the exact text in “ ”.','Décrivez votre création. Placez le texte exact entre “ ”.')+'</p><form id="generate"><label for="idea">'+t('Unataka kubuni nini?','What would you like to create?','Que voulez-vous créer ?')+'</label><textarea required maxlength="900" rows="4" id="idea" placeholder="'+esc(examples()[0])+'">'+esc(description)+'</textarea><button class="pill" id="make">'+t('Tengeneza design','Generate design','Créer le visuel')+' ✦</button></form><div class="actions">'+[t('Bango','Poster','Affiche'),t('Logo','Logo','Logo'),t('Kadi','Card','Carte')].map((a,i)=>'<button class="chip" data-example="'+i+'">'+a+'</button>').join('')+'</div><p class="sub">'+t('AI ndogo kwenye kifaa huchagua mtindo wa mchoro. Inafaa kwa mabango, logo rahisi, kadi na matangazo ya mitandaoni. Haitengenezi picha halisi za watu.','On-device AI selects an illustration style for posters, simple logos, cards and social posts. No photorealistic portraits.','L’IA locale choisit un style pour affiches, logos simples, cartes et publications. Pas de portraits réalistes.')+'</p></div><div id="output" aria-live="polite"></div></div></section>'
}
// Character n-gram nearest-neighbour classifier. Each labelled sample is a short descriptive phrase.
const samples=[
'kilimo mimea jani|majani mti miti|shamba mazao mboga|mazingira kijani asili|organic agriculture farm|leaf leaves forest|nature plante arbre|agricole feuille jardin',
'chakula pilau biryani|mgahawa mpishi|wali nyama jikoni|restaurant food kitchen|catering chef dinner|repas cuisine plat',
'kanisa ibada maombi|injili yesu kristo|mkutano wa injili|church gospel prayer|jesus christ cross|église prière culte',
'kompyuta teknolojia|programu simu|tech|digital tech software|web app computer|informatique technologie',
'harusi ndoa upendo|mwaliko sendoff|wedding love bride|mariage amour invitation',
'mafunzo elimu shule|kitabu chuo semina|training education school|book course academy|formation école livre',
'kahawa chai kikombe|coffee tea cafe|café thé tasse',
'nyumba ujenzi majengo|real estate house|construction architecture|maison immobilier',
'siku ya kuzaliwa sherehe|birthday cake party|anniversaire fête gâteau',
'michezo mpira soka|football sports soccer|ballon foot sport',
'mavazi fulana tishe|t-shirt fashion clothing|mode vêtement textile',
'muziki tamasha wimbo|music concert festival|musique chanson spectacle']
const grams=s=>new Set((' '+s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()+' ').match(/(?=(.{3}))/g)?.length?Array.from((' '+s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()+' ').matchAll(/(?=(.{3}))/g),m=>m[1]):[])
const train=samples.flatMap((s,i)=>s.split('|').map(x=>[grams(x),i]))
function predict(s){
 const q=grams(s),scores=samples.map(()=>0)
 for(const [v,i] of train){let n=0;for(const key of v)if(q.has(key))n++
 scores[i]=Math.max(scores[i],n/Math.sqrt(v.size))}
 return Math.max(...scores)>=1.43?scores.indexOf(Math.max(...scores)):-1
}
const inks={'red|nyekundu|rouge':'#ce1432','green|kijani|vert':'#087149','blue|bluu|buluu|bleu':'#114ddb','pink|pinki|rose':'#dc2573','purple|zambarau|violet':'#7034bf','gold|dhahabu|doré':'#e7ad45','yellow|njano|jaune':'#ffda34','orange|machungwa|chungwa':'#ff6824','black|nyeusi|weusi|noir':'#15151c','white|nyeupe|blanc':'#ffffff'}
function plan(s){
 const quotes=Array.from(s.matchAll(/["“«]([^"”»]+)["”»]/g),m=>m[1]),kind=/\blogo|nembo/i.test(s)?1:/kadi|business card|carte de visite/i.test(s)?2:/bango|poster|affiche|flyer|wima|portrait/i.test(s)?3:0
 const matches=Object.entries(inks).map(([words,c])=>[s.search(new RegExp('\\b('+words+')','i')),c]).filter(a=>a[0]>=0).sort((a,b)=>a[0]-b[0])
 let topic=predict(s),colors=matches.map(m=>m[1]),phone=s.match(/(?:\+?255|0)[67](?:[ -]?\d){8}/)?.[0],deal=s.match(/\d+\s*%/)?.[0]
 let title=quotes[0]||s.match(/(?:inayoitwa|inaitwa|jina la|jina|called|named|nommé|intitulé)\s+([^,.;\n]+)/i)?.[1]||s.split(/[,;\n]/)[0].replace(/^.*?\b(?:logo|nembo|poster|bango|flyer|affiche|kadi ya biashara|business card|carte de visite)\s+(?:(?:ya|la|for|de|pour|wa)\s+)?/i,'').split(/\s+(?:yenye|lenye|rangi|with|avec|kwa rangi)\s+/i)[0]
 let loc=s.match(/\b(?:Morogoro|Dar es Salaam|Arusha|Dodoma|Mwanza|Zanzibar|Mbeya|Tanga|Iringa)\b/i)?.[0]
 return {kind,topic,colors,title:title.slice(0,100),line:quotes[1]||deal||'',detail:quotes.slice(2).join(' • ')||[loc,phone].filter(Boolean).join(' • ')}
}
// Optional browser language model produces new vector paths. Never execute returned markup.
async function vector(prompt){
 if(!globalThis.LanguageModel||await LanguageModel.availability()!=='available')return
 const signal=AbortSignal.timeout(14000),session=await LanguageModel.create({signal})
 try{
 const response=await session.prompt('Create one original minimalist line icon for the subject of the following design brief. Output only SVG path data (M L Q C Z, no tags, no text) in a square from 5 to 95 on both axes, stroke only. Brief: '+prompt,{signal})
 const path=response.trim().replace(/^\x60\x60\x60\w*|\x60\x60\x60$/g,'').trim()
 if(/^M[MLQCZ0-9 .,\n-]{12,2000}$/i.test(path)&&!path.match(/\d{4}/)&&/[LQC]/i.test(path))return path
 }finally{session.destroy()}
}
const glyphs=[
'M16 84 Q30 56 67 34 M26 68 Q4 25 87 13 Q85 94 26 68 M43 53 L42 35 M53 45 L67 49',
'M10 75 H90 M17 68 A33 33 0 0 1 83 68 Z M50 35 V25 M44 25 H56 M25 82 H75',
'M41 12 H59 V37 H83 V54 H59 V89 H41 V54 H17 V37 H41 Z',
'M32 30 L10 50 L32 70 M68 30 L90 50 L68 70 M60 15 L40 85',
'M50 83 C-25 29 29 0 50 32 C71 0 125 29 50 83 Z',
'M50 29 Q31 15 10 22 V75 Q33 68 50 82 Q67 68 90 75 V22 Q69 15 50 29 V82',
'M15 40 H72 V57 Q72 79 44 79 Q15 79 15 57 Z M72 43 Q100 43 80 62 L72 63 M31 30 Q24 23 31 14 M48 30 Q41 23 48 14 M13 86 H82',
'M8 47 L50 12 L92 47 M20 39 V85 H80 V39 M40 85 V57 H60 V85',
'M15 84 V45 H85 V84 Z M15 57 Q25 72 38 57 Q50 72 62 57 Q75 72 85 57 M50 45 V28 M50 20 V14 M32 45 V32 M68 45 V32',
'M50 10 A40 40 0 1 1 49.9 10 M50 32 L68 46 L61 66 H39 L32 46 Z M50 32 V10 M68 46 L88 38 M61 66 L75 81 M39 66 L25 81 M32 46 L12 38',
'M34 14 Q50 37 66 14 L92 29 L79 48 L69 42 V86 H31 V42 L21 48 L8 29 Z',
'M36 72 V27 L80 15 V62 M36 72 A11 9 0 1 1 35.9 71 M80 62 A11 9 0 1 1 79.9 61 M36 40 L80 28']
function ink(c){let [r,g,b]=c.slice(1).match(/../g).map(n=>parseInt(n,16));return .299*r+.587*g+.114*b>154?'#101018':'#ffffff'}
function paint(cv,d){
 let {kind,topic,title,line,detail,colors}=d
 let [W,H]=[[1800,1800],[1800,1800],[2100,1200],[1800,2250]][kind];cv.width=W;cv.height=H
 let c=cv.getContext('2d'),base=colors[0]||['#056044','#cb3a16','#29175d','#1342ce','#9f2750','#184578','#592f24','#183542','#c71e69','#006653','#191826','#5d20ba'][topic]||'#3026b3',accent=colors[1]||['#fce479','#ffdf96','#ff94bb','#baff85'][variation%4]
 if(accent===base)accent=ink(base)
 const fg=ink(base),right=kind===2||kind!==1&&variation%3===1
 const circle=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 let seed=Array.from(description).reduce((a,b)=>(a*31+b.charCodeAt(0))>>>0,variation+3)
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 if(kind!==1){
 c.fillStyle=base;c.fillRect(0,0,W,H)
 const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,accent+'35');g.addColorStop(.52,base+'00');g.addColorStop(1,'#00000025');c.fillStyle=g;c.fillRect(0,0,W,H)
 c.save();c.translate(right?W*.82:W*.5,H*.22);c.rotate(random()*3)
 c.lineWidth=8;c.strokeStyle=fg+'22'
 for(let j=0;j<19;j++){c.beginPath();c.ellipse(0,0,W*(.29+j*.023),H*.22,j*.046,0,Math.PI*2);c.stroke()}
 c.restore()
 for(let j=0;j<15;j++)circle(random()*W,random()*H*.46,3+random()*8,accent)
 }
 let x=right?W*.78:W*.5,y=right?H*.48:H*.28,r=right?W*.16:H*.187
 let badge=kind===1?base:accent
 if(kind===1&&base==='#ffffff')badge='#191921'
 circle(x,y,r,badge)
 c.save();c.translate(x-r*.79,y-r*.79);c.scale(r*.0158,r*.0158);c.strokeStyle=ink(badge);c.lineWidth=5;c.lineJoin=c.lineCap='round'
 let shape=d.path||glyphs[topic]
 if(shape)c.stroke(new Path2D(shape))
 else{c.translate(50,50);let n=5+seed%6;for(let j=0;j<n;j++){c.rotate(Math.PI*2/n);c.beginPath();c.ellipse(0,20,8,21,0,0,7);c.stroke()}}
 c.restore()
 let left=right?W*.066:W*.5,limit=right?W*.52:W*.88,top=right?H*.19:H*.52
 c.textAlign=right?'left':'center';c.textBaseline='middle'
 const main=kind===1?badge:fg
 function block(text,start,height,max,weight=700){
 if(!text)return
 let size=max,lines
 do{
 c.font=weight+' '+size+'px Inter, Arial';lines=['']
 for(let word of text.trim().split(/\s+/)){
 let j=lines.length-1,a=(lines[j]+' '+word).trim()
 if(lines[j]&&c.measureText(a).width>limit)lines.push(word);else lines[j]=a
 }
 if(lines.length*size*1.09<=height)break
 size*=.9
 }while(size>20)
 c.fillStyle=main;lines.forEach((a,j)=>c.fillText(a,left,start+height/2+(j-(lines.length-1)/2)*size*1.09,limit))
 }
 block(title,top,right?H*.31:H*.2,W*.12)
 block(line,right?H*.53:H*.74,H*.095,W*.07)
 block(detail,right?H*.72:H*.865,H*.095,W*.037,400)
}
function setupStudio(){
 let out=$('#output'),idea=$('#idea'),make=$('#make')
 function show(){
 if(!design){out.innerHTML='<div class="empty">'+t('Wazo lako.<br>Design yako.','Your idea.<br>Your design.','Votre idée.<br>Votre création.')+'</div>';return}
 out.innerHTML='<canvas id="art"></canvas><div class="actions"><button id="download" class="pill">'+t('Pakua PNG','Download PNG','Télécharger PNG')+' ↓</button><button id="again" class="chip">'+t('Mtindo mwingine','Another style','Autre style')+'</button></div><details><summary>'+t('Hariri maandishi na rangi','Edit text and colours','Modifier texte et couleurs')+'</summary>'+['title','line','detail'].map((k,i)=>'<label>'+[t('Kichwa','Title','Titre'),t('Ujumbe','Message','Message'),t('Mawasiliano','Contact','Contact')][i]+'<input type="text" id="'+k+'" maxlength="140" value="'+esc(design[k])+'"></label>').join('')+'<input type="color" aria-label="Colour 1" id="tone" value="'+(design.colors[0]||'#3026b3')+'"> <input type="color" aria-label="Colour 2" id="accent" value="'+(design.colors[1]||'#fce479')+'"></details><p class="sub">'+(design.path?t('Mchoro wa AI ya kivinjari','Browser AI illustration','Illustration IA du navigateur'):t('Mfano wa mchoro wa ndani. Hakiki maandishi kabla ya kupakua.','Local graphic preview. Check the text before downloading.','Aperçu local. Vérifiez le texte avant le téléchargement.'))+'</p>'
 let cv=$('#art'),draw=()=>paint(cv,design)
 draw()
 for(let k of ['title','line','detail'])$('#'+k).oninput=e=>{design[k]=e.target.value;draw()}
 for(let [i,k] of ['tone','accent'].entries())$('#'+k).oninput=e=>{design.colors[i]=e.target.value;draw()}
 $('#again').onclick=()=>{variation++;draw()}
 $('#download').onclick=()=>cv.toBlob(blob=>{if(!blob)return;const a=document.createElement('a');a.download='MAVRIC-'+cv.width+'x'+cv.height+'.png';a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)},'image/png')
 }
 document.querySelectorAll('[data-example]').forEach(b=>b.onclick=()=>{idea.value=examples()[b.dataset.example];idea.focus()})
 $('#generate').onsubmit=async e=>{
 e.preventDefault();if(!idea.value.trim()){idea.focus();return}
 description=idea.value.trim();variation=0;design=plan(description)
 make.disabled=true;make.textContent=t('Inatengeneza…','Creating…','Création…')
 try{await document.fonts.ready;let current=design;if(current.topic<0){let path=await vector(description).catch(()=>null);if(path)current.path=path}
 if(out.isConnected){show();out.scrollIntoView({block:'nearest'})}}
 finally{make.disabled=false;make.textContent=t('Tengeneza tena','Generate again','Recréer')}
 }
 show()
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
 if(view==='home')$('#picks').insertAdjacentHTML('afterend','<a class="dark" href="#studio">✦ AI Studio · '+t('Andika na upakue','Describe and download','Décrire et télécharger')+' →</a>')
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

