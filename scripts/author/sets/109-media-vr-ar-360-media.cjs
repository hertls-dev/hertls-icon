// Media (media-icon-library §46–50): VR / AR / 360, Game Media, News Media, Learning Media,
// Workflow & Automation. Context variants (news-video, game-record, job-failed...) are the
// family's base with a corner glyph; synonyms are aliases of existing drawings.
const { P, h: H, rpolyD, clipPrims, withBadge } = require("../lib.cjs");

const MEDIA = ["media"];
const defs = [];
const add = (def) => {
  const full = { ...def, categories: MEDIA };
  defs.push(full);
  return full;
};
const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));
/** Rounded polygon grown by `g` (fill silhouettes). */
const grown = (h, pts, r, g = 0.75) => h.union(h.areaD(rpolyD(pts, r)), h.band(P.poly(pts, true), g * 2));

// Bases drawn in other sets.
const lookup = (file, name) => {
  const mod = require(file);
  const d = (Array.isArray(mod) ? mod : mod.defs).find((x) => x.name === name);
  if (!d) throw new Error(`missing base ${name}`);
  return d;
};
const core = (name) => lookup("../icons.cjs", name);

// ---------- corner glyphs (same zone and knockout as lib withBadge) ----------
const tri = (pts, r = 0.6) => P.d(rpolyD(pts, r));
const PLAY = [[16, 15], [21.25, 18], [16, 21]];
const G = {
  play: { stroke: [tri(PLAY)], fill: (h) => grown(h, PLAY, 0.6, 0.6) },
  pause: { stroke: [P.line(16.25, 15.25, 16.25, 20.75), P.line(19.75, 15.25, 19.75, 20.75)] },
  // Signal waves from the corner: streaming / remote.
  waves: { stroke: [P.dot(15.5, 20.5, 0.4), P.d("M15.5 17.25a3.25 3.25 0 0 1 3.25 3.25"), P.d("M15.5 14a6.5 6.5 0 0 1 6.5 6.5")] },
  // Broadcast mast: dot, two side arcs, leg.
  tower: {
    stroke: [P.dot(18, 16.75, 0.4), P.d("M15.6 14.4a3.4 3.4 0 0 0 0 4.7"), P.d("M20.4 14.4a3.4 3.4 0 0 1 0 4.7"), P.line(18, 18, 18, 21.5)],
  },
  scissors: {
    stroke: [P.circle(15.75, 20, 1.4), P.circle(20.25, 20, 1.4), P.line(16.7, 18.9, 20.25, 14.5), P.line(19.3, 18.9, 15.75, 14.5)],
  },
  corners: {
    stroke: [
      P.d("M14.5 16.5v-2h2"),
      P.d("M19.5 14.5h2v2"),
      P.d("M21.5 19.5v2h-2"),
      P.d("M16.5 21.5h-2v-2"),
      P.dot(18, 18, 0.4),
    ],
  },
  layers: { stroke: [P.poly([[18, 14.25], [21.5, 16.25], [18, 18.25], [14.5, 16.25]], true), P.poly([[14.5, 19.25], [18, 21.25], [21.5, 19.25]])] },
  replay: { stroke: [P.d("M15 18a3 3 0 1 0 .88-2.12"), P.poly([[15.75, 13.5], [15.75, 15.75], [18, 15.75]])] },
  bubble: {
    stroke: [P.d(rpolyD([[14.25, 14.5], [21.75, 14.5], [21.75, 19.25], [17.75, 19.25], [15.25, 21.5], [15.25, 19.25], [14.25, 19.25]], 0.9))],
    fill: (h) => grown(h, [[14.25, 14.5], [21.75, 14.5], [21.75, 19.25], [17.75, 19.25], [15.25, 21.5], [15.25, 19.25], [14.25, 19.25]], 0.9),
  },
  pad: { stroke: [P.rect(14, 15.25, 8, 5.5, 2.75), P.dot(16.5, 18, 0.4), P.dot(19.5, 18, 0.4)] },
  eye: {
    stroke: [P.d("M14 18s1.5-2.75 4-2.75 4 2.75 4 2.75-1.5 2.75-4 2.75S14 18 14 18Z"), P.dot(18, 18, 0.4)],
  },
  // Handheld microphone: round head, angled handle.
  mic: { stroke: [P.circle(19, 16, 1.75), P.line(17.75, 17.25, 15, 21)] },
  cloud: { stroke: [P.d("M15.75 21h4a2.1 2.1 0 0 0 .3-4.18 2.9 2.9 0 0 0-5.55-.6A2.4 2.4 0 0 0 15.75 21Z")] },
  trophy: { stroke: [P.d("M15.5 14.5h5v1.75a2.5 2.5 0 0 1-5 0Z"), P.line(18, 18.75, 18, 20.75), P.line(16, 21.25, 20, 21.25)] },
  chart: { stroke: [P.poly([[14.5, 20.75], [16.75, 18.25], [18.25, 19.5], [21.25, 15.75]]), P.poly([[19, 15.5], [21.5, 15.5], [21.5, 18]])] },
  globe: { stroke: [P.circle(18, 18, 3.5), P.d("M18 14.5c-1.6 1.9-1.6 5.1 0 7 1.6-1.9 1.6-5.1 0-7Z")] },
  pin: { stroke: [P.d("M18 21.75s-3-2.75-3-5a3 3 0 0 1 6 0c0 2.25-3 5-3 5Z"), P.dot(18, 16.75, 0.4)] },
  image: { stroke: [P.rect(14.25, 14.75, 7.5, 6.5, 1.25), P.poly([[14.75, 20.25], [17.25, 17.75], [19.5, 20]]), P.dot(19.5, 17, 0.35)] },
  bars: { stroke: [P.line(15, 17, 15, 19), P.line(18, 14.75, 18, 21.25), P.line(21, 16.25, 21, 19.75)] },
  box: {
    stroke: [
      P.poly([[18, 14.25], [21.5, 16.1], [21.5, 19.9], [18, 21.75], [14.5, 19.9], [14.5, 16.1]], true),
      P.poly([[14.5, 16.1], [18, 18], [21.5, 16.1]]),
      P.line(18, 18, 18, 21.75),
    ],
  },
  // Mortarboard: learning context.
  cap: { stroke: [P.poly([[14, 16.5], [18, 14.5], [22, 16.5], [18, 18.5]], true), P.d("M15.75 17.6v2c0 .8 1 1.4 2.25 1.4s2.25-.6 2.25-1.4v-2")] },
  board: { stroke: [P.rect(14.25, 14.25, 7.5, 5, 0.75), P.line(18, 19.25, 18, 21.75)] },
  bolt: {
    stroke: [P.d(rpolyD([[19, 14], [15.25, 18.75], [17.75, 18.75], [17, 22], [20.75, 17.25], [18.25, 17.25]], 0.3))],
    fill: (h) => grown(h, [[19, 14], [15.25, 18.75], [17.75, 18.75], [17, 22], [20.75, 17.25], [18.25, 17.25]], 0.3, 0.6),
  },
  pie: { stroke: [P.circle(18, 18, 3.5), P.poly([[18, 14.5], [18, 18], [21.5, 18]])] },
  // No-signal sign.
  offline: { stroke: [P.circle(18, 18, 3.5), P.line(15.5, 15.5, 20.5, 20.5)] },
  swap: {
    stroke: [P.line(14.75, 16.25, 21, 16.25), P.poly([[19.25, 14.5], [21, 16.25], [19.25, 18]]), P.line(21.25, 19.75, 15, 19.75), P.poly([[16.75, 18], [15, 19.75], [16.75, 21.5]])],
  },
  sparkle: {
    stroke: [P.d(rpolyD([[18, 14], [19, 17], [22, 18], [19, 19], [18, 22], [17, 19], [14, 18], [17, 17]], 0.35))],
    fill: (h) => grown(h, [[18, 14], [19, 17], [22, 18], [19, 19], [18, 22], [17, 19], [14, 18], [17, 17]], 0.35, 0.6),
  },
  // Two linked rings: a cited link.
  link: { stroke: [P.circle(16.6, 19.4, 1.9), P.circle(19.4, 16.6, 1.9)] },
  bookmark: {
    stroke: [P.d(rpolyD([[15.25, 14.25], [20.75, 14.25], [20.75, 21.75], [18, 19.75], [15.25, 21.75]], 0.6))],
    fill: (h) => grown(h, [[15.25, 14.25], [20.75, 14.25], [20.75, 21.75], [18, 19.75], [15.25, 21.75]], 0.6),
  },
};

/** Like lib withBadge, for the glyphs above. */
function withGlyph(base, glyph, overrides) {
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(base.stroke, knock), ...glyph.stroke];
  knock.remove();
  return {
    ...base,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(base.fill(h), h.disc(18, 18, 6)), glyph.fill ? h.union(glyph.fill(h), bands(h, glyph.stroke)) : bands(h, glyph.stroke)),
    secondary: (h) => h.sub(base.secondary(h), h.disc(18, 18, 5.5)),
  };
}
const variant = (base, badge, name, tags) =>
  add(typeof badge === "string" ? withBadge(base, badge, { name, tags }) : withGlyph(base, badge, { name, tags }));

