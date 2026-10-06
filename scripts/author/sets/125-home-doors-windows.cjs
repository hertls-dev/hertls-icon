// Set 125: Home — Doors & Windows, Home Appliances, Home Entertainment, Home Network, Family,
// Baby & Kids, Pets (home-icon-library §21–§27).
// People share the sports pictogram language (round heads + 2px limbs); synonyms are aliases.
const kit = require("../home-kit.cjs")();
const { P, mk, bands, rp, T, ell, primD, tfAll, head, look, badge, slash, alias, defs, aliases } = kit;

// ---------- badge-zone glyphs (drawn around 18,18) ----------
const G = {
  wifi: [P.d("M14.75 17.25a4.6 4.6 0 0 1 6.5 0"), P.d("M16.4 19.1a2.25 2.25 0 0 1 3.2 0"), P.dot(18, 21.25, 0.6)],
  power: [P.d("M16 15.9a3.25 3.25 0 1 0 4 0"), P.line(18, 14.5, 18, 17.75)],
  sparkle: [P.d("M18 14.5c.4 2.1 1.4 3.1 3.5 3.5-2.1.4-3.1 1.4-3.5 3.5-.4-2.1-1.4-3.1-3.5-3.5 2.1-.4 3.1-1.4 3.5-3.5Z")],
  wrench: [P.line(15.25, 20.75, 18.5, 17.5), P.d("M18.5 17.5a2.4 2.4 0 1 1 3-3l-1.6 1.6-.75-.75")],
  pin: [P.d("M18 21.5s3-2.5 3-5a3 3 0 0 0-6 0c0 2.5 3 5 3 5Z"), P.dot(18, 16.5, 0.5)],
  home: [P.poly([[14.75, 18], [18, 15], [21.25, 18]]), P.poly([[15.75, 17.25], [15.75, 21.25], [20.25, 21.25], [20.25, 17.25]])],
  key: [P.circle(16, 16.25, 1.75), P.poly([[17.25, 17.5], [21, 21.25]]), P.line(19.5, 19.75, 20.75, 18.5)],
  bars: [P.line(15, 21, 15, 19.5), P.line(18, 21, 18, 17.25), P.line(21, 21, 21, 15)],
  paw: [P.circle(18, 19.25, 1.75), P.dot(15.5, 16.25, 0.7), P.dot(18, 15, 0.7), P.dot(20.5, 16.25, 0.7)],
  bear: [P.circle(18, 18.5, 2.5), P.dot(15.9, 15.9, 0.8), P.dot(20.1, 15.9, 0.8)],
  people: [P.circle(16.5, 15.75, 1.25), P.circle(19.75, 16.5, 1), P.d("M14.25 21.25a2.25 2.25 0 0 1 4.5 0"), P.d("M18.25 21.25a1.75 1.75 0 0 1 3.5 0")],
};
const floor = (x0 = 2.5, x1 = 21.5, y = 21.5) => P.line(x0, y, x1, y);

// =====================================================================
// §21 Doors & Windows
// =====================================================================
const doorClosed = mk("door-closed", ["door closed", "closed door", "door", "关门", "门已关", "房门"], [P.rect(6, 2.5, 12, 19, 1.5), P.circle(15, 12.5, 0.9), floor(3, 21)], {
  fill: (h) => h.union(h.sub(h.rrect(5, 1.5, 14, 21, 2.5), h.disc(15, 12.5, 1.25)), h.band(floor(3, 21), 2.5)),
  sec: (h) => h.rrect(6, 2.5, 12, 19, 1.5),
});
{
  const frame = P.rect(2.5, 3, 19, 18.5, 1.5);
  const panes = [P.line(12, 3, 12, 21.5), P.rect(9.5, 5.5, 5, 13.5, 1)];
  const arrow = [P.line(15, 11.5, 19, 11.5), P.poly([[17.5, 10], [19, 11.5], [17.5, 13]])];
  mk("sliding-door", ["sliding door", "slide door", "patio door", "推拉门", "移门", "滑门"], [frame, P.line(12, 3, 12, 21.5), ...arrow], {
    sec: (h) => h.rrect(2.5, 3, 9.5, 18.5, 1.5),
  });
}
{
  const door = P.rect(4.5, 2.5, 15, 18, 1.5);
  const glass = P.rect(7, 5, 10, 13, 0.75);
  const glare = [P.line(9, 11, 12, 8), P.line(9, 14.5, 14, 9.5)];
  mk("glass-door", ["glass door", "glazed door", "door", "玻璃门", "落地玻璃门", "透明门"], [door, glass, ...glare, floor(2.5, 21.5)], {
    sec: (h) => h.rrect(7, 5, 10, 13, 0.75),
  });
}
{
  const leaves = [P.rect(3, 2.5, 9, 19, 1.25), P.rect(12, 2.5, 9, 19, 1.25)];
  const knobs = [P.circle(9.5, 12.5, 0.8), P.circle(14.5, 12.5, 0.8)];
  mk("double-door", ["double door", "french door", "two leaf door", "双开门", "对开门", "双扇门"], [...leaves, ...knobs], {
    fill: (h) => h.sub(h.rrect(2, 1.5, 20, 21, 2.25), h.band(P.line(12, 1.5, 12, 22.5), 1.5), h.disc(9.5, 12.5, 1.15), h.disc(14.5, 12.5, 1.15)),
    sec: (h) => h.rrect(3, 2.5, 18, 19, 1.25),
  });
}
{
  const canopy = P.poly([[3, 6.5], [12, 2.5], [21, 6.5]]);
  const door = P.rect(7.5, 8, 9, 12, 1);
  const step = floor(4, 20, 21.5);
  const knob = P.circle(14, 14.5, 0.75);
  const peep = P.circle(12, 10.75, 0.6);
  mk("front-door", ["front door", "entrance", "main door", "前门", "正门", "入户门"], [canopy, door, step, knob, peep], {
    fill: (h) => h.union(bands(h, [canopy, step]), h.sub(h.rrect(6.5, 7, 11, 14, 2), h.disc(14, 14.5, 1.1), h.disc(12, 10.75, 1))),
    sec: (h) => h.rrect(7.5, 8, 9, 12, 1),
  });
}
{
  const door = P.rect(5, 2.5, 11, 19, 1.25);
  const panes = [P.rect(7.25, 5, 6.5, 6, 0.5), P.line(10.5, 5, 10.5, 11), P.line(7.25, 8, 13.75, 8)];
  const arrow = [P.line(16, 15, 21.5, 15), P.poly([[19.5, 13], [21.5, 15], [19.5, 17]])];
  mk("back-door", ["back door", "rear door", "kitchen door", "后门", "后门出口", "侧门"], [door, ...panes, P.circle(13.5, 14, 0.75), ...arrow], {
    sec: (h) => h.rrect(5, 2.5, 11, 19, 1.25),
  });
}
const interiorDoor = mk(
  "interior-door",
  ["interior door", "room door", "panel door", "室内门", "房间门", "卧室门"],
  [P.rect(5.5, 2.5, 13, 18, 1.5), P.rect(8, 5, 6.5, 5, 0.5), P.rect(8, 12.5, 6.5, 5.5, 0.5), P.circle(16.25, 12, 0.75), floor(3, 21)],
  {
    fill: (h) =>
      h.union(
        h.sub(h.rrect(4.5, 1.5, 15, 20, 2.5), h.band(P.rect(8, 5, 6.5, 5, 0.5), 1.5), h.band(P.rect(8, 12.5, 6.5, 5.5, 0.5), 1.5), h.disc(16.25, 12, 1.1)),
        h.band(floor(3, 21), 2.5),
      ),
    sec: (h) => h.rrect(5.5, 2.5, 13, 18, 1.5),
  },
);
{
  const house = P.poly([[2.5, 21.5], [2.5, 9], [12, 3], [21.5, 9], [21.5, 21.5]]);
  const opening = P.poly([[6, 21.5], [6, 11.5], [18, 11.5], [18, 21.5]]);
  const slats = [P.line(6, 15, 18, 15), P.line(6, 18.25, 18, 18.25)];
  mk("garage-door", ["garage door", "roller door", "overhead door", "车库门", "卷帘门", "车库卷门"], [house, opening, ...slats], {
    sec: (h) => h.areaD("M6 21.5V11.5h12v10Z"),
  });
}
{
  const box = P.rect(3, 3, 18, 18, 2);
  const mid = P.line(12, 3, 12, 21);
  const pulls = [P.line(10, 10, 10, 14), P.line(14, 10, 14, 14)];
  mk("cabinet-door", ["cabinet door", "cupboard", "cabinet", "柜门", "橱柜门", "柜子"], [box, mid, ...pulls], { solid: [box], knock: [mid, ...pulls] });
}
const window_ = mk("window", ["window", "window frame", "casement", "窗户", "窗", "窗框"], [P.rect(3.5, 3, 17, 18, 1.5), P.line(12, 3, 12, 21), P.line(3.5, 12, 20.5, 12)], {
  solid: [P.rect(3.5, 3, 17, 18, 1.5)],
  knock: [P.line(12, 3, 12, 21), P.line(3.5, 12, 20.5, 12)],
});
alias("window", "window-closed");
{
  const frame = P.rect(9, 3, 11.5, 18, 1.5);
  const sash = rp([[9, 3], [3, 5.5], [3, 18.5], [9, 21]], 0.6);
  const bar = P.line(9, 12, 20.5, 12);
  mk("window-open", ["window open", "open window", "casement open", "开窗", "窗户打开", "窗已开"], [frame, sash, bar, P.line(3, 12, 9, 12)], {
    sec: (h) => h.area(sash),
  });
}
{
  const frame = P.rect(2.5, 4, 19, 16, 1.5);
  const panes = [P.rect(5, 6.5, 8, 11, 0.75), P.rect(11, 6.5, 8, 11, 0.75)];
  mk("sliding-window", ["sliding window", "slider window", "glider", "推拉窗", "移窗", "滑窗"], [frame, ...panes], {
    sec: (h) => h.rrect(5, 6.5, 8, 11, 0.75),
  });
}
{
  const parts = [rp([[2.5, 19.5], [2.5, 6.5], [7, 4.5], [7, 18]], 0.6), P.rect(7, 4.5, 10, 13.5, 0.75), rp([[17, 4.5], [21.5, 6.5], [21.5, 19.5], [17, 18]], 0.6)];
  const sill = P.poly([[2.5, 19.5], [7, 18], [17, 18], [21.5, 19.5]]);
  mk("bay-window", ["bay window", "bow window", "window seat", "飘窗", "凸窗", "八角窗"], [...parts, sill, P.line(7, 11.25, 17, 11.25)], {
    sec: (h) => h.rrect(7, 4.5, 10, 13.5, 0.75),
  });
}
{
  const house = P.poly([[3.5, 21], [3.5, 12], [12, 4], [20.5, 12], [20.5, 21]]);
  const win = T(primD(P.rect(13.5, 7.75, 4.5, 2.75, 0.5)), { r: 45, at: [15.75, 9.1] });
  const rays = [P.line(13.25, 13, 11.75, 16.5), P.line(16.25, 14, 15.25, 17.5)];
  mk("skylight", ["skylight", "roof window", "sky window", "天窗", "屋顶窗", "采光窗"], [house, win, ...rays], { solid: [win] });
}
const rod = P.line(2.5, 3.5, 21.5, 3.5);
const curtainOpen = (() => {
  const left = P.d("M3.5 3.5H9c-.75 4-.5 7.5 1.5 10.5-2 2.5-4 4.5-7 7Z");
  const right = P.d("M20.5 3.5H15c.75 4 .5 7.5-1.5 10.5 2 2.5 4 4.5 7 7Z");
  const ties = [P.line(5, 15.5, 8.5, 13), P.line(19, 15.5, 15.5, 13)];
  return mk("curtain-open", ["curtain open", "open curtains", "drapes open", "拉开窗帘", "窗帘打开", "开帘"], [rod, left, right, ...ties], {
    solid: [left, right],
    knock: ties,
  });
})();
const curtainClosed = (() => {
  const sheet = P.rect(4, 3.5, 16, 17.5, 0.75);
  const folds = [P.line(8, 6, 8, 18.5), P.line(12, 6, 12, 21), P.line(16, 6, 16, 18.5)];
  return mk("curtain-closed", ["curtain closed", "closed curtains", "drapes", "拉上窗帘", "窗帘关闭", "合帘"], [rod, sheet, ...folds], {
    solid: [sheet],
    knock: folds,
  });
})();
badge(curtainClosed, G.wifi, { name: "smart-curtain", tags: ["smart curtain", "motorized curtain", "connected drapes", "智能窗帘", "电动窗帘", "智能帘"] });
{
  const track = P.line(2.5, 4, 16, 4);
  const motor = P.rect(16, 2.5, 5.5, 4.5, 1.25);
  const hooks = [P.line(5, 4, 5, 7), P.line(9, 4, 9, 7), P.line(13, 4, 13, 7)];
  const sheet = P.d("M3.5 7h11v13.5h-11Z");
  const folds = [P.line(7, 9.5, 7, 18), P.line(11, 9.5, 11, 18)];
  mk("curtain-motor", ["curtain motor", "curtain track", "drape motor", "窗帘电机", "电动轨道", "开合帘电机"], [track, motor, ...hooks, sheet, ...folds], {
    solid: [motor, sheet],
    knock: folds,
  });
}
{
  const slats = [7, 10.5, 14, 17.5, 21].map((y) => P.line(4, y, 18, y - 2));
  const cord = P.line(20.5, 3.5, 20.5, 20.5);
  mk("blinds-open", ["blinds open", "open blinds", "venetian blinds", "百叶帘打开", "百叶窗开", "百叶帘"], [rod, ...slats, cord], {
    sec: (h) => h.areaD("M4 7 18 5V19l-14 2Z"),
  });
}
{
  const block = P.rect(4, 5.5, 15, 14.5, 0.75);
  const lines = [9, 12.5, 16].map((y) => P.line(4, y, 19, y));
  const cord = P.line(20.5, 3.5, 20.5, 20.5);
  mk("blinds-closed", ["blinds closed", "closed blinds", "venetian blinds", "百叶帘关闭", "百叶窗关", "合上百叶"], [rod, block, ...lines, cord], {
    solid: [block],
    knock: lines,
  });
}
{
  const tube = P.rect(2.5, 3, 19, 3.5, 1.75);
  const shade = P.d("M4.5 6.5v8.5h15V6.5");
  const ring = [P.line(12, 15, 12, 17.5), P.circle(12, 19.25, 1.75)];
  mk("roller-shade", ["roller shade", "roller blind", "pull down shade", "卷帘", "卷帘窗", "遮光卷帘"], [tube, shade, ...ring], {
    solid: [tube],
    sec: (h) => h.areaD("M4.5 6.5v8.5h15V6.5Z"),
  });
}
{
  const frame = P.rect(3.5, 3, 17, 18, 1.5);
  const mesh = [];
  for (let x = 7; x <= 17; x += 3.33) for (let y = 6.5; y <= 18; y += 3.83) mesh.push(P.dot(+x.toFixed(2), +y.toFixed(2), 0.55));
  mk("screen-window", ["screen window", "window screen", "insect screen", "纱窗", "防蚊纱窗", "窗纱"], [frame, ...mesh], { sec: (h) => h.rrect(3.5, 3, 17, 18, 1.5) });
}
alias("screen-window", "mosquito-screen");
badge(window_, "lock", { name: "window-lock", tags: ["window lock", "window latch", "locked window", "窗锁", "窗户锁", "窗扣"] });
mk("handle", ["handle", "pull handle", "cabinet pull", "把手", "拉手", "柜门拉手"], [P.d("M5 15V12a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"), P.line(3, 15, 7, 15), P.line(17, 15, 21, 15)]);
{
  const plate = P.rect(5, 3, 5, 18, 2.5);
  const lever = P.d("M7.5 9.5h10.5a1.75 1.75 0 0 1 0 3.5H11");
  const key = P.circle(7.5, 16.5, 0.9);
  mk("door-handle", ["door handle", "lever handle", "door lever", "门把手", "门把", "执手"], [plate, lever, key], {
    fill: (h) => h.union(h.sub(h.rrect(4, 2, 7, 20, 3.5), h.disc(7.5, 16.5, 1.25)), h.sub(h.band(lever, 2.5), h.disc(7.5, 11.25, 0.01))),
    sec: (h) => h.rrect(5, 3, 5, 18, 2.5),
  });
}
mk("knob", ["knob", "door knob", "round knob", "门把球", "球形门把", "旋钮"], [P.d("M3 6v12"), P.d("M3 9.5h5"), P.d("M3 14.5h5"), P.circle(14, 12, 6)], {
  fill: (h) => h.union(bands(h, [P.line(3, 6, 3, 18), P.line(3, 9.5, 8, 9.5), P.line(3, 14.5, 8, 14.5)]), h.disc(14, 12, 7)),
  sec: (h) => h.disc(14, 12, 6),
});

