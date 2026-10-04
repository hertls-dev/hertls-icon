// Media doc §15 Music, §16 Media Library, §17 Formats & Codecs, §18 Import & Export.
// Families share one base each (music-note, media, asset, render, preset) plus a corner glyph.
// Format names (mp4, flac, h264…) can't be drawn as text, so they alias the file-type icons.
const { P, h: H, rpolyD, clipPrims, withBadge, withSlash } = require("../lib.cjs");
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
  defs.push({ ...def, categories: MEDIA });
  return defs[defs.length - 1];
};
const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));
/** Rounded polygon grown by `g` (fill silhouettes). */
const grown = (h, pts, r, g = 0.75) => h.union(h.areaD(rpolyD(pts, r)), h.band(P.poly(pts, true), g * 2));
const tri = (pts, r = 0.75) => P.d(rpolyD(pts, r));

// Corner glyphs not in lib BADGES; drawn around (18, 18) like the shared badges.
const GLYPHS = {
  play: [tri([[15.5, 14.75], [21, 18], [15.5, 21.25]], 0.6)],
  stop: [P.rect(15.25, 15.25, 5.5, 5.5, 1)],
  pause: [P.line(16.25, 15, 16.25, 21), P.line(19.75, 15, 19.75, 21)],
  filter: [P.d(rpolyD([[14.75, 15], [21.25, 15], [18.9, 18], [18.9, 21], [17.1, 20], [17.1, 18]], 0.5))],
  sort: [
    P.line(16, 21, 16, 15),
    P.poly([[14.5, 16.5], [16, 15], [17.5, 16.5]]),
    P.line(20, 15, 20, 21),
    P.poly([[18.5, 19.5], [20, 21], [21.5, 19.5]]),
  ],
  archive: [P.line(14.5, 15.25, 21.5, 15.25), P.rect(15.25, 17.5, 5.5, 4, 1)],
  restore: [P.d("M15 18a3 3 0 1 0 .9-2.15"), P.poly([[15.5, 13.75], [15.5, 16], [17.75, 16]])],
  info: [P.dot(18, 14.75), P.line(18, 17.5, 18, 21)],
  metadata: [P.dot(15, 15.25), P.line(17.5, 15.25, 21, 15.25), P.dot(15, 18.25), P.line(17.5, 18.25, 21, 18.25), P.dot(15, 21.25), P.line(17.5, 21.25, 19.5, 21.25)],
  duplicate: [P.rect(16.5, 16.5, 5, 5, 1), P.d("M14.5 19v-3.5a1 1 0 0 1 1-1H19")],
  version: [P.poly([[15, 15], [18, 21], [21, 15]])],
  sync: [
    P.d("M14.75 17.25a3.25 3.25 0 0 1 5.9-1.6"),
    P.poly([[21, 13.75], [21, 16], [18.75, 16]]),
    P.d("M21.25 18.75a3.25 3.25 0 0 1-5.9 1.6"),
    P.poly([[15, 22.25], [15, 20], [17.25, 20]]),
  ],
  queue: [P.line(15.5, 15, 20.5, 15), P.rect(14.75, 17.5, 6.5, 4, 1)],
  bolt: [P.d(rpolyD([[18.75, 14.25], [15.25, 18.75], [18, 18.75], [17.25, 21.75], [20.75, 17.25], [18, 17.25]], 0.3))],
};
const BADGE = { cx: 18, cy: 18, clip: 6.25, fillClip: 6, secondaryClip: 5.5 };
/** Like lib withBadge, with one of the local GLYPHS. */
function withGlyph(b, glyphName, overrides) {
  const glyph = GLYPHS[glyphName];
  const knock = H.disc(BADGE.cx, BADGE.cy, BADGE.clip);
  const stroke = [...clipPrims(b.stroke, knock), ...glyph];
  knock.remove();
  return {
    ...b,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(b.fill(h), h.disc(BADGE.cx, BADGE.cy, BADGE.fillClip)), bands(h, glyph, 2.5)),
    secondary: (h) => h.sub(b.secondary(h), h.disc(BADGE.cx, BADGE.cy, BADGE.secondaryClip)),
  };
}
const badge = (b, name, overrides) => add((name in GLYPHS ? withGlyph : withBadge)(b, name, overrides));

// =====================================================================
// §15 Music
// =====================================================================

// ---------- music-note (single eighth note) ----------
const noteParts = [P.line(11.5, 17.5, 11.5, 3.5), P.d("M11.5 3.5c.5 2.75 5.75 3.25 5.75 7.25")];
const musicNote = add({
  name: "music-note",
  tags: ["music note", "note", "song", "track", "音符", "单曲", "歌曲"],
  stroke: [P.circle(8.5, 17.5, 3), ...noteParts],
  fill: (h) => h.union(h.disc(8.5, 17.5, 3.9), bands(h, noteParts, 2.75)),
  secondary: (h) => h.disc(8.5, 17.5, 3),
});
badge(musicNote, "edit", { name: "composer", tags: ["composer", "songwriter", "compose", "作曲", "作曲家", "编曲"] });
badge(musicNote, "arrow-down", { name: "music-download", tags: ["download music", "save song", "下载音乐", "下载歌曲"] });
badge(musicNote, "arrow-up", { name: "music-upload", tags: ["upload music", "upload song", "上传音乐", "上传歌曲"] });
badge(musicNote, "shield", { name: "music-license", tags: ["music license", "royalty", "rights", "音乐授权", "版权音乐"] });
badge(musicNote, "share", { name: "export-audio", tags: ["export audio", "bounce", "mixdown", "导出音频", "导出声音"] });