// =====================================================================
// VR / AR / 360
// =====================================================================

// ---------- vr: headset with nose notch and head strap ----------
const VR_BODY =
  "M4.5 8.5h15a2 2 0 0 1 2 2V16a2.5 2.5 0 0 1-2.5 2.5h-3.6a1.5 1.5 0 0 1-1.3-.8l-1-1.8a1.3 1.3 0 0 0-2.2 0l-1 1.8a1.5 1.5 0 0 1-1.3.8H5A2.5 2.5 0 0 1 2.5 16v-5.5a2 2 0 0 1 2-2Z";
const vrStrap = P.d("M6.5 8.5V7.25A1.75 1.75 0 0 1 8.25 5.5h7.5a1.75 1.75 0 0 1 1.75 1.75V8.5");
const vr = add({
  name: "vr",
  tags: ["vr", "virtual reality", "headset", "goggles", "虚拟现实", "VR 头显", "VR 眼镜"],
  stroke: [P.d(VR_BODY), vrStrap],
  fill: (h) => h.union(h.scaled(h.areaD(VR_BODY), 1.07, h.pt(12, 13.5)), h.band(vrStrap, 2.75)),
  secondary: (h) => h.areaD(VR_BODY),
});
variant(vr, G.play, "vr-video", ["vr video", "immersive video", "VR 视频", "沉浸视频"]);

// ---------- vr-180 / vr-360 ----------
{
  const arc = P.d("M3 14.5a9 9 0 0 1 18 0");
  const heads = [P.poly([[1.5, 12.5], [3.25, 14.5], [5, 12.5]]), P.poly([[19, 12.5], [20.75, 14.5], [22.5, 12.5]])];
  const eye = P.circle(12, 14.5, 2);
  const horizon = P.line(4, 19.5, 20, 19.5);
  add({
    name: "vr-180",
    tags: ["vr 180", "180 degree", "half sphere", "180 度", "半景视频"],
    stroke: [arc, ...heads, eye, horizon],
    fill: (h) => h.union(bands(h, [arc, ...heads, horizon], 2.75), h.disc(12, 14.5, 3.1)),
    secondary: (h) => h.areaD("M3 14.5a9 9 0 0 1 18 0Z"),
  });
}
{
  const orbit = P.d("M12 3.25a8.75 8.75 0 1 1-6.19 2.56");
  const head = P.poly([[2.75, 5.8], [5.81, 5.81], [5.8, 8.85]]);
  const ball = P.circle(12, 12, 3.75);
  const equator = P.d("M8.25 12c0 .9 1.7 1.6 3.75 1.6s3.75-.7 3.75-1.6");
  add({
    name: "vr-360",
    tags: ["vr 360", "360 degree", "full sphere", "360 度", "全景视频"],
    stroke: [orbit, head, ball, equator],
    fill: (h) => h.union(bands(h, [orbit, head], 2.75), h.sub(h.disc(12, 12, 4.75), h.band(equator, 1.5))),
    secondary: (h) => h.disc(12, 12, 3.75),
  });
}
variant(defs.find((d) => d.name === "vr-360"), G.play, "video-360", [
  "360 video",
  "360 degree video",
  "spherical video",
  "360 视频",
  "全景视频",
]);

// ---------- panorama-360: cylinder with a horizon ----------
{
  const top = P.d("M3 7.5c0-1.4 4-2.5 9-2.5s9 1.1 9 2.5-4 2.5-9 2.5-9-1.1-9-2.5Z");
  const body = P.d("M3 7.5v9c0 1.4 4 2.5 9 2.5s9-1.1 9-2.5v-9");
  const hills = P.poly([[6, 15.75], [9.5, 12.5], [12, 14.75], [14.5, 12.75], [18, 15.75]]);
  const silhouette = "M3 7.5c0-1.4 4-2.5 9-2.5s9 1.1 9 2.5v9c0 1.4-4 2.5-9 2.5s-9-1.1-9-2.5Z";
  add({
    name: "panorama-360",
    tags: ["360 panorama", "360 photo", "spherical photo", "360 全景", "全景照片"],
    stroke: [top, body, hills],
    fill: (h) => h.sub(h.scaled(h.areaD(silhouette), 1.08, h.C), h.band(P.d("M3 7.5c0 1.4 4 2.5 9 2.5s9-1.1 9-2.5"), 1.75), h.band(hills, 1.75)),
    secondary: (h) => h.areaD(silhouette),
  });
}
variant(defs.find((d) => d.name === "panorama-360"), G.image, "photo-360", [
  "360 photo",
  "360 degree photo",
  "spherical photo",
  "360 照片",
  "全景照片",
]);

// ---------- cubes: ar (scan corners), ar-camera (phone), ar-object (shadow) ----------
const hexPts = (cx, cy, r) => [[cx, cy - r], [cx + r * 0.87, cy - r / 2], [cx + r * 0.87, cy + r / 2], [cx, cy + r], [cx - r * 0.87, cy + r / 2], [cx - r * 0.87, cy - r / 2]];
function cube(cx, cy, r) {
  const pts = hexPts(cx, cy, r);
  const inner = [P.poly([pts[5], [cx, cy], pts[1]]), P.line(cx, cy, cx, cy + r)];
  return {
    outline: P.d(rpolyD(pts, 0.6)),
    inner,
    area: (h) => h.areaD(rpolyD(pts, 0.6)),
    solid: (h) => h.sub(grown(h, pts, 0.6), bands(h, inner, 1.75)),
  };
}
const CORNERS = [
  P.d("M3 7.5V5a2 2 0 0 1 2-2h2.5"),
  P.d("M16.5 3H19a2 2 0 0 1 2 2v2.5"),
  P.d("M21 16.5V19a2 2 0 0 1-2 2h-2.5"),
  P.d("M7.5 21H5a2 2 0 0 1-2-2v-2.5"),
];
{
  const c = cube(12, 12, 5);
  add({
    name: "ar",
    tags: ["ar", "augmented reality", "3d object", "增强现实", "AR"],
    stroke: [...CORNERS, c.outline, ...c.inner],
    fill: (h) => h.union(bands(h, CORNERS, 2.75), c.solid(h)),
    secondary: c.area,
  });
}
{
  const c = cube(12, 13.25, 3.75);
  const notch = P.line(10.5, 5.5, 13.5, 5.5);
  add({
    name: "ar-camera",
    tags: ["ar camera", "ar view", "augmented camera", "AR 相机", "AR 拍摄"],
    stroke: [P.rect(5.5, 2.5, 13, 19, 2.5), notch, c.outline, ...c.inner],
    fill: (h) =>
      h.sub(h.rrect(4.75, 1.75, 14.5, 20.5, 3.25), h.band(notch, 1.75), h.sub(h.band(c.outline, 1.75), h.areaD(rpolyD(hexPts(12, 13.25, 3.75), 0.6))), bands(h, c.inner, 1.75)),
    secondary: (h) => h.rrect(5.5, 2.5, 13, 19, 2.5),
  });
}
{
  const c = cube(12, 9.5, 6);
  const shadow = P.d("M4.5 19.5c0-.83 3.36-1.5 7.5-1.5s7.5.67 7.5 1.5-3.36 1.5-7.5 1.5-7.5-.67-7.5-1.5Z");
  add({
    name: "ar-object",
    tags: ["ar object", "3d model", "virtual object", "AR 物体", "3D 模型"],
    stroke: [c.outline, ...c.inner, shadow],
    fill: (h) => h.union(c.solid(h), h.band(shadow, 2.75)),
    secondary: c.area,
  });
}

// ---------- ar-anchor: pin planted on a floor ellipse ----------
{
  const pinD = "M12 18.5s-5.25-4.6-5.25-8.5a5.25 5.25 0 0 1 10.5 0c0 3.9-5.25 8.5-5.25 8.5Z";
  const floor = P.d("M3 18.5c0-1.5 4-2.75 9-2.75s9 1.25 9 2.75-4 2.75-9 2.75-9-1.25-9-2.75Z");
  const knock = H.union(H.areaD(pinD), H.band(P.d(pinD), 4.5));
  const floorCut = clipPrims([floor], knock);
  knock.remove();
  add({
    name: "ar-anchor",
    aliases: ["spatial-anchor"],
    tags: ["ar anchor", "spatial anchor", "placement", "AR 锚点", "空间锚点"],
    stroke: [P.d(pinD), P.circle(12, 10, 2), ...floorCut],
    fill: (h) => h.union(h.sub(h.union(h.areaD(pinD), h.band(P.d(pinD), 1.5)), h.disc(12, 10, 1.6)), h.sub(h.band(floor, 2.75), h.areaD(pinD).unite(h.band(P.d(pinD), 4.5)))),
    secondary: (h) => h.areaD(pinD),
  });
}

