// Set 104: Media — Cloud & Sync, Collaboration, Project & Production, Studio & Equipment,
// Display & Viewing (media-icon-library §19–23).
// Cloud and sync states are the core cloud / sync drawings plus a badge or slash; screens reuse
// the host monitor frame. Synonyms are aliases of one drawing, never redrawn copies.
const fs = require("node:fs");
const path = require("node:path");
const { P, h: H, rpolyD, withBadge, withSlash, rotateDef, BADGES } = require("../lib.cjs");

const MEDIA = ["media"];

// Base drawings from the core file and the two-digit sets (never the other media sets).
const baseDefs = [
  require("../icons.cjs"),
  ...fs
    .readdirSync(__dirname)
    .filter((f) => /^\d\d-.*\.cjs$/.test(f))
    .sort()
    .map((f) => require(path.join(__dirname, f))),
].flatMap((m) => (Array.isArray(m) ? m : m.defs));
const base = (name) => {
  const d = baseDefs.find((x) => x.name === name);
  if (!d) throw new Error(`missing base ${name}`);
  return d;
};

const defs = [];
const add = (def) => {
  // Variants of system drawings inherit their base's categories; these are media icons.
  defs.push({ ...def, categories: MEDIA });
  return defs[defs.length - 1];
};

/** Closed stroke shape grown by `g` on every side (fill silhouettes). */
const grow = (h, p, g = 0.75) => {
  switch (p.t) {
    case "rect":
      return h.rrect(p.x - g, p.y - g, p.w + 2 * g, p.h + 2 * g, p.r + g);
    case "circle":
      return h.disc(p.cx, p.cy, p.r + g);
    default:
      return h.union(h.area(p), h.band(p, 2 * g));
  }
};
const bandOf = (h, p, w) => (p.t === "dot" ? h.disc(p.x, p.y, p.r + w / 2 + 0.15) : h.band(p, w));

/**
 * `body`: closed outlines, solid in the fill weight. `inner`: details inside the body, knocked
 * out of the fill. `extra`: open details outside the body, drawn as heavy bands in the fill.
 */
const shape = ({ body = [], inner = [], extra = [], solid, knock, secondary, ...rest }) => ({
  ...rest,
  stroke: [...body, ...inner, ...extra],
  fill: (h) => {
    let s = body.length ? h.union(body.map((p) => grow(h, p))) : null;
    if (solid) s = s ? h.union(s, solid(h)) : solid(h);
    if (s && inner.length) s = h.sub(s, inner.map((p) => bandOf(h, p, 1.75)));
    if (s && knock) s = h.sub(s, knock(h));
    const ex = extra.map((p) => bandOf(h, p, 2.75));
    return h.union([s, ...ex].filter(Boolean));
  },
  secondary: secondary ?? ((h) => h.union(body.map((p) => h.area(p)))),
});
const make = (spec) => add(shape(spec));

/** A rounded rect rotated `deg` around (cx, cy), as path data. */
const rrD = (x, y, w, hh, r, deg, cx, cy) => {
  const item = H.rrect(x, y, w, hh, r);
  item.rotate(deg, H.pt(cx, cy));
  const d = item.getPathData(null, 2);
  item.remove();
  return d;
};
/** Arc of radius r around (cx, cy) from angle a0 to a1 (degrees, clockwise from +x). */
const arc = (cx, cy, r, a0, a1) => {
  const p = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  const sweep = a1 > a0 ? 1 : 0;
  return P.d(`M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${large} ${sweep} ${x1.toFixed(2)} ${y1.toFixed(2)}`);
};
const tri = (pts, r = 1) => P.d(rpolyD(pts, r));
/** Chevron arrowhead at angle `a` on that arc, pointing along it (dir 1 = clockwise). */
const arrowHead = (cx, cy, r, a, dir, s = 2.25) => {
  const t = (a * Math.PI) / 180;
  const tip = [cx + r * Math.cos(t), cy + r * Math.sin(t)];
  const tan = [-Math.sin(t) * dir, Math.cos(t) * dir];
  const nor = [Math.cos(t), Math.sin(t)];
  return P.poly([
    [tip[0] - s * tan[0] + s * nor[0], tip[1] - s * tan[1] + s * nor[1]],
    tip,
    [tip[0] - s * tan[0] - s * nor[0], tip[1] - s * tan[1] - s * nor[1]],
  ]);
};

// Extra badge glyphs for this set (namespaced so other sets can't clash).
Object.assign(BADGES, {
  "m104-link": {
    stroke: [P.d(rrD(13.4, 18.25, 6, 2.75, 1.375, -45, 16.4, 19.6)), P.d(rrD(16.6, 15.05, 6, 2.75, 1.375, -45, 19.6, 16.4))],
  },
  "m104-reopen": {
    stroke: [arc(18, 18, 3, -60, 230), P.poly([[19.6, 13.9], [19.5, 15.4], [21, 15.7]])],
  },
  "m104-pin": { stroke: [P.d("M18 21.75s-3-2.6-3-4.75a3 3 0 0 1 6 0c0 2.15-3 4.75-3 4.75Z"), P.dot(18, 17)] },
  "m104-open": { stroke: [P.line(15.25, 20.75, 20.5, 15.5), P.poly([[16.25, 15.5], [20.5, 15.5], [20.5, 19.75]])] },
  "m104-archive": { stroke: [P.rect(14.5, 14.75, 7, 2.25, 0.75), P.poly([[15.25, 17], [15.25, 21.25], [20.75, 21.25], [20.75, 17]]), P.line(17, 19, 19, 19)] },
  "m104-camera": { stroke: [P.rect(14.25, 15.75, 5, 4.5, 1), P.poly([[19.25, 17.25], [21.5, 16], [21.5, 20], [19.25, 18.75]], true)] },
});

// =====================================================================
// 19. Cloud & Sync
// =====================================================================
const cloud = base("cloud");
const cloudOutline = cloud.stroke[0];
const inCloud = (name, tags, inner) =>
  add({
    name,
    tags,
    stroke: [cloudOutline, ...inner],
    fill: (h) => h.sub(cloud.fill(h), inner.map((p) => bandOf(h, p, 2))),
    secondary: cloud.secondary,
  });