// ---------- playlist family: list lines + a corner glyph ----------
{
  const lines = [P.line(3.5, 5, 20.5, 5), P.line(3.5, 10, 20.5, 10), P.line(3.5, 15, 10.5, 15)];
  const listFill = (h) => bands(h, lines, 2.75);
  const family = [
    [
      "playlist",
      ["playlist", "song list", "queue", "播放列表", "歌单"],
      [P.circle(16, 19, 2), P.line(18, 19, 18, 13.5), P.line(18, 13.5, 21, 14.75)],
      (h) => h.union(h.disc(16, 19, 2.9), bands(h, [P.line(18, 19, 18, 13.5), P.line(18, 13.5, 21, 14.75)], 2.75)),
      (h) => h.disc(16, 19, 2),
    ],
    [
      "playlist-add",
      ["add to playlist", "playlist add", "添加到歌单", "加入播放列表"],
      [P.line(17.5, 14, 17.5, 21), P.line(14, 17.5, 21, 17.5)],
    ],
    ["playlist-remove", ["remove from playlist", "playlist remove", "移出歌单", "移出播放列表"], [P.line(14, 17.5, 21, 17.5)]],
    [
      "playlist-play",
      ["play playlist", "play all", "播放歌单", "播放全部"],
      [tri([[14.5, 13.75], [21, 17.5], [14.5, 21.25]], 1)],
      (h) => grown(h, [[14.5, 13.75], [21, 17.5], [14.5, 21.25]], 1, 0.9),
      (h) => h.areaD(rpolyD([[14.5, 13.75], [21, 17.5], [14.5, 21.25]], 1)),
    ],
    [
      "playlist-shuffle",
      ["shuffle playlist", "random order", "随机播放", "打乱顺序"],
      [
        P.poly([[13, 14.25], [15, 14.25], [18.75, 20.25], [21, 20.25]]),
        P.poly([[13, 20.25], [15, 20.25], [18.75, 14.25], [21, 14.25]]),
        P.poly([[19.5, 12.75], [21, 14.25], [19.5, 15.75]]),
        P.poly([[19.5, 18.75], [21, 20.25], [19.5, 21.75]]),
      ],
    ],
  ];
  for (const [name, tags, glyph, glyphFill, secondary] of family) {
    add({
      name,
      tags,
      stroke: [...lines, ...glyph],
      fill: (h) => h.union(listFill(h), glyphFill ? glyphFill(h) : bands(h, glyph, 2.75)),
      secondary: secondary ?? ((h) => h.disc(17.5, 17.5, 4)),
    });
  }
}

// ---------- artist: person + note ----------
{
  const body = P.d("M2.5 20.5c.55-3.4 3.2-5.75 6.75-5.75 1.6 0 3 .45 4.1 1.25");
  const stem = [P.line(19.5, 18.5, 19.5, 10.5), P.line(19.5, 10.5, 22, 11.75)];
  add({
    name: "artist",
    tags: ["artist", "singer", "musician", "performer", "艺人", "歌手", "音乐人"],
    stroke: [P.circle(9.25, 7.75, 3.75), body, P.circle(17.25, 18.5, 2.25), ...stem],
    fill: (h) =>
      h.union(
        h.disc(9.25, 7.75, 4.5),
        h.areaD("M1.75 20.25c.65-4 3.75-6.25 7.5-6.25 1.9 0 3.6.55 4.9 1.55L13 21.5H2.75a1 1 0 0 1-1-1.25Z"),
        h.disc(17.25, 18.5, 3.1),
        bands(h, stem, 2.75),
      ),
    secondary: (h) => h.disc(9.25, 7.75, 3.75),
  });
}

// ---------- genre: tag with a note ----------
{
  const tag = rpolyD([[3, 3], [11.5, 3], [21, 12.5], [12.5, 21], [3, 11.5]], 2);
  const note = [P.dot(12, 15.75, 0.9), P.line(13.5, 15.75, 13.5, 10.5), P.line(13.5, 10.5, 16, 11.5)];
  add({
    name: "genre",
    tags: ["genre", "music category", "style", "曲风", "流派", "音乐分类"],
    stroke: [P.d(tag), P.circle(7.75, 7.75, 1.25), ...note],
    fill: (h) => h.sub(h.scaled(h.areaD(tag), 1.08), h.disc(7.75, 7.75, 1.6), h.disc(12, 15.75, 2), bands(h, note.slice(1), 1.6)),
    secondary: (h) => h.areaD(tag),
  });
}

// ---------- piano ----------
{
  const blacks = [P.rect(7.5, 4, 3, 8, 0.75), P.rect(13.5, 4, 3, 8, 0.75)];
  const dividers = [P.line(9, 12, 9, 20), P.line(15, 12, 15, 20)];
  add({
    name: "piano",
    tags: ["piano", "keys", "keyboard instrument", "钢琴", "键盘乐器", "琴键"],
    stroke: [P.rect(3, 4, 18, 16, 2.5), ...blacks, ...dividers],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(2.25, 3.25, 19.5, 17.5, 3.25), bands(h, dividers, 1.5), h.rrect(6.75, 3, 4.5, 9.75, 1.25), h.rrect(12.75, 3, 4.5, 9.75, 1.25)),
        h.rrect(7.75, 3, 2.5, 8.25, 0.5),
        h.rrect(13.75, 3, 2.5, 8.25, 0.5),
      ),
    secondary: (h) => h.rrect(3, 4, 18, 16, 2.5),
  });
}

