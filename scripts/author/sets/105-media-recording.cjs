// Set 105: media-icon-library §24 Recording, §25 Capture, §26 Broadcast, §27 Streaming Tech,
// §28 Analytics. Variants are a base + badge / mark; synonyms are aliases.
const { P, h: H, rpolyD, clipPrims, withBadge, withSlash } = require("../lib.cjs");
const core = require("../icons.cjs");

const MEDIA = ["media"];
const coreDefs = Array.isArray(core) ? core : core.defs;
const pool = [
  coreDefs,
  ...[
    "./10-navigation.cjs",
    "./20-actions.cjs",
    "./30-user-notification.cjs",
    "./61-comm-content.cjs",
    "./70-commerce.cjs",
    "./82-cloud-network.cjs",
    "./90-media-device.cjs",
  ].map((f) => require(f).defs),
].flat();
const base = (name) => {
  const d = pool.find((x) => x.name === name);
  if (!d) throw new Error(`missing base ${name}`);
  return d;
};

const defs = [];
const add = (def) => {
  // Bases come from system sets; variants drawn here are media icons.
  const full = { ...def, categories: MEDIA };
  defs.push(full);
  return full;
};
const bands = (h, prims, w = 2.75) => h.union(prims.map((p) => h.band(p, w)));
/** Rounded polygon grown by `g` (fill silhouettes). */
const grown = (h, pts, r, g = 0.75) => h.union(h.areaD(rpolyD(pts, r)), h.band(P.poly(pts, true), g * 2));
/** Line-glyph def: fill is the strokes at a heavier width. */
const glyph = (stroke, secondary, w = 2.75) => ({ stroke, fill: (h) => bands(h, stroke, w), secondary });

/** Base + a custom mark in the badge zone (bottom-right), for marks the standard badges lack. */
function withMark(def, mark, overrides) {
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(def.stroke, knock), ...mark.stroke];
  knock.remove();
  return {
    ...def,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(def.fill(h), h.disc(18, 18, 6)), mark.fill ? mark.fill(h) : bands(h, mark.stroke, 2.5)),
    secondary: (h) => h.sub(def.secondary(h), h.disc(18, 18, 5.5)),
  };
}
const MARK = {
  // Recording dot: ring + center, solid in fill.
  rec: { stroke: [P.circle(18, 18, 3), P.circle(18, 18, 0.75)], fill: (h) => h.disc(18, 18, 4) },
  // Mini screenshot brackets around a dot.
  bracket: {
    stroke: [
      P.d("M14.5 17.5v-3h3"),
      P.d("M21.5 18.5v3h-3"),
    ],
  },
  eye: {
    stroke: [P.d("M14.25 18s1.4-2.75 3.75-2.75 3.75 2.75 3.75 2.75-1.4 2.75-3.75 2.75-3.75-2.75-3.75-2.75Z"), P.dot(18, 18, 0.4)],
    fill: (h) => h.sub(h.union(h.areaD("M14.25 18s1.4-2.75 3.75-2.75 3.75 2.75 3.75 2.75-1.4 2.75-3.75 2.75-3.75-2.75-3.75-2.75Z"), h.band(P.d("M14.25 18s1.4-2.75 3.75-2.75 3.75 2.75 3.75 2.75-1.4 2.75-3.75 2.75-3.75-2.75-3.75-2.75Z"), 2)), h.disc(18, 18, 0.9)),
  },
  eyeOff: {
    stroke: [P.d("M14.25 18s1.4-2.75 3.75-2.75 3.75 2.75 3.75 2.75-1.4 2.75-3.75 2.75-3.75-2.75-3.75-2.75Z"), P.line(14.5, 21.5, 21.5, 14.5)],
  },
  bars: { stroke: [P.line(15.25, 21.25, 15.25, 18.5), P.line(18, 21.25, 18, 14.75), P.line(20.75, 21.25, 20.75, 17)] },
  trend: { stroke: [P.poly([[14.5, 21], [17, 18.25], [18.5, 19.75], [21.5, 16]]), P.poly([[19.25, 15.75], [21.5, 16], [21.5, 18.25]])] },
  bell: { stroke: [P.d("M15 20h6l-.9-1.2V17a2.1 2.1 0 0 0-4.2 0v1.8Z"), P.line(17.4, 21.75, 18.6, 21.75)] },
  equals: { stroke: [P.line(15, 16.5, 21, 16.5), P.line(15, 19.75, 21, 19.75)] },
  auto: { stroke: [P.poly([[15.25, 21.25], [18, 14.75], [20.75, 21.25]]), P.line(16.4, 18.75, 19.6, 18.75)] },
  live: { stroke: [P.dot(18, 18, 0.9), P.d("M15.75 15.75a3.2 3.2 0 0 0 0 4.5"), P.d("M20.25 15.75a3.2 3.2 0 0 1 0 4.5")] },
};

// Shared bases ---------------------------------------------------------------
const host = base("host");
const appWindow = base("app-window");
const videoCall = base("video-call");
const microphone = base("microphone");
const speaker = base("speaker");
const video = base("video");
const film = base("film");
const tv = base("tv");
const eye = base("eye");
const user = base("user");
const users = base("users");
const clock = base("clock");
const server = base("server");
const domain = base("domain");
const smartphone = base("smartphone");
const news = base("news");
const broadcast = base("broadcast");
const signal = base("signal");
const pkg = base("package");

/** A glyph inside a 9-radius ring (record family): fill knocks the glyph out of a solid disc. */
const ringed = (inner, secondary) => ({
  stroke: [P.circle(12, 12, 9), ...inner],
  fill: (h) => h.sub(h.disc(12, 12, 10), bands(h, inner, 1.75)),
  secondary: secondary ?? ((h) => h.disc(12, 12, 9)),
});

const corners = [
  P.d("M3.5 8V5.5a2 2 0 0 1 2-2H8"),
  P.d("M16 3.5h2.5a2 2 0 0 1 2 2V8"),
  P.d("M20.5 16v2.5a2 2 0 0 1-2 2H16"),
  P.d("M8 20.5H5.5a2 2 0 0 1-2-2V16"),
];
// Dashed selection region: corners + mid dashes.
const region = glyph(
  [
    P.d("M3.5 7V3.5H7"),
    P.d("M17 3.5h3.5V7"),
    P.d("M20.5 17v3.5H17"),
    P.d("M7 20.5H3.5V17"),
    P.line(10.5, 3.5, 13.5, 3.5),
    P.line(20.5, 10.5, 20.5, 13.5),
    P.line(10.5, 20.5, 13.5, 20.5),
    P.line(3.5, 10.5, 3.5, 13.5),
  ],
  (h) => h.rrect(3.5, 3.5, 17, 17, 0.5),
);

