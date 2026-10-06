# Hertls Icon Drawing System / Hertls 图标绘制规范

> 本文档定义 **Hertls 功能性图标的视觉绘制、AI 生成、审核与交付规则**。  
> 它不是运行时 API 规范，也不替代 `HERTLS_ICON_SPEC.md`、源 SVG、Catalog 或校验脚本。

**Version:** 3.4  
**Status:** Active authoring specification  
**Canvas:** 24 × 24  
**Icon weights:** `thin / light / regular / bold / fill / duotone`  
**Primary authoring path:** `scripts/author/` geometry definitions → source SVG → catalog → generated packages

---

## 0. 文档定位 / Document Role

Hertls 已经有完整的技术实现，因此绘制规范必须服从真实仓库，而不是另起一套规则。

### 0.1 Source of Truth 按职责拆分

Hertls 有两个必须区分的集合：

```text
Desired Set      = 输入文档要求最终存在的 icon 名称
Implemented Set  = 仓库当前已经实现的 icon / brand 资产
```

按职责区分：

| 层级 | Source of truth | 负责内容 |
|---|---|---|
| 全局分类规划 | `docs/library-taxonomy-icon.md` | 一级领域、边界、未来文档路线；不直接进入 Desired Set |
| 自动扩展执行规范 | `docs/spec-icon-library-expansion.md` | Agent 如何盘点完成度、选择下一领域、补齐资产并接入网站 |
| **需求输入 / Desired Set** | 已显式注册的 `docs/library-<domain>-icon.md` | 要绘制哪些 icon、名称、分类层级；不含 `library-taxonomy-icon.md` |
| 绘制规范 | `docs/spec-icon-drawing-system.md` | 这些 icon 应该怎样设计、生成和 Review |
| Authoring geometry | `scripts/author/` | 可维护的几何定义与六 weight 生成 |
| 已实现图形 | `icons/<name>/<weight>.svg` | 当前最终 functional SVG geometry |
| 品牌资产 | `brands/<name>.svg` | 当前最终 BrandIcon asset |
| 实现索引 | `catalog/icons.json` / `catalog/brands.json` | 已实现 name、alias、metadata、taxonomy 映射 |
| 系统技术契约 | `HERTLS_ICON_SPEC.md` | weight、runtime、catalog、accessibility |
| 可执行校验 | `scripts/validate-*.mjs` 等 | 仓库真正会拒绝什么 |

**关键规则：** `catalog/icons.json` 不是“应该画哪些 icon”的需求来源。它描述当前实现状态。要画哪些 icon，必须从已显式注册的领域 `library-<domain>-icon.md` 叶子名称得到；`library-taxonomy-icon.md` 不提供 leaf Desired Set。

如果本文档与 validator / runtime 冲突，以**可执行代码与 `HERTLS_ICON_SPEC.md` 为准**，并应随后修正文档。

### 0.2 Input Documents / 输入文档模型

`docs/` 下采用 `library-<domain>-icon.md` 命名；其中只有显式注册的领域清单才是 icon 名称输入文档。`library-taxonomy-icon.md` 仅负责全局分类规划，必须排除在 Desired Set 之外：

```text
docs/
├── library-taxonomy-icon.md             # WHERE：全局领域与边界；不进入 Desired Set
├── spec-icon-library-expansion.md       # DO：Agent 如何发现缺口、补齐并接入网站
├── spec-icon-drawing-system.md          # HOW：如何绘制
├── library-admin-icon.md                # WHAT：需要哪些 Admin icon
├── library-media-icon.md                # WHAT：需要哪些 Media icon
├── library-sports-icon.md               # WHAT：需要哪些 Sports icon
├── library-home-icon.md                 # WHAT：需要哪些 Home icon
├── library-industrial-equipment-icon.md # WHAT：需要哪些 Industrial icon
└── library-brand-icon.md                # WHAT：需要哪些 Brand logo
```

输入文档的结构语义：

```text
上层 heading     = 分类 / taxonomy
中间层 grouping  = 语义组织
最里层 leaf name = 实际需要实现的 icon key
```

因此自动化流程 MUST 以 **leaf icon name** 为生产单位，而不是以段落、标题或说明文字为生产单位。

当前仓库的 `scripts/lib/taxonomy.mjs` / `scripts/sync-taxonomy.mjs` 已按各输入文档格式提取这些名称，包括 bilingual bullet、纯英文 bullet、`text` code block，以及 Admin 的 series variants。

### 0.3 规范关键词

本文使用：

- **MUST**：必须；违反会造成技术错误或系统不一致。
- **SHOULD**：应当；默认遵守，特殊图形可经 Review 例外。
- **MAY**：可选；按语义与视觉质量决定。

### 0.4 Product Positioning / 产品定位

Hertls 的目标不是做一个小型风格化 Icon Pack，而是成为一个**可信、全面、可长期扩展的综合图标网站与图标系统**，让用户能在同一个体系里选择 Admin、Media、Sports、Home、Industrial 以及未来更多领域的图标。

因此 Hertls 的视觉系统 MUST 优先满足：

```text
Authority       权威感 / 可信度
Coverage        跨领域覆盖能力
Consistency     数千枚规模下仍然统一
Recognizability 小尺寸快速识别
Neutrality      不偏向某个产品或行业品牌
Longevity       不依赖短期视觉潮流
Choice          同一用户可在大量类别和 weight 中稳定选择
```

视觉设计的优先级为：

```text
clarity
> recognizability
> consistency
> semantic accuracy
> optical quality
> personality
> decoration
```

这意味着：

- Hertls 可以有自己的性格，但不能“为了特别而特别”；
- 通用操作使用行业共识隐喻，不重新发明常见符号；
- 专业行业对象允许更丰富的识别特征，但仍要被统一几何语言约束；
- 不让 Admin 看起来像一套图标、Sports 又像另一套、Industrial 再像第三套；
- BrandIcon 保持官方身份，不用 Hertls 风格重新解释第三方 Logo。

---

# 1. Hertls 的真实模型 / Actual Icon Model

Hertls 不是“一套 2px Outline Icon”。

每个语义图标最多包含六种视觉 weight：

```text
thin      stroke-oriented, default stroke 1
light     stroke-oriented, default stroke 1.5
regular   stroke-oriented, default stroke 2
bold      stroke-oriented, default stroke 2.5
fill      independently designed silhouette
duotone   primary + secondary layered composition
```

代码中的 canonical 定义见：

- `packages/core/src/types.ts`
- `scripts/lib/svg.mjs`
- `packages/react/src/IconBase.tsx`

## 1.1 Weight 和 strokeWidth 不是同一个概念

`weight` 选择 geometry。

`strokeWidth` 是运行时 override。

因此：

```tsx
<Bell weight="bold" />
```

和：

```tsx
<Bell weight="regular" strokeWidth={2.5} />
```

**不应被视为完全相同的设计结果**。

如果粗细变化导致：

- negative space 塌陷；
- 内孔消失；
- silhouette 变形；
- join 拥挤；
- 16px 可读性下降；

则 SHOULD 使用适合目标 weight 的 geometry，而不是只机械改变 stroke。

---

# 2. 生产原则 / Production Principles

## 2.1 Claude 不自由设计风格

Claude 的默认职责：

1. 理解语义；
2. 找到现有 family / anchor；
3. 在 Hertls geometry language 内构造；
4. 优先编写 `scripts/author` definition；
5. 用现有 author pipeline 生成六个 weight；
6. 通过 review sheet 与 validator；
7. 只针对证据明确的问题修复。

不要使用：

```text
"画一个好看的 XX icon"
→ Claude 自由写 6 份 SVG
```

优先使用：

```text
Semantic spec
→ Existing family / anchor
→ Author geometry definition
→ renderIcon()
→ review sheet
→ validate
```

## 2.2 语义优先于写实

> Draw identifying features, not real-world detail.  
> 画“识别特征”，不要画“完整实物”。

24px Icon 不是 Illustration。

复杂对象优先保留 2–4 个核心识别特征。

## 2.3 Family 优先于单枚 Icon

