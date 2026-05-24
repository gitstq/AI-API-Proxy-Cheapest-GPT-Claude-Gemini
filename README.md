<div align="center">

# 🦅 蓝鹰AI网关 | BlueEagle AI Gateway

**一个接口，万模通达 | One API, All Models.**

[🌐 官方网站](https://ahg.codes) · [🚀 免费注册](https://ahg.codes) · [💬 联系我们](https://ahg.codes)

[![0.09x Cost](https://img.shields.io/badge/Cost-0.09x-00C853?style=for-the-badge&logo=dollar-sign)](https://ahg.codes)
[![1:1 Recharge](https://img.shields.io/badge/Recharge-1%3A1_RMB%3DUSD-2962FF?style=for-the-badge&logo=exchange)](https://ahg.codes)
[![100% Official](https://img.shields.io/badge/Pool-100%25_Official-FF6D00?style=for-the-badge&logo=shield-check)](https://ahg.codes)
[![OpenAI Compatible](https://img.shields.io/badge/API-OpenAI_Compatible-4CAF50?style=for-the-badge&logo=openai)](https://ahg.codes)
[![Free Trial](https://img.shields.io/badge/Trial-Free_Registration-E91E63?style=for-the-badge&logo=gift)](https://ahg.codes)

---

> 💡 **全球顶尖大模型统一API网关** — 一站式接入 GPT / Claude / Gemini 等主流AI模型
>
> 🌐 **The Unified API Gateway for World-Class AI Models** — Access GPT, Claude, Gemini & more through a single endpoint

</div>

---

## 📖 项目简介 | About

蓝鹰AI网关（BlueEagle AI Gateway）是一个高性能AI大模型API中转服务，旨在为开发者提供**最低成本、最高质量**的AI模型接入方案。

**BlueEagle AI Gateway** is a high-performance AI model API relay service designed to provide developers with the **lowest cost and highest quality** access to AI models.

| 指标 | 数据 |
|------|------|
| 💰 消耗倍率 | **0.09x**（仅为官方定价的 **9%**） |
| 💳 充值比例 | **1:1**（1元人民币 = 1美元官方额度） |
| 🔄 计费方式 | 按量计费，**额度永久有效、不清零** |
| 🏠 号池来源 | **100%原生官方号池**，无掺假、无共享 |
| 🔌 接口兼容 | **完全兼容 OpenAI API 规范**，零代码迁移 |

---

## ✨ 核心优势 | Core Advantages

### 🇨🇳 中文

- **🔥 0.09x 极致性价比** — 同样的模型，仅需官方价格的9%
- **💳 1:1 充值比例** — 充1元人民币 = 1美元官方额度，无汇率损耗
- **🏠 100%原生官方号池** — 所有账号均为原生官方注册，无掺假、无共享、无二次中转
- **⚡ 毫秒级自动故障切换** — 多账号智能负载均衡，保障99.9%可用性
- **🔌 零代码迁移** — 完全兼容OpenAI接口规范，只需替换 `base_url`
- **🎁 免费测试** — 注册即送测试额度，体验后再决定
- **♾️ 永久额度** — 充值额度永久有效，用多少付多少，不清零

### 🇺🇸 English

- **🔥 0.09x Ultra-Low Cost** — Same models at only 9% of official pricing
- **💳 1:1 Recharge Rate** — 1 CNY = 1 USD official credit, zero exchange loss
- **🏠 100% Official Account Pool** — All accounts are natively registered, no mixing, no sharing, no relay
- **⚡ Millisecond Auto-Failover** — Smart multi-account load balancing, 99.9% uptime guaranteed
- **🔌 Zero-Code Migration** — Fully OpenAI API compatible, just swap the `base_url`
- **🎁 Free Trial** — Sign up and receive free test credits immediately
- **♾️ Permanent Credits** — Recharged credits never expire, pay-as-you-go

---

## 📋 支持模型 | Supported Models

| 模型系列 | 支持模型 | 状态 |
|---------|---------|------|
| **OpenAI GPT** | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-4, GPT-3.5-Turbo, o1, o1-mini, o3-mini | ✅ 已支持 |
| **Anthropic Claude** | Claude 4 Opus, Claude 4 Sonnet, Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3 Opus, Claude 3 Sonnet | ✅ 已支持 |
| **Google Gemini** | Gemini 2.5 Pro, Gemini 2.5 Flash, Gemini 2.0 Flash, Gemini 1.5 Pro, Gemini 1.5 Flash | ✅ 已支持 |
| **Antigravity** | Antigravity 全系列 | ✅ 已支持 |
| **DeepSeek** | DeepSeek-V3, DeepSeek-R1 | 🔜 即将支持 |
| **通义千问** | Qwen-Max, Qwen-Plus | 🔜 即将支持 |
| **Meta Llama** | Llama 3, Llama 3.1 | 🔜 即将支持 |

> 📌 持续更新中，更多模型即将上线！访问 [https://ahg.codes](https://ahg.codes) 查看最新模型列表。

---

## 🚀 快速开始 | Quick Start

### 前置条件 | Prerequisites

1. 前往 [https://ahg.codes](https://ahg.codes) 注册账号
2. 获取你的 API Key（注册即送免费测试额度）
3. 将请求地址替换为 `https://ahg.codes/v1`

### 1️⃣ curl 示例

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Hello, BlueEagle!"}
    ],
    "temperature": 0.7
  }'
```

### 2️⃣ Python 示例

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Hello, BlueEagle!"}
    ],
    temperature=0.7
)

print(response.choices[0].message.content)
```

### 3️⃣ Node.js 示例

```javascript
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: "YOUR_API_KEY",
  baseURL: "https://ahg.codes/v1",
});

const response = await client.chat.completions.create({
  model: "gpt-4o",
  messages: [
    { role: "system", content: "You are a helpful assistant." },
    { role: "user", content: "Hello, BlueEagle!" },
  ],
  temperature: 0.7,
});

console.log(response.choices[0].message.content);
```

> 💡 **提示**：只需将你现有代码中的 `base_url` 替换为 `https://ahg.codes/v1`，`api_key` 替换为蓝鹰的 API Key，即可无缝切换，无需修改其他代码！

---

## 💰 充值与计费 | Pricing & Billing

### 🇨🇳 中文

| 项目 | 说明 |
|------|------|
| 充值比例 | **1元人民币 = 1美元官方额度** |
| 消耗倍率 | **0.09x**（官方价格的9%） |
| 计费方式 | 按量计费，用多少扣多少 |
| 额度有效期 | **永久有效，不清零** |
| 最低充值 | 无最低限制 |

**计费示例**：
> 使用 GPT-4o 生成100万Token（假设官方价格$30/百万Token）：
> - 官方费用：$30 USD（≈ ¥216 CNY）
> - 蓝鹰费用：$30 × 0.09 = **$2.7 USD（≈ ¥2.7 CNY）**
> - 💰 **节省 91%**

### 🇺🇸 English

| Item | Description |
|------|-------------|
| Recharge Rate | **1 CNY = 1 USD official credit** |
| Cost Multiplier | **0.09x** (9% of official pricing) |
| Billing | Pay-as-you-go, deducted per usage |
| Credit Expiry | **Never expires** |
| Minimum Recharge | No minimum |

**Pricing Example**:
> Using GPT-4o to generate 1M tokens (assuming official price $30/1M tokens):
> - Official cost: $30 USD
> - BlueEagle cost: $30 × 0.09 = **$2.7 USD (≈ ¥2.7 CNY)**
> - 💰 **Save 91%**

---

## ⚔️ 竞品对比 | Comparison

| 特性 | 蓝鹰AI网关 | 其他中转站 | 官方直连 |
|------|-----------|-----------|---------|
| 💰 消耗倍率 | **0.09x** | 0.3x ~ 1.0x | 1.0x |
| 💳 充值比例 | **1:1** | 1:5 ~ 1:8 | 1:7+ |
| 🏠 号池质量 | **100%原生官方** | 混合/共享 | 官方 |
| ⚡ 故障切换 | **毫秒级自动** | 手动/慢速 | 无 |
| 🔄 负载均衡 | **智能多账号** | 单账号 | 单账号 |
| 🔌 API兼容 | **OpenAI规范** | 部分兼容 | 原生 |
| 💵 最低充值 | **无限制** | $5 ~ $20 | $5+ |
| ♾️ 额度有效期 | **永久** | 30天~1年 | 永久 |
| 🎁 免费测试 | **✅ 有** | ❌ 通常无 | ✅ 有 |

---

## 📁 项目文件结构 | Project Structure

```
BlueEagle-AI-Gateway/
├── README.md                 # 项目说明文档（中英双语）
├── LICENSE                   # MIT 开源协议
├── examples/
│   ├── python_example.py     # Python 调用示例
│   ├── node_example.js       # Node.js 调用示例
│   └── curl_example.sh       # curl 调用示例
└── docs/
    └── MIGRATION_GUIDE.md    # 迁移指南
```

---

## 📞 联系与支持 | Contact & Support

- 🌐 **官方网站**：[https://ahg.codes](https://ahg.codes)
- 📧 **邮箱**：通过官网联系
- 💬 **在线客服**：访问官网获取即时支持

---

## ⚠️ 免责声明 | Disclaimer

本项目仓库仅用于**蓝鹰AI网关**的服务宣传与使用说明。AI模型的相关权利归各模型所属公司所有。使用本服务时，请遵守当地法律法规及各AI模型的使用条款。

This repository is for **BlueEagle AI Gateway** service promotion and usage documentation only. All rights to AI models belong to their respective companies. Please comply with local laws and regulations and the terms of use of each AI model when using this service.

---

<div align="center">

**⭐ 如果这个项目对你有帮助，请给一个 Star！⭐**

**If this project helps you, please give it a Star! ⭐**

Made with ❤️ by [BlueEagle AI Gateway](https://ahg.codes)

</div>
