// Cloud & DevOps (doc §33) and Network (§37).
// Cloud hosts are a compact cloud stacked over the hosted thing; environments reuse the core
// `environment` braces + a badge; internet services reuse the `domain` globe + a badge.
// Synonyms (wifi, globe, ethernet, upload-cloud…) are aliases of existing icons.
const { P, h: H, rpolyD, rotateDef, withBadge } = require("../lib.cjs");
const core = require("../icons.cjs");
const commerce = require("./70-commerce.cjs");

const coreDefs = Array.isArray(core) ? core : core.defs;
const base = (name) => coreDefs.find((d) => d.name === name);
const SYS = ["system"];

const defs = [];
const add = (def) => {
  defs.push({ categories: SYS, ...def });
  return defs[defs.length - 1];
};
const bands = (h, prims, w = 3) => h.union(prims.map((p) => h.band(p, w)));
const grownPoly = (h, pts, r, g = 0.75) => h.union(h.areaD(rpolyD(pts, r)), h.band(P.poly(pts, true), g * 2));

// ======================================================================
// Cloud hosts: small cloud on top, hosted object below
// ======================================================================
const smallCloud = (() => {
  const c = H.union(H.rrect(3, 12, 18, 7.5, 3.75), H.disc(10, 10.5, 5.5), H.disc(16.25, 12.75, 4));
  c.scale(0.64);
  c.position = H.pt(12, 2.5 + c.bounds.height / 2);
  const d = c.getPathData(null, 2);
  c.remove();
  return d;
})();
const cloudFill = (h) => h.scaled(h.areaD(smallCloud), 1.1, h.pt(12, 7.25));
const cloudHost = (name, tags, prims, objFill, objArea) =>
  add({
    name,
    tags,
    stroke: [P.d(smallCloud), ...prims],
    fill: (h) => h.union(cloudFill(h), objFill(h)),
    secondary: (h) => h.union(h.areaD(smallCloud), objArea(h)),
  });

cloudHost(
  "cloud-server",
  ["cloud server", "cloud host", "ecs", "instance", "云服务器", "云主机"],
  [P.rect(3.5, 15, 17, 6.5, 2), P.dot(7, 18.25), P.line(10.5, 18.25, 16.5, 18.25)],
  (h) => h.sub(h.rrect(2.75, 14.25, 18.5, 8, 2.75), h.disc(7, 18.25, 1.4), h.band(P.line(10.5, 18.25, 16.5, 18.25), 1.75)),
  (h) => h.rrect(3.5, 15, 17, 6.5, 2),
);
// cloud-storage: a folder (cloud drive), so it can't be mistaken for cloud-server's box.
{
  const folder = "M3.5 16.5a1.5 1.5 0 0 1 1.5-1.5h3.4l1.5 1.5h9.1a1.5 1.5 0 0 1 1.5 1.5V20a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 20Z";
  cloudHost(
    "cloud-storage",
    ["cloud storage", "cloud drive", "oss", "object storage", "云存储", "云盘", "对象存储"],
    [P.d(folder)],
    (h) => h.union(h.areaD(folder), h.bandD(folder, 1.5)),
    (h) => h.areaD(folder),
  );
}
{
  const lid = "M5 16.5a7 1.75 0 1 0 14 0a7 1.75 0 1 0-14 0";
  const body = "M5 16.5v3.25a7 1.75 0 0 0 14 0V16.5";
  cloudHost(
    "cloud-database",
    ["cloud database", "rds", "managed database", "云数据库", "数据库服务"],
    [P.d(lid), P.d(body)],
    (h) => h.sub(h.scaled(h.union(h.areaD(`${body}Z`), h.areaD(lid)), 1.1, h.pt(12, 18.25)), h.bandD("M4 16.5a8 2.25 0 0 0 16 0", 1.5)),
    (h) => h.union(h.areaD(`${body}Z`), h.areaD(lid)),
  );
}

// ======================================================================
// Containers & orchestration
// ======================================================================
// docker: a ribbed shipping container (generic, not the whale logo)
{
  const ribs = [7, 10.33, 13.67, 17].map((x) => P.line(x, 9.5, x, 14.5));
  add({
    name: "docker",
    tags: ["docker", "container image", "shipping container", "容器", "Docker", "镜像"],
    stroke: [P.rect(2.5, 6, 19, 12, 2), ...ribs],
    fill: (h) => h.sub(h.rrect(1.75, 5.25, 20.5, 13.5, 2.75), ribs.map((p) => h.band(p, 1.75))),
    secondary: (h) => h.rrect(2.5, 6, 19, 12, 2),
  });
}

