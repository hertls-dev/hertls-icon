# Transportation, Maps & Travel Icon Library / 交通、地图与旅行图标库

> 面向出行、地图导航、公共交通、车载系统、物流配送、航空航海、旅行预订和住宿产品的通用图标库。
>
> 建议组件前缀 / Recommended component prefix: `TransportIcon`

**Version:** 0.1 Draft  
**Status:** Active expansion manifest  
**Recommended scale:** 47 sections / 900–1500 unique keys

---

## 文档定位 / Document Role

- 收录：车辆、道路、交通控制、公共交通、地图与定位、导航与路线、航空、航海、货运配送、共享出行、旅行计划、行李、住宿、边检与旅行服务。
- 不收录：叉车、吊车、挖掘机等工程与仓储车辆（归 Industrial）；体育竞速动作（归 Sports）；地图 UI 的缩放与图层操作（归 System）；酒店房间内的家具与家电（归 Home）；第三方出行与航空品牌 Logo（归 BrandIcon）。
- 相邻领域：System、Sports、Home、Industrial、Medical、City、Commerce、BrandIcon。
- Source of truth：本文档 numbered taxonomy sections 中的 bilingual leaf bullets。
- 全局绘制、六 Weight、Alias 和 Review 规则引用 `spec-icon-drawing-system.md`。

## 中英文对照规则 / Bilingual Naming Convention

- 展示名称：`中文名称 / english-key`。
- canonical key：英文 `kebab-case`。
- 中文名称用于设计检索、交付与网站显示；英文 key 用于 SVG、Catalog、Figma 和 React。
- 同一 geometry 的同义词使用 alias；不同交通对象只有在 16px 下需要不同轮廓时才建立独立图标。
- 与现有通用 key 同名但含义不同时，使用带领域前缀的 key：网络流量 `traffic` 之外的道路交通使用 `road-traffic`，网关别名 `bridge` 之外的道路桥梁使用 `road-bridge`，签名别名 `sign` 之外的道路标志使用 `road-sign`，媒体 `stop` 之外的停车让行标志使用 `stop-sign`。

## 目录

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

---

## 01. 交通总览 / Transportation Overview

- 交通 / `transport`
- 车辆 / `vehicle`
- 汽车 / `car`
- 公交车 / `bus`
- 火车 / `train`
- 地铁 / `metro`
- 有轨电车 / `tram`
- 摩托车 / `motorcycle`
- 自行车 / `bicycle`
- 飞机 / `airplane`
- 直升机 / `helicopter`
- 轮船 / `ship`
- 渡轮 / `ferry`
- 卡车 / `truck`
- 出租车 / `taxi`
- 行人 / `pedestrian`
- 旅行 / `travel`

## 02. 乘用车 / Passenger Cars

- 汽车 / `car`
- 车头 / `car-front`
- 侧面汽车 / `car-side`
- 轿车 / `sedan`
- 两厢车 / `hatchback`
- 双门轿跑 / `coupe`
- 敞篷车 / `convertible`
- SUV / `suv`
- 越野车 / `off-road-vehicle`
- 皮卡 / `pickup-truck`
- MPV / `minivan`
- 旅行车 / `station-wagon`
- 豪华轿车 / `limousine`
- 小型车 / `compact-car`
- 车尾 / `car-rear`
- 车门 / `car-door`
- 后备箱 / `car-trunk`
- 车钥匙 / `car-key`
- 方向盘 / `steering-wheel`
- 汽车座椅 / `car-seat`
- 车牌 / `license-plate`
- 天窗 / `sunroof`

## 03. 电动车与充电 / Electric Vehicles & Charging

- 电动汽车 / `electric-car`
- 混合动力车 / `hybrid-car`
- 充电站 / `charging-station`
- 充电桩 / `ev-charger`
- 家用充电桩 / `home-charger`
- 充电线 / `charging-cable`
- 充电枪 / `ev-plug`
- 充电口 / `charging-port`
- 汽车充电 / `car-charging`
- 快充 / `fast-charging`
- 充电站位置 / `charging-location`
- 充电时长 / `charging-time`
- 充电完成 / `charging-complete`
- 充电故障 / `charging-error`
- 动力电池 / `ev-battery`
- 续航里程 / `driving-range`
- 换电 / `battery-swap`
- 充电卡 / `charging-card`
- 光伏车棚 / `solar-carport`

## 04. 卡车与货运车辆 / Trucks & Freight Vehicles

- 卡车 / `truck`
- 厢式货车 / `box-truck`
- 送货面包车 / `delivery-van`
- 厢式面包车 / `cargo-van`
- 半挂卡车 / `semi-truck`
- 牵引车头 / `truck-tractor`
- 挂车 / `trailer`
- 平板卡车 / `flatbed-truck`
- 油罐车 / `tanker-truck`
- 冷藏车 / `refrigerated-truck`
- 集装箱卡车 / `container-truck`
- 轿运车 / `car-carrier`
- 拖车 / `tow-truck`
- 自卸车 / `dump-truck`
- 混凝土搅拌车 / `concrete-mixer-truck`
- 垃圾车 / `garbage-truck`
- 装车 / `truck-loading`

## 05. 公交与客运 / Bus & Coach

