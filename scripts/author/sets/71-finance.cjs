// Set 71: Finance (财务).
// Money objects (banknote, coin, coins, wallet, bank, card, receipt, piggy bank) plus currency
// glyphs. Flows (pay, receive, income, expense, profit…) are a base object + badge.
const { P, h: H, rpolyD, withBadge, clipPrims } = require("../lib.cjs");
const files = require("./50-files-table.cjs");

const SYS = ["system"];
const fileInvoice = files.defs.find((d) => d.name === "file-invoice");
const glyphDisc = (h) => h.disc(12, 12, 10);
const glyphFill = (prims, w = 3) => (h) => h.union(prims.map((p) => h.band(p, w)));

const defs = [];
const add = (def) => {
  defs.push({ categories: SYS, ...def });
  return defs[defs.length - 1];
};

/** Dollar sign (S + tails) centred on x=12; used inside coins. */
const DOLLAR_S = "M14.75 8.75h-3.5a1.75 1.75 0 0 0 0 3.5h1.5a1.75 1.75 0 0 1 0 3.5H9.25";
const smallDollar = [P.d(DOLLAR_S), P.line(12, 6.5, 12, 8.75), P.line(12, 15.75, 12, 17.5)];

// ---------- money (banknote) ----------
const money = add({
  name: "money",
  tags: ["money", "cash", "banknote", "bill", "钱", "现金", "纸币"],
  stroke: [P.rect(2.5, 6, 19, 12, 2), P.circle(12, 12, 2.75), P.dot(6, 12), P.dot(18, 12)],
  fill: (h) =>
    h.sub(h.rrect(1.75, 5.25, 20.5, 13.5, 2.75), h.band(P.circle(12, 12, 2.75), 1.75), h.disc(6, 12, 1.2), h.disc(18, 12, 1.2)),
  secondary: (h) => h.rrect(2.5, 6, 19, 12, 2),
});

// ---------- coin ----------
const coin = add({
  name: "coin",
  tags: ["coin", "dollar", "money", "price", "硬币", "金币", "金额"],
  stroke: [P.circle(12, 12, 9.25), ...smallDollar],
  fill: (h) => h.sub(h.disc(12, 12, 10), smallDollar.map((p) => h.band(p, 1.75))),
  secondary: (h) => h.disc(12, 12, 9.25),
});

// Coin with the dollar nudged up-left, so a bottom-right badge does not crowd it.
const coinForBadge = (() => {
  const S = "M14 8h-3.5a1.75 1.75 0 0 0 0 3.5H12a1.75 1.75 0 0 1 0 3.5H8.5";
  const glyph = [P.d(S), P.line(11.25, 5.75, 11.25, 8), P.line(11.25, 15, 11.25, 16.75)];
  return {
    ...coin,
    stroke: [P.circle(12, 12, 9.25), ...glyph],
    fill: (h) => h.sub(h.disc(12, 12, 10), glyph.map((p) => h.band(p, 1.75))),
  };
})();

// ---------- coins (two stacked coins) ----------
{
  const front = P.circle(14.5, 14.5, 6.5);
  const backD = (() => {
    // back coin arc, cut where it would touch the front coin
    const knock = H.disc(14.5, 14.5, 9);
    const out = clipPrims([P.circle(9.5, 9.5, 6.5)], knock);
    knock.remove();
    return out;
  })();
  add({
    name: "coins",
    tags: ["coins", "money", "savings", "funds", "硬币", "资金", "零钱"],
    stroke: [front, ...backD],
    fill: (h) => h.union(h.disc(14.5, 14.5, 7.25), h.sub(h.disc(9.5, 9.5, 7.25), h.disc(14.5, 14.5, 8.5))),
    secondary: (h) => h.union(h.disc(14.5, 14.5, 6.5), h.sub(h.disc(9.5, 9.5, 6.5), h.disc(14.5, 14.5, 9))),
  });
}

