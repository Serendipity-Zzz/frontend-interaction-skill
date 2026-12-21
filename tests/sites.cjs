const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict'),url=require('url'),path=require('path')
;(async()=>{let b=await chromium.launch({channel:'chrome'}),errors=[],report=[];try{
for(let mobile of [false,true]){
let width=mobile?375:1360,height=mobile?812:800
let p=await b.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile})
p.setDefaultTimeout(5100);p.on('pageerror',e=>errors.push(e.stack.slice(0,330)))
const run=(file)=>p.goto(url.pathToFileURL(path.resolve(file==='交互图鉴'?'交互图鉴.html':'examples/'+file+'.html')).href),wait=t=>p.waitForTimeout(t),snap=(name)=>p.screenshot({path:'.test/new'+width+name+'.png'}),pass=label=>{report.push([width,label]);console.log(width,label)}
await run('交互图鉴')
assert(!/字节|腾讯/.test(await p.locator('#quick').innerText()))
for(let [i,query] of ['产品官网','个人博客','工作台'].entries()){
await p.fill('#q',query);assert.equal(await p.locator('.tile').first().getAttribute('data-id'),'P0'+(i+1));await p.keyboard.press('Enter')
let frame=await (await p.waitForSelector('.stage iframe')).contentFrame();await frame.waitForSelector('body')
assert.equal(await frame.evaluate(()=>document.documentElement.scrollWidth),await frame.evaluate(()=>innerWidth))
if(i===0){
await frame.locator('nav a').nth(1).evaluate(n=>n.click());await wait(1550);assert.equal(await frame.locator('#mobile').getAttribute('data-phase'),'0');await frame.locator('.compose').evaluate(n=>n.click());await frame.locator('dialog textarea').press('Escape');assert(await p.locator('#viewer').isVisible())
}
if(i===1){await frame.locator('.read').click();assert(await frame.locator('article').isVisible())}
if(i===2){await frame.locator('#add').click();assert(await frame.locator('dialog').isVisible());await frame.locator('#close').click()}
await p.locator('#viewer .dhead button').last().click()
}
pass('检索与内嵌三套网站、移除来源快捷标签')
await run('P01');await wait(800);assert(await p.locator('.intro').isVisible());await snap('sign')
await wait(2300);assert.equal(await p.locator('canvas').evaluate(c=>c.width),1000);await snap('paint')
await wait(3050);await snap('home')
assert.equal(await p.locator('.land canvas').evaluate(c=>c.style.opacity),'0');pass('签名、画笔显影和首图')
if(mobile){let c=await p.context().newCDPSession(p)
for(let j=0;j<=10;j++){await c.send('Input.dispatchTouchEvent',{type:j?'touchMove':'touchStart',touchPoints:[{x:275,y:660-j*50}]});await wait(42)}await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
}else{await p.mouse.move(820,500);await p.mouse.wheel(0,530)}
await wait(450);assert(await p.evaluate(()=>scrollY>150));pass(mobile?'手指上滑':'滚轮')
for(let id of ['mobile','desk']){
let section=p.locator('#'+id)
await section.evaluate(el=>scrollTo(0,el.offsetTop-140));await wait(180)
await p.mouse.move(width/2,height/2);await p.mouse.wheel(0,630)
await p.waitForSelector('#'+id+'[data-play=playing]',{timeout:1800})
const pos=async()=>Math.abs((await section.boundingBox()).y)
let before=await p.locator('.phone').evaluate(el=>el.style.transform)
assert.equal(await section.getAttribute('data-phase'),'0')
for(let i=0;i<4;i++){await p.mouse.wheel(0,1040);await wait(170);assert(await pos()<2)}
await wait(1590)
assert.equal(await section.getAttribute('data-phase'),'1')
assert(await pos()<2)
await p.keyboard.press('PageDown');await wait(150)
assert(await pos()<2)
await p.waitForSelector('#'+id+'[data-play=done]')
assert.equal(await section.getAttribute('data-phase'),'2')
await wait(260);assert(await pos()<2)
if(id==='mobile')assert.notEqual(before,await p.locator('.phone').evaluate(el=>el.style.transform))
await snap(id)
await p.mouse.wheel(0,405);await wait(380)
assert((await section.boundingBox()).y<-200)
pass(id+' 到屏自动播放、播放期间锁定、终帧停留、下一次滚动离开')
}
await p.locator('.shelf button').last().click();await wait(850);assert(await p.locator('.strip').evaluate(el=>el.scrollLeft>20))
await p.locator('.feature button').nth(2).click();assert.match(await p.locator('blockquote').innerText(),/相册/)
await p.locator('.gallery .arrows button').last().click();await p.locator('#listen').click();assert.match(await p.locator('#listen').innerText(),/停止/);await p.locator('#listen').click()
await p.locator('.compose').click();await p.fill('textarea','风从桥下经过');await p.click('#create');assert.equal(await p.locator('.postcard').innerText(),'风从桥下经过')
const pending=p.waitForEvent('download');await p.click('[download]');let dl=await pending;assert.equal(fs.readFileSync(await dl.path(),'utf8'),'风从桥下经过');await p.click('.close')
pass('横向样张、功能切换、声景播放与停止、试写及导出内容')
await run('P02');await snap('blog');await p.fill('input','脚架');assert.equal(await p.locator('.row').count(),1)
await p.click('.title');await p.click('article .star');await p.click('#night');await p.locator('article button').nth(1).click();assert(await p.locator('body.night.large').count());await p.locator('article button').first().click();assert.equal(await p.inputValue('input'),'脚架')
await p.reload();await p.click('#save');assert.equal(await p.locator('.row').count(),1);await p.click('.star');assert.equal(await p.locator('.row').count(),0);pass('博客正文搜索、阅读、书签保存、重载和移除')
await run('P03');await snap('board');await p.click('#add');await p.fill('[name=title]','测试日落');await p.click('form .primary');assert.equal(await p.locator('.card').count(),7)
if(mobile){await p.getByText('测试日落').click();await p.selectOption('[name=status]','已交付');await p.click('form .primary')}else await p.locator('.card').filter({hasText:'测试日落'}).dragTo(p.locator('.col').last(),{targetPosition:{x:25,y:25}})
assert.match(await p.locator('.col').last().innerText(),/测试日落/);assert.match(await p.locator('.stats').innerText(),/43%/)
await p.getByText('测试日落').click();await p.click('#remove');assert.equal(await p.locator('.card').count(),6);await p.click('#undo');await p.reload();assert.equal(await p.locator('.card').count(),7);await p.click('#mode');await p.fill('input[type=search]','测试');assert.equal(await p.locator('.card').count(),1);pass('工作台新增、状态调整、统计、删除、撤销、重载、筛选')
await p.close()
}
console.log(errors);assert.equal(errors.length,0);fs.writeFileSync('.test/sites.json',JSON.stringify({report,errors}))
}finally{await b.close()}})()

