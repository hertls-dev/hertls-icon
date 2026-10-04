// Set 101: Media — Image (图像与图片), Crop & Transform (裁剪与变换), Editing (剪辑),
// Transitions (转场), Video Effects (视频特效).
//
// Families share one skeleton: image-* badges on the core image, *-clip badges on a horizontal
// film-strip clip, timeline edits on track bars, transitions on the bowtie. Synonyms that would
// draw the same picture (mirror / flip-horizontal, blade / razor, mosaic / pixelate…) are aliases.
const { P, h: H, rpolyD, clipPrims: clipRaw, rotateDef, withBadge, withSlash, paper, BADGES } = require("../lib.cjs");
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
// Every icon here files under media (modifiers would otherwise inherit their base's categories).
const add = (def) => {
  defs.push({ ...def, categories: MEDIA });
  return defs[defs.length - 1];
};

// ---------- geometry helpers ----------
/** lib's clipPrims, with multi-part results split into one open path each (so they can be re-clipped). */
/** Rounded rect as path data (rotateDef can't rotate rect prims). */
const rectD = (x, y, w, hh, r) =>
  `M${x + r} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + hh - r}a${r} ${r} 0 0 1 -${r} ${r}H${x + r}a${r} ${r} 0 0 1 -${r} -${r}V${y + r}a${r} ${r} 0 0 1 ${r} -${r}Z`;
const splitPrims = (prims) => prims.flatMap((p) => (p.t === "d" ? p.d.split(/(?=M)/).map((d) => P.d(d)) : [p]));
const clipPrims = (prims, knock) => splitPrims(clipRaw(splitPrims(prims), knock));
/** Defs built by badge/slash modifiers carry multi-part paths; split them before modifying again. */
const splitDef = (def) => ({ ...def, stroke: splitPrims(def.stroke) });
const bands = (h, prims, w = 2.75) => h.union(prims.map((p) => h.band(p, w)));
/** Area of a closed prim, grown by g on every side (fill silhouettes). */
const grownArea = (h, p, g = 0.75) => {
  if (p.t === "rect") return h.rrect(p.x - g, p.y - g, p.w + 2 * g, p.h + 2 * g, p.r + g);
  if (p.t === "circle") return h.disc(p.cx, p.cy, p.r + g);
  return h.union(h.area(p), h.band(p, g * 2));
};
const closedArea = (h, p) => (p.t === "dot" ? h.disc(p.x, p.y, p.r + 1) : h.area(p));

/**
 * One definition from stroke prims:
 *   solid  closed prims filled solid in the fill weight (grown to the stroke's outer edge)
 *   knock  prims cut out of the fill weight (inner detail), at width `knockW`
 *   sec    closed prims for the duotone surface (defaults to `solid`)
 * Every stroke prim that is not solid is banded into the fill weight.
 */
function mk({ name, tags, stroke, solid = [], knock = [], knockW = 1.75, sec, extraFill, aliases }) {
  const rest = stroke.filter((p) => !solid.includes(p));
  return {
    name,
    tags,
    ...(aliases ? { aliases } : {}),
    stroke,
    fill: (h) => {
      const parts = [...solid.map((p) => grownArea(h, p)), ...rest.map((p) => (p.t === "dot" ? h.disc(p.x, p.y, p.r + 1.4) : h.band(p, 2.75)))];
      if (extraFill) parts.push(extraFill(h));
      const body = h.union(parts);
      return knock.length ? h.sub(body, bands(h, knock, knockW)) : body;
    },
    secondary: (h) => {
      const list = sec ?? solid;
      if (typeof list === "function") return list(h);
      if (list.length) return h.union(list.map((p) => closedArea(h, p)));
      return h.disc(12, 12, 9);
    },
  };
}

const arrowHead = (x, y, dir, s = 2.5) => {
  // Open chevron with its tip at (x, y), pointing along dir (degrees, 0 = right).
  const a = (dir * Math.PI) / 180;
  const back = (t) => [x - s * Math.cos(a + t), y - s * Math.sin(a + t)];
  return P.poly([back(Math.PI / 4), [x, y], back(-Math.PI / 4)]);
};
const arrow = (x1, y1, x2, y2, s = 2.5) => {
  const dir = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return [P.line(x1, y1, x2, y2), arrowHead(x2, y2, dir, s)];
};
const doubleArrow = (x1, y1, x2, y2, s = 2.5) => {
  const dir = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return [P.line(x1, y1, x2, y2), arrowHead(x2, y2, dir, s), arrowHead(x1, y1, dir + 180, s)];
};
/** Dashed straight line: n dashes, evenly spaced. */
const dashed = (x1, y1, x2, y2, n) => {
  const out = [];
  const seg = 1 / (2 * n - 1);
  for (let i = 0; i < n; i++) {
    const t0 = 2 * i * seg;
    const t1 = t0 + seg;
    out.push(P.line(x1 + (x2 - x1) * t0, y1 + (y2 - y1) * t0, x1 + (x2 - x1) * t1, y1 + (y2 - y1) * t1));
  }
  return out;
};
const rot = ([x, y], deg, [cx, cy] = [12, 12]) => {
  const a = (deg * Math.PI) / 180;
  return [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)];
};
const sparkle = (cx, cy, R) => {
  const k = R * 0.18;
  return `M${cx} ${cy - R}Q${cx + k} ${cy - k} ${cx + R} ${cy}Q${cx + k} ${cy + k} ${cx} ${cy + R}Q${cx - k} ${cy + k} ${cx - R} ${cy}Q${cx - k} ${cy - k} ${cx} ${cy - R}Z`;
};

/** Mirror a definition left-right (x -> 24 - x). */
function mirrorPrim(p) {
  switch (p.t) {
    case "poly":
      return { ...p, pts: p.pts.map(([x, y]) => [24 - x, y]) };
    case "circle":
      return { ...p, cx: 24 - p.cx };
    case "dot":
      return { ...p, x: 24 - p.x };
    case "rect":
      return { ...p, x: 24 - p.x - p.w };
    case "d": {
      const path = paper.PathItem.create(p.d);
      path.scale(-1, 1, H.C);
      return { t: "d", d: path.getPathData(null, 2) };
    }
    default:
      throw new Error(p.t);
  }
}
const flipped = (item) => {
  const c = item.clone();
  c.scale(-1, 1, H.C);
  return c;
};
const mirrorDef = (def, overrides) => ({
  ...def,
  ...overrides,
  stroke: def.stroke.map(mirrorPrim),
  fill: (h) => flipped(def.fill(h)),
  secondary: (h) => flipped(def.secondary(h)),
});

/** Custom glyph in the bottom-right badge zone (same knockout as withBadge). */
function withGlyph(baseDef, glyph, overrides, w = 2.5) {
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(baseDef.stroke, knock), ...glyph];
  knock.remove();
  return {
    ...baseDef,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(baseDef.fill(h), h.disc(18, 18, 6)), bands(h, glyph, w)),
    secondary: (h) => h.sub(baseDef.secondary(h), h.disc(18, 18, 5.5)),
  };
}

// Badge glyphs around (18, 18) that lib's BADGES doesn't have.
const G = {
  eye: [P.d("M14.25 18s1.4-2.75 3.75-2.75 3.75 2.75 3.75 2.75-1.4 2.75-3.75 2.75-3.75-2.75-3.75-2.75Z"), P.dot(18, 18)],
  link: [
    P.d("M17.1 16.4l.95-.95a1.9 1.9 0 0 1 2.7 2.7l-.95.95"),
    P.d("M18.9 19.6l-.95.95a1.9 1.9 0 0 1-2.7-2.7l.95-.95"),
    P.line(17, 19, 19, 17),
  ],
  unlink: [
    P.d("M17.1 16.4l.95-.95a1.9 1.9 0 0 1 2.7 2.7l-.95.95"),
    P.d("M18.9 19.6l-.95.95a1.9 1.9 0 0 1-2.7-2.7l.95-.95"),
    P.line(15, 15, 15.6, 15.6),
    P.line(21, 21, 20.4, 20.4),
  ],
  archive: [P.rect(14.5, 14.75, 7, 2.25, 0.6), P.d("M15.25 17v3a1 1 0 0 0 1 1h3.5a1 1 0 0 0 1-1v-3"), P.line(17.25, 18.75, 18.75, 18.75)],
  restore: [P.d("M15.25 16.25A3.5 3.5 0 1 1 14.6 19"), P.poly([[14.75, 14.25], [15.25, 16.25], [17.25, 15.9]])],
  replace: [P.line(15, 16, 20.75, 16), P.poly([[19, 14.25], [20.75, 16], [19, 17.75]]), P.line(21, 20, 15.25, 20), P.poly([[17, 18.25], [15.25, 20], [17, 21.75]])],
  info: [P.dot(18, 15), P.line(18, 17.75, 18, 21.25)],
  tag: [P.d(rpolyD([[14.75, 14.75], [18.25, 14.75], [21.5, 18], [18, 21.5], [14.75, 18.25]], 0.75)), P.dot(17, 17)],
  quality: [P.d(rpolyD([[14.75, 16.75], [16.25, 14.75], [19.75, 14.75], [21.25, 16.75], [18, 21.25]], 0.5)), P.line(15, 16.85, 21, 16.85)],
  pixels: [P.rect(14.75, 14.75, 3.25, 3.25, 0.5), P.rect(18, 18, 3.25, 3.25, 0.5)],
  paste: [P.rect(15, 15.5, 6, 6, 1), P.line(16.75, 14.75, 19.25, 14.75)],
  snow: [P.line(18, 14.25, 18, 21.75), ...[30, 150].map((deg) => P.line(...rot([18, 14.25], deg, [18, 18]), ...rot([18, 21.75], deg, [18, 18])))],
  sync: [
    P.d("M15 17.5a3.1 3.1 0 0 1 5.6-1.1"),
    P.poly([[20.9, 14.6], [20.75, 16.5], [18.9, 16.3]]),
    P.d("M21 18.5a3.1 3.1 0 0 1-5.6 1.1"),
    P.poly([[15.1, 21.4], [15.25, 19.5], [17.1, 19.7]]),
  ],
  sparkle: [P.d(sparkle(18, 18, 3.75))],
  zoom: [P.line(15, 21, 21, 15), P.poly([[17.75, 15], [21, 15], [21, 18.25]]), P.poly([[15, 17.75], [15, 21], [18.25, 21]])],
  spin: [P.d("M21 18a3 3 0 1 1-.9-2.15"), P.poly([[20.6, 13.9], [20.4, 16.1], [18.25, 15.9]])],
  blur: [P.d("M18 14.5a3.5 3.5 0 0 0 0 7"), P.dot(19.5, 14.85), P.dot(21.15, 16.5), P.dot(21.15, 19.5), P.dot(19.5, 21.15)],
  bolt: [P.poly([[19, 14.25], [15.5, 18.5], [20.5, 17.5], [17, 21.75]])],
  rays: [P.circle(18, 18, 1.5), P.line(18, 14.25, 18, 14.75), P.line(18, 21.25, 18, 21.75), P.line(14.25, 18, 14.75, 18), P.line(21.25, 18, 21.75, 18), P.line(15.4, 15.4, 15.75, 15.75), P.line(20.6, 20.6, 20.25, 20.25), P.line(20.6, 15.4, 20.25, 15.75), P.line(15.4, 20.6, 15.75, 20.25)],
  morph: [P.circle(16.25, 16.25, 2), P.rect(17.5, 17.5, 4, 4, 0.75)],
  luma: [P.circle(18, 18, 3.5), P.line(18, 14.5, 18, 21.5), P.line(18, 16, 20.5, 16), P.line(18, 18, 21.25, 18), P.line(18, 20, 20.5, 20)],
  "arrow-left": [P.line(21, 18, 15, 18), P.poly([[17.5, 15.5], [15, 18], [17.5, 20.5]])],
};

