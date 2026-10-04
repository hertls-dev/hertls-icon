// Set 94: Audit & Logs (§38 审计日志) + Compliance (§39 合规) + Risk (§40 风险).
// Log variants are the `file-log` page (dot list) + a badge naming the log kind.
// Risk levels share one segmented dial; the needle (and the duotone/fill wedge) marks the level.
const { P, h: H, rpolyD, clipPrims, withBadge } = require("../lib.cjs");
const core = require("../icons.cjs");

const SYS = ["system"];
const coreDefs = Array.isArray(core) ? core : core.defs;
const fromSet = (file, name) => {
  const mod = require(file);
  const list = Array.isArray(mod) ? mod : mod.defs;
  const d = list.find((x) => x.name === name);
  if (!d) throw new Error(`missing base ${name} in ${file}`);
  return d;
};
const base = (name) => coreDefs.find((d) => d.name === name);

const defs = [];
const add = (def) => {
  defs.push({ categories: SYS, ...def });
  return defs[defs.length - 1];
};
const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));

/** Like withBadge, but with a custom glyph in the bottom-right badge zone. */
function customBadge(baseDef, stroke, overrides, glyphFill) {
  const knock = H.disc(18, 18, 6.25);
  const clipped = clipPrims(baseDef.stroke, knock);
  knock.remove();
  return {
    ...baseDef,
    ...overrides,
    stroke: [...clipped, ...stroke],
    fill: (h) => h.union(h.sub(baseDef.fill(h), h.disc(18, 18, 6)), glyphFill ? glyphFill(h) : bands(h, stroke)),
    secondary: (h) => h.sub(baseDef.secondary(h), h.disc(18, 18, 5.5)),
  };
}

const CURSOR = rpolyD([[15, 14.75], [21.25, 17], [18.25, 18.25], [17, 21.25]], 0.5);
const GLYPH = {
  pulse: { stroke: [P.poly([[14.25, 18], [15.75, 18], [17, 15], [19, 21], [20.25, 18], [21.75, 18]])] },
  cursor: {
    stroke: [P.d(CURSOR)],
    fill: (h) => h.union(h.areaD(CURSOR), h.bandD(CURSOR, 2.5)),
  },
  login: {
    stroke: [
      P.d("M19 15h1.25a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H19"),
      P.line(14.5, 18, 18, 18),
      P.poly([[16.25, 16.25], [18, 18], [16.25, 19.75]]),
    ],
  },
  key: { stroke: [P.circle(16.25, 18, 1.75), P.line(18, 18, 21.25, 18), P.line(20.25, 18, 20.25, 20)] },
  bolt: {
    stroke: [P.d(rpolyD([[18.75, 14.5], [15.25, 18.75], [18, 18.75], [17.25, 21.5], [20.75, 17.25], [18, 17.25]], 0.4))],
  },
};
const glyphFillOf = (g) => g.fill || ((h) => bands(h, g.stroke));

// ======================================================================
// 38. Audit & Logs
// ======================================================================
// A shorter dot list than `file-log`, so the badge zone stays clear of half-clipped rows.
const LOG_FILE = "M14 3H7a2.5 2.5 0 0 0-2.5 2.5v13A2.5 2.5 0 0 0 7 21h10a2.5 2.5 0 0 0 2.5-2.5V8.5Z";
const LOG_FOLD = "M14 3v4a1.5 1.5 0 0 0 1.5 1.5h4";
const LOG_ROWS = [[10, 15.5], [13.5, 13.25], [17, 11.75]];
const logPrims = LOG_ROWS.flatMap(([y, x2]) => [P.dot(8, y, 0.25), P.line(10.75, y, x2, y)]);
const fileLog = {
  name: "log-page",
  stroke: [P.d(LOG_FILE), P.d(LOG_FOLD), ...logPrims],
  fill: (h) =>
    h.sub(
      h.scaled(h.areaD(LOG_FILE), 1.07),
      h.bandD("M14 1.5V7a1.75 1.75 0 0 0 1.75 1.75H21", 1.75),
      LOG_ROWS.flatMap(([y, x2]) => [h.disc(8, y, 1.2), h.band(P.line(10.75, y, x2, y), 1.75)]),
    ),
  secondary: (h) => h.areaD(LOG_FILE),
};
const logBadge = (badgeName, name, tags) => add(withBadge(fileLog, badgeName, { name, tags }));
const logGlyph = (g, name, tags) => add(customBadge(fileLog, g.stroke, { name, tags }, glyphFillOf(g)));

