// Set 123: Home — Laundry, Cleaning, Storage & Organization, Lighting (home-icon-library §12–§15).
// Appliances share one body (rounded box + control strip); care modes share one wash tub.
// Synonyms and look-alikes alias one drawing; generic objects alias existing catalog icons.
const kit = require("../home-kit.cjs")();
const { P, defs, aliases, alias, mk, bands, rp, T, ell, primD, tfAll, water, look, badge, slash } = kit;

/** A droplet with its tip at (x, y - 1.6r). */
const dropD = (x, y, r) => `M${x} ${+(y - r * 1.6).toFixed(2)}c${r * 0.55} ${r * 0.7} ${r} ${r * 1.1} ${r} ${r * 1.6}a${r} ${r} 0 0 1-${r * 2} 0c0-${r * 0.5} ${r * 0.45}-${r * 0.9} ${r}-${r * 1.6}Z`;
/** A four-point sparkle centred on (x, y). */
const sparkD = (x, y, r) => {
  const k = r * 0.28;
  return `M${x} ${y - r}C${x + k} ${y - k} ${x + k} ${y - k} ${x + r} ${y}C${x + k} ${y + k} ${x + k} ${y + k} ${x} ${y + r}C${x - k} ${y + k} ${x - k} ${y + k} ${x - r} ${y}C${x - k} ${y - k} ${x - k} ${y - k} ${x} ${y - r}Z`;
};
const spark = (x, y, r) => P.d(sparkD(x, y, r));

// Badge-zone glyphs (around 18, 18).
const G = {
  sparkle: [P.d(sparkD(18, 18, 3.75))],
  stain: [P.circle(16.75, 19, 1.75), P.circle(20, 15.75, 1)],
  wifi: [P.d("M14.5 16.75a5 5 0 0 1 7 0"), P.d("M16.25 18.75a2.5 2.5 0 0 1 3.5 0"), P.dot(18, 21, 0.6)],
  sun: [P.circle(18, 18, 1.75), P.line(18, 14, 18, 14.5), P.line(18, 21.5, 18, 22), P.line(14, 18, 14.5, 18), P.line(21.5, 18, 22, 18)],
  snow: [P.line(18, 14.25, 18, 21.75), P.line(14.75, 16.1, 21.25, 19.9), P.line(14.75, 19.9, 21.25, 16.1)],
  waves: [P.d("M15 15.5a4.25 4.25 0 0 1 6 0"), P.d("M16.5 18a2 2 0 0 1 3 0"), P.dot(18, 20.75, 0.6)],
};

