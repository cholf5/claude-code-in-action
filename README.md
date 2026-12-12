# Claude Code 实战课程（中文翻译）

Anthropic 官方课程 **Claude Code in Action** 的中文文字版。使用 Astro 构建，正文以 Markdown 维护，配图已本地化，构建产物是纯静态 HTML，不包含客户端框架。

> 视频、满意度调查和测验属于交互内容，需要回到原课程页面完成。
> 原课程地址：<https://anthropic.skilljar.com/claude-code-in-action/303233>

## 技术栈

- **Astro 7**：静态站点生成，构建结果无客户端 JavaScript
- **Markdown 内容集合**：21 节课的正文与元数据分离
- **sharp**：构建时自动压缩和转换本地图片
- **原生 CSS**：全站共用一份样式表

## 快速开始

要求 Node.js >= 22.23.4。

```bash
npm install
npm run dev      # 本地开发，默认 http://localhost:4321
npm run build    # 构建到 dist/
npm run preview  # 预览构建结果
```

## 目录结构

```text
.
├── astro.config.mjs
├── package.json
├── src/
│   ├── assets/
│   │   └── images/            # 17 张课程配图（本地）
│   ├── content/
│   │   └── lessons/           # 21 篇 Markdown 课程正文
│   ├── layouts/
│   │   └── BaseLayout.astro   # 页头、侧边栏、上一节/下一节、页脚
│   ├── lib/
│   │   └── url.ts             # base 路径与课程链接生成
│   ├── pages/
│   │   ├── index.astro        # 课程目录
│   │   └── lessons/
│   │       └── [slug].astro   # 课程详情页
│   ├── styles/
│   │   └── global.css
│   └── content.config.ts      # 内容集合 schema
├── tsconfig.json
└── README.md
```

## 页面如何工作

每节课是 `src/content/lessons/` 下的一篇 Markdown，frontmatter 描述标题、所属小节、顺序、标签和原文链接：

```yaml
---
title: "添加上下文"
subtitle: "第 06 节 · 添加上下文"
order: 6
tag: "视频 + 讲义"
source: "https://anthropic.skilljar.com/claude-code-in-action/303241"
---
```

`BaseLayout.astro` 在构建时读取整个内容集合，自动生成侧边栏、上一节/下一节和页脚，并输出 SEO/Open Graph 标签。页面跳转、目录和课程列表都是构建好的静态链接，不依赖运行时 JavaScript。

## 修改内容

**修改正文**：直接编辑 `src/content/lessons/` 下的 Markdown。

**新增一节课**：

1. 新建 `src/content/lessons/22-your-lesson.md`，按上面的格式写 frontmatter；
2. 正文用 Markdown 编写，`order` 决定排序；
3. 如有配图，放到 `src/assets/images/`，在 Markdown 中用 `../../assets/images/文件名` 引用；
4. 不需要改导航或目录，构建时会自动收录。

**修改样式**：编辑 `src/styles/global.css`。

**修改页面骨架**：编辑 `src/layouts/BaseLayout.astro`。

## 图片

17 张配图已从原课程 CDN 下载到 `src/assets/images/`，Markdown 使用相对路径引用。Astro 会在构建时通过 sharp 优化图片，并把带哈希的文件名输出到 `dist/_astro/`，因此不再依赖外部图床。

替换图片时保持 Markdown 中的路径同步即可；alt 文本写在 Markdown 图片语法里。

## 部署

构建后把 `dist/` 目录发布到任意静态托管即可。

GitHub Pages 项目站点需要在 `astro.config.mjs` 中设置 `site` 和 `base`：

```js
export default defineConfig({
  site: 'https://<用户名>.github.io',
  base: '/<仓库名>',
  // 其余配置保持不变
});
```

布局中的链接使用 `import.meta.env.BASE_URL` 生成，会自动带上 `base`。如果部署在根域名或自定义域名下，省略 `base` 即可。

## 内容说明

- 译文与截图来自 Anthropic 官方课程，版权归原作者所有。本仓库仅用于学习与离线阅读。
- 视频、满意度调查和测验是交互内容，静态版只保留文字说明，请回到原课程页面参与。
- 手写 HTML 的旧版本保留在 Git 历史中，可随时回溯。