// ---------- guitar (acoustic, diagonal) ----------
const guitarBody = H.union(H.disc(8, 16, 5), H.disc(11.75, 12.25, 3.6)).getPathData(null, 2);
const guitar = add({
  name: "guitar",
  tags: ["guitar", "acoustic", "instrument", "吉他", "乐器", "弦乐"],
  stroke: [P.d(guitarBody), P.circle(8.75, 15.25, 1.5), P.line(13.25, 10.75, 19, 5), P.line(18.5, 3.5, 20.5, 5.5)],
  fill: (h) =>
    h.union(
      h.sub(h.union(h.disc(8, 16, 6), h.disc(11.75, 12.25, 4.6)), h.disc(8.75, 15.25, 1.6)),
      h.band(P.line(13.25, 10.75, 19, 5), 2.75),
      h.band(P.line(18.5, 3.5, 20.5, 5.5), 3.5),
    ),
  secondary: (h) => h.areaD(guitarBody),
});

// ---------- violin (upright, waisted body with scroll) ----------
{
  const body =
    "M12 7c-2.6 0-4.25 1.3-4.25 3.25 0 1.1.95 1.6.95 2.25s-1.45 1.3-1.45 3.4c0 3 2 4.6 4.75 4.6s4.75-1.6 4.75-4.6c0-2.1-1.45-2.75-1.45-3.4s.95-1.15.95-2.25C16.25 8.3 14.6 7 12 7Z";
  const neck = P.line(12, 3.5, 12, 16.5);
  const bridge = P.line(10.25, 16.5, 13.75, 16.5);
  add({
    name: "violin",
    tags: ["violin", "fiddle", "strings", "orchestra", "小提琴", "弦乐", "提琴"],
    stroke: [P.d(body), neck, bridge, P.dot(12, 2.75, 0.6)],
    fill: (h) => h.union(h.sub(h.scaled(h.areaD(body), 1.12, h.pt(12, 13.75)), h.band(P.line(12, 8.5, 12, 16.5), 1.5), h.band(bridge, 1.5)), h.band(P.line(12, 2.5, 12, 7.5), 2.75), h.disc(12, 2.75, 1.9)),
    secondary: (h) => h.areaD(body),
  });
}

// ---------- drums (snare + sticks) ----------
{
  const top = "M4 11a8 3 0 1 0 16 0a8 3 0 1 0-16 0Z";
  const shell = "M4 11v6.5c0 1.66 3.58 3 8 3s8-1.34 8-3V11";
  const sticks = [P.line(5, 2.5, 10, 7.75), P.line(19, 2.5, 14, 7.75)];
  const lugs = [P.line(8, 13.75, 8, 19.5), P.line(16, 13.75, 16, 19.5)];
  add({
    name: "drums",
    tags: ["drums", "drum", "percussion", "snare", "鼓", "架子鼓", "打击乐"],
    stroke: [P.d(top), P.d(shell), ...sticks, ...lugs],
    fill: (h) =>
      h.union(
        h.sub(h.union(h.areaD("M3.25 11a8.75 3.75 0 0 1 17.5 0v6.5c0 2.1-3.9 3.75-8.75 3.75s-8.75-1.65-8.75-3.75Z")), h.bandD("M4 11.4c1 1.5 4.2 2.6 8 2.6s7-1.1 8-2.6", 1.5), bands(h, lugs, 1.5)),
        bands(h, sticks, 2.75),
      ),
    secondary: (h) => h.areaD(top),
  });
}

// ---------- synth (knobs over a keybed) ----------
{
  const keys = [P.line(7.25, 13, 7.25, 19), P.line(12, 13, 12, 19), P.line(16.75, 13, 16.75, 19)];
  const knobs = [P.circle(7, 9, 1.25), P.circle(11, 9, 1.25)];
  const fader = P.line(15, 9, 18, 9);
  add({
    name: "synth",
    tags: ["synthesizer", "synth", "keyboard", "electronic music", "合成器", "电子琴"],
    stroke: [P.rect(2.5, 5, 19, 14, 2.5), P.line(2.5, 13, 21.5, 13), ...keys, ...knobs, fader],
    fill: (h) =>
      h.sub(h.rrect(1.75, 4.25, 20.5, 15.5, 3.25), h.band(P.line(1, 13, 23, 13), 1.5), bands(h, keys, 1.5), h.disc(7, 9, 1.5), h.disc(11, 9, 1.5), h.band(fader, 1.5)),
    secondary: (h) => h.rrect(2.5, 13, 19, 6, 2),
  });
}

// ---------- midi (DIN connector) ----------
{
  const pins = [180, 225, 270, 315, 360].map((deg) => {
    const a = (deg * Math.PI) / 180;
    return [12 + 4.75 * Math.cos(a), 12.5 + 4.75 * Math.sin(a)];
  });
  const notch = P.line(10.75, 18.5, 13.25, 18.5);
  add({
    name: "midi",
    tags: ["midi", "din", "connector", "controller", "MIDI", "接口", "控制器"],
    stroke: [P.circle(12, 12, 9), ...pins.map(([x, y]) => P.dot(x, y, 0.5)), notch],
    fill: (h) => h.sub(h.disc(12, 12, 10), pins.map(([x, y]) => h.disc(x, y, 1.4)), h.band(notch, 1.75)),
    secondary: (h) => h.disc(12, 12, 9),
  });
}

// ---------- midi-track (piano roll) ----------
{
  const notes = [P.line(10.5, 8.5, 13.5, 8.5), P.line(14, 12, 17.5, 12), P.line(11, 15.5, 15, 15.5)];
  add({
    name: "midi-track",
    tags: ["midi track", "piano roll", "midi clip", "MIDI轨", "钢琴卷帘", "MIDI片段"],
    stroke: [P.rect(3, 4, 18, 16, 2.5), P.line(7.5, 4, 7.5, 20), ...notes],
    fill: (h) => h.sub(h.rrect(2.25, 3.25, 19.5, 17.5, 3.25), h.band(P.line(7.5, 2, 7.5, 22), 1.5), bands(h, notes, 2)),
    secondary: (h) => h.rrect(7.5, 4, 13.5, 16, 2.5),
  });
}

