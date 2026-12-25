// From the repository root, run node _studio/build.mjs with esbuild 0.28.2 on PATH.
// Keep the live catalogue, styles outside the markers and the Notion client in place.
import {readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const page=new URL('../studio.html',import.meta.url)
const load=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const jsx=execFileSync(process.env.ESBUILD || 'esbuild',[
  '--loader=jsx','--jsx-factory=H.createElement','--jsx-fragment=H.Fragment',
  '--target=es2021','--minify-whitespace','--charset=utf8','--legal-comments=none'
],{input:load('workflow.jsx'),encoding:'utf8'})
function writeBlock(html,type,body) {
  const begin='/* studio '+type+' start */', end='/* studio '+type+' end */'
  if(html.split(begin).length!==2||html.split(end).length!==2||html.indexOf(begin)>html.indexOf(end))
    throw Error('Expected exactly one '+type+' block')
  return html.slice(0,html.indexOf(begin)+begin.length)+'\n'+body.trim()+'\n'+html.slice(html.indexOf(end))
}
if (/<\/script/i.test(jsx))throw Error('Invalid inline script')
const css=writeBlock(load('../studio.html'),'css',load('workflow.css'))
writeFileSync(page,writeBlock(css,'jsx',jsx))