inCloud("cloud-media", ["cloud media", "cloud video", "streaming library", "云端媒体", "云视频"], [
  tri([[10.5, 11.25], [14.75, 14], [10.5, 16.75]], 0.75),
]);
inCloud("cloud-check", ["cloud check", "synced", "saved to cloud", "已同步", "已上传云端"], [
  P.poly([[9, 14.25], [11.25, 16.5], [15.25, 12]]),
]);
inCloud("cloud-error", ["cloud error", "sync failed", "upload failed", "云端错误", "同步失败"], [
  P.line(12, 10.25, 12, 13.75),
  P.dot(12, 16.75),
]);
inCloud("cloud-library", ["cloud library", "cloud collection", "online library", "云端媒体库", "云资料库"], [
  P.line(9, 11, 9, 16.75),
  P.line(11.75, 11, 11.75, 16.75),
  P.line(14.25, 11.25, 15.75, 16.5),
]);
inCloud("cloud-project", ["cloud project", "online project", "shared project", "云端项目", "在线项目"], [
  P.line(9.25, 11, 9.25, 16.5),
  P.line(12, 11, 12, 14),
  P.line(14.75, 11, 14.75, 15.5),
]);
inCloud("collaboration-cloud", ["cloud collaboration", "team cloud", "co-editing", "云协作", "团队云"], [
  P.circle(9.75, 11.75, 1.4),
  P.circle(14.25, 11.75, 1.4),
  P.d("M7.25 17a2.5 2.5 0 0 1 5 0"),
  P.d("M11.75 17a2.5 2.5 0 0 1 5 0"),
]);
inCloud("shared-cloud", ["shared cloud", "shared drive", "cloud share", "共享云盘", "云端共享"], [
  P.circle(9.25, 14.25, 1.25),
  P.circle(14.75, 11.5, 1.25),
  P.circle(14.75, 17, 1.25),
  P.line(10.4, 13.65, 13.6, 12.1),
  P.line(10.4, 14.85, 13.6, 16.4),
]);
inCloud("cloud-cache", ["cloud cache", "edge cache", "cdn", "fast access", "云缓存", "边缘缓存"], [
  P.poly([[12.75, 10.25], [10.25, 14.25], [13.75, 14.25], [11.25, 18]]),
]);
add(withSlash(cloud, { name: "cloud-off", tags: ["cloud off", "offline", "no cloud", "cloud disabled", "云端离线", "关闭云同步"] }));
add(withBadge(cloud, "lock", { name: "cloud-lock", tags: ["cloud lock", "private cloud", "encrypted cloud", "云端加密", "私有云"] }));
add(withBadge(cloud, "clock", { name: "cloud-version", tags: ["cloud version", "cloud history", "version history", "云端版本", "云历史版本"] }));

const sync = base("sync");
add(withSlash(sync, { name: "sync-off", tags: ["sync off", "sync paused", "no sync", "同步关闭", "停止同步"] }));
add(withBadge(sync, "clock", { name: "sync-pending", tags: ["sync pending", "waiting to sync", "queued", "等待同步", "同步中"] }));
add(withBadge(sync, "check", { name: "sync-complete", tags: ["sync complete", "synced", "up to date", "同步完成", "已同步"] }));
add(withBadge(sync, "alert", { name: "sync-error", tags: ["sync error", "sync failed", "conflict", "同步失败", "同步错误"] }));
add(withBadge(sync, "settings", { name: "sync-settings", tags: ["sync settings", "sync options", "同步设置"] }));


// Remote: a player frame with a signal in the corner; the frame's content says what is remote.
{
  const frame = P.rect(2.5, 9.5, 13.5, 11, 2);
  const waves = [arc(16, 8, 3, -90, 0), arc(16, 8, 6, -90, 0)];
  const remote = (name, tags, inner) =>
    make({ name, tags, body: [frame], inner, extra: waves });
  remote("remote-media", ["remote media", "remote playback", "network media", "远程媒体", "远程播放"], [
    tri([[7.5, 12.5], [11.5, 15], [7.5, 17.5]], 0.75),
  ]);
  remote("remote-edit", ["remote edit", "cloud editing", "edit remotely", "远程编辑", "云剪辑"], [
    P.d("M6.25 17.75l.4-1.9 3.6-3.6a1.2 1.2 0 0 1 1.7 1.7l-3.6 3.6Z"),
  ]);
  remote("remote-proxy", ["remote proxy", "proxy media", "low res proxy", "远程代理", "代理文件"], [
    P.rect(5.5, 12.5, 6, 4.5, 0.75),
  ]);
}

make({
  name: "download-for-offline",
  tags: ["download for offline", "save offline", "offline download", "离线下载", "下载离线观看"],
  body: [P.circle(12, 12, 9.5)],
  inner: [P.line(12, 6.5, 12, 14), P.poly([[8.75, 10.75], [12, 14], [15.25, 10.75]]), P.line(8, 17.25, 16, 17.25)],
});
make({
  name: "upload-background",
  tags: ["background upload", "upload queue", "uploading", "后台上传", "上传队列"],
  extra: [
    P.line(12, 14, 12, 3.5),
    P.poly([[8, 7.5], [12, 3.5], [16, 7.5]]),
    P.line(4.5, 17.5, 19.5, 17.5),
    P.line(7.5, 21, 16.5, 21),
  ],
  secondary: (h) => h.rrect(4.5, 16.5, 15, 5.5, 1),
});

