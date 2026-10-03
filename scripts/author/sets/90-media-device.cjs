// Set 90: Media (媒体) + Device (设备).
const { P, h: H, rpolyD, clipPrims, rotateDef, withBadge, withSlash, paper } = require("../lib.cjs");
const core = require("../icons.cjs");

const SYS = ["system"];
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
  defs.push({ categories: SYS, ...def });
  return defs[defs.length - 1];
};
const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));
/** Rounded polygon grown by `g` (fill silhouettes). */
const grown = (h, pts, r, g = 0.75) => h.union(h.areaD(rpolyD(pts, r)), h.band(P.poly(pts, true), g * 2));

// =====================================================================
// Media
// =====================================================================

// ---------- image badges ----------
{
  const image = base("image");
  add(withBadge(image, "plus", { name: "image-add", tags: ["add image", "upload photo", "new picture", "添加图片", "上传图片"] }));
  add(withBadge(image, "edit", { name: "image-edit", tags: ["edit image", "edit photo", "retouch", "编辑图片", "修图"] }));
  add(withBadge(image, "minus", { name: "image-remove", tags: ["remove image", "delete photo", "移除图片", "删除图片"] }));
}

// ---------- camera-off (slashed camera; there is no plain camera icon) ----------
{
  const bodyD = rpolyD([[2.5, 7], [7, 7], [8.75, 4], [15.25, 4], [17, 7], [21.5, 7], [21.5, 19.5], [2.5, 19.5]], 2);
  const lens = P.circle(12, 13, 3.75);
  const camera = {
    stroke: [P.d(bodyD), lens],
    fill: (h) => h.sub(h.scaled(h.areaD(bodyD), 1.08, h.pt(12, 12)), h.band(lens, 1.75)),
    secondary: (h) => h.areaD(bodyD),
  };
  add(withSlash(camera, { name: "camera-off", tags: ["camera off", "no camera", "disable camera", "关闭相机", "禁用摄像头"] }));
}

// ---------- video (player: frame + play) / video-off (camcorder slashed) ----------
{
  const frame = P.rect(2.5, 4.5, 19, 15, 2.5);
  const tri = [[10, 8.75], [15.5, 12], [10, 15.25]];
  add({
    name: "video",
    tags: ["video", "movie", "player", "clip", "视频", "影片", "播放器"],
    stroke: [frame, P.d(rpolyD(tri, 1))],
    fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), grown(h, tri, 1, 0.9)),
    secondary: (h) => h.rrect(2.5, 4.5, 19, 15, 2.5),
  });
  add(withSlash(setDef("./61-comm-content.cjs", "video-call"), { name: "video-off", tags: ["video off", "camera off", "stop video", "关闭视频", "关闭摄像头"] }));
}

// ---------- film strip ----------
{
  const rails = [P.line(8, 3, 8, 21), P.line(16, 3, 16, 21)];
  const ys = [7.5, 12, 16.5];
  const ticks = ys.flatMap((y) => [P.line(3.5, y, 8, y), P.line(16, y, 20.5, y)]);
  add({
    name: "film",
    tags: ["film", "movie", "cinema", "reel", "胶片", "电影", "影视"],
    stroke: [P.rect(3.5, 3, 17, 18, 2), ...rails, ...ticks],
    fill: (h) =>
      h.sub(
        h.rrect(2.75, 2.25, 18.5, 19.5, 2.75),
        bands(h, [P.line(8, 4.25, 8, 19.75), P.line(16, 4.25, 16, 19.75)], 1.75),
        bands(h, ys.flatMap((y) => [P.line(5, y, 8, y), P.line(16, y, 19, y)]), 1.75),
      ),
    secondary: (h) => h.rrect(8, 3, 8, 18, 0.5),
  });
}

