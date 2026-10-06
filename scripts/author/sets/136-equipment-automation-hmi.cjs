// Set 136: Equipment — Robotics & Automation, HMI & Controls (library-industrial-equipment-icon §11–§12).
// Every icon draws the object itself; look-alike synonyms are aliases of one drawing.
const kit = require("../home-kit.cjs")({ category: "devices", lookBelow: 130 });
const { P, mk, rp, alias, defs, aliases } = kit;

const rad = (a) => (a * Math.PI) / 180;
const polar = (cx, cy, r, a) => [+(cx + r * Math.cos(rad(a))).toFixed(2), +(cy + r * Math.sin(rad(a))).toFixed(2)];

// =====================================================================
// §11 Robotics & Automation
// =====================================================================
{
  // Six-axis arm: pedestal, shoulder, upper arm, forearm, wrist and jaws.
  const base = rp([[4.5, 21], [12.5, 21], [11.5, 17.5], [5.5, 17.5]], 0.75);
  const shoulder = P.circle(8.5, 15.75, 1.75);
  const elbow = P.circle(12, 6.5, 1.75);
  const upper = P.line(9.12, 14.11, 11.38, 8.14);
  const fore = P.line(13.59, 7.23, 18.5, 9.5);
  const wrist = P.line(18.5, 9.5, 18.5, 12.5);
  const jaws = P.d("M16.5 15.5v-3h4v3");
  mk("industrial-robot", ["industrial robot", "robot arm", "six axis robot", "manipulator", "工业机器人", "机械臂", "六轴机器人"], [base, shoulder, upper, elbow, fore, wrist, jaws], {
    solid: [base, shoulder, elbow],
  });
  alias("industrial-robot", "robot-arm", "six-axis-robot", "cobot");
}
{
  // SCARA, side view: column, upper link, lower link and the vertical quill.
  const column = P.rect(4, 7, 4, 14, 1);
  const link1 = P.rect(3, 3, 12, 4, 2);
  const joint = P.line(13, 7, 13, 10);
  const link2 = P.rect(11, 10, 10, 4, 2);
  const quill = P.line(19, 14, 19, 19.5);
  const tool = P.line(17, 19.5, 21, 19.5);
  mk("scara-robot", ["scara robot", "scara", "horizontal articulated robot", "SCARA机器人", "平面关节机器人"], [column, link1, joint, link2, quill, tool], {
    solid: [column, link1, link2],
  });
}
{
  // Delta: top plate, two visible elbowed arms, centre rod and the moving platform.
  const plate = P.rect(3, 2.5, 18, 4, 2);
  const left = P.poly([[6.5, 6.5], [4, 12.5], [9.75, 17.5]]);
  const right = P.poly([[17.5, 6.5], [20, 12.5], [14.25, 17.5]]);
  const elbows = [P.circle(4, 12.5, 1.25), P.circle(20, 12.5, 1.25)];
  const platform = P.rect(9, 17.5, 6, 3.5, 1);
  mk("delta-robot", ["delta robot", "parallel robot", "spider robot", "pick and place", "并联机器人", "蜘蛛手"], [plate, left, right, ...elbows, platform], {
    solid: [plate, platform, ...elbows],
  });
}
{
  const mount = P.rect(9, 2.5, 6, 4, 1);
  const body = P.rect(3.5, 6.5, 17, 4.5, 1.5);
  const fingers = [P.poly([[6.5, 11], [6.5, 20], [9.5, 20]]), P.poly([[17.5, 11], [17.5, 20], [14.5, 20]])];
  mk("robot-gripper", ["robot gripper", "end effector", "gripper", "parallel gripper", "机器人夹爪", "末端执行器", "夹爪"], [mount, body, ...fingers], {
    solid: [mount, body],
  });
  alias("robot-gripper", "end-effector");
}
{
  const body = P.rect(4, 6, 13, 15, 2.5);
  const screen = P.rect(7, 9, 7, 5.5, 1);
  const keys = [P.dot(8, 18), P.dot(13, 18)];
  const estop = P.circle(13.5, 3.5, 1.75);
  const cable = P.d("M17 17.5c2.5 0 4 1 4 3.5");
  mk("teach-pendant", ["teach pendant", "robot pendant", "handheld terminal", "示教器", "示教盒"], [body, screen, ...keys, estop, cable], {
    solid: [body, estop],
    knock: [screen, ...keys],
  });
}
{
  // PLC module: terminal rows along the top and bottom, a status window in the middle.
  const body = P.rect(3, 3, 18, 18, 2);
  const top = [7, 12, 17].map((x) => P.dot(x, 6.75, 0.5));
  const bottom = [7, 12, 17].map((x) => P.dot(x, 17.25, 0.5));
  const window = P.rect(7, 10, 10, 4, 1);
  mk("plc", ["plc", "programmable logic controller", "controller", "io module", "可编程控制器", "PLC"], [body, ...top, ...bottom, window], {
    solid: [body],
    knock: [...top, ...bottom, window],
  });
  alias("plc", "plc-rack", "io-module", "remote-io");
}
{
  // Two-door electrical cabinet on feet, high-voltage bolt on the left door.
  const body = P.rect(4.5, 2.5, 15, 17.5, 1.5);
  const split = P.line(12, 2.5, 12, 20);
  const handles = [P.line(10, 10.5, 10, 13), P.line(14, 10.5, 14, 13)];
  const feet = [P.line(6.5, 20, 6.5, 21.5), P.line(17.5, 20, 17.5, 21.5)];
  const bolt = P.poly([[8.75, 5.5], [7.25, 8.25], [9, 8.25], [7.5, 11]]);
  mk("control-cabinet", ["control cabinet", "electrical cabinet", "distribution box", "panel", "控制柜", "电控柜", "配电箱"], [body, split, ...handles, ...feet, bolt], {
    solid: [body],
    knock: [split, ...handles, bolt],
  });
  alias("control-cabinet", "distribution-box", "drive-cabinet");
}
{
  // Plug-in control relay: cube body with a switching blade inside, three pins into the socket.
  const body = P.rect(4.5, 3, 15, 13, 2);
  const blade = P.line(9, 12, 15, 7.5);
  const contact = P.dot(9, 12, 0.5);
  const stop = P.line(15, 11.5, 15, 12);
  const pins = [8, 12, 16].map((x) => P.line(x, 16, x, 20.5));
  mk("control-relay", ["control relay", "relay", "plug-in relay", "继电器", "中间继电器"], [body, blade, contact, stop, ...pins], {
    solid: [body],
    knock: [blade, contact, stop],
  });
  alias("control-relay", "solid-state-relay", "safety-relay", "electrical-relay");
}
{
  // Contactor: three-pole block with screw terminals top and bottom and the coil window.
  const body = P.rect(4, 3.5, 16, 17, 2);
  const top = [8, 12, 16].map((x) => P.dot(x, 7, 0.5));
  const bottom = [8, 12, 16].map((x) => P.dot(x, 17, 0.5));
  const window = P.rect(8.5, 10.5, 7, 3, 1);
  mk("contactor", ["contactor", "magnetic contactor", "motor starter", "接触器", "交流接触器"], [body, ...top, ...bottom, window], {
    solid: [body],
    knock: [...top, ...bottom, window],
  });
}
{
  // Terminal block: three clamp slices with screws, a wire going into each from below.
  const block = P.rect(3, 3, 18, 10, 1.5);
  const dividers = [P.line(9, 3, 9, 13), P.line(15, 3, 15, 13)];
  const screws = [6, 12, 18].map((x) => P.dot(x, 8, 0.5));
  const wires = [6, 12, 18].map((x) => P.line(x, 13, x, 21));
  mk("terminal-block", ["terminal block", "din rail terminal", "wiring terminal", "端子排", "接线端子"], [block, ...dividers, ...screws, ...wires], {
    solid: [block],
    knock: [...dividers, ...screws],
  });
}

