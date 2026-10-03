// Set 92: Geography (地理) + Calendar & Scheduling (排期) + Common Objects (通用物体).
// Synonyms of existing pictures are aliases (location -> map-pin, world -> domain, day-view ->
// calendar-day, rocket -> deploy, wrench -> maintenance, gear -> settings ...).
const { P, h: H, rpolyD, clipPrims, withBadge, rotateDef } = require("../lib.cjs");
const core = require("../icons.cjs");
const commerce = require("./70-commerce.cjs");

const SYS = ["system"];
const base = (name) => core.find((d) => d.name === name) || commerce.defs.find((d) => d.name === name);
const bands = (h, prims, w) => h.union(prims.map((p) => h.band(p, w)));
/** Rounded polygon grown by `g` for fill silhouettes. */
const grown = (h, d, prim, g = 0.75) => h.union(h.areaD(d), h.band(prim, g * 2));

const defs = [];
const add = (def) => {
  defs.push({ categories: SYS, ...def });
  return defs[defs.length - 1];
};

/** Bottom-right badge with a custom glyph (same zone as lib's withBadge). */
function customBadge(baseDef, glyphStroke, glyphFill, overrides) {
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(baseDef.stroke, knock), ...glyphStroke];
  knock.remove();
  return {
    ...baseDef,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(baseDef.fill(h), h.disc(18, 18, 6)), glyphFill(h)),
    secondary: (h) => h.sub(baseDef.secondary(h), h.disc(18, 18, 5.5)),
  };
}
const pinGlyphD = "M18 21.75s-3.5-3-3.5-5.75a3.5 3.5 0 0 1 7 0c0 2.75-3.5 5.75-3.5 5.75Z";
const pinGlyph = [P.d(pinGlyphD), P.dot(18, 16)];
const pinGlyphFill = (h) => h.sub(h.union(h.areaD(pinGlyphD), h.band(P.d(pinGlyphD), 2.5)), h.disc(18, 16, 1));
const personGlyph = [P.circle(18, 14.75, 1.75), P.d("M14.5 22a3.5 3 0 0 1 7 0")];
const personGlyphFill = (h) => h.union(h.disc(18, 14.75, 2.9), h.bandD("M14.5 22a3.5 3 0 0 1 7 0", 2.75));

// ======================================================================
// Geography
// ======================================================================

// map: three-panel folded map
{
  const pts = [[3.5, 6], [9, 3.75], [15, 6], [20.5, 3.75], [20.5, 18], [15, 20.25], [9, 18], [3.5, 20.25]];
  const d = rpolyD(pts, 1);
  const folds = [P.line(9, 3.75, 9, 18), P.line(15, 6, 15, 20.25)];
  add({
    name: "map",
    tags: ["map", "atlas", "folded map", "地图", "地图视图", "版图"],
    stroke: [P.d(d), ...folds],
    fill: (h) => h.sub(grown(h, d, P.d(d)), h.band(P.line(9, 5.5, 9, 16.5), 1.5), h.band(P.line(15, 7.5, 15, 18.5), 1.5)),
    secondary: (h) => h.areaD(d),
  });
}

// navigation: tilted pointer arrow
{
  const d = rpolyD([[12, 3], [18.75, 20], [12, 16.25], [5.25, 20]], 1.25);
  add(
    rotateDef(
      {
        name: "navigation",
        tags: ["navigate", "direction", "my location", "导航", "方向", "定位导航"],
        stroke: [P.d(d)],
        fill: (h) => grown(h, d, P.d(d)),
        secondary: (h) => h.areaD(d),
      },
      45,
    ),
  );
}

// compass: ring + diamond needle
{
  const needle = rpolyD([[15.75, 8.25], [13.6, 13.6], [8.25, 15.75], [10.4, 10.4]], 0.6);
  add({
    name: "compass",
    tags: ["compass", "explore", "direction", "discover", "指南针", "罗盘", "探索"],
    stroke: [P.circle(12, 12, 9), P.d(needle)],
    fill: (h) => h.sub(h.disc(12, 12, 10), h.band(P.d(needle), 1.5)),
    secondary: (h) => h.disc(12, 12, 9),
  });
}