// =====================================================================
// §12 Laundry
// =====================================================================
const washer = (() => {
  const body = P.rect(4, 2.5, 16, 19, 2.5);
  const strip = P.line(4, 7, 20, 7);
  const door = P.circle(12, 14, 4.25);
  const knobs = [P.dot(7.25, 4.75, 0.5), P.dot(9.75, 4.75, 0.5)];
  return mk("washing-machine", ["washing machine", "washer", "front load", "laundry", "洗衣机", "滚筒洗衣机", "洗衣"], [body, strip, door, ...knobs], {
    solid: [body],
    knock: [strip, door, ...knobs],
  });
})();
alias("washing-machine", "washer-front-load");
{
  const panel = P.rect(4, 2.5, 16, 4.5, 1.5);
  const body = P.rect(4, 8, 16, 13.5, 2.5);
  const lid = P.line(7.5, 11.5, 16.5, 11.5);
  const knob = P.dot(16.5, 4.75, 0.5);
  mk("washer-top-load", ["top load washer", "washing machine", "top loader", "laundry", "波轮洗衣机", "顶开洗衣机", "洗衣机"], [panel, body, lid, knob], {
    solid: [panel, body],
    knock: [lid, knob],
  });
}
{
  const body = P.rect(4, 2.5, 16, 19, 2.5);
  const strip = P.line(4, 7, 20, 7);
  const door = P.circle(12, 14, 4.25);
  const heat = [P.d("M10.75 12c-.6.6-.6 1.4 0 2s.6 1.4 0 2"), P.d("M13.25 12c-.6.6-.6 1.4 0 2s.6 1.4 0 2")];
  const knob = P.dot(7.25, 4.75, 0.5);
  mk("dryer", ["dryer", "tumble dryer", "clothes dryer", "laundry", "烘干机", "干衣机", "滚筒烘干机"], [body, strip, door, ...heat, knob], {
    fill: (h) => h.union(h.sub(h.area(body), bands(h, [strip, door, knob], 1.5)), h.sub(h.disc(12, 14, 3.5), bands(h, heat, 1.25))),
    sec: (h) => h.area(body),
  });
}
{
  const top = P.rect(5, 2.5, 14, 9.25, 2);
  const bot = P.rect(5, 12.25, 14, 9.25, 2);
  const doors = [P.circle(12, 7.25, 2.75), P.circle(12, 17, 2.75)];
  mk("washer-dryer", ["washer dryer", "stacked laundry", "washer and dryer", "laundry", "洗烘一体", "洗衣烘干机", "叠放洗烘"], [top, bot, ...doors], {
    solid: [top, bot],
    knock: doors,
  });
}
{
  const bag = P.d("M6.5 9.5h11l1.75 9.75a2 2 0 0 1-2 2.25H6.75a2 2 0 0 1-2-2.25Z");
  const neck = P.poly([[8.5, 9.5], [10, 6], [14, 6], [15.5, 9.5]]);
  const ties = [ell(10, 3.75, 1.75, 1.1, -25), ell(14, 3.75, 1.75, 1.1, 25)];
  const tie = P.line(8, 9.5, 16, 9.5);
  mk("laundry-bag", ["laundry bag", "laundry sack", "dirty laundry", "drawstring bag", "洗衣袋", "脏衣袋", "收纳袋"], [bag, neck, ...ties, tie], {
    solid: [bag],
    knock: [tie],
  });
}
const hangerParts = () => [P.d("M12 9V7.5a2 2 0 1 0-2-2"), P.d("M12 9l-8.4 6.3a1.25 1.25 0 0 0 .75 2.2h15.3a1.25 1.25 0 0 0 .75-2.2Z")];
{
  const [hook, body] = hangerParts();
  mk("clothes-hanger", ["clothes hanger", "hanger", "coat hanger", "wardrobe", "衣架", "挂衣架", "晾衣架"], [hook, body], {
    sec: (h) => h.areaD("M12 9l-8.4 6.3a1.25 1.25 0 0 0 .75 2.2h15.3a1.25 1.25 0 0 0 .75-2.2Z"),
  });
}
{
  const legs = [P.line(6, 4, 3, 21.5), P.line(18, 4, 21, 21.5)];
  const rails = [P.line(4, 4, 20, 4), P.line(4.4, 9.5, 19.6, 9.5), P.line(3.6, 15, 20.4, 15)];
  const towel = P.rect(8.5, 4, 5.5, 8.5, 1);
  mk("drying-rack", ["drying rack", "clothes airer", "laundry rack", "airer", "晾衣架", "晾晒架", "落地晾衣架"], [...legs, ...rails, towel], {
    solid: [towel],
    sep: [towel],
  });
}
{
  const line = P.d("M2 5c5 3 15 3 20 0");
  const shirt = rp([[5.5, 7.25], [7.25, 7.75], [9, 7.75], [10.75, 7.25], [12, 9.75], [10.75, 10.5], [10.75, 15.5], [5.5, 15.5], [5.5, 10.5], [4.25, 9.75]], 0.6);
  const sock = rp([[15, 7.75], [17.75, 7.75], [17.75, 13.5], [19.5, 15], [18.25, 17], [15, 15]], 0.75);
  mk("clothesline", ["clothesline", "washing line", "hang laundry", "drying", "晾衣绳", "晾衣线", "晾晒"], [line, shirt, sock], { solid: [shirt, sock], sep: [shirt, sock] });
}
{
  const parts = tfAll([P.rect(8.5, 2.5, 3, 19, 1.5), P.rect(12.5, 2.5, 3, 19, 1.5), P.circle(12, 13.5, 2.25)], { r: 35 });
  mk("clothespin", ["clothespin", "clothes peg", "peg", "laundry clip", "衣夹", "晾衣夹", "夹子"], parts, { solid: parts.slice(0, 2), knock: [parts[2]] });
}
{
  const board = P.d("M2.5 9.5h14c3 0 5 1 5 2.25S19.5 14 16.5 14h-14Z");
  const legs = [P.line(6.5, 14, 15.5, 21.5), P.line(15.5, 14, 6.5, 21.5)];
  mk("ironing-board", ["ironing board", "iron board", "ironing", "pressing", "熨衣板", "烫衣板", "熨板"], [board, ...legs], { solid: [board] });
}
const IRON = "M2.5 19h18.5v-4a5 5 0 0 0-5-5H9.25Z";
const ironParts = () => [P.d(IRON), P.d("M9.5 10V7.5A1.5 1.5 0 0 1 11 6h8.5"), P.line(17, 6, 17, 10), P.line(7, 16, 15.5, 16)];
{
  const [sole, grip, post, line] = ironParts();
  mk("iron", ["iron", "clothes iron", "ironing", "press", "熨斗", "电熨斗", "熨烫"], [sole, grip, post, line], { solid: [sole], knock: [line] });
}
{
  const [sole, grip, post, line] = ironParts().map((p) => T(primD(p), { s: 0.82, at: [22, 21] }));
  const steam = [P.d("M4 9.5c-1-1.25 1-2 0-3.25"), P.d("M7 8c-1-1.25 1-2 0-3.25")];
  mk("steam-iron", ["steam iron", "iron", "steam", "ironing", "蒸汽熨斗", "熨斗", "蒸汽"], [sole, grip, post, line, ...steam], { solid: [sole], knock: [line] });
}
{
  const head0 = P.rect(12.5, 2.5, 7.5, 4.5, 2);
  const pole = P.line(8, 6, 8, 19);
  const hose = P.d("M13.5 7c-1.5 3-1 7 0 9.5s1 3.5-1 3.5H11");
  const base = P.rect(4, 18.5, 8, 3, 1.25);
  const hook = P.d("M8 6V4.5a2 2 0 0 1 2-2");
  const steam = [P.d("M21.5 10c-.75-.75.75-1.5 0-2.25")];
  mk("garment-steamer", ["garment steamer", "clothes steamer", "steamer", "steam", "挂烫机", "蒸汽挂烫机", "熨烫机"], [head0, pole, hose, base, hook, ...steam], {
    solid: [head0, base],
  });
}
const BOTTLE_H = "M7.5 7.5h8l3 3.75V20a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 20v-10.5a2 2 0 0 1 2-2Z";
{
  const jug = P.d(BOTTLE_H);
  const cap = P.rect(7.5, 3, 4.5, 3, 1);
  const handle = P.d("M14 10h2.5v4");
  const label = P.circle(11, 16, 2);
  mk("detergent", ["detergent", "laundry detergent", "washing liquid", "soap", "洗衣液", "洗涤剂", "洗衣剂"], [jug, cap, handle, label], {
    solid: [jug, cap],
    knock: [handle, label],
  });
}
{
  const pod = P.rect(3.5, 5, 17, 14, 6);
  const split = [P.d("M3.75 14c3-.75 5-4.5 8.25-4.5s5.25 3.75 8.25 3")];
  mk("laundry-pod", ["laundry pod", "detergent capsule", "capsule", "pod", "洗衣凝珠", "洗衣球", "洗涤胶囊"], [pod, ...split], { solid: [pod], knock: split });
}
{
  const bottle = P.d("M9 3h4v2.5l3 2.5a2 2 0 0 1 .75 1.55V20A1.5 1.5 0 0 1 15.25 21.5h-8.5A1.5 1.5 0 0 1 5.25 20V9.55A2 2 0 0 1 6 8l3-2.5Z");
  const feather = P.d("M8.5 18.5c3-1 5-3.5 5.5-6.75-2.75.5-4.75 2.75-5.5 6.75Z");
  const spine = P.line(8.5, 18.5, 11, 15.5);
  const spark0 = spark(19.75, 4.5, 2.25);
  mk("fabric-softener", ["fabric softener", "softener", "conditioner", "laundry", "柔顺剂", "衣物柔顺剂", "织物柔顺剂"], [bottle, feather, spine, spark0], {
    fill: (h) => h.union(h.sub(h.area(bottle), h.area(feather), h.band(feather, 1.5)), h.area(spark0)),
    sec: (h) => h.area(bottle),
  });
}
{
  const jug = P.d(BOTTLE_H);
  const cap = P.rect(7.5, 3, 4.5, 3, 1);
  const tri = P.poly([[12, 12.5], [15, 18], [9, 18]], true);
  mk("bleach", ["bleach", "chlorine", "whitener", "laundry", "漂白剂", "漂白水", "消毒漂白"], [jug, cap, tri], { solid: [jug, cap], knock: [tri] });
}
{
  const pen = T(primD(P.rect(10.5, 2.5, 4.5, 13, 2)), { r: 35, at: [12.75, 9] });
  const tip = T("M11.5 15.5h2.5l-.5 2.5h-1.5Z", { r: 35, at: [12.75, 9] });
  const blot = P.d("M4.5 16.5c1-1.5 3.5-1.75 4.5-.25s2.5.75 2.75 2.25-1.25 3-3.25 3-3.25-.25-4-1.5-.75-2.25 0-3.5Z");
  const sp = spark(19.5, 17.5, 2.5);
  mk("stain-remover", ["stain remover", "spot remover", "stain pen", "laundry", "去渍笔", "去污剂", "衣物去渍"], [pen, tip, blot, sp], { solid: [pen, tip, sp], sec: (h) => h.area(blot) });
}
{
  const roller = P.rect(3, 3.5, 14, 6.5, 2.5);
  const stripes = [P.line(7, 3.5, 7, 10), P.line(11, 3.5, 11, 10)];
  const arm = P.d("M17 6.75h2a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-7V15");
  const grip = P.rect(10.5, 15, 3, 6.5, 1.5);
  mk("lint-roller", ["lint roller", "lint remover", "sticky roller", "fluff", "粘毛器", "除毛滚筒", "粘尘滚"], [roller, ...stripes, arm, grip], {
    solid: [roller, grip],
    knock: stripes,
  });
}
{
  const bag = P.rect(3.5, 5.5, 17, 15, 3);
  const zip = P.line(3.5, 9, 20.5, 9);
  const pull = P.rect(13, 3, 2.5, 4, 1);
  const mesh = [P.line(8, 9, 8, 20.5), P.line(12, 9, 12, 20.5), P.line(16, 9, 16, 20.5), P.line(3.5, 13, 20.5, 13), P.line(3.5, 16.75, 20.5, 16.75)];
  mk("laundry-net", ["laundry net", "mesh wash bag", "delicates bag", "laundry", "洗衣网袋", "洗护袋", "网袋"], [bag, zip, pull, ...mesh], {
    fill: (h) => h.union(h.sub(h.area(bag), bands(h, [zip, ...mesh], 1.25)), h.band(bag, 2.5), h.area(pull)),
    sec: (h) => h.area(bag),
  });
}
{
  const top = P.rect(3.5, 7.5, 17, 5.5, 1.5);
  const collar = P.poly([[9, 7.5], [12, 10.25], [15, 7.5]]);
  const bot = P.rect(3.5, 14.5, 17, 5.5, 1.5);
  mk("folding-clothes", ["folding clothes", "folded laundry", "fold", "stack of clothes", "叠衣服", "叠好的衣物", "折叠衣物"], [top, collar, bot], {
    solid: [top, bot],
    knock: [collar],
  });
}
const shirt = look("shirt");
badge(shirt, G.sparkle, { name: "clean-clothes", tags: ["clean clothes", "fresh laundry", "washed", "clean", "干净衣物", "洁净衣服", "已洗衣物"] });
badge(shirt, G.stain, { name: "dirty-clothes", tags: ["dirty clothes", "dirty laundry", "stained", "unwashed", "脏衣服", "待洗衣物", "脏衣物"] });
{
  const arc = P.d("M19.5 9.5A8 8 0 1 0 20 14");
  const head0 = P.poly([[16.75, 9.75], [19.75, 9.75], [19.75, 6.5]]);
  const drop = P.d(dropD(12, 14.5, 2.5));
  mk("wash-cycle", ["wash cycle", "washing program", "cycle", "wash", "洗涤程序", "洗衣程序", "洗涤循环"], [arc, head0, drop], { solid: [drop] });
}
const TUB = "M3 9l1.75 10.25a1.5 1.5 0 0 0 1.5 1.25h11.5a1.5 1.5 0 0 0 1.5-1.25L21 9";
const tubWave = () => P.d("M3 9c1.5-1.25 3-1.25 4.5 0s3 1.25 4.5 0 3-1.25 4.5 0 3 1.25 4.5 0");
{
  const tub = P.d(TUB);
  const drops = [P.d(dropD(9, 5.5, 1.5)), P.d(dropD(15, 5.5, 1.5))];
  const wave = tubWave();
  mk("rinse", ["rinse", "rinse cycle", "rinsing", "water", "漂洗", "清水漂洗", "冲洗"], [tub, wave, ...drops], {
    solid: drops,
    sec: (h) => h.areaD(`${TUB}Z`),
  });
}
{
  const drum = P.circle(12, 12, 4);
  const arcs = [P.d("M12 3a9 9 0 0 1 8.5 6"), P.d("M12 21a9 9 0 0 1-8.5-6")];
  const heads = [P.poly([[21, 6], [20.5, 9], [17.5, 8.25]]), P.poly([[3, 18], [3.5, 15], [6.5, 15.75]])];
  mk("spin-dry", ["spin dry", "spin cycle", "spin", "dewater", "脱水", "甩干", "离心脱水"], [drum, ...arcs, ...heads], { solid: [drum] });
}
{
  const tub = P.d("M3 6l1.75 8.5a1.5 1.5 0 0 0 1.5 1.25h11.5a1.5 1.5 0 0 0 1.5-1.25L21 6");
  const wave = P.d("M3 6c1.5-1.25 3-1.25 4.5 0s3 1.25 4.5 0 3-1.25 4.5 0 3 1.25 4.5 0");
  const unders = [P.line(4, 18.5, 20, 18.5), P.line(4, 21.5, 20, 21.5)];
  mk("delicate-wash", ["delicate wash", "gentle cycle", "delicates", "hand wash", "轻柔洗", "柔洗", "精细洗涤"], [tub, wave, ...unders], {
    sec: (h) => h.areaD("M3 6l1.75 8.5a1.5 1.5 0 0 0 1.5 1.25h11.5a1.5 1.5 0 0 0 1.5-1.25L21 6Z"),
  });
}
{
  const tub = P.d(TUB);
  const wave = tubWave();
  const bolt = P.poly([[13, 11], [10, 15.25], [12.75, 15.25], [11, 19]]);
  mk("quick-wash", ["quick wash", "fast wash", "express cycle", "rapid", "快洗", "快速洗", "速洗"], [tub, wave, bolt], {
    fill: (h) => h.sub(h.union(h.areaD(`${TUB}Z`), bands(h, [tub, wave])), h.band(bolt, 1.5)),
    sec: (h) => h.areaD(`${TUB}Z`),
  });
}
{
  const sq = P.rect(3.5, 3.5, 17, 17, 2.5);
  const ring = P.circle(12, 12, 5.25);
  const dot0 = P.dot(12, 12, 0.6);
  mk("dry-mode", ["dry mode", "tumble dry", "drying", "dry", "烘干模式", "烘干", "滚筒烘干"], [sq, ring, dot0], { solid: [sq], knock: [ring, dot0] });
}

