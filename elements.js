// A source value is the first item on each line. Later items are ideas for new shoots.
window.videoParts = (() => {
  const library = Object.create(null)
  function add(files, rows, overrides={}) {
    for (const file of files.split(' ')) library[file] = Object.entries({...rows,...overrides})
      .map(([name,line])=>({name,values:line.split('|')}))
  }
  const tea = {
    饮品:'茶|咖啡|热可可|柠檬水',杯具:'白瓷杯|透明玻璃杯|粗陶杯|搪瓷杯',
    宠物:'猫|小狗|兔子|不出镜',背景:'雨天林间木屋|湖边客厅|城市公寓|雪山小屋',
    产品:'白色壁挂逆变器|黑色壁挂机|便携储能电源',电视内容:'海浪|山林|球赛|壁炉火焰',
    动作:'托起猫下巴|轻抚头顶|摸耳朵|端杯看电视',
    信息展示:'圆形仪表|供电箭头|电量曲线|无图形'
  }
  add('01-tea',tea)
  add('01-arrows 01-tea-en',tea,{信息展示:'供电与充电箭头|圆形仪表|线路高亮|无图形'})
  add('08-amber',tea,{色调:'琥珀暖色|自然日光|冷灰雨天|低饱和胶片',光源:'暖色台灯|窗边漫射光|壁炉光',材质:'木墙|浅色石墙|暖灰织物'})
  const tv={
    背景:'室内电视柜旁|车尾草地|露台|露营帐篷',
    产品:'蓝黑逆变器|银色逆变器|橙色户外电源',电源:'外接电池|便携电源|车载电源',
    观众:'橘猫|两位球迷|黑白猫|一家三口',电视内容:'足球赛|赛车|电影|海浪',
    道具:'黑色遥控器|小型遥控器|手机',动作:'按遥控器|推入插头|指向亮屏',
    镜头:'第一视角|侧面中景|手部特写'
  }
  add('02-supply',tv)
  add('02-tk-v2',tv,{背景:'林间车尾|湖畔营地|后院草地',观众:'两位球迷|一家三口|独自观赛',镜头:'车尾与观众交替|背后跟拍|屏幕特写'})
  add('02-take3',{背景:'户外水泥地转客厅|车库转客厅|后院转露台',产品:'逆变器|便携储能电源|车载电源',电源:'黑色电池|灰色电池组|便携电源',道具:'红色发电机|电量表|充电底座',观众:'黑白猫|橘猫|小狗|一家三口',电视内容:'彩色片头|球赛|海浪|动画',动作:'提电池入画|推车入画|俯拍摆放',信息展示:'充电数字|进度条|状态灯'})
  const fans={
    背景:'湖边草地|林间营地|郊外停车场|后院',人物:'两名球迷|一家三口|露营情侣|三位好友',
    服装:'白上衣和棕上衣|主客队球衣|露营夹克',座椅:'折叠椅|双人露营椅|野餐垫',
    动作:'举拳后椅子下沉|起身击掌|起跳欢呼|抱头叹气',表情:'转头大笑|惊讶对视|憋笑|目瞪口呆'
  }
  add('03-gameday 03-gameday-v5',fans,{产品:'蓝黑逆变器|银色逆变器|便携储能电源',观赛设备:'车尾电视|户外投影|平板电脑',赛事:'足球赛|篮球赛|赛车|网球赛',镜头:'背拍转表情近景|屏幕视角|双人侧拍'})
  add('04-chair',fans,{镜头:'左右分屏慢放|前后对照|单侧特写',动作细节:'脚抬起后手撑地|双脚落稳|双手扶椅'})
  add('04-normal',fans,{镜头:'竖屏原速全景|贴地仰拍|侧面跟拍',动作细节:'手掌撑地|双脚落稳|双手扶椅'})
  add('04-hybrid',fans,{镜头:'双人慢放|侧面跟拍|竖屏全景',动作细节:'手掌撑地|双脚落稳|双手扶椅'})
  const unbox={
    背景:'林间营地|晨雾湖畔|山地草坪|海边营地',产品:'黑色逆变器|银色逆变器|便携电源',
    台面:'木桌|金属折叠桌|露营收纳箱',用电设备:'白色营灯|小风扇|投影仪|灯串',
    动作:'接入白色插头|拨动开关|按下遥控器',镜头:'接口特写转全景|俯拍开箱|绕机身半圈',
    光线:'林间斜光|清晨薄雾|金色夕阳'
  }
  add('05-forest',unbox)
  add('05-lake',unbox,{背景:'晨雾湖畔|林间营地|山地草坪|海边营地',光线:'雾天漫射光|林间斜光|金色夕阳'})
  add('05-field-v4',unbox,{背景:'草地营地|林间营地|晨雾湖畔|海边营地',包装:'纸箱与白色内衬|硬壳箱|拉链收纳包',用电设备:'充电设备|白色营灯|小风扇|户外投影',动作:'开箱后摆放设备|取出配件依次摆开|揭开防尘罩',镜头:'特写转高位俯拍|第一视角|绕桌横移',光线:'户外自然光|林间斜光|金色夕阳'})
  const meal={
    食物:'烤翅|烤肠|烤韭菜|烤玉米|烤蘑菇',背景:'暮色山湾|暮蓝沙滩|冷调礁岸|金色海浪',
    人物:'戴帽男士|蓝衫男士|露营情侣|短发女士',服装:'深色外套|格纹衬衫|防风夹克|牛仔围裙',
    产品:'黑橙双插孔|银色单插孔|便携储能电源',厨具:'烤夹|长筷|锅铲|烤刷',
    动作:'翻烤后抬眼|撒调料|翻面装盘|夹起品尝',照明:'暖色营灯|帐篷串灯|冷白桌灯',
    镜头:'桌面连续镜头|食物特写|侧面跟拍|六镜切换'
  }
  add('06-bay 06-bay-en',meal)
  add('06-reef',meal,{背景:'冷调礁岸|暮蓝沙滩|暮色山湾|金色海浪',人物:'蓝衫男士|戴帽男士|短发女士|露营情侣',服装:'深蓝上衣|格纹衬衫|牛仔围裙',产品:'银色单插孔|黑橙双插孔|便携储能电源'})
  const six={服装:'格纹衬衫|防风夹克|牛仔围裙',动作:'翻烤后品尝|撒调料|翻面装盘|递给同伴',镜头:'六镜切换|桌面连续镜头|食物特写|侧面跟拍'}
  add('06-clean 06-en BG02',meal,six)
  add('BG01 BG03 BG04',meal,six)
  for(const scene of window.campScenes||[]){
    const bg=library[scene.id]?.find(x=>x.name==='背景')
    if(bg) bg.values=[scene.preset,...bg.values.filter(v=>v!==scene.preset)]
  }
  const dance={
    人物:'工厂老板|质检员|装配工程师|两位同事',服装:'黑白女仆装|蓝色工装|西装|运动服',
    头饰:'白色蕾丝头饰|棒球帽|安全帽|无头饰',背景:'车间通道|仓库货架|产品展厅|装配线',
    产品:'红色逆变器|银色逆变器|便携储能电源|电动工具',
    动作:'站唱对口型|左右换步|抬膝跳|侧踢下蹲|贴脸展示',表情:'微笑抬头|陶醉闭眼|严肃定格|夸张惊讶',
    持物方式:'双手托底|贴脸抱住|双手向前展示',镜头:'正面中景|全身固定机位|推近到面板'
  }
  add('07-v6 07-v6-en 07-vocal 07-vocal-en',dance)
  const warehouse={背景:'仓库货架|车间通道|装配线|产品展厅',镜头:'正面全身|侧面跟拍|推近到面板'}
  add('07-first',dance,{...warehouse,动作:'贴脸后踢腿|侧身摆动|抬膝换步',表情:'陶醉闭眼|严肃定格|惊讶瞪眼',持物方式:'贴脸抱住|双手托底|向前展示',镜头:'特写转全身|正面中景|侧面跟拍'})
  add('07-pose',dance,{...warehouse,动作:'侧踢下蹲|左右换步|抬膝跳|站唱对口型',持物方式:'托住后向前展示|贴脸抱住|左右转动展示'})
  add('07-dance-v4',dance,{...warehouse,动作:'左右换步|原地踏步|抬膝跳|站唱对口型'})
  add('07-original 07-recut',dance,{...warehouse,动作:'抬膝换脚|侧踢下蹲|左右换步|站唱对口型',持物方式:'向前展示面板|双手托底|贴脸抱住'})
  const cgi={
    产品:'TK-2000 逆变器|便携电站|车载冰箱|充电器',背景:'深色展台|纯白影棚|金属台面',
    特写:'散热风扇|铭牌|接口面板|遥控屏',视觉效果:'蓝色气流线|金色粒子|剖面透视',
    镜头:'环绕机身|贴面横移|正面推近',用电设备:'台灯|小风扇|电脑显示器',收尾:'设备与亮灯同框|产品定格|接口细节'
  }
  add('09-launch',cgi)
  add('09-previs',cgi,{产品:'线框逆变器|储能电站|车载冰箱',背景:'黑底分镜板|浅灰网格|深蓝图纸',特写:'独立遥控屏|输出接口|外接电源',视觉效果:'白色线框|发光描边|透明剖面',镜头:'分镜切换|连续推近|环绕机身'})
  for(const key of ['01-arrows','01-tea-en','06-bay-en','06-en','07-v6-en','07-vocal-en']){
    const first=key==='01-arrows'?'中文字幕':'英文字幕'
    library[key].push({name:'字幕',values:[first,first==='中文字幕'?'英文字幕':'中文字幕','双语字幕','无字幕']})
  }
  const key = path => String(path||'').split(/[?#]/)[0].split('/').pop().replace(/\.mp4$/i,'')
  function fields(path){return library[key(path)]||[]}
  const core=['背景','人物','产品','动作','道具','镜头']
  function valid(raw,defs){
    const clean={}
    for(const {name} of defs){
      const list=raw?.[name]
      if(!Array.isArray(list))continue
      const unique=[...new Set(list.filter(v=>typeof v==='string'&&v.trim()&&v.length<=80))].slice(0,12)
      if(unique.length)clean[name]=unique
    }
    return clean
  }
  function linked(path){
    if(!location.hash.startsWith('#parts='))return {}
    try{return valid(JSON.parse(decodeURIComponent(location.hash.slice(7))),fields(path))}catch{return {}}
  }
  function count(picks){return Object.values(picks).reduce((n,list)=>n*list.length,1)}
  function permutations(picks){
    return Object.entries(picks).reduce((rows,[k,vs])=>rows.flatMap(row=>vs.map(v=>({...row,[k]:v}))),[{}])
  }
  const safe = s => '"'+String(s??'').replace(/^\s*[=+@-]/,"'$&").replaceAll('"','""')+'"'
  function download(code,picks,title){
    const defs=fields(code), cols=[...new Set(['背景','人物','产品',...defs.map(x=>x.name)])]
    const lines=[['片名',...cols,'来源版本']]
    const original=Object.fromEntries(defs.map(d=>[d.name,d.values[0]]))
    permutations(picks).forEach((p,i)=>{
      const v={...original,...p}
      lines.push([title+'-'+String(i+1).padStart(3,'0'),...cols.map(k=>v[k]),code])
    })
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob(['\ufeff'+lines.map(row=>row.map(safe).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
    a.download=code+'-元素组合.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
  }
  function tag(type,cls='',value=''){
    const el=document.createElement(type);el.className=cls;el.textContent=value;return el
  }
  function button(text,click){
    const b=tag('button','',text);b.type='button';b.onclick=click;return b
  }
  function picker(host,path,initial,notify,title,compact=false){
    const code=key(path),defs=fields(code)
    host.replaceChildren()
    if(!defs.length)return
    host.className='swap-box'+(compact?' compact':'')
    const heading=tag('div','swap-heading')
    const status=tag('span','swap-count')
    status.setAttribute('aria-live','polite')
    heading.append(tag('strong','','可替换元素'),status)
    const toolbar=tag('div','swap-tools')
    const desc=tag('p','swap-note','点开元素更换内容。开启多选可批量搭配。')
    const list=tag('div','swap-list')
    const reset=button('全部还原',()=>{picks={};refresh(true)})
    const mode=button('多选组合',()=>{
      multi=!multi
      refresh(false)
    })
    const save=button('导出组合',()=>download(code,picks,title))
    toolbar.append(mode,reset,save)
    host.append(heading,list,desc,toolbar)
    let picks=valid(initial,defs),multi=count(picks)>1
    const rows=[]
    function refresh(send){
      const n=count(picks),total=Object.keys(picks).length
      status.textContent=total?total+' 项 · '+n.toLocaleString('zh-CN')+' 组':defs.length+' 项'
      mode.setAttribute('aria-pressed',String(multi))
      reset.disabled=!total;save.disabled=n>3000||!total
      save.textContent=total?'导出 '+n.toLocaleString('zh-CN')+' 组':'导出组合'
      desc.textContent=n>3000?'组合超过 3,000 组，请分批选择。':multi?'同一项可选多个值，不同项自动交叉组合。':total?'未改动的元素沿用画面原值。':'点开元素更换内容。开启多选可批量搭配。'
      for(const r of rows)r()
      if(send)notify(picks)
    }
    for(const {name,values} of defs){
      const row=tag('details','swap-row');row.dataset.field=name
      const summary=tag('summary'),value=tag('span','swap-value')
      summary.append(tag('span','swap-label',name),value)
      const options=tag('div','swap-options')
      const original=tag('p','swap-original','画面原值 · '+values[0])
      const custom=tag('form','swap-custom')
      const input=tag('input');input.placeholder='自定义'+name;input.setAttribute('aria-label',input.placeholder);input.maxLength=40
      const apply=tag('button','','添加');apply.type='submit'
      const undo=button('还原',()=>{delete picks[name];refresh(true)})
      custom.append(input,apply,undo)
      function select(item){
        const old=picks[name]||[]
        const next=old.includes(item)?old.filter(v=>v!==item):multi?[...old,item]:[item]
        if(next.length>12){desc.textContent='每项最多选择 12 个值。';return}
        if(next.length)picks[name]=next
        else delete picks[name]
        refresh(true)
      }
      custom.onsubmit=e=>{e.preventDefault();const v=input.value.trim();if(v&&!picks[name]?.includes(v))select(v);input.value=''}
      row.append(summary,original,options,custom)
      list.append(row)
      rows.push(()=>{
        const selected=picks[name]||[]
        value.textContent=selected.length?selected.join('、'):values[0]
        row.classList.toggle('chosen',!!selected.length)
        undo.disabled=!selected.length
        const choices=[...new Set([...values,...selected])]
        if(options.dataset.choices!==JSON.stringify(choices)){
          options.dataset.choices=JSON.stringify(choices)
          options.replaceChildren(...choices.map(v=>button(v,()=>select(v))))
        }
        for(const b of options.children)b.setAttribute('aria-pressed',String(selected.includes(b.textContent)))
      })
    }
    refresh(false)
    return next=>{picks=valid(next,defs);if(count(picks)>1)multi=true;refresh(false)}
  }
  const drafts=new Map()
  function mount(host,path,link,href,title){
    const code=key(path)
    const current=drafts.get(code)||{}
    const update=picks=>{
      drafts.set(code,picks)
      link.href=href+(Object.keys(picks).length?'#parts='+encodeURIComponent(JSON.stringify(picks)):'')
      const twin=host.parentElement?.querySelector('.swap-go')
      if(twin)twin.href=link.href
    }
    update(current)
    picker(host,path,current,update,title,true)
  }
  function index(row,entry,path){
    const a=row.querySelector('.compose')
    const code=key(path)
    const href='./studio.html?case='+entry.id+(path===entry.out[0]?.[1]?'':'&clip='+encodeURIComponent(path))
    let root=row.querySelector('.case-parts')
    if(!root){root=tag('div','case-parts');row.querySelector('.skillcell').append(root)}
    const slot=tag('div');root.replaceChildren(slot)
    mount(slot,path,a,href,entry.title)
    if(!fields(code).length)return
    const go=tag('a','swap-go','带入工作台 →')
    go.href=a.href
    root.append(go)
  }
  function search(entry){
    return [...entry.out,...entry.ref].flatMap(([,path])=>fields(path).map(x=>[x.name,...x.values].join(' '))).join(' ')
  }
  return {key,fields,valid,linked,count,permutations,core,picker,mount,index,search}
})()
