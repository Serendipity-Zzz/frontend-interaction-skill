const {chromium}=require('playwright'),assert=require('node:assert/strict'),url=require('url'),path=require('path')
;(async()=>{let b=await chromium.launch({channel:'chrome'});try{
let p=await b.newPage({viewport:{width:1896,height:882}})
await p.goto(url.pathToFileURL(path.resolve('交互图鉴.html')).href);await p.fill('#q','P01');await p.keyboard.press('Enter')
let f=await (await p.waitForSelector('.stage iframe')).contentFrame()
await f.waitForSelector('#mobile');await p.mouse.move(760,470);await p.waitForTimeout(2100)
for(let id of ['mobile','desk']){
let a=f.locator('#'+id)
await a.evaluate(n=>scrollTo(0,n.offsetTop-90));await p.waitForTimeout(200)
await p.mouse.wheel(0,500);await f.waitForSelector('#'+id+'[data-play=playing]',{timeout:2000})
await p.mouse.wheel(0,1600)
await f.waitForSelector('#'+id+'[data-play=done]',{timeout:7500})
await p.waitForTimeout(300)
assert(Math.abs(await a.evaluate(n=>n.getBoundingClientRect().top))<2)
await p.mouse.wheel(0,450);await p.waitForTimeout(360)
assert(await a.evaluate(n=>n.getBoundingClientRect().top)<-300);console.log(id,'embedded passed')
}
}finally{await b.close()}})()
