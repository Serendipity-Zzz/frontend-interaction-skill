function flip(b,on,off){let t=b.ariaPressed!=='true';b.ariaPressed=String(t);b.textContent=t?on:off}
function race(o){let key=o.key=Symbol(),revision=0;function query(t,ms){let v=++revision;setTimeout(()=>{if(key!==o.key)return;if(v===revision)o.value='结果 '+t;else o.value+=' · 已忽略 '+t},ms)}o.value='A 慢 · B 快';query('A',1050);query('B',300)}
function reorder(p){let ns=[...p.children],pos=ns.map(n=>n.getBoundingClientRect().left);p.append(ns[0]);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)ns.forEach((n,i)=>{n.getAnimations().forEach(a=>a.cancel());n.animate([{transform:'translateX('+(pos[i]-n.getBoundingClientRect().left)+'px)'},{transform:'none'}],{duration:240,easing:'ease-out'})})}
function bind(){const $=s=>document.querySelector('.stage '+s);
const city=$('#city')
if(city){
let opts=$('#options'),out=opts.nextSibling,active=-1,results=[],composing=false
const cities=[['南京','NKG'],['南宁','NNG'],['南昌','KHN'],['济南','TNA'],['上海','SHA'],['北京','BJS']]
function close(){active=-1;city.ariaExpanded='false';city.removeAttribute('aria-activedescendant');opts.hidden=true}
function choose(i){if(!results[i])return;city.value=results[i][0];city.dataset.id=results[i][1];out.value='已选 '+city.value+' · '+city.dataset.id;close()}
function search(){
 close();delete city.dataset.id;out.value='待选择';if(!city.value.trim()||composing)return
 results=cities.filter(([n])=>n.includes(city.value.trim()))
 if(!results.length){out.value='没有匹配城市，试试「南」';return}
 opts.replaceChildren()
 results.forEach(([n],i)=>{let d=document.createElement('div');d.role='option';d.id='city'+i;d.textContent=n;d.ariaSelected='false';d.onpointerdown=e=>e.preventDefault();d.onclick=()=>choose(i);opts.append(d)})
 opts.hidden=false;city.ariaExpanded='true';out.value=results.length+' 个候选'
}
city.oninput=search;city.onblur=close;city.oncompositionstart=()=>{composing=true;close()};city.oncompositionend=()=>{composing=false;search()}
city.onkeydown=e=>{if(composing||e.isComposing)return
if(e.key==='Escape'&&!opts.hidden){e.preventDefault();close();if(city.dataset.id)out.value='已选 '+city.value;return}
if(e.key==='Enter'&&active>=0){e.preventDefault();choose(active);return}
if(!['ArrowUp','ArrowDown'].includes(e.key))return
e.preventDefault();if(opts.hidden){let prev=city.dataset.id;search();if(prev)city.dataset.id=prev;}if(opts.hidden)return
active=(active<0?(e.key==='ArrowUp'?results.length-1:0):(active+(e.key==='ArrowUp'?-1:1)+results.length)%results.length)
Array.from(opts.children).forEach((d,i)=>d.ariaSelected=String(i===active))
city.setAttribute('aria-activedescendant','city'+active)
}
}
const note=$('#note');if(note)note.ontoggle=()=>{if(note.matches(':popover-open')){let a=note.previousSibling.getBoundingClientRect();note.style.left=Math.max(8,Math.min(a.left,innerWidth-note.offsetWidth-12))+'px';note.style.top=(a.bottom+note.offsetHeight+10<innerHeight?a.bottom+6:Math.max(8,a.top-note.offsetHeight-6))+'px'}}

const star=$('.stars')
if(star)for(let i=1;i<=5;i++){let b=document.createElement('button');b.ariaLabel=i+' 星';b.textContent='☆';b.onclick=()=>{Array.from(star.children).forEach((s,j)=>{s.textContent=j<i?'★':'☆';s.ariaPressed=String(j+1===i)});star.nextSibling.value=i+' 星'};star.append(b)}
const tabs=$('.tabs')
if(tabs){
tabs.innerHTML='<div role=tablist aria-label="项目"><button id=t1 role=tab aria-controls=p1>概览</button> <button id=t2 role=tab aria-controls=p2>进展</button></div><div id=p1 role=tabpanel tabindex=0 aria-labelledby=t1>3 个待办 · 2 位成员</div><div id=p2 role=tabpanel tabindex=0 aria-labelledby=t2>已完成 7 / 10</div>'
let bs=tabs.querySelectorAll('button');function select(i){bs.forEach((b,j)=>{b.ariaSelected=String(j===i);b.tabIndex=j===i?0:-1;tabs.children[j+1].hidden=j!==i})}select(0)
bs.forEach((b,j)=>{b.onclick=()=>select(j);b.onkeydown=e=>{let i={ArrowRight:1-j,ArrowLeft:1-j,Home:0,End:1}[e.key];if(i!=null){e.preventDefault();select(i);bs[i].focus()}}})}
const ed=$('.edit')
if(ed){let v='秋季画展';function draw(f){ed.innerHTML='<b></b><button>改名</button>';ed.firstChild.textContent=v;if(f)ed.lastChild.focus();ed.lastChild.onclick=()=>{ed.innerHTML='<input aria-label="标题" required><button>确认</button><button>取消</button>';let n=ed.firstChild;n.value=v;n.select();n.nextSibling.onclick=()=>{if(n.value.trim()){v=n.value.trim();draw(true)}else n.focus()};ed.lastChild.onclick=()=>draw(true);n.onkeydown=e=>{if(e.isComposing)return;if(e.key==='Enter')n.nextSibling.click();if(e.key==='Escape'){e.preventDefault();draw(true)}}}}draw(false)}
const stream=$('.stream')
if(stream){stream.innerHTML='<span>等待生成</span><button>开始生成</button><output></output>';let [a,b,o]=stream.children,t;function stop(s){clearInterval(t);t=null;o.value=s;b.textContent='重新生成'}b.onclick=()=>{if(t)return stop('已停止');a.textContent='';b.textContent='停止';o.value='生成中';let s='沿着河岸向前走，你会发现一座蓝色的灯塔。';t=setInterval(()=>{if(!stream.isConnected)return clearInterval(t);a.textContent+=s[0];s=s.slice(1);if(!s)stop('已完成')},130)}}
const drag=$('.drag')
if(drag){drag.innerHTML='<div><span>⠿　甲</span><button>下移</button></div><div><span>⠿　乙</span><button>上移</button></div><output></output>'
let root=drag,pressed=null
function swap(b){let n=root.children[1];root.prepend(n);root.children[0].lastChild.textContent='下移';root.children[1].lastChild.textContent='上移';root.lastChild.value='当前首项 '+n.firstChild.textContent.slice(2);if(b)b.focus()}
drag.querySelectorAll('button').forEach(b=>b.onclick=()=>swap(b))
drag.querySelectorAll('span').forEach(n=>{n.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;pressed=e.pointerId;n.setPointerCapture(pressed);let y=e.clientY;n.onpointermove=e=>{if(e.pointerId===pressed)n.style.transform='translateY('+Math.max(-48,Math.min(48,e.clientY-y))+'px)'};n.onpointerup=e=>{if(pressed===e.pointerId&&(e.clientY-y)*(root.firstChild===n.parentNode?1:-1)>22)swap();clear()};function clear(){pressed=null;n.style.transform=''}n.onlostpointercapture=n.onpointercancel=clear;root.onkeydown=e=>{if(e.key==='Escape')clear()};drag.cancel=()=>{let was=pressed!==null;clear();return was}}})}
const sw=$('.swipe button')
if(sw){let x,skip=false;sw.onclick=()=>{if(!skip)sw.nextSibling.hidden=!sw.nextSibling.hidden;skip=false};sw.onpointerdown=e=>{x=e.clientX;skip=false;sw.setPointerCapture(e.pointerId)};sw.onpointerup=e=>{if(Math.abs(x-e.clientX)>22){skip=true;sw.nextSibling.hidden=e.clientX>x;setTimeout(()=>skip=false,200)}}}
}

