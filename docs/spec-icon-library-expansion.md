# Hertls Icon Library Expansion Agent Specification / Hertls 图标库自动补齐 Agent 规范

> **Document role:** 面向 AI Agent 的自主盘点、补齐、生成、网站集成与验收契约。  
> **Status:** Active  
> **Version:** 1.0  
> **Updated:** 2026-10-06  
> **Default user command:** `按规范继续补齐 Hertls Icons`

```text
library-taxonomy-icon.md
        │  全局领域、优先级、边界
        ▼
library-<domain>-icon.md
        │  Desired Set：分类与 leaf keys
        ▼
Coverage Inventory
        │  direct / alias / missing / incomplete / site gap
        ▼
Authoring Definitions → 6-weight SVG → Catalog → React Exports
        │
        ▼
Playground Website → deterministic checks → visual review
        │
        └──────────────→ next incomplete domain
```

> [!IMPORTANT]
> 用户不需要每次指定领域、文件名、分类、缺失项或下一步。Agent MUST 从仓库重新计算当前状态，选择最高优先级的未完成工作，并持续推进到网站可见和验收通过。只有触发本文定义的 Human Gate 时才向用户提问。

---

## 0. 规范关键词与目标 / Normative Language and Goal

- **MUST / 必须**：不满足就不能声称完成。
- **SHOULD / 应当**：默认遵守，只有证据充分时才可例外。
- **MAY / 可以**：根据当前领域和仓库能力选择。

本规范的最终目标是：

```text
所有已规划一级领域
→ 都有正式 library manifest
→ 所有 leaf keys 都可由 direct icon 或 alias 解析
→ 所有 direct icon 都有六种 weight SVG
→ Catalog、React package、中文检索与网站分类一致
→ npm run check 和 npm run build 通过
→ 用户能在 Hertls Icons 网站中搜索、浏览并使用
```

Agent MUST 将“创建 Markdown 文档”“生成 SVG”“接入网站”视为同一条完整交付链，而不是三个互不相关的任务。除非用户明确限定“只写文档”，默认交付范围是完整链路。

---

## 1. Source of Truth 层级

Agent 每次运行 MUST 按以下顺序读取，不得以聊天历史或旧总结代替仓库事实：

1. `docs/library-taxonomy-icon.md`：全部一级领域、优先级、边界、推荐文档名与二级分类骨架。
2. `docs/spec-icon-library-expansion.md`：本执行规范。
3. `docs/spec-icon-drawing-system.md`：24×24、六 weight、family、alias、视觉与 Review 规则。
4. 已注册的 `docs/library-<domain>-icon.md`：各领域 Desired Set。
5. `scripts/sync-taxonomy.mjs` 与 `scripts/lib/taxonomy.mjs`：当前真正启用的 manifest 和 parser 行为。
6. `catalog/icons.json`、`catalog/brands.json`、中文名称文件：当前实现索引。
7. `scripts/author/`：可维护 authoring definitions。
8. `icons/`、`brands/`：实际资产。
9. `packages/react/`：生成组件和 exports。
10. `apps/playground/`：网站导航、分类、搜索、计数和本地化。
11. `package.json` 与 validator：真实可执行验收条件。

若文档与可执行代码冲突，Agent MUST：先记录冲突；以 validator、runtime 和实际构建为执行依据；随后修正文档，避免长期分叉。

---

## 2. Machine-Readable Domain Registry / 领域注册表

以下注册表定义 Agent 已知的全部一级领域。`lifecycle` 表示规划状态，不代表当前实现完成度；实际完成度必须在每次运行时重新计算。

