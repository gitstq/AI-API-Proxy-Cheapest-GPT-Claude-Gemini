#!/bin/bash
# ============================================
# BlueEagle AI Gateway - curl 调用示例
# 蓝鹰AI网关 curl 示例代码
#
# 使用方法：
#   1. 将 YOUR_API_KEY 替换为你的蓝鹰API Key
#   2. chmod +x curl_example.sh
#   3. ./curl_example.sh
#
# 注册地址：https://ahg.codes
# ============================================

API_KEY="YOUR_API_KEY"
BASE_URL="https://ahg.codes/v1"

echo "🦅 BlueEagle AI Gateway - curl Examples"
echo "========================================"
echo ""

# ------------------------------------------
# 1. 基础对话 | Basic Chat Completion
# ------------------------------------------
echo "📌 1. Basic Chat Completion (GPT-4o)"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello, BlueEagle!"}
    ],
    "temperature": 0.7,
    "max_tokens": 256
  }' | python3 -m json.tool 2>/dev/null || echo "(请安装 jq 或 python3 以格式化输出)"

echo ""
echo "----------------------------------------"
echo ""

# ------------------------------------------
# 2. Claude 模型 | Claude Model
# ------------------------------------------
echo "📌 2. Claude 3.5 Sonnet"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-3-5-sonnet-20241022",
    "messages": [
      {"role": "user", "content": "Explain quantum computing in simple terms."}
    ],
    "max_tokens": 256
  }' | python3 -m json.tool 2>/dev/null || echo "(请安装 jq 或 python3 以格式化输出)"

echo ""
echo "----------------------------------------"
echo ""

# ------------------------------------------
# 3. Gemini 模型 | Gemini Model
# ------------------------------------------
echo "📌 3. Gemini 2.5 Pro"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-2.5-pro",
    "messages": [
      {"role": "user", "content": "What are the latest advances in AI?"}
    ],
    "max_tokens": 256
  }' | python3 -m json.tool 2>/dev/null || echo "(请安装 jq 或 python3 以格式化输出)"

echo ""
echo "----------------------------------------"
echo ""

# ------------------------------------------
# 4. 流式输出 | Streaming
# ------------------------------------------
echo "📌 4. Streaming (GPT-4o)"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Say hello in 5 languages."}
    ],
    "stream": true
  }'

echo ""
echo "========================================"
echo "✅ 示例执行完毕"
echo "📌 注册获取API Key: https://ahg.codes"