logBadge("search", "audit-log", ["audit log", "audit trail", "trail", "审计日志", "审计记录", "审计追踪"]);
logGlyph(GLYPH.pulse, "activity-log", ["activity log", "activity stream", "feed", "活动日志", "动态记录"]);
logGlyph(GLYPH.cursor, "operation-log", ["operation log", "action log", "user operations", "操作日志", "操作记录"]);
logGlyph(GLYPH.login, "login-log", ["login log", "sign-in history", "login record", "登录日志", "登录记录"]);
logGlyph(GLYPH.key, "access-log", ["access log", "access record", "visit log", "访问日志", "访问记录"]);
logBadge("settings", "system-log", ["system log", "syslog", "server log", "系统日志", "运行日志"]);
logBadge("edit", "change-log", ["changelog", "change history", "release notes", "变更日志", "修改记录"]);
logGlyph(GLYPH.bolt, "event-log", ["event log", "events", "event record", "事件日志", "事件记录"]);

add(
  withBadge(fromSet("./50-files-table.cjs", "file-text"), "clock", {
    name: "version-history",
    tags: ["version history", "revisions", "document history", "版本历史", "历史版本", "修订记录"],
  }),
);
add(
  withBadge(fromSet("./60-org-permission.cjs", "fingerprint"), "search", {
    name: "evidence",
    tags: ["evidence", "forensics", "proof", "证据", "取证", "凭证"],
  }),
);
add(
  withBadge(fromSet("./64-workflow-approval.cjs", "stamp"), "clock", {
    name: "timestamp",
    tags: ["timestamp", "time stamp", "time record", "时间戳", "时间记录"],
  }),
);
add(customBadge(base("user"), GLYPH.cursor.stroke, { name: "user-action", tags: ["user action", "user behavior", "click", "用户行为", "用户操作"] }, GLYPH.cursor.fill));

// ======================================================================
// 39. Compliance
// ======================================================================
add(
  withBadge(fromSet("./61-comm-content.cjs", "clipboard-check"), "shield", {
    name: "compliance",
    tags: ["compliance", "compliant", "conformity", "合规", "合规检查", "符合规范"],
  }),
);

// ---------- regulation: page with a section sign (§) ----------
{
  const FILE = "M14 3H7a2.5 2.5 0 0 0-2.5 2.5v13A2.5 2.5 0 0 0 7 21h10a2.5 2.5 0 0 0 2.5-2.5V8.5Z";
  const FOLD = "M14 3v4a1.5 1.5 0 0 0 1.5 1.5h4";
  const top = "M14 9.75c-.35-.8-1.1-1.25-2-1.25-1.2 0-2.1.7-2.1 1.65 0 2.2 4.6 1.75 4.6 4.1 0 .85-.65 1.5-1.6 1.7";
  const bot = "M10 17.25c.35.8 1.1 1.25 2 1.25 1.2 0 2.1-.7 2.1-1.65 0-2.2-4.6-1.75-4.6-4.1 0-.85.65-1.5 1.6-1.7";
  add({
    name: "regulation",
    tags: ["regulation", "rules", "statute", "section", "法规", "条例", "规章"],
    stroke: [P.d(FILE), P.d(FOLD), P.d(top), P.d(bot)],
    fill: (h) =>
      h.sub(
        h.scaled(h.areaD(FILE), 1.07),
        h.bandD("M14 1.5V7a1.75 1.75 0 0 0 1.75 1.75H21", 1.75),
        h.bandD(top, 1.75),
        h.bandD(bot, 1.75),
      ),
    secondary: (h) => h.areaD(FILE),
  });
}

// ---------- legal: gavel ----------
{
  const head = rpolyD([[13.42, 7.76], [10.24, 4.58], [4.58, 10.24], [7.76, 13.42]], 1.25);
  const handle = P.line(10.6, 10.6, 18.5, 18.5);
  const block = P.rect(3.5, 18.5, 9, 3, 1);
  add({
    name: "legal",
    tags: ["legal", "gavel", "court", "judgment", "法务", "法律", "法槌"],
    stroke: [P.d(head), handle, block],
    fill: (h) =>
      h.union(
        h.scaled(h.areaD(head), 1.25, h.pt(9, 9)),
        h.band(P.line(11.5, 11.5, 18.5, 18.5), 3),
        h.rrect(2.75, 17.75, 10.5, 4.5, 1.5),
      ),
    secondary: (h) => h.areaD(head),
  });
}

