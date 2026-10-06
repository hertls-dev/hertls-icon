# Hertls Icon Library Taxonomy / Hertls 图标库分类总规划

> **Document role:** Hertls 全量图标领域的信息架构、边界与后续文档路线图。  
> **Status:** Planning / Active taxonomy guide  
> **Version:** 1.0  
> **Updated:** 2026-10-05

> [!IMPORTANT]
> 本文档是**总分类规划**，不是 Desired Set 输入清单。文件名遵循现有 `library-<domain>-icon.md` 约定，统一命名为 `library-taxonomy-icon.md`。  
> 自动化流程必须通过显式领域清单识别生产文档；只有真正列出待实现 leaf icon key、并已在 taxonomy 同步配置中注册的领域文档，才进入 Desired Set。本文档必须始终排除在 SVG 自动生产流程之外。

> [!NOTE]
> Agent 的自主盘点、选择下一领域、补齐资产、接入网站和验收流程，统一遵循 `docs/spec-icon-library-expansion.md`。用户只需说“按规范继续补齐 Hertls Icons”，不需要再次手动指定分类。

## 目录 / Contents

1. 文档定位
2. 当前基线
3. 总分类原则
4. 推荐的最终一级分类
5. 现有领域的定位与边界
6. 建议新增的核心领域
7. 条件型垂直领域
8. 跨领域归属矩阵
9. 跨领域标签体系
10. Canonical Naming 与 Alias 规则
11. 新领域文档的标准结构
12. 文档规模与分类粒度
13. Figma 与网站信息架构
14. 新领域实施路线
15. Definition of Ready
16. Definition of Done
17. 维护与版本策略
18. 最终建议

---

## 0. 文档定位 / Document Role

Hertls 的 `docs/library-*.md` 定义 **WHAT**：需要哪些图标、名称与 taxonomy；`docs/spec-icon-drawing-system.md` 定义 **HOW**：如何绘制、生成、审核和交付。

本文档位于两者之上，负责：

1. 定义最终应有哪些一级领域。
2. 说明每个领域的收录范围与排除范围。
3. 给后续 `library-*.md` 提供推荐的二级分类骨架。
4. 规定跨领域图标如何确定 canonical owner。
5. 规定哪些概念应作为标签、alias 或 modifier，而不是新的一级分类。
6. 给出统一的领域文档模板、命名规则和实施顺序。

本文档不直接产生 SVG，不替代 Catalog，也不重新定义 24×24、六 weight、stroke、fill 或 duotone 技术契约。

---

## 1. 当前基线 / Current Library Baseline

当前 `docs/` 已有 5 个功能性大类和 1 个独立品牌资源库：

| 领域 | 当前输入文档 | 分类数 | 当前文档条目 / 唯一 key | 组件族 | 状态 |
|---|---|---:|---:|---|---|
| 系统与产品界面 / System & Product UI | `library-admin-icon.md` | 50 | 1626 / 1350 | `AdminIcon` | 已建立 |
| 媒体与创作 / Media & Creative | `library-media-icon.md` | 50 | 1917 / 1815 | `MediaIcon` | 已建立 |
| 体育与健身 / Sports & Fitness | `library-sports-icon.md` | 90 | 1704 / 1592 | `SportIcon` | 已建立 |
| 居家生活 / Home & Living | `library-home-icon.md` | 60 | 1815 / 1670 | `HomeIcon` | 已建立 |
| 工业设备与制造 / Industrial Equipment & Manufacturing | `library-industrial-equipment-icon.md` | 20 | 270 / 270 | `IndustrialIcon` | 已建立 |
| 品牌 Logo / Brand Logos | `library-brand-icon.md` | 14 个品牌组 | 286 / 253 | `BrandIcon` | 独立资源 |

计数说明：

- “条目”按当前双语 bullet 中的 code key 粗计。
- “唯一 key”去除了同一 key 在多个分类中的重复出现。
- 重复出现可以表示多分类归属，但最终只对应一个 canonical icon。
- `library-media-icon.md` 的文字概览写为 1918，当前按 bullet 提取为 1917；后续应在该领域文档内单独对齐。
- 文档 Desired Set 数量不等于 Catalog 当前已实现数量。

### 1.1 推荐公开名称调整

- 当前网站中的“系统”可继续作为简短导航名称；完整领域名建议使用“系统与产品界面”。
- 当前网站中的“设备”建议逐步改为“工业设备”，避免与未来“科技与消费电子”混淆。
- 当前网站中的“媒体”建议在文档和产品介绍中扩展为“媒体与创作”。
- 品牌 Logo 永远不并入功能性图标计数与六 weight 生产路径。

---

## 2. 总分类原则 / Taxonomy Principles

### 2.1 一级分类以真实搜索意图为中心

一级分类应回答用户的第一层问题：

> “我正在做哪一类产品或表达哪一类现实世界对象？”

例如：

- 正在做医院或健康产品 → 医疗与健康。
- 正在做地图、车辆、航班或旅行产品 → 交通、地图与旅行。
- 正在做课程、实验、论文或知识产品 → 教育、知识与科学。

一级分类不应只是一个状态、动作、技术属性或视觉风格。

### 2.2 一个 canonical owner，多维度检索

每个功能性 icon MUST 有一个主要领域；可以同时拥有多个 secondary categories 和 tags。

```yaml
name: ambulance
primary_category: medical-healthcare
secondary_categories:
  - transportation-travel
  - city-public-services
tags:
  - emergency
  - rescue
  - vehicle
  - hospital
```

页面可以在多个入口展示它，但 source SVG、canonical name 和 React component 只有一份。

### 2.3 同义词用 alias，不重复绘制

```yaml
canonical: trash
aliases:
  - delete
  - bin
```

如果两个术语表达同一 geometry，应优先使用 alias。只有当对象在 16px 下需要不同轮廓才能被正确理解时，才建立新图标。

### 2.4 领域边界优先于“什么都放一点”

一个领域文档必须能用一句话说明：

- 收录什么；
- 不收录什么；
- 与相邻领域如何分工。

如果无法写清边界，应先作为已有领域的子分类或 tag，而不是新建一级分类。

### 2.5 一级领域的准入条件

建议同时满足以下条件再新建 `library-*.md`：

1. 有独立、稳定的用户搜索意图。
2. 至少可形成 20 个连贯的二级分类。
3. 预计至少有 200–300 个唯一 leaf keys。
4. 拥有独立的对象词汇或轮廓语言，而不只是现有图标的状态组合。
5. 与现有领域的重叠可以通过 canonical owner 规则解决。
6. 能规划至少 2 个实施 Phase，而不是一次性的小集合。

### 2.6 品牌、工程符号与功能图标分离

```text
Functional Icon = Hertls 六 weight 语义图标
BrandIcon       = 官方第三方品牌资产
IndustrialSymbol / DiagramSymbol = P&ID、ISA、IEC 等专业工程符号
```

三者不应因为视觉上都是 SVG 就混在同一 taxonomy 中。

---

## 3. 推荐的最终一级分类 / Recommended Final Top-Level Taxonomy

```text
Hertls Icon
├── 01 System & Product UI            系统与产品界面             [现有]
├── 02 Media & Creative               媒体与创作                 [现有]
├── 03 Sports & Fitness               体育与健身                 [现有]
├── 04 Home & Living                  居家生活                   [现有]
├── 05 Industrial & Manufacturing     工业设备与制造             [现有]
├── 06 Medical & Healthcare           医疗与健康                 [建议 P0]
├── 07 Transportation, Maps & Travel  交通、地图与旅行           [建议 P0]
├── 08 Education, Knowledge & Science 教育、知识与科学           [建议 P0]
├── 09 Nature, Animals & Environment  自然、动物与环境           [建议 P0]
├── 10 Food, Beverage & Hospitality   食品、饮品与餐旅服务       [建议 P1]
├── 11 City, Architecture & Public    城市、建筑与公共服务       [建议 P1]
├── 12 People, Occupations & Society  人物、职业与社会           [建议 P1]
├── 13 Commerce, Finance & Logistics  商业、金融与物流           [建议 P1]
├── 14 Agriculture, Forestry & Fishery农业、林业与渔业           [建议 P2]
├── 15 Fashion, Beauty & Personal Care时尚、美妆与个人护理       [建议 P2]
├── 16 Culture, Arts & Events         文化、艺术与活动           [建议 P2]
│
├── Conditional Vertical Packs       达到规模后再拆分
│   ├── Technology & Electronics      科技、电子与互联设备
│   ├── Construction & Property       建筑施工、地产与物业
│   ├── Energy & Utilities            能源、公用事业与可持续
│   ├── Government, Law & Emergency   政务、法律、安全与应急
│   ├── Space & Astronomy             太空与天文
│   └── Defense & Specialist          国防及其他专业垂直包
│
└── 99 Brand Logos                    品牌 Logo                  [现有独立资源]
```

### 3.1 推荐领域文档与组件族