// =====================================================================
// 20. Collaboration
// =====================================================================
make({
  name: "collaboration",
  tags: ["collaboration", "co-working", "teamwork", "pair", "协作", "协同", "合作"],
  inner: [],
  extra: [P.circle(7.5, 8.5, 3), P.circle(16.5, 8.5, 3), P.d("M3 20a4.5 4.5 0 0 1 9 0"), P.d("M12 20a4.5 4.5 0 0 1 9 0")],
  solid: (h) => h.union(h.disc(7.5, 8.5, 3.75), h.disc(16.5, 8.5, 3.75)),
  secondary: (h) => h.union(h.disc(7.5, 8.5, 3), h.disc(16.5, 8.5, 3)),
});
add(withBadge(base("mail"), "plus", { name: "invite", tags: ["invite", "invitation", "add people", "邀请", "邀请成员"] }));
add(withBadge(base("user"), "m104-link", { name: "invite-link", tags: ["invite link", "share link", "join link", "邀请链接", "分享链接"] }));
add(withBadge(base("project"), "share", { name: "share-project", tags: ["share project", "project share", "分享项目", "共享项目"] }));

const comment = base("comment");
add(withBadge(comment, "check", { name: "comment-resolve", tags: ["resolve comment", "resolved", "mark done", "解决评论", "已解决"] }));
add(withBadge(comment, "m104-reopen", { name: "comment-reopen", tags: ["reopen comment", "unresolve", "重新打开评论", "重开"] }));
add(withBadge(comment, "m104-pin", { name: "comment-pin", tags: ["pin comment", "pinned", "置顶评论", "固定评论"] }));

const annotation = make({
  name: "annotation",
  tags: ["annotation", "markup", "draw on frame", "mark", "标注", "批注", "画面标记"],
  body: [P.rect(2.5, 3.5, 19, 17, 2.5)],
  inner: [P.d("M6.5 16c1.25-1.5 2.25-1.5 3.25 0s2.25 1.5 3.5 0 2.25-1.5 3.25 0"), P.line(7, 7.5, 12, 11.5), P.poly([[8.75, 11.75], [12, 11.5], [11.1, 8.4]])],
});
add(withBadge(annotation, "plus", { name: "annotation-add", tags: ["add annotation", "new markup", "添加标注", "新增批注"] }));

const clipboard = base("clipboard");
add(withBadge(clipboard, "arrow-right", { name: "review-request", tags: ["request review", "send for review", "请求审阅", "提交审核"] }));
add(withBadge(clipboard, "edit", { name: "review-changes", tags: ["request changes", "changes requested", "revise", "要求修改", "修改意见"] }));

const thread = make({
  name: "thread",
  tags: ["thread", "replies", "conversation", "discussion", "讨论串", "回复", "对话"],
  body: [P.rect(2.5, 3, 13.5, 7.5, 2), P.rect(10, 13.5, 11.5, 7.5, 2)],
  extra: [P.d("M6.25 10.5v5.25a2 2 0 0 0 2 2H10")],
});
add(withBadge(thread, "check", { name: "thread-resolve", tags: ["resolve thread", "close discussion", "解决讨论", "关闭讨论"] }));

make({
  name: "version-compare",
  tags: ["compare versions", "diff", "version diff", "版本对比", "比较版本"],
  body: [P.rect(2.5, 2.5, 8.5, 12, 1.75), P.rect(13, 9.5, 8.5, 12, 1.75)],
  inner: [P.line(5.25, 7, 8.25, 7), P.line(15.75, 14, 18.75, 14)],
  extra: [
    P.d("M14 4.5h2.75a1.5 1.5 0 0 1 1.5 1.5v.75"),
    P.poly([[16.75, 5.5], [18.25, 7], [19.75, 5.5]]),
    P.d("M10 19.5H7.25a1.5 1.5 0 0 1-1.5-1.5v-.75"),
    P.poly([[4.25, 18.5], [5.75, 17], [7.25, 18.5]]),
  ],
});

make({
  name: "cursor-user",
  tags: ["user cursor", "live cursor", "multiplayer", "collaborator pointer", "协作光标", "成员光标"],
  body: [P.d(rpolyD([[4, 3.5], [4, 16.5], [7.75, 13.25], [12, 13.25]], 1)), P.rect(12, 14.5, 9.5, 6.5, 2)],
});
const edit = base("edit");
add(withBadge(edit, "lock", { name: "lock-edit", tags: ["lock editing", "read only", "locked for editing", "锁定编辑", "只读"] }));
add(withBadge(edit, "unlock", { name: "unlock-edit", tags: ["unlock editing", "allow edit", "解锁编辑", "允许编辑"] }));

// =====================================================================
// 21. Project & Production
// =====================================================================
const project = base("project");
add(withBadge(project, "m104-open", { name: "project-open", tags: ["open project", "launch project", "打开项目"] }));
add(withBadge(project, "x", { name: "project-close", tags: ["close project", "关闭项目"] }));
add(withBadge(project, "m104-archive", { name: "project-archive", tags: ["archive project", "归档项目"] }));
add(withBadge(project, "settings", { name: "project-settings", tags: ["project settings", "project options", "项目设置"] }));

// Clapperboard: slate body + hinged clapper with stripes.
const clapperArm = P.d(rrD(3, 5, 18, 4, 1.25, -12, 3, 9));
const clapper = make({
  name: "clapperboard",
  tags: ["clapperboard", "slate", "take", "film production", "场记板", "打板", "拍摄"],
  body: [P.rect(3, 10.5, 18, 10, 2), clapperArm],
  inner: [P.line(7.75, 4.9, 9.5, 8.1), P.line(12.5, 3.9, 14.25, 7.1), P.line(3.5, 14.5, 20.5, 14.5)],
});
add(withBadge(clapper, "check", { name: "take-good", tags: ["good take", "circle take", "keeper", "好条", "通过的镜头"] }));
add(withBadge(clapper, "x", { name: "take-bad", tags: ["bad take", "no good", "ng", "废条", "NG镜头"] }));
add(withBadge(clapper, "edit", { name: "preproduction", tags: ["preproduction", "pre-production", "planning", "前期筹备", "前期制作"] }));

