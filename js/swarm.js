// The swarm: small zellige tiles that rebuild themselves into a shape for each section.
import * as T from '../vendor/three.js';

const TAU = Math.PI * 2, R = Math.random;
// Colour slots: 0 main, 1 lemon, 2 sky, 3 green, 4 deep
const THEMES = {
  blue: ['#ffffff', '#ffd92e', '#86b6ff', '#17c79c', '#5b4cff'],
  white: ['#2a1bd0', '#ffc400', '#5f93ff', '#0fa883', '#150a78']
};

export function starShape(r = 1, inner = 0.765) {
  const s = new T.Shape();
  for (let i = 0; i < 16; i++) {
    const a = i * TAU / 16 + TAU / 16, q = i % 2 ? r : r * inner;
    s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q);
  }
  s.closePath();
  return s;
}

// ---- shapes. Each fills out[i] = {x,y,z,c,s}; an optional tick(i,t,p) animates it.
const P = (x, y, z = 0, c = 0, s = 1) => ({ x, y, z, c, s });
const ball = (cx, cy, cz, r) => { const u = R() * 2 - 1, a = R() * TAU, q = Math.sqrt(1 - u * u) * r; return [cx + q * Math.cos(a), cy + u * r, cz + q * Math.sin(a)]; };

function rosette(n) {
  // Square grid clipped to an eight-point star, coloured in rings like a mosaic.
  const S = 2.75, inStar = (x, y, k) => { x /= k; y /= k; const d = Math.SQRT1_2; return (Math.abs(x) < d && Math.abs(y) < d) || Math.abs(x) + Math.abs(y) < 1; };
  const area = S * S * 2 * 1.17, g = Math.sqrt(area / n), pts = [];
  for (let x = -Math.ceil(S / g); x <= S / g; x++) for (let y = -Math.ceil(S / g); y <= S / g; y++) {
    const X = x * g, Y = y * g;
    if (!inStar(X, Y, S)) continue;
    let k = 1; while (k > 0.1 && inStar(X, Y, S * (k - 0.1))) k -= 0.1;
    const ring = Math.round(k * 10);
    const c = [1, 1, 0, 2, 0, 4, 0, 3, 0, 4, 0][ring] ?? 0;
    pts.push(P(X, Y, (1 - k) * 0.5, c, g / 0.21));
  }
  return { pts, tick: (p, t, o) => { const d = Math.hypot(p.x, p.y); o.z += Math.sin(d * 2.4 - t * 1.5) * 0.13; }, sway: 0.32 };
}
function path(n) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const k = i / n, a = k * TAU * 2.1, r = 1.7 - k * 0.7, w = (R() - 0.5) * 0.6;
    const stop = Math.abs((k * 6) % 1 - 0.5) < 0.05;
    pts.push(P(Math.cos(a) * (r + w), k * 5 - 2.5 + (stop ? 0.18 : 0), Math.sin(a) * (r + w), stop ? 1 : k > 0.66 ? 0 : k > 0.33 ? 2 : 4, stop ? 1.25 : 0.95));
  }
  return { pts, spin: 0.16 };
}
function docs(n) {
  const pts = [], lens = Math.floor(n * 0.2);
  const row = 17, col = 14;
  while (pts.length < n - lens) {
    const page = pts.length % 3, i = Math.floor(pts.length / 3), x = i % col, y = Math.floor(i / col) % row, dup = Math.floor(i / (col * row));
    const gap = y % 4 === 3 || (y % 4 === 2 && x > 8);
    const hit = page === 0 && y >= 8 && y <= 9 && x > 2 && x < 10;
    pts.push(P(-1.75 + x * 0.225 + page * 0.42 - 0.2, 1.9 - y * 0.235 + page * 0.28, -page * 0.75 - dup * 0.08, hit ? 1 : page === 0 ? 0 : page === 1 ? 2 : 4, gap && page === 0 ? 0.12 : 0.92));
  }
  for (let i = 0; i < lens; i++) {
    if (i < lens * 0.74) { const a = R() * TAU, r = 1.12 + (R() - 0.5) * 0.16; pts.push(P(0.75 + Math.cos(a) * r, -0.35 + Math.sin(a) * r, 0.95, 3, 0.9)); }
    else { const k = R(); pts.push(P(1.55 + k * 1.05, -1.15 - k * 1.05, 0.95 + (R() - 0.5) * 0.1, 3, 1.15)); }
  }
  return { pts, tick: (p, t, o) => { if (p.c === 3) { o.x += Math.cos(t * 0.8) * 0.35 - 0.2; o.y += Math.sin(t * 0.8) * 0.3; } }, sway: 0.38, dx: -0.45 };
}
function council(n) {
  const pts = [], c5 = [0, 2, 3, 4, 1];
  for (let i = 0; i < n; i++) {
    const g = i % 7;
    if (g < 5) { const a = g * TAU / 5 + TAU / 4, b = ball(Math.cos(a) * 1.95, Math.sin(a) * 1.95, 0, 0.62); pts.push({ ...P(...b, c5[g]), g }); }
    else if (g === 5) { const e = Math.floor(R() * 10), A = e % 5, B = (A + 1 + Math.floor(e / 5)) % 5, k = R(); const p = q => [Math.cos(q * TAU / 5 + TAU / 4) * 1.95, Math.sin(q * TAU / 5 + TAU / 4) * 1.95], u = p(A), v = p(B); pts.push({ ...P(0, 0, 0, 0, 0.45), g, u, v, k }); }
    else { const b = ball(0, 0, 0, 0.42); pts.push({ ...P(...b, 1, 0.9), g }); }
  }
  return { pts, tick: (p, t, o) => {
    if (p.g < 5) { const s = Math.max(0, Math.sin(t * 1.3 - p.g * 1.25)) * 0.16; o.x *= 1 + s; o.y *= 1 + s; }
    else if (p.g === 5) { const k = (p.k + t * 0.12) % 1; o.snap = k < 0.02; o.x = p.u[0] + (p.v[0] - p.u[0]) * k; o.y = p.u[1] + (p.v[1] - p.u[1]) * k; }
  }, sway: 0.5 };
}
function streams(n) {
  const pts = [];
  for (let i = 0; i < n; i++) pts.push({ ...P(0, 0, 0, i % 23 === 0 ? 1 : i % 2 ? 0 : 3, i % 23 === 0 ? 1.5 : 0.95), k: R(), side: i % 2 ? 1 : -1, w: R() - 0.5, v: R() - 0.5 });
  return { pts, tick: (p, t, o) => {
    // one source, split in two engines, joined again on the display
    const k = (p.k + t * 0.07) % 1, m = Math.sin(Math.PI * Math.min(1, Math.max(0, (k - 0.16) / 0.68)));
    const e = Math.pow(m, 0.55);
    o.y = 2.75 - k * 5.5; o.x = p.side * e * 1.45 + p.w * (0.42 + e * 0.5); o.z = p.v * 0.7; o.snap = k < 0.012; o.s *= Math.min(1, k * 14, (1 - k) * 14);
  }, sway: 0.45 };
}
function stations(n) {
  const st = [...Array(12)].map((_, i) => { const y = 1 - (i + 0.5) / 6, a = i * 2.399, r = Math.sqrt(1 - y * y); return [Math.cos(a) * r * 2.2, y * 2.2, Math.sin(a) * r * 2.2]; });
  const ed = []; st.forEach((a, i) => st.map((b, j) => [Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), j]).sort((x, y) => x[0] - y[0]).slice(1, 4).forEach(([, j]) => ed.push([i, j])));
  const pts = [];
  for (let i = 0; i < n; i++) {
    if (i % 5 < 3) { const g = i % 12; pts.push({ ...P(...ball(...st[g], 0.36 + (g % 3) * 0.07), g === 4 ? 1 : [0, 2, 3][g % 3], 0.9), g }); }
    else { const [a, b] = ed[i % ed.length], k = R(); pts.push({ ...P(0, 0, 0, 0, 0.42), e: [st[a], st[b]], k }); }
  }
  return { pts, tick: (p, t, o) => { if (p.e) { const k = (p.k + t * 0.1) % 1, [a, b] = p.e; o.snap = k < 0.02; o.x = a[0] + (b[0] - a[0]) * k; o.y = a[1] + (b[1] - a[1]) * k; o.z = a[2] + (b[2] - a[2]) * k; } else if (p.g === 4) o.s *= 1 + 0.35 * Math.sin(t * 4); }, spin: 0.22 };
}
function racks(n) {
  // Five nodes: uneven stacks slowly level out, then tip over again.
  const un = [1.7, 0.55, 1.25, 0.4, 1.1], per = Math.floor(n / 5), pts = [], side = 5;
  for (let i = 0; i < n; i++) {
    const g = i % 5, j = Math.floor(i / 5), x = j % side, z = Math.floor(j / side) % side, y = Math.floor(j / 25), H = Math.ceil(per / 25);
    pts.push({ ...P((g - 2) * 1.12 + (x - 2) * 0.185, 0, (z - 2) * 0.185, [0, 2, 3, 4, 0][(y + g) % 5], 0.88), g, h: y / H });
  }
  return { pts, tick: (p, t, o) => { const m = 0.5 + 0.5 * Math.cos(t * 0.55), e = m * m * (3 - 2 * m), H = 3.3 * (un[p.g] * e + (1 - e)); o.y = -2 + p.h * H; if (e < 0.06 && p.h > 0.9) o.c = 1; }, sway: 0.55, tilt: 0.3 };
}
function plate(n) {
  const pts = [], food = [[-0.75, 0.45, 0.62, 1], [0.7, 0.55, 0.55, 3], [0.15, -0.75, 0.7, 2], [-0.85, -0.65, 0.35, 0]];
  for (let i = 0; i < n; i++) {
    const g = i % 10;
    if (g < 4) { const a = R() * TAU, r = 1.95 + Math.floor(R() * 3) * 0.17; pts.push(P(Math.cos(a) * r, Math.sin(a) * r, (r - 2) * 0.7, 0, 0.9)); }
    else if (g < 8) { const f = food[g - 4], b = ball(f[0], f[1], 0.25, f[2] * Math.cbrt(R())); pts.push(P(b[0], b[1], Math.abs(b[2]), f[3], 0.95)); }
    else { // detection boxes: corners only
      const f = food[i % 3], q = f[2] + 0.2, sx = R() < 0.5 ? -1 : 1, sy = R() < 0.5 ? -1 : 1, k = R() * 0.38;
      const h = R() < 0.5; pts.push({ ...P(f[0] + sx * (q - (h ? k : 0)), f[1] + sy * (q - (h ? 0 : k)), 1.05, 4, 0.62), box: 1 }); }
  }
  return { pts, tick: (p, t, o) => { if (p.box) o.z += Math.sin(t * 2) * 0.1; }, sway: 0.4, tilt: 0.25 };
}
function eeg(n) {
  const L = 8, pts = [];
  for (let i = 0; i < n; i++) { const l = i % L, k = Math.floor(i / L) / Math.floor(n / L); pts.push({ ...P(k * 6 - 3, 2.1 - l * 0.6, 0, l === 3 ? 1 : [0, 2, 3, 0][l % 4], 0.75), l }); }
  return { pts, tick: (p, t, o) => { const x = p.x * 2 + t * 1.6; let y = Math.sin(x * 1.7 + p.l) * 0.1 + Math.sin(x * 4.3 + p.l * 2) * 0.06; if (p.l === 3) { const s = ((x % 5) + 5) % 5; if (s < 0.9) y += Math.sin(s * 14) * 0.42; } o.y += y; }, sway: 0.35 };
}
function field(n) {
  const pts = [];
  for (let i = 0; i < n; i++) pts.push({ ...P((R() - 0.5) * 24, (R() - 0.5) * 14, -7 - R() * 7, 4, 0.3 + R() * 0.5), q: R() * TAU });
  return { pts, tick: (p, t, o) => { o.y += Math.sin(t * 0.3 + p.q) * 0.3; }, wide: 1, sway: 0.05 };
}
function glyph(n, text, font, width, colors) {
  const c = document.createElement('canvas'); c.width = 900; c.height = 620;
  const g = c.getContext('2d', { willReadFrequently: true }); g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 450, 310);
  const d = g.getImageData(0, 0, 900, 620).data, on = (x, y) => d[(Math.round(y) * 900 + Math.round(x)) * 4 + 3] > 120;
  let area = 0, x0 = 900, x1 = 0, y0 = 620, y1 = 0;
  for (let y = 0; y < 620; y += 2) for (let x = 0; x < 900; x += 2) if (on(x, y)) { area += 4; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const st = Math.sqrt(area / n), k = Math.min(width / (x1 - x0), 4.6 / (y1 - y0)), pts = [];
  for (let y = y0; y <= y1; y += st) for (let x = x0; x <= x1; x += st) if (on(x, y)) pts.push(P((x - (x0 + x1) / 2) * k, -(y - (y0 + y1) / 2) * k, 0, colors[Math.floor((y - y0) / (y1 - y0) * colors.length * 0.999)], st * k / 0.2));
  return { pts, tick: (p, t, o) => { o.z += Math.sin(p.x * 1.4 + t * 1.4) * 0.14; }, sway: 0.28 };
}