// ---------- metronome ----------
{
  const body = rpolyD([[9, 3], [15, 3], [19.5, 21], [4.5, 21]], 1.5);
  const arm = P.line(12, 17, 16.75, 7.5);
  const floor = P.line(6.25, 17, 17.75, 17);
  add({
    name: "metronome",
    tags: ["metronome", "tempo", "bpm", "beat", "节拍器", "速度", "节拍"],
    stroke: [P.d(body), floor, arm],
    fill: (h) => h.union(h.sub(h.scaled(h.areaD(body), 1.08, h.pt(12, 12.5)), h.band(floor, 1.5), h.band(P.line(12, 17, 17.5, 6), 1.5)), h.band(P.line(15.5, 10, 19, 3), 2.75)),
    secondary: (h) => h.areaD(body),
  });
}

// ---------- beat (pulse train) ----------
{
  const pulse = P.poly([[2, 12], [5, 12], [6.5, 6], [8, 18], [9.5, 12], [14.5, 12], [16, 6], [17.5, 18], [19, 12], [22, 12]]);
  add({
    name: "beat",
    tags: ["beat", "rhythm", "pulse", "节拍", "节奏", "鼓点"],
    stroke: [pulse],
    fill: (h) => h.band(pulse, 3),
    secondary: (h) => h.rrect(4, 5, 16, 14, 3),
  });
}

// ---------- beat-grid (step sequencer) ----------
{
  const grid = [P.line(3, 12, 21, 12), P.line(7.5, 4.5, 7.5, 19.5), P.line(12, 4.5, 12, 19.5), P.line(16.5, 4.5, 16.5, 19.5)];
  const steps = [[5.25, 8.25], [14.25, 8.25], [9.75, 15.75], [18.75, 15.75]];
  add({
    name: "beat-grid",
    tags: ["beat grid", "step sequencer", "drum pattern", "节拍网格", "音序器", "鼓机"],
    stroke: [P.rect(3, 4.5, 18, 15, 2.5), ...grid, ...steps.map(([x, y]) => P.dot(x, y, 0.4))],
    fill: (h) => h.sub(h.rrect(2.25, 3.75, 19.5, 16.5, 3.25), bands(h, grid, 1.25), steps.map(([x, y]) => h.disc(x, y, 1.2))),
    secondary: (h) => h.union(steps.map(([x, y]) => h.rrect(x - 2.25, y - 3.75, 4.5, 7.5, 0.75))),
  });
}

// ---------- key-signature (sharp + flat) ----------
{
  const sharp = [P.line(6.75, 6, 6.75, 19), P.line(10.25, 5, 10.25, 18), P.line(4.5, 10.5, 12.5, 8.5), P.line(4.5, 15.5, 12.5, 13.5)];
  const flat = [P.line(16, 3.5, 16, 20), P.d("M16 20c3-1.5 4.5-3 4.5-4.5s-1.5-2.75-4.5-1")];
  add({
    name: "key-signature",
    tags: ["key signature", "sharp", "flat", "music key", "调号", "升号", "降号"],
    stroke: [...sharp, ...flat],
    fill: (h) => bands(h, [...sharp, ...flat], 2.75),
    secondary: (h) => h.areaD("M16 20c3-1.5 4.5-3 4.5-4.5s-1.5-2.75-4.5-1Z"),
  });
}

// ---------- chord (stacked note heads) ----------
{
  const heads = [[9, 19.25], [9, 14.25], [9, 9.25]];
  const stem = P.line(11.5, 19.25, 11.5, 3.5);
  const flag = P.d("M11.5 3.5c.5 2.75 5.75 3.25 5.75 7.25");
  add({
    name: "chord",
    tags: ["chord", "harmony", "notes", "和弦", "和声"],
    stroke: [...heads.map(([x, y]) => P.dot(x, y, 1)), stem, flag],
    fill: (h) => h.union(heads.map(([x, y]) => h.disc(x, y, 2.4)), h.band(stem, 2.75), h.band(flag, 2.75)),
    secondary: (h) => h.rrect(6, 6, 6, 16, 3),
  });
}

// ---------- loop-audio (loop arrows around a waveform) ----------
{
  const arcs = [P.d("M4 12V9.5A3.5 3.5 0 0 1 7.5 6H19"), P.d("M20 12v2.5a3.5 3.5 0 0 1-3.5 3.5H5")];
  const heads = [P.poly([[16.5, 3.5], [19, 6], [16.5, 8.5]]), P.poly([[7.5, 15.5], [5, 18], [7.5, 20.5]])];
  const wave = [P.line(9.5, 10.75, 9.5, 13.25), P.line(12, 9.5, 12, 14.5), P.line(14.5, 10.75, 14.5, 13.25)];
  add({
    name: "loop-audio",
    tags: ["audio loop", "loop", "repeat clip", "音频循环", "循环片段"],
    stroke: [...arcs, ...heads, ...wave],
    fill: (h) => bands(h, [...arcs, ...heads, ...wave], 2.75),
    secondary: (h) => h.rrect(4, 6, 16, 12, 3.5),
  });
}