// ---------- mixed-reality: physical square meets virtual circle ----------
{
  const sq = P.rect(2.5, 2.5, 12, 12, 2.5);
  const ring = P.circle(15, 15, 6.5);
  add({
    name: "mixed-reality",
    aliases: ["xr"],
    tags: ["mixed reality", "xr", "extended reality", "混合现实", "扩展现实"],
    stroke: [sq, ring],
    fill: (h) => h.sub(h.union(h.rrect(1.75, 1.75, 13.5, 13.5, 3.25), h.disc(15, 15, 7.4)), h.rrect(1.75, 1.75, 13.5, 13.5, 3.25).intersect(h.band(ring, 1.75))),
    secondary: (h) => h.rrect(2.5, 2.5, 12, 12, 2.5).intersect(h.disc(15, 15, 6.5)),
  });
}

// ---------- spatial-video: framed video with a frame behind it ----------
{
  const front = P.rect(2.5, 8, 14, 12, 2.5);
  const back = P.d("M7.5 8V5.5A2.5 2.5 0 0 1 10 3h9a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 19 15h-2.5");
  const play = [[8, 11.25], [12, 14], [8, 16.75]];
  add({
    name: "spatial-video",
    tags: ["spatial video", "3d video", "depth video", "空间视频", "立体视频"],
    stroke: [front, back, tri(play, 0.75)],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 7.25, 15.5, 13.5, 3.25), grown(h, play, 0.75, 0.9)), h.band(back, 2.75)),
    secondary: (h) => h.rrect(2.5, 8, 14, 12, 2.5),
  });
}

// ---------- spatial-audio: listener with sound on both sides ----------
{
  const waves = [P.d("M6.75 8.5a6 6 0 0 0 0 7"), P.d("M17.25 8.5a6 6 0 0 1 0 7"), P.d("M3.75 5.5a10 10 0 0 0 0 13"), P.d("M20.25 5.5a10 10 0 0 1 0 13")];
  add({
    name: "spatial-audio",
    tags: ["spatial audio", "3d audio", "surround sound", "空间音频", "3D 音效"],
    stroke: [P.circle(12, 12, 2.75), ...waves],
    fill: (h) => h.union(h.disc(12, 12, 3.9), bands(h, waves, 2.75)),
    secondary: (h) => h.disc(12, 12, 2.75),
  });
}

// ---------- sphere / cube-map / equirectangular ----------
{
  const lines = [P.d("M3 12c0 1.95 4 3.5 9 3.5s9-1.55 9-3.5"), P.d("M12 3c-2.2 2.35-3.5 5.5-3.5 9s1.3 6.65 3.5 9")];
  add({
    name: "sphere",
    tags: ["sphere", "3d", "globe", "ball", "球体", "球面"],
    stroke: [P.circle(12, 12, 9), ...lines],
    fill: (h) => h.sub(h.disc(12, 12, 9.75), bands(h, lines, 1.75)),
    secondary: (h) => h.disc(12, 12, 9),
  });
}
{
  const net = [[3, 9.75], [7.5, 9.75], [7.5, 5.25], [12, 5.25], [12, 9.75], [21, 9.75], [21, 14.25], [12, 14.25], [12, 18.75], [7.5, 18.75], [7.5, 14.25], [3, 14.25]];
  const inner = [P.line(7.5, 9.75, 7.5, 14.25), P.line(12, 9.75, 12, 14.25), P.line(16.5, 9.75, 16.5, 14.25), P.line(7.5, 9.75, 12, 9.75), P.line(7.5, 14.25, 12, 14.25)];
  add({
    name: "cube-map",
    tags: ["cube map", "skybox", "unfolded cube", "立方体贴图", "天空盒"],
    stroke: [P.d(rpolyD(net, 0.75)), ...inner],
    fill: (h) => h.sub(grown(h, net, 0.75), bands(h, inner, 1.5)),
    secondary: (h) => h.areaD(rpolyD(net, 0.75)),
  });
}
{
  const lines = [P.line(2.5, 12, 21.5, 12), P.line(12, 5, 12, 19), P.d("M12 5c-3 2-4.5 4.35-4.5 7s1.5 5 4.5 7c3-2 4.5-4.35 4.5-7S15 7 12 5Z")];
  add({
    name: "equirectangular",
    tags: ["equirectangular", "360 projection", "panorama map", "等距柱状投影", "全景投影"],
    stroke: [P.rect(2.5, 5, 19, 14, 2), ...lines],
    fill: (h) => h.sub(h.rrect(1.75, 4.25, 20.5, 15.5, 2.75), bands(h, lines, 1.5)),
    secondary: (h) => h.rrect(2.5, 5, 19, 14, 2),
  });
}

// ---------- stereo-3d (3D glasses) / mono-3d (single visor) ----------
{
  const bridge = P.d("M10.5 11.5c1-.8 2-.8 3 0");
  const temples = [P.line(3.5, 9.5, 5, 5.5), P.line(20.5, 9.5, 19, 5.5)];
  add({
    name: "stereo-3d",
    tags: ["stereo 3d", "3d glasses", "stereoscopic", "立体 3D", "3D 眼镜"],
    stroke: [P.rect(2.5, 9.5, 8, 7, 2), P.rect(13.5, 9.5, 8, 7, 2), bridge, ...temples],
    fill: (h) => h.union(h.rrect(1.75, 8.75, 9.5, 8.5, 2.75), h.rrect(12.75, 8.75, 9.5, 8.5, 2.75), bands(h, [bridge, ...temples], 2.75)),
    secondary: (h) => h.union(h.rrect(2.5, 9.5, 8, 7, 2), h.rrect(13.5, 9.5, 8, 7, 2)),
  });
  const visor = "M5.5 9.5h13a3 3 0 0 1 3 3v1.5a3 3 0 0 1-3 3h-4.1l-1.4-1.6a1.3 1.3 0 0 0-2 0l-1.4 1.6H5.5a3 3 0 0 1-3-3v-1.5a3 3 0 0 1 3-3Z";
  add({
    name: "mono-3d",
    tags: ["mono 3d", "monoscopic", "single view", "单目 3D", "平面 3D"],
    stroke: [P.d(visor), ...temples],
    fill: (h) => h.union(h.scaled(h.areaD(visor), 1.08, h.pt(12, 13)), bands(h, temples, 2.75)),
    secondary: (h) => h.areaD(visor),
  });
}

// ---------- left-eye / right-eye: one eye open, the other shut ----------
for (const [name, side, tags] of [
  ["left-eye", 1, ["left eye", "left view", "stereo left", "左眼", "左眼视图"]],
  ["right-eye", -1, ["right eye", "right view", "stereo right", "右眼", "右眼视图"]],
]) {
  const ox = side === 1 ? 7 : 17;
  const cx = side === 1 ? 17 : 7;
  const open = `M${ox - 4.5} 12s1.6-3.75 4.5-3.75 4.5 3.75 4.5 3.75-1.6 3.75-4.5 3.75-4.5-3.75-4.5-3.75Z`;
  const shut = P.d(`M${cx - 4.5} 11s1.6 3 4.5 3 4.5-3 4.5-3`);
  add({
    name,
    tags,
    stroke: [P.d(open), P.circle(ox, 12, 1.25), shut],
    fill: (h) => h.union(h.sub(h.union(h.areaD(open), h.band(P.d(open), 1.5)), h.sub(h.disc(ox, 12, 2), h.disc(ox, 12, 0.6))), h.band(shut, 2.75)),
    secondary: (h) => h.areaD(open),
  });
}

// ---------- head-tracking: head inside an orbit arrow ----------
{
  const orbit = P.d("M17.5 14.6c2.5.6 4 1.55 4 2.65 0 1.8-4.25 3.25-9.5 3.25S2.5 19.05 2.5 17.25c0-1.1 1.5-2.05 4-2.65");
  const arrow = P.poly([[15.25, 13.5], [17.5, 14.6], [16.25, 16.75]]);
  const headD = "M7.5 8.5a4.5 4.5 0 1 1 9 0 4.5 4.5 0 1 1-9 0Z";
  add({
    name: "head-tracking",
    tags: ["head tracking", "orientation", "gaze", "头部追踪", "头动跟踪"],
    stroke: [P.d(headD), orbit, arrow],
    fill: (h) => h.union(h.union(h.areaD(headD), h.band(P.d(headD), 1.5)), bands(h, [orbit, arrow], 2.75)),
    secondary: (h) => h.areaD(headD),
  });
}

// ---------- motion-tracking-vr: small headset inside tracking corners ----------
{
  const body =
    "M7.75 9.5h8.5a1.25 1.25 0 0 1 1.25 1.25v3.25a1.5 1.5 0 0 1-1.5 1.5h-2.2l-1-1.4a1 1 0 0 0-1.6 0l-1 1.4H8A1.5 1.5 0 0 1 6.5 14v-3.25A1.25 1.25 0 0 1 7.75 9.5Z";
  add({
    name: "motion-tracking-vr",
    tags: ["motion tracking", "vr tracking", "6dof", "动作追踪", "VR 定位"],
    stroke: [...CORNERS, P.d(body)],
    fill: (h) => h.union(bands(h, CORNERS, 2.75), h.scaled(h.areaD(body), 1.15, h.pt(12, 12.25))),
    secondary: (h) => h.areaD(body),
  });
}

