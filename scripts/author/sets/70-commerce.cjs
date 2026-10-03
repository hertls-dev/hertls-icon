// Set 70: Commerce (doc §21 电商).
// product* reuse the existing `cube` silhouette (product / products / spu are aliases of it);
// order* are badge variants of a receipt; stock-* are variants of the warehouse door.
const { P, h: H, rpolyD, clipPrims, withBadge } = require("../lib.cjs");
const data = require("./62-editor-search-data.cjs");

const SYS = ["system"];
const cube = data.defs.find((d) => d.name === "cube");

const defs = [];
const add = (def) => {
  const full = { categories: SYS, ...def };
  defs.push(full);
  return full;
};
const bands = (h, prims, w) => h.union(prims.map((p) => h.band(p, w)));
const head = (h, pts, r = 1) => h.areaD(rpolyD(pts, r));

/** Like withBadge, but with a custom glyph drawn in the badge zone around (18, 18). */
function withGlyph(base, glyph, overrides) {
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(base.stroke, knock), ...glyph];
  knock.remove();
  return {
    ...base,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(base.fill(h), h.disc(18, 18, 6)), bands(h, glyph, 2.5)),
    secondary: (h) => h.sub(base.secondary(h), h.disc(18, 18, 5.5)),
  };
}
/** U-turn arrow pointing back (left): return / refund. */
const RETURN = [P.d("M21 21v-1.25A2.75 2.75 0 0 0 18.25 17H15.5"), P.poly([[17.5, 15], [15.5, 17], [17.5, 19]])];

// ======================================================================
// Product (cube base)
// ======================================================================
add(withBadge(cube, "plus", { name: "product-add", tags: ["add product", "new product", "添加商品", "新增商品", "上架"] }));
add(withBadge(cube, "edit", { name: "product-edit", tags: ["edit product", "update product", "编辑商品", "修改商品"] }));
add(withBadge(cube, "minus", { name: "product-remove", tags: ["remove product", "delete product", "删除商品", "下架", "移除商品"] }));

// brand: gem
{
  const gem = rpolyD([[7, 4], [17, 4], [21, 9.25], [12, 20.5], [3, 9.25]], 1.25);
  const facets = [P.line(3.5, 9.25, 20.5, 9.25), P.poly([[10, 4.25], [8.5, 9.25], [12, 19.75]]), P.poly([[14, 4.25], [15.5, 9.25], [12, 19.75]])];
  add({
    name: "brand",
    tags: ["brand", "premium", "gem", "品牌", "商标", "精品"],
    stroke: [P.d(gem), ...facets],
    fill: (h) =>
      h.sub(
        h.scaled(h.areaD(gem), 1.08, h.pt(12, 11)),
        h.band(P.line(2, 9.25, 22, 9.25), 1.5),
        h.band(P.poly([[10, 3], [8.5, 9.25], [11.6, 18.5]]), 1.5),
        h.band(P.poly([[14, 3], [15.5, 9.25], [12.4, 18.5]]), 1.5),
      ),
    secondary: (h) => h.areaD(gem),
  });
}

