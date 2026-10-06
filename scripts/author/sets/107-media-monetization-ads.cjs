// Set 107: Media — Monetization & Ads (§35), Accessibility (§36), Language & Localization (§37),
// AI Media (§38), Generative Media (§39) of docs/media-icon-library.md.
//
// Families share one construction so they read as a set:
// - AI variants put the `ai` sparkle in the bottom-right badge zone of an existing base;
//   "generate-X" is the same drawing as "ai-X", so it is an alias.
// - Localized variants put a small globe in the badge zone; translation variants use a compact
//   "A 文" pair that leaves the badge zone free.
// - X-to-Y conversions are two boxes (source top-left, result bottom-right) joined by an arrow.
// Synonyms are aliases (see bottom); only distinct concepts are drawn.
const fs = require("node:fs");
const path = require("node:path");
const { P, h: H, rpolyD, clipPrims, rotateDef, withBadge, withSlash } = require("../lib.cjs");

const MEDIA = ["media"];

// Bases from the core and system sets (never from other media sets, which build in parallel).
let baseDefs;
const base = (name) => {
  baseDefs ??= [
    ...(require("../icons.cjs").defs ?? require("../icons.cjs")),
    ...fs
      .readdirSync(__dirname)
      .filter((f) => /^\d+-.*\.cjs$/.test(f) && parseInt(f, 10) < 100)
      .sort()
      .flatMap((f) => {
        const mod = require(path.join(__dirname, f));
        return Array.isArray(mod) ? mod : mod.defs;
      }),
  ];
  const def = baseDefs.find((d) => d.name === name);
  if (!def) throw new Error(`base ${name} not found`);
  return def;
};

const defs = [];
const add = (def) => {
  defs.push({ categories: MEDIA, ...def });
  return defs[defs.length - 1];
};
const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));
/** Rounded polygon grown by `g` (fill silhouettes). */
const grown = (h, pts, r, g = 0.75) => h.union(h.areaD(rpolyD(pts, r)), h.band(P.poly(pts, true), g * 2));
const mirrorX = (pts) => pts.map(([x, y]) => [24 - x, y]);

/** 4-point sparkle, same construction as the `ai` family (set 83). */
const sparkle = (cx, cy, R) => {
  const k = R * 0.18;
  return `M${cx} ${cy - R}Q${cx + k} ${cy - k} ${cx + R} ${cy}Q${cx + k} ${cy + k} ${cx} ${cy + R}Q${cx - k} ${cy + k} ${cx - R} ${cy}Q${cx - k} ${cy - k} ${cx} ${cy - R}Z`;
};
const sparkleSolid = (h, cx, cy, R, s = 1.2) => h.scaled(h.areaD(sparkle(cx, cy, R)), s, h.pt(cx, cy));
const sparkleHole = (h, cx, cy, R) => h.union(h.areaD(sparkle(cx, cy, R)), h.band(P.d(sparkle(cx, cy, R)), 1.75));

/** Custom glyph in the bottom-right badge zone (same knockout as withBadge). */
function withGlyph(baseDef, glyph, overrides) {
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(baseDef.stroke, knock), ...glyph.stroke];
  knock.remove();
  return {
    ...baseDef,
    categories: MEDIA,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(baseDef.fill(h), h.disc(18, 18, 6)), glyph.fill ? glyph.fill(h) : bands(h, glyph.stroke, 2.5)),
    secondary: (h) => h.sub(baseDef.secondary(h), h.disc(18, 18, 5.5)),
  };
}
const badge = (baseDef, name, overrides) => withBadge(baseDef, name, { categories: MEDIA, ...overrides });

// ---------- badge-zone glyphs (around 18, 18) ----------
const G = {
  sparkle: { stroke: [P.d(sparkle(18, 18, 3.75))], fill: (h) => sparkleSolid(h, 18, 18, 3.75, 1.25) },
  // "$": an S with short bar ends; reads as money where a tiny coin reads as "0".
  coin: {
    stroke: [
      P.d("M20.5 15.6c-.45-.7-1.35-1.1-2.45-1.1-1.45 0-2.55.75-2.55 1.8 0 2.55 5.25 1.6 5.25 4 0 1.05-1.1 1.8-2.6 1.8-1.15 0-2.15-.45-2.65-1.25"),
      P.line(18, 13, 18, 14.5),
      P.line(18, 21.75, 18, 22.5),
    ],
  },
  // Ring + equator + narrow meridian: the full lens closes up into a "0" at this size.
  globe: {
    stroke: [P.circle(18, 18, 3.75), P.line(14.25, 18, 21.75, 18), P.d("M18 14.25c-1.2 2.1-1.2 5.4 0 7.5c1.2-2.1 1.2-5.4 0-7.5Z")],
    fill: (h) => h.sub(h.disc(18, 18, 4.9), h.band(P.line(13, 18, 23, 18), 1.1), h.band(P.d("M18 14.25c-1.2 2.1-1.2 5.4 0 7.5c1.2-2.1 1.2-5.4 0-7.5Z"), 1.1)),
  },
  letterA: { stroke: [P.poly([[15, 21.5], [18, 14.25], [21, 21.5]]), P.line(16.1, 19, 19.9, 19)] },
  mic: { stroke: [P.rect(16.25, 13.75, 3.5, 5.25, 1.75), P.d("M14.75 18a3.25 3.25 0 0 0 6.5 0"), P.line(18, 21.25, 18, 22)] },
  person: {
    stroke: [P.dot(18, 14, 0.6), P.poly([[15, 16.25], [18, 16.75], [21, 16.25]]), P.line(18, 16.75, 18, 19), P.poly([[16, 21.75], [18, 19], [20, 21.75]])],
  },
  user: { stroke: [P.circle(18, 16, 1.75), P.d("M14.75 21.75a3.25 3.25 0 0 1 6.5 0")] },
  target: { stroke: [P.circle(18, 18, 3.5), P.dot(18, 18, 0.5)] },
  pin: { stroke: [P.d("M18 22s-3.25-2.9-3.25-5.25a3.25 3.25 0 0 1 6.5 0C21.25 19.1 18 22 18 22Z"), P.dot(18, 16.75, 0.4)] },
  drop: { stroke: [P.d("M18 14c1.6 1.9 3 3.5 3 5.1a3 3 0 0 1-6 0c0-1.6 1.4-3.2 3-5.1Z")] },
  T: { stroke: [P.line(14.75, 15, 21.25, 15), P.line(18, 15, 18, 21.5)] },
  speakerX: {
    stroke: [
      P.d(rpolyD([[13.5, 16.5], [15, 16.5], [17, 14.75], [17, 21.25], [15, 19.5], [13.5, 19.5]], 0.5)),
      P.line(19, 16.5, 22, 19.5),
      P.line(22, 16.5, 19, 19.5),
    ],
  },
  speakerWave: {
    stroke: [
      P.d(rpolyD([[13.5, 16.5], [15, 16.5], [17, 14.75], [17, 21.25], [15, 19.5], [13.5, 19.5]], 0.5)),
      P.d("M19.5 15.75a3 3 0 0 1 0 4.5"),
    ],
  },
  ring: { stroke: [P.d("M18 14.5a3.5 3.5 0 1 1-3.5 3.5"), P.dot(18, 18, 0.5)] },
  swap: {
    stroke: [
      P.d("M14.75 17a3.25 3.25 0 0 1 5.75-1.75"),
      P.poly([[20.75, 13.5], [20.75, 15.5], [18.75, 15.5]]),
      P.d("M21.25 19a3.25 3.25 0 0 1-5.75 1.75"),
      P.poly([[15.25, 22.5], [15.25, 20.5], [17.25, 20.5]]),
    ],
  },
};
const withSparkle = (baseDef, overrides) => withGlyph(baseDef, G.sparkle, overrides);

// Shared bases used by several glyph variants below.
const video = base("video");
const subtitle = base("subtitle");
const image = base("image");
const domain = base("domain");

// =====================================================================
// 35. Monetization & Ads
// =====================================================================

