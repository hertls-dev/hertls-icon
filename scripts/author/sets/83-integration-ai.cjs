// Set 83: Integration (§45 集成) + AI / Automation (§34).
// AI concepts share one 4-point sparkle shape (same curve as the core `new` glyph) so the family
// reads consistently: either as the whole icon (`ai`, `magic`), inside a container (`ai-chat`,
// `ai-search`, `prompt`) or as a bottom-right badge on an existing base (`model`, `rag`…).
// Synonyms are aliases (see bottom); only distinct concepts are drawn.
const { P, h: H, rpolyD, clipPrims, withBadge } = require("../lib.cjs");
const core = require("../icons.cjs");

const SYS = ["system"];
const coreDefs = Array.isArray(core) ? core : core.defs;
const find = (list, name) => {
  const d = list.find((x) => x.name === name);
  if (!d) throw new Error(`base ${name} not found`);
  return d;
};
const base = (name) => find(coreDefs, name);
const setDefs = (file) => require(file).defs;

const defs = [];
const add = (def) => {
  defs.push({ categories: SYS, ...def });
  return defs[defs.length - 1];
};
const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));

/** 4-point sparkle with gently concave sides (same construction as `new`). */
const sparkle = (cx, cy, R) => {
  const k = R * 0.18;
  return `M${cx} ${cy - R}Q${cx + k} ${cy - k} ${cx + R} ${cy}Q${cx + k} ${cy + k} ${cx} ${cy + R}Q${cx - k} ${cy + k} ${cx - R} ${cy}Q${cx - k} ${cy - k} ${cx} ${cy - R}Z`;
};
const sparkleSolid = (h, cx, cy, R, s = 1.2) => h.scaled(h.areaD(sparkle(cx, cy, R)), s, h.pt(cx, cy));
/** Knockout for a sparkle drawn inside a filled shape: its area plus a stroke-width margin. */
const sparkleHole = (h, cx, cy, R) => h.union(h.areaD(sparkle(cx, cy, R)), h.band(P.d(sparkle(cx, cy, R)), 1.75));

/** Custom glyph at the bottom-right badge zone (like withBadge). */
function withGlyph(baseDef, glyphPrims, glyphFill, overrides) {
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(baseDef.stroke, knock), ...glyphPrims];
  knock.remove();
  return {
    ...baseDef,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(baseDef.fill(h), h.disc(18, 18, 6)), glyphFill(h)),
    secondary: (h) => h.sub(baseDef.secondary(h), h.disc(18, 18, 5.5)),
  };
}
const SPARKLE_BADGE = sparkle(18, 18, 3.75);
const withSparkle = (baseDef, overrides) =>
  withGlyph(baseDef, [P.d(SPARKLE_BADGE)], (h) => sparkleSolid(h, 18, 18, 3.75, 1.25), overrides);

// ======================================================================
// 45. Integration
// ======================================================================

// ---------- connector: plug about to meet a socket ----------
{
  const plug = rpolyD([[5, 7.5], [9, 7.5], [11, 10], [11, 14], [9, 16.5], [5, 16.5]], 1.5);
  const socket = rpolyD([[14.5, 7.5], [19, 7.5], [19, 16.5], [14.5, 16.5]], 1.5);
  const prongs = [P.line(11, 10.25, 13, 10.25), P.line(11, 13.75, 13, 13.75)];
  const cables = [P.line(2.5, 12, 5, 12), P.line(19, 12, 21.5, 12)];
  add({
    name: "connector",
    tags: ["connector", "plug", "socket", "adapter", "连接器", "插头", "适配器"],
    stroke: [P.d(plug), ...prongs, P.d(socket), ...cables],
    fill: (h) =>
      h.union(
        h.scaled(h.areaD(plug), 1.16, h.pt(8, 12)),
        h.scaled(h.areaD(socket), 1.18, h.pt(16.75, 12)),
        bands(h, [...prongs, ...cables], 2.75),
      ),
    secondary: (h) => h.union(h.areaD(plug), h.areaD(socket)),
  });
}

// ---------- install / uninstall: package + badge ----------
{
  const pkg = find(setDefs("./70-commerce.cjs"), "package");
  add(withBadge(pkg, "arrow-down", { name: "install", tags: ["install", "setup", "add app", "安装", "安装应用", "部署"] }));
  add(withBadge(pkg, "minus", { name: "uninstall", tags: ["uninstall", "remove app", "卸载", "移除应用", "删除插件"] }));
}

// ---------- authorize: key + check ----------
const key = find(setDefs("./60-org-permission.cjs"), "key");
add(withBadge(key, "check", { name: "authorize", tags: ["authorize", "grant access", "oauth", "consent", "授权", "授予权限", "第三方授权"] }));

