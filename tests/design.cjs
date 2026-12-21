const assert=require('node:assert/strict')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const {chromium}=require('playwright')
const {rank,designTasks}=require('../scripts/search.cjs')
const data=require('../scripts/catalog.json')
const {contrast,ratioLabel}=require('../scripts/contrast.cjs')
const cases=[
 ['让这个页面看起来更高级一点','polish','P01'],
 ['把这个页面的颜色调得柔和一点','quieter','D18'],
 ['检查网站的无障碍问题','audit','F03'],
 ['字体层级','typeset','S15'],
 ['那个从下面弹出来的菜单',null,'V14'],
 ['下拉框 多选',null,'D04'],
 ['我的页面太像AI生成的了','polish','P01'],
 ['帮我把首页改成杂志风格',null,'S15'],
 ['一屏一屏往下滑',null,'P01'],
 ['做一次设计评审','critique','P03'],
 ['多色系配色','colorize','D39'],
 ['提取设计规范','document',null],
 ['产品定位','init',null],
 ['P02 排版','typeset','P02']
]
assert.equal(contrast('#fff','#000'),21)
assert.equal(contrast('#222222','#222'),1)
assert.throws(()=>contrast('#fff8','#000'))
assert.equal(ratioLabel(4.4983,4.5),'4.49')
assert(contrast('#777','#fff')<4.5 && contrast('#767676','#fff')>4.5)
assert.deepEqual(designTasks('quieter typeset').map(x=>x.id),['quieter','typeset'])
for(const item of data)assert.equal(rank(data,item.id)[0].id,item.id)
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const page=await browser.newPage({viewport:{width:375,height:812}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>window.lastPrompt=text}}))
  await page.goto(pathToFileURL(path.resolve('交互图鉴.html')).href)
  for(const [query,task,id] of cases){
   assert.equal(designTasks(query)[0]?.id??null,task,query)
   if(id)assert.equal(rank(data,query)[0].id,id,query)
   await page.fill('#q',query)
   if(id)assert.equal(await page.locator('.tile').first().getAttribute('data-id'),id)
   if(task){
    await page.locator('#tasks button').first().click()
    assert((await page.evaluate(()=>window.lastPrompt)).startsWith('$frontend-interaction '+task+' '))
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }else assert.equal(await page.locator('#tasks button').count(),0)
  }
  assert.deepEqual(errors,[])
  console.log('PASS · design, search, contrast, mobile prompts')
 }finally{await browser.close()}
})()
