// Set 102: Media — Color Grading (media doc §11), Captions & Text (§12), Live Streaming (§13)
// and Podcast & Voice (§14). Synonyms are aliases (see bottom); only distinct concepts are drawn.
const { P, h: H, rpolyD, withBadge, withSlash, clipPrims, paper } = require("../lib.cjs");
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
const add = (def) => {
  defs.push({ categories: MEDIA, ...def });
  return defs[defs.length - 1];
};
const bands = (h, prims, w = 2.75) => h.union(prims.map((p) => h.band(p, w)));
const glyphDisc = (h) => h.disc(12, 12, 10);

/**
 * One icon from three kinds of stroke parts:
 *   o  closed outlines — solid in the fill weight, the duotone surface by default
 *   i  details inside the outlines — knocked out of the solid
 *   l  free lines — drawn heavier in the fill weight
 */
function mk(name, tags, { o = [], i = [], l = [], fill, sec }) {
  return add({
    name,
    tags,
    stroke: [...o, ...i, ...l],
    fill:
      fill ??
      ((h) => {
        const parts = l.map((p) => h.band(p, 2.75));
        if (o.length) {
          const solid = h.union(o.map((p) => h.union(h.area(p), h.band(p, 1.5))));
          parts.push(i.length ? h.sub(solid, i.map((p) => h.band(p, 1.75))) : solid);
        }
        return h.union(parts);
      }),
    secondary: sec ?? (o.length ? (h) => h.union(o.map((p) => h.area(p))) : glyphDisc),
  });
}

/** Like withBadge, but with a custom glyph drawn around (18, 18). `solid` glyph prims fill as areas. */
function withGlyph(baseDef, glyphPrims, overrides, solid = []) {
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(baseDef.stroke, knock), ...glyphPrims];
  knock.remove();
  return add({
    ...baseDef,
    categories: MEDIA,
    aliases: undefined,
    ...overrides,
    stroke,
    fill: (h) =>
      h.union(h.sub(baseDef.fill(h), h.disc(18, 18, 6)), bands(h, glyphPrims, 2.5), solid.map((p) => h.area(p))),
    secondary: (h) => h.sub(baseDef.secondary(h), h.disc(18, 18, 5.5)),
  });
}
const badge = (baseDef, name, overrides) => add({ ...withBadge(baseDef, name, overrides), categories: MEDIA, aliases: undefined });
const slash = (baseDef, overrides) => add({ ...withSlash(baseDef, overrides), categories: MEDIA, aliases: undefined });

