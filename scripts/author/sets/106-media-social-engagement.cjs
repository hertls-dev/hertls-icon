// Set 106: Media — Social & Engagement, Playlist & Queue, Discovery, Channels & Creators,
// Rights & Licensing, DRM & Security (media-icon-library §29–§34).
// Most names are badge / glyph variants of existing icons; synonyms are aliases.
const fs = require("node:fs");
const path = require("node:path");
const { P, h: H, rpolyD, clipPrims, rotateDef, withBadge, withSlash } = require("../lib.cjs");

const MEDIA = ["media"];

// Existing icons by name, from the core file and the earlier (system) sets.
const lookup = new Map();
for (const file of ["../icons.cjs", ...fs.readdirSync(__dirname).filter((f) => /^\d+-/.test(f) && parseInt(f, 10) < 100).map((f) => `./${f}`)]) {
  const mod = require(path.resolve(__dirname, file));
  for (const def of Array.isArray(mod) ? mod : mod.defs) lookup.set(def.name, def);
}
const base = (name) => {
  const def = lookup.get(name);
  if (!def) throw new Error(`missing base ${name}`);
  return def;
};

const defs = [];
/** Media icons never inherit a base's system categories or its aliases. */
const add = (def) => {
  const { aliases: _aliases, ...rest } = def;
  const full = { ...rest, categories: MEDIA };
  defs.push(full);
  return full;
};
const bands = (h, prims, w) => h.union(prims.map((p) => h.band(p, w)));
/** Rounded polygon grown by `g` (fill silhouettes). */
const grown = (h, pts, r, g = 0.75) => h.union(h.areaD(rpolyD(pts, r)), h.band(P.poly(pts, true), g * 2));

/** Like withBadge, for a glyph that isn't in the shared BADGES table (drawn around 18,18). */
function withGlyph(def, glyph, overrides) {
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(def.stroke, knock), ...glyph];
  knock.remove();
  return {
    ...def,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(def.fill(h), h.disc(18, 18, 6)), bands(h, glyph, 2.5)),
    secondary: (h) => h.sub(def.secondary(h), h.disc(18, 18, 5.5)),
  };
}
/** Add inner strokes to a closed base; the fill knocks them out. */
function inside(def, inner, overrides, knockW = 1.75) {
  return {
    ...def,
    ...overrides,
    stroke: [...def.stroke, ...inner],
    fill: (h) => h.sub(def.fill(h), bands(h, inner, knockW)),
    secondary: def.secondary,
  };
}

// ---------- badge-zone glyphs ----------
const G = {
  play: [P.d(rpolyD([[15.75, 14.75], [21, 18], [15.75, 21.25]], 0.75))],
  sparkle: [
    P.d(
      rpolyD(
        Array.from({ length: 8 }, (_, i) => {
          const r = i % 2 === 0 ? 3.75 : 1.6;
          const a = ((-90 + i * 45) * Math.PI) / 180;
          return [18 + r * Math.cos(a), 18 + r * Math.sin(a)];
        }),
        0.5,
      ),
    ),
  ],
  globe: [P.circle(18, 18, 3.25), P.line(14.75, 18, 21.25, 18), P.d("M18 14.75c-1.4 1.8-1.4 4.7 0 6.5")],
  copyright: [P.d("M20.1 15.9a3 3 0 1 0 0 4.2")],
  pause: [P.line(16.25, 15, 16.25, 21), P.line(19.75, 15, 19.75, 21)],
  repeat: [
    P.d("M14.75 18v-.75a2 2 0 0 1 2-2h4.5"),
    P.poly([[19.75, 13.75], [21.25, 15.25], [19.75, 16.75]]),
    P.d("M21.25 18v.75a2 2 0 0 1-2 2h-4.5"),
    P.poly([[16.25, 19.25], [14.75, 20.75], [16.25, 22.25]]),
  ],
  eye: [P.d("M14.25 18s1.4-2.75 3.75-2.75 3.75 2.75 3.75 2.75-1.4 2.75-3.75 2.75-3.75-2.75-3.75-2.75Z"), P.dot(18, 18)],
  flag: [P.d("M15.5 21.5v-7h5l-1.25 2 1.25 2h-5")],
  user: [P.circle(18, 15.75, 1.75), P.d("M14.75 21.25a3.25 3.25 0 0 1 6.5 0")],
  home: [P.d(rpolyD([[15, 21.25], [15, 17.5], [18, 15], [21, 17.5], [21, 21.25]], 0.6))],
  block: [P.circle(18, 18, 3.25), P.line(15.7, 20.3, 20.3, 15.7)],
  key: [P.circle(16.25, 16.25, 1.75), P.line(17.5, 17.5, 21, 21), P.line(19.75, 19.75, 21, 18.5)],
  note: [P.circle(16, 20, 1.5), P.poly([[17.5, 20], [17.5, 14.5], [20.75, 15.5]])],
  bell: [P.d("M15 19.75c.7-.6 1-1.6 1-3.25a2 2 0 0 1 4 0c0 1.65.3 2.65 1 3.25Z"), P.line(17.25, 21.75, 18.75, 21.75)],
};

const video = base("video");
const film = base("film");
const list = base("list");
const user = base("user");
const domain = base("domain");
const license = base("license");
const mediaLibrary = base("media-library");
const download = base("download");

// =====================================================================
// §29 Social & Engagement
// =====================================================================

// ---------- like / dislike (thumb) ----------
{
  const cuff = P.d(rpolyD([[2.5, 10.5], [5.5, 10.5], [5.5, 20.5], [2.5, 20.5]], 1));
  const hand = [[7.75, 10.5], [10.5, 3.75], [11.75, 3], [13.25, 4.25], [12.75, 9.5], [19, 9.5], [21, 11.75], [19.75, 18.5], [17.5, 20.5], [7.75, 20.5]];
  const like = add({
    name: "like",
    tags: ["like", "thumbs up", "upvote", "approve", "点赞", "赞", "喜欢"],
    stroke: [cuff, P.d(rpolyD(hand, 1.25))],
    fill: (h) => h.union(h.rrect(1.75, 9.75, 4.5, 11.5, 1.5), grown(h, hand, 1.25, 0.6)),
    secondary: (h) => h.areaD(rpolyD(hand, 1.25)),
  });
  add(rotateDef(like, 180, { name: "dislike", tags: ["dislike", "thumbs down", "downvote", "踩", "不喜欢", "差评"] }));
}

