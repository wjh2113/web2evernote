# Web2Evernote

网页内容一键保存到印象笔记的 Web 工具。

## 功能特点

- ✅ 无需安装浏览器插件
- ✅ 跨平台（PC/手机均可访问）
- ✅ 一键保存到印象笔记
- ✅ 支持自定义笔记标题和标签
- ✅ 支持选择笔记本
- ✅ 抓取历史记录

## 快速开始

### 1. 获取印象笔记 API Key

1. 访问 [Evernote Dev Token](https://dev.evernote.com/doc/articles/dev_tokens.php)
2. 登录你的印象笔记账号
3. 创建一个 Developer Token
4. 复制 Consumer Key 和 Consumer Secret

### 2. 配置环境变量

```bash
# 复制示例配置
cp .env.example .env

# 编辑 .env 文件，填入你的 API Key
EVERNOTE_CONSUMER_KEY=your_consumer_key
EVERNOTE_CONSUMER_SECRET=your_consumer_secret
EVERNOTE_SANDBOX=true  # 测试用 true，生产用 false
```

### 3. 安装依赖

```bash
npm install
```

### 4. 启动服务

```bash
npm start
```

访问 http://localhost:3000

## 使用说明

1. **登录印象笔记** - 点击右上角"登录印象笔记"授权
2. **输入网页 URL** - 粘贴要保存的网页链接
3. **抓取内容** - 点击"抓取内容"按钮
4. **预览编辑** - 修改标题、选择笔记本、添加标签
5. **保存** - 点击"保存到印象笔记"

## 技术栈

- **后端**: Node.js + Express
- **前端**: HTML + TailwindCSS + Vanilla JS
- **印象笔记 SDK**: evernote (官方)
- **网页抓取**: node-fetch + 自定义解析

## 项目结构

```
web2evernote/
├── server.js          # Express 服务器
├── config.js          # 配置管理
├── evernote.js        # 印象笔记 API 封装
├── scraper.js         # 网页抓取解析
├── public/
│   ├── index.html     # 前端页面
│   └── app.js         # 前端逻辑
├── .env.example       # 环境变量示例
└── package.json       # 项目配置
```

## API 文档

### POST /api/fetch

抓取指定 URL 内容

**请求**:
```json
{
  "url": "https://example.com/article"
}
```

**响应**:
```json
{
  "success": true,
  "data": {
    "title": "文章标题",
    "content": "<div>文章内容</div>",
    "description": "文章描述",
    "url": "https://..."
  }
}
```

### POST /api/save

保存到印象笔记

**请求**:
```json
{
  "title": "笔记标题",
  "content": "<en-note>...</en-note>",
  "notebookGuid": "xxx",
  "tags": ["tag1", "tag2"]
}
```

### GET /api/notebooks

获取用户笔记本列表

## 注意事项

1. **沙盒环境**: 默认使用印象笔记沙盒环境测试，生产环境需设置 `EVERNOTE_SANDBOX=false`
2. **API 限制**: 印象笔记 API 有调用频率限制，请勿频繁调用
3. **内容版权**: 请遵守网页内容的版权规定，仅用于个人学习

## 开发

```bash
# 开发模式（自动重启）
npm run dev
```

## License

MIT