| 领域 | 推荐文件 | 推荐组件族 |
|---|---|---|
| 医疗与健康 | `library-medical-healthcare-icon.md` | `MedicalIcon` |
| 交通、地图与旅行 | `library-transport-travel-icon.md` | `TransportIcon` |
| 教育、知识与科学 | `library-education-science-icon.md` | `EducationIcon` |
| 自然、动物与环境 | `library-nature-environment-icon.md` | `NatureIcon` |
| 食品、饮品与餐旅服务 | `library-food-hospitality-icon.md` | `FoodIcon` |
| 城市、建筑与公共服务 | `library-city-public-service-icon.md` | `CityIcon` |
| 人物、职业与社会 | `library-people-society-icon.md` | `PeopleIcon` |
| 商业、金融与物流 | `library-commerce-finance-icon.md` | `CommerceIcon` |
| 农业、林业与渔业 | `library-agriculture-icon.md` | `AgricultureIcon` |
| 时尚、美妆与个人护理 | `library-fashion-beauty-icon.md` | `LifestyleIcon` |
| 文化、艺术与活动 | `library-culture-events-icon.md` | `CultureIcon` |

组件族用于设计组织和文档定位；运行时是否暴露统一 `Icon` API 或多个 wrapper，由代码架构另行决定。

---

## 4. 现有领域的定位与边界 / Existing Domain Boundaries

### 4.1 系统与产品界面 / System & Product UI

**来源：** `library-admin-icon.md`

收录：导航、通用操作、用户账号、权限、状态、通知、文件、表格、表单、数据、工作流、后台业务对象、开发者平台、云与运维等产品界面语义。

不收录：现实世界中需要独立轮廓的专业对象。例如真实的人体器官、车型、动物物种、工业机器、食材或城市建筑，应归入对应领域。

边界规则：

- `user-add` 表示账号操作，归系统。
- `doctor` 表示真实职业人物，归医疗或人物。
- `invoice` 作为后台记录可归系统；专业金融票据体系可在商业金融领域扩展。
- `device-online` 表示设备状态可归系统；具体手机、路由器、仪器轮廓归其对象领域。

### 4.2 媒体与创作 / Media & Creative

**来源：** `library-media-icon.md`

收录：播放、音频、视频、摄影、剪辑、调色、字幕、直播、广播、流媒体、创作者工具、版权、媒体资产和 AI 媒体工作流。

不收录：真实艺术文化场所、节庆活动、普通消费电子全品类、品牌平台 Logo。

边界规则：

- `camera`、`timecode`、`multicam` 归媒体。
- `surveillance-camera` 归城市公共安全或居家安防。
- `industrial-camera` 归工业设备。
- YouTube、抖音等官方标识归 `BrandIcon`。

### 4.3 体育与健身 / Sports & Fitness

**来源：** `library-sports-icon.md`

收录：运动项目、动作、器材、规则、比赛、球队、训练、数据、场馆、票务、体育媒体、体能和康复。

不收录：通用医疗诊疗、普通户外自然对象、品牌球队与联赛 Logo。

边界规则：

- `knee-injury` 可在体育中作为运动伤病语义；临床膝关节诊断归医疗。
- `hiking` 表示运动活动归体育；`mountain` 作为地形归自然。
- 联赛、球队、赛事官方 Logo 归品牌资源。

### 4.4 居家生活 / Home & Living

**来源：** `library-home-icon.md`

收录：住宅空间、家具、家电、厨房、卫浴、清洁、家庭成员、宠物照护、智能家居、家庭服务、物业和家庭状态。

不收录：城市级公共建筑、专业餐饮服务、野生动物物种、工业设备和建筑施工全流程。

边界规则：

- `dog-house`、`pet-feeder` 归居家；`wolf`、`eagle` 归自然动物。
- `oven` 归居家；`industrial-oven` 归工业；`restaurant-kitchen` 归餐旅服务。
- `apartment` 可在居家表达居住类型；城市领域负责其城市建筑语义。

### 4.5 工业设备与制造 / Industrial Equipment & Manufacturing

**来源：** `library-industrial-equipment-icon.md`

收录：可辨识的工业设备、机器、过程设备、输送起重、机器人、传感器、工业安全、维护和 IIoT。

不收录：仅靠文字或角标区分的设备、普通 UI 状态、消费电子、工程标准符号和品牌 Logo。

边界规则：

- 同形设备行业叫法不同优先 alias。
- 运行、故障、维护等状态优先使用组合 modifier。
- P&ID / ISA / IEC 图形应建立独立 `IndustrialSymbol` 体系。
- 对外导航名称建议使用“工业设备”，不要只写“设备”。

### 4.6 品牌 Logo / Brand Logos

**来源：** `library-brand-icon.md`

品牌资产是独立资源类型：优先使用官方 SVG，保持官方比例与颜色，不重新绘制为 Hertls 六 weight 图标。

---

## 5. 建议新增的核心领域 / Recommended Core Domains

### 5.1 医疗与健康 / Medical & Healthcare

**建议优先级：P0**  
**推荐文件：** `library-medical-healthcare-icon.md`  
**建议规模：** 800–1400 个唯一 key  
**定位：** 覆盖医疗产品、医院系统、健康应用、药房、急救、康复、公共卫生和生命科学的真实专业语义。

#### 推荐二级分类

1. 医疗总览 / Healthcare Overview
2. 人体与解剖 / Human Anatomy
3. 器官系统 / Organs & Body Systems
4. 骨骼与关节 / Bones & Joints
5. 症状 / Symptoms
6. 疾病与状况 / Diseases & Conditions
7. 生命体征 / Vital Signs
8. 健康指标 / Health Metrics
9. 检查与诊断 / Examination & Diagnosis
10. 医学影像 / Medical Imaging
11. 实验室检验 / Laboratory Tests
12. 样本与采集 / Samples & Collection
13. 临床科室 / Clinical Departments
14. 医院与诊所 / Hospital & Clinic
15. 医护人员 / Medical Professionals
16. 患者与照护 / Patient & Care
17. 急诊与急救 / Emergency & First Aid
18. 手术与麻醉 / Surgery & Anesthesia
19. 治疗与疗法 / Treatment & Therapy
20. 药品与药房 / Medication & Pharmacy
21. 医疗器械 / Medical Devices
22. 住院与病房 / Inpatient & Ward
23. 门诊与预约 / Outpatient & Appointment
24. 母婴与生殖健康 / Maternal & Reproductive Health
25. 儿科 / Pediatrics
26. 老年健康 / Geriatric Care
27. 牙科 / Dental
28. 眼科与视力 / Vision & Ophthalmology
29. 耳鼻喉与听力 / ENT & Hearing
30. 心理与精神健康 / Mental Health
31. 康复与物理治疗 / Rehabilitation & Physiotherapy
32. 无障碍与辅助技术 / Accessibility & Assistive Technology
33. 营养与膳食 / Nutrition & Diet
34. 健身与健康管理 / Wellness & Preventive Care
35. 传染病与感染控制 / Infection & Prevention
36. 公共卫生 / Public Health
37. 远程医疗 / Telemedicine
38. 医疗记录 / Medical Records
39. 医疗保险与结算 / Health Insurance & Billing
40. 生物技术与基因 / Biotechnology & Genomics
41. 兽医与动物医疗 / Veterinary Care
42. 医疗状态与警报 / Medical Status & Alerts

#### 边界

- 家庭药箱、家庭护理场景可在居家展示，但 canonical medical object 归医疗。
- 体育康复只保留运动语义；临床治疗、器官和检查归医疗。
- 医疗设备的临床用途归医疗；其生产制造设备归工业。
- 医院官方 Logo 归品牌；医院建筑可 secondary 关联城市公共服务。

#### 推荐实施阶段

- Phase 1：人体、症状、生命体征、急救、医院、医护人员。
- Phase 2：诊断、影像、检验、药品、治疗、手术。
- Phase 3：专科、母婴、儿科、老年、牙科、眼科、心理、康复。
- Phase 4：公共卫生、远程医疗、保险、生命科学和长尾专业语义。

### 5.2 交通、地图与旅行 / Transportation, Maps & Travel

**建议优先级：P0**  
**推荐文件：** `library-transport-travel-icon.md`  
**建议规模：** 900–1500 个唯一 key  
**定位：** 覆盖车辆、道路、公共交通、地图导航、航空航海、物流出行、旅行和住宿。

#### 推荐二级分类

