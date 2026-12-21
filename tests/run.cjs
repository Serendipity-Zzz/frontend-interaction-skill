const fs = require('node:fs')
const path = require('node:path')
const {spawn} = require('node:child_process')
const assert = require('node:assert/strict')
process.chdir(path.join(__dirname,'..'))
fs.mkdirSync('.test',{recursive:true})
async function run(name){
 await new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,['tests/'+name+'.cjs'],{stdio:'inherit'})
  child.on('error',reject)
  child.on('exit',code=>code===0?resolve():reject(Error(name+' failed')))
 })
 if(['sky','embedded5','design'].includes(name))return
 const r=JSON.parse(fs.readFileSync('.test/'+name+'.json'))
 assert.deepEqual(r.errors||r.errs,[])
 if(name==='full'){
  const n=require('../scripts/catalog.json').length
  assert.equal(r.res.slice(0,5).flatMap(a=>a.tested).length,n)
  assert.deepEqual(r.res.slice(0,5).flatMap(a=>a.faults),[])
  assert.deepEqual(r.res.slice(5).flat(),[])
 }
 if(name==='extras'||name==='sweep')assert(Object.values(r.report.cases||r.report).every(x=>x==='PASS'))
}
async function series(...names){for(const n of names)await run(n)}
Promise.all([series('sites','sky'),series('full','embedded5','design'),series('paths','extras','sweep')]).then(()=>console.log('PASS')).catch(e=>{console.error(e);process.exitCode=1})