// gps: crosshair locator
{
  const ticks = [P.line(12, 2.5, 12, 5), P.line(12, 19, 12, 21.5), P.line(2.5, 12, 5, 12), P.line(19, 12, 21.5, 12)];
  add({
    name: "gps",
    tags: ["gps", "locate", "current location", "crosshair", "定位", "卫星定位", "当前位置"],
    stroke: [P.circle(12, 12, 7), P.circle(12, 12, 2.5), ...ticks],
    fill: (h) => h.union(h.sub(h.disc(12, 12, 7.75), h.band(P.circle(12, 12, 4.25), 1.5)), bands(h, ticks, 2.75)),
    secondary: (h) => h.disc(12, 12, 7),
  });
}

// coordinates: axes with a plotted point and dotted guides
{
  const axes = P.poly([[4, 3.5], [4, 20], [20.5, 20]]);
  const guides = [P.line(8, 8, 11.5, 8), P.line(16, 12, 16, 15.75)];
  add({
    name: "coordinates",
    tags: ["coordinates", "latitude", "longitude", "position", "坐标", "经纬度", "坐标点"],
    stroke: [axes, P.circle(16, 8, 2), ...guides],
    fill: (h) => h.union(h.band(axes, 2.75), h.disc(16, 8, 3.1), bands(h, guides, 2.5)),
    secondary: (h) => h.disc(16, 8, 2),
  });
}

// geofence: pin inside a dashed boundary ring
{
  const pin = "M12 17.25s-4-3.6-4-6.75a4 4 0 0 1 8 0c0 3.15-4 6.75-4 6.75Z";
  const arcs = [];
  const R = 9;
  for (let i = 0; i < 8; i++) {
    const a0 = ((i * 45 - 90 + 9) * Math.PI) / 180;
    const a1 = ((i * 45 - 90 + 36) * Math.PI) / 180;
    const p = (a) => `${(12 + R * Math.cos(a)).toFixed(2)} ${(12 + R * Math.sin(a)).toFixed(2)}`;
    arcs.push(`M${p(a0)}A${R} ${R} 0 0 1 ${p(a1)}`);
  }
  add({
    name: "geofence",
    tags: ["geofence", "boundary", "service area", "fence", "地理围栏", "电子围栏", "服务范围"],
    stroke: [...arcs.map(P.d), P.d(pin), P.dot(12, 10.5)],
    fill: (h) =>
      h.union(
        arcs.map((d) => h.bandD(d, 2.75)),
        h.sub(h.union(h.areaD(pin), h.band(P.d(pin), 1.5)), h.disc(12, 10.5, 1.25)),
      ),
    secondary: (h) => h.disc(12, 12, 9),
  });
}

// nearby: pin standing on a ground ripple
{
  const pin = "M12 15s-4.5-4-4.5-7.5a4.5 4.5 0 0 1 9 0C16.5 11 12 15 12 15Z";
  const ripple = "M7.25 14.75A8.5 3.75 0 1 0 16.75 14.75";
  add({
    name: "nearby",
    tags: ["nearby", "around me", "near", "proximity", "附近", "周边", "就近"],
    stroke: [P.d(pin), P.circle(12, 7.5, 1.5), P.d(ripple)],
    fill: (h) => h.union(h.sub(h.union(h.areaD(pin), h.band(P.d(pin), 1.5)), h.disc(12, 7.5, 2)), h.bandD(ripple, 2.75)),
    secondary: (h) => h.areaD(pin),
  });
}

// region / country: an irregular territory outline
const territoryPts = [[4, 7], [10, 3.75], [14.5, 6], [20, 4.5], [20.5, 13.5], [17, 20], [10.5, 19], [6.5, 20.5], [3.5, 13]];
const territory = rpolyD(territoryPts, 2);
const territoryFill = (h) => grown(h, territory, P.d(territory));
add({
  name: "region",
  tags: ["region", "area", "territory", "zone", "区域", "地区", "片区"],
  stroke: [P.d(territory), P.circle(12, 12.25, 2)],
  fill: (h) => h.sub(territoryFill(h), h.band(P.circle(12, 12.25, 2), 1.5)),
  secondary: (h) => h.areaD(territory),
});
{
  // capital star inside the territory
  const star = rpolyD(
    Array.from({ length: 10 }, (_, i) => {
      const r = i % 2 === 0 ? 4.25 : 1.9;
      const a = ((-90 + i * 36) * Math.PI) / 180;
      return [12 + r * Math.cos(a), 12.75 + r * Math.sin(a)];
    }),
    0.5,
  );
  add({
    name: "country",
    tags: ["country", "nation", "national", "capital", "国家", "国别", "首都"],
    stroke: [P.d(territory), P.d(star)],
    fill: (h) => h.union(h.sub(territoryFill(h), h.scaled(h.areaD(star), 1.5, h.pt(12, 12.75))), h.areaD(star)),
    secondary: (h) => h.areaD(territory),
  });
}