// Movie camera with two reels.
const movieCamera = make({
  name: "shoot",
  tags: ["shoot", "film camera", "filming", "movie camera", "拍摄", "摄影机", "开拍"],
  body: [P.rect(2.5, 11, 13, 9.5, 2), P.circle(6.25, 6.25, 2.75), P.circle(12.25, 6.25, 2.75)],
  extra: [P.poly([[15.5, 15], [21.5, 12], [21.5, 19.5], [15.5, 16.5]], true)],
  secondary: (h) => h.rrect(2.5, 11, 13, 9.5, 2),
});
add(withBadge(base("calendar"), "m104-camera", { name: "shoot-day", tags: ["shoot day", "shooting schedule", "filming day", "拍摄日", "拍摄日程"] }));

// Scene: a stage with drawn curtains.
const scene = make({
  name: "scene",
  tags: ["scene", "stage", "set", "场景", "场次", "舞台"],
  body: [P.rect(2.5, 3.5, 19, 17, 2)],
  inner: [P.line(3, 7.5, 21, 7.5), P.d("M8.5 7.5c0 5-2 9.5-5.5 12.5"), P.d("M15.5 7.5c0 5 2 9.5 5.5 12.5")],
});
add(withBadge(scene, "plus", { name: "scene-add", tags: ["add scene", "new scene", "添加场景", "新建场次"] }));

make({
  name: "shot",
  tags: ["shot", "camera shot", "framing", "viewfinder", "镜头", "取景", "分镜头"],
  extra: [
    P.d("M3 8V5a2 2 0 0 1 2-2h3"),
    P.d("M16 3h3a2 2 0 0 1 2 2v3"),
    P.d("M21 16v3a2 2 0 0 1-2 2h-3"),
    P.d("M8 21H5a2 2 0 0 1-2-2v-3"),
    P.line(12, 8.5, 12, 15.5),
    P.line(8.5, 12, 15.5, 12),
  ],
  secondary: (h) => h.rrect(3, 3, 18, 18, 2),
});
make({
  name: "shot-list",
  tags: ["shot list", "shots", "camera list", "镜头列表", "分镜表"],
  body: [P.rect(2.5, 4.5, 4.5, 3, 0.75), P.rect(2.5, 10.5, 4.5, 3, 0.75), P.rect(2.5, 16.5, 4.5, 3, 0.75)],
  extra: [P.line(10.5, 6, 21, 6), P.line(10.5, 12, 21, 12), P.line(10.5, 18, 18, 18)],
});

make({
  name: "script",
  tags: ["script", "screenplay", "dialogue", "剧本", "脚本", "台本"],
  body: [P.rect(4, 2.5, 16, 19, 2)],
  inner: [P.line(10, 7, 14, 7), P.line(7.5, 10.5, 16.5, 10.5), P.line(10, 14, 14, 14), P.line(7.5, 17.5, 16.5, 17.5)],
});
make({
  name: "storyboard",
  tags: ["storyboard", "boards", "shot sketches", "故事板", "分镜"],
  body: [P.rect(2.5, 2.5, 8.5, 6, 1.5), P.rect(13, 2.5, 8.5, 6, 1.5), P.rect(2.5, 12.5, 8.5, 6, 1.5), P.rect(13, 12.5, 8.5, 6, 1.5)],
  extra: [P.line(3, 11, 8.5, 11), P.line(13.5, 11, 19, 11), P.line(3, 21, 8.5, 21), P.line(13.5, 21, 19, 21)],
});
make({
  name: "storyboard-frame",
  tags: ["storyboard frame", "panel", "board frame", "分镜画格", "故事板画面"],
  body: [P.rect(2.5, 2.5, 19, 13, 2)],
  inner: [P.d("M6 12.5l3.5-3.5 3 3 2-2 3 3")],
  extra: [P.line(3, 18.75, 21, 18.75), P.line(3, 21.75, 13, 21.75)],
});
add(withBadge(base("clipboard-text"), "clock", { name: "call-sheet", tags: ["call sheet", "crew call", "shooting schedule", "通告单", "拍摄通告"] }));

// Cast: a smiling theater mask.
make({
  name: "cast",
  tags: ["cast", "actors", "performers", "theater mask", "演员", "演员表", "卡司"],
  body: [P.d("M4.5 3h15v8.5a7.5 7.5 0 0 1-15 0Z")],
  inner: [P.d("M7.5 8.5q1.5-1.5 3 0"), P.d("M13.5 8.5q1.5-1.5 3 0"), P.d("M8.5 13.5a3.5 3.5 0 0 0 7 0Z")],
});
add(withBadge(base("map-pin"), "search", { name: "location-scout", tags: ["location scout", "scouting", "find location", "勘景", "选景"] }));
add(withBadge(base("film"), "clock", { name: "dailies", tags: ["dailies", "rushes", "daily footage", "样片", "每日样片"] }));

// Cut stages: two tracks of clips on a timeline, with a badge for the stage.
const clips = shape({
  body: [P.rect(2.5, 3, 10, 5, 1.5), P.rect(14.5, 3, 7, 5, 1.5), P.rect(2.5, 10, 8.5, 5, 1.5), P.rect(2.5, 17, 6, 4.5, 1.5)],
});
add(withBadge(clips, "edit", { name: "rough-cut", tags: ["rough cut", "first cut", "assembly", "粗剪", "初剪"] }));
add(withBadge(clips, "check", { name: "fine-cut", tags: ["fine cut", "refined edit", "精剪"] }));
add(withBadge(clips, "lock", { name: "picture-lock", tags: ["picture lock", "locked cut", "final edit", "锁定剪辑", "定剪"] }));

// Master: a film reel with a star.
const reel = shape({
  body: [P.circle(12, 12, 9.5)],
  inner: [P.circle(12, 7.25, 1.75), P.circle(7.25, 12, 1.75), P.circle(16.75, 12, 1.75), P.circle(12, 16.75, 1.75), P.dot(12, 12)],
});
add(withBadge(reel, "star", { name: "master", tags: ["master", "master copy", "final master", "母版", "成片母带"] }));

