import {cast,bios,episodes,goods} from './catalog.js'
const $=s=>document.querySelector(s)
const groups=[['角色',cast],['剧本线',episodes],['产品与货品',goods]]
const records=[...cast,...episodes,...goods]
const byId=id=>records.find(r=>r[0]===id)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const md=s=>esc(s).split(/\n+/).map(t=>t.trim()).filter(Boolean).map(t=>{
 if(t.startsWith('!['))return ''
 if(/^\*\*.+\*\*$/.test(t))return '<h3>'+t.slice(2,-2)+'</h3>'
 return '<p'+(t.includes('　')?' class="line"':'')+'>'+t.replace(/^[-] /,'• ').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')+'</p>'
}).join('')
const photo=(file,alt)=>'<img src="drama/art/'+file+'.webp" alt="'+esc(alt)+'">'
const pic=(file,alt)=>'<button class="pic" data-pic="'+file+'" aria-label="放大'+alt+'">'+photo(file,alt)+'<span>⤢</span></button>'
const art=(name,label)=>'<figure>'+pic(name,label)+'<figcaption>'+label+'<a download href="drama/'+name+'.png">下载原图 ↓</a></figcaption></figure>'
const chip=id=>'<a class="chip" href="#'+id+'">'+byId(id)[1]+' ↗</a>'
const links=ids=>'<div class="chips">'+ids.split(' ').map(chip).join('')+'</div>'
const idOf=()=>location.hash.slice(1)
const key=id=>'drama:christmas:v1:'+id
const saved=id=>{try{return localStorage.getItem(key(id))||''}catch{return ''}}
const part=(title,html)=>'<section><h3>'+title+'</h3>'+html+'</section>'
const seq=i=>'EP '+String(i+1).padStart(2,'0')
const prose=s=>'<div class="prose">'+md(s)+'</div>'
const imgs=['tk2000-angle','tk2000-front','ac-panel','dc-panel']
const names=['斜角','正面','交流面板','直流面板']
let scripts,book,timer,outline
function toast(msg){$('#toast').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',1900)}
function row(r,i,group,current){
 const [id,title,subtitle,role,image]=r
 let icon=group===1?'<em>'+seq(i)+'</em>':image?'<div class="thumb '+(group?'object':'portrait')+'">'+photo(image,'')+'</div>':'<i>'+(group===0?title[0]:'▱')+'</i>'
 return '<a class="row" href="#'+id+'" '+(r===current?'aria-current="page"':'')+'>'+icon+'<div><b>'+title+'</b><small>'+(group===0?subtitle+' · '+role:subtitle)+'</small></div></a>'
}
function show(){
 const overview=idOf()==='story'
 const current=overview?episodes[0]:byId(idOf())||cast[0], [id,title,sub,role,img,lead,profile,want,arc,friends]=current
 const group=groups.findIndex(([,a])=>a.includes(current)),[label,rows]=groups[group],index=rows.indexOf(current)
 document.title=title+' · 短剧工作台'
 $('#tabs').innerHTML=groups.map(([name,a],i)=>'<a '+(group===i?'aria-current="true"':'')+' href="#'+(i===1?'story':a[0][0])+'">'+name+' <small>'+a.length+'</small></a>').join('')
 $('#list').innerHTML='<h2>'+['角色档案','分集剧本','货品与道具'][group]+'</h2><div class="rows">'+(group===1?'<a class="row" href="#story" '+(overview?'aria-current="page"':'')+'><em>ALL</em><div><b>全季故事线</b><small>人物弧线与后续选题</small></div></a>':'')+rows.map((r,i)=>row(r,i,group,overview?null:current)).join('')+'</div>'
 let body='',side='',copy='',meta=''
 const noteId=overview?'story':id, heading=overview?'全季故事线':title
 if(overview){
  document.title='全季故事线 · 短剧工作台'
  meta='圣诞季　/　系列提案'
  copy=outline.split('\n').slice(1).join('\n').trim()
  body='<p class="lead">'+esc(copy.split('\n')[0])+'</p>'+art('00-Cast','圣诞季 · 主角组')+prose(copy.slice(copy.indexOf('\n')))
  side=part('分集剧本',episodes.map((e,i)=>'<a class="appear" href="#'+e[0]+'"><em>'+seq(i)+'</em>'+e[1]+'</a>').join(''))+part('主角',links('pip june scout'))+part('主推货品',links('tk2000'))
 }else if(group===0){
  meta=sub+'　/　'+role
  copy=book.find(b=>b.startsWith(title+'　'))?.split('\n').slice(1).join('\n')||bios[id]
  if(id==='june')copy=copy.replace('**'+lead+'**','')
  const traits=profile.split(' / ').map(t=>'<span>'+t+'</span>').join('')
  body='<p class="lead">'+lead+'</p>'+(img?art(img,title+' · 三视图与表情'):'')+prose(copy)
  side=part('人物设定','<div class="chips">'+traits+'</div><p>'+want+'。'+arc+'</p>')+part('人物关系',links(friends))
  body+=art('00-Cast','主角组 · 身高与道具参考')
  if(id==='june')body+=art('05-June','试戏 · 那张空椅子')+prose(book.find(b=>b.startsWith('试戏')).split('\n').slice(1).join('\n'))
  if(id==='scout'||id==='pip')body+=art('04-Scarf','试戏 · 红围巾')
 }else if(group===1){
  meta=seq(index)+'　/　圣诞季'
  copy=scripts[index].split('\n').slice(1).join('\n')
  body='<p class="lead">'+sub+'</p>'+(profile?art(profile,index===3?'红围巾':'那张空椅子'):'')+prose(copy)
  side=part('出场角色',links(role))+part('产品与道具',links(img))+part('连续性','<p>'+lead+'</p>')
  body+='<div class="turn">'+(index?'<a href="#'+rows[index-1][0]+'">← 上一集</a>':'<span></span>')+(index<5?'<a href="#'+rows[index+1][0]+'">下一集 →</a>':'<a href="#ep1">回到片头 ↑</a>')+'</div>'
 }else{
  meta=sub+'　/　'+role
  copy=lead+'\n\n'+profile
  body='<p class="lead">'+lead+'</p>'
  if(id==='tk2000'){
   body+='<div id="product">'+pic(img,title)+'</div><div class="views">'+imgs.map((f,i)=>'<button data-view="'+i+'" aria-pressed="'+(i===0)+'">'+photo(f,'')+names[i]+'</button>').join('')+'</div>'
   side=part('产品资料','<b>ZAPTURAL</b><p>TK-2000 · 12 V / 2,000 W</p><a class="out" href="https://zaptural.com/zt-tk-series/" target="_blank" rel="noopener">官网规格与资料 ↗</a><a id="original" class="out" download href="drama/art/tk2000-angle.webp">下载当前产品图 ↓</a>')
  }else if(img)body+=art(img,'出场参考 · '+title)
  body+=prose(profile)
 }
 if(group!==1){
  let scenes=episodes.map((e,i)=>e[group===0?3:4].split(' ').includes(id)?'<a class="appear" href="#'+e[0]+'"><em>'+seq(i)+'</em>'+e[1]+'</a>':'').join('')
  side+=part(group?'关联剧集':'出场集数',scenes)
 }
 $('#detail').innerHTML='<div class="cap"><span>'+meta+'</span><button id="copy">复制'+['设定','剧本','说明'][group]+'</button></div><h2>'+heading+'</h2>'+body
 $('#related').innerHTML=side+part('<label for="memo">制作笔记</label>','<textarea id="memo" rows="4" placeholder="记录'+heading+'的修改意见…"></textarea><small id="state">仅保存在本机，可从下载资料导出</small>')
 const memo=$('#memo')
 memo.value=saved(noteId)
 memo.oninput=()=>{try{localStorage.setItem(key(noteId),memo.value);$('#state').textContent='已保存到本机'}catch{$('#state').textContent='未能保存，请手动复制'}}
 $('#copy').onclick=async()=>{
  const text=heading+' · '+meta+'\n'+(group===0?lead+'\n'+profile+' · '+want+' · '+arc+'\n':'')+copy.trim()
  try{await navigator.clipboard.writeText(text);toast('已复制 '+heading)}catch{dialog('<textarea readonly rows="10">'+esc(text)+'</textarea>');$('#preview textarea').select()}
 }
 const active=$('.row[aria-current]')
 $('.rows').scrollLeft=active.offsetLeft-$('.rows').offsetLeft-12
 window.scrollTo(0,0)
}
function dialog(html){$('#preview div').innerHTML=html;$('#preview').showModal()}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.pic){
  const f=b.dataset.pic
  dialog('<img alt="'+b.getAttribute('aria-label').slice(2)+'" src="drama/'+(imgs.includes(f)?'art/'+f+'.webp':f+'.png')+'">')
 }
 if(b.dataset.view!==undefined){
  const i=Number(b.dataset.view)
  $('#product').innerHTML=pic(imgs[i],names[i])
  document.querySelectorAll('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el===b))
  $('#original').href='drama/art/'+imgs[i]+'.webp'
 }
})
$('#files').onclick=()=>$('#downloads').showModal()
$('#notes').onclick=()=>{
 const txt=[['story','全季故事线'],...records].filter(r=>saved(r[0]).trim()).map(r=>'## '+r[1]+'\n'+saved(r[0])).join('\n\n')
 if(!txt){toast('还没有制作笔记');$('#downloads').close();return}
 const a=document.createElement('a');a.download='圣诞季制作笔记.md'
 a.href=URL.createObjectURL(new Blob([txt],{type:'text/markdown'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
}
async function read(f){
 const res=await fetch('drama/'+f+'.md')
 if(!res.ok)throw Error(f)
 return (await res.text()).split(/^## /m).slice(1)
}
try{
 ;[scripts,book,outline]=await Promise.all([read('圣诞季剧本'),read('角色设定与试戏'),fetch('drama/系列提案.md').then(r=>{if(!r.ok)throw Error('提案');return r.text()})])
 if(scripts.length!==6||book.length!==5)throw Error('格式有误')
 show()
 window.addEventListener('hashchange',show)
}catch(e){$('#detail').innerHTML='资料加载失败，<a href="drama.html">重新加载</a> 或下载原稿。';console.error(e)}