// ---------- monetization: coin with a play mark ----------
{
  // Coin = outer rim + inner ring; the play mark sits on its face.
  const tri = [[10.75, 9.5], [14.5, 12], [10.75, 14.5]];
  add({
    name: "monetization",
    tags: ["monetization", "monetize", "creator revenue", "video income", "变现", "商业化", "内容变现"],
    stroke: [P.circle(12, 12, 9), P.circle(12, 12, 5.75), P.d(rpolyD(tri, 0.75))],
    fill: (h) => h.sub(h.disc(12, 12, 9.75), h.band(P.circle(12, 12, 5.75), 1.5), grown(h, tri, 0.75, 0.75)),
    secondary: (h) => h.disc(12, 12, 9),
  });
}

// ---------- payout: wallet + arrow up (income is wallet + arrow down) ----------

// ---------- content access: video + lock / unlock / clock / coin ----------
add(badge(video, "unlock", { name: "free-content", tags: ["free content", "free to watch", "unlocked", "免费内容", "免费观看"] }));
add(withGlyph(video, G.coin, { name: "paid-content", tags: ["paid content", "buy content", "pay per view", "purchase video", "付费内容", "购买内容", "单片付费"] }));

// ---------- ad rolls: player + timeline with the ad block at start / middle / end ----------
{
  const screen = P.rect(2.5, 3, 19, 13, 2.5);
  const tri = [[10, 6.75], [14.5, 9.5], [10, 12.25]];
  const roll = (name, tags, blockX, track) => {
    const block = P.rect(blockX, 18.25, 5.5, 3.5, 1.25);
    add({
      name,
      tags,
      stroke: [screen, P.d(rpolyD(tri, 0.75)), block, ...track],
      fill: (h) =>
        h.union(
          h.sub(h.rrect(1.75, 2.25, 20.5, 14.5, 3.25), grown(h, tri, 0.75, 0.9)),
          h.rrect(blockX - 0.75, 17.5, 7, 5, 1.75),
          bands(h, track, 2.75),
        ),
      secondary: (h) => h.union(h.rrect(2.5, 3, 19, 13, 2.5), h.rrect(blockX, 18.25, 5.5, 3.5, 1.25)),
    });
  };
  roll("pre-roll", ["pre-roll", "preroll ad", "ad before video", "前贴片广告", "片头广告"], 2.5, [P.line(10.5, 20, 21, 20)]);
  roll("mid-roll", ["mid-roll", "ad break", "midroll ad", "中插广告", "插播广告", "广告时段"], 9.25, [P.line(3, 20, 7.25, 20), P.line(16.75, 20, 21, 20)]);
  roll("post-roll", ["post-roll", "postroll ad", "ad after video", "后贴片广告", "片尾广告"], 16, [P.line(3, 20, 13.5, 20)]);
}

// ---------- ad variants: compact "AD" frame that keeps the badge zone free ----------
const adFrame = (() => {
  const A = [P.poly([[5.5, 13], [7.5, 7], [9.5, 13]]), P.line(6.2, 11, 8.8, 11)];
  const D = P.d("M12 7v6h1a3 3 0 0 0 0-6Z");
  return {
    stroke: [P.rect(2.5, 4, 19, 15, 2.5), ...A, D],
    fill: (h) => h.sub(h.rrect(1.75, 3.25, 20.5, 16.5, 3.25), bands(h, A, 1.75), h.band(D, 1.75)),
    secondary: (h) => h.rrect(2.5, 4, 19, 15, 2.5),
  };
})();
add(badge(adFrame, "clock", { name: "bumper-ad", tags: ["bumper ad", "short ad", "6 second ad", "导视广告", "短广告"] }));
add(badge(adFrame, "settings", { name: "ad-settings", tags: ["ad settings", "ad preferences", "广告设置", "广告偏好"] }));
add(withGlyph(adFrame, G.target, { name: "ad-targeting", tags: ["ad targeting", "audience targeting", "广告定向", "精准投放"] }));
add(withGlyph(adFrame, G.ring, { name: "ad-countdown", tags: ["ad countdown", "ad timer", "skip in", "广告倒计时"] }));

// ---------- ad-inventory: stacked ad frames ----------
{
  const A = [P.poly([[5.5, 17], [7.5, 11], [9.5, 17]]), P.line(6.2, 15, 8.8, 15)];
  const D = P.d("M12 11v6h1a3 3 0 0 0 0-6Z");
  const back = P.d("M6 3.5h13a2.5 2.5 0 0 1 2.5 2.5v10");
  add({
    name: "ad-inventory",
    tags: ["ad inventory", "ad slots", "ad space", "广告库存", "广告位"],
    stroke: [P.rect(2.5, 7, 16, 13.5, 2.5), ...A, D, back],
    fill: (h) =>
      h.union(h.sub(h.rrect(1.75, 6.25, 17.5, 15, 3.25), bands(h, A, 1.75), h.band(D, 1.75)), h.band(back, 2.75)),
    secondary: (h) => h.rrect(2.5, 7, 16, 13.5, 2.5),
  });
}

// ---------- display-ad: browser window with a banner ----------
{
  const banner = P.rect(6, 11.5, 12, 5.5, 1.25);
  const bar = P.line(2.5, 8, 21.5, 8);
  add({
    name: "display-ad",
    tags: ["display ad", "banner ad", "web ad", "展示广告", "横幅广告", "Banner"],
    stroke: [P.rect(2.5, 3.5, 19, 17, 2.5), bar, banner],
    fill: (h) => h.sub(h.rrect(1.75, 2.75, 20.5, 18.5, 3.25), h.band(P.line(1, 8, 23, 8), 1.5), h.band(banner, 1.5)),
    secondary: (h) => h.rrect(6, 11.5, 12, 5.5, 1.25),
  });
}

// ---------- overlay-ad: player with a banner over the lower third ----------
{
  const tri = [[10.5, 7.25], [14.25, 9.5], [10.5, 11.75]];
  const banner = P.rect(5.5, 13.5, 13, 3.5, 1.25);
  add({
    name: "overlay-ad",
    tags: ["overlay ad", "in-video banner", "叠加广告", "浮层广告", "视频浮层"],
    stroke: [P.rect(2.5, 4, 19, 16, 2.5), P.d(rpolyD(tri, 0.75)), banner],
    fill: (h) => h.sub(h.rrect(1.75, 3.25, 20.5, 17.5, 3.25), grown(h, tri, 0.75, 0.9), h.band(banner, 1.5)),
    secondary: (h) => h.rrect(5.5, 13.5, 13, 3.5, 1.25),
  });
}

add(withGlyph(base("tag"), G.coin, { name: "sponsored", tags: ["sponsored", "sponsor", "paid promotion", "赞助", "赞助内容", "推广"] }));

// ---------- product-placement: shopping bag inside the frame ----------
{
  const hex = [[12, 7.75], [16, 9.9], [16, 14.35], [12, 16.5], [8, 14.35], [8, 9.9]];
  const cube = [P.d(rpolyD(hex, 0.6)), P.poly([[8, 9.9], [12, 12.1], [16, 9.9]]), P.line(12, 12.1, 12, 16.5)];
  add({
    name: "product-placement",
    tags: ["product placement", "in-video product", "shoppable video", "植入广告", "产品植入"],
    stroke: [P.rect(2.5, 3.5, 19, 17, 2.5), ...cube],
    fill: (h) => h.sub(h.rrect(1.75, 2.75, 20.5, 18.5, 3.25), bands(h, cube, 1.5)),
    secondary: (h) => h.areaD(rpolyD(hex, 0.6)),
  });
}

// ---------- ad-marker: flag on a timeline ----------
{
  const flag = rpolyD([[8.5, 3.5], [15.5, 3.5], [15.5, 10.5], [12, 13.5], [8.5, 10.5]], 1.25);
  const stem = P.line(12, 16, 12, 21);
  const track = P.line(3, 18.5, 21, 18.5);
  add({
    name: "ad-marker",
    tags: ["ad marker", "ad cue", "ad insertion point", "广告标记", "广告点位"],
    stroke: [P.d(flag), stem, track],
    fill: (h) => h.union(h.scaled(h.areaD(flag), 1.15, h.pt(12, 8)), bands(h, [stem, track], 2.75)),
    secondary: (h) => h.areaD(flag),
  });
}

