// Set 80: Developer (doc §31 开发者).
// Code / git / test / build glyphs. Terminal, plugin, key, log synonyms are aliases of existing icons.
const { P, h: H, rpolyD, rotateDef, withBadge, clipPrims } = require("../lib.cjs");
const pkgSet = require("./70-commerce.cjs");

const SYS = ["system"];
const pkgDef = pkgSet.defs.find((d) => d.name === "package");

const defs = [];
const add = (def) => {
  defs.push({ categories: SYS, ...def });
  return defs[defs.length - 1];
};
const bands = (h, prims, w = 3) => h.union(prims.map((p) => h.band(p, w)));
const glyphDisc = (h) => h.disc(12, 12, 10);
const glyph = (name, tags, prims, extra = {}) =>
  add({ name, tags, stroke: prims, fill: (h) => bands(h, prims, 3), secondary: glyphDisc, ...extra });

/** Like withBadge, but with a custom glyph drawn around (18, 18). */
function withGlyph(baseDef, glyphPrims, overrides, glyphFill) {
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(baseDef.stroke, knock), ...glyphPrims];
  knock.remove();
  return {
    ...baseDef,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(baseDef.fill(h), h.disc(18, 18, 6)), glyphFill ? glyphFill(h) : bands(h, glyphPrims, 2.5)),
    secondary: (h) => h.sub(baseDef.secondary(h), h.disc(18, 18, 5.5)),
  };
}

// ---------- code-2: curly braces ----------
glyph("code-2", ["braces", "curly brackets", "json", "object", "代码", "花括号"], [
  P.d("M8.5 3.5H7.75a2 2 0 0 0-2 2v3.75L3.5 12l2.25 2.75v3.75a2 2 0 0 0 2 2h.75"),
  P.d("M15.5 3.5h.75a2 2 0 0 1 2 2v3.75L20.5 12l-2.25 2.75v3.75a2 2 0 0 1-2 2h-.75"),
]);

// ---------- variable: (x) ----------
{
  const prims = [
    P.d("M7 3.5C4.6 5.8 3.5 8.6 3.5 12s1.1 6.2 3.5 8.5"),
    P.d("M17 3.5c2.4 2.3 3.5 5.1 3.5 8.5s-1.1 6.2-3.5 8.5"),
    P.line(9, 8.5, 15, 15.5),
    P.line(15, 8.5, 9, 15.5),
  ];
  glyph("variable", ["variable", "var", "parameter", "变量", "参数"], prims);
}

// ---------- api: letterforms ----------
{
  const a = P.poly([[3, 17], [6, 7], [9, 17]]);
  const bar = P.line(4.25, 13.5, 7.75, 13.5);
  const p = P.d("M11.75 17V7h2.75a2.75 2.75 0 0 1 0 5.5h-2.75");
  const i = P.line(20.5, 7, 20.5, 17);
  glyph("api", ["api", "interface", "endpoint", "接口", "开放接口"], [a, bar, p, i], {
    secondary: (h) => h.rrect(2, 4.5, 20, 15, 3),
  });
}

// ---------- webhook: a hook (eyelet + shank) whose tip turns back as an arrow (callback) ----------
{
  const hook = P.d("M16.75 7.25V15a5 5 0 0 1-10 0v-3.25");
  const tip = P.poly([[4.5, 13.75], [6.75, 11.5], [9, 13.75]]);
  const eye = P.circle(16.75, 5, 2.25);
  const webhook = add({
    name: "webhook",
    tags: ["webhook", "callback", "http hook", "回调", "钩子", "网络钩子"],
    stroke: [eye, hook, tip],
    fill: (h) => h.union(h.disc(16.75, 5, 3.1), bands(h, [hook, tip], 2.75)),
    secondary: (h) => h.union(h.disc(16.75, 5, 2.25), h.areaD("M16.75 15a5 5 0 0 1-10 0Z")),
  });
  add(withBadge(webhook, "plus", { name: "webhook-add", tags: ["add webhook", "new webhook", "添加回调", "新建钩子"] }));
}

