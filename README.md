# KAIROS WIRE — `@whyyoutouzhele` 赛博电报信息收集台

赛博朋克电报室风格（Akira 朱红 + 荧光终端绿 + 高对比度暖白字体）的现代化推特信息收集、点开阅读与音视频本地归档终端，面向推特账号「李老师不是你老师」（`@whyyoutouzhele`）。

## 分支说明

- `prod`: 生产环境分支（默认分支）
- `alpha`: 开发与预览分支（当前功能所在分支）

## 核心功能

- **非对称双区电报工作台**：左侧信号频道轨 + 上方焦点摘要大屏 + 下方高密度电报流列表
- **文章点开全文阅读**：点击任意行或标题弹出全屏阅读视图，支持 `←` / `→` 翻阅上下篇、`ESC` 返回、个人批注和 Markdown 导出
- **视频与图文归档支持**：
  - 左侧频道新增 `▶ 含视频推文` 一键过滤
  - 文章阅读页内置视频播放器，支持播放本地 `./media/*.mp4`、远程直链或通过「+ 录入新推文」直接选择本地视频文件测试播放
  - 内置示例数据附带交互式 Demo 视频播放器占位，展示播放、暂停、进度拖拽效果

## 本地运行

零依赖纯前端项目，拉取 `alpha` 分支后可直接浏览：

```bash
git clone -b alpha https://github.com/Rabbit-2B/Gemini-AI-Project.git
cd Gemini-AI-Project
```

- 直接双击 `index.html`（macOS 可运行 `open index.html`）
- 或启动本地静态服务：`python3 -m http.server 8000` 后访问 `http://localhost:8000`

## 真实视频收集说明

由于 X (Twitter) 的视频链接带鉴权时效且原帖可能失效，后续接入真实采集时建议搭配本地采集脚本（如 `yt-dlp` / Playwright / RSSHub）：
1. 脚本自动将推文视频下载至本地 `media/` 目录（如 `media/1234567890.mp4`）；
2. 将路径写入 `data/tweets.json` 的 `media` 数组；
3. 前端直接从本地磁盘加载播放，实现永久离线存档。