// ---------- emoji / reaction ----------
{
  const smile = P.d("M8.25 14.25a4.25 4.25 0 0 0 7.5 0");
  const emoji = add({
    name: "emoji",
    tags: ["emoji", "smile", "emoticon", "happy", "表情", "笑脸", "表情符号"],
    stroke: [P.circle(12, 12, 9.25), P.dot(9, 9.75, 0.5), P.dot(15, 9.75, 0.5), smile],
    fill: (h) => h.sub(h.disc(12, 12, 10), h.disc(9, 9.75, 1.4), h.disc(15, 9.75, 1.4), h.band(smile, 1.75)),
    secondary: (h) => h.disc(12, 12, 9.25),
  });
  add(withBadge(emoji, "plus", { name: "emoji-add", tags: ["add emoji", "add reaction", "添加表情", "添加反应"] }));
  add(withBadge(emoji, "heart", { name: "reaction", tags: ["reaction", "react", "emoji reaction", "互动反应", "表情回应", "回应"] }));
}

// ---------- hashtag ----------
{
  const prims = [P.line(10, 4, 8.25, 20), P.line(15.75, 4, 14, 20), P.line(4.5, 9, 19.75, 9), P.line(4.25, 15, 19.5, 15)];
  add({
    name: "hashtag",
    tags: ["hashtag", "tag", "topic", "pound", "话题", "标签", "井号"],
    stroke: prims,
    fill: (h) => bands(h, prims, 3),
    secondary: (h) => h.areaD(rpolyD([[9.4, 9], [15.1, 9], [14.45, 15], [8.75, 15]], 0.25)),
  });
}

// ---------- quote-share / subscribe ----------
add(withBadge(base("quote"), "share", { name: "quote-share", tags: ["quote share", "quote repost", "引用转发", "引用分享"] }));
add(withBadge(base("bell"), "minus", { name: "unsubscribe", tags: ["unsubscribe", "stop following", "取消订阅", "退订"] }));

// ---------- poll ----------
{
  const lines = [P.line(7.5, 8, 13, 8), P.line(7.5, 12, 16.5, 12), P.line(7.5, 16, 11, 16)];
  const poll = add({
    name: "poll",
    tags: ["poll", "vote", "survey", "投票", "调查", "问卷"],
    stroke: [P.rect(3, 3, 18, 18, 3), ...lines],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 3.75), bands(h, lines, 1.75)),
    secondary: (h) => h.rrect(3, 3, 18, 18, 3),
  });
  add(withBadge(poll, "check", { name: "poll-result", tags: ["poll result", "vote result", "投票结果", "调查结果"] }));
}

// ---------- q-and-a ----------
{
  const front = "M4.5 9h9a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2H9l-3.5 2.75V18.5h-1a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2Z";
  const back = P.d("M8.5 6.25V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2h-1.25");
  const q = [P.d("M7.5 12.25a1.5 1.5 0 1 1 2.1 1.4c-.35.15-.6.45-.6.85v.25"), P.dot(9, 16.5)];
  add({
    name: "q-and-a",
    tags: ["q&a", "questions", "ask", "faq", "问答", "提问", "答疑"],
    stroke: [P.d(front), back, ...q],
    fill: (h) =>
      h.union(h.sub(h.scaled(h.areaD(front), 1.08, h.pt(9, 15)), bands(h, q, 1.75)), h.band(back, 2.5)),
    secondary: (h) => h.areaD(front),
  });
}

// ---------- raise-hand ----------
{
  const outline =
    "M8 14.5V6a1.5 1.5 0 0 1 3 0V4.5a1.5 1.5 0 0 1 3 0V6a1.5 1.5 0 0 1 3 0v3.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1.2a6 6 0 0 1-4.6-2.2L4 15a1.6 1.6 0 0 1 2.4-2.1Z";
  const gaps = [P.line(11, 6, 11, 11.5), P.line(14, 6, 14, 11.5), P.line(17, 9.5, 17, 12)];
  add({
    name: "raise-hand",
    tags: ["raise hand", "hand up", "speak up", "question", "举手", "发言", "提问"],
    stroke: [P.d(outline), ...gaps],
    fill: (h) => h.sub(h.scaled(h.areaD(outline), 1.07, h.pt(12.5, 12.5)), bands(h, gaps, 1.5)),
    secondary: (h) => h.areaD(outline),
  });
}

// ---------- live-gift ----------
add(withBadge(base("gift"), "dot", { name: "live-gift", tags: ["live gift", "virtual gift", "直播礼物", "打赏礼物"] }));

// ---------- palm family: tip / donation / sponsor ----------
{
  const palm = [
    P.line(3, 13.5, 3, 20.5),
    P.d("M3 14.25h2.5l3.6-1.55a2.5 2.5 0 0 1 1.75-.1l3.4 1.05a1.45 1.45 0 0 1-.8 2.8l-2.7-.7"),
    P.d("M3 20h9.75l7.05-4.45a1.5 1.5 0 0 0-1.75-2.4l-4.3 2.6"),
  ];
  const palmFill = (h) => bands(h, palm, 2.75);
  const withPalm = (name, tags, object, objectArea) =>
    add({
      name,
      tags,
      stroke: [...palm, ...object],
      fill: (h) => h.union(palmFill(h), objectArea(h, 0.7)),
      secondary: (h) => objectArea(h, 0),
    });
  const coin = P.circle(13, 6.25, 3.5);
  withPalm("tip", ["tip", "tipping", "give coin", "打赏", "小费"], [coin], (h, g) => h.disc(13, 6.25, 3.5 + (g ? g + 0.3 : 0)));
  const heart = "M12.75 10.5s-4-2.3-4-5.2a2.1 2.1 0 0 1 4-1 2.1 2.1 0 0 1 4 1c0 2.9-4 5.2-4 5.2Z";
  withPalm("donation", ["donation", "donate", "charity", "support", "捐赠", "捐款", "支持"], [P.d(heart)], (h, g) =>
    g ? h.scaled(h.areaD(heart), 1.18, h.pt(12.75, 6.75)) : h.areaD(heart),
  );
  const star = rpolyD(
    Array.from({ length: 10 }, (_, i) => {
      const r = i % 2 === 0 ? 4.25 : 1.9;
      const a = ((-90 + i * 36) * Math.PI) / 180;
      return [12.75 + r * Math.cos(a), 6.5 + r * Math.sin(a)];
    }),
    0.5,
  );
  withPalm("sponsor", ["sponsor", "sponsorship", "backer", "patron", "赞助", "赞助商", "支持者"], [P.d(star)], (h, g) =>
    g ? h.scaled(h.areaD(star), 1.15, h.pt(12.75, 6.75)) : h.areaD(star),
  );
}