// ---------- git family ----------
{
  const ring = (x, y) => P.circle(x, y, 2.5);
  const solid = (h, pts) => h.union(pts.map(([x, y]) => h.disc(x, y, 3.25)));
  const soft = (h, pts) => h.union(pts.map(([x, y]) => h.disc(x, y, 2.5)));
  const gitNode = (name, tags, pts, lines, extra = []) =>
    add({
      name,
      tags,
      stroke: [...pts.map(([x, y]) => ring(x, y)), ...lines, ...extra],
      fill: (h) => h.union(solid(h, pts), bands(h, [...lines, ...extra], 2.75)),
      secondary: (h) => soft(h, pts),
    });

  gitNode("git-branch", ["git branch", "branch", "版本分支", "分支", "代码分支"], [[6, 18.5], [18, 5.5]], [
    P.line(6, 3, 6, 16),
    P.d("M18 8c0 4.5-3.6 7.85-10.25 8.75"),
  ]);
  gitNode("git-merge", ["git merge", "merge branch", "合并分支", "代码合并"], [[6, 5.5], [18, 17.5]], [
    P.line(6, 8, 6, 21),
    P.d("M6 8c0 5.5 4 9.5 9.5 9.5"),
  ]);
  add({
    name: "git-commit",
    tags: ["git commit", "commit", "revision", "提交", "代码提交"],
    stroke: [P.circle(12, 12, 3.5), P.line(2.5, 12, 8.5, 12), P.line(15.5, 12, 21.5, 12)],
    fill: (h) => h.union(h.disc(12, 12, 4.5), bands(h, [P.line(2.5, 12, 21.5, 12)], 2.75)),
    secondary: (h) => h.disc(12, 12, 3.5),
  });
  gitNode(
    "pull-request",
    ["pull request", "merge request", "pr", "mr", "合并请求", "拉取请求"],
    [[6, 5.5], [6, 18.5], [18, 18.5]],
    [P.line(6, 8, 6, 16), P.d("M18 16v-6a3 3 0 0 0-3-3h-4")],
    [P.poly([[13.5, 4.5], [11, 7], [13.5, 9.5]])],
  );

  // git: rounded diamond with a branching graph inside
  const dia = rpolyD([[12, 2], [22, 12], [12, 22], [2, 12]], 2.75);
  const inner = [P.line(7.5, 7.5, 12, 12), P.line(12, 12, 12, 16.5), P.line(12, 12, 16.5, 12)];
  const dots = [P.dot(12, 12, 0.9), P.dot(12, 16.5, 0.9), P.dot(16.5, 12, 0.9)];
  add({
    name: "git",
    tags: ["git", "version control", "vcs", "版本控制", "代码仓库"],
    stroke: [P.d(dia), ...inner, ...dots],
    fill: (h) =>
      h.sub(
        h.scaled(h.areaD(dia), 1.08),
        h.band(P.line(7.5, 7.5, 12, 12), 1.75),
        h.band(P.line(12, 12, 12, 16.5), 1.75),
        h.band(P.line(12, 12, 16.5, 12), 1.75),
        h.disc(12, 12, 1.9),
        h.disc(12, 16.5, 1.9),
        h.disc(16.5, 12, 1.9),
      ),
    secondary: (h) => h.areaD(dia),
  });
}

// ---------- books: api-docs / repository ----------
{
  const cover = "M4.5 18.5V5.5A2.5 2.5 0 0 1 7 3h12.5v13H7";
  const coverArea = "M4.5 18.5V5.5A2.5 2.5 0 0 1 7 3h12.5v18H7a2.5 2.5 0 0 1-2.5-2.5Z";
  const braces = [
    P.d("M10.5 6H10a1.25 1.25 0 0 0-1.25 1.25V8.5l-1 1 1 1v1.25A1.25 1.25 0 0 0 10 13h.5"),
    P.d("M13.5 6h.5a1.25 1.25 0 0 1 1.25 1.25V8.5l1 1-1 1v1.25A1.25 1.25 0 0 1 14 13h-.5"),
  ];
  const pages = P.d("M7 16a2.5 2.5 0 0 0 0 5h12.5v-5");
  add({
    name: "api-docs",
    tags: ["api docs", "api reference", "documentation", "接口文档", "开发文档"],
    stroke: [P.d(cover), pages, ...braces],
    fill: (h) =>
      h.sub(
        h.scaled(h.areaD(coverArea), 1.08, h.pt(12, 12)),
        bands(h, braces, 1.75),
        h.band(P.line(7, 16, 21, 16), 1.5),
      ),
    secondary: (h) => h.areaD("M4.5 18.5V5.5A2.5 2.5 0 0 1 7 3h12.5v13H7a2.5 2.5 0 0 0-2.5 2.5Z"),
  });

  const mark = P.poly([[13.5, 3], [13.5, 9.5], [15.75, 8], [18, 9.5], [18, 3]]);
  add({
    name: "repository",
    tags: ["repository", "repo", "codebase", "代码仓库", "仓库"],
    stroke: [P.d(cover), pages, mark],
    fill: (h) =>
      h.sub(
        h.scaled(h.areaD(coverArea), 1.08, h.pt(12, 12)),
        h.band(P.line(7, 16, 21, 16), 1.5),
        h.areaD(rpolyD([[12.5, 1], [12.5, 10.5], [15.75, 8.5], [19, 10.5], [19, 1]], 0.5)),
      ),
    secondary: (h) => h.areaD("M4.5 18.5V5.5A2.5 2.5 0 0 1 7 3h12.5v13H7a2.5 2.5 0 0 0-2.5 2.5Z"),
  });
}

