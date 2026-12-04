# NEON ARCHIVE — `@whyyoutouzhele` 赛博朋克信息收集站

赛博朋克风格的现代化推特信息收集、检索与本地归档网站，面向推特账号「李老师不是你老师」（`@whyyoutouzhele`）的推文整理与备份。

## 分支说明

- `prod`: 生产环境分支（默认分支）
- `alpha`: 开发与预览分支（当前功能所在分支）

## 当前功能（MVP 演示版）

- **赛博朋克战术终端 UI**：深色碳黑底色 + 赛博黄 / 霓虹青 / 警示红视觉层次、切角面板与响应式布局
- **多维检索与筛选**：支持全文关键词检索（按 `/` 快捷聚焦）、分类频道筛选、地区筛选、排序（最新/最早/优先级/互动热度）、仅看收藏、网格/时间线双视图
- **右侧详情检视面板**：查看完整归档正文、元数据、原推文外链、个人批注（本地持久化）以及一键复制 Markdown
- **收录与数据互通**：支持手动录入新推文、导出 JSON 备份、导入外部采集脚本生成的 JSON 文件

## 本地运行

零依赖纯前端项目，拉取 `alpha` 分支后可直接运行：

```bash
git clone -b alpha https://github.com/Rabbit-2B/Gemini-AI-Project.git
cd Gemini-AI-Project
```

- **直接打开**：双击 `index.html`（或 macOS 运行 `open index.html`）
- **推荐本地静态服务**：
  ```bash
  python3 -m http.server 8000
  ```
  随后在本地浏览器访问 `http://localhost:8000`。

## 后续接入实时推文采集

由于 X (Twitter) 前端跨域与 API 鉴权限制，纯静态页面默认加载内置示例归档数据（`data/tweets.json`）。后续可扩展：
1. 在本地或服务器增加定时采集脚本（接入 X API / RSSHub / 自建抓取器），定期将最新推文写入 `data/tweets.json`；
2. 或直接将采集脚本输出的 JSON 文件通过页面顶部的「导入 JSON」按钮同步到前端归档库。
