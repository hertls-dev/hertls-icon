// Organization (§4) and Permission (§5) icons.
const { P, rotateDef, rpolyD, withBadge, withSlash } = require("../lib.cjs");
const core = require("../icons.cjs");
const nav = require("./10-navigation.cjs");
const status = require("./40-status-forms.cjs");

const SYS = ["system"];
const coreDefs = Array.isArray(core) ? core : core.defs;
const find = (list, name) => {
  const d = list.find((x) => x.name === name);
  if (!d) throw new Error(`missing base ${name}`);
  return d;
};
const base = (name) => find(coreDefs, name);

const defs = [];
const add = (def) => defs.push({ categories: SYS, ...def });

// ======================================================================
// 4. Organization
// ======================================================================

// ---------- building (single office tower) ----------
const windowsA = [7, 10.5, 14].flatMap((y) => [P.line(9.25, y, 9.75, y), P.line(14.25, y, 14.75, y)]);
{
  const body = P.rect(5, 2.5, 14, 19, 2);
  const door = P.d("M10 21.5v-2.75a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2.75");
  add({
    name: "building",
    tags: ["office", "office building", "branch", "办公楼", "写字楼", "分公司"],
    stroke: [body, ...windowsA, door],
    fill: (h) =>
      h.sub(
        h.rrect(4.25, 1.75, 15.5, 20.5, 2.75),
        windowsA.map((p) => h.band(p, 1.75)),
        h.rrect(10.125, 17.875, 3.75, 6, 0.875),
      ),
    secondary: (h) => h.rrect(5, 2.5, 14, 19, 2),
  });
}

// ---------- building-2 (tower + annex: company) ----------
{
  const main = P.rect(4, 3, 10, 18.5, 2);
  const annex = P.d("M14 9h4a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-4");
  const wins = [
    ...[7, 10.5, 14, 17.5].flatMap((y) => [P.line(7, y, 7.5, y), P.line(10.5, y, 11, y)]),
    P.line(16.75, 13, 17.25, 13),
    P.line(16.75, 16.5, 17.25, 16.5),
  ];
  add({
    name: "building-2",
    tags: ["company", "enterprise", "organization", "公司", "企业", "组织"],
    stroke: [main, annex, ...wins],
    fill: (h) =>
      h.sub(h.union(h.rrect(3.25, 2.25, 11.5, 20, 2.75), h.rrect(12, 8.25, 8.75, 14, 2.75)), wins.map((p) => h.band(p, 1.75))),
    secondary: (h) => h.union(h.rrect(4, 3, 10, 18.5, 2), h.rrect(12, 9, 8, 12.5, 2)),
  });
}

// ---------- team-add / group-add ----------
add(withBadge(find(require("./30-user-notification.cjs").defs, "users-three"), "plus", {
  name: "team-add",
  tags: ["add team", "new team", "add department", "新建团队", "添加团队", "新增部门"],
}));
add(withBadge(base("users"), "plus", {
  name: "group-add",
  tags: ["add group", "new group", "add members", "新建群组", "添加用户组", "添加成员"],
}));

// ---------- hierarchy-horizontal ----------
const hierarchy = find(nav.defs, "hierarchy");
add(
  rotateDef(hierarchy, -90, {
    name: "hierarchy-horizontal",
    tags: ["horizontal tree", "org chart", "left to right", "横向层级", "水平组织架构", "横向树"],
  }),
);

// ---------- parent / child (hierarchy with one marked node) ----------
function markedTree(name, tags, marked) {
  const nodes = [
    [12, 5.5],
    [5.5, 18.5],
    [18.5, 18.5],
  ];
  const R = (i) => (i === marked ? 3.25 : 2.5);
  const topBottom = nodes[0][1] + R(0);
  const kidTop = (i) => nodes[i][1] - R(i);
  const links = [
    P.line(12, topBottom, 12, 12),
    P.d(`M5.5 ${kidTop(1)}V14a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v${kidTop(2) - 14}`),
  ];
  const rings = nodes.map(([x, y], i) => P.circle(x, y, R(i)));
  const [mx, my] = nodes[marked];
  add({
    name,
    tags,
    stroke: [...rings, P.dot(mx, my, 0.1), ...links],
    fill: (h) =>
      h.union(
        nodes.map(([x, y], i) => (i === marked ? h.disc(x, y, R(i) + 1) : h.band(P.circle(x, y, R(i)), 2.5))),
        links.map((l) => h.band(l, 2.5)),
      ),
    secondary: (h) => h.union(nodes.map(([x, y], i) => h.disc(x, y, R(i)))),
  });
}
markedTree("parent", ["parent node", "superior", "upper level", "父级", "上级", "父节点"], 0);
markedTree("child", ["child node", "subordinate", "lower level", "子级", "下级", "子节点"], 2);

