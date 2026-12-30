// The paper puzzle and its box in 3D, for public/puzzle/index.html. All sizes are in centimeters, as in the drawing for the workshop.
// The page loads the finished file, public/puzzle/scene3d.js. After a change here: cd scripts/puzzle-3d && npm install && npm run build
import {
  WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, SRGBColorSpace, CanvasTexture, Shape, Path, ExtrudeGeometry,
  ShapeGeometry, MeshStandardMaterial, MeshBasicMaterial, PlaneGeometry, Mesh, Group, Raycaster, Vector2, Vector3, Plane,
} from "three";

// The card is 90 x 120 mm: a back board, a frame that stays on it, and sixteen pieces inside the frame. The middle of the card = 0,0,0 on the table.
const CARD = { w: 9, h: 12 }, WIN = { x: 0.6, y: 0.6, w: 7.8, h: 8.2 }, BOX = { w: 9.8, h: 12.8, t: 1.1 }, WALL = 0.12, FLOOR = 0.12, BASE = 0.36, RIM = 0.14, BACK = 0.1, PIECE = 0.2, LEVEL = FLOOR + BASE, SEAT = LEVEL + BACK;
const COLS = 4, ROWS = 4, PW = WIN.w / COLS, PH = WIN.h / ROWS;
const INK = "#2b1608";
const ease = (k) => k * k * (3 - 2 * k), out = (k) => 1 - (1 - k) ** 3, back = (k) => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;

const round = (w, h, r, S = Shape, ox = 0, oy = 0) => {
  const s = new S(), a = ox - w / 2, b = ox + w / 2, c = oy - h / 2, d = oy + h / 2;
  s.moveTo(a + r, c); s.lineTo(b - r, c); s.quadraticCurveTo(b, c, b, c + r); s.lineTo(b, d - r); s.quadraticCurveTo(b, d, b - r, d);
  s.lineTo(a + r, d); s.quadraticCurveTo(a, d, a, d - r); s.lineTo(a, c + r); s.quadraticCurveTo(a, c, a + r, c);
  return s;
};
/** The points of an outline that is written as an SVG path with M, L, Q and C, all absolute. */
const pointsOf = (d) => {
  const out = [], mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  for (const [, kind, rest] of d.matchAll(/([MLQC])([^MLQCZ]+)/g)) {
    const n = rest.trim().split(/[ ,]+/).map(Number), to = []; for (let i = 0; i < n.length; i += 2) to.push([n[i], n[i + 1]]);
    if (to.length === 1) { out.push(to[0]); continue; }
    const from = out.at(-1), steps = kind === "C" ? 9 : 5;
    for (let i = 1; i <= steps; i++) { let line = [from, ...to]; while (line.length > 1) line = line.slice(1).map((q, k) => mix(line[k], q, i / steps)); out.push(line[0]); }
  }
  const [a, z] = [out[0], out.at(-1)]; if (Math.hypot(a[0] - z[0], a[1] - z[1]) < 0.01) out.pop();
  return out;
};
/** A flat sheet lying on the table, `t` thick. Its picture is stretched over w x h around the middle. */
const sheet = (shape, t, w, h, bevel = 0.03) => {
  const g = new ExtrudeGeometry(shape, { depth: t - 2 * bevel, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: 10 });
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  g.translate(0, 0, bevel); g.rotateX(-Math.PI / 2);
  return g;
};