新增变体前先判断：

```text
existing icon?
    ├─ yes → reuse
    └─ no
        ↓
same object, another name?
    ├─ yes → alias
    └─ no
        ↓
same object, another state/action?
    ├─ yes → base + modifier
    └─ no
        ↓
new recognizable silhouette?
    ├─ yes → create base icon
    └─ no  → reconsider semantic
```

---

# 3. 硬性 SVG 契约 / Enforced SVG Contract

这一节尽量与当前 validator 保持一一对应。

## 3.1 Root

所有功能图标 source SVG MUST 使用：

```svg
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
>
  ...
</svg>
```

硬规则：

```text
width   = 24
height  = 24
viewBox = "0 0 24 24"
```

## 3.2 支持的节点

当前 `IconNode` 与 parser 支持：

```text
path
circle
ellipse
line
polyline
polygon
rect
```

MUST NOT 依赖 `g`、`use`、`symbol` 等未支持节点。

## 3.3 当前 validator 禁止项

MUST NOT 出现：

```text
<script>
event handlers (on*)
<filter>
<mask>
<text>
<defs>
transform=
style=
id=
href=
url(...)
external resources
embedded raster
```

生成过程中可以用 transform 做计算，但提交 source SVG 前 SHOULD flatten。

## 3.4 Stroke weights

当前 token：

| Weight | Root / runtime default stroke |
|---|---:|
| thin | 1 |
| light | 1.5 |
| regular | 2 |
| bold | 2.5 |

Stroke family SHOULD 使用：

```svg
fill="none"
stroke="currentColor"
stroke-linecap="round"
stroke-linejoin="round"
```

不要在 child node 上单独设置 `stroke-width`；当前 validator 会拒绝 stroke weight 的 per-element stroke-width。

## 3.5 Fill

`fill.svg` MUST 真正绘制 fill。

不要：

```text
复制 regular.svg
→ 仅把 fill="currentColor"
→ 结束
```

Fill 是独立 silhouette，必须经过视觉 Review。

## 3.6 Duotone

Duotone MUST 同时存在：

```text
data-layer="primary"
data-layer="secondary"
```

当前 author pipeline 的默认语义：

- secondary：`fill="currentColor" opacity="0.2"`
- primary：regular-like foreground geometry

运行时可以通过：

```text
secondaryColor
secondaryOpacity
```

覆盖 secondary 表现。

---

# 4. 24×24 几何系统 / Geometry System

## 4.1 Canvas、Padding 与 Keyline

整站所有功能性 icon MUST 使用同一画布：

```text
canvas = 24 × 24
center = 12,12
```

Hertls 不要求每个对象机械填满同一个 bbox；统一的是 **画布、外层安全区、keyline 逻辑、角标区与光学尺度**。

### 4.1.1 全局边界

统一边界定义：

```text
absolute canvas             = 0…24
preferred geometry keyline    = 2…22
preferred geometry padding    ≈ 2 units
absolute painted bound        = MUST remain inside 0…24
```

规则：

- 普通主体 SHOULD 把关键 **centerline / geometry silhouette** 控制在约 `2…22` 的 20×20 主 keyline 内；
- `2…22` 不是 stroke 后 painted bounds 的硬限制；
- 不要求每个方向都恰好 2px geometry padding；
- 细长、圆形、人体、斜向对象可以因光学尺寸保留更多空白；
- 只有语义上确实需要的大轮廓 / 长对角线 MAY 接近外层边界；
- painted bounds（包括 stroke 扩张）接近 0 / 24 时必须 Review；
- optical painted margin < 0.75 SHOULD 触发 warning；
- `bold` 必须按 2.5 stroke 的真实 painted bounds 检查，不得只看 centerline。

当 centerline 位于标准 `2…22` keyline 时，各 stroke weight 的理论 painted envelope 大约为：

| Weight | Stroke | 对应 painted envelope |
|---|---:|---|
| thin | 1 | `1.5…22.5` |
| light | 1.5 | `1.25…22.75` |
| regular | 2 | `1…23` |
| bold | 2.5 | `0.75…23.25` |

因此 padding Review MUST 区分 **geometry padding** 与 **painted padding**。Fill 没有 stroke 扩张，通常直接按 silhouette / optical keyline 判断。

### 4.1.2 标准 Optical Keyline 类型

Agent 在 Semantic Contract 中 SHOULD 先选 keyline class，再画 geometry。

| Keyline class | 推荐主体范围 | 典型对象 |
|---|---|---|
| `standard` | 约 `3…21 × 3…21`，允许向 `2…22` 光学扩张 | file, calendar, settings, generic object |
| `wide` | 横向约 `2.5…21.5`，纵向通常保留 3.5–5 units | camera, sofa, vehicle, machine |
| `tall` | 纵向约 `2.5…21.5`，横向通常保留 3.5–5 units | bottle, standing tool, person |
| `round` | center≈12,12；视觉直径通常 16–18 | ball, clock, circular control |
| `diagonal` | endpoint MAY 接近 `2…22`，主体仍需视觉居中 | arrow, needle, long tool |
| `gesture` | 依据人体/动作重心，关键关节留在主 keyline | athlete, person action |

这些是 **optical targets，不是 validator 的死 bbox**。

统一目标是：

> camera、user、ball、pump、home 放在同一搜索网格中，看起来拥有相近的视觉重量，而不是相同数学宽高。

### 4.1.3 Padding 的判断顺序

Agent MUST 按以下顺序决定 padding：

```text
1. 先满足正确 silhouette
2. 再选择对应 keyline class
3. 再做 optical centering
4. 再检查 thin → bold painted bounds
5. 最后才允许小幅突破 preferred keyline
```

不得为了“填满 20×20”把天然较窄的对象横向拉胖，也不得为了统一 padding 把宽体对象缩得比同屏图标明显更小。

## 4.2 Canonical Badge Zone / 统一角标系统

Hertls 的状态 / 操作角标 MUST 默认使用 **右下角 canonical badge zone**，不得由每个 set 自己决定位置。

当前仓库真实 token：

```text
badge center            = 18,18
stroke knockout radius  = 6.25
fill knockout radius    = 6
secondary knockout      = 5.5
visible glyph envelope  ≈ 14.5…21.5
```

对应 author source：

```js
const BADGE = {
  cx: 18,
  cy: 18,
  clip: 6.25,
  fillClip: 6,
  secondaryClip: 5.5
}
```

### 4.2.1 Badge reserved zone

对于需要 badge 的 base icon：

- 右下象限 `x≈12…24, y≈12…24` SHOULD 视为 modifier reserved zone；
- base silhouette MAY 进入该区域，但**关键识别特征 MUST NOT 依赖该区域**；
- `withBadge()` 会用 canonical knockout 清除主体后再叠加 glyph；
- 如果 badge 会切掉门把手、窗口、按钮、眼睛、关节等关键特征，必须先重排 base geometry；
- 不允许通过缩小 badge、随意移动到别的角或减少 knockout 来“绕过”冲突。

已有正确模式：

```text
base feature conflicts with badge
→ move / simplify base feature
→ keep canonical badge position
→ apply withBadge()
```

### 4.2.2 Badge glyph size

标准 badge glyph SHOULD 保持在约 7×7 的视觉 envelope 内：

```text
x ≈ 14.5…21.5
y ≈ 14.5…21.5
center ≈ 18,18
```

现有 shared badges：

```text
plus
minus
check
x
arrow-down
arrow-up
arrow-right
alert
question
search
lock
unlock
edit
star
heart
clock
settings
shield
dot
share
```

新状态如果语义可以由现有 badge 表达，MUST 使用 `withBadge()`，不要重新画尺寸和位置不同的 plus / check / lock 等。

自定义 badge glyph：

- MUST 仍围绕 `18,18`；
- SHOULD 保持相同 optical envelope；
- MUST 使用相同 knockout zone；
- SHOULD 复用共享 `BADGE` token，而不是在各 set 重写 `cx=18, cy=18, clip=6.25`。

### 4.2.3 Badge corner policy

