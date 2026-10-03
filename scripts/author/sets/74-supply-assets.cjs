// Set 74: Supply Chain (§27 供应链) + Assets (§29 资产).
const { P, h: H, rpolyD, clipPrims, withBadge } = require("../lib.cjs");

const SYS = ["system"];
const defs = [];
const add = (def) => {
  defs.push({ categories: SYS, ...def });
  return defs[defs.length - 1];
};
/** Solid version of open strokes. */
const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));

/** Like withBadge, but with a custom glyph at the bottom-right badge zone. */
function customBadge(baseDef, stroke, overrides, glyphFill) {
  const knock = H.disc(18, 18, 6.25);
  const clipped = clipPrims(baseDef.stroke, knock);
  knock.remove();
  return {
    ...baseDef,
    ...overrides,
    stroke: [...clipped, ...stroke],
    fill: (h) => h.union(h.sub(baseDef.fill(h), h.disc(18, 18, 6)), glyphFill ? glyphFill(h) : bands(h, stroke)),
    secondary: (h) => h.sub(baseDef.secondary(h), h.disc(18, 18, 5.5)),
  };
}

/**
 * Isometric parcel (hex outline, inner Y and a tape strip on the lid), scaled by `k`
 * about (12, 12) and centered at (cx, cy). Full size spans 3.5..20.5 x 2.5..21.5.
 */
function parcel(k = 1, cx = 12, cy = 12) {
  const T = ([x, y]) => [cx + (x - 12) * k, cy + (y - 12) * k];
  const hex = [[12, 2.5], [20.5, 7], [20.5, 17], [12, 21.5], [3.5, 17], [3.5, 7]].map(T);
  const outlineD = rpolyD(hex, 1.5 * k);
  const ridge = P.poly([[3.5, 7], [12, 11.5], [20.5, 7]].map(T));
  const spine = P.line(...T([12, 11.5]), ...T([12, 21.5]));
  const tape = P.line(...T([7.75, 4.75]), ...T([16.25, 9.25]));
  // The lid tape only fits at full size; smaller parcels would clog at bold.
  const inner = k >= 1 ? [ridge, spine, tape] : [ridge, spine];
  return {
    inner,
    prims: [P.d(outlineD), ...inner],
    fill: (h) =>
      h.sub(
        h.scaled(h.areaD(outlineD), 1 + 1.5 / (19 * k), h.pt(cx, cy)),
        h.band(P.poly([[4.75, 7.66], [12, 11.5], [19.25, 7.66]].map(T)), 1.6),
        h.band(P.line(...T([12, 11.5]), ...T([12, 20])), 1.6),
        k >= 1 ? h.band(tape, 1.6) : null,
      ),
    area: (h) => h.areaD(outlineD),
  };
}

// ======================================================================
// 27. Supply Chain
// ======================================================================

// ---------- supplier: storefront (awning + shop + door) ----------
const awning = rpolyD([[4.25, 3.5], [19.75, 3.5], [21.5, 9], [2.5, 9]], 1.25);
const shopWalls = P.poly([[4, 9], [4, 20.5], [20, 20.5], [20, 9]]);
const shopDoor = P.poly([[10, 20.5], [10, 15], [14, 15], [14, 20.5]]);
const awningRibs = [P.line(9.25, 3.5, 8.75, 9), P.line(14.75, 3.5, 15.25, 9)];
const supplier = add({
  name: "supplier",
  tags: ["vendor", "store", "shop", "seller", "供应商", "商家", "店铺"],
  stroke: [P.d(awning), ...awningRibs, shopWalls, shopDoor],
  fill: (h) =>
    h.union(
      h.sub(h.scaled(h.areaD(awning), 1.08, h.pt(12, 6.25)), bands(h, awningRibs, 1.5)),
      h.sub(h.rrect(3, 10.5, 18, 11, 1.25), h.rrect(9.25, 14.25, 5.5, 10, 1)),
    ),
  secondary: (h) => h.union(h.areaD(awning), h.rrect(4, 9, 16, 11.5, 0.5)),
});
add(withBadge(supplier, "plus", { name: "supplier-add", tags: ["add supplier", "new vendor", "onboard vendor", "新增供应商", "添加供应商"] }));
add(withBadge(supplier, "search", { name: "sourcing", tags: ["sourcing", "find vendor", "rfq", "寻源", "寻找供应商", "招采"] }));