// =====================================================================
// §22 Home Appliances
// =====================================================================
const appliance = mk("appliance", ["appliance", "home appliance", "household appliance", "家电", "家用电器", "电器"], [P.rect(4.5, 2.5, 15, 19, 2.5), P.line(4.5, 7, 19.5, 7), P.circle(12, 14, 4), P.dot(8, 4.75, 0.6)], {
  solid: [P.rect(4.5, 2.5, 15, 19, 2.5)],
  knock: [P.line(4.5, 7, 19.5, 7), P.circle(12, 14, 4)],
});
alias("appliance", "home-appliance");
{
  const fridge = P.rect(3, 2.5, 9, 19, 1.5);
  const split = P.line(3, 9, 12, 9);
  const washer = P.rect(13.5, 9, 7.5, 12.5, 1.5);
  const drum = P.circle(17.25, 16, 2.25);
  mk("large-appliance", ["large appliance", "major appliance", "white goods", "大家电", "大型家电", "白电"], [fridge, split, P.line(10, 4.75, 10, 7), washer, drum], {
    solid: [fridge, washer],
    knock: [split, P.line(10, 4.75, 10, 7), drum],
  });
}
{
  const body = P.d("M4.5 19.5V11a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5v8.5Z");
  const slots = [P.line(9, 6, 9, 9.5), P.line(15, 6, 15, 9.5)];
  const base = P.line(3, 19.5, 21, 19.5);
  const lever = P.line(19.5, 12, 21.5, 12);
  mk("small-appliance", ["small appliance", "toaster", "kitchen gadget", "小家电", "小型家电", "厨房小电"], [body, ...slots, base, lever], {
    solid: [body],
    knock: slots,
  });
}
{
  const tank = P.rect(6, 4, 12, 16, 4);
  const pipes = [P.line(9.5, 2, 9.5, 4), P.line(14.5, 2, 14.5, 4)];
  const dial = P.circle(12, 9.5, 2.25);
  const flame = P.d("M12 13c1.25 1.4 2 2.4 2 3.5a2 2 0 0 1-4 0c0-1.1.75-2.1 2-3.5Z");
  mk("water-heater", ["water heater", "boiler", "hot water tank", "热水器", "电热水器", "热水炉"], [tank, ...pipes, dial, flame, P.line(8, 21.5, 16, 21.5)], {
    solid: [tank],
    knock: [dial, flame],
  });
}
badge(appliance, G.wifi, { name: "smart-appliance", tags: ["smart appliance", "connected appliance", "iot appliance", "智能家电", "联网家电", "智能电器"] });
badge(appliance, G.power, { name: "appliance-on", tags: ["appliance on", "power on", "running", "家电开启", "电器开机", "开机"] });
slash(appliance, { name: "appliance-off", tags: ["appliance off", "power off", "switched off", "家电关闭", "电器关机", "关机"] });
badge(appliance, "alert", { name: "appliance-error", tags: ["appliance error", "fault", "malfunction", "家电故障", "电器错误", "故障"] });
badge(appliance, "settings", { name: "appliance-settings", tags: ["appliance settings", "device settings", "configure", "家电设置", "电器设置", "设备设置"] });
badge(appliance, G.sparkle, { name: "appliance-clean", tags: ["appliance clean", "self clean", "cleaning mode", "家电清洁", "自清洁", "清洁模式"] });
badge(appliance, G.wrench, { name: "appliance-maintenance", tags: ["appliance maintenance", "service", "repair", "家电保养", "家电维修", "维护"] });

