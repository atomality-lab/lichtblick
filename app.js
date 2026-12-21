'use strict';
const $=id=>document.getElementById(id), card=document.querySelector('article'), box=$('inside'), modal=$('panel');
const key='lichtblick:'+new URL('.',location.href).pathname;
const s=JSON.parse(localStorage.getItem(key)||'null')||{own:[],fav:[],off:{},used:{},state:0};
let photos=[],db,photoURL;
const date=()=>new Date().toDateString();
let restoring=false,ready=false,uploads=0;
function currentVersion(){
 return JSON.parse(localStorage.getItem(key)||'{}').slot===s.slot
}
function save(){
 if(restoring)return;
 if(!currentVersion()){location.reload();return}
 localStorage.setItem(key,JSON.stringify(s))
}
const choose=a=>a[Math.floor(Math.random()*a.length)];
const all=()=>[...s.own,...library];
const get=id=>all().find(t=>t.id===id);
const themes=['Freundlichkeit','Selbstliebe','Kreativität','Verbundenheit','Natur','Musik','Reflexion','Selbstfürsorge','Kreativität','Dankbarkeit','Reflexion','Achtsamkeit','Kreativität','Selbstfürsorge','Dankbarkeit','Natur','Kreativität','Verbundenheit','Kreativität','Achtsamkeit','Verbundenheit','Selbstliebe','Neugier','Achtsamkeit','Musik','Kreativität','Selbstfürsorge','Neugier','Reflexion','Verbundenheit','Kreativität','Musik','Kreativität','Selbstfürsorge','Achtsamkeit','Reflexion','Verbundenheit','Kreativität','Selbstfürsorge','Freundlichkeit','Kreativität','Achtsamkeit','Musik','Kreativität','Reflexion','Natur','Selbstfürsorge','Kreativität','Verbundenheit','Reflexion'];
library.filter(t=>t.kind==='c').forEach((t,i)=>t.category=themes[i]);
s.excluded??={t:[],c:[]};
s.excluded.d??=[];s.funState??=0;
s.own.forEach(t=>t.category||='Eigene');
const uid=()=>crypto.randomUUID?.()||Date.now()+'-'+Math.random();
const categories=k=>[...new Set(all().filter(t=>t.kind===k).map(t=>t.category))].sort((a,b)=>a.localeCompare(b,'de'));
const pool=k=>all().filter(t=>t.kind===k&&(!s.off[k]||t.mine)&&!s.excluded[k].includes(t.category));
function repair(k){
 if(!pool(k).length){s.off[k]=false;s.excluded[k]=[]}
 if(!get(s[k]))draw(k)
}
function selectField(parent,label,options){
 const input=add(parent,'select');input.setAttribute('aria-label',label);
 for(const [value,title] of options)add(input,'option',title).value=value;
 return input
}
function categoryField(k,value='Eigene'){
 const input=add(box,'input');input.placeholder='Kategorie';input.maxLength=35;input.value=value;
 input.setAttribute('list','categories');input.setAttribute('aria-label','Kategorie');
 const list=add(box,'datalist');list.id='categories';
 for(const name of categories(k))add(list,'option').value=name;
 return input
}
function filters(k){
 page('Tägliche Auswahl');
 add(box,'p','Wähle die Kategorien für den nächsten Wechsel. Deine heutige Auswahl bleibt erhalten.');
 const checks=[];
 function tick(text,value){
 const l=add(box,'label'),c=add(l,'input');c.type='checkbox';c.checked=value;l.append(' '+text);return c
 }
 const own=tick('Nur eigene Einträge',!!s.off[k]);
 const names=categories(k);
 add(box,'button','Alle',()=>checks.forEach(c=>c.checked=true));
 add(box,'button','Keine',()=>checks.forEach(c=>c.checked=false));
 names.forEach(name=>checks.push(tick(name,!s.excluded[k].includes(name))));
 add(box,'button','Übernehmen',()=>{
 const excluded=names.filter((_,i)=>!checks[i].checked);
 if(!all().some(t=>t.kind===k&&(!own.checked||t.mine)&&!excluded.includes(t.category)))return alert('Bitte wähle mindestens eine Kategorie mit passenden Einträgen.');
 s.off[k]=own.checked;s.excluded[k]=excluded;render();manage(k)
 }).className='primary';
 add(box,'button','Zurück',()=>manage(k))
}
function manage(k){
 if(k==='p')return gallery();
 const fav=k==='f',kind=fav?'t':k;
 page({t:'Meine Gedanken',c:'Challenges',d:'Lenk mich ab',f:'Favoriten'}[k]);
 add(box,'button','‹ Übersicht',settings);
 if(!fav){
 add(box,'button','＋ Neuer Eintrag',()=>edit(k)).className='primary';
 add(box,'button','Importieren',()=>importPage(k));
 if(k==='d'&&s.own.some(t=>t.kind==='d'))add(box,'button','Eigene als CSV speichern',exportFun);
 add(box,'button','Tägliche Auswahl · '+pool(k).length,()=>filters(k))
 }
 const query=add(box,'input');query.type='search';query.placeholder='Text, Kategorie oder Quelle';
 const cat=selectField(box,'Kategorie',[['','Alle Kategorien'],...categories(kind).map(x=>[x,x])]);
 const origin=selectField(box,'Herkunft',[['','Alle Einträge'],['mine','Eigene'],['default','Mitgelieferte']]);
 const count=add(box,'div'),rows=add(box,'div');count.className='meta';
 function list(){
 rows.replaceChildren();
 const q=query.value.trim().toLowerCase();
 const found=(fav?s.fav.map(get).filter(Boolean):all()).filter(t=>t.kind===kind&&(!cat.value||cat.value===t.category)&&(!origin.value||!!t.mine===(origin.value==='mine'))&&[t.text,t.category,t.author].join(' ').toLowerCase().includes(q));
 count.textContent=fav&&!s.fav.length?'Speichere Gedanken mit dem Lesezeichen.':found.length+' Treffer';
 let offset=0;
 function more(){
 for(const t of found.slice(offset,offset+20)){
 const row=add(rows,'div');row.className='entry';
 add(row,'div',t.category+(t.mine?' · Eigener Eintrag':'')).className='meta';
 add(row,'div',t.text).className='quote';
 if(t.author)add(row,'div',t.author).className='meta';
 add(row,'button','Anzeigen',()=>{
 if(s[kind]!==t.id){s[kind]=t.id;(s.used[kind]??=[]).push(t.id);if(kind==='c')s.state=0;if(kind==='d')s.funState=0}
 render();if(kind==='c')challenge();else if(kind==='d')distract();else modal.close()
 });
 if(kind==='t'){
 const label=()=>s.fav.includes(t.id)?'★ Entfernen':'☆ Merken';
 const star=add(row,'button',label(),()=>{favorite(t.id);if(fav)list();else star.textContent=label()});
 const copyButton=add(row,'button','Kopieren',async()=>{
 const content=[t.text,t.author].filter(Boolean).join(' — ');
 try{await navigator.clipboard.writeText(content);copyButton.textContent='Kopiert ✓'}catch{prompt('Text kopieren',content)}
 })
 }
 if(t.mine&&!fav){
 add(row,'button','Bearbeiten',()=>edit(k,t));
 add(row,'button','Löschen',()=>{
 if(!confirm('Diesen Eintrag löschen?'))return;
 s.own=s.own.filter(x=>x!==t);s.fav=s.fav.filter(id=>id!==t.id);repair(k);render();manage(k)
 })
 }
 }
 offset+=20;
 if(found.length>offset){const button=add(rows,'button','Weitere anzeigen',()=>{button.remove();more()})}
 }
 more()
 }
 query.oninput=cat.onchange=origin.onchange=list;list()
}
function edit(k,item){
 page('Eintrag');
 const field=add(box,'textarea');field.rows=4;field.maxLength=160;field.placeholder='Dein Text (max. 160 Zeichen)';field.value=item?.text||'';
 const author=add(box,'input');author.hidden=k!=='t';author.placeholder='Autor oder Quelle (optional)';author.maxLength=50;author.value=item?.author||'';
 add(box,'div','Kategorie auswählen oder eintragen').className='meta';
 const cat=categoryField(k,item?.category);
 add(box,'button','Speichern',()=>{
 if(!field.value.trim())return field.focus();
 const t=item||{id:uid(),mine:true,kind:k};t.text=field.value.trim();t.author=author.value.trim();t.category=cat.value.trim()||'Eigene';
 if(!item)s.own.unshift(t);repair(k);render();manage(k)
 }).className='primary';add(box,'button','Abbrechen',()=>manage(k))
}
function gallery(){
 page('Meine Fotos');add(box,'button','‹ Übersicht',settings);
 if(photos.length)check('Mitgelieferte Fotos anzeigen',!s.off.p,v=>{s.off.p=!v;background()});
 const input=add(box,'input');input.type='file';input.multiple=true;input.accept='image/*';
 input.onchange=async()=>{
 input.disabled=true;
 for(const f of Array.from(input.files))try{await upload(f)}catch{alert('Foto konnte nicht gespeichert werden. Bitte prüfe Format und Speicherplatz.')}
 if(modal.open&&input.isConnected)gallery()
 };
 for(const item of [...photos,...Array.from({length:10},(_,id)=>({id}))]){
 const row=add(box,'div');row.className='entry';
 const img=add(row,'img');img.alt='Hintergrund';
 if(item.blob){img.onload=()=>URL.revokeObjectURL(img.src);img.src=URL.createObjectURL(item.blob)}else img.src=item.id+'.jpg';
 add(row,'button','Anzeigen',()=>{background(item.id);modal.close()});
 if(item.blob)add(row,'button','Löschen',async()=>{
 if(!confirm('Dieses Foto löschen?'))return;
 await write('delete',item.id);photos=photos.filter(x=>x!==item);if(!photos.length)s.off.p=false;background();gallery()
 })
 }
}
function draw(k){
 const a=pool(k).map(t=>t.id);
 let free=a.filter(id=>!s.used[k]?.includes(id));
 if(!free.length){s.used[k]=[];free=a}
 s[k]=choose(free.filter(id=>id!==s[k]))||free[0];
 (s.used[k]??=[]).push(s[k]);
 if(k==='c')s.state=0;if(k==='d')s.funState=0;
}
function fit(){
 let size=Number(activeLook.size);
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
 $('spark').hidden=!!s.hideFun;
 $('spark').className=['','gold','filled'][s.funState];
 $('spark').setAttribute('aria-label','Lenk mich ab'+['',', angesehen',', erledigt'][s.funState]);
 $('next').disabled=pool('t').length<2&&pool('t').some(t=>t.id===s.t);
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
 modal.close();s.day=date();draw('t');draw('c');draw('d')
 }
 if(!s.d)draw('d');
 s.shape=nextShape(s.design.shapes,s.shape);paint(s.design,s.shape);
 background();render()
}
window.onresize=fit;
document.onvisibilitychange=()=>{if(!document.hidden&&!modal.open)start()};
setInterval(()=>{if(!document.hidden&&!modal.open&&s.day!==date())start()},10000);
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
 if(pool('c').length>1||!pool('c').some(t=>t.id===s.c))add(box,'button','Andere Challenge ↻',()=>{draw('c');challenge()})
}
$('heart').onclick=challenge;
function check(label,value,fn){
 const l=add(box,'label'),input=add(l,'input');input.type='checkbox';input.checked=value;l.append(' '+label);
 input.onchange=()=>{fn(input.checked);render()}
}
function settings(){
 page('Einstellungen');
 add(box,'button','Gestaltung  ›',designPage).className='designLink';
 add(box,'button','Datensicherung  ›',backupPage).className='backupLink';
 for(const [k,name] of Object.entries({p:'Meine Fotos',t:'Meine Gedanken',c:'Meine Challenges',d:'Lenk mich ab',f:'Meine Favoriten'})){
 add(box,'button',name+'  ›',()=>manage(k)).style.cssText='display:block;width:100%;text-align:left;margin:10px 0'
 }
 check('Lenk mich ab anzeigen',!s.hideFun,v=>s.hideFun=!v);
 check('Tageschallenge anzeigen',!s.hide,v=>s.hide=!v);
 add(box,'p','Tippe aufs Bild, um die Symbole aus- oder einzublenden. Ein gewechselter Gedanke bleibt bis morgen.');
 add(box,'p','Lichtblick · v0.5.1 · Deine Inhalte bleiben in diesem Browser auf diesem Gerät. Beim Löschen der Websitedaten gehen sie verloren.')
}
$('settings').onclick=settings;
function write(method,value){
 return new Promise((resolve,reject)=>{const tx=db.transaction('photos','readwrite');tx.oncomplete=resolve;tx.onabort=reject;tx.objectStore('photos')[method](value)})
}
async function upload(file){uploads++;try{await storePhoto(file)}finally{uploads--}}
async function storePhoto(file){
 const img=new Image();img.src=URL.createObjectURL(file);
 try{await img.decode()}finally{URL.revokeObjectURL(img.src)}
 const ratio=Math.min(1,1920/Math.max(img.width,img.height)),canvas=document.createElement('canvas');
 canvas.width=img.width*ratio;canvas.height=img.height*ratio;canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
 const blob=await new Promise(r=>canvas.toBlob(r,'image/jpeg',.88));if(!blob)throw Error();
 const item={id:crypto.randomUUID?.()||Date.now()+"-"+Math.random(),blob};await write('put',item);photos.unshift(item);background(item.id)
}
const photoKey=slot=>slot?key+'#photos-'+slot:key;
const req=indexedDB.open(photoKey(s.slot),1);
req.onupgradeneeded=()=>req.result.createObjectStore('photos',{keyPath:'id'});
req.onsuccess=()=>{db=req.result;db.transaction('photos').objectStore('photos').getAll().onsuccess=e=>{photos=e.target.result;ready=true;start()}};
req.onerror=()=>{start();alert('Fotospeicher nicht verfügbar.')};
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js');

