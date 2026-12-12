# Claude Code 实战课程（中文翻译）

Anthropic 官方课程 **Claude Code in Action** 的中文文字版。纯静态页面，无依赖、无构建，可直接离线阅读或部署到任意静态托管。

> 视频、满意度调查和测验属于交互内容，需要回到原课程页面完成。
> 原课程地址：<https://anthropic.skilljar.com/claude-code-in-action/303233>

## 快速开始

直接双击 `index.html` 即可阅读；也可以在项目根目录启动一个静态服务器：

```bash
python -m http.server 8000
# 然后访问 http://localhost:8000
```

项目没有 npm 依赖，不需要安装或编译。

## 目录结构

```text
.
├── index.html              # 课程目录
├── lessons/                # 21 节课程页面
│   ├── 01-introduction.html
│   ├── 02-what-is-a-coding-assistant.html
│   └── ...
├── assets/
│   ├── css/
│   │   └── styles.css      # 全站样式
│   └── js/
│       ├── head-meta.js    # 注入 SEO / Open Graph 元信息
│       ├── nav-data.js     # 课程目录数据（唯一数据源）
│       ├── sidebar.js      # 左侧课程导航
│       └── nav.js          # 上一节 / 目录 / 下一节
└── README.md
```

## 页面如何工作

每节课都是一个独立的 HTML 文件，共用同一套骨架：页头、左侧导航、正文卡片、页脚。

导航数据集中在 `assets/js/nav-data.js`。侧边栏和页面顶部的“上一节 / 目录 / 下一节”都由它生成，不需要逐页复制链接。页面通过 `<html data-page="lesson">` 或 `data-page="index"` 标记所在层级，`nav-data.js` 的 `hrefFor()` 据此拼接相对路径。因此整个站点可以放在任意子目录，也可以直接用 `file://` 打开。

## 修改内容

**修改正文**：直接编辑 `lessons/` 下对应的 HTML 文件。

**新增一节课**：

1. 复制一节现有页面，修改文件名、`<title>`、`.subtitle`、`<h1>` 和正文；
2. 在 `assets/js/nav-data.js` 的 `lessons` 数组末尾追加 `{ file, title }`；
3. 在 `index.html` 的目录列表里补一条链接。

**修改样式**：编辑 `assets/css/styles.css`，所有页面共用。

**修改页脚**：每页页脚的“下一节”是静态链接，需要和正文一起手动修改。如果课程还会持续增加，建议采用下文“技术说明”中的生成方案。

## 部署

这是纯静态站点，发布仓库根目录即可：

- **GitHub Pages**：Settings → Pages → Deploy from a branch，选择分支和 `/ (root)`。
- **其他平台**：Netlify、Vercel、Cloudflare Pages 或对象存储，上传根目录即可。

所有资源均使用相对路径，不依赖域名或部署子路径。

## 内容说明

- 译文与截图来自 Anthropic 官方课程，版权归原作者所有。本仓库仅用于学习与离线阅读。
- 17 张配图仍引用原课程 CDN（`everpath-course-content.s3-accelerate.amazonaws.com`）。阅读时需联网；如需完全离线，可把图片下载到 `assets/images/` 并替换对应的 `src`。
- 视频、满意度调查和测验是交互内容，静态版只保留文字说明，请回到原课程页面参与。

## 技术说明

当前方案是手写 HTML 加少量原生 JavaScript。优点是零依赖、零构建、部署简单；缺点是 22 个页面各自维护一份相同的页头、布局和页脚，任何全局调整都要改 22 个文件，导航数据也分散在 `index.html` 和 `nav-data.js` 两处。

如果后续更新频繁，建议迁移到静态站点生成器：

- **Astro**：以 Markdown 存正文，用布局组件复用骨架，构建产物默认零 JS，适合内容站；
- **Eleventy**：更轻量，模板语法简单，适合保持“纯 HTML 输出”的直觉；
- **VitePress**：如果更看重文档体验（搜索、侧边栏、主题），可以直接得到成熟的文档站。

迁移后，正文、导航和页面骨架都由数据和模板生成，新增一节只需要加一个 Markdown 文件和一条目录记录。