// =====================================================================
// Image 图像与图片
// =====================================================================
const IMAGE = base("image");
// Glyphs with close parallel strokes get a thinner fill so they don't fuse into a blob.
const THIN_GLYPHS = new Set(["link", "unlink", "replace", "tag", "archive", "sync"]);
const glyphW = (glyph) => (THIN_GLYPHS.has(Object.keys(G).find((k) => G[k] === glyph)) ? 2 : 2.5);
const img = (glyphOrBadge, name, tags) =>
  add(
    typeof glyphOrBadge === "string"
      ? withBadge(IMAGE, glyphOrBadge, { name, tags })
      : withGlyph(IMAGE, glyphOrBadge, { name, tags }, glyphW(glyphOrBadge)),
  );
img("search", "image-search", ["search image", "reverse image search", "find photo", "搜索图片", "以图搜图", "查找图片"]);
img("check", "image-check", ["image approved", "image ok", "selected image", "图片已确认", "图片通过", "选中图片"]);
img("alert", "image-error", ["image error", "broken image", "load failed", "图片错误", "图片加载失败", "图片异常"]);
img(G.eye, "image-preview", ["preview image", "view image", "image viewer", "预览图片", "查看图片", "看图"]);
img("arrow-down", "image-download", ["download image", "save image", "下载图片", "保存图片"]);
img("arrow-up", "image-upload", ["upload image", "add photo", "上传图片", "上传照片"]);
img("share", "image-share", ["share image", "send photo", "分享图片", "分享照片"]);
img(G.link, "image-link", ["image link", "image url", "link photo", "图片链接", "图片地址", "外链图片"]);
img("lock", "image-lock", ["lock image", "protected image", "locked photo", "锁定图片", "图片加密"]);
img("unlock", "image-unlock", ["unlock image", "unlocked photo", "解锁图片"]);
img("star", "image-favorite", ["favorite image", "starred photo", "收藏图片", "喜欢的照片"]);
img(G.archive, "image-archive", ["archive image", "archived photo", "归档图片", "图片存档"]);
img(G.restore, "image-restore", ["restore image", "recover photo", "恢复图片", "还原图片"]);
img(G.replace, "image-replace", ["replace image", "swap image", "change photo", "替换图片", "更换图片"]);
img(G.tag, "image-metadata", ["image metadata", "exif", "photo tags", "图片元数据", "EXIF", "图片标签"]);
img(G.info, "image-info", ["image info", "image details", "photo properties", "图片信息", "图片详情", "图片属性"]);
img(G.quality, "image-quality", ["image quality", "high quality", "hq", "图片质量", "画质", "高清"]);
img(G.pixels, "image-resolution", ["image resolution", "pixels", "dpi", "图片分辨率", "像素", "分辨率"]);

// ---------- image-placeholder: dashed frame with a faint mountain ----------
{
  const edges = [
    ...dashed(7.5, 3.5, 16.5, 3.5, 2),
    ...dashed(7.5, 20.5, 16.5, 20.5, 2),
    ...dashed(3.5, 8, 3.5, 16, 2),
    ...dashed(20.5, 8, 20.5, 16, 2),
  ];
  const corners = [
    P.d("M3.5 5.5v-0a2 2 0 0 1 2-2"),
    P.d("M18.5 3.5a2 2 0 0 1 2 2"),
    P.d("M20.5 18.5a2 2 0 0 1-2 2"),
    P.d("M5.5 20.5a2 2 0 0 1-2-2"),
  ];
  const hill = P.poly([[7, 16.5], [10.5, 12.5], [13, 15], [14.5, 13.5], [17, 16.5]]);
  add(
    mk({
      name: "image-placeholder",
      tags: ["image placeholder", "empty image", "no image", "图片占位", "空图片", "占位图"],
      stroke: [...edges, ...corners, hill, P.dot(15, 8.5, 0.5)],
      sec: [P.rect(3.5, 3.5, 17, 17, 2)],
    }),
  );
}

// ---------- gallery / library: synonyms of the existing media library (stacked photos) ----------
// image-gallery, image-library -> media-library (aliases below).

// ---------- thumbnail: page with a small picture + caption lines ----------
{
  const page = P.rect(3, 3.5, 18, 17, 2.5);
  const pic = P.rect(6.5, 7, 6, 5, 1);
  const lines = [P.line(15.5, 8, 17.5, 8), P.line(15.5, 11, 17.5, 11), P.line(6.5, 16, 17.5, 16)];
  add(
    mk({
      name: "thumbnail",
      tags: ["thumbnail", "preview image", "cover image", "缩略图", "预览图", "封面图"],
      stroke: [page, pic, ...lines],
      solid: [page],
      knock: [pic, ...lines],
      sec: [pic],
    }),
  );
}

// ---------- contact-sheet: a sheet of 2 x 3 small frames ----------
{
  const sheet = P.rect(3, 2.5, 18, 19, 2.5);
  const cells = [];
  for (const y of [6, 10.75, 15.5]) for (const x of [6.5, 12.5]) cells.push(P.rect(x, y, 5, 3, 0.75));
  add(
    mk({
      name: "contact-sheet",
      tags: ["contact sheet", "proof sheet", "photo grid", "印样", "照片小样", "缩略图网格"],
      stroke: [sheet, ...cells],
      solid: [sheet],
      knock: cells,
      knockW: 1.5,
      sec: cells,
    }),
  );
}

// ---------- album: book with a photo on the cover ----------
{
  const book = P.d("M5 19.75V5A2.5 2.5 0 0 1 7.5 2.5h12v15.5H6.75A1.75 1.75 0 0 0 5 19.75 1.75 1.75 0 0 0 6.75 21.5H19.5");
  const cover = P.d("M5 19.75V5A2.5 2.5 0 0 1 7.5 2.5h12v15.5H6.75A1.75 1.75 0 0 0 5 19.75Z");
  const hill = P.poly([[8.5, 14.5], [11.5, 10.5], [13.5, 12.5], [14.5, 11.5], [16.5, 14.5]]);
  add(
    mk({
      name: "album",
      tags: ["album", "photo album", "collection", "相册", "影集", "专辑"],
      stroke: [book, hill, P.dot(15, 7, 0.5)],
      extraFill: (h) => grownArea(h, cover),
      knock: [hill, P.dot(15, 7, 0.75)],
      knockW: 1.5,
      sec: [cover],
    }),
  );
}

// ---------- photo-stack: two photos fanned ----------
{
  const back = P.d(rpolyD([rot([6, 3.5], -10), rot([19, 3.5], -10), rot([19, 15], -10), rot([6, 15], -10)], 2));
  const front = P.rect(3, 8.5, 14, 12, 2);
  const hill = P.poly([[5.5, 18], [9, 14], [11, 16], [12.5, 14.5], [15, 18]]);
  // The back photo only shows where it clears the front one.
  const backVisible = clipPrims([back], H.rrect(1.75, 7.25, 16.5, 14.5, 3.25));
  add({
    ...mk({
      name: "photo-stack",
      tags: ["photo stack", "stacked photos", "multiple images", "照片堆叠", "多张照片", "图集"],
      stroke: [...backVisible, front, hill],
      solid: [front],
      knock: [hill],
      sec: [front],
    }),
    fill: (h) => h.union(h.sub(grownArea(h, front), h.band(hill, 1.75)), bands(h, backVisible)),
  });
}