function csvRows(data,sep){
 const rows=[];let row=[],cell='',quoted=false,closed=false;
 for(let i=0;i<data.length;i++){
 const ch=data[i];
 if(quoted){
 if(ch!=='"')cell+=ch;
 else if(data[i+1]==='"'){cell+='"';i++}
 else{quoted=false;closed=true}
 }else if(ch===sep||ch==='\n'){
 row.push(cell.trim());cell='';closed=false;
 if(ch==='\n'){rows.push(row);row=[]}
 }else if(closed&&ch.trim())throw Error('Unerwarteter Text nach einem Anführungszeichen.');
 else if(ch==='"'&&!cell.trim())quoted=true;
 else cell+=ch
 }
 if(quoted)throw Error('Ein schließendes Anführungszeichen fehlt.');
 row.push(cell.trim());rows.push(row);return rows
}
function parseImport(data,csv,k,category){
 data=data.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').trim();
 if(data.includes('\uFFFD'))throw Error('Bitte speichere die Datei als UTF-8.');
 const header=data.split('\n')[0];
 const rows=csv?csvRows(data,header.includes(';')?';':','):data.split('\n').map(line=>[line.trim()]);
 const cols=csv?rows.shift().map(x=>x.toLowerCase()):['text'];
 if(!cols.includes('text')||new Set(cols).size!==cols.length||cols.some(x=>!['text','kategorie','autor','quelle'].includes(x)))throw Error('Bitte prüfe die Kopfzeile. Beispiel: Text;Kategorie;Autor');
 const norm=x=>x.replace(/\s+/g,' ').toLowerCase();
 const seen=new Set(all().filter(t=>t.kind===k).map(t=>norm(t.text)));
 const items=[],bad=[];let duplicates=0;
 rows.forEach((row,i)=>{
 if(!row.some(Boolean))return;
 const value=name=>row[cols.indexOf(name)]||'';
 const text=value('text'),cat=value('kategorie')||category,author=value('autor')||value('quelle');
 if(!text||text.length>160||cat.length>35||author.length>50||row.length>cols.length){bad.push(i+(csv?2:1));return}
 if(seen.has(norm(text))){duplicates++;return}
 seen.add(norm(text));items.push({text,category:cat,author,id:uid(),kind:k,mine:true})
 });
 return {items,bad,duplicates}
}
function importPage(k){
 page(k==='t'?'Gedanken importieren':k==='d'?'Ablenkungen importieren':'Challenges importieren');
 add(box,'button','‹ Zurück',()=>manage(k));
 add(box,'p','TXT mit einem Text pro Zeile oder CSV mit Kopfzeile „Text;Kategorie;Autor“. Kategorie und Autor sind optional. Bitte UTF-8 verwenden.');
 add(box,'div','Kategorie für Zeilen ohne Angabe').className='meta';
 const cat=categoryField(k);
 const input=add(box,'input');input.type='file';input.accept='.txt,.csv';
 const area=add(box,'textarea');area.placeholder='Oder hier einen Text pro Zeile einfügen';area.rows=4;
 const preview=add(box,'div');
 const checkButton=add(box,'button','Vorschau',async()=>{
 preview.replaceChildren();
 try{
 const file=input.files[0];
 if(file&&file.size>2000000)throw Error('Bitte höchstens 2 MB pro Datei.');
 const result=parseImport(file?await file.text():area.value,file&&/\.csv$/i.test(file.name),k,cat.value.trim()||'Eigene');
 const {items,bad,duplicates}=result;
 add(preview,'p',items.length+' neu · '+duplicates+' doppelt · '+bad.length+' ungültig');
 if(bad.length)add(preview,'p','Ungültige Datensätze ab Dateianfang gezählt (max. 160 Zeichen Text, 35 Kategorie, 50 Autor) – '+bad.slice(0,20).join(', '));
 if(!items.length)return;
 for(const t of items.slice(0,4))add(preview,'p',t.category+' · '+t.text);
 add(preview,'button',items.length+' übernehmen',()=>{
 const old=s.own;s.own=items.concat(old);
 try{save()}catch{s.own=old;alert('Nicht genügend Speicher. Der Import wurde abgebrochen.');return}
 render();manage(k)
 }).className='primary'
 }catch(e){add(preview,'p',e.message)}
 });
 input.onchange=()=>{area.disabled=!!input.files.length;preview.replaceChildren()};
 cat.oninput=area.oninput=()=>preview.replaceChildren();
 box.append(preview)
}