// ---------- account-link: user + chain link badge ----------
{
  const link = [
    P.circle(16.25, 19, 2.25),
    P.circle(19.75, 17, 2.25),
  ];
  add(
    withGlyph(base("user"), link, (h) => bands(h, link, 2.5), {
      name: "account-link",
      tags: ["link account", "bind account", "connect account", "账号绑定", "关联账号", "绑定"],
    }),
  );
}

// ======================================================================
// 34. AI
// ======================================================================

// ---------- ai: sparkles cluster (three stars; `new` has two) ----------
{
  const big = sparkle(10, 13.5, 7.5);
  const small = sparkle(18.5, 5.5, 3);
  const tiny = sparkle(19, 18.5, 2.25);
  add({
    name: "ai",
    tags: ["ai", "sparkles", "artificial intelligence", "smart", "人工智能", "智能", "AI"],
    stroke: [P.d(big), P.d(small), P.d(tiny)],
    fill: (h) => h.union(sparkleSolid(h, 10, 13.5, 7.5, 1.12), sparkleSolid(h, 18.5, 5.5, 3), sparkleSolid(h, 19, 18.5, 2.25, 1.25)),
    secondary: (h) => h.areaD(big),
  });
}

// ---------- magic: wand with sparkles ----------
{
  const wand = P.line(3.5, 20.5, 12.5, 11.5);
  const star = sparkle(16, 8, 4.75);
  const small = sparkle(6, 6, 2.25);
  add({
    name: "magic",
    tags: ["magic", "wand", "generate", "auto fill", "魔法", "魔法棒", "生成", "一键生成"],
    stroke: [wand, P.d(star), P.d(small)],
    fill: (h) => h.union(h.band(wand, 3), sparkleSolid(h, 16, 8, 4.75, 1.15), sparkleSolid(h, 6, 6, 2.25, 1.3)),
    secondary: (h) => h.areaD(star),
  });
}

// ---------- assistant: user + sparkle ----------
add(withSparkle(base("user"), { name: "assistant", tags: ["ai assistant", "copilot", "helper", "智能助手", "AI 助手", "助理"] }));

// ---------- model: cube + sparkle ----------
add(withSparkle(find(setDefs("./62-editor-search-data.cjs"), "cube"), { name: "model", tags: ["ai model", "llm", "model", "模型", "大模型", "AI 模型"] }));

// ---------- neural-network: two layers of two nodes, fully connected ----------
{
  const r = 2.25;
  const left = [[5, 6], [5, 18]];
  const right = [[19, 6], [19, 18]];
  const edges = [];
  for (const a of left)
    for (const b of right) {
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const len = Math.hypot(dx, dy);
      const ux = dx / len;
      const uy = dy / len;
      edges.push(P.line(a[0] + ux * r, a[1] + uy * r, b[0] - ux * r, b[1] - uy * r));
    }
  const nodes = [...left, ...right];
  add({
    name: "neural-network",
    tags: ["neural network", "deep learning", "nn", "神经网络", "深度学习", "机器学习"],
    stroke: [...nodes.map(([x, y]) => P.circle(x, y, r)), ...edges],
    fill: (h) => h.union(nodes.map(([x, y]) => h.disc(x, y, r + 0.9)), bands(h, edges, 2.25)),
    secondary: (h) => h.union(nodes.map(([x, y]) => h.disc(x, y, r))),
  });
}

// ---------- brain: two hemispheres with folds ----------
{
  const L = "M12 5.5A3 3 0 0 0 6.6 5.6A3 3 0 0 0 4.3 10.2A3 3 0 0 0 4.6 15.4A3.2 3.2 0 0 0 9 19.6A2 2 0 0 0 12 18.5Z";
  const R = "M12 5.5A3 3 0 0 1 17.4 5.6A3 3 0 0 1 19.7 10.2A3 3 0 0 1 19.4 15.4A3.2 3.2 0 0 1 15 19.6A2 2 0 0 1 12 18.5Z";
  const outline = "M12 5.5A3 3 0 0 0 6.6 5.6A3 3 0 0 0 4.3 10.2A3 3 0 0 0 4.6 15.4A3.2 3.2 0 0 0 9 19.6A2 2 0 0 0 12 18.5A2 2 0 0 0 15 19.6A3.2 3.2 0 0 0 19.4 15.4A3 3 0 0 0 19.7 10.2A3 3 0 0 0 17.4 5.6A3 3 0 0 0 12 5.5Z";
  const seam = P.line(12, 5.5, 12, 18.5);
  const folds = [P.d("M9 8.5a3.25 3.25 0 0 0-2 4"), P.d("M15 8.5a3.25 3.25 0 0 1 2 4"), P.d("M9.25 15.75a2.5 2.5 0 0 1-2-1.5"), P.d("M14.75 15.75a2.5 2.5 0 0 0 2-1.5")];
  add({
    name: "brain",
    tags: ["brain", "intelligence", "think", "reasoning", "大脑", "智能", "思考", "推理"],
    stroke: [P.d(outline), seam, ...folds],
    fill: (h) =>
      h.sub(
        h.scaled(h.union(h.areaD(L), h.areaD(R)), 1.08, h.pt(12, 12.5)),
        h.band(P.line(12, 6.75, 12, 18), 1.5),
        bands(h, folds, 1.5),
      ),
    secondary: (h) => h.union(h.areaD(L), h.areaD(R)),
  });
}