1. 交通总览 / Transportation Overview
2. 乘用车 / Passenger Cars
3. 电动车与充电 / Electric Vehicles & Charging
4. 卡车与货运车辆 / Trucks & Freight Vehicles
5. 公交与客运 / Bus & Coach
6. 出租车与网约车 / Taxi & Ride Hailing
7. 摩托车 / Motorcycles
8. 自行车 / Bicycles
9. 微出行 / Micromobility
10. 铁路与列车 / Rail & Trains
11. 地铁与城市轨道 / Metro & Urban Rail
12. 车站与站台 / Stations & Platforms
13. 道路与车道 / Roads & Lanes
14. 路口与交通控制 / Junctions & Traffic Control
15. 交通标志 / Traffic Signs
16. 信号灯 / Traffic Signals
17. 停车 / Parking
18. 驾驶操作 / Driving Actions
19. 车辆控制 / Vehicle Controls
20. 车辆状态 / Vehicle Status
21. 车辆维护 / Vehicle Maintenance
22. 燃油与能源 / Fuel & Energy
23. 地图 / Maps
24. 地点与地标 / Places & Landmarks
25. 定位与坐标 / Location & Coordinates
26. 导航与方向 / Navigation & Direction
27. 路线规划 / Route Planning
28. 实时路况 / Traffic & Road Conditions
29. 公共交通服务 / Public Transit Services
30. 航空器 / Aircraft
31. 机场与航站楼 / Airport & Terminal
32. 航班与登机 / Flight & Boarding
33. 船舶与航海 / Ships & Maritime
34. 港口与码头 / Port & Harbor
35. 货运与物流 / Freight & Logistics
36. 配送与最后一公里 / Delivery & Last Mile
37. 共享与租赁交通 / Shared & Rental Mobility
38. 自动驾驶 / Autonomous Mobility
39. 无障碍出行 / Accessible Mobility
40. 交通安全与救援 / Transport Safety & Rescue
41. 旅行计划 / Travel Planning
42. 行李 / Luggage
43. 酒店与住宿 / Hotel & Accommodation
44. 景点与旅游活动 / Attractions & Tourism
45. 护照、签证与边检 / Passport, Visa & Border
46. 旅行服务 / Travel Services
47. 旅行状态与中断 / Travel Status & Disruption

#### 边界

- 叉车、吊车、工程车辆归工业，乘用与公共交通工具归本领域。
- 体育自行车动作归体育；自行车作为交通工具归本领域。
- 地图 UI 的缩放、图层操作可归系统；地点、路线、路况对象归本领域。
- 酒店房间内的床、灯、家电归居家；酒店服务、预订、入住归本领域。

#### 拆分条件

当本领域超过约 1200 个唯一 key 时，可拆为：

- `library-transport-mobility-icon.md`
- `library-maps-travel-hospitality-icon.md`

### 5.3 教育、知识与科学 / Education, Knowledge & Science

**建议优先级：P0**  
**推荐文件：** `library-education-science-icon.md`  
**建议规模：** 700–1300 个唯一 key  
**定位：** 覆盖学校、课程、学习行为、学科、实验、研究、知识管理和学术成果。

#### 推荐二级分类

1. 教育总览 / Education Overview
2. 学校与校园 / School & Campus
3. 教室与学习空间 / Classroom & Learning Space
4. 学生 / Students
5. 教师与教育角色 / Teachers & Education Roles
6. 教学行为 / Teaching Activities
7. 学习行为 / Learning Activities
8. 课程与课堂 / Courses & Lessons
9. 课程体系 / Curriculum
10. 作业与练习 / Homework & Practice
11. 考试与测验 / Exams & Quizzes
12. 评分与反馈 / Grading & Feedback
13. 成绩与学习进度 / Achievement & Progress
14. 证书与学历 / Certificates & Degrees
15. 图书与阅读 / Books & Reading
16. 图书馆与知识库 / Library & Knowledge Base
17. 笔记与学习工具 / Notes & Study Tools
18. 语言学习 / Language Learning
19. 数学 / Mathematics
20. 物理 / Physics
21. 化学 / Chemistry
22. 生物与生命科学 / Biology & Life Science
23. 地球与地理科学 / Earth & Geography Science
24. 天文基础 / Astronomy Basics
25. 计算机科学 / Computer Science
26. 工程与技术教育 / Engineering Education
27. 社会科学 / Social Science
28. 人文与历史 / Humanities & History
29. 艺术教育 / Arts Education
30. 实验室 / Laboratory
31. 实验器材 / Lab Equipment
32. 实验与观察 / Experiment & Observation
33. 研究流程 / Research Workflow
34. 数据采集 / Data Collection
35. 论文与出版 / Papers & Publication
36. 引用与参考 / Citation & Reference
37. 学术合作 / Academic Collaboration
38. 在线教育 / E-learning
39. 职业教育与培训 / Vocational Training
40. 儿童学习 / Early Learning
41. 特殊教育与无障碍 / Special Education & Accessibility
42. 教务与校园管理 / Academic Administration
43. 学术状态与提醒 / Academic Status & Alerts

#### 边界

- 视频课程的播放、字幕、录制归媒体；课程、作业、考试和学习成果归教育。
- 实验室仪器作为科研语义归教育科学；其工业生产设备归工业。
- 学校建筑可 secondary 关联城市公共服务。
- 当实验、研究和太空内容超过约 500 个唯一 key，可进一步拆分 `ScienceIcon` 或 `SpaceIcon`。

### 5.4 自然、动物与环境 / Nature, Animals & Environment

**建议优先级：P0**  
**推荐文件：** `library-nature-environment-icon.md`  
**建议规模：** 900–1500 个唯一 key  
**定位：** 覆盖自然地貌、动植物、天气、气候、生态、灾害、环境保护和地球系统。

#### 推荐二级分类

1. 自然总览 / Nature Overview
2. 地球与地貌 / Earth & Landforms
3. 山地与高原 / Mountains & Highlands
4. 平原、丘陵与峡谷 / Plains, Hills & Canyons
5. 沙漠与荒地 / Desert & Drylands
6. 森林与林地 / Forest & Woodland
7. 草原与湿地 / Grassland & Wetland
8. 河流与湖泊 / Rivers & Lakes
9. 海洋与海岸 / Ocean & Coast
10. 岛屿与冰川 / Islands & Glaciers
11. 岩石、矿物与地质 / Rocks, Minerals & Geology
12. 土壤 / Soil
13. 植物总览 / Plants Overview
14. 树木 / Trees
15. 花卉 / Flowers
16. 草本与灌木 / Herbs & Shrubs
17. 真菌 / Fungi
18. 哺乳动物 / Mammals
19. 鸟类 / Birds
20. 鱼类 / Fish
21. 海洋生物 / Marine Life
22. 爬行动物 / Reptiles
23. 两栖动物 / Amphibians
24. 昆虫 / Insects
25. 蛛形与无脊椎动物 / Arachnids & Invertebrates
26. 野生动物 / Wildlife
27. 家养动物与物种 / Domestic Animals & Species
28. 栖息地 / Habitats
29. 食物链与生态关系 / Food Chain & Ecology
30. 生物多样性 / Biodiversity
31. 天气总览 / Weather Overview
32. 晴、云与能见度 / Sun, Cloud & Visibility
33. 雨、雪与冰 / Rain, Snow & Ice
34. 风与气流 / Wind & Airflow
35. 雷暴与强对流 / Thunderstorm & Severe Weather
36. 温度与湿度 / Temperature & Humidity
37. 季节 / Seasons
38. 气候 / Climate
39. 自然灾害 / Natural Disasters
40. 地震、火山与海啸 / Earthquake, Volcano & Tsunami
41. 洪水、干旱与山火 / Flood, Drought & Wildfire
42. 空气、水与土壤污染 / Air, Water & Soil Pollution
43. 环境监测 / Environmental Monitoring
44. 生态保护 / Conservation
45. 濒危与物种保护 / Endangered Species
46. 碳排放与气候行动 / Carbon & Climate Action
47. 循环经济与回收 / Circular Economy & Recycling
48. 自然资源 / Natural Resources
49. 地球、月球与基础天文 / Earth, Moon & Basic Astronomy
50. 环境状态与警报 / Environmental Status & Alerts

#### 边界

- 宠物用品和家庭照护归居家；动物物种与生态归自然。
- 农作物的农业生产语义归农业；植物物种和自然生态归自然。
- 家庭天气联动归居家；天气对象与自然灾害归自然。
- 工业污染处理设备归工业；污染、生态影响和环境状态归自然。
- 当空间对象、航天器与天文观测超过约 300 个 key 时，拆分太空与天文领域。

#### 推荐实施阶段

- Phase 1：基础地貌、常见动植物、天气和季节。
- Phase 2：生态系统、海洋、灾害与环境状态。
- Phase 3：物种长尾、地质、气候、保护与可持续语义。

### 5.5 食品、饮品与餐旅服务 / Food, Beverage & Hospitality

**建议优先级：P1**  
**推荐文件：** `library-food-hospitality-icon.md`  
**建议规模：** 700–1200 个唯一 key  
**定位：** 覆盖食材、菜品、饮料、餐饮服务、食品标签、外卖、酒店服务和待客场景。

#### 推荐二级分类