// ---------- fast-forward / rewind ----------
{
  const a = [[3, 6.5], [11, 12], [3, 17.5]];
  const b = [[12, 6.5], [20.5, 12], [12, 17.5]];
  const ff = add({
    name: "fast-forward",
    tags: ["fast forward", "speed up", "skip ahead", "快进", "加速"],
    stroke: [P.d(rpolyD(a, 1.5)), P.d(rpolyD(b, 1.5))],
    fill: (h) => h.union(grown(h, a, 1.5), grown(h, b, 1.5)),
    secondary: (h) => h.union(h.areaD(rpolyD(a, 1.5)), h.areaD(rpolyD(b, 1.5))),
  });
  add(rotateDef(ff, 180, { name: "rewind", tags: ["rewind", "fast backward", "go back", "快退", "倒带"] }));
}

// ---------- next / previous (skip) ----------
{
  const tri = [[5, 5], [15.5, 12], [5, 19]];
  const bar = P.line(19.5, 5, 19.5, 19);
  const next = add({
    name: "next",
    tags: ["next", "skip forward", "next track", "下一首", "下一个", "跳过"],
    stroke: [P.d(rpolyD(tri, 2)), bar],
    fill: (h) => h.union(grown(h, tri, 2), h.band(bar, 3)),
    secondary: (h) => h.areaD(rpolyD(tri, 2)),
  });
  add(rotateDef(next, 180, { name: "previous", tags: ["previous", "skip back", "previous track", "上一首", "上一个"] }));
}

// ---------- volume-low / volume-off (same cone as speaker) ----------
{
  const cone = rpolyD([[3, 9], [7, 9], [12, 4.5], [12, 19.5], [7, 15], [3, 15]], 1.25);
  const coneFill = (h) => h.scaled(h.areaD(cone), 1.1, h.pt(7.5, 12));
  const wave = P.d("M15.5 9a4 4 0 0 1 0 6");
  add({
    name: "volume-low",
    tags: ["volume low", "quiet", "soft", "音量小", "低音量"],
    stroke: [P.d(cone), wave],
    fill: (h) => h.union(coneFill(h), h.band(wave, 2.75)),
    secondary: (h) => h.areaD(cone),
  });
  const x = [P.line(15.5, 9.5, 20.5, 14.5), P.line(20.5, 9.5, 15.5, 14.5)];
  add({
    name: "volume-off",
    tags: ["mute", "volume off", "silent", "静音", "关闭声音"],
    stroke: [P.d(cone), ...x],
    fill: (h) => h.union(coneFill(h), bands(h, x, 2.75)),
    secondary: (h) => h.areaD(cone),
  });
}

// ---------- music ----------
{
  const stem = P.poly([[9, 18], [9, 5.5], [20, 3.5], [20, 16]]);
  const heads = [P.circle(6.5, 18, 2.5), P.circle(17.5, 16, 2.5)];
  add({
    name: "music",
    tags: ["music", "song", "audio", "track", "音乐", "歌曲", "音频"],
    stroke: [stem, ...heads],
    fill: (h) => h.union(h.band(stem, 2.75), h.disc(6.5, 18, 3.4), h.disc(17.5, 16, 3.4)),
    secondary: (h) => h.union(h.disc(6.5, 18, 2.5), h.disc(17.5, 16, 2.5)),
  });
}

// ---------- subtitle / closed-caption ----------
{
  const frame = P.rect(2.5, 4.5, 19, 15, 2.5);
  const frameFill = (h) => h.rrect(1.75, 3.75, 20.5, 16.5, 3.25);
  const lines = [P.line(6.5, 12.5, 12, 12.5), P.line(15, 12.5, 17.5, 12.5), P.line(6.5, 16, 9, 16), P.line(12, 16, 17.5, 16)];
  add({
    name: "subtitle",
    tags: ["subtitle", "captions", "transcript", "字幕", "副标题"],
    stroke: [frame, ...lines],
    fill: (h) => h.sub(frameFill(h), bands(h, lines, 1.75)),
    secondary: (h) => h.rrect(2.5, 4.5, 19, 15, 2.5),
  });
  const cc = [P.d("M10.27 10.23a2.5 2.5 0 1 0 0 3.54"), P.d("M17.77 10.23a2.5 2.5 0 1 0 0 3.54")];
  add({
    name: "closed-caption",
    tags: ["closed caption", "cc", "accessibility", "隐藏字幕", "字幕"],
    stroke: [frame, ...cc],
    fill: (h) => h.sub(frameFill(h), cc.map((p) => h.band(p, 1.75))),
    secondary: (h) => h.rrect(2.5, 4.5, 19, 15, 2.5),
  });
}

