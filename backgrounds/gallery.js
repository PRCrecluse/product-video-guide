(() => {
  const panel = document.getElementById('backgrounds')
  const grid = panel.querySelector('#scene-grid')
  const scenes = window.campScenes || []
  const chosen = new Set()
  const save = panel.querySelector('#export-scenes')
  const notice = panel.querySelector('#plan-status')
  const hint = notice.textContent
  function update(){
    panel.querySelector('#picked-scenes').textContent = '已选 '+chosen.size+' / '+scenes.length
    save.disabled = !chosen.size
    for(const box of grid.querySelectorAll('input[type=checkbox]')) box.checked = chosen.has(box.value)
    notice.textContent = hint
  }
  function build(){
    if(grid.children.length) return
    for(const c of scenes){
      const card = document.createElement('article')
      card.dataset.shore = c.shore
      const file = 'backgrounds/'+c.file
      card.innerHTML = '<div class="frame">'+videoDOM(file,c.name,12)+'<span class="code">'+c.id+' · '+c.shore+'</span></div>'+
        '<div class="caption"><h3>'+c.name+'</h3><label><input type="checkbox" value="'+c.id+'" aria-label="选择'+c.name+'">选用</label></div>'+
        '<p>'+c.description+c.use+(c.preset!==c.name?' 批量表用「'+c.preset+'」。':'')+'</p>'+
        '<div class="use"><a class="pill" href="studio.html?case=6&amp;bg='+c.id+'">用于新方案</a><a download href="'+file+'">下载无字版 ↓</a></div>'+
        '<details><summary>取景与来源</summary></details>'
      const details = card.querySelector('details')
      for(const [label,url] of Object.entries(c.sources)){
        const a = document.createElement('a')
        a.href=url; a.target='_blank'; a.rel='noopener'; a.textContent=label+' ↗'
        details.append(a)
      }
      const video = card.querySelector('video')
      const cover = card.querySelector('.play')
      const timer = card.querySelector('.runtime')
      video.onplay = () => stopOther(card,video)
      cover.onclick = async () => {
        cover.hidden = timer.hidden = video.controls = true
        try { await video.play() }
        catch { cover.hidden = timer.hidden = video.controls = false }
      }
      card.querySelector('input').onchange = e => {
        if(e.target.checked) chosen.add(c.id)
        else chosen.delete(c.id)
        update()
      }
      if(window.videoParts){
        const choices=document.createElement('details'),label=document.createElement('summary')
        label.textContent='替换食物、人物等元素'
        const panel=document.createElement('div')
        choices.className='swap-gallery'
        choices.append(label,panel)
        card.insertBefore(choices,card.querySelector('.use'))
        const link=card.querySelector('.use .pill')
        window.videoParts.mount(panel,c.id,link,'studio.html?case=6&clip=06-clean&bg='+c.id,c.name)
      }
      grid.append(card)
    }
    update()
  }
  panel.ontoggle = () => {
    if(panel.open) build()
    else {
      grid.querySelectorAll('video').forEach(v=>v.pause())
      if(location.hash==='#backgrounds') history.replaceState(null,'',location.pathname+location.search)
    }
  }
  function navigate(){
    if(location.hash==='#backgrounds'){
      panel.open=true
      build()
      requestAnimationFrame(()=>panel.scrollIntoView({block:'start'}))
    } else if(location.hash.startsWith('#case-')) grid.querySelectorAll('video').forEach(v=>v.pause())
  }
  window.addEventListener('hashchange',navigate)
  navigate()
  panel.querySelector('#shores').onclick = e => {
    if(e.target.tagName!=='BUTTON')return
    for(const b of e.currentTarget.children)b.setAttribute('aria-pressed',String(b===e.target))
    for(const card of grid.children){
      card.hidden=e.target.textContent!=='全部' && card.dataset.shore!==e.target.textContent
      if(card.hidden)card.querySelector('video').pause()
    }
  }
  panel.querySelector('#pick-all').onclick = () => {scenes.forEach(c=>chosen.add(c.id));update()}
  panel.querySelector('#pick-none').onclick = () => {chosen.clear();update()}
  save.onclick = () => {
    const [title,subtitle] = Array.from(panel.querySelectorAll('.batch input'),i=>i.value.trim())
    const variants = scenes.filter(c=>chosen.has(c.id)).map(c=>({
      name:c.id+'-'+c.name+(title||subtitle?'-广告':'-无字'),background:c.id,title,subtitle
    }))
    const a = document.createElement('a')
    a.href=URL.createObjectURL(new Blob([JSON.stringify({variants},null,2)],{type:'application/json'}))
    a.download='camp-plan.json'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),2000)
    notice.textContent='已导出 '+variants.length+' 条计划，可用于 camp-ad-remix。'
  }
})()