// ---------- library: books on a shelf ----------
{
  const tilt = rpolyD(
    [[15, 20.5], [18.4, 19.8], [21.2, 7.9], [17.8, 7.2]].map(([x, y]) => [x - 0.2, y]),
    1,
  );
  const books = [P.rect(3, 3.5, 4, 17, 1), P.rect(10, 6, 4, 14.5, 1)];
  add({
    name: "library",
    tags: ["library", "books", "bookshelf", "collection", "库", "图书馆", "书架"],
    stroke: [...books, P.d(tilt)],
    fill: (h) => h.union(h.rrect(2.25, 2.75, 5.5, 18.5, 1.75), h.rrect(9.25, 5.25, 5.5, 16, 1.75), h.scaled(h.areaD(tilt), 1.2, h.pt(18, 14))),
    secondary: (h) => h.union(h.rrect(3, 3.5, 4, 17, 1), h.rrect(10, 6, 4, 14.5, 1), h.areaD(tilt)),
  });
}

// ---------- sdk: cube between code chevrons ----------
{
  const cube = rpolyD([[12, 6], [16.75, 8.6], [16.75, 15.4], [12, 18], [7.25, 15.4], [7.25, 8.6]], 1);
  const inner = [P.poly([[7.5, 8.75], [12, 11.25], [16.5, 8.75]]), P.line(12, 11.25, 12, 17.75)];
  const chev = [P.poly([[4.5, 8], [2, 12], [4.5, 16]]), P.poly([[19.5, 8], [22, 12], [19.5, 16]])];
  add({
    name: "sdk",
    tags: ["sdk", "toolkit", "dev kit", "library", "开发工具包", "软件开发包"],
    stroke: [P.d(cube), ...inner, ...chev],
    fill: (h) => h.union(h.sub(h.scaled(h.areaD(cube), 1.15), bands(h, inner, 1.5)), bands(h, chev, 2.75)),
    secondary: (h) => h.areaD(cube),
  });
}

// ---------- package-code: package + </> ----------
add(
  withGlyph(pkgDef, [P.poly([[16, 15.25], [13.5, 18], [16, 20.75]]), P.poly([[20, 15.25], [22, 18], [20, 20.75]])], {
    name: "package-code",
    tags: ["code package", "npm", "module package", "代码包", "依赖包"],
  }),
);

// ---------- bug / debug ----------
const bugDef = (() => {
  const bodyD = "M12 21a5 5 0 0 1-5-5v-3.5A3.5 3.5 0 0 1 10.5 9h3a3.5 3.5 0 0 1 3.5 3.5V16a5 5 0 0 1-5 5Z";
  const head = P.d("M9.5 9V7.75a2.5 2.5 0 0 1 5 0V9");
  const seam = P.line(12, 12.5, 12, 21);
  const legs = [
    P.line(3.5, 14, 7, 14),
    P.line(17, 14, 20.5, 14),
    P.line(7.5, 10.5, 4.5, 8),
    P.line(16.5, 10.5, 19.5, 8),
    P.line(7.25, 18, 4.25, 20),
    P.line(16.75, 18, 19.75, 20),
  ];
  return add({
    name: "bug",
    tags: ["bug", "defect", "insect", "error", "缺陷", "漏洞", "虫子"],
    stroke: [P.d(bodyD), head, seam, ...legs],
    fill: (h) =>
      h.sub(
        h.union(h.scaled(h.areaD(bodyD), 1.12, h.pt(12, 15)), h.areaD("M8.75 9V7.75a3.25 3.25 0 0 1 6.5 0V9Z"), bands(h, legs, 2.75)),
        h.band(P.line(12, 12.5, 12, 23), 1.75),
        h.band(P.line(9.5, 8.6, 14.5, 8.6), 1.25),
      ),
    secondary: (h) => h.areaD(bodyD),
  });
})();
{
  const play = rpolyD([[15.25, 14.5], [21.25, 18], [15.25, 21.5]], 0.9);
  add(
    withGlyph(bugDef, [P.d(play)], { name: "debug", tags: ["debug", "run debugger", "troubleshoot", "调试", "排错"] }, (h) =>
      h.scaled(h.areaD(play), 1.25, h.pt(17.25, 18)),
    ),
  );
}

// ---------- breakpoint: gutter marker tab ----------
{
  const tab = rpolyD([[3, 6.5], [15.5, 6.5], [21, 12], [15.5, 17.5], [3, 17.5]], 2);
  add({
    name: "breakpoint",
    tags: ["breakpoint", "pause point", "debug marker", "断点", "调试断点"],
    stroke: [P.d(tab), P.dot(9, 12, 0.6)],
    fill: (h) => h.sub(h.scaled(h.areaD(tab), 1.08), h.disc(9, 12, 1.6)),
    secondary: (h) => h.areaD(tab),
  });
}

