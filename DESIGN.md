# DESIGN.md：xiaohei.dev 视觉与交互设计规范

## 1. 设计核心

本项目不是普通个人作品集，也不是纯终端模拟器，而是一个「终端式个人实验室」。

设计总原则：

> 交互有科技感，内容有书卷气，动效有呼吸感。

## 2. 视觉关键词

- Quiet terminal
- Personal lab
- Dark editorial
- Archive system
- Calm intelligence
- Restrained premium

## 3. 色彩系统

### 主背景

```css
--bg: #0d0f0f;
```

深炭灰，不使用纯黑。纯黑会显得廉价，也容易有「黑客模板」感。

### 主文字

```css
--text: #ece8de;
```

暖白色，避免冰冷纯白。

### 弱文字

```css
--muted: rgba(236, 230, 216, 0.62);
--faint: rgba(236, 230, 216, 0.36);
```

用于描述、元信息、日期、辅助文本。

### 线框

```css
--line: rgba(236, 230, 216, 0.17);
--line-strong: rgba(236, 230, 216, 0.28);
```

边框必须低对比度。

### 点缀色

```css
--accent: #d7b678;
--green: #72d174;
--pink: #c95c8f;
```

金色用于高级感，绿色只用于状态，粉色只在 CyberCupid 等特定项目预览中使用。

## 4. 字体系统

### 主要字体

```css
--mono: "SFMono-Regular", "Cascadia Code", "JetBrains Mono", "Fira Code", Consolas, monospace;
```

网站整体以等宽字体构建终端气质。

### 可选辅助字体

```css
--sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

浏览器框、地址栏等 UI 元素可使用 sans-serif。

## 5. 页面风格

### 首页

首页是「命令入口」。主要内容是终端面板，不做复杂信息堆叠。

重点：

- 大终端卡片
- 命令列表
- 输入提示
- 三个建议入口
- 简洁 footer

### About

About 是身份页。它应该安静、稳定、可信。

动效：

- 背景轻微呼吸
- 微弱噪声
- 不使用强光效

### Projects

Projects 是最有能量的页面。

动效：

- 抽象曲线
- 低透明网格
- 终端日志
- 卡片 hover 轻微上浮

注意：酷，但不能吵。

### Writing

Writing 是公开笔记档案馆。

动效：

- 纸张颗粒感
- 低对比卡片
- 目录树
- 文章标题优先可读

## 6. 动效规范

### 推荐动效

- opacity 变化
- translateY 2px 内的 hover
- 背景 radial-gradient 缓慢 breathing
- cursor blink
- 线条轻微流动

### 禁止动效

- 粒子爆炸
- 霓虹闪烁
- 大面积旋转 3D
- 自动播放强视频背景
- 影响阅读的漂浮文字

## 7. 组件规范

### BrowserFrame

模拟浏览器容器，增强 demo 展示感。真实上线时可以保留，也可以改成常规网页外壳。

### PageShell

所有子页面统一外壳：

- ambient layer
- brand
- command status
- children

### TerminalHome

首页唯一客户端组件。负责命令输入、命令历史、跳转逻辑。

### Cards

所有卡片遵循：

- 10px border-radius
- 1px low-contrast border
- translucent surface
- subtle backdrop blur
- no heavy shadow

## 8. 响应式规范

断点：900px。

移动端：

- 三栏变单栏
- Browser frame padding 降低
- terminal font 降低
- projects 卡片纵向排列
- writing sidebar 下移

## 9. 可访问性

- 文本必须保持可读对比度
- 命令输入框必须有 aria-label
- 页面跳转卡片使用真实链接
- 不依赖颜色表达唯一含义
- 动效不应过强

## 10. 后续可扩展方向

- 增加浅色版本，但默认保持暗色
- 支持 MDX 文章页
- 增加 command palette
- 增加 `random` 命令
- 增加项目详情页
- 增加 OG 图