// kubernetes: seven-spoke helm wheel
{
  const spokes = Array.from({ length: 7 }, (_, i) => {
    const a = ((-90 + (i * 360) / 7) * Math.PI) / 180;
    return P.line(12 + 2.5 * Math.cos(a), 12 + 2.5 * Math.sin(a), 12 + 9.25 * Math.cos(a), 12 + 9.25 * Math.sin(a));
  });
  add({
    name: "kubernetes",
    tags: ["kubernetes", "k8s", "orchestration", "helm", "容器编排", "K8s"],
    stroke: [P.circle(12, 12, 6.5), P.circle(12, 12, 2.5), ...spokes],
    fill: (h) =>
      h.union(
        h.sub(h.disc(12, 12, 7.25), h.sub(h.disc(12, 12, 5.75), h.disc(12, 12, 3.25), spokes.map((p) => h.band(p, 2)))),
        spokes.map((p) => h.band(p, 2.75)),
      ),
    secondary: (h) => h.disc(12, 12, 6.5),
  });
}

// pod: a container cube wrapped in a shared boundary
{
  const hex = Array.from({ length: 6 }, (_, i) => {
    const a = ((-90 + i * 60) * Math.PI) / 180;
    return [12 + 5.5 * Math.cos(a), 12 + 5.5 * Math.sin(a)];
  });
  const yJoint = [P.poly([[hex[5][0], hex[5][1]], [12, 12], [hex[1][0], hex[1][1]]]), P.line(12, 12, 12, 17.5)];
  add({
    name: "pod",
    tags: ["pod", "k8s pod", "workload", "容器组", "Pod", "工作负载"],
    stroke: [P.rect(2.5, 2.5, 19, 19, 3.5), P.d(rpolyD(hex, 1)), ...yJoint],
    fill: (h) =>
      h.sub(
        h.rrect(1.75, 1.75, 20.5, 20.5, 4.25),
        h.band(P.d(rpolyD(hex, 1)), 1.75),
        h.band(P.poly([[hex[5][0], hex[5][1]], [12, 12], [hex[1][0], hex[1][1]]]), 1.75),
        h.band(P.line(12, 12, 12, 17.5), 1.75),
      ),
    secondary: (h) => h.rrect(2.5, 2.5, 19, 19, 3.5),
  });
}

// ingress: traffic entering a cluster boundary
{
  const arc = "M9.05 7.05A7 7 0 1 1 9.05 16.95";
  const arrow = [P.line(2.5, 12, 14, 12), P.poly([[11, 9], [14, 12], [11, 15]])];
  add({
    name: "ingress",
    tags: ["ingress", "inbound traffic", "entry", "入口", "流量入口", "入站"],
    stroke: [P.d(arc), ...arrow],
    fill: (h) => h.union(h.bandD(arc, 3), bands(h, arrow)),
    secondary: (h) => h.disc(14, 12, 7),
  });
}

// ======================================================================
// CI / CD / releases
// ======================================================================
// ci: a build loop with a passing check
{
  const r = 8;
  const a0 = -40;
  const a1 = a0 + 300;
  const at = (deg) => [12 + r * Math.cos((deg * Math.PI) / 180), 12 + r * Math.sin((deg * Math.PI) / 180)];
  const [sx, sy] = at(a0);
  const [ex, ey] = at(a1);
  const loop = `M${sx.toFixed(3)} ${sy.toFixed(3)}A${r} ${r} 0 1 1 ${ex.toFixed(3)} ${ey.toFixed(3)}`;
  const t = [-Math.sin((a1 * Math.PI) / 180), Math.cos((a1 * Math.PI) / 180)];
  const n = [-t[1], t[0]];
  const k = 2.6;
  const head = P.poly([
    [ex - k * t[0] + k * n[0], ey - k * t[1] + k * n[1]],
    [ex, ey],
    [ex - k * t[0] - k * n[0], ey - k * t[1] - k * n[1]],
  ]);
  const check = P.poly([[8.75, 12.25], [11, 14.5], [15.25, 10]]);
  add({
    name: "ci",
    tags: ["continuous integration", "build", "ci", "持续集成", "构建", "自动构建"],
    stroke: [P.d(loop), head, check],
    fill: (h) => h.union(h.bandD(loop, 3), h.band(head, 3), h.band(check, 3)),
    secondary: (h) => h.disc(12, 12, 8),
  });
}

// cd: the DevOps infinity loop
{
  const inf = "M12 12c-1.5-2-3-3.5-5-3.5a3.5 3.5 0 0 0 0 7c2 0 3.5-1.5 5-3.5s3-3.5 5-3.5a3.5 3.5 0 0 1 0 7c-2 0-3.5-1.5-5-3.5Z";
  add({
    name: "cd",
    tags: ["continuous delivery", "continuous deployment", "devops", "cd", "持续交付", "持续部署"],
    stroke: [P.d(inf)],
    fill: (h) => h.union(h.band(P.d("M12 12c-1.5-2-3-3.5-5-3.5a3.5 3.5 0 0 0 0 7c2 0 3.5-1.5 5-3.5s3-3.5 5-3.5a3.5 3.5 0 0 1 0 7c-2 0-3.5-1.5-5-3.5"), 3.25)),
    secondary: (h) => h.union(h.disc(7, 12, 3.5), h.disc(17, 12, 3.5)),
  });
}