// =====================================================================
// 22. Studio & Equipment
// =====================================================================
make({
  name: "studio",
  tags: ["studio", "on air", "recording studio", "演播室", "录音棚", "直播间"],
  body: [P.rect(7, 8, 10, 8, 2)],
  inner: [P.dot(12, 12, 0.75)],
  extra: [P.d("M4.5 7a7 7 0 0 0 0 10"), P.d("M19.5 7a7 7 0 0 1 0 10")],
});
make({
  name: "control-room",
  tags: ["control room", "gallery", "master control", "导播间", "控制室"],
  body: [P.rect(2.5, 2.5, 8.5, 6.5, 1.5), P.rect(13, 2.5, 8.5, 6.5, 1.5), P.d(rpolyD([[4.5, 12.5], [19.5, 12.5], [21.5, 21], [2.5, 21]], 1.5))],
  inner: [P.dot(7.5, 16.75, 0.5), P.dot(12, 16.75, 0.5), P.dot(16.5, 16.75, 0.5)],
});
make({
  name: "camera-rig",
  tags: ["camera rig", "cage", "shoulder rig", "摄像机套件", "兔笼"],
  body: [P.rect(4.5, 9, 11, 8, 1.75)],
  inner: [P.circle(10, 13, 2)],
  extra: [P.poly([[15.5, 11.5], [20.5, 9.5], [20.5, 16.5], [15.5, 14.5]], true), P.line(6, 5.5, 14, 5.5), P.line(7.5, 5.5, 7.5, 9), P.line(12.5, 5.5, 12.5, 9), P.line(7, 17, 5.5, 21), P.line(13, 17, 14.5, 21)],
});
make({
  name: "monopod",
  tags: ["monopod", "camera pole", "support", "独脚架", "单脚架"],
  body: [P.rect(6.5, 2.5, 11, 6.5, 1.5), P.rect(10.5, 12, 3, 4.5, 1)],
  extra: [P.line(12, 9, 12, 12), P.line(12, 16.5, 12, 21), P.line(9.5, 21, 14.5, 21)],
});
make({
  name: "slider-camera",
  tags: ["camera slider", "dolly", "rail", "滑轨", "摄影滑轨"],
  body: [P.rect(7.5, 4, 9, 6.5, 1.5), P.rect(2.5, 14, 19, 3, 1.5)],
  extra: [P.line(12, 10.5, 12, 14), P.line(4, 17, 4, 21), P.line(20, 17, 20, 21)],
});
make({
  name: "jib",
  tags: ["jib", "camera crane", "boom arm", "摇臂", "摄影摇臂"],
  body: [P.rect(16.5, 2.5, 5, 4, 1), P.rect(2.5, 12, 3.5, 3.5, 1)],
  extra: [P.line(6, 12.25, 16.5, 6.75), P.line(10, 10.15, 10, 21), P.line(7, 21, 13, 21)],
});
make({
  name: "drone",
  tags: ["drone", "uav", "quadcopter", "aerial", "无人机", "航拍"],
  body: [P.rect(9, 9.5, 6, 5, 1.5), P.circle(5, 5, 2.5), P.circle(19, 5, 2.5), P.circle(5, 19, 2.5), P.circle(19, 19, 2.5)],
  extra: [P.line(7, 7, 9.5, 9.5), P.line(17, 7, 14.5, 9.5), P.line(7, 17, 9.5, 14.5), P.line(17, 17, 14.5, 14.5)],
});
make({
  name: "action-camera",
  tags: ["action camera", "gopro", "sports camera", "运动相机"],
  body: [P.rect(2.5, 6.5, 19, 13, 2.5)],
  inner: [P.circle(15, 13, 3.25), P.rect(6, 10, 3.5, 2.5, 0.5)],
  extra: [P.line(5.5, 4, 9, 4)],
});
make({
  name: "webcam",
  tags: ["webcam", "web camera", "usb camera", "摄像头", "网络摄像头"],
  body: [P.circle(12, 10, 7.5)],
  inner: [P.circle(12, 10, 2.75)],
  extra: [P.line(12, 17.5, 12, 20.5), P.line(7.5, 20.5, 16.5, 20.5)],
});
make({
  name: "capture-card",
  tags: ["capture card", "video capture", "pcie card", "采集卡", "视频采集卡"],
  body: [P.rect(2.5, 5, 19, 11, 1.75)],
  inner: [P.rect(6, 8, 6, 5, 1), P.line(15.5, 8.5, 18, 8.5), P.line(15.5, 12.5, 18, 12.5)],
  extra: [P.line(7, 16, 7, 19), P.line(10, 16, 10, 19), P.line(13, 16, 13, 19)],
});
make({
  name: "video-switcher",
  tags: ["video switcher", "vision mixer", "production switcher", "切换台", "导播台"],
  body: [P.rect(2.5, 5, 19, 14, 2)],
  inner: [P.rect(5.5, 8, 2.5, 2.5, 0.5), P.rect(9.5, 8, 2.5, 2.5, 0.5), P.rect(5.5, 13.5, 2.5, 2.5, 0.5), P.rect(9.5, 13.5, 2.5, 2.5, 0.5), P.line(17, 8, 17, 16), P.line(15.5, 11, 18.5, 11)],
});
make({
  name: "audio-mixer",
  tags: ["audio mixer", "mixing console", "faders", "sound board", "调音台", "混音台"],
  body: [P.rect(2.5, 2.5, 19, 19, 2.5)],
  inner: [P.line(7, 6, 7, 18), P.line(12, 6, 12, 18), P.line(17, 6, 17, 18), P.line(5.5, 14, 8.5, 14), P.line(10.5, 9, 13.5, 9), P.line(15.5, 12, 18.5, 12)],
});
make({
  name: "field-recorder",
  tags: ["field recorder", "portable recorder", "zoom recorder", "录音机", "便携录音机"],
  body: [P.rect(5.5, 9, 13, 12.5, 2), P.circle(8.75, 5, 2.25), P.circle(15.25, 5, 2.25)],
  inner: [P.rect(8.5, 12, 7, 4, 0.75), P.dot(12, 18.5, 0.5)],
});
make({
  name: "monitor-speaker",
  tags: ["studio monitor", "speaker cabinet", "monitor speaker", "监听音箱", "音箱"],
  body: [P.rect(5, 2.5, 14, 19, 2.5)],
  inner: [P.circle(12, 14.5, 3.5), P.circle(12, 7, 1.5)],
});
{
  const mic = (name, tags, angle, len) => {
    const capsule = P.d(rrD(14, 2.5, 8, 4.5, 2.25, angle, 18, 4.75));
    return make({ name, tags, body: [capsule], extra: len });
  };
  mic("boom-mic", ["boom mic", "boom pole", "overhead microphone", "吊杆麦", "挑杆麦克风"], 35, [P.line(3, 21, 15.5, 7.5)]);
}
make({
  name: "lav-mic",
  tags: ["lavalier", "lav mic", "lapel mic", "clip mic", "领夹麦", "小蜜蜂"],
  body: [P.rect(9, 2.5, 6, 9, 3)],
  extra: [P.line(15, 6, 17.5, 6), P.d("M12 11.5v3c0 3.5-4 2.5-4 7")],
});
make({
  name: "shotgun-mic",
  tags: ["shotgun mic", "directional microphone", "枪式麦克风", "指向性话筒"],
  body: [P.rect(2.5, 9, 14, 6, 3), P.rect(16.5, 10, 5, 4, 1)],
  inner: [P.line(6, 11.5, 6, 12.5), P.line(9, 11.5, 9, 12.5), P.line(12, 11.5, 12, 12.5)],
  extra: [P.line(9, 15, 9, 19)],
});
make({
  name: "wireless-mic",
  tags: ["wireless mic", "handheld mic", "radio microphone", "无线麦克风", "手持话筒"],
  body: [P.circle(9.5, 8, 4.5), P.d(rpolyD([[7, 13.25], [12, 13.25], [10.75, 21.5], [8.25, 21.5]], 1))],
  inner: [P.line(5.5, 8, 13.5, 8)],
  extra: [arc(9.5, 8, 6.5, -70, -20), arc(9.5, 8, 8.75, -50, -20)],
});

