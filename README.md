# 前端交互图鉴

**一套可以动手试的离线交互图鉴，也是一款能让 Agent 在你的项目里实现和评审界面的 Skill。**

记不住组件名也没关系。输入「从下面弹出来的菜单」，就能找到 **V14 底部面板**。点开试一试，满意后点「复制给 Agent」，把交互要求和验收步骤一起交给 AI。

- **👀 只想看效果**　下载 [交互图鉴.html](交互图鉴.html)，用浏览器打开即可，无需安装依赖。
- **🤖 想用在自己的项目里**　下载整个仓库，[安装 Skill](#安装-skill) 后，用自然语言或图鉴编号让 Agent 写代码、调样式、查问题。

## 🕹️ 先玩两分钟

按 `/` 搜索，按 Enter 体验第一项或聚焦专项指令，按 Esc 返回。只想给同事看效果，发这一个 HTML 文件就够了。

图鉴里有 306 个条目，包括 124 个交互组件、45 个动效与手势、33 种页面风格、3 套网站和 101 个工程决策案例。工程案例可以选答案、看解释。

| 想试什么 | 搜什么 | 试完看看 |
|---|---|---|
| 选了八个人，输入框快挤爆了 | `D08` | 展开已选项，删除后计数会不会跟着变 |
| 开关点开了，服务器却说不行 | `F18` | 让下一次保存失败，观察回滚和重试 |
| 翻到产品演示后想松开滚轮 | [P01 · Lento](examples/P01.html) | 手机和桌面各播 5.4 秒，播完等你再滚动 |
| 摸鱼读两篇散文 | [P02 · 折页](examples/P02.html) | 搜「脚架」，收藏文章，再从书签找回来 |
| 不小心删了明天要交的任务 | [P03 · 昼序](examples/P03.html) | 点撤销。任务能救回来，截止日期还是明天 |

Lento 的录音与剪辑是动画演示，试听使用合成音。博客书签和排期使用浏览器本地存储。换浏览器或移动文件后，原有记录可能不会跟着走。

## 安装 Skill

把整个工程目录放在目标项目的 `.agents/skills/frontend-interaction/` 下，确保 [SKILL.md](SKILL.md) 就在这个目录的第一层。新建会话后，可以直接试试下面两句。

> 使用 $frontend-interaction，按 P01 做一款音乐练习工具的官网。保留自动播放和滚动放行逻辑，手机演示节拍训练，桌面演示练习复盘。

> 使用 $frontend-interaction，检查设置页的 F18 开关。模拟保存失败，验证状态回滚、重试和键盘操作。

图鉴的「复制给 Agent」也能生成指令。编号负责定位细节，例如 P01 会引导助手读取 [网站规范](references/site-guide.md) 与实际源码。

## 🎨 页面能用，但总觉得差点意思？

在图鉴里搜「颜色调柔和一点」「字体层级」或「检查无障碍」，就能复制专项指令。示例卡片展示可试的交互，专项指令告诉助手怎么处理你的页面。

- **调样式**　`quieter` 降噪 · `colorize` 配色 · `typeset` 排版 · `polish` 精修
- **做检查**　`critique` 看使用体验 · `audit` 查技术问题
- **记规范**　`init` 整理产品定位 · `document` 从已有实现提取设计规范

> $frontend-interaction quieter typeset 把设置页的颜色调柔和一点，区分标题和说明，保留原有按钮位置。

<details>
<summary>🛠️ 开发者指南 · 检索、二次开发与回归测试</summary>

### 检索与构建

在工程根目录运行以下命令。命令行检索需要 Node.js，重建图鉴只用 Python 3 标准库。

```powershell
node scripts/search.cjs "下拉框 多选"
node scripts/search.cjs P01
python build.py
```

| 文件 | 维护内容 |
|---|---|
| [条目数据](scripts/catalog.json) | 编号、分类、别名、场景、操作和验收条件 |
| [检索逻辑](scripts/search.cjs) | 图鉴与命令行共用的排序规则 |
| [目录页面](src/atlas.html) · [样式](src/atlas.css) · [演示逻辑](src/demos.js) | 布局、配色、组件行为 |
| [网站源码](examples/) · [素材](assets/) | 三套网站及本地图片，移动时一起带走 |
| [验收规范](references/testing.md) · [浏览器测试](tests/) | 交互路径与回归检查 |

直接改生成的 HTML，下次构建会把修改冲掉。别问它怎么忘得这么快。🙂

### 检查文字对比度

纯色文字能不能看清？试试 `node scripts/contrast.cjs "#25465e" "#c9dfef"`。两个颜色参数记得加引号。半透明、照片和渐变请在实际画面中取色。

### 运行回归测试

本机需要 Chrome 和 Node.js。若环境里没有 Playwright，先运行第一行。正常使用图鉴无需安装这些工具。

```powershell
npm install --no-save --package-lock=false playwright
node tests/run.cjs
```

测试会在 `.test/` 生成临时截图和结果。手机操作由浏览器模拟。发布前仍建议用目标设备检查滚动、字体和触摸反馈。

</details>

[摄影素材清单与许可](references/photos.md) · [第三方许可](THIRD_PARTY.md)