// ---------- wallet ----------
const wallet = (() => {
  const flap = P.d("M6 6.5l8.6-3.3a1.5 1.5 0 0 1 2 1.4v1.9");
  const pocketD = "M21 9.5h-3.75a2 2 0 0 0 0 4H21";
  return add({
    name: "wallet",
    tags: ["wallet", "balance", "purse", "funds", "钱包", "余额", "资金"],
    stroke: [P.rect(3, 6.5, 18, 14, 2.5), flap, P.d(pocketD)],
    fill: (h) =>
      h.sub(
        h.union(h.rrect(2.25, 5.75, 19.5, 15.5, 3.25), h.band(flap, 2.75)),
        h.rrect(15.75, 9.75, 7, 3.5, 1.75),
      ),
    secondary: (h) => h.rrect(3, 6.5, 18, 14, 2.5),
  });
})();

// ---------- bank (pediment, columns, base) ----------
const bank = (() => {
  const roofD = rpolyD([[12, 3], [20.5, 7.75], [3.5, 7.75]], 1);
  const cols = [6, 10, 14, 18].map((x) => P.line(x, 10.75, x, 17.5));
  const baseLine = P.line(3, 20.5, 21, 20.5);
  return add({
    name: "bank",
    tags: ["bank", "financial institution", "account", "银行", "金融机构", "账户"],
    stroke: [P.d(roofD), ...cols, baseLine],
    fill: (h) => h.union(h.areaD(roofD), h.band(P.d(roofD), 2.75), cols.map((p) => h.band(p, 2.75)), h.band(baseLine, 2.75)),
    secondary: (h) => h.union(h.areaD(roofD), h.rrect(6, 7.75, 12, 12.75, 0)),
  });
})();

// ---------- credit card ----------
const card = (() => {
  const stripe = P.line(2.5, 10, 21.5, 10);
  const num = P.line(6, 15, 9.5, 15);
  return add({
    name: "credit-card",
    tags: ["credit card", "bank card", "debit card", "card payment", "信用卡", "银行卡", "借记卡"],
    stroke: [P.rect(2.5, 5, 19, 14, 2.5), stripe, num],
    fill: (h) => h.sub(h.rrect(1.75, 4.25, 20.5, 15.5, 3.25), h.band(P.line(1, 10, 23, 10), 1.75), h.band(num, 1.75)),
    secondary: (h) => h.rrect(2.5, 5, 19, 14, 2.5),
  });
})();

// ---------- receipt (torn bottom edge) ----------
const RECEIPT =
  "M5 21.5V4.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v17L16.67 20l-2.34 1.5L12 20l-2.33 1.5L7.33 20Z";
const receiptOf = (name, tags, glyph, knock) =>
  add({
    name,
    tags,
    stroke: [P.d(RECEIPT), ...glyph],
    fill: (h) => h.sub(h.scaled(h.areaD(RECEIPT), 1.07), knock ? knock(h) : glyph.map((p) => h.band(p, 1.75))),
    secondary: (h) => h.areaD(RECEIPT),
  });
const receipt = receiptOf("receipt", ["receipt", "bill", "voucher", "proof of payment", "收据", "账单", "小票"], [
  P.line(8.5, 7.5, 15.5, 7.5),
  P.line(8.5, 11.5, 15.5, 11.5),
  P.line(8.5, 15.5, 12.5, 15.5),
]);
{
  const ring1 = P.circle(9.25, 8.25, 1.25);
  const ring2 = P.circle(14.75, 14.25, 1.25);
  const slash = P.line(15.25, 7, 8.75, 15.5);
  receiptOf("tax", ["tax", "vat", "duty", "tax rate", "税", "税费", "税率"], [slash, ring1, ring2], (h) =>
    h.union(h.band(slash, 1.75), h.band(ring1, 1.75), h.band(ring2, 1.75)),
  );
}

