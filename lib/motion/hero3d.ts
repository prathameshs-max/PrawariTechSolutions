// The hero's 3D story: one WhatsApp enquiry travels from a phone, into the CRM, rings the follow-up
// bell, becomes a paid invoice, and grows Prawari's logo bars. Everything is drawn in code (no model files).
// Scroll position inside the hero's tall "track" drives the story; this module never touches the DOM
// outside the elements it is given, so the same file runs in Next.js and in the review copy.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type HeroElements = {
  track: HTMLElement;
  hero: HTMLElement;
  canvas: HTMLCanvasElement;
  steps: HTMLElement[];
  fill: HTMLElement | null;
  headerOffset: () => number;
};

type Draw = (g: CanvasRenderingContext2D, w: number, h: number, state: number) => void;
type Tex = { t: THREE.CanvasTexture; set: (s: number) => void };
type Key = [number, THREE.Vector3, THREE.Vector3];

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const backOut = (x: number) => 1 + 2.5 * (x - 1) ** 3 + 1.5 * (x - 1) ** 2;
const F = (w: number, s: number) => `${w} ${s}px "Bricolage Grotesque", system-ui, sans-serif`;

export function initHero3D(el: HeroElements) {
  const { track, hero, canvas, steps, fill, headerOffset } = el;
  const mobile = () => window.innerWidth < 1024;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile() ? 1.5 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0b1640, 16, 36);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.75;
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);

  scene.add(new THREE.HemisphereLight(0xbcd0ff, 0x0b1640, 0.7));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(5, 9, 7);
  scene.add(key);
  const rim = new THREE.PointLight(0xa3f7bf, 40, 22);
  rim.position.set(-4, 6, -6);
  scene.add(rim);

  /* ---------- screens drawn on canvases ---------- */
  function tex(w: number, h: number, draw: Draw): Tex {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d")!;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    let state = -1;
    const set = (s: number) => {
      if (s === state) return;
      state = s;
      g.clearRect(0, 0, w, h);
      draw(g, w, h, s);
      t.needsUpdate = true;
    };
    set(0);
    return { t, set };
  }
  const box = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fillc: string) => {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fillStyle = fillc;
    g.fill();
  };
  const wrapText = (g: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lh: number) => {
    let line = "";
    let yy = y;
    for (const w of text.split(" ")) {
      const t = line ? line + " " + w : w;
      if (g.measureText(t).width > maxW && line) {
        g.fillText(line, x, yy);
        line = w;
        yy += lh;
      } else line = t;
    }
    g.fillText(line, x, yy);
  };
  const bubble = (g: CanvasRenderingContext2D, text: string, time: string, out: boolean, y: number, W: number) => {
    g.font = F(500, 34);
    const maxW = W * 0.62;
    let lines = 1;
    let line = "";
    for (const w of text.split(" ")) {
      const t = line ? line + " " + w : w;
      if (g.measureText(t).width > maxW && line) {
        lines++;
        line = w;
      } else line = t;
    }
    const bw = Math.min(maxW, g.measureText(text).width) + 56;
    const bh = lines * 44 + 62;
    const x = out ? W - bw - 30 : 30;
    box(g, x, y, bw, bh, 22, out ? "#D9FDD3" : "#FFFFFF");
    g.fillStyle = "#0E1A3A";
    g.textBaseline = "top";
    wrapText(g, text, x + 28, y + 22, maxW, 44);
    g.font = F(500, 22);
    g.fillStyle = "#6B7590";
    g.textAlign = "right";
    g.fillText(time, x + bw - 22, y + bh - 34);
    g.textAlign = "left";
    return y + bh + 22;
  };

  const phoneT = tex(540, 1100, (g, W, H, s) => {
    g.fillStyle = "#EFE7DE";
    g.fillRect(0, 0, W, H);
    g.fillStyle = "#1FA855";
    g.fillRect(0, 0, W, 170);
    g.beginPath();
    g.arc(78, 108, 38, 0, 7);
    g.fillStyle = "#C8F2D6";
    g.fill();
    g.fillStyle = "#0B3B1E";
    g.font = F(700, 34);
    g.textBaseline = "middle";
    g.textAlign = "center";
    g.fillText("C", 78, 110);
    g.textAlign = "left";
    g.fillStyle = "#fff";
    g.fillText("New customer", 136, 92);
    g.font = F(500, 24);
    g.fillText("online", 136, 132);
    let y = 210;
    y = bubble(g, "Hi, do you deliver to Thane?", "10:02", false, y, W);
    if (s >= 1) y = bubble(g, "Yes, we do. Sharing the details and price now.", "10:02  Auto", true, y, W);
    if (s >= 2) y = bubble(g, "Reminder: your quote is ready. Tap to view and pay.", "Day 2  Auto", true, y, W);
    if (s >= 3) bubble(g, "Paid. Thank you!", "Day 4", false, y, W);
    box(g, 24, H - 110, W - 48, 78, 39, "#fff");
    g.fillStyle = "#9AA3B8";
    g.font = F(500, 28);
    g.textBaseline = "middle";
    g.fillText("Message", 62, H - 71);
  });

  const crmRows: [string, string, string, string, string][] = [
    ["Mehta Traders", "Walk-in", "Quoted", "#FFF3D6", "#7A3E06"],
    ["Sai Clinic", "Website", "Won", "#DCFCE7", "#14532D"],
    ["Patil Hardware", "Call", "Follow-up", "#EDE7FF", "#4C1D95"],
    ["Shah Caterers", "Referral", "New", "#DFF3FF", "#075985"],
  ];
  const crmT = tex(1100, 720, (g, W, _H, s) => {
    g.fillStyle = "#F4F6FC";
    g.fillRect(0, 0, W, 720);
    g.fillStyle = "#1E3A8A";
    g.fillRect(0, 0, W, 96);
    g.fillStyle = "#fff";
    g.font = F(700, 38);
    g.textBaseline = "middle";
    g.fillText("Leads", 40, 50);
    g.font = F(500, 26);
    g.fillStyle = "#C2CDF5";
    g.textAlign = "right";
    g.fillText("Prawari CRM", W - 40, 50);
    g.textAlign = "left";
    const cols = [40, 440, 660, 880];
    g.font = F(600, 24);
    g.fillStyle = "#4A5675";
    ["Name", "Source", "Stage", "Owner"].forEach((t, i) => g.fillText(t, cols[i], 140));
    const list = crmRows.map((r) => ({ r, isNew: false }));
    if (s >= 1) {
      const stage: [string, string, string] =
        s >= 3 ? ["Invoiced", "#FFE4EA", "#881337"] : s >= 2 ? ["Follow-up sent", "#EDE7FF", "#4C1D95"] : ["New", "#DFF3FF", "#075985"];
      list.unshift({ r: ["New enquiry, Thane", "WhatsApp", ...stage], isNew: true });
    }
    list.slice(0, 5).forEach(({ r, isNew }, i) => {
      const y = 176 + i * 104;
      box(g, 24, y, W - 48, 88, 16, isNew ? "#DCFCE7" : "#FFFFFF");
      if (isNew) {
        g.strokeStyle = "#22C55E";
        g.lineWidth = 4;
        g.beginPath();
        g.roundRect(24, y, W - 48, 88, 16);
        g.stroke();
      }
      g.fillStyle = "#0E1A3A";
      g.font = F(700, 30);
      g.fillText(r[0], cols[0], y + 44);
      g.font = F(500, 27);
      g.fillStyle = "#4A5675";
      g.fillText(r[1], cols[1], y + 44);
      g.font = F(600, 24);
      const pw = g.measureText(r[2]).width + 36;
      box(g, cols[2] - 6, y + 24, pw, 42, 21, r[3]);
      g.fillStyle = r[4];
      g.fillText(r[2], cols[2] + 12, y + 45);
      g.font = F(500, 27);
      g.fillStyle = "#4A5675";
      g.fillText(isNew ? "Auto-assigned" : ["Umeshwari", "Prathamesh"][i % 2], cols[3], y + 44);
    });
  });

  const invT = tex(600, 820, (g, W, _H, s) => {
    g.fillStyle = "#FFFFFF";
    g.fillRect(0, 0, W, 820);
    g.fillStyle = "#1E3A8A";
    g.fillRect(0, 0, W, 16);
    g.textBaseline = "alphabetic";
    g.fillStyle = "#0E1A3A";
    g.font = F(800, 56);
    g.fillText("Invoice", 44, 110);
    g.font = F(500, 24);
    g.fillStyle = "#4A5675";
    g.fillText("No. PT-1042", 44, 152);
    g.fillText("Bill to: New enquiry, Thane", 44, 188);
    g.fillStyle = "#E1E6F2";
    g.fillRect(44, 222, W - 88, 3);
    [["Delivery, 40 units", "15,200"], ["Packing", "1,200"], ["GST 12%", "2,100"]].forEach((r, i) => {
      const y = 280 + i * 62;
      g.font = F(500, 27);
      g.fillStyle = "#0E1A3A";
      g.fillText(r[0], 44, y);
      g.textAlign = "right";
      g.fillText("₹" + r[1], W - 44, y);
      g.textAlign = "left";
    });
    g.fillStyle = "#E1E6F2";
    g.fillRect(44, 470, W - 88, 3);
    g.font = F(800, 38);
    g.fillStyle = "#0E1A3A";
    g.fillText("Total", 44, 530);
    g.textAlign = "right";
    g.fillText("₹18,500", W - 44, 530);
    g.textAlign = "left";
    g.font = F(500, 22);
    g.fillStyle = "#6B7590";
    g.fillText("UPI or bank transfer", 44, 580);
    if (s >= 1) {
      g.save();
      g.translate(W - 190, 680);
      g.rotate(-0.22);
      g.strokeStyle = "#16A34A";
      g.lineWidth = 8;
      g.beginPath();
      g.roundRect(-120, -48, 240, 96, 16);
      g.stroke();
      g.fillStyle = "#16A34A";
      g.font = F(800, 58);
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText("PAID", 0, 4);
      g.restore();
    }
  });

  /* ---------- floor and soft shadows ---------- */
  const radial = (stops: [number, string][]) => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d")!;
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    stops.forEach((s) => gr.addColorStop(s[0], s[1]));
    g.fillStyle = gr;
    g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  {
    const c = document.createElement("canvas");
    c.width = c.height = 1024;
    const g = c.getContext("2d")!;
    g.strokeStyle = "rgba(140,165,255,.35)";
    g.lineWidth = 2;
    for (let i = 0; i <= 1024; i += 64) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i, 1024);
      g.moveTo(0, i);
      g.lineTo(1024, i);
      g.stroke();
    }
    g.globalCompositeOperation = "destination-in";
    const gr = g.createRadialGradient(512, 512, 60, 512, 512, 512);
    gr.addColorStop(0, "rgba(0,0,0,1)");
    gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 1024, 1024);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 8;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: 0.55 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -1);
    scene.add(floor);
  }
  const shadowTex = radial([[0, "rgba(3,8,30,.75)"], [1, "rgba(3,8,30,0)"]]);
  const blob = (x: number, z: number, s: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.01, z);
    scene.add(m);
  };

  /* ---------- the logo's growth bars and arrow ---------- */
  const logo = new THREE.Group();
  logo.position.set(0.6, 0, 0.8);
  scene.add(logo);
  const barMats = [0x3b5bdb, 0x2f4fc9, 0x22c55e].map(
    (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.12 }),
  );
  const bars = [1.5, 2.25, 3.0].map((h, i) => {
    const geo = new RoundedBoxGeometry(0.95, h, 0.95, 4, 0.12);
    geo.translate(0, h / 2, 0);
    const m = new THREE.Mesh(geo, barMats[i]);
    m.position.x = (i - 1) * 1.25;
    logo.add(m);
    return m;
  });
  blob(0.6, 0.8, 5.2);
  const P = (x: number, y: number) => V((x - 48) * 0.0463, (86 - y) * 0.0536, 0);
  const path = new THREE.CurvePath<THREE.Vector3>();
  const pts: [number, number][] = [[12, 42], [38, 24], [54, 32], [80, 10]];
  for (let i = 0; i < pts.length - 1; i++) path.add(new THREE.LineCurve3(P(...pts[i]), P(...pts[i + 1])));
  const head = new THREE.CurvePath<THREE.Vector3>();
  head.add(new THREE.LineCurve3(P(66, 10), P(80, 10)));
  head.add(new THREE.LineCurve3(P(80, 10), P(80, 24)));
  const arrowMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x16a34a, emissiveIntensity: 0.9, roughness: 0.35 });
  const arrow = new THREE.Mesh(new THREE.TubeGeometry(path, 120, 0.08, 10), arrowMat);
  const arrowHead = new THREE.Mesh(new THREE.TubeGeometry(head, 40, 0.08, 10), arrowMat);
  const arrowCount = arrow.geometry.index!.count;
  const headCount = arrowHead.geometry.index!.count;
  const joints = [P(38, 24), P(54, 32), P(80, 10)].map((p) => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 12), arrowMat);
    s.position.copy(p);
    arrow.add(s);
    return s;
  });
  logo.add(arrow, arrowHead);

  /* ---------- phone, CRM tablet, bell, invoice ---------- */
  const darkBody = new THREE.MeshPhysicalMaterial({ color: 0x111a3d, roughness: 0.35, metalness: 0.5, clearcoat: 1 });
  const screen = (map: THREE.Texture) => new THREE.MeshBasicMaterial({ map, toneMapped: false });

  const phone = new THREE.Group();
  phone.position.set(-4.6, 1.9, 1.2);
  phone.rotation.set(-0.04, 0.4, 0);
  phone.add(new THREE.Mesh(new RoundedBoxGeometry(1.3, 2.62, 0.16, 4, 0.16), darkBody));
  {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 2.36), screen(phoneT.t));
    s.position.z = 0.082;
    phone.add(s);
  }
  scene.add(phone);
  blob(-4.6, 1.2, 2.2);

  const tablet = new THREE.Group();
  tablet.position.set(-1.5, 2.7, -3.0);
  tablet.rotation.set(-0.02, 0.16, 0);
  tablet.add(new THREE.Mesh(new RoundedBoxGeometry(3.5, 2.36, 0.14, 4, 0.14), darkBody));
  {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 2.16), screen(crmT.t));
    s.position.z = 0.072;
    tablet.add(s);
  }
  scene.add(tablet);
  blob(-1.5, -3.0, 4);

  const bell = new THREE.Group();
  bell.position.set(3.4, 5.6, -3.6);
  scene.add(bell);
  const bellPivot = new THREE.Group();
  bell.add(bellPivot);
  const gold = new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.75, clearcoat: 0.6 });
  const prof = [[0, 0.95], [0.1, 0.94], [0.2, 0.86], [0.27, 0.62], [0.33, 0.36], [0.44, 0.12], [0.55, 0.02], [0.56, -0.04], [0, -0.04]].map(
    (p) => new THREE.Vector2(p[0], p[1]),
  );
  {
    const b = new THREE.Mesh(new THREE.LatheGeometry(prof, 48), gold);
    b.position.y = -0.95;
    bellPivot.add(b);
    const k = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.035, 10, 24), gold);
    k.position.y = 0.06;
    bellPivot.add(k);
    const c = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 14), gold);
    c.position.y = -1.05;
    bellPivot.add(c);
  }
  const waves = [0, 1].map(() => {
    const w = new THREE.Mesh(
      new THREE.RingGeometry(0.72, 0.76, 64),
      new THREE.MeshBasicMaterial({ color: 0xfcd34d, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
    );
    w.position.y = -0.5;
    bell.add(w);
    return w;
  });
  blob(3.4, -3.6, 1.8);

  const invoice = new THREE.Group();
  invoice.position.set(4.3, 2.1, -0.4);
  invoice.rotation.set(-0.03, -0.42, 0.03);
  invoice.add(new THREE.Mesh(new RoundedBoxGeometry(1.75, 2.4, 0.04, 2, 0.02), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 })));
  {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 2.4), screen(invT.t));
    s.position.z = 0.022;
    invoice.add(s);
  }
  scene.add(invoice);
  blob(4.3, -0.4, 2.4);

  /* ---------- the enquiry, travelling as a glowing packet ---------- */
  const glowTex = radial([[0, "rgba(163,247,191,1)"], [0.25, "rgba(163,247,191,.55)"], [1, "rgba(163,247,191,0)"]]);
  const mk = (a: THREE.Vector3, b: THREE.Vector3, lift: number) => {
    const m = a.clone().lerp(b, 0.5);
    m.y += lift;
    m.z += 0.8;
    return new THREE.QuadraticBezierCurve3(a, m, b);
  };
  const routes = (
    [
      [mk(V(-4.25, 2.4, 1.45), V(-2.1, 2.9, -2.85), 1.6), 0.06, 0.24],
      [mk(V(-0.1, 3.4, -2.8), V(3.15, 4.95, -3.5), 1.0), 0.29, 0.43],
      [mk(V(3.6, 4.8, -3.4), V(3.95, 2.8, -0.15), 0.6), 0.49, 0.63],
      [mk(V(3.95, 1.5, -0.05), V(2.0, 3.35, 0.9), 1.1), 0.69, 0.83],
    ] as [THREE.QuadraticBezierCurve3, number, number][]
  ).map(([c, w0, w1]) => {
    const trailMat = new THREE.MeshBasicMaterial({ color: 0xa3f7bf, transparent: true, opacity: 0.6, depthWrite: false, toneMapped: false });
    const trail = new THREE.Mesh(new THREE.TubeGeometry(c, 90, 0.028, 8), trailMat);
    trail.geometry.setDrawRange(0, 0);
    scene.add(trail);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), new THREE.MeshBasicMaterial({ color: 0xe9fff0, toneMapped: false }));
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
    );
    glow.scale.setScalar(0.9);
    dot.add(glow);
    dot.visible = false;
    scene.add(dot);
    return { c, w0, w1, trail, trailMat, dot, n: trail.geometry.index!.count };
  });

  /* ---------- camera path, one stop per step ---------- */
  const keys: Key[] = [
    [0.0, V(1.6, 5.4, 16.5), V(0.2, 2.0, -0.4)],
    [0.11, V(-2.3, 3.0, 6.8), V(-4.3, 2.0, 0.9)],
    [0.27, V(-2.6, 4.5, 4.3), V(-1.5, 2.7, -3.0)],
    [0.47, V(4.2, 6.3, 1.3), V(3.4, 5.2, -3.6)],
    [0.67, V(8.4, 3.1, 2.5), V(4.3, 2.1, -0.4)],
    [0.88, V(3.6, 4.2, 9.0), V(0.6, 2.2, 0.8)],
    [1.0, V(2.0, 4.8, 12.5), V(0.4, 2.2, 0.0)],
  ];
  const camPos = V();
  const camTgt = V();
  const cameraAt = (p: number) => {
    let i = 0;
    while (i < keys.length - 2 && p > keys[i + 1][0]) i++;
    const a = keys[i];
    const b = keys[i + 1];
    const u = smooth(a[0], b[0], p);
    camPos.lerpVectors(a[1], b[1], u);
    camTgt.lerpVectors(a[2], b[2], u);
  };

  /* ---------- sizing ---------- */
  const resize = () => {
    const W = hero.clientWidth;
    const H = hero.clientHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.fov = camera.aspect < 1 ? 50 : 36;
    if (mobile()) camera.setViewOffset(W, H, 0, -H * 0.17, W, H);
    else camera.setViewOffset(W, H, -W * 0.24, 0, W, H);
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener("resize", resize);

  /* ---------- scroll, pointer, frame loop ---------- */
  const t0 = performance.now();
  let target = 0;
  let prog = 0;
  let mx = 0;
  let my = 0;
  let pmx = 0;
  let pmy = 0;
  let frozen = false;
  const onPointer = (e: PointerEvent) => {
    mx = e.clientX / window.innerWidth - 0.5;
    my = e.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  const readScroll = () => {
    const total = track.offsetHeight - hero.offsetHeight;
    if (total <= 0) return;
    target = clamp01((headerOffset() - track.getBoundingClientRect().top) / total);
  };

  let active = -1;
  const setStep = (i: number) => {
    if (i === active) return;
    active = i;
    steps.forEach((s, k) => s.classList.toggle("on", k === i));
  };

  const tmp = V();
  const frame = (now: number) => {
    const t = (now - t0) / 1000;
    const intro = clamp01(t / 2.2);
    if (!frozen) readScroll();
    prog += (target - prog) * 0.12;
    if (Math.abs(target - prog) < 1e-4) prog = target;
    const p = prog;

    setStep(p < 0.24 ? 0 : p < 0.44 ? 1 : p < 0.64 ? 2 : p < 0.84 ? 3 : 4);
    if (fill) fill.style.transform = `scaleX(${p.toFixed(3)})`;

    bars.forEach((b, i) => {
      b.scale.y = Math.max(0.001, backOut(smooth(0.05 + i * 0.12, 0.55 + i * 0.12, intro)));
    });
    const draw = smooth(0.5, 0.9, intro);
    arrow.geometry.setDrawRange(0, Math.floor((arrowCount * draw) / 3) * 3);
    arrowHead.geometry.setDrawRange(0, Math.floor((headCount * smooth(0.85, 1, intro)) / 3) * 3);
    joints.forEach((s, i) => {
      s.visible = draw > [0.3, 0.55, 0.99][i];
    });
    [phone, tablet, bell, invoice].forEach((o, i) => {
      o.scale.setScalar(Math.max(0.001, backOut(smooth(0.25 + i * 0.1, 0.65 + i * 0.1, intro))));
    });

    logo.scale.y = 1 + 0.32 * smooth(0.83, 0.96, p);
    barMats[2].emissive.setHex(0x16a34a);
    barMats[2].emissiveIntensity = 0.35 * smooth(0.83, 0.96, p);

    phone.position.y = 1.9 + Math.sin(t * 0.9) * 0.06;
    tablet.position.y = 2.7 + Math.sin(t * 0.7 + 1) * 0.05;
    invoice.position.y = 2.1 + Math.sin(t * 0.8 + 2) * 0.06;
    bell.position.y = 5.6 + Math.sin(t * 0.85 + 3) * 0.05;

    phoneT.set(p >= 0.86 ? 3 : p >= 0.5 ? 2 : p >= 0.1 ? 1 : 0);
    crmT.set(p >= 0.66 ? 3 : p >= 0.46 ? 2 : p >= 0.23 ? 1 : 0);
    invT.set(p >= 0.8 ? 1 : 0);

    const ring = clamp01((p - 0.43) / 0.12);
    bellPivot.rotation.z = (ring > 0 && ring < 1 ? Math.sin(ring * 26) * 0.45 * (1 - ring) : 0) + Math.sin(t * 2) * 0.02;
    waves.forEach((w, i) => {
      const k = clamp01(ring * 1.4 - i * 0.3);
      w.scale.setScalar(1 + k * 1.1);
      (w.material as THREE.MeshBasicMaterial).opacity = k > 0 && k < 1 ? 0.7 * (1 - k) : 0;
      w.lookAt(camera.position);
    });

    routes.forEach((r) => {
      const u = smooth(r.w0, r.w1, p);
      const fade = 1 - smooth(r.w1, r.w1 + 0.06, p);
      r.trail.geometry.setDrawRange(0, Math.floor((r.n * u) / 3) * 3);
      r.trailMat.opacity = 0.6 * fade;
      r.dot.visible = u > 0 && u < 1;
      if (r.dot.visible) r.dot.position.copy(r.c.getPoint(u));
    });

    cameraAt(p);
    pmx += (mx - pmx) * 0.05;
    pmy += (my - pmy) * 0.05;
    const introPull = (1 - smooth(0, 0.9, intro)) * 4;
    tmp.subVectors(camPos, camTgt);
    if (camera.aspect < 1) tmp.multiplyScalar(1 + (1 - camera.aspect) * 0.7);
    camera.position.copy(camTgt).add(tmp);
    camera.position.x += pmx * 0.6;
    camera.position.y += -pmy * 0.35 + introPull * 0.3;
    camera.position.z += introPull;
    camera.lookAt(camTgt);

    renderer.render(scene, camera);
  };

  let visible = true;
  const visObs = new IntersectionObserver((es) => {
    visible = es[0].isIntersecting;
  });
  visObs.observe(track);
  let raf = 0;
  let last = 0;
  // Full frame rate while the story is moving (scroll, pointer, intro); about 30 fps for the idle float.
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (!visible || frozen) return;
    readScroll();
    const moving =
      now - t0 < 2400 ||
      Math.abs(target - prog) > 1e-3 ||
      Math.abs(mx - pmx) > 2e-3 ||
      Math.abs(my - pmy) > 2e-3;
    if (!moving && now - last < 32) return;
    last = now;
    frame(now);
  };
  raf = requestAnimationFrame(loop);

  return {
    /** For automated checks: draw one frame at a story position, with the loop paused. */
    renderAt(p: number, seconds = 6) {
      frozen = true;
      target = prog = p;
      frame(t0 + seconds * 1000);
    },
    dispose() {
      cancelAnimationFrame(raf);
      visObs.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => {
          (x as THREE.MeshBasicMaterial).map?.dispose();
          x.dispose();
        });
      });
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
