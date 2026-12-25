// Keep the existing plan field, including custom values, for Notion and CSV.
window.campPicker = (() => {
  const scenes = window.campScenes || []
  function initial(entry, query) {
    if (entry.Skill !== 'camp-ad-remix' || query.has('plan')) return {}
    const scene = scenes.find(c => c.id === query.get('bg'))
    return scene ? {背景:scene.preset} : {}
  }
  function render(el, plan, change, entry) {
    if (!scenes.length) return null
    const selected = scenes.find(c => [c.name,c.preset,c.id].includes(plan.背景))
    return el('details',{className:'scene-picker',key:plan.方案编号,
      open:entry?.Skill==='camp-ad-remix'||!!selected},
      el('summary',null,'背景参考',el('span',null,selected?.preset||'选择场景')),
      el('div',{className:'scene-options'},scenes.map(c =>
        el('button',{type:'button',key:c.id,'aria-pressed':c===selected,
          title:c.description+c.use,'aria-label':'选用'+c.preset,
          onClick:()=>change({背景:c.preset})},
          el('img',{src:'backgrounds/'+c.id+'.jpg',loading:'lazy',alt:''}), c.preset
        ))),
      el('a',{href:'./#backgrounds',target:'_blank',rel:'noopener'},'预览背景与来源 ↗')
    )
  }
  return {initial,render}
})()