// ---------- prompt: input box with sparkle + text ----------
{
  const sp = sparkle(8.5, 12, 3);
  const text = P.line(13.5, 12, 17, 12);
  add({
    name: "prompt",
    tags: ["prompt", "ai input", "instruction", "提示词", "指令", "输入"],
    stroke: [P.rect(2.5, 5, 19, 14, 3), P.d(sp), text],
    fill: (h) => h.sub(h.rrect(1.75, 4.25, 20.5, 15.5, 3.75), sparkleHole(h, 8.5, 12, 3), h.band(text, 1.75)),
    secondary: (h) => h.rrect(2.5, 5, 19, 14, 3),
  });
}

// ---------- prompt-template: template file + sparkle ----------
add(withSparkle(find(setDefs("./50-files-table.cjs"), "file-template"), { name: "prompt-template", tags: ["prompt template", "prompt library", "提示词模板", "指令模板", "模板"] }));

// ---------- summarize: text lines + sparkle ----------
{
  const lines = [P.line(3.5, 6, 11, 6), P.line(3.5, 12, 20.5, 12), P.line(3.5, 18, 14, 18)];
  const sp = sparkle(18, 5.5, 3.25);
  add({
    name: "summarize",
    tags: ["summarize", "summary", "tl;dr", "digest", "总结", "摘要", "概括"],
    stroke: [...lines, P.d(sp)],
    fill: (h) => h.union(bands(h, lines, 3), sparkleSolid(h, 18, 5.5, 3.25, 1.25)),
    secondary: (h) => h.areaD(sp),
  });
}

// ---------- translate: CJK glyph + Latin A ----------
{
  const cjk = [P.line(3, 6, 11.5, 6), P.line(7, 3.5, 7, 6), P.d("M10 6c-.6 3.4-2.6 6.2-6 8"), P.d("M6 9c1 2 2.6 3.7 4.7 4.8")];
  const A = [P.poly([[11.5, 20.5], [16, 10], [20.5, 20.5]]), P.line(13.1, 17, 18.9, 17)];
  add({
    name: "translate",
    tags: ["translate", "language", "i18n", "localization", "翻译", "多语言", "语言"],
    stroke: [...cjk, ...A],
    fill: (h) => bands(h, [...cjk, ...A], 3),
    secondary: (h) => h.areaD("M11.5 20.5L16 10l4.5 10.5Z"),
  });
}

// ---------- classify: category shapes + sparkle ----------
add(withSparkle(find(setDefs("./61-comm-content.cjs"), "category"), { name: "classify", tags: ["classify", "classification", "auto tag", "分类", "智能分类", "自动归类"] }));

// ---------- prediction: actual line, then dotted forecast ----------
{
  const actual = P.poly([[3, 18.5], [7.5, 13], [11, 15.5]]);
  const dots = [P.dot(14.25, 12.75, 0.5), P.dot(17.25, 10, 0.5), P.dot(20.25, 7.25, 0.5)];
  add({
    name: "prediction",
    tags: ["prediction", "forecast", "trend", "projection", "预测", "趋势预测", "预估"],
    stroke: [actual, ...dots],
    fill: (h) => h.union(h.band(actual, 3), dots.map((d) => h.disc(d.x, d.y, 1.9))),
    secondary: (h) => h.areaD("M3 20.5V18.5L7.5 13L11 15.5L20.5 7v13.5Z"),
  });
}

// ---------- vision: viewfinder corners + eye ----------
{
  const corners = [
    P.d("M3.5 8V6A2.5 2.5 0 0 1 6 3.5h2"),
    P.d("M16 3.5h2A2.5 2.5 0 0 1 20.5 6v2"),
    P.d("M20.5 16v2a2.5 2.5 0 0 1-2.5 2.5h-2"),
    P.d("M8 20.5H6A2.5 2.5 0 0 1 3.5 18v-2"),
  ];
  const eye = "M6.5 12c1.2-2.6 3.1-4 5.5-4s4.3 1.4 5.5 4c-1.2 2.6-3.1 4-5.5 4s-4.3-1.4-5.5-4Z";
  add({
    name: "vision",
    tags: ["computer vision", "image recognition", "ocr", "视觉", "图像识别", "视觉识别"],
    stroke: [...corners, P.d(eye), P.dot(12, 12, 0.6)],
    fill: (h) => h.union(bands(h, corners), h.sub(h.scaled(h.areaD(eye), 1.18), h.band(P.circle(12, 12, 2.75), 1.25))),
    secondary: (h) => h.areaD(eye),
  });
}