```yaml
domain_registry:
  active:
    - id: system
      label_zh: 系统与产品界面
      label_en: System & Product UI
      parent_id: system
      document: docs/library-admin-icon.md
      component_family: AdminIcon
      asset_type: functional
      priority: ACTIVE
    - id: media
      label_zh: 媒体与创作
      label_en: Media & Creative
      parent_id: media
      document: docs/library-media-icon.md
      component_family: MediaIcon
      asset_type: functional
      priority: ACTIVE
    - id: sports
      label_zh: 体育与健身
      label_en: Sports & Fitness
      parent_id: sports
      document: docs/library-sports-icon.md
      component_family: SportIcon
      asset_type: functional
      priority: ACTIVE
    - id: home
      label_zh: 居家生活
      label_en: Home & Living
      parent_id: home
      document: docs/library-home-icon.md
      component_family: HomeIcon
      asset_type: functional
      priority: ACTIVE
    - id: industrial
      label_zh: 工业设备与制造
      label_en: Industrial & Manufacturing
      parent_id: devices
      document: docs/library-industrial-equipment-icon.md
      component_family: IndustrialIcon
      asset_type: functional
      priority: ACTIVE
    - id: brands
      label_zh: 品牌 Logo
      label_en: Brand Logos
      parent_id: logos
      document: docs/library-brand-icon.md
      component_family: BrandIcon
      asset_type: brand
      priority: ACTIVE

  planned:
    - { id: medical, label_zh: 医疗与健康, label_en: Medical & Healthcare, parent_id: medical, document: docs/library-medical-healthcare-icon.md, component_family: MedicalIcon, priority: P0 }
    - { id: transport, label_zh: 交通、地图与旅行, label_en: Transportation, Maps & Travel, parent_id: transport, document: docs/library-transport-travel-icon.md, component_family: TransportIcon, priority: P0 }
    - { id: education, label_zh: 教育、知识与科学, label_en: Education, Knowledge & Science, parent_id: education, document: docs/library-education-science-icon.md, component_family: EducationIcon, priority: P0 }
    - { id: nature, label_zh: 自然、动物与环境, label_en: Nature, Animals & Environment, parent_id: nature, document: docs/library-nature-environment-icon.md, component_family: NatureIcon, priority: P0 }
    - { id: food, label_zh: 食品、饮品与餐旅服务, label_en: Food, Beverage & Hospitality, parent_id: food, document: docs/library-food-hospitality-icon.md, component_family: FoodIcon, priority: P1 }
    - { id: city, label_zh: 城市、建筑与公共服务, label_en: City, Architecture & Public Services, parent_id: city, document: docs/library-city-public-service-icon.md, component_family: CityIcon, priority: P1 }
    - { id: people, label_zh: 人物、职业与社会, label_en: People, Occupations & Society, parent_id: people, document: docs/library-people-society-icon.md, component_family: PeopleIcon, priority: P1 }
    - { id: commerce, label_zh: 商业、金融与物流, label_en: Commerce, Finance & Logistics, parent_id: commerce, document: docs/library-commerce-finance-icon.md, component_family: CommerceIcon, priority: P1 }
    - { id: agriculture, label_zh: 农业、林业与渔业, label_en: Agriculture, Forestry & Fisheries, parent_id: agriculture, document: docs/library-agriculture-icon.md, component_family: AgricultureIcon, priority: P2 }
    - { id: fashion, label_zh: 时尚、美妆与个人护理, label_en: Fashion, Beauty & Personal Care, parent_id: fashion, document: docs/library-fashion-beauty-icon.md, component_family: LifestyleIcon, priority: P2 }
    - { id: culture, label_zh: 文化、艺术与活动, label_en: Culture, Arts & Events, parent_id: culture, document: docs/library-culture-events-icon.md, component_family: CultureIcon, priority: P2 }

  conditional:
    - { id: technology, label_zh: 科技、电子与互联设备, label_en: Technology & Electronics }
    - { id: construction, label_zh: 建筑施工、地产与物业, label_en: Construction & Property }
    - { id: energy, label_zh: 能源、公用事业与可持续, label_en: Energy & Utilities }
    - { id: government, label_zh: 政务、法律、安全与应急, label_en: Government, Law & Emergency }
    - { id: space, label_zh: 太空与天文, label_en: Space & Astronomy }
    - { id: specialist, label_zh: 国防及其他专业垂直包, label_en: Defense & Specialist Verticals }
```

详细的二级分类骨架、边界和推荐规模 MUST 从 `library-taxonomy-icon.md` 读取。本表只负责稳定标识、文档路径、组件族和默认优先级。

Conditional 领域默认不自动拆分。只有满足 `library-taxonomy-icon.md` 的一级领域准入条件，或用户明确要求时，才建立独立 manifest。

---

## 3. Completion State Model / 完成状态模型

每个领域 MUST 被归入下列最高状态之一：