// ---------- skip-ad: button with label + skip-next mark ----------
{
  const tri = [[13.5, 9.5], [16.75, 12], [13.5, 14.5]];
  const bar = P.line(18, 9.5, 18, 14.5);
  const label = P.line(6, 12, 9.5, 12);
  add({
    name: "skip-ad",
    tags: ["skip ad", "skip", "skip button", "跳过广告", "跳过"],
    stroke: [P.rect(2.5, 6.5, 19, 11, 3), label, P.d(rpolyD(tri, 0.75)), bar],
    fill: (h) =>
      h.sub(h.rrect(1.75, 5.75, 20.5, 12.5, 3.75), h.band(label, 1.75), grown(h, tri, 0.75, 0.75), h.band(bar, 1.75)),
    secondary: (h) => h.rrect(2.5, 6.5, 19, 11, 3),
  });
}

// ---------- pricing models: impression (eye) / click (cursor) / view (play) + coin ----------
add(withGlyph(base("eye"), G.coin, { name: "cpm", tags: ["cpm", "cost per mille", "cost per thousand impressions", "千次展示成本", "CPM"] }));
{
  const cursor = rpolyD([[4, 3], [16, 9.5], [10.5, 11], [8, 16.5]], 1);
  const cursorDef = {
    stroke: [P.d(cursor)],
    fill: (h) => h.union(h.areaD(cursor), h.band(P.d(cursor), 2.5)),
    secondary: (h) => h.areaD(cursor),
  };
  add(withGlyph(cursorDef, G.coin, { name: "cpc", tags: ["cpc", "cost per click", "pay per click", "点击成本", "CPC"] }));
}
{
  const tri = [[9.5, 8], [14.5, 11], [9.5, 14]];
  const playCircle = {
    stroke: [P.circle(11.5, 11, 8.5), P.d(rpolyD(tri, 0.75))],
    fill: (h) => h.sub(h.disc(11.5, 11, 9.25), grown(h, tri, 0.75, 0.9)),
    secondary: (h) => h.disc(11.5, 11, 8.5),
  };
  add(withGlyph(playCircle, G.coin, { name: "cpv", tags: ["cpv", "cost per view", "pay per view ad", "单次观看成本", "CPV"] }));
}
add(withGlyph(base("chart-pie"), G.coin, { name: "revenue-share", tags: ["revenue share", "rev share", "split revenue", "分成", "收益分成", "收入分配"] }));

// =====================================================================
// 36. Accessibility
// =====================================================================

// ---------- accessibility: universal access figure in a circle ----------
{
  const figure = [P.poly([[7.5, 10], [12, 11], [16.5, 10]]), P.line(12, 11, 12, 14), P.poly([[9.5, 18], [12, 14], [14.5, 18]])];
  add({
    name: "accessibility",
    tags: ["accessibility", "a11y", "universal access", "无障碍", "辅助功能", "可访问性"],
    stroke: [P.circle(12, 12, 9.25), P.dot(12, 7, 0.6), ...figure],
    fill: (h) => h.sub(h.disc(12, 12, 10), bands(h, figure, 1.75), h.disc(12, 7, 1.6)),
    secondary: (h) => h.disc(12, 12, 9.25),
  });
}

// ---------- audio-description: "AD" + sound waves ----------
{
  const A = [P.poly([[2.5, 17], [5.25, 7], [8, 17]]), P.line(3.55, 13.5, 6.95, 13.5)];
  const D = P.d("M10.5 7v10h.75a5 5 0 0 0 0-10Z");
  const waves = [P.d("M17.75 9.5a3.5 3.5 0 0 1 0 5"), P.d("M20.25 7a7 7 0 0 1 0 10")];
  add({
    name: "audio-description",
    tags: ["audio description", "described video", "descriptive audio", "口述影像", "音频描述", "无障碍音轨"],
    stroke: [...A, D, ...waves],
    fill: (h) => bands(h, [...A, D, ...waves], 3),
    secondary: (h) => h.areaD("M10.5 7v10h.75a5 5 0 0 0 0-10Z"),
  });
}

// ---------- sign-language: raised open hand ----------
{
  const fingers = [
    P.d("M8 13V6.5a1.75 1.75 0 0 1 3.5 0V11"),
    P.d("M11.5 11V4.75a1.75 1.75 0 0 1 3.5 0V11"),
    P.d("M15 11V6.5a1.75 1.75 0 0 1 3.5 0v7"),
  ];
  const palm = P.d("M18.5 13.5c0 4.6-2.75 7.5-6.5 7.5c-2.5 0-4-.9-5.3-2.4l-3.2-3.9a1.6 1.6 0 0 1 2.4-2.1L8 14.5V13");
  const palmArea = "M8 12L18.5 11V14C18.5 18 16 21 12 21C9.5 21 8 20 6.7 18.6L5 16.5L8 15Z";
  add({
    name: "sign-language",
    tags: ["sign language", "hand", "deaf", "interpreter", "手语", "手语翻译", "听障"],
    stroke: [...fingers, palm],
    fill: (h) => h.union(bands(h, [...fingers, palm], 3), h.areaD(palmArea)),
    secondary: (h) => h.areaD(palmArea),
  });
}

// ---------- screen-reader: text screen + speaker ----------
{
  const lines = [P.line(6, 8.5, 15, 8.5), P.line(6, 12, 11, 12)];
  const screen = {
    stroke: [P.rect(2.5, 4, 19, 14, 2.5), ...lines],
    fill: (h) => h.sub(h.rrect(1.75, 3.25, 20.5, 15.5, 3.25), bands(h, lines, 1.75)),
    secondary: (h) => h.rrect(2.5, 4, 19, 14, 2.5),
  };
  add(withGlyph(screen, G.speakerWave, { name: "screen-reader", tags: ["screen reader", "text to speech", "read aloud", "读屏", "屏幕阅读器", "朗读"] }));
}

// ---------- high-contrast: circle, right half solid ----------
{
  const half = "M12 3a9 9 0 0 1 0 18Z";
  add({
    name: "high-contrast",
    tags: ["high contrast", "contrast", "contrast mode", "高对比度", "对比度"],
    stroke: [P.circle(12, 12, 9), P.line(12, 3, 12, 21), P.d("M12 7.5a4.5 4.5 0 0 1 0 9")],
    fill: (h) => h.union(h.band(P.circle(12, 12, 9), 2.5), h.areaD(half)),
    secondary: (h) => h.areaD(half),
  });
}

// ---------- reduce-motion: moving ball with speed lines, slashed ----------
{
  const lines = [P.line(3, 8.5, 7.5, 8.5), P.line(2.5, 12, 7, 12), P.line(3, 15.5, 7.5, 15.5)];
  const motion = {
    stroke: [P.circle(15, 12, 5.5), ...lines],
    fill: (h) => h.union(h.disc(15, 12, 6.25), bands(h, lines, 2.75)),
    secondary: (h) => h.disc(15, 12, 5.5),
  };
  add(withSlash(motion, { name: "reduce-motion", categories: MEDIA, tags: ["reduce motion", "no animation", "motion off", "减少动态效果", "关闭动画"] }));
}

// ---------- eye variants ----------
add(withGlyph(base("eye"), G.drop, { name: "color-blind", tags: ["color blind", "colour blindness", "color filter", "色盲", "色弱模式", "色觉辅助"] }));
add(withGlyph(base("eye"), G.person, { name: "visual-accessibility", tags: ["visual accessibility", "low vision", "视觉无障碍", "视障辅助"] }));