// ---------- super-chat (paid message) ----------
add(
  inside(
    base("message-square"),
    [P.d("M14.25 7.25H11a1.6 1.6 0 0 0 0 3.2h2a1.6 1.6 0 0 1 0 3.2H9.75"), P.line(12, 5.5, 12, 7.25), P.line(12, 13.65, 12, 15)],
    { name: "super-chat", tags: ["super chat", "paid message", "highlighted comment", "付费留言", "醒目留言", "超级留言"] },
  ),
);

// ---------- watch / save later ----------
add(withBadge(base("bookmark"), "clock", { name: "save-later", tags: ["save for later", "read later", "稍后保存", "稍后查看"] }));
add(withBadge(video, "clock", { name: "watch-later", tags: ["watch later", "queue video", "稍后观看", "待看"] }));

// =====================================================================
// §30 Playlist & Queue
// =====================================================================

// Playlist: track lines with a play triangle top-right, so badges stay readable bottom-right.
const playlist = {
  stroke: [P.line(3.5, 6, 12.5, 6), P.line(3.5, 11, 12.5, 11), P.line(3.5, 16, 10, 16), P.d(rpolyD([[16, 3.5], [21, 7], [16, 10.5]], 1))],
  fill: (h) =>
    h.union(bands(h, [P.line(3.5, 6, 12.5, 6), P.line(3.5, 11, 12.5, 11), P.line(3.5, 16, 10, 16)], 2.75), grown(h, [[16, 3.5], [21, 7], [16, 10.5]], 1)),
  secondary: (h) => h.areaD(rpolyD([[16, 3.5], [21, 7], [16, 10.5]], 1)),
};
add(withBadge(playlist, "edit", { name: "playlist-edit", tags: ["edit playlist", "编辑播放列表", "编辑歌单"] }));
add(withGlyph(playlist, G.pause, { name: "playlist-pause", tags: ["pause playlist", "暂停播放列表", "暂停歌单"] }));
add(withGlyph(playlist, G.repeat, { name: "playlist-repeat", tags: ["repeat playlist", "loop playlist", "循环播放列表", "列表循环"] }));
add(withBadge(playlist, "arrow-down", { name: "playlist-download", tags: ["download playlist", "offline playlist", "下载播放列表", "下载歌单"] }));
add(withBadge(playlist, "share", { name: "playlist-share", tags: ["share playlist", "分享播放列表", "分享歌单"] }));
add(withBadge(playlist, "lock", { name: "playlist-private", tags: ["private playlist", "私密播放列表", "私密歌单"] }));
add(withGlyph(playlist, G.globe, { name: "playlist-public", tags: ["public playlist", "公开播放列表", "公开歌单"] }));
add(withBadge(playlist, "clock", { name: "recently-played", tags: ["recently played", "play history", "最近播放", "播放历史"] }));

// ---------- queue (stacked cards) ----------
{
  const card = P.rect(2.5, 10, 14, 11, 2.5);
  const queue = add({
    name: "queue",
    tags: ["queue", "up next", "stack", "队列", "待播", "播放队列"],
    stroke: [card, P.d("M6 6.5h11a3 3 0 0 1 3 3V17"), P.d("M9.5 3H18a3.5 3.5 0 0 1 3.5 3.5V13")],
    fill: (h) =>
      h.union(
        h.rrect(1.75, 9.25, 15.5, 12.5, 3.25),
        h.band(P.d("M6 6.5h11a3 3 0 0 1 3 3V17"), 2.5),
        h.band(P.d("M9.5 3H18a3.5 3.5 0 0 1 3.5 3.5V13"), 2.5),
      ),
    secondary: (h) => h.rrect(2.5, 10, 14, 11, 2.5),
  });
  add(withBadge(queue, "plus", { name: "queue-add", tags: ["add to queue", "加入队列", "添加到待播"] }));
  add(withBadge(queue, "minus", { name: "queue-remove", tags: ["remove from queue", "移出队列", "移除待播"] }));
  add(withBadge(queue, "arrow-right", { name: "queue-next", tags: ["play next", "queue next", "下一个播放", "插播"] }));
  add(withBadge(queue, "x", { name: "queue-clear", tags: ["clear queue", "清空队列", "清空待播"] }));
}

// ---------- list family ----------
add(withGlyph(list, G.eye, { name: "watchlist", tags: ["watchlist", "to watch", "观看清单", "想看"] }));
add(withBadge(list, "star", { name: "favorites-list", tags: ["favorites", "favorite list", "收藏列表", "我的收藏"] }));
add(withBadge(list, "clock", { name: "history-list", tags: ["history", "watch history", "历史记录", "观看历史"] }));

// ---------- continue-watching (frame with play + partial progress) ----------
{
  const tri = [[10, 6.75], [14.5, 9.75], [10, 12.75]];
  const progress = P.line(6, 16, 11, 16);
  const knob = P.circle(12.5, 16, 1.5);
  add({
    name: "continue-watching",
    tags: ["continue watching", "resume", "in progress", "继续观看", "续播"],
    stroke: [P.rect(2.5, 3.5, 19, 17, 2.5), P.d(rpolyD(tri, 1)), progress, knob],
    fill: (h) => h.sub(h.rrect(1.75, 2.75, 20.5, 18.5, 3.25), grown(h, tri, 1, 0.9), h.band(progress, 1.75), h.disc(12.5, 16, 2.4)),
    secondary: (h) => h.rrect(2.5, 3.5, 19, 17, 2.5),
  });
}

