# 用量面板 · GitHub 安装与更新

仓库：https://github.com/FrankLaurance/dsh-usage-board

这是 DSH（DeepSeek Harness）的本地插件，提供账户余额、会话 Token 用量、每日/按模型费用趋势和月度预算提醒。数据只读取本机会话日志，不上传任何内容。

当前版本：**v0.4.0**，支持 DSH `>= 0.2.2-rc.5 < 0.5.0`（已在 0.2.2-rc.5 与 0.4.0-rc.1 验证）。

## 一次性安装（推荐：clone 到固定目录）

1. 选一个固定目录，例如：
   - macOS：`~/Documents/DSH-Plugins/`
   - Windows：`%USERPROFILE%\Documents\DSH-Plugins\`
2. clone 仓库到该目录，目录名建议固定为 `dsh-usage-board`：

   ```bash
   mkdir -p ~/Documents/DSH-Plugins
   git clone https://github.com/FrankLaurance/dsh-usage-board.git \
     ~/Documents/DSH-Plugins/dsh-usage-board
   ```

3. 打开 DSH，左侧进入 **Plugins（插件）**。
4. 点 **Add plugin（添加插件）** 旁的箭头 → **Install a third-party plugin（安装第三方插件）**。
5. 粘贴 **clone 根目录**的绝对路径（里面有 `package.json`），例如：
   - macOS：`/Users/你的用户名/Documents/DSH-Plugins/dsh-usage-board`
   - Windows：`C:\Users\你的用户名\Documents\DSH-Plugins\dsh-usage-board`
6. 点 **Install**，完成后选择 **Enable now（立即启用）**。左侧栏出现「用量」图标即成功。

> 不要直接把 `github:` 地址填进 Add plugin 来安装；那样 DSH 会复制一份包，后续不能在这个目录里 `git pull`。推荐先 clone 成本地目录，再用本地路径安装。

## 更新

1. 完全退出 DSH（不是只关闭窗口或刷新页面）。
2. 在 clone 目录拉取新版本：

   ```bash
   cd ~/Documents/DSH-Plugins/dsh-usage-board
   git pull --ff-only
   ```

3. 重新打开 DSH，打开「用量」面板；标题旁的版本号应变化。

因为安装记录的是这个目录的本地链接，更新不需要重新安装。不要移动或重命名 clone 目录，否则链接会失效；如果移动了，按安装步骤重新添加一次。

## 没有 git / 直接用 GitHub ZIP

1. 在仓库页点 **Code → Download ZIP**，解压得到 `dsh-usage-board-main`。
2. 把其中的 `usage-board` 文件夹放到固定目录，按上面的 Add plugin 步骤粘贴**该文件夹**的绝对路径。
3. 更新时下载新 ZIP，用新的 `usage-board` 内容覆盖旧目录，完全重启 DSH。

## 使用

- **余额**：需要登录 DeepSeek 账户；未登录时其余用量仍可用。
- **Token 用量**：来自本机会话日志中最终提交的 assistant 消息；fork 继承的历史不重复计算。
- **金额**：按 DeepSeek 官方峰谷价估算，仅供参考，平台账单仍是最终依据；不含网页搜索 / Fetch 的按次费用。
- **每日 / 按模型**：北京时间自然日；趋势图显示最近 14 天，按月预算不受 14 天窗口限制。
- **预算**：月度预算和提醒阈值存在当前浏览器的 `localStorage`，不写入 DSH 配置，也不跨设备同步。

## 卸载

DSH → Plugins → 「用量与余额」→ **Remove**，然后删除本地 clone 目录。