// =====================================================================
// §24 Recording
// =====================================================================
const rec = add({
  name: "recording",
  tags: ["recording", "record", "rec", "start recording", "录制", "录制中", "开始录制"],
  ...ringed([P.circle(12, 12, 3.75)], (h) => h.disc(12, 12, 3.75)),
  fill: (h) => h.union(h.sub(h.disc(12, 12, 10), h.disc(12, 12, 7)), h.disc(12, 12, 5.25)),
  aliases: ["record-start"],
});
add({ name: "record-stop", tags: ["stop recording", "end recording", "停止录制", "结束录制"], ...ringed([P.rect(9, 9, 6, 6, 1.25)]) });
add(withBadge(rec, "arrow-right", { name: "record-resume", tags: ["resume recording", "continue recording", "继续录制", "恢复录制"] }));
add(withBadge(rec, "check", { name: "recording-saved", tags: ["recording saved", "saved", "录制已保存", "保存录制"] }));
add(withBadge(rec, "alert", { name: "recording-failed", tags: ["recording failed", "record error", "录制失败", "录制错误"] }));
add(withBadge(rec, "clock", { name: "record-timer", tags: ["record timer", "scheduled recording", "定时录制", "录制计时"] }));
add({
  name: "record-countdown",
  tags: ["countdown", "record countdown", "3 2 1", "倒计时", "录制倒计时"],
  stroke: [P.d("M12 3a9 9 0 1 1-9 9"), P.dot(3.75, 7.5, 0.4), P.dot(7.5, 3.75, 0.4), P.circle(12, 12, 3.5)],
  fill: (h) => h.union(h.bandD("M12 3a9 9 0 1 1-9 9", 2.75), h.disc(3.75, 7.5, 1.6), h.disc(7.5, 3.75, 1.6), h.disc(12, 12, 4.75)),
  secondary: (h) => h.disc(12, 12, 9),
});
add(withMark(microphone, MARK.rec, { name: "record-audio", tags: ["record audio", "voice recording", "录音", "录制音频"], aliases: ["record-mic"] }));
add(withMark(videoCall, MARK.rec, { name: "record-video", tags: ["record video", "camera recording", "录像", "录制视频"], aliases: ["record-camera", "capture-camera"] }));
add(withMark(host, MARK.rec, { name: "record-screen", tags: ["screen recording", "record screen", "录屏", "屏幕录制"], aliases: ["capture-screen", "capture-display"] }));
add(withMark(appWindow, MARK.rec, { name: "record-window", tags: ["record window", "window capture", "窗口录制", "录制窗口"], aliases: ["capture-window"] }));
add(withMark(region, MARK.rec, { name: "record-region", tags: ["record region", "area recording", "区域录制", "录制区域"], aliases: ["capture-region"] }));
add(withMark(speaker, MARK.rec, { name: "record-system-audio", tags: ["system audio", "record sound", "系统声音", "录制系统音频"] }));
{
  const arc = "M3.5 12a8.5 8.5 0 1 0 2.75-6.25";
  const head = [[6.75, 2.25], [6.25, 5.75], [2.75, 5.75]];
  const loop = { stroke: [P.d(arc), P.poly(head)], fill: (h) => h.union(h.bandD(arc, 2.75), h.band(P.poly(head), 2.75)) };
  add({
    name: "retake",
    tags: ["retake", "re-record", "redo take", "重录", "重拍"],
    stroke: [...loop.stroke, P.circle(12, 12, 3)],
    fill: (h) => h.union(loop.fill(h), h.disc(12, 12, 4.25)),
    secondary: (h) => h.disc(12, 12, 3),
  });
  const tri = [[10.5, 9], [15, 12], [10.5, 15]];
  add({
    name: "replays",
    tags: ["replays", "replay count", "rewatch", "重播次数", "重播"],
    stroke: [...loop.stroke, P.d(rpolyD(tri, 0.75))],
    fill: (h) => h.union(loop.fill(h), grown(h, tri, 0.75, 0.6)),
    secondary: (h) => h.areaD(rpolyD(tri, 0.75)),
  });
}
add(
  withMark(
    {
      stroke: [P.rect(4.5, 2.5, 15, 19, 2.5), P.line(8, 7, 16, 7), P.line(8, 11, 13.5, 11)],
      fill: (h) => h.sub(h.rrect(3.75, 1.75, 16.5, 20.5, 3.25), bands(h, [P.line(8, 7, 16, 7), P.line(8, 11, 13.5, 11)], 1.75)),
      secondary: (h) => h.rrect(4.5, 2.5, 15, 19, 2.5),
    },
    MARK.rec,
    { name: "memo-record", tags: ["voice memo", "memo", "note recording", "语音备忘", "备忘录音"] },
  ),
);
{
  const back = P.d("M6.5 7.5V5.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-3");
  add({
    name: "background-record",
    tags: ["background recording", "record in background", "后台录制"],
    stroke: [back, P.rect(2.5, 7.5, 14, 13, 2.5), P.circle(9.5, 14, 2.5)],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 6.75, 15.5, 14.5, 3.25), h.band(P.circle(9.5, 14, 2.5), 1.5)), h.disc(9.5, 14, 1.5), h.bandD("M6.5 7.5V5.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-3", 2.75)),
    secondary: (h) => h.rrect(2.5, 7.5, 14, 13, 2.5),
  });
}
add(
  withMark(
    glyph([P.line(3.5, 6, 15.5, 6), P.line(3.5, 12, 14, 12), P.line(3.5, 18, 10, 18), P.line(19.5, 6, 20.5, 6)], (h) => h.rrect(3.5, 10.5, 10.5, 3, 1.5)),
    MARK.rec,
    { name: "multitrack-record", tags: ["multitrack", "multi-track recording", "多轨录制", "多轨"] },
  ),
);
{
  const ringAt = (cx) => [P.circle(cx, 12, 5.5), P.circle(cx, 12, 2)];
  const ringFill = (h, cx) => h.union(h.sub(h.disc(cx, 12, 6.5), h.disc(cx, 12, 3.75)), h.disc(cx, 12, 2.6));
  add({
    name: "punch-in",
    tags: ["punch in", "start overdub", "插入录制", "补录开始"],
    stroke: [P.line(2.5, 12, 8.5, 12), P.poly([[6, 9.5], [8.5, 12], [6, 14.5]]), ...ringAt(16)],
    fill: (h) => h.union(bands(h, [P.line(2.5, 12, 8.5, 12), P.poly([[6, 9.5], [8.5, 12], [6, 14.5]])]), ringFill(h, 16)),
    secondary: (h) => h.disc(16, 12, 5.5),
  });
  add({
    name: "punch-out",
    tags: ["punch out", "end overdub", "退出录制", "补录结束"],
    stroke: [...ringAt(8), P.line(15.5, 12, 21.5, 12), P.poly([[19, 9.5], [21.5, 12], [19, 14.5]])],
    fill: (h) => h.union(ringFill(h, 8), bands(h, [P.line(15.5, 12, 21.5, 12), P.poly([[19, 9.5], [21.5, 12], [19, 14.5]])])),
    secondary: (h) => h.disc(8, 12, 5.5),
  });
}
// Headphones (listening / monitoring).
const headphones = (() => {
  const hb = "M3.5 17v-4a8.5 8.5 0 0 1 17 0v4";
  const cups = [P.rect(3.5, 13.5, 4.5, 7, 1.5), P.rect(16, 13.5, 4.5, 7, 1.5)];
  return add({
    name: "listeners",
    tags: ["listeners", "audience", "headphones", "listen", "听众", "收听人数", "耳机"],
    stroke: [P.d(hb), ...cups],
    fill: (h) => h.union(h.bandD(hb, 2.75), h.rrect(2.75, 12.75, 6, 8.5, 2.25), h.rrect(15.25, 12.75, 6, 8.5, 2.25)),
    secondary: (h) => h.union(h.rrect(3.5, 13.5, 4.5, 7, 1.5), h.rrect(16, 13.5, 4.5, 7, 1.5)),
  });
})();
add(withBadge(headphones, "arrow-down", { name: "monitor-input", tags: ["input monitoring", "monitor input", "耳返", "输入监听"] }));
add(withBadge(headphones, "clock", { name: "listen-time", tags: ["listen time", "listening time", "收听时长"] }));
add({
  name: "input-level",
  tags: ["input level", "level meter", "vu meter", "输入电平", "电平表"],
  stroke: [P.rect(4.5, 3, 5.5, 18, 1.75), P.rect(14, 3, 5.5, 18, 1.75), P.line(7.25, 10.5, 7.25, 18), P.line(16.75, 14, 16.75, 18)],
  fill: (h) => h.union(h.sub(h.rrect(3.75, 2.25, 7, 19.5, 2.5), h.rrect(5.75, 4.25, 3, 4.5, 0.5)), h.sub(h.rrect(13.25, 2.25, 7, 19.5, 2.5), h.rrect(15.25, 4.25, 3, 8, 0.5))),
  secondary: (h) => h.union(h.rrect(4.5, 3, 5.5, 18, 1.75), h.rrect(14, 3, 5.5, 18, 1.75)),
});
const arm = add({
  name: "arm-track",
  tags: ["arm track", "record arm", "record enable", "轨道预备录音", "录音预备"],
  stroke: [P.rect(3, 3, 18, 18, 4), P.circle(12, 12, 4)],
  fill: (h) => h.union(h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 4.75), h.disc(12, 12, 6)), h.disc(12, 12, 4.5)),
  secondary: (h) => h.disc(12, 12, 4),
});
add(withSlash(arm, { name: "disarm-track", tags: ["disarm track", "record disable", "取消预备录音"] }));