// =====================================================================
// §23 Home Entertainment
// =====================================================================
alias("tv", "television");
alias("remote-control", "remote");
alias("game-controller", "controller-game");
alias("headphones", "headphones-home");
alias("microphone", "microphone-home");
alias("video-player", "media-player");
mk("monitor-home", ["monitor", "display", "screen", "显示器", "电脑屏幕", "家用显示器"], [P.rect(2.5, 3.5, 19, 13, 2), P.line(12, 16.5, 12, 20.5), P.line(8, 20.5, 16, 20.5)], {
  sec: (h) => h.rrect(2.5, 3.5, 19, 13, 2),
});
{
  const bar = P.rect(2.5, 2.5, 19, 3, 1.5);
  const screen = P.d("M4 5.5V16h16V5.5");
  const cord = [P.line(12, 16, 12, 18.5), P.circle(12, 20, 1.25)];
  mk("projection-screen", ["projection screen", "pull down screen", "projector screen", "投影幕布", "幕布", "投影屏"], [bar, screen, ...cord], {
    solid: [bar],
    sec: (h) => h.areaD("M4 5.5V16h16V5.5Z"),
  });
}
{
  const bar = P.rect(2.5, 13, 19, 5, 2.5);
  const dots = [6, 9, 12, 15, 18].map((x) => P.dot(x, 15.5, 0.6));
  const waves = [P.d("M9 9.5a4 4 0 0 1 6 0"), P.d("M7 7a7 7 0 0 1 10 0")];
  mk("soundbar", ["soundbar", "sound bar", "tv speaker", "回音壁", "条形音箱", "电视音响"], [bar, ...dots, ...waves], {
    fill: (h) => h.union(h.sub(h.rrect(1.5, 12, 21, 7, 3.5), h.union(dots.map((d) => h.disc(d.x, d.y, 0.75)))), bands(h, waves)),
    sec: (h) => h.rrect(2.5, 13, 19, 5, 2.5),
  });
}
{
  const box = P.rect(4, 3, 16, 18, 2.5);
  const cone = [P.circle(12, 13.5, 4.5), P.circle(12, 13.5, 1.5)];
  const port = P.line(10, 6.5, 14, 6.5);
  mk("subwoofer", ["subwoofer", "sub", "bass speaker", "低音炮", "重低音音箱", "超低音"], [box, ...cone, port], { solid: [box], knock: [...cone, port] });
}
{
  const tv = P.rect(7, 3.5, 10, 7.5, 1.25);
  const spk = [P.rect(2.5, 7, 3, 13.5, 1), P.rect(18.5, 7, 3, 13.5, 1)];
  const bar = P.rect(8, 16.5, 8, 3, 1.5);
  const cones = [P.dot(4, 11, 0.6), P.dot(20, 11, 0.6)];
  mk("home-theater", ["home theater", "home cinema", "surround sound", "家庭影院", "影音室", "环绕声"], [tv, ...spk, bar, ...cones], {
    fill: (h) => h.union(h.sub(h.union(spk.map((r) => h.rrect(r.x - 0.75, r.y - 0.75, r.w + 1.5, r.h + 1.5, 1.75))), ...cones.map((c) => h.disc(c.x, c.y, 0.8))), h.rrect(6.25, 2.75, 11.5, 9, 2), h.rrect(7.25, 15.75, 9.5, 4.5, 2.25)),
    sec: (h) => h.rrect(7, 3.5, 10, 7.5, 1.25),
  });
}
{
  const box = P.rect(2.5, 6, 19, 12, 2);
  const knobs = [P.circle(7, 12, 2), P.circle(17, 12, 2)];
  const meter = P.line(10.5, 12, 13.5, 12);
  const feet = [P.line(5, 18, 5, 20), P.line(19, 18, 19, 20)];
  mk("amplifier", ["amplifier", "amp", "stereo receiver", "功放", "功率放大器", "音响功放"], [box, ...knobs, meter, ...feet], { solid: [box], knock: [...knobs, meter] });
}
{
  const body = P.rect(2.5, 8, 19, 9, 2);
  const slot = P.line(5.5, 11, 12, 11);
  const btn = [P.dot(17, 11, 0.7), P.dot(19, 13.25, 0.7)];
  const pad = P.d("M14 20h6");
  mk("game-console", ["game console", "video game console", "console", "游戏机", "游戏主机", "家用游戏机"], [body, slot, ...btn, P.line(4.5, 17, 4.5, 19), P.line(19.5, 17, 19.5, 19)], {
    fill: (h) => h.union(h.sub(h.rrect(1.5, 7, 21, 11, 3), h.band(slot, 1.5), h.disc(17, 11, 0.9), h.disc(19, 13.25, 0.9)), bands(h, [P.line(4.5, 17, 4.5, 19.5), P.line(19.5, 17, 19.5, 19.5)])),
    sec: (h) => h.rrect(2.5, 8, 19, 9, 2),
  });
}
{
  const box = P.rect(5, 10, 14, 10, 2.5);
  const play = P.poly([[10.5, 12.5], [14, 15], [10.5, 17.5]], true);
  const waves = [P.d("M9 6.5a4.25 4.25 0 0 1 6 0"), P.d("M10.75 8.25a1.75 1.75 0 0 1 2.5 0")];
  mk("streaming-box", ["streaming box", "streaming device", "media streamer", "电视盒子", "流媒体盒子", "网络机顶盒"], [box, play, ...waves], { solid: [box], knock: [play] });
}
const recordPlayer = (() => {
  const plinth = P.rect(2.5, 3.5, 19, 17, 2);
  const platter = [P.circle(10, 12, 5.5), P.circle(10, 12, 1)];
  const arm = P.poly([[18.5, 5.5], [18.5, 14], [15, 16.5]]);
  return mk("record-player", ["record player", "turntable", "vinyl player", "黑胶唱机", "电唱机", "唱片机"], [plinth, ...platter, arm], {
    fill: (h) => h.sub(h.rrect(1.5, 2.5, 21, 19, 3), h.band(platter[0], 1.5), h.disc(10, 12, 1.25), h.band(arm, 1.5)),
    sec: (h) => h.rrect(2.5, 3.5, 19, 17, 2),
  });
})();
alias("record-player", "turntable");
{
  const body = P.rect(2.5, 6.5, 19, 13, 2);
  const win = P.rect(6, 10, 12, 6, 1);
  const reels = [P.circle(9.5, 13, 1.25), P.circle(14.5, 13, 1.25)];
  const keys = [P.line(5, 4, 8, 4), P.line(10.5, 4, 13.5, 4)];
  mk("cassette-player", ["cassette player", "tape player", "walkman", "磁带播放机", "随身听", "录音机"], [body, win, ...reels, ...keys], {
    fill: (h) => h.union(h.sub(h.rrect(1.5, 5.5, 21, 15, 3), h.sub(h.rrect(6, 10, 12, 6, 1), h.disc(9.5, 13, 1.25), h.disc(14.5, 13, 1.25))), bands(h, keys)),
    sec: (h) => h.rrect(2.5, 6.5, 19, 13, 2),
  });
}