// ---------- procurement: shopping cart ----------
const cartBasket = P.poly([[2.5, 3.5], [5, 3.5], [7.25, 15], [18.25, 15], [20.75, 7], [5.7, 7]]);
const cartWheels = [P.circle(8.75, 19.25, 1.5), P.circle(17, 19.25, 1.5)];
const procurement = add({
  name: "procurement",
  tags: ["purchase", "buy", "cart", "采购", "购买", "购物车"],
  stroke: [cartBasket, ...cartWheels],
  fill: (h) =>
    h.union(
      h.band(P.poly([[2.5, 3.5], [5, 3.5], [7.25, 15]]), 2.75),
      h.areaD(rpolyD([[5.2, 6.25], [21.75, 6.25], [18.85, 15.85], [6.6, 15.85]], 1)),
      h.disc(8.75, 19.25, 2.4),
      h.disc(17, 19.25, 2.4),
    ),
  secondary: (h) => h.areaD(rpolyD([[5.7, 7], [20.75, 7], [18.25, 15], [7.25, 15]], 0.5)),
});

// ---------- purchase-order: document + mini cart badge ----------
{
  const page = P.rect(4, 2.5, 14, 19, 2.5);
  const lines = [P.line(7.5, 7, 14.5, 7), P.line(7.5, 10.5, 14.5, 10.5), P.line(7.5, 14, 10.5, 14)];
  const doc = {
    stroke: [page, ...lines],
    fill: (h) => h.sub(h.rrect(3.25, 1.75, 15.5, 20.5, 3.25), bands(h, lines, 1.75)),
    secondary: (h) => h.rrect(4, 2.5, 14, 19, 2.5),
  };
  const miniCart = [P.poly([[13.75, 14], [15, 14], [15.9, 19], [20.5, 19], [21.5, 15.5], [15.35, 15.5]]), P.dot(16.5, 21.6, 0.2), P.dot(20, 21.6, 0.2)];
  add(
    customBadge(
      doc,
      miniCart,
      { name: "purchase-order", tags: ["po", "purchase order", "order form", "采购单", "采购订单", "订货单"] },
      (h) =>
        h.union(
          h.band(P.poly([[13.75, 14], [15, 14], [15.9, 19]]), 2.5),
          h.areaD(rpolyD([[15, 14.6], [22.4, 14.6], [21.1, 19.9], [15.6, 19.9]], 0.6)),
          h.disc(16.5, 21.6, 1.35),
          h.disc(20, 21.6, 1.35),
        ),
    ),
  );
}

// ---------- inbound / outbound: arrow into / out of a parcel ----------
{
  const arrow = (x1, x2) => [P.line(x1, 12, x2, 12), P.poly([[x2 - 2.5, 9.5], [x2, 12], [x2 - 2.5, 14.5]])];
  for (const [name, tags, b, arr] of [
    ["inbound", ["inbound", "stock in", "put away", "入库", "收货入库", "进仓"], parcel(0.62, 16.25, 12), arrow(2.5, 8)],
    ["outbound", ["outbound", "stock out", "ship out", "出库", "发货出库", "出仓"], parcel(0.62, 7.75, 12), arrow(16, 21.5)],
  ]) {
    add({
      name,
      tags,
      stroke: [...b.prims, ...arr],
      fill: (h) => h.union(b.fill(h), bands(h, arr, 2.75)),
      secondary: (h) => b.area(h),
    });
  }
}

// ---------- receiving / stocktaking: parcel + check / magnifier ----------
const bigParcel = parcel();
const carton = { stroke: bigParcel.prims, fill: bigParcel.fill, secondary: bigParcel.area };
add(withBadge(carton, "check", { name: "receiving", tags: ["receive goods", "goods receipt", "delivered", "收货", "签收", "到货"] }));
add(withBadge(carton, "search", { name: "stocktaking", tags: ["stock count", "inventory check", "cycle count", "盘点", "库存盘点", "清点"] }));