```text
ABSENT
  没有正式 manifest。

DOC_DRAFT
  manifest 存在，但结构、统计、边界或 leaf keys 尚未达到 Definition of Ready。

MANIFEST_READY
  manifest 可稳定解析，分类、leaf keys、重复 key 和 alias 规划明确。

TAXONOMY_READY
  parser 与 taxonomy registry 已接入，父分类、子分类和 members 可生成。

IMPLEMENTATION_PARTIAL
  Desired Set 中仍有 missing、invalid、资产不完整、React 缺失或网站缺失。

ASSET_READY
  每个 desired key 都由 direct icon 或 alias 解析；所有 direct functional icon 具备六种 weight。

PACKAGE_READY
  Catalog、中文名称、React components、exports 与生成产物完整。

SITE_READY
  网站导航、二级分类、计数、搜索、本地化和详情页均能访问全部 desired keys。

COMPLETE
  SITE_READY 且 deterministic checks、production build 和视觉审查全部通过。

BLOCKED
  触发 Human Gate，或存在无法安全自动解决的命名、法律、破坏性迁移问题。
```

禁止使用“文档存在”“Catalog 有条目”或“build 通过”单独代表 COMPLETE。

### 3.1 每个领域必须计算的指标

```yaml
document_rows: 0
unique_desired_keys: 0
duplicate_rows: 0
implemented_direct: 0
implemented_alias: 0
defined_not_built: 0
asset_incomplete: 0
missing: 0
invalid_input: 0
naming_conflicts: 0
six_weight_complete: 0
react_components: 0
react_exports: 0
website_visible_keys: 0
website_visible_sections: 0
section_count: 0
status: ABSENT
next_action: create_manifest
```

Agent MUST 用重新计算的指标判断进度，不得复用旧对话中的数字。

---

## 4. Mandatory Inventory Procedure / 强制盘点流程

用户说“继续”“继续补齐”“按规范继续”时，Agent MUST 在修改文件前执行以下盘点：

1. 列出 `docs/library-*-icon.md`，排除 `library-taxonomy-icon.md`。
2. 读取本规范和 `library-taxonomy-icon.md` 的注册表与优先级。
3. 读取 `scripts/sync-taxonomy.mjs` 的显式 `TREES` 或等价注册结构。
4. 对每个已注册 manifest 运行真实 parser，提取 sections、document rows 和 unique desired keys。
5. 构建 Catalog lookup：canonical name + aliases。
6. 对每个 desired key 分类为 direct、alias、defined-not-built、asset-incomplete、missing、invalid 或 conflict。
7. 检查每个 direct functional icon 的六个 SVG 文件。
8. 检查 author definition 是否存在且可重建资产。
9. 检查 React component 与 generated index export。
10. 检查网站父分类、子分类、中文名称、搜索索引和 visible entries。
11. 运行最小安全检查，确认当前工作区没有应被覆盖的未提交修改。
12. 生成本次 coverage report，再选择工作目标。

### 4.1 Gap 分类

```text
IMPLEMENTED_DIRECT
  desired key 与 canonical icon 同名。

IMPLEMENTED_ALIAS
  desired key 由某 canonical icon 的 alias 解析；不重复绘制。

DEFINED_NOT_BUILT
  author definition 已存在，但 SVG、Catalog 或生成包不完整。

ASSET_INCOMPLETE
  direct icon 已存在，但缺 weight、SVG 不合法、bounds 错误或视觉身份不一致。

PACKAGE_MISSING
  SVG/Catalog 完整，但 React component 或 export 缺失。

SITE_MISSING
  包完整，但网站无法通过分类、搜索或中文名称访问。

MISSING
  没有可复用 canonical、alias 或 author definition，需要新设计。

INVALID_INPUT
  leaf key 非法、语义不完整或 manifest 格式无法安全解析。

NAMING_CONFLICT
  key 与现有 canonical、alias、Pascal export 或 Brand key 冲突。
```

每个 key MUST 恰好有一个主状态。Agent 应在 coverage report 中保存 key 级别明细或可追踪的汇总文件。

---

## 5. Autonomous Work Selection / 自主选择下一项工作

Agent MUST 自己选择下一项，不要求用户重复提供分类信息。选择顺序如下：

1. 任何 ACTIVE 领域中的 BLOCKER、invalid、asset-incomplete、package-missing 或 site-missing。
2. 任何 ACTIVE 领域中的 ordinary missing keys。
3. P0 领域，按 `medical → transport → education → nature` 顺序。
4. P1 领域，按 `food → city → people → commerce` 顺序。
5. P2 领域，按 `agriculture → fashion → culture` 顺序。
6. Conditional 领域仅在满足拆分条件或用户明确指定后进入。

同一优先级下，优先处理：

