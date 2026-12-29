# 用量与余额

DSH 全局面板：账户余额、本机会话 Token 总量、按天与按模型的费用趋势、月度预算提醒，以及各会话用量明细（Token 与估算金额）。

## 兼容性

支持 DSH `>= 0.2.2-rc.5 < 0.5.0`；v0.4.0 起兼容 DSH 0.4，并保留对 0.2.x 的兼容。

## 数据来源

- **账户余额**：Client 端通过 `ctx.remote.account.getState()` 与 `getBalance()` 读取充值钱包和赠送钱包；未登录时显示登录提示，仍保留平台用量与充值入口。
- **Token 用量**：Host 端注册 `usageBoard` session projection，折叠每个会话最终 `assistant/message` 的 `usage`。Client 端从会话列表摘要和 `session.projections` 读取已计算好的值，不自行重放日志。
- **估算金额**：同一 Host 投影在折叠时按每条消息的 `provider` / `model` / `time` 计价，把人民币金额累加成整数纳元（nano-yuan）字段。Client 只负责格式化，不在浏览器里重新计价。
- **每日 / 按模型**：投影同时维护 `days`（北京时间自然日）与 `models` 两个分桶，字段与会话总计一致；Client 跨会话合并后画图，不额外扫描日志。
- **各会话**：Client 端读取 `ctx.sessions.list`，对缺少摘要的会话按需调用 `ctx.remote.session.projections({ sessionId })`，最多 3 个并发。点击会话标题可打开该会话。

## 预算与提醒

- 在面板顶部设置**月度预算**（人民币元）和**提醒阈值**（默认 80%）。
- 本月估算金额按北京时间自然月汇总；达到阈值显示黄色提示，超出预算显示红色提示。
- 同时显示今日费用、近 7 日均值和按当前日均推算的月底金额。
- 预算只保存在浏览器 `localStorage`（键 `usage-board:budget:v1`），不写入 profile，也不跨浏览器/设备同步。
- 预算比较的是面板估算金额，不是平台账单。

## 金额口径

- 价格来自 DeepSeek 官方“模型 & 价格”页（2026-11-06 核对）：`deepseek-flash`、`deepseek-v4-pro`，单位为元/百万 tokens，并区分高峰与空闲时段。
- 高峰时段为北京时间周一至周五 09:00–12:00、14:00–18:00，其余时间（含周末与中国法定节假日）按空闲价；节假日日历内置 2026 年。
- 每条消息按自己的时间戳选择峰谷价；输入按缓存未命中价、`cacheReadTokens` 按缓存命中价、`outputTokens`（含推理 token）按输出价计费。
- 只有 `deepseek-official` 提供商且模型有价格的会话才会计入金额；未知模型、未知提供商或出现缓存写入 token 的调用显示为“未定价”，不会被当成 0 元。
- 官方页面没有历史价格版本，因此更早的消息也按当前价格估算；这是面板估算值，平台账单仍是最终依据。
- 不含网页搜索 / Fetch 的按次费用（官方价 5 元 / 1,000 次成功请求），也不含其它非模型调用费用。

## 统计口径

- 只统计最终提交的 assistant 消息；重试和中断中的尝试不重复计数。
- fork 继承的事件前缀不计入子会话，避免在总量里重复计算。
- 输入 / 输出 / 缓存读写 / 推理 token 均来自 provider usage。
- 每日分桶使用北京时间；跨时区的历史消息按北京时间归日。
- 这是本机会话日志口径，与 DeepSeek 平台账单的金额口径可能不同；面板提供“平台用量明细”入口。

## 已知限制

- 需要登录 DeepSeek 账户才能显示余额；未登录时其余用量仍可用。
- 会话很多时，首次统计需要逐会话读取 projection，界面会显示进度；之后有缓存。
- projection 格式升级到 v3 后，旧缓存会被丢弃并重放日志；大量历史会话的首次读取会比平时慢。
- 读取失败的会话会被静默跳过、不计入汇总，面板不再显示失败计数。
- 趋势图只画最近 14 天，投影本身保留全部日期；按月统计不受 14 天窗口限制。

## 安装

推荐从 GitHub clone 到固定目录，再用本地路径安装：

```bash
git clone https://github.com/FrankLaurance/dsh-usage-board.git \
  ~/Documents/DSH-Plugins/dsh-usage-board
```

然后在 DSH 中 **Plugins → Add plugin → Install a third-party plugin**，粘贴 clone 根目录（含 `package.json`）的绝对路径。更新时在 clone 目录 `git pull`，完全重启 DSH 即可，不需要重新安装。

也可以直接把本目录（或解压后的 `usage-board` 文件夹）作为本地路径安装；详细的接收者说明见 [INSTALL.md](INSTALL.md)。安装后从侧边栏“用量”图标打开。

## 分享给他人

- GitHub 仓库：<https://github.com/FrankLaurance/dsh-usage-board>
- GitHub 安装/更新说明：[INSTALL.md](INSTALL.md)；离线 zip 说明：[share/INSTALL.md](share/INSTALL.md)。
- 打包命令：在本仓库根目录运行 `./scripts/pack-share.sh`，生成 `share/dsh-usage-board-<version>.zip`。
- 更新方式：本地 clone 用 `git pull --ff-only` + 完全重启 DSH；zip 安装则替换同路径内容后重启。Plugins 页面不会显示 **Versions/更新**，版本号显示在面板标题旁。
