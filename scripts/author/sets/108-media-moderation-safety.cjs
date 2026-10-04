// Set 108: Media — Moderation & Safety, Metadata, Storage & Archive, Network & Connectivity,
// Notifications & Status, Media Objects (docs/media-icon-library.md §40–45).
const { P, h: H, rpolyD, clipPrims, rotateDef, withBadge, withSlash, BADGES } = require("../lib.cjs");
const core = require("../icons.cjs");

const MEDIA = ["media"];
const coreDefs = Array.isArray(core) ? core : core.defs;
const find = (list, name) => {
  const d = list.find((x) => x.name === name);
  if (!d) throw new Error(`missing base ${name}`);
  return d;
};
const base = (name) => find(coreDefs, name);
const setDef = (file, name) => find(require(file).defs, name);

const defs = [];
// Bases come from other sets: never inherit their aliases or categories.
const add = (def) => {
  const { aliases, ...rest } = def;
  defs.push({ ...rest, categories: MEDIA });
  return defs[defs.length - 1];
};
const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));
/** Rounded polygon grown by `g` (fill silhouettes). */
const grown = (h, pts, r, g = 0.75) => h.union(h.areaD(rpolyD(pts, r)), h.band(P.poly(pts, true), g * 2));

/** Like withBadge, but with a glyph drawn here (kept local so other sets' badges can't clash). */
function withGlyph(baseDef, glyph, overrides, glyphFill) {
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(baseDef.stroke, knock), ...glyph];
  knock.remove();
  return {
    ...baseDef,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(baseDef.fill(h), h.disc(18, 18, 6)), glyphFill ? glyphFill(h) : bands(h, glyph, 2.5)),
    secondary: (h) => h.sub(baseDef.secondary(h), h.disc(18, 18, 5.5)),
  };
}
const badge = (baseDef, name, overrides) => withGlyph(baseDef, BADGES[name].stroke, overrides);

// ---- badge glyphs around (18, 18) ----
const G = {
  flag: [P.line(15.25, 21.5, 15.25, 14.5), P.d("M15.25 14.75h5.5l-1.5 2.25 1.5 2.25h-5.5")],
  triangle: [P.d(rpolyD([[18, 14.25], [21.75, 21], [14.25, 21]], 0.75))],
  // A closed eye with lashes: reads as "hidden" where a slashed eye would blur at badge size.
  eyeOff: [P.d("M14.25 16.25a4.25 4.25 0 0 0 7.5 0"), P.line(15.5, 18.5, 14.75, 20), P.line(18, 19.25, 18, 21), P.line(20.5, 18.5, 21.25, 20)],
  ban: [P.circle(18, 18, 3.25), P.line(15.75, 15.75, 20.25, 20.25)],
  pause: [P.line(16.5, 15, 16.5, 21), P.line(19.5, 15, 19.5, 21)],
  bolt: [P.d(rpolyD([[19, 14], [15, 18.75], [18, 18.75], [17, 22], [21, 17.25], [18, 17.25]], 0.35))],
  broom: [P.line(21.5, 14.5, 18.5, 17.5), P.d(rpolyD([[17.25, 16.25], [19.75, 18.75], [17.25, 21.75], [14.25, 18.75]], 0.6))],
  snow: [0, 60, 120].map((a) => {
    const r = (a * Math.PI) / 180;
    return P.line(18 + 3.5 * Math.sin(r), 18 - 3.5 * Math.cos(r), 18 - 3.5 * Math.sin(r), 18 + 3.5 * Math.cos(r));
  }),
  tag: [P.d(rpolyD([[14.75, 14.75], [18.75, 14.75], [21.75, 17.75], [17.75, 21.75], [14.75, 18.75]], 0.6))],
  capArrow: [P.line(15, 14.75, 21, 14.75), P.line(18, 21.25, 18, 17.5), P.poly([[15.75, 19.5], [18, 17.25], [20.25, 19.5]])],
  // Broken heart: the crack runs from the cleft to the tip.
  heartSlash: [...BADGES.heart.stroke, P.poly([[18, 16.1], [17.1, 17.9], [18.9, 18.9], [18, 21.25]])],
  bubble: [P.d("M15.5 14.75h5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-2.75L15.5 21.5v-1.75a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z")],
  envelope: [P.rect(14.5, 15.25, 7, 5.5, 1), P.poly([[14.75, 15.75], [18, 18.25], [21.25, 15.75]])],
  copyright: [P.d("M20.5 15.6a3.25 3.25 0 1 0 0 4.8")],
  reply: [P.d("M15 16.5h3.75a2.25 2.25 0 0 1 0 4.5H17"), P.poly([[16.75, 14.75], [15, 16.5], [16.75, 18.25]])],
  info: [P.line(18, 17.5, 18, 21), P.dot(18, 14.75)],
  frames: [P.rect(14.5, 16.25, 5, 4.75, 1), P.d("M16.75 14.25h3.5a1 1 0 0 1 1 1v3.5")],
  ringSlash: [P.circle(18, 18, 3), P.line(15.25, 20.75, 20.75, 15.25)],
};
const tagFill = (h) => h.sub(grown(h, [[14.75, 14.75], [18.75, 14.75], [21.75, 17.75], [17.75, 21.75], [14.75, 18.75]], 0.6, 0.6), h.disc(16.6, 16.6, 0.8));
G.tag.push(P.dot(16.75, 16.75));

// =====================================================================
// Moderation & Safety 审核与内容安全
// =====================================================================
const content = setDef("./61-comm-content.cjs", "content");
const filter = base("filter");
const user = base("user");
const shieldD = "M12 2.75l7.5 2.75v6c0 4.6-3.1 8.15-7.5 9.75-4.4-1.6-7.5-5.15-7.5-9.75v-6Z";
const shieldFill = (h) => h.scaled(h.areaD(shieldD), 1.09, h.pt(12, 12));
{
  const almond = "M7.75 12s1.65-3.25 4.25-3.25 4.25 3.25 4.25 3.25-1.65 3.25-4.25 3.25-4.25-3.25-4.25-3.25Z";
  add({
    name: "moderation",
    tags: ["moderation", "content moderation", "oversight", "审核", "内容审核", "监管"],
    stroke: [P.d(shieldD), P.d(almond), P.dot(12, 12, 0.5)],
    fill: (h) => h.union(h.sub(shieldFill(h), h.scaled(h.areaD(almond), 1.15, h.pt(12, 12))), h.disc(12, 12, 1.5)),
    secondary: (h) => h.areaD(shieldD),
  });
  const heart = "M12 15.75s-3.75-2.2-3.75-4.9a2 2 0 0 1 3.75-1 2 2 0 0 1 3.75 1c0 2.7-3.75 4.9-3.75 4.9Z";
  add({
    name: "trust-safety",
    tags: ["trust and safety", "user safety", "protection", "信任与安全", "安全", "保护"],
    stroke: [P.d(shieldD), P.d(heart)],
    fill: (h) => h.union(h.sub(shieldFill(h), h.scaled(h.areaD(heart), 1.35, h.pt(12, 12))), h.areaD(heart)),
    secondary: (h) => h.areaD(shieldD),
  });
}
add(badge(content, "check", { name: "approve-content", tags: ["approve content", "content approved", "pass review", "通过内容", "审核通过"] }));
add(badge(content, "x", { name: "reject-content", tags: ["reject content", "content rejected", "fail review", "拒绝内容", "审核驳回"] }));
add(withGlyph(content, G.flag, { name: "report-content", tags: ["report content", "flag content", "report abuse", "举报内容", "标记内容"] }));
add(badge(content, "alert", { name: "warning-content", tags: ["content warning", "caution", "advisory", "内容警告", "内容提醒"] }));
add(withGlyph(content, G.eyeOff, { name: "sensitive-content", tags: ["sensitive content", "hidden content", "spoiler", "敏感内容", "隐藏内容"] }));
add(badge(content, "shield", { name: "safe-content", tags: ["safe content", "family safe", "brand safe", "安全内容", "合规内容"] }));
add(withGlyph(content, G.triangle, { name: "unsafe-content", tags: ["unsafe content", "harmful content", "risky", "不安全内容", "有害内容"] }));