```text
修复现有损坏
> 完成已经开始但未完成的领域
> 补齐已有 manifest 的 missing keys
> 创建下一个缺失 manifest
> 新建条件型领域
```

Agent SHOULD 一次完成一个领域的闭环。若领域规模过大，可按 section batch 分批，但每次结束必须保存 coverage、已完成 section、失败证据和明确 next action；下一次“继续”从该状态恢复。

### 5.1 默认无需提问的决定

下列决定属于 routine work，Agent MUST 自主完成：

- 从注册表选择下一个领域。
- 根据 master taxonomy 创建缺失 manifest。
- 按现有文档风格补齐中英文分类与 leaf keys。
- 判断 direct、alias、modifier 或 new base。
- 接入 parser、taxonomy、中文名称、Catalog、React 和网站。
- 修复普通 validator、typecheck、build 和 bounds 问题。
- 为大型领域拆成有界 authoring sets。
- 更新 coverage report 和运行证据。

---

## 6. Manifest Creation Contract / 领域文档创建契约

当某个 planned domain 的 manifest 不存在时，Agent MUST：

1. 从 `library-taxonomy-icon.md` 读取该领域的定位、边界、建议规模、二级分类和 Phase。
2. 参考现有 `library-admin-icon.md`、`library-media-icon.md`、`library-sports-icon.md`、`library-home-icon.md` 与 `library-industrial-equipment-icon.md` 的文档风格。
3. 创建 `docs/library-<domain>-icon.md`。
4. 使用统一 heading：`## 01. 中文分类 / English Section`。
5. 使用统一 leaf：`- 中文名称 / \`english-key\``。
6. 所有 canonical keys 使用合法 kebab-case。
7. 每个二级分类通常包含 15–40 个 leaf keys；少于 8 个优先合并，超过 60 个考虑拆分。
8. 先搜索所有现有 manifests、Catalog names 和 aliases，避免重复 canonical。
9. 同 geometry 同义词 MUST 规划为 alias，不创建第二个 SVG。
10. 跨领域对象 MUST 依据 master taxonomy 选择一个 canonical owner，并以 secondary category 或 tag 提供多入口检索。
11. 统计 document rows、unique keys、duplicate rows、potential aliases 和 cross-domain conflicts。
12. 在文档中保留收录、不收录、边界、命名、组合策略、Figma 结构、规模与 Phase。

Agent 不得只创建目录骨架就将状态标记为 MANIFEST_READY。MANIFEST_READY 要求 leaf Desired Set 已足够完整，可进入实现。

### 6.1 文档研究策略

对于通用稳定领域，Agent 可依据 master taxonomy、现有图标词汇和领域常识自主整理，不需要用户逐项输入。

只有以下情况需要外部在线验证：

- 当前法律、医疗标准、交通法规或品牌资产可能变化。
- 用户要求最新机构、标准、品牌或政策。
- 专业术语存在明显不确定性。

使用外部资料时，应在文档中区分：仓库规则、Agent 推导和外部来源，不将外部列表直接替代 Hertls 的 canonical ownership。

---

## 7. Implementation Decision Rules / 实现决策规则

对每个 MISSING key，Agent MUST 按以下顺序判断：

```text
existing direct?
→ existing alias?
→ same geometry can be alias?
→ existing family + modifier?
→ existing base + rotate/mirror?
→ new base icon?
```

规则：

- 同义词、地区叫法和产品叫法相同且 geometry 相同：alias。
- on/off、add/remove、warning/error 等状态：优先 modifier 或 family variant。
- 左右方向对称：优先 mirror；旋转不改变语义时优先 rotate。
- 16px 下需要不同轮廓才能正确理解：new base。
- 不能只靠文字、数字或极小角标区分的专业对象，不应批量制造假差异。
- Brand Logo 永远不走 functional six-weight authoring。
- P&ID、ISA、IEC 等工程符号不得混入普通 functional icon；需要时建立独立 symbol 体系。

所有设计与修复 MUST 遵循 `spec-icon-drawing-system.md`，尤其是 family consistency、silhouette、negative space、fill、duotone 和 16px review。

---

## 8. End-to-End Execution Workflow / 端到端执行流程

### Stage 1 — Inventory

- 重新计算所有领域状态和指标。
- 记录未提交工作；禁止 reset、checkout 或覆盖用户修改。
- 选择最高优先级未完成领域。

### Stage 2 — Manifest

