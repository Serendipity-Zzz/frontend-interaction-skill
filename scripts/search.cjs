function designTasks(query) {
 const q=query.normalize('NFKC').toLowerCase().trim()
 const routes=[
  ['audit',/无障碍|可访问性|键盘陷阱|技术审计|a11y|对比度检查/,'技术审计','验证键盘路径、可访问名称、对比度、窄屏与异常恢复。',['F03','D09','X01','X19']],
  ['critique',/设计评审|审美|点评|评价.*设计|界面评审|设计诊断/,'设计评审','从首次使用与高频操作两种视角定位问题，按影响排序。',['P03','P02']],
  ['quieter',/柔和|低饱和|降[低一]*饱和|太[亮花艳]|刺眼|太抢眼|清淡|马卡龙|视觉降噪/,'降低视觉强度','保留主操作和状态对比，分层收敛底色、边框和装饰。',['D18','D19','D22']],
  ['colorize',/配色|调色|色板|色彩搭配|多色系|颜色搭配|加点颜色/,'配色系统','按背景、文字、操作、选中、语义和数据序列分配颜色，检查对比度。',['D39','D18','D19']],
  ['typeset',/排版|字体|字号|行距|字距|字重|中英文混排|文字层级/,'字体与排版','先区分标题、正文、辅助与数值，再检查换行、基线与窄屏阅读。',['S15','P02']],
  ['polish',/高级[感一]?|精修|打磨|太像\s*ai|ai\s*(味|感|生成)|去模板化|模板感|廉价感/,'界面精修','先检查任务入口与内容辨识度，再统一间距、基线和操作状态。',['P01','P02','P03']],
  ['document',/设计规范|设计变量|设计令牌|design\.md|design tokens/,'提取设计规范','从现有组件与样式提取角色、变量、状态和例外，写入前确认任务范围。',[]],
  ['init',/产品定位|产品上下文|product\.md/,'整理产品信息','记录目标用户、核心任务、成功信号和已确认约束。',[]]
 ]
 return routes.filter(([id,re])=>re.test(q)||new RegExp('(?:^|[\\s/])'+id+'(?:$|\\s)').test(q))
  .map(([id,,title,action,ids])=>({id,title,action,ids,file:['audit','critique'].includes(id)?'references/review.md':'references/design.md'}))
}


function rank(list,query){
const clean=x=>x.toLowerCase().replace(/下拉筐|下拉匡|xialakuang|xlk/g,'下拉框').replace(/我想要|我想做|有没有|能不能|帮我|我需要|一个|那个|这种|那种|可以|的|效果|实现|组件|给我|怎么做|[，。？?!、]/g,'').trim()
let words=clean(query).split(/\s+/).filter(Boolean),raw=query.trim().toLowerCase()
if(/^[a-z]\d{2,3}$/.test(raw))return list.filter(a=>a.id.toLowerCase()===raw)
const rules=[
[/杂志|编辑风/,["S15","P02"]],
[/点.*开.*点.*关|拨动|开关/,['F18']],[/下拉.*多选|多选.*下拉|选好几|选多个/,['D04','D08']],[/下面.*弹|底部.*(弹|拉|滑)|从下.*菜单/,['V14']],[/搜.*城市|城市.*搜|打字.*选|下拉.*搜|搜.*下拉|输入.*候选/,['F07']],[/省.*市|联动.*下拉/,['V36']],[/一屏.*一屏|整屏|全屏.*(滚|滑)|翻屏|上下翻|官网|chimney|产品宣发/,['P01']],[/个人博客|写博客|个人主页/,['P02']],[/看板|工作台|任务管理/,['P03']],[/图片.*对比|前后对比/,['M01']],[/下拉框$|^下拉$|^dropdown$/,['F16','F07','D01','D04','V36','D02','D03','D05','D06','D07','D08']],[/照片.*上传|上传.*预览/,['F21']]]
let picks=rules.find(([re])=>re.test(clean(query)))?.[1]||[]
const tasks=designTasks(query)
const target=raw.match(/\b[a-z]\d{2,3}\b/)?.[0].toUpperCase()
if(target&&list.some(a=>a.id===target))picks=[target,...picks.filter(x=>x!==target)]
const examples=[...new Set(tasks.flatMap(t=>t.ids))]
if(!picks.length&&examples.length)picks=examples
let scores=list.map(a=>{
let id=a.id.toLowerCase(),t=clean(a.title),aliases=clean(a.alias||'').split(/\s+/),f=clean(a.family),more=clean([a.x,a.y,a.z,a.section,a.k].join(' ')),bag=[t,...aliases,f,more].join(' ')
let score=words.length?0:-1
for(let w of words){let v=id===w?1500:t===w||aliases.includes(w)?125:t.startsWith(w)?105:t.includes(w)?85:aliases.some(n=>n.includes(w))?75:f.includes(w)?60:more.includes(w)?32:0
if(!v&&words.length===1&&w.length>=3){let pairs=Array.from(w.slice(1),(_,j)=>w.slice(j,j+2)),hits=pairs.filter(p=>bag.includes(p)).length;if(hits>=Math.ceil(pairs.length*.48))v=18*hits/pairs.length}
if(!v){score=-1;break}score+=v}
let j=picks.indexOf(a.id);if(j>=0&&(words.length<=1||score>0||tasks.length||id===target?.toLowerCase()||picks[0]==="S15"))score=600-j
if(id===raw)score=2000
return {a,score}}).filter(x=>x.score>0)
let strong=scores.some(x=>x.score>=32*words.length)
return scores.filter(x=>!strong||x.score>=32*words.length).sort((a,b)=>b.score-a.score).map(x=>x.a)
}
if(typeof module!=='undefined')module.exports={rank,designTasks}
if(typeof module!=='undefined'&&require.main===module){
 const tasks=designTasks(process.argv.slice(2).join(' '))
 for(const t of tasks)console.log(t.id,t.title,t.action,t.file)
 const results=rank(require('./catalog.json'),process.argv.slice(2).join(' '))
 for(const a of results.slice(0,15)){
   console.log(a.id,a.section,a.family,a.title,'·',a.x)
   if(results.length===1)console.log(a.y,a.try,a.z,a.case||'')
 }
 if(!results.length&&!tasks.length)console.log('没有匹配项，请尝试其他关键词。')
}
