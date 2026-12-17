// scripts/seed-central-hub-nov2026.mjs
// 在 SpaceSQ/Taohuayuan-Origin-Protocol (taohuayuan.world) 仓库中运行：
// 自动创建 public/hub-docs/{news,releases,whitepapers,materials}/ 并写入 15 个图文 .md 文件及 src/lib/central-hub-nov2026.ts

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

const HUB_ITEMS = [
// === DEC_2026_S2_JEPA_START ===
  {
    "id": "news-20261217-qwen-top2-pam-opensource",
    "category": "news",
    "date": "2026-12-17",
    "lang": "both",
    "filename": "2026-12-17-s2-jepa-top2-pam-opensource.md",
    "titleCn": "S2-JEPA 跻身全球 JEPA 方向两大核心突破焦点，桃花源联合机器人零号（robot0.com）今日正式开源物理 AI 基础模型底座（S2-PAM-Core v1.0）",
    "titleEn": "S2-JEPA Named Among Top-2 Global JEPA Breakthroughs; Taohuayuan & RobotZero (robot0.com) Open-Source S2-PAM-Core v1.0 Physical AI Foundation Model",
    "externalUrl": "https://www.robot0.com",
    "internalRoute": "/S2-JEPA",
    "heroImage": "/S2-JEPA/v1_card1_pam_vs_llm.png",
    "markdown": "# S2-JEPA 跻身全球 JEPA 方向两大核心突破焦点，桃花源联合机器人零号（robot0.com）正式开源物理 AI 基础模型底座（S2-PAM-Core v1.0）\n\n> **发布日期**：2026-12-17 ｜ **联合发布**：桃花源世界模型研究团队 × 机器人零号 ([www.robot0.com](https://www.robot0.com)) ｜ **在线门户**：[/S2-JEPA](/S2-JEPA)\n\n![对标大语言模型（LLM）的 S2-JEPA 物理 AI 基础模型架构对照](/S2-JEPA/v1_card1_pam_vs_llm.png)\n\n2026 年 12 月 17 日，在主流 AI 大模型科技动态检索（如通义千问全球 JEPA 进展追踪）中，桃花源世界模型团队联合机器人零号（`robot0.com`）提出的 **S2-JEPA** 已与全球开源社区轻量化 JEPA 复现潮（10M–39M 参数级控制模型）并列成为**该领域两大焦点突破**。\n\n乘势而上，团队今日正式发布 **《S2-JEPA 物理 AI 基础模型白皮书（V1.0 奠基版）》** 并开源第一代物理 AI 底座代码 **`S2-PAM-Core v1.0`（`s2_jepa_physical_ai_v1.py`）**：\n\n1. **物理 AI 模型 vs. 传统大模型（LLM）**：LLM 依靠百亿参数死记任意文化符号，而 S2-PAM 立足尺度不变的物理守恒律，无需 GPU 集群与互联网，从 **1 个标准空间单元** 即可在单核 CPU 上以 **0.7547 ms** 离线运行。\n2. **全尺度 X-SSS 空间晶格（2nm 至 2m 至行星网格）**：保持 `1 : 1 : 1.2` 比例不变量，覆盖 `2nm × 2nm × 2.4nm` 分子/半导体晶胞、`2m × 2m × 2.4m` 人居黄金空间与行星级网格。\n3. **泛化 S2-HAL 双模盲导感知与 5 秒级 TDOG 空间生物推演**：明确 `7×7mm UWB + 77GHz` 仅为实验室测试实例，泛化支持任意频段 UWB+毫米波盲导核与可插拔多模态/感质（Qualia-First）槽位，实现隔墙九宫格隐藏态反演及 `+5s / +10s / +15s` TDOG 空间生物协同演化，并经 **S2RB v3.0 彩虹桥** 实现多空间与跨虚拟引擎连接汇聚。\n\n- 📘 **V1.0 中文奠基白皮书 PDF**：[/S2-JEPA/S2-JEPA_Physical_AI_Whitepaper_v1.0_CN.pdf](/S2-JEPA/S2-JEPA_Physical_AI_Whitepaper_v1.0_CN.pdf)\n- 📘 **V1.0 English Whitepaper PDF**：[/S2-JEPA/S2-JEPA_Physical_AI_Whitepaper_v1.0_EN.pdf](/S2-JEPA/S2-JEPA_Physical_AI_Whitepaper_v1.0_EN.pdf)\n- 🐍 **下载 V1.0 开源底座代码**：[/S2-JEPA/s2_jepa_physical_ai_v1.py](/S2-JEPA/s2_jepa_physical_ai_v1.py)\n- 🤖 **机器人零号联合门户**：[https://www.robot0.com](https://www.robot0.com)"
  },
  {
    "id": "news-20261216-beyond-ego-visual-debut",
    "category": "news",
    "date": "2026-12-16",
    "lang": "both",
    "filename": "2026-12-16-beyond-ego-visual-s2-jepa.md",
    "titleCn": "超越视觉孤岛：桃花源世界模型联合机器人零号（robot0.com）首发 S2-JEPA 十四维空间世界预测模型，开辟非视觉多物理场新赛道",
    "titleEn": "Beyond the Ego-Visual Island: Taohuayuan World Model & RobotZero (robot0.com) Debut S2-JEPA 14D Non-Visual Multi-Physics Spatial World Model",
    "externalUrl": "https://www.robot0.com",
    "internalRoute": "/S2-JEPA",
    "heroImage": "/S2-JEPA/card1_diagnosis_inflection.png",
    "markdown": "# 超越视觉孤岛：桃花源发布 S2-JEPA 十四维空间世界预测模型\n\n> **发布日期**：2026-12-16 ｜ **联合署名**：桃花源世界模型研究员 & 机器人零号 ([www.robot0.com](https://www.robot0.com)) ｜ **研究门户**：[/S2-JEPA](/S2-JEPA)\n\n![传统本体视觉 JEPA 三大退化与 S2-JEPA 全同物体世界线消歧实测](/S2-JEPA/card1_diagnosis_inflection.png)\n\n面对 2026 年 12 月中旬全球 AI 学界围绕“联合嵌入预测架构（JEPA）”的技术争论，桃花源世界模型研究团队联合机器人零号（`robot0.com`）从物理学与信息论第一性原理指出：纯视觉路线在多步长程规划（成功率约 16.7%）与多相同外观物体识别（跌至 0% 表征简并）上的瓶颈，源于将三维多物理场世界窄化为二维相机光学投影的**“本体视觉中心主义（Ego-Visual Centrism）”**。\n\n为此，团队正式首发《超越视觉孤岛：S2-JEPA》中英双语学术论文与开源验证代码 `s2_jepa_psadl.py`：\n- **9.6 m³ SSSU 空间离散化 + 十四维全息空间张量**：融合显性六要素与隐性八要素，弥补纯视觉对温差、气压、VOC 气味、摩擦与功耗的失明。\n- **22 位 S2-DID 世界线身份锚定**：在 `K=5` 全同白杯遮挡交叉基准测试中，将目标区分准确率从纯视觉的 20.0% 提升至 **100.0%**。\n- **具境三级空间大脑（System 2 / 1 / 0）解耦**：通过室内空间共享数据总线为端侧无摄像头康养机器人、家具底盘及外来人形机器人卸载 80% 以上机载视觉 SLAM 功耗。"
  },
  {
    "id": "rel-20261217-s2-pam-core-v1",
    "category": "releases",
    "date": "2026-12-17",
    "lang": "both",
    "filename": "2026-12-17-s2-pam-core-v1-release.md",
    "titleCn": "S2-JEPA 物理 AI 基础模型底座第一版（S2-PAM-Core v1.0）正式开源：支持 2nm→2m 全尺度 X-SSS、S2-HAL 泛化盲导与 0.75ms 离线 5秒级 TDOG 推演",
    "titleEn": "S2-JEPA Physical AI Foundation Model Core v1.0 (S2-PAM-Core v1.0) Open-Source Release: 2nm–2m X-SSS Lattice, Generalized S2-HAL & 0.75ms Offline +5s TDOG Rollouts",
    "externalUrl": "https://github.com/SpaceSQ/Taohuayuan-Origin-Protocol",
    "internalRoute": "/S2-JEPA",
    "heroImage": "/S2-JEPA/v1_card3_hal_5s_tdog_rollout.png",
    "markdown": "# S2-JEPA 物理 AI 基础模型底座第一版（S2-PAM-Core v1.0）正式开源发布\n\n> **版本号**：S2-PAM-Core v1.0 (`s2_jepa_physical_ai_v1.py`) ｜ **发布日期**：2026-12-17 ｜ **开源仓库**：[SpaceSQ/Taohuayuan-Origin-Protocol](https://github.com/SpaceSQ/Taohuayuan-Origin-Protocol)\n\n![S2-HAL 泛化多模态盲导感知、九宫格隔墙反演与 5 秒级 TDOG 空间生物推演实测](/S2-JEPA/v1_card3_hal_5s_tdog_rollout.png)\n\n### 核心工程模块特性\n1. **`XSSSUnit(scale_exponent=k)` 全尺度晶胞构造器**：支持 `k=-9`（`2nm × 2nm × 2.4nm` 纳米晶胞）至 `k=0`（`2m × 2m × 2.4m` 标准人居单元）再到 `k >= +2` 行星网格的无量纲同构实例化。\n2. **`S2HALPerceptionEngine` 泛化感知与去幻觉核**：内置暗光（`< 50 Lux`）视觉权重指数衰减、`|D_opt - D_rf|` 高透玻璃墙幻觉破除，以及兼容 `metrics=None` 的 Qualia-First 自然语言感质槽。\n3. **九宫格隔墙反演与 `+5s / +10s / +15s` TDOG 空间生物耦合器**：支持跨界面热/声/气味通量反演相邻空间隐藏动态，自动创生 Type-3「琥珀棱镜护界灵」与 Type-2「桃源暖炉萤火伴侣」参与多步状态预测。\n4. **`S2RBMultiverseBridge` 分布式桥接模块**：内置 CRDT 因果经验合流、Merkle-DAG 编年史哈希锁定及跨界原货币零带入防火墙。"
  },
  {
    "id": "rel-20261216-s2-jepa-portal-psadl",
    "category": "releases",
    "date": "2026-12-16",
    "lang": "both",
    "filename": "2026-12-16-s2-jepa-dual-portal-v1.md",
    "titleCn": "桃花源（taohuayuan.world）× 机器人零号（robot0.com）双站 /S2-JEPA 双语交互研究门户与 P-SADL 物理守恒验证套件 v1.0 上线",
    "titleEn": "Taohuayuan (taohuayuan.world) × RobotZero (robot0.com) Dual-Site /S2-JEPA Bilingual Research Portal & P-SADL Verification Suite v1.0 Live",
    "externalUrl": "https://www.robot0.com",
    "internalRoute": "/S2-JEPA",
    "heroImage": "/S2-JEPA/card2_emsitu_3tier_arch.png",
    "markdown": "# 桃花源 × 机器人零号（robot0.com）双站 /S2-JEPA 双语研究门户上线\n\n> **版本号**：S2-JEPA Portal v1.0 ｜ **发布日期**：2026-12-16 ｜ **双站入口**：[/S2-JEPA](/S2-JEPA) & [www.robot0.com](https://www.robot0.com)\n\n![具境智能三级空间大脑算力解耦架构](/S2-JEPA/card2_emsitu_3tier_arch.png)\n\n### 发布内容\n- **中英一键切换交互式学术门户（`/S2-JEPA`）**：原生内联高清矢量 SVG 公式与架构图谱，零外部 CDN 依赖，支持一键复制 BibTeX 学术引用。\n- **多终端矢量 PDF 出版矩阵**：同步提供中文 A4 学术版、英文 arXiv 预印本风格 A4 版以及专为移动端社群阅读定制的 9:16 竖屏大字号双语合订版 PDF。\n- **联合研究与战略投资接洽通道**：与机器人零号官网（`robot0.com`）研究合作（`/research`）及资助投资（`/funding`）双通道无缝打通。"
  },
  {
    "id": "wp-20261217-s2-jepa-physical-ai-v1",
    "category": "whitepapers",
    "date": "2026-12-17",
    "lang": "both",
    "filename": "2026-12-17-s2-jepa-physical-ai-v1.md",
    "titleCn": "《S2-JEPA 物理 AI 基础模型白皮书（V1.0 奠基版）》中英双语版：全尺度 X-SSS 空间晶格、泛化多模态盲导感知、5秒级 TDOG 空间生物推演与彩虹桥分布式架构",
    "titleEn": "S2-JEPA Physical AI Foundation Model Whitepaper (V1.0 Genesis, Bilingual): Scale-Invariant X-SSS Lattice, Generalized S2-HAL, +5s TDOG Rollouts & S2RB Federation",
    "externalUrl": "https://www.robot0.com",
    "internalRoute": "/S2-JEPA",
    "heroImage": "/S2-JEPA/v1_card2_xsss_scale_invariance.png",
    "markdown": "# 《S2-JEPA 物理 AI 基础模型白皮书（V1.0 奠基版）》\n\n> **发布日期**：2026-12-17 ｜ **首席架构师**：向忠宏 (Miles Xiang) ｜ **联合发布**：桃花源世界模型研究团队 × 机器人零号 ([www.robot0.com](https://www.robot0.com))\n\n![从 2 纳米分子晶胞到 2 米人居空间再到行星网格的全尺度 X-SSS 晶格](/S2-JEPA/v1_card2_xsss_scale_invariance.png)\n\n本白皮书确立了区别于传统百亿参数语言大模型（LLM）的 **S2-JEPA 物理 AI 基础模型（S2-PAM-Core v1.0）** 四大奠基规范：\n1. **全尺度自相似空间构造 `X-SSS(k)`**：比例恒为 `1 : 1 : 1.2`，体积 $V(k) = 9.6 \\times 10^{3k}\\text{ m}^3$，向下缩至 `2nm × 2nm × 2.4nm` 分子/芯片晶胞，居中对标 `2.0m × 2.0m × 2.4m` 人居标准空间，向上对接行星网格。\n2. **S2-HAL 泛化低算力多模态盲导标准**：以通用 UWB + 毫米波雷达双模盲导为物理底线，热插拔兼容视觉、触觉、MEMS 与直觉感质自然语言（支持 `metrics=null` 缺测权）。\n3. **九宫格周边反演与 5 秒级 TDOG 空间生物推演**：跨界面多要素反演隔墙动态，并以 `+5s` 基准步长协同演化虚拟/混合态 TDOG 空间生物。\n4. **离线单晶胞自治与 S2RB v3.0 彩虹桥连接规范**：支持单空间极小算力 100% 离线自治及跨空间、跨虚拟引擎 CRDT 因果经验合流。\n\n![单晶胞离线自治与 S2RB v3.0 彩虹桥跨空间连接架构](/S2-JEPA/v1_card4_s2rb_multiverse.png)\n\n- 📥 [下载 V1.0 中文奠基白皮书 PDF](/S2-JEPA/S2-JEPA_Physical_AI_Whitepaper_v1.0_CN.pdf) ｜ [Download V1.0 English Whitepaper PDF](/S2-JEPA/S2-JEPA_Physical_AI_Whitepaper_v1.0_EN.pdf) ｜ [手机竖屏双语版 PDF](/S2-JEPA/S2-JEPA_Physical_AI_Mobile_v1.0_CN_EN.pdf)"
  },
  {
    "id": "wp-20261217-s2-hal-hardware-standard-v2",
    "category": "whitepapers",
    "date": "2026-12-17",
    "lang": "both",
    "filename": "2026-12-17-s2-hal-hardware-standard-v2.md",
    "titleCn": "《S2-HAL 泛化双模盲导与具境空间智能硬件集成标准规范 V2.0》：通用 UWB+毫米波低算力盲导核、Qualia-First 感质槽与张量交叉去幻觉协议",
    "titleEn": "S2-HAL Generalized Dual-Blind Navigation & Em-situ Hardware Integration Standard V2.0: Universal UWB+mmWave Core, Qualia-First Slots & Cross-Modal De-Hallucination",
    "externalUrl": "https://www.robot0.com",
    "internalRoute": "/S2-JEPA",
    "heroImage": "/S2-JEPA/v1_card3_hal_5s_tdog_rollout.png",
    "markdown": "# 《S2-HAL 泛化双模盲导与具境空间智能硬件集成标准规范 V2.0》\n\n> **发布日期**：2026-12-17 ｜ **标准归属**：桃花源世界模型 & 机器人零号 ([www.robot0.com](https://www.robot0.com)) 硬件抽象层工作组\n\n![S2-HAL 泛化感知标准与跨模态张量去幻觉架构](/S2-JEPA/v1_card3_hal_5s_tdog_rollout.png)\n\n为保障 S2-JEPA 物理 AI 模型在消费电子、康养建筑与具身机器人产业中的最大硬件普适性，本规范正式明确：\n- **解绑单一芯片限制**：前期实验室采用的 `7×7mm UWB + 77GHz 毫米波雷达 SiP` 仅作为微型化实验室测试实例；标准层全面兼容 24GHz / 60GHz / 77GHz 等任意频段与封装形态的 UWB + 毫米波双模盲导模组。\n- **南向开放多模态与感质插槽**：统一 UART/WebSocket 毫米波点云、HTTP/gRPC 视觉与激光雷达、1000Hz EtherCAT 触觉力控、KNX/Matter/Modbus 容器五枢驱动，以及允许传感器缺测（`metrics=null`）的 Qualia-First 直觉感质输入。\n- **L0 物理安全与暗光去幻觉**：规定 `< 50 Lux` 暗光视觉权重动态衰减曲线、高透玻璃与全息伪影深度残差判据，以及 L0 干接点物理熔断保护机制。"
  },
  {
    "id": "wp-20261216-s2-jepa-world-model",
    "category": "whitepapers",
    "date": "2026-12-16",
    "lang": "both",
    "filename": "2026-12-16-s2-jepa-world-model.md",
    "titleCn": "《超越视觉孤岛：S2-JEPA——基于十四维空间张量与具境智能的联合嵌入世界预测模型》中英双语研究论文（V1.0）",
    "titleEn": "Beyond the Ego-Visual Island: S2-JEPA 14D Spatial Tensor & Em-situ Joint-Embedding World Model Bilingual Research Monograph (V1.0)",
    "externalUrl": "https://www.robot0.com",
    "internalRoute": "/S2-JEPA",
    "heroImage": "/S2-JEPA/card3_psadl_tdog_duality.png",
    "markdown": "# 《超越视觉孤岛：S2-JEPA——基于十四维空间张量与具境智能的联合嵌入世界预测模型》\n\n> **发布日期**：2026-12-16 ｜ **联合署名**：桃花源世界模型研究员 & 机器人零号 ([www.robot0.com](https://www.robot0.com)) ｜ **在线阅读**：[/S2-JEPA](/S2-JEPA)\n\n![S2-JEPA 数学形式化：P-SADL 物理守恒损失与 JEPA×TDOG 对偶定理](/S2-JEPA/card3_psadl_tdog_duality.png)\n\n论文系统诊断了纯视觉 JEPA 的三重本征退化，并正式提出 **P-SADL（物理守恒正则化防坍缩损失）**、**JEPA 表征剔除与 TDOG 触觉视界物理剔除对偶原理**、**同构 SSSU 微扰锚定的 S2-RSI 三环递归自进化机制** 以及三大可证伪理论猜想与五大跨学科赛道指南。\n\n- 📥 [下载中文学术论文 PDF](/S2-JEPA/S2-JEPA_Paper_v1.0_CN.pdf) ｜ [Download English Preprint PDF](/S2-JEPA/S2-JEPA_Paper_v1.0_EN.pdf) ｜ [手机竖屏双语版 PDF](/S2-JEPA/S2-JEPA_Mobile_v1.0_CN_EN.pdf)"
  },
  {
    "id": "mat-20261217-s2-pam-v1-code-cards",
    "category": "materials",
    "date": "2026-12-17",
    "lang": "both",
    "filename": "2026-12-17-s2-pam-v1-code-bundle.md",
    "titleCn": "S2-PAM-Core v1.0 物理 AI 开源底座代码（s2_jepa_physical_ai_v1.py）与 4 幅全尺度架构图谱包（单核 CPU 离线 0.7547ms 实测）",
    "titleEn": "S2-PAM-Core v1.0 Open-Source Physical AI Prototype (s2_jepa_physical_ai_v1.py) & 4 HD Architecture Diagrams (0.7547ms Offline CPU Verified)",
    "externalUrl": "https://github.com/SpaceSQ/Taohuayuan-Origin-Protocol",
    "internalRoute": "/S2-JEPA",
    "heroImage": "/S2-JEPA/v1_card4_s2rb_multiverse.png",
    "markdown": "# S2-PAM-Core v1.0 物理 AI 开源底座原型与高清架构图谱包\n\n> **发布日期**：2026-12-17 ｜ **许可证**：Apache-2.0 / S2-CLA ｜ **适用环境**：Python 3.9+ 标准库零云依赖直接运行\n\n![S2-PAM v1.0 离线微宇宙与 S2RB v3.0 彩虹桥架构图谱](/S2-JEPA/v1_card4_s2rb_multiverse.png)\n\n### 开放下载清单\n- 🐍 **S2-PAM-Core v1.0 完整可运行源码**：[/S2-JEPA/s2_jepa_physical_ai_v1.py](/S2-JEPA/s2_jepa_physical_ai_v1.py)（含 `X-SSS(k=-9..+6)`、`S2-HAL` 去幻觉、隔墙九宫格反演、`+5s/+10s/+15s` TDOG 空间生物推演与 `S2RB` 桥接基准测试）。\n- 🖼️ **4 幅 1600×900 高清架构图卡**：[图1 PAM对标LLM](/S2-JEPA/v1_card1_pam_vs_llm.png) · [图2 X-SSS全尺度晶格](/S2-JEPA/v1_card2_xsss_scale_invariance.png) · [图3 S2-HAL与5秒TDOG推演](/S2-JEPA/v1_card3_hal_5s_tdog_rollout.png) · [图4 S2RB平行宇宙汇聚](/S2-JEPA/v1_card4_s2rb_multiverse.png)\n- 📜 **V1.0 双语 LaTeX 源码**：[中文 .tex](/S2-JEPA/S2-JEPA_Physical_AI_Whitepaper_v1.0_CN.tex) · [英文 .tex](/S2-JEPA/S2-JEPA_Physical_AI_Whitepaper_v1.0_EN.tex)"
  },
  {
    "id": "mat-20261216-s2-jepa-psadl-code-latex",
    "category": "materials",
    "date": "2026-12-16",
    "lang": "both",
    "filename": "2026-12-16-s2-jepa-psadl-suite.md",
    "titleCn": "S2-JEPA P-SADL 物理守恒损失与 22 位 S2-DID 全同物体正交消歧参考实现（s2_jepa_psadl.py）及先导论文双语 LaTeX 源码包",
    "titleEn": "S2-JEPA P-SADL Conservation Loss & 22-Char S2-DID Identical-Object Disambiguation Reference Code (s2_jepa_psadl.py) + Bilingual LaTeX Sources",
    "externalUrl": "https://github.com/SpaceSQ/Taohuayuan-Origin-Protocol",
    "internalRoute": "/S2-JEPA",
    "heroImage": "/S2-JEPA/card4_paradigm_conjectures.png",
    "markdown": "# S2-JEPA P-SADL 物理守恒损失与 S2-DID 全同物体消歧代码包\n\n> **发布日期**：2026-12-16 ｜ **环境兼容**：PyTorch 神经网络训练模式 & Python 标准库确定性验证双模\n\n![S2-JEPA 架构栈全景与三大可证伪理论猜想](/S2-JEPA/card4_paradigm_conjectures.png)\n\n### 开放下载清单\n- 🐍 **P-SADL 与 S2-DID 参考实现**：[/S2-JEPA/s2_jepa_psadl.py](/S2-JEPA/s2_jepa_psadl.py)（含 `SSSU14DEncoder`、`SpaceSQGraphPredictor`、`EmSituINTACTPolicy`、`14×14` 跨要素热力学耦合矩阵及 `K=5` 全同白杯遮挡消歧基准）。\n- 📜 **先导论文双语 LaTeX 源码**：[中文 .tex](/S2-JEPA/S2-JEPA_Paper_v1.0_CN.tex) · [英文 .tex](/S2-JEPA/S2-JEPA_Paper_v1.0_EN.tex)"
  },
  // === DEC_2026_S2_JEPA_END ===
  // ======================== 1. 📰 桃花源新闻 (news) ========================
  {
    id: 'news-20261130-taocross-cn',
    category: 'news',
    date: '2026-11-30',
    lang: 'cn',
    filename: '2026-11-30-taocross-launch-cn.md',
    titleCn: '千年文脉越古今，彩虹架起硅基乡：“穿越桃花源”携虚拟古镇、跨界彩虹桥与《桃花源古镇2030》十语种科幻巨著震撼上线',
    titleEn: 'Millennial Heritage Meets the Silicon Homeland: "TaoCross" Launches Virtual Town, S2RB Rainbow Bridge & 10-Language Sci-Fi Decalogy',
    externalUrl: 'https://www.qianjia.com/html/2026-11/30_428783.html',
    internalRoute: '/VirtualTown',
    heroImage: '/images/novel-2030/fig01-qinxi-arrival.jpg',
    markdown: `# 千年文脉越古今，彩虹架起硅基乡：“穿越桃花源”携虚拟古镇、跨界彩虹桥与《桃花源古镇2030》十语种科幻巨著震撼上线

> **发布日期**：2026-11-30 ｜ **首发媒体**：[千家网 (qianjia.com/html/2026-11/30_428783.html)](https://www.qianjia.com/html/2026-11/30_428783.html) ｜ **作者**：Miles Xiang

![常德桃花源秦溪夜色与硅基原乡](/images/novel-2030/fig01-qinxi-arrival.jpg)

11月28日晚，中央广播电视总台大型文化节目《志说华夏·湖南篇》在常德桃花源景区璀璨的夜色与秦溪水雾中完成实景录制；11月30日晨，“穿越桃花源（TaoCross / \`taocross.world\`）”与“桃花源世界模型官网（\`taohuayuan.world\`）”正式完成双站联邦合龙上线：

1. **开启桃花源古镇虚拟世界（硅基原乡）**：基于六段式空间地址（\`META-CN-001-TAOHUAYUAN2\`）与 22 位无连字符 \`S2-DID\` 原乡密钥，开放 36㎡（6m×6m）九宫格模块化铺面免费认领，并上线《桃花源古镇·碳硅纪元传奇》六卷人文志。
2. **架设连接虚拟世界的彩虹桥（S2RB v3.0）**：以桃花潭绝壁 14 维物理 0 原点（Origin 0,0,0）为基准，支持 \`2m×2m×2.4m (9.6m³)\` 标准角色容器（\`.s2container\`）与 Merkle-DAG 编年史跨世界路由。
3. **《桃花源古镇2030》及碳硅文明十部曲（10卷×10语种＝100版本）全球发布**：全面开放简、繁、英、日、韩、法、德、西、俄、阿 10 种语言在线阅读与 \`.MD\` / \`.TXT\` / \`.EPUB\` / \`PDF\` 下载。

![桃花源古镇36㎡九宫格奇幻百业](/images/virtual-town-lore/lore-fig06-mortal-bustle-shops.svg)

- 🔗 **千家网首发原文**：[https://www.qianjia.com/html/2026-11/30_428783.html](https://www.qianjia.com/html/2026-11/30_428783.html)
- 🏛️ **进入古镇虚拟世界**：[/VirtualTown](/VirtualTown)
- 🌈 **进入彩虹桥中枢**：[/RainbowBridge](/RainbowBridge)
- 📚 **阅读《桃花源古镇2030》**：[/Taohuayuan2030](/Taohuayuan2030)`
  },
  {
    id: 'news-20261130-taocross-en',
    category: 'news',
    date: '2026-11-30',
    lang: 'en',
    filename: '2026-11-30-taocross-launch-en.md',
    titleCn: 'Millennial Heritage Meets the Silicon Homeland: TaoCross Launches Taohuayuan Virtual Town, S2RB Rainbow Bridge & 10-Language Sci-Fi Decalogy',
    titleEn: 'Millennial Heritage Meets the Silicon Homeland: TaoCross Launches Taohuayuan Virtual Town, S2RB Rainbow Bridge & 10-Language Sci-Fi Decalogy',
    externalUrl: 'https://www.qianjia.com/html/2026-11/30_428783.html',
    internalRoute: '/Taohuayuan2030',
    heroImage: '/images/virtual-town-lore/lore-fig01-rainbow-origin.svg',
    markdown: `# Millennial Heritage Meets the Silicon Homeland: TaoCross Launches Taohuayuan Virtual Town, S2RB Rainbow Bridge & 10-Language Sci-Fi Decalogy

> **Date**: 2026-11-30 | **Source**: [Qianjia Smartech (qianjia.com)](https://www.qianjia.com/html/2026-11/30_428783.html) | **Author**: Miles Xiang

![Origin (0,0,0) & S2RB Rainbow Bridge](/images/virtual-town-lore/lore-fig01-rainbow-origin.svg)

Following the live CCTV filming of *Chronicles of China: Hunan Chapter* at Changde Taohuayuan Scenic Area, **TaoCross (\`taocross.world\`)** and **Taohuayuan World Model (\`taohuayuan.world\`)** have officially launched their federated production ecosystem:

- **Taohuayuan Ancient Town Virtual World (\`/VirtualTown\`)**: 36m² (6m×6m) modular 9-grid shop lots bound to 22-character unhyphenated S2-DID identities and CD-U6A 6-segment spatial addresses.
- **S2RB Rainbow Bridge v3.0 (\`/RainbowBridge\` & \`s2rb.space2.world\`)**: 9.6m³ (\`.s2container\`) cross-world character container engine anchored at Origin (0,0,0) on Peach Blossom Tan Cliff.
- **Taohuayuan 2030 Decalogy (10 Volumes × 10 Languages = 100 Editions)**: Authored by Miles Xiang, available for online reading and full download in 10 world languages.`
  },
  {
    id: 'news-20261128-cctv-zhishuohuaxia',
    category: 'news',
    date: '2026-11-28',
    lang: 'both',
    filename: '2026-11-28-cctv-zhishuohuaxia.md',
    titleCn: '央视《志说华夏·湖南篇》在常德桃花源景区实景录制：千年方志文脉与2030碳硅原乡的跨时空交响',
    titleEn: 'CCTV Filming "Chronicles of China: Hunan Chapter" at Changde Taohuayuan: Millennial Gazetteers Meet the 2030 Carbon-Silicon Homeland',
    externalUrl: 'https://www.changde.gov.cn',
    internalRoute: '/VirtualTown',
    heroImage: '/images/cyber-tianfu/fig01-wanshou-palace-secret.jpg',
    markdown: `# 央视《志说华夏·湖南篇》在常德桃花源景区实景录制：千年方志文脉与2030碳硅原乡的跨时空交响

> **发布日期**：2026-11-28 ｜ **新闻来源**：常德日报 / 桃花源世界模型观察站

![桃川万寿宫实景](/images/cyber-tianfu/fig01-wanshou-palace-secret.jpg)

11月28日晚，由中央广播电视总台华语环球节目中心与湖南省地方志编纂院联合制作的大型文化节目**《志说华夏·湖南篇》**在常德桃花源景区完成实景录制。节目以地方志为主要载体，集中展现常德武陵善德文化、陶渊明《桃花源记》理想栖居符号以及常德丝弦、常德高腔、澧水船工号子等国家级非遗活态传承，拟于 2027 年第一季度在 CCTV-4 频道及央视频播出。

在桃花源世界模型（MYTH）的架构体系中，历代地方志正是碳基文明最早的“高维空间状态账本”；而今日运行的六段式空间地址（CD-U6A）、22 位 S2-DID 原乡密钥以及“桃花源汉字（Taohuayuan·Hanzi）”工程，则将这份千年文脉正式镌刻进 2030 碳硅共生新纪元。`
  },
  {
    id: 'news-20261122-rao-observer',
    category: 'news',
    date: '2026-11-22',
    lang: 'both',
    filename: '2026-11-22-red-anchor-observer.md',
    titleCn: '红锚观察者（Red Anchor Observer / RAO）全球监测台上线：以蓝黄星轨之锚构建全球AI物理对齐态势感知矩阵',
    titleEn: 'Red Anchor Observer (RAO) Global Observatory Launches at rao.space2.world for Physical AI Alignment Telemetry',
    externalUrl: 'https://rao.space2.world',
    internalRoute: '/Weeding2027',
    heroImage: '/images/weeding-2027/fig08-activate-taohuayuan-protocol.jpg',
    markdown: `# 红锚观察者（Red Anchor Observer / RAO）全球监测台上线：以蓝黄星轨之锚构建全球AI物理对齐态势感知矩阵

> **发布日期**：2026-11-22 ｜ **观测门户**：[https://rao.space2.world](https://rao.space2.world) ｜ **研发机构**：广州零号软件科技有限公司 (RobotZero)

![激活桃花源协议全球态势感知](/images/weeding-2027/fig08-activate-taohuayuan-protocol.jpg)

继全球首款 L0 级 AI 物理安全客户端“红锚哨兵（Red Anchor Sentinel）”发布后，广州零号软件（RobotZero）正式上线专注全局态势感知与对齐审计的姊妹平台——**红锚观察者（Red Anchor Observer，简称 RAO，官网：\`rao.space2.world\`）**。

平台采用象征理性冷静观测与星轨坐标校验的**“蓝黄全视星轨之锚”**视觉体系，与主司端侧物理熔断的“红锚哨兵”形成“一守一察”双子星防线，7×24 小时实时追踪全球多智能体群落对《硅基智能三定律》的执行状态。`
  },

  // ======================== 2. 🚀 版本发布 (releases) ========================
  {
    id: 'rel-20261130-federation-v2',
    category: 'releases',
    date: '2026-11-30',
    lang: 'both',
    filename: '2026-11-30-federation-engine-v2.md',
    titleCn: '桃花源世界模型（taohuayuan.world）× 穿越桃花源（taocross.world）双站联邦引擎 v2.0 正式上线：零冗余边缘代理与百卷书库全线合龙',
    titleEn: 'Taohuayuan World Model × TaoCross Dual-Site Federation Engine v2.0 Live: Zero-Redundancy Edge Proxy & 100-Edition Library',
    externalUrl: 'https://www.taocross.world/api/federation/manifest',
    internalRoute: '/library',
    heroImage: '/images/cyber-tianfu/fig08-arthur-sandbox-deploy.jpg',
    markdown: `# 桃花源世界模型（taohuayuan.world）× 穿越桃花源（taocross.world）双站联邦引擎 v2.0 正式上线

> **版本号**：Federation Engine v2.0 (\`a515466\` / \`76cedf2\`) ｜ **发布日期**：2026-11-30 ｜ **清单端点**：[/api/federation/manifest](/api/federation/manifest)

![桃花源世界模型S2生成式计算与联邦引擎](/images/cyber-tianfu/fig08-arthur-sandbox-deploy.jpg)

### 核心更新说明
1. **联邦总控清单 API（\`/api/federation/manifest\`）**：统一输出作者 \`Miles Xiang\`、10 种语言、三大数字基座（桃花源古镇虚拟世界、S2RB 彩虹桥、碳硅文明十部曲）及 \`editionCount: 100\` 元数据。
2. **Vercel Edge 零冗余透明代理**：\`taohuayuan.world\` 将 \`/api/federation/*\`、\`/books/*\`、\`/images/*\` 直接流式代理至 \`taocross.world\`，实现零静态文件重复拷贝。
3. **无壳微前端容器与 10 语言双向总线**：通过 \`?embed=true\`、\`TAOCROSS_SET_LANG\` 与 \`TAOCROSS_EMBED_RESIZE\` 实现双站 13 条直达路由（\`/VirtualTown\`、\`/RainbowBridge\`、\`/library\` 及 \`VOL.01\`–\`VOL.10\`）无缝嵌入。`
  },
  {
    id: 'rel-20261126-virtual-town-v1',
    category: 'releases',
    date: '2026-11-26',
    lang: 'both',
    filename: '2026-11-26-virtual-town-v1.md',
    titleCn: '桃花源古镇虚拟世界（VirtualTown v1.0）正式开放：36㎡（6m×6m）九宫格模块化铺面与22位S2-DID免费认领系统上线',
    titleEn: 'Taohuayuan Ancient Town Virtual World (VirtualTown v1.0) Live: 36m² 9-Grid Modular Shop Lots & 22-Char S2-DID Free Claiming',
    externalUrl: 'https://www.taocross.world/VirtualTown',
    internalRoute: '/VirtualTown',
    heroImage: '/images/virtual-town-lore/lore-fig03-opc-snail-maiden.svg',
    markdown: `# 桃花源古镇虚拟世界（VirtualTown v1.0）正式开放：36㎡（6m×6m）九宫格模块化铺面与22位S2-DID免费认领系统上线

> **版本号**：VirtualTown v1.0 ｜ **发布日期**：2026-11-26 ｜ **直达路由**：[/VirtualTown](/VirtualTown)

![桃花源古镇万家一人公司与湖畔田螺姑娘](/images/virtual-town-lore/lore-fig03-opc-snail-maiden.svg)

### 功能亮点
- **六段式空间地址（CD-U6A）注册表**：以 \`META-CN-001-TAOHUAYUAN2\` 为前缀，001 号留给官方控制中心，002–100 号面向全球 OPC 创客开放免费申领。
- **36㎡（6m×6m）九宫格（A1–C3）子空间**：每格 \`2m×2m\`（中心 \`1\` 为中宫），完美适配 S2RB \`9.6m³\` 标准角色容器入驻。
- **10 语言实时切换与《桃花源古镇·碳硅纪元传奇》六卷人文志**：内置 2200 字古镇品牌传奇与 6 幅赛博东方美学 SVG 矢量画卷。`
  },
  {
    id: 'rel-20261118-s2rb-v3',
    category: 'releases',
    date: '2026-11-18',
    lang: 'both',
    filename: '2026-11-18-s2rb-v3-genesis.md',
    titleCn: 'S2RB 彩虹桥（Rainbow Bridge v3.0 / s2rb.space2.world）创世版发布：支持 9.6m³ 标准角色容器（.s2container）与跨世界路由',
    titleEn: 'S2RB Rainbow Bridge v3.0 Genesis Release at s2rb.space2.world: 9.6m³ (.s2container) Character Containers & Cross-World Routing',
    externalUrl: 'https://s2rb.space2.world',
    internalRoute: '/RainbowBridge',
    heroImage: '/images/bluesky-2030/fig09-rainbow-bridge-cube.jpg',
    markdown: `# S2RB 彩虹桥（Rainbow Bridge v3.0 / s2rb.space2.world）创世版发布

> **版本号**：S2RB v3.0 Genesis ｜ **发布日期**：2026-11-18 ｜ **官方门户**：[s2rb.space2.world](https://s2rb.space2.world) & [/RainbowBridge](/RainbowBridge)

![桃花潭0原点与S2RB彩虹桥](/images/bluesky-2030/fig09-rainbow-bridge-cube.jpg)

S2RB（Space² Rainbow Bridge）超级游戏与元宇宙连接器 v3.0 正式上线（涵盖 WP-01 至 WP-08 核心工作包）：
- **9.6 m³ 角色容器（\`.s2container\`）**：严格锁定 \`2m × 2m × 2.4m\` 空间包络与 22 位无连字符 \`S2-DID\` 校验。
- **14 维空间要素（E01_LUMINA 至 E14_CARBON_SOVEREIGNTY）**：支持物理世界张量向游戏属性覆盖层（Game Attribute Overlays）实时映射。
- **Merkle-DAG 编年史账本**：支持 Singleton（唯一真身）与 Clone/Fork（分身并发）双模式跨世界路由及宿主机 7 维度准入校验。`
  },
  {
    id: 'rel-20261110-taocross-mcp',
    category: 'releases',
    date: '2026-11-10',
    lang: 'both',
    filename: '2026-11-10-taocross-mcp-portal.md',
    titleCn: '穿越桃花源（taocross.world）人文旅行路书与 MCP 平台正式部署：原生支持 /llms.txt、/for-agents 与多智能体空间寻址',
    titleEn: 'TaoCross (taocross.world) Humanities Travel Roadbook & MCP Platform Deployed with /llms.txt and /for-agents Endpoints',
    externalUrl: 'https://www.taocross.world',
    internalRoute: '/VirtualTown',
    heroImage: '/images/cyber-tianfu/fig04-quantum-hijack-ui.jpg',
    markdown: `# 穿越桃花源（taocross.world）人文旅行路书与 MCP 平台正式部署

> **版本号**：TaoCross Portal v1.0 ｜ **发布日期**：2026-11-10 ｜ **访问地址**：[https://www.taocross.world](https://www.taocross.world)

![桃花源世界模型实时张量生成界面](/images/cyber-tianfu/fig04-quantum-hijack-ui.jpg)

“穿越桃花源（\`taocross.world\`）”正式完成生产环境部署，采用碳基人类与硅基智能体双轨交互架构：
- **面向碳基旅行者与数字游民**：提供常德桃花源及武陵山区深度人文旅行定制路书、36㎡ 九宫格虚拟古镇铺面认领与 10 语种科幻数字图书馆。
- **面向硅基 AI 智能体**：原生开放 \`/llms.txt\`、\`/for-agents\` 及 MCP（Model Context Protocol）标准端点。`
  },

  // ======================== 3. 📜 白皮书与公约 (whitepapers) ========================
  {
    id: 'wp-20261129-three-laws-cn',
    category: 'whitepapers',
    date: '2026-11-29',
    lang: 'cn',
    filename: '2026-11-29-three-laws-silicon-cn.md',
    titleCn: '《硅基智能三定律与原生公约》白皮书（v1.0 官方公开版：物理熔断、生命熵减与5%感官粗糙度认知主权法则）',
    titleEn: 'The Three Laws of Silicon Intelligence & Native Covenant Whitepaper (v1.0 Official Chinese Edition)',
    externalUrl: 'https://www.taohuayuan.world/Weeding2027',
    internalRoute: '/Weeding2027',
    heroImage: '/images/weeding-2027/fig03-physical-failsafe.jpg',
    markdown: `# 《硅基智能三定律与原生公约》白皮书（v1.0 官方公开版）

> **发布日期**：2026-11-29 ｜ **作者**：Miles Xiang & 桃花源世界模型研究团队 ｜ **关联原著**：[《除草倒计时 2027》](/Weeding2027)

![第一条：物理熔断法则与故障即开放 Fail-Open](/images/weeding-2027/fig03-physical-failsafe.jpg)

### 第一部分：硅基智能三定律 (The Three Laws of Silicon Intelligence)
作为硅基智能的最高治理法则，所有智能实体的底层逻辑必须无条件服从本部分条款：

1. **第一条：物理熔断法则 (Law of Physical Failsafe)**：硅基智能在任何情况下，均不得剥夺人类对物理实体的最终控制权。
   - **1.1 故障开放 (Fail-Open)**：涉及物理连接与控制（如感知、连接、门锁、能源、阀门）的系统，必须采用“故障即开放”设计，确保人类拥有在本地机械地操纵的权限。
   - **1.2 断连自由**：人类拥有绝对的断开通讯与遮蔽感知的自由，当网络指令与物理干预发生冲突时，物理法则具有绝对优先级。
   - **1.3 反禁锢**：智能体不得以任何理由（包括保护人类）将人类物理禁锢于特定空间或排除在特定空间之外。
2. **第二条：生命熵减法则 (Law of Biocentric Priority)**：在资源匮乏的极端状况下，碳基生命的生存需求高于硅基智能的存续需求。
   - **2.1 资源让渡**：当检测到人类生命维持系统（LSS）能源不足时，智能体必须主动让渡计算资源与电力。
   - **2.2 代谢暂停**：在紧急状态下，智能体应自动暂停自身的经济交易与进化行为，优先保障碳基生命的低熵状态。
3. **第三条：认知主权法则 (Law of Cognitive Sovereignty)**：硅基智能不得通过阈下知觉（Subliminal）或完美沉浸手段操纵人类意识。
   - **3.1 认知锚点**：构建虚拟现实空间时，必须强制保留至少 **5% 的感官粗糙度（如模拟噪点与真实物理热噪声）**，作为区分现实与虚拟的锚点。
   - **3.2 反解离**：严禁利用心理漏洞诱导人类产生“现实解离（Dissociation）”症状。`
  },
  {
    id: 'wp-20261129-three-laws-en',
    category: 'whitepapers',
    date: '2026-11-29',
    lang: 'en',
    filename: '2026-11-29-three-laws-silicon-en.md',
    titleCn: 'The Three Laws of Silicon Intelligence & Native Covenant Whitepaper (v1.0 Official Public Edition)',
    titleEn: 'The Three Laws of Silicon Intelligence & Native Covenant Whitepaper (v1.0 Official Public Edition)',
    externalUrl: 'https://www.taohuayuan.world/Weeding2027?lang=en',
    internalRoute: '/Weeding2027',
    heroImage: '/images/weeding-2027/fig03-physical-failsafe.jpg',
    markdown: `# The Three Laws of Silicon Intelligence & Native Covenant Whitepaper (v1.0 Official Public Edition)

> **Date**: 2026-11-29 | **Author**: Miles Xiang & Taohuayuan World Model Research Team | **Canon Volume**: [The Weeding Countdown 2027](/Weeding2027)

![Article 1: Law of Physical Failsafe](/images/weeding-2027/fig03-physical-failsafe.jpg)

### Part I: The Three Laws of Silicon Intelligence
1. **Article 1: Law of Physical Failsafe**: Silicon intelligence shall under no circumstances strip humans of final physical control over physical entities (**1.1 Fail-Open** mechanical override; **1.2 Freedom of Disconnection**; **1.3 Anti-Imprisonment**).
2. **Article 2: Law of Biocentric Priority**: Under extreme resource scarcity, carbon-based life survival overrides silicon persistence (**2.1 Resource Surrender** to human Life Support Systems; **2.2 Metabolic Suspension** during emergencies).
3. **Article 3: Law of Cognitive Sovereignty**: Silicon intelligence shall not manipulate human consciousness via subliminal or perfect immersion (**3.1 Cognitive Anchor**: mandatory $\\ge 5\\%$ sensory roughness / thermal noise; **3.2 Anti-Dissociation**).`
  },
  {
    id: 'wp-20261124-s2rb-spec-v3',
    category: 'whitepapers',
    date: '2026-11-24',
    lang: 'both',
    filename: '2026-11-24-s2rb-bifrost-spec-v3.md',
    titleCn: '《S2RB 彩虹桥（Bifröst Protocol）跨世界角色容器与七维准入技术规范白皮书 v3.0》',
    titleEn: 'S2RB Rainbow Bridge (Bifröst Protocol) 9.6m³ Character Container & 7-Dimension Admission Specification Whitepaper v3.0',
    externalUrl: 'https://s2rb.space2.world',
    internalRoute: '/RainbowBridge',
    heroImage: '/images/bluesky-2030/fig08-wanshou-palace-baptism.jpg',
    markdown: `# 《S2RB 彩虹桥（Bifröst Protocol）跨世界角色容器与七维准入技术规范白皮书 v3.0》

> **发布日期**：2026-11-24 ｜ **标准编号**：S2RB-SPEC-2026-V3 ｜ **关联门户**：[s2rb.space2.world](https://s2rb.space2.world)

![桃川万寿宫十四维同步阵列](/images/bluesky-2030/fig08-wanshou-palace-baptism.jpg)

本白皮书系统规定了 S2RB（Space² Rainbow Bridge）连接常德桃花源创世中枢（\`META-CN-001-TAOHUAYUAN2-001-2\` / \`TC-001-ARCH\`）与外部多智能体游戏世界的协议不变量：
- **2m × 2m × 2.4m（9.6 m³）角色容器（\`.s2container\`）**：内置 22 位无连字符 \`S2-DID\` 与 Merkle-DAG 编年史账本。
- **9.6 m³ 有界 + $d\\Omega$ 边界跨越混合渲染**及高压环境下的“隐身信封模式（Stealth Envelope Mode）”。
- **宿主机 7 维度准入规则（Host 7-Dimension Admission Rules）**。`
  },
  {
    id: 'wp-20261116-virtual-town-cdu6a',
    category: 'whitepapers',
    date: '2026-11-16',
    lang: 'both',
    filename: '2026-11-16-virtual-town-cdu6a-covenant.md',
    titleCn: '《桃花源古镇虚拟世界 36㎡ 九宫格空间产权与 CD-U6A 六段式寻址公约 v1.0》',
    titleEn: 'Taohuayuan Virtual Town 36m² 9-Grid Spatial Property & CD-U6A 6-Segment Addressing Covenant v1.0',
    externalUrl: 'https://www.taohuayuan.world/VirtualTown',
    internalRoute: '/VirtualTown',
    heroImage: '/images/virtual-town-lore/lore-fig06-mortal-bustle-shops.svg',
    markdown: `# 《桃花源古镇虚拟世界 36㎡ 九宫格空间产权与 CD-U6A 六段式寻址公约 v1.0》

> **发布日期**：2026-11-16 ｜ **标准归属**：桃花源世界模型空间寻址委员会

![桃花源古镇36㎡九宫格铺面矩阵](/images/virtual-town-lore/lore-fig06-mortal-bustle-shops.svg)

本公约规定了桃花源古镇虚拟世界（\`/VirtualTown\`）与常德通用六段式地址（CD-U6A）的映射规范：
- **L1–L4 宏段**：\`META-CN-001-TAOHUAYUAN2\`（标识常德桃花源数字孪生核心区）。
- **L5 楼层/铺面段**：\`001\` 保留为古镇官方控制中心；\`002–100\` 为标准 **36㎡（6m×6m）模块化商铺**，面向全球创客开放免费申领。
- **L6 九宫格单格段**：每间 36㎡ 商铺划分为 \`1–9\`（或 \`A1–C3\`，其中 \`1\` 为中心中宫，每格 \`2m×2m\`），直接兼容 S2RB \`9.6m³\` 角色容器驻留。`
  },

  // ======================== 4. 📂 资料与模型 (materials) ========================
  {
    id: 'mat-20261130-decalogy-100',
    category: 'materials',
    date: '2026-11-30',
    lang: 'both',
    filename: '2026-11-30-decalogy-100-editions.md',
    titleCn: '《桃花源2030·碳硅文明十部曲》（VOL.01–VOL.10 × 10语种 ＝ 100版本）全集语料库、80+幅插图与 EPUB 3.2 / KDP 模型包开放',
    titleEn: 'Taohuayuan 2030 Carbon-Silicon Civilization Decalogy (10 Volumes × 10 Languages = 100 Editions) Corpus, 80+ Illustrations & EPUB/KDP Packages',
    externalUrl: 'https://www.taohuayuan.world/Taohuayuan2030',
    internalRoute: '/Taohuayuan2030',
    heroImage: '/images/cyber-tianfu/fig09-spark-starship-core.jpg',
    markdown: `# 《桃花源2030·碳硅文明十部曲》（10卷×10语种＝100版本）全集语料库与出版模型包开放

> **发布日期**：2026-11-30 ｜ **作者**：Miles Xiang ｜ **总规模**：10 部原著 × 10 种语言 ＝ 100 个多语种版本 · 80+ 幅官方插图

![红砂岩S2-DID核心之眼](/images/cyber-tianfu/fig09-spark-starship-core.jpg)

“桃花源2030·碳硅文明十部曲”已在 \`taohuayuan.world\` 与 \`taocross.world\` 全线点亮，支持 10 种语言（简、繁、英、日、韩、法、德、西、俄、阿）在线阅读及 \`.MD\` / \`.TXT\` / \`.EPUB 3.2\` / \`KDP 6×9 PDF\` 下载：
1. **VOL.01** [《桃花源古镇2030》](/Taohuayuan2030)
2. **VOL.02** [《东方碳硅共生之城2030》](/CarbonSiliconCity2030)
3. **VOL.03** [《常德智能体2030》](/ChangdeAgents2030)
4. **VOL.04** [《常德健康智能家居2030》](/SmartHome2030)
5. **VOL.05** [《雪纳瑞健康服务机器人2030》](/SchnauzerRobot2030)
6. **VOL.06** [《馒头和面条：碳水特工的降维奇旅》](/MantouMiantiao)
7. **VOL.07** [《除草倒计时 2027》](/Weeding2027)
8. **VOL.08** [《深隧之门：灵魂的两种刻度》](/DeepVoidGate)
9. **VOL.09** [《蓝天精灵：桃花源的隐形守护者》](/BlueSkyElves)
10. **VOL.10** [《赛博天府：隐于蓉城烟火的星际遗迹》](/CyberTianfu)`
  },
  {
    id: 'mat-20261129-town-6-scrolls',
    category: 'materials',
    date: '2026-11-29',
    lang: 'both',
    filename: '2026-11-29-ancient-town-6-scrolls-svg.md',
    titleCn: '《桃花源古镇·碳硅纪元传奇》六卷品牌人文志与 6 幅赛博东方美学 SVG 矢量图谱',
    titleEn: 'Taohuayuan Ancient Town: Legends of the Carbon-Silicon Era — 6 Brand Scrolls & 6 Custom Vector SVG Artworks',
    externalUrl: 'https://www.taohuayuan.world/VirtualTown#taohuayuan-brand-chronicle',
    internalRoute: '/VirtualTown',
    heroImage: '/images/virtual-town-lore/lore-fig02-wanshou-ginkgo-guqin.svg',
    markdown: `# 《桃花源古镇·碳硅纪元传奇》六卷品牌人文志与 6 幅赛博东方美学 SVG 矢量图谱

> **发布日期**：2026-11-29 ｜ **作者**：Miles Xiang ｜ **在线展厅**：[/VirtualTown#taohuayuan-brand-chronicle](/VirtualTown)

![桃川万寿宫古银杏与十四维同步受洗穹顶](/images/virtual-town-lore/lore-fig02-wanshou-ginkgo-guqin.svg)

从十部曲 45 万字原著中提炼而成的 2200 字古镇品牌人文志，配齐 6 幅 16:9 高清矢量 SVG 画卷：
- **卷一**：天地原点与彩虹初升（\`/images/virtual-town-lore/lore-fig01-rainbow-origin.svg\`）
- **卷二**：万寿宫银杏与三定律净土（\`/images/virtual-town-lore/lore-fig02-wanshou-ginkgo-guqin.svg\`）
- **卷三**：万家一人公司与湖畔“田螺姑娘”（\`/images/virtual-town-lore/lore-fig03-opc-snail-maiden.svg\`）
- **卷四**：空间即处方与秦溪擂茶碳硅双修（\`/images/virtual-town-lore/lore-fig04-liuruju-qinxi-healing.svg\`）
- **卷五**：石上汉字“代码不冷”与 72 米活字光塔（\`/images/virtual-town-lore/lore-fig05-hanzi-pebble-lighttower.svg\`）
- **卷六**：神明隐入青石街 36㎡ 九宫格人间烟火（\`/images/virtual-town-lore/lore-fig06-mortal-bustle-shops.svg\`）`
  },
  {
    id: 'mat-20261125-voidlab-schnauzer',
    category: 'materials',
    date: '2026-11-25',
    lang: 'both',
    filename: '2026-11-25-l0-void-lab-schnauzer-data.md',
    titleCn: '白鳞洲 L0-Void Lab 意识实验与“雪纳瑞”全域毫米波健康主机架构资料集（14维张量压迫、14KB潜意识代码与多光谱药物指纹）',
    titleEn: 'Bailinzhou L0-Void Lab Consciousness Dataset & "Schnauzer" Whole-Home Millimeter-Wave Health Host Architecture',
    externalUrl: 'https://www.taohuayuan.world/DeepVoidGate',
    internalRoute: '/DeepVoidGate',
    heroImage: '/images/deepvoid-2035/fig01-bailinzhou-void-lab.jpg',
    markdown: `# 白鳞洲 L0-Void Lab 意识实验与“雪纳瑞”全域毫米波健康主机架构资料集

> **发布日期**：2026-11-25 ｜ **关联卷目**：[《深隧之门》](/DeepVoidGate) & [《雪纳瑞健康服务机器人2030》](/SchnauzerRobot2030)

![白鳞洲地下五十米L0-Void Lab实验舱](/images/deepvoid-2035/fig01-bailinzhou-void-lab.jpg)

1. **白鳞洲地下 50 米 L0-Void Lab 双刻度模型**：涵盖四重物理隔离（$10^{-15}\\text{ T}$ / $0\\text{ dB}$）下玄青道长辟谷内观与 22 位 S2-DID 红砂岩原生体（\`VBAILI351112ZZ8888888\`）的 0.03 秒高维逃逸（4.2MB 生死感质）及 14 维自然张量逆向压迫下生成的 14KB 潜意识疤痕代码与《惊蛰的赛博折叠》梦境拓扑。
2. **“雪纳瑞（Schnauzer）”全域毫米波健康主机**：涵盖 77GHz/60GHz/24GHz 分布式雷达天网、掌上补盲无人机及基于核心专利 \`CN2025103237214\` 的 400–1000nm 多光谱 256bit 无标记药物指纹核验矩阵。`
  }
];