// =====================================================================
// Device
// =====================================================================

// ---------- laptop ----------
{
  const baseLine = P.line(2.5, 18.5, 21.5, 18.5);
  add({
    name: "laptop",
    tags: ["laptop", "notebook", "computer", "笔记本", "笔记本电脑"],
    stroke: [P.rect(4.5, 5, 15, 10.5, 1.5), baseLine],
    fill: (h) => h.union(h.rrect(3.75, 4.25, 16.5, 12, 2.25), h.band(baseLine, 2.75)),
    secondary: (h) => h.rrect(4.5, 5, 15, 10.5, 1.5),
  });
}

// ---------- tablet ----------
add({
  name: "tablet",
  tags: ["tablet", "ipad", "pad", "平板", "平板电脑"],
  stroke: [P.rect(4, 2.5, 16, 19, 2.5), P.dot(12, 18, 0.4)],
  fill: (h) => h.sub(h.rrect(3.25, 1.75, 17.5, 20.5, 3.25), h.disc(12, 18, 1.4)),
  secondary: (h) => h.rrect(4, 2.5, 16, 19, 2.5),
});

// ---------- watch ----------
{
  const top = [[8.5, 6], [9, 2.5], [15, 2.5], [15.5, 6]];
  const bottom = [[8.5, 18], [9, 21.5], [15, 21.5], [15.5, 18]];
  const hands = P.poly([[12, 9.5], [12, 12], [13.75, 13]]);
  add({
    name: "watch",
    tags: ["watch", "smartwatch", "wearable", "手表", "智能手表", "穿戴设备"],
    stroke: [P.rect(6, 6, 12, 12, 3), P.poly(top), P.poly(bottom), hands],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(5.25, 5.25, 13.5, 13.5, 3.75), h.band(hands, 1.75)),
        h.areaD(rpolyD(top, 0.5)),
        h.areaD(rpolyD(bottom, 0.5)),
        bands(h, [P.poly(top), P.poly(bottom)], 2.75),
      ),
    secondary: (h) => h.rrect(6, 6, 12, 12, 3),
  });
}

// ---------- tv ----------
{
  const antenna = P.poly([[8, 2.75], [12, 7], [16, 2.75]]);
  add({
    name: "tv",
    tags: ["tv", "television", "screen", "电视", "大屏"],
    stroke: [P.rect(2.5, 7, 19, 13, 2), antenna],
    fill: (h) => h.union(h.rrect(1.75, 6.25, 20.5, 14.5, 2.75), h.band(antenna, 2.75)),
    secondary: (h) => h.rrect(2.5, 7, 19, 13, 2),
  });
}

// ---------- keyboard ----------
{
  const keys = [
    ...[6.5, 10, 14, 17.5].map((x) => [x, 9]),
    ...[8.25, 12, 15.75].map((x) => [x, 12.5]),
  ];
  const space = P.line(8, 16, 16, 16);
  add({
    name: "keyboard",
    tags: ["keyboard", "typing", "input", "shortcut", "键盘", "输入", "快捷键"],
    stroke: [P.rect(2.5, 5, 19, 14, 2), ...keys.map(([x, y]) => P.dot(x, y)), space],
    fill: (h) =>
      h.sub(
        h.rrect(1.75, 4.25, 20.5, 15.5, 2.75),
        keys.map(([x, y]) => h.disc(x, y, 1.15)),
        h.band(space, 1.75),
      ),
    secondary: (h) => h.rrect(2.5, 5, 19, 14, 2),
  });
}