默认只存在一个标准角标位：

```text
bottom-right
```

MUST NOT 因单枚 icon 的构图方便，临时使用 top-right / bottom-left / top-left。

如果未来确实需要第二种全站角标位：

1. 先在 `scripts/author/lib.cjs` 新增共享 token / helper；
2. 明确适用语义；
3. 更新本规范；
4. 再允许具体 icon 使用。

## 4.3 Canonical Slash / Off 状态

`*-off`、disabled-like semantic SHOULD 使用共享 `withSlash()`。

当前统一几何：

```text
visible slash = 4,4 → 20,20
knockout path ≈ 2,2 → 22,22
stroke knockout width = 4.5
fill knockout width   = 5
secondary knockout    = 4
```

不得每个领域自行改变 slash 角度、长度或通道宽度。

如果主体与 slash 冲突，优先调整主体 geometry；不要移动 slash。

## 4.4 坐标

SHOULD 优先：

```text
integer
0.5
simple symmetric values
```

但是 author 工具的 `fmt()` 当前最多保留 **2 位小数**，因此两位小数不是错误。

原则：

```text
simple geometry > arbitrary precision
```

不要为了满足“整数化”破坏真正的光学平衡。

## 4.5 Optical centering

数学中心不是最终标准。

MAY 使用轻微 optical correction，例如：

- play triangle 略向右；
- arrow 根据箭头头部重量做补偿；
- circle 与 square 同尺寸时可做视觉尺寸补偿；
- 非对称机械设备按视觉重量而非 bbox 中点定位。

Review 关注“同屏是否平衡”，不是强制所有中心点等于 12。

但以下 token 不允许做单枚 optical 漂移：

```text
canvas center
badge center
badge knockout
canonical slash
shared modifier geometry
```

## 4.6 Negative space

随着 weight 增大，优先保护：

1. 内孔；
2. 开口；
3. 两条 stroke 之间的通道；
4. modifier 与主体之间的隔离；
5. 16px 下仍需要存在的 counter。

遇到 bold 拥挤时，优先改 geometry / spacing，不要偷偷降低 bold token。

对于带 badge / slash 的 icon，modifier knockout 后剩余主体仍必须能独立识别；如果必须依赖被 knockout 删除的区域才能理解 base，说明 base composition 不合格。
---

# 5. 几何构造语言 / Geometry Language

默认优先使用 author DSL：

```js
P.poly(...)
P.line(...)
P.circle(...)
P.rect(...)
P.d(...)
P.dot(...)
```

Area / fill helper：

```text
union
sub
disc
rrect
stadium
rpolyD
areaD
band
bandD
scaled
rotated
```

## 5.1 Primitive first

简单对象 SHOULD 使用 primitive。

适合 primitive：

- arrows
- controls
- files
- tables
- media transport controls
- smart-home devices
- many industrial devices
- gauges
- basic sports equipment

复杂人体、有机物、特殊机械轮廓 MAY 使用 path。

## 5.2 不设虚假的“节点硬上限”

旧版规范把 path node 数直接设成 Fail 条件，这与当前仓库并不一致。

新规则：

- 节点越少越好；
- 重复节点、无意义曲线 SHOULD 清理；
- 复杂 path 只要视觉必要、SVG 可解析、Review 通过即可；
- validator 未定义 path-node 上限，因此不要把主观阈值伪装成技术错误。

---

# 6. 六 Weight 绘制模型 / Six-Weight Design

## 6.1 Stroke family

当前 `scripts/author/lib.cjs` 的标准路径是：

```text
one centerline geometry
→ thin 1
→ light 1.5
→ regular 2
→ bold 2.5
```

这对大多数几何 icon 是首选，因为稳定、一致、可批量维护。

如果某个 icon 在 thin 或 bold 下明显失败：

- 先修改 centerline geometry；
- 再修改 negative space；
- 再简化 detail；
- 必要时才考虑独立 per-weight geometry。

注意：当前通用 `renderIcon(def)` 主要面向共享 stroke geometry。若要引入独立 weight geometry，应同时调整 author tooling，而不是偷偷手改某一份输出导致无法再生。

## 6.2 Fill

每个 definition SHOULD 明确提供：

```js
fill: (h) => ...
```

目标：

- 与 stroke icon 是同一个语义对象；
- silhouette 更结实；
- 内部 knockout 保留必要识别特征；
- 不只是 outline 加粗后的黑块。

## 6.3 Duotone

每个 definition SHOULD 明确提供：

```js
secondary: (h) => ...
```

Secondary 用于：

- supporting surface；
- container；
- background plane；
- body mass；
- 次级层级。

不要把 duotone 变成“随便加一块 20% 灰”。

---

# 7. Modifier 系统 / Composition System

Hertls 已经有可复用 modifier 工具，新增状态 icon SHOULD 优先用它们。

## 7.1 withBadge

`scripts/author/lib.cjs` 当前 canonical badge zone：

```text
center        18,18
stroke clip   6.25
fill clip     6
secondary clip 5.5
```

已定义的 badge 包括：

```text
plus
minus
check
x
arrow-down
arrow-up
arrow-right
alert
question
search
lock
unlock
edit
star
heart
clock
settings
shield
dot
share
```

不要为 `user-add`、`folder-lock` 等重新发明一套 badge 尺寸和位置。

## 7.2 withSlash

`*-off` / disabled-like semantic SHOULD 优先使用 canonical slash composition。

当前 slash 主线约：

```text
4,4 → 20,20
```

并带 knockout channel，确保 slash 不与主体糊成一块。

## 7.3 Rotate / mirror

方向变体 SHOULD 由共享定义变换：

```text
arrow-left → rotateDef()
chevron-left → rotateDef()
```

不要手画四个方向。

---

# 8. Visual Style / Hertls 视觉风格

## 8.0 Style Positioning / 风格定位

Hertls 的核心视觉定位：

> **Professional Neutral + Soft Geometric + Expressive Multi-weight**  
> **专业中性 · 柔和几何 · 高辨识度 · 多重量表达**

它不是纯技术线框库，也不是插画型图标库。

视觉位置大致是：

```text
Rigid / Technical                            Playful / Illustrative
      |                                                |
      |   strict geometry   Hertls                     |
      |---------|-----------●---------------------------|
                neutral + expressive
```

目标是让用户在浏览数千个不同领域图标时，感受到：

```text
专业
清晰
可信
一致
丰富但不杂乱
友好但不幼稚
现代但不过度追逐趋势
```

## 8.1 Authority First / 权威感优先

作为综合图标网站，Hertls SHOULD 像“标准参考库”，而不是某一个产品的私有视觉资产。

因此：

- 通用语义采用成熟、可预测的 icon metaphor；
- 不使用过度卡通的比例；
- 不使用夸张弹性曲线、手绘抖动或强烈拟物；
- 不依赖渐变、阴影、3D 光照建立识别；
- 不让专业设备因为“极简”而失去类别差异；
- 不让复杂对象因为“真实”而变成 24px 插画。

Hertls 的“权威感”来自**可预测、一致、全面和精确**，而不是来自冷硬。

## 8.2 Soft Geometric / 柔和几何语言

基础语言：

```text
straight line
circle / ellipse
rounded rectangle
controlled polygon
controlled curve
```

Stroke family 默认继续使用：

```text
linecap  = round
linejoin = round
```

但“Round”不意味着所有造型都圆。

应该保留：

- 物体本身需要的平面；
- 清晰的机械结构；
- 必要的尖角；
- 箭头、刀具、屋顶、器材等自然方向性。

圆润度应是**中等、克制、功能性的**。

建议视觉尺度：

```text
Sharp -------- Hertls -------- Very Rounded
               medium
```

不要把 Industrial 强行做成玩具，也不要让 Home 变成工程制图。

## 8.3 Silhouette First / 轮廓优先

任何 icon 首先要靠 silhouette 建立身份。

优先顺序：

```text
1. outer silhouette
2. major negative space
3. 2–4 identifying features
4. supporting detail
```

特别适用于：