- 公交车 / `bus`
- 城市公交 / `city-bus`
- 双层巴士 / `double-decker-bus`
- 铰接公交 / `articulated-bus`
- 长途客车 / `coach-bus`
- 校车 / `school-bus`
- 小巴 / `minibus`
- 接驳车 / `shuttle`
- 机场大巴 / `airport-shuttle`
- 电动公交 / `electric-bus`
- 无轨电车 / `trolleybus`
- 夜班公交 / `night-bus`
- 公交站 / `bus-stop`
- 公交总站 / `bus-station`
- 公交线路 / `bus-route`
- 公交时刻表 / `bus-schedule`
- 公交到站 / `bus-arrival`
- 公交车票 / `bus-ticket`
- 公交车门 / `bus-door`
- 爱心座 / `priority-seat`

## 06. 出租车与网约车 / Taxi & Ride Hailing

- 出租车 / `taxi`
- 出租车顶灯 / `taxi-sign`
- 出租车候客点 / `taxi-stand`
- 计价器 / `taxi-meter`
- 网约车 / `ride-hailing`
- 叫车 / `ride-request`
- 司机 / `driver`
- 乘客 / `passenger`
- 上车点 / `pickup-point`
- 下车点 / `drop-off-point`
- 顺风车 / `carpool`
- 拼车 / `ride-sharing`
- 专车 / `private-car-service`
- 代驾 / `chauffeur`
- 司机即将到达 / `driver-arriving`
- 预计到达 / `ride-eta`
- 车费 / `ride-fare`
- 行程评价 / `ride-rating`
- 行程收据 / `ride-receipt`
- 取消行程 / `ride-cancel`

## 07. 摩托车 / Motorcycles

- 摩托车 / `motorcycle`
- 踏板摩托 / `motor-scooter`
- 电动摩托 / `electric-motorcycle`
- 轻便摩托 / `moped`
- 运动摩托 / `sport-bike`
- 巡航摩托 / `cruiser-motorcycle`
- 越野摩托 / `dirt-bike`
- 旅行摩托 / `touring-motorcycle`
- 边车 / `sidecar`
- 摩托车头盔 / `motorcycle-helmet`
- 摩托车停车 / `motorcycle-parking`
- 摩的 / `motorcycle-taxi`
- 摩托配送 / `motorcycle-delivery`
- 摩托车把手 / `handlebar`
- 摩托驾照 / `motorcycle-license`

## 08. 自行车 / Bicycles

- 自行车 / `bicycle`
- 公路车 / `road-bike`
- 山地车 / `mountain-bike`
- 城市自行车 / `city-bike`
- 电助力自行车 / `electric-bike`
- 折叠车 / `folding-bike`
- 载货自行车 / `cargo-bike`
- 双人自行车 / `tandem-bicycle`
- 儿童自行车 / `kids-bike`
- 三轮车 / `tricycle`
- 自行车道 / `bike-lane`
- 自行车停放 / `bike-parking`
- 自行车存放 / `bicycle-storage`
- 共享单车 / `bike-share`
- 车锁 / `bike-lock`
- 自行车头盔 / `bike-helmet`
- 打气筒 / `bike-pump`
- 自行车维修 / `bike-repair`
- 车轮 / `bike-wheel`
- 链条 / `bike-chain`
- 车铃 / `bike-bell`
- 车灯 / `bike-light`

## 09. 微出行 / Micromobility

- 电动滑板车 / `electric-scooter`
- 滑板车 / `kick-scooter`
- 平衡车 / `hoverboard`
- 独轮平衡车 / `electric-unicycle`
- 电动滑板 / `electric-skateboard`
- 两轮平衡车 / `personal-transporter`
- 老年代步车 / `mobility-scooter`
- 共享滑板车 / `scooter-sharing`
- 滑板车停放 / `scooter-parking`
- 滑板车充电 / `scooter-charging`
- 扫码解锁 / `scooter-unlock`
- 滑板车电量 / `scooter-battery`
- 微出行区域 / `micromobility-zone`
- 禁止滑板车 / `no-scooter-zone`
- 限速区域 / `slow-zone`

## 10. 铁路与列车 / Rail & Trains

- 火车 / `train`
- 高铁 / `high-speed-train`
- 子弹头列车 / `bullet-train`
- 机车 / `locomotive`
- 蒸汽机车 / `steam-locomotive`
- 内燃机车 / `diesel-train`
- 货运列车 / `freight-train`
- 客运列车 / `passenger-train`
- 卧铺列车 / `sleeper-train`
- 磁悬浮 / `maglev`
- 铁路 / `railway`
- 铁轨 / `railway-track`
- 铁路道口 / `railroad-crossing`
- 车厢 / `train-carriage`
- 火车票 / `train-ticket`
- 火车座位 / `train-seat`
- 列车时刻表 / `train-schedule`
- 列车车门 / `train-door`
- 铁路信号 / `rail-signal`
- 缆车 / `cable-car`
- 索道缆车 / `gondola-lift`
- 登山缆车 / `funicular`

## 11. 地铁与城市轨道 / Metro & Urban Rail

- 地铁 / `metro`
- 地下铁 / `subway`
- 轻轨 / `light-rail`
- 有轨电车 / `tram`
- 单轨 / `monorail`
- 地铁线路 / `metro-line`
- 地铁线路图 / `metro-map`
- 地铁站 / `metro-station`
- 地铁入口 / `metro-entrance`
- 地铁出口 / `metro-exit`
- 地铁卡 / `metro-card`
- 换乘站 / `transfer-station`
- 地铁车厢 / `metro-car`
- 站台门 / `platform-screen-door`
- 首班车 / `first-train`
- 末班车 / `last-train`
- 列车方向 / `metro-direction`

## 12. 车站与站台 / Stations & Platforms

