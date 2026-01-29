# 🤗 Hugging Face Papers Daily

每天自动获取和总结 Hugging Face 的热门 AI 论文，用 Claude API 生成中文摘要。

## ✨ 功能特性

- 📚 **自动抓取** - 每天自动从 Hugging Face 获取最新论文
- 🤖 **AI 总结** - 使用 Claude API 生成专业的中文摘要
- 🎨 **精美展示** - React + TypeScript 前端展示论文列表
- ⏰ **定时任务** - cron 自动化运行，无需手动操作
- 📝 **Todo 管理** - 保留原有的待办事项功能

## 🚀 快速开始

### 1. 安装依赖

```bash
# 前端依赖
npm install

# Python 依赖
cd scripts
pip install -r requirements.txt
```

### 2. 设置 API Key

```bash
# 在 ~/.zshrc 或 ~/.bashrc 中添加
export ANTHROPIC_API_KEY="your-api-key-here"

# 使其生效
source ~/.zshrc
```

### 3. 测试运行

```bash
# 手动抓取论文
cd scripts
./test_fetch.sh
```

### 4. 启动前端

```bash
npm run dev
```

访问 http://localhost:5173 查看论文列表。

## 📁 项目结构

```
todo-app-react/
├── scripts/                    # Python 脚本
│   ├── fetch_papers.py        # 主抓取脚本
│   ├── requirements.txt       # Python 依赖
│   ├── test_fetch.sh          # 测试脚本
│   ├── setup_cron.sh          # Cron 设置脚本
│   └── README.md              # 脚本说明文档
├── src/
│   ├── components/
│   │   ├── Papers.tsx         # 论文展示组件
│   │   ├── Papers.css         # 论文样式
│   │   └── ...                # 其他组件
│   ├── types/
│   │   └── index.ts           # TypeScript 类型定义
│   └── App.tsx                # 主应用
├── public/
│   └── papers.json            # 论文数据文件
└── README.md
```

## ⚙️ 配置定时任务

### 方式一：自动设置

```bash
cd scripts
./setup_cron.sh
```

### 方式二：手动设置

```bash
crontab -e
```

添加以下行（每天早上 9 点运行）:

```cron
0 9 * * * cd /Users/liangzhipeng/todo-app-react/scripts && /usr/bin/python3 fetch_papers.py >> papers.log 2>&1
```

修改运行时间示例：
- 每天下午 2 点: `0 14 * * *`
- 每 6 小时: `0 */6 * * *`
- 每天午夜: `0 0 * * *`

### 查看日志

```bash
tail -f scripts/papers.log
```

## 📊 数据格式

论文数据保存在 `public/papers.json`:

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
        "abstract": "英文摘要...",
        "summary": "中文总结...",
        "processed_at": "2026-01-28T10:00:00"
      }
    ],
    "total_count": 20,
    "updated_at": "2026-01-28T10:30:00"
  }
}
```

## 💡 使用技巧

1. **控制成本** - 修改 `fetch_papers.py` 限制每天处理的论文数量
2. **自定义摘要** - 修改 Claude 的 prompt 来调整摘要风格
3. **多日期支持** - 前端自动支持多个日期的论文展示
4. **离线查看** - 论文数据保存在本地，可离线访问

## 🛠️ 技术栈

- **前端**: React 18 + TypeScript + Vite
- **样式**: CSS (自定义)
- **后端**: Python 3
- **AI**: Claude API (Anthropic)
- **数据**: JSON 文件存储

## 📝 开发说明

### 前端开发

```bash
npm run dev      # 启动开发服务器
npm run build    # 构建生产版本
npm run preview  # 预览生产版本
```

### 脚本开发

Python 脚本位于 `scripts/` 目录：
- 修改 `fetch_papers.py` 来自定义抓取逻辑
- 查看 `scripts/README.md` 了解详细说明

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可

MIT License

---

## React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
