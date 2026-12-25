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
  function Cue({item,marks,seek,plan,change,origin}){
    const {field,label,text}=item,value=contentOf(item)
    const current=read(plan)[field]
    const lines=current.split('\n'), chosen=lines.includes(value)
    const toggle=()=>update(plan,field,chosen?lines.filter(x=>x!==value).join('\n'):[current,value].filter(Boolean).join('\n'),change)
    const points=marks.filter(part=>item.marks?.includes(part.元素))
    return <article className="cue">
      <div className="item">
        <div><strong>{label}</strong>{origin&&<small>{origin}</small>}</div>
        <button type="button" className="choose" onClick={toggle} aria-pressed={chosen} aria-label={(chosen?'移除':'加入')+label} title={chosen?'从方案移除':'加入方案'}>{chosen?<Wt/>:<Se/>}</button>
      </div>
      <p>{text}</p>
      {points.length>0&&<div className="points">{points.map(part=><button key={part.id} className="time" onClick={()=>seek(part)} title={part.拆解}><eu/>{L0(part.时间秒)} {part.元素}</button>)}</div>}
    </article>
  }
  function Library({data,entry,plan,marks,seek,change,tab,setTab,children}){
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
    const render=({item,row})=><Cue key={row.id+'-'+item.label} item={item} origin={all?Ne(primary(data,row)):''} marks={entry.id===row.id?marks:[]} seek={seek} change={change} plan={plan}/>
    return <>
      <div className="seg panes">
        <button aria-pressed={!tab} onClick={()=>setTab(false)}>Workflow 元素</button>
        <button aria-pressed={tab} onClick={()=>setTab(true)}>画面标注 · {data.parts.length}</button>
      </div>
      {tab?children:<>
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
  function Editor({plan,clip,change,children}){
    const fields=read(plan)
    const field=(key,label,placeholder,rows=2)=><label>{label}
      <textarea rows={rows} aria-label={label} placeholder={placeholder} value={fields[key]} onChange={e=>update(plan,key,e.target.value,change)}/>
    </label>
    return <>
      <VisualChoices plan={plan} clip={clip} change={change}/>
      <div className="brief">
        <h3>基础元素</h3>
        {field('benefit','产品卖点与功能','写下产品能做什么、用什么画面证明')}
        {field('sound','背景音效','填写环境声、动作声及出现时机')}
        <h3>高级元素 <small>选填</small></h3>
        {field('idea','创意与梗','从元素库选择，或写下人物视角、反应和反转',3)}
      </div>
      {children}
      <details className="production" key={plan.方案编号}>
        <summary>拍摄细节与备注</summary>
        <div className="inputs">
          {p0.filter(name=>!['声音','备注'].includes(name)).map((name,index)=>
            <label key={name}><span>{name}</span>{H.createElement(index<3?'input':'textarea',{value:plan[name]||'',rows:name==='镜头'?3:2,placeholder:'输入'+name,maxLength:1950,onChange:e=>change({[name]:e.target.value})})}</label>)}
          {field('memo','备注','制作要求或待确认事项')}
        </div>
      </details>
      {(plan.备注?.length>1950||plan.声音?.length>1950)&&<p className="error" role="alert">请精简元素内容后保存。卖点、创意和备注合计最多 1950 字，背景音效最多 1950 字。</p>}
    </>
  }
  function brief(plan,entry,data) {
    const {benefit,sound,idea,memo}=read(plan)
    const items=[['Workflow 种类',category(entry)],['Workflow',Ne(primary(data,entry))],['产品卖点与功能',benefit],['背景音效',sound],['高级元素',idea],...choiceText(plan,data),
      ...p0.filter(name=>!['声音','备注'].includes(name)).map(name=>[name,plan[name]]),['备注',memo]]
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
  return {Picker,Source,Library,Editor,brief,exportRows,defaults,entries,primary,versions,clipLabel,fromLink,switchClip}
})()
