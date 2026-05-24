# 🔄 迁移指南 | Migration Guide

## 从 OpenAI 官方 API 迁移到蓝鹰AI网关

迁移到蓝鹰AI网关非常简单，只需 **3步** 即可完成！

---

## 🇨🇳 中文版

### 第一步：注册并获取 API Key

前往 [https://ahg.codes](https://ahg.codes) 注册账号，获取你的专属 API Key。
注册即送免费测试额度！

### 第二步：修改代码配置

只需修改 **两个参数**：

#### Python

```python
# 修改前
client = OpenAI(api_key="sk-xxx")

# 修改后
client = OpenAI(
    api_key="你的蓝鹰API Key",      # 替换 API Key
    base_url="https://ahg.codes/v1"  # 添加 base_url
)
```

#### Node.js

```javascript
// 修改前
const client = new OpenAI({ apiKey: "sk-xxx" });

// 修改后
const client = new OpenAI({
  apiKey: "你的蓝鹰API Key",        // 替换 API Key
  baseURL: "https://ahg.codes/v1",  // 添加 baseURL
});
```

#### curl

```bash
# 修改前
curl https://api.openai.com/v1/chat/completions \
  -H "Authorization: Bearer sk-xxx" \
  ...

# 修改后
curl https://ahg.codes/v1/chat/completions \
  -H "Authorization: Bearer 你的蓝鹰API Key" \
  ...
```

### 第三步：测试验证

运行你的代码，确认一切正常工作。

---

## 🇺🇸 English Version

### Step 1: Sign Up & Get API Key

Go to [https://ahg.codes](https://ahg.codes) to register and get your API Key.
Free trial credits included!

### Step 2: Update Code Configuration

Only **two parameters** need to change:

#### Python

```python
# Before
client = OpenAI(api_key="sk-xxx")

# After
client = OpenAI(
    api_key="your_blueeagle_api_key",    # Replace API Key
    base_url="https://ahg.codes/v1"      # Add base_url
)
```

#### Node.js

```javascript
// Before
const client = new OpenAI({ apiKey: "sk-xxx" });

// After
const client = new OpenAI({
  apiKey: "your_blueeagle_api_key",      // Replace API Key
  baseURL: "https://ahg.codes/v1",       // Add baseURL
});
```

#### curl

```bash
# Before
curl https://api.openai.com/v1/chat/completions \
  -H "Authorization: Bearer sk-xxx" \
  ...

# After
curl https://ahg.codes/v1/chat/completions \
  -H "Authorization: Bearer your_blueeagle_api_key" \
  ...
```

### Step 3: Test & Verify

Run your code and confirm everything works as expected.

---

## ❓ 常见问题 | FAQ

**Q: 模型名称需要修改吗？**
A: 不需要！所有模型名称与官方完全一致，无需任何修改。

**Q: 响应格式一样吗？**
A: 完全一致，返回格式100%兼容OpenAI API规范。

**Q: 支持流式输出吗？**
A: 支持，与官方流式输出方式完全相同。

**Q: 原有代码需要做其他修改吗？**
A: 不需要，只需替换 `api_key` 和 `base_url` 即可。

---

> 📌 更多问题请访问 [https://ahg.codes](https://ahg.codes) 获取支持。
