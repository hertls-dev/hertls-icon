// Set 96: the doc's "组合变体策略" series that were still missing (order / customer / database /
// calendar / notification / device / role / permission). Almost all are base + standard badge;
// customer-* are aliases of user-* because customer is already an alias of user.
const { P, h: H, clipPrims, withBadge } = require("../lib.cjs");
const core = require("../icons.cjs");

const SYS = ["system"];
const coreDefs = Array.isArray(core) ? core : core.defs;
const sets = ["./30-user-notification.cjs", "./60-org-permission.cjs", "./70-commerce.cjs", "./74-supply-assets.cjs"].map((f) => require(f).defs);
const base = (name) => [coreDefs, ...sets].flatMap((d) => d).find((d) => d.name === name);

const defs = [];
const add = (def) => {
  const full = { categories: SYS, ...def };
  defs.push(full);
  return full;
};
const badge = (b, name, kind, tags) => add(withBadge(base(b), kind, { name, tags }));

/** Base + a custom glyph inside a knocked-out disc (for glyphs the standard badges lack). */
function withGlyph(def, { cx, cy, clip, stroke, fill }, overrides) {
  const knock = H.disc(cx, cy, clip);
  const clipped = clipPrims(def.stroke, knock);
  knock.remove();
  return {
    ...def,
    ...overrides,
    stroke: [...clipped, ...stroke],
    fill: (h) => h.union(h.sub(def.fill(h), h.disc(cx, cy, clip - 0.25)), fill(h)),
    secondary: (h) => h.sub(def.secondary(h), h.disc(cx, cy, clip - 0.75)),
  };
}

// ---------- order ----------
badge("order", "order-edit", "edit", ["edit order", "modify order", "编辑订单", "修改订单"]);
badge("order", "order-search", "search", ["search order", "find order", "lookup order", "查询订单", "搜索订单"]);
badge("order", "order-warning", "alert", ["order warning", "order exception", "abnormal order", "异常订单", "订单预警"]);
{
  // order + counter-clockwise history arrow (order + clock is already `preorder`).
  const arc = P.d("M15.5 16.5a3 3 0 1 1-.25 3");
  const head = P.poly([[15.25, 14.25], [15.5, 16.5], [17.75, 16.25]]);
  add(
    withGlyph(
      base("order"),
      { cx: 18, cy: 18, clip: 6.25, stroke: [arc, head], fill: (h) => h.union(h.band(arc, 2.5), h.band(head, 2.5)) },
      { name: "order-history", tags: ["order history", "past orders", "order records", "历史订单", "订单记录"] },
    ),
  );
}

// ---------- database (storage cylinder, like database-add…) ----------
badge("storage", "database-upload", "arrow-up", ["upload database", "import database", "restore", "上传数据库", "导入数据库"]);
badge("storage", "database-warning", "alert", ["database warning", "database error", "db alert", "数据库告警", "数据库异常"]);

// ---------- calendar ----------
badge("calendar", "calendar-search", "search", ["search calendar", "find event", "lookup schedule", "搜索日程", "查找日程"]);

// ---------- notification (bell) ----------
badge("bell", "notification-check", "check", ["notification read", "acknowledged", "notification done", "已读通知", "通知已处理"]);
badge("bell", "notification-warning", "alert", ["warning notification", "alert notice", "警告通知", "预警提醒"]);
badge("bell", "notification-error", "x", ["error notification", "failed notice", "错误通知", "失败提醒"]);
{
  const bell = base("bell");
  add(
    withGlyph(
      bell,
      { cx: 18.5, cy: 5.5, clip: 4.75, stroke: [P.circle(18.5, 5.5, 1.75), P.dot(18.5, 5.5, 0.75)], fill: (h) => h.disc(18.5, 5.5, 2.75) },
      { name: "notification-dot", tags: ["unread notification", "new notification", "red dot", "未读通知", "通知红点"] },
    ),
  );
  const ring = P.circle(17.5, 6.5, 4);
  const one = P.line(17.5, 5.25, 17.5, 7.75);
  add(
    withGlyph(
      bell,
      { cx: 17.5, cy: 6.5, clip: 6.75, stroke: [ring, one], fill: (h) => h.sub(h.disc(17.5, 6.5, 4.75), h.band(one, 1.75)) },
      { name: "notification-count", tags: ["notification count", "unread count", "badge number", "通知数", "未读数量"] },
    ),
  );
}

// ---------- device (monitor + phone) ----------
badge("device", "device-add", "plus", ["add device", "register device", "pair", "添加设备", "绑定设备"]);
badge("device", "device-remove", "minus", ["remove device", "unbind device", "删除设备", "解绑设备"]);
badge("device", "device-check", "check", ["trusted device", "device verified", "device online", "可信设备", "设备已验证"]);
badge("device", "device-warning", "alert", ["device warning", "device fault", "设备告警", "设备异常"]);
badge("device", "device-settings", "settings", ["device settings", "configure device", "设备设置", "设备配置"]);

// ---------- role (id badge with person) ----------
badge("role", "role-edit", "edit", ["edit role", "modify role", "编辑角色", "修改角色"]);
badge("role", "role-remove", "minus", ["remove role", "delete role", "删除角色", "移除角色"]);
badge("role", "role-settings", "settings", ["role settings", "configure role", "role permissions", "角色设置", "角色配置"]);

// ---------- permission (shield with keyhole) ----------
badge("permission", "permission-add", "plus", ["grant permission", "add permission", "授予权限", "添加权限"]);
badge("permission", "permission-edit", "edit", ["edit permission", "modify access", "编辑权限", "修改权限"]);
badge("permission", "permission-remove", "minus", ["remove permission", "revoke access", "移除权限", "收回权限"]);
badge("permission", "permission-check", "check", ["permission granted", "access allowed", "有权限", "权限通过"]);
badge("permission", "permission-deny", "x", ["permission denied", "access denied", "no permission", "无权限", "拒绝访问"]);

module.exports = {
  defs,
  aliases: {
    refund: ["order-refund"],
    // storage + down arrow is already data-import.
    "data-import": ["database-download"],
    return: ["order-return"],
    "user-edit": ["customer-edit"],
    "user-remove": ["customer-remove"],
    "user-check": ["customer-check"],
    "user-search": ["customer-search"],
    "user-warning": ["customer-warning"],
    "event-edit": ["calendar-edit"],
    // A user holding a role is the role badge itself.
    role: ["role-user"],
  },
};