1. 食品总览 / Food Overview
2. 水果 / Fruits
3. 蔬菜 / Vegetables
4. 谷物与主食 / Grains & Staples
5. 肉类 / Meat
6. 家禽 / Poultry
7. 水产与海鲜 / Seafood
8. 蛋类 / Eggs
9. 乳制品 / Dairy
10. 豆类、坚果与种子 / Legumes, Nuts & Seeds
11. 香草、香料与调味品 / Herbs, Spices & Seasoning
12. 油脂与酱料 / Oils & Sauces
13. 面包与烘焙 / Bread & Bakery
14. 甜点与糖果 / Desserts & Sweets
15. 零食 / Snacks
16. 早餐 / Breakfast
17. 汤、沙拉与轻食 / Soup, Salad & Light Meals
18. 正餐与菜品 / Meals & Dishes
19. 快餐与街头食品 / Fast Food & Street Food
20. 地域与世界料理 / Regional & World Cuisine
21. 素食与植物饮食 / Vegetarian & Plant-based
22. 健康食品 / Healthy Food
23. 饮料总览 / Beverage Overview
24. 水与气泡饮料 / Water & Soft Drinks
25. 果汁与奶昔 / Juice & Smoothies
26. 咖啡 / Coffee
27. 茶 / Tea
28. 酒类与调酒 / Alcohol & Cocktails
29. 餐厅 / Restaurant
30. 咖啡馆、酒吧与烘焙店 / Cafe, Bar & Bakery Shop
31. 菜单与点餐 / Menu & Ordering
32. 桌台与用餐服务 / Table & Dining Service
33. 厨师与餐饮人员 / Chef & Food Service Staff
34. 预订、排队与座位 / Reservation, Queue & Seating
35. 外卖与自取 / Delivery & Takeaway
36. 餐饮支付与小费 / Payment & Tipping
37. 餐饮评价 / Rating & Review
38. 餐饮空间与宴会 / Dining Space & Banquet
39. 酒店与住宿服务 / Hotel & Accommodation Service
40. 前台、礼宾与客房服务 / Reception, Concierge & Room Service
41. 酒店设施 / Hospitality Amenities
42. 食品包装 / Food Packaging
43. 食品储存与保鲜 / Storage & Freshness
44. 食品安全与卫生 / Food Safety & Hygiene
45. 过敏原与饮食限制 / Allergens & Dietary Restrictions
46. 营养标签 / Nutrition Labels
47. 餐饮状态与提醒 / Food Service Status & Alerts

#### 边界

- 锅具、家电和家庭厨房空间归居家；食材、菜品和餐饮服务归本领域。
- 食品加工机械归工业；食品生产、消费和服务语义归本领域。
- 酒店房间中的家居对象可复用居家图标；预订、入住、礼宾和服务归本领域。
- 餐厅、咖啡品牌 Logo 归品牌资源。

#### 拆分条件

当酒店、旅行住宿和餐饮各自超过约 500 个 key 时，可将 Hospitality 拆至交通旅行领域，食品领域保留 Food & Beverage。

### 5.6 城市、建筑与公共服务 / City, Architecture & Public Services

**建议优先级：P1**  
**推荐文件：** `library-city-public-service-icon.md`  
**建议规模：** 800–1400 个唯一 key  
**定位：** 覆盖城市空间、建筑类型、公共基础设施、政府设施、市政服务、公共安全和社区生活。

#### 推荐二级分类

1. 城市总览 / City Overview
2. 城市天际线与街区 / Skyline & District
3. 住宅建筑类型 / Residential Buildings
4. 商业建筑 / Commercial Buildings
5. 办公建筑 / Office Buildings
6. 零售与市场建筑 / Retail & Market Buildings
7. 教育建筑 / Education Buildings
8. 医疗建筑 / Healthcare Buildings
9. 文化建筑 / Cultural Buildings
10. 宗教建筑 / Religious Buildings
11. 体育与活动场馆 / Sports & Event Venues
12. 政府与行政建筑 / Government Buildings
13. 公共空间 / Public Spaces
14. 公园与绿地 / Parks & Green Space
15. 街道设施 / Street Furniture
16. 道路、桥梁与隧道 / Roads, Bridges & Tunnels
17. 步行与骑行基础设施 / Pedestrian & Cycling Infrastructure
18. 公共交通设施 / Public Transport Infrastructure
19. 城市照明 / Urban Lighting
20. 城市标识与导视 / Urban Signage & Wayfinding
21. 供水与排水 / Water & Sewer
22. 电力与燃气设施 / Power & Gas Infrastructure
23. 通信基础设施 / Communication Infrastructure
24. 垃圾与回收服务 / Waste & Recycling Service
25. 邮政与快递设施 / Postal & Delivery Facilities
26. 公共卫生设施 / Public Health Facilities
27. 消防与救援 / Fire & Rescue
28. 警务与治安 / Police & Public Safety
29. 应急避难与灾害响应 / Shelter & Disaster Response
30. 政务服务 / Government Services
31. 证照与许可 / Permit & Licensing
32. 法院与司法设施 / Courts & Justice Facilities
33. 社区与社会服务 / Community & Social Service
34. 无障碍城市 / Accessible City
35. 建筑结构与构件 / Building Structure & Components
36. 建筑图纸与规划 / Architecture & Planning
37. 城市规划与土地使用 / Urban Planning & Land Use
38. 房地产与物业 / Real Estate & Property
39. 建筑维护 / Building Maintenance
40. 智慧城市 / Smart City
41. 城市数据与监测 / Urban Data & Monitoring
42. 地标与纪念物 / Landmarks & Monuments
43. 城市状态与警报 / City Status & Alerts

#### 边界

- 住宅内部空间、家具和家庭管理归居家；城市尺度的建筑类型和公共设施归本领域。
- 车辆与线路归交通；车站、道路、桥梁等城市基础设施可归本领域并 secondary 关联交通。
- 法律文件和后台审批动作归系统；法院、政务机构和公共服务对象归本领域。
- 重型施工机械归工业；建筑结构、城市规划和地产对象归本领域或后续建筑地产垂直包。

### 5.7 人物、职业与社会 / People, Occupations & Society

**建议优先级：P1**  
**推荐文件：** `library-people-society-icon.md`  
**建议规模：** 700–1200 个唯一 key  
**定位：** 覆盖真实人物、年龄、姿态、表情、职业、关系、社会角色、社区活动和包容性表达。

#### 推荐二级分类

1. 人物总览 / People Overview
2. 单人、双人与群体 / Individual, Pair & Group
3. 年龄阶段 / Age Groups
4. 家庭角色 / Family Roles
5. 关系与社交 / Relationships & Social
6. 人物头像 / Human Avatars
7. 面部表情 / Facial Expressions
8. 情绪 / Emotions
9. 手势 / Hand Gestures
10. 身体姿态 / Body Poses
11. 行走、坐立与日常动作 / Everyday Movement
12. 沟通与对话 / Communication
13. 工作与办公角色 / Business & Office Roles
14. 医疗职业 / Healthcare Professions
15. 教育职业 / Education Professions
16. 科研与技术职业 / Science & Technology Professions
17. 创意与媒体职业 / Creative & Media Professions
18. 餐饮与服务职业 / Hospitality & Service Professions
19. 工程、制造与技工 / Engineering, Manufacturing & Trades
20. 建筑与施工职业 / Construction Professions
21. 交通与物流职业 / Transport & Logistics Professions
22. 农业与户外职业 / Agriculture & Outdoor Professions
23. 政府与公共服务职业 / Government & Public Service Roles
24. 安保、消防与救援角色 / Security, Fire & Rescue Roles
25. 体育角色 / Sports Roles
26. 艺术与表演者 / Artists & Performers
27. 志愿者与公益 / Volunteer & Charity
28. 社区与公民参与 / Community & Civic Participation
29. 育儿与照护 / Parenting & Caregiving
30. 儿童与青少年活动 / Children & Youth Activities
31. 老年生活 / Senior Life
32. 无障碍人物 / Accessible & Disabled People
33. 辅助设备使用者 / Assistive Device Users
34. 多元与包容 / Diversity & Inclusion
35. 安全与防护穿戴 / Safety & Protective Wear
36. 人物健康状态 / Human Health States
37. 工作状态 / Work Status
38. 远程工作 / Remote Work
39. 人群与人口统计 / Crowd & Demographics
40. 人物状态与提醒 / People Status & Alerts

#### 边界

- `user`、`user-add`、`role` 等账号和权限语义归系统。
- `doctor`、`teacher`、`chef` 等真实职业人物归本领域，并可 secondary 关联对应行业。
- 体育运动姿态与比赛动作归体育；普通身体姿态与职业人物归本领域。
- 禁止依赖刻板外貌表达职业、国籍、族群或身份；优先使用服装、工具和场景线索。

### 5.8 商业、金融与物流 / Commerce, Finance & Logistics

**建议优先级：P1**  
**推荐文件：** `library-commerce-finance-icon.md`  
**建议规模：** 800–1400 个唯一 key  
**定位：** 覆盖现实世界中的零售、支付、银行、保险、投资、贸易、仓储、运输和供应链对象。

#### 推荐二级分类