- 车站 / `station`
- 火车站 / `train-station`
- 公交总站 / `bus-station`
- 站台 / `platform`
- 站台编号 / `platform-number`
- 股道编号 / `track-number`
- 售票处 / `ticket-office`
- 自助售票机 / `ticket-machine`
- 检票闸机 / `ticket-gate`
- 旋转闸门 / `turnstile`
- 候车室 / `waiting-room`
- 出发信息屏 / `departure-board`
- 到达信息屏 / `arrival-board`
- 问询处 / `information-desk`
- 失物招领 / `lost-and-found`
- 行李寄存 / `luggage-storage`
- 车站入口 / `station-entrance`
- 车站出口 / `station-exit`
- 车站地图 / `station-map`

## 13. 道路与车道 / Roads & Lanes

- 道路 / `road`
- 高速公路 / `highway`
- 快速路 / `expressway`
- 街道 / `street`
- 车道 / `lane`
- 公交专用道 / `bus-lane`
- 自行车道 / `bike-lane`
- 应急车道 / `emergency-lane`
- 多乘员车道 / `hov-lane`
- 桥梁 / `road-bridge`
- 隧道 / `tunnel`
- 立交桥 / `overpass`
- 地下通道 / `underpass`
- 匝道 / `highway-ramp`
- 收费公路 / `toll-road`
- 收费站 / `toll-booth`
- 土路 / `dirt-road`
- 弯道 / `winding-road`
- 道路施工 / `road-work`
- 道路封闭 / `road-closed`
- 车道合并 / `lane-merge`
- 人行道 / `sidewalk`
- 人行横道 / `crosswalk`

## 14. 路口与交通控制 / Junctions & Traffic Control

- 十字路口 / `intersection`
- 交叉路口 / `crossroads`
- 丁字路口 / `t-junction`
- Y 形路口 / `y-junction`
- 环岛 / `roundabout`
- 互通立交 / `interchange`
- 交通管制 / `traffic-control`
- 交警 / `traffic-police`
- 交通护栏 / `traffic-barrier`
- 道闸 / `road-barrier`
- 锥桶 / `traffic-cone`
- 隔离桩 / `bollard`
- 减速带 / `speed-bump`
- 平交道口 / `level-crossing`
- 停止线 / `stop-line`
- 交通摄像头 / `traffic-camera`
- 测速摄像头 / `speed-camera`
- 闯红灯摄像头 / `red-light-camera`
- 收费闸口 / `toll-gate`
- 检查站 / `checkpoint`

## 15. 交通标志 / Traffic Signs

- 道路标志 / `road-sign`
- 停车让行 / `stop-sign`
- 减速让行 / `yield-sign`
- 禁止驶入 / `no-entry`
- 禁止停车 / `no-parking`
- 禁止停靠 / `no-stopping`
- 禁止掉头 / `no-u-turn`
- 禁止左转 / `no-left-turn`
- 禁止右转 / `no-right-turn`
- 禁止超车 / `no-overtaking`
- 限速标志 / `speed-limit-sign`
- 最低限速 / `minimum-speed`
- 单行道 / `one-way`
- 双向交通 / `two-way-traffic`
- 人行横道标志 / `pedestrian-crossing-sign`
- 学校区域 / `school-zone`
- 注意儿童 / `children-crossing`
- 注意动物 / `animal-crossing`
- 路滑 / `slippery-road`
- 注意落石 / `falling-rocks`
- 陡坡 / `steep-hill`
- 急弯 / `sharp-curve`
- 施工标志 / `road-work-sign`
- 限高 / `height-limit`
- 限重 / `weight-limit`
- 限宽 / `width-limit`

## 16. 信号灯 / Traffic Signals

- 红绿灯 / `traffic-light`
- 红灯 / `traffic-light-red`
- 黄灯 / `traffic-light-yellow`
- 绿灯 / `traffic-light-green`
- 横向信号灯 / `horizontal-traffic-light`
- 箭头信号灯 / `arrow-signal`
- 黄闪 / `flashing-yellow`
- 倒计时信号 / `signal-countdown`
- 行人信号灯 / `pedestrian-signal`
- 可通行 / `walk-signal`
- 禁止通行 / `dont-walk-signal`
- 自行车信号灯 / `bicycle-signal`
- 电车信号灯 / `tram-signal`
- 过街按钮 / `crossing-button`
- 信号灯关闭 / `traffic-light-off`
- 信号灯故障 / `traffic-light-fault`

## 17. 停车 / Parking

- 停车 / `parking`
- 停车场 / `parking-lot`
- 立体停车库 / `parking-structure`
- 车位 / `parking-space`
- 停车计时器 / `parking-meter`
- 停车票 / `parking-ticket`
- 停车费 / `parking-fee`
- 停车场入口 / `parking-entrance`
- 停车场出口 / `parking-exit`
- 有空位 / `parking-available`
- 车位已满 / `parking-full`
- 无障碍车位 / `accessible-parking`
- 充电车位 / `ev-parking`
- 摩托车停车 / `motorcycle-parking`
- 代客泊车 / `valet-parking`
- 停车换乘 / `park-and-ride`
- 倒车雷达 / `parking-sensor`
- 车位锁 / `parking-lock`
- 预约车位 / `parking-reservation`
- 停车计时 / `parking-timer`
- 寻车 / `find-my-car`

## 18. 驾驶操作 / Driving Actions

