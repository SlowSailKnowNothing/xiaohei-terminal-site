# PRD：xiaohei.dev 个人终端网站

## 1. 项目背景

用户希望建设一个个人网站。网站初始样式参考 Claude Code / Codex 的终端式界面气质，但不做生硬的黑客终端，而是做成更加克制、高级、有审美的个人入口。网站交互类似命令行，访客可以输入命令，也可以点击系统引导项进入不同页面。

该网站不是传统简历站，而是一个「个人操作系统入口」：展示用户作为研发工程师、AI Coding 深度使用者、产品实验者、写作者的综合身份。

## 2. 产品定位

**产品一句话定义：**

> 一个以命令行为交互隐喻的个人实验室网站。它用终端界面承载工程师身份，用克制排版承载思想内容，用命令跳转承载探索感。

**核心气质：**

- terminal
- archive
- notebook
- quiet intelligence
- personal lab
- restrained premium

**中文气质描述：**

> 一个安静的个人实验室。

## 3. 目标用户

### 3.1 外部访客

- 对 AI Coding、产品实验、个人成长、技术写作感兴趣的人
- 未来可能产生合作、交流、招聘或内容关注的人
- 通过 B 站、小红书、公众号、GitHub 等渠道访问个人主页的人

### 3.2 用户本人

- 作为个人项目与文章归档中心
- 作为公开表达的入口
- 作为后续自媒体、作品集、项目复盘、AI 工具实验的载体

## 4. 核心目标

1. 在 10 秒内让访客理解：这是一个有技术、有审美、有思考的人。
2. 用命令行式交互建立记忆点，但不牺牲可用性。
3. 首页具备高级、克制、安静的第一印象。
4. 三个核心导航页面形成差异化气质：
   - About：稳定可信
   - Projects：实验室与技术能量
   - Writing：档案馆与阅读感
5. 可部署到 Vercel，便于持续迭代。

## 5. 信息架构

```text
/
├── about
├── projects
├── writing
├── lab -> projects
├── now -> about#now
└── contact -> mailto
```

## 6. 首页需求

### 6.1 首页内容

首页展示：

```text
xiaohei.dev

A personal console for AI coding, product experiments, and modern self-management.

welcome to xiaohei.dev
A quiet personal console.

Available commands:
about      who I am
projects   things I built
writing    essays and notes
lab        experiments in AI coding
now        what I am focusing on
contact    ways to reach me

> help
> _
```

### 6.2 命令输入能力

支持输入：

- `help`
- `about`
- `projects`
- `writing`
- `lab`
- `now`
- `contact`
- `clear`
- `home`

支持别名：

- `whoami` -> `/about`
- `work` -> `/projects`
- `experiments` -> `/projects`
- `posts` -> `/writing`
- `notes` -> `/writing`
- `email` -> `mailto`

### 6.3 可点击引导

首页下方提供 3 个建议入口：

- about
- projects
- writing

要求：访客无需理解命令行，也能完成浏览。

## 7. About 页面需求

### 7.1 页面气质

安静、可信、稳定。不要炫酷，不要强动画。

### 7.2 内容结构

页面命令反馈：

```text
> about
loading identity...
```

主卡片：

```text
Fan Xu
R&D Engineer / AI Coding Practitioner / Builder
```

信息区：

- Based in Shanghai
- Focused on AI coding, product experiments, and personal systems
- Builder: build tools that solve real problems
- Writer: write reflective notes about what I learn, ship, and think about

底部小卡：

- Background
- Primary Tools
- Interests
- Currently

## 8. Projects 页面需求

### 8.1 页面气质

三个页面里最具技术感和实验感，但仍然克制。它应该像「个人实验室」，而不是游戏启动界面。

### 8.2 内容结构

页面命令反馈：

```text
> projects
scanning local experiments...
found 3 projects.
```

项目卡片：

1. CyberCupid
   - An AI-powered matchmaking agent that learns your taste.
   - 标签：ai / matching / nlp / python

2. Bookmate Xiaohei
   - Your AI reading buddy that understands you.
   - 标签：ai / reading / assistant / react

3. xiaohei.dev
   - This terminal-style portfolio and digital workspace.
   - 标签：web / terminal / typescript / next

底部归档区：

- ideas
- prototypes
- tools
- notes

### 8.3 背景动效

使用「动态环境背景」而不是直接播放强视频：

- 低透明度网格
- 抽象曲线
- 终端日志
- 少量光点
- 不使用霓虹代码雨

## 9. Writing 页面需求

### 9.1 页面气质

偏阅读、档案馆、公开笔记。重点是可读性，不是动效。

### 9.2 内容结构

页面命令反馈：

```text
> writing
opening public notes...
```

模块：

- Featured Article
- Archive Tree
- Writing Archive Sidebar
- Tags

分类：

- AI Coding
- Product Notes
- Personal Systems
- Reading & Attention

## 10. 视觉原则

### 10.1 要做

- 深灰/近黑背景，不用纯黑
- off-white 文字
- 低饱和金色点缀
- 圆角细边框卡片
- 充足留白
- 终端字体与现代 UI 字体混用
- CSS 动态氛围层

### 10.2 不做

- 黑底绿字黑客风
- 赛博朋克霓虹风
- 大面积 Bento 彩色卡片
- 代码雨
- 过度 3D
- 炫技转场
- 大视频背景抢占内容

## 11. MVP 范围

第一版只实现：

- 首页终端交互
- 三个核心页面
- 响应式布局
- 纯 CSS 氛围动效
- Vercel 部署

暂不实现：

- 后台 CMS
- 登录系统
- 数据库
- 真实 AI 聊天
- Markdown 文章详情页
- 复杂 WebGL shader

## 12. 验收标准

1. `npm run build` 无 TypeScript 错误。
2. `/`、`/about`、`/projects`、`/writing` 可访问。
3. 首页输入 `about` 可跳转 `/about`。
4. 首页输入 `projects` 可跳转 `/projects`。
5. 首页输入错误命令时有反馈。
6. 移动端不横向溢出。
7. Vercel 默认配置可部署。
