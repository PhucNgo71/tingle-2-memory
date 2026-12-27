// The paper puzzle and its box in 3D, for public/puzzle/index.html. All sizes are in centimeters, as in the drawing for the workshop.
// The page loads the finished file, public/puzzle/scene3d.js. After a change here: cd scripts/puzzle-3d && npm install && npm run build
import {
  WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, SRGBColorSpace, CanvasTexture, Shape, Path, ExtrudeGeometry,
  ShapeGeometry, MeshStandardMaterial, MeshBasicMaterial, PlaneGeometry, Mesh, Group, Raycaster, Vector2, Vector3, Plane,
} from "three";

// Middle of the picture = 0,0,0 on the table. The frame, and so the box, reaches further toward the player, because the words stand under the picture.
const FRAME = { w: 17, h: 19.5, z: 1.25 }, BOX = { w: 18.3, h: 20.8, t: 1.25 }, FLOOR = 0.15, BASE = 0.22, RIM = 0.3, PIECE = 0.32, LEVEL = FLOOR + BASE;
const SKY = "#dcf2fc", INK = "#2b1608", WORD = "#0f6da0";
const ease = (k) => k * k * (3 - 2 * k), out = (k) => 1 - (1 - k) ** 3, back = (k) => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;

const round = (w, h, r, S = Shape) => {
  const s = new S(), x = w / 2, y = h / 2;
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y);
  s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
  return s;
};
/** A flat sheet lying on the table, `t` thick. Its picture is stretched over w x h around the middle. */
const sheet = (shape, t, w, h, bevel = 0.03) => {
  const g = new ExtrudeGeometry(shape, { depth: t - 2 * bevel, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: 10 });
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  g.translate(0, 0, bevel); g.rotateX(-Math.PI / 2);
  return g;
};