/** Rounded rectangle path data, optionally rotated `deg` around (cx, cy). */
function rrD(x, y, w, hh, r, deg = 0, cx = 12, cy = 12) {
  const p = new paper.Path.Rectangle({ point: [x, y], size: [w, hh], radius: r });
  if (deg) p.rotate(deg, new paper.Point(cx, cy));
  const d = p.getPathData(null, 2);
  p.remove();
  return d;
}
/** Teardrop: a circle of radius r at (cx, cy) with a point `tip` above its center. */
function dropD(cx, cy, r, tip) {
  const a = Math.acos(r / tip);
  const left = [cx - r * Math.sin(a), cy - r * Math.cos(a)];
  const right = [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const f = (n) => Math.round(n * 100) / 100;
  return `M${f(cx)} ${f(cy - tip)}L${f(right[0])} ${f(right[1])}A${r} ${r} 0 1 1 ${f(left[0])} ${f(left[1])}Z`;
}
/** Keep only the parts of `prims` inside `item` (a paper area). */
function inside(prims, item) {
  const outside = H.sub(H.rrect(-10, -10, 44, 44, 0), item);
  const out = clipPrims(prims, outside);
  outside.remove();
  return out;
}
/** Small 4-point sparkle centered at (x, y). */
const sparkleD = (x, y, r) =>
  `M${x} ${y - r}Q${x + r * 0.22} ${y - r * 0.22} ${x + r} ${y}Q${x + r * 0.22} ${y + r * 0.22} ${x} ${y + r}Q${x - r * 0.22} ${y + r * 0.22} ${x - r} ${y}Q${x - r * 0.22} ${y - r * 0.22} ${x} ${y - r}Z`;

// Shared media frames.
const FRAME = P.rect(2.5, 4.5, 19, 15, 2.5);
const SCREEN = P.rect(2.5, 4, 19, 16, 2.5);

// =====================================================================
// Color Grading 调色
// =====================================================================
{
  const paletteD = "M12 3a9 9 0 0 0 0 18c1.2 0 1.9-.95 1.6-2-.35-1.25.45-2.5 1.75-2.5H17a4 4 0 0 0 4-4C21 7 17 3 12 3Z";
  mk("palette", ["palette", "color", "paint", "colors", "调色板", "颜色", "色彩"], {
    o: [P.d(paletteD)],
    i: [P.dot(7.5, 12.5, 0.6), P.dot(8.5, 8, 0.6), P.dot(12.75, 6.75, 0.6), P.dot(16.5, 9.25, 0.6)],
  });

  // Pipette: tube down-left, collar, rubber bulb up-right.
  const bulb = rrD(14.25, 2.25, 4.5, 8, 2.25, 45, 16.5, 6.25);
  const tube = [[13.25, 8.25], [5, 16.5], [4.25, 19.75], [7.5, 19], [15.75, 10.75]];
  mk("eyedropper", ["eyedropper", "color picker", "pipette", "sample color", "吸管", "取色器", "拾色"], {
    o: [P.d(rpolyD(tube, 0.6)), P.d(bulb)],
    l: [P.line(11.75, 6.75, 17.25, 12.25)],
    fill: (h) => h.union(h.area(P.d(rpolyD(tube, 0.6))), h.band(P.d(rpolyD(tube, 0.6)), 1.5), h.areaD(bulb), h.band(P.d(bulb), 1.5), h.band(P.line(11.5, 6.5, 17.5, 12.5), 3)),
  });

  // Swatch fan: front card upright, two cards rotated behind it around the pin.
  const card = (deg) => rrD(3.5, 3, 6, 18, 2, deg, 6.5, 17.5);
  const front = P.d(card(0));
  const mid = P.d(card(30));
  const back = P.d(card(60));
  const frontArea = H.union(H.areaD(card(0)), H.band(front, 3));
  const midArea = H.union(H.areaD(card(30)), H.band(mid, 3));
  mk("swatches", ["swatches", "color swatch", "palette cards", "色板", "色卡", "颜色样本"], {
    l: [front, ...clipPrims([mid], frontArea), ...clipPrims([back], H.union(frontArea, midArea)), P.dot(6.5, 17.5, 0.5)],
    fill: (h) => {
      const f = h.union(h.areaD(card(0)), h.band(front, 1.5));
      const m = h.union(h.areaD(card(30)), h.band(mid, 1.5));
      const b = h.union(h.areaD(card(60)), h.band(back, 1.5));
      return h.sub(h.union(f, h.sub(m, h.band(front, 3.5)), h.sub(b, h.band(front, 3.5), h.band(mid, 3.5))), h.disc(6.5, 17.5, 1.1));
    },
    sec: (h) => h.union(h.areaD(card(30)), h.areaD(card(60))),
  });

  const drop = dropD(12, 14.25, 6.5, 11.75);
  mk("tint", ["tint", "color cast", "hue shift", "色调", "着色", "色偏"], {
    o: [P.d(dropD(10, 14.75, 5.75, 10.5))],
    l: [P.d("M15.6 8.4a5.25 5.25 0 1 1-1.95 11.35")],
    sec: (h) => h.areaD(dropD(10, 14.75, 5.75, 10.5)),
  });
  mk("saturation", ["saturation", "color intensity", "chroma", "饱和度", "色彩浓度"], {
    o: [P.d(drop)],
    i: [P.line(7, 14.5, 17, 14.5), P.line(8.5, 17.5, 15.5, 17.5)],
    sec: (h) => h.sub(h.areaD(drop), h.rrect(0, 0, 24, 14.5, 0)),
  });
  mk("vibrance", ["vibrance", "vivid", "boost color", "自然饱和度", "鲜艳度"], {
    o: [P.d(dropD(10.5, 14.5, 6.25, 11.5))],
    l: [P.d(sparkleD(18.5, 6, 3.25))],
    sec: (h) => h.areaD(dropD(10.5, 14.5, 6.25, 11.5)),
  });

  mk("exposure-adjust", ["exposure", "exposure compensation", "brightness", "曝光", "曝光调整", "曝光补偿"], {
    o: [P.rect(3, 3, 18, 18, 2.5)],
    i: [P.line(3.5, 20.5, 20.5, 3.5), P.line(8, 6, 8, 10), P.line(6, 8, 10, 8), P.line(14, 16, 18, 16)],
    sec: (h) => h.areaD("M3 3h18L3 21Z"),
  });

  mk("contrast", ["contrast", "light and dark", "tone", "对比度", "明暗"], {
    l: [P.circle(12, 12, 8.75), P.line(12, 3.25, 12, 20.75), P.d("M12 7.25a4.75 4.75 0 0 1 0 9.5")],
    fill: (h) => h.union(h.band(P.circle(12, 12, 8.75), 2.75), h.areaD("M12 3.25a8.75 8.75 0 0 1 0 17.5Z")),
    sec: (h) => h.areaD("M12 3.25a8.75 8.75 0 0 1 0 17.5Z"),
  });
  const halfHatch = (top) => {
    const ys = top ? [5.75, 8.75] : [15.25, 18.25];
    return ys.map((y) => {
      const w = Math.sqrt(8.75 ** 2 - (y - 12) ** 2) - 2.25;
      return P.line(12 - w, y, 12 + w, y);
    });
  };
  mk("highlights", ["highlights", "bright tones", "高光", "亮部"], {
    l: [P.circle(12, 12, 8.75), P.line(3.25, 12, 20.75, 12), ...halfHatch(true)],
    fill: (h) => h.union(h.band(P.circle(12, 12, 8.75), 2.75), h.areaD("M3.25 12a8.75 8.75 0 0 1 17.5 0Z")),
    sec: (h) => h.areaD("M3.25 12a8.75 8.75 0 0 1 17.5 0Z"),
  });
  mk("shadows", ["shadows", "dark tones", "阴影", "暗部"], {
    l: [P.circle(12, 12, 8.75), P.line(3.25, 12, 20.75, 12), ...halfHatch(false)],
    fill: (h) => h.union(h.band(P.circle(12, 12, 8.75), 2.75), h.areaD("M3.25 12a8.75 8.75 0 0 0 17.5 0Z")),
    sec: (h) => h.areaD("M3.25 12a8.75 8.75 0 0 0 17.5 0Z"),
  });
  // Whites / blacks: the white point is a sun, the black point a moon.
  const rays = Array.from({ length: 8 }, (_, k) => {
    const a = (k * Math.PI) / 4;
    return P.line(12 + 7 * Math.cos(a), 12 + 7 * Math.sin(a), 12 + 9 * Math.cos(a), 12 + 9 * Math.sin(a));
  });
  mk("whites", ["whites", "white point", "brightest", "白色色阶", "白场"], {
    o: [P.circle(12, 12, 4)],
    l: rays,
  });
  const moonD = "M20 14.5A8.5 8.5 0 1 1 9.5 4a6.75 6.75 0 0 0 10.5 10.5Z";
  mk("blacks", ["blacks", "black point", "darkest", "黑色色阶", "黑场"], { o: [P.d(moonD)] });

  // Hue: a ring track with its picker knob; HSL stacks three slider tracks.
  {
    const knob = P.circle(17.66, 6.34, 2.75);
    const ring = P.circle(12, 12, 8);
    const gap = H.disc(17.66, 6.34, 4.5);
    const ringParts = clipPrims([ring], gap);
    gap.remove();
    mk("hue", ["hue", "hue ring", "color shift", "色相", "色调"], {
      l: [...ringParts, knob, P.dot(12, 12, 0.5)],
      fill: (h) => h.union(h.sub(h.band(ring, 2.75), h.disc(17.66, 6.34, 4.75)), h.disc(17.66, 6.34, 3.75), h.disc(12, 12, 1.5)),
      sec: (h) => h.disc(12, 12, 8),
    });
  }
  const knobs = [[8, 5], [15.5, 12], [10.5, 19]];
  const tracks = knobs.flatMap(([x, y]) => [P.line(3.5, y, x - 2.25, y), P.line(x + 2.25, y, 20.5, y)]);
  mk("hsl", ["hsl", "hue saturation lightness", "color mixer", "色相饱和度亮度", "HSL"], {
    l: [...tracks, ...knobs.map(([x, y]) => P.circle(x, y, 2.25))],
    sec: (h) => h.union(knobs.map(([x, y]) => h.disc(x, y, 2.25))),
  });
  mk("rgb", ["rgb", "red green blue", "color channels", "三原色", "RGB"], {
    l: [P.circle(12, 8.25, 5), P.circle(8.25, 14.75, 5), P.circle(15.75, 14.75, 5)],
    fill: (h) => h.union(bands(h, [P.circle(12, 8.25, 5), P.circle(8.25, 14.75, 5), P.circle(15.75, 14.75, 5)], 2.75), h.disc(12, 12.5, 2.75)),
    sec: (h) => h.union(h.disc(12, 8.25, 5), h.disc(8.25, 14.75, 5), h.disc(15.75, 14.75, 5)),
  });
  {
    const spokes = Array.from({ length: 6 }, (_, k) => {
      const a = ((k * 60 - 90) * Math.PI) / 180;
      return P.line(12 + 3 * Math.cos(a), 12 + 3 * Math.sin(a), 12 + 8.75 * Math.cos(a), 12 + 8.75 * Math.sin(a));
    });
    mk("color-wheel", ["color wheel", "hue wheel", "spectrum", "色轮", "色环"], {
      o: [P.circle(12, 12, 8.75)],
      i: [P.circle(12, 12, 3), ...spokes],
    });
  }
  mk("curves", ["curves", "tone curve", "rgb curve", "曲线", "色调曲线"], {
    o: [P.rect(3, 3, 18, 18, 2.5)],
    i: [P.d("M6.5 17.5C11 17.5 13 6.5 17.5 6.5")],
    l: [],
  });
  mk("levels", ["levels", "histogram levels", "input levels", "色阶", "直方图"], {
    l: [
      P.poly([[3, 15.5], [6.5, 10.5], [9, 12.5], [12.5, 5], [15.5, 10], [17.5, 8.5], [21, 15.5]]),
      P.line(3, 15.5, 21, 15.5),
      ...[4.5, 12, 19.5].map((x) => P.poly([[x - 1.5, 20.75], [x, 19], [x + 1.5, 20.75]], true)),
    ],
    sec: (h) => h.areaD("M3 15.5L6.5 10.5L9 12.5L12.5 5L15.5 10L17.5 8.5L21 15.5Z"),
  });
  mk("gamma", ["gamma", "gamma curve", "midtones", "伽马", "中间调"], {
    l: [P.poly([[3.5, 3.5], [3.5, 20.5], [20.5, 20.5]]), P.d("M3.5 20.5C12 20.5 17 14 20 4")],
    sec: (h) => h.areaD("M3.5 20.5C12 20.5 17 14 20 4L20.5 20.5Z"),
  });
  mk("lift-gamma-gain", ["lift gamma gain", "color wheels", "three way corrector", "三路调色", "暗部中间调高光"], {
    o: [P.circle(7.25, 7.75, 3.6), P.circle(16.75, 7.75, 3.6), P.circle(12, 16.25, 3.6)],
    i: [P.dot(6.25, 6.75, 0.5), P.dot(17.5, 8.75, 0.5), P.dot(12, 15, 0.5)],
  });
  mk("color-balance", ["color balance", "white balance", "balance", "色彩平衡", "色彩均衡"], {
    o: [P.circle(6.25, 8.25, 2.75), P.circle(17.75, 8.25, 2.75), P.d(rpolyD([[12, 13.5], [16, 20.5], [8, 20.5]], 1))],
    l: [P.line(3, 13.5, 21, 13.5)],
  });
  mk("color-match", ["color match", "match grade", "copy grade", "色彩匹配", "颜色匹配"], {
    o: [P.rect(2.5, 2.5, 8.5, 8.5, 2), P.rect(13, 13, 8.5, 8.5, 2)],
    l: [P.d("M14 6.75h2.5a2 2 0 0 1 2 2V10"), P.poly([[16.5, 8.5], [18.5, 10.5], [20.5, 8.5]]), P.d("M10 17.25H7.5a2 2 0 0 1-2-2V14"), P.poly([[3.5, 15.5], [5.5, 13.5], [7.5, 15.5]])],
  });
  mk("color-grade", ["color grade", "grading", "color correction", "调色", "色彩分级"], {
    o: [P.circle(12, 12, 8.75)],
    i: [P.line(12, 10, 12, 14), P.line(10, 12, 14, 12), P.circle(15.25, 8.75, 1.75)],
  });

  const lutPrims = [
    P.d(rpolyD([[12, 2.75], [20.25, 7.25], [20.25, 16.75], [12, 21.25], [3.75, 16.75], [3.75, 7.25]], 1)),
    P.poly([[3.75, 7.25], [12, 11.75], [20.25, 7.25]]),
    P.line(12, 11.75, 12, 21.25),
  ];
  const lutGrid = [P.line(7.9, 9.5, 7.9, 19), P.line(3.75, 12, 12, 16.5), P.line(16.1, 9.5, 16.1, 19), P.line(20.25, 12, 12, 16.5), P.line(7.9, 5, 16.1, 9.5), P.line(16.1, 5, 7.9, 9.5)];
  const lut = mk("lut", ["lut", "lookup table", "color preset", "3d lut", "查找表", "调色预设"], {
    o: [lutPrims[0]],
    i: [lutPrims[1], lutPrims[2], ...lutGrid],
    sec: (h) => h.areaD("M3.75 7.25L12 2.75L20.25 7.25L12 11.75Z"),
  });
  badge(lut, "plus", { name: "lut-add", tags: ["add lut", "import lut", "添加查找表", "导入LUT"] });
  badge(lut, "minus", { name: "lut-remove", tags: ["remove lut", "delete lut", "移除查找表", "删除LUT"] });

  mk("tone-mapping", ["tone mapping", "hdr to sdr", "dynamic range", "色调映射", "动态范围压缩"], {
    o: [P.rect(2.5, 3, 6, 18, 2), P.rect(15.5, 7.5, 6, 9, 2)],
    l: [P.line(10.5, 4.5, 13.75, 7.75), P.line(10.5, 19.5, 13.75, 16.25)],
  });
  mk("hdr-grade", ["hdr grade", "hdr", "high dynamic range", "HDR调色", "高动态范围"], {
    o: [FRAME],
    i: [P.circle(12, 12, 4.25), P.line(12, 7.75, 12, 16.25)],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), h.band(P.circle(12, 12, 4.25), 1.75), h.areaD("M12 7.75a4.25 4.25 0 0 0 0 8.5Z"))),
  });
  mk("scopes", ["scopes", "video scopes", "monitoring", "示波器", "视频监视器"], {
    o: [SCREEN],
    i: [P.d("M5.5 12c1.25-3.5 2.75-3.5 4 0s2.75 3.5 4 0 2.75-3.5 4 0"), P.line(5.5, 7.5, 7.5, 7.5), P.line(16.5, 16.5, 18.5, 16.5)],
  });
  {
    const targets = [-90, 30, 150].map((deg) => {
      const a = (deg * Math.PI) / 180;
      return P.dot(12 + 5.5 * Math.cos(a), 12 + 5.5 * Math.sin(a), 0.5);
    });
    mk("vectorscope", ["vectorscope", "chroma scope", "color vectors", "矢量示波器", "色度示波器"], {
      o: [P.circle(12, 12, 8.75)],
      i: [P.line(12, 10, 12, 14), P.line(10, 12, 14, 12), ...targets],
    });
  }
  mk("waveform-scope", ["waveform scope", "luma waveform", "ire", "波形示波器", "亮度波形"], {
    o: [SCREEN],
    i: [P.poly([[5.5, 14.5], [7, 9.5], [8.5, 13], [10, 8], [11.5, 14], [13, 9], [14.5, 12.5], [16, 8.5], [18.5, 13.5]])],
  });
  mk("rgb-parade", ["rgb parade", "parade scope", "channel waveform", "RGB分量", "分量示波器"], {
    o: [SCREEN],
    i: [P.line(8.83, 4.5, 8.83, 19.5), P.line(15.17, 4.5, 15.17, 19.5), P.poly([[4.5, 14], [5.75, 9.5], [7, 12]]), P.poly([[10.75, 12.5], [12, 8.5], [13.25, 14]]), P.poly([[17, 11], [18.25, 15], [19.5, 9.5]])],
  });
  mk("false-color", ["false color", "exposure map", "ire zones", "伪色", "曝光伪彩色"], {
    o: [SCREEN],
    i: [P.d("M7 14.5c0-3 2-5.5 5-5.5s5 2.25 5 4.75-2.5 3.25-5 3.25S7 17 7 14.5Z"), P.dot(12, 13, 0.6)],
  });
  {
    const screenArea = H.rrect(3.5, 5, 17, 14, 1.5);
    const stripes = inside([P.line(2, 14, 12, 4), P.line(6.5, 19.5, 18, 8), P.line(14, 21, 23, 12)], screenArea);
    screenArea.remove();
    mk("zebra", ["zebra", "zebra stripes", "overexposure", "斑马纹", "过曝警告"], {
      o: [SCREEN],
      i: stripes,
    });
  }
  withGlyph(base("user"), [P.d(dropD(18, 19.25, 2.75, 5))], { name: "skin-tone", tags: ["skin tone", "skin tone line", "skin color", "肤色", "肤色线"] }, [P.d(dropD(18, 19.25, 2.75, 5))]);
}