```text
Home furniture
Industrial equipment
Sports equipment
Media hardware
Vehicles
Devices
```

如果两个专业对象只能通过一个 1px 小按钮区分，说明它们的主体设计还没有建立足够强的识别差异。

## 8.4 Expressive but Reduced / 有表现力但克制

Hertls 不追求 Lucide 式极限抽象，也不追求写实。

复杂对象的抽象流程：

```text
real object
→ identify category-defining features
→ keep 2–4 strong features
→ normalize proportion
→ simplify geometry
→ remove non-semantic detail
```

例如 CNC / industrial machine：

推荐保留：

```text
machine body
work area / opening
control panel
core machining feature
```

通常删除：

```text
small buttons
screws
vents
cables
logos
minor handles
realistic panel detail
```

## 8.5 Open Negative Space / 开放负空间

Hertls 的复杂度可以高于极简 UI icon，但必须保持空气感。

重点保护：

- holes；
- counters；
- openings；
- stroke channels；
- modifier separation；
- shape-to-shape gaps。

尤其从 regular → bold 时，SHOULD 优先调整 geometry，而不是让负空间被 2.5 stroke 吃掉。

在 Contact Sheet 中，如果 icon 第一印象是“黑、挤、糊”，即使 validator PASS，也应视觉 Review。

## 8.6 Controlled Asymmetry / 可控非对称

系统一致不等于强制对称。

以下对象 SHOULD 保留真实识别所需要的非对称：

```text
camera
desk-lamp
forklift
industrial-robot
athlete pose
chair
tool
vehicle
```

非对称 icon 仍需保持：

- stable optical center；
- stable visual size；
- family direction consistency；
- balanced negative space。

不要为了数学中心破坏识别特征。

## 8.7 Perspective / 视角系统

默认优先级：

```text
1. front view
2. side view
3. three-quarter / light isometric only when necessary
4. strong perspective avoided
```

选择原则：

- UI Action / System icon：几乎总是 flat；
- 家具 / 家电：front 优先；
- 工业设备：选择最具识别度的 front 或 side；
- 体育人物：用统一的人体动作简化法；
- 场馆 / 空间：只有信息确实需要时才使用轻透视。

同一 family MUST 使用一致视角。

## 8.8 Proportion & Optical Size / 比例与光学尺寸

Hertls 要服务综合网站，因此不同对象放在一起时必须看起来属于同一视觉尺度。

不是所有对象都机械填满相同 bbox。

SHOULD 按对象类型使用稳定的 optical family：

```text
round object
square/container object
tall object
wide object
long diagonal object
human/object gesture
```

目标是：

> 同一列表中 camera、home、ball、pump、user 看起来“大小相当”，而不是 bbox 数学值完全一样。

24px canvas 下，主体通常 SHOULD 保持约 1–2 unit 的视觉呼吸空间；特殊长形或大轮廓可以接近边界，但提交后的真实 geometry + stroke MUST 留在 0–24 内。

## 8.9 Curve Character / 曲线性格

Hertls 的曲线应：

- smooth；
- controlled；
- intentional；
- low-node；
- 与相邻直线自然衔接。

避免：

- bubbly / rubber-like curves；
- cartoon squash；
- hand-drawn wobble；
- decorative S-curves；
- 仅为了显得“高级”的复杂 Bezier。

人体、布料、植物等 MAY 使用更自然曲线，但仍要服从 24px readability。

## 8.10 Detail Density / 细节密度

如果 detail 在 `regular@16`：

- 消失；
- 粘连；
- 变成噪音；
- 不影响类别识别；

则 SHOULD 删除。

复杂对象允许更多 detail，但必须满足：

```text
primary silhouette is readable first
secondary detail explains, not competes
tertiary decoration is usually removed
```

## 8.11 Weight Identity / 六 Weight 同一身份

六种 weight 必须看起来是**同一个 icon 的六种表达**。

MUST 保持：

```text
semantic identity
silhouette family
proportion
view / perspective
anchor features
optical center
```

MAY 调整：

```text
negative-space width
detail removal
knockout size
surface mass
minor curve correction
```

Thin / Light / Regular / Bold 的变化不应该造成对象“换了一张图”。

## 8.12 Fill Style / Filled 风格

Fill 采用：

> **Solid silhouette + intentional negative-space cutouts**

原则：

- 主体更结实；
- silhouette 比内部线条重要；
- 用反白 / knockout 保留关键识别区；
- 不把所有 outline stroke 机械 union 成黑块；
- 不为了装饰添加碎小白孔。

Fill 应在 24px 与 48px 都稳定。

## 8.13 Duotone Style / 双层风格

Duotone 的 secondary layer 是语义层，不是装饰层。

Secondary 优先表示：

```text
body / container surface
background plane
supporting object
internal semantic region
mass / depth context
```

Primary 优先表示：

```text
identity
critical contour
action
important detail
modifier
```

不要为了“有 duotone”随便选一块 20% opacity 面。

## 8.14 Visual Neutrality Across Domains / 跨领域中立性

作为综合网站，不同 Library 可以有不同语义密度，但不能形成不同视觉品牌。

必须满足：

```text
Admin       simple but not alien
Media       technical but not futuristic
Sports      energetic but not cartoonish
Home        friendly but not cute
Industrial  precise but not schematic-only
```

Hertls 的核心视觉语言必须横跨这些领域。

如果一个新 category 需要 completely different styling 才能成立，应先判断它是不是应该成为独立资产类型，而不是破坏 Hertls 主系统。

## 8.15 Visual Anchors / 视觉标杆

Core anchor SHOULD 包含：

```text
arrow-left
plus
search
settings
bell
home
user
calendar
camera
lock
```

Domain anchors：

```text
Media       play / camera / waveform
Sports      football-ball / player / trophy
Home        home / sofa / smart-lock
Industrial  pump / electric-motor / industrial-robot
```

Claude / 人工设计新 icon 时，应直接读取这些 anchor 的真实 SVG 或 author definition。

Review 不问“这一枚是否好看”，而问：

> **它放进 Hertls 搜索结果的 100 枚图标里，会不会像另一套图标？**

## 8.16 External Reference Principles / 外部参考原则

Hertls 借鉴成熟系统的“系统方法”，不复制它们的具体造型。

| Reference | Hertls 借鉴内容 | 不直接复制 |
|---|---|---|
| Tabler Icons | 24 grid、padding、round cap/join、spacing、keyline discipline | 单一 2px outline 外观 |
| Material Symbols | 大规模覆盖、weight/fill/optical-size 思维 | Material 品牌造型语言 |
| SF Symbols | weight/scale 适配、layer hierarchy、rendering semantics | Apple 特有符号外观与平台语汇 |
| Font Awesome | 大规模类别覆盖、family/style 分层、用户选择模型 | Font glyph 比例与具体 Classic/Sharp 风格 |

官方参考：

- Tabler Icon Design Guide: https://docs.tabler.io/icons/design-guide
- Material Symbols Guide: https://developers.google.com/fonts/docs/material_symbols
- SF Symbols HIG: https://developer.apple.com/design/human-interface-guidelines/sf-symbols
- Font Awesome Families & Styles: https://docs.fontawesome.com/web/dig-deeper/styles

这些参考只用于校准 Hertls 的**一致性、覆盖模型、weight 思维和层级系统**。Hertls 必须形成自己的视觉身份。

---

# 9. Library-Specific Rules / 图标族专项规则

## 9.1 AdminIcon

- 通用隐喻优先于创意造型。
- Navigation / Action / Status 必须极简。
- destructive 状态不能只靠颜色。
- 表格、筛选、排序、权限类 icon 优先几何化。
- 同义词尽量做 alias，不重复绘图。

## 9.2 MediaIcon

- `play / pause / stop / record / forward / rewind` 使用行业通用语义。
- 专业语义如 `timecode / multicam / vectorscope` 可以保留专用结构。
- `camera / camera-off / camera-add` 必须共享 family。
- transport control 的方向、三角形、bar 比例应互相统一。

## 9.3 SportIcon