// ======================================================================
// Cart / basket / bag
// ======================================================================
{
  const basket = rpolyD([[5.25, 6.5], [21, 6.5], [19.25, 15.5], [7.25, 15.5]], 1.25);
  const handle = P.poly([[2.5, 3.5], [4.6, 3.5], [5.6, 8]]);
  const wheels = [P.circle(9, 19.75, 1.25), P.circle(17.5, 19.75, 1.25)];
  const shell = (h) =>
    h.union(h.scaled(h.areaD(basket), 1.1, h.pt(13.1, 11)), h.band(handle, 2.75), h.disc(9, 19.75, 2), h.disc(17.5, 19.75, 2));
  add({
    name: "cart",
    tags: ["shopping cart", "cart", "checkout", "购物车", "结算"],
    stroke: [handle, P.d(basket), ...wheels],
    fill: shell,
    secondary: (h) => h.areaD(basket),
  });
  const plus = [P.line(13.25, 9.25, 13.25, 12.75), P.line(11.5, 11, 15, 11)];
  add({
    name: "cart-add",
    tags: ["add to cart", "加入购物车", "加购"],
    stroke: [handle, P.d(basket), ...wheels, ...plus],
    fill: (h) => h.sub(shell(h), bands(h, plus, 1.75)),
    secondary: (h) => h.areaD(basket),
  });
  const minus = [P.line(11.25, 11, 15.25, 11)];
  add({
    name: "cart-remove",
    tags: ["remove from cart", "移出购物车", "删除商品"],
    stroke: [handle, P.d(basket), ...wheels, ...minus],
    fill: (h) => h.sub(shell(h), bands(h, minus, 1.75)),
    secondary: (h) => h.areaD(basket),
  });
}
{
  const body = rpolyD([[2.5, 10], [21.5, 10], [19.25, 20.5], [4.75, 20.5]], 1.5);
  const handles = [P.line(6, 10, 9.5, 3.75), P.line(18, 10, 14.5, 3.75)];
  const slats = [P.line(9, 13.5, 9.25, 17.25), P.line(12, 13.5, 12, 17.25), P.line(15, 13.5, 14.75, 17.25)];
  add({
    name: "basket",
    tags: ["shopping basket", "basket", "购物篮", "篮子"],
    stroke: [P.d(body), ...handles, ...slats],
    fill: (h) => h.union(h.sub(h.scaled(h.areaD(body), 1.07, h.pt(12, 15.25)), bands(h, slats, 1.75)), bands(h, handles, 2.75)),
    secondary: (h) => h.areaD(body),
  });
}
{
  const handle = P.d("M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10");
  add({
    name: "shopping-bag",
    tags: ["shopping bag", "shopping", "bag", "购物袋", "购物", "商城"],
    stroke: [P.rect(4, 7, 16, 14.5, 2.5), handle],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(3.25, 6.25, 17.5, 16, 3.25), h.disc(8.5, 10.25, 1.1), h.disc(15.5, 10.25, 1.1)),
        h.bandD("M8.5 7.5V6.5a3.5 3.5 0 0 1 7 0V7.5", 2.75),
      ),
    secondary: (h) => h.rrect(4, 7, 16, 14.5, 2.5),
  });
}

// ======================================================================
// Order (receipt) family
// ======================================================================
const receipt = "M5 20.5V5a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 19 5v15.5l-2.33-1.5-2.33 1.5-2.34-1.5-2.33 1.5-2.33-1.5Z";
const order = (() => {
  const lines = [P.line(8.5, 8, 15.5, 8), P.line(8.5, 11.5, 15.5, 11.5), P.line(8.5, 15, 12.5, 15)];
  return add({
    name: "order",
    tags: ["order", "receipt", "purchase", "订单", "小票", "收据"],
    stroke: [P.d(receipt), ...lines],
    fill: (h) => h.sub(h.scaled(h.areaD(receipt), 1.09, h.pt(12, 12)), bands(h, lines, 1.75)),
    secondary: (h) => h.areaD(receipt),
  });
})();
add(withBadge(order, "plus", { name: "order-add", tags: ["new order", "create order", "新建订单", "下单"] }));
add(withBadge(order, "x", { name: "order-cancel", tags: ["cancel order", "void order", "取消订单", "作废订单"] }));
add(withBadge(order, "check", { name: "order-check", tags: ["order confirmed", "order complete", "确认订单", "订单完成"] }));
add(withBadge(order, "clock", { name: "preorder", tags: ["pre-order", "presale", "reserve", "预售", "预订", "预购"] }));
add(withGlyph(order, RETURN, { name: "refund", tags: ["refund", "money back", "chargeback", "退款", "退单"] }));