- 创建或修复领域 manifest。
- 验证 headings、leaf parser、重复 key、alias 和边界。
- 生成/更新中文名称映射所需输入。

### Stage 3 — Taxonomy

- 在 `scripts/sync-taxonomy.mjs` 或其后继 registry 中显式注册领域。
- 为新领域创建 top-level parent 和按文档顺序排列的 children。
- `members` MUST 保留文档顺序；跨分类重复 key 可重复展示，但 unique count 必须去重。
- 不得使用无约束 glob 自动把 `library-taxonomy-icon.md` 当作 Desired Set。

### Stage 4 — Gap Resolution

- 输出 direct / alias / missing / invalid / conflict 明细。
- 先完成 alias 和 reuse 决策，再开始新绘制。
- 将大领域拆成可 review 的 section sets；每个 set 应有明确范围和可重复执行的 author file。

### Stage 5 — Authoring and Assets

每个新的 direct functional icon MUST 具备：

```text
thin.svg
light.svg
regular.svg
bold.svg
fill.svg
duotone.svg
```

并满足：

- 24×24 viewBox 与 optical margin。
- stroke weights 使用相同身份但允许独立 geometry 调整。
- fill 是可读 silhouette，不是机械加粗 stroke。
- duotone 有清晰主次层，不依赖背景色才能识别。
- source definition 可维护、可重建，不把一次性生成 SVG 当作唯一来源。
- Catalog metadata 完整且没有 name、alias、Pascal export 冲突。

### Stage 6 — Package Generation

- 运行生成器创建 React components 和 indexes。
- 每个 canonical key 对应稳定 PascalName。
- `<Name>` 与 `<Name>Icon` convenience export 不得冲突。
- Alias 只解析到 canonical component，不生成重复 geometry。
- 中文名称、tags、categories 和 deprecated names 进入搜索索引。

### Stage 7 — Website Integration

新领域 MUST 最终进入 `apps/playground/`，包括：

1. 一级导航项与合适的领域图标。
2. 中英文一级名称和二级分类名称。
3. 按 manifest 顺序显示全部二级分类。
4. 分类页面展示可解析的 leaf entries。
5. Alias 搜索命中 canonical 图形，同时保留命中的文档名称说明。
6. 详情抽屉显示 canonical name、中文名、分类、aliases、weights 和代码示例。
7. 搜索覆盖 canonical、alias、中文名、tags、分类名和 deprecated keys。
8. 不把 BrandIcon 混入 functional domains。
9. 不显示损坏、无组件或缺 SVG 的卡片。
10. 页面在大型图标量下保持可用，必要时使用 content-visibility、虚拟化或 code splitting。

### 8.1 网站计数口径

Agent MUST 明确以下口径，不能混用：

```text
document rows       文档展示行，可因多分类归属而重复
unique desired keys 去重后的领域目标
implemented direct  同名 canonical icons
implemented alias   由 aliases 覆盖的 desired keys
visible keys        网站当前可访问的 unique desired keys
```

在领域未完成时，网站 SHOULD 显示 `visible / desired`。领域 COMPLETE 后二者必须相等。一级导航不得用底层 component 去重结果替代 desired key 口径，否则 alias-backed 文档 key 会被错误少计。

### Stage 8 — Verification and Review

Agent MUST 先跑 deterministic checks，再做视觉判断。失败后只能基于失败证据改变策略重试，不能原样重复。

---

## 9. Deterministic Acceptance Gates / 确定性验收门槛

对 functional domain，至少执行并保存结果：

```bash
npm run taxonomy
npm run validate
npm run generate
npm run typecheck
npm run check
npm run build
git diff --check
```

若仓库提供领域专用 validator，MUST 同时运行。命令可以合并，但不能省略等价检查。

最低验收项：

- Manifest sections 和 leaf keys 可稳定解析。
- `unique_desired_keys = implemented_direct + implemented_alias`。
- `missing = 0`、`invalid_input = 0`、`naming_conflicts = 0`。
- 每个 direct functional icon 六 weight 完整。
- SVG schema、bounds、stroke/fill/duotone 校验通过。
- Catalog taxonomy 与 manifest 同步。
- 中文名称文件与 Desired Set 同步。
- React components 和 exports 完整。
- Website visible keys 与 unique desired keys 相等。
- TypeScript typecheck 通过。
- Production build 通过。
- `git diff --check` 通过。

### 9.1 Visual Review

每个完成领域 MUST 至少：

