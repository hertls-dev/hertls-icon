// Set 81: Monitoring 运维监控 + Resource / Quota 资源额度.
// Pulse / heartbeat / health / gauge / speed / log / credits / tokens reuse existing drawings as
// aliases. Badge variants: health-check, outage, uptime, downtime, error-rate, slo, latency.
const { P, rpolyD, withBadge } = require("../lib.cjs");
const core = require("../icons.cjs");
const status = require("./40-status-forms.cjs");
const crm = require("./72-crm-marketing.cjs");

const SYS = ["system"];
const coreDefs = Array.isArray(core) ? core : core.defs;
const base = (name) => coreDefs.find((d) => d.name === name);
const from = (set, name) => set.defs.find((d) => d.name === name);

const defs = [];
const add = (def) => {
  const full = { categories: SYS, ...def };
  defs.push(full);
  return full;
};
const bands = (h, prims, w = 3) => h.union(prims.map((p) => h.band(p, w)));
/** Closed outline grown by ~0.75 (area + half a 1.5 band). */
const grown = (h, d) => h.union(h.areaD(d), h.bandD(d, 1.5));

// ======================================================================
// Monitoring
// ======================================================================

// ---------- monitor: screen showing a pulse ----------
{
  const pulse = P.poly([[5.5, 10.5], [8.5, 10.5], [10, 7], [13, 13.5], [14.75, 10.5], [18.5, 10.5]]);
  const stand = [P.line(12, 16.5, 12, 20.5), P.line(8, 20.5, 16, 20.5)];
  add({
    name: "monitor",
    tags: ["monitor", "monitoring", "observability", "watch", "监控", "监测", "可观测"],
    stroke: [P.rect(2.5, 3.5, 19, 13, 2), pulse, ...stand],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(1.75, 2.75, 20.5, 14.5, 2.75), h.band(pulse, 1.75)),
        h.band(P.line(12, 16, 12, 20.5), 2.75),
        h.band(P.line(7.5, 20.5, 16.5, 20.5), 2.75),
      ),
    secondary: (h) => h.rrect(2.5, 3.5, 19, 13, 2),
  });
}

// ---------- health-check: heart + check (pulse dropped so the badge stays clean) ----------
{
  const heart = "M12 20.5S3.5 15.6 3.5 9.5A4.5 4.5 0 0 1 12 7.4a4.5 4.5 0 0 1 8.5 2.1c0 6.1-8.5 11-8.5 11Z";
  const heartDef = { stroke: [P.d(heart)], fill: (h) => h.scaled(h.areaD(heart), 1.08), secondary: (h) => h.areaD(heart) };
  add(
    withBadge(heartDef, "check", {
      name: "health-check",
      tags: ["health check", "probe", "liveness", "readiness", "健康检查", "探活", "探针"],
      categories: SYS,
    }),
  );
}

// ---------- status-page: window with uptime bars ----------
{
  const header = P.line(2.5, 8.5, 21.5, 8.5);
  const bars = [7, 10.33, 13.67, 17].map((x, i) => P.line(x, i === 2 ? 14.5 : 12.5, x, 16.5));
  add({
    name: "status-page",
    tags: ["status page", "system status", "uptime bars", "状态页", "服务状态", "系统状态"],
    stroke: [P.rect(2.5, 3.5, 19, 17, 2.5), header, ...bars],
    fill: (h) => h.sub(h.rrect(1.75, 2.75, 20.5, 18.5, 3.25), h.band(P.line(1, 8.5, 23, 8.5), 1.75), bars.map((b) => h.band(b, 1.75))),
    secondary: (h) => h.rrect(2.5, 8.5, 19, 12, 2.5),
  });
}

// ---------- trace: span waterfall, each child hanging off its parent ----------
{
  const spans = [
    P.line(3.5, 5, 20.5, 5),
    P.poly([[6.5, 5], [6.5, 11.5], [16, 11.5]]),
    P.poly([[10.5, 11.5], [10.5, 18.5], [20, 18.5]]),
  ];
  add({
    name: "trace",
    tags: ["trace", "tracing", "spans", "apm", "链路追踪", "调用链", "追踪"],
    stroke: spans,
    fill: (h) => bands(h, spans),
    secondary: (h) => h.union(h.rrect(6.5, 5, 9.5, 6.5, 0.5), h.rrect(10.5, 11.5, 9.5, 7, 0.5)),
  });
}

// ---------- metric: column chart on axes ----------
const axes = "M3.5 3.5v15a2 2 0 0 0 2 2h15";
const metric = (() => {
  const cols = [P.line(8.5, 16.5, 8.5, 12), P.line(13, 16.5, 13, 7), P.line(17.5, 16.5, 17.5, 10)];
  return add({
    name: "metric",
    tags: ["metric", "metrics", "chart", "statistics", "指标", "监控指标", "统计"],
    stroke: [P.d(axes), ...cols],
    fill: (h) => h.union(h.bandD(axes, 3), bands(h, cols)),
    secondary: (h) => h.areaD("M3.5 3.5h17v17h-17Z"),
  });
})();

