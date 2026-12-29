// Najm, the enamel star who shows visitors around.
import * as T from '../vendor/three.js';

export function createGuide(canvas, still) {
  const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.setSize(168, 168, false);
  gl.toneMapping = T.NeutralToneMapping;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.1, 30); cam.position.z = 6.4;
  scene.environment = new T.PMREMGenerator(gl).fromScene(new T.RoomEnvironment(), 0.02).texture; scene.environmentIntensity = 0.38;
  const key = new T.DirectionalLight('#fff', 2.1); key.position.set(-2, 4, 5); scene.add(key);

  const s = new T.Shape(), n = 160; // rounded eight-point outline
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, f = ((a / (Math.PI / 4)) % 1) - 0.5, k = Math.sqrt(f * f + 0.006), r = 0.78 + 0.62 * k; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  const geo = new T.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.4, bevelSegments: 14, curveSegments: 4 }); geo.center();
  const enamel = new T.MeshPhysicalMaterial({ color: '#ffc800', roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 });
  const body = new T.Mesh(geo, enamel), me = new T.Group(); me.add(body); scene.add(me);
  const dark = new T.MeshPhysicalMaterial({ color: '#130a5c', roughness: 0.12, clearcoat: 1 }), shine = new T.MeshBasicMaterial({ color: '#fff' }), pink = new T.MeshStandardMaterial({ color: '#ff8a4c', roughness: 0.6 });
  const face = new T.Group(); face.position.z = 0.5; me.add(face);
  const eyes = [-1, 1].map(k => {
    const g = new T.Group(); g.position.set(k * 0.29, 0.1, 0);
    const e = new T.Mesh(new T.CapsuleGeometry(0.105, 0.13, 8, 20), dark); e.scale.z = 0.5;
    const h = new T.Mesh(new T.SphereGeometry(0.038, 12, 12), shine); h.position.set(-0.03, 0.09, 0.055);
    g.add(e, h); face.add(g); return g;
  });
  [-1, 1].forEach(k => { const c = new T.Mesh(new T.SphereGeometry(0.1, 16, 12), pink); c.scale.set(1, 0.6, 0.25); c.position.set(k * 0.53, -0.13, -0.03); face.add(c); });
  const mouth = new T.Mesh(new T.TorusGeometry(0.1, 0.028, 10, 20, Math.PI), dark); mouth.rotation.z = Math.PI; mouth.position.set(0, -0.1, 0.03); face.add(mouth);
  // two boots of green glaze, as on a potted cactus
  const boot = new T.MeshPhysicalMaterial({ color: '#0fb28a', roughness: 0.2, clearcoat: 1 });
  const feet = [-1, 1].map(k => { const f = new T.Mesh(new T.SphereGeometry(0.19, 20, 16), boot); f.scale.set(1, 0.68, 1.25); f.position.set(k * 0.33, -0.99, 0.12); me.add(f); return f; });

  let mx = 0, my = 0, spin = 0, hop = 0, talk = 0, blink = 2, t = 0, last = 0, raf = 0;
  addEventListener('pointermove', e => { const b = canvas.getBoundingClientRect(); mx = Math.max(-1, Math.min(1, (e.clientX - b.left - b.width / 2) / 500)); my = Math.max(-1, Math.min(1, (e.clientY - b.top - b.height / 2) / 400)); }, { passive: true });
  function frame(now = 0) {
    const dt = Math.min(0.25, (now - last) / 1000 || 0.016); last = now; t += dt;
    spin *= Math.pow(0.02, dt); hop = Math.max(0, hop - dt * 1.6); talk = Math.max(0, talk - dt); blink -= dt; if (blink < -0.13) blink = 2 + Math.random() * 3.5;
    const j = Math.sin(hop * Math.PI), ease = 1 - Math.pow(0.0001, dt);
    me.rotation.y += (mx * 0.75 + spin - me.rotation.y) * ease; me.rotation.x += (my * 0.45 - me.rotation.x) * ease;
    me.rotation.z = Math.sin(t * 1.1) * 0.05; me.position.y = 0.08 + Math.sin(t * 1.9) * 0.045 + j * 0.32;
    const q = 1 + Math.sin(t * 1.9) * 0.012 + j * 0.08; body.scale.set(2 - q, q, 1);
    face.position.x = mx * 0.09; face.position.y = -my * 0.08;
    eyes.forEach(e => { e.scale.y = blink < 0 ? 0.1 : 1; });
    mouth.scale.y = talk > 0 ? 0.7 + Math.abs(Math.sin(t * 13)) * 1.3 : 1;
    feet.forEach((f, i) => { f.position.y = -0.99 - j * 0.1 + Math.max(0, Math.sin(t * 1.9 + i * Math.PI)) * 0.03; });
    gl.render(scene, cam);
  }
  const loop = n => { raf = requestAnimationFrame(loop); frame(n); };
  if (still) frame(); else { loop(0); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); if (!document.hidden) loop(performance.now()); }); }
  return { talk: s => { talk = s; }, cheer: () => { hop = 1; spin = Math.PI * 2; me.rotation.y -= Math.PI * 2; spin = 0; } };
}