// ---------- dispatch: parcel with speed lines ----------
{
  const b = parcel(0.75, 14.5, 12);
  const speed = [P.line(4, 8.5, 5, 8.5), P.line(2.5, 12, 5, 12), P.line(4, 15.5, 5, 15.5)];
  add({
    name: "dispatch",
    tags: ["dispatch", "ship", "send goods", "发货", "派送", "调度"],
    stroke: [...b.prims, ...speed],
    fill: (h) => h.union(b.fill(h), bands(h, speed, 2.75)),
    secondary: (h) => b.area(h),
  });
}

// ---------- pallet: carton on a two-deck pallet ----------
{
  const tape = P.line(12, 4, 12, 7.5);
  const b = {
    prims: [P.rect(6, 4, 12, 10.5, 2), tape],
    fill: (h) => h.sub(h.rrect(5.25, 3.25, 13.5, 11.5, 2.75), h.band(P.line(12, 1, 12, 7.5), 1.75)),
    area: (h) => h.rrect(6, 4, 12, 10.5, 2),
  };
  const decks = [P.line(2.5, 14.5, 21.5, 14.5), P.line(2.5, 20.5, 21.5, 20.5)];
  const blocks = [P.line(5, 14.5, 5, 20.5), P.line(12, 14.5, 12, 20.5), P.line(19, 14.5, 19, 20.5)];
  add({
    name: "pallet",
    tags: ["pallet", "skid", "freight", "托盘", "栈板", "货物"],
    stroke: [...b.prims, ...decks, ...blocks],
    fill: (h) => h.union(b.fill(h), h.sub(h.rrect(1.25, 13.25, 21.5, 8.5, 1.25), h.rrect(6.25, 16, 4.5, 3, 0.5), h.rrect(13.25, 16, 4.5, 3, 0.5))),
    secondary: (h) => h.union(b.area(h), h.rrect(2.5, 14.5, 19, 6, 0)),
  });
}

// ---------- shelf: two-tier rack with cartons ----------
{
  const posts = [P.line(4, 3, 4, 21), P.line(20, 3, 20, 21)];
  const boards = [P.line(4, 11, 20, 11), P.line(4, 19, 20, 19)];
  const boxes = [P.rect(7, 5.5, 6, 5.5, 1), P.rect(11, 13.5, 6, 5.5, 1)];
  add({
    name: "shelf",
    tags: ["shelf", "rack", "storage rack", "货架", "储位", "库位"],
    stroke: [...posts, ...boards, ...boxes],
    fill: (h) => h.union(bands(h, [...posts, ...boards], 2.75), h.rrect(6.25, 4.75, 7.5, 7, 1.75), h.rrect(10.25, 12.75, 7.5, 7, 1.75)),
    secondary: (h) => h.rrect(4, 3, 16, 16, 0),
  });
}

// ---------- factory: chimney + sawtooth roof ----------
const factoryD = rpolyD([[3, 21], [3, 3.5], [7, 3.5], [7, 11], [12, 7.5], [12, 11], [17, 7.5], [17, 11], [21, 11], [21, 21]], 1);
const factoryWindows = [P.line(7, 16, 8.5, 16), P.line(11.25, 16, 12.75, 16), P.line(15.5, 16, 17, 16)];
const factory = add({
  name: "factory",
  tags: ["factory", "plant", "manufacturing", "工厂", "厂房", "制造"],
  stroke: [P.d(factoryD), ...factoryWindows],
  fill: (h) =>
    h.sub(
      h.areaD(rpolyD([[2.25, 21.75], [2.25, 2.75], [7.75, 2.75], [7.75, 9.6], [12.75, 6.1], [12.75, 9.6], [17.75, 6.1], [17.75, 10.25], [21.75, 10.25], [21.75, 21.75]], 1.5)),
      bands(h, factoryWindows, 1.75),
    ),
  secondary: (h) => h.areaD(factoryD),
});
add(withBadge(factory, "settings", { name: "production", tags: ["production", "manufacture", "make", "生产", "制造", "生产管理"] }));