- 驾驶 / `drive`
- 直行 / `go-straight`
- 左转 / `turn-left`
- 右转 / `turn-right`
- 掉头 / `u-turn`
- 变道 / `lane-change`
- 超车 / `overtake`
- 并线 / `lane-merge`
- 倒车 / `reverse`
- 侧方停车 / `parallel-parking`
- 驶出高速 / `exit-highway`
- 减速 / `slow-down`
- 加速 / `accelerate`
- 刹车 / `brake`
- 靠左行驶 / `keep-left`
- 靠右行驶 / `keep-right`
- 让行 / `yield`
- 鸣笛 / `honk`

## 19. 车辆控制 / Vehicle Controls

- 方向盘 / `steering-wheel`
- 挡杆 / `gear-shift`
- P 挡 / `gear-park`
- R 挡 / `gear-reverse`
- N 挡 / `gear-neutral`
- D 挡 / `gear-drive`
- 手动挡 / `manual-gearbox`
- 油门踏板 / `accelerator-pedal`
- 刹车踏板 / `brake-pedal`
- 离合踏板 / `clutch-pedal`
- 手刹 / `handbrake`
- 定速巡航 / `cruise-control`
- 自适应巡航 / `adaptive-cruise-control`
- 车道保持 / `lane-keep-assist`
- 一键启动 / `start-stop-button`
- 点火 / `ignition`
- 转向灯 / `turn-signal`
- 双闪 / `hazard-lights`
- 大灯 / `headlights`
- 远光灯 / `high-beam`
- 近光灯 / `low-beam`
- 雾灯 / `fog-light`
- 雨刷 / `windshield-wiper`
- 后窗除雾 / `rear-defrost`
- 前窗除雾 / `front-defrost`
- 喇叭 / `horn`
- 车内空调 / `car-climate`
- 座椅加热 / `seat-heater`
- 后视镜调节 / `mirror-adjust`
- 儿童锁 / `car-child-lock`

## 20. 车辆状态 / Vehicle Status

- 发动机故障 / `check-engine`
- 机油压力 / `oil-pressure`
- 蓄电池警告 / `battery-warning`
- 冷却液温度 / `coolant-temperature`
- 胎压 / `tire-pressure`
- 制动故障 / `brake-warning`
- ABS 故障 / `abs-warning`
- 安全气囊故障 / `airbag-warning`
- 安全带提醒 / `seat-belt-reminder`
- 车门未关 / `car-door-open`
- 后备箱未关 / `trunk-open`
- 引擎盖未关 / `hood-open`
- 低油量 / `low-fuel`
- 油量 / `fuel-level`
- 里程表 / `odometer`
- 小计里程 / `trip-meter`
- 车速表 / `speedometer`
- 转速表 / `tachometer`
- 保养到期 / `service-due`
- 牵引力控制 / `traction-control`
- 车身稳定 / `stability-control`
- 玻璃水不足 / `washer-fluid-low`
- 手刹已拉起 / `parking-brake-on`

## 21. 车辆维护 / Vehicle Maintenance

- 汽车保养 / `car-service`
- 汽车维修 / `car-repair`
- 修车工具 / `car-tools`
- 汽修技师 / `mechanic`
- 举升机 / `car-lift`
- 换机油 / `oil-change`
- 换轮胎 / `tire-change`
- 轮胎换位 / `tire-rotation`
- 四轮定位 / `wheel-alignment`
- 洗车 / `car-wash`
- 搭电 / `jump-start`
- 搭电线 / `jumper-cables`
- 汽车电瓶 / `car-battery`
- 火花塞 / `spark-plug`
- 刹车片 / `brake-pads`
- 空气滤清器 / `air-filter`
- 年检 / `car-inspection`
- 千斤顶 / `car-jack`
- 备胎 / `spare-tire`
- 补胎工具 / `tire-repair-kit`
- 机油 / `engine-oil`
- 保养计划 / `car-maintenance-schedule`

## 22. 燃油与能源 / Fuel & Energy

- 燃油 / `fuel`
- 加油站 / `gas-station`
- 加油机 / `fuel-pump`
- 加油枪 / `fuel-nozzle`
- 汽油 / `gasoline`
- 柴油 / `diesel`
- 油价 / `fuel-price`
- 加油 / `refuel`
- 油桶 / `jerry-can`
- 液化石油气 / `lpg`
- 压缩天然气 / `cng`
- 氢燃料 / `hydrogen-fuel`
- 加氢站 / `hydrogen-station`
- 生物燃料 / `biofuel`
- 加油卡 / `fuel-card`
- 油耗 / `fuel-consumption`
- 燃油效率 / `fuel-efficiency`
- 尿素 / `adblue`
- 油箱盖 / `fuel-cap`

## 23. 地图 / Maps

- 地图 / `map`
- 世界地图 / `world-map`
- 折叠地图 / `map-folded`
- 城市地图 / `city-map`
- 街道地图 / `street-map`
- 卫星地图 / `satellite-map`
- 地形图 / `terrain-map`
- 交通线路图 / `transit-map`
- 离线地图 / `offline-map`
- 地图图层 / `map-layers`
- 图例 / `map-legend`
- 比例尺 / `map-scale`
- 地图标记 / `map-marker`
- 下载地图 / `map-download`
- 分享地图 / `map-share`
- 路线地图 / `route-map`
- 室内地图 / `indoor-map`
- 地图网格 / `map-grid`

## 24. 地点与地标 / Places & Landmarks