// =====================================================================
// §25 Capture
// =====================================================================
const controller = (() => {
  const body = "M7.25 6.5h9.5a4.5 4.5 0 0 1 4.4 3.55l1.05 5a2.6 2.6 0 0 1-4.5 2.25L15.5 15h-7l-2.2 2.3a2.6 2.6 0 0 1-4.5-2.25l1.05-5A4.5 4.5 0 0 1 7.25 6.5Z";
  const pad = [P.line(7.75, 9.25, 7.75, 12.25), P.line(6.25, 10.75, 9.25, 10.75)];
  return {
    stroke: [P.d(body), ...pad, P.dot(15.5, 9.75, 0.5), P.dot(17.25, 11.75, 0.5)],
    fill: (h) => h.sub(h.union(h.areaD(body), h.bandD(body, 1.5)), bands(h, pad, 1.75), h.disc(15.5, 9.75, 1.1), h.disc(17.25, 11.75, 1.1)),
    secondary: (h) => h.areaD(body),
  };
})();
add(withMark(controller, MARK.rec, { name: "capture-game", tags: ["game capture", "record gameplay", "游戏采集", "游戏录制"] }));
add(withMark(smartphone, MARK.rec, { name: "capture-device", tags: ["device capture", "phone recording", "设备采集", "手机录屏"] }));
const browser = (() => {
  const globe = [P.circle(12, 15.25, 4), P.d("M12 11.25c-1.7 2.2-1.7 5.8 0 8 1.7-2.2 1.7-5.8 0-8Z"), P.line(8, 15.25, 16, 15.25)];
  return {
    stroke: [...appWindow.stroke, ...globe],
    fill: (h) => h.sub(appWindow.fill(h), bands(h, globe, 1.5)),
    secondary: appWindow.secondary,
  };
})();
add(withMark(browser, MARK.rec, { name: "capture-browser", tags: ["browser capture", "tab recording", "浏览器采集", "网页录制"] }));
add({
  name: "screenshot",
  tags: ["screenshot", "screen capture", "snap", "截图", "截屏"],
  stroke: [...corners, P.poly([[7, 16.5], [10, 12.5], [12.5, 15], [14, 13.5], [17, 16.5]]), P.circle(15, 8.75, 1.25)],
  fill: (h) => h.union(bands(h, corners), h.sub(h.rrect(6, 6, 12, 12, 1.5), h.band(P.poly([[7, 16.5], [10, 12.5], [12.5, 15], [14, 13.5], [17, 16.5]]), 1.5), h.disc(15, 8.75, 1.4))),
  secondary: (h) => h.rrect(6, 6, 12, 12, 1.5),
});
add(withMark(host, MARK.bracket, { name: "screenshot-full", tags: ["full screenshot", "fullscreen capture", "全屏截图"] }));
add(withMark(appWindow, MARK.bracket, { name: "screenshot-window", tags: ["window screenshot", "窗口截图"] }));
add(withMark(region, MARK.bracket, { name: "screenshot-region", tags: ["region screenshot", "area screenshot", "区域截图", "选区截图"] }));
add(withMark(film, MARK.bracket, { name: "frame-grab", tags: ["frame grab", "grab frame", "still frame", "抓帧", "截取帧"] }));
add(withBadge(video, "arrow-down", { name: "ingest-media", tags: ["ingest", "media ingest", "import footage", "素材导入", "媒体入库"] }));

// Physical inputs: connector with an arrow coming in.
{
  const arrow = [P.line(12, 2.5, 12, 9), P.poly([[8.75, 6], [12, 9.25], [15.25, 6]])];
  const input = (name, tags, connector, connectorFill, secondary) =>
    add({
      name,
      tags,
      stroke: [...arrow, ...connector],
      fill: (h) => h.union(bands(h, arrow), connectorFill(h)),
      secondary,
    });
  const hdmi = [[3, 12.5], [21, 12.5], [21, 16], [18, 19.5], [6, 19.5], [3, 16]];
  input(
    "hdmi-input",
    ["hdmi", "hdmi in", "video input", "HDMI 输入", "高清接口"],
    [P.d(rpolyD(hdmi, 1)), P.line(7, 16, 17, 16)],
    (h) => h.sub(grown(h, hdmi, 1), h.band(P.line(7, 16, 17, 16), 1.75)),
    (h) => h.areaD(rpolyD(hdmi, 1)),
  );
  input(
    "sdi-input",
    ["sdi", "bnc", "sdi in", "SDI 输入", "BNC 接口"],
    [P.circle(12, 16, 4.5), P.circle(12, 16, 1.25), P.line(4.5, 16, 7.5, 16), P.line(16.5, 16, 19.5, 16)],
    (h) => h.union(h.sub(h.disc(12, 16, 5.5), h.disc(12, 16, 2.75)), h.disc(12, 16, 1.75), bands(h, [P.line(4, 16, 7.5, 16), P.line(16.5, 16, 20, 16)])),
    (h) => h.disc(12, 16, 4.5),
  );
  const jack = [[4, 12.5], [20, 12.5], [20, 19], [15.5, 19], [15.5, 21], [8.5, 21], [8.5, 19], [4, 19]];
  const pins = [P.line(8, 12.5, 8, 14.5), P.line(10.67, 12.5, 10.67, 14.5), P.line(13.33, 12.5, 13.33, 14.5), P.line(16, 12.5, 16, 14.5)];
  input(
    "ndi-input",
    ["ndi", "ip video", "network video input", "NDI 输入", "网络视频输入"],
    [P.d(rpolyD(jack, 1)), ...pins],
    (h) => h.sub(grown(h, jack, 1), bands(h, pins, 1.5)),
    (h) => h.areaD(rpolyD(jack, 1)),
  );
  const slots = [P.line(8.5, 16.25, 10, 16.25), P.line(14, 16.25, 15.5, 16.25)];
  input(
    "usb-input",
    ["usb", "usb in", "usb capture", "USB 输入", "USB 采集"],
    [P.rect(4.5, 12.5, 15, 7.5, 1.5), ...slots],
    (h) => h.sub(h.rrect(3.75, 11.75, 16.5, 9, 2.25), bands(h, slots, 1.75)),
    (h) => h.rrect(4.5, 12.5, 15, 7.5, 1.5),
  );
  const prongs = [P.line(9.5, 18, 9.5, 21.5), P.line(14.5, 18, 14.5, 21.5)];
  input(
    "device-input",
    ["device input", "external device", "plug in", "设备输入", "外接设备"],
    [P.rect(6.5, 12, 11, 6, 2), ...prongs],
    (h) => h.union(h.rrect(5.75, 11.25, 12.5, 7.5, 2.75), bands(h, prongs)),
    (h) => h.rrect(6.5, 12, 11, 6, 2),
  );
}