function btn(t,code='',cls=''){return `<button class="${cls}" onclick="${code}">${t}</button>`}
function tag(t){return '<i>'+t+'</i>'}
function row(a,b=''){return '<div class="line">'+a+'<div class="sp"></div>'+b+'</div>'}
function pair(a,b){return '<div class="duo"><div>'+a+'</div><div>'+b+'</div></div>'}
function sub(t,s){return '<div><strong>'+t+'</strong><small>'+s+'</small></div>'}
function landscape(i=0){return `<div class="view view${i%5}"><span></span><em></em></div>`}
function bars(values=[35,62,52,88,60,42,76]){return `<div class=bars>${values.map(v=>`<span style="height:${v}%"></span>`).join('')}</div>`}
function person(n='林序',role='设计师',type=0){return `<div class=person><span class="face face${type}">${n[0]}</span>${sub(n,role)}</div>`}
function page(name,title,inside,foot='',right='工作区',kind=''){return `<div class="product ${kind}"><div class=cap><b><span class=mark></span>${name}</b><small>${right}</small></div><div class=pad><h3>${title}</h3>${inside}</div>${foot?'<div class=base>'+foot+'</div>':''}</div>`}
function opts(data,type='radio'){return data.map((t,i)=>`<label class=choice><input name=opt type=${type} ${i===0?'checked':''}>${t}</label>`).join('')}
const tail=(t='')=>'<output class=result aria-live=polite>'+t+'</output>'
function host(n){return n.closest('.product')}
function out(n,v){host(n).querySelector('.result').textContent=v}
function update(n,selector,v){host(n).querySelector(selector).textContent=v}
function press(n,yes,no){n.ariaPressed=String(n.ariaPressed!=='true');n.textContent=n.ariaPressed==='true'?yes:no;return n.ariaPressed==='true'}
function tiles(count=3,names=['青屿','日落','远山','海风']){return '<div class=collection>'+names.slice(0,count).map((n,i)=>`<button class=sceneCard onclick="pickCard(this)">${landscape(i)}<b>${n}　↗</b><small>${i+2} 个活动</small></button>`).join('')+'</div>'}
function pickCard(n){host(n).querySelectorAll('.sceneCard').forEach(x=>x.ariaPressed=String(x===n));out(n,n.querySelector('b').textContent.replace('↗','')+' · 已选中，查看 '+n.querySelector('small').textContent)}
function core(a,pre){
const id=a.id,d=pre&&a.id==='F29'?'<div><button>概览</button>　进展</div><p>3 个待办 · 2 位成员</p>':pre&&a.id==='F15'?'<strong style="color:#a96716">★ ★ ★ ☆ ☆</strong>':a.demo,box=(t,s,f='',r='项目中心')=>page(r,t,s,f,'北岸工作室 / 01'),form=(t,s,f='')=>box(t,s,f,'预约中心'),draw=(t,s,f='')=>box(t,s,f,'画册管理'),meet=person('江宁','产品设计 · 协作者',1),release=sub('周末展览 · 视觉手册','更新于今天 10:25　 /　 4.8 MB'),badge=tag('进行中')
switch(id){
case 'F01':return box('编辑团队名片',pair('<small>成员列表</small>'+person(),'<small>评论记录</small>'+person())+row('<input value="林序" aria-label="显示姓名">',btn('同步改名',"rename(this)")),tail('两个位置共用成员信息'))
case 'F02':return box('更新个人资料',person('程岸','产品经理')+pair('<label>所在城市<input value="苏州" oninput="out(this,\'修改未保存\')"></label>',sub('服务器记录','杭州'))+row(tail('草稿待确认'),btn('保存城市',"saveCity(this)")))
case 'F03':return box('旅行手记',row('<a href="#" onclick="event.preventDefault();this.closest(\'.product\').querySelector(\'summary\').focus()">跳到正文 ↓</a>',tag('导航区'))+landscape(0)+'<details><summary>沿岸慢行 · 展开正文</summary>沿着堤岸步行三公里，在蓝色灯塔前左转。</details>','页尾　/　岛屿专栏')
case 'F04':return box('笔记预览',pair('<label>Markdown 源码<textarea rows=5 oninput="markdown(this)"># 海边日记&#10;## 第一天&#10;- 走访灯塔</textarea></label>','<small>预览</small><div class=rendered><h3>海边日记</h3><b>第一天</b><div>• 走访灯塔</div></div>'),'支持 #、## 和列表 · 纯文本安全渲染')
case 'F05':return box('画展门票 · #208',row(sub('双人通票','周六 13:30 · 南门入场'),'<b>¥ 128.00</b>')+'<div class=steps><i>已下单</i> → <i class=pay>待确认</i> → <span>入场</span></div>'+row(tail('支付结果待核对'),btn('查询订单',"checkOrder(this)")),'演示订单 · 可在本次会话内重新核对')
case 'F06':return box('发布项目信息',row(release,tag('待发布'))+'<label>版本说明<input value="补充展馆平面图" oninput="out(this,\'尚未保存\')"></label>'+row(tail('等待提交'),btn('保存更改',"saveOnce(this)")))
case 'F07':return form('从哪里出发？',pair('<div class=city>'+d+'</div>','<small>抵达城市</small>'+sub('杭州东','预计用时 1 小时 28 分')+landscape(0)),row('单程 · 高铁',btn('查询车次',"let c=host(this).querySelector('#city');c.parentNode.parentNode.querySelector('output').value=c.dataset.id?c.value+' → 杭州东 · 3 班可选':'请先选中候选城市'")))
case 'F08':return box('接收项目动态',opts(['邮件摘要','站内信','手机短信'],'checkbox'),row(tail('已选择邮件摘要'),btn('保存偏好',"out(this,[...host(this).querySelectorAll(':checked')].map(x=>x.parentNode.textContent).join('、')||'不接收提醒')")))
case 'F09':return form('选择看展日期',row('<b>2027 年 5 月</b>',tag('1 – 7 日开放'))+'<div class=week>'+Array.from('六日一二三四五').map((n,i)=>`<div><small>周${n}</small><button aria-pressed="${i===2}" ${i===4?'disabled':''} onclick="chooseDay(this)">${i+1}</button></div>`).join('')+'</div>',row(tail('5 月 3 日 · 余 12 席'),'5 日闭馆'))
case 'F10':return box('订阅展讯','<form onsubmit="event.preventDefault();out(this,this.elements.email.value+\' · 已订阅\')">'+pair('<label>姓名<input required value="林舟"></label>','<label>邮箱<input type=email name=email required placeholder="name@example.com"></label>')+row(tail('每周一发送一次'),'<button>提交订阅</button>')+'</form>')
case 'F11':return box('新建项目',row(meet,tag('团队可见'))+d,btn('创建项目',"let v=host(this).querySelector('input').value.trim();host(this).querySelector('output').value=v?'已创建 · '+v:'名称不能为空'"))
case 'F12':return form('预约工作坊',row(sub('木刻版画','每人 ¥12 · 最多 8 人'),tag('开放中'))+row(d,''),'可用上下键，或输入人数')
case 'F13':return box('学习路径',landscape(2)+row(sub('01　页面结构','预计阅读 8 分钟'),'<a href="#home" onclick="event.preventDefault();inspect(\'F03\')">阅读 HTML →</a>'),'<a href="https://spicytater.cn/terms/html" target=_blank rel=noopener>打开原站词条 ↗</a>')
case 'F14':return form('选择配送方式',opts(['到店自提 · 免费','同城配送 · ¥12','标准快递 · ¥8']),tail('自提点 · 西岸展厅 1 号门'))
case 'F15':return box('这次课程体验如何？',row(sub('光影与构图','第 4 节 · 户外拍摄'),tag('已完成'))+d,btn('提交评价',"let o=host(this).querySelector('output');if(o.value.includes('星'))o.value='已记录 '+o.value.slice(-3)"))
case 'F16':return box('计划发布',row(release,badge)+d,tail('尚未选择发布环境'))
case 'F17':return box('调整封面亮度',landscape(1)+row(d,''),'实时预览 · 默认 64%')
case 'F18':return page('通知中心','消息与提醒',row(person('陈夏','chen@studio.example'),tag('个人偏好'))+`<div class=preference>${sub('每周摘要','汇总项目进度和待处理的评论')}<button role=switch aria-label="每周摘要" aria-checked=true onclick="toggleWeek(this)"><span></span></button></div>`+row('<span class=weekState>已开启</span>',tail('每周一 09:00 发送至邮箱')),row('本地演示 · 即时生效','<label><input type=checkbox class=failnext> 模拟下次失败</label>')+'<div class=failed hidden role=status>同步失败，已恢复原设置。 <button onclick="toggleWeek(host(this).querySelector(&quot;[role=switch]&quot;))">重试</button></div>','设置　/　邮件通知' )
case 'F19':return box('填写版本说明',sub('版本 2.4.1','发布前请检查换行')+d,btn('预览说明',"this.nextSibling.textContent=host(this).querySelector('textarea').value")+'<div style="white-space:pre-wrap"></div>')
case 'F20':return form('会议开始时间',row(sub('海湾会议室','5 月 12 日 · 6 人间'),tag('可预订'))+d,'会期 30 分钟　/　中国标准时间')
case 'F21':return box('添加照片',row(landscape(2),sub('北岛采风 · 18 张','选择文件后可模拟传输'))+d+'<progress value=0 max=100></progress>',btn('模拟上传',"mockUpload(this)"))
case 'F22':return box('团队评论',row(d,'<small>10:35</small>')+'<p>这版的构图更清晰，已加到选片列表。</p>'+row(meet,tag('已回复')),'动态 · 2 条评论')
case 'F23':return box('项目消息',row(person('小北','邀请你查看「春日企划」',2),tag('新消息'))+row(meet,tag('新评论'))+row('<b>收件箱 · 2 条未读</b>',btn('全部已读',"readAll(this)")),'当天消息 · 2 条')
case 'F24':return draw('本周活动',landscape(1)+d,'限 12 人 · 还剩 3 席')
case 'F25':return box('订单详情',row(sub('节日邮册','标准快递 · 共 1 件'),badge)+d,btn('查看物流',"this.nextSibling.textContent='杭州转运中心 · 预计明天送达'")+tail())
case 'F26':return box('发布前检查',d+'<progress value=1 max=3></progress>',tail('已完成 1 / 3 项'))
case 'F27':return box('访客概览',pair('<div class=stats>'+d+'</div>',bars()),btn('切换为近 7 天',"changeStat(this)"))
case 'F28':return draw('销售明细',d.replace('</tbody>','<tr><td>暮色</td><td>¥96</td></tr></tbody>').replace(/let p=this.closest[^"]+/,'sortTable(this)'),'点击价格调整顺序 · 3 件商品')
case 'F29':return box('海岛摄影计划',row(meet,badge)+d,'使用左右键切换面板')
case 'F30':return draw('按主题浏览',row(['全部','旅行','建筑'].map((n,i)=>btn(n,'filterTags(this)','pill')).join(''))+'<div class=found>'+tiles(3,['山野漫步','城市印象','海风日记'])+'</div>',tail('全部 · 3 篇文章'))
case 'F31':return form('确认取票信息',row(sub('林舟 · 2 张票','5 月 4 日下午入场'),tag('待补充'))+d,btn('检查信息',"let t=host(this).querySelector('input');host(this).querySelector('#warn').textContent=t.value.trim()?'信息完整':'请填写联系电话';if(!t.value.trim())t.focus()"))
case 'F32':return box('确认配送',row(sub('装帧画册 · 1 本','配送地址 · 上海徐汇'),'<b>¥ 86.00</b>')+row('<b>标准配送</b>',d),'含运费 ¥ 6.00')
case 'F33':return box('包裹标签','<div class=model><div>寄至　林序 · 北岸工作室</div></div><label>内边距<input type=range min=4 max=30 value=12 oninput="host(this).querySelector(\'.model div\').style.padding=this.value+\'px\';out(this,this.value+\' px\')"></label>',tail('12 px'))
case 'F34':return draw('周末活动',tiles(),tail('点击卡片查看活动数量'))
case 'F35':return box('按钮状态',row(sub('加入本次活动','可按住按钮，松开后切换状态'),tag('可多次尝试'))+d,'键盘 Tab 聚焦 · Space 选择')
case 'F36':return box('文章工作台',row(release,badge)+d,'窄容器中保留顺序并换行')
case 'F37':return box('城市边界','<div class=reading tabindex=0><b tabindex=-1>序章 · 旧渡口</b>'+landscape(2)+'<p>绕过河弯，沿路去找新旧交界的街区。两岸亮起路灯，轮渡驶回对岸。</p>'+btn('返回文章顶部 ↑',"let r=this.parentNode;r.scrollTop=0;r.firstChild.focus()")+'</div>','向下滚动阅读　 /　北岸杂志')
case 'F38':return box('课程数据',d+btn('切换网格列数',"let n=this.previousSibling;n.classList.toggle('single')"),'学习工作台 · 4 个模块')
case 'F39':return box('布局预览','<div class=resizer>'+tiles()+'</div><label>容器宽度<input type=range min=32 max=100 value=100 oninput="host(this).querySelector(\'.resizer\').style.width=this.value+\'%\';out(this,this.value+\'%\')"></label>',tail('拖动观察换列'))
case 'F40':return box('课程目录',pair('<details open><summary>布局章节</summary>'+btn('01　网格布局',"out(this,'网格适合按行列对齐课程和统计数据。')",'soft')+btn('02　弹性布局',"out(this,'弹性布局适合一行工具按钮或标签。')",'soft')+'</details>','<b>学习笔记</b>'+tail('选择左侧章节阅读')+landscape(3)),'内容区随选择更新')
}
return extra(a,d,pre)
}
function extra(a,d,pre){
const id=num(a),info=[
['草稿箱','旅行日记 · 第 3 版','尚未发布 · 2 分钟前修改'],['快捷操作','搜索工作区','悬停或聚焦查看组合键说明'],['报表导出','季度访问统计','本地模拟生成文件'],['画册设置','修改画册名称','Enter 保存，Esc 取消'],['项目总览','最近访问的报表','先保留内容位置'],['筛选结果','项目记录','按更新时间筛选'],['笔记编辑','离线草稿','保留尚未同步的文字'],['收件箱','每周创作通讯','可以恢复到收件箱'],['搜索建议','城市检索','两个查询按 A、B 顺序发出'],['创作社区','北方的海','试着点赞，模拟服务失败'],['全部订单','订单清单','共 20 条 · 每页 10 条'],['精选集','本季选片','滚动浏览或手动加载'],['节拍器','鼓点练习','按下保持，松开计一次'],['导出中心','画册终稿','从按钮一侧展开操作'],['首页推荐','调整推荐顺序','同一组内容切换位置'],['播放列表','手动排序','拖动把手，或使用移动按钮'],['项目邮箱','今日来信','横向滑动查看操作'],['岛屿指南','沿河小径','滚动正文查看行程进度'],['视觉偏好','降低动态效果','直接呈现同步结果'],['写作助手','生成旅行开头','本地生成示例，可随时停止'],['协作讨论','项目群聊','上翻保留阅读位置'],['邮件助手','发送前核对','此次仅为演示，不发送邮件'],['日程助手','核对识别结果','从邮件提取，确认前可改'],['文案助手','继续对话','保留原始问题，稍后再试']][id-1]

let art=[4,10,12,14,19].includes(id)?landscape(id):id===3?bars():id===6?tag('更新时间　上周 ×'):id===9?row(tag('A · 上海　慢'),tag('B · 深圳　快')):[7,8,17,20,22].includes(id)?person('周羽','成员 · 北岸工作室',2):id===15?'<small>首图　 /　 次图　 /　 尾图</small>':id===23?'<p>原文　“我们九月九日下午见。”</p>':''
if(id===1)d='<div class=draft>'+sub('海岸线与小城','草稿 · 962 字')+'</div>'+d.replace("this.closest('dialog').nextSibling.value='已移除 · 模拟'","deleteDraft(this)")
if(id===5)d=d.replace("a.textContent='周报 · 共 18 项'","a.innerHTML='<b>周报 · 共 18 项</b><p>本周新增 3 项工作</p>'")
if(id===6)d=d.replace("this.hidden=true","host(this).querySelector('i').textContent='全部时间';this.hidden=true")
if(id===9)d='<div class=simquery>上海 → 深圳　/　只显示最后一次搜索</div>'+d
if(id===11)d+='<div class=counts>'+row('订单 #01','¥ 48')+row('订单 #02','¥ 68')+'</div>'
if(id===12)d='<div class=loadrows>'+sub('01　海岸','12 张 · 5 月 7 日')+sub('02　群山','26 张 · 6 月 1 日')+'</div>'+btn('加载更多',"this.previousSibling.insertAdjacentHTML('beforeend',sub('03　河流','6 张 · 7 月 3 日'));this.disabled=true;this.textContent='已到底'")
if(id===13)d+='<div class=beats>●　●　●　●</div>'
if(id===14)d=d.replace('下载　/　另存','下载 PDF　·　另存副本')
if(id===17)d=d.replace('向左滑或点击 ‹','设计评审 · 请核对封面　‹').replace('<i hidden>归档入口</i>','<i hidden><button onclick="host(this).querySelector(\'.swipe\').textContent=\'已归档\'">归档</button></i>')
if(id===19)d='<label><input type=checkbox checked> 减少动态</label>'+btn('同步资料',"let r=this.nextSibling;r.hidden=false;r.className=host(this).querySelector('input').checked?'':'grow'")+'<i hidden>✓ 已同步</i>'
if(id===21)d='<div class=log tabindex=0><p>10:24　已收集海报</p><p>10:25　还需确定日期</p><p>10:36　已提交预订</p><p>10:48　等待回执</p><p>10:50　已完成</p></div>'+row(btn('模拟新消息','appendLine(this)'),btn('回到底部 ↓',"let l=host(this).querySelector('.log');l.scrollTop=l.scrollHeight;out(this,'正在跟随')",'soft'))+tail('正在阅读历史')
if(id===22)d=sub('收件人 · 沈林、周羽','附件 · 周报.pdf')+'<div>'+d+'</div>'
if(id===23)d+=btn('确认日期',"out(this,host(this).querySelector('input').value||'请补充日期')")+tail()
if(pre){if(id===4)d='<b>秋季画展　✎</b>';if(id===16)d=row('⠿　01　海岸电台',tag('下移'))+row('⠿　02　清晨爵士',tag('上移'));if(id===20)d='<p>沿着河岸向前走，你会发现…… ▍</p>'+tag('停止生成')}
return page(info[0],info[1],art+'<div class="demo e'+id+'">'+d+'</div>',info[2],'本地演示')
}
function rename(n){let v=host(n).querySelector("input").value.trim();if(!v)return out(n,'姓名不能为空');host(n).querySelectorAll('.person').forEach(p=>{p.querySelector('.face').textContent=v[0];p.querySelector('strong').textContent=v});out(n,'已同步到两处名片')}
function saveCity(n){let h=host(n),el=h.querySelector('input'),v=el.value;if(!v.trim())return out(n,'城市不能为空');n.disabled=true;out(n,'保存中…');setTimeout(()=>{h.querySelector('.duo small').textContent=v;n.disabled=false;out(n,v===el.value?'已保存':'新输入尚未保存')},900)}
function saveOnce(n){n.disabled=true;out(n,'正在保存');n.textContent='保存中…';setTimeout(()=>{n.textContent='再次保存';n.disabled=false;out(n,'✓ 已保存 '+(n.times=(n.times||0)+1)+' 次')},800)}
function checkOrder(n){host(n).querySelector('.pay').textContent='已支付';out(n,'已核对 · 凭码入场');n.textContent='再次核对'}
function chooseDay(n){host(n).querySelectorAll('button').forEach(b=>b.ariaPressed=String(b===n));out(n,'5 月 '+n.textContent+' 日 · 余 '+(15-Number(n.textContent))+' 席')}
function toggleWeek(n){
let h=host(n),old=n.ariaChecked==='true',f=h.querySelector('.failnext'),err=h.querySelector('.failed')
if(n.ariaDisabled==='true')return
if(!err.hidden)n.focus()
err.hidden=true
function paint(v){n.ariaChecked=String(v);update(n,'.weekState',v?'已开启':'已关闭');out(n,v?'每周一 09:00 发送至邮箱':'已暂停 · 不再发送每周邮件')}
paint(!old)
if(f.checked){f.checked=false;n.ariaDisabled='true';out(n,'正在同步…');setTimeout(()=>{paint(old);n.ariaDisabled='false';err.hidden=false},650)}
}
function markdown(n){let r=host(n).querySelector('.rendered');r.replaceChildren();for(let l of n.value.split('\n')){let e=document.createElement(l.startsWith('# ')?'h3':l.startsWith('## ')?'b':'div');e.textContent=l.replace(/^##? /,'').replace(/^- /,'• ');r.append(e)}}
function mockUpload(n){let h=host(n),f=h.querySelector('input'),p=h.querySelector('progress'),o=h.querySelector('output');if(!f.files.length){o.value='请先选一张照片';return}if(n.job){clearInterval(n.job);n.job=null;f.disabled=false;n.textContent='重试';o.value='已取消';return}f.disabled=true;p.value=0;n.textContent='取消上传';n.job=setInterval(()=>{p.value+=10;o.value=p.value+'%';if(p.value===100){clearInterval(n.job);n.job=null;n.textContent='重新演示';f.disabled=false;o.value='模拟完成 · '+f.files[0].name}},180)}
function readAll(n){host(n).querySelectorAll('i').forEach(i=>i.textContent='已读');n.parentNode.firstChild.textContent='收件箱 · 无未读';n.disabled=true}
function changeStat(n){let h=host(n);let b=press(n,'查看今日','切换为近 7 天');h.querySelector('.stats').innerHTML=b?sub('8,208 人','近 7 天 · 环比增加 6%'):sub('1,284 人','今日 · 同比增加 84 人');h.querySelector('.bars').outerHTML=bars(b?[71,80,55,96,25,83,67]:undefined)}
function sortTable(n){let body=n.closest('table').tBodies[0];body.append(...[...body.rows].reverse());n.parentNode.ariaSort=n.parentNode.ariaSort==='ascending'?'descending':'ascending';n.textContent=n.parentNode.ariaSort==='ascending'?'价格 ↑':'价格 ↓'}
function filterTags(n){let i=['全部','旅行','建筑'].indexOf(n.textContent);host(n).querySelectorAll('.sceneCard').forEach((b,j)=>b.hidden=i>0&&(j===1)!==(i===2));host(n).querySelectorAll('.pill').forEach(b=>b.ariaPressed=String(b===n));out(n,n.textContent+' · '+[3,2,1][i]+' 篇文章')}
function deleteDraft(n){let h=host(n);h.querySelector('.draft').textContent='草稿箱为空';let b=h.querySelector('.demo>button');b.hidden=true;n.closest('dialog').nextSibling.value='已移除 · 模拟';setTimeout(()=>$('#viewer .heading button')?.focus(),0)}
function appendLine(n){let h=host(n),l=h.querySelector('.log'),follow=l.scrollHeight-l.clientHeight-l.scrollTop<4;l.insertAdjacentHTML('beforeend','<p>新消息 · '+(l.children.length-4)+'　收到回复</p>');if(follow)l.scrollTop=l.scrollHeight;out(n,follow?'正在跟随':'有新消息 ↓')}
function attachCore(s,a){
if(a.id==='X02'){let t=s.querySelector('.tip');t.addEventListener('focusin',()=>t.lastChild.hidden=false);t.onkeydown=e=>{if(e.key==='Escape'&&!t.lastChild.hidden){e.preventDefault();t.lastChild.hidden=true}}}
let inp=s.querySelector('input,select'),listen=fn=>s.addEventListener('change',fn,{signal:controller.signal})
if(a.id==='F18'){let st=s.querySelector('[role=switch]');st.setAttribute('aria-describedby','week-note');s.querySelector('.result').id='week-note'}
if(a.id==='F14')listen(e=>out(inp,['西岸展厅 1 号门','今日送达 · 共 ¥12','三日内寄出 · 共 ¥8'][[...s.querySelectorAll('input')].indexOf(e.target)]))
if(a.id==='F16')listen(()=>out(inp,inp.value?'已选择 · '+inp.value:'尚未选择发布环境'))
if(a.id==='F17'){let fn=()=>s.querySelector('.view').style.filter='brightness('+(Number(inp.value)+36)+'%)';inp.addEventListener('input',fn);fn()}
if(a.id==='F26')listen(()=>{let count=s.querySelectorAll(':checked').length;s.querySelector('progress').value=count;out(inp,'已完成 '+count+' / 3 项')})
if(a.id==='X11')s.querySelector('button').addEventListener('click',e=>{let b=e.target.ariaPressed==='true';s.querySelector('.counts').innerHTML=row('订单 #'+(b?'11':'01'),'¥ '+(b?36:48))+row('订单 #'+(b?'12':'02'),'¥ '+(b?96:68))})
if(a.id==='X13')s.querySelector('button').addEventListener('click',e=>{s.querySelector('.beats').textContent=Array.from({length:4},(_,i)=>i===(+s.querySelector('button span').textContent-1)%4?'◉':'○').join('　')})
if(a.id==='X16')s.querySelectorAll('.drag span').forEach((b,j)=>b.textContent=j?'⠿　乙 · 清晨爵士':'⠿　甲 · 海岸电台')
}
let controller=new AbortController()



function artwork(t){
let loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const path=(d,f='none',s='currentColor',w=3)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`,circle=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`
let art={
arch:loop(9,i=>`<rect x="${30+i*12}" y="${9+i*10}" rx="${150-i*12}" width="${300-i*24}" height="425" stroke="currentColor" fill="none"/>`)+circle(180,156,44,'#edc372')+path('M180 44V240M68 156H292'),
bubble:loop(6,i=>circle([90,260,122,42,306,225][i],[80,165,180,155,44,60][i],[65,55,40,18,20,28][i],'url(#shine)')),
sun:loop(12,i=>`<path transform="rotate(${i*30},180,120)" d="M180 14v22" stroke="#eb6638" stroke-width="9" stroke-linecap="round"/>`)+circle(180,120,72,'#ffb523')+circle(158,108,7,'#3c2846')+circle(202,108,7,'#3c2846')+path('M159 133Q180 159 201 133','none','#3c2846',5),
type:'<text x="6" y="195" font-weight="900" font-size="215" letter-spacing="-18" fill="#ce2f20">26.</text>',
tower:loop(8,i=>path('M'+(24+i*38)+' 240v-'+(85+i*20)+'l39 19V240',i%2?'#253d5a':'#859cb6','#afc4de',1))+loop(10,i=>path('M0 '+(100+i*15)+'l360 -34','none','#fff8',1)),
bau:circle(95,112,89,'#c92818')+path('M180 24H349V199H180Z','#132344','none')+path('M180 24V199H349Z','#3767ba','none')+circle(265,112,36,'#ffd854'),
books:loop(4,i=>`<rect x="${40+i*64}" y="${40+i*8}" width="60" height="${178-i*8}" rx="5" fill="${['#046776','#4b94bb','#fab05c','#fb6565'][i]}"/><path d="M${52+i*64} 180h36" stroke="white" stroke-width="6"/>`),
planet:circle(180,120,94,'url(#orb)')+loop(5,i=>`<ellipse transform="rotate(-23 180 120)" cx="180" cy="120" rx="${151+i*6}" ry="${30+i*3}" fill="none" stroke="#89faff"/>`),
sketch:path('M42 216L50 109 153 27 273 109 279 214 42 218M23 127L154 12 300 119M115 215L115 137 172 131 175 217 M202 110l37 2 3 48-41-3Z')+loop(12,i=>path('M'+(60+i*7)+' 110l30 -30','none','currentColor',1)),
sign:path('M28 20H332V220H28Z','#fff049','none')+path('M80 120H273M202 49L273 120 202 191','none','#000',25),
burst:path('M'+Array.from({length:32},(_,i)=>[180+Math.cos(i*Math.PI/16)*(i%2?85:170),120+Math.sin(i*Math.PI/16)*(i%2?60:119)].join(' ')).join('L')+'Z','#ebff12','#151326',4)+'<text x="91" y="139" font-size="57" font-weight="900" fill="#502099" transform="rotate(-12 180 120)">GO!</text>',
mem:circle(106,92,76,'#fa6742')+path('M92 205L171 28 276 210Z','#ffc82d','#302168',6)+loop(5,i=>path('M'+(192+i*27)+' 38l-20 35 26 35-20 35 26 35','none','#32206c',6)),
notebook:loop(3,i=>`<rect x="${74-i*7}" y="${14+i*8}" width="208" height="186" rx="6" stroke="#333" fill="white"/>`)+loop(4,i=>path('M94 '+(80+i*28)+'h'+(140-i*16))),
leaf:loop(7,i=>`<ellipse cx="180" cy="60" rx="31" ry="58" fill="${i%2?'#8fae6e':'#38633d'}" transform="rotate(${i*51} 180 120)"/>`)+circle(180,120,30,'#fcda85'),
pixel:['00011111000','00111111100','01111111110','11111111111','11001110011','11111111111','01100000110','00111111100','01100100110'].map((s,y)=>[...s].map((b,x)=>b==='1'?`<rect x="${60+22*x}" y="${20+y*22}" height="22" width="22" fill="${y<3?'#f9c645':'#91ffaf'}"/>`:'').join('')).join(''),
headset:path('M69 160V121C69 -14 291 -14 291 121V160','none','#242730',22)+path('M69 160V121C69 -14 291 -14 291 121V160','none','#a2a8b3',10)+[1,-1].map(i=>`<rect rx="32" x="${i===1?43:242}" y="108" width="75" height="116" fill="url(#metal)" stroke="#b9bec9" stroke-width="2" transform="rotate(${-i*14},${i===1?80:280},164)"/>`).join('')
}
const custom={land:landscape(),glass:landscape(2),dash:`<div class=dashboard><small>WEEKLY　/　07</small><b>7 DAYS</b>${bars()}</div>`,cal:'<div class=calendar><small>TUE　/　JUN</small><b>16</b><span>● ● ●</span></div>',app:'<div class=appshot><small>●　●　●　　 Design review</small>'+pair(landscape(0),'<b>Version 03</b><p>✓ 评审完成</p>')+'</div>',folder:'<div class=folder></div>',vase:'<div class=vase></div>',bag:'<div class=bag>LOAM<br>◒<small>ROAST 01</small></div>',disc:'<div class=record></div>',orb:'<div class=orb>• ‿ •</div>',poster:'<div class=poster>INK<br>FEST!</div>',dial:'<div class=dial>◉</div>',tape:'<div class=tape><small>SIDE A　　 60</small><b>◎　 ▰　 ◎</b></div>',terminal:'<div class=terminal>$ npm run build<br>→ compiling…<br>✓ 3 modules ready<br>▊</div>'}
return custom[t]||`<svg viewBox="0 0 360 240" aria-hidden="true"><defs><radialGradient id=shine cx=".3" cy=".2" r=".87"><stop stop-color="white"/><stop offset=".45" stop-color="#14c5fa"/><stop offset=".88" stop-color="#0086cc"/><stop offset="1" stop-color="#e4fffd"/></radialGradient><linearGradient id=orb x2=".8" y2="1"><stop stop-color="#94ffff"/><stop offset=".6" stop-color="#1268ba"/><stop offset="1" stop-color="#041336"/></linearGradient><linearGradient id=metal><stop stop-color="#50515c"/><stop offset=".6" stop-color="#c2c6d2"/><stop offset="1" stop-color="#45444b"/></linearGradient></defs>${art[t]}</svg>`
}
function stylePage(a,pre){
const [bg,fg,btn,r]=a.style.split(' '),[brand,title,blurb,noun,verb,items,meta,art]=a.theme,i=num(a)
const inverse=[1,13,18,21,22,29,31].includes(i)
return `<div class="site t${i}" style="--bg:#${bg};--ink:#${fg};--act:#${btn};--inverse:${inverse?'#171637':'white'};--radius:${r}px"><div class=sitebar><b>${brand}</b><div class=sp></div><button data-home>首页</button><button data-all>${noun}目录</button><button data-mine>我的${noun} <span>0</span></button></div><div class=sbody><div class=banner><div class=lead><small>${brand.toUpperCase()}　 /　 ${String(i).padStart(2,'0')}</small><h3>${title}</h3><p>${blurb}</p><button class=cta data-explore>浏览${noun}　↗</button></div><div class=artwork>${artwork(art)}</div></div><div class=features><div class=slabel><b>${noun}目录</b><small>01 — 03</small></div><div class=entries>${items.split(',').map((n,j)=>`<button class=entry data-j=${j}><span>0${j+1}</span><b>${n}</b><small>${meta.split(',')[j]}</small><strong>↗</strong></button>`).join('')}</div><output class=siteout></output></div></div><div class=sitefoot><span>©　${brand}</span><button data-home>返回首页 ↑</button></div></div>`
}
function attachStyle(s,a){
const [brand,title,blurb,noun,verb,items,meta,art]=a.theme,names=items.split(','),Q=x=>s.querySelector(x),list=Q('.entries'),itemsDOM=[...list.children],saved=new Set(),banner=Q('.banner'),out=Q('.siteout'),base=banner.innerHTML
function home(){banner.innerHTML=base;showAll();Q('[data-explore]').onclick=explore}
let mineActive=false;function showAll(mine=false){mineActive=mine;for(let j=0;j<3;j++)itemsDOM[j].hidden=mine&&!saved.has(j);out.value=mine&&!saved.size?'尚未'+verb+'任何'+noun+'，请从目录选择。':'';Q('.slabel b').textContent=(mine?'我的':'全部')+noun;Q('.slabel small').textContent=(mine?saved.size:3)+' 项'}
function explore(){showAll();itemsDOM[0].focus();out.value='选择一项查看详情'}
function detail(j){banner.innerHTML=`<div class=lead><small>${brand}　/　${noun}　0${j+1}</small><h3>${names[j]}</h3><p>${meta.split(',')[j]}　 ·　 ${blurb}</p><button class=cta data-save></button> <button data-back>返回</button></div><div class=artwork>${artwork(art)}</div>`
const b=Q('[data-save]');function state(){b.textContent=saved.has(j)?'✓ 已'+verb+' · 撤销':verb+'　+';b.ariaPressed=String(saved.has(j));Q('[data-mine] span').textContent=saved.size;itemsDOM[j].lastChild.textContent=saved.has(j)?'✓':'↗'}
state();b.focus();b.onclick=()=>{saved.has(j)?saved.delete(j):saved.add(j);showAll(mineActive);state();if(mineActive&&!saved.size){out.focus();return}out.value=names[j]+'　'+(saved.has(j)?'已'+verb:'已撤销')};Q('[data-back]').onclick=()=>{let was=mineActive;home();showAll(was);(itemsDOM[j].hidden?Q('[data-all]'):itemsDOM[j]).focus()}}
itemsDOM.forEach((b,j)=>b.onclick=()=>detail(j))
s.querySelectorAll('[data-home]').forEach(b=>b.onclick=()=>{home();Q('[data-explore]').focus()})
Q('[data-all]').onclick=explore;Q('[data-explore]').onclick=explore;Q('[data-mine]').onclick=()=>{showAll(true);out.tabIndex=-1;out.focus()}
}

function lesson(a,pre){
let i=num(a),b=(n,code)=>btn(n,code),tg=(name,k='alt')=>b(name,"variant(this,'"+k+"')"),range=(code,val=40)=>`<input type=range aria-label="调节预览" value=${val} oninput="${code}">`
let v=landscape(0),cover=landscape(2),pics=tiles(),msg=tail(),title=a.title
let scenes={
1:'<div class=baseline><h4>沿海城市漫游</h4>'+pics+'</div>'+tg('切换对齐参考线'),
2:'<div class=frost>'+v+'<div>周六 09:30<br><b>去看海边的日出</b></div></div>'+row(tg('切换明暗背景'),tg('切换衬底','stronger')),
3:'<div class=darkpanel><h3>设计更新</h3><p>本周发布新的文档与评论工具。</p><small>更新于 9 月 12 日</small></div>'+tg('分别调整三级字重'),
4:'<div class=answer><b>旅行前的准备</b><p>先确定出发时间和路线。</p></div>'+b('继续生成',"addChunk(this)"),
5:'<div class=filenames>'+['pdf','fig'].map((x,j)=>`<div>北岸旅行画集_春季定稿_修订版_高清印刷_${j+1}.${x}</div>`).join('')+'</div>'+tg('保留末尾版本和扩展名'),
6:'<div class=player><div class=triangle></div></div>'+row(sub('海边的声音','04:25 · Vol. 03'),tg('切换光学居中')),
7:'<div class=tracks><b>匀速</b><div></div><b>减速</b><div></div></div>'+b('同时出发 · 800 ms',"runTracks(this)"),
8:'<div class=log tabindex=0>'+['早安','这是上周的报告','请核对第二段','我在看第一段','下面还有更新','刚刚完成'].map(t=>'<p>'+t+'</p>').join('')+'</div>'+row(b('追加一条','appendLine(this)'),b('回到最新',"let r=host(this).querySelector('.log');r.scrollTop=r.scrollHeight;out(this,'恢复跟随')")),
9:row(sub('画册素材','3 个文件 · 28 MB'),tag('可下载'))+'<div class=lang><b>下载文件</b></div>'+tg('中文 / Deutsch'),
10:pair('<div class=corner></div>','<div class="corner smooth"></div>')+row('圆弧转角','连续曲线近似')+range("host(this).style.setProperty('--curve',this.value+'px');out(this,this.value+' px')",32),
11:row('<select aria-label="周期"><option>7 天</option><option>30 天</option></select>',b('应用筛选','filterReport(this)'))+bars()+row('已应用 · 近 7 天','订单 428'),
12:row(person('顾言','摄影师'),'<button class=hit onclick="out(this,\'已收藏\')">☆</button>')+tg('显示真实热区'),
13:row('选项数量','<select aria-label="切换选择方式" onchange="pickMode(this)"><option>仅 2 项</option><option>4 项</option></select>')+'<div class=mode>'+opts(['南京','北京'])+'</div>',
14:cover+row(sub('林间回声','正在播放　01 / 04'),tg('曲目队列'))+'<div class=sheet><b>下一首</b><p>暮色　 /　 海潮　 /　 回声</p>'+tg('收起队列')+'</div>',
15:row(person('周舟','项目成员'),tag('管理员'))+row(b('轻提示',"out(this,'资料已更新')"),tg('局部确认'),b('强确认',"host(this).querySelector('dialog').showModal()"))+'<div class=sheet>移除权限？ '+b('取消',"variant(this)")+'</div><dialog aria-label="强确认">停止整个项目？<form method=dialog><button>取消</button></form></dialog>',
16:'<div class=particles>'+Array.from({length:64},(_,j)=>`<span style="--x:${(j%8-3.5)*14}px;--y:${(Math.floor(j/8)-3.5)*14}px;--u:${Math.cos(j*Math.PI/32)*68}px;--v:${Math.sin(j*Math.PI/32)*68}px"></span>`).join('')+'</div>'+tg('聚成圆环 / 方阵'),
17:'<div class=lens>'+v+v+'</div>'+range("host(this).style.setProperty('--x',this.value+'%')",50),
18:'<div class=exhibit>'+landscape(3)+'<div class=record></div></div>'+row(tg('推近展品'),'黑胶唱片 · 1987'),
19:'<div class=envelope><div class=letter>寄给远方的你<br>见字如面。</div></div>'+tg('打开 / 收回信纸'),
20:'<div class=overlap tabindex=0><div class=pin aria-hidden=true>山间漫游</div>'+cover+'<h3>山间漫游</h3><p>松林向导　/　徒步 2.8 km</p>'+v+'</div>'+b('滚动到正文',"let r=host(this).querySelector('.overlap');r.scrollTop=r.scrollTop?0:195"),
21:'<div class=admin><div>'+tg('☰ 项目')+'<div class=sheet>'+b('排期',"out(this,'本周排期 · 3 项')")+b('成员',"out(this,'设计成员 · 6 人')")+'</div></div><div><b>管理后台</b>'+bars()+'</div></div>',
22:'<label>搜索操作<input placeholder="试试 导出" oninput="filterCmd(this)"></label><div class=cmds>'+b('导出画册','cmd(this)')+b('导出封面','cmd(this)')+b('新增画册','cmd(this)')+'</div>',
23:'<div class=photo>'+v+'</div><label>饱和度'+range('grade(this)',50)+'</label>'+b('撤销上一次调整','undoGrade(this)'),
24:row(sub('01　封面.png','已完成'),tag('✓'))+row(sub('02　内页.png','传输失败'),b('重试这一项','retryPart(this)')),
25:'<div class=mask><h3>不止一种风景。</h3></div>'+v+b('重播标题',"replay(this)"),
26:pair(landscape(1),cover)+'<div class=dock>'+['主页','作品','收藏','我的'].map(n=>b(n,"out(this,this.textContent)")).join('')+'</div>',
27:'<div class=typeTest>晴空之下</div>'+range("host(this).querySelector('.typeTest').style.fontSize=(20+this.value*.38)+'px';out(this,'字号 '+(20+this.value*.38).toFixed(0)+' px')",50),
28:'<div class=fan>'+[0,1,2,3,4].map((j)=>`<button style="--i:${j-2}" onclick="fanSelect(this)">${landscape(j)}<b>画册 0${j+1}</b></button>`).join('')+'</div>'+b('下一张',"let f=host(this).querySelector('.fan');fanSelect(f.children[((+f.dataset.n||0)+1)%5])"),
29:'<div class=map><div>'+tag('调研')+tag('方案')+tag('验收')+'</div></div>'+range("host(this).querySelector('.map>div').style.transform='scale('+(1+this.value/60)+')';out(this,Math.round(100+this.value/0.6)+'%')",0)+b('回到全景',"let r=host(this).querySelector('input');r.value=0;r.oninput()"),
30:'<div class=gallery><div>'+v+cover+landscape(1)+'</div></div>'+range("host(this).querySelector('.gallery>div').style.transform='translateX(-'+(this.value*.66)+'%)'",0)+b('下一张',"let r=host(this).querySelector('input');r.value=(+r.value+50)%150;r.oninput()"),
31:'<div class=fold>'+landscape(1)+v+'</div>'+tg('揭开 / 复原'),
32:'<div class=expandCard>'+cover+'<b>青木谷 · 徒步路线</b><div class=sheet>全程 4.2 公里，从北门进入，沿湖返回。</div></div>'+tg('展开路线 / 返回'),
33:'<div class=carousel>'+[0,2,1].map((j,i)=>`<div class="${i===1?'center':''}">${landscape(j)}</div>`).join('')+'</div>'+b('下一站',"let r=host(this).querySelector('.carousel');r.append(r.firstChild);[...r.children].forEach((n,i)=>n.classList.toggle('center',i===1))"),
34:'<div class=themeChange>'+row(sub('训练记录','本周累计 18.4 公里'),tag('+12%'))+bars()+'</div>'+tg('切换明暗主题'),
35:'<div class=drill>'+[35,60,96,50].map((v,j)=>`<button onclick="drill(this)" style="height:${v}%">Q${j+1}</button>`).join('')+'</div>'+b('返回年度',"let h=host(this);h.querySelector('.drill').hidden=false;h.querySelector('.breakdown').hidden=true;out(this,'年度汇总')")+'<div hidden class=breakdown></div>',
36:pair('<label>地区<select onchange="cascade(this)"><option>上海</option><option>杭州</option></select></label>','<label>车站<select onchange="out(this,this.value)"><option>上海南</option><option>上海虹桥</option></select></label>'),
37:'<div class=morph><b>上传进度　65%</b><progress value=65 max=100></progress><div class=sheet>原片 · 13 / 20 项　预计剩余 2 分钟</div></div>'+tg('展开 / 收拢'),
38:'<div class=split><div>地图'+cover+'</div><div>路线'+v+'</div></div>'+range("host(this).querySelector('.split').style.gridTemplateColumns=(25+this.value/2)+'fr '+(75-this.value/2)+'fr';host(this).querySelector('.grip').style.left=(25+this.value/2)+'%'",50),
39:'<div class=faq><details open><summary>配送范围</summary>上海、杭州与苏州</details><details><summary>退货说明</summary>请保留原始包装</details></div><label><input type=checkbox checked> 一次只允许展开一项</label>',
40:'<div class=steps><i>1 资料</i><span>2 预览</span><span>3 完成</span></div><div class=wizard><input aria-label="报名人" value="江宁"></div>'+row(b('上一步','wizard(this,-1)'),b('下一步','wizard(this,1)')),
41:row(sub('山野采风 · #223','摄影组 · 6 人'),tg('打开详情'))+row(sub('城市夜景 · #224','建筑组 · 8 人'),tag('已确认'))+'<div class="sheet drawer">'+sub('山野采风','5 月 17 日　/　南门集合')+tg('关闭')+'</div>',
42:row(sub('导入数据','清单.csv'),'10 项')+'<progress></progress>'+b('确认总量，开始导入','importRows(this)'),
43:opts(['局部更新','阻断提交'])+b('生成验收描述',"out(this,host(this).querySelector(':checked').parentNode.textContent==='局部更新'?'点击保存，仅锁定当前行，失败保留草稿并允许重试。':'提交订单前显示确认对话框，取消后回到下单入口，不产生订单。')")
}
return page(a.family,title,scenes[i]+msg,a.x,'本地示例','lesson v'+i)
}
function variant(n,k='alt'){let h=host(n);h.classList.toggle(k);let active=h.classList.contains(k);n.ariaPressed=String(active);if(h.classList.contains('v9'))h.querySelector('.lang b').textContent=active?'Alle Dateien herunterladen':'下载文件';if(h.classList.contains('v14')||h.classList.contains('v41'))h.querySelector(active?'.sheet button':'.pad button').focus()}
function addChunk(n){let p=document.createElement('p');p.textContent=['带上水和防晒用品。','下载离线地图。','出发前查看天气预报。'][(n.n=(n.n||0)+1)%3];p.className='grow';host(n).querySelector('.answer').append(p)}
function runTracks(n){host(n).querySelectorAll('.tracks div').forEach((d,j)=>{d.getAnimations().forEach(a=>a.cancel());d.animate([{left:'0%'},{left:'calc(100% - 24px)'}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:800,easing:j?'ease-out':'linear',fill:'forwards'})})}
function filterReport(n){let h=host(n),b=h.querySelector('select').selectedIndex;h.querySelector('.bars').outerHTML=bars(b?[30,78,28,60,92,73,66]:undefined);h.querySelector('.pad .line:last-of-type');h.querySelectorAll('.line')[1].innerHTML=b?'已应用 · 近 30 天　 订单 1,826':'已应用 · 近 7 天　 订单 428';out(n,'更新完成')}
function pickMode(n){let el=host(n).querySelector('.mode'),v=el.querySelector('select')?.value||el.querySelector(':checked')?.parentNode.textContent;el.innerHTML=n.selectedIndex?'<select aria-label="城市"><option>南京</option><option>北京</option><option>杭州</option><option>上海</option></select>':opts(['南京','北京']);if(n.selectedIndex){if(!v){el.firstChild.insertAdjacentHTML('afterbegin','<option value=>请选择</option>');v=''}el.firstChild.value=v;out(n,v?'已选 '+v:'请选择城市')}else if(v==='北京')el.lastChild.firstChild.checked=true;else if(v!=='南京'){el.firstChild.firstChild.checked=false;out(n,'请重新选择城市')}}
function filterCmd(n){let count=0;host(n).querySelectorAll('.cmds button').forEach(b=>{b.hidden=!b.textContent.includes(n.value);if(!b.hidden)count++});out(n,count+' 条命令')}
function cmd(n){let h=host(n),list=h.querySelector('.cmds');if(!list.dataset.back){list.dataset.back=list.innerHTML;list.dataset.name=n.textContent;list.innerHTML=btn(n.textContent+' · 确认','cmd(this)')+btn('返回列表','cmd(this)');list.firstChild.focus()}else{let v=list.dataset.name;list.innerHTML=list.dataset.back;delete list.dataset.back;filterCmd(h.querySelector('input'));if(!n.textContent.includes('返回'))h.querySelector('output').value='已模拟'+v;h.querySelector('input').focus()}}
function grade(n){host(n).querySelector('.photo').style.filter='saturate('+n.value/50+')';out(n,n.value*2+'%')}
function undoGrade(n){let r=host(n).querySelector('input');if(r.history.length>1)r.history.pop();r.value=r.history.at(-1);grade(r)}
function retryPart(n){n.parentNode.firstChild.querySelector('small').textContent='重新传输中';n.disabled=true;setTimeout(()=>{n.parentNode.firstChild.querySelector('small').textContent='已完成';n.textContent='✓'},600)}
function replay(n){let el=host(n).querySelector('.mask h3');el.classList.remove('up');void el.offsetWidth;el.classList.add('up')}
function fanSelect(n){let f=n.parentNode;[...f.children].forEach((b,i)=>{b.classList.toggle('active',b===n);if(b===n)f.dataset.n=i});out(n,n.textContent)}
function drill(n){let list=n.parentNode,j=[...list.children].indexOf(n);list.hidden=true;let h=host(n).querySelector('.breakdown');h.hidden=false;h.innerHTML=bars([28+j*10,90-j*12,64+j*9])+row((j*3+1)+'月　　'+(j*3+2)+'月　　'+(j*3+3)+'月');out(n,n.textContent+' 月度详情')}
function cascade(n){let r=host(n).querySelectorAll('select')[1];r.innerHTML='<option value="">请重新选择</option>'+(n.selectedIndex?'<option>杭州东</option><option>杭州南</option>':'<option>上海南</option><option>上海虹桥</option>');out(n,'上级已变化，车站已清空')}
function wizard(n,d){let h=host(n),r=h.querySelector('.wizard'),i=Number(r.dataset.index||0);if(!i)r.dataset.name=r.firstChild.value.trim();if(!r.dataset.name)return out(n,'请先填写姓名');i=Math.max(0,Math.min(2,i+d));r.dataset.index=i;r.textContent=i===2?'报名完成':'请核对 · '+r.dataset.name;if(!i){r.innerHTML='<input aria-label="报名人">';r.firstChild.value=r.dataset.name}h.querySelectorAll('.steps>*').forEach((b,j)=>b.style.fontWeight=i===j?'800':'400');out(n,'第 '+(i+1)+' 步')}
function importRows(n){let p=host(n).querySelector('progress');p.max=10;p.value=0;n.disabled=true;let job=setInterval(()=>{p.value++;out(n,p.value+' / 10');if(p.value===10){clearInterval(job);n.disabled=false}},150)}
function attachVideo(s,a){
let i=num(a),input=s.querySelector('input')
if(i===1)s.querySelectorAll('.sceneCard').forEach(b=>b.onclick=()=>{out(b,b.innerText.replaceAll('\n',' · '))})
if(i===17){let v=s.querySelector('.lens');v.onpointermove=e=>{input.value=Math.round((e.clientX-v.getBoundingClientRect().left)/v.clientWidth*100);input.oninput()}}
if(i===20){let r=s.querySelector('.overlap');r.onscroll=()=>r.querySelector('.pin').style.opacity=r.scrollTop>150?1:0}
if([14,41].includes(i)){s.onkeydown=e=>{if(e.key==='Escape'&&s.querySelector('.alt')){e.preventDefault();variant(s.querySelector('.sheet button'))}}}
if(i===13)s.querySelector('.mode').onchange=e=>out(e.target,'已选 '+(e.target.type==='radio'?e.target.parentNode.textContent:e.target.value))
if(i===22)input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)s.querySelector('.cmds button:not([hidden])')?.click()}
if(i===23){input.history=['50'];input.onchange=()=>input.history.push(input.value)}
if(i===38){let handle=s.querySelector('input'),split=s.querySelector('.split'),bar=document.createElement('div');bar.className='grip';bar.textContent='⋮';split.append(bar);bar.onpointerdown=e=>{let start=handle.value;bar.setPointerCapture(e.pointerId);bar.onpointermove=ev=>{handle.value=Math.min(100,Math.max(0,((ev.clientX-split.getBoundingClientRect().left)/split.clientWidth-.25)*200));handle.oninput()};bar.onpointercancel=()=>{handle.value=start;handle.oninput()};bar.onlostpointercapture=()=>bar.onpointermove=null};handle.oninput()}
if(i===39){let items=[...s.querySelectorAll('details')];items.forEach(t=>t.ontoggle=()=>{if(t.open&&input.checked)items.filter(b=>b!==t).forEach(b=>b.open=false)});input.onchange=()=>{if(input.checked&&items[0].open)items[1].open=false}}
}

function caseView(a){let [problem,good,bad]=a.case,j=a.order
return page('场景判断　/　'+a.id,problem,`<div class=decide>${[good,bad].map((_,i)=>`<button data-answer="${i===j}"><i>${i?'B':'A'}</i> ${i===j?good:bad}</button>`).join('')}</div>`+tail('选择一种处理方式，查看对用户的影响。'),a.title,'本地推演','scenario')}
function attachCase(s,a){s.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{s.querySelectorAll('[data-answer]').forEach(n=>n.ariaPressed=String(n===b));out(b,(b.dataset.answer==='true'?'可取。':'再想想。')+a.case[3])})}

function lab(a,pre){
const i=num(a),b=(n,v=n)=>`<button data-act="${v}">${n}</button>`,sel=(label,html)=>`<label>${label}<select>${html}</select></label>`,opt=l=>l.map(n=>'<option>'+n+'</option>').join(''),menu=(name,inside)=>`<details class=lift ${pre?'open':''}><summary>${name}</summary><div class=options>${inside}</div></details>`,items=names=>names.split(' ').map(n=>b(n)).join(''),names='青山 湖畔 森林 云海 星野',checks=(l,n=0)=>l.split(' ').map((v,j)=>`<label><input type=checkbox ${j<n?'checked':''} value="${v}"> ${v}</label>`).join(''),hero=landscape(i%5),photo=`<div class=smPicture>${hero}</div>`,full=(title,html)=>`<div class=labbox><h4>${title}</h4>${html}</div>`
let arr={
1:person('叶舟','文档 · 季度视觉提案')+sel('交接给','<option value="">请选择团队成员</option><optgroup label="运营组">'+opt(['运营 · 小满','运营 · 青禾'])+'</optgroup><optgroup label="设计组">'+opt(['设计 · 小满','设计 · 新月'])+'</optgroup>'),
2:row(sub('海岸线 · 终稿','图像尺寸 3840 × 2160'),tag('16 : 9'))+'<div class=splitAction>'+b('导出 PNG')+menu('更多格式',items('PDF JPG WebP'))+'</div>',
3:bars()+menu('选择日期范围',pair('<label>开始<input type=date value="2027-06-01"></label>','<label>结束<input type=date value="2027-06-07"></label>')+row(b('取消'),b('应用'))),
4:'<div class=picks></div>'+menu('添加主题',checks(names,2)+b('清空')),
5:menu('浏览产品',pair('<b>影像</b>'+items('摄影 后期'),'<b>团队</b>'+items('协作 资产')))+photo,
6:menu('选择团队', ['杭州','上海'].map(t=>`<details open><summary>${t}工作室</summary>${b('设计',t+' / 设计')+b('开发',t+' / 开发')}</details>`).join('')),
7:sel('分类',opt(['纪实','自然','时尚']))+row('<input aria-label="新分类" placeholder="输入新分类">',b('创建并选中')),
8:'<div class=picks></div>'+menu('选择成员',checks('林舟 陈夏 小雨 青禾 许然',5)),
9:'<div class=errors></div>'+pair('<label>姓名<input required></label>','<label>邮箱<input type=email required></label>')+b('检查并提交'),
10:row('<input type=search aria-label="搜索书目" placeholder="输入海、山或林">',b('清空'))+'<div class=options>'+['山的回声','沿海旅行','森林与湖'].map(t=>'<p>'+t+'</p>').join('')+'</div>',
11:'<label>个人简介<textarea rows=3>周末徒步，平日画画。</textarea></label><progress value=10 max=24></progress>'+b('保存'),
12:row(person('王宁','访客权限'),menu('移除', '<b>移除王宁？</b>'+items('取消 确认')))+person('李云','编辑者',1),
13:row(sub('主视觉设计稿','更新于周一'),menu('••• 更多',items('复制副本 移入归档'))),
14:pair(items('项目甲 项目乙'),'<aside hidden><b>项目详情</b><p></p>'+b('关闭')+'</aside>')+'<small>左侧列表始终可操作</small>',
15:'<div class=segments>'+opts(['今天','本周','本月'])+'</div>'+bars(),
16:'<div class=trail>'+items('图库 城市 东京')+'</div>'+photo,
17:photo+'<h4>探索</h4><div class=navrow>'+items('探索 收藏 我的')+'</div>',
18:hero+'<div class=navrow>'+items('画笔 橡皮 取色')+'</div>',
19:row(sub('今日笔记','周末准备去看海'),tag('1 篇'))+menu('＋ 添加笔记','<input aria-label="笔记内容" placeholder="写点什么">'+items('取消 新增')),
20:menu('切换空间 ▾',items('北岸工作室 月光设计所'))+'<h4>北岸工作室</h4>'+bars(),
21:'<div class=navrow>'+items('概览 订单 数据')+'</div>'+bars(),
22:'<div class=rails><div>'+b('☰','收合')+b('▦　首页','首页')+b('▤　报表','报表')+'</div>'+bars()+'</div>',
23:['项目','公共素材'].map(t=>`<details open><summary>${t}</summary>${b('画册',t+' / 画册')}${b('海报',t+' / 海报')}</details>`).join(''),
24:sub('画册套装 · ¥ 89','普通快递')+'<details><summary>发票信息</summary>个人抬头　 /　 电子发票　 /　 图书</details>',
25:'<div class=radial>'+b('＋','展开')+'<div class=rays '+(pre?'':'hidden')+'>'+items('拍摄 记录 导入')+'</div></div>',
26:menu('作品目录',tiles(3))+sub('作品集','第 4 期 · 摄影项目'),
27:hero+b('切换工作区'),
28:'<div class="bones sheen"></div>'+b('加载内容'),
29:row(sub('今日访客','1,024 人'),b('刷新'))+bars(),
30:'<div class=meter>0%</div>'+b('开始'),
31:'<div class=steps><i>传输</i><i>校验</i><i>发布</i></div>'+b('完成本阶段'),
32:['风景','人物','静物'].map((n,j)=>row(n,`<button data-act="${n}" ${j?'disabled':''}>查看${n}</button>`)).join('')+b('完成下一项'),
33:checks('海洋 山脉 星轨')+'<div hidden class=batch>'+items('批量归档 取消选择')+'</div>',
34:['京沪高铁','西湖游船'].map((t,j)=>`<details><summary>${t}　　　 ¥${j?65:580}</summary>订单 #106${j} · 乘客王宁 · 已出票</details>`).join('')
}
if(i>=35){let vals=[24,58,31,76,54,36,88],h=vals.map((n,j)=>`<button data-j="${j}" style="height:${n}%" aria-label="${j+1}月 ${n}万"><span>${j+1}月</span></button>`).join('');arr[i]=`<div class=graph>${h}</div>`+(i===35?pair('<label>起点<input type=range min=1 max=7 value=1></label>','<label>终点<input type=range min=1 max=7 value=7></label>'):i===39?checks('线下 线上',2):i===40?items('放大 重置'):'<small>单位 · 万元　　可用键盘聚焦数据点</small>')}
return page('北岸　/　'+a.family,a.title.split(' ')[0],full(a.x,arr[i])+tail(),'交互练习　·　数据保存在当前预览','Studio','lab d'+i)
}
function labWire(s,a){
let i=num(a),q=x=>s.querySelector(x),all=x=>[...s.querySelectorAll(x)],box=q('.labbox'),status=v=>q('output').value=v,inputs=all('input,textarea'),first=inputs[0],select=q('select'),menu=q('.lift'),close=()=>{if(menu){menu.open=false;menu.querySelector('summary').focus()}},state=0,values=[24,58,31,76,54,36,88]
function choices(){let t=inputs.filter(n=>n.checked),p=q('.picks');p.replaceChildren();t.forEach((n,j)=>{if(i===8&&j>=2&&!state)return;let b=document.createElement('button');b.textContent=n.value+' ×';b.onclick=()=>{n.checked=false;choices();(p.children[j]||q('summary')).focus()};p.append(b)});if(i===8&&t.length>2){let b=document.createElement('button');b.textContent=state?'收起':'+'+(t.length-2);b.onclick=()=>{state=!state;choices();p.lastChild.focus()};p.append(b)}status('已选 '+t.length+' 项')}
if(menu){menu.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){e.preventDefault();close()}});s.addEventListener('click',e=>{if(!menu.contains(e.target)&&menu.open&&!e.target.closest('.picks'))menu.open=false},{signal:controller.signal})}
function count(){let n=Array.from(new Intl.Segmenter('zh',{granularity:'grapheme'}).segment(first.value)).length;q('progress').value=n;status(n+' / 24'+(n>24?' · 超出 '+(n-24)+' 字':''));q('button').disabled=n>24}
if(i===11){count();first.oninput=count}
if(i===10)first.oninput=e=>{if(e?.isComposing)return;let n=0;all('.options p').forEach(p=>{p.hidden=!p.textContent.includes(first.value.trim());if(!p.hidden)n++});status(n?'找到 '+n+' 本':'没有结果，试试「海」')}
if(i===4||i===8)choices()
if(i===22)all('button').forEach(n=>n.ariaLabel=n.dataset.act)
if(i===26)all('.sceneCard').forEach(n=>n.addEventListener('click',close))
if(i===28)q('.sheen').classList.remove('sheen')
if(i===24||i===23||i===34)all('details').forEach(d=>d.addEventListener('toggle',()=>status(d.firstChild.textContent+(d.open?' · 展开':' · 收起'))))
if(i===39)all('.graph button').forEach((n,j)=>n.style.setProperty('--second',values[6-j]+'%'))
function changed(){
if(i===4||i===8)choices()
if(i===15){let j=inputs.findIndex(n=>n.checked);q('.bars').outerHTML=bars(values.map((v,k)=>values[(k+j)%7]));status(['今天 ¥ 160','本周 ¥ 912','本月 ¥ 3,421'][j])}
if(i===33){let n=inputs.filter(n=>n.checked&&!n.disabled).length;q('.batch').hidden=!n;status('选中 '+n+' 项')}
if(i===35){let [lo,hi]=inputs.map(n=>+n.value);if(lo>hi){status('起点必须早于或等于终点');return}all('.graph button').forEach((n,j)=>n.style.opacity=j+1>=lo&&j<hi?'1':'.2');status(lo+' 至 '+hi+' 月共 '+values.slice(lo-1,hi).reduce((a,b)=>a+b,0)+' 万元')}
if(i===39){let [x,y]=inputs.map(n=>n.checked);all('.graph button').forEach((n,j)=>{let z=(x?values[j]:0)+(y?values[6-j]:0);n.style.height=z/2+'%';n.style.background=x&&y?'linear-gradient(#d89090 '+(100*values[6-j]/z)+'%,#88a9ca 0)':x?'#88a9ca':'#d89090';n.disabled=!x&&!y;n.ariaLabel=(j+1)+'月 '+z+'万'});status(!x&&!y?'请至少选一组':(x?'线下 ':'')+(y?'线上':'')+' · 按月合计')}
}
if(select)select.onchange=()=>status(select.value||'请选择')
if([15,33,35,39].includes(i))changed()
if([4,8,15,33,35,39].includes(i))box.oninput=changed
if(i>=35)all('.graph button').forEach((n,j)=>{let show=()=>{all('.graph button').forEach(t=>t.classList.toggle('pick',n===t));status(n.ariaLabel);if(i===38){all('.graph button').forEach((t,k)=>t.firstChild.textContent=(k+1)+'月')}if(i===38)n.firstChild.textContent=values[j]+' 万'};if([36,38].includes(i)){n.onfocus=n.onpointerenter=show;n.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();all('.graph button')[j+(e.key==='ArrowLeft'?-1:1)]?.focus()}if(e.key==='Escape'){e.preventDefault();hide()}};let hide=()=>{n.classList.remove('pick');n.firstChild.textContent=(j+1)+'月'};n.onblur=n.onpointerleave=hide}n.onclick=show})
for(let b of all('[data-act]'))b.onclick=()=>{
let t=b.dataset.act
if(i===2){status(t.startsWith('导出')?t:'导出 '+t);close();return}
if(i===3){if(t==='取消'){inputs.forEach(n=>n.value=n.defaultValue);close();return}if(!first.value||!inputs[1].value||first.value>inputs[1].value){status('请检查开始与结束日期');first.focus();return}inputs.forEach(n=>n.defaultValue=n.value);q('summary').textContent=first.value+' 至 '+inputs[1].value;status('范围已应用');close();return}
if(i===4){inputs.forEach(n=>n.checked=false);choices();return}
if([5,6,13,20].includes(i)){status(t);if(i===6)q('summary').textContent=t;if(i===20)all('h4').at(-1).textContent=t;if(i===5)q('.view').className='view view'+all('[data-act]').indexOf(b);close();return}
if(i===7){let v=first.value.trim();if(!v)return status('先填写分类');if(!Array.from(select.options).some(o=>o.value===v))select.add(new Option(v,v));select.value=v;status('当前分类 · '+v);first.value='';return}
if(i===9){let r=q('.errors');r.replaceChildren();for(let n of inputs){let bad=!n.value.trim()||!n.validity.valid;n.ariaInvalid=String(bad);if(bad){let e=document.createElement('button');e.textContent=n.type==='email'?'请填写有效邮箱':'姓名不能为空';e.onclick=()=>n.focus();r.append(e)}}if(r.firstChild)r.firstChild.focus();status(r.children.length?'还有 '+r.children.length+' 项需修正':'已提交');return}
if(i===10){first.value='';first.oninput();first.focus();return}
if(i===11)return status('已保存个人简介')
if(i===12){close();if(t==='确认'){menu.closest('.line').hidden=true;status('已移除王宁')}return}
if(i===14){let panel=q('aside');panel.hidden=t==='关闭';panel.querySelector('p').textContent=t+' · '+(t==='项目甲'?'6 人':'12 人');if(!panel.hidden)state=b;else state?.focus();status(t);return}
if(i===16){let j=all('[data-act]').indexOf(b);all('[data-act]').forEach((n,k)=>n.hidden=k>j);q('.view').className='view view'+j;status('当前 · '+t);return}
if(i===19){if(t==='新增'){if(!first.value.trim())return status('请输入内容');status('新增 · '+first.value.trim());q('i').textContent=(++state+1)+' 篇'}first.value='';close();return}
if([17,18,21,22].includes(i)){if(t==='收合'){q('.rails').classList.toggle('compact');status('目录宽度已切换');return}all('[data-act]').forEach(n=>n.ariaPressed=String(n===b));let j=all('[data-act]').indexOf(b);if(i===17){all('h4').at(-1).textContent=t;q('.view').className='view view'+j}if(i===18)q('.view').style.filter=['contrast(1.3)','grayscale(1)','sepia(.65)'][j];if(i>=21){q('.bars').outerHTML=bars(values.slice(j).concat(values.slice(0,j)));q('.navrow')?.style.setProperty('--j',j)}status('当前 · '+t);return}
if(i===25){let r=q('.rays');if(t==='展开')r.hidden=!r.hidden;else{r.hidden=true;status(t);q('button').focus()}return}
if(i===33){let done=0;inputs.forEach(n=>{if(t==='批量归档'&&n.checked){n.parentNode.hidden=true;n.disabled=true;done++}n.checked=false});changed();if(done)status('已归档 '+done+' 条');return}
if(i===40){all('.graph button').forEach((n,j)=>n.hidden=t==='放大'&&(j<2||j>4));status(t==='放大'?'3 至 5 月':'1 至 7 月');return}
if(i===30){let meter=q('.meter');if(state){clearInterval(state);state=0;b.textContent='继续';return}if(meter.textContent==='100%')meter.textContent='0%';b.textContent='暂停';state=setInterval(()=>{if(!meter.isConnected)return clearInterval(state);let v=parseInt(meter.textContent)+5;meter.textContent=v+'%';meter.style.setProperty('--pct',v+'%');if(v===100){clearInterval(state);state=0;b.textContent='重播';status('已完成')}},90);return}
if(i===31){let n=all('i')[state++];n.textContent+=' ✓';b.disabled=state===3;status(state===3?'发布完成':'下一步 · '+all('i')[state].textContent);return}
if(i===32){if(t==='完成下一项'){let n=q('[disabled]');n.disabled=false;b.disabled=!q('[disabled]');status(n.dataset.act+' 已就绪')}else status('查看 · '+t);return}
if([27,28,29].includes(i)){b.disabled=true;status('加载中…');if(i===27)box.classList.add('covered');if(i===28)q('.bones').classList.add('sheen');if(i===29)b.classList.add('busy');setTimeout(()=>{b.disabled=false;box.classList.remove('covered');b.classList.remove('busy');if(i===27)q('.view').className='view view'+(++state%4);if(i===28){q('.bones').className='ready';q('.ready').textContent='本月提交 24 份稿件';b.hidden=true}if(i===29)q('.line small').textContent=1025+state+++' 人';status('加载完成')},1050);return}
status(t)
}
}