add(withGlyph(filter, G.eyeOff, { name: "nsfw-filter", tags: ["nsfw filter", "adult content filter", "explicit", "成人内容过滤", "不宜内容过滤"] }));
add(withGlyph(filter, G.bolt, { name: "violence-filter", tags: ["violence filter", "graphic content", "gore", "暴力内容过滤", "血腥过滤"] }));
add(withGlyph(filter, G.heartSlash, { name: "hate-filter", tags: ["hate speech filter", "hateful content", "仇恨言论过滤", "仇恨内容"] }));
add(withGlyph(filter, G.bubble, { name: "harassment-filter", tags: ["harassment filter", "abuse filter", "bullying", "骚扰过滤", "辱骂过滤"] }));
add(withGlyph(filter, G.envelope, { name: "spam-filter", tags: ["spam filter", "junk", "anti spam", "垃圾信息过滤", "反垃圾"] }));
add(withGlyph(filter, G.copyright, { name: "copyright-filter", tags: ["copyright filter", "content id", "infringement", "版权过滤", "侵权检测"] }));

// ---------- age rating "18+" / age restricted "18" in a circle ----------
{
  const digits = (dx) => [P.poly([[5.5 + dx, 9.5], [7.5 + dx, 8], [7.5 + dx, 16]]), P.circle(12 + dx, 10, 2), P.circle(12 + dx, 14, 2)];
  const plus = [P.line(17.5, 10, 17.5, 14), P.line(15.5, 12, 19.5, 12)];
  const glyph = [...digits(0), ...plus];
  add({
    name: "age-rating",
    tags: ["age rating", "18+", "adult", "content rating", "年龄分级", "分级", "成人"],
    stroke: [P.rect(2.5, 4.5, 19, 15, 2.5), ...glyph],
    fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), bands(h, glyph, 1.75)),
    secondary: (h) => h.rrect(2.5, 4.5, 19, 15, 2.5),
  });
  const inner = digits(1.5);
  add({
    name: "age-restricted",
    tags: ["age restricted", "18 only", "adults only", "age gate", "年龄限制", "未成年禁止"],
    stroke: [P.circle(12, 12, 9), ...inner],
    fill: (h) => h.sub(h.disc(12, 12, 10), bands(h, inner, 1.75)),
    secondary: (h) => h.disc(12, 12, 9),
  });
}
{
  const adult = [P.circle(8.5, 6.75, 3), P.d("M2.75 20.5c.4-3.5 2.75-5.75 5.75-5.75s5.35 2.25 5.75 5.75")];
  const child = [P.circle(17.5, 11, 2.25), P.d("M14.25 20.5c.3-2.4 1.6-4.25 3.25-4.25s2.95 1.85 3.25 4.25")];
  add({
    name: "parental-guidance",
    tags: ["parental guidance", "pg", "family", "kids", "家长指导", "亲子", "家长陪同"],
    stroke: [...adult, ...child],
    fill: (h) =>
      h.union(
        h.disc(8.5, 6.75, 3.75),
        h.areaD("M2 20.5c.5-4.1 3.2-6.5 6.5-6.5s6 2.4 6.5 6.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Z"),
        h.disc(17.5, 11, 3),
        h.areaD("M13.5 20.5c.35-2.9 1.9-5 4-5s3.65 2.1 4 5a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1Z"),
      ),
    secondary: (h) => h.union(h.disc(8.5, 6.75, 3), h.disc(17.5, 11, 2.25)),
  });
}
{
  const dots = [];
  for (const y of [8, 12, 16]) for (const x of [8, 12, 16]) dots.push(P.dot(x, y, x === 12 && y === 12 ? 0.75 : 0.35));
  add({
    name: "blur-sensitive",
    tags: ["blur", "blur sensitive", "pixelate", "mosaic", "模糊处理", "打码", "敏感模糊"],
    stroke: [P.rect(3, 3, 18, 18, 3), ...dots],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 3.75), dots.map((d) => h.disc(d.x, d.y, d.r + 1))),
    secondary: (h) => h.rrect(3, 3, 18, 18, 3),
  });
}
{
  const cone = rpolyD([[2.5, 9], [6.5, 9], [11.5, 4.5], [11.5, 19.5], [6.5, 15], [2.5, 15]], 1.25);
  const star = [0, 60, 120].map((a) => {
    const r = (a * Math.PI) / 180;
    return P.line(17.5 + 3.5 * Math.sin(r), 12 - 3.5 * Math.cos(r), 17.5 - 3.5 * Math.sin(r), 12 + 3.5 * Math.cos(r));
  });
  add({
    name: "mute-sensitive",
    tags: ["bleep", "mute sensitive", "censor audio", "profanity", "消音", "敏感词消音", "哔声"],
    stroke: [P.d(cone), ...star],
    fill: (h) => h.union(h.scaled(h.areaD(cone), 1.1, h.pt(7, 12)), bands(h, star, 2.75)),
    secondary: (h) => h.areaD(cone),
  });
}
add(withGlyph(user, G.ban, { name: "block-user", tags: ["block user", "ban user", "blacklist user", "拉黑用户", "封禁用户"] }));
add(withGlyph(user, G.pause, { name: "suspend-user", tags: ["suspend user", "freeze account", "pause account", "暂停用户", "冻结账号"] }));
add(withGlyph(base("file"), G.reply, { name: "appeal", tags: ["appeal", "dispute", "reconsider", "申诉", "复议"] }));
{
  const rows = [P.line(3.5, 5.5, 20.5, 5.5), P.line(3.5, 11, 20.5, 11), P.line(3.5, 16.5, 10.5, 16.5)];
  const queue = {
    stroke: rows,
    fill: (h) => bands(h, rows, 3),
    secondary: (h) => h.rrect(3.5, 5.5, 17, 5.5, 1),
  };
  add(badge(queue, "search", { name: "review-queue", tags: ["review queue", "to review", "pending review", "待审队列", "审核队列"] }));
  add(badge(queue, "shield", { name: "moderation-queue", tags: ["moderation queue", "flagged queue", "审核任务", "风控队列"] }));
  add(badge(queue, "clock", { name: "queued", tags: ["queued", "in queue", "waiting", "排队中", "已排队"] }));
}
add(badge(setDef("./60-org-permission.cjs", "policy"), "x", { name: "policy-violation", tags: ["policy violation", "breach", "rule broken", "违反政策", "违规"] }));
{
  const card = [[7.5, 4], [16.5, 4], [16.5, 20], [7.5, 20]].map(([x, y]) => {
    const a = (12 * Math.PI) / 180;
    const dx = x - 12;
    const dy = y - 12;
    return [12 + dx * Math.cos(a) - dy * Math.sin(a), 12 + dx * Math.sin(a) + dy * Math.cos(a)];
  });
  const cardD = rpolyD(card, 2);
  const mark = [P.line(12.6, 8.2, 11.85, 12.6), P.dot(11.35, 15.75, 0.4)];
  add({
    name: "strike",
    tags: ["strike", "penalty card", "warning card", "violation", "警告", "处罚", "违规记录"],
    stroke: [P.d(cardD), ...mark],
    fill: (h) => h.sub(h.scaled(h.areaD(cardD), 1.1, h.pt(12, 12)), bands(h, mark, 1.75), h.disc(11.35, 15.75, 1.25)),
    secondary: (h) => h.areaD(cardD),
  });
}
add(withGlyph(base("domain"), G.ban, { name: "geo-restricted", tags: ["geo restricted", "geo block", "region locked", "地区限制", "区域屏蔽"] }));