// ---------- series / season / episode ----------
{
  const tri = [[9, 11], [13, 13.75], [9, 16.5]];
  add({
    name: "series",
    tags: ["series", "show", "tv series", "剧集", "系列", "连续剧"],
    stroke: [P.rect(2.5, 7.5, 15.5, 13, 2.5), P.d("M6 4h12.5a3 3 0 0 1 3 3v9.5"), P.d(rpolyD(tri, 0.8))],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 6.75, 17, 14.5, 3.25), grown(h, tri, 0.8, 0.9)), h.band(P.d("M6 4h12.5a3 3 0 0 1 3 3v9.5"), 2.5)),
    secondary: (h) => h.rrect(2.5, 7.5, 15.5, 13, 2.5),
  });
  const folder = base("folder");
  const ftri = [[10.5, 10.25], [14.75, 13], [10.5, 15.75]];
  add({
    name: "season",
    tags: ["season", "series season", "剧季", "第几季", "季"],
    stroke: [...folder.stroke, P.d(rpolyD(ftri, 0.8))],
    fill: (h) => h.sub(folder.fill(h), grown(h, ftri, 0.8, 0.9)),
    secondary: folder.secondary,
  });
  const etri = [[10.25, 5.5], [14.25, 8.25], [10.25, 11]];
  const lines = [P.line(2.5, 17.5, 21.5, 17.5), P.line(2.5, 21, 14, 21)];
  add({
    name: "episode",
    tags: ["episode", "ep", "installment", "单集", "剧集", "集"],
    stroke: [P.rect(2.5, 2.5, 19, 11.5, 2.5), P.d(rpolyD(etri, 0.8)), ...lines],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 1.75, 20.5, 13, 3.25), grown(h, etri, 0.8, 0.9)), bands(h, lines, 2.5)),
    secondary: (h) => h.rrect(2.5, 2.5, 19, 11.5, 2.5),
  });
}

// ---------- chapter (segmented timeline + marker) ----------
{
  const segs = [P.line(3, 18.5, 7.5, 18.5), P.line(10.5, 18.5, 13.5, 18.5), P.line(16.5, 18.5, 21, 18.5)];
  const marker = [[8.5, 3], [15.5, 3], [15.5, 10], [12, 13], [8.5, 10]];
  add({
    name: "chapter",
    tags: ["chapter", "section", "segment", "章节", "分段", "片段"],
    stroke: [...segs, P.d(rpolyD(marker, 1))],
    fill: (h) => h.union(bands(h, segs, 2.75), grown(h, marker, 1)),
    secondary: (h) => h.areaD(rpolyD(marker, 1)),
  });
}

// ---------- track-list / album-list / collection-list ----------
{
  const lines = [P.line(3.5, 6, 12.5, 6), P.line(3.5, 11, 12.5, 11), P.line(3.5, 16, 12.5, 16)];
  const note = [P.circle(16.75, 17, 2.25), P.poly([[19, 17], [19, 4.5], [21.5, 5.5]])];
  add({
    name: "track-list",
    tags: ["track list", "tracklist", "songs", "曲目", "曲目列表", "歌曲列表"],
    stroke: [...lines, ...note],
    fill: (h) => h.union(bands(h, lines, 2.75), h.disc(16.75, 17, 3.1), h.band(note[1], 2.75)),
    secondary: (h) => h.disc(16.75, 17, 2.25),
  });
  add({
    name: "album-list",
    tags: ["albums", "album list", "discography", "专辑列表", "专辑"],
    stroke: [P.rect(2.5, 7.5, 14, 14, 2.5), P.circle(9.5, 14.5, 3), P.dot(9.5, 14.5), P.d("M6 4h12a3 3 0 0 1 3 3v12")],
    fill: (h) =>
      h.union(h.sub(h.rrect(1.75, 6.75, 15.5, 15.5, 3.25), h.band(P.circle(9.5, 14.5, 3), 1.75)), h.band(P.d("M6 4h12a3 3 0 0 1 3 3v12"), 2.5)),
    secondary: (h) => h.rrect(2.5, 7.5, 14, 14, 2.5),
  });
  const thumbs = [P.rect(3, 3.5, 6, 6, 1.5), P.rect(3, 14.5, 6, 6, 1.5)];
  const rows = [P.line(12.5, 5, 21, 5), P.line(12.5, 8.5, 18, 8.5), P.line(12.5, 16, 21, 16), P.line(12.5, 19.5, 18, 19.5)];
  add({
    name: "collection-list",
    tags: ["collections", "collection list", "合集列表", "合集", "收藏夹"],
    stroke: [...thumbs, ...rows],
    fill: (h) => h.union(h.rrect(2.25, 2.75, 7.5, 7.5, 2.25), h.rrect(2.25, 13.75, 7.5, 7.5, 2.25), bands(h, rows, 2.75)),
    secondary: (h) => h.union(h.rrect(3, 3.5, 6, 6, 1.5), h.rrect(3, 14.5, 6, 6, 1.5)),
  });
}

// =====================================================================
// §31 Discovery
// =====================================================================
add(withBadge(mediaLibrary, "search", { name: "search-media", tags: ["search media", "find media", "搜索媒体", "媒体搜索"] }));
add(withBadge(video, "search", { name: "search-video", tags: ["search video", "find video", "搜索视频"] }));
add(withBadge(base("music"), "search", { name: "search-audio", tags: ["search audio", "search music", "搜索音频", "搜索音乐"] }));
add(withBadge(base("microphone"), "search", { name: "search-podcast", tags: ["search podcast", "find podcast", "搜索播客"] }));