const pkg = commerce.defs.find((d) => d.name === "package");
add(withBadge(pkg, "arrow-up", { name: "release", tags: ["release", "publish", "ship version", "发布", "版本发布", "发版"] }));
add(withBadge(pkg, "settings", { name: "artifact", tags: ["artifact", "build output", "binary", "制品", "构建产物", "构件"] }));
add(withBadge(base("container"), "search", { name: "registry", tags: ["registry", "image registry", "repository", "镜像仓库", "制品库", "仓库"] }));

const env = base("environment");
add(withBadge(env, "edit", { name: "development", tags: ["development", "dev environment", "dev", "开发环境", "开发"] }));
add(withBadge(env, "check", { name: "staging", tags: ["staging", "pre-production", "test environment", "预发环境", "测试环境", "预发布"] }));

// ======================================================================
// Network
// ======================================================================
// signal bars
{
  const xs = [4.5, 9.5, 14.5, 19.5];
  const tops = [17, 13.5, 9, 4.5];
  const bars = xs.map((x, i) => P.line(x, tops[i], x, 20));
  const wedge = (h) => h.areaD(rpolyD([[2.5, 20.5], [21.5, 20.5], [21.5, 3]], 1));
  add({
    name: "signal",
    tags: ["signal", "cellular", "reception", "strength", "信号", "信号强度", "满格"],
    stroke: bars,
    fill: (h) => bands(h, bars, 3),
    secondary: wedge,
  });
  const low = [...bars.slice(0, 2), P.dot(14.5, 20), P.dot(19.5, 20)];
  add({
    name: "signal-low",
    tags: ["weak signal", "low signal", "poor reception", "信号弱", "弱信号"],
    stroke: low,
    fill: (h) => h.union(bands(h, bars.slice(0, 2), 3), h.disc(14.5, 20, 1.5), h.disc(19.5, 20, 1.5)),
    secondary: wedge,
  });
}

// ip: "IP" letters in a tag frame
{
  const letters = [P.line(7.75, 8.5, 7.75, 15.5), P.d("M11.5 15.5v-7h2.75a2 2 0 0 1 0 4h-2.75")];
  add({
    name: "ip",
    tags: ["ip address", "ip", "address", "IP地址", "网络地址"],
    stroke: [P.rect(2.5, 4.5, 19, 15, 2.5), ...letters],
    fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), letters.map((p) => h.band(p, 1.75)), h.areaD("M11.5 8.5h2.75a2 2 0 0 1 0 4h-2.75Z")),
    secondary: (h) => h.rrect(2.5, 4.5, 19, 15, 2.5),
  });
}

const globe = base("domain");
add(withBadge(globe, "share", { name: "proxy", tags: ["proxy", "forward", "relay", "代理", "转发", "代理服务器"] }));
add(withBadge(globe, "lock", { name: "vpn", tags: ["vpn", "secure tunnel", "private network", "虚拟专网", "VPN", "加密通道"] }));

// firewall: brick wall
{
  const rows = [P.line(3, 9.33, 21, 9.33), P.line(3, 14.67, 21, 14.67)];
  const joints = [P.line(12, 4, 12, 9.33), P.line(7.5, 9.33, 7.5, 14.67), P.line(16.5, 9.33, 16.5, 14.67), P.line(12, 14.67, 12, 20)];
  add({
    name: "firewall",
    tags: ["firewall", "brick wall", "network security", "防火墙", "网络安全", "隔离"],
    stroke: [P.rect(3, 4, 18, 16, 2), ...rows, ...joints],
    fill: (h) =>
      h.sub(
        h.rrect(2.25, 3.25, 19.5, 17.5, 2.75),
        h.band(P.line(1, 9.33, 23, 9.33), 1.5),
        h.band(P.line(1, 14.67, 23, 14.67), 1.5),
        h.band(P.line(12, 1, 12, 9.33), 1.5),
        h.band(P.line(7.5, 9.33, 7.5, 14.67), 1.5),
        h.band(P.line(16.5, 9.33, 16.5, 14.67), 1.5),
        h.band(P.line(12, 14.67, 12, 23), 1.5),
      ),
    secondary: (h) => h.rrect(3, 4, 18, 16, 2),
  });
}

module.exports = {
  defs,
  aliases: {
    configuration: ["config"],
    online: ["wifi"],
    offline: ["wifi-off"],
    signal: ["signal-high"],
    port: ["ethernet"],
    domain: ["globe"],
    "cloud-upload": ["upload-cloud"],
    "cloud-download": ["download-cloud"],
    // A commit node on a line is already git-commit.
    "git-commit": ["version"],
    // The developer set's deploy rocket already covers this.
    deploy: ["deployment"],
  },
};
