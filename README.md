# 中小学学科知识图谱

基于 Three.js 的 3D 力导向知识图谱可视化，覆盖 **英语（3–9 年级）** 与 **数学（1–9 年级）** 两个学科，支持在页面顶部一键切换。

![tech](https://img.shields.io/badge/Stack-Three.js%20%2B%203d--force--graph-blue)

## 功能特性

- **学科切换**：顶栏「英语 / 数学」金色分段控件，一键切换并重排布局
- **四类关系线**，编织出完整的知识脉络：
  - 必要先修（hard prerequisite）
  - 建议先修（soft progression）
  - 课时关联（同课时内知识点）
  - 教材顺序（textbook curriculum sequence）
- **渐变边线**：按源节点领域颜色着色，关系走向一目了然
- **年级滑块**：拖动限制年级上限，查看知识成长路径；支持「自动生长」动画
- **知识领域筛选**：按英语 7 领域（语音/词汇/语法/功能/话题/策略/文化）或数学 7 领域自由开关
- **节点详情面板**：点击任意知识点查看直接先修、可解锁主题、掌握证据、所属课时
- **自动演示**：一键播放重点知识点的链路动画
- **搜索**：按知识点名称快速定位

## 数据规模

| 学科 | 原子知识点 | 先修关系 | 课时数 |
| --- | --- | --- | --- |
| 英语 | 415 | 561 | 202 |
| 数学 | 1107 | 1133 | 554 |

英语数据依 **2022 版英语课程标准** 与 **人教版 PEP / 新目标教材结构** 梳理。

## 快速开始

```bash
# 本地预览（任选其一）
node serve.cjs        # http://localhost:3211
python3 -m http.server 3211
```

依赖通过 CDN 加载（three@0.160.0 + 3d-force-graph@1.73.3），无需 `npm install`。

## 项目结构

```
├── index.html                 # 页面骨架（含学科切换控件）
├── app.js                     # 可视化主程序（渲染/交互/切换/演示）
├── styles.css                 # 学院金主题样式
├── taxonomy-data.js           # 英语数据（生成产物）
├── taxonomy-data-math.js      # 数学数据
├── kb-english.mjs             # 手工知识库（概念 DAG + 单元结构）
├── build-english-data.mjs     # 数据生成器（依赖推断 + 质量校验）
├── serve.cjs                  # 静态服务器
└── data/                      # 中间产物 + 数据质量报告
```

## 英语数据生成

```bash
node build-english-data.mjs    # 从 kb-english.mjs 生成 taxonomy-data.js
```

生成器做三件事：

1. **依赖推断** — 概念前置关系映射到「目标之前最近一次出现」的知识点，生成 hard/soft 先修边
2. **课时关联** — 同一课时内知识点互相关联
3. **教材顺序** — 按课本单元顺序生成 sequence 边

质量报告见 `data/quality-report.json`。

## License

MIT
