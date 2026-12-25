// Embedded in studio.html beside the existing React runtime and live catalogue.
// The key is the Skill attached to the case. Case IDs differ on local and Notion devices.
// A cue's last argument lists existing marks to seek to in the selected video, if present.
const workflowStudio = (() => {
  const product = (text, marks) => ({field:'benefit', label:'产品卖点与功能', text, marks})
  const sound = text => ({field:'sound',label:'背景音效',text})
  const idea = (label, text, marks) => ({field:'idea',label,text,marks})
  const recipes = {
    'product-pov-video': [
      product('逆变器给车尾电视供电。先拍插头接入，再从两位球迷身后拍到电视里的比赛。', ['插头','车尾电视']),
      sound('插头咔哒一声，球场声从电视里传来。射门前压低环境声，进球时放出两人的欢呼。'),
      idea('球迷视角 · 球进了，椅子也倒了','我盯着球门，球一进就举拳。折椅突然一沉，镜头跟着往下一掉。抬头一看，比赛还在播，朋友已经笑弯了腰。',['车尾电视','折椅','表情']),
      idea('球迷视角 · 错过绝杀','我刚扭头看朋友，电视里就爆出欢呼。赶紧回头，朋友已经举起双手，只剩我在等回放。',['同伴','表情'])
    ],
    'video-motion-polish': [
      product('球迷离开座位时，车尾电视仍在播球赛。用持续亮着的屏幕交代户外供电。',['车尾电视']),
      sound('先听到欢呼，紧跟一声椅架轻响，最后留出同伴的笑声。'),
      idea('球迷反应 · 慢半拍','两人一起举拳，一把椅子往下折。旁边的人还在庆祝，过了半拍才低头找朋友。',['举拳','折椅','手掌','视线','椅架'])
    ],
    'visual-product-story': [
      product('接通电源，让电视从黑屏变成正在播放的画面。镜头拉开，带到逆变器和电池。',['逆变器','电视','供电箭头','供电方向']),
      sound('茶水落杯的声音在前，电视亮起后，海浪声从房间另一头传来。'),
      idea('猫比人先发现','杯子还没放下，猫先朝电视转了转耳朵。顺着它的视线切过去，屏幕已经亮了。',['白瓷杯','电视','猫'])
    ],
    'power-demo-breakdown': [
      product('用三个动作展示供电过程。接好电池，插入电视插头，按下遥控器，电视亮起。',['电池线','外接电池','插头','交流插头','遥控器','电视']),
      sound('保留插头入座和按键声。电视一亮，接入现场的比赛声。'),
      idea('抢先开球','人还在低头找遥控器，猫已经坐在电视前。开球哨一响，两双眼睛一起转向屏幕。',['电视','前景的猫'])
    ],
    'camp-product-video': [
      product('从开箱拍到接线，再让营灯照亮桌面。收尾时让电源、接线和营灯同框。',['包装箱','接口','营灯','俯拍全景']),
      sound('撕开封条，纸箱擦过木桌，插头落位，远处有风吹树叶的声音。'),
      idea('营灯揭晓晚餐','天色暗下来，只看见手在摸索开关。灯一亮，桌边的朋友已经端着盘子等开饭了。',['营灯','俯拍全景'])
    ],
    'camp-ad-remix': [
      product('用逆变器的插头和指示灯交代营地用电，再带到亮着的营灯和正在准备晚餐的人。',['前景 · 接线','前景接线','指示灯','逆变器']),
      sound('远处的海浪声垫底，近处听到烤翅滋滋作响和烤夹轻碰烤架。'),
      idea('最后一只烤翅','烤夹伸向最后一只鸡翅，画外又伸进一双筷子。两个人同时停手，抬眼对视。',['中景 · 烤夹','烤夹','人物 · 视线','视线'])
    ],
    'live-product-dance': [
      product('老板手持逆变器，转身时保持机身正面朝向镜头。最后停一拍，露出插座和面板。',['机身正面','插座','产品正面']),
      sound('无声预演可保持静音。需要现场感时，加入仓库底噪和脚步声。'),
      idea('老板突然定格','老板正跟着节奏换步，镜头一靠近就停住，郑重把插座转向观众。镜头退回，他接着跳。',['换脚','握点','插座','收尾'])
    ],
    'cinematic-color-grade': [
      product('用电视画面和亮着的台灯交代室内用电。暖光下保留白色机身的颜色与轮廓。',['白色机身','台灯']),
      sound('瓷杯落在木桌上，留一点室内回响，再接电视里的海浪声。'),
      idea('茶室里的海边','先让观众听见浪声，画面只见茶汤轻晃。镜头拉远，才发现海在电视里。',['白瓷杯','台灯'])
    ],
    'product-cgi-reveal': [
      product('沿供电路径展示电池、逆变器和交流输出，切到独立遥控器，再用台灯亮起交代结果。',['直流电源','遥控屏','交流插头','台灯']),
      sound('机身转动时铺轻微风声，插头接合时给一个短促的卡扣声，亮灯后让环境安静下来。'),
      idea('跟着电走','镜头贴着线缆向前，钻出插座后跟到灯罩。切回全景，让台灯照出刚才经过的整条线路。',['交流插头','台灯'])
    ]
  }
  // Preserve the existing API contract and plain-text notes. Only a complete pair of
  // labelled fields at the very start of a note belongs to the workflow editor.
  const first='【产品卖点与功能】', second='【高级元素】', tail='【制作备注】'
  const escapeLine = text => text.replaceAll('\\','\\\\').replaceAll('\n','\\n').replaceAll('\r','\\r')
  const unescapeLine = text => text.replace(/\\([\\nr])/g,(_,x)=>x==='n'?'\n':x==='r'?'\r':x)
  // Existing plans keep the same fields. Extra choices live in a separate labelled
  // line within the workflow notes, leaving a user's free-form memo untouched.
  const parts=window.videoParts
  const marker='【画面替换】'
  function splitMemo(raw) {
    if(raw.startsWith(marker)&&raw.includes('\n')){
      try{
        const obj=JSON.parse(raw.slice(marker.length,raw.indexOf('\n')))
        if(obj&&typeof obj==='object'&&!Array.isArray(obj))return {picks:obj,memo:raw.slice(raw.indexOf('\n')+1)}
      }catch{}
    }
    return {picks:{},memo:raw}
  }
  function clipOf(plan,data){return data.clips.find(c=>plan.主视频?.includes(c.id))}
  function picksOf(plan,path){
    const defs=parts.fields(path),selected=parts.valid(read(plan).picks,defs)
    for(const {name} of defs)if(parts.core.includes(name)){
      const value=plan[name]
      if(value&&selected[name]?.[0]!==value)selected[name]=[value]
      if(!value)delete selected[name]
    }
    return selected
  }
  function cookingSound(food='烤翅',tool='烤夹'){
    return recipes['camp-ad-remix'].find(x=>x.field==='sound').text.replace('烤翅',()=>food).replace('烤夹',()=>tool)
  }
  function applyPicks(plan,selected,path){
    const updates={},old=picksOf(plan,path),fields=read(plan)
    for(const name of parts.core){
      if(old[name]||selected[name])updates[name]=selected[name]?.[0]||''
    }
    // Refresh only untouched food wording supplied by this workflow.
    const before=old.食物?.[0]||'烤翅',after=selected.食物?.[0]||'烤翅'
    if(fields.sound===cookingSound(before,old.厨具?.[0]))updates.声音=cookingSound(after,selected.厨具?.[0])
    updates.备注=encode({...fields,picks:selected})
    return updates
  }
  function VisualChoices({plan,clip,change}){
    const path=clip?.视频地址,root=H.useRef(),latest=H.useRef(),sync=H.useRef()
    latest.current={plan,change}
    H.useLayoutEffect(()=>{
      if(!parts||!path||!root.current)return
      sync.current=parts.picker(root.current,path,picksOf(plan,path),next=>{
        const current=latest.current
        current.change(applyPicks(current.plan,next,path))
      },plan.方案名)
    },[path,plan.方案编号])
    H.useLayoutEffect(()=>{if(parts)sync.current?.(picksOf(plan,path))},[plan,path])
    if(!parts?.fields(path).length)return null
    return <div ref={root}/>
  }
  function breakdown(plan,data){
    const path=clipOf(plan,data)?.视频地址
    if(!parts)return {}
    const picked=picksOf(plan,path)
    const stored=read(plan).picks||{}
    for(const [k,v] of Object.entries(stored))if(!parts.core.includes(k)&&Array.isArray(v)&&v.length&&!picked[k])picked[k]=v
    return picked
  }
  function choiceText(plan,data) {
    return Object.entries(breakdown(plan,data)).filter(([k,v])=>!parts.core.includes(k)||v.length>1)
      .map(([k,v])=>[k,v.join(' / ')])
  }
  function read(plan) {
    const raw=plan.备注 || '', lines=raw.split('\n')
    const sound=plan.声音 || ''
    if (!lines[0].startsWith(first) || !lines[1]?.startsWith(second) || !lines[2]?.startsWith(tail))
      return {benefit:'',sound,idea:'',memo:raw}
    return {benefit:unescapeLine(lines[0].slice(first.length)), sound, idea:unescapeLine(lines[1].slice(second.length)),...splitMemo(lines.slice(2).join('\n').slice(tail.length))}
  }
  function encode({benefit,idea,memo,picks={}}) {
    if(Object.keys(picks).length)return [first+escapeLine(benefit),second+escapeLine(idea),tail+marker+JSON.stringify(picks),memo].join('\n')
    return benefit||idea ? [first+escapeLine(benefit),second+escapeLine(idea),tail+memo].join('\n') : memo
  }
  // The chair study shares the game-day reference. Keep its original case/clip
  // relations for editing, old links and saved Notion plans, but show one workflow.
  function pair(data){
    const main=data?.cases.find(x=>String(x.案例编号)==='3'&&x.Skill==='product-pov-video')
    const edit=data?.cases.find(x=>String(x.案例编号)==='4'&&x.Skill==='video-motion-polish')
    return main&&edit ? [main,edit] : []
  }
  function entries(data){
    const [,edit]=pair(data)
    return data?.cases.filter(x=>x!==edit)||[]
  }
  function primary(data,entry){
    const [main,edit]=pair(data)
    return edit&&entry===edit ? main : entry
  }
  function versions(data,entry,plan){
    if(!data||!entry)return []
    const both=pair(data)
    if(!both.includes(entry))return data.clips.filter(x=>fo(x,entry.id))
    const result=[],seen=new Map()
    for(const row of both)for(const clip of data.clips){
      if(!fo(clip,row.id))continue
      const key=clip.角色+'|'+(clip.视频地址||clip.id)
      if(!seen.has(key)){seen.set(key,result.length);result.push(clip)}
      else if(plan?.主视频?.includes(clip.id))result[seen.get(key)]=clip
    }
    return result.sort((x,y)=>Number(x.角色==='参考')-Number(y.角色==='参考'))
  }
  function clipLabel(data,entry,clip){
    const [main,edit]=pair(data)
    const isEdit=edit&&fo(clip,edit.id)
    const owner=isEdit?edit:main&&fo(clip,main.id)?main:entry
    const label=clip.版本.replace(owner.名字+' · ','')
    return isEdit&&clip.角色!=='参考'?edit.名字+' · '+label:label
  }
  function fromLink(data,entry,path){
    const clip=path&&versions(data,entry).find(x=>x.角色!=='参考'&&[x.视频地址,x.视频地址?.replace(Ji,'').replace(/\.mp4$/,'')].includes(path))||Qi(data,entry)
    const owner=clip&&data.cases.find(x=>fo(clip,x.id))||entry
    const plan={...Qd(owner,clip),方案名:Ne(primary(data,owner))+' · 新组合'}
    const selected=parts?.linked(clip?.视频地址)
    return selected&&Object.keys(selected).length?{...plan,...applyPicks(plan,selected,clip.视频地址)}:plan
  }
  function switchClip(data,id){
    const clip=data.clips.find(x=>x.id===id)
    return {主视频:[id],来源案例:[clip.所属案例[0]]}
  }
  function defaults(entry) {
    const items=recipeOf(entry)
    const benefit=items.find(item=>item.field==='benefit')?.text||''
    const sound=items.find(item=>item.field==='sound')?.text||''
    return benefit||sound ? {声音:sound,备注:encode({benefit,idea:'',memo:''})} : {}
  }
  const groupKey = entry => JSON.stringify([entry.大类||'B2C',entry.视频类型||'其他'])
  function groups(entries) {
    const map=new Map()
    for(const [family,name,order] of Vd.groups)
      map.set(JSON.stringify([family,name]), {family,name,order,entries:[]})
    for(const entry of entries){
      const key=groupKey(entry)
      if(!map.has(key))map.set(key,{family:entry.大类||'B2C',name:entry.视频类型||'其他',order:[],entries:[]})
      map.get(key).entries.push(entry)
    }
    return [...map].filter(([,group])=>group.entries.length).map(([key,group])=>{
      const rank=e=>{const index=group.order.indexOf(Number(e.案例编号));return index<0?Infinity:index}
      return {...group,key,entries:group.entries.sort((a,b)=>rank(a)-rank(b))}
    })
  }
  const category = entry=>entry?.视频类型||'其他'
  const recipeOf = entry=>Array.isArray(recipes[entry.Skill])?recipes[entry.Skill]:[]
  function Picker({data,entry,plan,busy,start,open,copy,download,create}){
    const active=primary(data,entry), options=groups(entries(data)), current=options.find(x=>x.key===groupKey(active))
    return <div className="flowbar">
      <div className="pickers">
        <label>Workflow 种类
          <select aria-label="Workflow 种类" value={current.key} disabled={busy}
            onChange={e=>start(options.find(x=>x.key===e.target.value).entries[0])}>
            {options.map(x=><option key={x.key} value={x.key}>{x.name} · {x.family}</option>)}
          </select>
        </label>
        <span className="flow-next" aria-hidden="true">›</span>
        <label>具体 Workflow
          <select aria-label="具体 Workflow" value={active.id} disabled={busy} onChange={e=>start(current.entries.find(x=>x.id===e.target.value))}>
            {current.entries.map(x=><option key={x.id} value={x.id}>{Ne(x)}</option>)}
          </select>
        </label>
      </div>
      <div className="archives">
        <label>已保存方案
          <select aria-label="已保存方案" value={plan.id||''} disabled={busy} onChange={e=>open(data.plans.find(x=>x.id===e.target.value))}>
            {!plan.id&&<option value="" disabled>查看已保存方案（{data.plans.length}）</option>}
            {data.plans.map(x=><option key={x.id} value={x.id}>{x.方案名}</option>)}
          </select>
        </label>
        <div className="plan-tools">
          <button disabled={busy} onClick={create}><Se/>新建</button>
          <button disabled={busy} onClick={copy}><$t/>复制方案</button>
          <button disabled={busy||!data.plans.length} onClick={download}><au/>批量替换表</button>
        </div>
      </div>
    </div>
  }
  function Source({entry,data}){
    return <div className="workflow-name"><strong>{Ne(primary(data,entry))}</strong><small>{entry.Skill}</small></div>
  }
  function update(plan,field,value,change){
    if(field==='sound')return change({声音:value})
    return change({备注:encode({...read(plan),[field]:value})})
  }
  const contentOf=cue=>cue.field==='idea'?cue.label+'。'+cue.text:cue.text
  function Cue({kit,item,marks,seek,plan,change,origin}){
    const {field,label,text}=item,value=contentOf(item)
    const current=read(plan)[field]
    const lines=current.split('\n'), chosen=lines.includes(value)
    const toggle=()=>kit.setCue(field,chosen?lines.filter(x=>x!==value).join('\n'):[current,value].filter(Boolean).join('\n'))
    const points=marks.filter(part=>item.marks?.includes(part.元素))
    return <article className="cue" data-tone={field} {...kit.start({kind:"cue",name:field,value})}>
      <div className="item">
        <div><strong>{label}</strong>{origin&&<small>{origin}</small>}</div>
        <button type="button" className="choose" onClick={toggle} aria-pressed={chosen} aria-label={(chosen?'移除':'加入')+label} title={chosen?'从方案移除':'加入方案'}>{chosen?<Wt/>:<Se/>}</button>
      </div>
      <p>{text}</p>
      {points.length>0&&<div className="points">{points.map(part=><button key={part.id} className="time" onClick={()=>seek(part)} title={part.拆解}><eu/>{L0(part.时间秒)} {part.元素}</button>)}</div>}
    </article>
  }
  function Library({kit,data,entry,plan,marks,seek,change,tab,setTab,children}){
    const [visual,showVisual]=H.useState(true)
    const [all,setAll]=H.useState(false)
    const [query,setQuery]=H.useState('')
    H.useEffect(()=>{ setAll(false);setQuery('') },[entry.id,plan.方案编号])
    const related=pair(data)
    const rows=all?[entry,...data.cases.filter(row=>row!==entry)]:[entry]
    const items=rows.flatMap(row=>recipeOf(row).map(item=>({item,row})))
    if(!all&&related.includes(entry)){
      const other=related.find(x=>x!==entry)
      for(const item of recipeOf(other))if(item.field==='idea')items.push({item,row:other})
    }
    const found=items.filter(({row,item})=>!all||[row.名字,row.视频类型,item.label,item.text].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
    const basics=found.filter(({item})=>item.field!=='idea'), advanced=found.filter(({item})=>item.field==='idea')
    const render=({item,row})=><Cue kit={kit} key={row.id+'-'+item.label} item={item} origin={all?Ne(primary(data,row)):''} marks={entry.id===row.id?marks:[]} seek={seek} change={change} plan={plan}/>
    return <>
      <div className="seg panes">
        <button aria-pressed={!tab&&visual} onClick={()=>{setTab(false);showVisual(true)}}>画面积木</button>
        <button aria-pressed={!tab&&!visual} onClick={()=>{setTab(false);showVisual(false)}}>Workflow 元素</button>
        <button aria-pressed={tab} onClick={()=>setTab(true)}>画面标注 · {data.parts.length}</button>
      </div>
      <button className="kit-jump" onClick={()=>document.querySelector('.assembly')?.scrollIntoView({block:'start'})}>查看组合 · {kit.names.filter(name=>kit.values(name).length).length} 块 ↓</button>
      {tab?children:visual?<Shelf key={plan.主视频?.[0]} kit={kit} plan={plan} entry={entry}/>:<>
        <div className="scope">
          <button aria-pressed={!all} onClick={()=>setAll(false)}>当前 Workflow</button>
          <button aria-pressed={all} onClick={()=>setAll(true)}>全部 Workflow</button>
        </div>
        {all&&<div className="filter"><label><lu/><input type="search" aria-label="搜索 Workflow 元素" placeholder="搜索卖点、音效、梗或案例" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>}
        <div className="cue-list" key={all?'all'+query:entry.id}>
          {basics.length>0&&<><h3>基础元素</h3>{basics.map(render)}</>}
          {advanced.length>0&&<><h3>高级元素 <small>选填</small></h3>{advanced.map(render)}</>}
          {!found.length&&<p className="empty">{!all?'这个 Workflow 还没有推荐元素。可以在方案中直接填写，或从全部 Workflow 选取。':'没有匹配的元素。'}</p>}
        </div>
      </>}
    </>
  }
  // Layout is local to a draft. Content still uses the original plan + Notion fields.
  const coreKeys=['背景','人物','产品','动作','道具','镜头']
  const scripts={benefit:'产品卖点与功能',sound:'背景音效',idea:'创意与梗'}
  const glyphs={
    背景:'M3 5h18v14H3z M3 16l6-6 5 5 3-3 4 4 M16 8h.1',
    人物:'M5 21v-2a7 6 0 0 1 14 0v2 M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
    产品:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5',
    动作:'M13 2L4 14h7l-1 8 10-13h-8z',
    道具:'M3 7h18v13H3z M8 7V4h8v3 M3 12h18 M9 12v2h6v-2',
    镜头:'M3 6h12v12H3z M15 10l6-3v10l-6-3',
    sound:'M3 10v4 M7 6v12 M11 3v18 M15 8v8 M19 5v14 M22 10v4',
    idea:'M8 17c0-4-3-4-3-8a7 7 0 1 1 14 0c0 4-3 4-3 8z M10 21h4',
    benefit:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
    undo:'M4 5v7h7 M4 12a8 8 0 1 1 3 7',
    next:'M5 12h14m-6-6 6 6-6 6', back:'M19 12H5m6-6-6 6 6 6',
    kit:'M4 8h16v12H4z M7 8V4h3v4m4 0V4h3v4'
  }
  const theme=name=>glyphs[name]?name:/人物|服装|表情|宠物|观众|头饰/.test(name)?'人物':/镜头|特写|画面|内容|字幕/.test(name)?'镜头':/照明|光线|光源|色调/.test(name)?'背景':/道具|食物|杯具|饮品|厨具/.test(name)?'道具':/动作|效果/.test(name)?'动作':'kit'
  function SymbolIcon({name}){
    return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={glyphs[theme(name)]}/></svg>
  }
  const draftKey=plan=>'pv-layout-v1:'+(plan.方案编号||plan.id||'')
  function layoutFor(plan) {
    try {
      const order=JSON.parse(localStorage.getItem(draftKey(plan)))
      if(Array.isArray(order))return order
    } catch {}
    return []
  }
  function duplicateKey(plan) {
    const id=crypto.randomUUID()
    const layout=layoutFor(plan)
    if(layout.length){
      try{localStorage.setItem(draftKey({方案编号:id}),JSON.stringify(layout))}catch{}
    }
    return id
  }
  function moveItem(items,from,to){
    const copy=items.slice()
    copy.splice(to,0,...copy.splice(from,1))
    return copy
  }
  const sourceMark=mark=>({kind:'mark',id:mark.id,name:mark.类别==='场景'?'背景':mark.类别,value:mark.元素})
  function useKit(plan,clip,data,change){
    const id=draftKey(plan),path=clip?.视频地址
    const [state,setState]=H.useState({})
    const [drag,setDrag]=H.useState(null)
    const hand=H.useRef(null)
    const [history,setHistory]=H.useState([])
    const [message,report]=H.useState('')
    const [editor,edit]=H.useState(null)
    H.useEffect(()=>{setHistory([]);edit(null);report('');setDrag(null);hand.current=null},[id,path])
    const fields=read(plan)
    const defs=parts?.fields(path)||[]
    const standard=defs.map(d=>d.name)
    const selected=parts?picksOf(plan,path):{}
    const marks=plan.选用元素||[]
    const keys=[...new Set([...standard,...coreKeys])]
    const savedOrder=H.useMemo(()=>layoutFor(plan),[id])
    const order=state.id===id?state.order:savedOrder
    const names=[...new Set([...order.filter(name=>keys.includes(name)),...keys])]
    const values=name=>selected[name]|| (plan[name]?[plan[name]]:[])
    const options=name=>defs.find(d=>d.name===name)?.values||[]
    const track=(patch,msg)=>{
      patch=Object.fromEntries(Object.entries(patch).filter(([key,value])=>JSON.stringify(plan[key]??'')!==JSON.stringify(value)))
      const before=Object.fromEntries(Object.keys(patch).map(key=>[key,plan[key]??(key==='选用元素'?[]:'')]))
      if(!Object.keys(before).length)return
      setHistory(h=>[...h.slice(-19),{before,after:patch}])
      change(patch); report(msg);edit(null)
    }
    function setOrder(list){
      try{localStorage.setItem(id,JSON.stringify(list))}catch{}
      setState({id,order:list})
    }
    function rearrange(from,to){
      if(from===to||from<0||to<0||to>=names.length)return
      setHistory(h=>[...h.slice(-19),{layout:names}])
      setOrder(moveItem(names,from,to))
      report('已调整积木顺序');edit(null)
    }
    function undo(){
      const last=history.at(-1)
      if(!last)return
      if(last.layout)setOrder(last.layout)
      else if(Object.entries(last.after).every(([key,v])=>JSON.stringify(plan[key]??'')===JSON.stringify(v)))change(last.before)
      else {setHistory([]);report('内容已另行修改，已保留新内容');return}
      setHistory(h=>h.slice(0,-1));report('已撤销');edit(null)
    }
    function patchFor(updates){
      const plain={},next={...selected}
      let withPicks=false
      for(const [name,list] of Object.entries(updates)){
        if(standard.includes(name)){
          withPicks=true
          if(list.length)next[name]=list
          else delete next[name]
        }else if(coreKeys.includes(name))plain[name]=list[0]||''
      }
      if(!withPicks)return plain
      const patch=applyPicks(plan,next,path)
      // Don't discard unrelated custom selections when editing one slot.
      const stored={...fields.picks}
      for(const key of standard)delete stored[key]
      patch.备注=encode({...fields,picks:{...stored,...next}})
      return {...plain,...patch}
    }
    function put(name,value){
      const list=value?[value]:[]
      track(patchFor({[name]:list}),value?'已放入'+name+' · '+value:'已移除'+name)
      edit(null)
    }
    function fill(){
      const remaining=defs.filter(d=>!values(d.name).length)
      track(patchFor(Object.fromEntries(remaining.map(d=>[d.name,[d.values[0]]]))),'已补齐 '+remaining.length+' 块，原有选择已保留')
    }
    function setCue(field,value){
      update(plan,field,value,patch=>track(patch,(value?'已更新':'已移除')+scripts[field]))
    }
    function addMark(item,slot,before){
      let ids=marks.filter(x=>x!==item.id)
      if(ids.length>=24){report('每个方案最多关联 24 个标注');return}
      const pos=before?ids.indexOf(before):-1
      if(!marks.includes(item.id))ids.splice(pos<0?ids.length:pos,0,item.id)
      else ids=pos>=0?moveItem(marks,marks.indexOf(item.id),marks.indexOf(before)):marks
      const update=slot?patchFor({[slot]:[item.value]}):{}
      track({...update,选用元素:ids},slot?'已填入'+slot+'并关联标注':'已关联画面标注')
    }
    function start(item){
      return {draggable:true,onDragStart:e=>{
        e.stopPropagation()
        e.dataTransfer.effectAllowed=item.kind==='move'?'move':'copy'
        e.dataTransfer.setData('text/plain',item.value||item.name)
        hand.current=item;setDrag(item)
      },onDragEnd:finish}
    }
    function finish(){
      hand.current=null;setDrag(null)
      document.querySelectorAll('.mat .hovering').forEach(node=>node.classList.remove('hovering'))
    }
    function over(e){
      if(!hand.current)return
      e.preventDefault()
      e.dataTransfer.dropEffect=hand.current.kind==='move'?'move':'copy'
    }
    function drop(e){
      const item=hand.current
      if(!item)return
      e.preventDefault();finish()
      const slot=e.target.closest('[data-slot]')?.dataset.slot
      if(item.kind==='move'){
        if(slot)rearrange(names.indexOf(item.name),names.indexOf(slot))
      }else if(item.kind==='mark'){
        addMark(item,slot,e.target.closest('[data-mark]')?.dataset.mark)
      }else if(item.kind==='cue'){
        const text=fields[item.name]
        if(!text.split('\n').includes(item.value))setCue(item.name,[text,item.value].filter(Boolean).join('\n'))
      }else put(item.name,item.value)
    }
    const references=marks.map(mid=>data?.parts.find(x=>x.id===mid)).filter(Boolean)
    return {defs,values,options,fields,names,put,fill,editor,edit,setCue,track,report,message,references,marks,
      undo:history.length?undo:null,rearrange,drag,start,finish,markProps:m=>start(sourceMark(m)),target:{onDragOver:over,onDrop:drop}}
  }
  function Shelf({kit,plan,entry}){
    const {defs,values,put,start,finish}=kit
    const [term,search]=H.useState('')
    const query=term.trim().toLowerCase()
    const visible=defs.filter(d=>[d.name,...d.values].join(' ').toLowerCase().includes(query))
    return <div className="shelf">
      <div className="filter"><label><lu/><input type="search" placeholder="搜索积木，如背景、人物" aria-label="搜索画面积木" value={term} onChange={e=>search(e.target.value)}/></label></div>
      <div className="shelf-scroll" onDragStart={event=>{
        const scene=event.target.closest('.scene-options button')
        if(scene)start({name:'背景',value:scene.textContent.trim()}).onDragStart(event)
      }} onDragEnd={finish}>
        {!query&&window.campPicker?.render(H.createElement,plan,patch=>put('背景',patch.背景),entry)}
        {visible.map(({name,values:choices})=><div key={name} className="brick-group" data-tone={theme(name)}>
          <h3><SymbolIcon name={name}/>{name}</h3>
          <div className="brick-options">{choices.map((value,i)=>{
            const active=values(name).includes(value)
            return <button type="button" key={value} {...start({name,value})} aria-pressed={active} title={(i===0?'原片 · ':'')+name+' · '+value} onClick={()=>put(name,value)}>
              {active?<Wt/>:<span className="grip" aria-hidden="true"/>}{value}
            </button>
          })}</div>
        </div>)}
        {!visible.length&&<p className="empty">{defs.length?'没有匹配的积木。':'可从画面标注拖入积木，或点组合区的空位自定义。'}</p>}
      </div>
    </div>
  }
  function ChangeBlock({kit,name}){
    const isCue=!!scripts[name],label=scripts[name]||name
    const value=isCue?kit.fields[name]:kit.values(name)[0]||''
    const index=kit.names.indexOf(name)
    const [text,set]=H.useState(value)
    const close=()=>kit.edit(null)
    const save=()=>{if(isCue)kit.setCue(name,text);else kit.put(name,text.trim());close()}
    return <div className="brick-edit" data-tone={theme(name)} onKeyDown={e=>{
      if(e.key==='Escape')close()
      if((e.metaKey||e.ctrlKey)&&e.key==='Enter')save()
    }}>
      <div className="edit-head"><strong>{label}</strong>
        {!isCue&&<>
          <button aria-label={'前移'+label} disabled={index===0} onClick={()=>kit.rearrange(index,index-1)}><SymbolIcon name="back"/>前移</button>
          <button aria-label={'后移'+label} disabled={index===kit.names.length-1} onClick={()=>kit.rearrange(index,index+1)}>后移<SymbolIcon name="next"/></button>
        </>}
      </div>
      {!!kit.options(name).length&&<div className="brick-options">{kit.options(name).map(option=>
        <button key={option} aria-pressed={text===option} onClick={()=>kit.put(name,option)}>{option}</button>)}</div>}
      <textarea autoFocus rows={isCue?4:2} aria-label={label} placeholder={'自定义'+label} value={text} maxLength={coreKeys.includes(name)||isCue?1950:80} onChange={e=>set(e.target.value)}/>
      <div><button onClick={close}>取消</button><button className="primary" onClick={save}>确定</button></div>
    </div>
  }
  function Board({kit,plan,change,clip,seek}){
    const {names,values,editor,edit,put,marks,fields,drag,references}=kit
    const filled=names.filter(key=>values(key).length).length
    const toggle=key=>edit(editor===key?null:key)
    const hint=drag?.kind==='mark'?'放进格子替换内容，或拖到下方只引用标注':drag?.kind==='move'?'拖到另一块上调整顺序':drag?'松开即可放入「'+(scripts[drag.name]||drag.name)+'」':null
    return <div className={'kit'+(drag?' dragging':'')}>
      <button className="kit-jump" onClick={()=>document.querySelector('.library')?.scrollIntoView({block:'start'})}>↑ 返回元素库</button>
      <div className="kit-head">
        <strong>画面组合</strong><small>{filled} / {names.length}</small>
        <div/>
        {!!kit.defs.length&&<button disabled={kit.defs.every(d=>values(d.name).length)} title="只填入空位，保留已选积木" onClick={kit.fill}>补齐原片</button>}
        <button disabled={!kit.undo} onClick={kit.undo||undefined}><SymbolIcon name="undo"/>撤销</button>
      </div>
      <div className="kit-note" role="status">{hint||kit.message||'点击或拖入积木，点已选积木可替换'}</div>
      <div className="mat">
        {names.map((name,i)=>{
          const list=values(name),value=list[0]
          const scene=name==='背景'&&window.campScenes?.find(x=>[x.id,x.preset,x.name].includes(value))
          const active=editor===name,lit=drag&&drag.kind!=='move'&&drag.name===name
          return <H.Fragment key={name}>
            <div data-slot={name} data-tone={theme(name)} className={'brick'+(value?' full':' vacant')+(active||lit?' lit':'')} {...kit.start({kind:'move',name,value})}
                onDragEnter={e=>{if(drag?.kind==='move'||drag?.kind==='mark')e.currentTarget.classList.add('hovering')}}
                onDragLeave={e=>{if(!(e.relatedTarget instanceof Node&&e.currentTarget.contains(e.relatedTarget)))e.currentTarget.classList.remove('hovering')}}>
              <button className="brick-body" onClick={()=>toggle(name)} aria-expanded={active} title={(value?list.join(' / ')+' · 替换':'添加')+name}
                onKeyDown={e=>{if(e.altKey&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();kit.rearrange(i,i+(e.key==='ArrowLeft'?-1:1))}}}>
                <span className="brick-label"><SymbolIcon name={name}/>{name}{list.length>1&&<b>×{list.length}</b>}</span>
                {value&&<span className="brick-value">{scene&&<img src={'backgrounds/'+scene.id+'.jpg'} alt=""/>}<span>{list.join(' / ')}</span></span>}
                {!value&&<Se/>}
              </button>
              {value&&<button className="brick-x" aria-label={'移除'+name} onClick={()=>put(name,'')}>{H.createElement(bt,{size:14})}</button>}
            </div>
            {active&&<ChangeBlock key={name} name={name} kit={kit}/>}
          </H.Fragment>
        })}
      </div>
      <div className="kit-head"><strong>画面标注</strong><small>{marks.length} / 24</small></div>
      <div className={'mark-strip'+(drag?.kind==='mark'?' lit':'')}>
        {!marks.length&&<small>从「画面标注」拖入或点 ＋ 引用镜头</small>}
        {references.map(mark=><div key={mark.id} data-mark={mark.id} {...kit.markProps(mark)}>
          <span className="grip"/><span title={mark.拆解}>{mark.元素}</span>
          {mark.视频版本?.includes(clip?.id)&&<button className="time" onClick={()=>seek(mark)}>{L0(mark.时间秒)}</button>}
          <button aria-label={'取消引用'+mark.元素} onClick={()=>kit.track({选用元素:marks.filter(x=>x!==mark.id)},'已取消引用')}>{H.createElement(bt,{size:14})}</button>
        </div>)}
      </div>
      <div className="kit-head"><strong>Workflow 元素</strong></div>
      <div className="story">
        {Object.entries(scripts).map(([key,label])=><div key={key} data-tone={key} className={'story-slot'+(drag?.name===key?' lit':'')}>
          <button onClick={()=>toggle(key)} aria-expanded={editor===key}>
            <span className="brick-label"><SymbolIcon name={key}/>{label}{!fields[key]&&<Se/>}</span>
            {fields[key]&&<span>{fields[key]}</span>}
          </button>
          {fields[key]&&<button className="brick-x" aria-label={'清空'+label} onClick={()=>kit.setCue(key,'')}>{H.createElement(bt,{size:14})}</button>}
          {editor===key&&<ChangeBlock kit={kit} name={key}/>}
        </div>)}
      </div>
      <details className="production">
        <summary>拍摄细节与备注</summary>
        <div className="inputs">
          {coreKeys.map((name,index)=><label key={name}><span>{name}</span>{H.createElement(index<3?'input':'textarea',{value:plan[name]||'',rows:name==='镜头'?3:2,placeholder:'输入'+name,maxLength:1950,onChange:e=>kit.put(name,e.target.value)})}</label>)}
          <label><span>备注</span><textarea rows={3} placeholder="制作要求或待确认事项" aria-label="备注" value={fields.memo} onChange={e=>update(plan,'memo',e.target.value,change)}/></label>
        </div>
      </details>
      {kit.defs.length>0&&<details className="production batch"><summary>多选组合与批量导出</summary><small>批量生成时，未替换的元素沿用原片内容。</small><VisualChoices plan={plan} clip={clip} change={change}/></details>}
      {(plan.备注?.length>1950||plan.声音?.length>1950)&&<p className="error" role="alert">请精简元素内容后保存。卖点、创意和备注合计最多 1950 字，背景音效最多 1950 字。</p>}
    </div>
  }
  function brief(plan,entry,data) {
    const {benefit,sound,idea,memo}=read(plan)
    const choices=new Map(choiceText(plan,data))
    const order=[...new Set([...layoutFor(plan),...choices.keys(),...coreKeys])]
    const visual=order.filter(name=>coreKeys.includes(name)||choices.has(name)).map(name=>[name,choices.get(name)||plan[name]])
    const items=[['Workflow 种类',category(entry)],['Workflow',Ne(primary(data,entry))],['产品卖点与功能',benefit],['背景音效',sound],['高级元素',idea],...visual,['备注',memo]]
    return items.filter(([,value])=>value).map(([name,value])=>'【'+name+'】'+value)
  }
  function exportRows(plans,data){
    const extras=[...new Set(plans.flatMap(plan=>{
      if(!parts)return []
      const names=choiceText(plan,data).map(([name])=>name)
      if(Object.keys(read(plan).picks||{}).length)names.push(...parts.fields(clipOf(plan,data)?.视频地址).map(f=>f.name))
      return names.filter(k=>!parts.core.includes(k))
    }))]
    return [['片名','背景','人物','产品','Workflow 种类','Workflow','产品卖点与功能','背景音效','高级元素','动作','道具','镜头','备注',...extras,'来源版本'],
      ...plans.flatMap(plan=>{
        const entry=data.cases.find(row=>plan.来源案例?.includes(row.id)), {benefit,sound,idea,memo}=read(plan)
        const picks=breakdown(plan,data)
        const rows=!parts?[{}]:parts.count(picks)>3000?[Object.fromEntries(Object.entries(picks).map(([k,v])=>[k,v.join(' / ')]))]:parts.permutations(picks)
        return rows.map((patch,i)=>{
          const value={...plan,...patch}
          if(parts&&Object.keys(read(plan).picks||{}).length){
            for(const f of parts.fields(clipOf(plan,data)?.视频地址))if(!value[f.name])value[f.name]=f.values[0]
          }
          const title=plan.方案名+(rows.length>1?'-'+String(i+1).padStart(3,'0'):'')
          const audio=sound===cookingSound(picks.食物?.[0],picks.厨具?.[0])?cookingSound(patch.食物,patch.厨具):sound
          return [title,value.背景,value.人物,value.产品,entry?.视频类型,primary(data,entry)?.名字,benefit,audio,idea,value.动作,value.道具,value.镜头,memo,...extras.map(k=>value[k]),clipOf(plan,data)?.版本]
        })
      })]
  }
  return {Picker,Source,Library,Board,useKit,duplicateKey,brief,exportRows,defaults,entries,primary,versions,clipLabel,fromLink,switchClip}
})()