// Lights.
make({
  name: "spotlight",
  tags: ["spotlight", "stage light", "lighting", "fresnel", "聚光灯", "灯光"],
  body: [P.rect(2.5, 5, 10, 8, 2)],
  extra: [P.line(15, 5.5, 21, 3), P.line(15, 12.5, 21, 15), P.line(7.5, 13, 7.5, 21), P.line(4.5, 21, 10.5, 21)],
});
make({
  name: "light-panel",
  tags: ["light panel", "led panel", "video light", "补光灯", "LED灯板"],
  body: [P.rect(2.5, 2.5, 19, 12.5, 2)],
  inner: [6.5, 12, 17.5].flatMap((x) => [P.dot(x, 6.5, 0.5), P.dot(x, 11, 0.5)]),
  extra: [P.line(12, 15, 12, 21), P.line(8.5, 21, 15.5, 21)],
});
make({
  name: "softbox",
  tags: ["softbox", "diffuser", "studio light", "柔光箱", "柔光灯"],
  body: [P.d(rpolyD([[3, 2.5], [21, 2.5], [15, 11.5], [9, 11.5]], 1.5))],
  extra: [P.line(12, 11.5, 12, 21), P.line(12, 16, 8, 21), P.line(12, 16, 16, 21)],
});
make({
  name: "ring-light",
  tags: ["ring light", "selfie light", "beauty light", "环形灯", "美颜灯"],
  body: [P.circle(12, 9.5, 7)],
  inner: [P.circle(12, 9.5, 3.5)],
  extra: [P.line(12, 16.5, 12, 21), P.line(8.5, 21, 15.5, 21)],
});
make({
  name: "reflector",
  tags: ["reflector", "bounce", "light reflector", "反光板"],
  body: [P.circle(14, 14, 7.5)],
  inner: [arc(14, 14, 4, 180, 270)],
  extra: [P.line(2.5, 2.5, 6.5, 6.5), P.poly([[3.5, 6.5], [6.5, 6.5], [6.5, 3.5]])],
});
make({
  name: "intercom",
  tags: ["intercom", "talkback", "comms", "对讲", "内部通话"],
  body: [P.rect(5.5, 2.5, 13, 19, 2.5)],
  inner: [P.line(9, 6.5, 15, 6.5), P.line(9, 9, 15, 9), P.line(9, 11.5, 15, 11.5), P.circle(12, 16.5, 2)],
});

// Storage media.
make({
  name: "memory-card",
  tags: ["memory card", "sd card", "storage card", "存储卡", "内存卡", "SD卡"],
  body: [P.d(rpolyD([[5, 2.5], [15, 2.5], [19, 6.5], [19, 21.5], [5, 21.5]], 1.75))],
  inner: [P.line(8.5, 6, 8.5, 9), P.line(11.5, 6, 11.5, 9), P.line(14.5, 7, 14.5, 9)],
});
make({
  name: "cfexpress",
  tags: ["cfexpress", "cfast", "xqd", "camera card", "CFexpress卡", "高速存储卡"],
  body: [P.rect(2.5, 5, 19, 14, 2)],
  inner: [P.rect(5.5, 8, 9, 8, 1), P.line(18, 8, 18, 16)],
});
make({
  name: "ssd",
  tags: ["ssd", "solid state drive", "external drive", "固态硬盘", "移动硬盘"],
  body: [P.rect(3.5, 2.5, 17, 19, 2.5)],
  inner: [P.rect(6.5, 5.5, 11, 7, 1), P.line(7, 17.5, 10, 17.5), P.line(13, 17.5, 17, 17.5)],
});