// =====================================================================
// §24 Home Network
// =====================================================================
alias("router", "router-home", "wifi-router");
alias("bluetooth", "bluetooth-home");
alias("signal", "connection-good");
alias("signal-low", "connection-poor");
{
  const box = P.rect(2.5, 10, 19, 8, 2);
  const leds = [6, 9, 12].map((x) => P.dot(x, 14, 0.6));
  const port = P.line(15.5, 14, 18.5, 14);
  const feet = [P.line(5, 18, 5, 20.5), P.line(19, 18, 19, 20.5)];
  const cable = P.d("M17 10V7.5a2 2 0 0 1 2-2h2.5");
  mk("modem", ["modem", "broadband modem", "optical modem", "调制解调器", "光猫", "宽带猫"], [box, ...leds, port, ...feet, cable], {
    fill: (h) => h.union(h.sub(h.rrect(1.5, 9, 21, 10, 3), h.union(leds.map((d) => h.disc(d.x, d.y, 0.8))), h.band(port, 1.5)), bands(h, [...feet, cable])),
    sec: (h) => h.rrect(2.5, 10, 19, 8, 2),
  });
}
const puck = (cx, cy, w) => P.rect(cx - w / 2, cy - w * 0.32, w, w * 0.64, w * 0.25);
{
  const nodes = [puck(12, 6, 7), puck(5.5, 17.5, 7), puck(18.5, 17.5, 7)];
  const links = [P.line(9.5, 9.5, 7, 14), P.line(14.5, 9.5, 17, 14), P.line(9.5, 17.5, 14.5, 17.5)];
  mk("mesh-wifi", ["mesh wifi", "mesh network", "whole home wifi", "Mesh 网络", "全屋 Wi-Fi", "Mesh 组网"], [...nodes, ...links], { solid: nodes });
}
{
  const node = P.rect(6, 12, 12, 9, 3);
  const led = P.line(10.5, 18, 13.5, 18);
  const waves = [P.d("M7.5 8a6.25 6.25 0 0 1 9 0"), P.d("M9.75 10.25a3 3 0 0 1 4.5 0"), P.d("M5.25 5.5a9.5 9.5 0 0 1 13.5 0")];
  mk("mesh-node", ["mesh node", "satellite node", "wifi point", "Mesh 节点", "子路由", "Wi-Fi 节点"], [node, led, ...waves], { solid: [node], knock: [led] });
}
{
  const body = P.rect(7.5, 6, 9, 13, 2.5);
  const prongs = [P.line(10.5, 19, 10.5, 21.5), P.line(13.5, 19, 13.5, 21.5)];
  const left = [P.d("M5.5 9.5a3.5 3.5 0 0 0 0 5"), P.d("M3.5 7.5a6.5 6.5 0 0 0 0 9")];
  const right = [P.d("M18.5 9.5a3.5 3.5 0 0 1 0 5"), P.d("M20.5 7.5a6.5 6.5 0 0 1 0 9")];
  mk("repeater", ["repeater", "wifi extender", "range extender", "中继器", "信号放大器", "Wi-Fi 扩展器"], [body, ...prongs, ...left, ...right, P.dot(12, 10, 0.7)], {
    fill: (h) => h.union(h.sub(h.rrect(6.5, 5, 11, 15, 3.5), h.disc(12, 10, 0.9)), bands(h, [...prongs, ...left, ...right])),
    sec: (h) => h.rrect(7.5, 6, 9, 13, 2.5),
  });
}
alias("repeater", "extender");
{
  const plug = P.rect(7, 3, 10, 9, 1.5);
  const pins = [P.line(9.5, 3, 9.5, 5.5), P.line(12, 3, 12, 5.5), P.line(14.5, 3, 14.5, 5.5)];
  const boot = rp([[8.5, 12], [15.5, 12], [14.25, 15.5], [9.75, 15.5]], 0.5);
  const cable = P.d("M12 15.5v1.75c0 2.5-2 4.25-4.5 4.25H4");
  mk("network-cable", ["network cable", "ethernet cable", "rj45", "网线", "以太网线", "水晶头"], [plug, ...pins, boot, cable], { solid: [plug, boot], knock: pins });
}
{
  const box = P.rect(2.5, 7.5, 19, 9, 2);
  const ports = [5.5, 9, 12.5, 16].map((x) => P.rect(x, 11, 2.5, 2.5, 0.4));
  const led = P.dot(19, 12.25, 0.6);
  mk("network-switch", ["network switch", "ethernet switch", "switch hub", "交换机", "网络交换机", "以太网交换机"], [box, ...ports, led], {
    fill: (h) => h.sub(h.rrect(1.5, 6.5, 21, 11, 3), h.union(ports.map((p) => h.rrect(p.x, p.y, p.w, p.h, 0.4))), h.disc(19, 12.25, 0.8)),
    sec: (h) => h.rrect(2.5, 7.5, 19, 9, 2),
  });
}
{
  const hub = P.rect(4, 4, 16, 16, 4);
  const house = [P.poly([[8.5, 12.5], [12, 9], [15.5, 12.5]]), P.poly([[9.5, 11.75], [9.5, 15.5], [14.5, 15.5], [14.5, 11.75]])];
  mk("gateway-home", ["smart home gateway", "home hub", "bridge", "智能网关", "家庭网关", "智能家居中枢"], [hub, ...house], { solid: [hub], knock: house });
}
{
  const disc = ell(12, 17, 8, 3.25);
  const led = P.dot(12, 17, 0.7);
  const waves = [P.d("M8.75 10.5a4.6 4.6 0 0 1 6.5 0"), P.d("M6.25 7.75a8.2 8.2 0 0 1 11.5 0")];
  mk("access-point", ["access point", "wireless ap", "ceiling ap", "无线接入点", "吸顶 AP", "AP"], [disc, led, ...waves], {
    fill: (h) => h.union(h.sub(h.union(h.area(disc), h.band(disc, 2.5)), h.disc(12, 17, 0.9)), bands(h, waves)),
    sec: (h) => h.area(disc),
  });
}
const home = look("home");
badge(home, G.wifi, { name: "connected-home", tags: ["connected home", "smart home online", "networked home", "联网家庭", "家庭联网", "智能家庭"] });
slash(home, { name: "offline-home", tags: ["offline home", "home offline", "disconnected", "家庭离线", "网络断开", "离线"] });
badge(home, G.bars, { name: "signal-home", tags: ["home signal", "signal strength", "coverage", "家庭信号", "信号强度", "网络覆盖"] });
{
  const ring = P.circle(12, 12, 9.25);
  const z = P.poly([[8, 8], [16, 8], [8, 16], [16, 16]]);
  mk("zigbee", ["zigbee", "zigbee protocol", "low power mesh", "Zigbee", "紫蜂协议", "Zigbee 协议"], [ring, z], { solid: [ring], knock: [z] });
}
{
  const z = P.poly([[6.5, 4], [17.5, 4], [6.5, 14], [17.5, 14]]);
  const wave = P.d("M3 19c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4.5 0 3 1.5 4.5 0");
  mk("z-wave", ["z wave", "zwave protocol", "smart home protocol", "Z-Wave", "Z-Wave 协议", "无线协议"], [z, wave], { sec: (h) => bands(h, [z], 2.5) });
}
{
  const hub = P.circle(12, 12.5, 2.25);
  const ends = [P.circle(12, 4, 2), P.circle(4.75, 17, 2), P.circle(19.25, 17, 2)];
  const spokes = [P.line(12, 6, 12, 10.25), P.line(6.5, 16, 10, 13.75), P.line(17.5, 16, 14, 13.75)];
  mk("matter", ["matter", "matter protocol", "interoperability", "Matter", "Matter 协议", "互联协议"], [hub, ...ends, ...spokes], { solid: [hub, ...ends] });
}

// =====================================================================
// §25 Family
// =====================================================================
const MAN = [P.circle(12, 4.5, 2.25), P.d("M8 10.75A2.75 2.75 0 0 1 10.75 8h2.5A2.75 2.75 0 0 1 16 10.75V15h-1.75v6.5h-4.5V15H8Z"), P.line(12, 16, 12, 21.5)];
const WOMAN = [P.circle(12, 4.5, 2.25), P.d("M10.6 8h2.8a2 2 0 0 1 1.9 1.4L17 15.25h-2.5v6.25h-5v-6.25H7l1.7-5.85A2 2 0 0 1 10.6 8Z"), P.line(12, 17, 12, 21.5)];
/** A restroom-style figure at centre x `cx`, scaled about its feet. */
const figure = (shape, cx, s = 1) => tfAll(shape, { s, at: [12, 21.5], dx: cx - 12 });
/** Several figures: bodies and heads solid, leg gaps knocked out. */
const figures = (name, tags, list, extra = [], o = {}) => {
  const all = list.flat();
  const solids = list.flatMap((f) => [f[0], f[1]]);
  const gaps = list.map((f) => f[2]);
  return mk(name, tags, [...all, ...extra], { solid: solids, knock: gaps, kw: 1.25 * (o.kw ?? 1), ...o });
};
alias("user", "adult");
alias("user-heart", "caregiver");
figures("man", ["man", "male", "gentleman", "男性", "男士", "男人"], [figure(MAN, 12)]);
figures("woman", ["woman", "female", "lady", "女性", "女士", "女人"], [figure(WOMAN, 12)]);
figures("father", ["father", "dad", "parent and child", "父亲", "爸爸", "父子"], [figure(MAN, 8.5, 0.95), figure(MAN, 18, 0.6)]);
figures("mother", ["mother", "mom", "parent and child", "母亲", "妈妈", "母子"], [figure(WOMAN, 8, 0.95), figure(MAN, 18, 0.6)]);
figures("couple", ["couple", "partners", "husband and wife", "伴侣", "夫妻", "情侣"], [figure(MAN, 7, 0.8), figure(WOMAN, 17, 0.8)]);
figures("children", ["children", "kids", "boy and girl", "儿童", "孩子们", "小孩"], [figure(MAN, 7.5, 0.68), figure(WOMAN, 16.5, 0.68)]);
figures("teen", ["teen", "teenager", "youth", "青少年", "少年", "中学生"], [figure(MAN, 10.5, 0.85)], [P.rect(15, 9.5, 4, 6, 1.25)]);
const family = (() => {
  const adults = [P.circle(7, 6, 2.5), P.circle(17, 6, 2.5), P.d("M2.5 17v-.5a4.5 4.5 0 0 1 9 0v.5"), P.d("M12.5 17v-.5a4.5 4.5 0 0 1 9 0v.5")];
  const kid = [P.circle(12, 12.5, 2), P.d("M8.5 21.5v-.25a3.5 3.5 0 0 1 7 0v.25")];
  return mk("family", ["family", "household", "parents and child", "家庭", "家人", "一家人"], [...adults, ...kid], {
    solid: [adults[0], adults[1], kid[0]],
    sep: kid,
    sec: (h) => h.union(h.disc(7, 6, 2.5), h.disc(17, 6, 2.5), h.disc(12, 12.5, 2)),
  });
})();
badge(look("home"), "heart", { name: "family-home", tags: ["family home", "home sweet home", "household", "家庭住宅", "温馨家庭", "我的家"] });
{
  const big = [P.circle(9, 7, 3.25), P.d("M3 20.5v-.75a6 6 0 0 1 12 0v.75")];
  const small = [P.circle(17.5, 11.5, 2.25), P.d("M14 20.5v-.25a3.5 3.5 0 0 1 7 0v.25")];
  mk("family-member", ["family member", "relative", "member", "家庭成员", "家人", "亲属"], [...big, ...small], { solid: [big[0], small[0]], sep: small });
}
badge(family, "plus", { name: "family-add", tags: ["add family member", "invite family", "new member", "添加家庭成员", "邀请家人", "新增成员"] });
badge(family, "settings", { name: "family-settings", tags: ["family settings", "household settings", "members settings", "家庭设置", "家庭管理", "成员设置"] });
badge(family, G.pin, { name: "family-location", tags: ["family location", "location sharing", "find family", "家人位置", "位置共享", "家庭定位"] });
{
  const face = P.circle(12, 13, 8);
  const curl = P.d("M12 5c-1.5-1.25-1-3 .75-3s2 2 .25 2.75");
  const eyes = [P.dot(9, 12.5, 0.75), P.dot(15, 12.5, 0.75)];
  const smile = P.d("M10 16a2.5 2.5 0 0 0 4 0");
  mk("baby", ["baby", "infant", "newborn", "婴儿", "宝宝", "新生儿"], [face, curl, ...eyes, smile], {
    fill: (h) => h.union(h.sub(h.disc(12, 13, 9.25), h.disc(9, 12.5, 1), h.disc(15, 12.5, 1), h.band(smile, 1.5)), h.band(curl, 2)),
    sec: (h) => h.disc(12, 13, 8),
  });
}
{
  const hd = P.circle(12, 6, 3);
  const body = P.rect(9.5, 10, 5, 6.5, 2);
  const limbs = [P.line(10.75, 16.5, 9.75, 21), P.line(13.25, 16.5, 14.25, 21), P.line(9.5, 11.5, 6.5, 9), P.line(14.5, 11.5, 17.5, 9)];
  mk("toddler", ["toddler", "little kid", "young child", "幼儿", "学步儿童", "小宝宝"], [hd, body, ...limbs], { solid: [hd, body] });
}
const senior = (() => {
  const hd = head(9.5, 4.25, 2);
  const body = [P.line(10.25, 6.75, 12, 13), P.poly([[12, 13], [10.5, 21.5]]), P.poly([[12, 13], [14, 17], [13.5, 21.5]]), P.poly([[10.75, 8.5], [14, 11], [16, 11.5]])];
  const cane = P.d("M16.5 21.5V12a1.75 1.75 0 0 1 3.5 0");
  return mk("senior", ["senior", "elderly", "old person", "老人", "长者", "老年人"], [hd, ...body, cane], { solid: [hd], sep: [hd, ...body] });
})();
alias("senior", "elderly");
const user = look("user");
badge(user, G.home, { name: "resident", tags: ["resident", "occupant", "household member", "住户", "居民", "居住者"] });
badge(user, G.key, { name: "homeowner", tags: ["homeowner", "owner", "landlord", "业主", "房主", "户主"] });
badge(look("users"), G.home, { name: "roommate", tags: ["roommate", "flatmate", "housemate", "室友", "合租", "同住"] });
{
  const house = P.poly([[3, 21.5], [3, 10], [12, 3], [21, 10], [21, 21.5], [3, 21.5]], true);
  const person = [P.circle(12, 12.5, 2.25), P.d("M8 21.5v-.5a4 4 0 0 1 8 0v.5")];
  mk("home-presence", ["home presence", "someone home", "occupancy", "在家状态", "有人在家", "居家感知"], [house, ...person], {
    fill: (h) => h.sub(h.union(h.area(house), h.band(house, 2.5)), h.disc(12, 12.5, 2.25), h.areaD("M8 21.5v-.5a4 4 0 0 1 8 0v.5Z")),
    sec: (h) => h.area(house),
  });
}
badge(look("home"), "check", { name: "at-home", tags: ["at home", "home mode", "arrived", "在家", "到家", "回家模式"] });
badge(look("home"), "share", { name: "away-home", tags: ["away", "away mode", "left home", "离家", "外出", "离家模式"] });

