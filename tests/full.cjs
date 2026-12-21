const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert'),path=require('path')
;(async()=>{let b=await chromium.launch({channel:'chrome'});try{
let p=await b.newPage({viewport:{width:1440,height:920}});p.setDefaultTimeout(3000);let errors=[];p.on('pageerror',e=>errors.push(e.message.slice(0,150)))
await p.goto(require('url').pathToFileURL(path.resolve('交互图鉴.html')).href)
let res=[]
for(let k=0;k<5;k++){
await p.evaluate(k=>go(keys[k]),k);await p.waitForFunction(i=>section===i,k)
await p.waitForTimeout(210)
let ids=await p.evaluate(()=>results.map(a=>a.id))
if(true)await p.screenshot({fullPage:false,path:'.test/grid'+k+'.png'})
let z=await p.evaluate(()=>{
let faults=[],tested=[]
for(let el of document.querySelectorAll('.tile')){try{
el.click()
let a=selected,root=$('.stage'),q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
if(!dlg.open||!$('#prompt').value.includes(a.id)||!root.innerText.trim()||!q('button,input,a,summary,select,textarea,[tabindex]'))throw Error('entry')
for(let e of root.querySelectorAll('*'))for(let name of e.getAttributeNames())if(name.startsWith('on')&&!e[name])throw Error('handler '+e.getAttribute(name))
let problems=Array.from(root.querySelectorAll('button:not([disabled])')).filter(n=>n.offsetWidth&&n.scrollWidth>n.clientWidth+3).map(n=>n.textContent)
if(problems.length)faults.push([a.id,problems])
if(a.theme){q('[data-explore]').click()
for(let j=0;j<3;j++){
let n=a.theme[5].split(',')[j],select=()=>q('[data-j="'+j+'"]').click();select()
if(q('h3').textContent!==n)throw Error('detail')
q('[data-save]').click();q('[data-mine]').click()
if(q('[data-mine] span').textContent!=='1'||all('.entry:not([hidden])').length!==1)throw Error('count')
q('[data-save]').click();if(all('.entry:not([hidden])').length||!q('.siteout').value.includes('尚未'))throw Error('empty filter');q('[data-back]').click();q('[data-all]').click()
if(q('[data-mine] span').textContent!=='0')throw Error('undo')
}}
if(a.case)for(let n of all('[data-answer]')){n.click();if(!q('output').value.includes(a.case[3])||q('output').value.startsWith('可取')!==(n.dataset.answer==='true'))throw Error('choice')}
resetDemo();tested.push(a.id)
}catch(e){faults.push([el.dataset.id,e.message])}}
dlg.close();return {faults,tested}
})
console.log('section',k,ids.length,z.tested.length,z.faults);res.push(z)
}
for(let width of [1440,1024,768,390,320]){
await p.setViewportSize({width,height:860})
let facts=await p.evaluate(()=>{
let faults=[]
for(let a of D){
inspect(a.id)
let stage=$('.stage'),sx=stage.getBoundingClientRect()
let bad=Array.from(stage.querySelectorAll('button,select,.entry,.person,.week,.line,.product,.site,.sitebar,.sitefoot,.features,.lead,.collection,.pad,.cap,.tiles,.faq,.banner,.admin,.duo,.demo,.base,.preference,.stats,.sheet,.cmds,.wizard,.choice')).filter(n=>n.offsetWidth&&(n.scrollWidth>n.clientWidth+3&&!n.classList.contains('pad')||n.getBoundingClientRect().right>sx.right+3||n.getBoundingClientRect().left<sx.left-3))
if(bad.length||$('.dbody').scrollWidth>$('.dbody').clientWidth+2)faults.push([a.id,...bad.map(n=>n.className||n.innerText.slice(0,6))])
}
dlg.close();return faults})
console.log(width,JSON.stringify(facts).slice(0,1200));res.push(facts)
}
console.log('errors',errors.slice(0,12));fs.writeFileSync('.test/full.json',JSON.stringify({res,errors}))
}finally{await b.close()}})()