// ---------- test tubes ----------
function tube(x, w, top = 3, bottom = 21, liquid = 12.5) {
  const r = w / 2;
  const d = `M${x} ${top}V${bottom - r}a${r} ${r} 0 0 0 ${w} 0V${top}`;
  return {
    prims: [P.d(d), P.line(x - 1.5, top, x + w + 1.5, top), P.line(x, liquid, x + w, liquid)],
    area: (h) => h.areaD(`${d}Z`),
    solid: (h) =>
      h.sub(
        h.union(h.areaD(`${d}Z`), h.band(P.d(d), 1.5), h.band(P.line(x - 1.5, top, x + w + 1.5, top), 2.75)),
        h.band(P.line(x - 1, liquid, x + w + 1, liquid), 1.5),
      ),
    liquidArea: (h) => h.areaD(`M${x} ${liquid}V${bottom - r}a${r} ${r} 0 0 0 ${w} 0V${liquid}Z`),
  };
}
{
  const t = tube(8.5, 7);
  add({
    name: "test-tube",
    tags: ["test tube", "test", "lab", "sample", "试管", "测试"],
    stroke: t.prims,
    fill: t.solid,
    secondary: t.liquidArea,
  });
  const t2 = tube(5.5, 6.5);
  const left = { name: "_tube", tags: [], categories: SYS, stroke: t2.prims, fill: t2.solid, secondary: t2.liquidArea };
  add(withBadge(left, "check", { name: "unit-test", tags: ["unit test", "test passed", "单元测试", "测试通过"] }));
  const a = tube(3.75, 5.5);
  const b = tube(14.75, 5.5);
  const pipe = P.line(9.25, 8, 14.75, 8);
  add({
    name: "integration-test",
    tags: ["integration test", "end to end", "e2e", "集成测试", "联调测试"],
    stroke: [...a.prims, ...b.prims, pipe],
    fill: (h) => h.union(a.solid(h), b.solid(h), h.band(pipe, 2.75)),
    secondary: (h) => h.union(a.liquidArea(h), b.liquidArea(h)),
  });
}

// ---------- build: hammer ----------
{
  const headPts = [[4.5, 5.25], [17.75, 5.25], [19.75, 7.25], [19.75, 10], [17.75, 12], [8.75, 12], [4.5, 9.25]];
  const head = rpolyD(headPts, 1.25);
  const handle = P.line(12, 12, 12, 21.75);
  const up = {
    name: "build",
    tags: ["build", "compile", "hammer", "construct", "构建", "编译", "锤子"],
    categories: SYS,
    stroke: [P.d(head), handle],
    fill: (h) => h.union(h.scaled(h.areaD(head), 1.1, h.pt(12, 8.6)), h.band(handle, 3.25)),
    secondary: (h) => h.areaD(head),
  };
  add(rotateDef(up, 40));
}

// ---------- deploy: rocket ----------
{
  const body = "M12 2.5c2.9 2 4.25 5.25 4.25 9V16h-8.5v-4.5c0-3.75 1.35-7 4.25-9Z";
  const fins = [P.d("M7.75 11.5 4.5 14.75V19l3.25-2"), P.d("M16.25 11.5l3.25 3.25V19l-3.25-2")];
  const flame = P.line(12, 18.75, 12, 21.5);
  add({
    name: "deploy",
    tags: ["deploy", "launch", "release", "rocket", "部署", "发布", "上线"],
    stroke: [P.d(body), ...fins, P.circle(12, 9.75, 1.5), flame],
    fill: (h) =>
      h.sub(
        h.union(
          h.scaled(h.areaD(body), 1.1, h.pt(12, 9.5)),
          h.areaD("M7.75 10.75 3.75 14.75V20.25l4-2.5Z"),
          h.areaD("M16.25 10.75l4 4V20.25l-4-2.5Z"),
          h.band(flame, 3),
        ),
        h.disc(12, 9.75, 1.6),
      ),
    secondary: (h) => h.areaD(body),
  });
}

// ---------- rollback: arrow returning to a version marker ----------
{
  const bar = P.line(3.5, 5, 3.5, 19);
  const arc = P.d("M20.5 19v-4.5a5 5 0 0 0-5-5H8");
  const headP = P.poly([[11, 6.5], [8, 9.5], [11, 12.5]]);
  glyph("rollback", ["rollback", "revert", "roll back release", "回滚", "版本回退"], [bar, arc, headP]);
}

module.exports = {
  defs,
  aliases: {
    code: ["source-code"],
    console: ["terminal", "command-line"],
    module: ["plugin", "extension"],
    ticket: ["issue"],
    "test-tube": ["test"],
    key: ["secret"],
    "file-log": ["logs"],
  },
};