// ---------- sample / sample-pack / music-library / media (stacked-frame family) ----------
const waveBars = (x0, y, step, heights) => heights.map((hh, i) => P.line(x0 + i * step, y - hh / 2, x0 + i * step, y + hh / 2));
{
  const bars = waveBars(7, 12, 2.5, [3, 7, 4.5, 8, 3]);
  add({
    name: "sample",
    tags: ["sample", "audio clip", "one shot", "采样", "音频片段"],
    stroke: [P.rect(2.5, 4.5, 19, 15, 2.5), ...bars],
    fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), bands(h, bars, 1.6)),
    secondary: (h) => h.rrect(2.5, 4.5, 19, 15, 2.5),
  });
}
const front = P.rect(2.5, 7.5, 15, 13, 2.5);
const backCorner = P.d("M6.5 4H19a2.5 2.5 0 0 1 2.5 2.5v10");
const stacked = (name, tags, inner, innerKnock) =>
  add({
    name,
    tags,
    stroke: [front, backCorner, ...inner],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 6.75, 16.5, 14.5, 3.25), innerKnock(h)), h.band(backCorner, 2.75)),
    secondary: (h) => h.rrect(2.5, 7.5, 15, 13, 2.5),
  });
{
  const bars = waveBars(6.5, 14, 2.25, [3, 6, 4, 6.5, 2.5]);
  stacked("sample-pack", ["sample pack", "sound kit", "sample library", "采样包", "音色包"], bars, (h) => bands(h, bars, 1.6));
  const note = [P.dot(8.5, 16.5, 0.9), P.line(10, 16.5, 10, 11), P.line(10, 11, 12.75, 12.25)];
  stacked("music-library", ["music library", "song library", "my music", "音乐库", "曲库"], note, (h) =>
    h.union(h.disc(8.5, 16.5, 2), bands(h, note.slice(1), 1.6)),
  );
}
const mediaTri = [[8.25, 11], [12.75, 14], [8.25, 17]];
const media = stacked("media", ["media", "media file", "content", "audio video", "媒体", "媒体文件", "影音"], [tri(mediaTri)], (h) => grown(h, mediaTri, 0.75, 0.75));

// ---------- stem (separated tracks: three wave lanes) ----------
{
  const lane = (y) => P.d(`M3 ${y}c1.5-2.25 3-2.25 4.5 0s3 2.25 4.5 0 3-2.25 4.5 0 3 2.25 4.5 0`);
  const lanes = [lane(6), lane(12), lane(18)];
  add({
    name: "stem",
    tags: ["stem", "stems", "separated tracks", "multitrack", "分轨", "音轨分离", "多轨"],
    stroke: lanes,
    fill: (h) => bands(h, lanes, 2.75),
    secondary: (h) => h.rrect(2, 2.5, 20, 19, 3),
  });
}

// ---------- vocals (handheld mic) / instrumental (vocals off) ----------
const vocals = add({
  name: "vocals",
  tags: ["vocals", "singing", "karaoke", "voice", "人声", "演唱", "卡拉OK"],
  stroke: [P.circle(15.5, 8.5, 4.5), P.line(11.2, 7.2, 16.8, 12.8), P.line(12.25, 11.75, 5, 19), P.line(5, 19, 3.75, 20.25)],
  fill: (h) => h.union(h.sub(h.disc(15.5, 8.5, 5.4), h.band(P.line(10.5, 6.5, 17.5, 13.5), 1.5)), h.band(P.line(12.5, 11.5, 5, 19), 3.5), h.band(P.line(5, 19, 3.75, 20.25), 2.75)),
  secondary: (h) => h.disc(15.5, 8.5, 4.5),
});
add(withSlash(vocals, { name: "instrumental", tags: ["instrumental", "no vocals", "backing track", "伴奏", "纯音乐", "无人声"] }));

// =====================================================================
// §16 Media Library
// =====================================================================
badge(media, "arrow-down", { name: "import-media", tags: ["import media", "add media", "ingest", "导入媒体", "导入素材"] });
badge(media, "share", { name: "export-media", tags: ["export media", "output media", "导出媒体", "导出素材"] });
badge(media, "sync", { name: "media-sync", tags: ["sync media", "media sync", "同步媒体", "素材同步"] });
badge(media, "bolt", { name: "media-cache", tags: ["media cache", "cache", "render cache", "媒体缓存", "缓存"] });

// ---------- media-folder / media-folder-open / smart-bin ----------
const folderD = "M3.5 7a2 2 0 0 1 2-2h3.7a2 2 0 0 1 1.5.7l1.3 1.6h6.5a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z";
const folderTri = [[10.25, 10.75], [14.75, 13.5], [10.25, 16.25]];
const mediaFolder = add({
  name: "media-folder",
  tags: ["media folder", "media bin", "footage folder", "媒体文件夹", "素材箱"],
  stroke: [P.d(folderD), tri(folderTri)],
  fill: (h) => h.sub(h.scaled(h.areaD(folderD), 1.08), grown(h, folderTri, 0.75, 0.75)),
  secondary: (h) => h.areaD(folderD),
});
badge(mediaFolder, "settings", { name: "smart-bin", tags: ["smart bin", "smart folder", "auto collection", "智能素材箱", "智能文件夹"] });
{
  const back = "M3.5 18V7a2 2 0 0 1 2-2h3.7a2 2 0 0 1 1.5.7l1.3 1.6h5.5a2 2 0 0 1 2 2V11";
  const frontD = rpolyD([[3.5, 20], [6.5, 11], [21.5, 11], [18.5, 20]], 1.5);
  const t = [[11, 13.25], [14.75, 15.5], [11, 17.75]];
  add({
    name: "media-folder-open",
    tags: ["open media folder", "browse media", "打开媒体文件夹", "浏览素材"],
    stroke: [P.d(back), P.d(frontD), tri(t, 0.6)],
    fill: (h) =>
      h.union(
        h.sub(h.scaled(h.areaD(`${back}V12H3.5Z`), 1.07), h.scaled(h.areaD(frontD), 1.22, h.pt(12.5, 15.5))),
        h.sub(h.scaled(h.areaD(frontD), 1.08, h.pt(12.5, 15.5)), grown(h, t, 0.6, 0.75)),
      ),
    secondary: (h) => h.areaD(frontD),
  });
}