// ---------- incident: siren light ----------
{
  const dome = "M7 18v-5a5 5 0 0 1 10 0v5";
  const shine = "M10 13a2 2 0 0 1 2-2";
  const rays = [P.line(12, 2.5, 12, 4.5), P.line(4.6, 5.6, 6, 7), P.line(19.4, 5.6, 18, 7)];
  add({
    name: "incident",
    tags: ["incident", "siren", "emergency", "on-call", "事件", "故障事件", "告警"],
    stroke: [P.d(dome), P.d(shine), P.rect(4.5, 18, 15, 3, 1), ...rays],
    fill: (h) =>
      h.union(
        h.sub(h.union(grown(h, `${dome}Z`), h.rrect(3.75, 17.25, 16.5, 4.5, 1.75)), h.bandD(shine, 1.75), h.band(P.line(5, 18, 19, 18), 1.25)),
        bands(h, rays),
      ),
    secondary: (h) => h.areaD(`${dome}Z`),
  });
}

// ---------- outage / uptime / downtime ----------
add(withBadge(base("server"), "x", { name: "outage", tags: ["outage", "service down", "server down", "宕机", "服务中断", "故障"], categories: SYS }));
add(withBadge(base("clock"), "arrow-up", { name: "uptime", tags: ["uptime", "availability", "online time", "运行时间", "可用时长", "在线时长"], categories: SYS }));
add(withBadge(base("clock"), "arrow-down", { name: "downtime", tags: ["downtime", "unavailable time", "停机时间", "中断时长", "不可用"], categories: SYS }));

// ---------- latency: round trip + clock ----------
{
  const out = [P.line(3.5, 5.5, 19.5, 5.5), P.poly([[16.75, 2.75], [19.5, 5.5], [16.75, 8.25]])];
  const back = [P.line(13, 11.5, 4.5, 11.5), P.poly([[7.25, 8.75], [4.5, 11.5], [7.25, 14.25]])];
  const rt = { stroke: [...out, ...back], fill: (h) => bands(h, [...out, ...back]), secondary: (h) => h.rrect(3.5, 5.5, 16, 6, 1) };
  add(
    withBadge(rt, "clock", {
      name: "latency",
      tags: ["latency", "ping", "round trip", "rtt", "延迟", "时延", "网络延迟"],
      categories: SYS,
    }),
  );
}

// ---------- bandwidth: pipe with two-way arrow ----------
{
  const pipe = [P.line(3, 5.5, 21, 5.5), P.line(3, 18.5, 21, 18.5)];
  const arrow = [P.line(6.5, 12, 17.5, 12), P.poly([[9.25, 9.25], [6.5, 12], [9.25, 14.75]]), P.poly([[14.75, 9.25], [17.5, 12], [14.75, 14.75]])];
  add({
    name: "bandwidth",
    tags: ["bandwidth", "throughput", "capacity", "pipe", "带宽", "吞吐量", "网速"],
    stroke: [...pipe, ...arrow],
    fill: (h) => bands(h, [...pipe, ...arrow]),
    secondary: (h) => h.rrect(3, 5.5, 18, 13, 0.5),
  });
}

// ---------- traffic: stacked area series ----------
{
  const top = P.poly([[3, 11], [7.5, 7], [12, 10], [16.5, 5], [21, 8.5]]);
  const low = P.poly([[3, 16], [7.5, 13], [12, 15.5], [16.5, 11.5], [21, 14]]);
  const baseLine = P.line(3, 20, 21, 20);
  add({
    name: "traffic",
    tags: ["traffic", "network traffic", "throughput", "qps", "流量", "访问量", "网络流量"],
    stroke: [top, low, baseLine],
    fill: (h) => bands(h, [top, low, baseLine]),
    secondary: (h) => h.areaD("M3 11L7.5 7 12 10 16.5 5 21 8.5V20H3Z"),
  });
}

// ---------- error-rate: chart + x ----------
add(withBadge(metric, "x", { name: "error-rate", tags: ["error rate", "failure rate", "5xx", "错误率", "失败率", "异常率"] }));

// ---------- request / response: client node + arrow out / in ----------
{
  const node = P.circle(5.5, 12, 2.5);
  const line = P.line(10, 12, 20.5, 12);
  const headOut = P.poly([[17.5, 9], [20.5, 12], [17.5, 15]]);
  const headIn = P.poly([[13, 9], [10, 12], [13, 15]]);
  const mk = (name, head, tags) =>
    add({
      name,
      tags,
      stroke: [node, line, head],
      fill: (h) => h.union(h.disc(5.5, 12, 3.25), bands(h, [line, head])),
      secondary: (h) => h.disc(5.5, 12, 2.5),
    });
  mk("request", headOut, ["request", "api call", "outgoing", "call", "请求", "调用", "接口调用"]);
  mk("response", headIn, ["response", "reply", "incoming", "return", "响应", "返回", "回包"]);
}

// ---------- slo: target + check ----------
add(withBadge(from(crm, "target"), "check", { name: "slo", tags: ["slo", "service level objective", "target met", "服务目标", "SLO", "达标"], categories: SYS }));