- 球类 SHOULD 共享接近的外接圆与 optical size。
- 区分球类主要依赖内部纹理，不靠改变整体大小。
- 球拍、球棍、球棒等长器材应共享长度与角度语言。
- 人体动作应共享头身比例与关节简化方法。
- 通用赛事 icon（match / live / ranking）不要画成某一种球类。

## 9.4 HomeIcon

- 家具与家电优先正视。
- 同类家具共享 baseline。
- 智能家居首先表达“设备是什么”，状态再通过 modifier 表达。
- 水、电、气、温度等抽象语义应复用系统符号。
- 品牌家电 Logo 不属于 HomeIcon。

## 9.5 IndustrialIcon

- 每枚设备应有独立、可识别 silhouette。
- 只能靠小文字或小标签区分的设备，不应重复画。
- 外形一致但行业叫法不同，优先 alias。
- running / fault / maintenance 优先使用组合状态。
- 复杂机械必须通过 16px recognition review。
- P&ID / ISA / IEC 工程符号应独立为 IndustrialSymbol，不混入普通 UI icon。

---

# 10. Naming / Alias / Catalog

## 10.1 Canonical name

MUST 使用：

```text
kebab-case
```

推荐：

```text
user-add
camera-off
football-ball
smart-lock
industrial-robot
```

避免：

```text
add-user
userAdd
UserAdd
smart_lock
icon-user-add-icon
```

## 10.2 Alias

同一 geometry 的同义词 MUST 优先放到 `aliases`。

例如：

```text
canonical: trash
aliases:
  - delete
  - bin
```

README 与 author tooling 已明确：

> synonyms are catalog aliases, never second drawings.

## 10.3 Catalog metadata

新增 icon 后，Catalog 至少要保持：

```text
name
pascalName
categories
tags
aliases
weights
introducedIn
deprecated
```

SVG path data 不应放进 Catalog。

## 10.4 Library Documents = Input Manifests

当前输入文档：

```text
library-admin-icon.md
library-media-icon.md
library-sports-icon.md
library-home-icon.md
library-industrial-equipment-icon.md
library-brand-icon.md
```

这些文件是 **icon name manifests**：最里层叶子名称定义 Desired Set，分类 heading 定义 taxonomy。

当前 parser 约定：

| 输入文档 | 主要叶子格式 | 实现目标 |
|---|---|---|
| `library-admin-icon.md` | numbered `##` + bullets；series chapter 扩展变体 | `catalog/icons.json` / `icons/` |
| `library-media-icon.md` | numbered `##` + bullets / `text` blocks | `catalog/icons.json` / `icons/` |
| `library-sports-icon.md` | numbered `#` + bullets / `text` blocks | `catalog/icons.json` / `icons/` |
| `library-home-icon.md` | numbered `##` + bilingual bullets | `catalog/icons.json` / `icons/` |
| `library-industrial-equipment-icon.md` | numbered `##` + bilingual bullets | `catalog/icons.json` / `icons/` |
| `library-brand-icon.md` | numbered `###` + brand bullets | `catalog/brands.json` / `brands/` |

说明文字、设计建议和章节标题本身不是待绘制 icon；只有被输入结构识别为 leaf name 的 key 才进入生产集合。

这些输入文档定义 **WHAT**，本规范定义 **HOW**；输入文档不重新定义 stroke / runtime 技术契约。

---

# 11. BrandIcon Boundary / 品牌边界

Brand Logo 与功能 Icon MUST 分离。

```text
icons/   = weighted Hertls functional icons
brands/  = third-party brand marks
```

BrandIcon：

- 优先官方资产；
- 不重新绘制成 Hertls 风格；
- 不修改官方比例；
- 不为了统一而擅自改色；
- monochrome 仅在品牌规范允许时使用。

品牌资产不走六 weight functional-icon 生产路径。

---

# 11.5 Semantic Accuracy Contract / 语义准确性契约

Hertls 图标不只需要“视觉上像 Hertls”，还必须首先“语义上就是这个对象”。

对于任何 **NEW BASE** icon，Agent 在编写 geometry 之前 MUST 建立一份 Semantic Contract。  
对于成熟行业通用符号（如 plus / search / play）可简化，但专业对象、医疗对象、工业设备、交通工具、人物动作、自然生物等 MUST 完整执行。

## 11.5.1 Required Semantic Contract

最低字段：

```yaml
name:
meaning:
object_class:
view:

primary_silhouette:

mandatory_features:
  - ...

recognition_feature_priority:
  1:
  2:
  3:

optional_features:
  - ...

forbidden_features:
  - ...

must_not_be_confused_with:
  - ...

closest_hertls_family:
  - ...

difference_from_siblings:
  sibling-a:
  sibling-b:

regular_16_recognition_target:

fill_identity_requirement:

duotone_semantic_layer:
```

字段含义：

- `primary_silhouette`：即使删除内部细节，主体外轮廓仍应传达什么；
- `mandatory_features`：缺少就不能称为该对象的识别特征；
- `recognition_feature_priority`：按重要性排序，避免 Agent 把有限空间浪费在次要细节；
- `forbidden_features`：容易把图标导向错误对象、错误行业或错误隐喻的特征；
- `must_not_be_confused_with`：最危险的混淆对象，至少列出 2 个；
- `difference_from_siblings`：与最近 Hertls family siblings 的可见差异；
- `regular_16_recognition_target`：16px 时至少仍需保留的识别结论；
- `fill_identity_requirement`：Fill 模式必须保留什么身份特征；
- `duotone_semantic_layer`：Secondary layer 表达的实际语义，而不是装饰。

如果 Agent 无法合理填写以下任一项：

```text
mandatory_features
must_not_be_confused_with
difference_from_siblings
regular_16_recognition_target
```

则 MUST NOT 开始正式绘制。

## 11.5.2 Three Reference Types / 三类参考

绘制新 canonical icon 前，参考必须分为三类：

```text
A. Style anchors
   保证它属于 Hertls

B. Semantic anchors
   保证它像真实对象 / 正确概念

C. Confusion anchors
   保证它不会像错误对象
```

Style anchors MUST 来自当前仓库真实 author definition 或 SVG。

Semantic anchors MAY 来自真实世界对象知识、领域资料或经确认的结构特征；如果语义专业且 Agent 不确定，应先查证，而不是凭视觉联想自由发挥。

Confusion anchors SHOULD 来自：

- 同一 Hertls family；
- 同一领域中外形接近的 icon；
- 容易产生错误联想的常见符号。

例如：

```yaml
name: ct-scan

style_anchors:
  - x-ray
  - ultrasound
  - mri

semantic_anchors:
  - circular CT gantry
  - central bore
  - patient table entering the scanner

confusion_anchors:
  - mri
  - pet-scan
  - camera
  - gender-symbol
```

## 11.5.3 Sibling Discrimination Matrix / 同族差异矩阵

当同一 family 中存在多个相近对象时，Agent MUST 明确每个对象的主区别。

例如：

| Icon | 主识别特征 | 必须区别于 |
|---|---|---|
| CT Scan | circular gantry + bore + patient table | MRI / PET |
| MRI | deep horizontal tunnel + enclosed shell | CT |
| PET Scan | scanner ring + metabolic/body cue | CT |
| Ultrasound | monitor + handheld probe | ECG monitor |
| Mammography | vertical support + compression plates | generic machine |
| PCR Test | sample tube + DNA cue | generic test tube |

如果两个 canonical icon 删除一个小于约 2px 的 secondary detail 后几乎成为同一主体，则 Agent MUST：

1. 重新判断是否应做 alias；
2. 或使用 canonical modifier；
3. 或重新设计主 silhouette。

不能仅靠 1px 小点、小按钮、小标签让两个专业对象“勉强不同”。

## 11.5.4 Prototype Gate / 原型门禁

复杂或专业 NEW BASE 不应直接进入六 Weight 完整生产。

推荐顺序：

```text
Semantic Contract
→ confusion set
→ silhouette concepts
→ regular@24
→ regular@16
→ family / confusion comparison
→ winning concept
→ six-weight production
```

候选数量：