// =====================================================================
// Metadata 元数据
// =====================================================================
const tags = setDef("./61-comm-content.cjs", "tags");
add(badge(tags, "edit", { name: "metadata-edit", tags: ["edit metadata", "edit tags", "编辑元数据", "修改标签"] }));
add(badge(tags, "search", { name: "metadata-search", tags: ["search metadata", "metadata query", "搜索元数据", "元数据检索"] }));
add(badge(tags, "check", { name: "validate-metadata", tags: ["validate metadata", "metadata check", "校验元数据", "元数据验证"] }));
add(badge(tags, "clock", { name: "timecode-metadata", tags: ["timecode metadata", "time tag", "时间码元数据", "时间标记"] }));
{
  const box = P.rect(2.5, 6, 19, 12, 2.5);
  const t = [P.line(6.5, 9.5, 12.5, 9.5), P.line(9.5, 9.5, 9.5, 14.5)];
  const cursor = P.line(16, 9, 16, 15);
  const field = {
    stroke: [box, ...t, cursor],
    fill: (h) => h.sub(h.rrect(1.75, 5.25, 20.5, 13.5, 3.25), bands(h, [...t, cursor], 1.75)),
    secondary: (h) => h.rrect(2.5, 6, 19, 12, 2.5),
  };
  add({ ...field, name: "title-field", tags: ["title field", "title", "headline input", "标题字段", "标题"] });
  const plain = {
    stroke: [box, P.line(6.5, 9.5, 6.5, 14.5)],
    fill: (h) => h.sub(h.rrect(1.75, 5.25, 20.5, 13.5, 3.25), h.band(P.line(6.5, 9.5, 6.5, 14.5), 1.75)),
    secondary: field.secondary,
  };
  add(badge(plain, "plus", { name: "custom-field", tags: ["custom field", "add field", "user defined", "自定义字段", "新增字段"] }));
}
{
  const frame = P.rect(2.5, 4.5, 19, 15, 2.5);
  const arrow = [P.line(8, 15.5, 16, 8.5), P.poly([[12.25, 8.5], [16, 8.5], [16, 12.25]]), P.poly([[8, 11.75], [8, 15.5], [11.75, 15.5]])];
  add({
    name: "resolution-field",
    tags: ["resolution", "dimensions", "pixel size", "分辨率", "尺寸字段"],
    stroke: [frame, ...arrow],
    fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), bands(h, arrow, 1.75)),
    secondary: (h) => h.rrect(2.5, 4.5, 19, 15, 2.5),
  });
  const holes = [6.5, 10.5, 14.5, 18].flatMap((x) => [P.dot(x - 0.75, 7.5, 0.3), P.dot(x - 0.75, 16.5, 0.3)]);
  const code = [P.poly([[10.25, 10], [8.25, 12], [10.25, 14]]), P.poly([[13.75, 10], [15.75, 12], [13.75, 14]])];
  add({
    name: "codec-field",
    tags: ["codec", "encoding", "format", "编解码器", "编码格式"],
    stroke: [frame, ...holes, ...code],
    fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), holes.map((d) => h.disc(d.x, d.y, 1.1)), bands(h, code, 1.75)),
    secondary: (h) => h.rrect(2.5, 4.5, 19, 15, 2.5),
  });
}
{
  const frame = P.rect(8.5, 5, 13, 14, 2.5);
  const streaks = [P.line(2.5, 8.5, 5, 8.5), P.line(2.5, 12, 5.5, 12), P.line(2.5, 15.5, 5, 15.5)];
  const tri = [[13.25, 9.25], [17, 12], [13.25, 14.75]];
  add({
    name: "frame-rate-field",
    tags: ["frame rate", "fps", "frames per second", "帧率", "帧速率"],
    stroke: [frame, P.d(rpolyD(tri, 0.75)), ...streaks],
    fill: (h) => h.union(h.sub(h.rrect(7.75, 4.25, 14.5, 15.5, 3.25), grown(h, tri, 0.75, 0.9)), bands(h, streaks, 2.75)),
    secondary: (h) => h.rrect(8.5, 5, 13, 14, 2.5),
  });
}
{
  const wave = P.poly([[2.5, 16.5], [6, 16.5], [6, 7.5], [10, 7.5], [10, 16.5], [14, 16.5], [14, 7.5], [18, 7.5], [18, 16.5], [21.5, 16.5]]);
  add({
    name: "bitrate-field",
    tags: ["bitrate", "data rate", "kbps", "码率", "比特率"],
    stroke: [wave],
    fill: (h) => h.union(h.band(wave, 3), h.rrect(6, 7.5, 4, 9, 0.5), h.rrect(14, 7.5, 4, 9, 0.5)),
    secondary: (h) => h.union(h.rrect(6, 7.5, 4, 9, 0.5), h.rrect(14, 7.5, 4, 9, 0.5)),
  });
}
{
  const wave = P.d("M2.5 12c1.6-4.75 4.75-4.75 6.33 0s4.75 4.75 6.33 0 4.75-4.75 6.33 0");
  const samples = [[5.7, 8.45], [12, 15.55], [18.3, 8.45]];
  add({
    name: "sample-rate-field",
    tags: ["sample rate", "sampling", "khz", "采样率", "采样"],
    stroke: [wave, ...samples.map(([x, y]) => P.dot(x, y, 0.9))],
    fill: (h) => h.union(h.band(wave, 2.75), samples.map(([x, y]) => h.disc(x, y, 2.5))),
    secondary: (h) => h.union(samples.map(([x, y]) => h.disc(x, y, 2))),
  });
}
{
  const tracks = [P.rect(2.5, 3.5, 19, 7.5, 2), P.rect(2.5, 13, 19, 7.5, 2)];
  const levels = [[7, 1.5], [10, 2.5], [13, 1], [16.5, 2]];
  const bars = [7.25, 16.75].flatMap((cy, i) => levels.map(([x, l]) => P.line(x, cy - (i ? l * 0.7 : l) / 1.2, x, cy + (i ? l * 0.7 : l) / 1.2)));
  add({
    name: "channels-field",
    tags: ["audio channels", "stereo", "tracks", "声道", "音频通道"],
    stroke: [...tracks, ...bars],
    fill: (h) => h.sub(h.union(h.rrect(1.75, 2.75, 20.5, 9, 2.75), h.rrect(1.75, 12.25, 20.5, 9, 2.75)), bands(h, bars, 1.75)),
    secondary: (h) => h.union(h.rrect(2.5, 3.5, 19, 7.5, 2), h.rrect(2.5, 13, 19, 7.5, 2)),
  });
}
{
  const c = P.d("M15.1 9.4a3.75 3.75 0 1 0 0 5.2");
  add({
    name: "rights-field",
    tags: ["copyright", "rights", "ownership", "版权", "权利信息"],
    stroke: [P.circle(12, 12, 9), c],
    fill: (h) => h.sub(h.disc(12, 12, 10), h.band(c, 1.75)),
    secondary: (h) => h.disc(12, 12, 9),
  });
}
{
  const bodyD = rpolyD([[2.5, 7], [7, 7], [8.75, 4], [15.25, 4], [17, 7], [21.5, 7], [21.5, 19.5], [2.5, 19.5]], 2);
  const lens = P.circle(12, 12.75, 3.75);
  const camera = {
    stroke: [P.d(bodyD), lens],
    fill: (h) => h.sub(h.scaled(h.areaD(bodyD), 1.08, h.pt(12, 12)), h.band(lens, 1.75)),
    secondary: (h) => h.areaD(bodyD),
  };
  add(withGlyph(camera, G.info, { name: "exif", tags: ["exif", "camera metadata", "photo info", "拍摄参数", "相机元数据"] }));
}
{
  const peaks = [[6.5, 10.5], [9.5, 7.5], [12, 9.5], [13.5, 8.5], [17.5, 10.5]];
  const scene = P.poly(peaks);
  const caption = [P.line(3, 13.5, 21, 13.5), P.line(7, 17.25, 17, 17.25)];
  add({
    name: "iptc",
    tags: ["iptc", "photo caption", "press metadata", "图片说明", "新闻图片元数据"],
    stroke: [P.rect(3, 3, 18, 18, 2.5), scene, ...caption],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 3.25), h.band(scene, 1.75), bands(h, caption, 1.75)),
    secondary: (h) => h.rrect(3, 3, 18, 10.5, 2.5),
  });
}
add(withGlyph(setDef("./90-media-device.cjs", "music"), G.tag, { name: "id3", tags: ["id3", "music tags", "song info", "音乐标签", "歌曲信息"] }, tagFill));
{
  // Clapperboard: body plus a slanted clapper arm.
  const arm = [[3, 7.5], [19.5, 3.5], [20.25, 6.5], [3.75, 10.5]];
  const stripes = [P.line(8.25, 6.25, 9.25, 9.25), P.line(13.5, 5, 14.5, 8)];
  const clapper = {
    stroke: [P.rect(3, 10.5, 18, 10, 2), P.d(rpolyD(arm, 1)), ...stripes],
    fill: (h) => h.union(h.rrect(2.25, 9.75, 19.5, 11.5, 2.75), h.sub(grown(h, arm, 1, 0.75), bands(h, stripes, 1.5))),
    secondary: (h) => h.rrect(3, 10.5, 18, 10, 2),
  };
  add(withGlyph(clapper, G.tag, { name: "scene-metadata", tags: ["scene metadata", "scene info", "slate", "场景元数据", "场记"] }, tagFill));
}
{
  const corners = [
    P.poly([[3, 8], [3, 3], [8, 3]]),
    P.poly([[16, 3], [21, 3], [21, 8]]),
    P.poly([[3, 16], [3, 21], [8, 21]]),
    P.poly([[21, 16], [21, 21], [16, 21]]),
  ];
  const finder = {
    stroke: [...corners, P.circle(12, 12, 3)],
    fill: (h) => h.union(bands(h, corners, 3), h.disc(12, 12, 4)),
    secondary: (h) => h.disc(12, 12, 3),
  };
  add(withGlyph(finder, G.tag, { name: "shot-metadata", tags: ["shot metadata", "shot info", "take", "镜头元数据", "镜头信息"] }, tagFill));
}