// ---------- role (vertical ID badge) ----------
const role = {
  name: "role",
  tags: ["role", "position", "job title", "badge", "角色", "岗位", "职位"],
  categories: SYS,
  stroke: [
    P.rect(5, 5, 14, 16.75, 2.5),
    P.d("M10 5V3.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V5"),
    P.circle(12, 10.5, 2.25),
    P.d("M8 18.75c.8-1.9 2.2-3 4-3s3.2 1.1 4 3"),
  ],
  fill: (h) =>
    h.sub(
      h.union(h.rrect(4.25, 4.25, 15.5, 18.25, 3.25), h.rrect(9.25, 1.75, 5.5, 4, 1.75)),
      h.band(P.circle(12, 10.5, 2.25), 1.75),
      h.disc(12, 10.5, 1.4),
      h.bandD("M8 18.75c.8-1.9 2.2-3 4-3s3.2 1.1 4 3", 1.75),
    ),
  secondary: (h) => h.rrect(5, 5, 14, 16.75, 2.5),
};
add(role);
add(withBadge(role, "plus", { name: "role-add", tags: ["add role", "new role", "新建角色", "添加角色", "新增岗位"] }));

// ---------- tenant / multi-tenant ----------
{
  const house = rpolyD([[3.5, 10], [12, 3], [20.5, 10], [20.5, 20.5], [3.5, 20.5]], 1.75);
  const head = P.circle(12, 11.5, 2);
  const body = P.d("M8 20.5c.6-2.2 2-3.4 4-3.4s3.4 1.2 4 3.4");
  add({
    name: "tenant",
    tags: ["tenant", "occupant", "account space", "租户", "住户", "空间"],
    stroke: [P.d(house), head, body],
    fill: (h) =>
      h.sub(h.scaled(h.areaD(house), 1.07, h.pt(12, 12)), h.band(head, 1.75), h.disc(12, 11.5, 1.2), h.areaD("M7.25 21.5c.6-2.9 2.3-5.15 4.75-5.15s4.15 2.25 4.75 5.15Z")),
    secondary: (h) => h.areaD(house),
  });
}
{
  const front = rpolyD([[2.5, 12.5], [9.25, 7], [16, 12.5], [16, 21.5], [2.5, 21.5]], 1.25);
  const backD = "M13 5.1l2.35-1.95a1.3 1.3 0 0 1 1.7 0l3.95 3.3a1.5 1.5 0 0 1 .5 1.1V14a1.5 1.5 0 0 1-1.5 1.5H19";
  const head = P.circle(9.25, 14, 1.75);
  const body = P.d("M6 21.5c.5-1.8 1.65-2.75 3.25-2.75s2.75.95 3.25 2.75");
  add({
    name: "multi-tenant",
    tags: ["multi tenant", "tenants", "saas", "多租户", "租户管理", "多空间"],
    stroke: [P.d(front), P.d(backD), head, body],
    fill: (h) =>
      h.union(
        h.sub(
          h.scaled(h.areaD(front), 1.09, h.pt(9.25, 15)),
          h.band(head, 1.75),
          h.disc(9.25, 14, 1),
          h.areaD("M5.3 22.75c.5-2.4 1.9-3.85 3.95-3.85s3.45 1.45 3.95 3.85Z"),
        ),
        h.bandD(backD, 2.5),
      ),
    secondary: (h) => h.union(h.areaD(front), h.areaD("M13 5.1l3.2-2.65 5.3 4.4V15.5H16V12.5L13 10Z")),
  });
}

// ---------- workspace (briefcase) ----------
const workspace = {
  name: "workspace",
  tags: ["workspace", "work", "briefcase", "工作空间", "工作区", "办公"],
  categories: SYS,
  stroke: [P.rect(3, 7, 18, 13.5, 2.5), P.d("M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"), P.line(3, 12.5, 21, 12.5)],
  fill: (h) =>
    h.sub(
      h.union(h.rrect(2.25, 6.25, 19.5, 15, 3.25), h.bandD("M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7", 2.5)),
      h.band(P.line(1, 12.5, 23, 12.5), 1.75),
    ),
  secondary: (h) => h.rrect(3, 7, 18, 13.5, 2.5),
};
add(workspace);
add(withBadge(workspace, "plus", { name: "workspace-add", tags: ["add workspace", "new workspace", "新建工作空间", "添加工作区"] }));

// ======================================================================
// 5. Permission
// ======================================================================

