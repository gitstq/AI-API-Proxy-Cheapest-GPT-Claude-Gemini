/**
 * BlueEagle AI Gateway - Node.js 调用示例
 * 蓝鹰AI网关 Node.js 示例代码
 *
 * 使用前请确保已安装依赖：
 *     npm install openai
 *
 * 注册地址：https://ahg.codes
 */

import OpenAI from "openai";

// ============================================
// 配置 | Configuration
// ============================================
const API_KEY = "YOUR_API_KEY"; // 替换为你的蓝鹰API Key
const BASE_URL = "https://ahg.codes/v1";

// ============================================
// 初始化客户端 | Initialize Client
// ============================================
const client = new OpenAI({
  apiKey: API_KEY,
  baseURL: BASE_URL,
});

// ============================================
// 基础对话补全 | Basic Chat Completion
// ============================================
async function chatCompletionExample() {
  const response = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: "You are a helpful assistant." },
      { role: "user", content: "Hello, BlueEagle!" },
    ],
    temperature: 0.7,
    max_tokens: 1024,
  });

  console.log("Response:", response.choices[0].message.content);
  console.log("Usage:", response.usage);
  return response;
}

// ============================================
// 流式输出 | Streaming Completion
// ============================================
async function streamCompletionExample() {
  const stream = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "user", content: "请用中文写一首关于AI的诗。" },
    ],
    stream: true,
  });

  console.log("Stream response:");
  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content || "";
    process.stdout.write(content);
  }
  console.log();
}

// ============================================
// Claude 模型 | Claude Model
// ============================================
async function claudeExample() {
  const response = await client.chat.completions.create({
    model: "claude-3-5-sonnet-20241022",
    messages: [
      { role: "user", content: "Explain quantum computing in simple terms." },
    ],
    max_tokens: 2048,
  });

  console.log("Claude Response:", response.choices[0].message.content);
  return response;
}

// ============================================
// Gemini 模型 | Gemini Model
// ============================================
async function geminiExample() {
  const response = await client.chat.completions.create({
    model: "gemini-2.5-pro",
    messages: [
      { role: "user", content: "What are the latest advances in AI?" },
    ],
    max_tokens: 2048,
  });

  console.log("Gemini Response:", response.choices[0].message.content);
  return response;
}

// ============================================
// 多轮对话 | Multi-turn Conversation
// ============================================
async function multiTurnExample() {
  const messages = [
    { role: "system", content: "你是一个专业的编程助手。" },
    { role: "user", content: "什么是REST API？" },
  ];

  // 第一轮
  const response1 = await client.chat.completions.create({
    model: "gpt-4o",
    messages,
  });
  console.log("Round 1:", response1.choices[0].message.content);

  // 第二轮（携带上下文）
  messages.push({ role: "assistant", content: response1.choices[0].message.content });
  messages.push({ role: "user", content: "能给我一个JavaScript的例子吗？" });

  const response2 = await client.chat.completions.create({
    model: "gpt-4o",
    messages,
  });
  console.log("Round 2:", response2.choices[0].message.content);
}

// ============================================
// 主函数 | Main
// ============================================
async function main() {
  console.log("=".repeat(50));
  console.log("🦅 BlueEagle AI Gateway - Node.js Examples");
  console.log("=".repeat(50));

  // 运行示例（取消注释以运行）
  // await chatCompletionExample();
  // await streamCompletionExample();
  // await claudeExample();
  // await geminiExample();
  // await multiTurnExample();

  console.log("\n✅ 请取消注释上方函数调用来运行示例");
  console.log("📌 注册获取API Key: https://ahg.codes");
}

main().catch(console.error);
