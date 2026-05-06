# DEPLOYMENT_VERCEL.md：Vercel 部署指南

## 1. 前置条件

- GitHub 账号
- Vercel 账号
- Node.js >= 20.9
- 本地安装 npm

## 2. 本地确认

在项目根目录运行：

```bash
npm install
npm run build
```

构建通过后再部署。

## 3. GitHub 部署方式

1. 新建 GitHub 仓库，例如：`xiaohei-terminal-site`
2. 将本项目 push 到仓库
3. 登录 Vercel
4. Import Project
5. 选择该 GitHub 仓库
6. Framework Preset 选择 Next.js
7. Build Command 使用默认：`next build`
8. Output Directory 留空或使用默认
9. 点击 Deploy

## 4. CLI 部署方式

安装 Vercel CLI：

```bash
npm i -g vercel
```

项目根目录执行：

```bash
vercel
```

生产部署：

```bash
vercel --prod
```

## 5. 环境变量

当前 MVP 不需要环境变量。

未来如果添加表单、AI API、CMS，可在 Vercel Project Settings 中添加：

```text
RESEND_API_KEY=
NOTION_API_KEY=
OPENAI_API_KEY=
```

不要把密钥写入仓库。

## 6. 自定义域名

在 Vercel Project Settings → Domains 中添加：

```text
xiaohei.dev
www.xiaohei.dev
```

根据 Vercel 提示配置 DNS。

## 7. 部署后检查

访问：

- `/`
- `/about`
- `/projects`
- `/writing`

检查：

- 首页命令输入可用
- 文字清晰
- 移动端不溢出
- 卡片 hover 正常
- 页面加载速度可接受

## 8. 推荐迭代节奏

### 第 1 周

- 部署 MVP
- 调整个人文案
- 替换邮箱与项目内容

### 第 2 周

- 增加项目详情页
- 增加文章详情页

### 第 3 周

- 增加 OG 图
- 增加 sitemap
- 连接真实域名

### 第 4 周

- 将第一篇 B 站视频复盘文章放入 Writing
- 将 CyberCupid 复盘放入 Projects