// =====================================================================
// Storage & Archive 存储与归档
// =====================================================================
const storage = base("storage");
const hardDrive = base("hard-drive");
{
  const bays = [P.line(4, 7.25, 20, 7.25), P.line(4, 12, 20, 12)];
  const leds = [P.dot(16.5, 4.9), P.dot(16.5, 9.6), P.dot(16.5, 14.3)];
  const link = [P.line(12, 16.5, 12, 20.5), P.line(3.5, 20.5, 20.5, 20.5)];
  add({
    name: "nas",
    tags: ["nas", "network storage", "file server", "网络存储", "NAS"],
    stroke: [P.rect(4, 2.5, 16, 14, 2), ...bays, ...leds, ...link],
    fill: (h) => h.union(h.sub(h.rrect(3.25, 1.75, 17.5, 15.5, 2.75), bands(h, bays, 1.5), leds.map((d) => h.disc(d.x, d.y, 1))), bands(h, link, 2.75)),
    secondary: (h) => h.rrect(4, 2.5, 16, 14, 2),
  });
}
{
  const drives = [2.5, 9.5, 16.5].map((x) => P.rect(x, 14.5, 5, 6.5, 1.5));
  const links = [P.line(12, 8, 12, 14.5), P.poly([[5, 14.5], [5, 11.25], [19, 11.25], [19, 14.5]])];
  add({
    name: "san",
    tags: ["san", "storage area network", "storage cluster", "存储区域网络", "存储集群"],
    stroke: [P.rect(7, 2.5, 10, 5.5, 1.5), ...drives, ...links],
    fill: (h) => h.union(h.rrect(6.25, 1.75, 11.5, 7, 2.25), [2.5, 9.5, 16.5].map((x) => h.rrect(x - 0.75, 13.75, 6.5, 8, 2.25)), bands(h, links, 2.5)),
    secondary: (h) => h.union([2.5, 9.5, 16.5].map((x) => h.rrect(x, 14.5, 5, 6.5, 1.5))),
  });
}
{
  const lid = "M4 6.5a8 2.5 0 1 0 16 0a8 2.5 0 1 0-16 0";
  const body = "M4 6.5l1.75 12.25a6.25 2.25 0 0 0 12.5 0L20 6.5";
  add({
    name: "object-storage",
    tags: ["object storage", "bucket", "s3", "blob storage", "对象存储", "存储桶"],
    stroke: [P.d(lid), P.d(body)],
    fill: (h) => h.sub(h.scaled(h.union(h.areaD(`${body}Z`), h.areaD(lid)), 1.08, h.pt(12, 12)), h.bandD("M3.25 6.5a8.75 3.25 0 0 0 17.5 0", 1.5)),
    secondary: (h) => h.areaD(`${body}Z`),
  });
}
add(withGlyph(storage, G.snow, { name: "cold-storage", tags: ["cold storage", "deep archive", "glacier", "冷存储", "深度归档"] }));
add(badge(hardDrive, "check", { name: "backup-complete", tags: ["backup complete", "backed up", "backup success", "备份完成", "备份成功"] }));
add(badge(hardDrive, "x", { name: "backup-failed", tags: ["backup failed", "backup error", "备份失败", "备份出错"] }));
{
  const dial = P.circle(12, 11.25, 3.5);
  const feet = [P.line(6.5, 19, 6.5, 21), P.line(17.5, 19, 17.5, 21)];
  const handle = P.line(18, 9.25, 18, 13.25);
  add({
    name: "media-vault",
    tags: ["vault", "safe", "secure storage", "media vault", "保险库", "媒体保险库"],
    stroke: [P.rect(3, 3, 18, 16, 2.5), dial, P.dot(12, 11.25), handle, ...feet],
    fill: (h) => h.union(h.sub(h.rrect(2.25, 2.25, 19.5, 17.5, 3.25), h.band(dial, 1.75), h.band(handle, 1.75)), h.disc(12, 11.25, 1.25), bands(h, feet, 2.75)),
    secondary: (h) => h.rrect(3, 3, 18, 16, 2.5),
  });
}
{
  const reel = P.circle(9, 12, 3.75);
  const label = [P.line(15.5, 9.5, 18.5, 9.5), P.line(15.5, 13, 18.5, 13)];
  add({
    name: "tape",
    tags: ["tape", "lto", "tape cartridge", "backup tape", "磁带", "数据磁带"],
    stroke: [P.rect(2.5, 5, 19, 14, 2), reel, P.dot(9, 12), ...label],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 4.25, 20.5, 15.5, 2.75), h.band(reel, 1.75), bands(h, label, 1.75)), h.disc(9, 12, 1.25)),
    secondary: (h) => h.disc(9, 12, 3.75),
  });
}
{
  const card = rpolyD([[4.5, 2.5], [14.5, 2.5], [19.5, 7.5], [19.5, 21.5], [4.5, 21.5]], 1.75);
  const contacts = [8.5, 11.5, 14.5].map((x) => P.line(x, 5.75, x, 8.75));
  add({
    name: "cf-card",
    tags: ["memory card", "sd card", "cf card", "compact flash", "存储卡", "内存卡"],
    stroke: [P.d(card), ...contacts],
    fill: (h) => h.sub(h.scaled(h.areaD(card), 1.08, h.pt(12, 12)), bands(h, contacts, 1.75)),
    secondary: (h) => h.areaD(card),
  });
}
{
  const plug = [P.dot(10.5, 5.5, 0.3), P.dot(13.5, 5.5, 0.3)];
  add({
    name: "usb-drive",
    tags: ["usb drive", "flash drive", "thumb drive", "u disk", "U盘", "闪存盘"],
    stroke: [P.rect(8, 2.5, 8, 6.5, 1), P.rect(6, 9, 12, 12.5, 2.5), ...plug],
    fill: (h) => h.union(h.sub(h.rrect(7.25, 1.75, 9.5, 8, 1.75), plug.map((d) => h.disc(d.x, d.y, 1))), h.rrect(5.25, 9, 13.5, 13.25, 3.25)),
    secondary: (h) => h.rrect(6, 9, 12, 12.5, 2.5),
  });
}
{
  const platter = P.circle(12, 9.5, 3.25);
  add({
    name: "external-drive",
    tags: ["external drive", "portable drive", "external disk", "移动硬盘", "外接硬盘"],
    stroke: [P.rect(5, 2.5, 14, 19, 3), platter, P.line(9.5, 17.5, 14.5, 17.5)],
    fill: (h) => h.sub(h.rrect(4.25, 1.75, 15.5, 20.5, 3.75), h.band(platter, 1.75), h.band(P.line(9.5, 17.5, 14.5, 17.5), 1.75)),
    secondary: (h) => h.rrect(5, 2.5, 14, 19, 3),
  });
}
add(withGlyph(storage, G.capArrow, { name: "storage-full", tags: ["storage full", "disk full", "out of space", "存储已满", "空间不足"] }));
add(withGlyph(storage, G.broom, { name: "storage-cleanup", tags: ["storage cleanup", "free up space", "clean disk", "存储清理", "清理空间"] }));
{
  const bolt = [[13.25, 6], [8, 12.75], [11.75, 12.75], [10.75, 18], [16, 11.25], [12.25, 11.25]];
  const cache = add({
    name: "cache",
    tags: ["cache", "fast storage", "buffer", "缓存", "高速缓存"],
    stroke: [P.rect(3, 3, 18, 18, 4), P.d(rpolyD(bolt, 0.5))],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 4.75), grown(h, bolt, 0.5, 0.85)),
    secondary: (h) => h.rrect(3, 3, 18, 18, 4),
  });
  add(badge(cache, "x", { name: "cache-clear", tags: ["clear cache", "delete cache", "purge cache", "清除缓存", "删除缓存"] }));
}
add(withGlyph(storage, G.frames, { name: "proxy-storage", tags: ["proxy storage", "proxy media", "low res copies", "代理文件存储", "代理素材"] }));
{
  const video = setDef("./90-media-device.cjs", "video");
  add(withGlyph(video, G.bolt, { name: "optimized-media", tags: ["optimized media", "optimized", "fast edit", "优化素材", "优化媒体"] }));
  add(withGlyph(video, G.ringSlash, { name: "offline-media", tags: ["offline media", "missing media", "media offline", "离线素材", "素材丢失"] }));
  add(badge(video, "dot", { name: "online-media", tags: ["online media", "media linked", "available", "在线素材", "素材可用"] }));
  add(badge(video, "arrow-right", { name: "relocate-media", tags: ["relocate media", "relink", "move media", "重新定位素材", "重新链接"] }));
  add(badge(video, "check", { name: "verify-media", tags: ["verify media", "media check", "integrity", "校验素材", "素材验证"] }));
}
{
  const frames = [P.rect(2.5, 3.5, 7, 5.5, 1.5), P.rect(2.5, 15, 7, 5.5, 1.5), P.rect(14, 8.25, 7.5, 7.5, 1.75)];
  const links = [P.poly([[9.5, 6.25], [11.75, 6.25], [11.75, 12], [14, 12]]), P.poly([[9.5, 17.75], [11.75, 17.75], [11.75, 12]])];
  add({
    name: "consolidate-media",
    tags: ["consolidate media", "collect files", "gather media", "整理素材", "素材归集"],
    stroke: [...frames, ...links],
    fill: (h) =>
      h.union(h.rrect(1.75, 2.75, 8.5, 7, 2.25), h.rrect(1.75, 14.25, 8.5, 7, 2.25), h.rrect(13.25, 7.5, 9, 9, 2.5), bands(h, links, 2.5)),
    secondary: (h) => h.rrect(14, 8.25, 7.5, 7.5, 1.75),
  });
}
{
  const hash = [P.line(9, 3.5, 9, 20.5), P.line(15, 3.5, 15, 20.5), P.line(3.5, 9, 20.5, 9), P.line(3.5, 15, 20.5, 15)];
  const hashDef = { stroke: hash, fill: (h) => bands(h, hash, 3), secondary: (h) => h.rrect(9, 9, 6, 6, 0.5) };
  add(badge(hashDef, "check", { name: "checksum", tags: ["checksum", "hash", "md5", "integrity check", "校验和", "哈希校验"] }));
}