// ---------- law: scales of justice ----------
{
  const pillar = P.line(12, 4, 12, 20);
  const beam = P.line(5, 7, 19, 7);
  const foot = P.line(8, 20, 16, 20);
  const panL = "M2.75 14.5h4.5a2.25 2.25 0 0 1-4.5 0Z";
  const panR = "M16.75 14.5h4.5a2.25 2.25 0 0 1-4.5 0Z";
  const strings = [P.poly([[3, 14.5], [5, 7], [7, 14.5]]), P.poly([[17, 14.5], [19, 7], [21, 14.5]])];
  add({
    name: "law",
    tags: ["law", "justice", "scales", "balance", "法律", "公正", "天平"],
    stroke: [pillar, beam, foot, ...strings, P.d(panL), P.d(panR)],
    fill: (h) =>
      h.union(
        bands(h, [pillar, beam, foot], 2.75),
        bands(h, strings, 2.25),
        h.scaled(h.areaD(panL), 1.35, h.pt(5, 15.25)),
        h.scaled(h.areaD(panR), 1.35, h.pt(19, 15.25)),
      ),
    secondary: (h) => h.union(h.areaD(panL), h.areaD(panR)),
  });
}

// ---------- privacy: shield with a padlock ----------
const shieldD = "M11.3 2.75a2 2 0 0 1 1.4 0l5.8 2.1a1.5 1.5 0 0 1 1 1.4v5c0 4.7-3.2 8.2-7.5 9.9-4.3-1.7-7.5-5.2-7.5-9.9v-5a1.5 1.5 0 0 1 1-1.4Z";
const shieldFill = (h) => h.scaled(h.areaD(shieldD), 1.085, h.pt(12, 12));
{
  const body = P.rect(8.75, 11, 6.5, 5, 1.25);
  const shackle = "M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11";
  add({
    name: "privacy",
    tags: ["privacy", "data protection", "personal data", "隐私", "数据保护", "个人信息"],
    stroke: [P.d(shieldD), body, P.d(shackle)],
    fill: (h) => h.sub(shieldFill(h), h.rrect(8.75, 11, 6.5, 5, 1.25), h.bandD(shackle, 1.75)),
    secondary: (h) => h.areaD(shieldD),
  });
}

// ---------- gdpr: ring of twelve stars (dots) around a padlock ----------
{
  const ring = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180;
    return [12 + 8.75 * Math.cos(a), 12 + 8.75 * Math.sin(a)];
  });
  const body = P.rect(8.5, 11, 7, 5.5, 1.25);
  const shackle = "M10 11V9.5a2 2 0 0 1 4 0V11";
  add({
    name: "gdpr",
    tags: ["gdpr", "eu privacy", "data protection regulation", "通用数据保护条例", "欧盟隐私"],
    stroke: [...ring.map(([x, y]) => P.dot(x, y, 0.3)), body, P.d(shackle)],
    fill: (h) =>
      h.union(
        ring.map(([x, y]) => h.disc(x, y, 1.5)),
        h.sub(h.rrect(7.75, 10.25, 8.5, 7, 2), h.disc(12, 13.75, 1)),
        h.bandD(shackle, 2.5),
      ),
    secondary: (h) => h.rrect(8.5, 11, 7, 5.5, 1.25),
  });
}

// ---------- consent: page with a tick and a signature line ----------
{
  const FILE = "M14 3H7a2.5 2.5 0 0 0-2.5 2.5v13A2.5 2.5 0 0 0 7 21h10a2.5 2.5 0 0 0 2.5-2.5V8.5Z";
  const FOLD = "M14 3v4a1.5 1.5 0 0 0 1.5 1.5h4";
  const tick = P.poly([[8.5, 12], [10.5, 14], [14.5, 10]]);
  const sign = P.line(8.5, 17.5, 15.5, 17.5);
  add({
    name: "consent",
    tags: ["consent", "agree", "accept terms", "opt-in", "同意", "授权同意", "知情同意"],
    stroke: [P.d(FILE), P.d(FOLD), tick, sign],
    fill: (h) =>
      h.sub(h.scaled(h.areaD(FILE), 1.07), h.bandD("M14 1.5V7a1.75 1.75 0 0 0 1.75 1.75H21", 1.75), h.band(tick, 1.75), h.band(sign, 1.75)),
    secondary: (h) => h.areaD(FILE),
  });
}