// ---------- featured (frame + star) ----------
{
  const star = rpolyD(
    Array.from({ length: 10 }, (_, i) => {
      const r = i % 2 === 0 ? 4.5 : 2;
      const a = ((-90 + i * 36) * Math.PI) / 180;
      return [12 + r * Math.cos(a), 12.4 + r * Math.sin(a)];
    }),
    0.5,
  );
  add({
    name: "featured",
    tags: ["featured", "editor's pick", "highlight", "精选", "推荐位", "编辑推荐"],
    stroke: [P.rect(2.5, 3.5, 19, 17, 2.5), P.d(star)],
    fill: (h) => h.sub(h.rrect(1.75, 2.75, 20.5, 18.5, 3.25), h.scaled(h.areaD(star), 1.22, h.pt(12, 12.4))),
    secondary: (h) => h.rrect(2.5, 3.5, 19, 17, 2.5),
  });
}
add(withBadge(base("star"), "check", { name: "recommended", tags: ["recommended", "suggested", "推荐", "为你推荐"] }));
add(withGlyph(base("heart"), G.sparkle, { name: "for-you", tags: ["for you", "personal picks", "猜你喜欢", "为你推荐"] }));
add(withGlyph(video, G.sparkle, { name: "new-release", tags: ["new release", "just released", "新上线", "新发布", "新片"] }));
add(
  inside(base("message-square"), [P.line(10.5, 6, 9.5, 14), P.line(14.5, 6, 13.5, 14), P.line(7.5, 8.5, 16.75, 8.5), P.line(7.25, 11.5, 16.5, 11.5)], {
    name: "topic",
    tags: ["topic", "discussion topic", "thread", "话题", "主题", "讨论"],
  }),
);
add(withBadge(base("channel"), "search", { name: "channel-discover", tags: ["discover channels", "find channel", "发现频道", "频道推荐"] }));

// ---------- related / similar content ----------
{
  const a = P.rect(2.5, 2.5, 9, 9, 2);
  const b = P.rect(12.5, 12.5, 9, 9, 2);
  const link = P.d("M11.5 7h3a2.5 2.5 0 0 1 2.5 2.5v3");
  add({
    name: "related-content",
    tags: ["related", "related content", "linked", "相关内容", "关联内容"],
    stroke: [a, b, link],
    fill: (h) => h.union(h.rrect(1.75, 1.75, 10.5, 10.5, 2.75), h.rrect(11.75, 11.75, 10.5, 10.5, 2.75), h.band(link, 2.5)),
    secondary: (h) => h.union(h.rrect(2.5, 2.5, 9, 9, 2), h.rrect(12.5, 12.5, 9, 9, 2)),
  });
  const shapes = [P.circle(7, 12, 2), P.circle(17, 12, 2)];
  add({
    name: "similar-content",
    tags: ["similar", "more like this", "相似内容", "类似推荐"],
    stroke: [P.rect(2.5, 5.5, 9, 13, 2), P.rect(12.5, 5.5, 9, 13, 2), ...shapes],
    fill: (h) =>
      h.sub(h.union(h.rrect(1.75, 4.75, 10.5, 14.5, 2.75), h.rrect(11.75, 4.75, 10.5, 14.5, 2.75)), bands(h, shapes, 1.75)),
    secondary: (h) => h.union(h.rrect(2.5, 5.5, 9, 13, 2), h.rrect(12.5, 5.5, 9, 13, 2)),
  });
}

// ---------- browse (window of thumbnails) ----------
{
  const cells = [P.rect(6, 11, 5, 5.5, 1), P.rect(13, 11, 5, 5.5, 1)];
  add({
    name: "browse",
    tags: ["browse", "catalog", "gallery", "浏览", "逛逛", "目录"],
    stroke: [P.rect(2.5, 3.5, 19, 17, 2.5), P.line(2.5, 7.5, 21.5, 7.5), ...cells],
    fill: (h) =>
      h.sub(h.rrect(1.75, 2.75, 20.5, 18.5, 3.25), h.band(P.line(3, 7.75, 21, 7.75), 1.5), h.rrect(5.5, 10.5, 6, 6.5, 1.25), h.rrect(12.5, 10.5, 6, 6.5, 1.25)),
    secondary: (h) => h.rrect(2.5, 3.5, 19, 17, 2.5),
  });
}
add(withGlyph(user, G.sparkle, { name: "personalized", tags: ["personalized", "tailored", "个性化", "专属推荐"] }));

// =====================================================================
// §32 Channels & Creators
// =====================================================================
{
  const channel = base("channel");
  add(withBadge(channel, "plus", { name: "channel-add", tags: ["add channel", "create channel", "添加频道", "创建频道"] }));
  add(withBadge(channel, "edit", { name: "channel-edit", tags: ["edit channel", "编辑频道"] }));
  add(withBadge(channel, "check", { name: "channel-verified", tags: ["verified channel", "official channel", "认证频道", "官方频道"] }));
}

// ---------- creator (person + play) ----------
const playTop = [[15.5, 3.25], [21, 6.5], [15.5, 9.75]];
const creator = add({
  name: "creator",
  tags: ["creator", "content creator", "youtuber", "author", "创作者", "博主", "up主"],
  stroke: [P.circle(9, 8, 3.75), P.d("M2.5 20.5c.5-3.5 3.2-5.75 6.5-5.75s6 2.25 6.5 5.75"), P.d(rpolyD(playTop, 1))],
  fill: (h) =>
    h.union(
      h.disc(9, 8, 4.5),
      h.areaD("M1.75 20.25c.6-3.9 3.6-6.25 7.25-6.25s6.65 2.35 7.25 6.25a1 1 0 0 1-1 1.25H2.75a1 1 0 0 1-1-1.25Z"),
      grown(h, playTop, 1),
    ),
  secondary: (h) => h.union(h.disc(9, 8, 3.75), h.areaD(rpolyD(playTop, 1))),
});
add(withBadge(creator, "plus", { name: "creator-add", tags: ["add creator", "invite creator", "添加创作者"] }));
add(withBadge(creator, "check", { name: "creator-verified", tags: ["verified creator", "认证创作者", "认证博主"] }));
add(withBadge(creator, "search", { name: "creator-discover", tags: ["discover creators", "find creator", "发现创作者", "创作者推荐"] }));

// ---------- studio-profile (card with play + lines) ----------
{
  const tri = [[6.25, 9], [10.5, 12], [6.25, 15]];
  const lines = [P.line(13.5, 9.5, 18, 9.5), P.line(13.5, 14, 16.5, 14)];
  add({
    name: "studio-profile",
    tags: ["studio profile", "channel profile", "creator profile", "工作室主页", "频道主页"],
    stroke: [P.rect(2.5, 4.5, 19, 15, 2.5), P.d(rpolyD(tri, 0.8)), ...lines],
    fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), grown(h, tri, 0.8, 0.9), bands(h, lines, 1.75)),
    secondary: (h) => h.rrect(2.5, 4.5, 19, 15, 2.5),
  });
}
add(withGlyph(user, G.bell, { name: "subscriber", tags: ["subscriber", "subscribed user", "订阅者", "粉丝"] }));

