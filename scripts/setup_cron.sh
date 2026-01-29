#!/bin/bash
# 设置 cron 定时任务的脚本

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"

echo "===================="
echo "Cron 定时任务设置"
echo "===================="
echo ""
echo "项目目录: $PROJECT_DIR"
echo ""

# 检查是否设置了 API Key
if [ -z "$ANTHROPIC_API_KEY" ]; then
    echo "⚠️  警告: 未检测到 ANTHROPIC_API_KEY"
    echo ""
    echo "请先设置 API Key:"
    echo "1. 打开你的 shell 配置文件 (~/.zshrc 或 ~/.bashrc)"
    echo "2. 添加以下行:"
    echo "   export ANTHROPIC_API_KEY='your-api-key-here'"
    echo "3. 运行: source ~/.zshrc (或 ~/.bashrc)"
    echo ""
    read -p "是否继续设置 cron (不总结论文)? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

echo "将创建以下 cron 任务："
echo "每天早上 9:00 自动运行论文抓取脚本"
echo ""
echo "Cron 表达式: 0 9 * * *"
echo "命令: cd $SCRIPT_DIR && /usr/bin/python3 fetch_papers.py >> papers.log 2>&1"
echo ""

read -p "确认添加? (y/n) " -n 1 -r
echo

if [[ $REPLY =~ ^[Yy]$ ]]; then
    # 获取当前 crontab
    crontab -l > /tmp/current_cron 2>/dev/null || touch /tmp/current_cron

    # 检查是否已存在
    if grep -q "fetch_papers.py" /tmp/current_cron; then
        echo "⚠️  检测到已存在的 fetch_papers.py 任务"
        echo "当前的任务:"
        grep "fetch_papers.py" /tmp/current_cron
        echo ""
        read -p "是否替换? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            # 删除旧任务
            grep -v "fetch_papers.py" /tmp/current_cron > /tmp/new_cron
            mv /tmp/new_cron /tmp/current_cron
        else
            echo "取消操作"
            rm /tmp/current_cron
            exit 0
        fi
    fi

    # 添加新任务
    echo "# Hugging Face Papers Fetcher - 每天早上9点运行" >> /tmp/current_cron
    echo "0 9 * * * cd $SCRIPT_DIR && /usr/bin/python3 fetch_papers.py >> $SCRIPT_DIR/papers.log 2>&1" >> /tmp/current_cron

    # 安装新的 crontab
    crontab /tmp/current_cron

    if [ $? -eq 0 ]; then
        echo "✓ Cron 任务添加成功！"
        echo ""
        echo "查看当前的 cron 任务:"
        echo "  crontab -l"
        echo ""
        echo "查看运行日志:"
        echo "  tail -f $SCRIPT_DIR/papers.log"
        echo ""
        echo "删除 cron 任务:"
        echo "  crontab -e  (然后删除相关行)"
    else
        echo "✗ 添加失败，请检查错误信息"
    fi

    rm /tmp/current_cron
else
    echo "取消操作"
fi

echo ""
echo "💡 提示:"
echo "- 你也可以手动编辑 cron: crontab -e"
echo "- 修改运行时间，只需调整 cron 表达式"
echo "- 例如每天下午 2 点: 0 14 * * *"
echo "- 例如每 6 小时: 0 */6 * * *"
