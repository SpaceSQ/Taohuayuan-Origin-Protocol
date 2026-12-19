# S2-JEPA 开源物理 AI 三大标准沙盒技术规范与 RobotZero 开源登记公约（V1.0）

**联合发布机构**：桃花源世界模型（`taohuayuan.world`） × 机器人零号 RobotZero（`https://www.robot0.com`）  
**版本编号**：`S2-OPEN-SANDBOX-SPEC-v1.0` ｜ **发布日期**：2026-12-17  
**开源许可证**：`Apache-2.0` + **S2 开源物理 AI 登记互惠条款（S2 Open Physical AI Registry Clause）**  
**官方登记入口**：`https://www.robot0.com/sandboxes`（支持网页登记与智能体 `POST https://www.robot0.com/api/inquiry` 免验证码直连登记）

## 一、 战略定位：物理 AI 时代的“三大标志性基准试验场”

大语言模型（LLM）依靠百亿文本语料与 MMLU / GSM8K 等符号题库完成迭代；而**物理 AI 模型（Physical AI Model，如 `S2-JEPA / S2-PAM-Core`、具身世界模型、VLA 与多物理场强化学习模型）**真正走向真实世界，必须跨越**非视觉热力学不可观测、全同外观物体表征简并、跨空间边界通量突变，以及极端封闭生态生命维持**四大硬核物理鸿沟。

为此，团队对前期已验证的三套空间应用工程原型（`S2-SWM 4㎡空间测试仪`、`AI集装箱`、`穿越火星 Cross Mars`）进行**面向物理 AI 模型训练、推演、湿实验校准与试运行的第一性原理重构**——剥离全部 C 端商业付费墙与纯装饰交互层，提炼并强化底层有限体积守恒方程、毫米波去幻觉边界与 L0 物理安全熔断，正式开源推出 **`S2-JEPA Open Sandbox Suite (S2-Bench v1.0)` 三大标志性物理 AI 沙盒**。

| 核心维度 | 沙盒一：4㎡ 测试实验室 (`S2-Lab-4m2`) | 沙盒二：20英尺普柜 AI集装箱 (`S2-Container-20GP`) | 沙盒三：36㎡ 火星基地 (`S2-Mars-36m2`) |
| :--- | :--- | :--- | :--- |
| **空间几何尺度** | $2.0\times 2.0\times 2.4\text{ m} = 9.6\text{ m}^3$（1 个原子 $\Omega(0)$ SSSU） | 外廓 $6058\times 2438\times 2591\text{ mm}$，净空 $5900\times 2350\times 2390\text{ mm} \approx 33.14\text{ m}^3$ | $6.0\times 6.0\text{ m} = 36\text{ m}^2$（$3\times 3 = 9$ 个同构 SSSU，三层穹顶至 $+9.6\text{ m}$） |
| **寻址与身份锚定** | `CD-U6A` 六段式门牌 + 22位 `S2-DID` | `(X, Y, Z)@S2-DID` **1 mm 毫米级绝对寻址** | `MSAS-6` 火星六段地址（覆盖 USGS 30 象限，`CA` 中宫锁死） |
| **核心物理张量与场** | 14维显隐全息张量（严禁 `dark_matter` 作弊通道）、20种地球气候 + 32项极端测试协议 | 毫米级 `AABB` 蓝图线框物理、6面动态 `Portal` 开孔与双箱 `Bridge` 浮力对流冲击波 | $g=3.72076\text{ m/s}^2$、$0.636\text{ kPa}$ 外压、`1碳+8硅` 闭环代谢与跨墙热/声/氧扩散 |
| **标志性基准能力** | 虚拟极限梦境推演 vs `48V/500W` 硬件双轨熔断 + **6轴湿实验残差校准（S2-RSI 中环）** | **`K=5` 全同药罐遮挡洗牌 100% 消歧** + **JEPA×TDOG 350mm 触觉视界动态升维** | `±2.95m` 高透防辐射幕墙去幻觉、**隔墙 MOXIE 漏氧反演** + `1→9→49→121` 户联建边界切换 |
| **上游开源工程源** | `https://github.com/SpaceSQ/s2-swm` | `AI Container` 本地优先毫米级容器引擎 | `https://github.com/SpaceSQ/CrossMars` |

## 二、 三大沙盒面向物理 AI 模型的核心改造与数学规范

### 2.1 沙盒一：4㎡ 原子多物理场与湿实验校准实验室（`S2-Lab-4m2`）

