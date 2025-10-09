# Mini-OG-Poke

一个智能邮件到 iMessage 卡片的转换工具，能够自动分析邮件内容并生成可视化的 OG 卡片。

## 项目概述

当用户收到邮件后，系统会：
1. 解析邮件内容（基于 Gmail API 格式）
2. 使用 OpenAI 提取关键信息
3. 生成美观的 OG 卡片
4. 通过 iMessage 发送给用户

用户可以直接在 iMessage 中查看邮件的重要信息，无需打开邮件应用。

## 核心功能

### 📧 邮件解析
- 支持 Gmail API 邮件格式（multipart/mixed）
- 提取纯文本和 HTML 内容
- 处理邮件附件信息
- 解析发件人、收件人、主题等元数据

### 🤖 AI 信息提取
使用 OpenAI GPT 分析邮件内容，提取：
- **重要性等级** - 紧急/重要/普通
- **内容摘要** - 核心信息概括
- **行动项** - 需要用户执行的任务
- **发件人重要性** - 基于发件人身份判断优先级
- **邮件类型** - 工作/个人/营销/通知等

### 🎨 OG 卡片生成
- 响应式设计，适配不同设备
- 根据邮件类型使用不同视觉样式
- 显示关键信息：发件人、主题、摘要、重要性
- 支持自定义模板和主题

### 📱 iMessage 集成
- 自动发送生成的卡片到 iMessage
- 支持实时推送
- 保持卡片格式和交互性

## 技术栈

- **前端**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **后端**: Next.js API Routes
- **AI**: OpenAI GPT API
- **图像生成**: @vercel/og 或 Canvas API
- **消息推送**: iMessage API 或 Mac Messages 集成

## 项目结构

```
mini-og-poke/
├── app/
│   ├── api/
│   │   ├── process-email/     # 邮件处理 API
│   │   ├── extract-info/      # OpenAI 信息提取
│   │   ├── generate-og/       # OG 卡片生成
│   │   └── send-imessage/     # iMessage 发送
│   ├── components/
│   │   ├── EmailCard.tsx      # 邮件卡片组件
│   │   ├── PreviewMode.tsx    # 预览界面
│   │   └── ConfigPanel.tsx    # 配置面板
│   └── lib/
│       ├── openai.ts          # OpenAI 配置和工具
│       ├── email-parser.ts    # 邮件解析工具
│       ├── og-generator.ts    # OG 卡片生成
│       └── imessage.ts        # iMessage 集成
├── public/
│   └── template.json          # 示例邮件数据
└── types/
    └── email.ts               # TypeScript 类型定义
```

## 数据流程

```mermaid
graph TD
    A[Gmail API 邮件] --> B[邮件解析器]
    B --> C[提取文本内容]
    C --> D[OpenAI 分析]
    D --> E[结构化信息]
    E --> F[OG 卡片生成]
    F --> G[iMessage 发送]
    G --> H[用户接收卡片]
```

## 示例邮件数据

项目中的 `public/template.json` 包含了一个完整的 Gmail API 邮件示例：

- **发件人**: Marvin von Hagen (hagen@mit.edu)
- **主题**: [HackMIT-easy] Bill of Sale
- **内容**: 包含附件的工作邮件
- **附件**: 2个 PDF 文件

## 开发计划

### Phase 1: 核心功能
- [ ] 邮件解析 API
- [ ] OpenAI 信息提取
- [ ] 基础 OG 卡片生成
- [ ] 测试界面

### Phase 2: 集成和优化
- [ ] iMessage 集成
- [ ] 邮件webhook 设置
- [ ] 错误处理和日志
- [ ] 性能优化

### Phase 3: 增强功能
- [ ] 自定义模板
- [ ] 用户配置界面
- [ ] 批量处理
- [ ] 分析和统计

## 环境变量

```env
OPENAI_API_KEY=your_openai_api_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 快速开始

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建项目
npm run build

# 启动生产服务
npm start
```

## API 端点

- `POST /api/process-email` - 处理邮件数据
- `POST /api/extract-info` - OpenAI 信息提取
- `GET /api/generate-og` - 生成 OG 卡片
- `POST /api/send-imessage` - 发送到 iMessage

## 贡献

欢迎提交 Issue 和 Pull Request 来完善这个项目！