// ---------- room-scale: person standing in a floor area ----------
{
  const floor = P.poly([[12, 14], [21.5, 17.5], [12, 21], [2.5, 17.5]], true);
  const head = P.circle(12, 5.5, 2.25);
  const body = P.d("M9.25 17.5v-5a2.75 2.75 0 0 1 5.5 0v5");
  const knock = H.rrect(7.5, 9, 9, 8.5, 1);
  const floorCut = clipPrims([floor], knock);
  knock.remove();
  add({
    name: "room-scale",
    tags: ["room scale", "play area", "guardian", "房间尺度", "活动区域"],
    stroke: [...floorCut, head, body],
    fill: (h) => h.union(h.sub(h.band(floor, 2.75), h.rrect(7.25, 8.5, 9.5, 9.25, 1)), h.disc(12, 5.5, 3.25), h.union(h.areaD("M9.25 17.5v-5a2.75 2.75 0 0 1 5.5 0v5Z"), h.band(body, 2.75))),
    secondary: (h) => h.areaD(rpolyD([[12, 14], [21.5, 17.5], [12, 21], [2.5, 17.5]], 0.5)),
  });
}

// ---------- depth-map: tunnel of frames ----------
const depthMap = add({
  name: "depth-map",
  tags: ["depth map", "depth", "z-depth", "深度图", "景深"],
  stroke: [
    P.rect(2.5, 3.5, 19, 17, 2.5),
    P.rect(8.5, 9, 7, 6, 1),
    P.line(3.75, 4.75, 8.5, 9),
    P.line(20.25, 4.75, 15.5, 9),
    P.line(20.25, 19.25, 15.5, 15),
    P.line(3.75, 19.25, 8.5, 15),
  ],
  fill: (h) =>
    h.sub(
      h.rrect(1.75, 2.75, 20.5, 18.5, 3.25),
      h.sub(h.rrect(7.6, 8.1, 8.8, 7.8, 1.6), h.rrect(9.4, 9.9, 5.2, 4.2, 0.4)),
      bands(h, [P.line(4, 5, 8.5, 9), P.line(20, 5, 15.5, 9), P.line(20, 19, 15.5, 15), P.line(4, 19, 8.5, 15)], 1.5),
    ),
  secondary: (h) => h.rrect(2.5, 3.5, 19, 17, 2.5),
});
variant(depthMap, G.play, "depth-video", ["depth video", "rgbd video", "深度视频", "景深视频"]);
variant(lookup("./62-editor-search-data.cjs", "cube"), G.play, "volumetric-video", ["volumetric video", "3d capture", "体积视频", "立体捕捉"]);

// ---------- hologram: figure over a projector ----------
{
  const base = P.d("M5 19c0-1.4 3.1-2.5 7-2.5s7 1.1 7 2.5-3.1 2.5-7 2.5-7-1.1-7-2.5Z");
  const beams = [P.line(5.25, 15.5, 3.75, 9.5), P.line(18.75, 15.5, 20.25, 9.5)];
  const shoulders = P.d("M8.5 14a3.5 3.5 0 0 1 7 0");
  add({
    name: "hologram",
    tags: ["hologram", "projection", "3d figure", "全息", "全息投影"],
    stroke: [base, ...beams, P.circle(12, 6.5, 2.25), shoulders],
    fill: (h) => h.union(h.union(h.areaD("M5 19c0-1.4 3.1-2.5 7-2.5s7 1.1 7 2.5-3.1 2.5-7 2.5-7-1.1-7-2.5Z"), h.band(base, 1.5)), bands(h, [...beams, shoulders], 2.75), h.disc(12, 6.5, 3.25)),
    secondary: (h) => h.areaD("M5 19c0-1.4 3.1-2.5 7-2.5s7 1.1 7 2.5-3.1 2.5-7 2.5-7-1.1-7-2.5Z"),
  });
}

// ---------- immersive-mode / immersive-player: wrap-around curved screen ----------
{
  const panel = (y0, y1) => `M2.5 ${y0}c6.3-1.75 12.7-1.75 19 0v${y1 - y0}c-6.3-1.75-12.7-1.75-19 0Z`;
  const modePanel = panel(4.5, 13.5);
  const viewer = [P.circle(12, 16.75, 1.75), P.d("M8.75 21.5a3.25 3.25 0 0 1 6.5 0")];
  add({
    name: "immersive-mode",
    tags: ["immersive mode", "wraparound", "full immersion", "沉浸模式", "环绕屏"],
    stroke: [P.d(modePanel), ...viewer],
    fill: (h) => h.union(h.union(h.areaD(modePanel), h.band(P.d(modePanel), 1.5)), h.disc(12, 16.75, 2.75), h.band(viewer[1], 2.75)),
    secondary: (h) => h.areaD(modePanel),
  });
  const playerPanel = panel(6, 18);
  const play = [[10, 9.5], [15, 12], [10, 14.5]];
  add({
    name: "immersive-player",
    tags: ["immersive player", "360 player", "vr player", "沉浸播放器", "全景播放器"],
    stroke: [P.d(playerPanel), tri(play, 0.9)],
    fill: (h) => h.sub(h.union(h.areaD(playerPanel), h.band(P.d(playerPanel), 1.5)), grown(h, play, 0.9, 0.9)),
    secondary: (h) => h.areaD(playerPanel),
  });
}

// ---------- recenter: four chevrons pointing in ----------
{
  const chevrons = [
    P.poly([[9.5, 3], [12, 5.5], [14.5, 3]]),
    P.poly([[9.5, 21], [12, 18.5], [14.5, 21]]),
    P.poly([[3, 9.5], [5.5, 12], [3, 14.5]]),
    P.poly([[21, 9.5], [18.5, 12], [21, 14.5]]),
  ];
  add({
    name: "recenter",
    tags: ["recenter", "reset view", "center", "重新居中", "视角复位"],
    stroke: [...chevrons, P.circle(12, 12, 2.75)],
    fill: (h) => h.union(bands(h, chevrons, 2.75), h.disc(12, 12, 3.9)),
    secondary: (h) => h.disc(12, 12, 2.75),
  });
}

// ---------- field-of-view: viewing cone ----------
{
  const cone = [P.line(9.6, 15.4, 4, 6.5), P.line(14.4, 15.4, 20, 6.5)];
  const arc = P.d("M4 6.5a14 14 0 0 1 16 0");
  const eyeD = "M7.5 19s1.8-2.75 4.5-2.75S16.5 19 16.5 19s-1.8 2.75-4.5 2.75S7.5 19 7.5 19Z";
  const area = "M12 16.25L4 6.5a14 14 0 0 1 16 0Z";
  add({
    name: "field-of-view",
    aliases: ["fov"],
    tags: ["field of view", "fov", "view angle", "视场角", "视野"],
    stroke: [...cone, arc, P.d(eyeD), P.dot(12, 19, 0.5)],
    fill: (h) => h.union(h.sub(h.union(h.areaD(area), bands(h, [...cone, arc], 2.5)), h.band(P.d(eyeD), 3)), h.sub(h.union(h.areaD(eyeD), h.band(P.d(eyeD), 1.5)), h.disc(12, 19, 1))),
    secondary: (h) => h.areaD(area),
  });
}

// =====================================================================
// Game Media
// =====================================================================

const padD = (dy = 0) =>
  `M7.5 ${6 + dy}h9a4.5 4.5 0 0 1 4.42 3.66l.9 4.84a2.75 2.75 0 0 1-4.72 2.38L15.5 ${15.5 + dy}h-7l-1.6 1.38a2.75 2.75 0 0 1-4.72-2.38l.9-4.84A4.5 4.5 0 0 1 7.5 ${6 + dy}Z`;
function gamepad(dy) {
  const body = padD(dy);
  const dpad = [P.line(6.25, 11 + dy, 9.75, 11 + dy), P.line(8, 9.25 + dy, 8, 12.75 + dy)];
  const buttons = [P.dot(15.75, 12 + dy, 0.5), P.dot(18, 9.75 + dy, 0.5)];
  return {
    stroke: [P.d(body), ...dpad, ...buttons],
    fill: (h) => h.sub(h.scaled(h.areaD(body), 1.07, h.pt(12, 11.5 + dy)), bands(h, dpad, 1.75), h.disc(15.75, 12 + dy, 1.2), h.disc(18, 9.75 + dy, 1.2)),
    secondary: (h) => h.areaD(body),
  };
}
const game = add({
  name: "game",
  tags: ["game", "gamepad", "controller", "gaming", "游戏", "手柄", "游戏控制器"],
  ...gamepad(0.75),
});
variant(game, G.play, "game-stream", ["game stream", "play stream", "游戏串流", "游戏推流"]);
variant(game, "dot", "game-record", ["game record", "record gameplay", "游戏录制", "录制游戏"]);
variant(game, G.corners, "game-capture", ["game capture", "capture gameplay", "游戏采集", "游戏截取"]);
variant(game, G.scissors, "game-clip", ["game clip", "gameplay clip", "游戏片段", "游戏剪辑"]);
variant(game, G.replay, "replay-game", ["game replay", "replay", "游戏回放", "回放"]);
variant(game, G.bubble, "chat-game", ["game chat", "in-game chat", "游戏聊天", "游戏内聊天"]);
variant(game, G.waves, "remote-play", ["remote play", "stream to device", "远程游玩", "远程畅玩"]);
variant(game, G.layers, "game-overlay", ["game overlay", "hud", "游戏叠加层", "游戏浮层"]);
variant(game, G.tower, "game-broadcast", ["game broadcast", "esports broadcast", "游戏直播", "赛事转播"]);

