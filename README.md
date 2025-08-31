# PersonaTest - MBTI性格测试网站

一个基于Next.js构建的专业MBTI性格测试平台，提供科学准确的十六型人格测试服务。

## ✨ 特性

- 🧠 **科学严谨** - 基于开源MBTI题库，算法透明可靠
- ⚡ **快速便捷** - 5分钟快速测试，15分钟完整测试
- 🎨 **精美界面** - 现代化设计，支持动画效果
- 📱 **移动优先** - 完全响应式设计，移动端优化
- 🔒 **隐私保护** - 本地数据存储，不收集个人信息
- 📊 **详细结果** - 16种性格类型详细解读
- 🔗 **一键分享** - 支持原生分享和结果卡片导出

## 🏗️ 技术栈

- **前端框架**: Next.js 14 (App Router)
- **样式系统**: TailwindCSS + 自定义CSS
- **开发语言**: TypeScript
- **UI组件**: 自建组件库
- **动画库**: CSS动画 + TailwindCSS动画
- **部署平台**: Vercel (推荐)

## 📁 项目结构

```
personality-test/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx           # 首页
│   │   ├── layout.tsx         # 全局布局
│   │   ├── test/              # 测试页面
│   │   │   ├── quick/         # 快速测试(20题)
│   │   │   └── full/          # 完整测试(93题)
│   │   └── result/            # 结果页面
│   │       └── [type]/        # 动态路由
│   ├── components/            # 组件库
│   │   ├── ui/               # 基础UI组件
│   │   │   ├── button.tsx    # 按钮组件
│   │   │   ├── card.tsx      # 卡片组件
│   │   │   └── progress.tsx  # 进度条组件
│   │   └── test/             # 测试相关组件
│   │       ├── QuestionCard.tsx    # 问题卡片
│   │       └── AnswerOptions.tsx   # 答案选项
│   ├── lib/                  # 工具函数
│   │   ├── mbti-calculator.ts     # MBTI计算算法
│   │   └── utils.ts               # 通用工具函数
│   ├── data/                 # 静态数据
│   │   └── questions/        # 题库文件
│   │       ├── quick-test.json    # 快速测试题库
│   │       └── full-test.json     # 完整测试题库
│   └── styles/               # 样式文件
│       └── globals.css       # 全局样式
├── public/                   # 静态资源
├── docs/                     # 文档
└── 配置文件...
```

## 🚀 快速开始

### 环境要求

- Node.js 18.0 或更高版本
- npm 或 yarn 包管理器

### 安装依赖

```bash
npm install
# 或
yarn install
```

### 开发环境运行

```bash
npm run dev
# 或
yarn dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看网站。

### 构建生产版本

```bash
npm run build
npm run start
# 或
yarn build
yarn start
```

## 📊 MBTI算法说明

### 计算逻辑

1. **维度评分**: 基于用户答案对E/I、S/N、T/F、J/P四个维度进行评分
2. **类型确定**: 每个维度选择得分较高的倾向性
3. **置信度计算**: 基于各维度差距计算结果可信度
4. **结果验证**: 确保答案质量和维度平衡性

### 性格类型分类

- **分析家 (NT)**: INTJ, INTP, ENTJ, ENTP
- **外交家 (NF)**: INFJ, INFP, ENFJ, ENFP  
- **守护者 (SJ)**: ISTJ, ISFJ, ESTJ, ESFJ
- **探险家 (SP)**: ISTP, ISFP, ESTP, ESFP

## 🎨 设计系统

### 颜色方案

```css
/* 主色调 */
--primary-500: #3b82f6;      /* 蓝色 */

/* 性格类型主题色 */
--analyst-color: #6366f1;    /* 分析家 - 紫色 */
--diplomat-color: #10b981;   /* 外交家 - 绿色 */
--sentinel-color: #f59e0b;   /* 守护者 - 橙色 */
--explorer-color: #ef4444;   /* 探险家 - 红色 */
```

### 响应式断点

```css
'xs': '375px',   /* 手机竖屏 */
'sm': '640px',   /* 手机横屏 */
'md': '768px',   /* 平板竖屏 */
'lg': '1024px',  /* 平板横屏/小笔记本 */
'xl': '1280px',  /* 笔记本 */
'2xl': '1536px', /* 大屏桌面 */
```

## 📱 移动端优化

- 触摸友好的按钮大小（最小44px）
- 适配iPhone安全区域
- 横竖屏适配
- 滑动手势支持
- 移动端专用导航

## 🔧 配置说明

### 环境变量

创建 `.env.local` 文件：

```bash
# Google Analytics (可选)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# 网站配置
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_APP_NAME=PersonaTest
```

### 部署配置

#### Vercel部署
1. 连接GitHub仓库到Vercel
2. 配置环境变量
3. 自动部署

#### 自定义部署
```bash
npm run build
npm run start
```

## 📈 性能优化

- Next.js自动代码分割
- 图片懒加载优化
- 静态资源缓存
- 组件懒加载
- 服务端渲染(SSR)

## 🧪 测试

```bash
# 类型检查
npm run type-check

# 代码检查
npm run lint

# 单元测试 (如果配置)
npm run test
```

## 🤝 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 开源协议

基于 MIT 协议开源。详见 [LICENSE](LICENSE) 文件。

## 🙏 致谢

- MBTI题库来源于开源心理学项目
- UI设计参考了现代Web设计趋势
- 感谢开源社区的贡献

## 📞 联系方式

- 项目主页: [https://github.com/yourname/personality-test](https://github.com/yourname/personality-test)
- 问题反馈: [Issues](https://github.com/yourname/personality-test/issues)
- 邮箱: your.email@example.com

## ⚠️ 免责声明

本测试仅供娱乐和自我认知参考，不构成专业心理咨询建议。如需专业心理健康服务，请咨询合格的心理健康专家。测试结果不应作为重大人生决策的唯一依据。

---

**PersonaTest** - 发现你的性格类型 ✨