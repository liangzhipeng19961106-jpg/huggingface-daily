#!/bin/bash
# 测试脚本 - 快速测试论文抓取功能

echo "===================="
echo "论文抓取测试脚本"
echo "===================="
echo ""

# 检查 Python 是否安装
if ! command -v python3 &> /dev/null; then
    echo "错误: 未找到 python3，请先安装 Python 3"
    exit 1
fi

# 检查是否在正确的目录
if [ ! -f "fetch_papers.py" ]; then
    echo "错误: 请在 scripts 目录下运行此脚本"
    exit 1
fi

# 检查依赖是否安装
echo "检查 Python 依赖..."
python3 -c "import requests" 2>/dev/null
if [ $? -ne 0 ]; then
    echo "正在安装依赖..."
    pip3 install -r requirements.txt
fi

echo ""
echo "检查 API Key..."
if [ -z "$ANTHROPIC_API_KEY" ]; then
    echo "⚠️  警告: 未设置 ANTHROPIC_API_KEY"
    echo "   论文总结功能将被跳过"
    echo "   如需使用总结功能，请运行："
    echo "   export ANTHROPIC_API_KEY='your-api-key'"
    echo ""
fi

echo "开始抓取论文..."
python3 fetch_papers.py

if [ $? -eq 0 ]; then
    echo ""
    echo "✓ 成功！"
    echo ""
    echo "下一步:"
    echo "1. 查看生成的数据: cat ../public/papers.json"
    echo "2. 启动前端: cd .. && npm run dev"
    echo "3. 访问: http://localhost:5173"
else
    echo ""
    echo "✗ 失败，请检查错误信息"
fi