1. 商业总览 / Commerce Overview
2. 产品与商品 / Products & Goods
3. 商品目录 / Product Catalog
4. 商店与市场 / Store & Marketplace
5. 购物车与结账 / Cart & Checkout
6. 订单 / Orders
7. 价格与折扣 / Pricing & Discount
8. 优惠券与促销 / Coupon & Promotion
9. 会员与忠诚度 / Membership & Loyalty
10. 收银与 POS / Checkout & POS
11. 支付方式 / Payment Methods
12. 银行卡与数字钱包 / Cards & Digital Wallets
13. 现金与货币 / Cash & Currency
14. 银行与账户 / Banking & Accounts
15. 转账与汇款 / Transfer & Remittance
16. 储蓄与存款 / Savings & Deposit
17. 贷款与信贷 / Loans & Credit
18. 投资与证券 / Investment & Securities
19. 市场与交易 / Market & Trading
20. 保险 / Insurance
21. 税务 / Tax
22. 发票、账单与收据 / Invoice, Bill & Receipt
23. 会计与记账 / Accounting & Bookkeeping
24. 预算 / Budgeting
25. 收入、支出与利润 / Income, Expense & Profit
26. 订阅与计费 / Subscription & Billing
27. 捐赠与公益支付 / Donation & Charity Payment
28. 风险与欺诈 / Risk & Fraud
29. KYC、AML 与合规 / KYC, AML & Compliance
30. 采购 / Procurement
31. 供应商 / Suppliers
32. 库存 / Inventory
33. 仓库 / Warehouse
34. 包裹与包装 / Parcel & Packaging
35. 运输与货运 / Shipping & Freight
36. 配送 / Delivery
37. 冷链 / Cold Chain
38. 海关与跨境贸易 / Customs & Cross-border Trade
39. 退货与退款 / Return & Refund
40. 售后与客服 / After-sales & Customer Service
41. 供应链追踪 / Supply Chain Tracking
42. 商业数据与报表 / Commerce Analytics & Reports
43. 商业状态与警报 / Commerce Status & Alerts

#### 边界

- 后台表格、筛选、审批等通用操作归系统；银行、保险、货币和物流对象归本领域。
- 工业仓储设备归工业；库存、包裹、运输和供应链业务语义归本领域。
- 乘用出行与公共交通归交通；货运、跨境贸易和履约归本领域。
- 电商平台、银行和支付品牌官方 Logo 归品牌资源。

#### 拆分条件

当规模超过约 1200 个唯一 key 时，可拆为：

- `library-commerce-retail-logistics-icon.md`
- `library-finance-banking-insurance-icon.md`

### 5.9 农业、林业与渔业 / Agriculture, Forestry & Fisheries

**建议优先级：P2**  
**推荐文件：** `library-agriculture-icon.md`  
**建议规模：** 500–900 个唯一 key  
**定位：** 覆盖农场、作物、畜牧、林业、渔业、农业生产、农资、精准农业和农产品供应链。

#### 推荐二级分类

1. 农业总览 / Agriculture Overview
2. 农场与农村设施 / Farm & Rural Facilities
3. 耕地与土地 / Farmland & Land
4. 土壤与土壤管理 / Soil & Soil Management
5. 种子与育苗 / Seed & Nursery
6. 作物 / Crops
7. 谷物 / Grains
8. 蔬菜种植 / Vegetable Farming
9. 果园与水果种植 / Orchard & Fruit Farming
10. 茶园、咖啡与经济作物 / Plantation & Cash Crops
11. 温室与设施农业 / Greenhouse & Controlled Agriculture
12. 灌溉 / Irrigation
13. 施肥与养分 / Fertilizer & Nutrients
14. 病虫害管理 / Pest & Disease Management
15. 农药与生物防治 / Pesticide & Biological Control
16. 播种与栽培 / Sowing & Cultivation
17. 收获 / Harvesting
18. 农具 / Farm Tools
19. 农业机械 / Agricultural Machinery
20. 畜牧 / Livestock
21. 家禽 / Poultry
22. 乳业 / Dairy Farming
23. 饲料与喂养 / Feed & Feeding
24. 动物健康 / Animal Health
25. 水产养殖 / Aquaculture
26. 捕捞与渔业 / Fishing & Fisheries
27. 林业 / Forestry
28. 木材采伐与更新 / Logging & Reforestation
29. 蜂业 / Beekeeping
30. 农产品加工 / Agricultural Processing
31. 农产品储存 / Agricultural Storage
32. 农产品质量与追溯 / Quality & Traceability
33. 农业天气 / Agricultural Weather
34. 水资源管理 / Agricultural Water Management
35. 精准农业 / Precision Agriculture
36. 农业传感器与无人机 / Farm Sensors & Drones
37. 农业数据 / Farm Data
38. 有机与可持续农业 / Organic & Sustainable Agriculture
39. 农业合作社与市场 / Cooperative & Farm Market
40. 农业安全与状态 / Agricultural Safety & Status

#### 边界

- 动植物物种和生态关系归自然；种植、养殖和生产管理归农业。
- 拖拉机、收割机等以农业作业为核心时归农业；通用发动机、液压件和工厂设备归工业。
- 食材作为消费对象归食品；作物、养殖和农产品生产归农业。
- 宠物医疗归医疗或居家，经济动物和农场动物归农业。

### 5.10 时尚、美妆与个人护理 / Fashion, Beauty & Personal Care

**建议优先级：P2**  
**推荐文件：** `library-fashion-beauty-icon.md`  
**建议规模：** 500–900 个唯一 key  
**定位：** 覆盖服装、鞋靴、配饰、美妆、护肤、美发、个人卫生、沙龙和时尚零售。

#### 推荐二级分类

1. 时尚总览 / Fashion Overview
2. 上装 / Tops
3. 下装 / Bottoms
4. 连衣裙与套装 / Dresses & Suits
5. 外套 / Outerwear
6. 内衣与家居服 / Underwear & Loungewear
7. 运动服饰 / Activewear
8. 鞋靴 / Footwear
9. 箱包 / Bags
10. 帽子与头饰 / Hats & Headwear
11. 眼镜 / Eyewear
12. 首饰 / Jewelry
13. 手表 / Watches
14. 围巾、腰带与小配件 / Scarves, Belts & Accessories
15. 面料与材质 / Fabrics & Materials
16. 裁剪、缝纫与制衣 / Tailoring & Sewing
17. 尺码与版型 / Size & Fit
18. 试衣与穿搭 / Fitting & Styling
19. 时尚系列与趋势 / Collection & Trend
20. 可持续时尚 / Sustainable Fashion
21. 美妆总览 / Beauty Overview
22. 彩妆 / Makeup
23. 护肤 / Skincare
24. 美发 / Hair Care & Styling
25. 美甲 / Nail Care
26. 香水与香氛 / Fragrance
27. 剃须与理容 / Shaving & Grooming
28. 口腔护理 / Oral Care
29. 身体护理 / Body Care
30. 个人卫生 / Personal Hygiene
31. 美容工具 / Beauty Tools
32. 沙龙与理发店 / Salon & Barbershop
33. SPA 与护理服务 / Spa & Wellness Service
34. 美妆零售 / Beauty Retail
35. 产品试用、色号与肤质 / Try-on, Shade & Skin Type
36. 美容预约与服务状态 / Beauty Appointment & Service Status

#### 边界

- 洗衣机、衣柜和家庭收纳归居家；服装品类、穿搭和护理产品归本领域。
- 人物职业形象归人物社会；服饰单品与美妆对象归本领域。
- 医疗皮肤病、牙科治疗和临床美容归医疗；日常护理与沙龙服务归本领域。
- 品牌服装、化妆品和奢侈品 Logo 归品牌资源。

### 5.11 文化、艺术与活动 / Culture, Arts & Events

**建议优先级：P2**  
**推荐文件：** `library-culture-events-icon.md`  
**建议规模：** 600–1100 个唯一 key  
**定位：** 覆盖艺术创作、文化场所、表演、文学、节庆、仪式、活动组织、娱乐体验和精神文化。

#### 推荐二级分类

1. 文化总览 / Culture Overview
2. 视觉艺术 / Visual Arts
3. 绘画与绘图 / Painting & Drawing
4. 雕塑与装置 / Sculpture & Installation
5. 手工艺 / Crafts
6. 摄影艺术 / Photography Art
7. 博物馆与美术馆 / Museum & Gallery
8. 文化遗产 / Cultural Heritage
9. 历史与考古 / History & Archaeology
10. 文学与写作 / Literature & Writing
11. 图书、出版与阅读活动 / Books, Publishing & Reading Events
12. 戏剧与舞台 / Theatre & Stage
13. 舞蹈与表演 / Dance & Performance
14. 音乐演出 / Music Performance
15. 电影文化 / Film Culture
16. 艺术家与表演者 / Artists & Performers
17. 文化场馆 / Cultural Venues
18. 展览与博览会 / Exhibition & Expo
19. 会议与大会 / Conference & Convention
20. 节日与节庆 / Festival & Celebration
21. 生日与纪念日 / Birthday & Anniversary
22. 婚礼与仪式 / Wedding & Ceremony
23. 派对与社交活动 / Party & Social Event
24. 节日装饰 / Holiday Decoration
25. 礼物与祝福 / Gift & Greeting
26. 活动策划 / Event Planning
27. 场地与舞台管理 / Venue & Stage Management
28. 票务与入场 / Ticketing & Entry
29. 日程、邀请与签到 / Schedule, Invitation & Check-in
30. 娱乐与游乐设施 / Entertainment & Amusement
31. 夜生活 / Nightlife
32. 传统与民俗 / Tradition & Folklore
33. 宗教与精神文化 / Religion & Spirituality
34. 宗教场所与仪式 / Worship Place & Ritual
35. 纪念、荣誉与奖项 / Memorial, Honor & Award
36. 文化保存与归档 / Preservation & Archive
37. 多语言与跨文化 / Multilingual & Cross-cultural
38. 无障碍文化活动 / Accessible Culture & Events
39. 活动状态与提醒 / Event Status & Alerts