// ---------- collection (card stack) ----------
add({
  name: "collection",
  tags: ["collection", "album", "set", "stack", "合集", "专辑", "收藏集"],
  stroke: [P.rect(3, 9, 18, 12, 2.5), P.line(5.5, 5.75, 18.5, 5.75), P.line(8, 2.75, 16, 2.75)],
  fill: (h) => h.union(h.rrect(2.25, 8.25, 19.5, 13.5, 3.25), h.band(P.line(5.5, 5.75, 18.5, 5.75), 2.75), h.band(P.line(8, 2.75, 16, 2.75), 2.75)),
  secondary: (h) => h.rrect(3, 9, 18, 12, 2.5),
});

// ---------- catalog (book with entries) ----------
{
  const cover = "M5 19V5a2.5 2.5 0 0 1 2.5-2.5H19v15H7.5A2.5 2.5 0 0 0 5 20a2.5 2.5 0 0 0 2.5 2.5H19";
  const entries = [P.line(9, 7, 15, 7), P.line(9, 10.5, 13, 10.5)];
  add({
    name: "catalog",
    tags: ["catalog", "index", "directory", "listing", "目录", "编目", "清单"],
    stroke: [P.d(cover), ...entries],
    fill: (h) =>
      h.union(h.sub(h.areaD("M4.25 19V5a3.25 3.25 0 0 1 3.25-3.25h12.25v16.5H7.5a1.75 1.75 0 0 0 0 3.5h12.25v1.5H7.5A3.25 3.25 0 0 1 4.25 20Z"), bands(h, entries, 1.75))),
    secondary: (h) => h.areaD("M5 19V5a2.5 2.5 0 0 1 2.5-2.5H19v15H7.5A2.5 2.5 0 0 0 5 19Z"),
  });
}

// ---------- asset family (the safe drawn for system "asset") ----------
{
  const asset = setDef("./74-supply-assets.cjs", "asset");
  for (const [g, name, tags] of [
    ["minus", "asset-remove", ["remove asset", "delete asset", "移除资产", "删除素材"]],
    ["search", "asset-search", ["search assets", "find asset", "搜索资产", "查找素材"]],
    ["filter", "asset-filter", ["filter assets", "refine assets", "筛选资产", "素材筛选"]],
    ["sort", "asset-sort", ["sort assets", "order assets", "资产排序", "素材排序"]],
    ["star", "asset-rating", ["rate asset", "asset rating", "资产评分", "素材评级"]],
    ["heart", "asset-favorite", ["favorite asset", "liked asset", "收藏资产", "收藏素材"]],
    ["lock", "asset-lock", ["lock asset", "protected asset", "锁定资产", "锁定素材"]],
    ["archive", "asset-archive", ["archive asset", "cold storage", "归档资产", "素材归档"]],
    ["restore", "asset-restore", ["restore asset", "recover asset", "恢复资产", "还原素材"]],
    ["version", "asset-version", ["asset version", "revision", "资产版本", "素材版本"]],
    ["clock", "asset-history", ["asset history", "activity", "资产历史", "素材记录"]],
    ["info", "asset-info", ["asset info", "details", "资产信息", "素材详情"]],
    ["metadata", "asset-metadata", ["asset metadata", "properties", "资产元数据", "素材属性"]],
    ["duplicate", "asset-duplicate", ["duplicate asset", "copy asset", "复制资产", "复制素材"]],
    ["dot", "asset-online", ["asset online", "available", "资产在线", "素材可用"]],
  ]) {
    badge(asset, g, { name, tags });
  }
  add(withSlash(asset, { name: "asset-offline", tags: ["asset offline", "missing media", "unavailable", "资产离线", "素材离线", "媒体丢失"] }));
}

// ---------- media-scan (scan corners around play) ----------
{
  const corners = [
    P.d("M3 8V5.5A2.5 2.5 0 0 1 5.5 3H8"),
    P.d("M16 3h2.5A2.5 2.5 0 0 1 21 5.5V8"),
    P.d("M21 16v2.5a2.5 2.5 0 0 1-2.5 2.5H16"),
    P.d("M8 21H5.5A2.5 2.5 0 0 1 3 18.5V16"),
  ];
  const t = [[9.75, 8], [16, 12], [9.75, 16]];
  add({
    name: "media-scan",
    tags: ["scan media", "detect media", "media scan", "扫描媒体", "素材扫描"],
    stroke: [...corners, tri(t, 1)],
    fill: (h) => h.union(bands(h, corners, 2.75), grown(h, t, 1, 0.9)),
    secondary: (h) => h.rrect(3, 3, 18, 18, 2.5),
  });
}

// ---------- media-index (thumbnail list) ----------
{
  const thumbs = [4, 10, 16].map((y) => P.rect(3, y, 5.5, 4, 1));
  const rows = [6, 12, 18].map((y) => P.line(11.5, y, 21, y));
  add({
    name: "media-index",
    tags: ["media index", "media list", "thumbnail list", "媒体索引", "素材列表"],
    stroke: [...thumbs, ...rows],
    fill: (h) => h.union([4, 10, 16].map((y) => h.rrect(2.25, y - 0.75, 7, 5.5, 1.5)), bands(h, rows, 2.75)),
    secondary: (h) => h.union([4, 10, 16].map((y) => h.rrect(3, y, 5.5, 4, 1))),
  });
}

