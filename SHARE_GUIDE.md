# 🤗 拥抱脸日报 - 使用指南

每天自动获取和总结 Hugging Face 的 AI 论文，按领域分类展示。

## 📺 在线演示

访问：[在这里填写你的部署网址]

## 🚀 本地运行

如果你想在自己电脑上运行：

### 1. 前提条件

- Node.js 16+
- npm 或 yarn
- Python 3.8+ （如果要自动抓取论文）

### 2. 下载项目

```bash
git clone https://github.com/你的用户名/huggingface-daily.git
cd huggingface-daily
```

### 3. 安装依赖

```bash
# 前端依赖
npm install

# Python 依赖（可选，如果要自动抓取）
cd scripts
pip install -r requirements.txt
cd ..
```

### 4. 启动项目

```bash
npm run dev
```

打开浏览器访问：http://localhost:5173

### 5. （可选）设置自动抓取

如果想每天自动获取最新论文：

1. **获取 Anthropic API Key**
   - 访问 https://console.anthropic.com
   - 注册并获取 API Key

2. **设置环境变量**
```bash
# Mac/Linux
echo 'export ANTHROPIC_API_KEY="your-key-here"' >> ~/.zshrc
source ~/.zshrc

# Windows
setx ANTHROPIC_API_KEY "your-key-here"
```

3. **运行抓取脚本**
```bash
cd scripts
python3 fetch_papers.py
```

4. **设置定时任务**
```bash
./setup_cron.sh
```

## 📖 功能介绍

### ✨ 主要功能

- **自动抓取**：每天自动从 Hugging Face 获取最新论文
- **AI 总结**：使用 Claude API 生成中文摘要
- **智能分类**：按 Agent、视觉、多模态等领域自动分类
- **今日概览**：总结当天论文的研究趋势
- **精美展示**：现代化的 3 列卡片式布局
- **待办管理**：保留原有的待办事项功能

### 🎨 界面截图

[可以添加一些截图]

## 🛠️ 技术栈

- **前端**：React 18 + TypeScript + Vite
- **后端**：Python 3
- **AI**：Claude API (Anthropic)
- **数据**：JSON 文件存储
- **自动化**：Cron 定时任务

## 📝 常见问题

### Q: 不想用 API Key，可以只看展示吗？
A: 可以！项目自带示例数据，直接 `npm run dev` 就能看到效果。

### Q: API 会不会很贵？
A: Claude API 有免费额度，每天处理 10-20 篇论文成本很低（约 $0.1-0.5）。

### Q: 可以换成其他 AI API 吗？
A: 可以！修改 `scripts/fetch_papers.py` 中的 API 调用部分即可。

### Q: 如何自定义分类？
A: 编辑 `scripts/fetch_papers.py` 的 `summarize_paper_with_claude` 函数中的分类列表。

## 🤝 贡献

欢迎提 Issue 和 Pull Request！

## 📄 许可

MIT License

## 👨‍💻 作者

[你的名字]

---

**觉得不错的话，给个 Star ⭐️ 吧！**
