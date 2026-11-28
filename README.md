## 🚀 快速开始 (Quick Start)

### 1. 环境准备 (Prerequisites)

确保您的系统已安装以下环境：
- [Node.js](https://nodejs.org/) (建议 LTS 版本)
- [Python](https://www.python.org/) (3.8 或更高版本)

### 2. 后端设置 (Backend Setup)

后端负责处理 AI 对话请求。

#### A. 安装依赖
打开终端，进入项目根目录，运行以下命令安装 Python 依赖：

```powershell
pip install -r backend/requirements.txt
```

#### B. 配置 AI 接口 (AI Configuration)
在 `backend` 目录下创建一个名为 `.env` 的文件（或者修改现有的），并填入您的 OpenAI API 密钥：

**文件路径**: `backend/.env`

```env
# 必填：您的 OpenAI API 密钥
OPENAI_API_KEY=sk-your-api-key-here...

# 选填：如果您使用的是中转/代理服务，请修改 Base URL
# 默认值: https://api.openai.com/v1
OPENAI_BASE_URL=https://api.openai.com/v1
```

> **注意**: 请确保您的 API Key 有余额，并且支持 `gpt-4o-mini` 模型。

#### C. 启动后端
在项目根目录下运行：

```powershell
python -m uvicorn backend.main:app --reload --port 8000
```
当终端显示 `Uvicorn running on http://0.0.0.0:8000` 时，表示后端启动成功。

---

### 3. 前端设置 (Frontend Setup)

前端界面通过代理与后端通信。

#### A. 安装依赖
打开一个新的终端窗口（保持后端终端运行），进入项目根目录：

```powershell
npm install
```

#### B. 启动前端
运行开发服务器：

```powershell
npm run dev
```

现在，您可以访问 [http://localhost:5173](http://localhost:5173) 查看项目。

---

## 🤖 验证 AI 功能

1. 确保后端 (`Port 8000`) 和前端 (`Port 5173`) 都在运行。
2. 在网页底部找到蓝色的 **AI Chat Bar**。
3. 输入测试消息（例如："分析当前任务风险"）。
4. 如果收到来自 "Echo" 的回复，说明 AI 接口配置成功。

---

## ❓ 常见问题排查 (Troubleshooting)

| 问题现象 | 可能原因 | 解决方案 |
| :--- | :--- | :--- |
| **Network Error** / 无法连接 | 后端未启动 | 检查 8000 端口终端是否要在运行。 |
| **401 Invalid API Key** | Key 错误 | 检查 `backend/.env` 文件中的 Key 是否正确。 |
| **Insufficient Quota** | 余额不足 | 检查 OpenAI 账户余额。 |
| **404 Not Found** | 代理未生效 | 尝试重启前端 `npm run dev`。 |

---

## 📂 项目结构

```
taskly/
├── src/                # 前端 Vue 源码
├── backend/            # 后端 Python 源码
│   ├── main.py         # FastAPI 主程序
│   ├── .env            # 配置文件 (需手动创建/检查)
│   └── requirements.txt
├── package.json        # 前端依赖配置
└── README.md           # 本说明文件
```
