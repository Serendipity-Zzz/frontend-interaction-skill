const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict')
;(async()=>{let b=await chromium.launch({channel:'chrome'});try{
let p=await b.newPage({viewport:{width:1440,height:920}}),errs=[]
p.on('pageerror',e=>errs.push(e.stack.slice(0,280)))
p.setDefaultTimeout(4000);await p.goto(require('url').pathToFileURL(require('path').resolve('交互图鉴.html')).href)
let report=await p.evaluate(async()=>{
let cases={},q=x=>document.querySelector('.stage '+x),all=x=>Array.from(document.querySelectorAll('.stage '+x)),hit=(x='button',j=0)=>all(x)[j].click(),input=(v,x='input')=>{let n=q(x);n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}))},pick=()=>hit('[data-act]'),open=()=>hit('summary'),wait=n=>new Promise(r=>setTimeout(r,n)),status=()=>q('output').value
let paths=[()=>{q('select').selectedIndex=2;q('select').onchange()},()=>{open();hit('.options button')},()=>{open();input('2030-01-01');hit('button',1);if(!status().includes('检查'))throw Error('bad date');input('2026-01-01');hit('button',1)},()=>{open();hit('input',2)},...[5,6].map(()=>()=>{open();pick()}),()=>{input('速写');pick()},()=>hit('.picks button',2),pick,()=>input('山'),()=>input('你好','textarea'),()=>{open();hit('button',1)},()=>{open();pick()},pick,()=>hit('input',1),pick,pick,pick,()=>{open();input('测试');hit('button',1)},()=>{open();hit('button',1)},pick,pick,()=>hit('button'),open,()=>{pick();hit('button',1)},()=>{open();hit('.sceneCard')},pick,pick,pick,pick,pick,()=>hit('button',3),()=>hit('input'),open,()=>input(3),...Array.from({length:4},()=>()=>hit('button',3)),pick]
for(let i=1;i<=40;i++){let id='D'+pad(i);try{inspect(id);let before=q('.product').outerHTML+status();paths[i-1]();await wait(i===30?130:20);if(before===q('.product').outerHTML+status())throw Error('no change');cases[id]='PASS'}catch(e){cases[id]=e.message}}
for(let a of D.filter(a=>a.id.startsWith('M'))){inspect(a.id);input(0);let before=q('.frames').innerHTML;input(100);cases[a.id]=before!==q('.frames').innerHTML&&status()==='100%'?'PASS':'bad frame'}
let search={}
for(let term of ['下拉框','下拉框 多选','那个从下面弹出来的菜单','想要那种点一下开再点一下关的按钮','一屏一屏往下滑','搜城市','字节','腾讯','xialakuang','图片对比','V36','开关','拖拽'])search[term]=rank(D,term).slice(0,4).map(x=>x.id)
dlg.close();return {cases,search}})
console.log(Object.entries(report.cases).filter(x=>x[1]!=='PASS'),report.search)
for(let w of [1440,375]){
await p.setViewportSize({width:w,height:w>400?920:812})
for(let id of ['D04','F21']){
await p.locator('#q').fill(id);await p.locator('.tile').first().click()
if(id==='D04'){await p.locator('.stage summary').click();await p.locator('.stage input').nth(2).check();await p.screenshot({path:'.test/'+id+w+'.png'});assert.equal(await p.locator('.stage .picks button').count(),3)}
else {await p.locator('.stage input').setInputFiles({name:'photo.jpg',mimeType:'image/jpeg',buffer:fs.readFileSync('assets/1.jpg')});assert.match(await p.locator('.stage output').innerText(),/photo.jpg/)}
await p.locator('#viewer .dhead button').last().click()
}}
console.log(errs);fs.writeFileSync('.test/extras.json',JSON.stringify({report,errs}))
}finally{await b.close()}})()