// ---------- material: stacked ingots / raw stock ----------
{
  const ingot = (x1, x2, yb, yt, inset = 1.75) => rpolyD([[x1, yb], [x1 + inset, yt], [x2 - inset, yt], [x2, yb]], 0.9);
  const bars = [ingot(2.5, 10.5, 20.5, 15.5), ingot(13.5, 21.5, 20.5, 15.5), ingot(7.5, 16.5, 12.5, 7.5)];
  add({
    name: "material",
    tags: ["material", "raw material", "stock", "ingot", "物料", "原材料", "材料"],
    stroke: bars.map((d) => P.d(d)),
    fill: (h) => h.union(bars.map((d) => h.union(h.areaD(d), h.bandD(d, 1.5)))),
    secondary: (h) => h.union(bars.map((d) => h.areaD(d))),
  });
}

// ---------- bom: bill of materials (parent part -> child parts) ----------
{
  const root = P.rect(3, 2.5, 6, 5, 1.25);
  const kids = [P.rect(10.5, 9, 5, 4.5, 1.25), P.rect(10.5, 16.5, 5, 4.5, 1.25)];
  const tree = [P.poly([[6, 7.5], [6, 18.75], [10.5, 18.75]]), P.line(6, 11.25, 10.5, 11.25)];
  const text = [P.line(12.5, 5, 21, 5), P.line(18.5, 11.25, 21, 11.25), P.line(18.5, 18.75, 21, 18.75)];
  add({
    name: "bom",
    tags: ["bill of materials", "bom", "parts list", "物料清单", "BOM", "零件清单"],
    stroke: [root, ...kids, ...tree, ...text],
    fill: (h) =>
      h.union(h.rrect(2.25, 1.75, 7.5, 6.5, 2), h.rrect(9.75, 8.25, 6.5, 6, 2), h.rrect(9.75, 15.75, 6.5, 6, 2), bands(h, [...tree, ...text], 2.75)),
    secondary: (h) => h.union(h.rrect(3, 2.5, 6, 5, 1.25), h.rrect(10.5, 9, 5, 4.5, 1.25), h.rrect(10.5, 16.5, 5, 4.5, 1.25)),
  });
}

// ======================================================================
// 29. Assets
// ======================================================================

// ---------- asset: safe (fixed holdings) ----------
const safeDial = [P.circle(10, 11.25, 3.75), P.dot(10, 11.25)];
const safeHandle = P.line(17, 9, 17, 13.5);
const safeFeet = [P.line(6.5, 19, 6.5, 21), P.line(17.5, 19, 17.5, 21)];
const asset = add({
  name: "asset",
  tags: ["asset", "fixed asset", "property", "holdings", "资产", "固定资产", "财产"],
  stroke: [P.rect(3, 3.5, 18, 15.5, 2.5), ...safeDial, safeHandle, ...safeFeet],
  fill: (h) =>
    h.union(
      h.sub(h.rrect(2.25, 2.75, 19.5, 17, 3.25), h.band(safeDial[0], 1.75), h.band(safeHandle, 1.75)),
      h.disc(10, 11.25, 1),
      bands(h, safeFeet, 2.75),
    ),
  secondary: (h) => h.rrect(3, 3.5, 18, 15.5, 2.5),
});
add(withBadge(asset, "plus", { name: "asset-add", tags: ["add asset", "register asset", "新增资产", "资产登记", "添加资产"] }));
add(withBadge(asset, "edit", { name: "asset-edit", tags: ["edit asset", "update asset", "编辑资产", "修改资产"] }));
add(withBadge(asset, "arrow-right", { name: "asset-transfer", tags: ["transfer asset", "reassign asset", "资产调拨", "资产转移", "调拨"] }));

// ---------- assets: stacked safes ----------
{
  const back = P.d("M6 3.5h12.5A2.5 2.5 0 0 1 21 6v11.5");
  const dial = P.circle(10.5, 13.5, 3.75);
  add({
    name: "assets",
    tags: ["assets", "asset list", "asset library", "资产库", "资产列表", "全部资产"],
    stroke: [back, P.rect(3, 6.5, 15, 14, 2.5), dial, P.dot(10.5, 13.5)],
    fill: (h) =>
      h.union(h.bandD("M6 3.5h12.5A2.5 2.5 0 0 1 21 6v11.5", 2.75), h.sub(h.rrect(2.25, 5.75, 16.5, 15.5, 3.25), h.band(dial, 1.75)), h.disc(10.5, 13.5, 1)),
    secondary: (h) => h.rrect(3, 6.5, 15, 14, 2.5),
  });
}