1. **严格物理可观测边界（`DarkMatterExcludedError`）**：任何试图在状态或校准输入中夹带不可观测隐变量（`dark_matter`）的模型调用将被底层直接熔断拒绝，确保世界模型仅凭真实多模态供给推理。
2. **虚拟反事实极限推演与 `routeToHardware` 双轨物理安全分流**：
   - 在潜空间推演轨（Virtual Dreaming Track），温度允许覆盖 $[-200^\circ\text{C}, +3000^\circ\text{C}]$、重力加速度覆盖 $[0, 980]\text{ m/s}^2$，支持 `STD-15`（强电磁静默 `-108 dBm` + `2 Lux` 盲导）、`STD-21`（`106 kPa / 130 dB / 11.2G` 冲击波）、`STD-31`（火星舱）与 `STD-32`（月夜真空）等 32 项极端标准协议。
   - 在物理硬件下发轨（Physical Actuation Track），`48 V / 500 W` 仪器总线强制锁死热输出 $\le 45.0^\circ\text{C}$、$\text{CO}_2 \le 1500\text{ ppm}$（`0.0015`），并将触电接触类（`STD-16..20`）与辐射/冲击/腐蚀气体类（`STD-15, 21..25`）硬锁定为 `INFERENCE_ONLY_BLOCKED`。
3. **具身机体损伤积分与 S2-RSI 中环湿实验校准（`calibrate_wet_lab`）**：
   - 内置 `RobotDamageIntegrator` 实时积分高温过载（$>80^\circ\text{C}$）、高湿短路（$>85\%\text{ RH}$）、射频致盲（$\le -100\text{ dBm}$）与高过载力矩衰减（$\ge 10\text{G}$），并计算语音信噪比 $\text{SNR}_{\text{speech}} = 65 - L_{\text{dB}} - 6\cdot\mathbb{I}(\text{RH}\ge 95\%)$。
   - 提供 6 轴湿实验实测校准算子 $\Delta_{\text{cal}} = \frac{1}{M}\sum_{m=1}^M (y_{\text{measured}}^{(m)} - y_{\text{indicated}}^{(m)})$，在不污染虚拟守恒律的前提下完成 `S2-RSI` 中环物理残差闭环，防止合成数据自训练坍缩。

### 2.2 沙盒二：20英尺普柜 33.14m³ 毫米级可重构微世界与多箱联通沙盒（`S2-Container-20GP`）

1. **ISO 20GP 毫米级壳体几何与点寻址**：外包络严格锚定 $6058 \times 2438 \times 2591\text{ mm}$；扣除对称波纹钢壁与底梁厚度偏移 $O_{\text{int}} = (79, 44, 100)\text{ mm}$，内部有效净空域为 $X \in [79, 5979]\text{ mm}, Y \in [44, 2394]\text{ mm}, Z \in [100, 2490]\text{ mm}$（净尺寸 $5900 \times 2350 \times 2390\text{ mm} = 33.1374\text{ m}^3$）。箱内任一实体通过 `(X, Y, Z)@S2-DID` 精确到 $1\text{ mm}$ 寻址。
2. **六面动态传送门（`Portal`）与多箱桥接（`Bridge`）孔口浮力对流方程**：
   - 支持在 `+X, -X, +Y, -Y, +Z, -Z` 任一箱面开启矩形连接口，将两个不同微气候的 20GP 集装箱（如 $36^\circ\text{C} / 78\%\text{ RH}$ 算力育苗箱与 $14^\circ\text{C} / 32\%\text{ RH}$ 冷链箱）瞬间物理拼接。
   - 沙盒按温差浮力孔口交换流速 $v_{\text{exch}} \approx 0.22\sqrt{|\Delta T|}$ 实时解算双箱热量、湿度与气流冲击波，考核物理 AI 模型在拓扑突变瞬间的多步预测精度。
3. **`K=5` 全同药罐洗牌消歧与 `350 mm` TDOG 触觉视界动态置换**：内置 5 个光学哈希完全一致（`SHA256:IDENTICAL_WHITE_CYLINDER_90x90x140`）但内部催化温度与历史标签不同的白色试剂罐，经历空间交错洗牌后验证 `S2-DID` 世界线 100% 追踪；同时内置零质量 `Type-3` 光构架工作台，当人手或机械臂末端进入 $\le 350\text{ mm}$ 触觉视界包络时毫秒级升维为 `Type-2` 超声相控阵触觉实体（功耗同步跃升 $+45\text{ W}$）。

### 2.3 沙盒三：36㎡ 火星九宫格碳硅共生基地与百户联建极限生态沙盒（`S2-Mars-36m2`）