// =====================================================================
// §13 Cleaning
// =====================================================================
alias("clean", "broom");
alias("trash", "trash-bin");
alias("recycle", "recycling");
alias("gloves", "gloves-cleaning");
{
  const pan = P.d("M2.5 20.5l3-7.5h13l3 7.5Z");
  const handle = P.line(12, 13, 12, 5);
  const grip = P.line(12, 5, 12, 2.5);
  const lip = P.line(5.5, 17, 18.5, 17);
  mk("dustpan", ["dustpan", "dust pan", "sweep", "cleaning", "簸箕", "撮箕", "畚斗"], [pan, handle, grip, lip], {
    fill: (h) => h.union(h.sub(h.area(pan), h.band(lip, 1.5)), h.band(pan, 2.5), h.band(handle, 2.5), h.band(grip, 3.5)),
    sec: (h) => h.area(pan),
  });
}
{
  const handle = P.line(17.5, 2.5, 11.5, 14.5);
  const head0 = rp([[7, 14.5], [16, 14.5], [19, 21.5], [4, 21.5]], 1);
  const strands = [P.line(8.5, 17, 7.5, 21.5), P.line(11.5, 17, 11.5, 21.5), P.line(14.5, 17, 15.5, 21.5)];
  mk("mop", ["mop", "floor mop", "mopping", "cleaning", "拖把", "墩布", "拖地"], [handle, head0, ...strands], { solid: [head0], knock: strands });
}
{
  const pail = P.d("M4.5 8.5h15l-1.75 11.75a1.5 1.5 0 0 1-1.5 1.25h-8.5a1.5 1.5 0 0 1-1.5-1.25Z");
  const handle = P.d("M4.5 8.5a7.5 6 0 0 1 15 0");
  const wave = water(12.5, 6.5, 17.5, 0.8, 3.75);
  mk("bucket", ["bucket", "pail", "mop bucket", "water", "水桶", "桶", "提桶"], [pail, handle, wave], { solid: [pail], knock: [wave] });
}
{
  const can = ell(7, 17, 4.5, 3.5);
  const wheel = P.circle(7, 17, 1.25);
  const hose = P.d("M10.5 14.5c2-1.5 1.5-5 3.5-7.5S18 5 18 3");
  const wand = P.line(18, 3, 19, 18);
  const nozzle = P.rect(15, 18, 7, 3, 1.25);
  mk("vacuum", ["vacuum", "vacuum cleaner", "hoover", "cleaning", "吸尘器", "真空吸尘器", "吸尘"], [can, wheel, hose, wand, nozzle], {
    solid: [can, nozzle],
    knock: [wheel],
  });
}
{
  const grip = P.d("M13 2.5h3a1.5 1.5 0 0 1 1.5 1.5v2.5");
  const wand = P.line(13, 4.5, 11, 17.5);
  const motor = T(primD(P.rect(11.5, 6, 4.5, 7, 2)), { r: 9, at: [13.75, 9.5] });
  const head0 = P.rect(5, 17.5, 12, 4, 1.75);
  mk("vacuum-stick", ["stick vacuum", "cordless vacuum", "upright vacuum", "cleaning", "立式吸尘器", "无线吸尘器", "手持杆式吸尘器"], [grip, wand, motor, head0], {
    solid: [motor, head0],
    sep: [motor],
  });
}
{
  const disc = P.circle(12, 12, 9);
  const bumper = P.d("M5.5 8.5a7.5 7.5 0 0 1 13 0");
  const btn = P.circle(12, 13.5, 2);
  mk("robot-vacuum", ["robot vacuum", "robotic vacuum", "roomba", "smart cleaner", "扫地机器人", "扫地机", "机器人吸尘器"], [disc, bumper, btn], {
    solid: [disc],
    knock: [bumper, btn],
  });
}
{
  const body = P.d("M8 8h9.5a3 3 0 0 1 3 3v2.5a3 3 0 0 1-3 3H11l-3-3H3.5v-2.5Z");
  const handle = P.d("M12 8V6a2 2 0 0 1 2-2h4.5a2 2 0 0 1 2 2v5");
  const vent = [P.line(14, 11.25, 17.5, 11.25), P.line(14, 13.75, 17.5, 13.75)];
  mk("handheld-vacuum", ["handheld vacuum", "hand vacuum", "dustbuster", "cordless", "手持吸尘器", "便携吸尘器", "车载吸尘器"], [body, handle, ...vent], {
    solid: [body],
    knock: vent,
  });
}
{
  const handle = P.d("M10 2.5h4");
  const pole = P.line(12, 2.5, 12, 7);
  const tank = P.rect(8, 7, 8, 9, 2);
  const level = P.line(10, 12.5, 14, 12.5);
  const head0 = P.rect(5.5, 16, 13, 3, 1.25);
  const fringe = [P.line(4, 21.5, 6, 21.5), P.line(8, 21.5, 10, 21.5), P.line(12, 21.5, 14, 21.5), P.line(16, 21.5, 18, 21.5), P.line(20, 21.5, 20.5, 21.5)];
  mk("carpet-cleaner", ["carpet cleaner", "carpet shampooer", "rug cleaner", "cleaning", "地毯清洗机", "洗地毯机", "地毯清洁"], [handle, pole, tank, level, head0, ...fringe], {
    solid: [tank, head0],
    knock: [level],
  });
}
{
  const tank = P.rect(3, 11, 9, 10.5, 2.5);
  const cap = P.rect(5.5, 8.5, 4, 2.5, 1);
  const hose = P.d("M12 15c3 0 3-6 6-6");
  const gun = P.line(18, 9, 21, 5);
  const steam = [P.d("M17.5 4.5c-.75-.75.75-1.5 0-2.25"), P.d("M14.5 6c-.75-.75.75-1.5 0-2.25")];
  const gauge = P.circle(7.5, 16, 1.75);
  mk("steam-cleaner", ["steam cleaner", "steam mop", "steamer", "sanitize", "蒸汽清洁机", "蒸汽清洗机", "高温蒸汽"], [tank, cap, hose, gun, ...steam, gauge], {
    solid: [tank, cap],
    knock: [gauge],
  });
}
{
  const frame = P.rect(2.5, 2.5, 14, 14, 1.5);
  const cross = [P.line(9.5, 2.5, 9.5, 16.5), P.line(2.5, 9.5, 16.5, 9.5)];
  const blade = T(primD(P.rect(12, 13.5, 10, 2.75, 1.25)), { r: -40, at: [17, 14.9] });
  const handle = P.line(17.75, 16, 21.5, 21.5);
  mk("window-cleaner", ["window cleaner", "glass cleaner", "window washing", "wiper", "擦窗器", "擦玻璃", "窗户清洁"], [frame, ...cross, blade, handle], {
    solid: [blade],
    sep: [blade, handle],
    sec: (h) => h.area(frame),
  });
}
{
  const blade = P.rect(3, 4, 18, 4, 1.5);
  const handle = P.line(12, 8, 12, 21.5);
  const rubber = P.line(4.5, 4, 19.5, 4);
  mk("squeegee", ["squeegee", "window wiper", "scraper", "wiper", "刮水器", "玻璃刮", "刮板"], [blade, handle, rubber], { solid: [blade] });
}
{
  const handle = P.line(18.5, 21.5, 13, 13);
  const puff = P.d("M5.5 13.5a3 3 0 0 1-1.5-5.25A3.5 3.5 0 0 1 9.5 4a3.5 3.5 0 0 1 6 1.5 3 3 0 0 1 .5 5.75 3 3 0 0 1-4 2.25 3.5 3.5 0 0 1-6.5 0Z");
  mk("duster", ["duster", "dust brush", "cleaning", "dusting", "掸子", "除尘掸", "鸡毛掸"], [handle, puff], { solid: [puff] });
}
{
  const handle = P.line(12, 21.5, 12, 13.5);
  const feathers = [ell(12, 7.5, 2.25, 5.5), ell(7.25, 9.5, 2, 4.75, -30), ell(16.75, 9.5, 2, 4.75, 30)];
  const ferrule = P.line(10.5, 13.75, 13.5, 13.75);
  mk("feather-duster", ["feather duster", "duster", "dusting", "feathers", "鸡毛掸子", "羽毛掸", "掸子"], [handle, ...feathers, ferrule], {
    solid: feathers,
    sep: [feathers[0]],
  });
}
{
  const block = P.rect(3, 9, 18, 6, 2);
  const handle = P.d("M7 9V6.5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2V9");
  const bristles = [P.line(5.5, 15, 5.5, 20), P.line(9.5, 15, 9.5, 20), P.line(14.5, 15, 14.5, 20), P.line(18.5, 15, 18.5, 20)];
  mk("scrub-brush", ["scrub brush", "scrubbing brush", "brush", "scrub", "硬毛刷", "刷子", "清洁刷"], [block, handle, ...bristles], { solid: [block] });
}
{
  const head0 = P.circle(7.5, 16.5, 4.5);
  const bristles = [P.circle(7.5, 16.5, 2)];
  const handle = P.line(10.75, 13.25, 20.5, 3.5);
  mk("cleaning-brush", ["cleaning brush", "dish brush", "brush", "scrub", "清洁刷", "洗碗刷", "长柄刷"], [head0, ...bristles, handle], { solid: [head0], knock: bristles });
}
{
  const holder = P.d("M7 13h10l-1 7a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 8 20Z");
  const handle = P.line(12, 2.5, 12, 10);
  const brush = ell(12, 10.25, 3.5, 2);
  mk("toilet-brush", ["toilet brush", "loo brush", "bathroom brush", "cleaning", "马桶刷", "厕所刷", "马桶清洁刷"], [holder, handle, brush], {
    solid: [holder, brush],
    sep: [brush],
  });
}
{
  const sponge = P.rect(3, 9, 18, 10, 2.5);
  const holes = [P.circle(7.5, 13, 1.1), P.circle(12.5, 15.5, 1.1), P.circle(16.5, 12.5, 1.1)];
  const bubbles = [P.circle(8, 4.5, 1.75), P.circle(13, 3.75, 1)];
  mk("sponge-cleaning", ["sponge", "cleaning sponge", "scrub sponge", "wash", "海绵", "清洁海绵", "洗碗海绵"], [sponge, ...holes, ...bubbles], {
    fill: (h) => h.union(h.sub(h.area(sponge), ...holes.map((c) => h.disc(c.cx, c.cy, 1.6))), h.band(sponge, 2.5), bands(h, bubbles)),
    sec: (h) => h.area(sponge),
  });
}
const clothParts = () => [P.d("M4 4h16v13.5l-3.5 3.5H4Z"), P.d("M16.5 21v-3.5H20")];
{
  const [cloth, fold] = clothParts();
  mk("cloth", ["cloth", "rag", "cleaning cloth", "towel", "抹布", "清洁布", "擦布"], [cloth, fold], {
    fill: (h) => h.sub(h.union(h.area(cloth), h.band(cloth, 2.5)), h.band(fold, 1.5)),
    sec: (h) => h.area(cloth),
  });
}
{
  const [cloth, fold] = clothParts();
  const grid = [P.line(8, 4, 8, 21), P.line(12, 4, 12, 21), P.line(4, 8.5, 20, 8.5), P.line(4, 13, 20, 13)];
  mk("microfiber-cloth", ["microfiber cloth", "microfibre", "lint free cloth", "polishing cloth", "超细纤维布", "纤维抹布", "擦拭布"], [cloth, fold, ...grid], {
    fill: (h) => h.sub(h.union(h.area(cloth), h.band(cloth, 2.5)), h.band(fold, 1.5), bands(h, grid, 1.25)),
    sec: (h) => h.area(cloth),
  });
}
const SPRAY_BODY = "M8 11h7l1.25 9a1.5 1.5 0 0 1-1.5 1.5h-6.5a1.5 1.5 0 0 1-1.5-1.5Z";
const sprayParts = () => [P.d(SPRAY_BODY), P.d("M9 11V8h4.5v3"), P.d("M7.5 8V5.5h7.5l1.5 1.5"), P.line(10.5, 8, 10, 9.5)];
{
  const [body, neck, trig] = sprayParts();
  const mist = [P.dot(19.5, 4, 0.6), P.dot(21.25, 6, 0.6), P.dot(19.5, 8, 0.6), P.dot(21.25, 2.5, 0.6)];
  mk("cleaning-spray", ["cleaning spray", "spray bottle", "cleaner", "spray", "清洁喷雾", "喷壶", "清洁剂喷瓶"], [body, neck, trig, ...mist], { solid: [body] });
}
{
  const bottle = P.d("M9 7h6l1.5 3v10A1.5 1.5 0 0 1 15 21.5H9A1.5 1.5 0 0 1 7.5 20V10Z");
  const cap = P.rect(9.5, 2.5, 5, 4.5, 1.25);
  const bubbles = [P.circle(12, 14.5, 1.75), P.circle(19.5, 6, 1.5), P.circle(20, 10.5, 0.85)];
  mk("detergent-cleaning", ["cleaning detergent", "all purpose cleaner", "household cleaner", "detergent", "清洁剂", "多用途清洁剂", "家用清洁剂"], [bottle, cap, ...bubbles], {
    fill: (h) => h.union(h.sub(h.union(h.area(bottle), h.band(bottle, 2.5)), h.band(bubbles[0], 1.5)), h.area(cap), h.band(cap, 2.5), bands(h, bubbles.slice(1))),
    sec: (h) => h.area(bottle),
  });
}
{
  const [body, neck, trig] = sprayParts();
  const cross = [P.line(11.75, 13.5, 11.75, 18.5), P.line(9.25, 16, 14.25, 16)];
  const mist = [P.dot(19.5, 4, 0.6), P.dot(21.25, 6, 0.6), P.dot(19.5, 8, 0.6)];
  mk("disinfectant", ["disinfectant", "antibacterial spray", "sanitize", "germ killer", "消毒剂", "消毒喷雾", "杀菌剂"], [body, neck, trig, ...cross, ...mist], { solid: [body], knock: cross });
}
{
  const bottle = P.rect(6.5, 10, 11, 11.5, 2.5);
  const pump = P.d("M12 10V6.5h4.5V8");
  const top = P.line(10, 6.5, 14, 6.5);
  const drop = P.d(dropD(12, 17.25, 1.75));
  mk("sanitizer", ["hand sanitizer", "sanitizer", "pump bottle", "hygiene", "洗手液", "免洗洗手液", "消毒液"], [bottle, pump, top, drop], { solid: [bottle], knock: [drop] });
}
{
  const bar = T(primD(P.rect(3, 11, 15, 8.5, 3)), { r: -10, at: [10.5, 15.25] });
  const bubbles = [P.circle(17, 6, 2.25), P.circle(20.5, 10.5, 1.25), P.circle(12.5, 4.5, 1)];
  const shine = T("M6.5 14h5", { r: -10, at: [10.5, 15.25] });
  mk("soap-cleaning", ["soap", "soap bar", "cleaning soap", "bubbles", "肥皂", "香皂", "洗衣皂"], [bar, ...bubbles, shine], { solid: [bar], knock: [shine] });
}
{
  const bag = P.d("M5 10.5c0-1.5 2-2 7-2s7 .5 7 2l-1.25 9.5a2 2 0 0 1-2 1.5h-7.5a2 2 0 0 1-2-1.5Z");
  const knot = P.d("M10.5 8.5l1.5-2.5 1.5 2.5");
  const ears = [ell(9.75, 4.5, 2, 1.1, -35), ell(14.25, 4.5, 2, 1.1, 35)];
  const fold = P.line(8, 14, 16, 14);
  mk("trash-bag", ["trash bag", "garbage bag", "bin bag", "rubbish", "垃圾袋", "塑料袋", "垃圾"], [bag, knot, ...ears, fold], { solid: [bag], knock: [fold] });
}
const binParts = () => [P.d("M5.5 8h13l-1.25 12a1.5 1.5 0 0 1-1.5 1.5h-7.5a1.5 1.5 0 0 1-1.5-1.5Z"), P.line(3.5, 5.5, 20.5, 5.5), P.d("M9.5 5.5V4a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 4v1.5")];
{
  const [body, lid, grip] = binParts();
  const loop = [P.poly([[10.25, 17.5], [8.75, 17.5], [10.75, 13.5]]), P.poly([[12.25, 11.5], [13.25, 11.5], [15.25, 15.25]]), P.poly([[15, 17.5], [12.5, 17.5]])];
  mk("recycle-bin", ["recycle bin", "recycling bin", "recycling", "sort waste", "回收桶", "可回收垃圾桶", "分类回收"], [body, lid, grip, ...loop], { solid: [body], knock: loop });
}
{
  const [body, lid, grip] = binParts();
  const leaf = P.d("M9 18c0-3.5 2.5-6 6.5-6.5-.5 4-3 6.5-6.5 6.5Z");
  const vein = P.line(9, 18, 12.5, 14.75);
  mk("compost-bin", ["compost bin", "compost", "food waste", "organic", "堆肥桶", "厨余垃圾桶", "堆肥"], [body, lid, grip, leaf, vein], { solid: [body], knock: [leaf, vein] });
}
{
  const puffs = [P.circle(8, 14, 3.5), P.circle(14, 12, 4.5)];
  const motes = [P.dot(4, 6, 0.75), P.dot(9, 4, 0.6), P.dot(20, 5, 0.75), P.dot(19, 19, 0.75), P.dot(4, 20, 0.6), P.dot(12.5, 20.5, 0.6)];
  mk("dust", ["dust", "dusty", "particles", "dirt", "灰尘", "尘土", "浮尘"], [...puffs, ...motes], {
    fill: (h) => h.union(h.disc(8, 14, 4.75), h.disc(14, 12, 5.75), ...motes.map((m) => h.disc(m.x, m.y, m.r + 0.5))),
    sec: (h) => h.union(h.disc(8, 14, 3.5), h.disc(14, 12, 4.5)),
  });
}
{
  const mud = P.d("M2.5 20.5c1.5-4.5 4.5-7 9.5-7s8 2.5 9.5 7Z");
  const clods = [P.circle(6, 9, 1.5), P.circle(11.5, 6, 1.25), P.circle(17.5, 8.5, 1.75)];
  mk("dirt", ["dirt", "mud", "soil", "grime", "污垢", "泥土", "脏污"], [mud, ...clods], { solid: [mud, ...clods] });
}
{
  const splat = P.d("M12 5c1.5 0 2 1.5 3 2.5s3 .25 3.5 2-1 2.5-1 3.75 2 2.25 1 3.75-3 .5-4 1.5-1 2.5-2.5 2.5-1.75-1.5-3-2.25-3.25.25-3.75-1.25 1.25-2.75 1-4S3.5 10.5 4.5 9.25s2.5-.25 3.75-1S10.5 5 12 5Z");
  const drops = [P.circle(20, 4.5, 1.25), P.circle(3.5, 19.5, 1)];
  mk("stain", ["stain", "spot", "spill", "mark", "污渍", "污点", "斑渍"], [splat, ...drops], { solid: [splat, ...drops] });
}
{
  const big = spark(10, 13, 7.5);
  const small = [spark(18.5, 5.5, 3), spark(19, 17.5, 2)];
  mk("sparkle-clean", ["sparkle clean", "spotless", "shiny", "clean", "闪亮洁净", "一尘不染", "亮洁"], [big, ...small], { solid: [big, ...small] });
}
{
  const bubbles = [P.circle(9, 14, 5.5), P.circle(17.5, 8, 3), P.circle(17.5, 17.5, 2)];
  const shine = P.d("M6 13a3 3 0 0 1 3-3");
  const sp = spark(5.5, 4.5, 2.5);
  mk("deep-clean", ["deep clean", "thorough cleaning", "deep cleaning", "scrub", "深度清洁", "彻底清洁", "大扫除"], [...bubbles, shine, sp], {
    fill: (h) => h.union(h.sub(h.disc(9, 14, 6.75), h.band(shine, 1.5)), bands(h, bubbles.slice(1)), h.area(sp)),
    sec: (h) => h.union(bubbles.map((c) => h.area(c))),
  });
}

