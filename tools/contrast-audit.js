import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

function hexToRgb(hex) {
  hex = hex.replace('#','')
  if (hex.length === 3) hex = hex.split('').map(c=>c+c).join('')
  const num = parseInt(hex,16)
  return [(num>>16)&255, (num>>8)&255, num&255]
}

function luminance([r,g,b]){
  const srgb = [r,g,b].map(v=>v/255).map(v=> v<=0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055,2.4))
  return 0.2126*srgb[0] + 0.7152*srgb[1] + 0.0722*srgb[2]
}

function contrast(hexA, hexB){
  const L1 = luminance(hexToRgb(hexA))
  const L2 = luminance(hexToRgb(hexB))
  const light = Math.max(L1,L2)
  const dark = Math.min(L1,L2)
  return (light+0.05)/(dark+0.05)
}

function extractRootVars(filePath){
  const txt = fs.readFileSync(filePath,'utf8')
  const m = txt.match(/:root[\s\S]*?\}/)
  if(!m) return {}
  const root = m[0]
  const vars = {}
  root.replace(/--([a-z0-9-]+)\s*:\s*([^;]+);/gi,(_,k,v)=>{ vars['--'+k]=v.trim(); })
  return vars
}

const files = [path.join(__dirname,'..','src','App.css'), path.join(__dirname,'..','src','index.css')]
let vars = {}
files.forEach(f=>{ if(fs.existsSync(f)){ Object.assign(vars, extractRootVars(f)) } })

const pairs = [
  {a: vars['--black']||'#111111', b: vars['--white']||'#ffffff', name:'Body text on background'},
  {a: vars['--white']||'#ffffff', b: vars['--footer-bg']||'#0a1628', name:'Footer text on footer bg'},
  {a: vars['--footer-faint']||'#94a3b8', b: vars['--footer-bg']||'#0a1628', name:'Footer faint on footer bg'},
  {a: vars['--primary-blue']||'#1a6fc4', b: vars['--white']||'#ffffff', name:'Primary blue on white'},
]

console.log('Contrast Audit Report')
pairs.forEach(p=>{
  const ca = p.a.match(/var\(/) ? p.a : p.a.split(' ')[0]
  const cb = p.b.match(/var\(/) ? p.b : p.b.split(' ')[0]
  try{
    const ratio = contrast(ca,cb).toFixed(2)
    console.log(`${p.name}: ${ca} on ${cb} => ${ratio}:1`)
  }catch(e){ console.log('error computing',p, e.message) }
})

// Check thresholds
console.log('\nRecommendations:')
const r = contrast(vars['--footer-faint']||'#94a3b8', vars['--footer-bg']||'#0a1628')
if(r < 4.5) console.log('- Increase --footer-faint value to reach >= 4.5 contrast against --footer-bg')
else console.log('- Footer faint color passes contrast')

process.exit(0)