// ---------- media-proxy (small proxy frame over the original) ----------
{
  const back = P.rect(2.5, 3.5, 14, 11, 2);
  const frontR = P.rect(10, 11, 11.5, 9.5, 2);
  const knock = H.rrect(8.25, 9.25, 15, 13, 3);
  const backClipped = clipPrims([back], knock);
  knock.remove();
  const t = [[14, 13.5], [17.75, 15.75], [14, 18]];
  add({
    name: "media-proxy",
    tags: ["proxy", "proxy media", "low res copy", "代理文件", "代理素材"],
    stroke: [...backClipped, frontR, tri(t, 0.6)],
    fill: (h) =>
      h.union(
        h.sub(h.band(back, 2.5), h.rrect(8.5, 9.5, 14.5, 12.5, 3)),
        h.sub(h.rrect(9.25, 10.25, 13, 11, 2.75), grown(h, t, 0.6, 0.75)),
      ),
    secondary: (h) => h.rrect(2.5, 3.5, 14, 11, 2),
  });
}

// =====================================================================
// §17 Formats & Codecs (file-type pages; text codes are aliases)
// =====================================================================
const FILE = "M14 3H7a2.5 2.5 0 0 0-2.5 2.5v13A2.5 2.5 0 0 0 7 21h10a2.5 2.5 0 0 0 2.5-2.5V8.5Z";
const FOLD = "M14 3v4a1.5 1.5 0 0 0 1.5 1.5h4";
const fileFill = (h) => h.sub(h.scaled(h.areaD(FILE), 1.07), h.bandD("M14 1.5V7a1.75 1.75 0 0 0 1.75 1.75H21", 1.75));
function fileType(name, tags, glyph, knock) {
  return add({
    name,
    tags,
    stroke: [P.d(FILE), P.d(FOLD), ...glyph],
    fill: (h) => h.sub(fileFill(h), knock ? knock(h) : glyph.map((p) => h.band(p, 1.75))),
    secondary: (h) => h.areaD(FILE),
  });
}
fileType("srt-file", ["subtitle file", "srt", "vtt", "caption file", "字幕文件", "SRT"], [
  P.line(8.5, 14, 15.5, 14),
  P.line(10, 17.5, 14, 17.5),
]);
fileType("edl", ["edl", "edit decision list", "aaf", "omf", "timeline file", "剪辑决策表", "工程交换"], [
  P.line(7.75, 15.5, 16.25, 15.5),
  P.line(10.5, 12.5, 10.5, 18.5),
  P.line(13.5, 12.5, 13.5, 18.5),
]);
const gif = add(withGlyph(base("image"), "play", { name: "gif", tags: ["gif", "animated image", "apng", "animation", "动图", "GIF"] }));

// ---------- codec (chip with play) ----------
{
  const pins = [8.5, 15.5].flatMap((v) => [P.line(v, 3, v, 5.5), P.line(v, 18.5, v, 21), P.line(3, v, 5.5, v), P.line(18.5, v, 21, v)]);
  const t = [[10.25, 9], [15, 12], [10.25, 15]];
  add({
    name: "codec",
    tags: ["codec", "encode", "decode", "h264", "hevc", "编解码器", "编码", "解码"],
    stroke: [P.rect(5.5, 5.5, 13, 13, 2.5), tri(t, 0.75), ...pins],
    fill: (h) => h.union(h.sub(h.rrect(4.75, 4.75, 14.5, 14.5, 3.25), grown(h, t, 0.75, 0.75)), bands(h, pins, 2.75)),
    secondary: (h) => h.rrect(5.5, 5.5, 13, 13, 2.5),
  });
}

// =====================================================================
// §18 Import & Export
// =====================================================================

// ---------- import-camera ----------
{
  const bodyD = rpolyD([[2.5, 7], [7, 7], [8.75, 4], [15.25, 4], [17, 7], [21.5, 7], [21.5, 19.5], [2.5, 19.5]], 2);
  const lens = P.circle(12, 13, 3.75);
  const camera = {
    stroke: [P.d(bodyD), lens],
    fill: (h) => h.sub(h.scaled(h.areaD(bodyD), 1.08, h.pt(12, 12)), h.band(lens, 1.75)),
    secondary: (h) => h.areaD(bodyD),
  };
  badge(camera, "arrow-down", { name: "import-camera", tags: ["import from camera", "camera import", "从相机导入", "相机导入"] });
}

// ---------- import-card (SD card) ----------
{
  const card = rpolyD([[5, 2.5], [14.5, 2.5], [19, 7], [19, 21.5], [5, 21.5]], 1.75);
  const contacts = [P.line(8.5, 6, 8.5, 8.5), P.line(11.5, 6, 11.5, 8.5), P.line(14.5, 7.5, 14.5, 8.5)];
  const sd = {
    stroke: [P.d(card), ...contacts],
    fill: (h) => h.sub(h.scaled(h.areaD(card), 1.08), bands(h, contacts, 1.6)),
    secondary: (h) => h.areaD(card),
  };
  badge(sd, "arrow-down", { name: "import-card", tags: ["import from card", "sd card", "memory card", "从存储卡导入", "SD卡"] });
}
badge(base("link"), "arrow-down", { name: "import-url", tags: ["import from url", "link import", "从链接导入", "网址导入"] });

// ---------- export-* : base + outgoing (share) arrow ----------
badge(setDef("./90-media-device.cjs", "video"), "share", { name: "export-video", tags: ["export video", "render video", "导出视频", "输出视频"] });
badge(setDef("./90-media-device.cjs", "film"), "share", { name: "export-frame", tags: ["export frame", "still frame", "导出帧", "导出静帧"] });
badge(setDef("./90-media-device.cjs", "subtitle"), "share", { name: "export-subtitles", tags: ["export subtitles", "export captions", "导出字幕"] });
badge(setDef("./50-files-table.cjs", "file-text"), "share", { name: "export-transcript", tags: ["export transcript", "导出文稿", "导出转录"] });
badge(base("domain"), "arrow-up", { name: "publish-web", tags: ["publish to web", "web publish", "发布到网页", "网页发布"] });
badge(base("share"), "arrow-up", { name: "publish-social", tags: ["publish to social", "post", "发布到社交", "社交发布"] });