// ======================================================================
// Package / shipping
// ======================================================================
const hex = rpolyD([[12, 2.5], [20.5, 7], [20.5, 17], [12, 21.5], [3.5, 17], [3.5, 7]], 1.5);
const pkg = (() => {
  const inner = [P.poly([[3.75, 7.25], [12, 11.75], [20.25, 7.25]]), P.line(12, 11.75, 12, 21.25)];
  const strap = P.line(7.75, 4.75, 16.25, 9.45);
  return add({
    name: "package",
    tags: ["package", "parcel", "box", "shipment", "包裹", "快递", "箱子"],
    stroke: [P.d(hex), ...inner, strap],
    fill: (h) =>
      h.sub(
        h.scaled(h.areaD(hex), 1.08),
        bands(h, [P.poly([[2.5, 6.75], [12, 11.75], [21.5, 6.75]]), P.line(12, 11.75, 12, 23), P.line(7.75, 4.75, 16.25, 9.45)], 1.5),
      ),
    secondary: (h) => h.areaD(hex),
  });
})();
{
  const body = rpolyD([[3.5, 10.5], [12, 15], [20.5, 10.5], [20.5, 17], [12, 21.5], [3.5, 17]], 1.25);
  const front = P.line(12, 15, 12, 21.25);
  const rim = P.poly([[3.5, 10.5], [12, 6], [20.5, 10.5]]);
  const flaps = [P.poly([[3.5, 10.5], [6.5, 4.75], [12, 6]]), P.poly([[20.5, 10.5], [17.5, 4.75], [12, 6]])];
  add({
    name: "package-open",
    tags: ["open package", "unbox", "unpack", "拆包", "开箱", "打开包裹"],
    stroke: [P.d(body), front, rim, ...flaps],
    fill: (h) =>
      h.union(
        h.sub(h.scaled(h.areaD(body), 1.08, h.pt(12, 15.5)), h.band(P.line(12, 15, 12, 23), 1.5)),
        h.sub(h.areaD(rpolyD([[3.5, 10.5], [6.5, 4.75], [12, 6], [17.5, 4.75], [20.5, 10.5], [12, 15]], 1)), h.areaD(rpolyD([[5.5, 10.5], [12, 7.75], [18.5, 10.5], [12, 13.25]], 0.75))),
        bands(h, [rim, ...flaps], 2.5),
      ),
    secondary: (h) => h.areaD(rpolyD([[3.5, 10.5], [12, 6], [20.5, 10.5], [12, 15]], 1)),
  });
}
add(withGlyph(pkg, RETURN, { name: "return", tags: ["return goods", "send back", "退货", "退回"] }));
add(withBadge(pkg, "shield", { name: "after-sales", tags: ["after-sales", "warranty", "guarantee", "售后", "保修", "售后服务"] }));

// truck
{
  const cargo = P.d("M5 17.5H3.5a1 1 0 0 1-1-1v-10A1.5 1.5 0 0 1 4 5h8.5A1.5 1.5 0 0 1 14 6.5v11");
  const between = P.line(9, 17.5, 15, 17.5);
  const cab = P.d("M14 9h3.4a1 1 0 0 1 .8.4l2.6 3.4a1 1 0 0 1 .2.6v3.1a1 1 0 0 1-1 1H19");
  const wheels = [P.circle(7, 17.5, 2), P.circle(17, 17.5, 2)];
  add({
    name: "truck",
    tags: ["truck", "delivery", "shipping", "logistics", "物流", "配送", "发货"],
    stroke: [cargo, between, cab, ...wheels],
    fill: (h) =>
      h.union(
        h.sub(
          h.union(h.rrect(1.75, 4.25, 13, 14, 2), h.areaD("M13.5 8.25h4.15a1.75 1.75 0 0 1 1.4.7l2.6 3.4a1.75 1.75 0 0 1 .35 1.05v3.35a1.75 1.75 0 0 1-1.75 1.75H13.5Z")),
          h.disc(7, 17.5, 3.25),
          h.disc(17, 17.5, 3.25),
        ),
        h.disc(7, 17.5, 2.5),
        h.disc(17, 17.5, 2.5),
      ),
    secondary: (h) => h.rrect(2.5, 5, 11.5, 12.5, 1.5),
  });
}