const MAKE = {
  star: rosette, portfolio: rosette, path, docusearch: docs, recrutement: council, kafka: streams, air: stations, hdfs: racks, nutrivision: plate, eeg, field,
  ask: n => glyph(n, '?', '800 560px Anybody', 3.4, [1, 0, 0, 2]),
  name: n => glyph(n, 'سهيل', '700 380px "Reem Kufi"', 5.2, [0, 0, 1, 2])
};

export function createSwarm(canvas, still) {
  const small = innerWidth < 760, N = small ? 700 : 1500;
  const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  gl.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
  gl.toneMapping = T.NeutralToneMapping;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(35, 1, 0.1, 60); cam.position.z = 12;
  const pm = new T.PMREMGenerator(gl); scene.environment = pm.fromScene(new T.RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.32;
  const sun = new T.DirectionalLight('#fff', 2.5); sun.position.set(-4, 6, 8); scene.add(sun, new T.HemisphereLight('#fff', '#4030e0', 0.75));
  const geo = new T.ExtrudeGeometry(starShape(0.102), { depth: 0.045, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1 }); geo.center();
  const mat = new T.MeshStandardMaterial({ roughness: 0.28, metalness: 0.05 });
  const mesh = new T.InstancedMesh(geo, mat, N); mesh.instanceMatrix.setUsage(T.DynamicDrawUsage); mesh.frustumCulled = false;
  const grp = new T.Group(); grp.add(mesh); scene.add(grp);

  let pal = THEMES.blue.map(c => new T.Color(c));
  const col = [...Array(N)].map(() => new T.Color('#fff'));
  const pos = new Float32Array(N * 3), vel = new Float32Array(N * 3), rot = new Float32Array(N * 3), sc = new Float32Array(N), kick = new Float32Array(N);
  for (let i = 0; i < N; i++) { const a = R() * TAU, r = 3 + R() * 2; pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = Math.sin(a) * r; pos[i * 3 + 2] = -4 - R() * 8; sc[i] = 0; }
  const cache = {}, order = [...Array(N).keys()].sort(() => R() - 0.5);
  let shape, name, since = 0, layout = { x: 0, y: 0, s: 1 }, W = 1, H = 1, hw = 1;
  const get = n => { if (!cache[n]) { const s = MAKE[n](N); if (s.pts.length > N) s.pts = s.pts.map(p => [R(), p]).sort((a, b) => a[0] - b[0]).slice(0, N).map(p => p[1]); cache[n] = s; } return cache[n]; };

  function place() {
    hw = Math.tan(17.5 * Math.PI / 180) * 12 * W / H;
    if (shape?.wide) layout = { x: 0, y: 0, s: 1 };
    else if (matchMedia('(max-width:640px),(max-width:899px) and (max-aspect-ratio:6/5)').matches) layout = { x: 0, y: 2.05, s: Math.min(0.46, hw * 0.86 / 2.9) };
    else layout = { x: hw * (name === 'star' ? 0.54 : 0.52), y: name === 'star' ? 0 : -0.1, s: Math.min(name === 'star' ? 1.12 : 1, hw * 0.5 / (name === 'star' ? 2.95 : 3.3)) };
  }
  function shift() { if (shape?.dx) layout.x += shape.dx * layout.s; }
  function resize() { W = innerWidth; H = innerHeight; gl.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); place(); shift(); if (still) frame(); }
  function set(n) { if (n === name || !MAKE[n]) return; const first = !name; name = n; shape = get(n); since = 0; place(); shift(); if (first) { grp.position.set(layout.x, layout.y, 0); grp.scale.setScalar(layout.s); } for (let i = 0; i < N; i++) kick[i] = R() * 0.55; if (still) for (let k = 0; k < 2; k++) frame(); }
  function theme(n) { pal = THEMES[n].map(c => new T.Color(c)); if (still) frame(); }

  const mouse = { x: 9, y: 9, tx: 9, ty: 9, on: false };
  addEventListener('pointermove', e => { mouse.on = e.pointerType !== 'touch'; mouse.tx = e.clientX / W * 2 - 1; mouse.ty = 1 - e.clientY / H * 2; }, { passive: true });
  const dummy = new T.Object3D(), o = { x: 0, y: 0, z: 0, s: 1, c: 0 }, m3 = new T.Vector3();
  let t = 0, last = 0, raf = 0, slow = 0;
  function frame(now = 0) {
    const gap = Math.min(0.5, (now - last) / 1000 || 0.016), steps = still ? 1 : Math.ceil(gap / 0.034), dt = still ? 1 : gap / steps; last = now; if (!still) { t += gap; since += gap; slow = gap > 0.03 ? slow + 1 : 0; if (slow === 40 && gl.getPixelRatio() > 1) { gl.setPixelRatio(1); gl.setSize(W, H, false); } }
    if (!shape) return;
    mouse.x += (mouse.tx - mouse.x) * 0.12; mouse.y += (mouse.ty - mouse.y) * 0.12;
    const e = still ? 1 : 1 - Math.pow(0.03, gap);
    grp.position.x += (layout.x - grp.position.x) * e; grp.position.y += (layout.y - grp.position.y) * e;
    grp.scale.setScalar(grp.scale.x + (layout.s - grp.scale.x) * e);
    const mx = mouse.on ? Math.max(-1, Math.min(1, mouse.x)) : 0, my = mouse.on ? Math.max(-1, Math.min(1, mouse.y)) : 0;
    const ry = shape.spin ? t * shape.spin : Math.sin(t * 0.35) * (shape.sway || 0.2) + mx * 0.18, rx = (shape.tilt || 0) + Math.sin(t * 0.27) * 0.08 - my * 0.12;
    let d = ry - grp.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); grp.rotation.y += d * e; grp.rotation.x += (rx - grp.rotation.x) * e;
    grp.updateMatrixWorld();
    m3.set(mouse.x * hw, mouse.y * hw * H / W, 0); grp.worldToLocal(m3);
    const pts = shape.pts, M = pts.length, push = mouse.on && !shape.wide;
    for (let j = 0; j < N; j++) {
      const i = order[j], a = i * 3, extra = j >= M, p = pts[j % M];
      o.x = p.x; o.y = p.y; o.z = p.z; o.s = extra ? 0 : p.s; o.c = p.c; o.snap = false;
      shape.tick?.(p, t, o); if (extra) o.s = 0;
      if (still) { pos[a] = o.x; pos[a + 1] = o.y; pos[a + 2] = o.z; sc[i] = o.s; col[i].copy(pal[o.c]); }
      else {
        if (o.snap && since > 2.5) { pos[a] = o.x; pos[a + 1] = o.y; pos[a + 2] = o.z; vel[a] = vel[a + 1] = vel[a + 2] = 0; }
        for (let q = 0; q < steps; q++) {
        const go = since > kick[i], k = go ? 34 : 3, f = Math.pow(go ? 0.0009 : 0.05, dt);
        let fx = 0, fy = 0, fz = 0;
        if (push) { const qx = pos[a] - m3.x, qy = pos[a + 1] - m3.y, q = qx * qx + qy * qy; if (q < 0.75) { const w = (0.75 - q) * 46, l = Math.sqrt(q) || 0.01; fx = qx / l * w; fy = qy / l * w; fz = w * 0.9; } }
        // arc: tiles swing around the centre while they travel
        const dx = o.x - pos[a], dy = o.y - pos[a + 1], dz = o.z - pos[a + 2], far = Math.min(1, Math.hypot(dx, dy) * 0.35);
        vel[a] = (vel[a] + (dx * k - dy * far * 14 + fx) * dt) * f; vel[a + 1] = (vel[a + 1] + (dy * k + dx * far * 14 + fy) * dt) * f; vel[a + 2] = (vel[a + 2] + (dz * k + fz) * dt) * f;
        pos[a] += vel[a] * dt; pos[a + 1] += vel[a + 1] * dt; pos[a + 2] += vel[a + 2] * dt;
        }
        sc[i] += (o.s - sc[i]) * Math.min(1, gap * 5); col[i].lerp(pal[o.c], Math.min(1, gap * 4));
        rot[a] = vel[a + 1] * 0.45; rot[a + 1] = -vel[a] * 0.45; rot[a + 2] = vel[a] * 0.12;
      }
      dummy.position.set(pos[a], pos[a + 1], pos[a + 2]); dummy.rotation.set(rot[a], rot[a + 1], rot[a + 2]); dummy.scale.setScalar(Math.max(0.0001, sc[i]));
      dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix); mesh.setColorAt(i, col[i]);
    }
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true;
    gl.render(scene, cam);
  }
  const loop = n => { raf = requestAnimationFrame(loop); frame(n); };
  addEventListener('resize', resize); resize();
  if (!still) { loop(0); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); if (!document.hidden) { last = performance.now(); loop(last); } }); }
  return { set, theme };
}