- 地点 / `place`
- 地标 / `landmark`
- 家 / `home-location`
- 公司 / `work-location`
- 收藏地点 / `saved-place`
- 常去地点 / `favorite-place`
- 最近地点 / `recent-place`
- 兴趣点 / `point-of-interest`
- 城市 / `city`
- 小镇 / `town`
- 村庄 / `village`
- 纪念碑 / `monument`
- 塔 / `tower-landmark`
- 雕像 / `statue`
- 凯旋门 / `arch-landmark`
- 古迹 / `historic-site`
- 观景点 / `viewpoint`

## 25. 定位与坐标 / Location & Coordinates

- 位置 / `location`
- 当前位置 / `current-location`
- 我的位置 / `my-location`
- GPS / `gps`
- GPS 信号 / `gps-signal`
- GPS 关闭 / `gps-off`
- 定位开启 / `location-on`
- 定位关闭 / `location-off`
- 共享位置 / `location-share`
- 位置历史 / `location-history`
- 实时位置 / `live-location`
- 坐标 / `coordinates`
- 经纬度 / `latitude-longitude`
- 地理围栏 / `geofence`
- 定位精度 / `location-accuracy`
- 定位准星 / `crosshair-location`
- 海拔 / `altitude`
- 指南针 / `compass`
- 正北 / `north-direction`
- 搜索地点 / `location-search`
- 添加地点 / `location-add`
- 已到达地点 / `location-check`

## 26. 导航与方向 / Navigation & Direction

- 导航 / `navigation`
- 逐向导航 / `turn-by-turn`
- 开始导航 / `navigation-start`
- 结束导航 / `navigation-stop`
- 重新规划 / `recalculate-route`
- 罗盘 / `compass-rose`
- 指北针 / `north-arrow`
- 路标 / `signpost`
- 方向指示牌 / `direction-sign`
- 稍向左 / `bear-left`
- 稍向右 / `bear-right`
- 急左转 / `sharp-left`
- 急右转 / `sharp-right`
- 环岛出口 / `roundabout-exit`
- 保持车道 / `keep-lane`
- 目的地 / `travel-destination`
- 到达终点 / `arrival-flag`
- 途经点 / `waypoint`
- 语音导航 / `voice-guidance`
- 航向 / `heading`
- 距离 / `distance`

## 27. 路线规划 / Route Planning

- 路线 / `route`
- 起点 / `route-start`
- 终点 / `route-end`
- 路线规划 / `route-planning`
- 添加途经点 / `add-stop`
- 多站路线 / `multi-stop-route`
- 备选路线 / `alternative-route`
- 最快路线 / `fastest-route`
- 最短路线 / `shortest-route`
- 节能路线 / `eco-route`
- 避开收费 / `avoid-tolls`
- 避开高速 / `avoid-highways`
- 避开轮渡 / `avoid-ferries`
- 行程时间 / `travel-time`
- 预计到达时间 / `estimated-arrival`
- 路线距离 / `route-distance`
- 往返 / `round-trip`
- 单程 / `one-way-trip`
- 出发时间 / `departure-time`
- 到达时间 / `arrival-time`
- 保存路线 / `saved-route`
- 分享路线 / `route-share`

## 28. 实时路况 / Traffic & Road Conditions

- 路况 / `road-traffic`
- 实时路况 / `live-traffic`
- 交通拥堵 / `traffic-jam`
- 严重拥堵 / `heavy-traffic`
- 畅通 / `light-traffic`
- 缓行 / `slow-traffic`
- 车流 / `traffic-flow`
- 交通事故 / `accident`
- 道路封闭 / `road-closed`
- 施工区域 / `construction-zone`
- 道路危险 / `road-hazard`
- 道路积水 / `flooded-road`
- 道路结冰 / `icy-road`
- 大雾 / `foggy-road`
- 绕行 / `detour`
- 交通延误 / `traffic-delay`
- 拥堵地图 / `congestion-map`
- 事件上报 / `incident-report`
- 警察检查 / `police-checkpoint`
- 测速区 / `speed-trap`
- 路面状况 / `road-condition`

## 29. 公共交通服务 / Public Transit Services

- 公共交通 / `public-transport`
- 交通卡 / `transit-card`
- 乘车月票 / `transit-pass`
- 票价 / `fare`
- 卡充值 / `transit-card-top-up`
- 时刻表 / `timetable`
- 实时到站 / `real-time-arrival`
- 换乘 / `transit-transfer`
- 线路编号 / `route-number`
- 运营通知 / `service-alert`
- 停运 / `service-suspended`
- 拥挤程度 / `crowd-level`
- 无障碍公交 / `accessible-transit`
- 自行车随车 / `bike-on-transit`
- 夜间服务 / `night-service`
- 快线 / `express-service`
- 刷卡验票 / `ticket-validator`
- 乘车码 / `mobile-ticket`
- 非接触支付 / `contactless-fare`

## 30. 航空器 / Aircraft

- 飞机 / `airplane`
- 航班 / `flight`
- 飞机正面 / `airplane-front`
- 客机 / `airliner`
- 喷气式飞机 / `jet`
- 私人飞机 / `private-jet`
- 螺旋桨飞机 / `propeller-plane`
- 货机 / `cargo-plane`
- 水上飞机 / `seaplane`
- 滑翔机 / `glider`
- 直升机 / `helicopter`
- 热气球 / `hot-air-balloon`
- 飞艇 / `airship`
- 起飞 / `takeoff`
- 降落 / `landing`
- 机翼 / `airplane-wing`
- 驾驶舱 / `cockpit`
- 喷气发动机 / `jet-engine`

## 31. 机场与航站楼 / Airport & Terminal