// =====================================================================
// Network & Connectivity 网络与连接
// =====================================================================
add(withSlash(base("network"), { name: "network-off", tags: ["network off", "no network", "disconnected", "网络断开", "无网络"] }));
add(withSlash(base("domain"), { name: "internet-off", tags: ["internet off", "no internet", "offline", "断网", "无互联网"] }));
{
  const shaft = P.line(12, 3.5, 12, 14);
  const head = P.poly([[6.5, 9], [12, 3.5], [17.5, 9]]);
  const trails = [P.line(12, 17.5, 12, 20.5), P.line(7.5, 14, 7.5, 18), P.line(16.5, 14, 16.5, 18)];
  const up = add({
    name: "upload-speed",
    tags: ["upload speed", "uplink", "upstream", "上传速度", "上行速率"],
    stroke: [shaft, head, ...trails],
    fill: (h) => h.union(h.band(shaft, 3), h.areaD(rpolyD([[5, 10], [12, 2.25], [19, 10]], 1)), bands(h, trails, 2.75)),
    secondary: (h) => h.areaD(rpolyD([[6.5, 9], [12, 3.5], [17.5, 9]], 0.5)),
  });
  add(rotateDef(up, 180, { name: "download-speed", tags: ["download speed", "downlink", "downstream", "下载速度", "下行速率"] }));
}
{
  const packets = [P.rect(2.5, 9.5, 5, 5, 1.25), P.rect(9.5, 9.5, 5, 5, 1.25)];
  const x = [P.line(17, 10, 21, 14), P.line(21, 10, 17, 14)];
  add({
    name: "packet-loss",
    tags: ["packet loss", "dropped packets", "lossy network", "丢包", "数据包丢失"],
    stroke: [...packets, ...x],
    fill: (h) => h.union(h.rrect(1.75, 8.75, 6.5, 6.5, 2), h.rrect(8.75, 8.75, 6.5, 6.5, 2), bands(h, x, 2.75)),
    secondary: (h) => h.union(h.rrect(2.5, 9.5, 5, 5, 1.25), h.rrect(9.5, 9.5, 5, 5, 1.25)),
  });
}
{
  const plug = rpolyD([[2.5, 8], [21.5, 8], [21.5, 12.5], [18.5, 16], [5.5, 16], [2.5, 12.5]], 1.5);
  const pins = P.line(7, 11.75, 17, 11.75);
  add({
    name: "hdmi",
    tags: ["hdmi", "video port", "display cable", "高清接口", "HDMI"],
    stroke: [P.d(plug), pins],
    fill: (h) => h.sub(h.scaled(h.areaD(plug), 1.09, h.pt(12, 12)), h.band(pins, 1.75)),
    secondary: (h) => h.areaD(plug),
  });
}
{
  const lugs = [P.line(2.5, 12, 5.5, 12), P.line(18.5, 12, 21.5, 12)];
  add({
    name: "sdi",
    tags: ["sdi", "bnc", "broadcast cable", "video connector", "SDI接口", "BNC"],
    stroke: [P.circle(12, 12, 6.5), P.circle(12, 12, 2), ...lugs],
    fill: (h) => h.union(h.sub(h.disc(12, 12, 7.5), h.band(P.circle(12, 12, 2), 1.75)), bands(h, lugs, 2.75)),
    secondary: (h) => h.disc(12, 12, 6.5),
  });
}
{
  const tri = [[10.5, 5.75], [14, 8], [10.5, 10.25]];
  const tree = [P.line(12, 13.5, 12, 20.5), P.poly([[5, 20.5], [5, 17.25], [19, 17.25], [19, 20.5]])];
  add({
    name: "ndi",
    tags: ["ndi", "video over ip", "network video", "网络视频", "NDI"],
    stroke: [P.rect(4, 2.5, 16, 11, 2), P.d(rpolyD(tri, 0.6)), ...tree],
    fill: (h) => h.union(h.sub(h.rrect(3.25, 1.75, 17.5, 12.5, 2.75), grown(h, tri, 0.6, 0.85)), bands(h, tree, 2.5)),
    secondary: (h) => h.rrect(4, 2.5, 16, 11, 2),
  });
}
{
  const bolt = [[13.25, 7.75], [8.5, 12.75], [11.75, 12.75], [10.75, 16.25], [15.5, 11.25], [12.25, 11.25]];
  add({
    name: "thunderbolt",
    tags: ["thunderbolt", "usb c", "high speed port", "雷电接口", "雷雳"],
    stroke: [P.rect(2.5, 6, 19, 12, 6), P.d(rpolyD(bolt, 0.4))],
    fill: (h) => h.sub(h.rrect(1.75, 5.25, 20.5, 13.5, 6.75), grown(h, bolt, 0.4, 0.85)),
    secondary: (h) => h.rrect(2.5, 6, 19, 12, 6),
  });
}
{
  const cable = P.d("M3 21c3.5-.75 5.75-2.75 7-6.25");
  const ferrule = P.line(10.25, 14, 12.25, 11.25);
  const rays = [P.line(14.5, 9.5, 16.5, 6.5), P.line(15.75, 12, 19.5, 11), P.line(13, 7.25, 13.5, 3.5)];
  add({
    name: "fiber",
    tags: ["fiber", "optical fiber", "fibre", "light cable", "光纤", "光缆"],
    stroke: [cable, ferrule, ...rays],
    fill: (h) => h.union(h.band(cable, 2.75), h.band(ferrule, 4), bands(h, rays, 2.75)),
    secondary: (h) => h.band(ferrule, 4),
  });
}
{
  const r = (x, y, w, hh) => P.d(rpolyD([[x, y], [x + w, y], [x + w, y + hh], [x, y + hh]], 1));
  const sat = {
    stroke: [
      r(10, 7.5, 4, 6),
      r(2.5, 8.5, 5.5, 4),
      r(16, 8.5, 5.5, 4),
      P.line(8, 10.5, 10, 10.5),
      P.line(14, 10.5, 16, 10.5),
      P.line(12, 13.5, 12, 15.5),
      P.d("M8.75 18a4.5 4.5 0 0 0 6.5 0"),
      P.d("M6.5 20.75a8 8 0 0 0 11 0"),
    ],
    fill: (h) =>
      h.union(
        h.rrect(9.25, 6.75, 5.5, 7.5, 1.5),
        h.rrect(1.75, 7.75, 7, 5.5, 1.5),
        h.rrect(15.25, 7.75, 7, 5.5, 1.5),
        bands(h, [P.line(8, 10.5, 16, 10.5), P.line(12, 13.5, 12, 15.5)], 2.5),
        h.bandD("M8.75 18a4.5 4.5 0 0 0 6.5 0", 2.75),
        h.bandD("M6.5 20.75a8 8 0 0 0 11 0", 2.75),
      ),
    secondary: (h) => h.union(h.rrect(2.5, 8.5, 5.5, 4, 1), h.rrect(16, 8.5, 5.5, 4, 1)),
  };
  add(rotateDef(sat, -35, { name: "satellite-link", tags: ["satellite link", "satellite", "uplink", "卫星链路", "卫星传输"] }));
}
{
  const nodes = [[12, 4], [20, 12], [12, 20], [4, 12]];
  const knock = H.union(nodes.map(([x, y]) => H.disc(x, y, 2.6)));
  const ring = clipPrims([P.circle(12, 12, 8)], knock);
  knock.remove();
  const nodePrims = nodes.map(([x, y]) => P.circle(x, y, 1.75));
  add({
    name: "edge-network",
    tags: ["edge network", "edge computing", "edge nodes", "边缘网络", "边缘节点"],
    stroke: [...ring, ...nodePrims, P.circle(12, 12, 2)],
    fill: (h) => h.union(h.band(P.circle(12, 12, 8), 2.5), nodes.map(([x, y]) => h.disc(x, y, 2.75)), h.disc(12, 12, 3)),
    secondary: (h) => h.disc(12, 12, 8),
  });
}
add(badge(setDef("./64-workflow-approval.cjs", "connection"), "settings", { name: "connection-settings", tags: ["connection settings", "network settings", "连接设置", "网络设置"] }));