// =====================================================================
// §14 Storage & Organization
// =====================================================================
alias("archive", "storage-box");
alias("basket", "storage-basket");
alias("shelf", "shelving-unit", "storage-rack");
{
  const lid = P.rect(3, 5, 18, 3, 1.25);
  const body = rp([[4.5, 8], [19.5, 8], [18, 21], [6, 21]], 1.25);
  const slot = P.line(9.5, 11.5, 14.5, 11.5);
  mk("storage-bin", ["storage bin", "plastic bin", "tote", "container", "收纳箱", "整理箱", "储物箱"], [lid, body, slot], { solid: [lid, body], knock: [slot] });
}
{
  const body = rp([[3.5, 9], [20.5, 9], [18.5, 21], [5.5, 21]], 1.25);
  const rim = P.line(2.5, 9, 21.5, 9);
  const weave = [P.line(4.5, 13, 19.5, 13), P.line(5, 17, 19, 17), P.line(9, 9, 9.5, 21), P.line(12, 9, 12, 21), P.line(15, 9, 14.5, 21)];
  const handles = [P.d("M5 9a2.25 2.75 0 0 1 4.5 0"), P.d("M14.5 9a2.25 2.75 0 0 1 4.5 0")];
  mk("woven-basket", ["woven basket", "wicker basket", "rattan basket", "basket", "编织篮", "藤编篮", "草编收纳篮"], [body, rim, ...weave, ...handles], {
    solid: [body],
    knock: weave,
  });
}
{
  const plank = P.rect(2.5, 12, 19, 2.5, 1);
  const brackets = [P.poly([[5.5, 14.5], [5.5, 19.5], [9.5, 14.5]]), P.poly([[18.5, 14.5], [18.5, 19.5], [14.5, 14.5]])];
  const books = [P.rect(5, 5, 2.5, 7, 0.5), P.rect(8.5, 6.5, 2.5, 5.5, 0.5)];
  const vase = P.d("M15 12c-1-1-1.5-2-1.5-3.25S14.5 6.5 16 6.5s2.5 1 2.5 2.25S18 11 17 12Z");
  mk("wall-shelf", ["wall shelf", "shelf", "bracket shelf", "storage", "墙面置物架", "壁挂搁板", "墙架"], [plank, ...brackets, ...books, vase], {
    solid: [plank, ...books, vase],
  });
}
{
  const planks = [P.rect(2.5, 9.5, 12, 2.5, 1), P.rect(9.5, 18.5, 12, 2.5, 1)];
  const items = [P.rect(4.5, 4, 3, 5.5, 0.5), P.circle(11, 7, 2.5), P.rect(12, 13, 6, 5.5, 1)];
  mk("floating-shelf", ["floating shelf", "wall shelf", "invisible bracket shelf", "display shelf", "隐形搁板", "悬浮搁板", "一字隔板"], [...planks, ...items], {
    solid: [...planks, ...items],
  });
}
{
  const posts = [P.line(4.5, 2.5, 4.5, 21.5), P.line(19.5, 2.5, 19.5, 21.5)];
  const bars = [P.line(4.5, 6, 19.5, 6), P.line(4.5, 12, 19.5, 12), P.line(4.5, 18, 19.5, 18)];
  mk("rack", ["rack", "metal rack", "wire shelving", "storage rack", "置物架", "铁架", "层架"], [...posts, ...bars], {
    sec: (h) => h.union(h.rrect(4.5, 6, 15, 6, 0), h.rrect(4.5, 12, 15, 6, 0)),
  });
}
const shoe = (x, y) => P.d(`M${x} ${y}v-3.5h2.75l1 1.75 3 .75a1 1 0 0 1 .75 1v0Z`);
{
  const posts = [P.line(3, 8, 3, 21.5), P.line(21, 8, 21, 21.5)];
  const tiers = [P.line(3, 13.5, 21, 13.5), P.line(3, 20, 21, 20)];
  const big = (x, y) => P.d(`M${x} ${y}v-4.5h3.5l1.25 2.25 4.25 1a1.25 1.25 0 0 1 1 1.25Z`);
  const shoes = [big(6.5, 11.5), big(6.5, 18)];
  mk("shoe-rack", ["shoe rack", "shoe shelf", "shoe stand", "entryway", "鞋架", "鞋柜", "置鞋架"], [...posts, ...tiers, ...shoes], { solid: shoes });
}
{
  const pole = P.line(12, 4.5, 12, 20);
  const knob = P.circle(12, 3.25, 1.25);
  const feet = [P.line(12, 20, 7.5, 21.5), P.line(12, 20, 16.5, 21.5)];
  const hooks = [P.d("M12 7c-2.5 0-4-.75-4.5-2.5"), P.d("M12 7c2.5 0 4-.75 4.5-2.5"), P.d("M12 11c-2.5 0-4-.75-4.5-2.5"), P.d("M12 11c2.5 0 4-.75 4.5-2.5")];
  mk("coat-rack", ["coat rack", "coat stand", "hat stand", "hall tree", "衣帽架", "落地衣架", "挂衣架"], [pole, knob, ...feet, ...hooks], { solid: [knob] });
}
{
  const plate = P.rect(9, 2.5, 6, 7, 1.5);
  const screw = P.dot(12, 6, 0.6);
  const hk = P.d("M12 9.5v7a3.5 3.5 0 0 1-7 0v-1");
  mk("hook", ["hook", "wall hook", "hanger hook", "hang", "挂钩", "钩子", "单挂钩"], [plate, screw, hk], { solid: [plate], knock: [screw] });
}
{
  const rail = P.rect(2.5, 4.5, 19, 4, 1.5);
  const hooks = [8, 14, 20].map((x) => P.d(`M${x - 1.5} 8.5v7.5a2.25 2.25 0 0 1-4.5 0v-.5`));
  mk("wall-hook", ["wall hooks", "hook rail", "coat hooks", "entryway hooks", "墙面挂钩", "排钩", "挂钩条"], [rail, ...hooks], { solid: [rail] });
}
{
  const board = P.rect(2.5, 2.5, 19, 19, 2);
  const holes = [];
  for (const y of [6, 10, 14, 18]) for (const x of [6, 10, 14, 18]) holes.push(P.dot(x, y, 0.65));
  mk("pegboard", ["pegboard", "peg board", "tool wall", "wall organizer", "洞洞板", "洞板", "挂板"], [board, ...holes], { solid: [board], knock: holes, kw: 1.3 });
}
{
  const tray = P.rect(2.5, 4, 19, 16, 2);
  const cells = [P.line(10, 4, 10, 20), P.line(2.5, 12, 10, 12), P.line(10, 9.5, 21.5, 9.5), P.line(16, 9.5, 16, 20)];
  mk("drawer-organizer", ["drawer organizer", "drawer tray", "compartment tray", "divider", "抽屉收纳盒", "分格收纳盒", "抽屉整理盒"], [tray, ...cells], {
    solid: [tray],
    knock: cells,
  });
}
{
  const front = P.rect(2.5, 13, 19, 8.5, 1.5);
  const handle = P.line(9.5, 17.25, 14.5, 17.25);
  const box = P.poly([[4.5, 13], [6.5, 5.5], [17.5, 5.5], [19.5, 13]]);
  const divs = [P.line(10, 5.5, 9.25, 13), P.line(14, 5.5, 14.75, 13)];
  mk("divider-drawer", ["drawer divider", "divided drawer", "open drawer", "organizer", "抽屉分隔板", "分格抽屉", "抽屉隔板"], [front, handle, box, ...divs], {
    solid: [front],
    knock: [handle],
  });
}
{
  const hk = P.d("M12 7.25V5.5a1.75 1.75 0 1 0-1.75-1.75");
  const top = P.line(7, 7.25, 17, 7.25);
  const body = P.rect(6, 7.25, 12, 14.25, 1.5);
  const cubbies = [P.line(6, 12, 18, 12), P.line(6, 16.75, 18, 16.75)];
  mk("closet-organizer", ["closet organizer", "hanging organizer", "wardrobe organizer", "cubbies", "衣柜收纳挂袋", "衣橱收纳", "挂式收纳"], [hk, top, body, ...cubbies], {
    solid: [body],
    knock: cubbies,
  });
}
alias("closet-organizer", "wardrobe-organizer");
{
  const lid = P.rect(2.5, 7, 19, 4, 1.25);
  const body = P.rect(3.5, 11, 17, 10.5, 1.5);
  const sh = P.d("M7 18.5V15h3l1 1.5 4.5 1a1 1 0 0 1 .75 1Z");
  mk("shoe-box", ["shoe box", "shoebox", "box", "storage", "鞋盒", "收纳鞋盒", "鞋子收纳"], [lid, body, sh], { solid: [lid, body], knock: [sh] });
}
{
  const body = P.rect(3, 11, 18, 10, 1.5);
  const lid = P.poly([[3, 11], [5.5, 4], [18.5, 4], [21, 11]]);
  const ring = P.circle(12, 17, 2);
  const gem = P.poly([[10.75, 13.5], [12, 12.25], [13.25, 13.5], [12, 14.75]], true);
  mk("jewelry-organizer", ["jewelry box", "jewelry organizer", "ring box", "jewellery", "首饰盒", "珠宝收纳盒", "饰品盒"], [body, lid, ring, gem], {
    solid: [body],
    knock: [ring, gem],
    sec: (h) => h.union(h.area(body), h.areaD("M3 11L5.5 4h13l2.5 7Z")),
  });
}
{
  const box = P.rect(3, 9, 18, 9, 2.5);
  const cables = [P.line(7.5, 3.5, 7.5, 9), P.line(12, 2.5, 12, 9), P.line(16.5, 3.5, 16.5, 9), P.line(12, 18, 12, 21.5)];
  const slots = [P.line(6, 13.5, 18, 13.5)];
  mk("cable-organizer", ["cable organizer", "cable management box", "cord organizer", "wires", "理线盒", "线缆收纳盒", "电线收纳"], [box, ...cables, ...slots], {
    solid: [box],
    knock: slots,
  });
}
{
  const box = P.rect(3, 4, 18, 17.5, 2);
  const lid = P.line(3, 8, 21, 8);
  const label = P.rect(8, 11, 8, 3.5, 0.75);
  const slot = P.line(10, 18, 14, 18);
  mk("document-box", ["document box", "file box", "archive box", "paperwork", "文件盒", "档案盒", "资料盒"], [box, lid, label, slot], {
    solid: [box],
    knock: [lid, label, slot],
  });
}
{
  const body = P.d("M4 9h16l-1 11a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20Z");
  const handles = P.d("M8 9V6.5a4 4 0 0 1 8 0V9");
  const zip = P.line(6.5, 12.5, 17.5, 12.5);
  const pull = P.line(15, 12.5, 15, 15.5);
  mk("storage-bag", ["storage bag", "zip bag", "zippered tote", "bag", "收纳袋", "收纳包", "整理袋"], [body, handles, zip, pull], {
    solid: [body],
    knock: [zip, pull],
  });
}
{
  const bag = P.rect(3, 6.5, 14, 15, 2.5);
  const zip = P.line(3, 10, 17, 10);
  const valve = P.circle(10, 15.5, 2.5);
  const arrow = [P.line(21.5, 2.5, 17.5, 6.5), P.poly([[17.5, 3.5], [17.5, 6.5], [20.5, 6.5]])];
  mk("vacuum-storage-bag", ["vacuum storage bag", "space saver bag", "compression bag", "vacuum bag", "真空压缩袋", "压缩收纳袋", "真空收纳袋"], [bag, zip, valve, ...arrow], {
    solid: [bag],
    knock: [zip, valve],
  });
}
{
  const headboard = P.line(3, 4.5, 3, 21.5);
  const mattress = P.rect(3, 9, 18.5, 4, 1.25);
  const leg = P.line(20.5, 13, 20.5, 21.5);
  const drawer = P.rect(6.5, 15.5, 11, 6, 1.25);
  const handle = P.line(10, 18.5, 14, 18.5);
  mk("underbed-storage", ["under bed storage", "bed drawer", "underbed box", "storage", "床底收纳", "床下收纳箱", "床底抽屉"], [headboard, mattress, leg, drawer, handle], {
    solid: [mattress, drawer],
    knock: [handle],
  });
}
{
  const body = P.rect(3.5, 7, 13, 14.5, 2.5);
  const screen = P.rect(6, 9.5, 8, 3.5, 0.75);
  const keys = [P.dot(7, 16, 0.6), P.dot(10, 16, 0.6), P.dot(13, 16, 0.6), P.dot(7, 18.75, 0.6), P.dot(10, 18.75, 0.6), P.dot(13, 18.75, 0.6)];
  const tape = P.rect(14, 2.5, 7.5, 4, 0.75);
  const text = P.line(16, 4.5, 19.5, 4.5);
  mk("label-maker", ["label maker", "label printer", "labeller", "labels", "标签机", "标签打印机", "打码机"], [body, screen, ...keys, tape, text], {
    solid: [body, tape],
    knock: [screen, ...keys, text],
  });
}
{
  const boxes = [P.rect(2.5, 13, 8.5, 8.5, 1.5), P.rect(13, 13, 8.5, 8.5, 1.5), P.rect(7.75, 3, 8.5, 8.5, 1.5)];
  const lids = [P.line(2.5, 16, 11, 16), P.line(13, 16, 21.5, 16), P.line(7.75, 6, 16.25, 6)];
  mk("organize", ["organize", "tidy up", "declutter", "storage", "整理", "收纳整理", "归纳"], [...boxes, ...lids], { solid: boxes, knock: lids });
}

