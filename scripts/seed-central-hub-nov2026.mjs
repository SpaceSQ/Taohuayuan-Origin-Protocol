// scripts/seed-central-hub-nov2026.mjs
// 在 SpaceSQ/Taohuayuan-Origin-Protocol (taohuayuan.world) 仓库中运行：
// 自动创建 public/hub-docs/{news,releases,whitepapers,materials}/ 并写入 15 个图文 .md 文件及 src/lib/central-hub-nov2026.ts

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

const HUB_ITEMS = [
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