// Sources (OBS-style scene sources).
add({
  name: "text-source",
  tags: ["text source", "text layer", "title", "文本源", "文字源"],
  stroke: [P.rect(2.5, 3.5, 19, 17, 2.5), P.line(8, 8.5, 16, 8.5), P.line(12, 8.5, 12, 16.5)],
  fill: (h) => h.sub(h.rrect(1.75, 2.75, 20.5, 18.5, 3.25), bands(h, [P.line(8, 8.5, 16, 8.5), P.line(12, 8.5, 12, 16.5)], 2)),
  secondary: (h) => h.rrect(2.5, 3.5, 19, 17, 2.5),
});
const scene = add({
  name: "scene-source",
  tags: ["scene", "scene source", "composition", "场景", "场景源"],
  stroke: [P.d("M6.5 9.5V5.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-2"), P.rect(2.5, 9.5, 15, 11, 2)],
  fill: (h) => h.union(h.bandD("M6.5 9.5V5.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-2", 2.75), h.rrect(1.75, 8.75, 16.5, 12.5, 2.75)),
  secondary: (h) => h.rrect(2.5, 9.5, 15, 11, 2),
});
add({ stroke: browser.stroke, fill: browser.fill, secondary: browser.secondary, name: "browser-source", tags: ["browser source", "web source", "浏览器源", "网页源"] });
add(withBadge(scene, "plus", { name: "source-add", tags: ["add source", "新增源", "添加源"] }));
add(withBadge(scene, "minus", { name: "source-remove", tags: ["remove source", "删除源", "移除源"] }));
add(withMark(scene, MARK.eyeOff, { name: "source-hide", tags: ["hide source", "隐藏源"] }));
add(withMark(scene, MARK.eye, { name: "source-show", tags: ["show source", "显示源"] }));
add(withBadge(scene, "lock", { name: "source-lock", tags: ["lock source", "锁定源"] }));