// =====================================================================
// 23. Display & Viewing
// =====================================================================
const screenFrame = P.rect(2.5, 3.5, 19, 13, 2);
const stand = [P.line(12, 16.5, 12, 20.5), P.line(8, 20.5, 16, 20.5)];
const onScreen = (name, tags, inner) => make({ name, tags, body: [screenFrame], inner, extra: stand });
onScreen("screen-share", ["screen share", "share screen", "present", "共享屏幕", "屏幕共享"], [P.line(12, 13, 12, 7), P.poly([[9.25, 9.75], [12, 7], [14.75, 9.75]])]);
onScreen("screen-record", ["screen record", "record screen", "录屏", "屏幕录制"], [P.circle(12, 10, 3), P.dot(12, 10, 0.75)]);
onScreen("screen-capture", ["screen capture", "screenshot", "截屏", "截图"], [
  P.poly([[6, 9], [6, 7], [8, 7]]),
  P.poly([[16, 7], [18, 7], [18, 9]]),
  P.poly([[18, 11], [18, 13], [16, 13]]),
  P.poly([[8, 13], [6, 13], [6, 11]]),
]);
onScreen("calibrate", ["calibrate", "display calibration", "color calibration", "校准", "屏幕校色"], [P.circle(12, 10, 3), P.line(12, 5.75, 12, 7), P.line(12, 13, 12, 14.25), P.line(7.75, 10, 9, 10), P.line(15, 10, 16.25, 10)]);
onScreen("preview-monitor", ["preview monitor", "program monitor", "viewer", "预览监视器", "监看"], [P.d("M7 10q5-5.5 10 0q-5 5.5-10 0Z"), P.dot(12, 10, 0.5)]);

make({
  name: "projector",
  tags: ["projector", "beamer", "presentation", "投影仪", "投影"],
  body: [P.rect(2.5, 7.5, 19, 9.5, 2.5)],
  inner: [P.circle(8, 12.25, 2.5), P.line(13.5, 10.75, 18, 10.75), P.line(13.5, 13.75, 16, 13.75)],
  extra: [P.line(5.5, 17, 5.5, 19.5), P.line(18.5, 17, 18.5, 19.5)],
});
make({
  name: "cinema-screen",
  tags: ["cinema screen", "movie theater", "big screen", "影院银幕", "大银幕"],
  body: [P.d("M3.5 4.5q8.5 2.5 17 0v10q-8.5-2.5-17 0Z")],
  extra: [P.d("M4.5 20.5a1.75 1.75 0 0 1 3.5 0"), P.d("M10.25 20.5a1.75 1.75 0 0 1 3.5 0"), P.d("M16.5 20.5a1.75 1.75 0 0 1 3.5 0")],
});
make({
  name: "cast-screen",
  tags: ["cast", "cast to tv", "chromecast", "screen cast", "投屏", "投射"],
  extra: [P.d("M2.5 8V6.5a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H14"), P.d("M2.5 13a6.5 6.5 0 0 1 6.5 6.5"), P.d("M2.5 16.5a3 3 0 0 1 3 3"), P.dot(2.75, 19.25, 0.5)],
  secondary: (h) => h.rrect(2.5, 4.5, 19, 15, 2),
});
make({
  name: "airplay",
  tags: ["airplay", "wireless display", "stream to screen", "无线投屏", "隔空播放"],
  extra: [P.d("M6.5 17H4.5a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2h-2")],
  body: [tri([[12, 14], [16.5, 20.5], [7.5, 20.5]], 1)],
  secondary: (h) => h.rrect(2.5, 3.5, 19, 13.5, 2),
});
make({
  name: "screen-mirror",
  tags: ["screen mirroring", "mirror display", "duplicate screen", "屏幕镜像", "镜像投屏"],
  body: [P.rect(2.5, 3, 9, 7, 1.5), P.rect(12.5, 14, 9, 7, 1.5)],
  extra: [
    P.d("M7 13v2.75a2 2 0 0 0 2 2h1.5"),
    P.poly([[9, 16.25], [10.5, 17.75], [9, 19.25]]),
    P.d("M17 11V8.25a2 2 0 0 0-2-2h-1.5"),
    P.poly([[15, 4.75], [13.5, 6.25], [15, 7.75]]),
  ],
});
make({
  name: "dual-screen",
  tags: ["dual screen", "two monitors", "extended display", "双屏", "双显示器"],
  body: [P.rect(2, 5, 9, 8, 1.5), P.rect(13, 5, 9, 8, 1.5)],
  knock: (h) => h.band(P.line(12, 3, 12, 15), 1.5),
  extra: [P.line(6.5, 13, 6.5, 17.5), P.line(17.5, 13, 17.5, 17.5), P.line(4.25, 17.5, 8.75, 17.5), P.line(15.25, 17.5, 19.75, 17.5)],
});
make({
  name: "multi-screen",
  tags: ["multi screen", "video wall", "multiview", "多屏", "电视墙"],
  body: [P.rect(2.5, 2.5, 8.5, 7, 1.5), P.rect(13, 2.5, 8.5, 7, 1.5), P.rect(2.5, 11.5, 8.5, 7, 1.5), P.rect(13, 11.5, 8.5, 7, 1.5)],
  knock: (h) => h.union(h.band(P.line(12, 1, 12, 20), 1.5), h.band(P.line(1, 10.5, 23, 10.5), 1.5)),
  extra: [P.line(6, 21.5, 18, 21.5)],
});
const portrait = make({
  name: "orientation-portrait",
  tags: ["portrait", "vertical", "orientation", "竖屏", "纵向"],
  // Path data, not a rect primitive, so the landscape twin can be a rotation.
  body: [P.d(rrD(6.5, 2.5, 11, 19, 2, 0, 12, 12))],
  inner: [P.line(12, 7, 12, 17), P.poly([[10, 9], [12, 7], [14, 9]]), P.poly([[10, 15], [12, 17], [14, 15]])],
});
add(rotateDef(portrait, 90, { name: "orientation-landscape", tags: ["landscape", "horizontal", "orientation", "横屏", "横向"] }));
make({
  name: "rotate-screen",
  tags: ["rotate screen", "auto rotate", "screen rotation", "旋转屏幕", "自动旋转"],
  body: [P.d(rrD(9, 5.5, 6, 13, 1.5, 45, 12, 12))],
  extra: [arc(12, 12, 9, -80, -10), arrowHead(12, 12, 9, -10, 1, 1.8), arc(12, 12, 9, 100, 170), arrowHead(12, 12, 9, 170, 1, 1.8)],
});
{
  const rays = (r0, r1) => Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    return P.line(12 + r0 * Math.cos(a), 12 + r0 * Math.sin(a), 12 + r1 * Math.cos(a), 12 + r1 * Math.sin(a));
  });
  make({
    name: "brightness-high",
    tags: ["brightness", "brightness high", "sun", "bright", "亮度", "高亮度"],
    body: [P.circle(12, 12, 4)],
    extra: rays(7, 9.5),
  });
  make({
    name: "brightness-low",
    tags: ["brightness low", "dim", "低亮度", "调暗"],
    body: [P.circle(12, 12, 4)],
    extra: Array.from({ length: 8 }, (_, i) => P.dot(12 + 7.75 * Math.cos((i * Math.PI) / 4), 12 + 7.75 * Math.sin((i * Math.PI) / 4), 0.4)),
  });
}
make({
  name: "contrast-display",
  tags: ["contrast", "display contrast", "对比度", "屏幕对比度"],
  body: [P.circle(12, 12, 9.5)],
  inner: [P.d("M12 6a6 6 0 0 1 0 12Z")],
});
{
  const rings = [[12, 8], [8.25, 14.5], [15.75, 14.5]];
  add({
    name: "color-profile",
    tags: ["color profile", "icc", "color space", "rgb", "色彩配置", "色彩空间"],
    stroke: rings.map(([x, y]) => P.circle(x, y, 5)),
    // Solid discs with each ring's arcs cut where it crosses another disc.
    fill: (h) =>
      h.sub(
        h.union(rings.map(([x, y]) => h.disc(x, y, 5.75))),
        rings.map(([x, y], i) =>
          h.band(P.circle(x, y, 5), 1.5).intersect(h.union(rings.filter((_, j) => j !== i).map(([a, b]) => h.disc(a, b, 4.9)))),
        ),
      ),
    secondary: (h) => h.union(rings.map(([x, y]) => h.disc(x, y, 5))).subtract(h.disc(-10, -10, 1)).intersect(h.disc(12, 12.3, 3.2)),
  });
}
{
  const frame = P.rect(2.5, 4, 19, 16, 2);
  make({
    name: "safe-area",
    tags: ["safe area", "title safe", "action safe", "安全区", "字幕安全框"],
    body: [frame],
    inner: [P.poly([[6, 10], [6, 7.5], [8.5, 7.5]]), P.poly([[15.5, 7.5], [18, 7.5], [18, 10]]), P.poly([[18, 14], [18, 16.5], [15.5, 16.5]]), P.poly([[8.5, 16.5], [6, 16.5], [6, 14]])],
  });
  make({
    name: "actual-size",
    tags: ["actual size", "100%", "1:1", "original size", "实际大小", "原始尺寸"],
    body: [frame],
    inner: [P.poly([[6.5, 9.75], [8, 8.75], [8, 15.25]]), P.poly([[14.5, 9.75], [16, 8.75], [16, 15.25]]), P.dot(11.25, 10.5, 0.35), P.dot(11.25, 13.5, 0.35)],
  });
  make({
    name: "fit-screen",
    tags: ["fit to screen", "fit", "zoom to fit", "适应屏幕", "适合窗口"],
    extra: [P.d("M3 8V6a2 2 0 0 1 2-2h3"), P.d("M16 4h3a2 2 0 0 1 2 2v2"), P.d("M21 16v2a2 2 0 0 1-2 2h-3"), P.d("M8 20H5a2 2 0 0 1-2-2v-2")],
    body: [P.rect(7.5, 8.5, 9, 7, 1.25)],
  });
}
{
  // Corner arrows pointing out of (overscan) or into (underscan) a picture.
  const corners = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
  const arrows = (out) =>
    corners.flatMap(([sx, sy]) => {
      const tipX = out ? 12 - sx * 9 : 12 - sx * 5.25;
      const tipY = out ? 12 - sy * 9 : 12 - sy * 5.25;
      const tailX = out ? 12 - sx * 5.25 : 12 - sx * 9;
      const tailY = out ? 12 - sy * 5.25 : 12 - sy * 9;
      const s = out ? 3 : -2.5;
      return [P.line(tailX, tailY, tipX, tipY), P.poly([[tipX + sx * s, tipY], [tipX, tipY], [tipX, tipY + sy * s]])];
    });
  make({ name: "overscan", tags: ["overscan", "crop edges", "expand picture", "过扫描"], body: [P.rect(8.25, 8.25, 7.5, 7.5, 1.25)], extra: arrows(true) });
  make({ name: "underscan", tags: ["underscan", "shrink picture", "full picture", "欠扫描"], body: [P.rect(9.5, 9.5, 5, 5, 1)], extra: arrows(false) });
}

