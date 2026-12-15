'use strict';
const $=id=>document.getElementById(id), card=document.querySelector('article'), box=$('inside'), modal=$('panel');
const key='lichtblick:'+new URL('.',location.href).pathname;
const s=JSON.parse(localStorage.getItem(key)||'null')||{own:[],fav:[],off:{},used:{},state:0};
let photos=[],db,photoURL;
const date=()=>new Date().toDateString();
const save=()=>localStorage.setItem(key,JSON.stringify(s));
const choose=a=>a[Math.floor(Math.random()*a.length)];
const all=()=>[...s.own,...library];
const get=id=>all().find(t=>t.id===id);
const pool=k=>all().filter(t=>t.kind===k&&(!s.off[k]||t.mine));
function draw(k){
 const a=pool(k).map(t=>t.id);
 let free=a.filter(id=>!s.used[k]?.includes(id));
 if(!free.length){s.used[k]=[];free=a}
 s[k]=choose(free.filter(id=>id!==s[k]))||free[0];
 (s.used[k]??=[]).push(s[k]);
 if(k==='c')s.state=0;
}
function fit(){
 let size=42;
 do{card.style.fontSize=size--+'px'}while(size>=10&&($('copy').offsetHeight>card.clientHeight*(card.className==='oval'?.64:.73)||$('copy').scrollWidth>$('copy').clientWidth+1))
}
function render(){
 const t=get(s.t);
 $('words').textContent=t.text;
 $('source').textContent=t.author||'';
 $('star').className=s.fav.includes(s.t)?'filled':'';
 $('star').setAttribute('aria-pressed',String(s.fav.includes(s.t)));
 $('heart').className=['','gold','filled'][s.state];
 $('heart').hidden=!!s.hide;
 $('next').disabled=pool('t').length<2;
 fit();save()
}
function background(id){
 const ids=photos.map(p=>p.id);
 if(!s.off.p||!ids.length)for(let i=0;i<10;i++)ids.push(i);
 s.photo=id??choose(ids.filter(x=>x!==s.photo))??ids[0];
 if(photoURL)URL.revokeObjectURL(photoURL);
 const p=photos.find(x=>x.id===s.photo);
 $('scene').style.backgroundImage='url("'+(p?(photoURL=URL.createObjectURL(p.blob)):s.photo+'.jpg')+'")';
 save()
}
function start(){
 if(s.day!==date()){
 modal.close();s.day=date();draw('t');draw('c')
 }
 card.className=s.shape=choose(['square','oval','sign','frame','paper','bubble'].filter(x=>x!==s.shape));
 background();render()
}
window.onresize=fit;
document.onvisibilitychange=()=>{if(!document.hidden)start()};
setInterval(()=>{if(!document.hidden&&s.day!==date())start()},10000);
$('scene').onclick=e=>{if(!e.target.closest('button'))$('scene').classList.toggle('quiet')};
$('next').onclick=()=>{draw('t');render()};
function favorite(id){
 s.fav=s.fav.includes(id)?s.fav.filter(x=>x!==id):[id,...s.fav];render()
}
$('star').onclick=()=>favorite(s.t);
function add(parent,tag,text='',click){
 const node=document.createElement(tag);node.textContent=text;parent.append(node);
 if(click)node.onclick=click;return node
}
function page(title){
 box.replaceChildren();add(box,'h2',title);if(!modal.open)modal.showModal();modal.scrollTop=0
}
function challenge(){
 s.state||=1;render();page('Dein Impuls für heute');
 add(box,'blockquote',get(s.c).text);
 add(box,'button',s.state===2?'Haken entfernen':'Erledigt ✓',()=>{s.state=s.state===2?1:2;render();modal.close()}).className='primary';
 if(pool('c').length>1)add(box,'button','Andere Challenge ↻',()=>{draw('c');challenge()})
}
$('heart').onclick=challenge;
function check(label,value,fn){
 const l=add(box,'label'),input=add(l,'input');input.type='checkbox';input.checked=value;l.append(' '+label);
 input.onchange=()=>{fn(input.checked);render()}
}
function settings(){
 page('Einstellungen');
 for(const [k,name] of Object.entries({p:'Meine Fotos',t:'Meine Gedanken',c:'Meine Challenges',f:'Meine Favoriten'})){
 add(box,'button',name+'  ›',()=>manage(k)).style.cssText='display:block;width:100%;text-align:left;margin:10px 0'
 }
 check('Tageschallenge anzeigen',!s.hide,v=>s.hide=!v);
 add(box,'p','Tippe aufs Bild, um die Symbole aus- oder einzublenden. Ein gewechselter Gedanke bleibt bis morgen.');
 add(box,'p','Lichtblick · v0.1.0 · Deine Inhalte bleiben in diesem Browser auf diesem Gerät. Beim Löschen der Websitedaten gehen sie verloren.')
}
$('settings').onclick=settings;
function manage(k){
 page({p:'Meine Fotos',t:'Meine Gedanken',c:'Challenges',f:'Favoriten'}[k]);
 add(box,'button','‹ Übersicht',settings);
 if(k==='f'){
 if(!s.fav.length)add(box,'p','Mit dem Lesezeichen speicherst du einen Gedanken.');
 for(const id of s.fav){const t=get(id);add(box,'p',[t.text,t.author].filter(Boolean).join(' · '));add(box,'button','Entfernen',()=>{favorite(id);manage(k)})}return
 }
 const list=k==='p'?photos:s.own.filter(t=>t.kind===k);
 if(list.length)check('Mitgelieferte Inhalte anzeigen',!s.off[k],v=>{
 s.off[k]=!v;if(k==='p')background();else if(!pool(k).some(t=>t.id===s[k]))draw(k)
 });
 if(k==='p'){
 const input=add(box,'input');input.type='file';input.multiple=true;input.accept='image/*';
 input.onchange=async()=>{
 input.disabled=true;
 for(const f of Array.from(input.files))try{await upload(f)}catch{alert('Foto konnte nicht gespeichert werden. Bitte prüfe Format und Speicherplatz.')}
 if(modal.open)manage(k)
 };
 }else add(box,'button','＋ Neuer Eintrag',()=>edit(k)).className='primary';
 for(const item of list){
 const row=add(box,'p');
 if(k==='p'){const img=add(row,'img');img.onload=()=>URL.revokeObjectURL(img.src);img.src=URL.createObjectURL(item.blob)}
 else{add(row,'div',item.text);add(row,'button','Bearbeiten',()=>edit(k,item))}
 add(row,'button','Anzeigen',()=>{if(k==='p')background(item.id);else {s[k]=item.id;if(k==='c')s.state=0}render();if(k==='c')challenge();else modal.close()});
 add(row,'button','Löschen',async()=>{
 if(!confirm('Diesen Eintrag löschen?'))return;
 if(list.length===1)s.off[k]=false;
 if(k==='p'){await write('delete',item.id);photos=photos.filter(x=>x!==item);background()}
 else{s.own=s.own.filter(x=>x!==item);s.fav=s.fav.filter(x=>x!==item.id);if(s[k]===item.id)draw(k)}
 render();manage(k)
 })
 }
}
function edit(k,item){
 page('Eintrag');const field=add(box,'textarea');field.rows=4;field.maxLength=160;field.placeholder='Dein Text (max. 160 Zeichen)';field.value=item?.text||'';
 const author=add(box,'input');author.hidden=k==='c';author.placeholder='Autor oder Quelle (optional)';author.maxLength=50;author.value=item?.author||'';
 add(box,'button','Speichern',()=>{
 if(!field.value.trim())return field.focus();
 const t=item||{id:crypto.randomUUID?.()||Date.now()+"-"+Math.random(),mine:true,kind:k};t.text=field.value.trim();t.author=author.value.trim();
 if(!item)s.own.unshift(t);render();manage(k)
 }).className='primary';add(box,'button','Abbrechen',()=>manage(k))
}
function write(method,value){
 return new Promise((resolve,reject)=>{const tx=db.transaction('photos','readwrite');tx.oncomplete=resolve;tx.onabort=reject;tx.objectStore('photos')[method](value)})
}
async function upload(file){
 const img=new Image();img.src=URL.createObjectURL(file);
 try{await img.decode()}finally{URL.revokeObjectURL(img.src)}
 const ratio=Math.min(1,1920/Math.max(img.width,img.height)),canvas=document.createElement('canvas');
 canvas.width=img.width*ratio;canvas.height=img.height*ratio;canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
 const blob=await new Promise(r=>canvas.toBlob(r,'image/jpeg',.88));if(!blob)throw Error();
 const item={id:crypto.randomUUID?.()||Date.now()+"-"+Math.random(),blob};await write('put',item);photos.unshift(item);background(item.id)
}
const req=indexedDB.open(key,1);
req.onupgradeneeded=()=>req.result.createObjectStore('photos',{keyPath:'id'});
req.onsuccess=()=>{db=req.result;db.transaction('photos').objectStore('photos').getAll().onsuccess=e=>{photos=e.target.result;start()}};
req.onerror=()=>{start();alert('Fotospeicher nicht verfügbar.')};
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js');