// =====================================================================
// Media Objects 常用媒体对象
// =====================================================================
{
  const holes = [0, 90, 180, 270].map((a) => {
    const r = (a * Math.PI) / 180;
    return P.circle(10.5 + 4.5 * Math.cos(r), 10.5 + 4.5 * Math.sin(r), 1.5);
  });
  add({
    name: "film-reel",
    tags: ["film reel", "movie reel", "cinema", "胶片盘", "电影胶卷"],
    stroke: [P.circle(10.5, 10.5, 8.5), ...holes, P.dot(10.5, 10.5), P.line(10.5, 19, 21.5, 19)],
    fill: (h) => h.union(h.sub(h.disc(10.5, 10.5, 9.25), holes.map((c) => h.disc(c.cx, c.cy, 1.6))), h.band(P.line(10.5, 19, 21.5, 19), 2.75)),
    secondary: (h) => h.disc(10.5, 10.5, 8.5),
  });
}
{
  const tub = [[4.5, 10], [19.5, 10], [17.5, 21], [6.5, 21]];
  const stripes = [P.line(9.5, 10, 10.25, 21), P.line(14.5, 10, 13.75, 21)];
  const puffs = P.d("M4.5 10a2.6 2.6 0 0 1 2.25-4.25 3 3 0 0 1 5.25-2 3 3 0 0 1 5.25 2A2.6 2.6 0 0 1 19.5 10");
  add({
    name: "popcorn",
    tags: ["popcorn", "movie snack", "cinema", "爆米花", "观影"],
    stroke: [P.d(rpolyD(tub, 1)), ...stripes, puffs],
    fill: (h) => h.union(h.sub(grown(h, tub, 1), bands(h, stripes, 1.5)), h.band(puffs, 2.75)),
    secondary: (h) => h.areaD(rpolyD(tub, 1)),
  });
}
{
  const head = [[3, 4.5], [11, 4.5], [14, 2.5], [14, 13], [11, 11], [3, 11]];
  const beams = [P.line(17, 5, 20.5, 4), P.line(17, 7.75, 21, 7.75), P.line(17, 10.5, 20.5, 11.5)];
  const stand = [P.line(8, 11, 8, 21), P.poly([[4, 21.5], [8, 17.5], [12, 21.5]])];
  add({
    name: "light",
    tags: ["studio light", "spotlight", "lighting", "lamp", "灯光", "补光灯", "影棚灯"],
    stroke: [P.d(rpolyD(head, 1)), ...beams, ...stand],
    fill: (h) => h.union(grown(h, head, 1), bands(h, beams, 2.75), bands(h, stand, 2.75)),
    secondary: (h) => h.areaD(rpolyD(head, 1)),
  });
}
{
  const grooves = [P.d("M12 5.75a6.25 6.25 0 0 1 6.25 6.25"), P.d("M12 18.25A6.25 6.25 0 0 1 5.75 12")];
  add({
    name: "vinyl",
    tags: ["vinyl", "record", "lp", "turntable", "黑胶", "唱片"],
    stroke: [P.circle(12, 12, 9), P.circle(12, 12, 2.75), P.dot(12, 12), ...grooves],
    fill: (h) => h.union(h.sub(h.disc(12, 12, 10), h.band(P.circle(12, 12, 2.75), 1.5), bands(h, grooves, 1.5)), h.disc(12, 12, 0.9)),
    secondary: (h) => h.sub(h.disc(12, 12, 9), h.disc(12, 12, 2.75)),
  });
}
{
  const reels = [P.circle(8, 10.5, 2), P.circle(16, 10.5, 2)];
  const window = P.line(10, 10.5, 14, 10.5);
  const bottom = P.poly([[6.5, 19], [8, 15.5], [16, 15.5], [17.5, 19]]);
  add({
    name: "cassette",
    tags: ["cassette", "tape", "mixtape", "audio tape", "磁带", "卡带"],
    stroke: [P.rect(2.5, 5, 19, 14, 2), ...reels, window, bottom],
    fill: (h) => h.sub(h.rrect(1.75, 4.25, 20.5, 15.5, 2.75), reels.map((c) => h.band(c, 1.5)), h.band(window, 1.5), h.band(bottom, 1.5)),
    secondary: (h) => h.rrect(2.5, 5, 19, 14, 2),
  });
}
{
  const glare = P.d("M6.75 12a5.25 5.25 0 0 1 5.25-5.25");
  add({
    name: "dvd",
    tags: ["dvd", "blu-ray", "disc", "optical disc", "光盘", "蓝光"],
    stroke: [P.circle(12, 12, 9), P.circle(12, 12, 2.5), glare],
    fill: (h) => h.sub(h.disc(12, 12, 10), h.disc(12, 12, 2.25), h.band(glare, 1.5)),
    secondary: (h) => h.sub(h.disc(12, 12, 9), h.disc(12, 12, 2.5)),
  });
}
{
  const keys = [P.dot(10, 12.5), P.dot(14, 12.5), P.dot(10, 16), P.dot(14, 16)];
  add({
    name: "remote-control",
    tags: ["remote control", "tv remote", "controller", "遥控器", "电视遥控"],
    stroke: [P.rect(7, 2.5, 10, 19, 3), P.circle(12, 7, 1.75), ...keys],
    fill: (h) => h.sub(h.rrect(6.25, 1.75, 11.5, 20.5, 3.75), h.band(P.circle(12, 7, 1.75), 1.5), keys.map((d) => h.disc(d.x, d.y, 1))),
    secondary: (h) => h.rrect(7, 2.5, 10, 19, 3),
  });
}
{
  const body = "M7 6.5h10a5 5 0 0 1 4.9 4l.85 4.75a3 3 0 0 1-5.15 2.6L15.5 16h-7l-2.1 1.85a3 3 0 0 1-5.15-2.6L2.1 10.5a5 5 0 0 1 4.9-4Z";
  const dpad = [P.line(7.5, 9.25, 7.5, 13.25), P.line(5.5, 11.25, 9.5, 11.25)];
  const buttons = [P.dot(15.5, 10), P.dot(17.5, 12.5)];
  add({
    name: "game-controller",
    tags: ["game controller", "gamepad", "joystick", "gaming", "游戏手柄", "手柄"],
    stroke: [P.d(body), ...dpad, ...buttons],
    fill: (h) => h.sub(h.scaled(h.areaD(body), 1.07, h.pt(12, 12)), bands(h, dpad, 1.75), buttons.map((d) => h.disc(d.x, d.y, 1))),
    secondary: (h) => h.areaD(body),
  });
}
{
  const goggles = "M4.5 7h15a2.5 2.5 0 0 1 2.5 2.5v6a2.5 2.5 0 0 1-2.5 2.5h-3.6l-2.4-2.5a2 2 0 0 0-3 0L8.1 18H4.5A2.5 2.5 0 0 1 2 15.5v-6A2.5 2.5 0 0 1 4.5 7Z";
  const strap = P.poly([[5.5, 7], [6.75, 4], [17.25, 4], [18.5, 7]]);
  add({
    name: "vr-headset",
    tags: ["vr headset", "virtual reality", "vr goggles", "VR头显", "虚拟现实"],
    stroke: [P.d(goggles), strap],
    fill: (h) => h.union(h.scaled(h.areaD(goggles), 1.07, h.pt(12, 12)), h.band(strap, 2.75)),
    secondary: (h) => h.areaD(goggles),
  });
}
{
  const lenses = [P.rect(2.5, 10, 8, 6.5, 2.5), P.rect(13.5, 10, 8, 6.5, 2.5)];
  const bridge = P.d("M10.5 12a1.5 1.5 0 0 1 3 0");
  const sparkle = [P.line(18.5, 2.5, 18.5, 6.5), P.line(16.5, 4.5, 20.5, 4.5)];
  add({
    name: "ar-glasses",
    tags: ["ar glasses", "smart glasses", "augmented reality", "AR眼镜", "增强现实"],
    stroke: [...lenses, bridge, ...sparkle],
    fill: (h) => h.union(h.rrect(1.75, 9.25, 9.5, 8, 3.25), h.rrect(12.75, 9.25, 9.5, 8, 3.25), h.band(bridge, 2.5), bands(h, sparkle, 2.75)),
    secondary: (h) => h.union(h.rrect(2.5, 10, 8, 6.5, 2.5), h.rrect(13.5, 10, 8, 6.5, 2.5)),
  });
}
{
  const stand = [P.line(12, 17, 12, 20.5), P.line(8, 20.5, 16, 20.5)];
  const arcs = [P.d("M9.25 11.25a3.9 3.9 0 0 1 5.5 0"), P.d("M7.25 9a6.75 6.75 0 0 1 9.5 0")];
  add({
    name: "smart-tv",
    tags: ["smart tv", "connected tv", "streaming tv", "智能电视", "网络电视"],
    stroke: [P.rect(2.5, 4, 19, 13, 2), ...arcs, P.dot(12, 13.5), ...stand],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 3.25, 20.5, 14.5, 2.75), arcs.map((d) => h.bandD(d.d, 1.5)), h.disc(12, 13.5, 1)), bands(h, stand, 2.75)),
    secondary: (h) => h.rrect(2.5, 4, 19, 13, 2),
  });
}
{
  const tri = [[6, 12], [9, 13.75], [6, 15.5]];
  const leds = [P.dot(14.5, 13.75), P.dot(17.5, 13.75)];
  const arcs = [P.d("M9.5 7a3.5 3.5 0 0 1 5 0"), P.d("M7.25 4.5a6.75 6.75 0 0 1 9.5 0")];
  add({
    name: "set-top-box",
    tags: ["set top box", "media box", "streaming box", "tv box", "机顶盒", "电视盒子"],
    stroke: [P.rect(2.5, 10, 19, 7.5, 2), P.d(rpolyD(tri, 0.5)), ...leds, ...arcs, P.line(5.5, 17.5, 5.5, 19.5), P.line(18.5, 17.5, 18.5, 19.5)],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(1.75, 9.25, 20.5, 9, 2.75), grown(h, tri, 0.5, 0.8), leds.map((d) => h.disc(d.x, d.y, 1))),
        arcs.map((d) => h.bandD(d.d, 2.75)),
        bands(h, [P.line(5.5, 17.5, 5.5, 19.5), P.line(18.5, 17.5, 18.5, 19.5)], 2.75),
      ),
    secondary: (h) => h.rrect(2.5, 10, 19, 7.5, 2),
  });
}