function frame(i,x){
let z=x*100,cl=v=>Math.min(1,Math.max(0,v)),r=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join(''),el=(st,t='')=>`<div style="${st}">${t}</div>`,img=m=>`background:var(--img${m}) center/cover;`,abs='position:absolute;inset:0;',word='浮 光 掠 影'.split(' '),txt='font:bold 12cqw serif;color:white;',photo=el(abs+img(3)),withPic=t=>photo+t,card=(st,j)=>el(img([6,3,8,9,13,1][j])+'position:absolute;width:31%;height:75%;border-radius:9px;box-shadow:0 5px 18px #0005;'+st)
switch(i){
case 1:return withPic(el(abs+img(3)+'filter:grayscale(1);clip-path:inset(0 '+(100-z)+'% 0 0)')+el(abs+'left:'+z+'%;border-left:3px solid white'))
case 2:return withPic(r(8,j=>el(abs+img(8)+`clip-path:inset(0 ${100-j*12.5-cl(x*2-j/7)*12.5}% 0 ${j*12.5}%)`)))
case 6:return withPic(el(abs+`background:linear-gradient(110deg,transparent 40%,#fffd,transparent 60%);transform:translateX(${z*2-100}%)`))
case 7:return withPic(el(abs+`background:radial-gradient(circle at ${z}% center,transparent 10%,#06081bd9 38%)`))
case 11:return r(4,j=>el(img(j)+'width:22%;height:60%;border-radius:8px;outline:'+(z>14+j*24?'4px solid #8ed6ff':'none')))+el(abs+'width:'+z+'%;background:#669aff44;border-right:2px solid #9cf')
case 15:return el(abs+img(8)+`background-size:200% auto;background-position:${z}% center`)+el('position:absolute;bottom:5%;right:4%;width:26%;aspect-ratio:1.9;'+img(8),el(abs+'width:50%;border:2px solid white;left:'+z/2+'%'))
case 17:case 20:case 35:return r(i===35?3:4,j=>{let v=cl(x*2-j/(i===35?2:3));return el((i===35?'color:white;background:#384359;padding:10px;border-radius:12px;':txt)+`opacity:${i===20?Number(x>=(j+1)/4):v};transform:translateY(${i===20?0:45*(1-v)}px)`,i===35?['首页','作品','关于'][j]:word[j])})
case 18:return el(txt+'filter:blur('+(1-x)*16+'px)','清晨')
case 23:return el(txt+`background:linear-gradient(90deg,#ffcb75 ${z}%,#8993af ${z}%);background-clip:text;color:transparent`,'浮光掠影')
case 24:return el(txt+img(8)+`background-size:180%;background-position:${z}% center;background-clip:text;color:transparent;font-size:21cqw`,'山海')
case 26:case 27:return r(i===26?3:6,j=>{let a=(j/6-x)*Math.PI*2,d=i===26?j-2*x:Math.sin(a),l=i===26?1-Math.abs(d)*.28:.72+Math.cos(a)*.28;return card(`transform:translateX(${d*96}%) scale(${l});z-index:${Math.round(l*100)}`,j)})
case 31:return card(`width:65%;transform:perspective(450px) rotateY(${z-50}deg)`,2)
case 37:return el('width:84%;display:flex;position:relative;color:white;text-align:center',el(abs+'width:33.33%;border-radius:40px;background:#465ff1;transform:translateX('+2*z+'%)')+r(3,j=>el('position:relative;flex:1;padding:10px 0',['推荐','关注','收藏'][j])))
case 43:return el(abs+img(1)+`background-size:140% auto;background-position:50% ${z}%`)+el(txt+'transform:translateY('+(50-z)+'%)','ALPINE')
case 48:return el(abs+'left:50%;border-left:1px dashed white')+card('transform:translateX('+(x<.5?z*2-100:45*(1-Math.exp(-6*(x-.5))))+'%)',3)
case 51:return r(32,j=>el(`position:absolute;border-radius:50%;background:hsl(${j*9} 90% 72%);width:9px;height:9px;opacity:${1-x*x};transform:rotate(${j*11.25}deg) translateX(${x*(j%2?22:16)}cqw)`))
case 53:return r(3,j=>el(`position:absolute;width:34%;aspect-ratio:1;border:6px solid #ccc;border-radius:50%;background:hsla(${j*110} 80% 58%/.35);transform:translateX(${(j-1)*z}%) rotateY(50deg)`))
case 56:return el(`width:${44+112*x}px;line-height:44px;white-space:nowrap;overflow:hidden;border-radius:40px;background:white;color:black`,'<span style="display:inline-block;width:44px;text-align:center">＋</span>建立新项目')
case 61:return r(28,j=>el(`height:${15+60*Math.abs(Math.sin(j*72))}%;background:${j<28*x?'#8bfcda':'#495670'};width:1.7%;border-radius:5px`))
}}
function motionLab(a){return page('动效分解',a.title,`<div class="frames m${num(a)}" aria-hidden=true>${frame(num(a),.55)}</div><label>时间轴<input type=range min=0 max=100 value=55></label>`+row(btn('播放'),tail('55%')),a.x)}
function motionWire(s,a){
let input=s.querySelector('input'),b=s.querySelector('button'),v=s.querySelector('.frames'),id
function draw(n){input.value=n;v.innerHTML=frame(num(a),n/100);out(b,n+'%')}
function stop(){clearInterval(id);id=null;b.textContent='播放'}
input.oninput=()=>{stop();draw(+input.value)}
function seek(e){let r=v.getBoundingClientRect();stop();draw(Math.max(0,Math.min(100,Math.round((e.clientX-r.left)*100/r.width))))}
v.onpointerdown=e=>{v.setPointerCapture(e.pointerId);seek(e)};v.onpointermove=e=>{if(v.hasPointerCapture(e.pointerId))seek(e)}
b.onclick=()=>{if(id)return stop();if(+input.value===100)draw(0);b.textContent='暂停';id=setInterval(()=>{draw(+input.value+1);if(+input.value===100)stop()},26)}
controller.signal.addEventListener('abort',stop,{once:true})
}

