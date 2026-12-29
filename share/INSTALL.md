> 从 GitHub clone 的用户请看仓库根目录 `INSTALL.md`；本文件用于离线 zip 分发。

# 用量面板 · 安装与更新

这是 DeepSeek Harness（DSH）的一个本地插件，提供账户余额、会话 Token 用量、每日/按模型费用趋势、月度预算提醒。数据只读取本机会话日志，不上传任何内容；余额和平台用量仍以 DeepSeek 账户为准。

当前版本：**v{{VERSION}}**

## 兼容性

- DSH Desktop `>= 0.2.2-rc.5 < 0.5.0`（已在 0.2.2-rc.5 与 0.4.0-rc.1 验证）
- macOS / Windows / Linux 均可；面板本身不区分平台

## 安装（只做一次）

1. 解压收到的压缩包，得到 `dsh-usage-board` 文件夹。建议放在一个**固定位置**，例如：
   - macOS：`~/Documents/DSH-Plugins/`
   - Windows：`%USERPROFILE%\Documents\DSH-Plugins\`
2. 确认里面有一个 `usage-board` 子文件夹，最终路径类似：
   - macOS：`/Users/你的用户名/Documents/DSH-Plugins/dsh-usage-board/usage-board`
   - Windows：`C:\Users\你的用户名\Documents\DSH-Plugins\dsh-usage-board\usage-board`
3. 打开 DSH，左侧选择 **Plugins（插件）**。
4. 点 **Add plugin（添加插件）** 旁的箭头，选择 **Install a third-party plugin（安装第三方插件）**。
5. 把上面 `usage-board` 文件夹的**绝对路径**粘贴到输入框，点 **Install（安装）**。
6. 安装完成后选择 **Enable now（立即启用）**。左侧栏出现「用量」图标即成功；如果没有，刷新页面或重启 DSH。

不需要命令行，不需要 npm，也不需要联网安装依赖。

## 更新

插件是以「本地链接」方式安装的，更新时**不需要重新安装**，只要替换文件夹内容：

1. 完全退出 DSH。
2. 解压新版本压缩包，得到新的 `dsh-usage-board/usage-board` 文件夹。
   - 如果系统生成了 `dsh-usage-board 2` 之类的目录，只取其中的 `usage-board` 文件夹内容覆盖旧目录，不要改安装路径。
3. 把新 `usage-board` 文件夹里的**全部内容**覆盖到原来的
   `.../dsh-usage-board/usage-board` 目录（保持路径不变）。
4. 重新打开 DSH，打开「用量」面板，标题旁边的版本号应变成新版本。

注意：

- 不要删除或移动原来的 `dsh-usage-board` 文件夹，否则 DSH 记录的本地链接会失效；如果已经移动，按「安装」步骤重新添加一次。
- 覆盖后如果版本号没变，确认 DSH 是**完全退出后重启**，而不是只刷新页面。
- 插件页面的 **Versions/更新** 区不会出现，因为这是本地链接安装，不是从 npm registry 安装的；按上面的替换方式更新即可。

## 使用

- **余额**：需要登录 DeepSeek 账户；未登录时其余用量仍可用。
- **Token 用量**：来自本机会话日志中最终提交的 assistant 消息；fork 继承的历史不重复计算。
- **金额**：按 DeepSeek 官方峰谷价估算，仅供参考，平台账单仍是最终依据；不含网页搜索/Fetch 的按次费用。
- **每日/按模型**：北京时间自然日；趋势图显示最近 14 天，按月预算不受 14 天窗口限制。
- **预算**：月度预算和提醒阈值保存在当前浏览器的 `localStorage`，不写入 DSH 配置，也不跨设备同步。

## 卸载

1. DSH → Plugins → 找到「用量与余额」→ **Remove（移除）**。
2. 删除本地的 `dsh-usage-board` 文件夹。

## 隐私

- 插件没有自己的服务器，不上传会话内容。
- 余额请求由 DSH 发往 DeepSeek 账户接口。
- 预算只存在本机浏览器；会话用量只在本机 Host 内存/缓存中聚合。
