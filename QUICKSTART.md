# Web2Evernote 快速启动指南

## 🚀 已完成的工作

### Phase 1 - 基础框架 ✅

1. **项目结构创建**
   - ✅ package.json - 项目配置
   - ✅ server.js - Express 服务器
   - ✅ config.js - 配置管理
   - ✅ evernote.js - 印象笔记 API 封装
   - ✅ scraper.js - 网页抓取解析
   - ✅ public/index.html - 前端页面
   - ✅ public/app.js - 前端逻辑
   - ✅ README.md - 项目文档

2. **依赖安装** ✅
   - express - Web 框架
   - node-fetch - HTTP 请求
   - evernote - 官方 SDK
   - dotenv - 环境变量
   - express-session - Session 管理

3. **功能实现**
   - ✅ 印象笔记 OAuth 登录
   - ✅ 网页内容抓取
   - ✅ 内容预览和编辑
   - ✅ 保存到印象笔记
   - ✅ 笔记本选择
   - ✅ 标签管理
   - ✅ 抓取历史

---

## ⚠️ 需要配置的内容

### 1. 获取印象笔记 API Key

**重要！** 需要你先获取印象笔记的 API 凭证：

1. 访问：https://dev.evernote.com/doc/articles/dev_tokens.php
2. 登录你的印象笔记账号
3. 点击 "Get a Developer Token" 或创建新应用
4. 获取以下信息：
   - **Consumer Key** (API Key)
   - **Consumer Secret** (API Secret)

### 2. 配置 .env 文件

编辑 `E:\openclaw\workspace\projects\web2evernote\.env` 文件：

```env
EVERNOTE_CONSUMER_KEY=你的_consumer_key
EVERNOTE_CONSUMER_SECRET=你的_consumer_secret
EVERNOTE_SANDBOX=true  # 先用沙盒测试
```

### 3. 启动服务

```bash
cd E:\openclaw\workspace\projects\web2evernote
npm start
```

然后访问：http://localhost:3000

---

## 📋 Phase 2 待开发功能

- [ ] 批量抓取（一次输入多个 URL）
- [ ] 抓取历史同步到云端
- [ ] 支持更多自定义选项（如只保存正文/保留完整 HTML）
- [ ] 部署到线上（Vercel/Railway）

---

## 🎯 下一步

**请提供印象笔记 API Key**，我可以帮你：

1. 配置好 .env 文件
2. 启动服务测试
3. 验证完整流程

或者你可以：
- 自己配置 API Key 后测试
- 继续开发 Phase 2 功能

---

**当前状态**: Phase 1 开发完成，等待 API Key 配置后即可测试！🎉