// ======================================================================
// Warehouse / inventory / stock
// ======================================================================
const shed = P.d("M6.5 20.5H4.5A1.5 1.5 0 0 1 3 19V9.5L12 4l9 5.5V19a1.5 1.5 0 0 1-1.5 1.5h-2");
const door = P.d("M6.5 20.5v-9a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v9");
const shedArea = (h) => h.scaled(h.areaD(rpolyD([[3, 9.5], [12, 4], [21, 9.5], [21, 20.5], [3, 20.5]], 1.5)), 1.08, h.pt(12, 13));
const doorHole = (h) => h.rrect(7.25, 11.25, 9.5, 12, 0.5);
const shedSecondary = (h) => h.areaD(rpolyD([[3, 9.5], [12, 4], [21, 9.5], [21, 20.5], [3, 20.5]], 1.5));
const shedDef = (name, tags, inner, innerFill) =>
  add({
    name,
    tags,
    stroke: [shed, door, ...inner],
    fill: (h) => h.union(h.sub(shedArea(h), doorHole(h)), innerFill(h)),
    secondary: shedSecondary,
  });
{
  const slats = [P.line(6.5, 13.75, 17.5, 13.75), P.line(6.5, 17, 17.5, 17)];
  shedDef("warehouse", ["warehouse", "depot", "storage", "仓库", "仓储", "库房"], slats, (h) => bands(h, [P.line(6.5, 14, 17.5, 14), P.line(6.5, 17.25, 17.5, 17.25)], 1.75));
  const down = [P.line(12, 12.75, 12, 19), P.poly([[9.5, 16.5], [12, 19], [14.5, 16.5]])];
  shedDef("stock-in", ["stock in", "inbound", "receive goods", "入库", "收货"], down, (h) =>
    h.union(h.band(P.line(12, 12.75, 12, 17.5), 2.5), head(h, [[9, 15.75], [12, 19.5], [15, 15.75]], 0.6)),
  );
  const up = [P.line(12, 19, 12, 12.75), P.poly([[9.5, 15.25], [12, 12.75], [14.5, 15.25]])];
  shedDef("stock-out", ["stock out", "outbound", "dispatch", "出库", "发货"], up, (h) =>
    h.union(h.band(P.line(12, 19, 12, 14), 2.5), head(h, [[9, 16], [12, 12.25], [15, 16]], 0.6)),
  );
  const warn = [P.line(12, 13.25, 12, 15.75), P.dot(12, 18.5)];
  shedDef("stock-warning", ["low stock", "stock alert", "out of stock", "库存预警", "缺货", "库存不足"], warn, (h) =>
    h.union(h.band(P.line(12, 13.25, 12, 15.75), 2.5), h.disc(12, 18.5, 1.4)),
  );
}
{
  const boxes = [P.rect(2.5, 13, 8, 8, 1.5), P.rect(13.5, 13, 8, 8, 1.5), P.rect(8, 2.5, 8, 7.5, 1.5)];
  const tapes = [P.line(6.5, 13, 6.5, 15), P.line(17.5, 13, 17.5, 15), P.line(12, 2.5, 12, 4.5)];
  add({
    name: "inventory",
    tags: ["inventory", "stock", "goods", "库存", "存货", "货物"],
    stroke: [...boxes, ...tapes],
    fill: (h) =>
      h.sub(
        h.union(h.rrect(1.75, 12.25, 9.5, 9.5, 2), h.rrect(12.75, 12.25, 9.5, 9.5, 2), h.rrect(7.25, 1.75, 9.5, 9, 2)),
        bands(h, [P.line(6.5, 11, 6.5, 15.25), P.line(17.5, 11, 17.5, 15.25), P.line(12, 0.5, 12, 4.75)], 1.5),
      ),
    secondary: (h) => h.union(h.rrect(2.5, 13, 8, 8, 1.5), h.rrect(13.5, 13, 8, 8, 1.5), h.rrect(8, 2.5, 8, 7.5, 1.5)),
  });
}