// ---------- device: monitor + phone ----------
{
  const phone = P.rect(14.5, 9.5, 7, 11, 1.75);
  const knock = H.rrect(12.75, 7.75, 10.5, 14.5, 3);
  const mon = clipPrims([P.rect(2.5, 3.5, 16, 11, 2), P.line(8.5, 14.5, 8.5, 19.5), P.line(5.5, 19.5, 11.5, 19.5)], knock);
  knock.remove();
  const speaker = P.line(17, 17.5, 19, 17.5);
  add({
    name: "device",
    tags: ["devices", "multi-device", "hardware", "设备", "终端", "多端"],
    stroke: [...mon, phone, speaker],
    fill: (h) =>
      h.union(
        h.sub(
          h.union(h.rrect(1.75, 2.75, 17.5, 12.5, 2.75), bands(h, [P.line(8.5, 14.5, 8.5, 19.5), P.line(5.5, 19.5, 11.5, 19.5)], 2.75)),
          h.rrect(12.5, 7.5, 11, 15, 3),
        ),
        h.sub(h.rrect(13.75, 8.75, 8.5, 12.5, 2.5), h.band(speaker, 1.5)),
      ),
    secondary: (h) => h.union(h.sub(h.rrect(2.5, 3.5, 16, 11, 2), h.rrect(12.75, 7.75, 10.5, 14.5, 3)), h.rrect(14.5, 9.5, 7, 11, 1.75)),
  });
}

// ---------- equipment: machine with screen and knobs ----------
{
  const screen = P.rect(6, 7, 7, 5.5, 1);
  const knobs = [P.dot(16.75, 8.25, 0.6), P.dot(16.75, 12.25, 0.6)];
  const vent = P.line(6, 15.5, 18, 15.5);
  const feet = [P.line(6, 19, 6, 21), P.line(18, 19, 18, 21)];
  add({
    name: "equipment",
    tags: ["equipment", "machine", "apparatus", "设备", "机器", "器材"],
    stroke: [P.rect(3, 4, 18, 15, 2.5), screen, ...knobs, vent, ...feet],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(2.25, 3.25, 19.5, 16.5, 3.25), h.band(screen, 1.75), h.band(vent, 1.5), h.disc(16.75, 8.25, 1.3), h.disc(16.75, 12.25, 1.3)),
        bands(h, feet, 2.75),
      ),
    secondary: (h) => h.rrect(3, 4, 18, 15, 2.5),
  });
}

// ---------- camera ----------
{
  const bodyD = rpolyD([[2.5, 7], [7, 7], [8.75, 4], [15.25, 4], [17, 7], [21.5, 7], [21.5, 19.5], [2.5, 19.5]], 2);
  const lens = P.circle(12, 13, 3.75);
  add({
    name: "camera",
    tags: ["camera", "photo", "capture", "相机", "拍照", "摄像"],
    stroke: [P.d(bodyD), lens],
    fill: (h) => h.sub(h.scaled(h.areaD(bodyD), 1.08, h.pt(12, 12)), h.band(lens, 1.75)),
    secondary: (h) => h.areaD(bodyD),
  });
}

// ---------- vehicle: car, front view ----------
{
  const cabin = P.d("M5 11l1.6-4.6A2 2 0 0 1 8.5 5h7a2 2 0 0 1 1.9 1.4L19 11");
  const lights = [P.dot(7, 14.25, 0.5), P.dot(17, 14.25, 0.5)];
  const wheels = [P.line(6, 17.5, 6, 20), P.line(18, 17.5, 18, 20)];
  add({
    name: "vehicle",
    tags: ["vehicle", "car", "fleet", "车辆", "汽车", "车队"],
    stroke: [cabin, P.rect(3, 11, 18, 6.5, 2), ...lights, ...wheels],
    fill: (h) =>
      h.union(
        h.areaD("M3.9 11.6l2-5.8A2.75 2.75 0 0 1 8.5 4.25h7a2.75 2.75 0 0 1 2.6 1.55l2 5.8Z"),
        h.sub(h.rrect(2.25, 10.25, 19.5, 8, 2.75), h.disc(7, 14.25, 1.4), h.disc(17, 14.25, 1.4)),
        bands(h, wheels, 3),
      ),
    secondary: (h) => h.union(h.areaD("M5 11l1.6-4.6A2 2 0 0 1 8.5 5h7a2 2 0 0 1 1.9 1.4L19 11Z"), h.rrect(3, 11, 18, 6.5, 2)),
  });
}

