"""
BlueEagle AI Gateway - Python 调用示例
蓝鹰AI网关 Python 示例代码

使用前请确保已安装 openai 库：
    pip install openai

注册地址：https://ahg.codes
"""

from openai import OpenAI

# ============================================
# 配置 | Configuration
# ============================================
API_KEY = "YOUR_API_KEY"  # 替换为你的蓝鹰API Key
BASE_URL = "https://ahg.codes/v1"

# ============================================
# 初始化客户端 | Initialize Client
# ============================================
client = OpenAI(
    api_key=API_KEY,
    base_url=BASE_URL,
)


def chat_completion_example():
    """基础对话补全示例 | Basic Chat Completion Example"""
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "Hello, BlueEagle!"},
        ],
        temperature=0.7,
        max_tokens=1024,
    )

    print("Response:", response.choices[0].message.content)
    print("Usage:", response.usage)
    return response


def stream_completion_example():
    """流式输出示例 | Streaming Completion Example"""
    stream = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": "请用中文写一首关于AI的诗。"},
        ],
        stream=True,
    )

    print("Stream response:")
    for chunk in stream:
        if chunk.choices[0].delta.content is not None:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print()


def claude_example():
    """Claude 模型调用示例 | Claude Model Example"""
    response = client.chat.completions.create(
        model="claude-3-5-sonnet-20241022",
        messages=[
            {"role": "user", "content": "Explain quantum computing in simple terms."},
        ],
        max_tokens=2048,
    )

    print("Claude Response:", response.choices[0].message.content)
    return response


def gemini_example():
    """Gemini 模型调用示例 | Gemini Model Example"""
    response = client.chat.completions.create(
        model="gemini-2.5-pro",
        messages=[
            {"role": "user", "content": "What are the latest advances in AI?"},
        ],
        max_tokens=2048,
    )

    print("Gemini Response:", response.choices[0].message.content)
    return response


def multi_turn_example():
    """多轮对话示例 | Multi-turn Conversation Example"""
    messages = [
        {"role": "system", "content": "你是一个专业的编程助手。"},
        {"role": "user", "content": "什么是REST API？"},
    ]

    # 第一轮
    response1 = client.chat.completions.create(
        model="gpt-4o",
        messages=messages,
    )
    print("Round 1:", response1.choices[0].message.content)

    # 第二轮（携带上下文）
    messages.append({"role": "assistant", "content": response1.choices[0].message.content})
    messages.append({"role": "user", "content": "能给我一个Python的例子吗？"})

    response2 = client.chat.completions.create(
        model="gpt-4o",
        messages=messages,
    )
    print("Round 2:", response2.choices[0].message.content)


if __name__ == "__main__":
    print("=" * 50)
    print("🦅 BlueEagle AI Gateway - Python Examples")
    print("=" * 50)

    # 运行示例（取消注释以运行）
    # chat_completion_example()
    # stream_completion_example()
    # claude_example()
    # gemini_example()
    # multi_turn_example()

    print("\n✅ 请取消注释上方函数调用来运行示例")
    print("📌 注册获取API Key: https://ahg.codes")