module.exports = {
  defs,
  aliases: {
    // Drawn identically to `database-upload`, so these names alias it.
    "database-upload": ["backup"],
    // Drawn identically to `export-video`, so these names alias it.
    "export-video": ["share-media"],
    // Synonyms of existing drawings.
    sync: ["sync-on"],
    "cloud-upload": ["backup-cloud"],
    "cloud-download": ["restore-cloud"],
    offline: ["offline-mode"],
    online: ["online-mode"],
    users: ["collaborators"],
    "user-online": ["presence", "online-user"],
    assignee: ["assign"],
    "version-history": ["versions"],
    "clipboard-check": ["review-approved"],
    kanban: ["production-board"],
    "users-three": ["crew"],
    "user-star": ["talent"],
    note: ["production-notes"],
    charging: ["battery-charging"],
    host: ["screen", "desktop-screen"],
    smartphone: ["mobile-screen"],
    tablet: ["tablet-screen"],
    eye: ["viewer"],
    "search-plus": ["zoom-in"],
    "search-minus": ["zoom-out"],
    // Synonyms of drawings in this set.
    clapperboard: ["slate", "take"],
    script: ["screenplay"],
    jib: ["crane-camera"],
    "audio-mixer": ["mixer-console"],
    "monitor-speaker": ["studio-monitor"],
    spotlight: ["lighting"],
    "memory-card": ["sd-card"],
    "cast-screen": ["chromecast"],
    "brightness-high": ["brightness"],
    "actual-size": ["view-100"],
  },
};