// ---------- furniture: sofa ----------
{
  const back = "M4.5 9.5V7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v2.5";
  const seat = "M2.5 14.5a2 2 0 0 1 4 0v1h11v-1a2 2 0 0 1 4 0v3.5a1.5 1.5 0 0 1-1.5 1.5H4a1.5 1.5 0 0 1-1.5-1.5Z";
  const legs = [P.line(5, 19.5, 5, 21.5), P.line(19, 19.5, 19, 21.5)];
  add({
    name: "furniture",
    tags: ["furniture", "sofa", "office furniture", "家具", "沙发", "办公家具"],
    stroke: [P.d(back), P.d(seat), ...legs],
    fill: (h) => h.union(h.bandD(back, 2.75), h.scaled(h.areaD(seat), 1.09, h.pt(12, 16.25)), bands(h, legs, 2.75)),
    secondary: (h) => h.union(h.areaD(`${back}Z`), h.areaD(seat)),
  });
}

// ---------- license: certificate card with hanging seal ----------
{
  const seal = P.circle(16, 13.5, 2.75);
  const ribbon = P.poly([[14.5, 16], [14.5, 21], [16, 19.75], [17.5, 21], [17.5, 16]]);
  const lines = [P.line(6, 8, 18, 8), P.line(6, 11.5, 10.5, 11.5)];
  const knock = H.union(H.disc(16, 13.5, 4.5), H.rrect(12.5, 13.5, 7, 9, 0));
  const card = clipPrims([P.rect(2.5, 4, 19, 13, 2)], knock);
  knock.remove();
  add({
    name: "license",
    tags: ["license", "software license", "certificate", "authorization", "许可证", "授权", "执照"],
    stroke: [...card, ...lines, seal, ribbon],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(1.75, 3.25, 20.5, 14.5, 2.75), bands(h, lines, 1.75), h.disc(16, 13.5, 4.75), h.rrect(12.25, 14, 7.5, 9, 0)),
        h.disc(16, 13.5, 3.6),
        h.areaD(rpolyD([[13.75, 15], [13.75, 22.2], [16, 20.6], [18.25, 22.2], [18.25, 15]], 0.5)),
      ),
    secondary: (h) => h.sub(h.rrect(2.5, 4, 19, 13, 2), h.disc(16, 13.5, 4.5)),
  });
}

// ---------- software: disc ----------
{
  const shine = P.d("M12 6.5A5.5 5.5 0 0 0 6.5 12");
  add({
    name: "software",
    tags: ["software", "program", "installer", "disc", "软件", "程序", "安装包"],
    stroke: [P.circle(12, 12, 9.5), P.circle(12, 12, 2.5), shine],
    fill: (h) => h.sub(h.disc(12, 12, 10.25), h.disc(12, 12, 1.75), h.bandD("M12 6.5A5.5 5.5 0 0 0 6.5 12", 1.75)),
    secondary: (h) => h.sub(h.disc(12, 12, 9.5), h.disc(12, 12, 2.5)),
  });
}

// ---------- depreciation: value curve falling on chart axes ----------
{
  const axes = P.poly([[3, 3], [3, 21], [21, 21]]);
  const trend = P.poly([[7, 6.5], [11, 11], [13.5, 9], [20, 16]]);
  const head = P.poly([[20, 11.5], [20, 16], [15.5, 16]]);
  add({
    name: "depreciation",
    tags: ["depreciation", "value decline", "amortization", "折旧", "贬值", "摊销"],
    stroke: [axes, trend, head],
    fill: (h) => bands(h, [axes, trend, head], 3),
    secondary: (h) => h.area(P.poly([[3, 6.5], [7, 6.5], [11, 11], [13.5, 9], [20, 16], [20, 21], [3, 21]])),
  });
}