// ---------- ear: hearing accessibility / assistive listening ----------
{
  const ear = (dx) => [
    P.d(`M${6.5 + dx} 9a5.5 5.5 0 0 1 11 0c0 3.5-3.5 4.5-3.5 8a3 3 0 0 1-5.5 1.6`),
    P.d(`M${9.5 + dx} 9.25a2.5 2.5 0 0 1 5 0c0 1.5-1.5 2-2 3.25`),
  ];
  const earArea = (dx) => `M${6.5 + dx} 9a5.5 5.5 0 0 1 11 0c0 3.5-3.5 4.5-3.5 8a3 3 0 0 1-5.5 1.6Z`;
  add({
    name: "hearing-accessibility",
    tags: ["hearing accessibility", "hearing", "ear", "deaf", "听觉无障碍", "听障辅助", "耳朵"],
    stroke: ear(0),
    fill: (h) => h.sub(h.union(h.band(ear(0)[0], 3), h.areaD(earArea(0))), h.band(ear(0)[1], 1.5)),
    secondary: (h) => h.areaD(earArea(0)),
  });
  const waves = [P.d("M17.75 8.5a4 4 0 0 1 0 5"), P.d("M20.25 6.5a7 7 0 0 1 0 9")];
  add({
    name: "assistive-listening",
    tags: ["assistive listening", "hearing loop", "hearing aid", "辅助聆听", "助听", "听力辅助"],
    stroke: [...ear(-3), ...waves],
    fill: (h) => h.union(h.sub(h.union(h.band(ear(-3)[0], 3), h.areaD(earArea(-3))), h.band(ear(-3)[1], 1.5)), bands(h, waves, 3)),
    secondary: (h) => h.areaD(earArea(-3)),
  });
}

add(withGlyph(subtitle, G.speakerX, { name: "mute-captions", tags: ["captions when muted", "muted captions", "silent captions", "静音字幕", "静音时显示字幕"] }));
add(badge(base("book"), "check", { name: "easy-read", tags: ["easy read", "plain language", "simple text", "易读", "简明阅读"] }));

// ---------- focus-indicator: button inside focus-ring corners ----------
{
  const corners = [
    P.d("M3 9.5V8.5a3 3 0 0 1 3-3h1.5"),
    P.d("M16.5 5.5H18a3 3 0 0 1 3 3v1"),
    P.d("M21 14.5v1a3 3 0 0 1-3 3h-1.5"),
    P.d("M7.5 18.5H6a3 3 0 0 1-3-3v-1"),
  ];
  add({
    name: "focus-indicator",
    tags: ["focus indicator", "focus ring", "keyboard focus", "焦点指示", "焦点框"],
    stroke: [P.rect(7, 9.25, 10, 5.5, 2), ...corners],
    fill: (h) => h.union(h.rrect(6.25, 8.5, 11.5, 7, 2.75), bands(h, corners, 2.75)),
    secondary: (h) => h.rrect(7, 9.25, 10, 5.5, 2),
  });
}

add(badge(base("microphone"), "settings", { name: "voice-control", tags: ["voice control", "voice command", "speech control", "语音控制", "声控"] }));

// ---------- switch-control: big round accessibility switch ----------
{
  const dome = P.d("M6 14a6 6 0 0 1 12 0");
  add({
    name: "switch-control",
    tags: ["switch control", "accessibility switch", "button switch", "开关控制", "辅助开关"],
    stroke: [P.rect(3, 14, 18, 6, 2.5), dome],
    fill: (h) => h.union(h.rrect(2.25, 13.25, 19.5, 7.5, 3.25), h.areaD("M5 14.5a7 7 0 0 1 14 0Z")),
    secondary: (h) => h.areaD("M6 14a6 6 0 0 1 12 0Z"),
  });
}

add(withGlyph(video, G.person, { name: "accessible-player", tags: ["accessible player", "a11y player", "无障碍播放器"] }));

// ---------- caption appearance ----------
add(withGlyph(subtitle, G.T, { name: "caption-size", tags: ["caption size", "subtitle size", "font size", "字幕大小", "字幕字号"] }));
{
  const box = P.rect(5, 10.5, 14, 6.5, 1.5);
  const text = P.line(8, 13.75, 16, 13.75);
  add({
    name: "caption-background",
    tags: ["caption background", "subtitle background", "caption box", "字幕背景", "字幕底色"],
    stroke: [P.rect(2.5, 4.5, 19, 15, 2.5), box, text],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), h.band(box, 1.5)), h.sub(h.rrect(5.5, 11, 13, 5.5, 1), h.band(text, 1.5))),
    secondary: (h) => h.rrect(5, 10.5, 14, 6.5, 1.5),
  });
}

// =====================================================================
// 37. Language & Localization
// =====================================================================

add(withGlyph(domain, G.letterA, { name: "globe-language", tags: ["language", "globe", "choose language", "语言", "语言选择", "多语言"] }));
add(withGlyph(video, G.mic, { name: "dubbing", tags: ["dubbing", "dub", "voice over", "配音", "译制"] }));
add(withGlyph(base("microphone"), G.globe, { name: "voice-language", tags: ["voice language", "spoken language", "语音语言", "配音语言"] }));
add(withGlyph(base("speaker"), G.globe, { name: "audio-language", tags: ["audio language", "audio track language", "localized audio", "音轨语言", "本地化音频"] }));

// ---------- multi-language: two speech bubbles, the front one with an "A" ----------
{
  const front = rpolyD([[9.5, 9], [21.5, 9], [21.5, 18.5], [15.5, 18.5], [12.5, 21.5], [12.5, 18.5], [9.5, 18.5]], 2);
  const frontArea = (h) => h.areaD(front);
  const backFull = P.rect(2.5, 2.5, 12, 9.5, 2.5);
  const knock = H.union(H.areaD(front), H.band(P.d(front), 4));
  const back = clipPrims([backFull], knock);
  knock.remove();
  const A = [P.poly([[13, 16], [15.5, 11], [18, 16]]), P.line(13.85, 14.25, 17.15, 14.25)];
  const line = P.line(5.5, 6.5, 9, 6.5);
  add({
    name: "multi-language",
    tags: ["multi language", "multilingual", "languages", "多语言", "多语种"],
    stroke: [...back, P.d(front), ...A, line],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(1.75, 1.75, 13.5, 11, 3.25), h.band(line, 1.75), h.union(frontArea(h), h.band(P.d(front), 3.5))),
        h.sub(h.union(frontArea(h), h.band(P.d(front), 1.5)), bands(h, A, 1.75)),
      ),
    secondary: (h) => frontArea(h),
  });
}

add(withGlyph(domain, G.pin, { name: "localization", tags: ["localization", "l10n", "locale", "region settings", "本地化", "区域设置"] }));

// ---------- ltr / rtl: aligned lines + direction arrow ----------
{
  const dir = (name, tags, flip) => {
    const f = flip ? mirrorX : (pts) => pts;
    const lines = [P.poly(f([[4, 5], [20, 5]])), P.poly(f([[4, 10], [14, 10]]))];
    const arrow = [P.poly(f([[4, 17.5], [19.5, 17.5]])), P.poly(f([[16, 14], [19.5, 17.5], [16, 21]]))];
    add({ name, tags, stroke: [...lines, ...arrow], fill: (h) => bands(h, [...lines, ...arrow], 3), secondary: (h) => h.rrect(4, 3, 16, 9, 1) });
  };
  dir("ltr", ["ltr", "left to right", "text direction", "从左到右", "文字方向"], false);
  dir("rtl", ["rtl", "right to left", "arabic hebrew", "从右到左", "文字方向"], true);
}

add(withGlyph(base("file-text"), G.globe, { name: "transcript-language", tags: ["transcript language", "translated transcript", "文稿语言", "转录语言"] }));

// ---------- translation variants: compact "A 文" leaves the badge zone free ----------
const translateCompact = (() => {
  const A = [P.poly([[3, 14], [6.75, 4.5], [10.5, 14]]), P.line(4.4, 10.75, 9.1, 10.75)];
  const cjk = [
    P.line(12.5, 5.15, 19.75, 5.15),
    P.line(15.9, 3, 15.9, 5.15),
    P.d("M18.45 5.15c-.5 2.9-2.2 5.25-5.1 6.8"),
    P.d("M15.05 7.7c.85 1.7 2.2 3.15 4 4.1"),
  ];
  return {
    stroke: [...A, ...cjk],
    fill: (h) => bands(h, [...A, ...cjk], 3),
    secondary: (h) => h.areaD("M3 14L6.75 4.5L10.5 14Z"),
  };
})();
add(withSparkle(translateCompact, { name: "auto-translate", tags: ["auto translate", "machine translation", "ai translation", "自动翻译", "机器翻译", "AI 翻译"] }));
add(withGlyph(translateCompact, G.user, { name: "human-translation", tags: ["human translation", "professional translation", "人工翻译", "专业翻译"] }));
add(badge(translateCompact, "search", { name: "language-detect", tags: ["detect language", "language detection", "语言检测", "识别语种"] }));