// ======================================================================
// Codes
// ======================================================================
{
  const xs = [4, 7.5, 12, 15.5, 20];
  const bars = xs.map((x) => P.line(x, 5, x, 19));
  add({
    name: "barcode",
    tags: ["barcode", "sku", "ean", "条形码", "条码", "商品编码"],
    stroke: bars,
    fill: (h) => h.union(xs.map((x, i) => h.band(P.line(x, 5, x, 19), i % 2 === 0 ? 2.75 : 2.25))),
    secondary: (h) => h.rrect(4, 5, 16, 14, 1),
  });
}
{
  const finders = [P.rect(3, 3, 7, 7, 1.5), P.rect(14, 3, 7, 7, 1.5), P.rect(3, 14, 7, 7, 1.5)];
  const centers = [P.dot(6.5, 6.5, 0.5), P.dot(17.5, 6.5, 0.5), P.dot(6.5, 17.5, 0.5)];
  const bits = [P.dot(14.5, 14.5), P.dot(20.25, 14.5), P.dot(17.4, 17.4), P.dot(14.5, 20.25), P.dot(20.25, 20.25)];
  const finderFill = (h, x, y) => h.union(h.sub(h.rrect(x - 0.75, y - 0.75, 8.5, 8.5, 2), h.rrect(x + 1, y + 1, 5, 5, 0.75)), h.rrect(x + 2.25, y + 2.25, 2.5, 2.5, 0.5));
  add({
    name: "qr-code",
    tags: ["qr code", "qr", "scan code", "二维码", "扫码"],
    stroke: [...finders, ...centers, ...bits],
    fill: (h) =>
      h.union(
        finderFill(h, 3, 3),
        finderFill(h, 14, 3),
        finderFill(h, 3, 14),
        [[14.5, 14.5], [20.25, 14.5], [17.4, 17.4], [14.5, 20.25], [20.25, 20.25]].map(([x, y]) => h.disc(x, y, 1.4)),
      ),
    secondary: (h) => h.union(h.rrect(3, 3, 7, 7, 1.5), h.rrect(14, 3, 7, 7, 1.5), h.rrect(3, 14, 7, 7, 1.5)),
  });
}

// ======================================================================
// Store / POS
// ======================================================================
{
  const awning = "M3 8.5 4.4 4.3a1.2 1.2 0 0 1 1.1-.8h13a1.2 1.2 0 0 1 1.1.8L21 8.5a3 3 0 0 1-6 0a3 3 0 0 1-6 0a3 3 0 0 1-6 0Z";
  const walls = P.d("M4.5 11.25V19a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-7.75");
  const doorP = P.d("M9.75 20.5v-4a1 1 0 0 1 1-1h2.5a1 1 0 0 1 1 1v4");
  add({
    name: "store",
    tags: ["store", "shop", "storefront", "merchant", "店铺", "商店", "门店", "商家"],
    stroke: [P.d(awning), P.line(3, 8.5, 21, 8.5), walls, doorP],
    fill: (h) =>
      h.union(
        h.sub(
          h.rrect(3.75, 9, 16.5, 12.25, 2.25),
          h.bandD("M2 8.5a4 4 0 0 0 7 1.5a3 3 0 0 0 6 0a4 4 0 0 0 7-1.5", 5),
          h.rrect(10.5, 16.25, 3, 7, 0.5),
        ),
        h.scaled(h.areaD(awning), 1.07, h.pt(12, 7.5)),
      ),
    secondary: (h) => h.areaD(awning),
  });
}
{
  const keys = [8.5, 12, 15.5].flatMap((x) => [P.dot(x, 14.25), P.dot(x, 17.5)]);
  add({
    name: "pos",
    tags: ["pos", "card terminal", "checkout", "cashier", "收银", "收银机", "刷卡机"],
    stroke: [P.rect(5, 2.5, 14, 19, 2.5), P.rect(8, 5.5, 8, 4.5, 1), ...keys],
    fill: (h) =>
      h.sub(
        h.rrect(4.25, 1.75, 15.5, 20.5, 3.25),
        h.sub(h.rrect(7.25, 4.75, 9.5, 6, 1.5), h.rrect(8.75, 6.25, 6.5, 3, 0.5)),
        [8.5, 12, 15.5].flatMap((x) => [h.disc(x, 14.25, 1.15), h.disc(x, 17.5, 1.15)]),
      ),
    secondary: (h) => h.rrect(5, 2.5, 14, 19, 2.5),
  });
}