- 机场 / `airport`
- 航站楼 / `airport-terminal`
- 塔台 / `control-tower`
- 跑道 / `runway`
- 登机口 / `boarding-gate`
- 值机柜台 / `check-in-counter`
- 安检 / `airport-security`
- 行李提取 / `baggage-claim`
- 行李转盘 / `baggage-carousel`
- 出发 / `departures`
- 到达 / `arrivals`
- 贵宾休息室 / `airport-lounge`
- 免税店 / `duty-free`
- 中转柜台 / `transfer-desk`
- 廊桥 / `jet-bridge`
- 航班信息屏 / `flight-board`
- 机场停车 / `airport-parking`
- 机场快线 / `airport-train`

## 32. 航班与登机 / Flight & Boarding

- 登机牌 / `boarding-pass`
- 机票 / `flight-ticket`
- 预订航班 / `flight-booking`
- 搜索航班 / `flight-search`
- 航班状态 / `flight-status`
- 航班延误 / `flight-delayed`
- 航班取消 / `flight-cancelled`
- 航班准点 / `flight-on-time`
- 起飞时间 / `flight-departure`
- 落地时间 / `flight-arrival`
- 转机航班 / `connecting-flight`
- 经停 / `layover`
- 选座 / `seat-selection`
- 靠窗座位 / `window-seat`
- 过道座位 / `aisle-seat`
- 舱位 / `cabin-class`
- 商务舱 / `business-class`
- 经济舱 / `economy-class`
- 机上餐食 / `in-flight-meal`
- 机上 Wi-Fi / `in-flight-wifi`
- 随身行李 / `carry-on`
- 托运行李 / `checked-baggage`
- 登机 / `boarding`
- 下机 / `deplaning`
- 改签 / `flight-change`
- 常旅客 / `frequent-flyer`

## 33. 船舶与航海 / Ships & Maritime

- 轮船 / `ship`
- 渡轮 / `ferry`
- 邮轮 / `cruise-ship`
- 货船 / `cargo-ship`
- 集装箱船 / `container-ship`
- 油轮 / `tanker-ship`
- 渔船 / `fishing-boat`
- 摩托艇 / `motorboat`
- 快艇 / `speedboat`
- 帆船 / `sailboat`
- 游艇 / `yacht`
- 划艇 / `rowboat`
- 独木舟 / `canoe`
- 皮划艇 / `kayak`
- 潜艇 / `submarine`
- 拖船 / `tugboat`
- 救生艇 / `lifeboat`
- 锚 / `anchor`
- 船舵 / `ship-wheel`
- 灯塔 / `lighthouse`
- 浮标 / `buoy`
- 救生圈 / `lifebuoy`
- 海图 / `nautical-chart`

## 34. 港口与码头 / Port & Harbor

- 港口 / `seaport`
- 海港 / `harbor`
- 栈桥 / `pier`
- 码头 / `boat-dock`
- 游艇码头 / `marina`
- 渡轮码头 / `ferry-terminal`
- 邮轮码头 / `cruise-terminal`
- 集装箱码头 / `container-terminal`
- 集装箱 / `shipping-container`
- 岸桥 / `gantry-crane`
- 系泊 / `mooring`
- 泊位 / `berth`
- 港口闸口 / `port-gate`
- 防波堤 / `breakwater`
- 装船 / `ship-loading`
- 干船坞 / `dry-dock`

## 35. 货运与物流 / Freight & Logistics

- 货运 / `freight`
- 货物 / `cargo`
- 物流 / `logistics`
- 空运 / `air-cargo`
- 海运 / `sea-freight`
- 公路运输 / `road-freight`
- 铁路货运 / `rail-freight`
- 多式联运 / `intermodal`
- 托盘 / `pallet`
- 仓库 / `warehouse`
- 配送中心 / `distribution-center`
- 越库 / `cross-dock`
- 货物追踪 / `shipment-tracking`
- 提单 / `bill-of-lading`
- 清关 / `customs-clearance`
- 货物重量 / `freight-weight`
- 运费报价 / `freight-quote`
- 危险品 / `dangerous-goods`
- 易碎品 / `fragile-cargo`
- 温控货物 / `temperature-controlled`

## 36. 配送与最后一公里 / Delivery & Last Mile

- 配送 / `delivery`
- 快递员 / `courier`
- 配送员 / `delivery-person`
- 包裹 / `parcel`
- 快递柜 / `parcel-locker`
- 自提点 / `pickup-station`
- 送货上门 / `doorstep-delivery`
- 无接触配送 / `contactless-delivery`
- 无人机配送 / `delivery-drone`
- 配送机器人 / `delivery-robot`
- 自行车配送 / `delivery-bike`
- 电动车配送 / `delivery-scooter`
- 外卖 / `food-delivery`
- 送达时间 / `delivery-time`
- 配送追踪 / `delivery-tracking`
- 已送达 / `delivered`
- 配送失败 / `delivery-failed`
- 退件 / `return-package`
- 签收 / `delivery-signature`
- 当日达 / `same-day-delivery`
- 加急配送 / `express-delivery`

## 37. 共享与租赁交通 / Shared & Rental Mobility

- 租车 / `car-rental`
- 汽车共享 / `car-sharing`
- 共享单车 / `bike-share`
- 共享滑板车 / `scooter-sharing`
- 取车 / `rental-pickup`
- 还车 / `rental-return`
- 租赁合同 / `rental-agreement`
- 租车钥匙 / `rental-key`
- 解锁车辆 / `unlock-vehicle`
- 锁车 / `lock-vehicle`
- 预约车辆 / `vehicle-reservation`
- 按时租赁 / `hourly-rental`
- 押金 / `rental-deposit`
- 租车保险 / `rental-insurance`
- 车队 / `fleet`
- 汽车订阅 / `car-subscription`
- 租车柜台 / `rental-counter`
- 验车 / `damage-check`