// ---------- portrait / landscape / square-image: frames by orientation ----------
{
  const frame = P.rect(5, 2.5, 14, 19, 2.5);
  const head = P.circle(12, 9.5, 2.75);
  const body = P.d("M7.5 18.5a4.5 4.5 0 0 1 9 0");
  add(
    mk({
      name: "portrait",
      tags: ["portrait", "vertical photo", "person photo", "人像", "竖版照片", "肖像"],
      stroke: [frame, head, body],
      solid: [frame],
      knock: [head, body],
      sec: [frame],
    }),
  );
}
{
  const frame = P.rect(2.5, 5, 19, 14, 2.5);
  const hills = P.poly([[2.5, 16.5], [8.5, 10.5], [13, 15], [15.5, 12.5], [21.5, 18]]);
  const sun = P.circle(16.5, 9, 1.25);
  add(
    mk({
      name: "landscape",
      tags: ["landscape", "horizontal photo", "scenery", "风景", "横版照片", "风景照"],
      stroke: [frame, clipPrims([hills], H.sub(H.rrect(0, 0, 24, 24, 0), H.rrect(2.5, 5, 19, 14, 2.5)))[0] ?? hills, sun].filter(Boolean),
      solid: [frame],
      knock: [hills, sun],
      sec: [frame],
    }),
  );
}
{
  const frame = P.rect(3.5, 3.5, 17, 17, 2.5);
  const hill = P.poly([[20.5, 15.5], [15.5, 11], [6, 20.5]]);
  add(
    mk({
      name: "square-image",
      tags: ["square image", "1:1 photo", "square photo", "方图", "正方形图片", "1:1"],
      stroke: [frame, P.circle(9, 9, 1.75), hill],
      solid: [frame],
      knock: [P.circle(9, 9, 1.75), hill],
      sec: [frame],
    }),
  );
}

// ---------- image-size: picture with width / height dimension lines ----------
{
  const pic = P.rect(2.5, 7.5, 12.5, 12.5, 2);
  const hill = P.poly([[15, 17], [11, 13.5], [4.5, 20]]);
  const dims = [
    P.line(2.5, 3.5, 15, 3.5), P.line(2.5, 2.5, 2.5, 4.5), P.line(15, 2.5, 15, 4.5),
    P.line(19.5, 7.5, 19.5, 20), P.line(18.5, 7.5, 20.5, 7.5), P.line(18.5, 20, 20.5, 20),
  ];
  add(
    mk({
      name: "image-size",
      tags: ["image size", "dimensions", "width height", "图片尺寸", "图片大小", "宽高"],
      stroke: [pic, hill, ...dims],
      solid: [pic],
      knock: [hill],
      sec: [pic],
    }),
  );
}

// ---------- image-compress / image-expand: picture with corner arrows in / out ----------
{
  const pic = P.rect(8.5, 8.5, 7, 7, 1.5);
  const hill = P.poly([[15.5, 13.5], [13, 11.25], [9.5, 15]]);
  const inward = [...arrow(3, 3, 6.5, 6.5, 2.25), ...arrow(21, 21, 17.5, 17.5, 2.25)];
  const outward = [...arrow(6.5, 6.5, 3, 3, 2.25), ...arrow(17.5, 17.5, 21, 21, 2.25)];
  for (const [name, arrows, tags] of [
    ["image-compress", inward, ["compress image", "reduce size", "optimize image", "压缩图片", "图片瘦身", "缩小"]],
    ["image-expand", outward, ["expand image", "enlarge", "upscale", "放大图片", "扩展图片", "图片放大"]],
  ]) {
    add(mk({ name, tags, stroke: [pic, hill, ...arrows], solid: [pic], knock: [hill], sec: [pic] }));
  }
}

// =====================================================================
// Crop & Transform 裁剪与变换
// =====================================================================

// ---------- crop ratios: the crop glyph's two interlocking corners around a box of that ratio ----------
const cropOf = (x0, y0, x1, y1, ext) => {
  const a = P.d(`M${x0} ${y0 - ext}V${y1 - 2}a2 2 0 0 0 2 2H${x1 + ext}`);
  const b = P.d(`M${x0 - ext} ${y0}H${x1 - 2}a2 2 0 0 1 2 2V${y1 + ext}`);
  return {
    stroke: [a, b],
    fill: (h) => bands(h, [a, b], 3),
    secondary: (h) => h.rrect(x0, y0, x1 - x0, y1 - y0, 2),
  };
};
add({ ...cropOf(8, 6.5, 16, 17.5, 4), name: "crop-portrait", tags: ["crop portrait", "vertical crop", "3:4", "竖版裁剪", "纵向裁剪"] });
add({
  ...cropOf(6, 8, 18, 17, 4),
  name: "crop-landscape",
  tags: ["crop landscape", "horizontal crop", "4:3", "横版裁剪", "横向裁剪", "4:3 裁剪"],
});
add({ ...cropOf(5.5, 9, 18.5, 16.25, 3.5), name: "crop-16-9", tags: ["crop 16:9", "widescreen crop", "16:9", "16:9 裁剪", "宽屏裁剪"] });
{
  const marks = [
    P.d("M3 8V5a2 2 0 0 1 2-2h3"), P.d("M16 3h3a2 2 0 0 1 2 2v3"),
    P.d("M21 16v3a2 2 0 0 1-2 2h-3"), P.d("M8 21H5a2 2 0 0 1-2-2v-3"),
  ];
  const diag = [P.line(9, 15, 15, 9), P.poly([[11.5, 9], [15, 9], [15, 12.5]]), P.poly([[9, 11.5], [9, 15], [12.5, 15]])];
  add(
    mk({
      name: "crop-free",
      tags: ["free crop", "freeform crop", "custom ratio", "自由裁剪", "不限比例"],
      stroke: [...marks, ...diag],
      sec: [P.rect(3, 3, 18, 18, 2)],
    }),
  );
}

// ---------- rotate-left (rotate is clockwise) / rotate-90 / rotate-180 ----------
add(
  mirrorDef(find(require("./93-builder-exchange.cjs").defs, "rotate"), {
    name: "rotate-left",
    tags: ["rotate left", "rotate counterclockwise", "anticlockwise", "向左旋转", "逆时针旋转"],
    categories: MEDIA,
  }),
);
{
  const axes = P.poly([[5, 4], [5, 19], [20, 19]]);
  const arc = P.d("M5 9a10 10 0 0 1 10 10");
  const head = arrowHead(15, 19, 90, 2.75);
  add(
    mk({
      name: "rotate-90",
      tags: ["rotate 90", "quarter turn", "90 degrees", "旋转90度", "直角旋转"],
      stroke: [axes, arc, head],
      sec: (h) => h.areaD("M5 9a10 10 0 0 1 10 10H5Z"),
    }),
  );
}
{
  const arc = P.d("M5 15.5a7 7 0 0 1 14 0");
  const head = arrowHead(19, 16.5, 90, 2.75);
  const base0 = P.line(3, 20.5, 21, 20.5);
  add(
    mk({
      name: "rotate-180",
      tags: ["rotate 180", "half turn", "upside down", "旋转180度", "倒转"],
      stroke: [arc, head, base0, P.dot(12, 15.5, 0.5)],
      sec: (h) => h.areaD("M5 15.5a7 7 0 0 1 14 0Z"),
    }),
  );
}

// ---------- flip-horizontal (mirror) / flip-vertical ----------
const FLIP_H = (() => {
  const left = rpolyD([[9.5, 5.5], [9.5, 18.5], [3, 18.5]], 1);
  const right = rpolyD([[14.5, 5.5], [14.5, 18.5], [21, 18.5]], 1);
  const axis = dashed(12, 2.5, 12, 21.5, 4);
  return add({
    name: "flip-horizontal",
    tags: ["flip horizontal", "mirror", "flip left right", "水平翻转", "镜像", "左右翻转"],
    aliases: ["mirror"],
    stroke: [P.d(left), P.d(right), ...axis],
    fill: (h) => h.union(h.scaled(h.areaD(left), 1.15, h.pt(7.4, 14.2)), h.band(P.d(right), 2.75), bands(h, axis)),
    secondary: (h) => h.areaD(left),
  });
})();
add(rotateDef(FLIP_H, 90, { name: "flip-vertical", tags: ["flip vertical", "flip upside down", "垂直翻转", "上下翻转"], aliases: undefined }));

// ---------- fit (contain) / cover / stretch ----------
{
  const frame = P.rect(2.5, 4, 19, 16, 2.5);
  const bars = [P.line(2.5, 8.5, 21.5, 8.5), P.line(2.5, 15.5, 21.5, 15.5)];
  const hill = P.poly([[6, 15.5], [10, 11], [13, 14], [15, 12], [18, 15.5]]);
  add(
    mk({
      name: "fit",
      tags: ["fit", "contain", "letterbox", "aspect fit", "适应", "完整显示", "等比适应"],
      aliases: ["contain"],
      stroke: [frame, ...bars, hill],
      solid: [frame],
      knock: [...bars, hill],
      sec: [P.rect(2.5, 8.5, 19, 7, 0.01)],
    }),
  );
}
{
  const frame = P.rect(2.5, 6.5, 19, 11, 2);
  const overflow = [...dashed(6, 3, 18, 3, 3), ...dashed(6, 21, 18, 21, 3)];
  const sides = [P.line(6, 3, 6, 4.5), P.line(18, 3, 18, 4.5), P.line(6, 19.5, 6, 21), P.line(18, 19.5, 18, 21)];
  add(
    mk({
      name: "cover",
      tags: ["cover", "fill frame", "aspect fill", "crop to fill", "填充", "铺满", "裁剪铺满"],
      stroke: [frame, ...overflow, ...sides],
      solid: [frame],
      sec: [frame],
    }),
  );
}
{
  const frame = P.rect(2.5, 5, 19, 14, 2.5);
  const arrows = doubleArrow(6.5, 12, 17.5, 12, 2.75);
  add(
    mk({
      name: "stretch",
      tags: ["stretch", "fill distort", "scale to fill", "拉伸", "拉伸填充", "变形填充"],
      stroke: [frame, ...arrows],
      solid: [frame],
      knock: arrows,
      sec: [frame],
    }),
  );
}

