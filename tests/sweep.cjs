const {chromium}=require('playwright'),fs=require('fs'),path=require('path')
;(async()=>{let b=await chromium.launch({channel:'chrome'});try{
let p=await b.newPage({viewport:{width:1440,height:920}}),errs=[]
p.on('pageerror',e=>errs.push(e.message+' '+e.stack?.split('\n')[1]))
await p.goto(require('url').pathToFileURL(path.resolve('交互图鉴.html')).href)
let report=await p.evaluate(async()=>{
let cases={},root=()=>$('.stage'),q=x=>root().querySelector(x),all=x=>[...root().querySelectorAll(x)],sleep=t=>new Promise(r=>setTimeout(r,t))
function hit(s='button',i=0){let b=all(s)[i];if(!b||!b.offsetWidth||b.disabled)throw Error('not available '+s+i);b.click();return b}
function set(s,v,j=0){let input=all(s)[j];input.value=v;for(let t of ['input','change'])input.dispatchEvent(new Event(t,{bubbles:true}));return input}
let out=()=>q('output')?.value,has=t=>root().innerText.includes(t),alt=()=>q('.product').classList.contains('alt'),range=()=>set('[type=range]',78)
let f=[
()=>{set('input','李果');hit();return all('.person strong').every(n=>n.textContent==='李果')},
async()=>{hit();set('input','武汉');await sleep(970);return has('苏州')&&has('未保存')},
()=>{hit('a');return document.activeElement===q('summary')},
()=>{set('textarea','# 新标题');return has('新标题')},
()=>{hit();return has('已支付')},
async()=>{hit();q('button').click();await sleep(880);return has('保存 1 次')},
()=>{set('input','南');hit('[role=option]',1);hit();return has('南宁 → 杭州东')},
()=>{hit('input',1);hit();return out().includes('站内信')},
()=>{hit('button',1);return has('5 月 2 日')&&all('button')[4].disabled},
()=>{set('input','a@b.test',1);hit();return has('已订阅')},
()=>{set('input','桃园');hit();return has('已创建')},
()=>{set('input','4');return has('48')},
()=>{hit('a');return selected.id==='F03'},
()=>{hit('input',2);return has('¥8')},
()=>{hit('.stars button',3);hit('.base button');return has('4 星')},
()=>{set('select','预发布');return has('已选择')},
()=>{range();return has('78%')&&q('.view').style.filter},
()=>{hit();return has('已暂停')&&has('已关闭')&&q('button').ariaChecked==='false'},
()=>{set('textarea','展览\n周四');hit();return has('周四')},
()=>{set('input','14:07');return has('按整刻')},
async()=>{let dt=new DataTransfer();dt.items.add(new File(['test'],'景观.png',{type:'image/png'}));q('input').files=dt.files;q('input').dispatchEvent(new Event('change'));hit();await sleep(240);hit();let c=has('取消');hit();await sleep(1930);return c&&has('模拟完成')},
()=>{hit();return has('许')&&q('.face').textContent==='许'},
()=>{hit();return has('无未读')},
()=>{hit();return has('已收藏')},
()=>{hit();return has('转运中心')},
()=>{hit('input',1);return q('progress').value===2},
()=>{hit();return has('8,208')},
()=>{hit();return q('td').textContent==='暮色'},
()=>{hit('[role=tab]',1);return has('7 / 10')},
()=>{hit('.pill',2);return has('建筑 · 1')},
()=>{set('input','123');hit();return has('完整')},
()=>{hit();return q('[popover]').matches(':popover-open')},
()=>{range();return q('.model div').style.padding==='30px'},
()=>{hit();return out().includes('已选中')},
()=>{hit();return has('已选中')},
()=>{hit();return q('.wrap.thin')},
()=>{q('.reading').scrollTop=100;hit();return !q('.reading').scrollTop},
()=>{hit();return q('.tiles.single')},
()=>{range();return q('.resizer').style.width==='78%'},
()=>{hit();return has('按行列')}
]
let x=[
()=>{hit();hit('dialog form button',0);hit();hit('dialog form button',1);return has('已移除')},
()=>{q('.tip button').focus();return q('.tip span').offsetWidth},
()=>{hit();return has('已完成')},
()=>{hit();set('input','新名称');hit();return has('新名称')},
()=>{hit();return has('周报')},
()=>{hit();return has('24 条')},
()=>{hit();return has('重连成功')},
()=>{hit();let t=has('已归档');hit();return t&&has('收件箱 · 周报')},
async()=>{hit();await sleep(1190);return has('结果 B · 已忽略 A')},
async()=>{hit();let t=has('13');await sleep(925);return t&&has('已恢复')},
()=>{hit();return has('订单 #11')},
()=>{hit();return has('河流')},
()=>{hit();return has('1')},
()=>{hit();return has('下载 PDF')},
()=>{hit();return q('.tiles i').textContent==='乙'},
()=>{hit();return q('.drag span').textContent.includes('乙')},
()=>{hit();hit('i button');return has('已归档')},
async()=>{q('.scroll').scrollTop=500;await sleep(65);return q('progress').value>.96},
()=>{hit();return has('已同步')},
async()=>{hit();await sleep(380);hit();return has('已停止')&&has('沿')},
()=>{hit();return has('有新消息')},
()=>{hit();return has('已取消')},
()=>{set('input','2027-05-11');hit();return has('2027-05-11')},
async()=>{hit();await sleep(3110);return has('可重试')}
]
let v=[
()=>{hit('.pad>button');return alt()},
()=>{hit();hit('button',1);return alt()&&q('.stronger')},
()=>{hit();return getComputedStyle(q('.darkpanel h3')).fontWeight==='700'},
()=>{let n=q('.answer p');hit();return q('.answer p')===n&&all('.answer p').length===2},
()=>{hit();return getComputedStyle(q('.filenames div')).direction==='rtl'},
()=>{hit();return getComputedStyle(q('.triangle')).transform!=='none'},
()=>{hit();return q('.tracks div').getAnimations().length},
()=>{hit();return has('有新消息')},
()=>{hit();return has('herunterladen')},
()=>{range();return has('78 px')},
()=>{set('select','30 天');hit();return has('1,826')},
()=>{hit();return has('已收藏')},
()=>{set('select','4 项');return q('.mode select')},
()=>{hit();return has('下一首')},
()=>{hit('button',1);return has('移除权限')},
()=>{hit();return alt()&&all('.particles span').length===64},
()=>{range();return q('.product').style.getPropertyValue('--x')==='78%'},
()=>{hit();return alt()},
()=>{hit();return alt()},
()=>{hit();return q('.overlap').scrollTop>100},
()=>{hit();hit('.sheet button');return has('本周排期')},
()=>{set('input','导出');hit('.cmds button');hit('.cmds button');return has('已模拟导出')},
()=>{range();hit();return q('input').value==='50'},
async()=>{hit();await sleep(680);return has('已完成')&&!has('传输失败')},
()=>{hit();return q('.up')},
()=>{hit('.dock button',1);return out()==='作品'},
()=>{range();return has('50 px')},
()=>{hit('.pad>button');return q('.fan .active')},
()=>{range();return has('230%')},
()=>{hit();return q('input').value==='50'},
()=>{hit();return alt()},
()=>{hit();return has('4.2 公里')},
()=>{let n=q('.carousel .center');hit();return n!==q('.carousel .center')},
()=>{hit();return alt()},
()=>{hit('.drill button');return has('月度详情')},
()=>{set('select','杭州');return has('上级已变化')&&all('select')[1].value===''},
()=>{hit();return has('13 / 20')},
()=>{range();return q('.split').style.gridTemplateColumns.includes('64fr')},
async()=>{await sleep(50);hit('summary',1);await sleep(40);return all('details[open]').length===1&&has('请保留')},
()=>{hit('button',1);return has('请核对')},
()=>{hit();return has('南门集合')},
async()=>{hit();await sleep(1650);return has('10 / 10')},
()=>{hit('input',1);hit();return has('取消后')}
]
for(let [prefix,checks] of Object.entries({F:f,X:x,V:v})){for(let i=0;i<checks.length;i++){
let id=prefix+pad(i+1);try{inspect(id);let success=await checks[i]();cases[id]=success?'PASS':'FAIL '+root().innerText.slice(-110)}catch(e){cases[id]=e.message}}}
return cases})
console.log('total',Object.keys(report).length,Object.entries(report).filter(([k,v])=>v!=='PASS'),errs)
fs.writeFileSync('.test/sweep.json',JSON.stringify({report,errs}))
}finally{await b.close()}})()