## 38. 自动驾驶 / Autonomous Mobility

- 自动驾驶汽车 / `autonomous-car`
- 无人驾驶 / `self-driving`
- 自动驾驶出租车 / `robotaxi`
- 激光雷达 / `lidar`
- 毫米波雷达 / `radar-sensor`
- 车载摄像头 / `vehicle-camera`
- 传感器融合 / `sensor-fusion`
- 辅助驾驶 / `driver-assist`
- 自动导航驾驶 / `autopilot`
- 脱手驾驶 / `hands-free-driving`
- 车道识别 / `lane-detection`
- 障碍物识别 / `obstacle-detection`
- 行人识别 / `pedestrian-detection`
- 车路协同 / `v2x-communication`
- 智能网联汽车 / `connected-car`
- 远程驾驶 / `remote-driving`
- 自动驾驶接驳车 / `autonomous-shuttle`
- 接管请求 / `takeover-request`
- 自动驾驶等级 / `driving-automation-level`
- 高精地图 / `hd-map`

## 39. 无障碍出行 / Accessible Mobility

- 轮椅 / `wheelchair`
- 无障碍车辆 / `accessible-vehicle`
- 轮椅坡道 / `wheelchair-ramp`
- 轮椅升降台 / `wheelchair-lift`
- 低地板公交 / `low-floor-bus`
- 无障碍车位 / `accessible-parking`
- 爱心座 / `priority-seat`
- 无障碍入口 / `accessible-entrance`
- 盲道 / `tactile-paving`
- 导盲犬 / `guide-dog`
- 语音播报 / `audio-announcement`
- 无障碍电梯 / `accessible-elevator`
- 无台阶路线 / `step-free-route`
- 出行协助 / `assistance-request`

## 40. 交通安全与救援 / Transport Safety & Rescue

- 安全带 / `seat-belt`
- 安全气囊 / `airbag`
- 儿童安全座椅 / `child-car-seat`
- 反光背心 / `reflective-vest`
- 三角警示牌 / `breakdown-triangle`
- 安全锤 / `emergency-hammer`
- 紧急出口 / `emergency-exit`
- 道路救援 / `roadside-assistance`
- 车辆故障 / `breakdown`
- 车祸 / `car-crash`
- 救护车 / `ambulance`
- 消防车 / `fire-truck`
- 警车 / `police-car`
- 救援直升机 / `rescue-helicopter`
- 车载紧急呼叫 / `emergency-call-car`
- 救生衣 / `life-jacket`
- 救生圈 / `lifebuoy`
- 海岸警卫 / `coast-guard`
- 酒驾 / `drunk-driving`
- 超速 / `speeding`
- 分心驾驶 / `distracted-driving`
- 安全车距 / `safe-distance`

## 41. 旅行计划 / Travel Planning

- 旅行计划 / `travel-plan`
- 行程单 / `itinerary`
- 行程 / `trip`
- 旅行日历 / `travel-calendar`
- 旅行预算 / `travel-budget`
- 旅行清单 / `travel-checklist`
- 旅行预订 / `travel-booking`
- 目的地 / `travel-destination`
- 旅行指南 / `travel-guide`
- 行程时长 / `trip-duration`
- 打包清单 / `packing-list`
- 旅行证件 / `travel-documents`
- 旅行保险 / `travel-insurance`
- 心愿目的地 / `wishlist-destination`
- 假期 / `holiday`
- 自驾游 / `road-trip`
- 团体旅行 / `group-travel`
- 独自旅行 / `solo-travel`
- 家庭旅行 / `family-travel`
- 商务出行 / `business-trip`

## 42. 行李 / Luggage

- 行李 / `luggage`
- 行李箱 / `suitcase`
- 随身行李 / `carry-on`
- 旅行背包 / `travel-backpack`
- 旅行袋 / `duffel-bag`
- 行李牌 / `luggage-tag`
- 行李锁 / `luggage-lock`
- 行李秤 / `luggage-scale`
- 行李推车 / `luggage-cart`
- 行李提取 / `baggage-claim`
- 行李遗失 / `lost-luggage`
- 超大行李 / `oversized-baggage`
- 行李额度 / `baggage-allowance`
- 行李打包 / `luggage-wrap`
- 行李寄存 / `luggage-storage`
- 西装袋 / `garment-bag`
- 收纳袋 / `packing-cube`

## 43. 酒店与住宿 / Hotel & Accommodation

- 酒店 / `hotel`
- 青年旅舍 / `hostel`
- 汽车旅馆 / `motel`
- 度假村 / `resort`
- 民宿 / `guesthouse`
- 住宿加早餐 / `bed-and-breakfast`
- 度假租赁 / `vacation-rental`
- 公寓式酒店 / `serviced-apartment`
- 房卡 / `room-key`
- 入住 / `hotel-check-in`
- 退房 / `hotel-check-out`
- 前台 / `reception`
- 礼宾 / `concierge`
- 客房服务 / `room-service`
- 客房清洁 / `housekeeping`
- 预订酒店 / `hotel-booking`
- 单人间 / `single-room`
- 大床房 / `double-room`
- 双床房 / `twin-room`
- 套房 / `suite`
- 含早餐 / `breakfast-included`
- 延迟退房 / `late-checkout`
- 酒店评分 / `hotel-rating`