// =====================================================================
// §26 Broadcast
// =====================================================================
{
  const arcs = [P.d("M8.5 9.5a3.5 3.5 0 0 0 0 5"), P.d("M15.5 9.5a3.5 3.5 0 0 1 0 5")];
  const onAir = add({
    name: "on-air",
    tags: ["on air", "live sign", "broadcasting", "播出中", "直播中"],
    stroke: [P.rect(2.5, 6, 19, 12, 3), P.circle(12, 12, 1.5), ...arcs],
    fill: (h) => h.sub(h.rrect(1.75, 5.25, 20.5, 13.5, 3.75), bands(h, arcs, 1.75), h.band(P.circle(12, 12, 1.5), 1.5)),
    secondary: (h) => h.rrect(2.5, 6, 19, 12, 3),
  });
  add(withSlash(onAir, { name: "off-air", tags: ["off air", "not broadcasting", "停播", "未播出"] }));
}
add(withMark(broadcast, MARK.rec, { name: "broadcast-recorded", tags: ["recorded broadcast", "rebroadcast", "录播", "录制节目"] }));
const antenna = (() => {
  const arcs = [P.d("M8.75 4a4.5 4.5 0 0 0 0 6"), P.d("M15.25 4a4.5 4.5 0 0 1 0 6"), P.d("M5.75 1.75a8 8 0 0 0 0 10.5"), P.d("M18.25 1.75a8 8 0 0 1 0 10.5")];
  const mast = [P.line(12, 9, 12, 21), P.line(8.5, 21, 15.5, 21)];
  return add({
    name: "antenna",
    tags: ["antenna", "aerial", "signal", "天线", "信号"],
    stroke: [P.circle(12, 7, 1.5), ...mast, ...arcs],
    fill: (h) => h.union(h.disc(12, 7, 2.5), bands(h, mast), bands(h, arcs)),
    secondary: (h) => h.disc(12, 7, 4),
  });
})();
add(withBadge(antenna, "arrow-up", { name: "uplink", tags: ["uplink", "upload signal", "上行", "上行链路"] }));
add(withBadge(antenna, "arrow-down", { name: "downlink", tags: ["downlink", "receive signal", "下行", "下行链路"] }));
{
  const tower = [P.poly([[7, 21], [12, 9], [17, 21]]), P.line(9.1, 16, 14.9, 16)];
  const arcs = [P.d("M8.5 3.5a3.5 3.5 0 0 0 0 5"), P.d("M15.5 3.5a3.5 3.5 0 0 1 0 5"), P.d("M5.5 1.75a7 7 0 0 0 0 8.5"), P.d("M18.5 1.75a7 7 0 0 1 0 8.5")];
  add({
    name: "radio-tower",
    tags: ["radio tower", "transmitter", "broadcast tower", "广播塔", "发射塔", "发射机"],
    stroke: [P.circle(12, 6, 1.25), ...tower, ...arcs],
    fill: (h) => h.union(h.disc(12, 6, 2.25), bands(h, tower), bands(h, arcs)),
    secondary: (h) => h.areaD("M7 21L12 9l5 12Z"),
    aliases: ["transmitter"],
  });
}
{
  const body = [[12, 8.25], [15.75, 12], [12, 15.75], [8.25, 12]];
  const panel = (cx, cy) => [[cx, cy - 3.5], [cx + 3.5, cy], [cx, cy + 3.5], [cx - 3.5, cy]];
  const struts = [P.line(9.1, 9.1, 9.5, 9.5), P.line(14.5, 14.5, 14.9, 14.9)];
  const sig = [P.d("M16 3.5a4.5 4.5 0 0 1 4.5 4.5")];
  add({
    name: "satellite",
    tags: ["satellite", "orbit", "space", "卫星"],
    stroke: [P.d(rpolyD(body, 0.75)), P.d(rpolyD(panel(6.5, 6.5), 0.75)), P.d(rpolyD(panel(17.5, 17.5), 0.75)), ...struts, ...sig],
    fill: (h) => h.union(grown(h, body, 0.75), grown(h, panel(6.5, 6.5), 0.75), grown(h, panel(17.5, 17.5), 0.75), bands(h, sig)),
    secondary: (h) => h.union(h.areaD(rpolyD(panel(6.5, 6.5), 0.75)), h.areaD(rpolyD(panel(17.5, 17.5), 0.75))),
  });
}
const dish = (() => {
  const bowl = "M4.5 8.5l10.5 10.5a7.42 7.42 0 0 1-10.5-10.5Z";
  const feed = [P.line(9.75, 13.75, 14.5, 9), P.circle(15.75, 7.75, 1.25)];
  const stand = [P.line(7.5, 17.5, 6, 21.5), P.line(3.5, 21.5, 9, 21.5)];
  const sig = [P.d("M17.5 2.75a4 4 0 0 1 3.75 3.75")];
  return add({
    name: "satellite-dish",
    tags: ["satellite dish", "dish", "receiver", "卫星天线", "锅盖", "接收器"],
    stroke: [P.d(bowl), ...feed, ...stand, ...sig],
    fill: (h) => h.union(h.areaD(bowl), h.bandD(bowl, 1.5), bands(h, [feed[0], ...stand, ...sig]), h.disc(15.75, 7.75, 2.1)),
    secondary: (h) => h.areaD(bowl),
  });
})();
{
  const knock = [P.circle(16.5, 14.5, 2.25), P.line(5.5, 12.5, 11, 12.5), P.line(5.5, 16.5, 11, 16.5)];
  add({
    name: "receiver",
    tags: ["receiver", "tuner", "radio receiver", "接收机", "收音机"],
    stroke: [P.rect(2.5, 9, 19, 11, 2), ...knock, P.line(6, 9, 16, 3)],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 8.25, 20.5, 12.5, 2.75), bands(h, knock, 1.75)), h.band(P.line(6, 9, 16, 3), 2.75)),
    secondary: (h) => h.rrect(2.5, 9, 19, 11, 2),
  });
}
{
  const bars = [P.line(4.5, 17, 4.5, 20), P.line(9.5, 13.5, 9.5, 20), P.line(14.5, 9, 14.5, 20), P.dot(19.5, 20)];
  add({
    name: "signal-medium",
    tags: ["medium signal", "fair signal", "信号中等", "中信号"],
    stroke: bars,
    fill: (h) => h.union(bands(h, bars.slice(0, 3), 3), h.disc(19.5, 20, 1.5)),
    secondary: signal.secondary,
  });
}
add(withSlash(signal, { name: "signal-off", tags: ["no signal", "signal off", "无信号", "信号关闭"] }));
add({
  name: "channel-list",
  tags: ["channel list", "channels", "lineup", "频道列表", "频道"],
  ...(() => {
    const rows = [6, 12, 18];
    const boxes = rows.map((y) => P.rect(3, y - 2, 5, 4, 1));
    const lines = rows.map((y) => P.line(11, y, 21, y));
    return {
      stroke: [...boxes, ...lines],
      fill: (h) => h.union(...rows.map((y) => h.rrect(2.25, y - 2.75, 6.5, 5.5, 1.5)), bands(h, lines)),
      secondary: (h) => h.union(...rows.map((y) => h.rrect(3, y - 2, 5, 4, 1))),
    };
  })(),
});
{
  const tri = [[10.25, 10.5], [14.75, 13.5], [10.25, 16.5]];
  add({
    name: "program",
    tags: ["program", "show", "tv program", "节目", "电视节目"],
    stroke: [...tv.stroke, P.d(rpolyD(tri, 0.75))],
    fill: (h) => h.sub(tv.fill(h), grown(h, tri, 0.75, 0.8)),
    secondary: tv.secondary,
  });
}
{
  const grid = [P.line(2.5, 9, 21.5, 9), P.line(2.5, 14.75, 21.5, 14.75), P.line(9, 3.5, 9, 9), P.line(14.5, 9, 14.5, 14.75), P.line(7.5, 14.75, 7.5, 20.5), P.line(16, 14.75, 16, 20.5)];
  add({
    name: "program-guide",
    tags: ["program guide", "epg", "tv guide", "schedule", "节目单", "节目指南"],
    stroke: [P.rect(2.5, 3.5, 19, 17, 2.5), ...grid],
    fill: (h) => h.sub(h.rrect(1.75, 2.75, 20.5, 18.5, 3.25), bands(h, [P.line(1, 9, 23, 9), P.line(1, 14.75, 23, 14.75), P.line(9, 3.5, 9, 9), P.line(14.5, 9, 14.5, 14.75), P.line(7.5, 14.75, 7.5, 20.5), P.line(16, 14.75, 16, 20.5)], 1.5)),
    secondary: (h) => h.rrect(2.5, 3.5, 19, 17, 2.5),
  });
}
add(withBadge(videoCall, "arrow-right", { name: "studio-feed", tags: ["studio feed", "camera feed", "演播室信号", "演播室画面"] }));
add(withBadge(dish, "arrow-right", { name: "remote-feed", tags: ["remote feed", "outside broadcast", "外景信号", "远程信号"] }));
add(withBadge(news, "alert", { name: "breaking-news", tags: ["breaking news", "urgent", "突发新闻", "快讯"] }));
{
  const inner = [P.line(5.5, 12, 9.5, 12), P.line(12.5, 12, 18.5, 12)];
  add({
    name: "ticker",
    tags: ["ticker", "crawl", "news ticker", "scrolling text", "滚动字幕", "跑马灯"],
    stroke: [P.rect(2.5, 7.5, 19, 9, 2.5), ...inner],
    fill: (h) => h.sub(h.rrect(1.75, 6.75, 20.5, 10.5, 3.25), bands(h, inner, 1.75)),
    secondary: (h) => h.rrect(2.5, 7.5, 19, 9, 2.5),
  });
}
add({
  name: "lower-third-broadcast",
  tags: ["lower third", "name strap", "caption bar", "下三分之一字幕", "角标字幕"],
  stroke: [P.rect(2.5, 4.5, 19, 15, 2.5), P.rect(5.5, 13, 10, 3.5, 1)],
  fill: (h) => h.union(h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), h.rrect(4, 11.5, 13, 6.5, 1.75)), h.rrect(5.5, 13, 10, 3.5, 1)),
  secondary: (h) => h.rrect(5.5, 13, 10, 3.5, 1),
});
{
  const keys = [...[7.5, 12, 16.5].map((x) => P.circle(x, 10, 1.25)), P.line(7, 14.5, 17, 14.5)];
  add({
    name: "switcher",
    tags: ["switcher", "vision mixer", "video switcher", "切换台", "导播台"],
    stroke: [P.rect(2.5, 5.5, 19, 13, 2.5), ...keys],
    fill: (h) => h.sub(h.rrect(1.75, 4.75, 20.5, 14.5, 3.25), bands(h, keys, 1.5)),
    secondary: (h) => h.rrect(2.5, 5.5, 19, 13, 2.5),
  });
}
{
  const grid = [P.line(12, 4.5, 12, 19.5), P.line(2.5, 12, 21.5, 12), P.line(16.75, 12, 16.75, 19.5), P.line(12, 15.75, 21.5, 15.75)];
  add({
    name: "multiview",
    tags: ["multiview", "multi viewer", "monitor wall", "多画面", "多画面监看"],
    stroke: [P.rect(2.5, 4.5, 19, 15, 2.5), ...grid],
    fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), bands(h, [P.line(12, 3, 12, 21), P.line(1, 12, 23, 12), P.line(16.75, 12, 16.75, 21), P.line(12, 15.75, 23, 15.75)], 1.5)),
    secondary: (h) => h.rrect(2.5, 4.5, 19, 7.5, 0),
  });
}
{
  const frame = P.rect(2.5, 4.5, 19, 15, 2.5);
  const eyeD = "M6.5 12s2-3.5 5.5-3.5 5.5 3.5 5.5 3.5-2 3.5-5.5 3.5-5.5-3.5-5.5-3.5Z";
  add({
    name: "preview-bus",
    tags: ["preview bus", "pvw", "preview", "预览母线", "预监"],
    stroke: [frame, P.d(eyeD), P.circle(12, 12, 1.25)],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), h.bandD(eyeD, 1.75)), h.disc(12, 12, 1.75)),
    secondary: (h) => h.areaD(eyeD),
  });
  add({
    name: "program-bus",
    tags: ["program bus", "pgm", "on air output", "节目母线", "主监"],
    stroke: [frame, P.circle(12, 12, 3)],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), h.disc(12, 12, 4.75)), h.disc(12, 12, 3.25)),
    secondary: (h) => h.disc(12, 12, 3),
  });
}
{
  const stick = [P.line(11, 15, 15, 6.5), P.line(12.25, 4.25, 17.75, 6.75)];
  add({
    name: "take-transition",
    tags: ["take", "t-bar", "transition", "cut", "切换", "推子", "转场切换"],
    stroke: [P.rect(3.5, 15, 17, 5.5, 2), ...stick],
    fill: (h) => h.union(h.rrect(2.75, 14.25, 18.5, 7, 2.75), bands(h, stick, 3)),
    secondary: (h) => h.rrect(3.5, 15, 17, 5.5, 2),
  });
}
add({
  name: "cue",
  tags: ["cue", "cue point", "go", "提示", "就位", "信号提示"],
  stroke: [P.line(3.5, 20, 20.5, 20), P.line(8, 20, 8, 4), P.d(rpolyD([[8, 4], [17.5, 7.5], [8, 11]], 0.75))],
  fill: (h) => h.union(bands(h, [P.line(3.5, 20, 20.5, 20), P.line(8, 20, 8, 4)]), grown(h, [[8, 4], [17.5, 7.5], [8, 11]], 0.75)),
  secondary: (h) => h.areaD(rpolyD([[8, 4], [17.5, 7.5], [8, 11]], 0.75)),
});
add({
  name: "standby",
  tags: ["standby", "power", "ready", "待机", "电源", "就绪"],
  ...glyph([P.d("M7.05 6.5a8 8 0 1 0 9.9 0"), P.line(12, 3, 12, 11)], (h) => h.disc(12, 13, 8)),
  fill: (h) => h.union(h.bandD("M7.05 6.5a8 8 0 1 0 9.9 0", 3), h.band(P.line(12, 3, 12, 11), 3)),
});

