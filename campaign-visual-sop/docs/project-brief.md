# Project Brief

本项目是「PD 活动视觉 AI 工作流 SOP」汇报网页，用于展示从运营 Brief 到视觉方向提案的 AI 辅助前策流程。

## 当前页面结构

- 总览：主标题、副标题、三阶段概览
- 前策流程：6 个前策节点时间轴
- 节点详情：每个节点展示目的、设计师动作、AI 动作、关键输出和素材预览
- Agent 能力拼图：展示前策阶段可沉淀的 6 个 AI / Agent Skill 能力模块

## 关键交互

- PDF 预览点击后跳转 PDF
- 图片预览点击后放大
- 06「视觉提案」为网页预览，点击跳转到外部提案页
- Agent 能力拼图中的 Skill 支持 hover / 点击切换详情说明

## 文件说明

- `index.html`：页面结构与模块入口
- `styles.css`：全部视觉样式
- `script.js`：节点数据、Skill 数据和前端渲染逻辑
- `assets/`：PDF、截图、Mood、Demo 等视觉素材

## 当前状态

已删除旧模块：Core Value、Time Investment、Summary。  
原「协同泳道图」已完全废弃，并替换为「Agent Capability Puzzle / 前策阶段 Agent 能力拼图」。

## 维护提示

后续改文案和节点内容优先改 `script.js` 的数据区。  
后续改排版和视觉优先改 `styles.css`。  
如果修改 CSS 或 JS，记得同步更新 `index.html` 中资源链接的版本号，避免浏览器缓存旧内容。