// ---------- skew / perspective / warp (warp-effect) / distort ----------
{
  const shape = P.d(rpolyD([[9, 5], [21.5, 5], [15, 19], [2.5, 19]], 1.5));
  add(mk({ name: "skew", tags: ["skew", "shear", "slant", "倾斜", "斜切", "错切"], stroke: [shape], solid: [shape] }));
}
{
  const shape = P.d(rpolyD([[8.5, 5], [15.5, 5], [21.5, 19], [2.5, 19]], 1.5));
  const grid = [P.line(12, 5, 12, 19), P.line(5.5, 12, 18.5, 12)];
  add(
    mk({
      name: "perspective",
      tags: ["perspective", "keystone", "3d plane", "透视", "透视变换", "梯形校正"],
      stroke: [shape, ...grid],
      solid: [shape],
      knock: grid,
    }),
  );
}
{
  // A frame whose mesh lines bend in waves.
  const shape = P.rect(3, 3, 18, 18, 2.5);
  const mesh = ["M3 9.5c3-2 6 2 9 0s6-2 9 0", "M3 15c3-2 6 2 9 0s6-2 9 0", "M12 3c-2 3 2 6 0 9s2 6 0 9"].map((d) => P.d(d));
  add(
    mk({
      name: "warp",
      tags: ["warp", "bend", "mesh warp", "warp effect", "变形", "扭曲", "网格变形"],
      aliases: ["warp-effect"],
      stroke: [shape, ...mesh],
      solid: [shape],
      knock: mesh,
    }),
  );
}
{
  const quad = [[4, 5.5], [19, 3], [21, 18.5], [6.5, 21]];
  const shape = P.d(rpolyD(quad, 1));
  const grid = [P.line(11.5, 4.25, 13.75, 19.75), P.line(5.25, 13.25, 20, 10.75)];
  add(
    mk({
      name: "distort",
      tags: ["distort", "free transform", "corner pin", "扭曲", "自由变换", "四角定位"],
      stroke: [shape, ...grid],
      solid: [shape],
      knock: grid,
    }),
  );
}

// ---------- anchor ----------
{
  const ring = P.circle(12, 4.75, 2);
  const shank = P.line(12, 6.75, 12, 20.5);
  const bar = P.line(8.5, 10, 15.5, 10);
  const arc = P.d("M4.5 13a7.5 7.5 0 0 0 15 0");
  const barbs = [P.poly([[3, 14.75], [4.5, 13], [6.25, 14.5]]), P.poly([[21, 14.75], [19.5, 13], [17.75, 14.5]])];
  add(
    mk({
      name: "anchor",
      tags: ["anchor", "anchor point", "pivot", "锚点", "定位点", "中心点"],
      stroke: [ring, shank, bar, arc, ...barbs],
      sec: [P.circle(12, 4.75, 2)],
    }),
  );
}

// ---------- straighten: tilted picture over a level horizon ----------
{
  const corners = [[5, 6], [19, 6], [19, 18], [5, 18]].map((p) => rot(p, -10));
  const tilted = P.d(rpolyD(corners, 2));
  const horizon = [P.line(2, 12, 6, 12), P.line(18, 12, 22, 12), ...dashed(8, 12, 16, 12, 2)];
  add(
    mk({
      name: "straighten",
      tags: ["straighten", "level horizon", "auto level", "拉直", "水平校正", "校正"],
      stroke: [tilted, ...horizon],
      sec: [tilted],
    }),
  );
}

// ---------- reset-transform: transform box with handles + restore arrow ----------
const TRANSFORM_BOX = (() => {
  const box = P.rect(5, 5, 14, 14, 0.5);
  const handles = [[5, 5], [19, 5], [5, 19], [19, 19]].map(([x, y]) => P.rect(x - 1.75, y - 1.75, 3.5, 3.5, 0.75));
  const boxVisible = clipPrims([box], H.union(handles.map((p) => H.rrect(p.x, p.y, p.w, p.h, p.r))));
  return {
    stroke: [...boxVisible, ...handles],
    fill: (h) => h.union(h.band(box, 2.75), ...handles.map((p) => grownArea(h, p))),
    secondary: (h) => h.rrect(5, 5, 14, 14, 0.5),
  };
})();
add(withGlyph(TRANSFORM_BOX, G.restore, { name: "reset-transform", tags: ["reset transform", "clear transform", "restore size", "重置变换", "还原变换"] }));

// =====================================================================
// Editing 剪辑
// =====================================================================

// ---------- clip: a short horizontal film strip ----------
const CLIP = (() => {
  const strip = P.rect(2.5, 5.5, 19, 13, 2.5);
  const rails = [P.line(2.5, 9, 21.5, 9), P.line(2.5, 15, 21.5, 15)];
  const xs = [7.5, 12, 16.5];
  const ticks = xs.flatMap((x) => [P.line(x, 5.5, x, 9), P.line(x, 15, x, 18.5)]);
  return {
    stroke: [strip, ...rails, ...ticks],
    fill: (h) =>
      h.sub(
        grownArea(h, strip),
        bands(h, [P.line(4, 9, 20, 9), P.line(4, 15, 20, 15)], 1.75),
        bands(h, xs.flatMap((x) => [P.line(x, 7, x, 9), P.line(x, 15, x, 17)]), 1.75),
      ),
    secondary: (h) => h.rrect(2.5, 9, 19, 6, 0.01),
  };
})();
const clip = (glyphOrBadge, name, tags, aliases) =>
  add(
    typeof glyphOrBadge === "string"
      ? withBadge(CLIP, glyphOrBadge, { name, tags, aliases })
      : withGlyph(CLIP, glyphOrBadge, { name, tags, aliases }, glyphW(glyphOrBadge)),
  );
clip("edit", "edit-clip", ["edit clip", "modify clip", "编辑片段", "编辑剪辑"]);
clip("x", "delete-clip", ["delete clip", "remove clip", "删除片段", "移除片段"]);
clip(G.paste, "paste-clip", ["paste clip", "paste", "粘贴片段", "粘贴剪辑"]);
clip(G.link, "link-clip", ["link clip", "link audio video", "链接片段", "音视频链接"]);
clip(G.unlink, "unlink-clip", ["unlink clip", "detach audio", "取消链接片段", "分离音视频"]);
clip(G["arrow-left"], "reverse-clip", ["reverse clip", "play backwards", "reverse", "倒放", "片段倒放", "反向播放"]);
clip("clock", "retime", ["retime", "change speed", "clip speed", "duration", "变速", "调整时长", "片段速度"]);

// ---------- duplicate-clip (copy-clip): clip in front of a copy ----------
{
  const front = P.rect(2.5, 8.5, 15.5, 12, 2.25);
  const rails = [P.line(2.5, 11.75, 18, 11.75), P.line(2.5, 17.25, 18, 17.25)];
  const back = P.d("M6.5 8.5V6A2.5 2.5 0 0 1 9 3.5h10A2.5 2.5 0 0 1 21.5 6v8a2.5 2.5 0 0 1-2.5 2.5H18");
  add(
    mk({
      name: "duplicate-clip",
      tags: ["duplicate clip", "copy clip", "clone clip", "复制片段", "拷贝片段"],
      aliases: ["copy-clip"],
      stroke: [front, ...rails, back],
      solid: [front],
      knock: [P.line(4, 11.75, 16.5, 11.75), P.line(4, 17.25, 16.5, 17.25)],
      sec: [front],
    }),
  );
}

// ---------- razor (blade): blade with its center slot, set diagonally ----------
{
  const pts = (list) => list.map((p) => rot(p, -45));
  const blade = P.d(rpolyD(pts([[2.5, 8], [21.5, 8], [21.5, 16], [2.5, 16]]), 1.5));
  const slot = P.d(rpolyD(pts([[8, 11], [16, 11], [16, 13], [8, 13]]), 0.9));
  const notches = [P.poly(pts([[2.5, 11], [4.25, 12], [2.5, 13]])), P.poly(pts([[21.5, 11], [19.75, 12], [21.5, 13]]))];
  const bladeArea = pts([[2.5, 8], [21.5, 8], [21.5, 16], [2.5, 16]]);
  add({
    name: "razor",
    tags: ["razor", "blade tool", "cut clip", "split at playhead", "剃刀", "刀片工具", "切割"],
    aliases: ["blade"],
    stroke: [blade, slot, ...notches],
    fill: (h) =>
      h.sub(
        h.union(h.areaD(rpolyD(bladeArea, 1.5)), h.band(blade, 1.5)),
        h.union(h.areaD(rpolyD(pts([[8, 11], [16, 11], [16, 13], [8, 13]]), 0.9)), h.band(slot, 1.75)),
      ),
    secondary: (h) => h.areaD(rpolyD(bladeArea, 1.5)),
  });
}

// ---------- timeline bars: split / trim family ----------
const bar = (x0, x1, y = 9.5, hgt = 5) => P.rect(x0, y, x1 - x0, hgt, 1.5);
const bracketL = (x, y0 = 5, y1 = 19, w = 2.5) => P.poly([[x + w, y0], [x, y0], [x, y1], [x + w, y1]]);
const bracketR = (x, y0 = 5, y1 = 19, w = 2.5) => P.poly([[x - w, y0], [x, y0], [x, y1], [x - w, y1]]);
const bars = (list) => (h) => h.union(list.map((p) => h.area(p)));
{
  const a = bar(2.5, 10);
  const b = bar(14, 21.5);
  const cut = P.line(12, 3.5, 12, 20.5);
  add(
    mk({
      name: "split-clip",
      tags: ["split clip", "cut at playhead", "divide clip", "分割片段", "拆分片段", "切分"],
      stroke: [a, b, cut],
      solid: [a, b],
      sec: [a, b],
    }),
  );
}
{
  const b = bar(7, 17);
  add(
    mk({
      name: "trim",
      tags: ["trim", "trim clip", "in out", "修剪", "裁剪片段", "修整"],
      stroke: [bracketL(3), b, bracketR(21)],
      solid: [b],
    }),
  );
}
// trim-left / trim-right are a mirrored pair: the bracket sits on the trimmed edge.
{
  const b = bar(7.5, 21.5);
  const tl = add(
    mk({
      name: "trim-left",
      tags: ["trim start", "trim head", "trim left", "修剪开头", "修剪左侧", "前修剪"],
      stroke: [bracketL(3), b, ...arrow(7.5, 3, 13, 3, 2)],
      solid: [b],
    }),
  );
  add(mirrorDef(tl, { name: "trim-right", tags: ["trim end", "trim tail", "trim right", "修剪结尾", "修剪右侧", "后修剪"] }));
}
{
  // Ripple: trimming the edit point pulls the downstream clip along.
  const a = bar(2.5, 9.5);
  const b = bar(13.5, 21.5);
  add(
    mk({
      name: "ripple-trim",
      tags: ["ripple trim", "ripple edit", "ripple delete", "波纹修剪", "波纹编辑", "涟漪剪辑"],
      stroke: [a, bracketL(11.5), b, ...arrow(20, 3.5, 14.5, 3.5, 2)],
      solid: [a, b],
      sec: [b],
    }),
  );
}
{
  const a = bar(2.5, 10.25, 11);
  const b = bar(13.75, 21.5, 11);
  add(
    mk({
      name: "roll-edit",
      tags: ["roll edit", "rolling edit", "move edit point", "滚动编辑", "滚动剪辑"],
      stroke: [a, P.line(12, 8, 12, 19.5), b, ...doubleArrow(7, 4, 17, 4, 2)],
      solid: [a, b],
    }),
  );
}
{
  const b = P.rect(5.5, 8, 13, 8, 1.5);
  const arrows = doubleArrow(8.5, 12, 15.5, 12, 2);
  add(
    mk({
      name: "slip-edit",
      tags: ["slip edit", "slip clip", "shift content", "滑移编辑", "内滑"],
      stroke: [bracketL(2.5), b, ...arrows, bracketR(21.5)],
      solid: [b],
      knock: arrows,
      knockW: 1.5,
    }),
  );
}
{
  const a = bar(2.5, 6.5, 12.5);
  const m = bar(9, 15, 12.5);
  const c = bar(17.5, 21.5, 12.5);
  add(
    mk({
      name: "slide-edit",
      tags: ["slide edit", "slide clip", "move between", "外滑编辑", "滑动编辑"],
      stroke: [a, m, c, ...doubleArrow(7.5, 6.5, 16.5, 6.5, 2)],
      solid: [a, m, c],
      sec: [m],
    }),
  );
}

