# TRAIN CONSOLE · 模型训练可视化控制台

一个**纯前端**的 LLM 训练控制台原型：把「数据 → 预训练 → SFT → 偏好对齐 → 强化学习」整条流水线画成一张可以点的界面，并把每个超参数**为什么这样调**写在滑杆旁边。

无后端、无依赖、无构建步骤——双击 `index.html` 就能跑。

![preview](preview.png)

## 功能

- **四阶段流水线**：EMBEDDING / PRE-TRAIN / SFT / RL，每个阶段是一个可点选的模块卡片（Qwen3-8B 全参微调、LoRA r=16、DPO、GRPO 等）。
- **超参数面板**：学习率、micro-batch、序列长度、LoRA rank、KL 系数 β、温度、组大小 G、rollout 数、梯度检查点等；每个滑杆下都有一句**调参后果**说明（例如「注意力显存 ∝ 长度²，不是线性」「β 越大越保守，太小会 reward hacking」）。
- **训练曲线 / 显存 / 吞吐**：用 mock 数据驱动 Canvas 图表，展示 loss 下降、显存占用与 step 进度。
- **数据集面板**：dclm-baseline、sft-mix-v3、hh-rlhf 等数据源及其 token 量、使用比例。
- **连接层**：进入控制台前的「连接服务器」界面，用于演示真实部署时的入口。

## 运行

```bash
# 方式一：直接打开
start index.html        # Windows
open index.html         # macOS

# 方式二：起个本地静态服务（推荐，避免某些浏览器对 file:// 的限制）
python -m http.server 8000
# 然后访问 http://localhost:8000
```

## 文件结构

```
.
├── index.html      # 页面骨架（连接层 + 控制台）
├── app.js          # 全部交互逻辑与 Canvas 绘图（~1000 行）
├── style.css       # 深色科技感主题
└── preview.png     # 界面预览
```

## 技术栈

原生 HTML / CSS / JavaScript（ES5+ 语法，IIFE 封装），零第三方库。图表用 Canvas 手绘，图标为内联 SVG path。

## 状态与说明

- 版本：原型 v0.9（ALPHA）。
- 界面中的训练数据、loss 曲线、显存数值均为**演示用 mock**，不连接任何真实训练任务。
- 连接层里的 token 字段为占位符，未包含任何真实密钥。

## 许可

暂未指定开源许可证（All rights reserved）。如需复用请先联系作者。