add(withGlyph(base("tags"), G.globe, { name: "metadata-language", tags: ["metadata language", "localized metadata", "元数据语言", "多语言元数据"] }));
{
  const T = [P.line(3.5, 4.5, 16.5, 4.5), P.line(10, 4.5, 10, 20)];
  const title = { stroke: T, fill: (h) => bands(h, T, 3.25), secondary: (h) => h.rrect(3.5, 3, 13, 3, 1) };
  add(withGlyph(title, G.globe, { name: "title-translation", tags: ["title translation", "translated title", "标题翻译", "多语言标题"] }));
  const lines = [P.line(3.5, 5, 20.5, 5), P.line(3.5, 10, 20.5, 10), P.line(3.5, 15, 11, 15), P.line(3.5, 20, 9, 20)];
  const text = { stroke: lines, fill: (h) => bands(h, lines, 3), secondary: (h) => h.rrect(3.5, 3.5, 17, 8, 1) };
  add(withGlyph(text, G.globe, { name: "description-translation", tags: ["description translation", "translated description", "简介翻译", "描述翻译"] }));
}
add(withGlyph(image, G.globe, { name: "localized-thumbnail", tags: ["localized thumbnail", "regional cover", "本地化封面", "多语言缩略图"] }));
add(withGlyph(subtitle, G.globe, { name: "localized-subtitle", tags: ["localized subtitle", "subtitle language", "caption language", "多语言字幕", "本地化字幕"] }));
add(badge(base("region"), "check", { name: "region-availability", tags: ["region availability", "available regions", "地区可用", "区域上架"] }));

// =====================================================================
// 38. AI Media
// =====================================================================

add(withSparkle(base("media-library"), { name: "ai-media", tags: ["ai media", "synthetic media", "ai generated", "AI 媒体", "合成媒体"] }));
add(withSparkle(video, { name: "ai-video", tags: ["ai video", "generate video", "AI 视频", "视频生成"] }));
add(withSparkle(image, { name: "ai-image", tags: ["ai image", "generate image", "AI 图片", "图片生成", "AI 绘图"] }));
add(withSparkle(base("file-audio"), { name: "ai-audio", tags: ["ai audio", "generate audio", "AI 音频", "音频生成"] }));
add(withSparkle(base("microphone"), { name: "ai-voice", tags: ["ai voice", "generate voice", "synthetic voice", "AI 语音", "语音合成"] }));
{
  const note = [P.circle(8, 17, 3), P.line(11, 17, 11, 3.5), P.d("M11 3.5c2.75.5 5 2.25 5 5.5")];
  const noteDef = {
    stroke: note,
    fill: (h) => h.union(h.disc(8, 17, 3.9), bands(h, note.slice(1), 2.75)),
    secondary: (h) => h.disc(8, 17, 3),
  };
  add(withSparkle(noteDef, { name: "ai-music", tags: ["ai music", "generate music", "music generation", "AI 音乐", "音乐生成"] }));
}
add(withSparkle(subtitle, { name: "ai-subtitle", tags: ["ai subtitle", "ai captions", "auto captions", "AI 字幕", "智能字幕"] }));
{
  const bars = [P.line(3.5, 9.5, 3.5, 14.5), P.line(6.5, 6, 6.5, 18), P.line(9.5, 9, 9.5, 15)];
  const lines = [P.line(13, 5.5, 20.5, 5.5), P.line(13, 9.5, 20.5, 9.5)];
  const transcript = { stroke: [...bars, ...lines], fill: (h) => bands(h, [...bars, ...lines], 3), secondary: (h) => h.rrect(2.5, 5, 8, 14, 2) };
  add(withSparkle(transcript, { name: "ai-transcription", tags: ["ai transcription", "speech to text", "auto transcribe", "AI 转写", "语音转文字"] }));
}
add(withSparkle(base("edit"), { name: "ai-edit", tags: ["ai edit", "smart edit", "AI 编辑", "智能编辑"] }));
add(withSparkle(rotateDef(base("cut"), 90, {}), { name: "ai-cut", tags: ["ai cut", "smart cut", "auto cut", "AI 剪辑", "智能剪辑"] }));
add(withSparkle(base("hot"), { name: "ai-highlight", tags: ["ai highlight", "auto highlights", "best moments", "AI 高光", "智能集锦"] }));
add(withSparkle(base("list-ordered"), { name: "ai-chapters", tags: ["ai chapters", "auto chapters", "AI 章节", "智能分章"] }));
{
  // Video card: cover image above a title line.
  const tri = [[10, 6.75], [14, 9.25], [10, 11.75]];
  const title = P.line(3, 20.5, 10.5, 20.5);
  const thumb = {
    stroke: [P.rect(2.5, 3, 19, 13, 2.5), P.d(rpolyD(tri, 0.6)), title],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 2.25, 20.5, 14.5, 3.25), grown(h, tri, 0.6, 0.75)), h.band(title, 2.75)),
    secondary: (h) => h.rrect(2.5, 3, 19, 13, 2.5),
  };
  add(withSparkle(thumb, { name: "ai-thumbnail", tags: ["ai thumbnail", "auto thumbnail", "cover generation", "AI 封面", "智能缩略图"] }));
}

// ---------- upscale: small frame grows into a large one ----------
const upscale = add({
  name: "upscale",
  tags: ["upscale", "super resolution", "enlarge", "超分", "放大", "提升分辨率"],
  stroke: [
    P.rect(2.5, 13.5, 8, 8, 1.5),
    P.d("M2.5 10V5a2.5 2.5 0 0 1 2.5-2.5h14a2.5 2.5 0 0 1 2.5 2.5v14a2.5 2.5 0 0 1-2.5 2.5h-5"),
    P.line(11, 13, 17, 7),
    P.poly([[12.5, 7], [17, 7], [17, 11.5]]),
  ],
  fill: (h) =>
    h.union(
      h.rrect(1.75, 12.75, 9.5, 9.5, 2.25),
      bands(h, [P.d("M2.5 10V5a2.5 2.5 0 0 1 2.5-2.5h14a2.5 2.5 0 0 1 2.5 2.5v14a2.5 2.5 0 0 1-2.5 2.5h-5"), P.line(11, 13, 17, 7), P.poly([[12.5, 7], [17, 7], [17, 11.5]])], 2.75),
    ),
  secondary: (h) => h.rrect(2.5, 13.5, 8, 8, 1.5),
});
add(withSparkle(upscale, { name: "ai-upscale", tags: ["ai upscale", "ai super resolution", "AI 超分", "智能放大"] }));
add(withSparkle(base("sliders"), { name: "ai-enhance", tags: ["ai enhance", "auto enhance", "smart enhance", "AI 增强", "一键增强"] }));
{
  const noisy = P.poly([[2.5, 12], [4, 8.5], [5.5, 15], [7, 7.5], [8.5, 14.5], [10, 10]]);
  const smooth = P.d("M10 10c1.75-2.5 3.5-2.5 5 0s3.25 2.5 5 0");
  const wave = { stroke: [noisy, smooth], fill: (h) => bands(h, [noisy, smooth], 3), secondary: (h) => h.rrect(2.5, 7, 18, 9, 2) };
  add(withSparkle(wave, { name: "ai-denoise", tags: ["ai denoise", "noise removal", "clean audio", "AI 降噪", "智能降噪"] }));
}
{
  const corners = [
    P.d("M3 7.5V6a2.5 2.5 0 0 1 2.5-2.5H7"),
    P.d("M17 3.5h1.5A2.5 2.5 0 0 1 21 6v1.5"),
    P.d("M21 16.5V18a2.5 2.5 0 0 1-2.5 2.5H17"),
    P.d("M7 20.5H5.5A2.5 2.5 0 0 1 3 18v-1.5"),
  ];
  const stab = {
    stroke: [...corners, P.rect(7.5, 8.5, 9, 7, 1.5)],
    fill: (h) => h.union(bands(h, corners, 2.75), h.rrect(6.75, 7.75, 10.5, 8.5, 2.25)),
    secondary: (h) => h.rrect(7.5, 8.5, 9, 7, 1.5),
  };
  add(withSparkle(stab, { name: "ai-stabilize", tags: ["ai stabilize", "stabilization", "steady footage", "AI 防抖", "智能稳像"] }));
}
{
  const palette = "M12 3a9 9 0 0 0 0 18c1.4 0 2-1 2-2s-.75-1.5-.75-2.5.75-1.5 2-1.5H17a4 4 0 0 0 4-4c0-4.5-4-8-9-8Z";
  const dots = [P.dot(7.5, 11, 0.5), P.dot(10, 7, 0.5), P.dot(14.5, 7, 0.5)];
  const paletteDef = {
    stroke: [P.d(palette), ...dots],
    fill: (h) => h.sub(h.scaled(h.areaD(palette), 1.08), dots.map((d) => h.disc(d.x, d.y, 1.4))),
    secondary: (h) => h.areaD(palette),
  };
  add(withSparkle(paletteDef, { name: "ai-colorize", tags: ["ai colorize", "auto color", "colorization", "AI 上色", "智能调色"] }));
}