// =====================================================================
// Captions & Text 字幕与文字
// =====================================================================
{
  const subtitle = setDef("./90-media-device.cjs", "subtitle");
  const cc = setDef("./90-media-device.cjs", "closed-caption");
  const font = setDef("./62-editor-search-data.cjs", "font");
  slash(cc, { name: "cc-off", tags: ["captions off", "cc off", "hide subtitles", "关闭字幕", "隐藏字幕"] });
  badge(subtitle, "plus", { name: "subtitle-add", tags: ["add subtitle", "new caption", "添加字幕", "新建字幕"] });
  badge(subtitle, "edit", { name: "subtitle-edit", tags: ["edit subtitle", "edit caption", "编辑字幕", "修改字幕"] });
  badge(subtitle, "minus", { name: "subtitle-remove", tags: ["remove subtitle", "delete caption", "移除字幕", "删除字幕"] });
  const syncGlyph = [P.d("M21.25 18a3.25 3.25 0 1 1-1.2-2.5"), P.poly([[20.5, 13.25], [20.5, 15.75], [18, 15.75]])];
  withGlyph(subtitle, syncGlyph, { name: "subtitle-sync", tags: ["subtitle sync", "caption timing", "align captions", "字幕同步", "字幕对齐"] });
  const brush = [P.line(21, 14.75, 18.25, 17.5), P.d("M18 17.75c-1.6-.1-2.75.9-2.75 2.5v.75h.75c1.6 0 2.6-1.15 2.5-2.75Z")];
  withGlyph(subtitle, brush, { name: "subtitle-style", tags: ["subtitle style", "caption style", "caption format", "字幕样式", "字幕格式"] });
  const globe = [P.circle(18, 18, 4), P.d("M18 14c-1.6 2.2-1.6 5.8 0 8 1.6-2.2 1.6-5.8 0-8Z"), P.line(14, 18, 22, 18)];
  withGlyph(subtitle, globe, { name: "subtitle-language", tags: ["subtitle language", "caption language", "translated subtitles", "字幕语言", "多语言字幕"] }).fill = (h) =>
    h.union(h.sub(subtitle.fill(h), h.disc(18, 18, 6)), h.sub(h.disc(18, 18, 5.1), bands(h, globe.slice(1), 1.25)));

  mk("subtitle-track", ["subtitle track", "caption track", "caption timeline", "字幕轨道", "字幕轨"], {
    o: [P.rect(2.5, 9, 19, 9, 2)],
    i: [P.line(5.5, 13.5, 8.5, 13.5), P.line(11, 13.5, 14, 13.5), P.line(16.5, 13.5, 18.5, 13.5)],
    l: [P.line(2.5, 4.5, 21.5, 4.5)],
  });
  const lines = (x1, x2, ys) => ys.map((y) => P.line(x1, y, x2, y));
  mk("transcript", ["transcript", "dialogue", "script text", "文字稿", "对白稿", "转录文本"], {
    o: [P.rect(4, 2.5, 16, 19, 2.5)],
    i: [7, 11, 15].flatMap((y) => [P.line(7.25, y, 8.75, y), P.line(11, y, 16.75, y)]),
  });
  mk("transcription", ["transcription", "audio to text", "convert speech", "转写", "语音转写"], {
    l: [P.line(3, 10.5, 3, 13.5), P.line(6, 7.5, 6, 16.5), P.line(9, 9.5, 9, 14.5), P.poly([[11.75, 9.5], [14.25, 12], [11.75, 14.5]]), ...lines(17, 21, [8, 12, 16])],
  });
  mk("speech-to-text", ["speech to text", "dictation", "voice typing", "语音转文字", "听写"], {
    o: [P.rect(4.25, 3, 5.5, 10, 2.75)],
    l: [P.d("M3 10.75a4 4 0 0 0 8 0"), P.line(7, 14.75, 7, 19.5), ...lines(14.5, 21, [5.5, 10, 14.5]), P.line(14.5, 19, 18.5, 19)],
  });
  badge(font, "plus", { name: "text-add", tags: ["add text", "insert text", "text box", "添加文字", "插入文本"] });
  badge(font, "edit", { name: "text-edit", tags: ["edit text", "modify text", "编辑文字", "修改文本"] });
  mk("title", ["title", "title card", "heading", "片头标题", "标题卡"], {
    o: [FRAME],
    i: [P.line(7, 10.5, 17, 10.5), P.line(9.5, 14.25, 14.5, 14.25)],
  });
  mk("lower-third", ["lower third", "name strap", "chyron", "下三分之一字幕", "人名条"], {
    o: [FRAME],
    i: [P.rect(5.25, 12.25, 10, 4.5, 1)],
    fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), h.sub(h.rrect(4.4, 11.4, 11.7, 6.2, 1.6), h.rrect(6.1, 13.1, 8.3, 2.8, 0.5))),
  });
  mk("rolling-credits", ["rolling credits", "end credits", "credit roll", "滚动字幕", "片尾字幕"], {
    o: [FRAME],
    i: [P.line(6, 9, 12.5, 9), P.line(6, 12, 12.5, 12), P.line(6, 15, 10.5, 15), P.line(17, 15.5, 17, 8.5), P.poly([[15, 10.5], [17, 8.5], [19, 10.5]])],
  });
  mk("text-overlay", ["text overlay", "caption overlay", "title on video", "文字叠加", "画面文字"], {
    o: [FRAME],
    i: [P.poly([[3, 17], [7.5, 12.5], [11, 16]]), P.line(12.5, 8, 18.5, 8), P.line(15.5, 8, 15.5, 14)],
  });
  const kettle = [P.d("M16.25 16.25v-.5a1.75 1.75 0 0 1 3.5 0v.5"), P.d(rpolyD([[15, 16.75], [21, 16.75], [21.5, 21.25], [14.5, 21.25]], 1.25))];
  withGlyph(font, kettle, { name: "font-weight", tags: ["font weight", "boldness", "typeface weight", "字重", "字体粗细"] });
  mk("text-background", ["text background", "text highlight", "caption box", "文字背景", "文字底色"], {
    o: [P.rect(3, 3, 18, 18, 2.5)],
    i: [P.line(7.5, 7.75, 16.5, 7.75), P.line(12, 7.75, 12, 16.75)],
  });
  {
    const T1 = [P.line(3.5, 4.5, 14.5, 4.5), P.line(9, 4.5, 9, 17)];
    const T2 = [P.line(9.5, 8.5, 20.5, 8.5), P.line(15, 8.5, 15, 21)];
    const front = H.union(T1.map((p) => H.band(p, 5)));
    const shadow = clipPrims(T2, front);
    front.remove();
    mk("text-shadow", ["text shadow", "drop shadow", "文字阴影", "投影"], {
      l: [...T1, ...shadow],
      fill: (h) => h.union(bands(h, T1, 3), h.sub(bands(h, T2, 3), bands(h, T1, 5.5))),
      sec: (h) => bands(h, T2, 3),
    });
  }
  mk("text-stroke", ["text stroke", "text outline", "outlined text", "文字描边", "描边字"], {
    o: [P.d(rpolyD([[4, 3.5], [20, 3.5], [20, 8], [14.25, 8], [14.25, 20.5], [9.75, 20.5], [9.75, 8], [4, 8]], 1))],
  });
  mk("line-spacing", ["line spacing", "line height", "leading", "行距", "行高"], {
    l: [...lines(11, 21, [6, 12, 18]), P.line(5, 4, 5, 20), P.poly([[2.75, 6.25], [5, 4], [7.25, 6.25]]), P.poly([[2.75, 17.75], [5, 20], [7.25, 17.75]])],
    sec: (h) => h.rrect(9.5, 4, 13, 16, 1.5),
  });
  mk("letter-spacing", ["letter spacing", "tracking", "kerning", "字间距", "字距"], {
    l: [
      P.poly([[3, 13.5], [6, 4], [9, 13.5]]), P.line(4.1, 10.25, 7.9, 10.25),
      P.poly([[15, 13.5], [18, 4], [21, 13.5]]), P.line(16.1, 10.25, 19.9, 10.25),
      P.line(4, 19, 20, 19), P.poly([[6.25, 16.75], [4, 19], [6.25, 21.25]]), P.poly([[17.75, 16.75], [20, 19], [17.75, 21.25]]),
    ],
    sec: (h) => h.union(h.areaD("M3 13.5L6 4L9 13.5Z"), h.areaD("M15 13.5L18 4L21 13.5Z")),
  });
  mk("text-animation", ["text animation", "animated text", "kinetic type", "文字动画", "动态文字"], {
    l: [P.line(9, 4.5, 21, 4.5), P.line(15, 4.5, 15, 19.5), P.line(3, 9, 8.5, 9), P.line(5, 13.5, 11, 13.5), P.line(3, 18, 9.5, 18)],
    sec: (h) => h.rrect(13.5, 3, 3, 18, 1.5),
  });
  {
    const handleD = rrD(7.5, 10.5, 3, 9, 1.5, 45, 9, 15);
    const head = P.circle(15, 9, 4.25);
    const headArea = H.disc(15, 9, 5.25);
    const handle = clipPrims([P.d(handleD)], headArea);
    headArea.remove();
    mk("karaoke", ["karaoke", "sing along", "handheld mic", "卡拉OK", "K歌", "唱歌"], {
      l: [head, ...handle, P.circle(4.5, 9, 1.5), P.line(6, 9, 6, 3), P.line(6, 3, 8.5, 4)],
      fill: (h) => h.union(h.disc(15, 9, 5.25), h.sub(h.union(h.areaD(handleD), h.band(P.d(handleD), 1.5)), h.disc(15, 9, 6.25)), h.disc(4.5, 9, 2.25), bands(h, [P.line(6, 9, 6, 3), P.line(6, 3, 8.5, 4)], 2.5)),
      sec: (h) => h.disc(15, 9, 4.25),
    });
  }
  {
    const page = mk("lyrics-page", [], { o: [P.rect(3.5, 2.5, 15, 19, 2.5)], i: [P.line(7, 7, 15, 7), P.line(7, 11, 15, 11), P.line(7, 15, 11, 15)] });
    defs.pop();
    const note = [P.circle(16.25, 20.25, 1.5), P.line(17.75, 20.25, 17.75, 14.5), P.line(17.75, 14.5, 20.5, 15.5)];
    withGlyph(page, note, { name: "lyrics", tags: ["lyrics", "song text", "words", "歌词", "歌词本"] });
  }
  mk("teleprompter", ["teleprompter", "autocue", "prompter", "提词器", "提词屏"], {
    o: [P.rect(2.5, 2.5, 19, 12.5, 2.5)],
    i: [P.line(7, 7, 17, 7), P.line(8.5, 10.5, 15.5, 10.5)],
    l: [P.rect(8.5, 17.5, 7, 4, 1.25), P.line(12, 15, 12, 17.5)],
  });
}