const shapes={square:'Quadrat',oval:'Ellipse',sign:'Schild',frame:'Rahmen',paper:'Papier',bubble:'Sprechblase',arch:'Rundbogen',deco:'Art déco',bloom:'Blüte'};
const fonts={classic:['Klassisch','Georgia,serif'],clear:['Klar','system-ui,sans-serif'],book:['Buchschrift','Palatino,"Palatino Linotype","Book Antiqua",serif'],type:['Schreibmaschine','"Courier New",monospace'],italic:['Kursiv','Georgia,serif']};
const palettes={
 honey:['Honig','#fff7e6','#fae8c9','#432e1d','#996427'],
 sage:['Salbei','#f5faee','#dce9d5','#203e32','#53755e'],
 rose:['Rosenholz','#fff5f1','#f5dcd9','#522b39','#9c5860'],
 coast:['Meerglas','#f4fbfc','#d7ecf3','#193849','#386983'],
 night:['Nachtblau','#24374c','#142235','#fff5df','#efc783'],
 plum:['Pflaume','#50354d','#2e2035','#fff5eb','#f0c5a6']
};
const defaults=()=>({font:'classic',size:42,palette:'honey',opacity:100,ornament:'auto',shapes:Object.keys(shapes)});
s.design??=defaults();
let activeLook=s.design;
function systemColor(palette){
 const color=palettes[palette][2];
 $("systemColor").setAttribute("content",color);
 document.documentElement.style.setProperty("--system-color",color)
}
systemColor(s.design.palette);
function nextShape(list,current){
 return choose(list.filter(x=>x!==current))||list[0]
}
function paint(d,shape){
 activeLook=d;
 systemColor(d.palette);
 const [,light,dark,ink,accent]=palettes[d.palette];
 const alpha=Math.round(255*d.opacity/100).toString(16).padStart(2,'0');
 card.className=shape;
 card.style.fontFamily=fonts[d.font][1];
 card.style.fontStyle=d.font==='italic'?'italic':'normal';
 card.style.color=ink;
 card.style.setProperty('--top',light+alpha);
 card.style.setProperty('--bottom',dark+alpha);
 card.style.setProperty('--accent',accent);
 card.dataset.ornament=d.ornament;
 $('motif').textContent=({star:'✧  ✦  ✧',flower:'❧',heart:'♡'})[d.ornament]||'';
 fit()
}
function designPage(){
 const draft={...s.design,shapes:[...s.design.shapes]};
 let current=s.shape;
 function build(){
 page('Gestaltung');
 const actions=add(box,'div');actions.className='designActions';
 add(actions,'button','Vorschau',preview);
 add(actions,'button','Speichern',()=>{
 s.design=draft;s.shape=current;paint(draft,current);save();modal.close()
 }).className='primary';
 function menu(label,key,options){
 const l=add(box,'label',label);
 const field=selectField(l,label,options);field.value=draft[key];
 field.onchange=()=>draft[key]=field.value
 }
 menu('Schrift','font',Object.entries(fonts).map(([v,f])=>[v,f[0]]));
 function range(name,key,min,max,unit){
 const l=add(box,'label'),title=add(l,'span'),input=add(l,'input');
 input.type='range';input.min=min;input.max=max;input.value=draft[key];
 input.setAttribute('aria-label',name);
 input.oninput=()=>{draft[key]=Number(input.value);title.textContent=name+' · '+input.value+unit};input.oninput()
 }
 range('Maximale Schriftgröße','size',24,60,' px');
 add(box,'div','Bei langen Texten passt sich die Größe automatisch an.').className='meta';
 add(box,'strong','Farben');
 const swatches=add(box,'div');swatches.className='swatches';
 for(const [key,[label,a,b,c]] of Object.entries(palettes)){
 const btn=add(swatches,'button',label,()=>{
 draft.palette=key;
 for(const other of swatches.children)other.setAttribute('aria-pressed',String(other===btn))
 });
 btn.style.background='linear-gradient(130deg,'+a+','+b+')';btn.style.color=c;
 btn.setAttribute('aria-pressed',String(key===draft.palette))
 }
 range('Deckkraft der Karte','opacity',65,100,' %');
 menu('Verzierung','ornament',[['auto','Passend zur Form'],['branch','Zweig'],['star','Sterne'],['flower','Ranke'],['heart','Herz'],['none','Ohne']]);
 add(box,'strong','Kartenformen');
 add(box,'div','Eine Form bleibt fest. Bei mehreren wechselt die Form zufällig.').className='meta';
 const grid=add(box,'div');grid.className='shapeGrid';
 for(const [key,label] of Object.entries(shapes)){
 const button=add(grid,'button','',()=>{
 if(draft.shapes.includes(key)){
 if(draft.shapes.length===1)return;
 draft.shapes=draft.shapes.filter(x=>x!==key);
 if(current===key)current=draft.shapes[0]
 }else{draft.shapes.push(key);current=key}
 refresh()
 });
 button.value=key;
 add(button,'i').className='mini-'+key;add(button,'span',label);
 }
 function refresh(){for(const b of grid.children)b.setAttribute('aria-pressed',String(draft.shapes.includes(b.value)))}
 refresh();
 add(box,'button','Alle Formen',()=>{draft.shapes=Object.keys(shapes);refresh()});
 const solo=selectField(box,'Eine feste Form wählen',[['','Eine feste Form wählen …'],...Object.entries(shapes)]);solo.onchange=()=>{if(solo.value){current=solo.value;draft.shapes=[current];refresh();solo.value=''}};
 add(box,'p','Die Vorschau zeigt deinen aktuellen Tagesgedanken. Erst „Speichern“ übernimmt die Änderungen.');
 add(box,'button','Standard wiederherstellen',()=>{Object.assign(draft,defaults());current=s.shape;build()});
 add(box,'button','Abbrechen',settings)
 }
 function preview(){
 const pos=modal.scrollTop;
 modal.classList.add('preview');
 const bar=add(modal,'div');bar.className='previewBar';
 const back=add(bar,'button','‹ Gestaltung',exitPreview);
 const cycle=add(bar,'button','',()=>{
 current=draft.shapes[(draft.shapes.indexOf(current)+1)%draft.shapes.length];show()
 });
 function show(){paint(draft,current);cycle.textContent=shapes[current]+(draft.shapes.length>1?'  →':'');cycle.disabled=draft.shapes.length===1}
 function exitPreview(){
 modal.classList.remove('preview');bar.remove();paint(s.design,s.shape);
 modal.oncancel=modal.onclose=null;modal.scrollTop=pos;actionsFocus()
 }
 function actionsFocus(){if(modal.open)box.querySelector('button').focus({preventScroll:true})}
 modal.oncancel=e=>{e.preventDefault();exitPreview()};
 modal.onclose=exitPreview;show();back.focus()
 }
 build()
}