// ======================================================================
// Resource / Quota
// ======================================================================

// ---------- resource-group: cube in brackets ----------
{
  const hex = rpolyD([[12, 6.5], [16.75, 9.25], [16.75, 14.75], [12, 17.5], [7.25, 14.75], [7.25, 9.25]], 1);
  const inner = [P.poly([[7.5, 9.4], [12, 12], [16.5, 9.4]]), P.line(12, 12, 12, 17.25)];
  const left = "M6 3.5H5a1.5 1.5 0 0 0-1.5 1.5v14A1.5 1.5 0 0 0 5 20.5h1";
  const right = "M18 3.5h1a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5h-1";
  add({
    name: "resource-group",
    tags: ["resource group", "group", "namespace", "资源组", "资源分组", "命名空间"],
    stroke: [P.d(left), P.d(right), P.d(hex), ...inner],
    fill: (h) =>
      h.union(
        h.sub(grown(h, hex), bands(h, [P.poly([[6.5, 9], [12, 12.2], [17.5, 9]]), P.line(12, 12, 12, 19)], 1.5)),
        h.bandD(left, 3),
        h.bandD(right, 3),
      ),
    secondary: (h) => h.areaD(hex),
  });
}

// ---------- quota: exploded pie ----------
{
  const main = "M10.5 6A7.5 7.5 0 1 0 18 13.5H10.5Z";
  const wedge = "M13.5 3A7.5 7.5 0 0 1 21 10.5H13.5Z";
  add({
    name: "quota",
    tags: ["quota", "allocation", "share", "remaining", "配额", "额度", "剩余额度"],
    stroke: [P.d(main), P.d(wedge)],
    fill: (h) => h.union(grown(h, main), grown(h, wedge)),
    secondary: (h) => h.areaD(wedge),
  });
}

// ---------- usage: horizontal bars on axes ----------
{
  const rows = [P.line(8, 6.5, 15, 6.5), P.line(8, 11, 19.5, 11), P.line(8, 15.5, 12.5, 15.5)];
  add({
    name: "usage",
    tags: ["usage", "consumption", "utilization", "used", "用量", "使用量", "消耗"],
    stroke: [P.d(axes), ...rows],
    fill: (h) => h.union(h.bandD(axes, 3), bands(h, rows)),
    secondary: (h) => h.areaD("M3.5 3.5h17v17h-17Z"),
  });
}

// ---------- capacity: tank holding a fill block ----------
{
  const fillBlock = P.rect(8, 11.5, 8, 6.5, 1);
  add({
    name: "capacity",
    tags: ["capacity", "volume", "fill level", "tank", "容量", "容积", "水位"],
    stroke: [P.rect(5, 3, 14, 18, 2.5), fillBlock],
    fill: (h) => h.union(h.sub(h.rrect(4.25, 2.25, 15.5, 19.5, 3.25), h.rrect(5.9, 3.9, 12.2, 16.2, 1.6)), h.rrect(7.25, 10.75, 9.5, 8, 1.5)),
    secondary: (h) => h.rrect(8, 11.5, 8, 6.5, 1),
  });
}

// ---------- limit / exceeded: bars under a ceiling ----------
{
  const ceiling = P.line(3, 7, 21, 7);
  const side = [P.line(7, 20.5, 7, 14.5), P.line(17, 20.5, 17, 12)];
  const mk = (name, midTop, tags) => {
    const mid = P.line(12, 20.5, 12, midTop);
    return add({
      name,
      tags,
      stroke: [ceiling, ...side, mid],
      fill: (h) => bands(h, [ceiling, ...side, mid]),
      secondary: (h) => h.rrect(3, 7, 18, 13.5, 0.5),
    });
  };
  mk("limit", 10, ["limit", "cap", "maximum", "ceiling", "上限", "限制", "最大值"]);
  mk("exceeded", 2.5, ["exceeded", "over limit", "overage", "超额", "超出限额", "超限"]);
}

// ---------- rate-limit: arrows held at a barrier ----------
{
  const wall = P.line(17, 3, 17, 21);
  const rows = [5, 12, 19].flatMap((y) => [P.line(3.5, y, 12.5, y), P.poly([[10.25, y - 2.25], [12.5, y], [10.25, y + 2.25]])]);
  add({
    name: "rate-limit",
    tags: ["rate limit", "throttle", "speed limit", "qps limit", "限流", "限速", "频率限制"],
    stroke: [wall, ...rows],
    fill: (h) => bands(h, [wall, ...rows]),
    secondary: (h) => h.rrect(17, 3, 4, 18, 0.5),
  });
}

const aliases = {
  monitor: ["monitoring"],
  activity: ["pulse"],
  // Same stacked-layers picture as the design set's layers.
  layers: ["resource"],
  healthy: ["heartbeat", "health"],
  trace: ["tracing"],
  "file-log": ["log"],
  dashboard: ["gauge", "speed"],
  request: ["requests", "api-calls"],
  quota: ["remaining"],
  coins: ["credits", "tokens"],
  "rate-limit": ["speed-limit"],
};

module.exports = { defs, aliases };
