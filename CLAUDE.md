# CLAUDE.md：AI Coding 工作指南

你正在为 `xiaohei.dev` 这个个人终端网站写代码。

---

## 0. 仓库的双重身份（重要）

这个仓库同时承担两个角色：

**角色 A：网站代码仓库**
用于构建和部署 `xiaohei.dev` 个人终端网站（见下方各节）。

**角色 B：个人对话档案库**
用于沉淀我和 Claude 之间的真实对话内容，作为日后写小说、人生自传、文艺创作的一手素材。

### 对话档案的工作流程

1. 我与 Claude 就某个主题正常聊天（人生、创作、技术、哲学等任何话题）。
2. 聊完后，Claude 主动将本次对话的精华内容整理成文档，写入 `journal/` 目录。
3. 每篇文档独立成文，有明确的日期、主题标签和内容摘要。
4. Claude 完成写入后，commit 并 push 到当前分支。

### journal/ 目录结构

```text
journal/
  README.md           ← 档案总览与使用说明
  YYYY-MM-DD-主题.md  ← 每次对话生成一个文件
```

### 每篇对话档案的格式

```markdown
# 标题（简短有力，能概括本次对话核心）

**日期：** YYYY-MM-DD  
**主题标签：** #人生 #理想 #创作 （自由选择）  
**一句话摘要：** 本次对话最核心的一个洞见。

---

## 核心观点

（3-5 个要点，精炼，不啰嗦）

## 原始质感片段

（保留对话中最有文学质感、最真实的原话片段，可供直接引用）

## 延伸思考

（对这个话题，还可以往哪里想？留给未来的自己）
```

---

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
