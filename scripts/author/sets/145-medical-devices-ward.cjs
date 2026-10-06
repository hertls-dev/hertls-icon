// Medical & Healthcare — sections 21, 22, 23, 26: medical devices, inpatient & ward, outpatient & appointment, geriatric care.
const kit = require("../home-kit.cjs")({ category: "medical", lookBelow: 143 });
const { P, mk, alias, badge, look, ell, tfAll, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const n2 = (n) => +n.toFixed(2);
const cross = (cx, cy, r = 1.75) => [P.line(cx - r, cy, cx + r, cy), P.line(cx, cy - r, cx, cy + r)];
const check = (x, y, s = 1) => P.poly([[x - 2 * s, y], [x - 0.5 * s, y + 1.5 * s], [x + 2.5 * s, y - 2 * s]]);
/** Small heart centred on (cx, cy); s = 1 is ~8 wide, ~7 tall. */
const heart = (cx, cy, s = 1) => {
  const v = (n) => n2(n * s);
  return P.d(
    `M${cx} ${n2(cy + 3.5 * s)}s${v(-4)} ${v(-2.25)} ${v(-4)} ${v(-5)}a${v(2.2)} ${v(2.2)} 0 0 1 ${v(4)} ${v(-1.25)} ${v(2.2)} ${v(2.2)} 0 0 1 ${v(4)} ${v(1.25)}c0 ${v(2.75)} ${v(-4)} ${v(5)} ${v(-4)} ${v(5)}Z`,
  );
};
/** Mint a def that only serves as the base of badge variants (not exported). */
const draft = (...args) => {
  const d = mk(...args);
  defs.pop();
  return d;
};
// Badge-zone glyphs drawn around (18, 18).
const bellGlyph = [
  P.d("M15 19.75h6l-.9-1.25v-2a2.1 2.1 0 0 0-4.2 0v2Z"),
  P.line(17.25, 21.75, 18.75, 21.75),
];
const renewGlyph = [P.d("M21 18a3 3 0 1 1-1-2.25"), P.poly([[17.5, 15.9], [20, 15.75], [19.9, 13.3]])];

// Same 16px concept as an existing drawing: the manifest term becomes an alias.
alias("thermometer", "medical-thermometer");
alias("blood-pressure", "sphygmomanometer");
alias("blood-oxygen", "pulse-oximeter");
alias("glucose-meter", "glucometer");
alias("ecg", "ecg-monitor");
alias("ultrasound", "ultrasound-machine");
alias("mri", "mri-machine");
alias("ct-scan", "ct-scanner");
alias("medical-bed", "hospital-bed");
alias("senior", "senior-person");
alias("elder-care", "geriatric-care");
alias("cane", "walking-cane");

// =====================================================================
// 21. Medical Devices
// =====================================================================
{
  const screen = P.rect(2.5, 3, 19, 13.5, 2);
  const wave = P.d("M5 8.5h1.75l1.25-2.5 1.5 5 1.25-2.5H13");
  const resp = P.d("M5 13c1-1.25 2-1.25 3 0s2 1.25 3 0");
  const nums = [P.line(16, 7, 19, 7), P.line(16, 10, 18, 10), P.line(16, 13, 19, 13)];
  const stand = [P.line(12, 16.5, 12, 20.5), P.line(8, 20.5, 16, 20.5)];
  mk("patient-monitor", tags("patient-monitor", "患者监护仪", "vital signs monitor", "bedside monitor"), [screen, wave, resp, ...nums, ...stand], {
    solid: [screen],
    knock: [wave, resp, ...nums],
    sec: (h) => h.area(screen),
  });
}

{
  const body = P.rect(2.5, 3, 11, 14.5, 2);
  const screen = P.rect(5, 5.5, 6, 4.5, 1);
  const dial = P.circle(8, 13.5, 1.5);
  const wheels = [P.circle(5, 20.5, 1), P.circle(11, 20.5, 1)];
  const hose = P.d("M13.5 7h2.5a2.5 2.5 0 0 1 2.5 2.5V14");
  const mask = kit.rp([[15, 14], [22, 14], [20.5, 19], [16.5, 19]], 1);
  mk("medical-ventilator", tags("medical-ventilator", "呼吸机", "ventilator", "mechanical ventilation"), [body, screen, dial, ...wheels, hose, mask], {
    solid: [body, mask, ...wheels],
    knock: [screen, dial],
    sec: (h) => h.union(h.area(body), h.area(mask)),
  });
}

{
  const bag = P.d("M9 2.5h6v4.5a3 3 0 0 1-6 0Z");
  const level = P.line(9, 5.5, 15, 5.5);
  const line = P.line(12, 10, 12, 12.5);
  const box = P.rect(3, 12.5, 18, 8.5, 2);
  const screen = P.rect(5.5, 15, 7, 3.5, 1);
  const buttons = [P.circle(15.75, 16.75, 0.75), P.circle(18.25, 16.75, 0.75)];
  mk("infusion-pump", tags("infusion-pump", "输液泵", "iv pump", "infusion device"), [bag, level, line, box, screen, ...buttons], {
    solid: [bag, box],
    knock: [level, screen, ...buttons],
    sec: (h) => h.union(h.area(bag), h.area(box)),
  });
}

{
  const box = P.rect(2.5, 11.5, 19, 9.5, 2);
  const screen = P.rect(5, 14, 7, 4, 1);
  const buttons = [P.circle(15.5, 16, 0.75), P.circle(18.25, 16, 0.75)];
  const barrel = P.rect(5.5, 4, 10, 5, 1.25);
  const marks = [];
  const plunger = [P.line(15.5, 6.5, 19.5, 6.5), P.line(19.5, 4, 19.5, 9)];
  const tip = P.line(3, 6.5, 5.5, 6.5);
  const cradle = [P.line(7.5, 9, 7.5, 11.5), P.line(13.5, 9, 13.5, 11.5)];
  mk("syringe-pump", tags("syringe-pump", "注射泵", "syringe driver", "infusion syringe pump"), [box, screen, ...buttons, barrel, ...marks, ...plunger, tip, ...cradle], {
    solid: [box, barrel],
    knock: [screen, ...buttons, ...marks],
    sec: (h) => h.union(h.area(box), h.area(barrel)),
  });
}

{
  const cab = P.rect(3, 2.5, 11.5, 18.5, 2);
  const screen = P.rect(5.5, 5, 6.5, 4.5, 1);
  const rotor = P.circle(8.75, 15, 2.25);
  const hub = P.dot(8.75, 15, 0.3);
  const dialyzer = P.rect(17.5, 8, 4, 8.5, 2);
  const tubes = [P.d("M19.5 8V6a1.5 1.5 0 0 0-1.5-1.5h-3.5"), P.d("M19.5 16.5v1.5a1.5 1.5 0 0 1-1.5 1.5h-3.5")];
  mk("dialysis-machine", tags("dialysis-machine", "透析机", "hemodialysis machine", "kidney dialysis"), [cab, screen, rotor, hub, dialyzer, ...tubes], {
    solid: [cab, dialyzer],
    knock: [screen, rotor, hub],
    sec: (h) => h.union(h.area(cab), h.area(dialyzer)),
  });
}

{
  const column = P.line(21, 2.5, 21, 21);
  const arm = P.line(16.5, 4.5, 21, 4.5);
  const head = P.rect(6, 2.5, 10.5, 4.5, 1.75);
  const collimator = P.d("M8.75 7h5l-1 2.25h-3Z");
  const rays = [P.line(9.25, 11.5, 7.5, 14.25), P.line(11.25, 11.5, 11.25, 14.5), P.line(13.25, 11.5, 15, 14.25)];
  const table = P.line(2.5, 17.75, 18, 17.75);
  const legs = [P.line(5.5, 17.75, 5.5, 21), P.line(15, 17.75, 15, 21)];
  mk("x-ray-machine", tags("x-ray-machine", "X 光机", "radiography machine", "x-ray unit"), [column, arm, head, collimator, ...rays, table, ...legs], {
    solid: [head, collimator],
    sec: (h) => h.union(h.area(head), h.area(collimator)),
  });
}

{
  const comp = P.rect(2.5, 13.5, 11, 7.5, 2);
  const dial = P.circle(6, 17.25, 1.25);
  const sw = P.line(9, 17.25, 10.75, 17.25);
  const tube = P.d("M13.5 17.25h2a2 2 0 0 0 2-2V13");
  const cup = P.d("M15 8.5h5l-.75 4.5h-3.5Z");
  const mist = [P.d("M16 6c0-1 1-1.25 1-2.25"), P.d("M19 6c0-1 1-1.25 1-2.25")];
  mk("nebulizer", tags("nebulizer", "雾化器", "inhalation therapy", "aerosol machine"), [comp, dial, sw, tube, cup, ...mist], {
    solid: [comp, cup],
    knock: [dial, sw],
    sec: (h) => h.union(h.area(comp), h.area(cup)),
  });
}

{
  const jar = P.d("M4.5 8h8v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2Z");
  const lid = P.line(3.5, 8, 13.5, 8);
  const cap = P.rect(6.5, 4.5, 4, 3.5, 0.75);
  const level = P.line(4.5, 15, 12.5, 15);
  const gauge = P.circle(18, 8, 3.5);
  const needle = P.line(18, 8, 19.5, 6.5);
  const link = P.line(13.5, 8, 14.5, 8);
  const hose = P.d("M18 11.5v5a3 3 0 0 0 3 3");
  mk("medical-suction", tags("medical-suction", "医用吸引器", "suction unit", "aspirator"), [jar, lid, cap, level, gauge, needle, link, hose], {
    solid: [jar, cap, gauge],
    knock: [level, needle],
    sec: (h) => h.union(h.area(jar), h.area(gauge)),
  });
}

// =====================================================================
// 22. Inpatient & Ward
// =====================================================================
{
  const mon = P.rect(13, 2.5, 8.5, 6.5, 1.5);
  const wave = P.d("M14.75 5.75h1.25l.75-1.25 1 2.5.75-1.25h1.5");
  const pole = P.line(17.25, 9, 17.25, 12);
  const headboard = P.line(3, 6.5, 3, 20.5);
  const mattress = P.d("M3 12h17a1.5 1.5 0 0 1 1.5 1.5v2H3");
  const leg = P.line(20, 15.5, 20, 20.5);
  const pillow = P.circle(6.5, 9.5, 1.5);
  mk("icu-bed", tags("icu-bed", "重症监护床", "intensive care bed", "critical care bed"), [mon, wave, pole, headboard, mattress, leg, pillow], {
    solid: [mon, pillow, mattress],
    knock: [wave],
    sec: (h) => h.union(h.area(mon), h.area(mattress)),
  });
}

{
  const top = P.line(3.5, 5.5, 20.5, 5.5);
  const cab = P.rect(5, 5.5, 14, 13, 1.5);
  const drawer = P.line(5, 10.5, 19, 10.5);
  const handle = P.line(10.5, 8, 13.5, 8);
  const medical = cross(12, 14.5, 1.75);
  const casters = [P.circle(7.5, 20.75, 1), P.circle(16.5, 20.75, 1)];
  mk("medical-bedside-table", tags("medical-bedside-table", "医疗床头柜", "hospital bedside cabinet", "ward locker"), [top, cab, drawer, handle, ...medical, ...casters], {
    solid: [cab, ...casters],
    knock: [drawer, handle, ...medical],
    sec: (h) => h.area(cab),
  });
}

{
  const pendant = P.rect(4.5, 8.5, 9, 13, 4.5);
  const button = cross(9, 13.5, 2);
  const speaker = P.line(7.5, 18, 10.5, 18);
  const cord = P.d("M9 8.5V5a2 2 0 0 0-2-2H4.5");
  const waves = [P.d("M16.25 7.1A4.5 4.5 0 0 1 18.5 11"), P.d("M17.75 4.5A7.5 7.5 0 0 1 21.5 11")];
  mk("nurse-call", tags("nurse-call", "护士呼叫", "call button", "patient call"), [pendant, ...button, speaker, cord, ...waves], {
    solid: [pendant],
    knock: [...button, speaker],
    sec: (h) => h.area(pendant),
  });
}

{
  const headboard = P.line(3, 5, 3, 21);
  const mattress = P.d("M3 14h16.5a1.5 1.5 0 0 1 1.5 1.5v2H3");
  const leg = P.line(19.5, 17.5, 19.5, 21);
  const rail = P.rect(6.5, 5.5, 12, 5.5, 1.5);
  const bars = [P.line(10.5, 5.5, 10.5, 11), P.line(14.5, 5.5, 14.5, 11)];
  const posts = [P.line(8, 11, 8, 14), P.line(17, 11, 17, 14)];
  mk("bed-rail", tags("bed-rail", "床栏", "bed side rail", "safety rail"), [headboard, mattress, leg, rail, ...bars, ...posts], {
    solid: [rail],
    knock: bars,
    sec: (h) => h.area(rail),
  });
}

{
  const gown = P.d("M8.5 3 3.5 5.75 2.5 11l3 .75L7 9v12h10V9l1.5 2.75 3-.75-1-5.25L15.5 3c-.75 1.5-2 2.25-3.5 2.25S9.25 4.5 8.5 3Z");
  const medical = cross(12, 13, 1.75);
  mk("patient-gown", tags("patient-gown", "病号服", "hospital gown", "patient clothing"), [gown, ...medical], {
    solid: [gown],
    knock: medical,
    sec: (h) => h.area(gown),
  });
}

{
  const dome = P.d("M4 16.5a8 8 0 0 1 16 0Z");
  const knob = P.circle(12, 6.5, 1.25);
  const tray = P.d("M2.5 16.5h19l-1.5 3.5h-16Z");
  const medical = cross(12, 12.75, 1.75);
  mk("medical-meal-tray", tags("medical-meal-tray", "医疗餐盘", "hospital meal", "patient food tray"), [dome, knob, tray, ...medical], {
    solid: [dome, knob, tray],
    knock: medical,
    sec: (h) => h.union(h.area(dome), h.area(tray)),
  });
}

{
  const head = P.circle(7, 5.5, 2.25);
  const coat = P.d("M2.5 20v-4.5c0-3 2-5 4.5-5s4.5 2 4.5 5V20");
  const board = P.rect(14, 8.5, 7.5, 12, 1.5);
  const clip = P.rect(16, 7, 3.5, 2.5, 1);
  const lines = [P.line(16.25, 13, 19.25, 13), P.line(16.25, 16.25, 18.25, 16.25)];
  mk("ward-round", tags("ward-round", "查房", "doctor rounds", "ward rounds"), [head, coat, board, clip, ...lines], {
    solid: [head, board, clip],
    knock: lines,
    sec: (h) => h.union(h.area(head), h.area(board)),
  });
}

{
  const door = P.d("M5 21.5V4.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v17");
  const floor = P.line(3, 21.5, 21, 21.5);
  const plate = P.rect(6.5, 5, 11, 7.5, 1.5);
  const one = P.poly([[9.25, 7.75], [10.5, 7], [10.5, 10.5]]);
  const two = P.d("M12.75 7.75a1.4 1.4 0 0 1 2.6.6c0 1-2.6 2.15-2.6 2.15h2.75");
  const knobDot = P.dot(16, 16, 0.5);
  mk("ward-number", tags("ward-number", "病房号", "room number", "ward sign"), [door, floor, plate, one, two, knobDot], {
    solid: [plate],
    knock: [one, two],
    sec: (h) => h.area(P.rect(5, 2.5, 14, 19, 2)),
  });
}

{
  const head = P.circle(12, 9.5, 2.5);
  const body = P.d("M7 17.5c.5-2.75 2.5-4.25 5-4.25s4.5 1.5 5 4.25Z");
  const dashes = Array.from({ length: 8 }, (_, i) => {
    const a0 = ((i * 45 - 13) * Math.PI) / 180;
    const a1 = ((i * 45 + 13) * Math.PI) / 180;
    const r = 9.5;
    return P.d(`M${n2(12 + r * Math.cos(a0))} ${n2(12 + r * Math.sin(a0))}A${r} ${r} 0 0 1 ${n2(12 + r * Math.cos(a1))} ${n2(12 + r * Math.sin(a1))}`);
  });
  mk("medical-isolation", tags("medical-isolation", "隔离", "patient isolation", "quarantine"), [head, body, ...dashes], {
    solid: [head, body],
    sec: (h) => h.disc(12, 12, 8.5),
  });
}

{
  const head = P.circle(8, 6, 2.5);
  const body = P.d("M2.5 21v-2.5c0-3.5 2.5-6 5.5-6s5.5 2.5 5.5 6V21Z");
  const flowers = [P.circle(15.5, 6.5, 1.5), P.circle(20.5, 6.5, 1.5), P.circle(18, 3.75, 1.5)];
  const stems = [P.line(18, 13, 15.75, 8.5), P.line(18, 13, 18, 5.75), P.line(18, 13, 20.25, 8.5)];
  const wrap = P.d("M15.75 13h4.5L18 20.5Z");
  mk("hospital-visitor", tags("hospital-visitor", "医院访客", "patient visitor", "visiting hours"), [head, body, ...flowers, ...stems, wrap], {
    solid: [head, body, ...flowers, wrap],
    sec: (h) => h.union(h.area(head), h.area(body)),
  });
}

// 出院 is the same door-and-arrow as patient-discharge (set 143): one drawing, two keys.
alias("patient-discharge", "medical-discharge");

{
  const headboard = P.line(3, 8, 3, 20.5);
  const frame = P.line(3, 17, 21, 17);
  const foot = P.line(21, 13.5, 21, 20.5);
  const pillow = P.circle(6.75, 13.25, 1.75);
  const blanket = P.d("M9.5 17v-2.5a2 2 0 0 1 2-2H19a2 2 0 0 1 2 2");
  const pie = P.circle(17, 5.5, 3.5);
  const wedge = P.d("M17 5.5V2a3.5 3.5 0 1 1-3.5 3.5Z");
  mk("bed-occupancy", tags("bed-occupancy", "床位占用", "bed occupancy rate", "occupied beds"), [headboard, frame, foot, pillow, blanket, pie, wedge], {
    fill: (h) => h.union(kit.bands(h, [headboard, frame, foot, blanket, pie]), h.area(pillow), h.area(wedge)),
    sec: (h) => h.union(h.area(pie), h.area(pillow)),
  });
}

{
  const board = P.rect(4, 4, 16, 17.5, 2);
  const clip = P.rect(8.5, 2.5, 7, 3.5, 1);
  const graph = P.poly([[7.5, 16], [10, 11.5], [13, 14], [16.5, 9.5]]);
  const base = P.line(7.5, 18.25, 16.5, 18.25);
  mk("inpatient-chart", tags("inpatient-chart", "住院病历", "bedside chart", "patient chart"), [board, clip, graph, base], {
    solid: [board, clip],
    knock: [graph, base],
    sec: (h) => h.area(board),
  });
}

{
  const care = heart(12, 6, 0.75);
  const headboard = P.line(3, 10, 3, 21);
  const frame = P.line(3, 18, 21, 18);
  const foot = P.line(21, 15, 21, 21);
  const pillow = P.circle(6.75, 14.75, 1.6);
  const blanket = P.d("M9.5 18v-2a2 2 0 0 1 2-2H19a2 2 0 0 1 2 2");
  mk("ward-care", tags("ward-care", "病房护理", "inpatient care", "nursing care"), [care, headboard, frame, foot, pillow, blanket], {
    solid: [care, pillow],
    sec: (h) => h.union(h.area(care), h.area(blanket)),
  });
}

// =====================================================================
// 23. Outpatient & Appointment
// =====================================================================
const calFrame = () => [P.rect(3, 4.5, 18, 16.5, 2.5), P.line(8, 2.5, 8, 6.5), P.line(16, 2.5, 16, 6.5), P.line(3, 9.5, 21, 9.5)];

{
  const [cal, ...rest] = calFrame();
  const medical = cross(8.5, 15, 1.75);
  const lines = [P.line(12.5, 13.5, 17.5, 13.5), P.line(12.5, 16.75, 15.5, 16.75)];
  mk("medical-schedule", tags("medical-schedule", "医疗排期", "clinic schedule", "doctor roster"), [cal, ...rest, ...medical, ...lines], {
    solid: [cal],
    knock: [rest[2], ...medical, ...lines],
    sec: (h) => h.area(cal),
  });
}

const medCal = (() => {
  const [cal, ...rest] = calFrame();
  const medical = cross(9.5, 15.25, 2);
  return draft("_medical-calendar", [], [cal, ...rest, ...medical], {
    solid: [cal],
    knock: [rest[2], ...medical],
    sec: (h) => h.area(cal),
  });
})();

badge(medCal, bellGlyph, {
  name: "appointment-reminder-medical",
  tags: tags("appointment-reminder-medical", "预约提醒", "appointment reminder", "visit reminder"),
});
badge(medCal, "x", {
  name: "appointment-cancelled-medical",
  tags: tags("appointment-cancelled-medical", "预约取消", "appointment cancelled", "cancel visit"),
});
badge(medCal, renewGlyph, {
  name: "medical-follow-up",
  tags: tags("medical-follow-up", "复诊", "follow-up visit", "return visit"),
});

{
  const screen = P.rect(4.5, 2.5, 15, 10.5, 2);
  const ok = check(11.5, 7.5, 1);
  const stand = P.d("M9 13l-1 8h8l-1-8");
  const base = P.line(6, 21, 18, 21);
  const slot = P.line(10.25, 16.5, 13.75, 16.5);
  mk("medical-check-in", tags("medical-check-in", "医疗签到", "patient check-in", "registration kiosk"), [screen, ok, stand, base, slot], {
    solid: [screen, stand],
    knock: [ok, slot],
    sec: (h) => h.area(screen),
  });
}

{
  const doc = P.rect(2.5, 8, 12, 13.5, 2);
  const medical = cross(8.5, 14.75, 2.25);
  const arrow = [P.d("M10.5 8c1-2.5 4-4 9.5-4"), P.poly([[17.5, 1.75], [20, 4], [17.5, 6.25]])];
  mk("medical-referral", tags("medical-referral", "转诊", "patient referral", "refer to specialist"), [doc, ...medical, ...arrow], {
    solid: [doc],
    knock: medical,
    sec: (h) => h.area(doc),
  });
}

{
  const screen = P.rect(4, 3.5, 16, 12, 1.5);
  const base = P.d("M2.5 19.5 4 15.5h16l1.5 4Z");
  const head = P.circle(12, 8, 2);
  const shoulders = P.d("M7.5 15.5c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4");
  mk("teleconsultation", tags("teleconsultation", "远程问诊", "telemedicine", "online doctor visit"), [screen, base, head, shoulders], {
    fill: (h) =>
      h.union(
        h.sub(h.rrect(2.75, 2.25, 18.5, 14.5, 2.75), h.rrect(5.25, 4.75, 13.5, 10.75, 0.5)),
        h.area(base),
        h.disc(12, 8, 2.25),
        h.area(P.d("M7.5 15.5c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4Z")),
      ),
    sec: (h) => h.area(screen),
  });
}

{
  const ticket = P.d("M5 2.5h14v7a2 2 0 0 0 0 4v7.5H5v-7.5a2 2 0 0 0 0-4Z");
  const medical = cross(12, 6.25, 1.6);
  const tear = P.line(8.5, 11.5, 15.5, 11.5);
  const number = [P.line(8.5, 15.5, 15.5, 15.5), P.line(9.75, 18.5, 14.25, 18.5)];
  mk("medical-queue", tags("medical-queue", "医疗排队", "queue number", "waiting ticket"), [ticket, ...medical, tear, ...number], {
    solid: [ticket],
    knock: [...medical, tear, ...number],
    sec: (h) => h.area(ticket),
  });
}

{
  const doc = P.rect(4, 2.5, 14, 19, 2);
  const r = P.d("M6.75 13V5.5h2.5a2 2 0 0 1 0 4h-2.5");
  const leg = P.line(9, 9.5, 12.25, 13.25);
  const x = P.line(9.75, 13.25, 12.25, 10.75);
  const base = draft("_prescription", [], [doc, r, leg, x], {
    solid: [doc],
    knock: [r, leg, x],
    sec: (h) => h.area(doc),
  });
  badge(base, renewGlyph, {
    name: "prescription-renewal",
    tags: tags("prescription-renewal", "处方续期", "prescription refill", "renew rx"),
  });
}

{
  const book = P.rect(4.5, 2.5, 15, 19, 2);
  const spine = P.line(8, 2.5, 8, 21.5);
  const medical = cross(13.75, 8.5, 2);
  const lines = [P.line(11, 14.5, 16.5, 14.5), P.line(11, 17.5, 15, 17.5)];
  mk("outpatient-record", tags("outpatient-record", "门诊病历", "clinic record booklet", "outpatient notes"), [book, spine, ...medical, ...lines], {
    solid: [book],
    knock: [spine, ...medical, ...lines],
    sec: (h) => h.area(book),
  });
}

{
  const card = P.rect(2.5, 5, 19, 14, 2.5);
  const stripe = P.line(2.5, 9.5, 21.5, 9.5);
  const medical = cross(16.5, 14.25, 1.75);
  const amount = P.line(6, 14.25, 10, 14.25);
  mk("outpatient-payment", tags("outpatient-payment", "门诊缴费", "clinic payment", "medical bill payment"), [card, stripe, ...medical, amount], {
    solid: [card],
    knock: [stripe, ...medical, amount],
    sec: (h) => h.area(card),
  });
}

{
  const form = P.rect(2.5, 2.5, 10.5, 17, 2);
  const lines = [P.line(5.5, 7, 10, 7), P.line(5.5, 10.25, 8.5, 10.25)];
  const medical = cross(7.75, 15, 1.6);
  const tube = P.d("M16.75 8v10a2 2 0 0 0 4 0V8");
  const rim = P.line(15.75, 8, 21.75, 8);
  const level = P.line(16.75, 14, 20.75, 14);
  mk("outpatient-test", tags("outpatient-test", "门诊检验", "outpatient lab test", "clinic lab order"), [form, ...lines, ...medical, tube, rim, level], {
    solid: [form, tube],
    knock: [...lines, ...medical, level],
    sec: (h) => h.union(h.area(form), h.area(tube)),
  });
}

// =====================================================================
// 26. Geriatric Care
// =====================================================================
{
  const body = P.d("M13.5 3a7.25 7.25 0 0 1 6.25 11.25l-1.4 2a1.6 1.6 0 0 1-2.65-1.8l1.35-1.95A4.25 4.25 0 0 0 13.5 6a1.5 1.5 0 0 1 0-3Z");
  const tube = P.d("M12 4.5C8.25 4.5 5.75 7 5.75 11v2");
  const dome = P.d("M3.75 13h4v2.25a2 2 0 0 1-4 0Z");
  mk("hearing-aid", tags("hearing-aid", "助听器", "hearing device", "behind the ear aid"), [body, tube, dome], {
    solid: [body, dome],
    sec: (h) => h.union(h.area(body), h.area(dome)),
  });
}

{
  // Front view of a full denture set: upper and lower gum plates, each with a row of rounded teeth meeting at the bite.
  const upD = "M3 10.5V8C3 5 7 3 12 3s9 2 9 5v2.5" + "a3 2.5 0 0 1-6 0".repeat(3) + "Z";
  const loD = "M3 13.5V16c0 3 4 5 9 5s9-2 9-5v-2.5" + "a3 2.5 0 0 0-6 0".repeat(3) + "Z";
  const up = P.d(upD);
  const lo = P.d(loD);
  const gums = [P.d("M3 8" + "q3-2 6 0".repeat(3)), P.d("M3 16" + "q3 2 6 0".repeat(3))];
  const gaps = [9, 15].flatMap((x) => [P.line(x, 8, x, 10.5), P.line(x, 13.5, x, 16)]);
  mk("dentures", tags("dentures", "假牙", "false teeth", "denture plate"), [up, lo, ...gums, ...gaps], {
    solid: [up, lo],
    knock: [...gums, ...gaps],
  });
}

{
  const head = P.d("M14.5 21.5V18h2.75a2 2 0 0 0 2-2v-2.75l1.75-.5-1.9-3.75C18.6 5 15.5 2.5 11.25 2.5 6.75 2.5 3.5 6 3.5 10.5c0 2.75 1.25 4.75 3 6v5");
  const care = heart(11, 10.25, 0.65);
  mk("memory-care", tags("memory-care", "记忆护理", "dementia care", "cognitive care"), [head, care], {
    fill: (h) => h.sub(h.union(h.band(head, 2.5), h.area(head)), h.area(heart(11, 10.25, 0.85))),
    sec: (h) => h.area(head),
  });
}

{
  const head = P.circle(5.5, 8, 2);
  const torso = P.line(7.75, 10.5, 11.5, 15.5);
  const arms = [P.poly([[9, 12], [11.5, 7.5]]), P.poly([[8.75, 12], [4.5, 14]])];
  const legs = [P.poly([[11.5, 15.5], [15.5, 12.75], [19, 14.25]]), P.poly([[11.5, 15.5], [15, 18.5], [18.5, 18.5]])];
  const floor = P.line(2.5, 21.25, 21.5, 21.25);
  const alert = [P.line(19.5, 2.75, 19.5, 6.25), P.dot(19.5, 9, 0.3)];
  mk("fall-risk", tags("fall-risk", "跌倒风险", "fall hazard", "fall prevention"), [head, torso, ...arms, ...legs, floor, ...alert], {
    solid: [head],
    sec: (h) => h.disc(5.5, 8, 2),
  });
}

{
  const house = P.d("M3 10.5 12 3l9 7.5v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z");
  const bag = P.rect(7, 12, 10, 7, 1.5);
  const handle = P.d("M10 12v-1a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1");
  const medical = cross(12, 15.5, 1.25);
  mk("home-medical-care", tags("home-medical-care", "居家医疗护理", "home healthcare", "home nursing visit"), [house, bag, handle, ...medical], {
    fill: (h) => h.union(kit.bands(h, [house, handle]), h.sub(h.area(bag), kit.bands(h, medical, 1.5))),
    sec: (h) => h.area(house),
  });
}

badge(look("medicine"), bellGlyph, {
  name: "medication-reminder",
  tags: tags("medication-reminder", "用药提醒", "pill reminder", "medicine alarm"),
});

{
  const head = P.circle(7, 4.5, 2);
  const torso = P.line(7.5, 7.5, 8.5, 13.5);
  const legs = P.poly([[6, 21], [8.5, 13.5], [10.5, 21]]);
  const arm = P.poly([[7.75, 9], [11, 11.5], [14, 9.5]]);
  const frame = P.d("M13.5 21V11a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v10");
  mk("mobility-aid", tags("mobility-aid", "行动辅助", "walking frame", "rollator"), [head, torso, legs, arm, frame], {
    solid: [head],
    sec: (h) => h.area(P.rect(13.5, 9, 6.5, 12, 1.5)),
  });
}

{
  const senior = look("senior");
  const fig = tfAll(senior.stroke, { s: 0.78, at: [2, 22] });
  const board = P.rect(15, 3, 6.5, 8.5, 1.25);
  const ok = check(18.25, 7.5, 0.6);
  mk("senior-checkup", tags("senior-checkup", "老年体检", "elderly health check", "geriatric assessment"), [...fig, board, ok], {
    fill: (h) => {
      const f = senior.fill(h).clone();
      f.scale(0.78, h.pt(2, 22));
      return h.union(f, h.sub(h.rrect(13.75, 1.75, 9, 11, 2.5), kit.bands(h, [ok], 1.5)));
    },
    sec: (h) => h.area(board),
  });
}

{
  const care = heart(8.5, 6.75, 0.65);
  const clock = P.circle(17.5, 6.5, 3.5);
  const hands = P.poly([[17.5, 4.75], [17.5, 6.5], [18.75, 7.25]]);
  const palm = P.d("M2.5 14h2.75l3.25 1.75h4.25a1.5 1.5 0 0 1 0 3H9.5");
  const hand = P.d("M5.25 20.5 7 19.25h6.5l6.25-4.5a1.6 1.6 0 0 0-2.1-2.4l-3.4 2.4");
  mk("long-term-care", tags("long-term-care", "长期照护", "chronic care", "continuing care"), [care, clock, hands, palm, hand], {
    solid: [care, clock],
    knock: [hands],
    sec: (h) => h.union(h.area(care), h.area(clock)),
  });
}

{
  const roof = P.poly([[2.5, 10], [12, 3], [21.5, 10]]);
  const walls = P.d("M4.5 8.75V21h15V8.75");
  const door = P.d("M10 21v-3.5a2 2 0 0 1 4 0V21");
  const windows = [P.rect(6.75, 13, 2.5, 2.5, 0.5), P.rect(14.75, 13, 2.5, 2.5, 0.5)];
  const care = heart(12, 9.75, 0.45);
  mk("nursing-home", tags("nursing-home", "养老院", "care home", "retirement home"), [roof, walls, door, ...windows, care], {
    fill: (h) => h.union(h.sub(h.union(h.area(P.poly([[2.5, 10], [12, 3], [21.5, 10], [19.5, 10], [19.5, 21], [4.5, 21], [4.5, 10]], true)), kit.bands(h, [roof, walls])), h.area(door), ...windows.map((w) => h.area(w)), h.area(heart(12, 9.75, 0.6))), h.area(heart(12, 9.75, 0.45))),
    sec: (h) => h.area(P.rect(4.5, 9, 15, 12, 0)),
  });
}

module.exports = { defs, aliases };