```text
simple / established symbol      1 concept
medium-complexity object         2 concepts SHOULD
specialized / confusion-prone    3 concepts SHOULD
```

候选阶段只评价：

- silhouette recognizability；
- semantic accuracy；
- confusion resistance；
- 16px readability；
- Hertls family fit。

不要在一个语义方向尚未证明正确时，先投入时间完善 fill / duotone / 六 Weight。

如果当前 author tooling 不能只生成 regular prototype，MAY 使用临时 candidate definition / preview，但失败候选不得进入正式 source set。

## 11.5.5 Blind Recognition Test / 盲测识别

对于专业 NEW BASE，视觉 Review SHOULD 至少进行一次“隐藏名称”的识别判断。

Reviewer 只看图形，回答：

```text
1. 第一眼这是什么 / 属于什么类别？
2. 第二可能是什么？
3. 最容易与什么对象混淆？
```

判定：

```text
PASS
第一答案与目标语义或正确专业类别一致。

WARN
目标语义只出现在第二答案，但没有明显错误对象占优。

FAIL
第一答案明显是另一个对象；
或必须看到名称后才能理解；
或识别依赖 regular@16 已消失的小细节。
```

对于普通用户无法准确命名的专业设备，不要求说出完整专业术语，但必须识别到正确类别与关键结构。

## 11.5.6 Semantic Accuracy Score / 准确性评分

专业或批量生成 icon SHOULD 记录以下四项评分：

```yaml
semantic_accuracy: 0-5
recognizability_16px: 0-5
family_consistency: 0-5
confusion_resistance: 0-5
```

默认通过标准：

```text
每项 >= 4
```

解释：

- 5：非常明确，几乎没有合理混淆；
- 4：明确，可在 Hertls 网格中稳定识别；
- 3：可理解，但需要上下文或存在较强混淆；
- 2：主要依赖名称或次要细节；
- 1：明显误导；
- 0：语义错误。

任何一项 <= 2 SHOULD 视为 MAJOR，不进入完成状态。

## 11.5.7 Batch Authoring Guardrail / 批量生成防退化规则

批量生成大量专业 icon 时，MUST NOT 使用“同一模板 + 随机小变化”代替语义设计。

Canonical semantics MUST NOT be produced by deterministic geometry variation alone.

每个 NEW BASE 至少需要：

```text
独立 outer silhouette
或
一个足够强、在 regular@16 仍存在的 semantic feature
```

如果一批 icon 主要依赖：

- 换一个小圆点；
- 换一根短线；
- 换一个内部 1px badge；
- 改少量无关坐标；
- 改随机装饰；

来制造“不同”，则 MUST 重新检查 alias / modifier / family design。

## 11.5.8 Machine-Assisted Visual Warnings / 自动视觉告警

Validator / review tooling SHOULD 逐步加入以下非语义自动检查：

1. **Painted bounds**
   - 所有 weight 的真实 painted bounds MUST 在 0…24 内；
   - optical margin < 0.75 SHOULD WARN。

2. **Optical footprint**
   - 记录 bbox width / height / center；
   - 与 sibling family 差异异常时 WARN。

3. **Near-duplicate candidate**
   - exact hash duplicate MUST 检查 alias；
   - primitive / bbox / topology 高相似 SHOULD 进入人工 Review。

4. **Critical negative space**
   - 对声明为关键的 bore / opening / counter，在 bold 下消失时 SHOULD WARN / FAIL。

机器指标只负责发现风险，不能代替 Semantic Contract 与视觉识别 Review。

---

# 12. 推荐 AI Authoring Workflow / Claude 绘制流程

## Step 1 — 从输入文档建立 Desired Set

Claude MUST 先确定本次处理的 `docs/library-*.md`，并提取其最里层 leaf icon names。

例如：

```text
Input document
    ↓
parse sections / leaf names
    ↓
Desired Set
```

不要从 Catalog 猜需求，也不要扫描到一个已存在 icon 就认为工作完成。

对 Admin 的组合变体，还必须包含输入文档 series chapter 中由 `parseSeries()` 识别出的变体名称。

Brand 输入单独进入 `BrandIcon` 流程，不进入六 weight functional icon 队列。

## Step 2 — 计算实现状态 / Desired vs Implemented

将 Desired Set 与以下实现信息对比：

1. `catalog/icons.json` 的 canonical names；
2. `catalog/icons.json` 的 aliases；
3. `catalog/brands.json`（仅 BrandIcon）；
4. `icons/` / `brands/` 实际文件；
5. `scripts/author/icons.cjs`；
6. `scripts/author/sets/*.cjs`。

每个 leaf name 必须归入一种状态：

```text
IMPLEMENTED_DIRECT  = 有同名 canonical icon
IMPLEMENTED_ALIAS   = 由现有 canonical icon alias 覆盖
DEFINED_NOT_BUILT   = 有 author definition，但目标资产尚未完整生成
MISSING             = 需要新绘制
BRAND_PENDING       = Brand input 尚缺官方资产
INVALID_INPUT       = leaf name 格式 / 语义无法进入生产
```

只有 `MISSING` 才进入新 base / modifier 绘制判断；`IMPLEMENTED_ALIAS` 不重复绘制。

## Step 3 — 判断 reuse / alias / modifier / new base

对 `MISSING` 项先查相关 family：

```text
reuse?
alias?
modifier?
new base?
```

搜索顺序：

1. 相同 input section 的邻近 icon；
2. `catalog/icons.json` name + aliases；
3. `icons/`；
4. `scripts/author/icons.cjs`；
5. `scripts/author/sets/*.cjs`。

没有完成这一步，不开始画。

## Step 4 — Semantic Contract

对 NEW BASE icon，MUST 按 **§11.5 Semantic Accuracy Contract** 建立完整语义契约，而不是只写一句 meaning。

最低要求：

```yaml
name: industrial-robot
meaning: articulated industrial robot arm
object_class: industrial-machine
view: side
primary_silhouette: fixed base with articulated multi-joint arm
mandatory_features:
  - base
  - articulated arm
  - visible joints
  - end effector
recognition_feature_priority:
  1: articulated arm
  2: visible joints
  3: end effector
forbidden_features:
  - humanoid robot body
  - brand marks
  - decorative control-panel detail
must_not_be_confused_with:
  - robot-gripper
  - scara-robot
difference_from_siblings:
  robot-gripper: industrial-robot must show the full articulated arm, not only the end effector
  scara-robot: industrial-robot must not use the planar SCARA arm silhouette
regular_16_recognition_target: industrial robot arm with visible articulation
fill_identity_requirement: arm joints and end-effector separation remain readable
duotone_semantic_layer: supporting base / machine mass
```

如果无法说明 mandatory features、confusion set 和 sibling differences，停止绘制并先解决语义。

## Step 5 — Reference + Confusion Set

不要只找“长得像”的参考。至少建立：

```text
style anchors     = 保证视觉属于 Hertls
semantic anchors  = 保证对象结构正确
confusion anchors = 保证不会误认成其他对象
```

示例：

```yaml
style_anchors:
  - electric-motor
  - robot-gripper
  - scara-robot

semantic_anchors:
  - fixed industrial base
  - articulated joints
  - end effector

confusion_anchors:
  - robot-gripper
  - scara-robot
  - humanoid-robot
```

Style anchors MUST 读取真实 definition / SVG；专业对象如果语义结构不确定，应先查证，而不是凭记忆模拟。

## Step 5.5 — Prototype Gate

复杂或专业 NEW BASE 在进入完整六 Weight 前 SHOULD 先证明 silhouette。

最少检查：

```text
regular@24
regular@16
closest family siblings
confusion anchors
```

默认候选数量：

```text
simple / established symbol      1
medium-complexity object         2
specialized / confusion-prone    3
```

候选只比较：

- semantic accuracy；
- silhouette recognizability；
- confusion resistance；
- regular@16 readability；
- Hertls family consistency。

Winner 确定后才进入完整六 Weight。失败候选不得写入正式 source set。

## Step 6 — Author Definition

优先在：

