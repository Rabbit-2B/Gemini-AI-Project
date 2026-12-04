# KAIROS WIRE — `@whyyoutouzhele` 赛博电报信息收集台

赛博朋克电报室风格（Akira 朱红 + 荧光终端绿 + 高对比度暖白字体）的现代化推特信息收集、聚焦阅读与本地归档终端，面向推特账号「李老师不是你老师」（`@whyyoutouzhele`）。

## 分支说明

- `prod`: 生产环境分支（默认分支）
- `alpha`: 开发与预览分支（当前功能所在分支）

## 排版与交互特点

- **非对称双区工作台（摒弃传统 4 卡片仪表盘）**：
  - **左侧固定信号轨**：频道导航、星标收藏、紧凑遥测状态与导入/导出/录入入口
  - **右上焦点电报大屏**：超大编号索引 + 宽幅舒适阅读区 + 快捷批注栏 + 支持键盘 `←` / `→` 翻阅
  - **右下高密度赛博电报流**：类似情报终端的行式流，单屏扫视多条更新，点击任意行锁定至上方大屏
- **数据互通与持久化**：支持手动录入、本地 `localStorage` 持久化、Markdown 归档复制、JSON 导入导出

## 本地运行

零依赖纯前端项目，拉取 `alpha` 分支后可直接浏览：

```bash
git clone -b alpha https://github.com/Rabbit-2B/Gemini-AI-Project.git
cd Gemini-AI-Project
```

- 直接双击 `index.html`（macOS 可运行 `open index.html`）
- 或启动本地静态服务：`python3 -m http.server 8000` 后访问 `http://localhost:8000`