// =====================================================================
// Live Streaming 直播
// =====================================================================
// "Live" is the broadcast dot + arcs, or a base icon with the live dot badge.
{
  const broadcast = setDef("./30-user-notification.cjs", "broadcast");
  // Live glyph for the badge zone: a dot with a short arc on each side.
  const liveGlyph = [P.dot(18, 18, 0.6), P.d("M15.7 15.7a3.25 3.25 0 0 0 0 4.6"), P.d("M20.3 15.7a3.25 3.25 0 0 1 0 4.6")];
  const live = (b, name, tags) => withGlyph(b, liveGlyph, { name, tags });
  const arc = (r, deg = 45) => {
    const a = (deg * Math.PI) / 180;
    const dx = r * Math.cos(a);
    const dy = r * Math.sin(a);
    const f = (n) => Math.round(n * 100) / 100;
    return [
      P.d(`M${f(12 - dx)} ${f(12 - dy)}a${r} ${r} 0 0 0 0 ${f(2 * dy)}`),
      P.d(`M${f(12 + dx)} ${f(12 - dy)}a${r} ${r} 0 0 1 0 ${f(2 * dy)}`),
    ];
  };
  const arcs = [...arc(6.25), ...arc(9.5)];

  mk("live-badge", ["live badge", "live indicator", "on air", "直播标识", "直播中"], {
    o: [P.rect(2, 7, 20, 10, 5)],
    i: [P.circle(7.25, 12, 1.25), P.line(11, 12, 17, 12)],
  });
  const tri = [[10.25, 9], [15, 12], [10.25, 15]];
  mk("go-live", ["go live", "start live", "start broadcast", "开始直播", "开播"], {
    o: [P.d(rpolyD(tri, 0.75))],
    l: arcs,
  });
  mk("end-live", ["end live", "stop broadcast", "stop stream", "结束直播", "下播"], {
    o: [P.rect(9.75, 9.75, 4.5, 4.5, 0.75)],
    l: arcs,
  });
  mk("live-stream", ["live stream", "streaming", "live video", "直播流", "直播视频"], {
    o: [SCREEN],
    i: [P.circle(12, 12, 1.25), P.d("M9.5 9.5a3.5 3.5 0 0 0 0 5"), P.d("M14.5 9.5a3.5 3.5 0 0 1 0 5")],
  });
  live(setDef("./61-comm-content.cjs", "video-call"), "live-camera", ["live camera", "live cam", "直播摄像头", "直播镜头"]);
  live(setDef("./61-comm-content.cjs", "microphone"), "live-mic", ["live mic", "hot mic", "on air mic", "直播麦克风", "开麦"]);
  live(base("eye"), "live-viewers", ["live viewers", "watching now", "view count", "直播观看", "在线观看"]);
  live(base("users"), "live-audience", ["live audience", "live crowd", "attendees", "直播观众", "观众"]);
  {
    const door = mk("live-door", [], {
      l: [P.d("M5.5 21V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v16"), P.line(3, 21, 21, 21), P.dot(14.5, 12.5, 0.5)],
      sec: (h) => h.rrect(5.5, 3, 13, 18, 2),
    });
    defs.pop();
    live(door, "live-room", ["live room", "stream room", "直播间", "房间"]);
  }
  live(setDef("./73-service-hr.cjs", "ticket"), "live-event", ["live event", "live show", "event ticket", "直播活动", "活动直播"]);
  live(base("calendar"), "live-schedule", ["live schedule", "scheduled stream", "upcoming live", "直播预告", "直播日程"]);
  mk("live-replay", ["live replay", "stream replay", "rewatch", "直播回放", "回看"], {
    l: [P.d("M4 12a8 8 0 1 0 2.35-5.65"), P.poly([[3.75, 3.5], [3.75, 7.25], [7.5, 7.25]]), P.circle(12, 12, 2.25)],
    fill: (h) => h.union(h.band(P.d("M4 12a8 8 0 1 0 2.35-5.65"), 2.75), h.band(P.poly([[3.75, 3.5], [3.75, 7.25], [7.5, 7.25]]), 2.75), h.disc(12, 12, 3.25)),
    sec: (h) => h.disc(12, 12, 8),
  });
  badge(broadcast, "clock", { name: "live-delay", tags: ["live delay", "stream delay", "buffer delay", "直播延时", "延迟播出"] });
  mk("live-latency", ["live latency", "latency", "stream speed", "直播延迟", "时延"], {
    l: [P.d("M3.5 17a8.5 8.5 0 1 1 17 0"), P.line(12, 17, 15.75, 11.25), P.dot(12, 17, 0.75), P.line(3.5, 20.5, 20.5, 20.5)],
    fill: (h) => h.union(h.sub(h.areaD("M2.5 17a9.5 9.5 0 1 1 19 0Z"), h.band(P.line(12, 17, 15.75, 11.25), 1.75), h.disc(12, 17, 1.25)), h.band(P.line(3.5, 20.5, 20.5, 20.5), 2.75)),
    sec: (h) => h.areaD("M3.5 17a8.5 8.5 0 1 1 17 0Z"),
  });
  mk("low-latency", ["low latency", "fast stream", "real time", "低延迟", "实时"], {
    o: [P.d(rpolyD([[13, 6.75], [8.75, 12.75], [12, 12.75], [11, 17.25], [15.25, 11.25], [12, 11.25]], 0.5))],
    l: arc(9.5),
  });
  mk("ultra-low-latency", ["ultra low latency", "real time stream", "instant", "超低延迟", "极速直播"], {
    o: [
      P.d(rpolyD([[9.75, 5], [4.75, 12.5], [8.5, 12.5], [7.25, 19], [12.25, 11.5], [8.5, 11.5]], 0.5)),
      P.d(rpolyD([[17.25, 5], [12.25, 12.5], [16, 12.5], [14.75, 19], [19.75, 11.5], [16, 11.5]], 0.5)),
    ],
  });
  badge(broadcast, "star", { name: "live-quality", tags: ["live quality", "stream quality", "bitrate quality", "直播画质", "清晰度"] });
  {
    const pulse = mk("live-pulse", [], {
      l: [P.poly([[2.5, 12], [6.5, 12], [8.75, 6.5], [12.25, 17.5], [15, 9.5], [16.5, 12], [21.5, 12]])],
    });
    defs.pop();
    live(pulse, "live-health", ["live health", "stream health", "connection health", "直播健康度", "推流状态"]);
  }
  mk("live-record", ["live record", "record stream", "recording live", "直播录制", "录播"], {
    o: [P.circle(12, 12, 3)],
    l: arcs,
  });
  {
    const screens = [3, 9.75, 16.5].map((y) => P.rect(15, y, 6.5, 4.5, 1.25));
    mk("simulcast", ["simulcast", "multistream", "restream", "multi platform", "多平台同步直播", "多路推流"], {
      o: [P.circle(5, 12, 2.5), ...screens],
      l: [P.line(7.5, 12, 15, 12), P.poly([[7, 10.5], [10, 6.75], [15, 5.25]]), P.poly([[7, 13.5], [10, 17.25], [15, 18.75]])],
    });
  }
  live(setDef("./60-org-permission.cjs", "key"), "stream-key", ["stream key", "rtmp key", "push key", "推流密钥", "串流密钥"]);
  live(base("link"), "stream-url", ["stream url", "push url", "stream address", "推流地址", "直播链接"]);
  {
    const server = [P.rect(11, 3.5, 10.5, 7.25, 2), P.rect(11, 13.25, 10.5, 7.25, 2)];
    const leds = [P.dot(14.25, 7.125, 0.4), P.dot(14.25, 16.875, 0.4)];
    const push = [P.line(2.5, 12, 7.75, 12), P.poly([[5.5, 9.5], [8, 12], [5.5, 14.5]])];
    const rtmp = mk("rtmp", ["rtmp", "real time messaging protocol", "push stream", "RTMP推流", "推流协议"], { o: server, i: leds, l: push });
    badge(rtmp, "lock", { name: "rtmps", tags: ["rtmps", "secure rtmp", "encrypted push", "RTMPS", "加密推流"] });
  }
  badge(setDef("./60-org-permission.cjs", "shield"), "arrow-right", { name: "srt", tags: ["srt", "secure reliable transport", "SRT协议", "安全传输"] });
  {
    const segs = [2.5, 9.25, 16].map((x) => P.rect(x, 5, 5.5, 8.5, 1.5));
    mk("hls", ["hls", "http live streaming", "segments", "HLS", "分片流"], {
      o: segs,
      l: [P.line(3, 19, 20.5, 19), P.poly([[18, 16.5], [20.5, 19], [18, 21.5]])],
    });
    const steps = [[2.5, 10, 5.5, 3.5], [9.25, 7.5, 5.5, 6], [16, 4, 5.5, 9.5]].map(([x, y, w, hh]) => P.rect(x, y, w, hh, 1.5));
    mk("dash", ["dash", "mpeg dash", "adaptive bitrate", "DASH", "自适应码率"], {
      o: steps,
      l: [P.line(3, 19, 20.5, 19), P.poly([[18, 16.5], [20.5, 19], [18, 21.5]])],
    });
  }
  mk("webrtc", ["webrtc", "peer to peer", "real time communication", "WebRTC", "点对点"], {
    o: [P.rect(2.5, 3, 8.5, 6.5, 1.5), P.rect(13, 14.5, 8.5, 6.5, 1.5)],
    l: [P.d("M6.75 12.5v3.25a2 2 0 0 0 2 2H10"), P.poly([[8.25, 15.5], [10.5, 17.75], [8.25, 20]]), P.d("M17.25 11.5V8.25a2 2 0 0 0-2-2H14"), P.poly([[15.75, 4], [13.5, 6.25], [15.75, 8.5]])],
  });
  {
    const pins = [9, 15].flatMap((v) => [P.line(v, 2.5, v, 5), P.line(v, 19, v, 21.5), P.line(2.5, v, 5, v), P.line(19, v, 21.5, v)]);
    mk("encoder", ["encoder", "video encoder", "codec", "transcoder", "编码器", "编码"], {
      o: [P.rect(5, 5, 14, 14, 2.5)],
      i: [P.d("M8 12c1-2.5 2-2.5 2.67 0s1.66 2.5 2.66 0 1.67-2.5 2.67 0")],
      l: pins,
    });
  }
  mk("ingest", ["ingest", "stream ingest", "media intake", "接入", "收流"], {
    o: [P.rect(3, 13.5, 18, 7.5, 2)],
    i: [P.dot(6.5, 17.25, 0.4), P.line(10.5, 17.25, 17.5, 17.25)],
    l: [P.line(12, 2.5, 12, 10), P.poly([[9, 7], [12, 10], [15, 7]])],
  });
  mk("broadcast-tower", ["broadcast tower", "transmitter", "antenna tower", "radio mast", "广播塔", "发射塔", "信号塔"], {
    o: [P.circle(12, 7, 1.5)],
    l: [
      P.poly([[7.5, 21], [12, 9.5], [16.5, 21]]), P.line(9.75, 15.25, 14.25, 15.25), P.line(8.6, 18.25, 15.4, 18.25),
      P.d("M8.31 4.42a4.5 4.5 0 0 0 0 5.16"), P.d("M15.69 4.42a4.5 4.5 0 0 1 0 5.16"),
      P.d("M5.45 2.41a8 8 0 0 0 0 9.18"), P.d("M18.55 2.41a8 8 0 0 1 0 9.18"),
    ],
    sec: (h) => h.areaD("M7.5 21L12 9.5L16.5 21Z"),
  });
  live(setDef("./82-cloud-network.cjs", "signal"), "signal-live", ["live signal", "signal strength", "on air signal", "直播信号", "信号"]);
  mk("live-control-room", ["control room", "live control room", "production gallery", "导播间", "直播控制室"], {
    o: [P.rect(2.5, 3, 8.5, 6, 1.5), P.rect(13, 3, 8.5, 6, 1.5), P.rect(2.5, 11, 8.5, 6, 1.5), P.rect(13, 11, 8.5, 6, 1.5)],
    l: [P.line(2.5, 20.5, 21.5, 20.5)],
  });
  live(setDef("./60-org-permission.cjs", "shield"), "live-moderation", ["live moderation", "stream moderation", "live safety", "直播审核", "直播管理"]);
  live(base("user"), "live-guest", ["live guest", "invite guest", "guest speaker", "直播嘉宾", "连麦嘉宾"]);
  mk("live-cohost", ["co-host", "cohost", "dual host", "联合主持", "双主播", "连麦"], {
    o: [P.circle(7, 8, 3), P.circle(17, 8, 3)],
    l: [P.d("M2 20a5 5 0 0 1 10 0"), P.d("M12 20a5 5 0 0 1 10 0")],
    sec: (h) => h.union(h.disc(7, 8, 3), h.disc(17, 8, 3)),
  });
  {
    const poll = mk("live-poll-base", [], { l: [P.line(4, 5.5, 18, 5.5), P.line(4, 11.5, 13.5, 11.5), P.line(4, 17.5, 9.5, 17.5)], sec: (h) => h.rrect(3, 4, 16, 3, 1.5) });
    defs.pop();
    live(poll, "live-poll", ["live poll", "live vote", "audience poll", "直播投票", "互动投票"]);
  }
}