// ---------- shield family ----------
const shieldD = "M11.3 2.75a2 2 0 0 1 1.4 0l5.8 2.1a1.5 1.5 0 0 1 1 1.4v5c0 4.7-3.2 8.2-7.5 9.9-4.3-1.7-7.5-5.2-7.5-9.9v-5a1.5 1.5 0 0 1 1-1.4Z";
const shieldFill = (h) => h.scaled(h.areaD(shieldD), 1.085, h.pt(12, 12));
function shieldWith(name, tags, inner, knock) {
  const def = {
    name,
    tags,
    categories: SYS,
    stroke: [P.d(shieldD), ...inner],
    fill: (h) => h.sub(shieldFill(h), knock ? knock(h) : inner.map((p) => h.band(p, 1.75))),
    secondary: (h) => h.areaD(shieldD),
  };
  add(def);
  return def;
}
const shield = shieldWith("shield", ["security", "protection", "safe", "安全", "防护", "盾牌"], []);
shieldWith("shield-check", ["secure", "protected", "allow", "安全检查", "已防护", "允许"], [P.poly([[8.75, 11.75], [11, 14], [15.25, 9.5]])]);
shieldWith("shield-x", ["deny", "unprotected", "insecure", "拒绝", "未防护", "不安全"], [P.line(9.5, 9.25, 14.5, 14.25), P.line(14.5, 9.25, 9.5, 14.25)]);
shieldWith(
  "shield-warning",
  ["security alert", "risk", "threat", "安全警告", "风险", "威胁"],
  [P.line(12, 7.75, 12, 12.25), P.dot(12, 15.5)],
  (h) => [h.band(P.line(12, 7.5, 12, 12.5), 2), h.disc(12, 15.5, 1.3)],
);
shieldWith(
  "shield-question",
  ["security help", "unknown risk", "安全帮助", "未知风险", "安全问题"],
  [P.d("M9.75 9.5a2.25 2.25 0 1 1 3.1 2.1c-.5.2-.85.65-.85 1.2v.45"), P.dot(12, 15.75)],
  (h) => [h.bandD("M9.75 9.5a2.25 2.25 0 1 1 3.1 2.1c-.5.2-.85.65-.85 1.2v.45", 1.75), h.disc(12, 15.75, 1.25)],
);
shieldWith(
  "shield-user",
  ["authentication", "identity protection", "account security", "身份认证", "账号安全", "用户保护"],
  [P.circle(12, 8.75, 2), P.d("M8.6 15.4c.8-1.45 1.95-2.2 3.4-2.2s2.6.75 3.4 2.2")],
  (h) => [
    h.band(P.circle(12, 8.75, 2), 1.75),
    h.disc(12, 8.75, 1.2),
    h.areaD("M7.8 16.4c.9-2 2.35-3.05 4.2-3.05s3.3 1.05 4.2 3.05Z"),
  ],
);
// permission: shield with a keyhole (access control).
shieldWith(
  "permission",
  ["access control", "authorization", "privilege", "权限", "授权", "访问控制"],
  [P.circle(12, 9.75, 1.75), P.line(12, 11.5, 12, 14.75)],
  (h) => [h.disc(12, 9.75, 2.6), h.band(P.line(12, 11, 12, 15), 2)],
);
add(withBadge(shield, "search", { name: "security-scan", tags: ["security scan", "vulnerability scan", "audit", "安全扫描", "漏洞扫描", "安全检测"] }));

// ---------- key ----------
{
  const bow = P.circle(8, 16, 4);
  const shaft = P.line(10.85, 13.15, 20, 4);
  const teeth = [P.line(17.5, 6.5, 19.5, 8.5), P.line(15, 9, 16.75, 10.75)];
  add({
    name: "key",
    tags: ["key", "access key", "api key", "token", "密钥", "钥匙", "秘钥"],
    stroke: [bow, shaft, ...teeth],
    fill: (h) => h.union(h.sub(h.disc(8, 16, 5), h.disc(8, 16, 1.6)), h.band(P.line(10, 14, 20, 4), 2.75), teeth.map((t) => h.band(t, 2.75))),
    secondary: (h) => h.disc(8, 16, 4),
  });
}

// ---------- whitelist / blacklist (list + badge) ----------
{
  const rows = [5.5, 11, 16.5];
  const ends = [20, 20, 11.5];
  const prims = rows.flatMap((y, i) => [P.dot(4.5, y, 0.5), P.line(9, y, ends[i], y)]);
  const list = {
    name: "rule-list",
    categories: SYS,
    stroke: prims,
    fill: (h) => h.union(rows.map((y) => h.disc(4.5, y, 2)), rows.map((y, i) => h.band(P.line(9, y, ends[i], y), 3))),
    secondary: (h) => h.rrect(2, 3, 20, 17, 3),
  };
  add(withBadge(list, "check", { name: "whitelist", tags: ["allowlist", "allow list", "trusted", "白名单", "允许列表", "信任列表"] }));
  add(withBadge(list, "x", { name: "blacklist", tags: ["blocklist", "deny list", "banned", "黑名单", "拒绝列表", "封禁列表"] }));
}

