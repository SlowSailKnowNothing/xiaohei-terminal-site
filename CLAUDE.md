# CLAUDE.md：AI Coding 工作指南

你正在为 `xiaohei.dev` 这个个人终端网站写代码。

## 1. 项目目标

构建一个可部署到 Vercel 的 Next.js 个人网站。网站风格是「高级、克制、终端式、个人实验室」。不要把它做成普通作品集模板，也不要做成廉价黑客终端。

一句话：

> 用终端交互承载工程师身份，用克制排版承载思想内容，用动态环境承载科技感。

## 2. 技术约束

- 使用 Next.js App Router
- 使用 TypeScript
- 不引入不必要的 UI 库
- 当前版本使用纯 CSS 完成视觉与动效
- 不使用后端、不使用数据库、不使用登录
- 可直接部署到 Vercel
- 保持构建简单稳定

## 3. 文件结构

```text
app/
  layout.tsx
  globals.css
  page.tsx
  about/page.tsx
  projects/page.tsx
  writing/page.tsx
components/
  BrowserFrame.tsx
  PageShell.tsx
  PromptLine.tsx
  TerminalHome.tsx
data/
  site.ts
docs/
  PRD.md
  TECHNICAL.md
  DEPLOYMENT_VERCEL.md
DESIGN.md
CLAUDE.md
README.md
```

## 4. 编码原则

### 4.1 不要过度抽象

这是 MVP，不要加入复杂状态管理、CMS、数据库、动画库。

### 4.2 保持可读性

组件命名应清晰。不要为了炫技写难懂代码。

### 4.3 保持风格一致

所有新页面必须使用 `PageShell`。

### 4.4 保持交互可用

命令行交互是氛围，不是障碍。任何命令跳转都应有可点击替代入口。

### 4.5 保持内容优先

不要让动效抢走用户对文字、项目、文章的注意力。

## 5. 视觉禁止项

不要生成以下内容：

- 霓虹绿黑客风
- 代码雨
- 赛博朋克城市背景
- 粒子爆炸
- 复杂 3D 旋转
- 大视频背景
- 花哨 Bento 彩色卡片
- AI 助手头像或拟人插画

## 6. 新功能实现准则

新增功能时按以下顺序判断：

1. 它是否增强「个人表达」？
2. 它是否增强「项目展示」？
3. 它是否增强「文章阅读」？
4. 它是否只是炫技？

如果只是炫技，默认不要做。

## 7. 首页命令行为

保持以下命令：

- about -> /about
- projects -> /projects
- writing -> /writing
- lab -> /projects
- now -> /about#now
- contact -> mailto:hello@xiaohei.dev
- clear -> 清空历史
- home -> /

保持以下 alias：

- whoami -> about
- work -> projects
- experiments -> projects
- posts -> writing
- notes -> writing
- email -> contact

## 8. 可接受的改动

可以做：

- 优化响应式布局
- 增加项目详情页面
- 增加 MDX 文章系统
- 增加命令补全
- 增加 `random` 命令
- 增加 SEO metadata
- 增加 OG image

## 9. 提交前检查

每次修改后至少检查：

```bash
npm run build
```

并人工访问：

- `/`
- `/about`
- `/projects`
- `/writing`

确认移动端不横向溢出。