// city: skyline of two buildings
{
  const tall = P.d("M5 20.5V5.5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v15");
  const low = P.d("M13 9.5h4a2 2 0 0 1 2 2v9");
  const ground = P.line(3, 20.5, 21, 20.5);
  const windows = [P.dot(9, 7.5), P.dot(9, 11), P.dot(9, 14.5), P.dot(16, 13), P.dot(16, 16.5)];
  add({
    name: "city",
    tags: ["city", "urban", "skyline", "town", "城市", "市", "都市"],
    stroke: [tall, low, ground, ...windows],
    fill: (h) =>
      h.sub(
        h.union(h.rrect(4.25, 2.75, 9.5, 18.5, 2.75), h.rrect(12, 8.75, 7.75, 12.5, 2.75), h.band(ground, 2.75)),
        windows.map((w) => h.disc(w.x, w.y, 1.1)),
        h.band(P.line(13, 10.25, 13, 19.25), 1.25),
      ),
    secondary: (h) => h.union(h.rrect(5, 3.5, 8, 17, 2), h.rrect(13, 9.5, 6, 11, 2)),
  });
}

// distance: diagonal ruler
{
  const body = rpolyD([[3, 8.25], [21, 8.25], [21, 15.75], [3, 15.75]], 2);
  const ticks = [P.line(7, 8.25, 7, 11.25), P.line(10.5, 8.25, 10.5, 12.25), P.line(14, 8.25, 14, 11.25), P.line(17.5, 8.25, 17.5, 12.25)];
  add(
    rotateDef(
      {
        name: "distance",
        tags: ["distance", "measure", "ruler", "length", "距离", "测距", "测量"],
        stroke: [P.d(body), ...ticks],
        fill: (h) =>
          h.sub(
            grown(h, body, P.d(body)),
            bands(h, [P.line(7, 9.75, 7, 11.25), P.line(10.5, 9.75, 10.5, 12.25), P.line(14, 9.75, 14, 11.25), P.line(17.5, 9.75, 17.5, 12.25)], 1.5),
          ),
        secondary: (h) => h.areaD(body),
      },
      -45,
    ),
  );
}

// route-start / route-end: the winding route with an origin + arrow, or ending at a pin
{
  const startPath = "M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h9.5";
  const arrow = P.poly([[16.25, 3.5], [18.75, 6], [16.25, 8.5]]);
  add({
    name: "route-start",
    tags: ["start point", "origin", "departure", "起点", "出发地", "路线起点"],
    stroke: [P.circle(6, 18, 2.5), P.d(startPath), arrow],
    fill: (h) => h.union(h.disc(6, 18, 3.75), h.bandD(startPath, 2.75), h.band(arrow, 2.75)),
    secondary: (h) => h.disc(6, 18, 2.5),
  });
  const endPath = "M8.75 19.5h7.5a2.75 2.75 0 0 0 0-5.5H12";
  const pin = "M8 12s-3.75-3.1-3.75-6.25a3.75 3.75 0 0 1 7.5 0C11.75 8.9 8 12 8 12Z";
  add({
    name: "route-end",
    tags: ["destination", "end point", "arrival", "终点", "目的地", "路线终点"],
    stroke: [P.circle(5.25, 19.5, 1.5), P.d(endPath), P.d(pin), P.dot(8, 5.75)],
    fill: (h) =>
      h.union(
        h.disc(5.25, 19.5, 2.75),
        h.bandD(endPath, 2.75),
        h.sub(h.union(h.areaD(pin), h.band(P.d(pin), 1.75)), h.disc(8, 5.75, 1.25)),
      ),
    secondary: (h) => h.areaD(pin),
  });
}

// store-location / warehouse-location: the building with a pin badge
add(
  customBadge(base("store"), pinGlyph, pinGlyphFill, {
    name: "store-location",
    tags: ["store location", "shop address", "branch", "门店位置", "店铺地址", "网点"],
  }),
);
add(
  customBadge(base("warehouse"), pinGlyph, pinGlyphFill, {
    name: "warehouse-location",
    tags: ["warehouse location", "depot address", "storage site", "仓库位置", "仓库地址", "库位"],
  }),
);

// ======================================================================
// Calendar & Scheduling
// ======================================================================
const calendar = base("calendar");
const clock = base("clock");