// =====================================================================
// §27 Streaming Tech
// =====================================================================
const streamArcs = [
  P.d("M8.46 8.46a5 5 0 0 0 0 7.08"),
  P.d("M15.54 8.46a5 5 0 0 1 0 7.08"),
  P.d("M5.64 5.64a9 9 0 0 0 0 12.72"),
  P.d("M18.36 5.64a9 9 0 0 1 0 12.72"),
];
const streamWith = (name, tags, inner, innerFill, extra) =>
  add({
    name,
    tags,
    stroke: [...streamArcs, ...inner],
    fill: (h) => h.union(bands(h, streamArcs), innerFill(h)),
    secondary: (h) => h.disc(12, 12, 5),
    ...extra,
  });
const streamTri = [[10.75, 9.5], [14.25, 12], [10.75, 14.5]];
const stream = streamWith(
  "stream",
  ["stream", "streaming", "live stream", "play stream", "推流", "流媒体", "播放流"],
  [P.d(rpolyD(streamTri, 0.6))],
  (h) => grown(h, streamTri, 0.6, 0.9),
);
streamWith("stream-pause", ["pause stream", "暂停推流", "暂停流"], [P.line(10.75, 10, 10.75, 14), P.line(13.25, 10, 13.25, 14)], (h) => bands(h, [P.line(10.75, 10, 10.75, 14), P.line(13.25, 10, 13.25, 14)], 2.5));
streamWith("stream-stop", ["stop stream", "end stream", "停止推流", "结束直播"], [P.rect(10, 10, 4, 4, 0.75)], (h) => h.rrect(9.4, 9.4, 5.2, 5.2, 1.2));
add(withBadge(stream, "heart", { name: "stream-health", tags: ["stream health", "stream status", "推流健康", "流状态"] }));
add(withBadge(stream, "star", { name: "stream-quality", tags: ["stream quality", "流质量", "推流质量"] }));
add(withBadge(stream, "settings", { name: "stream-settings", tags: ["stream settings", "推流设置", "流设置"] }));
add(withBadge(stream, "arrow-down", { name: "stream-input", tags: ["stream input", "ingest", "输入流", "拉流"] }));
add(withBadge(stream, "arrow-up", { name: "stream-output", tags: ["stream output", "egress", "输出流", "推流输出"] }));
add(withBadge(stream, "lock", { name: "drm-stream", tags: ["drm", "protected stream", "encrypted stream", "DRM 流", "加密流"] }));
add(withMark(stream, MARK.eye, { name: "stream-monitor", tags: ["stream monitor", "watch stream", "流监控", "推流监看"] }));
add(withBadge(stream, "clock", { name: "stream-hours", tags: ["stream hours", "hours streamed", "直播时长", "推流时长"] }));
{
  const bars = [P.line(4.5, 20, 4.5, 15.5), P.line(9.5, 20, 9.5, 11.5), P.line(14.5, 20, 14.5, 7)];
  const arrows = [P.line(19.5, 5, 19.5, 19), P.poly([[17.25, 7.25], [19.5, 5], [21.75, 7.25]]), P.poly([[17.25, 16.75], [19.5, 19], [21.75, 16.75]])];
  add({
    name: "adaptive-bitrate",
    tags: ["adaptive bitrate", "abr", "auto quality", "自适应码率", "自适应"],
    stroke: [...bars, ...arrows],
    fill: (h) => h.union(bands(h, bars, 3), bands(h, arrows)),
    secondary: (h) => h.areaD("M3 21h13V5.5Z"),
    aliases: ["abr"],
  });
}
const bitrate = (() => {
  const lines = [P.line(3, 7, 14, 7), P.line(3, 12, 20, 12), P.line(3, 17, 11, 17), P.poly([[17, 9], [20, 12], [17, 15]])];
  return add({
    name: "bitrate",
    tags: ["bitrate", "data rate", "kbps", "码率", "比特率"],
    ...glyph(lines, (h) => h.areaD("M17 9l3 3-3 3Z")),
  });
})();
add(withMark(bitrate, MARK.auto, { name: "bitrate-auto", tags: ["auto bitrate", "automatic bitrate", "自动码率"] }));
add({
  name: "buffer",
  tags: ["buffer", "buffered", "preload", "缓冲", "缓冲区"],
  stroke: [P.rect(2.5, 9, 19, 6, 3), P.line(5.5, 12, 10, 12), P.line(13, 12, 15, 12)],
  fill: (h) => h.sub(h.rrect(1.75, 8.25, 20.5, 7.5, 3.75), bands(h, [P.line(5.5, 12, 10, 12), P.line(13, 12, 15, 12)], 1.75)),
  secondary: (h) => h.rrect(2.5, 9, 9.5, 6, 3),
  aliases: ["buffer-ratio"],
});
{
  const nodes = [[4.5, 4.5], [19.5, 4.5], [4.5, 19.5], [19.5, 19.5]];
  const links = nodes.map(([x, y]) => P.line(x + Math.sign(12 - x) * 1.75, y + Math.sign(12 - y) * 1.75, x + Math.sign(12 - x) * 4.25, y + Math.sign(12 - y) * 4.25));
  add({
    name: "cdn",
    tags: ["cdn", "content delivery", "edge network", "内容分发", "分发网络"],
    stroke: [P.circle(12, 12, 4), ...nodes.map(([x, y]) => P.circle(x, y, 1.75)), ...links],
    fill: (h) => h.union(h.disc(12, 12, 5), ...nodes.map(([x, y]) => h.disc(x, y, 2.75)), bands(h, links, 2.5)),
    secondary: (h) => h.disc(12, 12, 4),
  });
}
add(withBadge(server, "arrow-right", { name: "edge-server", tags: ["edge server", "edge node", "边缘服务器", "边缘节点"] }));
add(withBadge(server, "dot", { name: "origin-server", tags: ["origin server", "origin", "源站", "源服务器"] }));
{
  const page = "M14 2.5H7A2.5 2.5 0 0 0 4.5 5v14A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5V8Z";
  const fold = P.d("M14 2.5V8h5.5");
  const items = [11.5, 15, 18.5].flatMap((y) => [P.dot(8.5, y, 0.4), P.line(11, y, 15.5, y)]);
  add({
    name: "manifest",
    tags: ["manifest", "playlist file", "m3u8", "mpd", "清单文件", "播放清单"],
    stroke: [P.d(page), fold, ...items],
    fill: (h) => h.sub(h.union(h.areaD(page), h.bandD(page, 1.5)), h.band(fold, 1.5), bands(h, items, 1.5)),
    secondary: (h) => h.areaD(page),
    aliases: ["playlist-m3u8"],
  });
}
add({
  name: "chunk",
  tags: ["chunk", "segment", "fragment", "分片", "切片"],
  stroke: [P.rect(2.5, 8.5, 5.5, 7, 1.25), P.rect(9.25, 8.5, 5.5, 7, 1.25), P.rect(16, 8.5, 5.5, 7, 1.25)],
  fill: (h) => h.union(h.rrect(1.75, 7.75, 7, 8.5, 2), h.rrect(8.5, 7.75, 7, 8.5, 2), h.rrect(15.25, 7.75, 7, 8.5, 2)),
  secondary: (h) => h.rrect(9.25, 8.5, 5.5, 7, 1.25),
});
{
  const head = P.poly([[18.25, 9.25], [21, 12], [18.25, 14.75]]);
  add({
    name: "mux",
    tags: ["mux", "multiplex", "combine streams", "复用", "混流"],
    ...glyph([P.d("M3 5.5c5 0 5 6.5 10 6.5"), P.d("M3 18.5c5 0 5-6.5 10-6.5"), P.line(3, 12, 21, 12), head], (h) => h.areaD("M3 5.5c5 0 5 6.5 10 6.5c-5 0-5 6.5-10 6.5Z")),
  });
  add({
    name: "demux",
    tags: ["demux", "demultiplex", "split streams", "解复用", "分流"],
    ...glyph([P.d("M11 12c5 0 5-6.5 10-6.5"), P.d("M11 12c5 0 5 6.5 10 6.5"), P.line(3, 12, 21, 12), P.poly([[5.75, 9.25], [3, 12], [5.75, 14.75]])], (h) => h.areaD("M21 5.5c-5 0-5 6.5-10 6.5c5 0 5 6.5 10 6.5Z")),
  });
  const box = P.rect(7.5, 6.5, 9, 11, 2);
  const inner = [P.line(10, 10, 14, 10), P.line(10, 14, 14, 14)];
  const io = [P.line(2.5, 12, 7.5, 12), P.line(16.5, 12, 21.5, 12), P.poly([[19.25, 9.75], [21.5, 12], [19.25, 14.25]])];
  add({
    name: "transmux",
    tags: ["transmux", "repackage", "remux", "转封装", "重封装"],
    stroke: [box, ...inner, ...io],
    fill: (h) => h.union(h.sub(h.rrect(6.75, 5.75, 10.5, 12.5, 2.75), bands(h, inner, 1.75)), bands(h, io)),
    secondary: (h) => h.rrect(7.5, 6.5, 9, 11, 2),
  });
}
{
  const shackle = P.d("M8 10.5V7.5a4 4 0 0 1 8 0v3");
  const stars = [P.dot(8.75, 15.5, 0.5), P.dot(12, 15.5, 0.5), P.dot(15.25, 15.5, 0.5)];
  add({
    name: "encryption",
    tags: ["encryption", "encrypt", "cipher", "加密", "数据加密"],
    stroke: [P.rect(4.5, 10.5, 15, 10, 2.5), shackle, ...stars],
    fill: (h) => h.union(h.sub(h.rrect(3.75, 9.75, 16.5, 11.5, 3.25), ...[8.75, 12, 15.25].map((x) => h.disc(x, 15.5, 1.25))), h.band(shackle, 2.75)),
    secondary: (h) => h.rrect(4.5, 10.5, 15, 10, 2.5),
  });
}
add(withBadge(domain, "x", { name: "geo-block", tags: ["geo block", "geo restriction", "region blocked", "地区限制", "区域屏蔽"] }));
add(withBadge(domain, "arrow-right", { name: "region-route", tags: ["region routing", "geo routing", "区域路由", "就近调度"] }));
{
  const arrow = [P.d("M7.5 10.5v3.75a3 3 0 0 0 3 3h0.5"), P.poly([[9, 15], [11.25, 17.25], [9, 19.5]])];
  add({
    name: "failover",
    tags: ["failover", "switch over", "disaster recovery", "故障转移", "主备切换"],
    stroke: [P.rect(2.5, 3.5, 10, 7, 1.75), P.rect(12.5, 13.75, 9, 7, 1.75), P.dot(5.5, 7, 0.4), P.dot(15.5, 17.25, 0.4), ...arrow],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 2.75, 11.5, 8.5, 2.5), h.disc(5.5, 7, 1.1)), h.sub(h.rrect(11.75, 13, 10.5, 8.5, 2.5), h.disc(15.5, 17.25, 1.1)), bands(h, arrow)),
    secondary: (h) => h.rrect(12.5, 13.75, 9, 7, 1.75),
  });
}
add({
  name: "redundancy",
  tags: ["redundancy", "backup", "replica", "redundant", "冗余", "备份", "副本"],
  stroke: [P.d("M7 9.5V6a2.5 2.5 0 0 1 2.5-2.5h9.5A2.5 2.5 0 0 1 21.5 6v6.5a2.5 2.5 0 0 1-2.5 2.5h-2"), P.rect(2.5, 9.5, 14.5, 11, 2.5), P.dot(6, 13, 0.4), P.line(9, 13, 13.5, 13)],
  fill: (h) => h.union(h.bandD("M7 9.5V6a2.5 2.5 0 0 1 2.5-2.5h9.5A2.5 2.5 0 0 1 21.5 6v6.5a2.5 2.5 0 0 1-2.5 2.5h-2", 2.75), h.sub(h.rrect(1.75, 8.75, 16, 12.5, 3.25), h.disc(6, 13, 1.1), h.band(P.line(9, 13, 13.5, 13), 1.75))),
  secondary: (h) => h.rrect(2.5, 9.5, 14.5, 11, 2.5),
});