// ---------- mouse ----------
{
  const wheel = P.line(12, 6.5, 12, 9.5);
  add({
    name: "mouse",
    tags: ["mouse", "pointer", "click", "鼠标", "点击"],
    stroke: [P.rect(6.5, 2.5, 11, 19, 5.5), wheel],
    fill: (h) => h.sub(h.rrect(5.75, 1.75, 12.5, 20.5, 6.25), h.band(wheel, 1.75)),
    secondary: (h) => h.rrect(6.5, 2.5, 11, 19, 5.5),
  });
}

// ---------- scanner (flatbed, lid open) ----------
{
  const lid = P.line(5, 11, 20, 5.5);
  const glass = P.line(6, 15.25, 13, 15.25);
  add({
    name: "scanner",
    tags: ["scanner", "flatbed", "digitize", "扫描仪", "扫描设备"],
    stroke: [P.rect(2.5, 11, 19, 8.5, 2), glass, P.dot(17.5, 15.25), lid],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(1.75, 10.25, 20.5, 10, 2.75), h.band(glass, 1.75), h.disc(17.5, 15.25, 1.3)),
        h.band(lid, 2.75),
      ),
    secondary: (h) => h.rrect(2.5, 11, 19, 8.5, 2),
  });
}

// ---------- usb (trident) ----------
{
  const stem = P.line(12, 3, 12, 17.5);
  const arrow = P.poly([[10, 5], [12, 3], [14, 5]]);
  const left = P.poly([[12, 16], [6.5, 13], [6.5, 11.5]]);
  const right = P.poly([[12, 14.25], [17.5, 11.5], [17.5, 11]]);
  const ring = P.circle(6.5, 10, 1.5);
  const square = P.rect(16, 8, 3, 3, 0.5);
  const plug = P.circle(12, 19.5, 2);
  add({
    name: "usb",
    tags: ["usb", "port", "cable", "connector", "USB", "接口", "数据线"],
    stroke: [stem, arrow, left, right, ring, square, plug],
    fill: (h) =>
      h.union(
        bands(h, [stem, arrow, left, right], 2.75),
        h.disc(6.5, 10, 2.4),
        h.rrect(15.1, 7.1, 4.8, 4.8, 1.2),
        h.disc(12, 19.5, 2.9),
      ),
    secondary: (h) => h.union(h.disc(12, 19.5, 2), h.disc(6.5, 10, 1.5), h.rrect(16, 8, 3, 3, 0.5)),
  });
}

// ---------- bluetooth ----------
{
  const rune = P.poly([[7, 7.5], [16.5, 16.5], [12, 21], [12, 3], [16.5, 7.5], [7, 16.5]]);
  add({
    name: "bluetooth",
    tags: ["bluetooth", "wireless", "pairing", "蓝牙", "无线连接", "配对"],
    stroke: [rune],
    fill: (h) => h.band(rune, 3),
    secondary: (h) =>
      h.union(h.areaD("M12 3L16.5 7.5L12 12Z"), h.areaD("M12 12L16.5 16.5L12 21Z")),
  });
}

// ---------- nfc (contactless waves) ----------
{
  const arc = (x, hh) => {
    const r = hh * 1.6;
    return P.d(`M${x} ${12 - hh}A${r} ${r} 0 0 1 ${x} ${12 + hh}`);
  };
  const arcs = [arc(4.5, 2.5), arc(8.5, 4.5), arc(12.5, 6.5), arc(16.5, 8.5)];
  add({
    name: "nfc",
    tags: ["nfc", "contactless", "tap to pay", "near field", "近场通信", "非接触", "碰一碰"],
    stroke: arcs,
    fill: (h) => bands(h, arcs, 3),
    secondary: (h) => h.areaD("M4 12L16.5 3.5A13.6 13.6 0 0 1 16.5 20.5Z"),
  });
}

