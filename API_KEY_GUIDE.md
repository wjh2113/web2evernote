# 印象笔记 API Key 申请指南

## 📋 申请步骤

### 方式 1：使用 Developer Token（推荐，简单快速）

适合个人使用，无需创建应用，直接获取 Token。

#### 步骤：

1. **访问开发者令牌页面**
   - 国际版 Evernote: https://dev.evernote.com/doc/articles/dev_tokens.php
   - 中国版印象笔记：https://help.yinxiang.com/hc/kb/article/1003679/

2. **登录账号**
   - 使用你的印象笔记账号登录

3. **获取 Developer Token**
   - 点击 "Get a Developer Token" 按钮
   - 复制生成的 Token（格式类似：`S=s1:U=95cd7:E=17f...`）

4. **配置到项目**
   - 打开 `E:\openclaw\workspace\projects\web2evernote\.env`
   - 填入 Token：
   ```env
   EVERNOTE_CONSUMER_KEY=你的 Developer Token
   EVERNOTE_CONSUMER_SECRET=留空即可
   EVERNOTE_SANDBOX=false
   ```

---

### 方式 2：创建应用获取 API Key（正式方式）

适合需要分发给他人使用的场景。

#### 步骤：

1. **访问应用管理页面**
   - https://dev.evernote.com/dev/

2. **登录账号**
   - 使用印象笔记账号登录

3. **创建新应用**
   - 点击 "Manage API Keys" 或 "Create an API Key"
   - 填写应用信息：
     - **Application Name**: Web2Evernote
     - **Description**: Save web pages to Evernote
     - **Application Type**: Web application
     - **Callback URL**: http://localhost:3000/auth/callback

4. **获取凭证**
   - 创建成功后会显示：
     - Consumer Key (API Key)
     - Consumer Secret (API Secret)

5. **配置到项目**
   - 打开 `.env` 文件：
   ```env
   EVERNOTE_CONSUMER_KEY=你的_consumer_key
   EVERNOTE_CONSUMER_SECRET=你的_consumer_secret
   EVERNOTE_SANDBOX=true  # 先用沙盒测试
   ```

---

## 🔍 沙盒环境 vs 生产环境

| 环境 | 说明 | 适用场景 |
|------|------|----------|
| **沙盒 (Sandbox)** | 独立的测试环境，不影响真实笔记 | 开发测试 |
| **生产 (Production)** | 真实的印象笔记账号 | 正式使用 |

**建议先用沙盒测试**，确认功能正常后再切换到生产环境。

---

## ⚠️ 注意事项

1. **API 限制**
   - 免费账号：每小时约 100-200 次 API 调用
   - 付费账号：更高的调用限制

2. **Token 安全**
   - 不要将 Token 提交到 GitHub 等公开仓库
   - `.env` 文件已添加到 `.gitignore`

3. **中国版 vs 国际版**
   - 中国版（印象笔记）：yinxian.com
   - 国际版（Evernote）：evernote.com
   - 两者的 API 不通用，需分别申请

---

## 📞 遇到问题？

如果申请过程中遇到问题：

1. 检查网络连接（可能需要科学上网访问国际版）
2. 确认账号类型（中国版/国际版）
3. 查看官方文档：https://dev.evernote.com/

---

## ✅ 申请完成后

获取到 API Key 后，告诉我，我会帮你：

1. 配置到 `.env` 文件
2. 启动服务测试
3. 验证完整流程

---

**需要我帮你打开申请页面吗？** 🐕
