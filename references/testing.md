# 交互验收剧本

选与改动有关的行，复杂任务交叉两条风险。先确定测试数据和可安全回滚的环境；支付、发送、删除和外部调用在本地替身或获准沙箱验证。不要为了验收擅自操作真实用户数据。

|风险|如何重现|需要观察的证据|
|---|---|---|
|重复提交|延迟响应，同步点两次再回车|请求计数、busy 文案、最终一条记录|
|旧值覆盖|让 A 的成功或异常晚于 B 返回|候选与输入匹配，busy 只由 B 结束，清空后不复现旧结果|
|脏表单|保存期间再编辑，返回 422，再改正|焦点、错误关联、未改字段和新值都在|
|浮层堆叠|键盘打开对话框和候选，按两次 Esc|先收候选，后关对话框；恢复目标可见，背景可滚|
|设备差异|320/390/768/宽屏、放大、长词、软键盘|无非预期横滚，底部操作可达，输入不丢；模拟视口不证明真机键盘|
|无鼠标|Tab 和反向 Tab，方向键，空格，Enter，Esc|顺序符合阅读，焦点无陷阱、无遮挡；触屏无 hover 也可完成|
|快速反转|开关开、滚动中切页、拖出后取消|最终状态正确，无隐形遮罩、重复监听或悬挂锁|
|减少动态|首次加载前设 reduce，运行时再切换|内容不被隐藏，操作不等动画，状态有非运动证据|
|流式中止|同一汉字拆成两块，途中切会话或停止|无乱码、旧流不串入，已有片段保留，结果标记正确|
|无障碍|检查可访问树、实际读屏和系统强制色|名称、角色、值、错误和动态通知可辨；自动扫描不足以证明朗读顺序|

对照 WCAG 2.2 AA。常规文字对比度至少 4.5:1，大字至少 3:1，相关非文本控件边界与状态至少 3:1（按适用条件和例外）。指针目标优先实际达到 24×24 CSS px 或更大，核对间距和规范例外；移动主操作可留到约 44px。拖动提供单指非拖动替代。自动变化内容按条件给暂停入口。

## 浏览器执行

先运行仓库已有测试。真实浏览器按角色和可访问名称定位，等待状态断言，不依赖固定延时。对时序测试用可控响应门闩；先安装路由替身再导航。下例需替换路径、名称和回执结构。

    let count = 0, release
    const gate = new Promise(resolve => { release = resolve })
    await page.route('**/api/profile', async route => {
      if (route.request().method() !== 'PUT') return route.fallback()
      count++
      await gate
      await route.fulfill({json:{name:'A', version:2}})
    })
    await page.goto('/profile')
    const name = page.getByLabel('昵称')
    await name.fill('A')
    await page.getByRole('button',{name:'保存'}).click()
    await expect.poll(() => count).toBe(1)
    await name.fill('B')
    await name.press('Enter')
    release()
    await expect(page.getByRole('status')).toContainText('未保存')
    await expect(name).toHaveValue('B')
    expect(count).toBe(1)

例子假定忙时禁止第二次提交且输入可改。产品若采用排队保存，改为断言第二次请求等待第一次完成且携带新版本。再验证刷新回读、取消和失败解锁。记录路径、视口、输入法或指针、请求数、实际状态和未测条件；截图记录布局，trace 或状态日志证明行为。