// ---------- lift / extract / insert / overwrite: 2 x 2 of (gap | closed) x (up | down) ----------
{
  const top = bar(8.5, 15.5, 3, 4.5);
  const gapL = bar(2.5, 8.5, 15.5);
  const gapR = bar(15.5, 21.5, 15.5);
  const closedL = bar(2.5, 11.75, 15.5);
  const closedR = bar(12.25, 21.5, 15.5);
  const solidTrack = bar(2.5, 21.5, 15.5);
  const up = arrow(12, 13.5, 12, 9, 2);
  const down = arrow(12, 8.5, 12, 13, 2);
  for (const [name, track, arr, tags] of [
    ["lift", [gapL, gapR], up, ["lift", "lift edit", "remove leave gap", "提升", "提取留空"]],
    ["extract", [closedL, closedR], up, ["extract", "extract edit", "remove close gap", "提取", "提取并闭合"]],
    ["insert-edit", [gapL, gapR], down, ["insert edit", "insert clip", "插入编辑", "插入片段"]],
    ["overwrite-edit", [solidTrack], down, ["overwrite edit", "overwrite clip", "覆盖编辑", "覆盖片段"]],
  ]) {
    add(mk({ name, tags, stroke: [top, ...arr, ...track], solid: [top, ...track], sec: [top] }));
  }
}
{
  const top = bar(3, 10, 3.5, 4.5);
  const track = bar(2.5, 21.5, 15.5);
  const mid = P.rect(14, 3.5, 7, 4.5, 1.5);
  const swapArrows = [...arrow(6.5, 9.5, 6.5, 13.5, 1.75), ...arrow(17.5, 13.5, 17.5, 9.5, 1.75)];
  add(
    mk({
      name: "replace-edit",
      tags: ["replace edit", "replace clip", "swap clip", "替换编辑", "替换片段"],
      stroke: [top, mid, ...swapArrows, track],
      solid: [top, track],
      sec: [top],
    }),
  );
}
{
  const track = bar(2.5, 13, 15.5);
  const incoming = bar(15, 21.5, 3, 4.5);
  add(
    mk({
      name: "append-edit",
      tags: ["append edit", "append to end", "add to timeline", "追加编辑", "追加到末尾"],
      stroke: [track, incoming, ...arrow(18.25, 8.5, 18.25, 14, 2)],
      solid: [track, incoming],
      sec: [incoming],
    }),
  );
}

// ---------- group-clips / ungroup-clips / nest (compound-clip) / unnest ----------
{
  const a = bar(6.5, 17.5, 6.5, 4.5);
  const b = bar(6.5, 17.5, 13, 4.5);
  const corners = [
    P.d("M3 6.5V4a1 1 0 0 1 1-1h2.5"), P.d("M17.5 3H20a1 1 0 0 1 1 1v2.5"),
    P.d("M21 17.5V20a1 1 0 0 1-1 1h-2.5"), P.d("M6.5 21H4a1 1 0 0 1-1-1v-2.5"),
  ];
  add(mk({ name: "group-clips", tags: ["group clips", "group", "combine clips", "编组片段", "片段编组"], stroke: [...corners, a, b], solid: [a, b] }));
  const a2 = bar(2.5, 12.5, 4, 4.5);
  const b2 = bar(11.5, 21.5, 15.5, 4.5);
  const marks = [P.dot(20.5, 5, 0.5), P.dot(16.5, 5, 0.5), P.dot(3.5, 18, 0.5), P.dot(7.5, 18, 0.5)];
  add(mk({ name: "ungroup-clips", tags: ["ungroup clips", "ungroup", "separate clips", "取消编组片段", "解组"], stroke: [a2, b2, ...marks], solid: [a2, b2] }));
}
{
  const outer = P.rect(2.5, 5, 19, 14, 2.5);
  const inner = bar(6, 18, 9.5, 5);
  add(
    mk({
      name: "nest",
      tags: ["nest", "nested sequence", "compound clip", "嵌套", "嵌套序列", "复合片段"],
      aliases: ["compound-clip"],
      stroke: [outer, inner],
      solid: [outer],
      knock: [inner],
      knockW: 1.75,
      sec: [inner],
    }),
  );
  const cup = P.d("M2.5 11.5v5A2.5 2.5 0 0 0 5 19h14a2.5 2.5 0 0 0 2.5-2.5v-5");
  const lifted = bar(6, 18, 9.5, 5);
  add(
    mk({
      name: "unnest",
      tags: ["unnest", "break apart", "expand compound", "取消嵌套", "拆开复合片段"],
      stroke: [cup, { ...lifted, y: 8 }, ...arrow(12, 6, 12, 2.5, 2)],
      solid: [{ ...lifted, y: 8 }],
    }),
  );
}

// ---------- sequence / subsequence: staggered timeline tracks ----------
{
  const rows = [bar(2.5, 13.5, 4, 4), bar(7.5, 21.5, 10, 4), bar(4.5, 15, 16, 4)];
  add(mk({ name: "sequence", tags: ["sequence", "timeline", "edit sequence", "序列", "时间线序列"], stroke: rows, solid: rows }));
  // A range of the sequence pulled out into its own, shorter sequence.
  const whole = bar(2.5, 21.5, 3.5, 4.5);
  const part = bar(7, 17, 16, 4.5);
  const leads = [...dashed(7, 10.5, 7, 13.5, 2), ...dashed(17, 10.5, 17, 13.5, 2)];
  add(
    mk({
      name: "subsequence",
      tags: ["subsequence", "sub sequence", "selected range", "子序列", "选区序列"],
      stroke: [whole, ...leads, part],
      solid: [whole, part],
      sec: [part],
    }),
  );
}

// ---------- freeze-frame (hold-frame): frame with a snowflake ----------
{
  const frame = P.rect(2.5, 3.5, 19, 17, 2.5);
  const flake = [P.line(12, 7, 12, 17), P.line(...rot([12, 7], 60), ...rot([12, 17], 60)), P.line(...rot([12, 7], 120), ...rot([12, 17], 120))];
  add(
    mk({
      name: "freeze-frame",
      tags: ["freeze frame", "hold frame", "still frame", "定格", "定格帧", "冻结帧"],
      aliases: ["hold-frame"],
      stroke: [frame, ...flake],
      solid: [frame],
      knock: flake,
    }),
  );
}

// ---------- speed-ramp: speed curve with keyframes ----------
{
  const curve = P.d("M3 17h3.5c4 0 6-10 10-10H21");
  const axis = P.line(3, 21, 21, 21);
  add(
    mk({
      name: "speed-ramp",
      tags: ["speed ramp", "time remap", "variable speed", "变速曲线", "速度坡度", "曲线变速"],
      stroke: [curve, axis, P.dot(6.5, 17, 0.75), P.dot(16.5, 7, 0.75)],
      sec: (h) => h.areaD("M3 17h3.5c4 0 6-10 10-10H21V21H3Z"),
    }),
  );
}

// ---------- sync-clips / multicam ----------
{
  const a = bar(2.5, 16, 4, 5.5);
  const b = bar(2.5, 16, 11.5, 5.5);
  const line = P.line(9, 2.5, 9, 18.5);
  const base0 = { stroke: [a, b, line], fill: (h) => h.union(grownArea(h, a), grownArea(h, b), h.band(line, 2.75)), secondary: bars([a, b]) };
  add(withGlyph(base0, G.sync, { name: "sync-clips", tags: ["sync clips", "synchronize", "align audio", "同步片段", "音画同步"] }));
}
{
  const cells = [P.rect(2.5, 4, 8.5, 7, 1.5), P.rect(13, 4, 8.5, 7, 1.5), P.rect(2.5, 13, 8.5, 7, 1.5), P.rect(13, 13, 8.5, 7, 1.5)];
  add(
    mk({
      name: "multicam",
      tags: ["multicam", "multi camera", "camera angles", "多机位", "多镜头", "多机位剪辑"],
      stroke: [...cells, P.dot(6.75, 7.5, 0.75)],
      solid: cells,
      knock: [P.dot(6.75, 7.5, 0.6)],
      knockW: 2.5,
      sec: [cells[0]],
    }),
  );
}