// ---------- voice: audio waveform ----------
{
  const bars = [P.line(4, 10.5, 4, 13.5), P.line(8, 7, 8, 17), P.line(12, 3.5, 12, 20.5), P.line(16, 7.5, 16, 16.5), P.line(20, 10.5, 20, 13.5)];
  add({
    name: "voice",
    tags: ["voice", "speech", "audio wave", "waveform", "语音", "声音", "语音识别"],
    stroke: bars,
    fill: (h) => bands(h, bars, 3),
    secondary: (h) => h.disc(12, 12, 9),
  });
}

// ---------- embedding / vector: axes + points / arrow ----------
const axes = P.poly([[4, 3.5], [4, 20], [20.5, 20]]);
{
  const pts = [[10, 14.5], [14, 10.5], [17.5, 14], [13.5, 6]];
  add({
    name: "embedding",
    tags: ["embedding", "vector space", "semantic", "嵌入", "向量化", "语义向量"],
    stroke: [axes, ...pts.map(([x, y]) => P.dot(x, y, 0.6))],
    fill: (h) => h.union(h.band(axes, 3), pts.map(([x, y]) => h.disc(x, y, 2))),
    secondary: (h) => h.rrect(4, 3.5, 16.5, 16.5, 1),
  });
}
{
  const arrow = [P.line(4, 20, 17, 7), P.poly([[11, 7], [17, 7], [17, 13]])];
  add({
    name: "vector",
    tags: ["vector", "vector database", "direction", "向量", "向量库", "矢量"],
    stroke: [axes, ...arrow],
    fill: (h) => bands(h, [axes, ...arrow], 3),
    secondary: (h) => h.areaD("M4 20L17 7v13Z"),
  });
}

// ---------- ai-search: magnifier with sparkle ----------
{
  const sp = sparkle(10.5, 10.5, 3.25);
  add({
    name: "ai-search",
    tags: ["ai search", "smart search", "semantic search", "智能搜索", "AI 搜索", "语义搜索"],
    stroke: [P.circle(10.5, 10.5, 6.5), P.line(15.25, 15.25, 20, 20), P.d(sp)],
    fill: (h) => h.union(h.sub(h.disc(10.5, 10.5, 8), sparkleHole(h, 10.5, 10.5, 3.25)), h.band(P.line(15.5, 15.5, 20, 20), 3.5)),
    secondary: (h) => h.disc(10.5, 10.5, 6.5),
  });
}

// ---------- ai-chat: chat bubble with sparkle ----------
{
  const RD = "M7.88 19.43A8.5 8.5 0 1 0 4.57 16.12L3 21Z";
  const sp = sparkle(12, 12, 4);
  add({
    name: "ai-chat",
    tags: ["ai chat", "chatbot", "conversation", "智能对话", "AI 聊天", "聊天机器人"],
    stroke: [P.d(RD), P.d(sp)],
    fill: (h) => h.sub(h.scaled(h.areaD(RD), 1.08), sparkleHole(h, 12, 12, 4)),
    secondary: (h) => h.areaD(RD),
  });
}

// ---------- context: brackets around text (context window) ----------
{
  const brackets = [P.poly([[7, 3.5], [4, 3.5], [4, 20.5], [7, 20.5]]), P.poly([[17, 3.5], [20, 3.5], [20, 20.5], [17, 20.5]])];
  const lines = [P.line(8.5, 8, 15.5, 8), P.line(8.5, 12, 15.5, 12), P.line(8.5, 16, 13, 16)];
  add({
    name: "context",
    tags: ["context", "context window", "memory", "上下文", "语境", "上下文窗口"],
    stroke: [...brackets, ...lines],
    fill: (h) => bands(h, [...brackets, ...lines], 3),
    secondary: (h) => h.rrect(4, 3.5, 16, 17, 1),
  });
}

// ---------- rag: database + sparkle (retrieval-augmented generation) ----------
add(withSparkle(base("storage"), { name: "rag", tags: ["rag", "retrieval", "knowledge retrieval", "检索增强", "知识检索", "RAG"] }));

module.exports = {
  defs,
  aliases: {
    module: ["integration", "integrations", "third-party"],
    connected: ["connect"],
    disconnected: ["disconnect"],
    "app-window": ["application"],
    store: ["marketplace"],
    "database-sync": ["data-sync"],
    authorize: ["oauth"],
    // The two-sparkle "new" glyph read the same as ai.
    ai: ["sparkle", "new"],
    magic: ["generate"],
    "knowledge-base": ["knowledge"],
    // Same thumbs-up as social.
    social: ["recommend"],
  },
};