add(
  withBadge(fromSet("./30-user-notification.cjs", "id-card"), "check", {
    name: "kyc",
    tags: ["kyc", "know your customer", "identity verification", "实名认证", "客户身份识别", "身份核验"],
  }),
);
add(
  withBadge(fromSet("./71-finance.cjs", "money"), "search", {
    name: "aml",
    tags: ["aml", "anti money laundering", "transaction screening", "反洗钱", "资金监控"],
  }),
);
add(
  withBadge(fromSet("./20-actions.cjs", "archive"), "clock", {
    name: "retention-policy",
    tags: ["retention", "data retention", "keep period", "保留策略", "数据保留", "留存期限"],
  }),
);

// ======================================================================
// 40. Risk
// ======================================================================

// ---------- risk: diamond warning sign ----------
{
  const diamond = rpolyD([[12, 2.5], [21.5, 12], [12, 21.5], [2.5, 12]], 2.25);
  const bar = P.line(12, 7.75, 12, 12.75);
  add({
    name: "risk",
    tags: ["risk", "hazard", "danger", "caution", "风险", "危险", "隐患"],
    stroke: [P.d(diamond), bar, P.dot(12, 16.25)],
    fill: (h) => h.sub(h.scaled(h.areaD(diamond), 1.08), h.band(P.line(12, 7.5, 12, 13), 2), h.disc(12, 16.25, 1.3)),
    secondary: (h) => h.areaD(diamond),
  });
}

// ---------- risk levels: three-segment dial, needle on the level ----------
{
  const CX = 12;
  // A 240° dial (ends dipping below centre) so it fills the square instead of a flat half-circle.
  const CY = 13.5;
  const R = 9;
  const at = (deg, r) => {
    const a = (deg * Math.PI) / 180;
    return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
  };
  const f = (n) => Math.round(n * 100) / 100;
  const arcD = (a1, a2, r = R) => {
    const [x1, y1] = at(a1, r);
    const [x2, y2] = at(a2, r);
    return `M${f(x1)} ${f(y1)}A${r} ${r} 0 0 1 ${f(x2)} ${f(y2)}`;
  };
  const SEGS = [[150, 214], [238, 302], [326, 390]];
  const segs = SEGS.map(([a, b]) => P.d(arcD(a, b)));
  const wedgeD = (a1, a2, r) => {
    const [x1, y1] = at(a1, r);
    const [x2, y2] = at(a2, r);
    return `M${CX} ${CY}L${f(x1)} ${f(y1)}A${r} ${r} 0 0 1 ${f(x2)} ${f(y2)}Z`;
  };
  const level = (name, tags, idx) => {
    const [a, b] = SEGS[idx];
    // Needles lean up-left / up / up-right (inside their segment) so low and high don't mirror as flat bars.
    const dir = [210, 270, 330][idx];
    const tip = at(dir, 5);
    const needle = P.line(CX, CY, tip[0], tip[1]);
    add({
      name,
      tags,
      stroke: [...segs, needle, P.dot(CX, CY, 0.6)],
      fill: (h) =>
        h.union(
          segs.map((s) => h.bandD(s.d, 2.75)),
          h.sub(h.areaD(wedgeD(a - 4, b + 4, R + 1.25)), h.disc(CX, CY, R - 1.4)),
          h.band(needle, 2.75),
          h.disc(CX, CY, 2.1),
        ),
      secondary: (h) => h.areaD(wedgeD(a, b, R)),
    });
  };
  level("risk-low", ["low risk", "minor", "safe level", "低风险", "风险低"], 0);
  level("risk-medium", ["medium risk", "moderate", "中风险", "风险中等"], 1);
  level("risk-high", ["high risk", "critical", "severe", "高风险", "风险高", "严重"], 2);
}

// ---------- fraud: domino mask ----------
{
  const mask =
    "M4.5 7.5c2.5 0 5 1 7.5 1s5-1 7.5-1a2 2 0 0 1 2 2V11c0 3-2.25 5.5-5 5.5-1.75 0-3-1-3.75-2.25-.35-.6-.5-.75-.75-.75s-.4.15-.75.75C10.5 15.5 9.25 16.5 7.5 16.5c-2.75 0-5-2.5-5-5.5V9.5a2 2 0 0 1 2-2Z";
  const eyes = [P.line(6, 11.5, 9, 11.5), P.line(15, 11.5, 18, 11.5)];
  add({
    name: "fraud",
    tags: ["fraud", "scam", "impostor", "disguise", "欺诈", "诈骗", "冒充"],
    stroke: [P.d(mask), ...eyes],
    fill: (h) => h.sub(h.scaled(h.areaD(mask), 1.09, h.pt(12, 12)), bands(h, eyes, 1.75)),
    secondary: (h) => h.areaD(mask),
  });
}