// ---------- policy (document + shield) ----------
{
  const file = base("file");
  const lines = [P.line(8, 11.5, 14, 11.5), P.line(8, 15, 11, 15)];
  const doc = {
    ...file,
    stroke: [...file.stroke, ...lines],
    fill: (h) => h.sub(file.fill(h), lines.map((l) => h.band(l, 1.75))),
  };
  add(withBadge(doc, "shield", { name: "policy", tags: ["policy", "rules", "security policy", "策略", "规则", "安全策略"] }));
}

// ---------- mfa (phone + shield) ----------
{
  const phone = {
    name: "phone",
    categories: SYS,
    stroke: [P.rect(4.5, 2.5, 11, 19, 2.5), P.line(9, 18, 11, 18)],
    fill: (h) => h.sub(h.rrect(3.75, 1.75, 12.5, 20.5, 3), h.band(P.line(8.75, 18, 11.25, 18), 1.75)),
    secondary: (h) => h.rrect(4.5, 2.5, 11, 19, 2.5),
  };
  add(withBadge(phone, "shield", { name: "mfa", tags: ["multi-factor", "two-factor", "2fa", "otp", "多因素认证", "双重验证", "动态码"] }));
}

// ---------- fingerprint ----------
{
  const ridges = [
    P.d("M3.5 15.5V12.5a8.5 8.5 0 0 1 17 0V14"),
    P.d("M6.75 19.5v-7a5.25 5.25 0 0 1 10.5 0v5"),
    P.d("M10 21.5v-9a2 2 0 0 1 4 0V19"),
  ];
  add({
    name: "fingerprint",
    tags: ["fingerprint", "biometric", "touch id", "指纹", "生物识别", "指纹识别"],
    stroke: ridges,
    fill: (h) => h.union(ridges.map((r) => h.band(r, 2.5))),
    secondary: (h) => h.areaD("M3.5 15V12.5a8.5 8.5 0 0 1 17 0V14c0 3.5-3 7-6 7h-5c-3.5 0-6-3-6-6Z"),
  });
}

// ---------- face-id ----------
{
  const corners = [
    "M3 8V5.5A2.5 2.5 0 0 1 5.5 3H8",
    "M16 3h2.5A2.5 2.5 0 0 1 21 5.5V8",
    "M21 16v2.5a2.5 2.5 0 0 1-2.5 2.5H16",
    "M8 21H5.5A2.5 2.5 0 0 1 3 18.5V16",
  ].map((d) => P.d(d));
  const face = [P.line(9, 9, 9, 10.5), P.line(15, 9, 15, 10.5), P.d("M12 9v3.5h-1"), P.d("M9 15.5c1.8 1.4 4.2 1.4 6 0")];
  add({
    name: "face-id",
    tags: ["face id", "face recognition", "biometric", "人脸识别", "刷脸", "面容"],
    stroke: [...corners, ...face],
    fill: (h) => h.union(corners.map((p) => h.band(p, 2.75)), face.map((p) => h.band(p, 2.25))),
    secondary: (h) => h.rrect(3, 3, 18, 18, 2.5),
  });
}

// ---------- unverified ----------
const validation = find(status.defs, "validation");
const sealOnly = {
  ...validation,
  stroke: [validation.stroke[0]],
  fill: (h) => h.scaled(validation.secondary(h), 1.08),
};
add(
  withSlash(sealOnly, {
    name: "unverified",
    tags: ["unverified", "not verified", "uncertified", "未认证", "未验证", "未核实"],
  }),
);

module.exports = {
  defs,
  aliases: {
    building: ["office", "branch"],
    "building-2": ["company", "enterprise", "organization", "subsidiary"],
    "users-three": ["team", "department"],
    mfa: ["two-factor"],
    users: ["group"],
    hierarchy: ["organization-chart", "hierarchy-vertical"],
    link: ["relation"],
    role: ["position", "job-title", "rbac"],
    permission: ["authorization", "authority", "access", "scope"],
    shield: ["security"],
    "shield-check": ["security-check", "allow"],
    "shield-x": ["deny"],
    "shield-user": ["authentication"],
    key: ["key-round", "access-key", "api-key", "token", "sso"],
    "id-card": ["credential"],
    unlock: ["lock-open", "public"],
    lock: ["private"],
    "password-field": ["password"],
    eye: ["password-visible"],
    "eye-off": ["password-hidden"],
    policy: ["rules", "abac"],
    validation: ["verified"],
    "file-certificate": ["certificate"],
  },
};
