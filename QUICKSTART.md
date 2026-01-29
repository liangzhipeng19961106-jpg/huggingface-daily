# 快速启动指南

## 🎯 5 分钟快速体验

### 1. 查看示例数据

我已经创建了示例数据，你可以直接启动前端查看效果：

```bash
cd /Users/liangzhipeng/todo-app-react
npm run dev
```

访问 http://localhost:5173，点击 "📚 论文" 标签即可查看示例论文。

### 2. 抓取真实数据（需要 API Key）

#### 设置 Anthropic API Key

```bash
# 方式 1: 临时设置（仅当前终端有效）
export ANTHROPIC_API_KEY="your-api-key-here"

# 方式 2: 永久设置（推荐）
echo 'export ANTHROPIC_API_KEY="your-api-key-here"' >> ~/.zshrc
source ~/.zshrc
```

#### 安装 Python 依赖

```bash
cd scripts
pip3 install -r requirements.txt
```

#### 运行抓取脚本

```bash
# 使用测试脚本（推荐）
./test_fetch.sh

# 或直接运行
python3 fetch_papers.py
```

### 3. 设置自动化

```bash
cd scripts
./setup_cron.sh
```

按照提示完成 cron 任务设置。

## 📋 命令速查

```bash
# 前端
npm run dev          # 启动开发服务器
npm run build        # 构建生产版本

# 后端
cd scripts
python3 fetch_papers.py      # 手动抓取论文
./test_fetch.sh              # 测试脚本
./setup_cron.sh              # 设置定时任务

# 查看日志
tail -f scripts/papers.log   # 实时查看运行日志

# 管理 cron
crontab -l                   # 查看当前任务
crontab -e                   # 编辑任务
```

## 💡 常见问题

### Q1: 没有 Anthropic API Key 怎么办？

**答**: 脚本会跳过 AI 总结功能，只抓取论文标题和链接。你可以：
1. 免费注册 Anthropic 账号获取 API Key
2. 或者修改脚本使用其他 AI API（如 OpenAI）

### Q2: 如何限制每天处理的论文数量？

**答**: 修改 `scripts/fetch_papers.py` 中的 `fetch_papers_from_huggingface` 函数：

```python
# 在函数末尾添加
papers = papers[:10]  # 只处理前 10 篇
```

### Q3: 如何修改 cron 运行时间？

**答**: 运行 `crontab -e`，修改时间表达式：
- 每天 9:00: `0 9 * * *`
- 每天 14:00: `0 14 * * *`
- 每 6 小时: `0 */6 * * *`

### Q4: 前端显示"无法加载论文数据"？

**答**: 确保：
1. `public/papers.json` 文件存在
2. JSON 格式正确（可用 `cat public/papers.json` 检查）
3. 前端开发服务器正在运行

## 🎨 自定义

### 修改摘要风格

编辑 `scripts/fetch_papers.py` 中的 `summarize_paper_with_claude` 函数，调整 prompt：

```python
prompt = f"""请用中文总结以下论文，风格要求：
1. 简洁易懂，适合非专业读者
2. 突出创新点和应用价值
3. 控制在 100 字以内

标题: {title}
摘要: {abstract}
"""
```

### 修改前端样式

编辑 `src/components/Papers.css` 来调整样式，例如修改主题色：

```css
.paper-number {
  background: linear-gradient(135deg, #your-color-1, #your-color-2);
}
```

## 🚀 下一步

1. ✅ 体验示例数据
2. ✅ 设置 API Key
3. ✅ 抓取真实论文
4. ✅ 配置定时任务
5. 🎉 每天自动获取最新论文！

---

有问题？查看完整文档：[README.md](README.md)
