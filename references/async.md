# 异步行为与恢复协议

## 先选并发语义

查询取最新，追加取同一查询下的下一游标，保存按实体串行或版本条件写，独立文件分别限流。读请求取消不等于撤销服务端变更。服务端没有幂等或查单契约时禁止许诺 exactly-once。

### 查询伪代码

    revision = 0
    invalidate():
      revision += 1
      cancelDebounce()
      currentController?.abort()
      return revision
    onInput(query):
      v = invalidate()                  # 输入即失效，不等延迟到期
      if empty(query): return reset()
      markPending(query)
      debounce(() => load(v, immutableKey(query, filters, tenant)))
    async load(v, key):
      if v != revision: return
      c = currentController = new AbortController()
      try:
        value = await fetchAndValidate(key, c.signal)
        if v == revision: publish(key, value)
      catch e:
        if v == revision and !isAbort(e): showRecoverableError(e)
      finally:
        if v == revision: finishBusy()

关闭、卸载、切租户、切条件同样 invalidate。后台刷新失败可显示上次成功值和过期提示；首次加载失败不能当空集合。分页以 queryKey + cursor 去重，请求失败不推进 cursor。旧查询的下一页不能拼入新查询。自动补页要能停止，焦点不跳到新内容。

## 写操作状态表

|阶段与事件|动作|不变量|
|---|---|---|
|dirty → submit|同步锁；取不可变快照、编辑序号、基线版本、操作 id|一次意图只有一个在途写|
|saving → edit|允许编辑时递增序号，保留新草稿|旧回执不覆盖新草稿|
|saving → 2xx|校验业务结果；更新实体缓存和基线|仅当草稿与快照同版本才标已保存；202 只表示受理|
|saving → 422|映射字段错误，只标仍匹配的值|其他字段不清空|
|saving → 409/412|取最新基线，列出冲突字段，允许合并再提交|不直接覆盖他人修改|
|saving → 超时或断开|显示待核对，按操作 id 查单|不将未知结果记成失败；同一意图重放沿用幂等键，内容变更用新键|
|任意 → 离开|取消可取消任务，解绑订阅，缓存未决 id|重入先查事实，避免重复支付|

乐观更新只用于可逆且容易核对的变更。将可见值计算为已确认值依序应用 pending 操作；成功合并确认值，失败删除对应操作后重放其余操作。优先按实体排队；并发时需服务端单调版本与已包含操作集合，避免重复累加。撤销已提交动作是新的补偿请求。恢复位置用相邻稳定 id，禁用过期撤销并说明。

## 上传与生成

- 文件选择后先展示文件名和本地预览。传输、处理、可引用资源三个阶段分开。没有总量就显示不定进度；需要上行进度时使用平台支持的传输 API。每次尝试独立 attemptId，取消后废弃回调。断点续传须服务端支持，失败只重试该文件，组件拆除释放 object URL。
- 流式响应按请求 id 和消息 id 隔离。TextDecoder 流式解码，保留跨块残片；SSE 根据空行分事件，合并多条 data 行；JSON 行协议等完整行再解析。网络 chunk 不是消息边界。遇到正常结束标记才记完成，意外断流给保留片段、继续或重新生成的明确选项。
- 停止先推进版本，再终止本地读取，若有服务端取消协议同时请求并显示实际状态。停止读取不能证明停止计费。对话切换隔离旧流，重连用事件 id 去重。每帧合并可见文本，按段落或完成通知读屏。未完成 Markdown 不执行 HTML；代码片段稳定后再高亮。
- 追加前测离底距离；贴底才跟随。上滚暂停并显示新消息入口；回底恢复。历史向上插入用首个可见消息 id 及其顶距补偿，不和浏览器滚动锚重复修正。输入区与消息区分离。
- 工具动作展示可读目标、范围、费用或不可逆影响。确认绑定参数和版本，拒绝、超时、目标变更均使旧批准失效。展示工具返回的可验证结果，模型文本不能代替成功凭证。