```text
scripts/author/icons.cjs
or
scripts/author/sets/*.cjs
```

写 definition。

典型结构：

```js
{
  name,
  tags,
  categories,
  stroke: [...],
  fill: (h) => ...,
  secondary: (h) => ...,
}
```

状态变体优先：

```js
withBadge(...)
withSlash(...)
rotateDef(...)
```

## Step 7 — Preview

单 set 预览：

```bash
npm run author -- --preview scripts/author/sets/<set>.cjs
```

或针对 icon 重建：

```bash
npm run author -- <icon-name>
```

注意：

- 不带 icon name 时，已有 icon 默认不会被覆盖。
- 指定名称才会重写已有 icon。
- author 会产生 review sheet。

## Step 8 — Review Sheet

默认：

```text
dist/author/sheet.html
```

当前 sheet 会显示：

```text
thin@24
light@24
regular@24
bold@24
fill@24
duotone@24
bold@48
fill@48
duotone@48
regular@16
```

这是 Hertls 当前最重要的视觉检查面板。

## Step 9 — Generate + Validate

正常完成路径：

```bash
npm run generate
npm run validate
npm run typecheck
```

完整检查：

```bash
npm run check
```

只有命令真实通过，才能声称技术验收通过。

---

# 13. Review Checklist / 视觉验收

## 13.1 regular@16

必须检查：

- silhouette 是否还认得；
- 小孔是否消失；
- 两条线是否粘连；
- modifier 是否过小；
- family 区别是否仍存在。

## 13.2 thin → bold

纵向检查：

- optical size 是否稳定；
- bold 是否吃掉 negative space；
- thin 是否显得断裂或太散；
- round join 是否产生肉瘤；
- 相同 object 的重心是否漂移。

## 13.3 fill

检查：

- 是否还是同一个 semantic object；
- 是否有意设计 knockout；
- 是否不是“stroke 直接涂黑”；
- 24px 和 48px 是否都稳定。

## 13.4 duotone

检查：

- secondary 是否提供层级；
- secondary 是否没有抢主体；
- primary / secondary 是否确实都存在；
- 20% opacity 下仍有意义；
- secondaryColor 替换后不会破坏语义。

## 13.5 Family comparison

必须和 family siblings 同屏。

例如：

```text
user
user-add
user-remove
user-check
user-lock
```

检查 base silhouette 是否完全一致或保持明确 family identity。

## 13.6 Authority & Neutrality Review / 权威感与中立性检查

对新 icon 额外判断：

- 是否专业但不过度冷硬；
- 是否友好但不幼稚；
- 是否现代但没有明显短期潮流特征；
- 是否使用了用户熟悉的通用隐喻；
- 是否因为 domain 不同而出现完全不同的视觉品牌；
- 是否为了“有特色”加入了不必要的装饰。

如果一个 icon 单独看很有个性，但放入 Hertls 全站会显得像第三方 Icon Pack，应判为 MAJOR。

## 13.7 Search Grid Test / 搜索结果网格测试

Hertls 是供用户浏览和选择的大型图标网站，因此最终视觉验收 SHOULD 模拟真实搜索结果，而不仅是单 family review。

至少将新 icon 放入一个混合网格：

```text
Admin + Media + Sports + Home + Industrial
24px regular
统一 cell / baseline / color
```

检查：

- optical size 是否稳定；
- 是否有某枚显得异常黑 / 轻 / 大 / 小；
- 圆润度是否漂移；
- 透视是否突兀；
- 复杂 icon 是否抢夺注意力；
- 简单 icon 是否被复杂 icon 压制；
- 用户是否能快速扫视和比较。

目标不是让所有对象复杂度相同，而是让它们在同一个 Hertls 搜索结果里具有一致的视觉秩序。

## 13.8 Blind Recognition Test / 盲测识别

专业 NEW BASE SHOULD 在隐藏名称的情况下检查一次。

Reviewer 至少回答：

```text
1. 第一眼认为它是什么 / 属于什么类别？
2. 第二可能是什么？
3. 最容易与什么对象混淆？
```

判定：

- **PASS**：第一答案与目标语义或正确专业类别一致；
- **WARN**：目标语义只出现在第二答案，但没有明显错误对象占优；
- **FAIL**：第一答案明显是其他对象、必须依赖名称才能理解，或关键差异在 16px 已消失。

FAIL 至少是 MAJOR，必须回到 author geometry 修复。

## 13.9 Semantic Accuracy Score / 语义准确性评分

专业或批量生成图标 SHOULD 记录：

```yaml
semantic_accuracy: 0-5
recognizability_16px: 0-5
family_consistency: 0-5
confusion_resistance: 0-5
```

默认完成门槛：

```text
all scores >= 4
```

任何一项 <= 2 SHOULD 判为 MAJOR；不得仅因为 validator / build 通过就进入完成状态。

---

# 14. Review Severity / 严重级别

## BLOCKER

- semantic 错误或无法识别；
- viewBox / width / height 不符合 24×24；
- 使用 unsupported SVG element；
- 出现 validator 明确禁止的 feature；
- stroke weight token 与 source 冲突；
- fill 没有真实 fill；
- duotone 缺 primary / secondary；
- 品牌 logo 被画成功能 icon；
- catalog / source 不一致；
- input leaf name 无法解析或错误映射到实现状态。

## MAJOR

- regular@16 明显粘连；
- bold negative space 崩坏；
- fill silhouette 与 stroke semantic 不一致；
- modifier 位置或大小与 canonical helper 不一致；
- family 视觉身份漂移；
- 同一 geometry 被重复画而不是 alias；
- 透视和同 family 不一致；
- 视觉过度卡通、装饰化、拟物化或技术制图化，破坏 Hertls 的专业中性定位；
- 在跨 domain Search Grid 中明显像另一套 Icon Pack。

## MINOR

- 轻微 optical center 问题；
- 可简化的 path；
- 无意义 decimal；
- 局部 radius / curve 可更统一；
- tags / search metadata 可改善。

---

# 15. Claude Prompt Contract / Claude 提示词契约

下面的 Prompt 不应替代读取仓库；它建立的是执行边界。

## 15.1 System Prompt

```text
You are authoring icons for the Hertls icon repository.

Do not invent a new icon style.

Before drawing:
1. read the relevant docs/library-*.md input document;
2. extract the leaf icon names that define the Desired Set;
3. compare each desired name against catalog canonical names and aliases;
4. classify it as implemented, alias-covered, defined-not-built, missing, brand-pending or invalid-input;
5. for missing functional icons, inspect related icons in icons/ and scripts/author definitions;
6. decide reuse vs alias vs modifier vs new base before creating geometry;
7. for every NEW BASE, define the real-world meaning, object class, viewpoint, primary silhouette and 2-4 strongest recognition features;
8. list at least two concepts the icon must not resemble;
9. identify the closest Hertls siblings and explain the visible difference from each sibling;
10. define what must remain recognizable at regular@16;
11. for specialized or confusion-prone NEW BASE icons, compare multiple silhouette concepts before committing the full six-weight family.

The library input document defines WHAT should exist.
The catalog describes implementation state; it does not replace the input manifest.

Hertls visual identity is:
Professional Neutral + Soft Geometric + Expressive Multi-weight.

The library is intended to be a comprehensive, authoritative icon website across many domains.
Prioritize clarity, recognizability, consistency and semantic accuracy before personality or decoration.

Visual rules:
- use disciplined soft geometry, not cartoon styling;
- use recognizable silhouettes before internal detail;
- keep 2–4 strong identifying features for complex objects;
- preserve open negative space;
- allow controlled asymmetry when it improves recognition;
- prefer front or side views; use light perspective only when necessary;
- keep visual neutrality across admin, media, sports, home and industrial domains;
- avoid gradients, shadows, faux-3D, decorative curves and trend-driven styling;
- an icon should look native when shown among 100 mixed Hertls search results.

Hertls uses a 24×24 canvas and six weights:
thin, light, regular, bold, fill, duotone.

Stroke defaults:
thin 1
light 1.5
regular 2
bold 2.5

Prefer the repository authoring DSL in scripts/author/:
P.poly, P.line, P.circle, P.rect, P.d, P.dot,
plus existing geometry helpers and composition helpers.

Prefer one shared stroke centerline geometry when it remains optically correct.
Design fill as an intentional silhouette.
Design duotone with meaningful primary and secondary layers.

Reuse withBadge, withSlash and rotateDef where appropriate.
Synonyms are aliases, never duplicate drawings.

Source SVG must use:
width=24
height=24
viewBox="0 0 24 24"

Only supported geometry nodes may be committed:
path, circle, ellipse, line, polyline, polygon, rect.

Do not commit:
script, event handlers, filter, mask, text, defs,
transform, style, id, href, url(), external resources or raster data.

Use currentColor.
Protect negative space from thin through bold.
The icon must remain recognizable at regular@16.

Do not claim success until the relevant author preview and repository validation have actually passed.
```