// ---------- membership (card + crown) ----------
{
  const crown = [[6, 15], [5.25, 9.5], [8, 11.5], [9.75, 8.5], [11.5, 11.5], [14.25, 9.5], [13.5, 15]];
  const line = P.line(16.5, 10, 18.5, 10);
  add({
    name: "membership",
    tags: ["membership", "member card", "vip", "premium", "会员", "会员卡", "会员资格"],
    stroke: [P.rect(2.5, 4.5, 19, 15, 2.5), P.d(rpolyD(crown, 0.6)), line, P.line(16.5, 14, 18.5, 14)],
    fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), grown(h, crown, 0.6, 0.85), bands(h, [line, P.line(16.5, 14, 18.5, 14)], 1.75)),
    secondary: (h) => h.rrect(2.5, 4.5, 19, 15, 2.5),
  });
}
add(withGlyph(base("dashboard"), G.play, { name: "creator-dashboard", tags: ["creator dashboard", "creator center", "创作者中心", "创作者后台"] }));

// ---------- creator-studio (clapperboard) ----------
{
  const board = P.rect(3, 10, 18, 10.5, 2);
  const clap = [[3.2, 9.6], [19.7, 5.15], [18.85, 2.25], [3.35, 6.4]];
  const stripes = [P.line(8.25, 5.1, 9.6, 8.25), P.line(13.25, 3.75, 14.6, 6.9)];
  add({
    name: "creator-studio",
    tags: ["creator studio", "studio", "clapperboard", "production", "创作工作室", "场记板", "制作"],
    stroke: [board, P.d(rpolyD(clap, 0.8)), ...stripes],
    fill: (h) => h.union(h.rrect(2.25, 9.25, 19.5, 12, 2.75), h.sub(grown(h, clap, 0.8, 0.75), bands(h, stripes, 1.5))),
    secondary: (h) => h.rrect(3, 10, 18, 10.5, 2),
  });
}
add(withBadge(video, "arrow-up", { name: "upload-content", tags: ["upload video", "upload content", "上传内容", "上传视频"] }));
add(withGlyph(base("calendar"), G.play, { name: "scheduled-content", tags: ["scheduled", "scheduled release", "定时发布", "预约发布"] }));
add(withBadge(video, "edit", { name: "draft-content", tags: ["draft", "draft video", "草稿", "未发布内容"] }));
add(withGlyph(film, G.sparkle, { name: "premiere", tags: ["premiere", "debut", "first showing", "首映", "首播"] }));
add(withBadge(film, "dot", { name: "premiere-live", tags: ["live premiere", "premiere live", "首映直播", "直播首映"] }));

// ---------- collab (two people + plus) ----------
{
  const plus = [P.line(12, 6.5, 12, 9.5), P.line(10.5, 8, 13.5, 8)];
  const bodyA = P.d("M1.75 20a4.5 4.5 0 0 1 9 0");
  const bodyB = P.d("M13.25 20a4.5 4.5 0 0 1 9 0");
  add({
    name: "collab",
    tags: ["collab", "collaboration", "co-creation", "partner", "联名", "合作", "共创"],
    stroke: [P.circle(5.75, 8, 2.25), P.circle(18.25, 8, 2.25), bodyA, bodyB, ...plus],
    fill: (h) => h.union(h.disc(5.75, 8, 3), h.disc(18.25, 8, 3), h.areaD("M1 20.25a5.25 5.25 0 0 1 10.5 0Z"), h.areaD("M12.5 20.25a5.25 5.25 0 0 1 10.5 0Z"), bands(h, plus, 2.5)),
    secondary: (h) => h.union(h.disc(5.75, 8, 2.25), h.disc(18.25, 8, 2.25)),
  });
}
add(withGlyph(base("money"), G.play, { name: "creator-fund", tags: ["creator fund", "creator payout", "创作者基金", "创作激励"] }));
add(withGlyph(base("chart-line"), G.play, { name: "analytics-creator", tags: ["creator analytics", "channel analytics", "创作者数据", "频道分析"] }));
add(withGlyph(base("coin"), G.play, { name: "monetization-creator", tags: ["creator monetization", "creator earnings", "创作者变现", "创作收益"] }));

// =====================================================================
// §33 Rights & Licensing
// =====================================================================
const C = P.d("M14.5 9.5a3.5 3.5 0 1 0 0 5");
const copyright = add({
  name: "copyright",
  tags: ["copyright", "©", "rights reserved", "版权", "著作权"],
  stroke: [P.circle(12, 12, 9.25), C],
  fill: (h) => h.sub(h.disc(12, 12, 10), h.band(C, 1.75)),
  secondary: (h) => h.disc(12, 12, 9.25),
});
add(withBadge(copyright, "check", { name: "copyright-check", tags: ["copyright check", "rights cleared", "版权检测", "版权核验"] }));
add(withBadge(copyright, "alert", { name: "copyright-warning", tags: ["copyright warning", "infringement warning", "版权警告", "侵权提醒"] }));
add(withGlyph(copyright, G.flag, { name: "copyright-claim", tags: ["copyright claim", "rights claim", "版权申诉", "版权声明"] }));
add(withBadge(copyright, "x", { name: "copyright-strike", tags: ["copyright strike", "takedown", "版权警告处罚", "版权下架"] }));
add(withBadge(copyright, "settings", { name: "rights-managed", tags: ["rights managed", "rm license", "版权管理", "授权管理"] }));
add(withSlash(copyright, { name: "public-domain", tags: ["public domain", "no copyright", "公有领域", "无版权"] }));
{
  const shieldD = base("shield").stroke[0].d;
  const c = P.d("M14.25 9.25a3.25 3.25 0 1 0 0 4.75");
  add({
    name: "rights",
    tags: ["rights", "media rights", "protected", "权利", "版权保护", "权益"],
    stroke: [P.d(shieldD), c],
    fill: (h) => h.sub(h.scaled(h.areaD(shieldD), 1.085, h.pt(12, 12)), h.band(c, 1.75)),
    secondary: (h) => h.areaD(shieldD),
  });
  const play = [[10.25, 8.5], [15, 11.5], [10.25, 14.5]];
  const drm = add({
    name: "drm",
    tags: ["drm", "digital rights management", "protected media", "数字版权保护", "版权保护"],
    stroke: [P.d(shieldD), P.d(rpolyD(play, 0.8))],
    fill: (h) => h.sub(h.scaled(h.areaD(shieldD), 1.085, h.pt(12, 12)), grown(h, play, 0.8, 0.9)),
    secondary: (h) => h.areaD(shieldD),
  });
  add(withBadge(drm, "lock", { name: "drm-lock", tags: ["drm locked", "protected", "版权锁定", "加密保护"] }));
  add(withBadge(drm, "unlock", { name: "drm-unlock", tags: ["drm unlocked", "unprotected", "解除保护", "版权解锁"] }));
}
add(withBadge(license, "plus", { name: "license-add", tags: ["add license", "new license", "添加授权", "新增许可"] }));
add(withBadge(license, "clock", { name: "license-expired", tags: ["license expired", "expired license", "授权过期", "许可到期"] }));
add(withBadge(license, "check", { name: "usage-rights", tags: ["usage rights", "licensed use", "使用权", "授权使用"] }));
add(withGlyph(license, G.key, { name: "license-key", tags: ["license key", "activation key", "serial", "授权码", "许可证密钥"] }));