// =====================================================================
// §28 Analytics
// =====================================================================
{
  const bars = [P.line(8, 15.5, 8, 12.5), P.line(12, 15.5, 12, 8.5), P.line(16, 15.5, 16, 10.5)];
  add({
    name: "media-analytics",
    tags: ["media analytics", "video analytics", "insights", "媒体分析", "视频数据"],
    stroke: [P.rect(2.5, 4.5, 19, 15, 2.5), ...bars],
    fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), bands(h, bars, 2)),
    secondary: (h) => h.rrect(2.5, 4.5, 19, 15, 2.5),
  });
}
add(withMark(users, MARK.eye, { name: "viewers", tags: ["viewers", "audience", "watchers", "观众", "观看人数"] }));
add(withMark(user, MARK.eye, { name: "unique-viewers", tags: ["unique viewers", "uv", "独立观众", "独立访客"] }));
add(withMark(users, MARK.live, { name: "concurrent-viewers", tags: ["concurrent viewers", "ccu", "live viewers", "同时在线", "并发观众"] }));
add(withBadge(users, "arrow-up", { name: "peak-viewers", tags: ["peak viewers", "pcu", "peak audience", "峰值观众", "最高在线"] }));
add(withBadge(eye, "clock", { name: "watch-time", tags: ["watch time", "view duration", "观看时长"] }));
add(withMark(clock, MARK.equals, { name: "average-watch-time", tags: ["average watch time", "avg view duration", "平均观看时长"] }));
add({
  name: "completion-rate",
  tags: ["completion rate", "finish rate", "完播率", "完成率"],
  stroke: [P.d("M12 3a9 9 0 1 0 9 9"), P.poly([[8, 12.25], [11, 15.25], [20.5, 5]])],
  fill: (h) => h.union(h.bandD("M12 3a9 9 0 1 0 9 9", 2.75), h.band(P.poly([[8, 12.25], [11, 15.25], [20.5, 5]]), 2.75)),
  secondary: (h) => h.disc(12, 12, 9),
});
{
  const axes = "M3.5 3.5v15a2 2 0 0 0 2 2h15";
  add({
    name: "audience-retention",
    tags: ["audience retention", "retention curve", "观众留存", "留存曲线"],
    stroke: [P.d(axes), P.d("M7.5 6c1.5 5.5 5 9 13 9.5")],
    fill: (h) => h.union(h.bandD(axes, 3), h.bandD("M7.5 6c1.5 5.5 5 9 13 9.5", 3)),
    secondary: (h) => h.areaD("M7.5 6c1.5 5.5 5 9 13 9.5V18.5H7.5Z"),
  });
  const drop = [P.poly([[7, 7.5], [13, 7.5], [13, 16.5]]), P.poly([[10.25, 13.75], [13, 16.5], [15.75, 13.75]])];
  add({
    name: "drop-off",
    tags: ["drop off", "abandon", "churn point", "流失", "跳出点"],
    stroke: [P.d(axes), ...drop],
    fill: (h) => h.union(h.bandD(axes, 3), bands(h, drop, 3)),
    secondary: (h) => h.areaD("M7 7.5h6v11H7Z"),
  });
}
{
  const bubble = "M12 3.5c5 0 9 3.4 9 7.75S17 19 12 19c-1 0-2-.1-2.9-.4L4.5 20.5l1.2-3.6C4.3 15.5 3 13.5 3 11.25 3 6.9 7 3.5 12 3.5Z";
  const heart = "M12 14.75s-3.25-1.9-3.25-4.2a1.7 1.7 0 0 1 3.25-.8 1.7 1.7 0 0 1 3.25.8c0 2.3-3.25 4.2-3.25 4.2Z";
  add({
    name: "engagement",
    tags: ["engagement", "interaction", "互动", "互动率", "参与度"],
    stroke: [P.d(bubble), P.d(heart)],
    fill: (h) => h.union(h.sub(h.union(h.areaD(bubble), h.bandD(bubble, 1.5)), h.union(h.areaD(heart), h.bandD(heart, 2))), h.areaD(heart)),
    secondary: (h) => h.areaD(heart),
  });
}
{
  const thumb = "M7 10.5l3.25-6.25a1.9 1.9 0 0 1 3.5 1.2L13.25 9.5h5.25a2 2 0 0 1 2 2.35l-1.3 6.95a2 2 0 0 1-2 1.7H7";
  add({
    name: "likes",
    tags: ["likes", "like", "thumbs up", "upvote", "点赞", "赞"],
    stroke: [P.rect(2.5, 10.5, 4.5, 10, 1.5), P.d(thumb)],
    fill: (h) => h.union(h.rrect(1.75, 9.75, 6, 11.5, 2.25), h.sub(h.union(h.areaD(`${thumb}Z`), h.bandD(thumb, 1.5)), h.rrect(0, 0, 8.25, 24, 0))),
    secondary: (h) => h.areaD(`${thumb}Z`),
  });
}
{
  const cursor = [[8, 8], [19, 12.5], [14, 14], [12.5, 19]];
  const rays = [P.line(6, 2.5, 6.5, 4.75), P.line(2.5, 6, 4.75, 6.5), P.line(3, 3, 4.5, 4.5)];
  add({
    name: "click-through",
    tags: ["click through", "ctr", "click", "点击率", "点击"],
    stroke: [P.d(rpolyD(cursor, 0.75)), P.line(14, 14, 19, 19), ...rays],
    fill: (h) => h.union(grown(h, cursor, 0.75, 0.9), h.band(P.line(14, 14, 19, 19), 2.75), bands(h, rays)),
    secondary: (h) => h.areaD(rpolyD(cursor, 0.75)),
    aliases: ["ctr"],
  });
}
{
  const person = [P.circle(12, 9, 2.5), P.d("M7.5 17c.5-2.3 2.3-3.75 4.5-3.75s4 1.45 4.5 3.75")];
  const arcs = [P.d("M4.93 4.93a10 10 0 0 0 0 14.14"), P.d("M19.07 4.93a10 10 0 0 1 0 14.14")];
  add({
    name: "reach",
    tags: ["reach", "audience reach", "覆盖人数", "触达"],
    stroke: [...person, ...arcs],
    fill: (h) => h.union(h.disc(12, 9, 3.25), h.bandD("M7.5 17c.5-2.3 2.3-3.75 4.5-3.75s4 1.45 4.5 3.75", 3), h.areaD("M7.5 17c.5-2.3 2.3-3.75 4.5-3.75s4 1.45 4.5 3.75Z"), bands(h, arcs)),
    secondary: (h) => h.disc(12, 12, 6),
  });
}
add({
  name: "frequency",
  tags: ["frequency", "wave", "hz", "频率", "频次"],
  ...glyph([P.d("M2.5 12c1.6-5 3.2-7 4.75-7S10.4 7 12 12s3.2 7 4.75 7S19.9 17 21.5 12")], (h) => h.areaD("M2.5 12c1.6-5 3.2-7 4.75-7S10.4 7 12 12Z")),
});
add(withBadge(video, "alert", { name: "playback-error-rate", tags: ["playback error rate", "play failure", "播放错误率", "播放失败率"] }));
add({
  name: "startup-time",
  tags: ["startup time", "time to first frame", "ttff", "load time", "起播时间", "首帧时间"],
  stroke: [P.circle(12, 13.5, 7.5), P.line(10, 2.5, 14, 2.5), P.line(12, 2.5, 12, 6), P.d(rpolyD([[10.5, 10.5], [15, 13.5], [10.5, 16.5]], 0.75))],
  fill: (h) =>
    h.union(h.sub(h.disc(12, 13.5, 8.5), grown(h, [[10.5, 10.5], [15, 13.5], [10.5, 16.5]], 0.75, 0.9)), bands(h, [P.line(10, 2.5, 14, 2.5), P.line(12, 2.5, 12, 6)])),
  secondary: (h) => h.disc(12, 13.5, 7.5),
});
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
    name: "quality-score",
    tags: ["quality score", "qoe", "rating", "质量评分", "体验分"],
    stroke: [P.circle(12, 12, 9), P.d(star)],
    fill: (h) => h.union(h.sub(h.disc(12, 12, 10), h.union(h.areaD(star), h.bandD(star, 3))), h.areaD(star)),
    secondary: (h) => h.areaD(star),
  });
}
add(withMark(users, MARK.bell, { name: "subscribers", tags: ["subscribers", "subscriptions", "订阅者", "订阅数"] }));
add(withMark(domain, MARK.bars, { name: "geo-analytics", tags: ["geo analytics", "region stats", "地域分析", "地区数据"] }));
add(withMark(smartphone, MARK.bars, { name: "device-analytics", tags: ["device analytics", "device stats", "设备分析", "终端分布"] }));
add(withMark(appWindow, MARK.bars, { name: "platform-analytics", tags: ["platform analytics", "platform stats", "平台分析", "渠道分析"] }));
add(withMark(video, MARK.trend, { name: "content-performance", tags: ["content performance", "video performance", "内容表现", "内容效果"] }));
add(withBadge(video, "star", { name: "top-content", tags: ["top content", "best performing", "热门内容", "优质内容"] }));

module.exports = {
  defs,
  // Synonyms that are already drawn elsewhere.
  aliases: {
    // Declared here, not on the def, so badge variants of these bases don't inherit them.
    stream: ["stream-play"],
    bitrate: ["bitrate-metric"],
    // Drawn identically to `artifact`, so these names alias it.
    artifact: ["packager"],
    // Drawn identically to `paused`, so these names alias it.
    paused: ["record-pause"],
    // Drawn identically to `live-delay`, so these names alias it.
    "live-delay": ["schedule-broadcast"],
    broadcast: ["broadcast-live", "recording-live"],
    capture: ["snapshot", "still-capture"],
    scanner: ["scan-media"],
    host: ["screen-source"],
    "app-window": ["window-source"],
    video: ["media-source"],
    image: ["image-source"],
    key: ["token-auth"],
    loading: ["buffering"],
    eye: ["views", "impressions"],
    chats: ["comments-metric"],
    share: ["shares"],
    download: ["downloads"],
    run: ["plays", "starts"],
    "user-heart": ["followers"],
  },
};