// ---------- piggy bank (budget) ----------
{
  const PIG =
    "M4.5 12.5a7 6 0 0 1 7-6h2a7 6 0 0 1 5.2 2.5H20a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1.3a7 6 0 0 1-2.2 2.8v2.7a1 1 0 0 1-1 1H14a1 1 0 0 1-1-1V18h-3v1.5a1 1 0 0 1-1 1H7.5a1 1 0 0 1-1-1v-2.9a6.5 6 0 0 1-2-4.1Z";
  const slot = P.line(9.75, 9.75, 13.25, 9.75);
  const eye = P.dot(15.75, 11.25);
  add({
    name: "budget",
    tags: ["budget", "savings", "piggy bank", "save money", "预算", "储蓄", "存钱罐"],
    stroke: [P.d(PIG), slot, eye],
    fill: (h) => h.sub(h.union(h.areaD(PIG), h.band(P.d(PIG), 2.5)), h.band(slot, 1.75), h.disc(15.75, 11.25, 1.1)),
    secondary: (h) => h.areaD(PIG),
  });
}

// ---------- badge compositions ----------
const badge = (b, kind, name, tags) => add(withBadge(b, kind, { name, tags }));
badge(card, "arrow-right", "payment", ["payment", "pay", "checkout", "make payment", "支付", "付款", "结账"]);
badge(card, "check", "payment-success", ["payment success", "paid", "payment complete", "支付成功", "已支付"]);
badge(card, "x", "payment-failed", ["payment failed", "declined", "payment error", "支付失败", "付款失败"]);
badge(money, "arrow-down", "receive-money", ["receive money", "collect payment", "receivable", "收款", "到账", "应收"]);
badge(money, "arrow-right", "transfer-money", ["transfer money", "remittance", "send money", "转账", "汇款", "打款"]);
badge(money, "check", "settlement", ["settlement", "settled", "clearing", "payout", "结算", "清算", "已结清"]);
badge(receipt, "check", "reconciliation", ["reconciliation", "reconcile", "account check", "audit bill", "对账", "核对", "账目核对"]);
badge(wallet, "arrow-down", "income", ["income", "revenue", "earnings", "money in", "收入", "营收", "进账"]);
badge(wallet, "arrow-up", "expense", ["expense", "cost", "spending", "money out", "支出", "费用", "成本"]);
badge(wallet, "plus", "recharge", ["recharge", "top up", "add funds", "deposit", "充值", "储值", "加款"]);
badge(coinForBadge, "arrow-up", "profit", ["profit", "gain", "earnings up", "利润", "盈利", "收益"]);
badge(coinForBadge, "arrow-down", "loss", ["loss", "deficit", "earnings down", "亏损", "损失", "赤字"]);
badge(fileInvoice, "plus", "invoice-add", ["new invoice", "create invoice", "issue invoice", "新建发票", "开票"]);
badge(fileInvoice, "check", "invoice-check", ["invoice verified", "invoice paid", "approved invoice", "发票已核验", "发票已支付"]);

// ---------- percentage ----------
{
  const prims = [P.line(18.5, 5.5, 5.5, 18.5), P.circle(6.75, 6.75, 2.5), P.circle(17.25, 17.25, 2.5)];
  add({
    name: "percentage",
    tags: ["percent", "percentage", "rate", "discount", "百分比", "比例", "折扣"],
    stroke: prims,
    fill: glyphFill(prims),
    secondary: (h) => h.union(h.disc(6.75, 6.75, 2.5), h.disc(17.25, 17.25, 2.5)),
  });
}