// ---------- subject on a background: remove / replace / generate ----------
const subject = (frame) => {
  const person = [P.circle(12, 9.5, 3), P.d("M6.5 20.5a5.5 5.5 0 0 1 11 0")];
  return {
    stroke: [...frame, ...person],
    fill: (h) => h.union(bands(h, frame, 2.75), h.disc(12, 9.5, 3.9), h.areaD("M5.6 21a6.4 6.4 0 0 1 12.8 0Z")),
    secondary: (h) => h.rrect(3, 3, 18, 18, 3),
  };
};
{
  const dashed = [
    P.d("M3 7V6a3 3 0 0 1 3-3h1"),
    P.line(10.5, 3, 13.5, 3),
    P.d("M17 3h1a3 3 0 0 1 3 3v1"),
    P.line(21, 10.5, 21, 13.5),
    P.d("M7 21H6a3 3 0 0 1-3-3v-1"),
    P.line(3, 10.5, 3, 13.5),
  ];
  add(withSparkle(subject(dashed), { name: "ai-background-remove", tags: ["remove background", "background removal", "cutout", "抠图", "去除背景", "AI 抠像"] }));
}
const subjectFramed = subject([P.rect(3, 3, 18, 18, 3)]);
add(withGlyph(subjectFramed, G.swap, { name: "replace-background", tags: ["replace background", "change background", "背景替换", "换背景"] }));
add(withSparkle(subjectFramed, { name: "generate-background", tags: ["generate background", "ai background", "背景生成", "AI 背景"] }));

// ---------- objects: square + circle ----------
const objects = {
  stroke: [P.rect(3, 11, 9.5, 9.5, 2), P.circle(15.5, 7.5, 4.5)],
  fill: (h) => h.union(h.rrect(2.25, 10.25, 11, 11, 2.75), h.disc(15.5, 7.5, 5.25)),
  secondary: (h) => h.union(h.rrect(3, 11, 9.5, 9.5, 2), h.disc(15.5, 7.5, 4.5)),
};
add(badge(objects, "minus", { name: "ai-object-remove", tags: ["remove object", "object eraser", "magic eraser", "移除物体", "AI 消除"] }));
add(badge(objects, "plus", { name: "ai-object-add", tags: ["add object", "insert object", "添加物体", "AI 添加元素"] }));
add(withSparkle(objects, { name: "generate-object", tags: ["generate object", "ai object", "物体生成", "生成元素"] }));

add(withSparkle(base("user-circle"), { name: "ai-avatar", tags: ["ai avatar", "digital human", "AI 头像", "数字人"] }));

// ---------- lips: lip-sync / ai-lipsync ----------
{
  const lips = (dy) => `M3 ${9.5 + dy}c2.5-2.5 5-3 7-1.5h4c2-1.5 4.5-1 7 1.5c-2.5 4-5.5 5.5-9 5.5s-6.5-1.5-9-5.5Z`;
  const seam = (dy) => P.line(3, 9.5 + dy, 21, 9.5 + dy);
  const lipsDef = (dy) => ({
    stroke: [P.d(lips(dy)), seam(dy)],
    fill: (h) => h.sub(h.union(h.areaD(lips(dy)), h.band(P.d(lips(dy)), 2.5)), h.band(P.line(5, 9.5 + dy, 19, 9.5 + dy), 1.5)),
    secondary: (h) => h.areaD(lips(dy)),
  });
  const bars = [P.line(6, 18.5, 6, 20.5), P.line(9, 17.5, 9, 21.5), P.line(12, 18, 12, 21), P.line(15, 17.5, 15, 21.5), P.line(18, 18.5, 18, 20.5)];
  const top = lipsDef(-3.5);
  const lipSync = add({
    name: "lip-sync",
    tags: ["lip sync", "lipsync", "mouth sync", "口型同步", "对口型"],
    stroke: [...top.stroke, ...bars],
    fill: (h) => h.union(top.fill(h), bands(h, bars, 2.75)),
    secondary: top.secondary,
  });
  add(withSparkle(lipSync, { name: "ai-lipsync", tags: ["ai lip sync", "ai lipsync", "AI 口型", "智能对口型"] }));
}

// ---------- speaking person: ai-dubbing ----------
{
  const person = [P.circle(9, 8, 3.5), P.d("M2.5 20.5a6.5 6.5 0 0 1 13 0")];
  const waves = [P.d("M16 5.5a3.5 3.5 0 0 1 0 5"), P.d("M18.75 3.5a6.5 6.5 0 0 1 0 9")];
  const speaking = {
    stroke: [...person, ...waves],
    fill: (h) => h.union(h.disc(9, 8, 4.4), h.areaD("M1.6 21a7.4 7.4 0 0 1 14.8 0Z"), bands(h, waves, 2.75)),
    secondary: (h) => h.disc(9, 8, 3.5),
  };
  add(withSparkle(speaking, { name: "ai-dubbing", tags: ["ai dubbing", "ai voice over", "AI 配音", "智能配音"] }));
}

// ---------- ai-voice-clone: two microphones ----------
{
  const mic = (x) => [P.rect(x, 2.5, 4.5, 9, 2.25), P.d(`M${x - 1.5} 9.5a3.75 3.75 0 0 0 7.5 0`), P.line(x + 2.25, 13.25, x + 2.25, 16)];
  const prims = [...mic(3), ...mic(13.5)];
  const two = {
    stroke: prims,
    fill: (h) => h.union(h.rrect(2.25, 1.75, 6, 10.5, 3), h.rrect(12.75, 1.75, 6, 10.5, 3), bands(h, prims, 2.5)),
    secondary: (h) => h.union(h.rrect(3, 2.5, 4.5, 9, 2.25), h.rrect(13.5, 2.5, 4.5, 9, 2.25)),
  };
  add(withSparkle(two, { name: "ai-voice-clone", tags: ["voice clone", "voice cloning", "clone voice", "声音克隆", "AI 克隆声音"] }));
}

