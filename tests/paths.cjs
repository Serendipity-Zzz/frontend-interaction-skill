const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict')
;(async()=>{let b=await chromium.launch({channel:'chrome'});try{
let reports=[],errs=[]
for(let mobile of [false,true]){
let p=await b.newPage({viewport:mobile?{width:375,height:812}:{width:1440,height:930},hasTouch:mobile,isMobile:mobile})
p.setDefaultTimeout(10000);await p.addInitScript(()=>{let text='';Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>text=v,readText:async()=>text}})})
p.on('pageerror',e=>errs.push(e.message))
await p.goto(require('url').pathToFileURL(path.resolve('交互图鉴.html')).href)
let $=s=>p.locator(s),q=s=>$('.stage '+s),click=async el=>{await el[mobile?'tap':'click']()},open=async id=>{await click($('[data-id='+id+']'));await p.waitForSelector('#viewer[open] .stage');assert((await $('#prompt').inputValue()).includes(id))},close=async()=>{await click($('#viewer .dhead button').last());await p.waitForSelector('#viewer:not([open])',{state:'attached'})},snap=async name=>{await p.waitForTimeout(300);await p.screenshot({path:'.test/'+(mobile?'mob':'desk')+name+'.png'})},pass=x=>{reports.push([mobile?'touch':'desktop',x])}
await snap('home');await $('#q').fill('下拉框');assert.equal(await $('.tile').first().getAttribute('data-id'),'F16');if(!mobile)await snap('dropdown');await open('F16');await q('select').selectOption({label:'预发布'});assert.match(await q('output').innerText(),/已选择.*预发布/);await close();await open('V36');await q('select').first().selectOption({label:'杭州'});assert.equal(await q('select').last().inputValue(),'');await q('select').last().selectOption({label:'杭州东'});assert.match(await q('output').innerText(),/杭州东/);await close();await $('#q').fill('');await open('F18');await snap('switch');await click(q('[role=switch]'));await snap('off');assert.equal(await q('[role=switch]').getAttribute('aria-checked'),'false');assert.match(await q('output').innerText(),/不再发送/);pass('F18 switch off');await click(q('.failnext'));await click(q('[role=switch]'));await q('.failed:not([hidden])').waitFor();assert.equal(await q('[role=switch]').getAttribute('aria-checked'),'false');await click(q('.failed button'));assert.equal(await q('[role=switch]').getAttribute('aria-checked'),'true');await click(q('[role=switch]'));pass('F18 rollback + retry')
if(!mobile){await p.keyboard.press('Space');await click(p.locator(".growDemo"));assert(await p.locator(".notes").isHidden());await click(p.locator(".growDemo"));assert.equal(await q('[role=switch]').getAttribute('aria-checked'),'true');await click($('.copy'));await p.waitForFunction(()=>document.querySelector('#msg').value==='已复制');assert(await p.evaluate(async()=> (await navigator.clipboard.readText()).replace(/\r/g,'')===document.querySelector('#prompt').value));pass('Space + clipboard')}
await close();await open('F07');await q('#city').fill('南')
if(!mobile){await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');assert.equal(await q('#city').inputValue(),'南京');await p.keyboard.press('ArrowDown');await p.keyboard.press('Escape');assert(await $('#viewer').isVisible());assert.equal(await q('#city').getAttribute('data-id'),'NKG');await p.keyboard.press('Escape');await p.waitForSelector('#viewer',{state:'hidden'});assert.equal(await p.evaluate(()=>document.activeElement.dataset.id),'F07');pass('F07 keyboard + Esc twice + restore id & focus')}
else{await click(q('#city1'));assert.equal(await q('#city').inputValue(),'南宁');pass('F07 touch');await close()}
await p.locator("#q").fill('X16');await open('X16');await click(q('.drag button').first());assert.match(await q('.drag span').first().innerText(),/乙/);pass('X16 button')
if(!mobile){async function drag(cancel){let z=await q('.drag span').first().boundingBox();await p.mouse.move(z.x+6,z.y+5);await p.mouse.down();await p.mouse.move(z.x+6,z.y+55,{steps:5});if(cancel)await p.keyboard.press('Escape');await p.mouse.up()}
await drag(true);assert.match(await q('.drag span').first().innerText(),/乙/);await drag(false);assert.match(await q('.drag span').first().innerText(),/甲/);pass('X16 drag + Escape')}
await close();await p.locator("#q").fill('X01');await open('X01');await click(q('.demo>button'));await p.keyboard.press('Escape');assert(await $('#viewer').isVisible());assert(!await q('dialog').isVisible());await click(q('.demo>button'));await click(q('form button').last());assert.match(await q('.draft').innerText(),/为空/);await close();pass('X01 cancel and confirm')
await click($('#nav button').nth(1));await p.waitForSelector('[data-id=S01]');await snap('styles')
for(let i of [1,2,13,19,23,30,31,33]){
await open('S'+String(i).padStart(2,0))
if([1,2,19,31,33].includes(i))await snap('s'+i)
await click(q('.entry').first());await click(q('[data-save]'));await click(q('[data-mine]'));await click(q('.entry').first());await click(q('[data-save]'));assert.equal(await q('.entry:visible').count(),0);assert.match(await q('.siteout').innerText(),/尚未/);await click(q('[data-all]'));assert.equal(await q('.entry:visible').count(),3);pass('S'+i+' select + filter + undo + empty + directory');await close()}
await click($('#nav button').nth(2));await p.waitForSelector('[data-id=V16]');await open('V16');await click(q('.pad button'));await p.waitForTimeout(740);assert(await q('.alt').count());pass('V16 particle transformation');await close()
await $('#q').fill('搜城市');await p.waitForSelector('[data-id=F07]');await open('F07');await close()
await $('#q').fill('X15');await p.emulateMedia({reducedMotion:'reduce'});await open('X15');await click(q('button'));assert.equal(await q('.tiles i').first().innerText(),'乙');assert.equal(await p.evaluate(()=>document.querySelector('.stage').getAnimations({subtree:true}).length),0);pass('search + X15 reduce')
await p.close();console.log(mobile,reports.length,errs)}
fs.writeFileSync('.test/paths.json',JSON.stringify({reports,errs}))
}finally{await b.close()}})()