// ---------- proxy-off ----------
// Proxy media: a full-size frame and its small low-res stand-in, slashed.
const PROXY_MEDIA = (() => {
  const full = P.rect(2.5, 4, 14, 10.5, 2);
  const proxy = P.rect(12.5, 12.5, 9, 7.5, 1.5);
  const fullVisible = clipPrims([full], H.rrect(11, 11, 12, 10.5, 2.5));
  return {
    stroke: [...fullVisible, proxy],
    fill: (h) => h.union(h.sub(grownArea(h, full), h.rrect(10.75, 10.75, 12.5, 11, 2.75)), grownArea(h, proxy)),
    secondary: (h) => h.rrect(12.5, 12.5, 9, 7.5, 1.5),
  };
})();
add(withSlash(PROXY_MEDIA, { name: "proxy-off", tags: ["proxy off", "full resolution", "disable proxy", "关闭代理", "关闭代理文件", "原始分辨率"] }));

// =====================================================================
// Transitions 转场
// =====================================================================
const TRANS = (() => {
  const left = rpolyD([[3, 5.5], [11, 12], [3, 18.5]], 1.25);
  const right = rpolyD([[21, 5.5], [13, 12], [21, 18.5]], 1.25);
  return add({
    name: "transition",
    tags: ["transition", "scene transition", "between clips", "转场", "过渡", "场景切换"],
    stroke: [P.d(left), P.d(right)],
    fill: (h) => h.union(grownArea(h, P.d(left)), grownArea(h, P.d(right))),
    secondary: (h) => h.areaD(left),
  });
})();
/** Move a badge glyph (drawn around 18, 18) to the center at scale s. */
function centerGlyph(prims, s = 1.2) {
  const m = ([x, y]) => [12 + (x - 18) * s, 12 + (y - 18) * s];
  return prims.map((p) => {
    switch (p.t) {
      case "poly":
        return { ...p, pts: p.pts.map(m) };
      case "circle": {
        const [cx, cy] = m([p.cx, p.cy]);
        return { ...p, cx, cy, r: p.r * s };
      }
      case "dot": {
        const [x, y] = m([p.x, p.y]);
        return { ...p, x, y };
      }
      case "rect": {
        const [x, y] = m([p.x, p.y]);
        return { ...p, x, y, w: p.w * s, h: p.h * s, r: p.r * s };
      }
      case "d": {
        const path = paper.PathItem.create(p.d);
        path.scale(s, new paper.Point(18, 18));
        path.translate(new paper.Point(-6, -6));
        return { t: "d", d: path.getPathData(null, 2) };
      }
      default:
        throw new Error(p.t);
    }
  });
}
// Variants keep the bowtie as two small side wedges and put the kind of transition between them.
const WEDGES = [P.d(rpolyD([[2.5, 8], [5.75, 12], [2.5, 16]], 0.75)), P.d(rpolyD([[21.5, 8], [18.25, 12], [21.5, 16]], 0.75))];
const trans = (glyph, name, tags) => {
  const center = centerGlyph(typeof glyph === "string" ? BADGES[glyph].stroke : glyph);
  add({
    name,
    tags,
    stroke: [...WEDGES, ...center],
    fill: (h) => h.union(...WEDGES.map((p) => grownArea(h, p)), bands(h, center, 2.5)),
    secondary: (h) => h.union(WEDGES.map((p) => h.area(p))),
  });
};
trans(G.zoom, "zoom-transition", ["zoom transition", "zoom in out", "缩放转场", "推拉转场"]);
trans(G.spin, "spin-transition", ["spin transition", "rotate transition", "旋转转场"]);
trans(G.blur, "blur-transition", ["blur transition", "defocus transition", "模糊转场"]);
trans(G.bolt, "glitch-transition", ["glitch transition", "digital glitch", "故障转场", "故障风转场"]);
trans(G.rays, "light-leak-transition", ["light leak transition", "flash transition", "漏光转场", "闪光转场"]);
trans(G.luma, "luma-fade", ["luma fade", "luma key transition", "亮度渐变", "亮度过渡"]);
trans(G.morph, "morph-transition", ["morph transition", "morph cut", "变形转场", "形变转场"]);
trans("clock", "transition-duration", ["transition duration", "transition length", "转场时长", "过渡时长"]);
trans("settings", "transition-settings", ["transition settings", "transition options", "转场设置", "过渡设置"]);

// ---------- cut-transition: two frames, hard cut between ----------
{
  const a = P.rect(2.5, 6, 7.5, 12, 1.75);
  const b = P.rect(14, 6, 7.5, 12, 1.75);
  add(
    mk({
      name: "cut-transition",
      tags: ["cut transition", "hard cut", "straight cut", "硬切", "直切", "切换"],
      stroke: [a, P.line(12, 3, 12, 21), b],
      solid: [a, b],
      sec: [a],
    }),
  );
}

// ---------- fade / fade-in / fade-out ----------
{
  const frame = P.rect(3, 3, 18, 18, 2.5);
  const hatch = [P.line(9, 21, 21, 9), P.line(15, 21, 21, 15), P.line(3, 21, 21, 3)];
  const inside = clipPrims(hatch, H.sub(H.rrect(-5, -5, 34, 34, 0), H.rrect(3, 3, 18, 18, 2.5)));
  add({
    ...mk({ name: "fade", tags: ["fade", "fade effect", "gradual", "淡化", "渐隐渐显", "淡入淡出"], stroke: [frame, ...inside], sec: (h) => h.areaD("M21 3V18.5A2.5 2.5 0 0 1 18.5 21H3Z") }),
  });
  const ramp = P.d(rpolyD([[3, 19.5], [21, 5], [21, 19.5]], 1.25));
  const fin = add(
    mk({
      name: "fade-in",
      tags: ["fade in", "fade up", "ramp up", "淡入", "渐显"],
      stroke: [ramp, P.line(3, 19.5, 21, 19.5)],
      solid: [ramp],
    }),
  );
  add(mirrorDef(fin, { name: "fade-out", tags: ["fade out", "fade down", "ramp down", "淡出", "渐隐"] }));
}

// ---------- cross-dissolve: two overlapping circles ----------
{
  const a = P.circle(9, 12, 6.25);
  const b = P.circle(15, 12, 6.25);
  add({
    name: "cross-dissolve",
    tags: ["cross dissolve", "dissolve", "blend transition", "交叉溶解", "叠化", "溶解"],
    stroke: [a, b],
    fill: (h) => h.sub(h.union(h.disc(9, 12, 7), h.disc(15, 12, 7)), h.band(P.circle(15, 12, 6.25), 1.5).intersect(h.disc(9, 12, 6.25))),
    secondary: (h) => {
      const lens = h.disc(9, 12, 6.25).intersect(h.disc(15, 12, 6.25));
      return lens;
    },
  });
}

// ---------- dip-to-black / dip-to-white ----------
{
  const v = P.poly([[3, 4], [12, 14], [21, 4]]);
  add(
    mk({
      name: "dip-to-black",
      tags: ["dip to black", "fade through black", "黑场过渡", "闪黑", "渐黑"],
      stroke: [v, P.dot(12, 19, 1.25)],
      sec: (h) => h.areaD("M3 4L12 14L21 4Z"),
    }),
  );
  add(
    mk({
      name: "dip-to-white",
      tags: ["dip to white", "fade through white", "白场过渡", "闪白", "渐白"],
      stroke: [v, P.circle(12, 19, 2)],
      sec: (h) => h.areaD("M3 4L12 14L21 4Z"),
    }),
  );
}

// ---------- wipes: frame, wipe edge, direction arrow ----------
{
  const frame = P.d(rectD(3, 3, 18, 18, 2.5));
  const edge = P.line(10, 3, 10, 21);
  const arr = arrow(13, 12, 18, 12, 2.5);
  const wipeRight = add({
    name: "wipe-right",
    tags: ["wipe right", "wipe transition", "右划像", "向右擦除"],
    stroke: [frame, edge, ...arr],
    fill: (h) => h.union(h.band(frame, 2.75), h.rrect(2.25, 2.25, 8.75, 19.5, 3.25), bands(h, arr)),
    secondary: (h) => h.areaD("M10 3H5.5A2.5 2.5 0 0 0 3 5.5v13A2.5 2.5 0 0 0 5.5 21H10Z"),
  });
  add(rotateDef(wipeRight, 90, { name: "wipe-down", tags: ["wipe down", "wipe transition", "向下划像", "向下擦除"] }));
  add(rotateDef(wipeRight, 180, { name: "wipe-left", tags: ["wipe left", "wipe transition", "左划像", "向左擦除"] }));
  add(rotateDef(wipeRight, 270, { name: "wipe-up", tags: ["wipe up", "wipe transition", "向上划像", "向上擦除"] }));
}

// ---------- slide / push ----------
{
  const frame = P.rect(7.5, 3.5, 14, 12, 2);
  const edge = P.line(3, 3.5, 3, 15.5);
  const sr = add(
    mk({
      name: "slide-right",
      tags: ["slide right", "slide transition", "向右滑动", "右滑转场"],
      stroke: [edge, frame, ...arrow(3, 20, 19, 20, 2.5)],
      solid: [frame],
    }),
  );
  add(mirrorDef(sr, { name: "slide-left", tags: ["slide left", "slide transition", "向左滑动", "左滑转场"] }));
  const a = P.rect(2.5, 4.5, 8.5, 11, 1.75);
  const b = P.rect(13, 4.5, 8.5, 11, 1.75);
  const pr = add(
    mk({
      name: "push-right",
      tags: ["push right", "push transition", "向右推入", "右推转场"],
      stroke: [a, b, ...arrow(4, 20, 20, 20, 2.5)],
      solid: [b],
      sec: [b],
    }),
  );
  add(mirrorDef(pr, { name: "push-left", tags: ["push left", "push transition", "向左推入", "左推转场"] }));
}

// =====================================================================
// Video Effects 视频特效
// =====================================================================