// ---------- creative-commons / attribution ----------
{
  const cs = [P.d("M10.5 9.75a2.5 2.5 0 1 0 0 4.5"), P.d("M16.75 9.75a2.5 2.5 0 1 0 0 4.5")];
  add({
    name: "creative-commons",
    tags: ["creative commons", "cc", "open license", "知识共享", "CC 协议"],
    stroke: [P.circle(12, 12, 9.25), ...cs],
    fill: (h) => h.sub(h.disc(12, 12, 10), bands(h, cs, 1.75)),
    secondary: (h) => h.disc(12, 12, 9.25),
  });
  const figure = rpolyD([[9.5, 10.5], [14.5, 10.5], [14.5, 14.25], [13.25, 14.25], [13.25, 17.5], [10.75, 17.5], [10.75, 14.25], [9.5, 14.25]], 0.5);
  add({
    name: "attribution",
    tags: ["attribution", "credit", "by", "署名", "归属", "注明出处"],
    stroke: [P.circle(12, 12, 9.25), P.circle(12, 7.25, 1.25), P.d(figure)],
    fill: (h) => h.sub(h.disc(12, 12, 10), h.disc(12, 7.25, 1.6), h.scaled(h.areaD(figure), 1.12, h.pt(12, 14))),
    secondary: (h) => h.disc(12, 12, 9.25),
  });
}
add(withGlyph(base("file"), G.user, { name: "model-release", tags: ["model release", "portrait release", "肖像授权", "模特授权书"] }));
add(withGlyph(base("file"), G.home, { name: "property-release", tags: ["property release", "location release", "物业授权", "场地授权书"] }));
add(withGlyph(domain, G.copyright, { name: "territory-rights", tags: ["territory rights", "regional rights", "geo rights", "地区版权", "区域授权"] }));
add(withGlyph(base("music"), G.copyright, { name: "music-rights", tags: ["music rights", "music license", "音乐版权"] }));
add(withGlyph(video, G.note, { name: "sync-license", tags: ["sync license", "synchronization", "music in video", "同步授权", "配乐授权"] }));
{
  const disc = {
    stroke: [P.circle(12, 12, 9.25), P.circle(12, 12, 2.75), P.d("M6.5 12a5.5 5.5 0 0 1 5.5-5.5")],
    fill: (h) => h.sub(h.disc(12, 12, 10), h.band(P.circle(12, 12, 2.75), 1.75), h.band(P.d("M6.5 12a5.5 5.5 0 0 1 5.5-5.5"), 1.5)),
    secondary: (h) => h.disc(12, 12, 9.25),
  };
  add(withGlyph(disc, G.copyright, { name: "master-rights", tags: ["master rights", "master recording", "母带版权", "录音版权"] }));
}
add(withGlyph(base("book"), G.copyright, { name: "publishing-rights", tags: ["publishing rights", "publishing", "出版权", "发行权"] }));
add(withGlyph(base("money"), G.copyright, { name: "royalty", tags: ["royalty", "royalties", "license fee", "版税", "版权费"] }));
add(withGlyph(base("fingerprint"), G.play, { name: "content-id", tags: ["content id", "media fingerprint", "content match", "内容识别", "内容指纹"] }));
add(withGlyph(user, G.copyright, { name: "rights-holder", tags: ["rights holder", "copyright owner", "版权方", "权利人"] }));

// ---------- watermark (frame + droplet) ----------
{
  const drop = "M12 6c2.1 2.4 3.5 4.2 3.5 6a3.5 3.5 0 0 1-7 0c0-1.8 1.4-3.6 3.5-6Z";
  const watermark = add({
    name: "watermark",
    tags: ["watermark", "overlay mark", "水印"],
    stroke: [P.rect(2.5, 3.5, 19, 17, 2.5), P.d(drop)],
    fill: (h) => h.sub(h.rrect(1.75, 2.75, 20.5, 18.5, 3.25), h.scaled(h.areaD(drop), 1.25, h.pt(12, 11.75))),
    secondary: (h) => h.rrect(2.5, 3.5, 19, 17, 2.5),
  });
  add(withSlash(watermark, { name: "watermark-remove", tags: ["remove watermark", "去水印", "移除水印"] }));
  add(withBadge(watermark, "shield", { name: "watermark-security", tags: ["security watermark", "protective watermark", "防伪水印", "安全水印"] }));
  add(withBadge(watermark, "search", { name: "forensic-watermark", tags: ["forensic watermark", "trace leak", "溯源水印", "取证水印"] }));
}