// Eine Datei mit Kopfzeile, Prüfsummen, JSON und unveränderten JPEG-Daten.
const utf8=new TextEncoder();
const marker='LICHTBLICK-1\n';
function requireValid(value){
 if(!value)throw Error('Die Datei ist unvollständig, beschädigt oder hat ein anderes Format.')
}
async function digest(blob){
 const bytes=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer());
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
}
function summary(data,n){
 const thoughts=data.own.filter(t=>t.kind==='t').length;
 return [thoughts+' eigene Gedanken',data.own.filter(t=>t.kind==='c').length+' eigene Challenges',data.own.filter(t=>t.kind==='d').length+' eigene Ablenkungen',n+' eigene Fotos',data.fav.length+' Favoriten','Farbwelt „'+palettes[data.design.palette][0]+'“'].join(' · ')
}
function checkState(data){
 const arr=Array.isArray, str=x=>typeof x==='string', flag=x=>x===undefined||typeof x==='boolean';
 const option=(obj,x)=>str(x)&&Object.hasOwn(obj,x);
 requireValid(data&&arr(data.own)&&arr(data.fav)&&data.design&&data.off&&data.used&&data.excluded);
 const map=new Map(library.map(x=>[x.id,x.kind]));
 for(const t of data.own){
 requireValid(t&&str(t.id)&&t.id&&!map.has(t.id)&&t.mine===true&&['t','c','d'].includes(t.kind)&&str(t.text)&&t.text.trim()&&t.text.length<=160&&str(t.category)&&t.category.length<=35&&(t.author===undefined||str(t.author)&&t.author.length<=50));
 map.set(t.id,t.kind)
 }
 if(data.d===undefined){
 data.excluded.d=[];data.used.d=[];data.funState=0;
 data.d=choose(library.filter(t=>t.kind==='d')).id
 }
 requireValid(flag(data.hideFun)&&[0,1,2].includes(data.funState));
 for(const k of ['t','c','d']){
 requireValid(map.get(data[k])===k&&flag(data.off[k])&&arr(data.used[k])&&data.used[k].every(str)&&arr(data.excluded[k])&&data.excluded[k].every(str));
 requireValid([...data.own,...library].some(t=>t.kind===k&&(!data.off[k]||t.mine)&&!data.excluded[k].includes(t.category)))
 }
 const d=data.design;
 requireValid(flag(data.hide)&&flag(data.off.p)&&data.fav.every(id=>map.get(id)==='t')&&[0,1,2].includes(data.state)&&str(data.day)&&Number.isFinite(Date.parse(data.day)));
 requireValid(option(fonts,d.font)&&option(palettes,d.palette)&&Number.isInteger(d.size)&&d.size>=24&&d.size<=60&&Number.isInteger(d.opacity)&&d.opacity>=65&&d.opacity<=100);
 requireValid(['auto','branch','star','flower','heart','none'].includes(d.ornament)&&arr(d.shapes)&&d.shapes.length&&d.shapes.every(x=>option(shapes,x))&&d.shapes.includes(data.shape))
}
async function packBackup(state,images){
 const data=JSON.parse(JSON.stringify(state));delete data.slot;
 checkState(data);
 const entries=[];
 for(const p of images)entries.push({id:p.id,size:p.blob.size,hash:await digest(p.blob)});
 const meta=new Blob([JSON.stringify({created:new Date().toISOString(),data,entries})]);
 const prefix=marker+String(meta.size).padStart(10,'0')+await digest(meta);
 return new Blob([utf8.encode(prefix),meta,...images.map(p=>p.blob)],{type:'application/octet-stream'})
}
async function decodePhoto(blob){
 const image=new Image();image.src=URL.createObjectURL(blob);
 try{await image.decode();requireValid(image.naturalWidth<=1920&&image.naturalHeight<=1920)}
 finally{URL.revokeObjectURL(image.src)}
}
async function unpackBackup(file,verify=decodePhoto){
 const header=marker.length+74;
 const prefix=await file.slice(0,header).text();
 requireValid(prefix.startsWith(marker));
 const length=Number(prefix.slice(marker.length,marker.length+10));
 requireValid(Number.isSafeInteger(length)&&length>0&&length<=32*1024*1024&&header+length<=file.size);
 const meta=file.slice(header,header+length);
 requireValid(await digest(meta)===prefix.slice(-64));
 const {created,data,entries}=JSON.parse(await meta.text());
 requireValid(typeof created==='string'&&Number.isFinite(Date.parse(created))&&Array.isArray(entries));
 checkState(data);
 const images=[],ids=new Set();
 let offset=header+length;
 for(const entry of entries){
 const {id,size,hash}=entry;
 requireValid(typeof id==='string'&&id&&!ids.has(id)&&Number.isSafeInteger(size)&&size>0&&size<=32*1024*1024&&offset+size<=file.size);
 const blob=file.slice(offset,offset+size,'image/jpeg');
 requireValid(await digest(blob)===hash);
 await verify(blob);ids.add(id);images.push({id,blob});offset+=size
 }
 requireValid(offset===file.size);
 requireValid(ids.has(data.photo)||Number.isInteger(data.photo)&&data.photo>=0&&data.photo<10);
 return {created,data,images}
}
function stagePhotos(name,images){
 return new Promise((resolve,reject)=>{
 const open=indexedDB.open(name,1);
 open.onupgradeneeded=()=>open.result.createObjectStore('photos',{keyPath:'id'});
 open.onerror=()=>reject(open.error);
 open.onsuccess=()=>{
 const next=open.result;
 try{
 const tx=next.transaction('photos','readwrite');
 tx.onabort=()=>{next.close();reject(tx.error)};
 tx.oncomplete=()=>resolve(next);
 const store=tx.objectStore('photos');
 for(const image of images)store.add(image)
 }catch(err){next.close();reject(err)}
 }
 })
}
async function restoreBackup({data,images},stage=stagePhotos){
 const slot=uid(),name=photoKey(slot),old=db;
 let next;
 restoring=true;
 try{
 next=await stage(name,images);
 if(!currentVersion())throw Error('Stand geändert');
 const restored={...data,slot};
 localStorage.setItem(key,JSON.stringify(restored));
 for(const k of Object.keys(s))delete s[k];
 Object.assign(s,restored);db=next;photos=images
 }catch(err){
 next?.close();indexedDB.deleteDatabase(name);throw err
 }finally{restoring=false}
 old.close();indexedDB.deleteDatabase(old.name)
}
function backupPage(){
 page('Datensicherung');
 add(box,'button','‹ Übersicht',settings);
 if(!ready||uploads||!crypto.subtle||!currentVersion()){
 add(box,'p','Die Sicherung benötigt HTTPS und einen verfügbaren Fotospeicher. Warte gegebenenfalls, bis alle Fotos geladen sind.');return
 }
 add(box,'p',summary(s,photos.length)).className='backupInfo';
 add(box,'p','Die Datei enthält deine persönlichen Inhalte und Einstellungen im Klartext. Bewahre sie an einem privaten Ort auf.');
 const exportButton=add(box,'button','Sicherung erstellen',async()=>{
 exportButton.disabled=true;output.replaceChildren();output.textContent='Sicherung wird erstellt …';
 try{
 const file=await packBackup(s,photos.slice());
 const url=URL.createObjectURL(file);
 output.replaceChildren();
 const link=add(output,'a','Datei speichern · '+(file.size/1048576).toFixed(2).replace('.',',')+' MB');
 link.href=url;link.download='Lichtblick-'+new Date().toISOString().slice(0,19).replace(/:/g,'-')+'.lichtblick';
 const release=()=>URL.revokeObjectURL(url);
 modal.addEventListener('close',release,{once:true});
 add(output,'p','Prüfe nach dem Speichern, ob die Datei in deinen Downloads oder in „Dateien“ liegt.')
 }catch{output.textContent='Sicherung fehlgeschlagen. Prüfe Speicherplatz und Daten.'}
 finally{exportButton.disabled=false}
 });
 exportButton.className='primary';
 const output=add(box,'div');output.className='backupOutput';
 add(box,'h3','Wiederherstellen');
 add(box,'p','Wähle eine .lichtblick-Datei. Du siehst zuerst eine Vorschau. Schließe vor dem Ersetzen andere Lichtblick-Fenster.');
 const input=add(box,'input');input.type='file';input.setAttribute('aria-label','Sicherungsdatei auswählen');
 const preview=add(box,'div');preview.setAttribute('aria-live','polite');
 input.onchange=async()=>{
 preview.replaceChildren();const file=input.files[0];if(!file)return;
 input.disabled=true;preview.textContent='Datei und Fotos werden geprüft …';
 try{
 const result=await unpackBackup(file);
 preview.replaceChildren();
 add(preview,'strong','Sicherung vom '+new Date(result.created).toLocaleString('de-DE'));
 add(preview,'p',summary(result.data,result.images.length)).className='backupInfo';
 add(preview,'p','Beim Wiederherstellen werden alle aktuellen Einträge, Fotos, Favoriten und Einstellungen ersetzt. Sichere deinen jetzigen Stand vorher separat.');
 add(preview,'button','Stand ersetzen',async()=>{
 if(!confirm('Diese Sicherung übernehmen und den aktuellen Stand vollständig ersetzen?'))return;
 modal.inert=true;modal.oncancel=e=>e.preventDefault();
 try{await restoreBackup(result)}
 catch{alert('Wiederherstellung fehlgeschlagen. Der bisherige Stand bleibt erhalten. Prüfe den freien Speicherplatz.');return}
 finally{modal.inert=false;modal.oncancel=null}
 modal.close();
 if(s.day!==date())start();
 else{paint(s.design,s.shape);background(s.photo);render()}
 alert('Deine Sicherung wurde wiederhergestellt.')
 }).className='primary'
 }catch{preview.textContent='Die Datei konnte nicht geprüft werden. Wähle eine vollständige Lichtblick-Sicherung. Dein Stand bleibt unverändert.'}
 finally{input.disabled=false}
 }
}

function distract(){
 s.funState||=1;render();page('Lenk mich ab');
 add(box,'blockquote',get(s.d).text);
 add(box,'button',s.funState===2?'Haken entfernen':'Erledigt ✓',()=>{
 s.funState=s.funState===2?1:2;render();modal.close()
 }).className='primary';
 if(pool('d').some(t=>t.id!==s.d))add(box,'button','Andere Idee ↻',()=>{draw('d');distract()})
}
$('spark').onclick=distract;
function funCSV(){
 const cell=v=>'"'+v.replaceAll('"','""')+'"';
 return '\uFEFFText;Kategorie\r\n'+s.own.filter(t=>t.kind==='d').map(t=>[t.text,t.category].map(cell).join(';')).join('\r\n')
}
function exportFun(){
 const link=document.createElement('a');
 link.download='Lichtblick-Ablenkungen.csv';
 link.href=URL.createObjectURL(new Blob([funCSV()],{type:'text/csv;charset=utf-8'}));
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