// ---------- fx (effects): the letters f x ----------
const FX_STROKE = [P.d("M5.5 20V8.5A3.5 3.5 0 0 1 9 5h1.5"), P.line(3, 10.5, 9.5, 10.5), P.line(12.5, 10.5, 20.5, 20), P.line(20.5, 10.5, 12.5, 20)];
const FX = add(
  mk({
    name: "fx",
    tags: ["fx", "effects", "video effects", "special effects", "特效", "效果", "视频特效"],
    aliases: ["effects"],
    stroke: FX_STROKE,
    sec: (h) => h.rrect(2.5, 3.5, 19, 17, 3),
  }),
);
{
  // Badge variants use the letters shrunk toward the top-left, so the x survives the badge.
  const s = 0.72;
  const k = ([x, y]) => [2.5 + (x - 2.5) * s, 3 + (y - 3) * s];
  const small = [
    P.d(`M${k([5.5, 20]).join(" ")}V${k([0, 8.5])[1]}A${3.5 * s} ${3.5 * s} 0 0 1 ${k([9, 5]).join(" ")}h${1.5 * s}`),
    P.line(...k([3, 10.5]), ...k([9.5, 10.5])),
    P.line(...k([12.5, 10.5]), ...k([20.5, 20])),
    P.line(...k([20.5, 10.5]), ...k([12.5, 20])),
  ];
  const fxSmall = { stroke: small, fill: (h) => bands(h, small), secondary: (h) => h.rrect(2.5, 3, 13.5, 12.5, 2.5) };
  add(withBadge(fxSmall, "plus", { name: "effect-add", tags: ["add effect", "apply effect", "添加特效", "添加效果"] }));
  add(withBadge(fxSmall, "minus", { name: "effect-remove", tags: ["remove effect", "clear effect", "移除特效", "删除效果"] }));
}
{
  const LAYERS = find(require("./93-builder-exchange.cjs").defs, "layers");
  add(withGlyph(LAYERS, G.sparkle, { name: "effect-stack", tags: ["effect stack", "effects chain", "stacked effects", "特效堆栈", "效果链", "叠加效果"] }));
}

// ---------- blur (gaussian-blur): half solid, half dissolving ----------
{
  const arc = P.d("M12 3a9 9 0 0 0 0 18");
  const dots = [-60, -30, 0, 30, 60].map((deg) => {
    const [x, y] = [12 + 9 * Math.cos((deg * Math.PI) / 180), 12 + 9 * Math.sin((deg * Math.PI) / 180)];
    return P.dot(x, y, 0.5);
  });
  const inner = [P.dot(15.5, 8.5, 0.5), P.dot(15.5, 15.5, 0.5), P.dot(17, 12, 0.5)];
  add(
    mk({
      name: "blur",
      tags: ["blur", "gaussian blur", "soften", "defocus", "模糊", "高斯模糊", "虚化"],
      aliases: ["gaussian-blur"],
      stroke: [arc, P.line(12, 3, 12, 21), ...dots, ...inner],
      extraFill: (h) => h.areaD("M12 2.25a9.75 9.75 0 0 0 0 19.5Z"),
      sec: (h) => h.areaD("M12 3a9 9 0 0 0 0 18Z"),
    }),
  );
}

// ---------- motion-blur: ball with speed lines ----------
{
  const ball = P.circle(15.5, 12, 5.5);
  const lines = [P.line(2.5, 8, 7.5, 8), P.line(2.5, 12, 7, 12), P.line(2.5, 16, 7.5, 16)];
  add(mk({ name: "motion-blur", tags: ["motion blur", "speed blur", "movement", "运动模糊", "动态模糊"], stroke: [ball, ...lines], solid: [ball] }));
}

// ---------- sharpen: sharp triangle with a center line ----------
{
  const tri = P.d(rpolyD([[12, 3], [21, 20], [3, 20]], 1.25));
  const mid = P.line(12, 9, 12, 20);
  add(mk({ name: "sharpen", tags: ["sharpen", "sharpness", "detail", "锐化", "清晰度", "细节"], stroke: [tri, mid], solid: [tri], knock: [mid] }));
}

// ---------- noise-effect (grain): frame of scattered specks ----------
{
  const frame = P.rect(3, 3, 18, 18, 2.5);
  const specks = [[7, 7], [12, 6.5], [16.5, 8], [9, 11], [14, 12], [6.5, 15.5], [11.5, 16.5], [17, 16]].map(([x, y]) => P.dot(x, y, 0.4));
  add(
    mk({
      name: "noise-effect",
      tags: ["noise", "add noise", "film grain", "grain", "噪点", "颗粒", "胶片颗粒"],
      aliases: ["grain"],
      stroke: [frame, ...specks],
      solid: [frame],
      knock: specks.map((p) => P.dot(p.x, p.y, 0.3)),
      knockW: 2.25,
    }),
  );
}
add(withSlash(defs.find((d) => d.name === "noise-effect"), { name: "denoise-video", tags: ["denoise", "noise reduction", "clean video", "视频降噪", "降噪", "去噪"], aliases: undefined }));

// ---------- vignette ----------
{
  const frame = P.rect(2.5, 4, 19, 16, 2.5);
  const oval = P.d("M12 7c4 0 6.5 2.25 6.5 5s-2.5 5-6.5 5-6.5-2.25-6.5-5 2.5-5 6.5-5Z");
  add({
    ...mk({ name: "vignette", tags: ["vignette", "dark corners", "edge darkening", "暗角", "晕影", "边缘暗化"], stroke: [frame, oval] }),
    fill: (h) => h.sub(grownArea(h, frame), h.union(h.areaD(oval.d), h.band(oval, 1.75))),
    secondary: (h) => h.sub(h.rrect(2.5, 4, 19, 16, 2.5), h.areaD(oval.d)),
  });
}

// ---------- glow / bloom / lens-flare / light-leak ----------
{
  const core0 = P.circle(12, 12, 4);
  const ring = P.circle(12, 12, 7);
  const halo = [];
  for (let i = 0; i < 12; i++) {
    const a0 = ((i * 30 + 5) * Math.PI) / 180;
    const a1 = ((i * 30 + 20) * Math.PI) / 180;
    halo.push(P.d(`M${(12 + 9.75 * Math.cos(a0)).toFixed(2)} ${(12 + 9.75 * Math.sin(a0)).toFixed(2)}A9.75 9.75 0 0 1 ${(12 + 9.75 * Math.cos(a1)).toFixed(2)} ${(12 + 9.75 * Math.sin(a1)).toFixed(2)}`));
  }
  add(mk({ name: "glow", tags: ["glow", "outer glow", "halo", "发光", "辉光", "光晕"], stroke: [core0, ...halo], solid: [core0], sec: [ring] }));
}
{
  const star = P.d(sparkle(12, 12, 9.5));
  const diag = [P.line(7, 7, 8.25, 8.25), P.line(17, 7, 15.75, 8.25), P.line(7, 17, 8.25, 15.75), P.line(17, 17, 15.75, 15.75)];
  add(mk({ name: "bloom", tags: ["bloom", "starburst", "light bloom", "泛光", "星芒", "光芒"], stroke: [star, ...diag], solid: [star] }));
}
{
  const sun = P.circle(7, 7, 4);
  const orbs = [P.circle(14, 14, 1.5), P.circle(19, 19, 2.5)];
  add(
    mk({
      name: "lens-flare",
      tags: ["lens flare", "flare", "sun flare", "镜头光晕", "眩光", "光斑"],
      stroke: [sun, ...orbs, P.dot(11, 11, 0.4)],
      solid: [sun],
      sec: [sun, ...orbs],
    }),
  );
}
{
  const frame = P.rect(3, 3, 18, 18, 2.5);
  const beams = [P.d("M3 13c4-1 8-5 9-10"), P.d("M3 18.5C9 17.5 16 11 17.5 3")];
  const inside = beams;
  add(
    mk({
      name: "light-leak",
      tags: ["light leak", "film light leak", "warm leak", "漏光", "胶片漏光", "光效"],
      stroke: [frame, ...inside],
      solid: [frame],
      knock: inside,
      sec: (h) => h.areaD("M3 13c4-1 8-5 9-10H5.5A2.5 2.5 0 0 0 3 5.5Z"),
    }),
  );
}

// ---------- emboss: raised tile with bevel corners ----------
{
  const outer = P.rect(3, 3, 18, 18, 2.5);
  const inner = P.rect(7, 7, 10, 10, 1);
  const bevels = [P.line(3.75, 3.75, 7, 7), P.line(20.25, 3.75, 17, 7), P.line(3.75, 20.25, 7, 17), P.line(20.25, 20.25, 17, 17)];
  add(
    mk({
      name: "emboss",
      tags: ["emboss", "bevel", "relief", "浮雕", "斜面", "凸起"],
      stroke: [outer, inner, ...bevels],
      solid: [outer],
      knock: [inner, ...bevels],
      knockW: 1.5,
      sec: [inner],
    }),
  );
}

// ---------- pixelate (mosaic): a circle drawn in stair-stepped pixels ----------
{
  const steps = P.poly(
    [[8, 3], [16, 3], [16, 5], [19, 5], [19, 8], [21, 8], [21, 16], [19, 16], [19, 19], [16, 19], [16, 21], [8, 21], [8, 19], [5, 19], [5, 16], [3, 16], [3, 8], [5, 8], [5, 5], [8, 5]],
    true,
  );
  const pixel = P.rect(7.5, 7.5, 3, 3, 0.5);
  add(
    mk({
      name: "pixelate",
      tags: ["pixelate", "mosaic", "censor", "pixels", "像素化", "马赛克", "打码"],
      aliases: ["mosaic"],
      stroke: [steps, pixel],
      solid: [steps],
      knock: [pixel],
      knockW: 1.5,
    }),
  );
}