/** `cuts`: the sixteen outlines, in millimeters from the top left corner of the card. */
export function start(canvas, { cuts, calm, onMove, onHome }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.outputColorSpace = SRGBColorSpace;
  const scene = new Scene(), camera = new PerspectiveCamera(28, 1, 1, 400), all = new Group();
  scene.add(all, new HemisphereLight("#ffffff", "#cfe9f6", 2.15));
  const sun = new DirectionalLight("#fff6e6", 1.55); sun.position.set(-8, 20, 7); scene.add(sun);

  const paper = (color, map) => new MeshStandardMaterial({ color, map: map ?? null, roughness: 0.82 });
  const add = (g, m, parent = all) => { const x = new Mesh(g, m); parent.add(x); return x; };
  const drawing = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return { c, x: c.getContext("2d"), t }; };

  // Shadows are soft pictures under each thing. Shadows worked out by the graphics chip come out as one dark field on some iPhones.
  const shade = (w, h, r, soft, dark) => {
    const k = 256 / Math.max(w + 4 * soft, h + 4 * soft), d = drawing(Math.round((w + 4 * soft) * k), Math.round((h + 4 * soft) * k)), far = 1000;
    d.x.shadowColor = `rgba(6,52,77,${dark})`; d.x.shadowBlur = soft * k * 2; d.x.shadowOffsetX = far; d.x.beginPath(); d.x.roundRect(2 * soft * k - far, 2 * soft * k, w * k, h * k, r * k); d.x.fill();
    const m = new Mesh(new PlaneGeometry(w + 4 * soft, h + 4 * soft).rotateX(-Math.PI / 2), new MeshBasicMaterial({ map: d.t, transparent: true, depthWrite: false })); all.add(m); return m;
  };

  // ---- The box: a tray and a lid ----
  const ring = (w, h, r, wall) => { const s = round(w, h, r); s.holes.push(round(w - 2 * wall, h - 2 * wall, Math.max(0.1, r - wall), Path)); return s; };
  const card = paper("#f4fafd"), tray = new Group(); all.add(tray);
  add(sheet(round(BOX.w, BOX.h, 0.3), FLOOR, 1, 1, 0), card, tray); add(sheet(ring(BOX.w, BOX.h, 0.3, WALL), BOX.t - 0.06, 1, 1, 0), card, tray);
  const LID = { w: BOX.w + 0.28, h: BOX.h + 0.28 }, face = drawing(1024, Math.round(1024 * LID.h / LID.w)), tint = paper("#49a6ea"), print = paper("#ffffff", face.t);
  const lid = new Group(), top = add(sheet(round(LID.w, LID.h, 0.36), WALL, LID.w, LID.h, 0.03), [print, tint], lid); top.position.y = BOX.t - 0.02;
  add(sheet(ring(LID.w, LID.h, 0.36, WALL), BOX.t - 0.06, 1, 1, 0), tint, lid).position.y = 0.06; all.add(lid);

  // ---- The tray holds the card: a raised bed and a thin rim around it ----
  const GAP = 0.06, puzzle = new Group(); all.add(puzzle);
  const inside = { w: BOX.w - 2 * WALL, h: BOX.h - 2 * WALL };
  add(sheet(round(inside.w, inside.h, 0.2), BASE, 1, 1, 0), card, tray).position.y = FLOOR;
  const rim = round(inside.w, inside.h, 0.2); rim.holes.push(round(CARD.w + 2 * GAP, CARD.h + 2 * GAP, 0.54, Path));
  add(sheet(rim, RIM, 1, 1, 0.02), paper("#b9e0f4"), tray).position.y = LEVEL;
  // The back of the card, with the cuts drawn on it where the pieces go.
  const points = cuts.map(pointsOf), oy = CARD.h / 2 - WIN.y - WIN.h / 2, bed = drawing(WIN.w * 100, WIN.h * 100);
  add(sheet(round(CARD.w, CARD.h, 0.5), BACK, 1, 1, 0), paper("#fffaf0"), puzzle).position.y = LEVEL;
  const ground = add(new PlaneGeometry(WIN.w, WIN.h).rotateX(-Math.PI / 2), paper("#ffffff", bed.t), puzzle); ground.position.set(0, SEAT + 0.004, -oy);
  { const x = bed.x, W = bed.c.width, H = bed.c.height; x.fillStyle = "#fff3e4"; x.fillRect(0, 0, W, H); x.save(); x.strokeStyle = "#c9a47a"; x.globalAlpha = 0.16; for (const w of [26, 16, 7]) { x.lineWidth = w; x.strokeRect(0, 0, W, H); } x.restore();
    x.strokeStyle = "#dcb98f"; x.lineWidth = 3; x.setLineDash([9, 8]); for (const p of points) { x.beginPath(); p.forEach(([a, b], i) => x[i ? "lineTo" : "moveTo"]((a - WIN.x * 10) * 10, (b - WIN.y * 10) * 10)); x.closePath(); x.stroke(); } }
  const picture = drawing(1080, 1440), front = paper("#ffffff", picture.t), side = paper("#fffaf0");
  // The frame is a part of the card. The picture runs on over it, and the words stand on it.
  const frameShape = round(CARD.w, CARD.h, 0.5); frameShape.holes.push(round(WIN.w + 0.03, WIN.h + 0.03, 0.31, Path, 0, oy));
  add(sheet(frameShape, PIECE, CARD.w, CARD.h, 0.014), [front, side], puzzle).position.y = SEAT;
  const pieces = points.map((p, i) => {
    const mid = [WIN.x + ((i % COLS) + 0.5) * PW - CARD.w / 2, WIN.y + ((i / COLS | 0) + 0.5) * PH - CARD.h / 2], flat = p.map(([a, b]) => new Vector2(a / 10 - CARD.w / 2, CARD.h / 2 - b / 10)), g = sheet(new Shape(flat), PIECE, CARD.w, CARD.h, 0.014);
    g.translate(-mid[0], 0, -mid[1]);
    const m = add(g, [front, side], puzzle); m.position.set(mid[0], SEAT, mid[1]); m.userData = { i, mid, home: true };
    const glow = new Mesh(new ShapeGeometry(new Shape(flat)).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: "#ffd23e", transparent: true, opacity: 0 })); glow.position.y = SEAT + 0.01; glow.visible = false; puzzle.add(glow); m.userData.glow = glow;
    return m;
  });

  const under1 = shade(BOX.w, BOX.h, 0.3, 0.4, 0.5); under1.position.set(0.2, 0.004, 0.2);
  const lidShade = shade(LID.w, LID.h, 0.36, 0.5, 0.46), pieceShade = pieces.map(() => shade(PW, PH, 0.2, 0.16, 0.5));
  // Every shadow lies under its own thing, wider and paler the higher that thing is.
  function shadows() {
    const y = Math.max(0, lid.position.y), tilt = Math.cos(lid.rotation.x); lidShade.visible = lid.visible && (y > 0.05 || Math.abs(lid.position.x) > 1); lidShade.position.set(lid.position.x + 0.2 + y * 0.12, 0.006, lid.position.z + 0.2 + y * 0.1); lidShade.rotation.y = lid.rotation.y; lidShade.scale.set(1 + y * 0.03, 1, Math.max(0.12, tilt)); lidShade.material.opacity = Math.max(0, 1 - y / 12);
    pieces.forEach((m, i) => { const q = pieceShade[i], { x, z } = m.position, on = Math.abs(x) < BOX.w / 2 && Math.abs(z) < BOX.h / 2, low = on ? SEAT + PIECE + 0.012 : 0.008, h = Math.max(0, m.position.y - low);
      q.visible = !(m.userData.home && h < 0.05); q.position.set(x + 0.05 + h * 0.18, low, z + 0.06 + h * 0.14); q.rotation.y = m.rotation.y; q.scale.setScalar(1 + h * 0.09); q.material.opacity = Math.max(0.15, 1 - h / 3.8); });
  }

  // ---- Moving things ----
  const moves = new Set(); let asked = false;
  const draw = () => { if (!asked) { asked = true; requestAnimationFrame(frame); } };
  function frame(now) {
    asked = false;
    for (const m of [...moves]) { m.t0 ??= now + m.wait; const k = Math.max(0, Math.min(1, (now - m.t0) / m.ms)); if (now >= m.t0 || !m.wait) m.f(k); if (k >= 1) { moves.delete(m); m.done?.(); } }
    look(); shadows(); renderer.render(scene, camera); if (moves.size) draw();
  }
  const move = (ms, f, wait = 0, tag) => new Promise((done) => {
    if (tag) for (const m of moves) if (m.tag === tag) { moves.delete(m); m.done(); }
    if (calm()) { f(1); draw(); return done(); }
    moves.add({ ms, f, wait, tag, done }); draw();
  });

  // ---- The camera goes around the box and keeps the whole of it in the picture ----
  const VIEWS = { closed: { az: 0.5, up: 0.86, box: [-5.05, 5.05, 0, 1.2, -6.55, 6.55] }, open: { az: 0, up: 1.05, box: [-16.2, 5, 0, 1.2, -6.7, 6.7] }, play: { az: 0, up: 1.2, box: [-8.1, 8.1, 0, 0.7, -8.4, 10.8] } };
  let view = "closed", eye = { ...VIEWS.closed }, from = eye, blend = 1;
  const target = new Vector3(), v = new Vector3();
  function look() {
    camera.clearViewOffset(); const b = eye.box, cx = (b[0] + b[1]) / 2, cz = (b[4] + b[5]) / 2; target.set(cx, b[2] + (b[3] - b[2]) * 0.4, cz);
    const dir = v.set(Math.sin(eye.az) * Math.cos(eye.up), Math.sin(eye.up), Math.cos(eye.az) * Math.cos(eye.up)).clone();
    const fits = (d) => { camera.position.copy(target).addScaledVector(dir, d); camera.lookAt(target); camera.updateMatrixWorld(); let lo = [9, 9], hi = [-9, -9];
      for (const x of [b[0], b[1]]) for (const y of [b[2], b[3]]) for (const z of [b[4], b[5]]) { v.set(x, y, z).project(camera); lo = [Math.min(lo[0], v.x), Math.min(lo[1], v.y)]; hi = [Math.max(hi[0], v.x), Math.max(hi[1], v.y)]; }
      return [lo, hi]; };
    let near = 6, far = 120; for (let i = 0; i < 14; i++) { const d = (near + far) / 2, [lo, hi] = fits(d); (hi[0] - lo[0] < 1.9 && hi[1] - lo[1] < 1.9) ? (far = d) : (near = d); }
    const [lo, hi] = fits(far); camera.setViewOffset(canvas.width, canvas.height, (lo[0] + hi[0]) / 4 * canvas.width, -(lo[1] + hi[1]) / 4 * canvas.height, canvas.width, canvas.height); camera.updateProjectionMatrix();
  }
  const go = (name, ms = 900) => { view = name; from = { az: eye.az, up: eye.up, box: [...eye.box] }; const to = VIEWS[name]; return move(ms, (k) => { const q = ease(k); eye = { az: from.az + (to.az - from.az) * q, up: from.up + (to.up - from.up) * q, box: from.box.map((n, i) => n + (to.box[i] - n) * q) }; }, 0, "eye"); };

  // ---- The lid ----
  const SHUT = [0, 0, 0, 0, 0]; let opened = false;
  const putLid = ([x, y, z, r, a]) => { lid.position.set(x, y, z); lid.rotation.set(r, a, 0); }; putLid(SHUT);
  // The open lid lies on the table to the left of the tray, a little askew.
  const BESIDE = [-10.9, 0, 0, 0, 0.05], AWAY = [-17, 16, -27, 0.5, 0.3]; // AWAY: out of sight while the pieces lie around the box.
  function putAt(b, high = 4) {
    const a = [lid.position.x, lid.position.y, lid.position.z, lid.rotation.x, lid.rotation.y];
    return move(1000, (k) => { const q = ease(k), up = Math.sin(Math.PI * k) * high; putLid(a.map((n, i) => n + (b[i] - n) * q + (i === 1 ? up : 0))); lid.visible = !(k === 1 && b === AWAY); }, 0, "lid");
  }
  const turnLid = (open) => { opened = open; return putAt(open ? BESIDE : SHUT); };

  // ---- Playing ----
  // Sixteen places around the box where pieces wait: five on each side and six in front.
  const SPOTS = [-1, 1].flatMap((k) => [-6.7, -3.6, -0.5, 2.6, 5.7].map((z) => [k * 6.55, z])).concat([-6.55, -3.93, -1.31, 1.31, 3.93, 6.55].map((x) => [x, 9.05]));
  const inBox = (x, z) => Math.abs(x) < BOX.w / 2 + 1.3 && Math.abs(z) < BOX.h / 2 + 1.3;
  const rest = (m, x, z) => { let y = inBox(x, z) ? BOX.t + 0.02 : 0.01; for (const o of pieces) if (o !== m && !o.userData.home && Math.hypot(o.position.x - x, o.position.z - z) < 2.6) y = Math.max(y, o.position.y + PIECE + 0.01); return y; };
  function hop(m, to, high, ms, wait) { const a = [m.position.x, m.position.y, m.position.z, m.rotation.y]; return move(ms, (k) => { const q = out(k); m.position.set(a[0] + (to[0] - a[0]) * q, a[1] + (to[1] - a[1]) * k + Math.sin(Math.PI * k) * high, a[2] + (to[2] - a[2]) * q); m.rotation.y = a[3] + (to[3] - a[3]) * q; }, wait, m); }
  const left = () => pieces.filter((m) => !m.userData.home).length;
  const homeOf = (m) => [m.userData.mid[0], SEAT, m.userData.mid[1], 0];
  async function mix() {
    opened = true; putAt(AWAY); go("play", 1000); const spots = SPOTS.map((s) => [s, Math.random()]).sort((a, b) => a[1] - b[1]).map((s) => s[0]);
    pieces.forEach((m) => { m.userData.home = false; }); onMove();
    await Promise.all(pieces.map((m, i) => hop(m, [spots[i][0] + (Math.random() - 0.5) * 0.2, 0.01, spots[i][1] + (Math.random() - 0.5) * 0.2, (Math.random() - 0.5) * 0.36], 3.2, 620, i * 45)));
  }
  async function solve() {
    const away = pieces.filter((m) => !m.userData.home); away.forEach((m) => { m.userData.home = true; }); onMove();
    await Promise.all(away.map((m, i) => hop(m, homeOf(m), 2.2, 480, i * 45))); await joy();
  }
  async function shut() { if (left()) { pieces.filter((m) => !m.userData.home).forEach((m) => { m.userData.home = true; hop(m, homeOf(m), 2.2, 420); }); onMove(); await move(460, () => {}); } go("closed", 1100); await turnLid(false); }
  async function open() { go("open"); await turnLid(true); }
  const joy = () => { putAt(BESIDE); if (!calm()) { go("open", 1000); return move(700, (k) => { puzzle.position.y = Math.sin(Math.PI * k) * 0.9; puzzle.rotation.z = Math.sin(k * Math.PI * 2) * 0.05; }, 200); } go("open"); return Promise.resolve(); };

  // Drag a piece to move it; drag anywhere else to look around. A tap on a piece shows where it belongs.
  const ray = new Raycaster(), at = new Vector2(), lift = new Plane(new Vector3(0, 1, 0), -1.3), hit = new Vector3(); let held, grip, turning;
  const aim = (e) => { const r = canvas.getBoundingClientRect(); at.set((e.clientX - r.x) / r.width * 2 - 1, 1 - (e.clientY - r.y) / r.height * 2); ray.setFromCamera(at, camera); };
  const pick = (e) => { aim(e); return ray.intersectObjects(pieces.filter((m) => !m.userData.home))[0]?.object; };
  canvas.addEventListener("pointerdown", (e) => {
    if (e.button) return; const m = pick(e); canvas.setPointerCapture(e.pointerId);
    if (m) { held = m; aim(e); ray.ray.intersectPlane(lift, hit); grip = { x: m.position.x - hit.x, z: m.position.z - hit.z, far: 0, x0: e.clientX, y0: e.clientY }; e.preventDefault(); for (const q of moves) if (q.tag === m) { moves.delete(q); q.done(); } }
    else turning = { x: e.clientX, y: e.clientY, az: eye.az, up: eye.up };
  });
  canvas.addEventListener("pointermove", (e) => {
    if (held) { grip.far = Math.max(grip.far, Math.hypot(e.clientX - grip.x0, e.clientY - grip.y0)); aim(e); if (!ray.ray.intersectPlane(lift, hit)) return; const b = VIEWS.play.box, lim = (n, a, z) => Math.max(a, Math.min(z, n));
      grip.x *= 0.9; grip.z *= 0.9; held.position.set(lim(hit.x + grip.x, b[0] + 1.2, b[1] - 1.2), 1.3, lim(hit.z + grip.z, b[4] + 1.2, b[5] - 1.3)); held.rotation.y *= 0.9; draw(); return; }
    if (turning) { for (const q of moves) if (q.tag === "eye") { moves.delete(q); q.done(); eye.box = [...VIEWS[view].box]; }
      eye.az = Math.max(-1.25, Math.min(1.25, turning.az - (e.clientX - turning.x) * 0.0085)); eye.up = Math.max(0.35, Math.min(1.45, turning.up + (e.clientY - turning.y) * 0.006)); draw(); return; }
    canvas.style.cursor = pick(e) ? "grab" : "move";
  });
  const drop = () => {
    turning = null; if (!held) return; const m = held, [x, z] = [m.position.x, m.position.z], [hx, hz] = m.userData.mid; held = null;
    if (Math.hypot(x - hx, z - hz) < 1.05) { m.userData.home = true; hop(m, homeOf(m), 0.3, 200); onMove(); const last = !left(); onHome(m.userData.i, last); if (last) setTimeout(joy, 220); return; }
    hop(m, [x, rest(m, x, z), z, m.rotation.y], 0, 160);
    if (grip.far < 7) { const g = m.userData.glow; g.visible = true; move(1500, (k) => { g.material.opacity = Math.sin(Math.PI * Math.min(1, k * 1.0)) * 0.95; if (k >= 1) g.visible = false; }, 0, g); if (!calm()) hop(m, [x, rest(m, x, z), z, m.rotation.y], 1.2, 380); else { g.material.opacity = 0.9; g.visible = true; draw(); setTimeout(() => { g.visible = false; draw(); }, 1500); } }
  };
  canvas.addEventListener("pointerup", drop); canvas.addEventListener("pointercancel", drop);

  // ---- What is printed on it ----
  let turn = 0;
  /** art: { word, src, number, color, names: [[lang, name], ...] } */
  async function dress({ word, src, number, color, names }) {
    const me = ++turn, img = new Image(); img.src = src;
    await Promise.all([img.decode(), document.fonts.load("600 40px Fredoka", "Tingle"), document.fonts.load("800 40px Nunito", "Tiếng Việt")]); if (me !== turn) return;
    const line = (x, text, font, size, max, cx, cy, fill) => { x.font = `${font.replace("$", size)}`; x.textAlign = "center"; x.fillStyle = fill; const k = Math.min(1, max / x.measureText(text).width); x.save(); x.translate(cx, cy); x.scale(k, k); x.fillText(text, 0, 0); x.restore(); };
    // The whole card: the picture runs over the frame, the words stand below it. 12 pixels are 1 mm.
    const w = picture.x; w.fillStyle = color; w.fillRect(0, 0, 1080, 1440); w.drawImage(img, -24, 0, 1128, 1128);
    line(w, word, "600 $px Fredoka, sans-serif", 174, 936, 540, 1303, INK); names.forEach(([, n], i) => line(w, n, "800 $px Nunito, sans-serif", 62, 312, 210 + i * 330, 1394, "#0f4f73"));
    w.strokeStyle = "rgba(96,72,48,.4)"; w.lineWidth = 3; for (const p of points) { w.beginPath(); p.forEach(([a, b], i) => w[i ? "lineTo" : "moveTo"](a * 12, b * 12)); w.closePath(); w.stroke(); } picture.t.needsUpdate = true;
    const { x, c } = face, W = c.width, H = c.height; x.fillStyle = color; x.fillRect(0, 0, W, H); x.fillStyle = "#ffffff30"; x.beginPath(); x.arc(W * 0.95, H * 0.02, W * 0.33, 0, 7); x.fill(); x.beginPath(); x.arc(W * 0.02, H * 0.98, W * 0.28, 0, 7); x.fill();
    x.fillStyle = "#0f4f73"; x.font = "600 138px Fredoka, sans-serif"; x.textAlign = "left"; x.fillText("Tingle", 84, 176); x.fillStyle = "#fff"; x.beginPath(); x.arc(W - 142, 130, 70, 0, 7); x.fill(); line(x, String(number), "600 $px Fredoka, sans-serif", 86, 104, W - 142, 161, "#0f4f73");
    const s = 800, l = (W - s) / 2, t = 222; x.fillStyle = "#fff"; x.beginPath(); x.roundRect(l - 16, t - 16, s + 32, s + 32, 62); x.fill(); x.save(); x.beginPath(); x.roundRect(l, t, s, s, 48); x.clip(); x.drawImage(img, l, t, s, s); x.restore();
    line(x, word, "600 $px Fredoka, sans-serif", 136, 860, W / 2, H - 134, INK); line(x, names.map((n) => n[1]).join("   "), "800 $px Nunito, sans-serif", 50, 880, W / 2, H - 58, "#0f4f73"); face.t.needsUpdate = true; tint.color.set(color); draw();
  }
  function size() { const r = canvas.getBoundingClientRect(); if (!r.width) return; const p = Math.min(2, devicePixelRatio || 1); renderer.setPixelRatio(p); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); draw(); }
  new ResizeObserver(size).observe(canvas); size();
  if (!calm()) { eye = { ...VIEWS.closed, az: 1.15, box: [...VIEWS.closed.box] }; go("closed", 1500); }
  return { dress, open, shut, mix, solve, left, get opened() { return opened; }, debug: { pieces, camera } };
}