// =====================================================================
// §26 Baby & Kids
// =====================================================================
{
  const basket = P.d("M3 10h18l-1.25 5.5a2 2 0 0 1-2 1.5H6.25a2 2 0 0 1-2-1.5Z");
  const hood = P.d("M3.5 10A6.5 6.5 0 0 1 10 3.5h1V10");
  const legs = [P.line(7.5, 17, 16.5, 21.5), P.line(16.5, 17, 7.5, 21.5)];
  mk("bassinet", ["bassinet", "crib", "baby cradle", "婴儿摇篮", "摇篮", "婴儿篮"], [basket, hood, ...legs], {
    solid: [basket],
    sec: (h) => h.union(h.areaD("M3 10h18l-1.25 5.5a2 2 0 0 1-2 1.5H6.25a2 2 0 0 1-2-1.5Z"), h.areaD("M3.5 10A6.5 6.5 0 0 1 10 3.5h1V10Z")),
  });
}
{
  const hood = P.d("M3 11.5A7.5 7.5 0 0 1 10.5 4v7.5Z");
  const body = P.d("M3 11.5h13a4.5 4.5 0 0 1-4.5 4.5h-4A4.5 4.5 0 0 1 3 11.5Z");
  const handle = P.poly([[15, 11.5], [17.5, 5], [20.5, 5]]);
  const wheels = [P.circle(6, 19.25, 2), P.circle(14, 19.25, 2)];
  mk("stroller", ["stroller", "pram", "baby carriage", "婴儿车", "手推车", "童车"], [hood, body, handle, ...wheels], { solid: [hood, body] });
}
{
  const back = P.rect(8, 2.5, 7, 9, 2);
  const tray = P.line(4.5, 12.5, 18, 12.5);
  const legs = [P.line(8, 12.5, 5, 21.5), P.line(15, 12.5, 18, 21.5), P.line(6.5, 17.5, 16.5, 17.5)];
  mk("baby-chair", ["high chair", "baby chair", "feeding chair", "婴儿餐椅", "宝宝椅", "儿童餐椅"], [back, tray, ...legs], { solid: [back] });
}
const babyBottle = (() => {
  const nipple = P.d("M10.5 6V4.5a1.5 1.5 0 0 1 3 0V6");
  const collar = P.rect(8, 6, 8, 3, 1);
  const body = P.d("M8.5 9h7v10a2.5 2.5 0 0 1-2.5 2.5h-2A2.5 2.5 0 0 1 8.5 19Z");
  const marks = [P.line(11, 13, 13, 13), P.line(11, 16.5, 13, 16.5)];
  return mk("baby-bottle", ["baby bottle", "feeding bottle", "milk bottle", "奶瓶", "婴儿奶瓶", "喂奶瓶"], [nipple, collar, body, ...marks], {
    solid: [collar, body],
    knock: marks,
  });
})();
{
  const shield = ell(12, 10.5, 7, 3.75);
  const ring = P.circle(12, 17.75, 3.25);
  const nub = P.d("M10.5 7V5a1.5 1.5 0 0 1 3 0v2");
  mk("pacifier", ["pacifier", "dummy", "soother", "安抚奶嘴", "奶嘴", "安慰奶嘴"], [shield, ring, nub], { solid: [shield], sep: [shield] });
}
{
  const diaper = P.d("M3 5.5h18V9c-2.75.5-4.75 3.25-5.25 7.5l-.25 3h-7l-.25-3C7.75 12.25 5.75 9.5 3 9Z");
  const band = P.line(3, 8.5, 21, 8.5);
  const tabs = [P.line(6, 5.5, 6, 8.5), P.line(18, 5.5, 18, 8.5)];
  mk("diaper", ["diaper", "nappy", "baby diaper", "纸尿裤", "尿布", "尿不湿"], [diaper, band, ...tabs], { solid: [diaper], knock: [band, ...tabs] });
}
{
  const body = P.rect(5, 6, 14, 15.5, 2.5);
  const screen = P.rect(7.5, 8.5, 9, 7, 1);
  const baby = [P.circle(12, 11, 1.25), P.d("M10 15.5a2 2 0 0 1 4 0")];
  const ant = P.line(16, 6, 17.5, 2.5);
  const btn = P.line(10.5, 18.5, 13.5, 18.5);
  mk("baby-monitor", ["baby monitor", "parent unit", "nursery monitor", "婴儿监护器", "宝宝监视器", "看护器"], [body, screen, ...baby, ant, btn], {
    fill: (h) => h.union(h.sub(h.rrect(4, 5, 16, 17.5, 3.5), h.sub(h.rrect(7.5, 8.5, 9, 7, 1), h.disc(12, 11, 1.25), h.areaD("M10 15.5a2 2 0 0 1 4 0Z")), h.band(btn, 1.5)), h.band(ant, 2.5)),
    sec: (h) => h.rrect(7.5, 8.5, 9, 7, 1),
  });
}
/** A home camera on a stand: a base for the baby / pet cameras (not published itself). */
const homeCam = (() => {
  const headC = P.circle(10.5, 8.5, 6);
  const lens = P.circle(10.5, 8.5, 2.25);
  const stand = [P.line(10.5, 14.5, 10.5, 19), P.line(6, 21, 15, 21)];
  return {
    stroke: [headC, lens, ...stand],
    fill: (h) => h.union(h.sub(h.disc(10.5, 8.5, 7.25), h.band(lens, 1.5)), bands(h, stand)),
    secondary: (h) => h.disc(10.5, 8.5, 6),
  };
})();
badge(homeCam, G.bear, { name: "baby-camera", tags: ["baby camera", "nursery camera", "baby cam", "婴儿摄像头", "宝宝看护摄像头", "育儿摄像头"] });
const tub = [P.d("M3 11h18v2.5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Z"), P.line(2, 11, 22, 11)];
{
  const bubbles = [P.circle(7.5, 6.5, 1.75), P.circle(12, 4.5, 1.25), P.circle(15.5, 7.5, 1.5)];
  const legs = [P.line(6, 19, 4.5, 21.5), P.line(18, 19, 19.5, 21.5)];
  mk("baby-bath", ["baby bath", "baby tub", "infant bath", "婴儿浴盆", "宝宝洗澡盆", "澡盆"], [...tub, ...bubbles, ...legs], { solid: [tub[0]] });
}
{
  const duck = P.d("M4 13.5h3.5A5 5 0 1 1 15.5 9c1.5 0 3 .5 4.5 2-1 1.25-2.5 2-4 2.25 2 1.5 3 3.25 3 4.75 0 2-2 3.5-6 3.5H9c-3 0-5-2.75-5-5.75Z");
  const eye = P.circle(12, 8, 0.75);
  const wing = P.d("M9 15.5c1.5 1.5 4 1.5 5.5 0");
  mk("baby-toy", ["baby toy", "rubber duck", "bath toy", "婴儿玩具", "小黄鸭", "洗澡玩具"], [duck, eye, wing], {
    fill: (h) => h.sub(h.union(h.area(duck), h.band(duck, 2.5)), h.disc(12, 8, 1), h.band(wing, 1.5)),
    sec: (h) => h.area(duck),
  });
}
{
  const ball = P.circle(9, 9, 6);
  const dots = [P.dot(7, 7.5, 0.7), P.dot(11, 8, 0.7), P.dot(8.5, 11.5, 0.7)];
  const handle = P.line(13.25, 13.25, 18, 18);
  const ring = P.circle(19.25, 19.25, 1.75);
  mk("rattle", ["rattle", "baby rattle", "shaker", "摇铃", "婴儿摇铃", "手摇铃"], [ball, ...dots, handle, ring], {
    fill: (h) => h.union(h.sub(h.disc(9, 9, 7.25), h.union(dots.map((d) => h.disc(d.x, d.y, 0.9)))), bands(h, [handle, ring])),
    sec: (h) => h.disc(9, 9, 6),
  });
}
{
  const ears = [P.circle(7, 4.75, 2), P.circle(17, 4.75, 2)];
  const hd = P.circle(12, 8.5, 4.5);
  const body = ell(12, 17, 6, 5);
  const face = [P.dot(10.5, 8, 0.6), P.dot(13.5, 8, 0.6), P.d("M11 10.5a1.5 1.5 0 0 0 2 0")];
  mk("teddy-bear", ["teddy bear", "plush toy", "stuffed animal", "泰迪熊", "毛绒熊", "玩具熊"], [...ears, hd, body, ...face], {
    fill: (h) => h.union(h.sub(h.union(h.disc(7, 4.75, 3.25), h.disc(17, 4.75, 3.25), h.disc(12, 17, 0.01), h.union(h.area(body), h.band(body, 2.5))), h.disc(12, 8.5, 6.5)), h.sub(h.disc(12, 8.5, 5.75), h.disc(10.5, 8, 0.8), h.disc(13.5, 8, 0.8), h.band(face[2], 1.25))),
    sec: (h) => h.union(h.disc(12, 8.5, 4.5), h.area(body)),
  });
}
{
  const blocks = [P.rect(3, 13, 8, 8, 1), P.rect(13, 13, 8, 8, 1), P.rect(8, 3.5, 8, 8, 1)];
  const marks = [P.poly([[5.25, 19], [7, 15], [8.75, 19]]), P.line(15.5, 17, 18.5, 17), P.circle(12, 7.5, 1.75)];
  mk("blocks-toy", ["building blocks", "toy blocks", "abc blocks", "积木", "积木玩具", "拼搭积木"], [...blocks, ...marks], { solid: blocks, knock: marks });
}
{
  const posts = [P.line(4, 2.5, 4, 21.5), P.line(20, 2.5, 20, 21.5)];
  const beds = [P.rect(4, 7, 16, 3, 0.75), P.rect(4, 15.5, 16, 3, 0.75)];
  const rail = P.line(4, 4.5, 13, 4.5);
  const ladder = [P.line(16, 10, 16, 15.5)];
  mk("kids-bed", ["kids bed", "bunk bed", "children's bed", "儿童床", "上下铺", "双层床"], [...posts, ...beds, rail, ...ladder], { solid: beds });
}
{
  const mat = P.rect(2.5, 18, 19, 3.5, 1.5);
  const arch = P.d("M3.5 18c0-7 3.5-11.5 8.5-11.5s8.5 4.5 8.5 11.5");
  const toys = [P.line(8.5, 8.25, 8.5, 11), P.circle(8.5, 12.5, 1.25), P.line(15.5, 8.25, 15.5, 10.5), P.rect(14.25, 10.75, 2.5, 2.5, 0.5)];
  mk("play-mat", ["play mat", "activity gym", "baby gym", "游戏垫", "宝宝健身架", "爬行垫"], [mat, arch, ...toys], { solid: [mat, toys[1], toys[3]] });
}
{
  const box = P.rect(3, 5, 18, 15, 1.5);
  const bars = [7.5, 12, 16.5].map((x) => P.line(x, 5, x, 20));
  mk("playpen", ["playpen", "play yard", "baby fence", "游戏围栏", "婴儿围栏", "宝宝护栏"], [box, ...bars, P.line(3, 9, 21, 9)], { sec: (h) => h.rrect(3, 5, 18, 15, 1.5) });
}
{
  const shackle = P.d("M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10");
  const body = P.rect(4, 10, 16, 11.5, 2.5);
  const face = [P.circle(12, 15.75, 2.25), P.dot(10, 13.25, 0.75), P.dot(14, 13.25, 0.75)];
  mk("child-lock", ["child lock", "child safety lock", "childproof", "儿童锁", "童锁", "儿童安全锁"], [shackle, body, ...face], {
    fill: (h) => h.union(h.band(shackle, 2.5), h.sub(h.rrect(3, 9, 18, 13.5, 3.5), h.band(face[0], 1.5), h.disc(10, 13.25, 0.9), h.disc(14, 13.25, 0.9))),
    sec: (h) => h.rrect(4, 10, 16, 11.5, 2.5),
  });
}
{
  const table = P.rect(2.5, 10, 13, 11.5, 0.5);
  const cap = P.d("M10.5 6.5h6a2 2 0 0 1 2 2v6.5h-3.5V10h-4.5Z");
  mk("corner-guard", ["corner guard", "corner protector", "edge bumper", "防撞角", "桌角保护套", "防撞护角"], [table, cap], { solid: [table, cap], sep: [cap] });
}
{
  const posts = [P.line(3, 4, 3, 21.5), P.line(21, 4, 21, 21.5)];
  const rails = [P.line(3, 7, 21, 7), P.line(3, 19, 21, 19)];
  const bars = [7.5, 12, 16.5].map((x) => P.line(x, 7, x, 19));
  mk("safety-gate", ["safety gate", "baby gate", "stair gate", "安全门栏", "婴儿安全门", "楼梯护栏"], [...posts, ...rails, ...bars], {
    sec: (h) => h.rrect(3, 7, 18, 12, 0),
  });
}
{
  const cup = P.d("M5 9h14v10.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z");
  const bottle = P.d("M9 9V6.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V9");
  const nip = P.d("M11 5.5V4a1 1 0 0 1 2 0v1.5");
  const heat = [P.d("M9 13c-.75 1 .75 2 0 3"), P.d("M12 13c-.75 1 .75 2 0 3"), P.d("M15 13c-.75 1 .75 2 0 3")];
  mk("bottle-warmer", ["bottle warmer", "milk warmer", "baby bottle heater", "温奶器", "暖奶器", "奶瓶加热器"], [cup, bottle, nip, ...heat], { solid: [cup], knock: heat });
}
{
  const box = P.rect(3, 10, 18, 11.5, 2);
  const lid = P.d("M3 10a9 4.5 0 0 1 18 0");
  const steam = [P.d("M8 6.5c-1-1.25 1-2 0-3.5"), P.d("M12 5.5c-1-1.25 1-2 0-3.5"), P.d("M16 6.5c-1-1.25 1-2 0-3.5")];
  const bottles = [P.line(8.5, 13.5, 8.5, 18), P.line(12, 13.5, 12, 18), P.line(15.5, 13.5, 15.5, 18)];
  mk("sterilizer", ["sterilizer", "bottle sterilizer", "steam sterilizer", "消毒器", "奶瓶消毒器", "蒸汽消毒锅"], [box, lid, ...steam, ...bottles], {
    solid: [box],
    knock: bottles,
  });
}
{
  const flange = P.d("M3 4.5h8L8.75 9h-3.5Z");
  const bottle = P.d("M5 9h4.5v10a2.5 2.5 0 0 1-2.25 2.5A2.5 2.5 0 0 1 5 19Z");
  const tube = P.d("M9.5 11.5c3 0 3.5 3 6.5 3");
  const motor = P.rect(15, 11, 6.5, 9, 2);
  const btn = P.circle(18.25, 15.5, 1.25);
  mk("breast-pump", ["breast pump", "pump", "nursing pump", "吸奶器", "电动吸奶器", "母乳泵"], [flange, bottle, tube, motor, btn], {
    solid: [flange, bottle, motor],
    knock: [btn],
  });
}
{
  const lid = P.rect(5.5, 5, 10, 3.5, 1);
  const jar = P.d("M6 8.5h9v10.5a2.5 2.5 0 0 1-2.5 2.5h-4A2.5 2.5 0 0 1 6 19Z");
  const label = P.line(8.5, 14, 12.5, 14);
  const spoon = [P.line(19.5, 21.5, 19.5, 9), ell(19.5, 6, 1.6, 2.75)];
  mk("baby-food", ["baby food", "puree", "food jar", "辅食", "婴儿辅食", "宝宝食品"], [lid, jar, label, ...spoon], {
    solid: [lid, jar, spoon[1]],
    knock: [label],
  });
}
{
  const pad = P.rect(2.5, 6.5, 19, 3.5, 1.75);
  const box = P.rect(4, 10, 16, 11.5, 1);
  const drawers = [P.line(4, 15.5, 20, 15.5), P.line(10.5, 12.75, 13.5, 12.75), P.line(10.5, 18.5, 13.5, 18.5)];
  const rail = P.line(4, 3, 4, 6.5);
  mk("changing-table", ["changing table", "diaper station", "baby changer", "尿布台", "婴儿护理台", "换尿布台"], [pad, box, ...drawers, rail, P.line(20, 3, 20, 6.5)], {
    solid: [pad, box],
    knock: drawers,
  });
}

