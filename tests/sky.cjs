const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{let b=await chromium.launch({channel:'chrome'});try{
let p=await b.newPage({viewport:{width:1536,height:1000}})
await p.goto(require('url').pathToFileURL(require('path').resolve('交互图鉴.html')).href)
await p.getByRole('button',{name:/导航与菜单/}).click()
await p.waitForFunction(()=>results.length===15);await p.locator('[data-id=D18]').scrollIntoViewIfNeeded()
await p.mouse.move(5,5);await p.waitForTimeout(450)
await p.screenshot({path:'.test/navpastel.png'})
for(let id of ['D17','D18','D19','D20','D21','D22','V39','F18','F07','D04']){
await p.evaluate(id=>inspect(id),id)
let b=p.locator('.stage .navrow button').first()
if(await b.count()){assert.equal(await b.evaluate(n=>getComputedStyle(n).backgroundColor),id==='D18'?'rgb(197, 233, 227)':'rgb(200, 221, 236)');await b.click();await p.waitForTimeout(250);assert.equal(await b.evaluate(n=>getComputedStyle(n).backgroundColor),id==='D18'?'rgb(156, 211, 205)':'rgb(175, 195, 216)')}
if(id==='D18')await p.screenshot({path:'.test/activepastel.png'})
}
}finally{await b.close()}})()