add(withSparkle(base("speaker"), { name: "ai-sound-effects", tags: ["ai sound effects", "sfx generation", "AI 音效", "音效生成"] }));
add(withSparkle(base("film"), { name: "ai-broll", tags: ["ai b-roll", "broll", "stock footage", "AI 空镜", "B-roll 生成"] }));
add(withSparkle(base("file-text"), { name: "ai-script", tags: ["ai script", "script writing", "AI 脚本", "文案生成"] }));
{
  const cells = [P.rect(2.5, 2.5, 8.5, 7.5, 1.5), P.rect(13, 2.5, 8.5, 7.5, 1.5), P.rect(2.5, 13, 8.5, 7.5, 1.5)];
  const board = {
    stroke: cells,
    fill: (h) => h.union(h.rrect(1.75, 1.75, 10, 9, 2.25), h.rrect(12.25, 1.75, 10, 9, 2.25), h.rrect(1.75, 12.25, 10, 9, 2.25)),
    secondary: (h) => h.union(h.rrect(2.5, 2.5, 8.5, 7.5, 1.5), h.rrect(13, 2.5, 8.5, 7.5, 1.5), h.rrect(2.5, 13, 8.5, 7.5, 1.5)),
  };
  add(withSparkle(board, { name: "ai-storyboard", tags: ["ai storyboard", "storyboard generation", "AI 分镜", "分镜生成"] }));
}
add(withSparkle(base("tag"), { name: "ai-tag", tags: ["ai tag", "auto tagging", "smart tags", "AI 标签", "自动打标"] }));
add(withSparkle(base("shield"), { name: "ai-moderation", tags: ["ai moderation", "content safety", "AI 审核", "智能审核"] }));
add(withSparkle(base("scan"), { name: "ai-detect", tags: ["ai detect", "ai detection", "deepfake detection", "AI 检测", "智能识别"] }));
{
  const marks = [P.line(6, 12, 12, 6), P.line(6, 18, 18, 6), P.line(12, 18, 15, 15)];
  const water = {
    stroke: [P.rect(3, 3, 18, 18, 3), ...marks],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 3.75), bands(h, marks, 1.75)),
    secondary: (h) => h.rrect(3, 3, 18, 18, 3),
  };
  add(withSparkle(water, { name: "ai-watermark", tags: ["ai watermark", "invisible watermark", "AI 水印", "生成标识"] }));
}
add(withSparkle(base("robot"), { name: "ai-agent", tags: ["ai agent", "media agent", "autonomous agent", "AI 智能体", "Agent"] }));

// =====================================================================
// 39. Generative Media
// =====================================================================

// ---------- X-to-Y: source (top-left) -> result (bottom-right), joined by a hooked arrow ----------
// Image and video sit in a box; text, speech and style are free-standing marks in the same 9x9 cell.
{
  const kinds = {
    text: { boxed: false, prims: (x, y) => [P.line(x + 1, y + 1, x + 8, y + 1), P.line(x + 4.5, y + 1, x + 4.5, y + 8.5)] },
    image: { boxed: true, prims: (x, y) => [P.poly([[x + 2.25, y + 6.75], [x + 4.75, y + 4.25], [x + 6.75, y + 6.25]]), P.dot(x + 6, y + 2.75, 0.3)] },
    video: { boxed: true, prims: (x, y) => [P.d(rpolyD([[x + 3.5, y + 2.75], [x + 6.5, y + 4.5], [x + 3.5, y + 6.25]], 0.5))] },
    speech: { boxed: false, prims: (x, y) => [P.line(x + 1, y + 3.25, x + 1, y + 5.75), P.line(x + 4.5, y + 0.5, x + 4.5, y + 8.5), P.line(x + 8, y + 3.25, x + 8, y + 5.75)] },
    sparkle: { boxed: false, prims: (x, y) => [P.d(sparkle(x + 4.5, y + 4.5, 4.25))] },
  };
  const arrow = [P.d("M14 6.5h3a2.5 2.5 0 0 1 2.5 2.5v1.5"), P.poly([[17.25, 8.5], [19.5, 10.75], [21.75, 8.5]])];
  const cell = (kind, x, y) => {
    const k = kinds[kind];
    const marks = k.prims(x, y);
    if (!k.boxed) return { stroke: marks, fill: (h) => bands(h, marks, 2.75), area: (h) => h.rrect(x, y, 9, 9, 2) };
    return {
      stroke: [P.rect(x, y, 9, 9, 2), ...marks],
      fill: (h) => h.sub(h.rrect(x - 0.75, y - 0.75, 10.5, 10.5, 2.75), bands(h, marks, 1.5)),
      area: (h) => h.rrect(x, y, 9, 9, 2),
    };
  };
  const convert = (name, tags, from, to) => {
    const a = cell(from, 2.5, 2.5);
    const b = cell(to, 12.5, 12.5);
    add({
      name,
      tags,
      stroke: [...a.stroke, ...b.stroke, ...arrow],
      fill: (h) => h.union(a.fill(h), b.fill(h), bands(h, arrow, 2.75)),
      secondary: (h) => b.area(h),
    });
  };
  convert("text-to-image", ["text to image", "t2i", "prompt to image", "文生图", "文字生成图片"], "text", "image");
  convert("image-to-image", ["image to image", "img2img", "图生图", "以图生图"], "image", "image");
  convert("text-to-video", ["text to video", "t2v", "文生视频", "文字生成视频"], "text", "video");
  convert("image-to-video", ["image to video", "i2v", "animate image", "图生视频", "图片转视频"], "image", "video");
  convert("video-to-video", ["video to video", "v2v", "video restyle", "视频转视频", "视频风格化"], "video", "video");
  convert("text-to-speech", ["text to speech", "tts", "read aloud", "文字转语音", "语音合成", "TTS"], "text", "speech");
  convert("speech-to-speech", ["speech to speech", "voice conversion", "sts", "语音转语音", "变声"], "speech", "speech");
  convert("style-transfer", ["style transfer", "restyle", "art style", "风格迁移", "风格转换"], "image", "sparkle");
}

add(badge(base("prompt"), "edit", { name: "prompt-edit", tags: ["edit prompt", "prompt editing", "编辑提示词", "修改指令"] }));

// ---------- seed: sprout ----------
{
  const stem = P.line(12, 21, 12, 11);
  const left = P.d("M12 13c-4.5 0-7-2.5-7-6.5c4.5 0 7 2.5 7 6.5Z");
  const right = P.d("M12 11c0-4 2.5-6.5 7-6.5c0 4-2.5 6.5-7 6.5Z");
  add({
    name: "seed",
    tags: ["seed", "random seed", "generation seed", "种子", "随机种子"],
    stroke: [stem, left, right],
    fill: (h) => h.union(h.band(stem, 2.75), h.union(h.areaD("M12 13c-4.5 0-7-2.5-7-6.5c4.5 0 7 2.5 7 6.5Z"), h.band(left, 2.5)), h.union(h.areaD("M12 11c0-4 2.5-6.5 7-6.5c0 4-2.5 6.5-7 6.5Z"), h.band(right, 2.5))),
    secondary: (h) => h.union(h.areaD("M12 13c-4.5 0-7-2.5-7-6.5c4.5 0 7 2.5 7 6.5Z"), h.areaD("M12 11c0-4 2.5-6.5 7-6.5c0 4-2.5 6.5-7 6.5Z")),
  });
}

// ---------- variation: four different shapes in a grid ----------
{
  const tri = [[17, 13.5], [21, 20.5], [13, 20.5]];
  const dia = [[7, 13], [10.75, 17], [7, 21], [3.25, 17]];
  const prims = [P.rect(3, 3, 8, 8, 1.5), P.circle(17, 7, 4), P.d(rpolyD(dia, 1)), P.d(rpolyD(tri, 1))];
  add({
    name: "variation",
    tags: ["variation", "variants", "alternatives", "变体", "多版本", "生成变体"],
    stroke: prims,
    fill: (h) => h.union(h.rrect(2.25, 2.25, 9.5, 9.5, 2.25), h.disc(17, 7, 4.75), grown(h, dia, 1), grown(h, tri, 1)),
    secondary: (h) => h.union(h.rrect(3, 3, 8, 8, 1.5), h.disc(17, 7, 4)),
  });
}

// ---------- remix: two overlapping circles with a sparkle in the overlap ----------
{
  const sp = sparkle(12, 12, 2.25);
  add({
    name: "remix",
    tags: ["remix", "blend", "mashup", "混剪", "二创", "重混"],
    stroke: [P.circle(8.5, 12, 6), P.circle(15.5, 12, 6), P.d(sp)],
    fill: (h) => h.union(h.sub(h.disc(8.5, 12, 6.75), h.disc(15.5, 12, 8)), h.disc(15.5, 12, 6.75)),
    secondary: (h) => h.union(h.disc(8.5, 12, 6), h.disc(15.5, 12, 6)),
  });
}