// ---------- anomaly: scatter trend with one hollow outlier ----------
{
  const axis = P.poly([[3, 3.5], [3, 20.5], [20.5, 20.5]]);
  const pts = [[7.5, 15.5], [11, 13], [14.5, 10.5], [18, 8]];
  const outlier = P.circle(16.5, 15.5, 2);
  add({
    name: "anomaly",
    tags: ["anomaly", "outlier", "abnormal data", "deviation", "异常", "异常值", "离群点"],
    stroke: [axis, ...pts.map(([x, y]) => P.dot(x, y, 0.35)), outlier],
    fill: (h) => h.union(h.band(axis, 2.75), pts.map(([x, y]) => h.disc(x, y, 1.6)), h.disc(16.5, 15.5, 3)),
    secondary: (h) => h.disc(16.5, 15.5, 2),
  });
}

// ---------- vulnerability: cracked shield ----------
{
  const crack = P.poly([[12.5, 3.1], [10.5, 8.25], [13.75, 12], [11.25, 16.5]]);
  add({
    name: "vulnerability",
    tags: ["vulnerability", "weakness", "exploit", "cve", "漏洞", "安全漏洞", "弱点"],
    stroke: [P.d(shieldD), crack],
    fill: (h) => h.sub(shieldFill(h), h.band(P.poly([[12.75, 0.5], [10.5, 8.25], [13.75, 12], [11.25, 16.5]]), 1.75)),
    secondary: (h) => h.areaD(shieldD),
  });
}

// ---------- attack: crossed swords ----------
{
  const swordA = [P.line(4, 4, 16, 16), P.line(14.23, 17.77, 17.77, 14.23), P.line(16, 16, 18.75, 18.75), P.dot(20, 20, 0.6)];
  const swordB = [P.line(20, 4, 8, 16), P.line(6.23, 14.23, 9.77, 17.77), P.line(8, 16, 5.25, 18.75), P.dot(4, 20, 0.6)];
  add({
    name: "attack",
    tags: ["attack", "intrusion", "offense", "combat", "攻击", "入侵", "进攻"],
    stroke: [...swordA, ...swordB],
    fill: (h) => h.union(bands(h, [swordA[0], swordB[0], swordA[1], swordB[1]], 2.75), bands(h, [swordA[2], swordB[2]], 3.5), h.disc(20, 20, 2), h.disc(4, 20, 2)),
    secondary: (h) => h.union(h.band(P.line(16, 16, 20, 20), 3.5), h.band(P.line(8, 16, 4, 20), 3.5)),
  });
}

add(withBadge(base("eye"), "alert", { name: "suspicious", tags: ["suspicious", "watch", "unusual activity", "可疑", "可疑行为", "监视"] }));

// ---------- escalation: stairs + up-right arrow ----------
{
  const stairs = P.poly([[3, 20], [7, 20], [7, 15], [12, 15], [12, 10], [17, 10], [17, 5], [21, 5]]);
  const arrow = [P.line(3.5, 12.5, 9, 7), P.poly([[6, 7], [9, 7], [9, 10]])];
  const under = [[3, 20], [7, 20], [7, 15], [12, 15], [12, 10], [17, 10], [17, 5], [21, 5], [21, 20]];
  add({
    name: "escalation",
    tags: ["escalate", "escalation", "level up", "raise priority", "升级", "上报", "逐级上升"],
    stroke: [stairs, ...arrow],
    fill: (h) =>
      h.union(h.band(stairs, 2.75), h.area(P.poly(under, true)), h.rrect(2, 19, 20, 2.5, 1), bands(h, arrow, 2.75)),
    secondary: (h) => h.area(P.poly(under, true)),
  });
}

module.exports = {
  defs,
  aliases: {
    review: ["audit", "inspection"],
    // A page + shield read the same as policy at 16px.
    policy: ["security-log"],
    "approval-history": ["approval-log"],
    deal: ["agreement"],
    controls: ["control"],
    validation: ["verification"],
    risk: ["hazard"],
    "shield-warning": ["threat"],
  },
};