// ---------- highlight / highlight-reel ----------
const starPts = (cx, cy, R, r) =>
  Array.from({ length: 10 }, (_, i) => {
    const rr = i % 2 === 0 ? R : r;
    const a = ((-90 + i * 36) * Math.PI) / 180;
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
  });
{
  const star = starPts(12, 14, 7.25, 3.25);
  const rays = [P.line(12, 2.5, 12, 4), P.line(4.25, 5.75, 5.25, 6.75), P.line(19.75, 5.75, 18.75, 6.75)];
  add({
    name: "highlight",
    tags: ["highlight", "best moment", "featured", "高光", "精彩时刻"],
    stroke: [P.d(rpolyD(star, 1)), ...rays],
    fill: (h) => h.union(grown(h, star, 1), bands(h, rays, 2.75)),
    secondary: (h) => h.areaD(rpolyD(star, 1)),
  });
}
{
  const holes = [-90, 30, 150].map((deg) => {
    const a = (deg * Math.PI) / 180;
    return [12 + 4.5 * Math.cos(a), 12 + 4.5 * Math.sin(a)];
  });
  const reel = {
    stroke: [P.circle(12, 12, 9), P.dot(12, 12, 0.5), ...holes.map(([x, y]) => P.circle(x, y, 1.5))],
    fill: (h) => h.sub(h.disc(12, 12, 9.75), h.disc(12, 12, 1), ...holes.map(([x, y]) => h.disc(x, y, 2))),
    secondary: (h) => h.disc(12, 12, 9),
  };
  variant(reel, "star", "highlight-reel", ["highlight reel", "montage", "best of", "高光集锦", "精彩合集"]);
}

// ---------- esports: crowned gamepad ----------
{
  const pad = gamepad(4.25);
  const crown = [[7.75, 8], [7.25, 3.5], [10, 5.5], [12, 2.75], [14, 5.5], [16.75, 3.5], [16.25, 8]];
  add({
    name: "esports",
    tags: ["esports", "competitive gaming", "pro gaming", "电竞", "电子竞技"],
    stroke: [P.d(rpolyD(crown, 0.5)), ...pad.stroke],
    fill: (h) => h.union(grown(h, crown, 0.5), pad.fill(h)),
    secondary: (h) => h.union(h.areaD(rpolyD(crown, 0.5)), pad.secondary(h)),
  });
}

// ---------- tournament: bracket into a winner ----------
{
  const lines = [
    P.poly([[2.5, 4.5], [7.5, 4.5], [7.5, 9.5], [2.5, 9.5]]),
    P.poly([[2.5, 14.5], [7.5, 14.5], [7.5, 19.5], [2.5, 19.5]]),
    P.poly([[7.5, 7], [12.5, 7], [12.5, 17], [7.5, 17]]),
    P.line(12.5, 12, 16, 12),
  ];
  add({
    name: "tournament",
    tags: ["tournament", "bracket", "competition", "锦标赛", "赛程", "对阵图"],
    stroke: [...lines, P.circle(18.75, 12, 2.75)],
    fill: (h) => h.union(bands(h, lines, 2.75), h.disc(18.75, 12, 3.9)),
    secondary: (h) => h.disc(18.75, 12, 2.75),
  });
}

// ---------- spectators ----------
variant(core("user"), G.eye, "spectator", ["spectator", "viewer", "watcher", "观众", "观战者"]);
{
  const eyeD = "M7 10s2-3.25 5-3.25S17 10 17 10s-2 3.25-5 3.25S7 10 7 10Z";
  const stand = [P.line(12, 16.5, 12, 20.5), P.line(8, 20.5, 16, 20.5)];
  add({
    name: "spectator-mode",
    tags: ["spectator mode", "watch mode", "observer", "观战模式", "旁观模式"],
    stroke: [P.rect(2.5, 3.5, 19, 13, 2.5), P.d(eyeD), P.dot(12, 10, 0.6), ...stand],
    fill: (h) =>
      h.union(h.sub(h.rrect(1.75, 2.75, 20.5, 14.5, 3.25), h.sub(h.union(h.areaD(eyeD), h.band(P.d(eyeD), 1.75)), h.disc(12, 10, 1.25))), bands(h, stand, 2.75)),
    secondary: (h) => h.rrect(2.5, 3.5, 19, 13, 2.5),
  });
}

// ---------- crosshairs: killcam (in a frame) / fps-game ----------
{
  const ticks = (r0, r1) => [P.line(12, 12 - r1, 12, 12 - r0), P.line(12, 12 + r0, 12, 12 + r1), P.line(12 - r1, 12, 12 - r0, 12), P.line(12 + r0, 12, 12 + r1, 12)];
  const aim = { stroke: [P.circle(18, 18, 3), P.dot(18, 18, 0.4)] };
  variant(lookup("./61-comm-content.cjs", "video-call"), aim, "killcam", ["killcam", "kill cam", "death replay", "击杀回放", "击杀镜头"]);
  const cross = ticks(3.5, 9.5);
  add({
    name: "fps-game",
    tags: ["fps", "shooter", "crosshair", "aim", "射击游戏", "准星"],
    stroke: [P.circle(12, 12, 6.5), ...cross, P.dot(12, 12, 0.5)],
    fill: (h) => h.union(h.band(P.circle(12, 12, 6.5), 3), bands(h, cross, 3), h.disc(12, 12, 1.5)),
    secondary: (h) => h.disc(12, 12, 6.5),
  });
}

variant(core("users"), G.bubble, "party-chat", ["party chat", "group voice", "组队聊天", "队伍语音"]);

// ---------- streamer: person with headset and mic ----------
{
  const head = P.circle(12, 9.5, 3.5);
  const band = P.d("M6.5 10.5V9.5a5.5 5.5 0 0 1 11 0v1");
  const cups = [P.rect(5, 9.5, 2.5, 4, 1), P.rect(16.5, 9.5, 2.5, 4, 1)];
  const boom = P.d("M17.75 13.5c0 2-1.5 3-3.75 3");
  const shoulders = P.d("M5 21.5a7 7 0 0 1 14 0");
  add({
    name: "streamer",
    tags: ["streamer", "broadcaster", "content creator", "主播", "游戏主播"],
    stroke: [head, band, ...cups, boom, shoulders],
    fill: (h) =>
      h.union(h.disc(12, 9.5, 4.25), bands(h, [band, boom, shoulders], 2.75), h.rrect(4.25, 8.75, 4, 5.5, 1.5), h.rrect(15.75, 8.75, 4, 5.5, 1.5)),
    secondary: (h) => h.disc(12, 9.5, 3.5),
  });
}

variant(lookup("./72-crm-marketing.cjs", "channel"), G.pad, "gaming-channel", ["gaming channel", "game channel", "游戏频道", "游戏频道号"]);

// ---------- moba: three-lane map ----------
{
  const lane = P.line(7.6, 16.4, 16.4, 7.6);
  add({
    name: "moba",
    tags: ["moba", "lanes", "arena map", "多人在线竞技", "MOBA"],
    stroke: [P.rect(3, 3, 18, 18, 2.5), lane, P.circle(6.5, 17.5, 1.5), P.circle(17.5, 6.5, 1.5)],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 3.25), h.band(lane, 1.75), h.sub(h.disc(6.5, 17.5, 2.4), h.disc(6.5, 17.5, 0.7)), h.sub(h.disc(17.5, 6.5, 2.4), h.disc(17.5, 6.5, 0.7))),
    secondary: (h) => h.rrect(3, 3, 18, 18, 2.5),
  });
}

// ---------- racing: steering wheel ----------
{
  const spokes = [P.line(3, 12, 9.25, 12), P.line(14.75, 12, 21, 12), P.line(12, 14.75, 12, 21)];
  add({
    name: "racing",
    tags: ["racing", "driving game", "steering wheel", "赛车", "竞速游戏"],
    stroke: [P.circle(12, 12, 9), P.circle(12, 12, 2.75), ...spokes],
    fill: (h) => h.sub(h.disc(12, 12, 9.75), h.sub(h.disc(12, 12, 8.25), h.disc(12, 12, 3.75), bands(h, spokes, 2.5))),
    secondary: (h) => h.disc(12, 12, 9),
  });
}

// ---------- sports-game: ball + gamepad ----------
{
  const seams = [P.line(3, 12, 21, 12), P.line(12, 3, 12, 21), P.d("M5.6 5.6c2 2 3 4 3 6.4s-1 4.4-3 6.4"), P.d("M18.4 5.6c-2 2-3 4-3 6.4s1 4.4 3 6.4")];
  const ball = {
    stroke: [P.circle(12, 12, 9), ...seams],
    fill: (h) => h.sub(h.disc(12, 12, 9.75), bands(h, seams, 1.5)),
    secondary: (h) => h.disc(12, 12, 9),
  };
  variant(ball, G.pad, "sports-game", ["sports game", "sports video game", "体育游戏", "球类游戏"]);
}