// ---------- chromatic-aberration: offset RGB circles ----------
{
  const a = P.circle(12, 8.75, 5.5);
  const b = P.circle(8.5, 14.75, 5.5);
  const c = P.circle(15.5, 14.75, 5.5);
  add({
    name: "chromatic-aberration",
    tags: ["chromatic aberration", "rgb split", "color fringe", "色差", "RGB 分离", "色散"],
    stroke: [a, b, c],
    fill: (h) => h.sub(h.union(h.disc(12, 8.75, 6.5), h.disc(8.5, 14.75, 6.5), h.disc(15.5, 14.75, 6.5)), h.disc(12, 12.75, 1.5)),
    secondary: (h) => h.disc(12, 8.75, 5.5).intersect(h.disc(8.5, 14.75, 5.5)).intersect(h.disc(15.5, 14.75, 5.5)),
  });
}

// ---------- glitch: frame with shifted slices ----------
{
  const slices = [P.rect(2.5, 3.5, 16, 5, 1.25), P.rect(5.5, 9.5, 16, 5, 1.25), P.rect(2.5, 15.5, 16, 5, 1.25)];
  add(
    mk({
      name: "glitch",
      tags: ["glitch", "digital distortion", "datamosh", "故障", "故障风", "信号干扰"],
      stroke: slices,
      solid: [slices[0], slices[2]],
      sec: [slices[1]],
    }),
  );
}

// ---------- distortion: wavy lines ----------
{
  const waves = [5.5, 12, 18.5].map((y) => P.d(`M3 ${y}c3-3 6 3 9 0s6-3 9 0`));
  add(mk({ name: "distortion", tags: ["distortion", "wave distortion", "ripple", "扭曲效果", "波浪变形", "失真"], stroke: waves, sec: (h) => h.rrect(3, 3, 18, 18, 3) }));
}

// ---------- stabilize / camera-shake ----------
{
  const frame = P.rect(6.5, 7, 11, 10, 1.75);
  const marks = [
    P.d("M2.5 7V4.5a1.5 1.5 0 0 1 1.5-1.5h2.5"), P.d("M17.5 3H20a1.5 1.5 0 0 1 1.5 1.5V7"),
    P.d("M21.5 17v2.5a1.5 1.5 0 0 1-1.5 1.5h-2.5"), P.d("M6.5 21H4a1.5 1.5 0 0 1-1.5-1.5V17"),
  ];
  add(
    mk({
      name: "stabilize",
      tags: ["stabilize", "stabilization", "steady", "warp stabilizer", "稳定", "防抖", "画面稳定"],
      stroke: [...marks, frame, P.dot(12, 12, 0.5)],
      solid: [frame],
      knock: [P.dot(12, 12, 0.25)],
      knockW: 2.5,
    }),
  );
  const frame2 = P.rect(6.5, 6, 11, 12, 1.75);
  const shake = [P.d("M3.5 8.5a6 6 0 0 0 0 7"), P.d("M20.5 8.5a6 6 0 0 1 0 7")];
  add(
    mk({
      name: "camera-shake",
      tags: ["camera shake", "shake effect", "handheld", "镜头抖动", "抖动效果", "震动"],
      stroke: [frame2, ...shake],
      solid: [frame2],
    }),
  );
}

// ---------- deinterlace / deflicker ----------
{
  const frame = P.rect(2.5, 3.5, 19, 17, 2.5);
  const lines = [[6, 18], [8.5, 15.5], [6, 18], [8.5, 15.5]].map(([x0, x1], i) => P.line(x0, 7.5 + i * 3, x1 + (i % 2 ? 0 : 0), 7.5 + i * 3));
  add(
    mk({
      name: "deinterlace",
      tags: ["deinterlace", "interlaced", "scan lines", "去隔行", "反交错", "扫描线"],
      stroke: [frame, ...lines],
      solid: [frame],
      knock: lines,
    }),
  );
}
{
  const bolt = P.d(rpolyD([[13.5, 2.5], [5, 13.5], [11.5, 13.5], [10.5, 21.5], [19, 10.5], [12.5, 10.5]], 1));
  const flicker = { stroke: [bolt], fill: (h) => grownArea(h, bolt), secondary: (h) => h.area(bolt) };
  add(withSlash(flicker, { name: "deflicker", tags: ["deflicker", "remove flicker", "flicker reduction", "去闪烁", "防闪烁", "消除频闪"] }));
}

// ---------- chroma-key (keying) / green-screen ----------
{
  const frame = P.rect(2.5, 3.5, 19, 15, 2.5);
  const dropper = P.d("M13.5 17.5l5.5-5.5");
  const tip = P.d("M20 9.5l1.25-1.25a1.6 1.6 0 0 0-2.25-2.25L17.75 7.25");
  const keyed = clipPrims([frame], H.disc(17.5, 13, 4.5));
  void keyed;
  const frameStroke = clipPrims([frame], H.union(H.band(P.line(12, 19, 21, 10), 4), H.disc(19.5, 7.5, 3)));
  add(
    mk({
      name: "chroma-key",
      tags: ["chroma key", "keying", "color key", "keyer", "抠像", "色度键", "抠图"],
      aliases: ["keying"],
      stroke: [...frameStroke, P.line(12.5, 18.5, 18.75, 12.25), P.line(16.5, 10.75, 20.25, 14.5), tip, P.dot(12.25, 18.75, 0.5)],
      sec: (h) => h.sub(h.rrect(2.5, 3.5, 19, 15, 2.5), h.band(P.line(12, 19, 21, 10), 4)),
    }),
  );
  void dropper;
}
{
  const screen = P.rect(3, 2.5, 18, 13, 1.5);
  const legs = [P.line(7, 15.5, 5.5, 21.5), P.line(17, 15.5, 18.5, 21.5)];
  const head = P.circle(12, 10.5, 2.5);
  const body = P.d("M7.5 21.5a4.5 4.5 0 0 1 9 0");
  const screenVisible = clipPrims([screen], H.union(H.disc(12, 10.5, 4), H.areaD("M6 21.5a6 6 0 0 1 12 0Z"), H.band(P.d("M7.5 21.5a4.5 4.5 0 0 1 9 0"), 2.5)));
  add({
    name: "green-screen",
    tags: ["green screen", "backdrop", "chroma backdrop", "绿幕", "蓝幕", "抠像背景"],
    stroke: [...screenVisible, ...legs, head, body],
    fill: (h) =>
      h.union(
        h.sub(grownArea(h, screen), h.disc(12, 10.5, 4.25), h.areaD("M5.75 22a6.25 6.25 0 0 1 12.5 0Z")),
        bands(h, legs),
        h.disc(12, 10.5, 3.25),
        h.union(h.areaD("M7.5 21.5a4.5 4.5 0 0 1 9 0Z"), h.band(body, 1.5)),
      ),
    secondary: (h) => h.sub(h.rrect(3, 2.5, 18, 13, 1.5), h.disc(12, 10.5, 4), h.areaD("M6 21.5a6 6 0 0 1 12 0Z")),
  });
}

// ---------- mask / mask-add / mask-remove ----------
const MASK = (() => {
  const frame = P.rect(3, 3, 18, 18, 2.5);
  const hole = P.circle(12, 12, 5);
  return add({
    name: "mask",
    tags: ["mask", "layer mask", "clipping mask", "蒙版", "遮罩", "图层蒙版"],
    stroke: [frame, hole],
    fill: (h) => h.sub(grownArea(h, frame), h.disc(12, 12, 5.75)),
    secondary: (h) => h.sub(h.rrect(3, 3, 18, 18, 2.5), h.disc(12, 12, 5)),
  });
})();
add(withBadge(MASK, "plus", { name: "mask-add", tags: ["add mask", "new mask", "添加蒙版", "新建遮罩"] }));
add(withBadge(MASK, "minus", { name: "mask-remove", tags: ["remove mask", "delete mask", "移除蒙版", "删除遮罩"] }));

// ---------- tracking family: corner brackets + subject ----------
const TRACK_CORNERS = [
  P.d("M3 7.5V5a2 2 0 0 1 2-2h2.5"), P.d("M16.5 3H19a2 2 0 0 1 2 2v2.5"),
  P.d("M21 16.5V19a2 2 0 0 1-2 2h-2.5"), P.d("M7.5 21H5a2 2 0 0 1-2-2v-2.5"),
];
{
  const cross = [P.circle(12, 12, 3.5), P.line(12, 6.5, 12, 8.5), P.line(12, 15.5, 12, 17.5), P.line(6.5, 12, 8.5, 12), P.line(15.5, 12, 17.5, 12)];
  add(
    mk({
      name: "tracking",
      tags: ["tracking", "track point", "tracker", "跟踪", "追踪", "跟踪点"],
      stroke: [...TRACK_CORNERS, ...cross],
      sec: [P.circle(12, 12, 3.5)],
    }),
  );
}
{
  const target = P.circle(16, 8, 3.5);
  const trail = P.d("M3.5 20.5c2.5-1 3.5-4.5 6.5-6.5 1.4-.95 2.85-1.6 3.9-3.15");
  add(
    mk({
      name: "motion-tracking",
      tags: ["motion tracking", "motion track", "match move", "运动跟踪", "运动追踪"],
      stroke: [target, P.dot(16, 8, 0.25), trail, P.dot(3.5, 20.5, 0.5), P.dot(8.75, 15.25, 0.5)],
      sec: [target],
    }),
  );
}
{
  const cube = rpolyD([[12, 6.5], [17, 9.25], [17, 14.75], [12, 17.5], [7, 14.75], [7, 9.25]], 0.75);
  const edges = [P.poly([[7.25, 9.4], [12, 12], [16.75, 9.4]]), P.line(12, 12, 12, 17.25)];
  add(
    mk({
      name: "object-tracking",
      tags: ["object tracking", "track object", "subject tracking", "目标跟踪", "物体追踪"],
      stroke: [...TRACK_CORNERS, P.d(cube), ...edges],
      sec: (h) => h.areaD(cube),
    }),
  );
}

module.exports = {
  defs,
  aliases: {
    "media-library": ["image-gallery", "image-library"],
    image: ["image-original"],
    crop: ["crop-square", "crop-1-1"],
    "crop-landscape": ["crop-4-3"],
    rotate: ["rotate-right"],
    compare: ["image-compare", "before-after"],
    shadow: ["drop-shadow"],
    "face-id": ["face-tracking"],
  },
};