function story(a,pre){return '<span class="srsite">'+a.title+'</span><iframe tabindex="'+(pre?-1:0)+'" title="'+a.title+'" data-template="'+a.id+'"></iframe>'}
function mount(f,pre){
let [s,ns]=templates[f.dataset.template],st=getComputedStyle(document.documentElement)
if(pre)s=s.replace('<html lang','<html class=preview lang')
f.srcdoc=s.replace('ASSETBLOCK',()=>':root{'+ns.map(i=>'--img'+i+':'+st.getPropertyValue('--img'+i)).join(';')+'}')
if(!pre)f.onload=()=>{let w=f.contentWindow;if(!w)return
w.addEventListener('keydown',e=>{if(e.key==='Escape'&&!w.document.querySelector('dialog[open]')){e.preventDefault();dlg.close()}})
}}
function storyWire(s){mount(s.querySelector('iframe'),false)}


function localPhoto(s){
let f=s.querySelector('input[type=file]'),pic=s.querySelector('.view'),url
const release=()=>{if(url)URL.revokeObjectURL(url)}
controller.signal.addEventListener('abort',release,{once:true})
f.accept='image/*';f.onchange=()=>{release();pic.style.backgroundImage='';s.querySelector('progress').value=0;let file=f.files[0];if(!file)return
if(!file.type.startsWith('image/')){f.value='';s.querySelector('output').value=('请选择图片');return}
url=URL.createObjectURL(file);pic.style.backgroundImage='url('+url+')';s.querySelector('output').value=('仅本地预览 · '+file.name)}
}