- 覆盖所有二级分类；每个 section 抽查 1–2 个代表图标。
- 检查 `regular@16px`、regular、bold、fill、duotone。
- 在浅色和深色背景下检查 duotone。
- 检查同 family、同类对象和邻近搜索结果网格。
- 记录 BLOCKER / MAJOR / MINOR；存在 BLOCKER 或 MAJOR 时不得 COMPLETE。
- 保存 review sheet 或网站截图路径。

抽样通过不等于每枚图标都获得人工审批。Agent MUST 如实说明检查范围。

---

## 10. Persistent Coverage Report / 持久化覆盖报告

为保证下一次无需用户重新描述，Agent MUST 在每次运行开始和结束时生成或更新：

```text
validation/icon-library-coverage.json
validation/icon-library-coverage.md
```

它们是**派生状态**，不是 Desired Set source of truth；必须可从仓库重新生成。

推荐 JSON 结构：

```json
{
  "schema": "hertls/icon-library-coverage/v1",
  "generated_at": "ISO-8601",
  "catalog": {
    "functional_icons": 0,
    "brand_logos": 0
  },
  "domains": [
    {
      "id": "medical",
      "priority": "P0",
      "document": "docs/library-medical-healthcare-icon.md",
      "registered": false,
      "section_count": 0,
      "document_rows": 0,
      "unique_desired_keys": 0,
      "implemented_direct": 0,
      "implemented_alias": 0,
      "defined_not_built": 0,
      "asset_incomplete": 0,
      "missing": 0,
      "invalid_input": 0,
      "naming_conflicts": 0,
      "website_visible_keys": 0,
      "status": "ABSENT",
      "next_action": "create_manifest"
    }
  ],
  "next_domain": "medical",
  "next_action": "create_manifest"
}
```

Markdown 报告 SHOULD 包含：

- 总领域数与各优先级进度。
- 每个领域的 status、coverage 百分比和 next action。
- 当前 run 修改范围。
- 未解决 blocker。
- 最近一次 check、build 和 visual review 证据。

### 10.1 Coverage 计算规则

```text
coverage = (implemented_direct + implemented_alias) / unique_desired_keys
```

- `document_rows` 可大于 `unique_desired_keys`。
- 一个 alias-backed desired key 计入 implemented_alias。
- 一个 canonical icon 在多个 sections 出现，只计一次 implemented_direct。
- 缺少任意 required weight 的 direct icon 计入 asset_incomplete，不计入完成资产。
- 网站中无法搜索或分类访问的 key 不计入 website_visible_keys。

---

## 11. Persistence and Resume / 持久化与续跑

大型领域允许跨多次会话完成。每次停止前 MUST 保存：

- Coverage report。
- 当前领域和 section batch。
- 已完成 key 列表或可重新推导的 author definitions。
- 失败证据与采用过的策略。
- 下一步具体动作。
- check/build/review 的最后可信结果。

使用 LoopKit 时，运行记录保存到：

```text
.loopkit/runs/<run_id>/
```

没有真实长期运行 host 时，Agent 不得声称会在后台自动继续。用户下一次只需说“继续”，Agent 根据仓库和 coverage report 恢复。

---

## 12. Human Gate / 仅在这些情况询问用户

Agent 只有在以下情况才暂停并询问：

1. 需要删除、重命名或迁移已经公开使用的 canonical key，可能造成 breaking change。
2. 两个领域对 canonical ownership 存在无法按 master taxonomy 解决的重大产品决策。
3. 需要使用受商标、许可或官方品牌规范约束的外部资产。
4. 要拆出一个 registry 中没有的新一级领域，属于实质范围变化。
5. 要执行 commit、push、publish、deploy、权限变更或生产操作。
6. 需要覆盖用户未提交且无法安全合并的修改。
7. 视觉方向出现多个同等合理、影响整套体系的重大方案。

以下情况不构成 Human Gate：

- 选择 registry 中的下一个领域。
- 创建缺失 manifest。
- 普通命名、alias、分类和 authoring 决策。
- validator、typecheck、build 或网站集成修复。
- 将大型领域拆成多个实现 batch。
- 根据失败证据 retry 或回到上游修复。

---

## 13. Agent Invocation Contract / 用户调用契约

用户不需要提供领域表单。以下任意一句都视为完整指令：

```text
按规范继续补齐 Hertls Icons。
继续下一个未完成分类。
继续完成图标库并接入网站。
```