#### 边界

- 媒体播放、录制、剪辑和流媒体技术归媒体；演出、艺术活动和文化体验归本领域。
- 体育比赛和体育场馆的赛事语义归体育；通用活动与展览归本领域。
- 城市中的博物馆、剧院建筑可 secondary 关联城市；内容和活动语义归文化。
- 官方节日、宗教组织、艺术机构 Logo 归品牌资源。

---

## 6. 条件型垂直领域 / Conditional Vertical Packs

以下领域先作为现有领域的子分类或 tag。只有满足一级领域准入条件后，才建立独立 `library-*.md`。

### 6.1 科技、电子与互联设备 / Technology, Electronics & Connected Devices

**建议拆分时机：** 消费电子与技术硬件超过约 400 个唯一 key。

建议范围：

- 电脑、手机、平板和可穿戴设备
- 显示器、打印机和办公外设
- 音频、影像与游戏硬件
- 芯片、主板、存储、电池和电子元件
- 网络硬件、连接器和无线技术
- 智能设备、IoT、机器人和 AR/VR 硬件
- 设备维护、拆装和硬件状态

边界：

- UI 中的设备状态归系统。
- 家用智能设备归居家。
- 专业媒体设备归媒体。
- 工业控制与设备归工业。

### 6.2 建筑施工、地产与物业 / Construction, Real Estate & Property

**建议拆分时机：** 城市领域中的建筑、施工和地产内容超过约 500 个唯一 key。

建议范围：建筑设计、施工流程、建筑工种、结构构件、建筑材料、工地安全、检查验收、房地产交易、租赁、物业和设施管理。

边界：重型机器归工业；住宅内部归居家；城市公共空间归城市；金融按揭归商业金融。

### 6.3 能源、公用事业与可持续 / Energy, Utilities & Sustainability

**建议拆分时机：** 发电、能源网络、水务、碳和公用事业超过约 500 个唯一 key。

建议范围：发电、输配电、储能、燃料、可再生能源、水务、燃气、热力、计量、能效、碳管理、废弃物和循环经济。

边界：家庭能源控制归居家；工业能源设备归工业；城市管网与公共设施归城市；自然生态影响归自然环境。

### 6.4 政务、法律、安全与应急 / Government, Law, Safety & Emergency

**建议拆分时机：** 政务、司法、公共安全和救援超过约 400 个唯一 key。

建议范围：政府机构、公民服务、选举与参与、法律文件、法院、执法、消防、救援、灾害管理、公共安全和应急通信。

边界：后台审批和权限归系统；城市公共设施归城市；医疗急救归医疗；工业安全归工业。

### 6.5 太空与天文 / Space & Astronomy

**建议拆分时机：** 天体、航天器、任务、观测和空间科学超过约 300 个唯一 key。

建议范围：太阳系、恒星、星系、天文现象、望远镜、卫星、火箭、航天器、空间站、任务、宇航员、地面站和空间天气。

初期可放在教育科学与自然环境中。

### 6.6 国防及其他专业垂直包 / Defense & Specialist Verticals

仅在产品明确需要、术语边界清晰、审核政策完善时建立。可包括国防、海事工程、航空工程、石油天然气、半导体制造等高度专业领域。

专业垂直包必须：

- 单独定义收录与排除范围；
- 避免将危险对象与通用操作混放；
- 由熟悉领域术语的人进行语义审核；
- 不用品牌、型号或文字标签代替图形识别。

---

## 7. 跨领域归属矩阵 / Cross-Domain Ownership Matrix

判断 canonical owner 时，先问“用户搜索这个图标时，最主要想表达什么对象或业务语义”，再用 secondary categories 和 tags 提供其他入口。

| 示例 | Primary owner | 可关联领域 | 归属说明 |
|---|---|---|---|
| `user-add` | 系统与产品界面 | 人物与社会 | 表示账号操作，不是真实人物职业 |
| `doctor` | 人物与社会或医疗 | 医疗与健康 | 真实职业人物；医疗产品可将医疗设为 primary |
| `hospital` | 医疗与健康 | 城市公共服务 | 医疗语义优先；建筑类型作为 secondary |
| `ambulance` | 医疗与健康 | 交通、城市 | 急救用途是主要识别语义 |
| `camera` | 媒体与创作 | 科技电子 | 通用创作设备 |
| `surveillance-camera` | 城市公共服务 | 居家、科技电子 | 安防用途优先 |
| `industrial-camera` | 工业设备 | 科技电子 | 工业检测用途优先 |
| `smartphone` | 科技电子 | 系统 | 具体硬件对象，不是 UI 设备状态 |
| `device-online` | 系统与产品界面 | 科技电子 | 状态语义优先 |
| `dog` | 自然动物 | 居家 | 物种本体归自然 |
| `pet-feeder` | 居家生活 | 自然动物 | 家庭照护用品归居家 |
| `horse-racing` | 体育与健身 | 自然动物 | 运动项目优先 |
| `tractor` | 农业 | 工业设备、交通 | 农业作业用途优先 |
| `forklift` | 工业设备 | 商业物流 | 工业/仓储机器本体优先 |
| `parcel` | 商业金融物流 | 交通 | 业务对象优先 |
| `delivery-truck` | 商业金融物流 | 交通 | 履约用途优先；通用 truck 归交通 |
| `bicycle` | 交通出行 | 体育 | 交通工具本体归交通 |
| `cycling-sprint` | 体育与健身 | 交通 | 体育动作优先 |
| `mountain` | 自然环境 | 体育、旅行 | 地貌本体归自然 |
| `hiking` | 体育与健身 | 旅行、自然 | 活动语义优先 |
| `hotel` | 交通旅行 | 城市、餐旅 | 住宿服务优先 |
| `bed` | 居家生活 | 餐旅 | 家居对象本体归居家 |
| `restaurant` | 食品餐旅 | 城市 | 餐饮服务优先 |
| `oven` | 居家生活 | 食品 | 家用电器本体归居家 |
| `industrial-oven` | 工业设备 | 食品、能源 | 工业机器本体归工业 |
| `apple-fruit` | 食品餐旅 | 自然、农业 | 食材与消费语义优先 |
| `apple-tree` | 自然环境 | 农业 | 植物物种优先；果园经营归农业 |
| `wheat` | 农业 | 食品、自然 | 作物生产语义优先 |
| `bread` | 食品餐旅 | 居家 | 食品对象归食品 |
| `school` | 教育科学 | 城市 | 教育机构语义优先 |
| `classroom-video` | 媒体与创作 | 教育 | 媒体载体/内容形式优先 |
| `exam` | 教育科学 | 系统 | 学术业务对象优先 |
| `museum` | 文化活动 | 城市 | 文化机构语义优先 |
| `stadium` | 体育与健身 | 城市、文化 | 体育场馆用途优先 |
| `concert-stage` | 文化活动 | 媒体 | 表演活动优先 |
| `microphone` | 媒体与创作 | 文化、科技 | 媒体/录音设备本体优先 |
| `invoice` | 商业金融物流 | 系统 | 专业财务对象归商业金融；后台 UI 可复用 |
| `bank` | 商业金融物流 | 城市 | 金融机构语义优先 |
| `court` | 城市公共服务或政务法律 | 文化、系统 | 司法机构语义优先 |
| `police-car` | 城市公共服务 | 交通 | 公共安全用途优先 |
| `fire-truck` | 城市公共服务 | 交通 | 消防救援用途优先 |
| `solar-panel` | 能源公用事业 | 居家、工业 | 能源对象本体归能源；场景作为 secondary |
| `air-quality` | 自然环境 | 居家、城市、工业 | 环境指标本体归自然环境 |
| `recycle` | 系统与产品界面或自然环境 | 商业、城市 | 通用操作符可归系统；环保对象/流程归自然环境 |
| `wheelchair-user` | 人物与社会 | 医疗、城市 | 人物表达优先，辅助设备可关联医疗 |
| `wheelchair` | 医疗与健康 | 人物、城市 | 辅助设备本体归医疗 |
| `wedding` | 文化活动 | 人物、商业 | 仪式与活动语义优先 |
| `dress` | 时尚美妆 | 人物、文化 | 服装对象本体归时尚 |

### 7.1 冲突处理顺序

出现归属冲突时按以下顺序决定：

