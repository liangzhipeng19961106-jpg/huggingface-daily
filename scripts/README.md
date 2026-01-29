# Hugging Face Papers Agent

每天自动获取和总结 Hugging Face 的热门 AI 论文。

## 功能

- 自动抓取 Hugging Face Daily Papers
- 从 arXiv 获取论文摘要
- 使用 Claude API 生成中文总结
- 保存到 JSON 文件供前端展示

## 安装

```bash
cd scripts
pip install -r requirements.txt
```

## 配置

设置 Anthropic API Key:

```bash
export ANTHROPIC_API_KEY="your-api-key-here"
```

## 使用

### 手动运行

```bash
cd scripts
python fetch_papers.py
```

### 自动运行（cron）

编辑 crontab:

```bash
crontab -e
```

添加以下行（每天早上 9 点运行）:

```
0 9 * * * cd /Users/liangzhipeng/todo-app-react/scripts && /usr/bin/python3 fetch_papers.py >> papers.log 2>&1
```

查看日志:

```bash
tail -f scripts/papers.log
```

## 输出

论文数据保存在: `public/papers.json`

数据格式:

```json
{
  "2026-01-28": {
    "date": "2026-01-28",
    "papers": [
      {
        "title": "论文标题",
        "url": "https://huggingface.co/papers/...",
        "paper_id": "2601.18491",
        "arxiv_url": "https://arxiv.org/abs/2601.18491",
        "abstract": "论文摘要...",
        "summary": "中文总结...",
        "processed_at": "2026-01-28T10:00:00"
      }
    ],
    "total_count": 20,
    "updated_at": "2026-01-28T10:30:00"
  }
}
```

## 注意事项

1. 需要有效的 Anthropic API Key
2. 每次运行会调用多次 Claude API（每篇论文一次）
3. 建议限制每天处理的论文数量以控制成本
4. 脚本会检查日期是否已处理，避免重复