add(withBadge(calendar, "edit", { name: "event-edit", tags: ["edit event", "reschedule", "modify event", "编辑日程", "修改日程", "改期"] }));
add(withBadge(clock, "check", { name: "availability", tags: ["available time", "free slot", "open hours", "可用时间", "空闲", "可预约"] }));
add(
  customBadge(calendar, personGlyph, personGlyphFill, {
    name: "appointment",
    tags: ["appointment", "meeting slot", "visit booking", "预约", "约见", "预约时间"],
  }),
);

// agenda: calendar with a bulleted list
{
  const items = [P.dot(7.5, 13.75), P.line(10.75, 13.75, 16.5, 13.75), P.dot(7.5, 17.25), P.line(10.75, 17.25, 14.75, 17.25)];
  add({
    name: "agenda",
    tags: ["agenda", "itinerary", "schedule list", "议程", "日程列表", "行程"],
    stroke: [...calendar.stroke, ...items],
    fill: (h) =>
      h.sub(
        calendar.fill(h),
        h.disc(7.5, 13.75, 1),
        h.disc(7.5, 17.25, 1),
        h.band(P.line(10.75, 13.75, 16.5, 13.75), 1.5),
        h.band(P.line(10.75, 17.25, 14.75, 17.25), 1.5),
      ),
    secondary: calendar.secondary,
  });
}

// reservation: service / concierge bell
{
  const dome = "M4.5 17a7.5 7.5 0 0 1 15 0Z";
  const baseLine = P.line(3, 20.5, 21, 20.5);
  const knob = [P.line(10, 5.5, 14, 5.5), P.line(12, 5.5, 12, 9.5)];
  add({
    name: "reservation",
    tags: ["reservation", "booking", "reserve", "concierge", "预订", "订位", "预约服务"],
    stroke: [P.d(dome), baseLine, ...knob],
    fill: (h) => h.union(h.areaD(dome), h.band(P.d(dome), 1.5), h.band(baseLine, 2.75), bands(h, knob, 2.75)),
    secondary: (h) => h.areaD(dome),
  });
}

// ======================================================================
// Common Objects
// ======================================================================

// book: closed book with page block and title line
{
  const cover = "M5 18.5V6a2.5 2.5 0 0 1 2.5-2.5h12V21H7.5A2.5 2.5 0 0 1 5 18.5Z";
  const pages = "M5 18.5A2.5 2.5 0 0 1 7.5 16h12";
  const title = P.line(9.5, 7.75, 15, 7.75);
  add({
    name: "book",
    tags: ["book", "manual", "guide", "read", "书", "书籍", "手册"],
    stroke: [P.d(cover), P.d(pages), title],
    fill: (h) =>
      h.sub(
        h.union(h.areaD(cover), h.band(P.d(cover), 1.5)),
        h.bandD("M6.25 19.5A2.5 2.5 0 0 1 7.5 17.75h11", 1.5),
        h.band(title, 1.5),
      ),
    secondary: (h) => h.areaD(cover),
  });
}

// notebook: spiral-bound pad
{
  const rings = [P.line(4, 7.5, 8, 7.5), P.line(4, 12, 8, 12), P.line(4, 16.5, 8, 16.5)];
  const linesIn = [P.line(11.5, 8.5, 16, 8.5), P.line(11.5, 12, 16, 12)];
  add({
    name: "notebook",
    tags: ["notebook", "notepad", "journal", "memo", "笔记本", "记事本", "本子"],
    stroke: [P.rect(6, 3, 13.5, 18, 2.5), ...rings, ...linesIn],
    fill: (h) =>
      h.sub(
        h.union(h.rrect(5.25, 2.25, 15, 19.5, 3.25), bands(h, rings, 2.75)),
        bands(h, linesIn, 1.5),
        bands(h, [P.line(8.25, 7.5, 9, 7.5), P.line(8.25, 12, 9, 12), P.line(8.25, 16.5, 9, 16.5)], 1.25),
      ),
    secondary: (h) => h.rrect(6, 3, 13.5, 18, 2.5),
  });
}

// medal: disc with ribbon
{
  const ribbon = P.poly([[10, 10.75], [7.5, 3], [16.5, 3], [14, 10.75]]);
  add({
    name: "medal",
    tags: ["medal", "award", "honor", "achievement", "奖牌", "勋章", "荣誉"],
    stroke: [ribbon, P.circle(12, 15.5, 5), P.circle(12, 15.5, 1.75)],
    fill: (h) =>
      h.union(
        h.sub(h.disc(12, 15.5, 5.9), h.band(P.circle(12, 15.5, 1.75), 1.5)),
        h.areaD(rpolyD([[7.5, 3], [16.5, 3], [14, 10.75], [10, 10.75]], 0.5)),
        h.band(ribbon, 2.75),
      ),
    secondary: (h) => h.disc(12, 15.5, 5),
  });
}