1. **专业用途是否改变对象身份**：`industrial-camera` 与 `camera` 是不同对象语义。
2. **是否已有通用 canonical icon**：有则优先复用，加 category/tag。
3. **是否只是场景差异**：同一 `bed` 不因出现在酒店就重画。
4. **是否需要不同 silhouette**：16px 下无法共享时才建立独立 key。
5. **是否属于品牌、标准符号或文字标签**：若是，走独立资源路径。
6. **仍不确定时**：暂放更通用领域，并在文档中记录 open question，不凭感觉复制。

---

## 8. 跨领域标签体系 / Cross-Domain Facets

以下概念通常不应成为一级分类，应作为 tags、secondary categories、state 或 modifier。

### 8.1 动作 / Actions

```text
add
remove
edit
delete
search
filter
sort
upload
download
import
export
share
lock
unlock
archive
restore
sync
start
pause
stop
confirm
cancel
```

### 8.2 状态 / States

```text
active / inactive
on / off
online / offline
open / closed
locked / unlocked
enabled / disabled
available / unavailable
success / warning / error
pending / processing / completed / failed
healthy / degraded / fault
empty / full
low / medium / high
```

### 8.3 风险与安全 / Risk & Safety

```text
safe
danger
hazard
emergency
restricted
protected
warning
critical
incident
rescue
```

安全语义应保留在对象所属领域，同时通过 tags 聚合。不要把家庭安全、工业安全、网络安全和公共安全全部混成一个无边界的功能库。

### 8.4 人群与可访问性 / Audience & Accessibility

```text
child
teen
adult
senior
family
caregiver
accessible
wheelchair
hearing
vision
cognitive
sign-language
```

无障碍是跨领域质量维度：系统、城市、交通、教育、媒体、医疗和人物领域都需要覆盖。

### 8.5 场景 / Context

```text
indoor
outdoor
home
public
industrial
medical
education
travel
remote
mobile
cloud
edge
```

### 8.6 技术属性 / Technology Attributes

```text
ai
automated
smart
connected
wireless
cloud
edge
real-time
predictive
digital-twin
robotic
```

AI 是能力或 modifier，不应再次建立一个包含所有行业 AI 图标的混合一级分类。应采用：

```text
ai-diagnosis          医疗
ai-edit               媒体
ai-scheduling         系统
ai-quality-inspection 工业
ai-tutor              教育
```

### 8.7 可持续属性 / Sustainability Attributes

```text
eco
renewable
low-carbon
recycled
reusable
energy-saving
water-saving
zero-waste
organic
sustainable
```

可持续是跨领域属性；自然环境领域负责其核心生态语义，其他领域保留具体应用。

### 8.8 方向、时间与数量 / Direction, Time & Quantity

```text
left / right / up / down
forward / reverse
before / after
first / last
single / double / multiple
increase / decrease
fast / slow
past / current / future
```

这些通常通过共享 modifier、方向变体或通用系统符号表达。

---

## 9. Canonical Naming 与 Alias 规则

### 9.1 基本格式

canonical name MUST 使用英文 `kebab-case`：

```text
medical-record
railway-station
wildlife-protection
restaurant-reservation
city-hall
```

避免：

```text
add-user
MedicalRecord
medical_record
icon-medical-record-icon
hospital-page-card
```

推荐对象优先、动作或状态后置：

```text
user-add
camera-off
file-search
order-pending
vehicle-warning
```

### 9.2 专业前缀

只有在不加前缀会产生歧义时才使用领域前缀：

```text
football-goal
medical-mask
industrial-robot
home-battery
```

不要机械地给领域中每个 key 都加前缀；`hospital` 比 `medical-hospital` 更自然。

### 9.3 数字和缩写

- key SHOULD 以字母开头。
- 数字作为后缀或中段，例如 `video-4k`、`heading-2`。
- 专业缩写必须足够稳定，例如 `ecg`、`mri`、`gps`、`ev`。
- 同时在 tags 中加入全称，便于检索。

### 9.4 Alias 类型

1. **同义词**：`trash` ← `delete`, `bin`
2. **地区用词**：`elevator` ← `lift`
3. **缩写与全称**：`mri` ← `magnetic-resonance-imaging`
4. **旧名称迁移**：新 canonical name 保留旧 key alias
5. **行业叫法**：外形相同的设备或对象使用 alias

### 9.5 不适合 alias 的情况

以下情况应建立独立图标：

- 轮廓在 16px 下明显不同。
- 用户需要同时在搜索结果中比较两个对象。
- 专业语义要求不同的关键部件。
- 状态无法通过通用 modifier 清楚表达。

### 9.6 重复 key

同一 key MAY 出现在多个文档分类中，用于多分类展示；但：

- 必须映射到同一个 canonical icon；
- 计数时区分 document rows 与 unique keys；
- 不允许因为重复出现而生成第二份 SVG；
- primary owner 必须在总分类或 Catalog 中明确。

---

## 10. 新领域文档的标准结构 / Standard Domain Document Structure

后续新增的领域文档 SHOULD 延续当前 Admin、Media、Sports、Home、Industrial 和 Brand 文档的共同模式，同时减少格式差异。

### 10.1 推荐文件命名

```text
docs/library-<domain>-icon.md
```

例如：

```text
docs/library-medical-healthcare-icon.md
docs/library-transport-travel-icon.md
docs/library-nature-environment-icon.md
```

只有 Desired Set 输入清单使用 `library-` 前缀。研究笔记、路线图、对比分析和本总规划 MUST 使用其他前缀，避免被生产工具误当作 leaf manifest。

### 10.2 推荐 heading 级别

新功能性领域建议统一使用：

```text
# 文档标题
## 文档说明章节
## 01. 第一个 taxonomy section
## 02. 第二个 taxonomy section
...
# 组合变体
# 命名规范
# 边界
# Figma 结构
# 视觉规范
# 规模规划
# 实施阶段
```

当前 Sports 使用 numbered `#`、Brand 使用 numbered `###`，属于既有 parser 约定。新领域优先统一为 numbered `##`，并在接入时为 parser 明确配置，不要依赖猜测。

### 10.3 推荐 leaf 格式

```markdown
- 中文名称 / `english-key`
```

例如：

```markdown
- 急救箱 / `first-aid-kit`
- 铁路车站 / `railway-station`
- 野生动物保护 / `wildlife-protection`
```

一个 bullet 对应一个 Desired Set key。说明文字、设计原则、阶段名称和示例标题不应被解析为 icon key。

### 10.4 完整模板

```markdown
# [English Domain] Icon Library / [中文领域]图标库

> 一句话说明主要产品、用户和场景。
>
> 建议组件前缀 / Recommended component prefix: `[Domain]Icon`

**Version:** 0.1 Draft  
**Status:** Planning  
**Recommended scale:** 500–900 unique keys

---

## 文档定位 / Document Role

- 收录：……
- 不收录：……
- 相邻领域：……
- Source of truth：本文件的 numbered taxonomy sections 与 leaf bullets。

## 规模概览 / Scale Overview

- 一级领域：1
- 二级分类：XX
- 计划条目：XX
- 预计唯一 key：XX
- 默认 Canvas：由 `spec-icon-drawing-system.md` 定义
- Weight：由系统技术契约定义

## 中英文对照规则 / Bilingual Naming Convention

- 展示名称：`中文名称 / english-key`
- canonical key：英文 `kebab-case`
- 中文用于设计检索、交付和文档阅读
- 英文 key 用于 Figma、SVG、Catalog 和前端代码

## 目录

1. 分类一 / Section One
2. 分类二 / Section Two
3. 分类三 / Section Three

---

## 01. 分类一 / Section One

- 中文名称 / `canonical-key`
- 中文名称 / `canonical-key-state`

## 02. 分类二 / Section Two

- 中文名称 / `another-key`

# 组合变体策略 / Composition Strategy

- 哪些状态用 modifier
- 哪些方向用 rotate / mirror
- 哪些同义词使用 alias
- 哪些对象必须有独立 silhouette

# 命名与 Alias / Naming & Alias

- canonical 命名模式
- 稳定缩写
- alias 清单原则
- deprecated key 迁移规则

# 与其他领域的边界 / Cross-Domain Boundaries

- 本领域 vs System
- 本领域 vs Home / Media / Sports / Industrial
- 本领域 vs BrandIcon

# Figma 分类建议 / Figma Structure

```text
[Domain] Icons
├── Section One
├── Section Two
└── Section Three
```

# 视觉规范建议 / Visual Guidance

只记录本领域特有的 silhouette、视角和 family 规则；全局 24×24、六 weight、stroke、fill 和 duotone 规则引用 `spec-icon-drawing-system.md`，不要复制出第二套标准。

# 规模规划 / Scale Plan

| 层级 | 建议数量 |
|---|---:|
| Core | 150–250 |
| Standard | 200–350 |
| Professional | 150–300 |
| Extended | 100–300 |

# 实施优先级 / Implementation Phases

## Phase 1 — Core
高频对象、动作和状态。

## Phase 2 — Standard
主要产品流程和常见子领域。

## Phase 3 — Professional
专业语义和行业对象。

## Phase 4 — Extended
长尾、区域差异和高级场景。

# 最终建议结构 / Final Structure

列出最终 Figma / 网站 taxonomy 树。
```