## 15.2 New Icon Prompt

```text
Create or revise a Hertls icon.

Name:
{name}

Library:
{admin | media | sports | home | industrial}

Meaning:
{meaning}

Required features:
- ...
- ...

Visual intent:
- professional neutral
- soft geometric
- silhouette-first
- domain-appropriate but visually native to Hertls

Exclude:
- ...
- ...

Input source:
{docs/library-*.md}

First:
- verify that {name} is a leaf icon name from the input document;
- compare it against canonical names and aliases in the catalog;
- report its implementation status;
- if it is missing, find existing related icons;
- identify the closest family;
- tell me whether this should be reuse, alias, modifier or new base.

Then, only when new geometry is actually required:
- write the Semantic Accuracy Contract from §11.5;
- list style anchors, semantic anchors and confusion anchors;
- define sibling differences and the regular@16 recognition target;
- for medium or specialized objects, compare 2-3 silhouette candidates before full production;
- approve the winning regular@24 / regular@16 prototype;
- implement through scripts/author where possible;
- generate all Hertls weights;
- review the generated author sheet;
- run blind-recognition / confusion review for professional NEW BASE icons;
- record semantic_accuracy, recognizability_16px, family_consistency and confusion_resistance scores;
- run repository validation;
- report exact evidence.
```

## 15.3 Repair Prompt

```text
Repair the Hertls icon from evidence, not taste.

Keep:
- semantic name
- family identity
- intended view
- catalog meaning

Fix only these observed failures:
- {failure 1}
- {failure 2}

Prefer changing the author geometry definition, then regenerate.
Do not hand-edit generated framework components.
Do not change global stroke tokens.

After repair:
- review regular@16;
- review thin through bold;
- review fill and duotone;
- run validation.
```

---

# 16. Direct SVG Editing / 直接编辑 SVG 的例外

优先级：

```text
1. author definition
2. regenerate SVG
3. validate
```

直接手改 `icons/<name>/<weight>.svg` 只适合：

- legacy icon 尚未纳入 author definition；
- 特殊 geometry 当前 DSL 无法表达；
- 临时诊断；
- 明确决定采用独立 per-weight geometry。

如果直接改 SVG：

- 不要只改 regular；
- 必须核对 catalog weights；
- 必须重新 generate；
- 必须 validate；
- 必须确认下一次 `npm run author -- <name>` 不会把修复覆盖掉。

---

# 17. Accessibility Boundary / 可访问性边界

Source SVG 不负责直接写 ARIA。

React runtime 的 `IconBase` 当前行为：

- 没有 accessible name → `aria-hidden=true`
- 有 `title` / `aria-label` / `aria-labelledby` → 作为可访问图像
- icon color 不能是 UI 中唯一的信息载体

绘图阶段应确保 warning / success / error / disabled 等状态即使单色也能区分。

---

# 18. Definition of Done / 完成标准

一枚 Hertls Icon 完成需要同时满足：

```text
[ ] 来源 `library-*.md` 已确认
[ ] leaf icon name 已从输入文档提取
[ ] Desired Set 中的实现状态已判定
[ ] semantic 已确认
[ ] reuse / alias / modifier / new-base 判断完成
[ ] NEW BASE 已填写 Semantic Accuracy Contract
[ ] mandatory features 已排序
[ ] must_not_be_confused_with 至少包含 2 个风险对象
[ ] sibling differences 已明确
[ ] regular@16 recognition target 已定义
[ ] 专业 / 易混淆 NEW BASE 已通过 prototype gate
[ ] canonical name 使用 kebab-case
[ ] style / semantic / confusion references 已读取
[ ] Professional Neutral + Soft Geometric 风格已满足
[ ] 跨 domain Search Grid 中视觉一致
[ ] 专业 NEW BASE 已完成 blind recognition / confusion review
[ ] semantic_accuracy >= 4
[ ] recognizability_16px >= 4
[ ] family_consistency >= 4
[ ] confusion_resistance >= 4
[ ] author definition 优先落地
[ ] thin 存在并可读
[ ] light 存在并可读
[ ] regular 存在并可读
[ ] bold negative space 正常
[ ] fill 是独立 silhouette
[ ] duotone 有 primary + secondary
[ ] regular@16 可识别
[ ] author review sheet 已检查
[ ] catalog metadata 正确
[ ] npm run generate 成功
[ ] npm run validate 成功
[ ] typecheck / npm run check 在需要时成功
```

---

# 19. Repository Commands / 常用命令

```bash
# author missing definitions only
npm run author

# rewrite named existing icons from author definitions
npm run author -- trash edit

# preview a set without writing source icons
npm run author -- --preview scripts/author/sets/<set>.cjs

# sync taxonomy / equipment names
npm run taxonomy

# generate React + brands + previews
npm run generate

# structural/source validation
npm run validate

# TS type check
npm run typecheck

# optical keyline / padding audit (warning-level, non-blocking)
npm run audit:keylines

# full project check
npm run check
```

---

# 20. Repository Integration / 仓库集成

当前分类文档命名为：

```text
library-admin-icon.md
library-brand-icon.md
library-home-icon.md
library-industrial-equipment-icon.md
library-media-icon.md
library-sports-icon.md
spec-icon-drawing-system.md
```

这些文件名已经被 taxonomy / equipment validation 等仓库流程消费。

因此后续如果再次重命名 docs，MUST 同步检查：

- `README.md`
- `scripts/sync-taxonomy.mjs`
- `scripts/validate-equipment-icons.mjs`
- `scripts/sync-equipment-names.mjs`
- 与具体 library 文档关联的 author set 注释或辅助脚本

不要只改 docs 文件名而不检查脚本引用。

## 20.1 本次验证证据 / Verification Evidence

本次优化后已实际执行：

```bash
npm run validate
```

结果通过，当前验证覆盖：

```text
4941 functional icons
29646 SVG weight files
214 hand-drawn equipment icons / 1284 equipment SVGs
244 brand logos
all taxonomy trees in sync
```

这证明本文档描述的六 weight、catalog、equipment taxonomy 与 brand separation 与当前仓库执行路径一致。

> 数量会继续增长；以上数字是本次仓库检查的证据，不是固定产品上限。

---

# 21. 最终原则 / Final Rules

Hertls 的稳定性不来自“Prompt 更长”，而来自下面的链条：

```text
Library input documents
→ Desired leaf-name set
→ Diff against canonical names + aliases
→ Existing family
→ Geometry definition
→ Six-weight generation
→ Review sheet
→ Structural validation
→ Catalog + package generation
```

记住五条：

1. **先读 `library-*.md` 的 leaf names，明确 WHAT。**
2. **Catalog 描述实现状态，不替代输入文档。**
3. **先读现有 family，再画 Missing Set。**
4. **优先改 author geometry，不直接散改六份 SVG。**
5. **只有真实 preview 与 validation 通过，才能说完成。**

---

**Document:** Hertls Icon Drawing System  
**Version:** 3.4  
**Primary technical contract:** `HERTLS_ICON_SPEC.md`  
**Geometry source of truth:** `icons/`  
**Preferred authoring layer:** `scripts/author/`  
**Runtime:** `packages/core` + `packages/react`
