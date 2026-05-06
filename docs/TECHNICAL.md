# TECHNICAL.md：技术实现文档

## 1. 技术选型

本项目采用：

- Next.js App Router
- React
- TypeScript
- CSS 动态氛围层
- Vercel 部署

选择 Next.js 的原因：

1. 适合个人网站、作品集、文章站、静态内容与动态交互混合场景。
2. App Router 文件结构清晰，适合按页面组织。
3. Vercel 对 Next.js 有一等支持，部署成本低。
4. 未来可平滑扩展 MDX、项目详情页、OG 图、API route 等能力。

## 2. 当前架构

```text
app/
  layout.tsx          全局 metadata 与根布局
  globals.css         全局视觉系统、响应式、动效
  page.tsx            首页
  about/page.tsx      About 页面
  projects/page.tsx   Projects 页面
  writing/page.tsx    Writing 页面
components/
  BrowserFrame.tsx    浏览器外壳 mock
  PageShell.tsx       子页面统一外壳
  PromptLine.tsx      终端提示符
  TerminalHome.tsx    首页命令行交互组件
data/
  site.ts             命令、项目、文章分组数据
```

## 3. 渲染策略

### 首页

首页包含命令输入，需要客户端状态，因此 `TerminalHome.tsx` 使用：

```tsx
"use client";
```

### 子页面

`about`、`projects`、`writing` 当前都是静态内容，可以保持 Server Component。

## 4. 命令行交互实现

首页核心逻辑在 `TerminalHome.tsx`：

- `input`：当前输入
- `history`：终端输出历史
- `aliases`：命令别名表
- `commands`：来自 `data/site.ts`
- `runCommand`：处理命令跳转与错误反馈

命令执行逻辑：

1. trim + lowercase
2. alias 映射
3. 特殊命令处理：clear / home
4. 匹配 `commands`
5. 若存在 href，则跳转
6. 若不存在，输出错误提示

## 5. 视觉实现

### 5.1 背景层

使用 `page-surface` 和 `ambient-layer` 组合：

- radial-gradient 光晕
- 低透明度网格
- breathe 动画
- pseudo-element 遮罩

### 5.2 终端面板

核心样式：

- 半透明 surface
- 低对比 border
- backdrop-filter blur
- 内部轻微高光
- warm off-white 文字

### 5.3 动态环境，不使用真实视频

当前项目没有引入真实视频文件。Projects 页面使用：

- SVG 抽象曲线
- 发光节点
- 低透明终端日志

这样避免：

- 首屏加载变慢
- 视频压缩质量问题
- 移动端性能问题
- 内容被背景抢占

## 6. 响应式

CSS 使用 `@media (max-width: 900px)`：

- 三栏 grid 改为单栏
- page padding 缩小
- terminal 字号降低
- lab backdrop logs 隐藏
- archive strip 纵向排列

## 7. SEO 与 Metadata

`app/layout.tsx` 中定义静态 metadata：

```tsx
export const metadata: Metadata = {
  title: "xiaohei.dev — personal console",
  description: "A personal console for AI coding, product experiments, and modern self-management."
};
```

后续建议：

- 每个页面独立 metadata
- 增加 OG image
- 增加 sitemap
- 增加 robots.txt

## 8. 性能策略

当前 MVP 性能策略：

- 不加载外部字体
- 不加载视频背景
- 不加载图片资源
- 不使用大型动画库
- 不使用复杂 WebGL
- 所有页面基本静态生成

## 9. 后续扩展方案

### 9.1 MDX 文章系统

未来可以添加：

```text
content/
  writing/
    ai-coding/
      intent-behind-the-prompt.mdx
```

再通过动态路由：

```text
app/writing/[slug]/page.tsx
```

### 9.2 项目详情页

未来可以添加：

```text
app/projects/[slug]/page.tsx
```

每个项目采用：

- Problem
- What I built
- Process
- What I learned
- Screenshots
- Links

### 9.3 命令增强

未来命令：

- `random`
- `books`
- `principles`
- `stack`
- `timeline`

### 9.4 真实联系表单

若需要表单，可以选择：

- Vercel Server Functions
- Resend
- Formspree
- Notion API

当前 MVP 不实现。

## 10. 安全与隐私

当前无用户输入持久化，无数据库，无服务端 API。命令输入只在客户端处理，不存储。

上线前注意：

- 不要暴露私人邮箱，可先使用 `hello@xiaohei.dev`
- 不要暴露真实内部公司信息
- 项目复盘避免涉及公司敏感业务

## 11. 本地命令

```bash
npm install
npm run dev
npm run build
npm run start
```

## 12. 故障排查

### 构建失败：Node 版本过低

确保 Node.js >= 20.9。

### 页面样式不生效

检查 `app/layout.tsx` 是否引入：

```tsx
import "./globals.css";
```

### 命令跳转不生效

检查 `TerminalHome.tsx` 是否为 Client Component：

```tsx
"use client";
```

### Vercel 部署失败

检查：

- package.json 是否存在
- build command 是否为 `next build`
- install command 是否为 `npm install`
- Node 版本是否满足要求