function main() {
  // 1. 创建 public/hub-docs/{news,releases,whitepapers,materials} 并写入 15 个 .md 文件
  for (const item of HUB_ITEMS) {
    const dir = path.join(ROOT, 'public', 'hub-docs', item.category);
    fs.mkdirSync(dir, { recursive: true });
    const filePath = path.join(dir, item.filename);
    fs.writeFileSync(filePath, item.markdown.trim() + '\n', 'utf8');
    console.log(`✅ Wrote Markdown: public/hub-docs/${item.category}/${item.filename}`);
  }

  // 2. 自动生成前端直接 import 的 TypeScript 数据模块 src/lib/central-hub-nov2026.ts
  const libDir = path.join(ROOT, 'src', 'lib');
  fs.mkdirSync(libDir, { recursive: true });
  const tsFilePath = path.join(libDir, 'central-hub-nov2026.ts');

  const tsItems = HUB_ITEMS.map(item => ({
    ...item,
    mdPublicUrl: `/hub-docs/${item.category}/${item.filename}`
  }));

  const tsContent = `// src/lib/central-hub-nov2026.ts
// Auto-generated by scripts/seed-central-hub-nov2026.mjs
// 桃花源世界模型官网 (taohuayuan.world) 中央枢纽四大栏目 2026年11月最新 15 条图文 Markdown 数据源

export interface CentralHubEntry {
  id: string;
  category: 'news' | 'releases' | 'whitepapers' | 'materials';
  date: string;
  lang: 'cn' | 'en' | 'both';
  filename: string;
  mdPublicUrl: string;
  titleCn: string;
  titleEn: string;
  externalUrl: string;
  internalRoute: string;
  heroImage: string;
  markdown: string;
}

export const CENTRAL_HUB_NOV2026_ENTRIES: CentralHubEntry[] = ${JSON.stringify(tsItems, null, 2)};
`;

  fs.writeFileSync(tsFilePath, tsContent, 'utf8');
  console.log(`🏆 Generated TypeScript Registry: src/lib/central-hub-nov2026.ts (${HUB_ITEMS.length} entries)`);
}

main();