// trophy: cup with handles on a stem
{
  const cup = "M7 3.5h10v6a5 5 0 0 1-10 0Z";
  const handles = ["M7 5.5H5.25a2.25 2.25 0 0 0 0 4.5H7.4", "M17 5.5h1.75a2.25 2.25 0 0 1 0 4.5H16.6"];
  const stem = P.line(12, 14.5, 12, 20.5);
  const foot = P.line(7.5, 20.5, 16.5, 20.5);
  add({
    name: "trophy",
    tags: ["trophy", "winner", "champion", "prize", "奖杯", "冠军", "获奖"],
    stroke: [P.d(cup), ...handles.map(P.d), stem, foot],
    fill: (h) =>
      h.union(h.areaD(cup), h.band(P.d(cup), 1.75), handles.map((d) => h.bandD(d, 2.75)), h.band(stem, 2.75), h.band(foot, 2.75)),
    secondary: (h) => h.areaD(cup),
  });
}

// crown
{
  const d = rpolyD([[3.5, 7.5], [8, 11.5], [12, 4.5], [16, 11.5], [20.5, 7.5], [18.5, 17.5], [5.5, 17.5]], 1);
  const bar = P.line(6, 20.75, 18, 20.75);
  add({
    name: "crown",
    tags: ["crown", "vip", "premium", "king", "皇冠", "会员", "尊享"],
    stroke: [P.d(d), bar],
    fill: (h) => h.union(grown(h, d, P.d(d)), h.band(bar, 2.75)),
    secondary: (h) => h.areaD(d),
  });
}

// hammer: head + handle, tilted
{
  const head = rpolyD([[6.5, 6.5], [17.5, 6.5], [17.5, 11.5], [6.5, 11.5]], 1.5);
  const handle = P.line(12, 11.5, 12, 22.25);
  add(
    rotateDef(
      {
        name: "hammer",
        tags: ["hammer", "build", "tool", "fix", "锤子", "工具", "构建"],
        stroke: [P.d(head), handle],
        fill: (h) => h.union(grown(h, head, P.d(head)), h.band(handle, 3)),
        secondary: (h) => h.areaD(head),
      },
      45,
    ),
  );
}

// bulb: light bulb
{
  const glass = "M9 16.5c0-1.5-.5-2.5-1.5-3.5a6 6 0 1 1 9 0c-1 1-1.5 2-1.5 3.5Z";
  const screw = P.line(9.5, 19.75, 14.5, 19.75);
  add({
    name: "bulb",
    tags: ["idea", "light bulb", "tip", "insight", "灯泡", "想法", "创意"],
    stroke: [P.d(glass), screw],
    fill: (h) => h.union(h.areaD(glass), h.band(P.d(glass), 1.75), h.band(screw, 2.75)),
    secondary: (h) => h.areaD(glass),
  });
}

// magnet: horseshoe
{
  const d = "M4.5 4.5h5v7.5a2.5 2.5 0 0 0 5 0V4.5h5V12a7.5 7.5 0 0 1-15 0Z";
  const caps = [P.line(4.5, 8, 9.5, 8), P.line(14.5, 8, 19.5, 8)];
  add({
    name: "magnet",
    tags: ["magnet", "attract", "lead magnet", "magnetic", "磁铁", "吸引", "引流"],
    stroke: [P.d(d), ...caps],
    fill: (h) => h.sub(h.union(h.areaD(d), h.band(P.d(d), 1.5)), bands(h, [P.line(3, 8, 11, 8), P.line(13, 8, 21, 8)], 1.5)),
    secondary: (h) => h.areaD(d),
  });
}

module.exports = {
  defs,
  aliases: {
    "map-pin": ["location", "location-pin", "address"],
    domain: ["world"],
    // Same cut gem as the commerce brand icon.
    brand: ["diamond"],
    region: ["province", "district"],
    calendar: ["event"],
    "calendar-add": ["event-add", "schedule-add"],
    "calendar-remove": ["event-remove"],
    reservation: ["booking"],
    "calendar-day": ["day-view"],
    "calendar-week": ["week-view"],
    "calendar-month": ["month-view"],
    "shopping-bag": ["bag"],
    library: ["books"],
    maintenance: ["wrench"],
    repair: ["tool"],
    settings: ["gear"],
    deploy: ["rocket"],
  },
};