variant(core("host"), G.pad, "pc-gaming", ["pc gaming", "computer game", "PC 游戏", "电脑游戏"]);

// ---------- mobile-gaming: landscape phone with controls ----------
{
  const dpad = [P.line(5.25, 12, 8.75, 12), P.line(7, 10.25, 7, 13.75)];
  add({
    name: "mobile-gaming",
    tags: ["mobile gaming", "phone game", "手游", "移动游戏"],
    stroke: [P.rect(2, 6, 20, 12, 3), ...dpad, P.dot(15.5, 13, 0.5), P.dot(18, 10.75, 0.5)],
    fill: (h) => h.sub(h.rrect(1.25, 5.25, 21.5, 13.5, 3.75), bands(h, dpad, 1.75), h.disc(15.5, 13, 1.2), h.disc(18, 10.75, 1.2)),
    secondary: (h) => h.rrect(2, 6, 20, 12, 3),
  });
}

variant(core("cloud"), G.pad, "cloud-gaming", ["cloud gaming", "game streaming service", "云游戏", "云端游戏"]);

// ---------- keyboard-mouse ----------
{
  const keys = [P.dot(5.5, 11.5, 0.4), P.dot(8.5, 11.5, 0.4), P.dot(11.5, 11.5, 0.4), P.line(6, 15, 11, 15)];
  const wheel = P.line(19.25, 9.25, 19.25, 10.75);
  add({
    name: "keyboard-mouse",
    tags: ["keyboard and mouse", "pc controls", "键鼠", "键盘鼠标"],
    stroke: [P.rect(2, 8, 13, 10, 2), ...keys, P.rect(17, 7, 4.5, 10, 2.25), wheel],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(1.25, 7.25, 14.5, 11.5, 2.75), h.disc(5.5, 11.5, 1.1), h.disc(8.5, 11.5, 1.1), h.disc(11.5, 11.5, 1.1), h.band(keys[3], 1.75)),
        h.sub(h.rrect(16.25, 6.25, 6, 11.5, 3), h.band(wheel, 1.5)),
      ),
    secondary: (h) => h.union(h.rrect(2, 8, 13, 10, 2), h.rrect(17, 7, 4.5, 10, 2.25)),
  });
}

// =====================================================================
// News Media
// =====================================================================

const news = lookup("./30-user-notification.cjs", "news");

// ---------- newsroom: wall of screens ----------
{
  const screens = [[3, 3], [13, 3], [3, 10.5], [13, 10.5]];
  const stand = [P.line(12, 17, 12, 21), P.line(8, 21, 16, 21)];
  add({
    name: "newsroom",
    tags: ["newsroom", "video wall", "control room", "新闻编辑室", "新闻演播室"],
    stroke: [...screens.map(([x, y]) => P.rect(x, y, 8, 6, 1.5)), ...stand],
    fill: (h) => h.union(...screens.map(([x, y]) => h.rrect(x - 0.75, y - 0.75, 9.5, 7.5, 2.25)), bands(h, stand, 2.75)),
    secondary: (h) => h.union(...screens.map(([x, y]) => h.rrect(x, y, 8, 6, 1.5))),
  });
}

// ---------- headline: page led by a title block ----------
{
  const lines = [P.line(7, 14.5, 17, 14.5), P.line(7, 17.5, 13.5, 17.5)];
  add({
    name: "headline",
    tags: ["headline", "title", "top story", "标题", "头条"],
    stroke: [P.rect(3.5, 3, 17, 18, 2.5), P.rect(7, 6.5, 10, 4, 1), ...lines],
    fill: (h) => h.sub(h.rrect(2.75, 2.25, 18.5, 19.5, 3.25), h.sub(h.rrect(6.1, 5.6, 11.8, 5.8, 1.6), h.rrect(7.9, 7.4, 8.2, 2.2, 0.4)), bands(h, lines, 1.75)),
    secondary: (h) => h.rrect(3.5, 3, 17, 18, 2.5),
  });
}

// ---------- story: page over a page ----------
{
  const back = P.d("M8 5.5V5a2.5 2.5 0 0 1 2.5-2.5H18A2.5 2.5 0 0 1 20.5 5v11a2.5 2.5 0 0 1-2.5 2.5h-.5");
  const lines = [P.line(7, 11, 13, 11), P.line(7, 14.5, 13, 14.5), P.line(7, 18, 11, 18)];
  add({
    name: "story",
    tags: ["story", "feature", "long read", "报道", "故事"],
    stroke: [P.rect(3.5, 6.5, 13, 15, 2.5), back, ...lines],
    fill: (h) => h.union(h.sub(h.rrect(2.75, 5.75, 14.5, 16.5, 3.25), bands(h, lines, 1.75)), h.band(back, 2.75)),
    secondary: (h) => h.rrect(3.5, 6.5, 13, 15, 2.5),
  });
}

variant(core("user"), G.mic, "reporter", ["reporter", "correspondent", "field reporter", "记者", "出镜记者"]);

// ---------- press: press pass on a lanyard ----------
{
  const clip = P.line(12, 2.5, 12, 6.5);
  const lines = [P.line(13.75, 12, 16, 12), P.line(13.75, 15, 16, 15), P.line(8, 18, 16, 18)];
  add({
    name: "press",
    tags: ["press", "press pass", "media badge", "媒体", "记者证", "采访证"],
    stroke: [P.rect(5, 6.5, 14, 15, 2.5), clip, P.rect(8, 10.5, 3.5, 4.5, 1), ...lines],
    fill: (h) =>
      h.union(h.sub(h.rrect(4.25, 5.75, 15.5, 16.5, 3.25), h.sub(h.rrect(7.1, 9.6, 5.3, 6.3, 1.6), h.rrect(8.9, 11.4, 1.7, 2.7, 0.4)), bands(h, lines, 1.75)), h.band(clip, 2.75)),
    secondary: (h) => h.rrect(5, 6.5, 14, 15, 2.5),
  });
}
variant(core("file"), "share", "press-release", ["press release", "announcement", "新闻稿", "通稿"]);

// ---------- press-conference: lectern with microphones ----------
{
  const desk = P.d(rpolyD([[4.5, 13], [19.5, 13], [17.5, 21], [6.5, 21]], 1));
  const stems = [];
  const mics = [P.circle(12, 5.5, 2.75), P.d("M7 13a5 5 0 0 1 10 0")];
  add({
    name: "press-conference",
    tags: ["press conference", "briefing", "podium", "新闻发布会", "发布会"],
    stroke: [desk, ...stems, ...mics],
    fill: (h) =>
      h.union(grown(h, [[4.5, 13], [19.5, 13], [17.5, 21], [6.5, 21]], 1), h.band(mics[1], 2.75), h.disc(12, 5.5, 3.75)),
    secondary: (h) => h.areaD(rpolyD([[4.5, 13], [19.5, 13], [17.5, 21], [6.5, 21]], 1)),
  });
}

variant(news, G.waves, "news-live", ["live news", "breaking live", "新闻直播", "直播新闻"]);
variant(news, G.play, "news-video", ["news video", "video report", "新闻视频", "视频新闻"]);
variant(news, G.bars, "news-audio", ["news audio", "audio news", "news podcast", "新闻音频", "音频新闻"]);
variant(news, G.image, "news-photo", ["news photo", "photojournalism", "新闻图片", "新闻摄影"]);

// ---------- news-feed: rss ----------
{
  const arcs = [P.d("M4.5 11a8.5 8.5 0 0 1 8.5 8.5"), P.d("M4.5 4.5a15 15 0 0 1 15 15")];
  add({
    name: "news-feed",
    tags: ["news feed", "rss", "subscription feed", "新闻订阅", "RSS"],
    stroke: [P.dot(5.5, 18.5, 0.75), ...arcs],
    fill: (h) => h.union(h.disc(5.5, 18.5, 2.25), bands(h, arcs, 3)),
    secondary: (h) => h.areaD("M4.5 4.5a15 15 0 0 1 15 15H4.5Z"),
  });
}

// ---------- bulletin: notice board on legs ----------
{
  const lines = [P.line(7, 8, 17, 8), P.line(7, 11.75, 13.5, 11.75)];
  const legs = [P.line(6.5, 16.5, 5.25, 21), P.line(17.5, 16.5, 18.75, 21)];
  add({
    name: "bulletin",
    tags: ["bulletin", "notice board", "news board", "公告栏", "简报"],
    stroke: [P.rect(3, 3.5, 18, 13, 2.5), ...lines, ...legs],
    fill: (h) => h.union(h.sub(h.rrect(2.25, 2.75, 19.5, 14.5, 3.25), bands(h, lines, 1.75)), bands(h, legs, 2.75)),
    secondary: (h) => h.rrect(3, 3.5, 18, 13, 2.5),
  });
}