// ---------- exchange-rate: dollar inside two circling arrows ----------
{
  const r = 8.5;
  const at = (deg) => [12 + r * Math.cos((deg * Math.PI) / 180), 12 + r * Math.sin((deg * Math.PI) / 180)];
  const f = (n) => Math.round(n * 100) / 100;
  const [a1, a2, b1, b2] = [at(-30), at(-150), at(150), at(30)];
  const top = `M${f(a1[0])} ${f(a1[1])}A${r} ${r} 0 0 0 ${f(a2[0])} ${f(a2[1])}`;
  const bot = `M${f(b1[0])} ${f(b1[1])}A${r} ${r} 0 0 0 ${f(b2[0])} ${f(b2[1])}`;
  /** Chevron with its tip at `tip`, pointing along unit `dir`. */
  const chevron = (tip, dir, len = 3) => {
    const back = [-dir[0], -dir[1]];
    const rot = (v, d) => {
      const a = (d * Math.PI) / 180;
      return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
    };
    const l = rot(back, 45);
    const rr = rot(back, -45);
    return P.poly([[f(tip[0] + l[0] * len), f(tip[1] + l[1] * len)], tip.map(f), [f(tip[0] + rr[0] * len), f(tip[1] + rr[1] * len)]]);
  };
  const tangent = (deg) => {
    const a = (deg * Math.PI) / 180;
    return [Math.sin(a), -Math.cos(a)]; // direction of travel with decreasing angle
  };
  const heads = [chevron(a2, tangent(-150)), chevron(b2, tangent(30))];
  const prims = [P.d(top), P.d(bot), ...heads];
  add({
    name: "exchange-rate",
    tags: ["exchange rate", "currency exchange", "forex", "conversion", "汇率", "货币兑换", "外汇"],
    stroke: [...prims, ...smallDollar],
    fill: (h) => h.union(prims.map((p) => h.band(p, 3)), smallDollar.map((p) => h.band(p, 2.5))),
    secondary: (h) => h.disc(12, 12, 8.5),
  });
}

// ---------- currency (generic ¤ sign) ----------
{
  const ring = P.circle(12, 12, 5.5);
  const ticks = [
    P.line(4.25, 4.25, 8.1, 8.1),
    P.line(19.75, 4.25, 15.9, 8.1),
    P.line(4.25, 19.75, 8.1, 15.9),
    P.line(19.75, 19.75, 15.9, 15.9),
  ];
  add({
    name: "currency",
    tags: ["currency", "money", "monetary unit", "货币", "币种", "金额"],
    stroke: [ring, ...ticks],
    fill: glyphFill([ring, ...ticks]),
    secondary: (h) => h.disc(12, 12, 5.5),
  });
}

// ---------- currency glyphs ----------
{
  const prims = [P.d("M16.5 6.5h-6a3 3 0 0 0 0 6h3a3 3 0 0 1 0 6h-6"), P.line(12, 3.5, 12, 6.5), P.line(12, 18.5, 12, 20.5)];
  add({ name: "usd", tags: ["usd", "dollar", "us dollar", "$", "美元", "美金"], stroke: prims, fill: glyphFill(prims), secondary: glyphDisc });
}
{
  const prims = [P.d("M18 6.64A7 7 0 1 0 18 17.36"), P.line(4.5, 10, 13, 10), P.line(4.5, 14, 13, 14)];
  add({ name: "eur", tags: ["eur", "euro", "€", "欧元"], stroke: prims, fill: glyphFill(prims), secondary: glyphDisc });
}
{
  const prims = [P.poly([[6.5, 3.5], [12, 11], [17.5, 3.5]]), P.line(12, 11, 12, 20.5), P.line(7.5, 14, 16.5, 14)];
  add({ name: "cny", tags: ["cny", "rmb", "yuan", "renminbi", "¥", "人民币", "元"], stroke: prims, fill: glyphFill(prims), secondary: glyphDisc });
}
{
  const prims = [
    P.poly([[6.5, 3.5], [12, 10.5], [17.5, 3.5]]),
    P.line(12, 10.5, 12, 20.5),
    P.line(7.5, 13, 16.5, 13),
    P.line(7.5, 16.5, 16.5, 16.5),
  ];
  add({ name: "jpy", tags: ["jpy", "yen", "japanese yen", "¥", "日元", "日圆"], stroke: prims, fill: glyphFill(prims), secondary: glyphDisc });
}

module.exports = {
  defs,
  aliases: {
    money: ["cash"],
    "credit-card": ["bank-card", "debit-card"],
    payment: ["pay"],
    swap: ["transaction", "transactions"],
    receipt: ["bill"],
    "file-invoice": ["invoice", "billing"],
    wallet: ["balance"],
    bank: ["account-balance"],
    income: ["revenue"],
    expense: ["cost"],
  },
};