// =====================================================================
// §15 Lighting
// =====================================================================
const bulb = look("bulb");
alias("bulb", "lightbulb");
alias("brightness-high", "brightness-up");
alias("brightness-low", "brightness-down");
{
  const glass = T("M9 16.5c0-1.5-.75-2.5-1.75-3.5A5.5 5.5 0 1 1 16.75 13c-1 1-1.75 2-1.75 3.5Z", { s: 0.78, at: [12, 22] });
  const base = [P.line(10, 19.25, 14, 19.25), P.line(10.75, 21.5, 13.25, 21.5)];
  const rays = [P.line(12, 2.5, 12, 4), P.line(4.5, 5.5, 5.5, 6.5), P.line(19.5, 5.5, 18.5, 6.5), P.line(2.5, 12, 4, 12), P.line(21.5, 12, 20, 12)];
  mk("bulb-on", ["bulb on", "light on", "lamp on", "lit", "灯泡亮", "开灯", "灯亮"], [glass, ...base, ...rays], { solid: [glass] });
}
slash(bulb, { name: "bulb-off", tags: ["bulb off", "light off", "lamp off", "dark", "灯泡关", "关灯", "灯灭"] });
badge(bulb, G.wifi, { name: "smart-bulb", tags: ["smart bulb", "wifi bulb", "connected light", "smart light", "智能灯泡", "智能灯", "联网灯泡"] });
{
  const tube = P.rect(2.5, 6.5, 19, 4.5, 2.25);
  const caps = [P.line(5.5, 6.5, 5.5, 11), P.line(18.5, 6.5, 18.5, 11)];
  const rays = [P.line(7, 14, 6.25, 17), P.line(12, 14, 12, 17.5), P.line(17, 14, 17.75, 17)];
  mk("fluorescent-light", ["fluorescent light", "tube light", "fluorescent tube", "led tube", "荧光灯", "日光灯", "灯管"], [tube, ...caps, ...rays], { solid: [tube], knock: caps });
}
{
  const ceil = P.line(2.5, 3.5, 21.5, 3.5);
  const dome = P.d("M4.5 4h15c0 4-3.5 7-7.5 7S4.5 8 4.5 4Z");
  const rays = [P.line(12, 14, 12, 17), P.line(6.5, 13, 5, 15.5), P.line(17.5, 13, 19, 15.5)];
  mk("ceiling-light", ["ceiling light", "flush mount", "ceiling lamp", "dome light", "吸顶灯", "顶灯", "天花灯"], [ceil, dome, ...rays], { solid: [dome] });
}
{
  const cord = P.line(12, 2, 12, 7.5);
  const shade = P.d("M4.5 15a7.5 7.5 0 0 1 15 0Z");
  const glow = P.d("M10 15a2 2 0 0 0 4 0");
  const rays = [P.line(12, 19.5, 12, 21.5), P.line(7, 18.5, 5.75, 20.25), P.line(17, 18.5, 18.25, 20.25)];
  mk("pendant-light", ["pendant light", "hanging lamp", "pendant lamp", "dining light", "吊灯", "吊线灯", "餐厅吊灯"], [cord, shade, glow, ...rays], { solid: [shade] });
}
{
  const stem = P.line(12, 2, 12, 7.5);
  const arms = P.d("M4.5 11c0 3 3.5 4.5 7.5 4.5s7.5-1.5 7.5-4.5");
  const candles = [P.line(4.5, 11, 4.5, 9), P.line(19.5, 11, 19.5, 9), P.line(12, 9.5, 12, 15.5)];
  const flames = [P.d(dropD(4.5, 7, 1)), P.d(dropD(19.5, 7, 1))];
  const body = P.circle(12, 8.5, 1.5);
  const finial = [P.line(12, 15.5, 12, 18.5), P.circle(12, 20.25, 1.25)];
  mk("chandelier", ["chandelier", "crystal chandelier", "candelabra", "ceiling lamp", "枝形吊灯", "水晶吊灯", "大吊灯"], [stem, arms, ...candles, ...flames, body, ...finial], {
    solid: [...flames, body, finial[1]],
  });
}
{
  const wall = P.line(3, 3, 3, 21);
  const arm = P.line(3, 15, 7.5, 15);
  const shade = rp([[7, 8], [18, 8], [15.75, 15], [9.25, 15]], 0.75);
  const rays = [P.line(9.5, 5.5, 9, 3.25), P.line(12.5, 5.25, 12.5, 2.75), P.line(15.5, 5.5, 16, 3.25)];
  mk("wall-light", ["wall light", "wall sconce", "wall lamp", "sconce", "壁灯", "墙壁灯", "床头壁灯"], [wall, arm, shade, ...rays], { solid: [shade] });
}
alias("wall-light", "wall-sconce");
{
  const shade = rp([[8.5, 2.5], [15.5, 2.5], [17.5, 9], [6.5, 9]], 0.75);
  const pole = P.line(12, 9, 12, 20.5);
  const base = P.line(8, 21.5, 16, 21.5);
  mk("floor-lamp", ["floor lamp", "standing lamp", "lamp", "living room", "落地灯", "立灯", "客厅落地灯"], [shade, pole, base], { solid: [shade] });
}
{
  const shade = rp([[8, 3], [16, 3], [18.5, 11], [5.5, 11]], 0.75);
  const stem = P.line(12, 11, 12, 16.5);
  const base = P.rect(7.5, 16.5, 9, 5, 2);
  mk("table-lamp", ["table lamp", "bedside lamp", "lamp", "nightstand", "台灯", "床头灯", "桌灯"], [shade, stem, base], { solid: [shade, base] });
}
{
  const base = P.rect(3, 19, 9, 2.5, 1);
  const arm = P.poly([[7.5, 19], [5, 12], [12, 6.5]]);
  const joint = P.circle(5, 12, 1);
  const lamp = rp([[12.5, 3.5], [16, 2.5], [20.5, 9.5], [14.5, 11]], 0.75);
  const glow = P.d("M17.5 12.5c.75.75 1.25 1.75 1.5 3");
  mk("desk-lamp", ["desk lamp", "reading lamp", "task lamp", "study lamp", "台灯", "书桌灯", "阅读灯"], [base, arm, joint, lamp, glow], { solid: [base, joint, lamp] });
}
alias("desk-lamp", "reading-lamp");
{
  const rail = P.line(3, 4, 21, 4);
  const spot = (x, deg) => {
    const stem = P.line(x, 4, x, 6.5);
    const can = T(primD(P.rect(x - 2, 6.5, 4, 7, 1.5)), { r: deg, at: [x, 6.5] });
    return [stem, can];
  };
  const spots = [...spot(6.5, 20), ...spot(12, 0), ...spot(17.5, -20)];
  const rays = [P.line(12, 16, 12, 19)];
  mk("track-light", ["track light", "track lighting", "spotlights", "rail light", "轨道灯", "导轨射灯", "射灯轨道"], [rail, ...spots, ...rays], {
    solid: [spots[1], spots[3], spots[5]],
  });
}
{
  const ceil = P.line(2.5, 5, 21.5, 5);
  const can = P.d("M8 5v1.5a1.5 1.5 0 0 0 1.5 1.5h5A1.5 1.5 0 0 0 16 6.5V5");
  const beams = [P.line(9, 10.5, 6, 20.5), P.line(12, 10.5, 12, 21), P.line(15, 10.5, 18, 20.5)];
  mk("recessed-light", ["recessed light", "downlight", "can light", "pot light", "筒灯", "嵌入式筒灯", "天花筒灯"], [ceil, can, ...beams], {
    sec: (h) => h.areaD("M9 10.5h6l3 10H6Z"),
  });
}
{
  const strip = T(primD(P.rect(1.5, 10, 21, 4, 2)), { r: -30 });
  const leds = [-6, -2, 2, 6].map((k) => {
    const x = 12 + k * Math.cos(Math.PI / 6);
    const y = 12 - k * Math.sin(Math.PI / 6);
    return P.dot(+x.toFixed(2), +y.toFixed(2), 0.6);
  });
  const rays = [P.line(5, 9, 3.5, 6.5), P.line(15.5, 18.5, 17, 21)];
  mk("strip-light", ["strip light", "led strip", "light strip", "tape light", "灯带", "LED灯带", "软灯条"], [strip, ...leds, ...rays], { solid: [strip], knock: leds });
}
{
  const cab = P.rect(2.5, 2.5, 19, 7.5, 1.5);
  const door = P.line(12, 2.5, 12, 10);
  const bar = P.line(6, 12, 18, 12);
  const rays = [P.line(8, 15, 7, 18), P.line(12, 15, 12, 18.5), P.line(16, 15, 17, 18)];
  mk("cabinet-light", ["cabinet light", "under cabinet light", "closet light", "puck light", "橱柜灯", "柜底灯", "柜灯"], [cab, door, bar, ...rays], { solid: [cab], knock: [door] });
}
{
  const body = P.rect(6, 3, 12, 18, 4);
  const moon = P.d("M13.5 8.5a4 4 0 1 0 2.5 6.5 3.25 3.25 0 0 1-2.5-6.5Z");
  mk("night-light", ["night light", "nightlight", "plug in light", "sleep light", "小夜灯", "夜灯", "插电夜灯"], [body, moon], {
    fill: (h) => h.sub(h.union(h.area(body), h.band(body, 2.5)), h.area(moon)),
    sec: (h) => h.area(body),
  });
}
const flood = (() => {
  const wall = P.line(3, 3, 3, 13);
  const arm = P.line(3, 8, 6.5, 8);
  const lamp = T(primD(P.rect(6.5, 4.5, 9, 7, 1.5)), { r: 25, at: [6.5, 8] });
  const rays = [P.line(14, 15, 16.5, 18), P.line(10.5, 16.75, 11.5, 20.5), P.line(16.5, 12, 20.5, 13.25)];
  return mk("outdoor-light", ["outdoor light", "floodlight", "security light", "exterior light", "户外灯", "室外灯", "泛光灯"], [wall, arm, lamp, ...rays], { solid: [lamp] });
})();
{
  const cap = P.poly([[7, 6.5], [12, 3], [17, 6.5]], true);
  const glass = P.rect(8.5, 6.5, 7, 6, 1);
  const post = P.line(12, 12.5, 12, 19.5);
  const grass = [P.poly([[4, 21.5], [5.5, 18.5], [7, 21.5]]), P.poly([[17, 21.5], [18.5, 18.5], [20, 21.5]]), P.line(8, 21.5, 16, 21.5)];
  mk("garden-light", ["garden light", "path light", "lawn lamp", "solar light", "庭院灯", "草坪灯", "花园灯"], [cap, glass, post, ...grass], { solid: [cap], sec: (h) => h.area(glass) });
}
{
  const wall = P.line(3, 3, 3, 21);
  const arm = P.poly([[3, 5.5], [12, 5.5], [12, 8.5]]);
  const cap = rp([[7.5, 8.5], [16.5, 8.5], [15, 11], [9, 11]], 0.4);
  const glass = P.rect(9, 11, 6, 7.5, 1);
  const flame = P.d(dropD(12, 15.75, 1.25));
  const base = P.line(8, 19.5, 16, 19.5);
  mk("porch-light", ["porch light", "wall lantern", "entrance light", "lantern", "门廊灯", "门灯", "壁挂灯笼"], [wall, arm, cap, glass, flame, base], {
    solid: [cap, flame],
    sec: (h) => h.area(glass),
  });
}
badge(flood, G.waves, { name: "motion-light", tags: ["motion light", "motion sensor light", "pir light", "security light", "感应灯", "人体感应灯", "红外感应灯"] });
{
  const plate = P.rect(4, 2.5, 16, 19, 3);
  const slot = P.line(12, 6, 12, 18);
  const slider = P.rect(9, 9.5, 6, 3.5, 1);
  mk("dimmer", ["dimmer", "dimmer switch", "light dimmer", "slider", "调光器", "调光开关", "调光面板"], [plate, slot, slider], {
    fill: (h) => h.sub(h.union(h.area(plate), h.band(plate, 2.5)), h.band(slot, 1.5), h.rrect(8.25, 8.75, 7.5, 5, 1.5)),
    sec: (h) => h.area(plate),
  });
}
badge(bulb, G.sun, { name: "warm-light", tags: ["warm light", "warm white", "soft light", "color temperature", "暖光", "暖白光", "暖色光"] });
badge(bulb, G.snow, { name: "cool-light", tags: ["cool light", "cool white", "daylight", "color temperature", "冷光", "冷白光", "冷色光"] });
badge(bulb, "star", { name: "lighting-scene", tags: ["lighting scene", "light preset", "mood lighting", "scene", "灯光场景", "灯光模式", "情景照明"] });


module.exports = { defs, aliases };