// ---------- age-restriction (18 in a rounded frame) ----------
{
  const one = P.poly([[6.5, 9.75], [8.5, 8], [8.5, 16]]);
  const eight = [P.d("M14.5 8a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 1 0 0-3.8Z"), P.d("M14.5 11.8a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 1 0 0-4.2Z")];
  add({
    name: "age-restriction",
    tags: ["age restriction", "18+", "adult", "mature", "年龄限制", "未成年人禁止", "成人内容"],
    stroke: [P.rect(2.5, 3.5, 19, 17, 3), one, ...eight],
    fill: (h) => h.sub(h.rrect(1.75, 2.75, 20.5, 18.5, 3.75), bands(h, [one, ...eight], 1.75)),
    secondary: (h) => h.rrect(2.5, 3.5, 19, 17, 3),
  });
}

// =====================================================================
// §34 DRM & Security
// =====================================================================
add(withBadge(film, "lock", { name: "encrypted-media", tags: ["encrypted media", "encrypted video", "加密媒体", "加密视频"] }));
add(withBadge(film, "unlock", { name: "decryption", tags: ["decrypt", "decryption", "解密"] }));
add(withBadge(base("broadcast"), "lock", { name: "secure-stream", tags: ["secure stream", "encrypted stream", "安全推流", "加密直播"] }));
add(withBadge(download, "lock", { name: "secure-download", tags: ["secure download", "protected download", "安全下载", "加密下载"] }));
add(withBadge(download, "shield", { name: "download-protection", tags: ["download protection", "prevent download", "下载保护", "防下载"] }));
add(withBadge(domain, "check", { name: "geo-allow", tags: ["geo allow", "allowed region", "允许地区", "地区白名单"] }));
add(withGlyph(base("device"), G.block, { name: "device-limit", tags: ["device limit", "max devices", "设备数量限制", "设备上限"] }));
add(withSlash(base("capture"), { name: "screen-capture-block", tags: ["block screenshot", "no screen recording", "禁止截屏", "防录屏"] }));
add(withBadge(film, "shield", { name: "anti-piracy", tags: ["anti piracy", "piracy protection", "反盗版", "防盗版"] }));
add(withBadge(film, "alert", { name: "piracy-warning", tags: ["piracy warning", "pirated content", "盗版警告", "盗版提示"] }));
add(withBadge(video, "lock", { name: "secure-player", tags: ["secure player", "protected player", "安全播放器", "加密播放"] }));
add(withBadge(base("link"), "edit", { name: "signed-url", tags: ["signed url", "signed link", "presigned url", "签名链接", "签名地址"] }));
add(withBadge(base("app-window"), "clock", { name: "session", tags: ["session", "playback session", "会话", "登录会话"] }));

// ---------- parental-control (adult + child + shield) ----------
{
  const adult = [P.circle(8, 6.5, 2.75), P.d("M2.5 19.5v-1a5.5 5.5 0 0 1 11 0v1")];
  const child = [P.circle(16, 8.5, 2), P.d("M13 14.25a3.4 3.4 0 0 1 6.25-.6")];
  const parent = {
    stroke: [...adult, ...child],
    fill: (h) =>
      h.union(
        h.disc(8, 6.5, 3.5),
        h.areaD("M1.75 19.25v-.75a6.25 6.25 0 0 1 12.5 0v.75a1 1 0 0 1-1 1H2.75a1 1 0 0 1-1-1Z"),
        h.disc(16, 8.5, 2.75),
        h.band(child[1], 2.5),
      ),
    secondary: (h) => h.union(h.disc(8, 6.5, 2.75), h.disc(16, 8.5, 2)),
  };
  add(withBadge(parent, "shield", { name: "parental-control", tags: ["parental control", "kids mode", "family safety", "家长控制", "青少年模式", "儿童模式"] }));
}

// ---------- pin-code (keypad) ----------
{
  const dots = [];
  for (const y of [5, 10, 15]) for (const x of [6, 12, 18]) dots.push([x, y]);
  dots.push([12, 20]);
  add({
    name: "pin-code",
    tags: ["pin", "pin code", "passcode", "keypad", "PIN 码", "密码", "数字密码"],
    stroke: dots.map(([x, y]) => P.dot(x, y, 0.6)),
    fill: (h) => h.union(dots.map(([x, y]) => h.disc(x, y, 2))),
    secondary: (h) => h.union(dots.map(([x, y]) => h.disc(x, y, 2.5))),
  });
}
add(withBadge(base("content"), "lock", { name: "content-lock", tags: ["content lock", "locked content", "内容锁定", "付费内容"] }));
add(withBadge(mediaLibrary, "lock", { name: "private-media", tags: ["private media", "private", "私密媒体", "仅自己可见"] }));
add(withGlyph(mediaLibrary, G.globe, { name: "public-media", tags: ["public media", "public", "公开媒体", "公开可见"] }));

// Synonyms resolve to an existing drawing rather than a second copy.
const aliases = {
  // Drawn identically to `vpn`, so these names alias it.
  vpn: ["region-lock"],
  // Drawn identically to `image-search`, so these names alias it.
  "image-search": ["search-image"],
  // Drawn identically to `watch-time`, so these names alias it.
  "watch-time": ["recently-watched"],
  like: ["like-filled"],
  heart: ["heart-filled"],
  repeat: ["repost"],
  "user-add": ["follow"],
  "user-remove": ["unfollow"],
  "notification-add": ["subscribe"],
  "users-three": ["community"],
  "queue-next": ["up-next"],
  compass: ["discover", "explore"],
  growth: ["trending"],
  hot: ["popular"],
  ranking: ["top-chart"],
  category: ["genres"],
  topic: ["topics"],
  "grid-2": ["grid-view"],
  list: ["list-view"],
  "user-heart": ["follower", "fan"],
  publish: ["publish-content"],
  deal: ["brand-partnership"],
  sponsor: ["sponsorship"],
  "file-contract": ["release-form"],
  "territory-rights": ["geo-rights"],
  royalty: ["royalties"],
  "content-id": ["fingerprint-media"],
  "user-star": ["ownership"],
  expired: ["expiry", "expiration"],
  restricted: ["restriction"],
  key: ["access-token"],
  drm: ["widevine", "fairplay", "playready"],
  "device-check": ["device-auth"],
  "user-shield": ["account-auth"],
};

module.exports = { defs, aliases };