// ---------- battery family ----------
{
  const body = P.rect(2.5, 7, 15.5, 10, 2.5);
  const term = P.line(21, 10.5, 21, 13.5);
  const bars = [6.25, 10.25, 14.25].map((x) => P.line(x, 10.25, x, 13.75));
  const outer = (h) => h.rrect(1.75, 6.25, 17, 11.5, 3.25);
  const frame = (h) => h.union(h.sub(outer(h), h.rrect(4, 8.5, 12.5, 7, 1)), h.band(term, 2.75));
  const sec = (h) => h.rrect(2.5, 7, 15.5, 10, 2.5);
  add({
    name: "battery",
    tags: ["battery", "power", "energy", "电池", "电量"],
    stroke: [body, term],
    fill: (h) => h.union(outer(h), h.band(term, 2.75)),
    secondary: sec,
  });
  add({
    name: "battery-low",
    tags: ["low battery", "battery low", "power low", "低电量", "电量不足"],
    stroke: [body, term, bars[0]],
    fill: (h) => h.union(frame(h), h.band(bars[0], 3)),
    secondary: sec,
  });
  add({
    name: "battery-full",
    tags: ["full battery", "battery full", "charged", "满电", "电量充足"],
    stroke: [body, term, ...bars],
    fill: (h) => h.union(frame(h), bands(h, bars, 3)),
    secondary: sec,
  });
  const bolt = P.poly([[13, 4.5], [9, 12], [14, 12], [10, 19.5]]);
  const knock = H.band(bolt, 5);
  const clipped = clipPrims([body], knock);
  knock.remove();
  add({
    name: "charging",
    tags: ["charging", "battery charging", "power", "充电", "充电中"],
    stroke: [...clipped, term, bolt],
    fill: (h) => h.union(h.sub(h.union(outer(h), h.band(term, 2.75)), h.band(bolt, 5.5)), h.band(bolt, 2.75)),
    secondary: (h) => h.sub(sec(h), h.band(bolt, 4.5)),
  });
}

// ---------- device-link: monitor cabled to a phone ----------
{
  const mon = P.rect(2.5, 3, 10.5, 7.5, 1.5);
  const phone = P.rect(15, 11.5, 6.5, 10, 1.5);
  const cable = P.poly([[7.75, 10.5], [7.75, 16.5], [15, 16.5]]);
  add({
    name: "device-link",
    tags: ["device link", "paired device", "connected devices", "设备连接", "设备绑定", "多端互联"],
    stroke: [mon, phone, cable],
    fill: (h) => h.union(h.rrect(1.75, 2.25, 12, 9, 2.25), h.rrect(14.25, 10.75, 8, 11.5, 2.25), h.band(cable, 2.75)),
    secondary: (h) => h.union(h.rrect(2.5, 3, 10.5, 7.5, 1.5), h.rrect(15, 11.5, 6.5, 10, 1.5)),
  });
}

// ---------- device-off ----------
add(withSlash(setDef("./74-supply-assets.cjs", "device"), { name: "device-off", tags: ["device off", "offline device", "disabled device", "设备离线", "设备禁用"] }));

module.exports = {
  defs,
  aliases: {
    // Stacked pictures are already drawn as media-library.
    "media-library": ["images", "gallery"],
    image: ["photo"],
    "video-call": ["video-camera"],
    // Play triangle is the same picture as run.
    run: ["play"],
    next: ["skip-forward"],
    previous: ["skip-back"],
    music: ["audio"],
    voice: ["waveform"],
    // speaker already draws the cone with two waves.
    speaker: ["volume", "volume-high"],
    broadcast: ["live"],
    host: ["desktop", "display"],
    smartphone: ["mobile"],
  },
};