variant(news, G.cloud, "weather-news", ["weather news", "forecast", "天气新闻", "天气预报"]);
variant(news, G.trophy, "sports-news", ["sports news", "sports report", "体育新闻", "体育资讯"]);
variant(news, G.chart, "business-news", ["business news", "financial news", "market news", "财经新闻", "商业新闻"]);
variant(news, G.globe, "world-news", ["world news", "international news", "国际新闻", "全球新闻"]);
variant(news, G.pin, "local-news", ["local news", "regional news", "本地新闻", "地方新闻"]);

// ---------- fact-check: magnifier over a check ----------
{
  const check = P.poly([[7.75, 10.75], [9.75, 12.75], [13.25, 8.75]]);
  add({
    name: "fact-check",
    tags: ["fact check", "verify claim", "核查", "事实核查"],
    stroke: [P.circle(10.5, 10.5, 6.5), check, P.line(15.25, 15.25, 20, 20)],
    fill: (h) => h.union(h.sub(h.disc(10.5, 10.5, 7.5), h.band(check, 1.75)), h.band(P.line(15.5, 15.5, 20, 20), 3.5)),
    secondary: (h) => h.disc(10.5, 10.5, 6.5),
  });
}

variant(core("file"), G.link, "source", ["source", "citation", "reference", "来源", "信源", "出处"]);

// ---------- soundbite: bubble holding a waveform ----------
{
  const bubble = [[3, 4], [21, 4], [21, 17], [10.5, 17], [6.5, 20.5], [6.5, 17], [3, 17]];
  const bars = [P.line(8, 9.5, 8, 11.5), P.line(10.75, 8, 10.75, 13), P.line(13.5, 9, 13.5, 12), P.line(16.25, 9.75, 16.25, 11.25)];
  add({
    name: "soundbite",
    tags: ["soundbite", "quote clip", "audio quote", "原声摘录", "采访原声"],
    stroke: [P.d(rpolyD(bubble, 2)), ...bars],
    fill: (h) => h.sub(grown(h, bubble, 2), bands(h, bars, 1.75)),
    secondary: (h) => h.areaD(rpolyD(bubble, 2)),
  });
}

variant(lookup("./90-media-device.cjs", "film"), G.play, "broll-news", ["b-roll", "broll", "cutaway footage", "空镜素材", "B-roll"]);
variant(lookup("./20-actions.cjs", "archive"), G.play, "archive-footage", ["archive footage", "stock footage", "file footage", "资料画面", "历史影像"]);
variant(news, G.box, "news-package", ["news package", "packaged story", "新闻成片", "新闻包"]);

// ---------- news-desk / news-anchor ----------
{
  const shoulders = P.d("M6.5 14a5.5 5.5 0 0 1 11 0");
  const desk = [P.line(2.5, 14, 21.5, 14), P.poly([[4.5, 14], [4.5, 20.5], [19.5, 20.5], [19.5, 14]])];
  add({
    name: "news-desk",
    tags: ["news desk", "anchor desk", "studio desk", "新闻主播台", "播报台"],
    stroke: [P.circle(12, 6.25, 3), shoulders, ...desk],
    fill: (h) => h.union(h.disc(12, 6.25, 4), h.areaD("M6.5 14a5.5 5.5 0 0 1 11 0Z"), h.band(shoulders, 2.75), h.rrect(3.75, 12.75, 16.5, 8.5, 1), h.band(desk[0], 2.75)),
    secondary: (h) => h.rrect(4.5, 14, 15, 6.5, 0.5),
  });
}
{
  const shoulders = P.d("M7.5 17.5a4.5 4.5 0 0 1 9 0");
  const stand = [P.line(12, 17.5, 12, 21), P.line(8, 21, 16, 21)];
  add({
    name: "news-anchor",
    tags: ["news anchor", "presenter", "newscaster", "新闻主播", "主持人"],
    stroke: [P.rect(2.5, 3, 19, 14.5, 2.5), P.circle(12, 8.75, 2.5), shoulders, ...stand],
    fill: (h) =>
      h.union(h.sub(h.rrect(1.75, 2.25, 20.5, 16, 3.25), h.band(P.circle(12, 8.75, 2.5), 1.75), h.band(shoulders, 1.75)), bands(h, stand, 2.75)),
    secondary: (h) => h.rrect(2.5, 3, 19, 14.5, 2.5),
  });
}

// =====================================================================
// Learning Media
// =====================================================================

// ---------- course: mortarboard ----------
{
  const board = [[12, 4.5], [21.5, 9], [12, 13.5], [2.5, 9]];
  const cap = P.d("M6.25 11.25v4.25c0 1.65 2.6 3 5.75 3s5.75-1.35 5.75-3v-4.25");
  const tassel = P.line(21.5, 9, 21.5, 14);
  add({
    name: "course",
    tags: ["course", "education", "graduation", "课程", "学习", "学位帽"],
    stroke: [P.d(rpolyD(board, 0.75)), cap, tassel],
    fill: (h) => h.union(grown(h, board, 0.75), h.areaD("M6.25 11.25v4.25c0 1.65 2.6 3 5.75 3s5.75-1.35 5.75-3v-4.25Z"), bands(h, [cap, tassel], 2.75)),
    secondary: (h) => h.areaD(rpolyD(board, 0.75)),
  });
}

// ---------- lesson: open book ----------
const BOOK = "M12 6.5C10 5 7 4.5 3 5v13c4-.5 7-.1 9 1.5 2-1.6 5-2 9-1.5V5c-4-.5-7 0-9 1.5Z";
const spine = P.line(12, 6.5, 12, 19.5);
const lesson = add({
  name: "lesson",
  tags: ["lesson", "open book", "study", "课时", "课程内容", "翻开的书"],
  stroke: [P.d(BOOK), spine],
  fill: (h) => h.sub(h.union(h.areaD(BOOK), h.band(P.d(BOOK), 1.5)), h.band(P.line(12, 7.75, 12, 18.25), 1.5)),
  secondary: (h) => h.areaD(BOOK),
});

// ---------- lecture: speaker beside a board ----------
const lecture = (() => {
  const pointer = P.line(7.5, 13.5, 10.5, 10.5);
  const body = P.d("M2 21v-3.5a3 3 0 0 1 6 0V21");
  return add({
    name: "lecture",
    tags: ["lecture", "talk", "teaching", "讲座", "授课"],
    stroke: [P.rect(9.5, 3, 12, 9, 1.5), P.circle(5, 10.5, 2), body, pointer],
    fill: (h) => h.union(h.rrect(8.75, 2.25, 13.5, 10.5, 2.25), h.disc(5, 10.5, 3), h.areaD("M2 21v-3.5a3 3 0 0 1 6 0V21Z"), bands(h, [body, pointer], 2.75)),
    secondary: (h) => h.rrect(9.5, 3, 12, 9, 1.5),
  });
})();

variant(lesson, G.play, "tutorial", ["tutorial", "how-to", "guide video", "教程", "教学视频"]);

// ---------- webinar: laptop with a presenter on screen ----------
{
  const shoulders = P.d("M8.75 15.5a3.25 3.25 0 0 1 6.5 0");
  const base = P.line(2.5, 19.5, 21.5, 19.5);
  add({
    name: "webinar",
    tags: ["webinar", "online seminar", "web class", "网络研讨会", "线上讲座"],
    stroke: [P.rect(4, 4, 16, 11.5, 2), P.circle(12, 8.5, 1.75), shoulders, base],
    fill: (h) => h.union(h.sub(h.rrect(3.25, 3.25, 17.5, 13, 2.75), h.band(P.circle(12, 8.5, 1.75), 1.5), h.band(shoulders, 1.5)), h.band(base, 2.75)),
    secondary: (h) => h.rrect(4, 4, 16, 11.5, 2),
  });
}

variant(lookup("./90-media-device.cjs", "video"), G.cap, "classroom-video", ["classroom video", "class recording", "课堂视频", "教学录像"]);
variant(core("host"), G.cap, "screen-lesson", ["screen lesson", "screencast lesson", "录屏课", "屏幕课程"]);

// ---------- presentation easel, slide, slides ----------
{
  const legs = [P.line(12, 15.5, 8, 21), P.line(12, 15.5, 16, 21)];
  const easel = {
    stroke: [P.rect(3, 3.5, 18, 12, 2), ...legs],
    fill: (h) => h.union(h.rrect(2.25, 2.75, 19.5, 13.5, 2.75), bands(h, legs, 2.75)),
    secondary: (h) => h.rrect(3, 3.5, 18, 12, 2),
  };
  variant(easel, G.play, "presentation-video", ["presentation video", "recorded talk", "演示视频", "讲解视频"]);
}
const slide = (() => {
  const lines = [P.line(6, 9.5, 12, 9.5), P.line(6, 13, 18, 13), P.line(6, 16, 14, 16)];
  return add({
    name: "slide",
    tags: ["slide", "presentation page", "幻灯片", "单页"],
    stroke: [P.rect(2.5, 5, 19, 14, 2), ...lines],
    fill: (h) => h.sub(h.rrect(1.75, 4.25, 20.5, 15.5, 2.75), bands(h, lines, 1.75)),
    secondary: (h) => h.rrect(2.5, 5, 19, 14, 2),
  });
})();
{
  const back = P.d("M6.5 7.5V6a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H18");
  const lines = [P.line(6, 12, 11.5, 12), P.line(6, 15.5, 14, 15.5)];
  add({
    name: "slides",
    tags: ["slides", "slide deck", "presentation", "幻灯片组", "演示文稿"],
    stroke: [P.rect(2.5, 7.5, 15.5, 12, 2), back, ...lines],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 6.75, 17, 13.5, 2.75), bands(h, lines, 1.75)), h.band(back, 2.75)),
    secondary: (h) => h.rrect(2.5, 7.5, 15.5, 12, 2),
  });
}