// =====================================================================
// Podcast & Voice 播客与语音
// =====================================================================
{
  const f2 = (n) => Math.round(n * 100) / 100;
  /** Arc of radius r around (cx, cy), open at the bottom by `gap` degrees. */
  const openArc = (cx, cy, r, gap) => {
    const a = ((90 - gap / 2) * Math.PI) / 180;
    const b = ((90 + gap / 2) * Math.PI) / 180;
    return P.d(`M${f2(cx + r * Math.cos(b))} ${f2(cy + r * Math.sin(b))}A${r} ${r} 0 1 1 ${f2(cx + r * Math.cos(a))} ${f2(cy + r * Math.sin(a))}`);
  };
  /** Pair of side arcs (left and right) of radius r around (cx, cy), spanning ±deg. */
  const sideArcs = (cx, cy, r, deg = 45) => {
    const dx = f2(r * Math.cos((deg * Math.PI) / 180));
    const dy = f2(r * Math.sin((deg * Math.PI) / 180));
    return [P.d(`M${f2(cx - dx)} ${f2(cy - dy)}a${r} ${r} 0 0 0 0 ${f2(2 * dy)}`), P.d(`M${f2(cx + dx)} ${f2(cy - dy)}a${r} ${r} 0 0 1 0 ${f2(2 * dy)}`)];
  };
  const moveD = (d, dx, dy) => {
    const item = paper.PathItem.create(d);
    item.translate(new paper.Point(dx, dy));
    const out = item.getPathData(null, 2);
    item.remove();
    return out;
  };

  const podcast = mk("podcast", ["podcast", "audio show", "episode", "播客", "电台节目"], {
    o: [P.circle(12, 9.5, 2.25)],
    l: [openArc(12, 9.5, 5.25, 90), openArc(12, 9.5, 8.25, 110), P.line(12, 14.5, 12, 21)],
    sec: (h) => h.disc(12, 9.5, 5.25),
  });
  const mini = (cx, cy) => [P.circle(cx, cy, 1.5), openArc(cx, cy, 4.25, 100), P.line(cx, cy + 3.5, cx, cy + 7)];
  mk("podcast-show", ["podcast show", "podcast cover", "channel", "播客节目", "播客封面"], {
    o: [P.rect(3, 3, 18, 18, 3.5)],
    i: mini(12, 10),
  });
  mk("podcast-episode", ["podcast episode", "episode", "single episode", "播客单集", "剧集"], {
    l: [P.circle(12, 7.5, 1.75), openArc(12, 7.5, 4.75, 100), P.line(12, 11.5, 12, 14.5), P.line(3, 19.5, 6.75, 19.5), P.line(11.25, 19.5, 21, 19.5), P.circle(9, 19.5, 2)],
    sec: (h) => h.disc(12, 7.5, 4.75),
  });
  mk("podcast-series", ["podcast series", "season", "series", "播客系列", "合集"], {
    o: [P.rect(2.5, 6.5, 15, 15, 3)],
    i: mini(10, 12.5).map((p) => p),
    l: [P.d("M6.5 4.75V4.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-.25")],
  });
  {
    const lean = rrD(15.5, 3.5, 4, 17.5, 1.25, -18, 17.5, 21);
    mk("podcast-library", ["podcast library", "subscriptions", "my podcasts", "播客库", "收听库"], {
      o: [P.rect(3, 3, 4, 18, 1.25), P.rect(9, 3, 4, 18, 1.25), P.d(lean)],
      i: [P.dot(5, 7, 0.4), P.dot(11, 7, 0.4)],
    });
  }
  badge(podcast, "plus", { name: "podcast-subscribe", tags: ["subscribe podcast", "follow show", "订阅播客", "关注节目"] });
  badge(podcast, "arrow-down", { name: "podcast-download", tags: ["download episode", "offline podcast", "下载播客", "离线收听"] });
  const playGlyph = P.d(rpolyD([[15.5, 14.5], [21.5, 18], [15.5, 21.5]], 1));
  withGlyph(podcast, [playGlyph], { name: "podcast-play", tags: ["play podcast", "listen", "播放播客", "收听"] }, [playGlyph]);
  withGlyph(podcast, [P.line(14.5, 14.75, 21.5, 14.75), P.line(14.5, 18, 21.5, 18), P.line(14.5, 21.25, 18.5, 21.25)], { name: "podcast-queue", tags: ["podcast queue", "up next", "listen later", "播客队列", "待播"] });

  mk("mic-studio", ["studio mic", "condenser microphone", "recording mic", "录音棚话筒", "电容麦"], {
    o: [P.rect(8.75, 2.5, 6.5, 11, 3.25)],
    i: [P.line(10.75, 6.25, 13.25, 6.25), P.line(10.75, 9.25, 13.25, 9.25)],
    l: [P.d("M5.75 9.5v.5a6.25 6.25 0 0 0 12.5 0v-.5"), P.line(12, 16.25, 12, 21), P.line(8, 21, 16, 21)],
  });
  const microphone = setDef("./61-comm-content.cjs", "microphone");
  withGlyph(microphone, [P.circle(18, 18, 3.25), P.dot(18, 18, 0.6)], { name: "voice-record", tags: ["voice record", "record audio", "voice memo", "录音", "语音录制"] });
  {
    const page = [[4, 2.5], [20, 2.5], [20, 15], [13.5, 21.5], [4, 21.5]];
    mk("voice-note", ["voice note", "audio memo", "voice message", "语音笔记", "语音备忘"], {
      o: [P.d(rpolyD(page, 2))],
      i: [P.d("M20 15h-4.5a2 2 0 0 0-2 2v4.5"), P.line(7.5, 9.5, 7.5, 11.5), P.line(10.25, 7, 10.25, 14), P.line(13, 8.5, 13, 12.5), P.line(15.75, 9.75, 15.75, 11.25)],
    });
  }
  const micGlyph = [P.rect(16.5, 13.25, 3, 5, 1.5), P.d("M15 16.75a3 3 0 0 0 6 0"), P.line(18, 19.75, 18, 21.75)];
  withGlyph(setDef("./90-media-device.cjs", "video"), micGlyph, { name: "voice-over", tags: ["voice over", "narrate video", "dub", "配音", "旁白配音"] });
  mk("voiceover-track", ["voiceover track", "narration track", "audio lane", "配音轨", "旁白音轨"], {
    o: [P.rect(2.5, 6.5, 19, 11, 2)],
    i: [P.line(7.5, 6.5, 7.5, 17.5), P.dot(5, 12, 0.5), P.line(10.5, 10.5, 10.5, 13.5), P.line(13, 9, 13, 15), P.line(15.5, 10, 15.5, 14), P.line(18, 11, 18, 13)],
  });
  {
    const bookD = "M12 11c-2-1.25-5-1.75-8.5-1.25v10.5c3.5-.5 6.5 0 8.5 1.25 2-1.25 5-1.75 8.5-1.25V9.75C17 9.25 14 9.75 12 11Z";
    mk("narration", ["narration", "read aloud", "storytelling", "旁白", "朗读", "讲述"], {
      o: [P.d(bookD)],
      i: [P.line(12, 11, 12, 21)],
      l: [P.d("M9.5 5.5a3.5 3.5 0 0 1 5 0"), P.d("M7.25 3.25a6.75 6.75 0 0 1 9.5 0")],
    });
  }
  const profileD = "M10.5 21v-2.5h2a1.75 1.75 0 0 0 1.75-1.75V14.5l1.5-.6-1.5-3.15A6.5 6.5 0 0 0 2.5 10.75c0 2.1.9 3.8 2.5 5V21";
  mk("speech", ["speech", "speaking", "talk", "say", "说话", "语音", "演讲"], {
    l: [P.d(profileD), P.d("M18 9.5a3.5 3.5 0 0 1 0 4.5"), P.d("M20.25 7.25a6.5 6.5 0 0 1 0 9")],
    sec: (h) => h.areaD(profileD + "Z"),
  });
  mk("speech-bubble-audio", ["audio message", "voice bubble", "speech bubble", "语音消息", "语音气泡"], {
    o: [P.d("M4.5 3.5h15a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-4.5 3.5V17.5a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z")],
    i: [P.line(8, 9.5, 8, 11.5), P.line(10.5, 7.5, 10.5, 13.5), P.line(13, 8.75, 13, 12.25), P.line(15.5, 9.75, 15.5, 11.25)],
  });
  const headphoneGlyph = [P.d("M14.75 19.75v-1.5a3.25 3.25 0 0 1 6.5 0v1.5"), P.rect(14, 19, 2, 3, 0.75), P.rect(20, 19, 2, 3, 0.75)];
  withGlyph(setDef("./92-geo-calendar-objects.cjs", "book"), headphoneGlyph, { name: "audiobook", tags: ["audiobook", "listen book", "spoken book", "有声书", "听书"] });
  {
    const mic = [P.rect(9.75, 3, 4.5, 8.5, 2.25), P.d("M7.25 9.5a4.75 4.75 0 0 0 9.5 0"), P.line(12, 14.25, 12, 20.5), P.line(9, 20.5, 15, 20.5)];
    mk("radio-show", ["radio show", "on air", "radio program", "广播节目", "电台节目"], {
      l: [...mic, ...sideArcs(12, 7.25, 8, 40)],
      sec: (h) => h.rrect(9.75, 3, 4.5, 8.5, 2.25),
    });
  }
  mk("radio-station", ["radio station", "fm radio", "radio set", "广播电台", "收音机"], {
    o: [P.rect(2.5, 8, 19, 13, 2.5)],
    i: [P.circle(8, 14.5, 3), P.line(14, 12.5, 18.5, 12.5), P.line(14, 16.5, 18.5, 16.5)],
    l: [P.line(6, 8, 16.5, 3)],
  });
  mk("headphones", ["headphones", "listen", "audio", "耳机", "头戴式耳机"], {
    o: [P.rect(3, 13, 4.5, 7.5, 2), P.rect(16.5, 13, 4.5, 7.5, 2)],
    l: [P.d("M3.5 15v-3a8.5 8.5 0 0 1 17 0v3")],
  });
  {
    const bud = (cx, stemX) => {
      const ball = P.circle(cx, 7.5, 3.75);
      const stemD = rrD(stemX, 9.5, 3, 11, 1.5);
      const cut = H.disc(cx, 7.5, 4.75);
      const stem = clipPrims([P.d(stemD)], cut);
      cut.remove();
      return { ball, stem, stemD, cx };
    };
    const L = bud(7, 7.75);
    const R = bud(17, 13.25);
    mk("earbuds", ["earbuds", "wireless earphones", "airpods", "耳塞", "无线耳机"], {
      l: [L.ball, ...L.stem, R.ball, ...R.stem],
      fill: (h) => h.union([L, R].map((b) => h.union(h.disc(b.cx, 7.5, 4.75), h.sub(h.union(h.areaD(b.stemD), h.band(P.d(b.stemD), 1.5)), h.disc(b.cx, 7.5, 5.75))))),
      sec: (h) => h.union(h.disc(7, 7.5, 3.75), h.disc(17, 7.5, 3.75)),
    });
  }
  withGlyph(setDef("./83-integration-ai.cjs", "voice"), [P.d(sparkleD(18, 18, 3.75))], { name: "voice-enhance", tags: ["voice enhance", "enhance speech", "clean audio", "人声增强", "语音增强"] });
  mk("de-esser", ["de-esser", "sibilance", "reduce s", "齿音消除", "去齿音"], {
    l: [
      P.d("M13 6.5c-.7-1.9-2.4-3-4.5-3-2.5 0-4 1.5-4 3.6 0 2.5 2.3 3.4 4.3 3.9 2.4.6 4.45 1.5 4.45 4.3 0 2.6-2 4.7-4.75 4.7-2.3 0-3.9-1.2-4.5-3"),
      P.line(18.5, 5, 18.5, 18), P.poly([[15.75, 15.25], [18.5, 18], [21.25, 15.25]]),
    ],
  });
  {
    const bars = [[4, 1.25], [8, 2.25], [12, 3], [16, 2.25], [20, 1.25]].map(([x, d]) => P.line(x, 12 - d, x, 12 + d));
    mk("compressor", ["compressor", "dynamics", "compression", "压缩器", "动态压缩"], {
      l: [...bars, P.poly([[8.5, 3.5], [12, 6.5], [15.5, 3.5]]), P.poly([[8.5, 20.5], [12, 17.5], [15.5, 20.5]])],
    });
  }
  mk("limiter", ["limiter", "peak limit", "ceiling", "限幅器", "峰值限制"], {
    l: [P.line(3, 5.5, 21, 5.5), ...[[5, 14], [9, 9], [13, 9], [17, 11.5]].map(([x, y]) => P.line(x, 19.5, x, y)), P.line(20.5, 19.5, 20.5, 16)],
  });
  mk("noise-gate", ["noise gate", "gate", "expander", "噪声门", "门限"], {
    l: [P.line(4, 3.5, 4, 20.5), P.line(20, 3.5, 20, 20.5), P.d("M4 12c1.6-3.5 3.2-3.5 4.25 0s2.75 3.5 3.75 0 2.65-3.5 3.75 0 2.65 3.5 4.25 0"), P.line(4, 20.5, 20, 20.5)],
  });
  mk("pop-filter", ["pop filter", "windscreen", "mic screen", "防喷罩", "防喷网"], {
    o: [P.circle(8, 9.5, 5.5), P.rect(16, 4.5, 5, 9.5, 2.5)],
    i: [P.line(6, 4.5, 6, 14.5), P.line(10, 4.5, 10, 14.5), P.line(3, 9.5, 13, 9.5)],
    l: [P.line(18.5, 14, 18.5, 21), P.d("M8 15v1.5c0 2 1.5 2.5 1.5 4.5")],
  });
  mk("room-tone", ["room tone", "ambience", "ambient sound", "环境音", "房间底噪"], {
    o: [P.d(rpolyD([[3, 10], [12, 3], [21, 10], [21, 21], [3, 21]], 1.5))],
    i: [P.d("M7 15c1.25-2.5 2.5-2.5 3.33 0s2.08 2.5 3.34 0 2.08-2.5 3.33 0")],
  });
  const silence = mk("silence", ["silence", "quiet", "no audio", "静音段", "无声"], {
    l: [P.line(4, 7, 4, 17), P.line(8, 9.5, 8, 14.5), P.line(12, 12, 21, 12)],
  });
  badge(silence, "x", { name: "silence-remove", tags: ["remove silence", "trim silence", "cut gaps", "去除静音", "删除空白"] });
  {
    const back = moveD(profileD, 4.5, -2);
    const frontArea = H.union(H.areaD(profileD + "Z"), H.band(P.d(profileD), 4));
    const backPart = clipPrims([P.d(back)], frontArea);
    frontArea.remove();
    mk("voice-clone", ["voice clone", "voice cloning", "synthetic voice", "声音克隆", "语音克隆"], {
      l: [P.d(profileD), ...backPart],
      fill: (h) => h.union(h.union(h.areaD(profileD + "Z"), h.band(P.d(profileD), 2.75)), h.sub(h.union(h.areaD(back + "Z"), h.band(P.d(back), 2.75)), h.band(P.d(profileD), 4.5), h.areaD(profileD + "Z"))),
      sec: (h) => h.areaD(back + "Z"),
    });
  }
  mk("voice-model", ["voice model", "speech model", "tts model", "语音模型", "声音模型"], {
    o: [P.d(rpolyD([[12, 2.5], [20.25, 7.25], [20.25, 16.75], [12, 21.5], [3.75, 16.75], [3.75, 7.25]], 1.5))],
    i: [P.line(8, 10.5, 8, 13.5), P.line(10.67, 8.5, 10.67, 15.5), P.line(13.33, 9.5, 13.33, 14.5), P.line(16, 11, 16, 13)],
  });
}

module.exports = {
  defs,
  aliases: {
    palette: ["color"],
    eyedropper: ["color-picker"],
    subtitle: ["subtitles"],
    "closed-caption": ["captions", "cc-on"],
    font: ["text"],
    "text-color": ["font-color"],
    "align-left": ["align-text-left"],
    "align-center": ["align-text-center"],
    "align-right": ["align-text-right"],
    "live-badge": ["live-status"],
    simulcast: ["multistream"],
    voice: ["voice-wave"],
    transcription: ["transcribe-audio"],
  },
};