module.exports = {
  defs,
  // Synonyms resolve to an existing drawing instead of a near-identical copy.
  aliases: {
    // Drawn identically to `top-content`, so these names alias it.
    "top-content": ["original-media"],
    review: ["content-review"],
    "report-content": ["flag-content"],
    "block-user": ["ban-user"],
    "user-shield": ["moderator"],
    properties: ["details"],
    textarea: ["description-field"],
    tags: ["tags-field"],
    keyword: ["keywords"],
    category: ["category-field"],
    "user-edit": ["creator-field"],
    "calendar-add": ["date-created"],
    "event-edit": ["date-modified"],
    stopwatch: ["duration-field"],
    "map-pin": ["location-field"],
    gps: ["gps-field"],
    license: ["license-field"],
    rating: ["rating-field"],
    translate: ["language-field"],
    exif: ["camera-metadata"],
    "file-xml": ["xmp"],
    "hard-drive": ["disk"],
    archive: ["archive-box", "library-archive"],
    "version-history": ["restore-version"],
    tape: ["lto"],
    "database-warning": ["storage-warning"],
    "cache-clear": ["delete-cache"],
    domain: ["internet"],
    latency: ["latency-network"],
    proxy: ["proxy-network", "cdn-network"],
    upcoming: ["scheduled"],
    lock: ["locked"],
    unlock: ["unlocked"],
    offline: ["offline-status"],
    online: ["online-status"],
    dvd: ["blu-ray", "disc"],
    "set-top-box": ["media-box"],
  },
};