variant(lookup("./61-comm-content.cjs", "clipboard-text"), "question", "quiz", ["quiz", "test", "exam", "测验", "小测"]);
variant(core("user"), G.board, "instructor", ["instructor", "teacher", "tutor", "讲师", "老师"]);

// ---------- student: head under a mortarboard ----------
{
  const board = [[12, 2.5], [19, 5.75], [12, 9], [5, 5.75]];
  const face = P.d("M8.5 8.25a3.6 3.6 0 1 0 7 0");
  const shoulders = P.d("M5 21.5a7 7 0 0 1 14 0");
  const tassel = P.line(19, 5.75, 19, 9.5);
  add({
    name: "student",
    tags: ["student", "learner", "pupil", "学生", "学员"],
    stroke: [P.d(rpolyD(board, 0.5)), face, shoulders, tassel],
    fill: (h) => h.union(grown(h, board, 0.5), h.disc(12, 8.75, 4.25), bands(h, [shoulders, tassel], 2.75), h.areaD("M5 21.5a7 7 0 0 1 14 0Z")),
    secondary: (h) => h.areaD(rpolyD(board, 0.5)),
  });
}

// ---------- whiteboard: board with a scribble and tray ----------
{
  const scribble = P.d("M6.5 11.5c1.25-2.75 2.75-2.75 3.75 0s2.75 2.75 4 0 2.25-2 3.25-1");
  const tray = P.line(7, 20.5, 17, 20.5);
  add({
    name: "whiteboard",
    tags: ["whiteboard", "board", "drawing board", "白板", "画板"],
    stroke: [P.rect(2.5, 3.5, 19, 13.5, 2), scribble, tray],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 2.75, 20.5, 15, 2.75), h.band(scribble, 1.75)), h.band(tray, 2.75)),
    secondary: (h) => h.rrect(2.5, 3.5, 19, 13.5, 2),
  });
}

variant(slide, "edit", "annotation-learning", ["annotation", "slide notes", "markup", "学习批注", "课件批注"]);
variant(lesson, G.bookmark, "bookmark-learning", ["lesson bookmark", "saved lesson", "学习书签", "课程收藏"]);
variant(lookup("./61-comm-content.cjs", "note"), G.cap, "note-learning", ["study notes", "lesson notes", "学习笔记", "课堂笔记"]);
variant(lookup("./50-files-table.cjs", "file-text"), G.cap, "transcript-learning", ["lesson transcript", "lecture transcript", "课程文稿", "讲稿"]);
variant(lookup("./90-media-device.cjs", "closed-caption"), G.cap, "captions-learning", ["lesson captions", "course subtitles", "课程字幕", "学习字幕"]);
variant(core("dashboard"), G.cap, "playback-speed-learning", ["lesson speed", "study speed", "学习倍速", "课程倍速"]);
variant(lesson, "arrow-down", "download-lesson", ["download lesson", "save offline", "下载课程", "课程下载"]);
variant(lesson, G.offline, "offline-learning", ["offline learning", "offline lesson", "离线学习", "离线课程"]);
variant(lesson, G.pie, "progress-learning", ["learning progress", "course progress", "学习进度", "课程进度"]);
variant(lesson, "check", "completed-lesson", ["completed lesson", "lesson done", "已完成课程", "已学完"]);
variant(lesson, "lock", "locked-lesson", ["locked lesson", "premium lesson", "未解锁课程", "锁定课程"]);
variant(lesson, G.eye, "preview-lesson", ["preview lesson", "free preview", "试看", "课程预览"]);
variant(lecture, G.waves, "live-class", ["live class", "live lesson", "直播课", "在线直播课"]);
variant(lecture, G.play, "recorded-class", ["recorded class", "on-demand class", "录播课", "回放课程"]);
variant(core("file"), G.cap, "resource-file", ["course resource", "learning material", "课程资料", "学习资源"]);

// =====================================================================
// Workflow & Automation
// =====================================================================

variant(lookup("./64-workflow-approval.cjs", "workflow"), G.play, "workflow-media", ["media workflow", "media flow", "媒体工作流", "媒资流程"]);
variant(lookup("./50-files-table.cjs", "file-text"), G.bolt, "automation-rule", ["automation rule", "rule", "自动化规则", "触发规则"]);

// ---------- job: task window with a progress line ----------
const job = add({
  name: "job",
  tags: ["job", "task", "processing job", "任务", "作业"],
  stroke: [P.rect(3, 3.5, 18, 17, 2.5), P.line(3, 8, 21, 8), P.line(7, 12.5, 17, 12.5), P.line(7, 16.5, 12.5, 16.5)],
  fill: (h) => h.sub(h.rrect(2.25, 2.75, 19.5, 18.5, 3.25), bands(h, [P.line(3.5, 8, 20.5, 8), P.line(7, 12.5, 17, 12.5), P.line(7, 16.5, 12.5, 16.5)], 1.75)),
  secondary: (h) => h.rrect(3, 3.5, 18, 17, 2.5),
});
variant(job, G.play, "job-running", ["job running", "in progress", "任务运行中", "处理中"]);
variant(job, G.pause, "job-paused", ["job paused", "on hold", "任务已暂停", "暂停任务"]);
variant(job, "x", "job-failed", ["job failed", "task error", "任务失败", "处理失败"]);
variant(job, "check", "job-complete", ["job complete", "task done", "任务完成", "处理完成"]);
variant(job, "clock", "schedule-job", ["scheduled job", "timed task", "定时任务", "计划任务"]);
variant(job, G.replay, "recurring-job", ["recurring job", "repeat task", "周期任务", "循环任务"]);

variant(lookup("./20-actions.cjs", "batch"), "settings", "batch-process", ["batch process", "bulk processing", "批量处理", "批处理"]);
variant(core("folder"), G.eye, "watch-folder", ["watch folder", "hot folder", "监视文件夹", "热文件夹"]);

variant(lookup("./20-actions.cjs", "import"), G.bolt, "auto-import", ["auto import", "automatic ingest", "自动导入", "自动入库"]);
variant(lookup("./61-comm-content.cjs", "tag"), G.bolt, "auto-tag", ["auto tag", "auto label", "自动标签", "智能打标"]);
variant(lookup("./61-comm-content.cjs", "microphone"), G.bolt, "auto-transcribe", ["auto transcribe", "speech to text", "自动转写", "语音转文字"]);
variant(lookup("./90-media-device.cjs", "closed-caption"), G.bolt, "auto-caption", ["auto caption", "automatic subtitles", "自动字幕", "智能字幕"]);
variant(core("copy"), G.bolt, "auto-proxy", ["auto proxy", "proxy generation", "自动代理文件", "自动生成代理"]);
variant(lookup("./50-files-table.cjs", "file-video"), G.bolt, "auto-transcode", ["auto transcode", "automatic encoding", "自动转码", "自动编码"]);
variant(lookup("./93-builder-exchange.cjs", "publish"), G.bolt, "auto-publish", ["auto publish", "scheduled publish", "自动发布", "定时发布"]);
variant(core("hard-drive"), G.bolt, "auto-backup", ["auto backup", "scheduled backup", "自动备份", "定时备份"]);
variant(lookup("./20-actions.cjs", "archive"), G.bolt, "auto-archive", ["auto archive", "archive rule", "自动归档", "定时归档"]);

variant(lookup("./72-crm-marketing.cjs", "pipeline"), G.play, "media-pipeline", ["media pipeline", "processing chain", "媒体管线", "媒体处理流水线"]);
{
  const node = lookup("./64-workflow-approval.cjs", "node");
  variant(node, "settings", "processing-node", ["processing node", "worker node", "处理节点", "加工节点"]);
  variant(node, G.sparkle, "render-node", ["render node", "render worker", "渲染节点", "渲染机"]);
  variant(node, G.swap, "transcode-node", ["transcode node", "encoder node", "转码节点", "编码节点"]);
}

module.exports = {
  defs,
  aliases: {
    // Declared here, not on the def, so the game-* variants don't inherit it.
    game: ["controller-input"],
    // Drawn identically to `user-edit`, so these names alias it.
    "user-edit": ["journalist"],
    // Drawn identically to `review-changes`, so these names alias it.
    "review-changes": ["assignment"],
    // Same pictures as existing icons.
    news: ["newspaper"],
    medal: ["achievement"],
    headset: ["voice-chat"],
    faq: ["question-answer"],
    chats: ["discussion"],
    condition: ["decision-node"],
    "file-check": ["source-verified"],
  },
};