// ---------- maintenance: wrench ----------
function wrenchShape(h, grow = 0) {
  const head = h.disc(16, 8, 4.75 + grow);
  const handle = h.band(P.line(15, 9, 5.5, 18.5), 4.25 + grow * 2);
  const slot = h.rrect(-1.75 + grow, -8, 3.5 - grow * 2, 8, 0.6);
  slot.rotate(45, h.pt(0, 0));
  slot.translate(h.pt(16 + 0.6, 8 - 0.6));
  return h.sub(h.union(head, handle), slot);
}
const wrenchD = wrenchShape(H).getPathData(null, 2);
const maintenance = add({
  name: "maintenance",
  tags: ["maintenance", "wrench", "service", "维护", "保养", "扳手"],
  stroke: [P.d(wrenchD), P.dot(6.6, 17.4, 0.4)],
  fill: (h) => h.sub(wrenchShape(h, 0.7), h.disc(6.6, 17.4, 1)),
  secondary: (h) => wrenchShape(h),
});

// ---------- repair: wrench crossed with a screwdriver ----------
{
  // Screwdriver from top-left (tip) to bottom-right (handle), drawn above the wrench.
  const shaft = P.line(4, 4, 12.5, 12.5);
  const grip = P.d(rpolyD([[12.25, 15.1], [15.1, 12.25], [21, 18.15], [18.15, 21]], 1.25));
  const gripArea = (h, g = 0) => h.areaD(rpolyD([[12.25 - g * 1.4, 15.1], [15.1, 12.25 - g * 1.4], [21 + g * 1.4, 18.15], [18.15, 21 + g * 1.4]], 1.25));
  const knock = H.union(gripArea(H, 1.4), H.band(shaft, 4.25));
  const wrench = clipPrims([P.d(wrenchShape(H).getPathData(null, 2))], knock);
  knock.remove();
  add({
    name: "repair",
    tags: ["repair", "fix", "tools", "维修", "修理", "工具"],
    stroke: [...wrench, shaft, grip],
    fill: (h) =>
      h.union(h.sub(wrenchShape(h, 0.7), gripArea(h, 1.4), h.band(shaft, 4.75)), h.band(shaft, 2.75), gripArea(h, 0.55)),
    secondary: (h) => h.union(h.sub(wrenchShape(h), gripArea(h, 1.4), h.band(shaft, 4.25)), gripArea(h)),
  });
}

// ---------- warranty: shield with clock ----------
{
  const shieldD = "M11.3 2.75a2 2 0 0 1 1.4 0l5.8 2.1a1.5 1.5 0 0 1 1 1.4v5c0 4.7-3.2 8.2-7.5 9.9-4.3-1.7-7.5-5.2-7.5-9.9v-5a1.5 1.5 0 0 1 1-1.4Z";
  const hands = P.poly([[12, 9.5], [12, 11.75], [13.5, 12.75]]);
  const face = P.circle(12, 11.75, 4);
  add({
    name: "warranty",
    tags: ["warranty", "guarantee", "coverage period", "保修", "质保", "保修期"],
    stroke: [P.d(shieldD), face, hands],
    fill: (h) => h.union(h.sub(h.scaled(h.areaD(shieldD), 1.085, h.pt(12, 12)), h.disc(12, 11.75, 5.25)), h.sub(h.disc(12, 11.75, 3.6), h.band(hands, 1.5))),
    secondary: (h) => h.areaD(shieldD),
  });
}

// ---------- asset-tag: label with string hole and barcode ----------
{
  const tagD = rpolyD([[6.5, 6], [21.5, 6], [21.5, 18], [6.5, 18], [2.5, 12]], 1.5);
  const bars = [P.line(11, 9.5, 11, 14.5), P.line(14, 9.5, 14, 14.5), P.line(17, 9.5, 17, 14.5)];
  add({
    name: "asset-tag",
    tags: ["asset tag", "asset label", "barcode tag", "资产标签", "资产编码", "标签"],
    stroke: [P.d(tagD), P.circle(6.75, 12, 1), ...bars],
    fill: (h) => h.sub(h.scaled(h.areaD(tagD), 1.08, h.pt(12, 12)), h.disc(6.75, 12, 1.4), bands(h, bars, 1.6)),
    secondary: (h) => h.areaD(tagD),
  });
}

module.exports = {
  defs,
  aliases: {
    procurement: ["purchase"],
    print: ["printer"],
    // Same desktop monitor as the existing host icon.
    host: ["computer"],
  },
};