/** `cuts`: the nine outlines, in millimeters from the top left corner of the 150 mm picture. */
export function start(canvas, { cuts, calm, onMove, onHome }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.outputColorSpace = SRGBColorSpace;
  const scene = new Scene(), camera = new PerspectiveCamera(28, 1, 1, 400), all = new Group();
  scene.add(all, new HemisphereLight("#ffffff", "#cfe9f6", 2.15));
  const sun = new DirectionalLight("#fff6e6", 1.55); sun.position.set(-16, 40, 14); scene.add(sun);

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
  const card = paper("#f4fafd"), tray = new Group(); tray.position.z = FRAME.z; all.add(tray);
  add(sheet(round(BOX.w, BOX.h, 0.4), FLOOR, 1, 1, 0), card, tray); add(sheet(ring(BOX.w, BOX.h, 0.4, 0.15), BOX.t - 0.1, 1, 1, 0), card, tray);
  const LID = { w: BOX.w + 0.36, h: BOX.h + 0.36 }, face = drawing(1024, Math.round(1024 * LID.h / LID.w)), tint = paper("#49a6ea"), print = paper("#ffffff", face.t);
  const lid = new Group(), top = add(sheet(round(LID.w, LID.h, 0.5), 0.15, LID.w, LID.h, 0.04), [print, tint], lid); top.position.y = BOX.t - 0.02;
  add(sheet(ring(LID.w, LID.h, 0.5, 0.15), BOX.t - 0.1, 1, 1, 0), tint, lid).position.y = 0.1; all.add(lid);

  // ---- The frame with its pieces ----
  const bed = drawing(900, 900), white = drawing(1020, 1170), puzzle = new Group(); all.add(puzzle);
  const under = add(sheet(round(FRAME.w, FRAME.h, 2), BASE, 1, 1, 0.02), paper("#ffffff"), puzzle); under.position.set(0, FLOOR, FRAME.z);
  const hole = round(FRAME.w, FRAME.h, 2), cut = round(15.1, 15.1, 0.8, Path); cut.curves.forEach((c) => ["v0", "v1", "v2"].forEach((k) => { if (c[k]) c[k].y += FRAME.z; })); cut.currentPoint.y += FRAME.z; hole.holes.push(cut);
  add(sheet(hole, RIM, FRAME.w, FRAME.h, 0.04), [paper("#ffffff", white.t), paper("#ffffff")], puzzle).position.set(0, LEVEL, FRAME.z);
  const ground = add(new PlaneGeometry(15.1, 15.1).rotateX(-Math.PI / 2), paper("#ffffff", bed.t), puzzle); ground.position.y = LEVEL + 0.005;
  const points = cuts.map((d) => [...d.matchAll(/[ML]([\d.-]+) ([\d.-]+)/g)].map((m) => [+m[1], +m[2]]));
  bed.x.fillStyle = "#fff3e4"; bed.x.fillRect(0, 0, 900, 900); bed.x.strokeStyle = "#dcb98f"; bed.x.lineWidth = 3; bed.x.setLineDash([9, 8]);
  bed.x.save(); bed.x.setLineDash([]); bed.x.lineWidth = 26; bed.x.strokeStyle = "#c9a47a"; bed.x.globalAlpha = 0.16; for (const w of [30, 18, 8]) { bed.x.lineWidth = w; bed.x.strokeRect(0, 0, 900, 900); } bed.x.restore();
  for (const p of points) { bed.x.beginPath(); p.forEach(([a, b], i) => bed.x[i ? "lineTo" : "moveTo"]((a + 0.5) * 900 / 151, (b + 0.5) * 900 / 151)); bed.x.closePath(); bed.x.stroke(); }
  const picture = drawing(900, 900), front = paper("#ffffff", picture.t), side = paper("#fffaf0");
  const pieces = points.map((p, i) => {
    const mid = [((i % 3) + 0.5) * 5 - 7.5, ((i / 3 | 0) + 0.5) * 5 - 7.5], flat = p.map(([a, b]) => new Vector2(a / 10 - 7.5, 7.5 - b / 10)), g = sheet(new Shape(flat), PIECE, 15, 15, 0.035);
    g.translate(-mid[0], 0, -mid[1]);
    const m = add(g, [front, side], puzzle); m.position.set(mid[0], LEVEL, mid[1]); m.userData = { i, mid, home: true };
    const glow = new Mesh(new ShapeGeometry(new Shape(flat)).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: "#ffd23e", transparent: true, opacity: 0 })); glow.position.y = LEVEL + 0.012; glow.visible = false; puzzle.add(glow); m.userData.glow = glow;
    return m;
  });

  const under1 = shade(BOX.w, BOX.h, 0.5, 0.7, 0.5); under1.position.set(0.35, 0.004, FRAME.z + 0.35);
  const lidShade = shade(LID.w, LID.h, 0.5, 1.6, 0.42), pieceShade = pieces.map(() => shade(5.2, 5.2, 1, 0.35, 0.5));
  // Every shadow lies under its own thing, wider and paler the higher that thing is.
  function shadows() {
    const y = Math.max(0, lid.position.y), tilt = Math.cos(lid.rotation.x); lidShade.visible = lid.visible && (y > 0.05); lidShade.position.set(0.2 + y * 0.12, 0.006, lid.position.z + y * 0.1); lidShade.scale.set(1 + y * 0.012, 1, Math.max(0.12, tilt)); lidShade.material.opacity = Math.max(0, 1 - y / 22);
    pieces.forEach((m, i) => { const q = pieceShade[i], { x, z } = m.position, on = Math.abs(x) < BOX.w / 2 && Math.abs(z - FRAME.z) < BOX.h / 2, low = on ? LEVEL + RIM + 0.02 : 0.008, h = Math.max(0, m.position.y - low);
      q.visible = !(m.userData.home && h < 0.05); q.position.set(x + 0.1 + h * 0.18, low, z + 0.12 + h * 0.14); q.rotation.y = m.rotation.y; q.scale.setScalar(1 + h * 0.05); q.material.opacity = Math.max(0.15, 1 - h / 7); });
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
  const VIEWS = { closed: { az: 0.5, up: 0.86, box: [-9.4, 9.4, 0, 1.4, -9.2, 11.7] }, open: { az: 0, up: 0.98, box: [-9.4, 9.4, 0, 19.6, -16.5, 11.7] }, play: { az: 0, up: 1.16, box: [-16.3, 16.3, 0, 1.2, -12, 18.2] } };
  let view = "closed", eye = { ...VIEWS.closed }, from = eye, blend = 1;
  const target = new Vector3(), v = new Vector3();
  function look() {
    camera.clearViewOffset(); const b = eye.box, cx = (b[0] + b[1]) / 2, cz = (b[4] + b[5]) / 2; target.set(cx, b[2] + (b[3] - b[2]) * 0.4, cz);
    const dir = v.set(Math.sin(eye.az) * Math.cos(eye.up), Math.sin(eye.up), Math.cos(eye.az) * Math.cos(eye.up)).clone();
    const fits = (d) => { camera.position.copy(target).addScaledVector(dir, d); camera.lookAt(target); camera.updateMatrixWorld(); let lo = [9, 9], hi = [-9, -9];
      for (const x of [b[0], b[1]]) for (const y of [b[2], b[3]]) for (const z of [b[4], b[5]]) { v.set(x, y, z).project(camera); lo = [Math.min(lo[0], v.x), Math.min(lo[1], v.y)]; hi = [Math.max(hi[0], v.x), Math.max(hi[1], v.y)]; }
      return [lo, hi]; };
    let near = 20, far = 200; for (let i = 0; i < 14; i++) { const d = (near + far) / 2, [lo, hi] = fits(d); (hi[0] - lo[0] < 1.9 && hi[1] - lo[1] < 1.9) ? (far = d) : (near = d); }
    const [lo, hi] = fits(far); camera.setViewOffset(canvas.width, canvas.height, (lo[0] + hi[0]) / 4 * canvas.width, -(lo[1] + hi[1]) / 4 * canvas.height, canvas.width, canvas.height); camera.updateProjectionMatrix();
  }
  const go = (name, ms = 900) => { view = name; from = { az: eye.az, up: eye.up, box: [...eye.box] }; const to = VIEWS[name]; return move(ms, (k) => { const q = ease(k); eye = { az: from.az + (to.az - from.az) * q, up: from.up + (to.up - from.up) * q, box: from.box.map((n, i) => n + (to.box[i] - n) * q) }; }, 0, "eye"); };

  // ---- The lid ----
  const SHUT = [0, 0, FRAME.z, 0]; let opened = false;
  const putLid = ([x, y, z, r]) => { lid.position.set(x, y, z); lid.rotation.x = r; }; putLid(SHUT);
  // The lid leans on its lower edge behind the tray, so that its picture still shows.
  const leaning = (r) => { const h = LID.h / 2; return [0, h * Math.sin(r) + 0.05, -11.4 - h * Math.cos(r) * 0.55, r]; };
  const AWAY = [0, 26, -52, 0.7]; // Out of sight while the pieces lie around the box.
  function putAt(b, high = 7) {
    const a = [lid.position.x, lid.position.y, lid.position.z, lid.rotation.x];
    return move(1000, (k) => { const q = ease(k), up = Math.sin(Math.PI * k) * high; putLid(a.map((n, i) => n + (b[i] - n) * q + (i === 1 ? up : 0))); lid.visible = !(k === 1 && b === AWAY); }, 0, "lid");
  }
  const turnLid = (open) => { opened = open; return putAt(open ? leaning(1.12) : SHUT); };

  // ---- Playing ----
  // Nine places around the box where pieces wait.
  const SPOTS = [[-13, -7], [-13, 0], [-13, 7], [13, -7], [13, 0], [13, 7], [-7.6, 15], [0, 15.4], [7.6, 15]];
  const inBox = (x, z) => Math.abs(x) < BOX.w / 2 + 2.6 && z > FRAME.z - BOX.h / 2 - 2.6 && z < FRAME.z + BOX.h / 2 + 2.6;
  const rest = (m, x, z) => { let y = inBox(x, z) ? BOX.t + 0.02 : 0.01; for (const o of pieces) if (o !== m && !o.userData.home && Math.hypot(o.position.x - x, o.position.z - z) < 5) y = Math.max(y, o.position.y + PIECE + 0.01); return y; };
  function hop(m, to, high, ms, wait) { const a = [m.position.x, m.position.y, m.position.z, m.rotation.y]; return move(ms, (k) => { const q = out(k); m.position.set(a[0] + (to[0] - a[0]) * q, a[1] + (to[1] - a[1]) * k + Math.sin(Math.PI * k) * high, a[2] + (to[2] - a[2]) * q); m.rotation.y = a[3] + (to[3] - a[3]) * q; }, wait, m); }
  const left = () => pieces.filter((m) => !m.userData.home).length;
  const homeOf = (m) => [m.userData.mid[0], LEVEL, m.userData.mid[1], 0];
  async function mix() {
    opened = true; putAt(AWAY); go("play", 1000); const spots = SPOTS.map((s) => [s, Math.random()]).sort((a, b) => a[1] - b[1]).map((s) => s[0]);
    pieces.forEach((m) => { m.userData.home = false; }); onMove();
    await Promise.all(pieces.map((m, i) => hop(m, [spots[i][0] + Math.random() - 0.5, 0.01, spots[i][1] + Math.random() - 0.5, (Math.random() - 0.5) * 0.9], 6, 620, i * 70)));
  }
  async function solve() {
    const away = pieces.filter((m) => !m.userData.home); away.forEach((m) => { m.userData.home = true; }); onMove();
    await Promise.all(away.map((m, i) => hop(m, homeOf(m), 4, 480, i * 60))); await joy();
  }
  async function shut() { if (left()) { pieces.filter((m) => !m.userData.home).forEach((m) => { m.userData.home = true; hop(m, homeOf(m), 4, 420); }); onMove(); await move(460, () => {}); } go("closed", 1100); await turnLid(false); }
  async function open() { go("open"); await turnLid(true); }
  const joy = () => { putAt(leaning(1.12)); if (!calm()) { go("open", 1000); return move(700, (k) => { puzzle.position.y = Math.sin(Math.PI * k) * 1.6; puzzle.rotation.z = Math.sin(k * Math.PI * 2) * 0.05; }, 200); } go("open"); return Promise.resolve(); };

  // Drag a piece to move it; drag anywhere else to look around. A tap on a piece shows where it belongs.
  const ray = new Raycaster(), at = new Vector2(), lift = new Plane(new Vector3(0, 1, 0), -2.4), hit = new Vector3(); let held, grip, turning;
  const aim = (e) => { const r = canvas.getBoundingClientRect(); at.set((e.clientX - r.x) / r.width * 2 - 1, 1 - (e.clientY - r.y) / r.height * 2); ray.setFromCamera(at, camera); };
  const pick = (e) => { aim(e); return ray.intersectObjects(pieces.filter((m) => !m.userData.home))[0]?.object; };
  canvas.addEventListener("pointerdown", (e) => {
    if (e.button) return; const m = pick(e); canvas.setPointerCapture(e.pointerId);
    if (m) { held = m; aim(e); ray.ray.intersectPlane(lift, hit); grip = { x: m.position.x - hit.x, z: m.position.z - hit.z, far: 0, x0: e.clientX, y0: e.clientY }; e.preventDefault(); for (const q of moves) if (q.tag === m) { moves.delete(q); q.done(); } }
    else turning = { x: e.clientX, y: e.clientY, az: eye.az, up: eye.up };
  });
  canvas.addEventListener("pointermove", (e) => {
    if (held) { grip.far = Math.max(grip.far, Math.hypot(e.clientX - grip.x0, e.clientY - grip.y0)); aim(e); if (!ray.ray.intersectPlane(lift, hit)) return; const b = VIEWS.play.box, lim = (n, a, z) => Math.max(a, Math.min(z, n));
      grip.x *= 0.9; grip.z *= 0.9; held.position.set(lim(hit.x + grip.x, b[0] + 2.4, b[1] - 2.4), 2.4, lim(hit.z + grip.z, b[4] + 2, b[5] - 2)); held.rotation.y *= 0.9; draw(); return; }
    if (turning) { for (const q of moves) if (q.tag === "eye") { moves.delete(q); q.done(); eye.box = [...VIEWS[view].box]; }
      eye.az = Math.max(-1.25, Math.min(1.25, turning.az - (e.clientX - turning.x) * 0.0085)); eye.up = Math.max(0.35, Math.min(1.45, turning.up + (e.clientY - turning.y) * 0.006)); draw(); return; }
    canvas.style.cursor = pick(e) ? "grab" : "move";
  });
  const drop = () => {
    turning = null; if (!held) return; const m = held, [x, z] = [m.position.x, m.position.z], [hx, hz] = m.userData.mid; held = null;
    if (Math.hypot(x - hx, z - hz) < 1.9) { m.userData.home = true; hop(m, homeOf(m), 0.6, 200); onMove(); const last = !left(); onHome(m.userData.i, last); if (last) setTimeout(joy, 220); return; }
    hop(m, [x, rest(m, x, z), z, m.rotation.y], 0, 160);
    if (grip.far < 7) { const g = m.userData.glow; g.visible = true; move(1500, (k) => { g.material.opacity = Math.sin(Math.PI * Math.min(1, k * 1.0)) * 0.95; if (k >= 1) g.visible = false; }, 0, g); if (!calm()) hop(m, [x, rest(m, x, z), z, m.rotation.y], 2.2, 380); else { g.material.opacity = 0.9; g.visible = true; draw(); setTimeout(() => { g.visible = false; draw(); }, 1500); } }
  };
  canvas.addEventListener("pointerup", drop); canvas.addEventListener("pointercancel", drop);

  // ---- What is printed on it ----
  let turn = 0;
  /** art: { word, src, number, color, names: [[lang, name], ...] } */
  async function dress({ word, src, number, color, names }) {
    const me = ++turn, img = new Image(); img.src = src;
    await Promise.all([img.decode(), document.fonts.load("600 40px Fredoka", "Tingle"), document.fonts.load("800 40px Nunito", "Tiếng Việt")]); if (me !== turn) return;
    picture.x.drawImage(img, 0, 0, 900, 900); picture.t.needsUpdate = true;
    const line = (x, text, font, size, max, cx, cy, fill) => { x.font = `${font.replace("$", size)}`; x.textAlign = "center"; x.fillStyle = fill; const k = Math.min(1, max / x.measureText(text).width); x.save(); x.translate(cx, cy); x.scale(k, k); x.fillText(text, 0, 0); x.restore(); };
    const w = white.x; w.fillStyle = "#fff"; w.fillRect(0, 0, 1020, 1170); line(w, word, "600 $px Fredoka, sans-serif", 98, 800, 510, 1068, INK); names.forEach(([, n], i) => line(w, n, "800 $px Nunito, sans-serif", 48, 290, 210 + i * 300, 1130, WORD)); white.t.needsUpdate = true;
    const { x, c } = face, W = c.width, H = c.height; x.fillStyle = color; x.fillRect(0, 0, W, H); x.fillStyle = "#ffffff30"; x.beginPath(); x.arc(W * 0.95, H * 0.02, W * 0.33, 0, 7); x.fill(); x.beginPath(); x.arc(W * 0.02, H * 0.98, W * 0.28, 0, 7); x.fill();
    x.fillStyle = "#0f4f73"; x.font = "600 138px Fredoka, sans-serif"; x.textAlign = "left"; x.fillText("Tingle", 84, 176); x.fillStyle = "#fff"; x.beginPath(); x.arc(W - 142, 130, 70, 0, 7); x.fill(); line(x, String(number), "600 $px Fredoka, sans-serif", 86, 104, W - 142, 161, "#0f4f73");
    const s = 740, l = (W - s) / 2, t = 228; x.fillStyle = "#fff"; x.beginPath(); x.roundRect(l - 16, t - 16, s + 32, s + 32, 62); x.fill(); x.save(); x.beginPath(); x.roundRect(l, t, s, s, 48); x.clip(); x.drawImage(img, l, t, s, s); x.restore();
    line(x, word, "600 $px Fredoka, sans-serif", 104, 760, W / 2, H - 84, INK); line(x, names.map((n) => n[1]).join("   "), "800 $px Nunito, sans-serif", 40, 820, W / 2, H - 28, "#0f4f73"); face.t.needsUpdate = true; tint.color.set(color); draw();
  }
  function size() { const r = canvas.getBoundingClientRect(); if (!r.width) return; const p = Math.min(2, devicePixelRatio || 1); renderer.setPixelRatio(p); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); draw(); }
  new ResizeObserver(size).observe(canvas); size();
  if (!calm()) { eye = { ...VIEWS.closed, az: 1.15, box: [...VIEWS.closed.box] }; go("closed", 1500); }
  return { dress, open, shut, mix, solve, left, get opened() { return opened; }, debug: { pieces, camera } };
}