// =====================================================================
// §27 Pets
// =====================================================================
const paw = mk("paw", ["paw", "paw print", "pet", "爪印", "宠物脚印", "爪子"], [P.d("M7.5 17.5c0-3 2-6 4.5-6s4.5 3 4.5 6c0 2-1.5 3.5-4.5 3.5s-4.5-1.5-4.5-3.5Z"), ell(4.75, 10.25, 1.75, 2.25, -20), ell(9, 5.75, 1.75, 2.4, -8), ell(15, 5.75, 1.75, 2.4, 8), ell(19.25, 10.25, 1.75, 2.25, 20)], {
  fill: (h) => h.union(h.union(h.areaD("M7.5 17.5c0-3 2-6 4.5-6s4.5 3 4.5 6c0 2-1.5 3.5-4.5 3.5s-4.5-1.5-4.5-3.5Z"), h.band(P.d("M7.5 17.5c0-3 2-6 4.5-6s4.5 3 4.5 6c0 2-1.5 3.5-4.5 3.5s-4.5-1.5-4.5-3.5Z"), 2)), ...[ell(4.75, 10.25, 2.5, 3, -20), ell(9, 5.75, 2.5, 3.15, -8), ell(15, 5.75, 2.5, 3.15, 8), ell(19.25, 10.25, 2.5, 3, 20)].map((e) => h.area(e))),
  sec: (h) => h.areaD("M7.5 17.5c0-3 2-6 4.5-6s4.5 3 4.5 6c0 2-1.5 3.5-4.5 3.5s-4.5-1.5-4.5-3.5Z"),
});
const dogHead = P.d("M7.5 8.5C7.5 5 9.25 3 12 3s4.5 2 4.5 5.5v5c0 4.5-2 7.5-4.5 7.5s-4.5-3-4.5-7.5Z");
const dogEars = [
  P.d("M8 7 3.5 4.25v7.25c0 2.75 1.5 4.5 4 5.25L8 7Z"),
  P.d("M16 7l4.5-2.75v7.25c0 2.75-1.5 4.5-4 5.25L16 7Z"),
];
const dogMuzzle = P.d("M9.25 13.5c0-2 1-3.25 2.75-3.25s2.75 1.25 2.75 3.25v2.25c0 2-1.25 3.25-2.75 3.25s-2.75-1.25-2.75-3.25Z");
const dogFace = [P.dot(9.75, 9, 0.6), P.dot(14.25, 9, 0.6), dogMuzzle, P.d("M10.5 13h3L12 14.5Z"), P.d("M10.5 16.25c1 .75 2 .75 3 0")];
const dog = mk("dog", ["dog", "puppy", "canine", "狗", "小狗", "狗狗"], [dogHead, ...dogEars, ...dogFace], {
  fill: (h) =>
    h.union(
      h.sub(h.union(h.area(dogHead), h.band(dogHead, 2.5)), h.disc(9.75, 9, 0.9), h.disc(14.25, 9, 0.9), h.area(dogMuzzle)),
      h.union(dogEars.map((e) => h.areaD(e.d + "Z"))),
    ),
  sec: (h) => h.area(dogMuzzle),
});
const CAT = "M4.5 4l4 3.5c1-.4 2.25-.6 3.5-.6s2.5.2 3.5.6l4-3.5v8.5c0 5-3.5 8.5-7.5 8.5s-7.5-3.5-7.5-8.5Z";
mk("cat", ["cat", "kitten", "feline", "猫", "小猫", "猫咪"], [P.d(CAT), P.dot(9.5, 12, 0.7), P.dot(14.5, 12, 0.7), P.line(2, 15, 6.5, 15.5), P.line(17.5, 15.5, 22, 15)], {
  fill: (h) => h.union(h.sub(h.union(h.areaD(CAT), h.band(P.d(CAT), 2.5)), h.disc(9.5, 12, 1), h.disc(14.5, 12, 1), h.band(P.line(6, 15.5, 8.5, 15.75), 1.25), h.band(P.line(15.5, 15.75, 18, 15.5), 1.25)), bands(h, [P.line(2, 15, 4, 15.25), P.line(20, 15.25, 22, 15)], 2)),
  sec: (h) => h.areaD(CAT),
});
{
  const bodyD = "M3 9.5c1.5 0 2.5 1 3.5 2C8 8 10 6 13 6c2.5 0 4.25 1.5 4.75 3.5L21 10.5l-3 1.25C17.5 16 14.5 19 10 19c-3 0-5-1.5-6-4Z";
  mk("bird", ["bird", "parrot", "pet bird", "鸟", "小鸟", "宠物鸟"], [P.d(bodyD), P.dot(14.5, 9.25, 0.7), P.d("M8 13.5c2 1.5 4.5 1.5 6.5 0"), P.line(9, 19, 8, 21.5), P.line(12, 18.75, 12, 21.5)], {
    fill: (h) => h.union(h.sub(h.union(h.areaD(bodyD), h.band(P.d(bodyD), 2.5)), h.disc(14.5, 9.25, 1), h.band(P.d("M8 13.5c2 1.5 4.5 1.5 6.5 0"), 1.5)), bands(h, [P.line(9, 19, 8, 21.5), P.line(12, 18.75, 12, 21.5)])),
    sec: (h) => h.areaD(bodyD),
  });
}
const fishD = "M2.5 12c2.5-3.5 6-5.5 9.5-5.5 3.5 0 6 2 7.5 3.5L22 7.5v9L19.5 14c-1.5 1.5-4 3.5-7.5 3.5-3.5 0-7-2-9.5-5.5Z";
const fish = mk("fish", ["fish", "goldfish", "pet fish", "鱼", "金鱼", "观赏鱼"], [P.d(fishD), P.dot(7, 11, 0.7), P.d("M13 8.5c1 2.25 1 4.75 0 7")], {
  fill: (h) => h.sub(h.union(h.areaD(fishD), h.band(P.d(fishD), 2.5)), h.disc(7, 11, 1), h.band(P.d("M13 8.5c1 2.25 1 4.75 0 7"), 1.5)),
  sec: (h) => h.areaD(fishD),
});
{
  const ears = [ell(9, 6.5, 1.75, 4.5, -10), ell(15, 6.5, 1.75, 4.5, 10)];
  const hd = ell(12, 15.5, 6, 5.5);
  mk("rabbit", ["rabbit", "bunny", "pet rabbit", "兔子", "小兔", "宠物兔"], [...ears, hd, P.dot(9.75, 15, 0.7), P.dot(14.25, 15, 0.7)], {
    fill: (h) => h.sub(h.union(...ears.map((e) => h.union(h.area(e), h.band(e, 2.5))), h.area(hd), h.band(hd, 2.5)), h.disc(9.75, 15, 1), h.disc(14.25, 15, 1)),
    sec: (h) => h.area(hd),
  });
}
{
  const body = P.d("M3 17c0-5.5 4-9.5 9.5-9.5S21.5 11 21.5 15.5c0 2.5-1.5 4-4 4H5.5A2.5 2.5 0 0 1 3 17Z");
  const ear = P.circle(15, 7.5, 1.75);
  mk("hamster", ["hamster", "guinea pig", "rodent", "仓鼠", "小仓鼠", "宠物鼠"], [body, ear, P.dot(17.5, 12.5, 0.7), P.line(7, 19.5, 7, 21.5), P.line(15, 19.5, 15, 21.5)], {
    fill: (h) => h.union(h.sub(h.union(h.area(body), h.band(body, 2.5), h.disc(15, 7.5, 3)), h.disc(17.5, 12.5, 1)), bands(h, [P.line(7, 19.5, 7, 21.5), P.line(15, 19.5, 15, 21.5)])),
    sec: (h) => h.area(body),
  });
}
{
  const shell = P.d("M4 15.5a7 7 0 0 1 14 0Z");
  const pattern = [P.line(8, 10.5, 9.5, 15.5), P.line(14, 10.5, 12.5, 15.5)];
  const headD = P.circle(20, 13, 1.75);
  const legs = [P.line(6, 15.5, 5.5, 18.5), P.line(15.5, 15.5, 16, 18.5), P.line(2.5, 15.5, 21.5, 15.5)];
  mk("turtle", ["turtle", "tortoise", "pet turtle", "乌龟", "小乌龟", "龟"], [shell, ...pattern, headD, ...legs], { solid: [shell, headD], knock: pattern });
}
const dogHouse = (() => {
  const house = P.poly([[4.5, 21.5], [4.5, 11], [12, 5], [19.5, 11], [19.5, 21.5]], true);
  const door = P.d("M8.5 21.5v-4.5a3.5 3.5 0 0 1 7 0v4.5Z");
  const roof = [P.line(2.5, 11.5, 12, 3.5), P.line(12, 3.5, 21.5, 11.5)];
  return mk("dog-house", ["dog house", "kennel", "doghouse", "狗屋", "狗窝", "犬舍"], [house, door, ...roof], {
    fill: (h) => h.union(h.sub(h.union(h.area(house), h.band(house, 2.5)), h.areaD("M8.5 22.5v-5.5a3.5 3.5 0 0 1 7 0v5.5Z")), bands(h, roof)),
    sec: (h) => h.area(house),
  });
})();
alias("dog-house", "pet-house");
{
  const box = P.rect(3, 3, 11, 9, 1.5);
  const hole = P.circle(8.5, 7.5, 2.25);
  const post = P.line(8.5, 12, 8.5, 20);
  const wrap = [P.line(7, 14.5, 10, 14.5), P.line(7, 17, 10, 17)];
  const shelf = P.line(14, 9, 21, 9);
  const shelfPost = P.line(18, 9, 18, 20);
  const base = P.line(3, 21, 21, 21);
  mk("cat-house", ["cat house", "cat condo", "cat tree", "猫屋", "猫爬架", "猫窝"], [box, hole, post, ...wrap, shelf, shelfPost, base], {
    solid: [box],
    knock: [hole],
  });
}
{
  const rim = ell(12, 14, 9.5, 5.5);
  const cushion = ell(12, 14.5, 5.5, 2.5);
  mk("pet-bed", ["pet bed", "dog bed", "cat bed", "宠物床", "宠物窝", "狗床"], [rim, cushion], {
    fill: (h) => h.sub(h.union(h.area(rim), h.band(rim, 2.5)), h.band(cushion, 1.5)),
    sec: (h) => h.area(rim),
  });
}
const bowlD = "M2.5 12.5h19l-1.75 6.5a2 2 0 0 1-1.95 1.5H6.2a2 2 0 0 1-1.95-1.5Z";
const bowl = P.d(bowlD);
const petBowl = mk("pet-bowl", ["pet bowl", "dog bowl", "food bowl", "宠物碗", "狗碗", "猫碗"], [bowl, P.d("M5.5 12.5c0-2 1.5-3.5 3.25-3.5.75-1.5 2-2.5 3.25-2.5s2.5 1 3.25 2.5c1.75 0 3.25 1.5 3.25 3.5")], {
  solid: [bowl],
  sec: (h) => h.areaD(bowlD),
});
mk("water-bowl", ["water bowl", "pet water", "drinking bowl", "宠物水碗", "饮水碗", "水盆"], [bowl, P.d("M12 3c1.75 2 2.75 3.4 2.75 4.75a2.75 2.75 0 0 1-5.5 0C9.25 6.4 10.25 5 12 3Z")], {
  solid: [bowl, P.d("M12 3c1.75 2 2.75 3.4 2.75 4.75a2.75 2.75 0 0 1-5.5 0C9.25 6.4 10.25 5 12 3Z")],
});
{
  const bag = P.d("M5.5 6.5 7 2.5h10l1.5 4v13a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2Z");
  const fold = P.line(5.5, 6.5, 18.5, 6.5);
  const pawK = [P.circle(12, 15.25, 2), P.dot(9.25, 12, 0.75), P.dot(12, 10.75, 0.75), P.dot(14.75, 12, 0.75)];
  mk("pet-food", ["pet food", "dog food", "kibble", "宠物粮", "狗粮", "猫粮"], [bag, fold, ...pawK], {
    fill: (h) => h.sub(h.union(h.area(bag), h.band(bag, 2.5)), h.band(fold, 1.5), h.disc(12, 15.25, 2), h.disc(9.25, 12, 0.9), h.disc(12, 10.75, 0.9), h.disc(14.75, 12, 0.9)),
    sec: (h) => h.area(bag),
  });
}
const feeder = (() => {
  const hopper = P.rect(6, 2.5, 12, 11, 2);
  const level = P.line(8.5, 9, 15.5, 9);
  const base = P.d("M3 13.5h18v5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z");
  const dish = P.d("M7.5 16.5h9");
  return mk("pet-feeder", ["pet feeder", "food dispenser", "automatic feeder", "宠物喂食器", "自动喂食器", "喂食机"], [hopper, level, base, dish], {
    solid: [hopper, base],
    knock: [level, dish],
  });
})();
badge(feeder, G.wifi, { name: "smart-feeder", tags: ["smart feeder", "wifi pet feeder", "app feeder", "智能喂食器", "智能喂食机", "远程喂食"] });
{
  const bowl = P.d("M3 15h18l-1.5 5a2 2 0 0 1-2 1.5h-11a2 2 0 0 1-2-1.5Z");
  const pump = P.d("M17.5 15V7.5h-5");
  const spout = P.d("M12.5 7.5c-2.5 0-4 1.5-4 3.5");
  const stream = P.d("M8.5 11v3");
  const ripple = P.d("M7 17c3 1 7 1 10 0");
  mk("pet-fountain", ["pet fountain", "water fountain", "drinking fountain", "宠物饮水机", "猫咪饮水机", "循环饮水器"], [bowl, pump, spout, stream, ripple], {
    solid: [bowl],
    knock: [ripple],
    sec: (h) => h.area(bowl),
  });
}
{
  const tray = P.d("M2.5 12h19l-1.5 7.5a2 2 0 0 1-2 1.5H6a2 2 0 0 1-2-1.5Z");
  const grains = [P.dot(7, 9.5, 0.75), P.dot(10.5, 8.5, 0.75), P.dot(14, 9.5, 0.75), P.dot(17, 8.5, 0.75)];
  const rim = P.line(2.5, 15, 21.5, 15);
  mk("litter-box", ["litter box", "litter tray", "cat toilet", "猫砂盆", "猫厕所", "猫砂盒"], [tray, rim, ...grains], { solid: [tray], knock: [rim] });
}
{
  const scoop = P.d("M3 6h10v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z");
  const holes = [P.dot(6, 9.5, 0.7), P.dot(10, 9.5, 0.7), P.dot(8, 13, 0.7)];
  const handle = P.line(13, 9, 21, 6);
  const grains = [P.dot(15, 17, 0.75), P.dot(18.5, 18.5, 0.75), P.dot(16, 20.75, 0.75), P.dot(19.75, 15.25, 0.6)];
  mk("cat-litter", ["cat litter", "litter scoop", "clumping litter", "猫砂", "猫砂铲", "猫沙"], [scoop, ...holes, handle, ...grains], {
    fill: (h) => h.union(h.sub(h.union(h.area(scoop), h.band(scoop, 2.5)), h.union(holes.map((d) => h.disc(d.x, d.y, 0.85)))), h.band(handle, 2.5), h.union(grains.map((d) => h.disc(d.x, d.y, d.r + 0.4)))),
    sec: (h) => h.area(scoop),
  });
}
{
  const bone = T("M7 9.5a2.5 2.5 0 1 1 2-4 2.5 2.5 0 1 1 3.5 3l6 6a2.5 2.5 0 1 1 3 3.5 2.5 2.5 0 1 1-4 2Z", { dx: -2.25, dy: -2.25 });
  mk("pet-toy", ["pet toy", "chew toy", "dog bone", "宠物玩具", "磨牙棒", "狗骨头"], [bone], { solid: [bone] });
}
{
  const ball = P.circle(12, 12, 9);
  const seams = [P.d("M4.5 7c3 2.5 3 7.5 0 10"), P.d("M19.5 7c-3 2.5-3 7.5 0 10")];
  mk("ball-pet", ["pet ball", "tennis ball", "fetch ball", "宠物球", "狗狗玩具球", "抛接球"], [ball, ...seams], { solid: [ball], knock: seams });
}
{
  const loop = P.d("M4.5 9.5a3.5 3.5 0 1 1 5-4.5");
  const line = P.d("M9.5 5c2 4 4 8.5 6.5 11");
  const clip = [P.rect(15, 15.5, 3, 4, 1), P.circle(18.5, 21, 1)];
  mk("leash", ["leash", "dog lead", "pet leash", "牵引绳", "狗绳", "遛狗绳"], [loop, P.line(4.5, 9.5, 9.5, 5), line, ...clip], { solid: [clip[0]] });
}
{
  const band = ell(12, 9, 8.5, 4);
  const inner = ell(12, 8.5, 6, 2.25);
  const ring = P.line(12, 13, 12, 14.5);
  const tag = P.circle(12, 17.5, 3);
  mk("collar", ["collar", "pet collar", "dog collar", "项圈", "宠物项圈", "狗项圈"], [band, ring, tag, P.dot(12, 17.5, 0.75)], {
    fill: (h) => h.union(h.sub(h.union(h.area(band), h.band(band, 2.5)), h.area(inner)), h.band(ring, 2.5), h.sub(h.disc(12, 17.5, 4.25), h.disc(12, 17.5, 1))),
    sec: (h) => h.disc(12, 17.5, 3),
  });
}
{
  const neck = P.d("M8.5 5.5a3.5 2.75 0 0 1 7 0");
  const straps = [P.line(8.5, 5.5, 6, 19), P.line(15.5, 5.5, 18, 19), P.line(6, 13, 18, 13)];
  const chest = [P.line(8.5, 5.5, 12, 13), P.line(15.5, 5.5, 12, 13)];
  const buckle = P.rect(10.25, 11.25, 3.5, 3.5, 0.75);
  const ringD = P.circle(12, 4, 1.25);
  mk("harness", ["harness", "dog harness", "pet harness", "胸背带", "宠物背带", "狗背带"], [neck, ...straps, ...chest, buckle, ringD], {
    solid: [buckle],
    sec: (h) => h.area(buckle),
  });
}
badge(homeCam, G.paw, { name: "pet-camera", tags: ["pet camera", "pet cam", "treat camera", "宠物摄像头", "宠物监控", "看宠摄像头"] });
{
  const door = P.rect(4, 2.5, 16, 19, 1.5);
  const flap = P.rect(8, 13, 8, 8.5, 2);
  const hinge = P.line(8, 14.5, 16, 14.5);
  mk("pet-door", ["pet door", "dog door", "cat flap", "宠物门", "猫门", "狗门"], [door, flap, hinge, P.circle(16.5, 9, 0.75)], {
    fill: (h) => h.sub(h.rrect(3, 1.5, 18, 21, 2.5), h.band(flap, 1.5), h.disc(16.5, 9, 1)),
    sec: (h) => h.rrect(8, 13, 8, 8.5, 2),
  });
}
{
  const top = P.rect(5, 2.5, 14, 4, 1.5);
  const post = P.rect(9.5, 6.5, 5, 12, 0.5);
  const rope = [P.line(9.5, 9.5, 14.5, 9.5), P.line(9.5, 12.5, 14.5, 12.5), P.line(9.5, 15.5, 14.5, 15.5)];
  const base = P.rect(3, 18.5, 18, 3, 1);
  mk("scratching-post", ["scratching post", "cat scratcher", "sisal post", "猫抓柱", "猫抓板", "剑麻柱"], [top, post, ...rope, base], {
    solid: [top, post, base],
    knock: rope,
  });
}
{
  const tank = P.rect(2.5, 4, 19, 15, 1.5);
  const fishS = tfAll([P.d(fishD)], { s: 0.42, at: [12, 12], dx: 1.5, dy: -1 })[0];
  const weed = [P.d("M6 19c-1-2 1-3 0-5s1-3 0-4.5"), P.d("M18.5 19c1-2-1-3 0-5")];
  const bubbles = [P.circle(7.5, 7, 0.9)];
  const stand = P.line(2.5, 21.5, 21.5, 21.5);
  mk("aquarium", ["aquarium", "fish tank", "tank", "水族箱", "鱼缸", "观赏鱼缸"], [tank, fishS, ...weed, ...bubbles, stand], { sec: (h) => h.rrect(2.5, 4, 19, 15, 1.5) });
}
alias("aquarium", "fish-tank");
{
  const dome = P.d("M4.5 19V10.5a7.5 7.5 0 0 1 15 0V19");
  const bars = [P.line(9.5, 4, 9.5, 19), P.line(14.5, 4, 14.5, 19)];
  const hook = P.circle(12, 2.5, 0.01);
  const base = P.rect(3, 19, 18, 2.5, 1);
  const perch = P.line(4.5, 13.5, 19.5, 13.5);
  mk("cage", ["cage", "bird cage", "pet cage", "笼子", "鸟笼", "宠物笼"], [dome, ...bars, perch, base, P.line(12, 1.75, 12, 3)], { solid: [base], sec: (h) => h.areaD("M4.5 19V10.5a7.5 7.5 0 0 1 15 0V19Z") });
}
badge(paw, G.sparkle, { name: "pet-cleaning", tags: ["pet cleaning", "pet hygiene", "clean up", "宠物清洁", "宠物卫生", "清理宠物"] });
{
  const headB = P.rect(3, 3, 12, 8, 2);
  const bristles = [6, 9, 12].flatMap((x) => [P.dot(x, 6, 0.7), P.dot(x, 8.5, 0.7)]);
  const handle = P.line(12, 11, 20, 19.5);
  mk("pet-grooming", ["pet grooming", "slicker brush", "pet salon", "宠物美容", "宠物梳", "宠物护理"], [headB, ...bristles, handle], {
    fill: (h) => h.union(h.sub(h.rrect(2, 2, 14, 10, 3), h.union(bristles.map((d) => h.disc(d.x, d.y, 0.9)))), h.band(handle, 3)),
    sec: (h) => h.rrect(3, 3, 12, 8, 2),
  });
}
badge(
  { stroke: [...tub, P.circle(7.5, 6.5, 1.75), P.circle(12, 4.5, 1.25)], fill: (h) => h.union(h.area(tub[0]), h.band(tub[0], 2.5), h.band(tub[1], 2.5), bands(h, [P.circle(7.5, 6.5, 1.75), P.circle(12, 4.5, 1.25)])), secondary: (h) => h.area(tub[0]) },
  G.paw,
  { name: "pet-bath", tags: ["pet bath", "dog bath", "pet wash", "宠物洗澡", "宠物浴盆", "洗狗"] },
);
badge(paw, "heart", { name: "pet", tags: ["pet", "pets", "pet lover", "宠物", "萌宠", "爱宠"] });

module.exports = { defs, aliases };