// ---------- inpaint / outpaint ----------
{
  const dashSquare = (x0, x1) => [
    P.line(x0, x0, x0 + 2, x0), P.line(x1 - 2, x0, x1, x0), P.line(x1, x0, x1, x0 + 2), P.line(x1, x1 - 2, x1, x1),
    P.line(x1, x1, x1 - 2, x1), P.line(x0 + 2, x1, x0, x1), P.line(x0, x1, x0, x1 - 2), P.line(x0, x0 + 2, x0, x0),
  ];
  const sp = sparkle(12, 12, 2.25);
  add({
    name: "inpaint",
    tags: ["inpaint", "inpainting", "fill region", "generative fill", "局部重绘", "区域重绘"],
    stroke: [P.rect(2.5, 2.5, 19, 19, 3), ...dashSquare(7, 17), P.d(sp)],
    fill: (h) => h.sub(h.rrect(1.75, 1.75, 20.5, 20.5, 3.75), bands(h, dashSquare(7, 17), 1.5), h.union(h.areaD(sp), h.band(P.d(sp), 1.5))),
    secondary: (h) => h.rrect(7, 7, 10, 10, 1),
  });
  const outer = [
    P.d("M3 6V5a2 2 0 0 1 2-2h1"), P.line(10.5, 3, 13.5, 3), P.d("M18 3h1a2 2 0 0 1 2 2v1"), P.line(21, 10.5, 21, 13.5),
    P.d("M21 18v1a2 2 0 0 1-2 2h-1"), P.line(13.5, 21, 10.5, 21), P.d("M6 21H5a2 2 0 0 1-2-2v-1"), P.line(3, 13.5, 3, 10.5),
  ];
  add({
    name: "outpaint",
    tags: ["outpaint", "outpainting", "expand image", "extend canvas", "扩图", "画面扩展"],
    stroke: [P.rect(8, 8, 8, 8, 1.5), ...outer],
    fill: (h) => h.union(h.rrect(7.25, 7.25, 9.5, 9.5, 2.25), bands(h, outer, 2.75)),
    secondary: (h) => h.rrect(3, 3, 18, 18, 2),
  });
}

// ---------- extend-video: frame continuing into dashes ----------
{
  const tri = [[6.5, 9.25], [10.5, 12], [6.5, 14.75]];
  const dash = [P.line(17, 5, 18.5, 5), P.line(17, 19, 18.5, 19), P.d("M21.5 8v-.5A2.5 2.5 0 0 0 21 6"), P.line(21.5, 11, 21.5, 13), P.d("M21.5 16v.5a2.5 2.5 0 0 1-.5 1.5")];
  add({
    name: "extend-video",
    tags: ["extend video", "video extension", "continue clip", "视频续写", "延长视频"],
    stroke: [P.rect(2.5, 5, 11.5, 14, 2.5), P.d(rpolyD(tri, 0.75)), ...dash],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 4.25, 13, 15.5, 3.25), grown(h, tri, 0.75, 0.9)), bands(h, dash, 2.5)),
    secondary: (h) => h.rrect(2.5, 5, 19, 14, 2.5),
  });
}

// ---------- interpolate-frames: generated frame between two keyframes ----------
{
  const sp = sparkle(12, 12, 3.25);
  add({
    name: "interpolate-frames",
    tags: ["frame interpolation", "interpolate", "slow motion", "smooth motion", "补帧", "插帧"],
    stroke: [P.rect(2.5, 6, 5.5, 12, 1.5), P.rect(16, 6, 5.5, 12, 1.5), P.d(sp)],
    fill: (h) => h.union(h.rrect(1.75, 5.25, 7, 13.5, 2.25), h.rrect(15.25, 5.25, 7, 13.5, 2.25), sparkleSolid(h, 12, 12, 3.25, 1.25)),
    secondary: (h) => h.areaD(sp),
  });
}

// ---------- frame-generation: stacked frames + sparkle ----------
{
  const stack = {
    stroke: [P.rect(2.5, 8.5, 13, 11, 2), P.d("M6 5.5h11.5a2 2 0 0 1 2 2V15")],
    fill: (h) => h.union(h.rrect(1.75, 7.75, 14.5, 12.5, 2.75), h.band(P.d("M6 5.5h11.5a2 2 0 0 1 2 2V15"), 2.75)),
    secondary: (h) => h.rrect(2.5, 8.5, 13, 11, 2),
  };
  add(withSparkle(stack, { name: "frame-generation", tags: ["frame generation", "generate frames", "AI frames", "帧生成", "生成帧"] }));
}

// ---------- presenters ----------
{
  const head = P.circle(12, 10.5, 2.75);
  const shoulders = P.d("M7 20a5 5 0 0 1 10 0");
  add({
    name: "avatar-video",
    tags: ["avatar video", "talking head", "digital human video", "数字人视频", "虚拟形象视频"],
    stroke: [P.rect(2.5, 3.5, 19, 17, 2.5), head, shoulders],
    fill: (h) => h.sub(h.rrect(1.75, 2.75, 20.5, 18.5, 3.25), h.band(head, 1.5), h.band(shoulders, 1.5)),
    secondary: (h) => h.rrect(2.5, 3.5, 19, 17, 2.5),
  });
  const board = P.rect(10, 3, 11.5, 9, 1.5);
  const person = [P.circle(5.5, 9, 2.25), P.d("M2.5 21v-3.5a3 3 0 0 1 6 0V21")];
  const pointer = P.line(8.5, 14, 12.5, 10);
  add({
    name: "virtual-presenter",
    tags: ["virtual presenter", "ai presenter", "virtual host", "虚拟主播", "虚拟讲解员"],
    stroke: [board, ...person, pointer],
    fill: (h) => h.union(h.rrect(9.25, 2.25, 13, 10.5, 2.25), h.disc(5.5, 9, 3.1), bands(h, [person[1], pointer], 2.75)),
    secondary: (h) => h.rrect(10, 3, 11.5, 9, 1.5),
  });
}

add(badge(image, "shield", { name: "content-credentials", tags: ["content credentials", "c2pa", "provenance", "authenticity", "内容凭证", "来源认证"] }));

module.exports = {
  defs,
  aliases: {
    // Drawn identically to `expense`, so these names alias it.
    expense: ["payout"],
    // Drawn identically to `geo-allow`, so these names alias it.
    "geo-allow": ["geo-availability"],
    // Drawn identically to `subtitle-edit`, so these names alias it.
    "subtitle-edit": ["caption-style"],
    // Drawn identically to `top-content`, so these names alias it.
    "top-content": ["brand-content"],
    // Drawn identically to `watch-later`, so these names alias it.
    "watch-later": ["rent-content", "rent"],
    // Drawn identically to `secure-player`, so these names alias it.
    "secure-player": ["paywall"],
    income: ["earnings"],
    crown: ["premium"],
    ads: ["ad"],
    subtitle: ["open-caption"],
    keyboard: ["keyboard-control"],
    "font-size": ["large-text", "text-size"],
    translate: ["translation"],
    summarize: ["ai-summary"],
    "prompt-template": ["prompt-library"],
    "paid-content": ["buy-content"],
    "mid-roll": ["ad-break"],
    "audio-description": ["descriptive-audio"],
    "high-contrast": ["contrast-mode"],
    "globe-language": ["language"],
    dubbing: ["dub"],
    localization: ["locale"],
    "audio-language": ["localized-audio"],
    "localized-subtitle": ["closed-caption-language"],
    "auto-translate": ["ai-translation", "machine-translation"],
    "ai-subtitle": ["ai-caption"],
    "ai-music": ["ai-music-generate", "generate-music"],
    "ai-image": ["generate-image"],
    "ai-video": ["generate-video"],
    "ai-audio": ["generate-audio"],
    "ai-voice": ["generate-voice"],
    "ai-media": ["synthetic-media"],
    "content-credentials": ["ai-content-credentials"],
    upscale: ["super-resolution"],
    outpaint: ["expand-image"],
    "ai-object-remove": ["remove-object"],
  },
};