## 44. 景点与旅游活动 / Attractions & Tourism

- 景点 / `attraction`
- 观光 / `sightseeing`
- 导游 / `tour-guide`
- 跟团游 / `guided-tour`
- 游客 / `tourist`
- 拍照点 / `photo-spot`
- 观景台 / `observation-deck`
- 主题公园 / `theme-park`
- 摩天轮 / `ferris-wheel`
- 过山车 / `roller-coaster`
- 海岛 / `island`
- 海滩度假 / `beach-holiday`
- 野生动物观光 / `safari`
- 城市游 / `city-tour`
- 观光巴士 / `sightseeing-bus`
- 游客中心 / `tourist-information`
- 纪念品 / `souvenir`
- 门票 / `entrance-ticket`
- 语音导览 / `audio-guide`

## 45. 护照、签证与边检 / Passport, Visa & Border

- 护照 / `passport`
- 签证 / `visa`
- 护照查验 / `passport-control`
- 边境管制 / `border-control`
- 过境 / `border-crossing`
- 海关 / `customs`
- 海关申报 / `customs-declaration`
- 出入境 / `immigration`
- 身份核验 / `id-check`
- 自助通关 / `e-gate`
- 签证申请 / `visa-application`
- 签证通过 / `visa-approved`
- 签证拒签 / `visa-rejected`
- 入境章 / `entry-stamp`
- 出境章 / `exit-stamp`
- 居留许可 / `residence-permit`
- 通行证 / `travel-permit`

## 46. 旅行服务 / Travel Services

- 旅行社 / `travel-agency`
- 货币兑换 / `currency-exchange`
- 旅行电话卡 / `travel-sim`
- 漫游 / `roaming`
- 转换插头 / `travel-adapter`
- 旅游套餐 / `tour-package`
- 预订确认 / `booking-confirmation`
- 旅行客服 / `travel-support`
- 接送机 / `airport-transfer`
- 旅行钱包 / `travel-wallet`
- 退税 / `tax-refund`
- 签证服务 / `visa-service`
- 行李配送 / `luggage-delivery`
- 旅行保险 / `travel-insurance`
- 失物招领 / `lost-and-found`

## 47. 旅行状态与中断 / Travel Status & Disruption

- 准点 / `on-time`
- 行程延误 / `trip-delayed`
- 行程取消 / `trip-cancelled`
- 服务中断 / `service-disruption`
- 罢工 / `transport-strike`
- 天气影响 / `weather-disruption`
- 错过换乘 / `missed-connection`
- 重新预订 / `rebooking`
- 申请退款 / `refund-request`
- 超售 / `overbooked`
- 登机口变更 / `gate-change`
- 站台变更 / `platform-change`
- 备降 / `diversion`
- 时刻变更 / `schedule-change`
- 旅行提醒 / `travel-advisory`
- 旅行限制 / `travel-ban`
- 候补 / `waitlist`
- 行程进行中 / `trip-in-progress`
- 即将出行 / `trip-upcoming`
- 行程完成 / `trip-completed`

---

## 边界与归属 / Boundaries & Ownership

- 叉车、吊车、挖掘机、装载机、压路机归 Industrial；自卸车、混凝土搅拌车作为道路货运车辆在本领域二级分类中提供检索入口，canonical owner 保持 Industrial。
- 赛车、卡丁车、赛道与体育骑行动作归 Sports；自行车、摩托车作为交通工具归本领域。
- 地图缩放、图层开关等 UI 操作归 System；地图对象、地点、路线、路况归本领域。
- 酒店房间内的床、灯和家电归 Home；酒店预订、入住、客房服务归本领域。
- 救护车、急救箱归 Medical；在交通安全与救援中作为 secondary 检索入口出现。
- 车站、道路、桥梁作为城市基础设施时可由 City 领域 secondary 关联，canonical owner 仍为本领域。

## 组合与复用策略 / Composition & Reuse

- 已存在且 geometry 一致的对象使用 alias：`car`、`car-front` → `vehicle`；`airplane` → `flight`；`pedestrian` → `walking`；`bus` → `team-bus`；`coupe` → `sports-car`；`hatchback` → `rally-car`；`charging-station` → `industrial-charger`；`home-charger` → `charging-station-home`。
- 状态类（完成、故障、时长）优先使用 family base + 统一 badge，不为每个状态重画主体。
- 车辆侧视图共享 24×24 车身基线（车轮中心 y=17.5，半径 2），保证同一行中排列整齐。
- 禁止类交通标志共享圆形外框 + 斜杠结构；警告类共享圆角三角外框。

## Figma 结构 / Figma Structure

- Page：`Transport`。
- Frame：每个二级分类一个 Frame，命名 `NN · English Section`。
- Component set：`TransportIcon/<key>`，variant 属性 `weight = thin | light | regular | bold | fill | duotone`。

## 规模与 Phase / Scale & Phases

- Phase 1：01–04 交通总览、乘用车、电动车与充电、卡车与货运车辆。
- Phase 2：05–12 公共交通、两轮出行、铁路、车站。
- Phase 3：13–22 道路、路口、标志、信号、停车、驾驶与车辆系统。
- Phase 4：23–29 地图、定位、导航、路线、路况与公交服务。
- Phase 5：30–40 航空、航海、物流配送、共享、自动驾驶、无障碍与安全。
- Phase 6：41–47 旅行计划、行李、住宿、景点、边检、旅行服务与状态。