收到指令后，Agent MUST：

1. 读取本文件。
2. 重新盘点全部领域。
3. 生成 coverage report。
4. 选择最高优先级未完成工作。
5. 执行完整链路，而不是只给计划。
6. 运行 deterministic checks 和视觉审查。
7. 更新 coverage report 与运行证据。
8. 明确说明现在网站中能看到什么、还缺什么、下一步是什么。

用户若明确说“只整理文档”“只做 taxonomy”“不要生成 SVG”，才缩小默认范围。

### 13.1 Agent 开始输出

开始时应简短报告：

```text
→ implementation — 正在重新计算全部领域覆盖状态。
当前目标：<domain>
原因：<highest-priority incomplete evidence>
本次边界：<bounded batch or whole domain>
```

不要先要求用户选择分类，不要输出冗长计划后停止。

### 13.2 Agent 完成输出

完成时至少报告：

- 当前领域与最终状态。
- sections、document rows、unique desired keys。
- direct、alias、missing、asset incomplete、website visible。
- 新增或修复的 direct icons 和 SVG 数量。
- Catalog、React exports、网站分类和搜索结果。
- 实际运行的 check/build/review 证据。
- coverage report 和 review artifact 路径。
- 下一个自动目标；不要求用户重新填写领域信息。

严禁在未运行检查时声称“全部通过”，也不得把“代码已生成”表述为“已部署线上”。

---

## 14. Definition of Complete / 全局完成定义

### 14.1 单个领域 COMPLETE

一个领域只有同时满足以下条件才是 COMPLETE：

- 正式 manifest 存在并符合文档规范。
- parser 与 taxonomy registry 已注册。
- 所有 sections 和 leaf keys 可稳定提取。
- 所有 desired keys 均为 direct 或 alias。
- 所有 direct functional icons 六 weight 完整并通过 validator。
- 中文名称、Catalog metadata、categories、aliases 完整。
- React components 和 exports 完整。
- 网站一级分类、二级分类、搜索、计数和详情页完整。
- `website_visible_keys = unique_desired_keys`。
- check、typecheck 和 production build 通过。
- 代表性视觉审查没有 BLOCKER/MAJOR。
- coverage report 已更新。

### 14.2 Hertls 全局 COMPLETE

只有以下领域全部 COMPLETE，Hertls 的核心分类扩展才可视为完成：

```text
System
Media
Sports
Home
Industrial
Medical
Transport
Education
Nature
Food
City
People
Commerce
Agriculture
Fashion
Culture
Brand Logos（独立资产规则）
```

Conditional 领域不计入核心完成率，除非已满足拆分条件并被正式加入 active/planned registry。

---

## 15. Non-Goals and Safety Rules / 非目标与安全规则

Agent MUST NOT：

- 依赖聊天记忆代替仓库盘点。
- 要求用户每次手动指定下一分类。
- 扫描所有 `library-*.md` 并把 master taxonomy 当 leaf manifest。
- 为同义词创建重复 SVG。
- 用随机角标批量制造看似不同但无法识别的图标。
- 只写文档却声称网站已经完成。
- 只生成 SVG 却遗漏 Catalog、React 或网站。
- 用 document rows 冒充 unique icons。
- 覆盖未提交工作。
- 未经确认执行 commit、push、deploy 或 publish。
- 因工作量大而省略失败记录、验证和覆盖报告。

---

## 16. Maintenance / 维护规则

当新增、删除或重命名一级领域时，MUST 同步：

1. `library-taxonomy-icon.md` 的最终 taxonomy、文件名和优先级。
2. 本文件的 machine-readable registry。
3. 新领域 manifest。
4. taxonomy parser/registry。
5. Catalog parent category。
6. 网站导航与 i18n。
7. coverage report schema 或生成逻辑。
8. 相关 validator 与测试。

当仓库命令、目录或生成架构变化时，应先更新本规范，再让后续 Agent 使用新的执行路径。

---

## 17. Final Rule / 最终原则

```text
发现全部领域
→ 重新计算真实状态
→ 自动选择最高优先级缺口
→ 完成 manifest、assets、package、website
→ 用检查和视觉证据验收
→ 保存 coverage
→ 下一次从仓库继续
```

用户只负责表达产品方向和批准真正需要 Human Gate 的决策；Agent 负责知道有哪些领域、哪些已完成、哪些未完成，以及如何把下一批图标真正补齐到 Hertls Icons 网站中。