// ======================================================================
// Promotion
// ======================================================================
{
  const ticket = "M5 5h14a2 2 0 0 1 2 2v2.5a2.5 2.5 0 0 0 0 5V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.5a2.5 2.5 0 0 0 0-5V7a2 2 0 0 1 2-2Z";
  const dashes = [P.dot(15, 8), P.dot(15, 12), P.dot(15, 16)];
  add({
    name: "coupon",
    tags: ["coupon", "voucher", "ticket", "优惠券", "代金券", "券"],
    stroke: [P.d(ticket), ...dashes],
    fill: (h) => h.sub(h.scaled(h.areaD(ticket), 1.08), [8, 12, 16].map((y) => h.disc(15, y, 1.15))),
    secondary: (h) => h.areaD(ticket),
  });
}
{
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? 9.75 : 7.9;
    const a = ((-90 + 11.25 + i * 22.5) * Math.PI) / 180;
    pts.push([12 + r * Math.cos(a), 12 + r * Math.sin(a)]);
  }
  const seal = rpolyD(pts, 1.1);
  const pct = [P.line(9, 15, 15, 9), P.dot(9.25, 9.25), P.dot(14.75, 14.75)];
  add({
    name: "discount",
    tags: ["discount", "sale", "percent off", "promotion", "折扣", "打折", "促销"],
    stroke: [P.d(seal), ...pct],
    fill: (h) => h.sub(h.scaled(h.areaD(seal), 1.08), h.band(pct[0], 1.75), h.disc(9.25, 9.25, 1.4), h.disc(14.75, 14.75, 1.4)),
    secondary: (h) => h.areaD(seal),
  });
}
{
  const lid = P.rect(3, 7.5, 18, 4, 1.25);
  const body = P.d("M4.75 11.5v7.75a1.75 1.75 0 0 0 1.75 1.75h11a1.75 1.75 0 0 0 1.75-1.75V11.5");
  const ribbon = P.line(12, 7.5, 12, 21);
  const bowL = P.d("M12 7.5H8.75a2.25 2.25 0 1 1 0-4.5C11 3 12 7.5 12 7.5");
  const bowR = P.d("M12 7.5h3.25a2.25 2.25 0 1 0 0-4.5C13 3 12 7.5 12 7.5");
  add({
    name: "gift",
    tags: ["gift", "present", "reward", "礼物", "礼品", "赠品"],
    stroke: [lid, body, ribbon, bowL, bowR],
    fill: (h) =>
      h.union(
        h.sub(h.union(h.rrect(2.25, 6.75, 19.5, 5.5, 1.75), h.rrect(4, 11, 16, 10.75, 2.25)), h.band(P.line(2, 11.75, 22, 11.75), 1.5), h.band(P.line(12, 6, 12, 23), 1.5)),
        h.bandD("M11 7.5H8.75a2.25 2.25 0 1 1 0-4.5C10.75 3 11.5 6 11.5 6", 2.5),
        h.bandD("M13 7.5h2.25a2.25 2.25 0 1 0 0-4.5C13.25 3 12.5 6 12.5 6", 2.5),
      ),
    secondary: (h) => h.rrect(4.75, 11.5, 14.5, 9.5, 1.75),
  });
}

module.exports = {
  defs,
  aliases: {
    cube: ["product", "products", "spu"],
    barcode: ["sku"],
    order: ["orders"],
    package: ["box", "parcel"],
    truck: ["delivery", "shipping", "logistics"],
    inventory: ["stock"],
    store: ["storefront", "shop"],
    "shopping-bag": ["shopping"],
    coupon: ["voucher"],
    discount: ["promotion"],
    swap: ["exchange"],
  },
};