### 10.5 Parser 安全规则

新建 `library-*.md` 时必须同时检查：

1. `scripts/lib/taxonomy.mjs` 是否支持该文件的 heading 与 leaf 格式。
2. `scripts/sync-taxonomy.mjs` 是否注册了新领域、父分类和文档路径。
3. 说明文字中的 code key 是否会被误解析。
4. `text` code block 是否被该 parser 当作 leaf 列表。
5. 重复 key 是否有意用于多分类展示。
6. 数字开头、空格、下划线或非法字符是否会被 validator 拒绝。
7. 文档标题和非 taxonomy heading 是否会被误当作分类。

在 parser 未接入前，新文档只能视为规划稿，不能声称已经进入 Desired Set 自动流程。

---

## 11. 文档规模与分类粒度 / Scale and Granularity

### 11.1 推荐规模层级

| 类型 | 二级分类 | 唯一 key | 适合领域 |
|---|---:|---:|---|
| 精选型 / Curated | 15–30 | 200–500 | 工业设备、专业垂直包 |
| 标准型 / Standard | 30–50 | 500–1000 | 医疗、食品、农业、时尚 |
| 大型生态型 / Ecosystem | 50–90 | 1000–2000 | 系统、媒体、体育、居家、交通 |

数量是规划参考，不是为了追求数字而填充低质量同义词。

### 11.2 一个分类的推荐大小

- 通常每个二级分类 15–40 个 leaf keys。
- 少于 8 个 key 时，优先与邻近分类合并。
- 超过 60 个 key 时，考虑拆成两个更清晰的分类。
- 仅靠状态后缀扩充出的 30 个变体不等于 30 个独立对象。

### 11.3 分类顺序

推荐按以下逻辑排列：

1. Overview 与最通用对象
2. 核心实体
3. 主要动作与流程
4. 专业设备或角色
5. 状态、提醒与长尾

不要按临时页面、团队组织或开发顺序排列。

### 11.4 分类命名

分类标题 SHOULD 同时包含中文和英文：

```text
## 01. 人体与解剖 / Human Anatomy
```

英文标题使用用户熟悉的领域术语，不强制与 code prefix 完全一致。

---

## 12. Figma 与网站信息架构 / Figma and Website IA

### 12.1 网站一级导航

建议最终导航保持 8–12 个常用一级入口，其余放入“更多领域”，避免 20 个分类同时挤在侧栏。

推荐首屏：

```text
All Icons
System
Media
Sports
Home
Industrial
Medical
Transport
Nature
Education
More...
Brand Logos
```

“More...” 中按使用量展示 Food、City、People、Commerce、Agriculture、Fashion、Culture 和条件型垂直包。

### 12.2 领域页结构

```text
领域标题 + unique key 数量
搜索与筛选
二级分类导航
分类标题 + 已实现 / 计划数量
图标网格
详情抽屉
```

### 12.3 计数口径

网站应明确区分：

```text
Document rows      文档展示条目，可包含重复归属
Unique desired keys 去重后的领域目标 key
Implemented direct 同名 canonical icon
Implemented alias  由 alias 覆盖的 key
Missing             尚未实现的 key
```

一级导航默认显示 unique desired keys 或 implemented unique icons，不能把重复分类行当成独立图标数量。

### 12.4 搜索

搜索索引建议包含：

- canonical name
- aliases
- 中文名称
- 英文 display terms
- primary category
- secondary categories
- tags
- deprecated names

搜索结果卡片显示 canonical icon；alias 搜索可以显示命中的 alias 说明，但不重复渲染相同 SVG。

### 12.5 Figma 组织

每个领域可按以下方式组织：

```text
Icon
├── System
├── Media
├── Sports
├── Home
├── Industrial
├── Medical
├── Transport
├── Education
├── Nature
└── ...

BrandIcon
└── 独立品牌分类
```

Component Properties 继续由真实实现决定；分类文档只描述领域信息架构，不自行发明与代码不一致的属性。

---

## 13. 新领域实施路线 / Implementation Roadmap

### Phase A — P0 基础覆盖缺口

1. 医疗与健康
2. 交通、地图与旅行
3. 教育、知识与科学
4. 自然、动物与环境

原因：四个领域具有强独立搜索意图、对象轮廓清晰，并且与当前五个大类重叠相对可控。

### Phase B — P1 日常消费与公共场景

1. 食品、饮品与餐旅服务
2. 城市、建筑与公共服务
3. 人物、职业与社会
4. 商业、金融与物流

原因：覆盖大量常见产品，但与 System、Home、Transport 有更多边界，需要在 P0 后复用成熟的 canonical ownership 规则。

### Phase C — P2 生活方式与产业扩展

1. 农业、林业与渔业
2. 时尚、美妆与个人护理
3. 文化、艺术与活动

### Phase D — 条件型拆分

根据真实需求量和搜索数据，再决定 Technology、Construction、Energy、Government、Space 和其他专业包是否独立。

### 13.1 推荐下一步顺序

```text
1. library-medical-healthcare-icon.md
2. library-transport-travel-icon.md
3. library-nature-environment-icon.md
4. library-education-science-icon.md
```

每次只启动一个领域的 Desired Set，完成 taxonomy、authoring、validation、网站集成和 review 后，再进入下一个领域。

---

## 14. 新领域 Definition of Ready

在开始批量列 leaf keys 前，至少具备：

- [ ] 一句话领域定位
- [ ] 明确收录 / 不收录范围
- [ ] 与现有五个领域的边界说明
- [ ] 推荐 canonical owner 例子
- [ ] 20 个以上二级分类草案
- [ ] 推荐组件族名称
- [ ] 预计规模与 Phase
- [ ] 品牌 Logo 边界
- [ ] parser 接入方案
- [ ] 至少 20 个核心图标样例用于验证分类方向

---

## 15. 新领域文档 Definition of Done

文档层面：

- [ ] 文件名符合 `library-<domain>-icon.md`
- [ ] 标题、定位、组件族和版本信息完整
- [ ] 所有 taxonomy sections 有中英文标题
- [ ] 所有 leaf keys 为合法 kebab-case
- [ ] 中文名称与 canonical key 一一对应
- [ ] document rows 与 unique keys 已统计
- [ ] 重复 key 已确认是多分类归属，而不是误复制
- [ ] 同义词已规划为 alias
- [ ] 跨领域边界和 owner 已记录
- [ ] 实施 Phase 已定义

工具与实现层面：

- [ ] parser 能稳定提取 sections 与 leaf keys
- [ ] taxonomy sync 能生成父子分类
- [ ] Desired Set 可与 Catalog 对比
- [ ] direct / alias / missing 状态可统计
- [ ] 中文名称同步机制存在
- [ ] `npm run validate` 或对应 deterministic check 通过
- [ ] React generation 与 typecheck 通过
- [ ] production build 通过
- [ ] 网站计数、分类和搜索结果正确
- [ ] 16px、regular、bold、fill、duotone 已完成代表性视觉审查

---

## 16. 维护与版本策略 / Maintenance and Versioning

### 16.1 新增 key

新增前先搜索：

1. 当前领域文档
2. 其他 `library-*.md`
3. Catalog canonical names
4. Catalog aliases
5. author definitions
6. 实际 SVG

确认不能 reuse / alias / modifier 后再新增 base icon。

### 16.2 重命名

- 新 key 成为 canonical。
- 旧 key 保留 alias，避免前端破坏性变更。
- 文档记录迁移原因。
- Catalog 标记 introduced / deprecated 信息。

### 16.3 删除

只有在以下情况删除 Desired Set key：

- 明确重复且已有 canonical owner；
- 术语错误或具有误导性；
- 品牌或文字标签被错误当成功能图标；
- 无法形成可识别 silhouette；
- 经 Human Gate 确认缩减范围。

### 16.4 定期审计

建议每个版本执行：

- 跨文档重复 key 报告
- alias 冲突报告
- 未归属 canonical icon 报告
- taxonomy 空分类报告
- 文档 key 与 Catalog 差异报告
- 网站计数与文档计数对齐检查
- deprecated key 使用检查

---

## 17. 最终建议 / Final Recommendation

Hertls 的完整分类体系不应只追求“一级分类越多越全”，而应形成三层稳定结构：

```text
一级领域       = 用户的主要产品/对象搜索意图
二级 taxonomy  = 领域内部稳定的对象与流程分组
tags/modifiers  = 跨领域状态、动作、技术与场景维度
```

推荐先将最终核心体系稳定为：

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
Brand Logos
```

然后根据真实规模与用户搜索数据，决定 Technology、Construction、Energy、Government、Space 等是否从现有领域中拆出。

本总规划负责保持全局边界；每个 `library-*.md` 负责自己的 Desired Set；`spec-icon-drawing-system.md` 负责统一视觉和生产质量。三者职责分开，Hertls 才能在数千到数万枚图标规模下持续扩展而不失控。