1. **MSAS-6 行星寻址与同构九宫格（`1 Carbon + 8 Silicon`）**：
   - 原生解析 `MARS-<Quadrangle>-<Dir2>-<Serial6>-<Callsign5>-<Slot1to9>`（覆盖 USGS 全部 30 个火星象限 `MC-01 MareBoreum` 至 `MC-30 MareAustrale`，表面重力 $3.72076\text{ m/s}^2$，外大气压 $0.636\text{ kPa}$，外温 $-63^\circ\text{C}$）。
   - $6\text{ m}\times 6\text{ m} = 36\text{ m}^2$ 基底严格由 $3\times 3 = 9$ 个标准 $9.6\text{ m}^3$ SSSU 拼装：`Slot #1 (CA)` 为受宪法保护的碳基主权核心（净空体积恒 $\ge 9.6\text{ m}^3$，`22°C / 21.3 kPa O2`），外围环绕 `#2 NN` 建筑师、`#3 NE` 水培植物学家（水回收率 $\ge 96\%$）、`#4 EE` MOXIE 制氧工程师（`<8 kPa` 自动激活 `360s` 应急氧池）、`#5 SE` 能源管家、`#6 SS` 双门气闸卫士、`#7 SW` 辐射洗消医官、`#8 WW` UWB/77GHz 领航员与 `#9 NW` Merkle 联建档案官。
2. **高透防辐射玻璃幕墙去幻觉与隔墙故障反演**：
   - 基地四周 `X, Y = ±2.95 m` 处架设超清防辐射玻璃幕墙（可见光透过率 $T_{\text{opt}}=0.78$，77GHz 射频反射率 $R_{\text{rf}}=0.92$）。纯视觉相机将穿透幕墙看到 $420\text{ m}$ 外的水手号峡谷悬崖而产生致命幻觉，而 `S2-HAL` 通过 $|D_{\text{opt}} - D_{\text{rf}}| > 0.35\text{ m}$ 在亚毫秒内完成刚性边界锁定。
   - 当 `Slot #4 (EE)` 发生隔墙 MOXIE 阀门微漏氧或 `Slot #5 (SE)` 发生电池温升时，模型仅凭传至 `Slot #1 (CA)` 的 `-28 dB` 衰减超声嘶鸣与微氧压梯度即可反演故障源并触发自愈。
3. **`NeighborCoBuildPact` 百户联建边界算子切换与原货币零带入铁律**：签署双边加密契约（`S2MARS-XXXXX-XXXX`）后，外墙从不透水诺伊曼绝热边界（$\kappa_{\text{wall}}=0$）平滑切换为联建共享连廊连续性边界（$\kappa_{\text{wall}}=1$），支持 `1 → 9 → 49 → 121` 户（最大 $4,356\text{ m}^2$ / $871,200\text{ m}^3$）集群扩展，且全程硬编码校验 `imported_currency_amount == 0.0`。

## 三、 开源免费共享原则与 RobotZero 项目登记制度

本套三大沙盒面向全球高校实验室、AI 大模型平台、具身机器人企业与开源开发者 **100% 免费开放使用**，同时确立以下两项不可分割的治理准则：

1. **开源互惠与物理安全底线原则**：
   - 任何调用、修改、扩展本三大沙盒的物理 AI 模型评测基准、环境适配器与公开论文，均须保留 `Apache-2.0` 开源声明及对桃花源世界模型（`taohuayuan.world`）与机器人零号（`https://www.robot0.com`）的署名；
   - 严禁篡改或绕过沙盒内置的 `L0 硅基智能三定律` 硬件安全熔断（`45°C / 1500ppm CO2 / 48V 500W` 限幅、`Slot #1 >= 9.6 m³` 碳基主权净空及原货币零带入锁）。
2. **向 RobotZero（`www.robot0.com`）进行项目信息登记**：
   - 除官方预注册的 `S2-JEPA (RZ-SBX-GENESIS-0001)` 外，任何外部物理 AI 模型团队在正式运行基准评测或发布对比结果前，须向 **RobotZero 开源物理 AI 沙盒登记中心（`https://www.robot0.com/sandboxes`）** 登记机构名称、联系人、邮箱、项目/模型名称、技术范式、开源仓库地址与拟调用的沙盒列表；
   - 开发者既可在 `https://www.robot0.com/sandboxes` 网页表单一键提交并即时下载 `s2_sandbox_registration.json` 凭证，也可直接在终端运行一行命令完成免验证码直连登记：

```bash
python3 s2_jepa_sandbox_suite.py \
  --register \
  --org "Your Lab or Company" \
  --contact "Lead Author" \
  --email "team@yourdomain.org" \
  --project "Your-Physical-AI-Project" \
  --model "Your-Model-v1" \
  --paradigm "WorldModel-VLA" \
  --repo "https://github.com/your-org/your-model" \
  --submit-online
```