// ---------- render family: frame + play + progress ----------
const renderTri = [[10, 7.5], [14.5, 10.25], [10, 13]];
const render = add({
  name: "render",
  tags: ["render", "export render", "output", "渲染", "输出"],
  stroke: [P.rect(2.5, 4, 19, 16, 2.5), tri(renderTri), P.line(6.5, 16.5, 12, 16.5), P.dot(15, 16.5), P.dot(17.5, 16.5)],
  fill: (h) =>
    h.sub(h.rrect(1.75, 3.25, 20.5, 17.5, 3.25), grown(h, renderTri, 0.75, 0.75), h.band(P.line(6.5, 16.5, 12, 16.5), 1.75), h.disc(15, 16.5, 1), h.disc(17.5, 16.5, 1)),
  secondary: (h) => h.rrect(2.5, 4, 19, 16, 2.5),
});
for (const [g, name, tags] of [
  ["queue", "render-queue", ["render queue", "batch render", "渲染队列", "批量渲染"]],
  ["play", "render-start", ["start render", "render now", "开始渲染"]],
  ["stop", "render-stop", ["stop render", "cancel render", "停止渲染"]],
  ["pause", "render-pause", ["pause render", "hold render", "暂停渲染"]],
  ["check", "render-complete", ["render complete", "render done", "渲染完成"]],
  ["x", "render-failed", ["render failed", "render error", "渲染失败"]],
  ["settings", "output-settings", ["output settings", "export settings", "render settings", "输出设置", "导出设置"]],
]) {
  badge(render, g, { name, tags });
}

// ---------- transcode: sync arrows around play ----------
{
  const sync = setDef("./20-actions.cjs", "sync");
  const t = [[10, 9], [15, 12], [10, 15]];
  const transcode = add({
    name: "transcode",
    tags: ["transcode", "convert", "format conversion", "转码", "格式转换"],
    stroke: [...sync.stroke, tri(t, 0.75)],
    fill: (h) => h.union(sync.fill(h), h.areaD(rpolyD(t, 0.75))),
    secondary: (h) => h.disc(12, 12, 8),
  });
  badge(transcode, "queue", { name: "transcode-queue", tags: ["transcode queue", "conversion queue", "转码队列"] });
}

// ---------- preset (card with two sliders) ----------
{
  const tracks = [P.line(7, 9, 8.25, 9), P.line(11.75, 9, 17, 9), P.line(7, 15, 12.25, 15), P.line(15.75, 15, 17, 15)];
  const knobs = [P.circle(10, 9, 1.75), P.circle(14, 15, 1.75)];
  const preset = add({
    name: "preset",
    tags: ["preset", "saved settings", "template", "预设", "预设参数"],
    stroke: [P.rect(3, 3.5, 18, 17, 2.5), ...tracks, ...knobs],
    fill: (h) => h.sub(h.rrect(2.25, 2.75, 19.5, 18.5, 3.25), bands(h, [P.line(6.5, 9, 17.5, 9), P.line(6.5, 15, 17.5, 15)], 1.5), h.disc(10, 9, 2.6), h.disc(14, 15, 2.6)),
    secondary: (h) => h.rrect(3, 3.5, 18, 17, 2.5),
  });
  badge(preset, "arrow-down", { name: "preset-save", tags: ["save preset", "store preset", "保存预设"] });
  badge(preset, "arrow-up", { name: "preset-load", tags: ["load preset", "apply preset", "加载预设", "应用预设"] });
  badge(preset, "share", { name: "export-preset", tags: ["export preset", "share preset", "导出预设"] });
}

module.exports = {
  defs,
  aliases: {
    // Drawn identically to `move-to`, so these names alias it.
    "move-to": ["destination"],
    // Drawn identically to `folder-shared`, so these names alias it.
    "folder-shared": ["export-project"],
    // Drawn identically to `image-share`, so these names alias it.
    "image-share": ["export-image", "export-gif"],
    // §15 synonyms
    music: ["music-notes", "tracks"],
    "music-note": ["track", "song"],
    guitar: ["instrument"],
    metronome: ["tempo", "bpm"],
    vocals: ["acapella"],
    // §16
    collection: ["collections"],
    "media-folder": ["bin"],
    "asset-tag": ["asset-label"],
    "asset-transfer": ["asset-relocate"],
    "import-media": ["media-import"],
    "export-media": ["media-export"],
    // §17: containers / formats are their file type
    "file-video": ["media-file", "mp4", "mov", "mkv", "avi", "webm", "m4v", "mpeg", "mpg", "ts-video", "mxf", "wmv", "flv"],
    "file-image": ["jpg", "png", "webp", "heic", "tiff", "bmp", "svg", "raw-image"],
    gif: ["apng"],
    "file-audio": ["mp3", "wav", "aac", "m4a", "flac", "ogg", "opus", "aiff", "wma"],
    "srt-file": ["vtt", "ass-subtitle", "lrc"],
    "file-xml": ["xml-media"],
    edl: ["aaf", "omf"],
    codec: ["h264", "h265", "hevc", "av1", "vp9", "prores", "dnxhd", "encode"],
    // §18
    import: ["import-file"],
    "folder-download": ["import-folder"],
    "cloud-download": ["import-cloud"],
    export: ["output"],
    share: ["share-export"],
    download: ["download-export"],
  },
};