// =====================================================================
// §12 HMI & Controls
// =====================================================================
{
  const panel = P.rect(2.5, 3.5, 19, 17, 2);
  const screen = P.rect(5.5, 6.5, 13, 7.5, 1);
  const buttons = [P.dot(7, 17), P.dot(10.5, 17)];
  const bar = P.line(14, 17, 17, 17);
  mk("hmi", ["hmi", "touch panel", "operator panel", "human machine interface", "HMI", "触摸屏", "人机界面"], [panel, screen, ...buttons, bar], {
    solid: [panel],
    knock: [screen, ...buttons, bar],
  });
  alias("hmi", "touch-panel", "operator-panel");
}
{
  // Operator desk: monitor above a sloped button panel on two legs.
  const monitor = P.rect(6.5, 2.5, 11, 7, 1.5);
  const desk = rp([[4.5, 12], [19.5, 12], [21.5, 17], [2.5, 17]], 1);
  const knobs = [7, 12, 17].map((x) => P.dot(x, 14.5));
  const legs = [P.line(5, 17, 5, 21), P.line(19, 17, 19, 21)];
  mk("control-console", ["control console", "operator desk", "control desk", "操作台", "控制台"], [monitor, desk, ...knobs, ...legs], {
    solid: [monitor, desk],
    knock: knobs,
  });
}
{
  // Mushroom cap on its housing.
  const cap = P.d("M4.5 11a7.5 6.5 0 0 1 15 0Z");
  const stem = P.line(12, 11, 12, 15);
  const housing = P.rect(4, 15, 16, 6, 1.5);
  mk("emergency-stop-button", ["emergency stop", "e-stop", "mushroom button", "急停按钮", "急停"], [cap, stem, housing], {
    solid: [cap],
    sec: (h) => h.area(cap),
  });
  alias("emergency-stop-button", "e-stop");
}
{
  const box = P.rect(6, 2.5, 12, 19, 2);
  const buttons = [P.circle(12, 8, 2.25), P.circle(12, 16, 2.25)];
  mk("pushbutton-station", ["pushbutton station", "button box", "start stop", "按钮盒", "按钮站"], [box, ...buttons], {
    solid: [box],
    knock: buttons,
  });
  alias("pushbutton-station", "start-button", "stop-button");
}
{
  // Rotary selector on its square mounting plate: a thick lever handle, with position marks.
  const plate = P.rect(3, 3, 18, 18, 4);
  const lever = rp([[9.5, 17.5], [17.5, 9.5], [14.5, 6.5], [6.5, 14.5]], 1.5);
  const marks = [P.dot(7, 7, 0.5), P.dot(17, 17, 0.5)];
  mk("selector-switch", ["selector switch", "rotary switch", "mode switch", "选择开关", "旋钮开关"], [plate, lever, ...marks], {
    solid: [lever],
  });
  alias("selector-switch", "control-knob");
}
{
  // Three-tier signal tower on a pole.
  const tower = P.rect(8, 2.5, 8, 13.5, 2);
  const tiers = [P.line(8, 7, 16, 7), P.line(8, 11.5, 16, 11.5)];
  const pole = P.line(12, 16, 12, 19);
  const foot = P.rect(8.5, 19, 7, 2.5, 1);
  mk("stack-light", ["stack light", "signal tower", "andon light", "tower light", "三色灯", "信号灯塔"], [tower, ...tiers, pole, foot], {
    solid: [tower, foot],
    knock: tiers,
  });
  alias("stack-light", "stack-tower-light", "andon-light");
}
{
  // Panel pilot lamp, side view: lit dome, bezel and threaded body.
  const dome = P.d("M7 12a5 5 0 0 1 10 0Z");
  const bezel = P.rect(5, 12, 14, 3, 1);
  const body = P.rect(8.5, 15, 7, 5.5, 1);
  const rays = [-90, -145, -35].map((a) => P.line(...polar(12, 12, 6.75, a), ...polar(12, 12, 8.75, a)));
  mk("indicator-light", ["indicator light", "pilot light", "signal lamp", "指示灯", "信号灯"], [dome, bezel, body, ...rays], {
    solid: [dome, bezel],
    sec: (h) => h.area(dome),
  });
  alias("indicator-light", "pilot-light");
}
{
  const body = P.circle(8.5, 11.5, 5);
  const hole = P.dot(8.5, 11.5, 0.5);
  const leads = [P.line(6.5, 16.5, 6.5, 21), P.line(10.5, 16.5, 10.5, 21)];
  const waves = [P.d("M16 8.5a4 4 0 0 1 0 6"), P.d("M18.75 6.75a5.5 5.5 0 0 1 0 9.5")];
  mk("buzzer", ["buzzer", "beeper", "audible alarm", "蜂鸣器", "声音报警"], [body, hole, ...leads, ...waves], {
    solid: [body],
    knock: [hole],
  });
}
{
  const base = P.rect(4, 16, 16, 5, 1.5);
  const stick = P.line(12, 16, 14, 9.5);
  const ball = P.circle(15, 6.25, 3);
  const button = P.line(6.5, 18.5, 8.5, 18.5);
  mk("joystick", ["joystick", "control lever", "操纵杆", "摇杆"], [base, stick, ball, button], {
    solid: [base, ball],
    knock: [button],
  });
}
{
  // Handwheel: rim, three spokes, hub and the crank knob on the rim.
  const rim = P.circle(12, 12.5, 8);
  const hub = P.circle(12, 12.5, 2);
  const spokes = [90, 210, 330].map((a) => P.line(...polar(12, 12.5, 2, a), ...polar(12, 12.5, 8, a)));
  const knob = P.circle(...polar(12, 12.5, 8, -45), 1.75);
  mk("handwheel", ["handwheel", "hand wheel", "crank wheel", "手轮", "手摇轮"], [rim, hub, ...spokes, knob], {
    solid: [hub, knob],
  });
}
{
  // Foot pedal, side view: base, hinged pedal and the protective hood.
  const base = P.rect(3, 16.5, 18, 4.5, 1.5);
  const pedal = P.line(5.5, 13.5, 16.5, 9.5);
  const hinge = P.line(5.5, 13.5, 5.5, 16.5);
  const hood = P.d("M20 16.5V8a3.5 3.5 0 0 0-3.5-3.5H11");
  mk("foot-switch", ["foot switch", "foot pedal", "pedal switch", "脚踏开关", "脚踏"], [base, pedal, hinge, hood], {
    solid: [base],
  });
  alias("foot-switch", "foot-pedal");
}

module.exports = { defs, aliases };
