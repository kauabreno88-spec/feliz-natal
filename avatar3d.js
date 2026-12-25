// Personagens em 3D, com as mesmas opções de avatar.js. Sem WebGL, o jogo continua com os desenhos 2D.
// Medidas: 1 unidade = 1 ponto do desenho 2D; o chão é y = 0 e a frente é +z. Na cabeça, y cresce para cima a partir do centro.
(() => {
  if (!window.THREE) return;
  const T = THREE, PI = Math.PI, LARG = 720, ALT = 1152;
  let R; try { R = new T.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
  R.setPixelRatio(1); R.setSize(LARG, ALT, false); R.setScissorTest(true); R.setClearColor(0, 0);
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;

  const cena = new T.Scene(), cam = new T.PerspectiveCamera(18, .625, 200, 3000);
  cena.add(new T.HemisphereLight('#ffffff', '#b59bc9', 1.75));
  const sol = new T.DirectionalLight('#fff3e0', 2.1); sol.position.set(-190, 420, 420); sol.target.position.set(0, 140, 0); sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024); sol.shadow.bias = -.002; sol.shadow.normalBias = 1.6; sol.shadow.radius = 4;
  Object.assign(sol.shadow.camera, { left: -190, right: 190, top: 210, bottom: -210, near: 50, far: 1100 });
  const contra = new T.DirectionalLight('#a9c8ff', 1.5); contra.position.set(240, 260, -320); cena.add(sol, sol.target, contra);

  /* ---------- peças básicas ---------- */
  const BRANCO = '#ffffff', PRETO = '#2a1a30', OURO = '#ffc93c', VERM = '#d6213d', VERDE = '#0f7a55';
  const LUZ = ['#ff4d5e', '#ffd23f', '#3ddc97', '#4db5ff', '#ff8be0'];
  const tom = (h, k) => '#' + new T.Color(h).lerp(new T.Color(k < 0 ? '#000' : '#fff'), Math.abs(k)).getHexString();
  const mats = new Map();
  const M = (cor, x = '') => { // x: '' fosco, 'b' brilhante, 'm' metal, 'l' luz, 'v' vidro, 'd' dois lados
    const k = cor + x; if (mats.has(k)) return mats.get(k);
    const m = new T.MeshStandardMaterial({ color: cor, roughness: x === 'b' ? .18 : x === 'm' ? .32 : .72, metalness: x === 'm' ? .25 : 0 });
    if (x === 'l') { m.emissive.set(cor); m.emissiveIntensity = .55; }
    if (x === 'v') { m.transparent = true; m.opacity = .28; m.roughness = .1; m.depthWrite = false; }
    if (x === 'd') m.side = T.DoubleSide;
    m.fixo = true; mats.set(k, m); return m;
  };
  const mt = c => typeof c === 'string' ? M(c) : c;
  const pos = (m, x, y, z, rx = 0, ry = 0, rz = 0) => { m.position.set(x, y, z); m.rotation.set(rx, ry, rz); return m; };
  const malha = (g, c) => new T.Mesh(g, mt(c));
  const esf = (x, y, z, a, b, c, cor, q = 20) => { const m = pos(malha(new T.SphereGeometry(1, q, Math.ceil(q * .7)), cor), x, y, z); m.scale.set(a, b ?? a, c ?? a); return m; };
  const cil = (x, y, z, r0, r1, h, cor, q = 28) => pos(malha(new T.CylinderGeometry(r1, r0, h, q), cor), x, y, z); // r0 embaixo, r1 em cima
  const cone = (x, y, z, r, h, cor, rx = 0, rz = 0) => pos(malha(new T.ConeGeometry(r, h, 18), cor), x, y, z, rx, 0, rz);
  const caixa = (x, y, z, w, h, d, r, cor) => pos(malha(new T.RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)), cor), x, y, z);
  const toro = (x, y, z, r, t, cor, rx = PI / 2) => pos(malha(new T.TorusGeometry(r, t, 12, 36), cor), x, y, z, rx);
  const V = p => new T.Vector3(...p);
  function tubo(pts, r0, r1, cor, seg = 18) { // tubo que afina de r0 a r1, com pontas redondas
    const c = new T.CatmullRomCurve3(pts.map(V)), g = new T.TubeGeometry(c, seg, 1, 12), p = g.attributes.position, G = new T.Group();
    for (let i = 0; i <= seg; i++) { const o = c.getPointAt(i / seg), r = r0 + (r1 - r0) * i / seg; for (let j = 0; j <= 12; j++) { const n = i * 13 + j; p.setXYZ(n, o.x + (p.getX(n) - o.x) * r, o.y + (p.getY(n) - o.y) * r, o.z + (p.getZ(n) - o.z) * r); } }
    G.add(malha(g, cor), esf(...pts[0], r0, r0 > 30 ? .1 : r0, r0, cor, 12), esf(...pts.at(-1), r1, r1, r1, cor, 12)); return G;
  }
  const forma2 = pts => { const s = new T.Shape(); pts.forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); s.closePath(); return s; };
  const FE = R0 => forma2(Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? R0 * .5 : R0, t = PI * i / 5 + PI / 2; return [r * Math.cos(t), r * Math.sin(t)]; }));
  const FC = s => forma2(Array.from({ length: 40 }, (_, i) => { const t = 2 * PI * i / 40; return [s * Math.sin(t) ** 3 * 1.05, s * (.82 * Math.cos(t) - .32 * Math.cos(2 * t) - .13 * Math.cos(3 * t) - .06 * Math.cos(4 * t) + .1)]; }));
  const extr = (s, d, cor, bis = 1.2) => malha(new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: bis > 0, bevelSize: bis, bevelThickness: bis, bevelSegments: 3, curveSegments: 20 }), cor);
  const poe = (g, ...ms) => { g.add(...ms); return g; };
  const grupo = (x, y, z, ...ms) => { const g = new T.Group(); g.position.set(x, y, z); if (ms.length) g.add(...ms); return g; };
  // casca: superfície f(direção) entre ângulos; t = 0 no topo, p = 0 na frente
  function casca(f, p0, p1, t0, t1, nu, nv, cor, plana) {
    const P = [], N = [], U = [], I = [], at = (u, v) => { const p = p0 + (p1 - p0) * u, ang = q => typeof q === 'function' ? q(p) : q, t = ang(t0) + (ang(t1) - ang(t0)) * v; return V(f([Math.sin(p) * Math.sin(t), Math.cos(t), Math.cos(p) * Math.sin(t)], v)); };
    for (let i = 0; i <= nv; i++) for (let j = 0; j <= nu; j++) {
      const u = j / nu, v = i / nv, a = at(u, v), e = .004, dv = at(u, Math.min(1, v + e)).sub(at(u, Math.max(0, v - e))), du = at(u + e, v).sub(at(u - e, v)), n = dv.cross(du);
      if (n.lengthSq() < 1e-9) n.copy(a); n.normalize(); P.push(a.x, a.y, a.z); N.push(n.x, n.y, n.z); if (plana) U.push(a.x / 110 + .5, a.y / 110 + .5); else U.push(u, 1 - v);
      if (i < nv && j < nu) { const k = i * (nu + 1) + j; I.push(k, k + nu + 1, k + 1, k + nu + 1, k + nu + 2, k + 1); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); return malha(g, cor);
  }
  function pintura(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return new T.MeshStandardMaterial({ map: t, roughness: .72 }); }
  // junta as peças de mesmo material de um grupo, para desenhar mais rápido
  function funde(g) {
    g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), por = new Map();
    g.traverse(m => { if (m.isMesh) { if (!por.has(m.material)) por.set(m.material, []); por.get(m.material).push(m); } });
    const novos = [];
    por.forEach((ms, mat) => {
      const P = [], N = [], U = [], I = []; let b = 0;
      ms.forEach(m => {
        const q = m.geometry, mx = inv.clone().multiply(m.matrixWorld); q.applyMatrix4(mx); const n = q.attributes.position.count, p = q.attributes.position.array, no = q.attributes.normal.array, uv = q.attributes.uv?.array, ix = q.index, vira = mx.determinant() < 0;
        for (let i = 0; i < p.length; i++) { P.push(p[i]); N.push(no[i]); } for (let i = 0; i < n * 2; i++) U.push(uv ? uv[i] : 0);
        const L = ix ? ix.count : n; for (let i = 0; i < L; i += 3) { const a = ix ? [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)] : [i, i + 1, i + 2]; if (vira) a.reverse(); I.push(a[0] + b, a[1] + b, a[2] + b); } b += n; q.dispose();
      });
      const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); geo.setIndex(I);
      const m = new T.Mesh(geo, mat); m.castShadow = !mat.transparent; m.receiveShadow = true; novos.push(m);
    });
    g.clear(); if (novos.length) g.add(...novos); return g;
  }

  /* ---------- formato da cabeça ---------- */
  const suave = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  function formato(a) {
    const sup = (d, p) => (Math.abs(d[0]) ** p + Math.abs(d[1]) ** p + Math.abs(d[2]) ** p) ** (-1 / p);
    const F = {
      redondo: d => [41 * d[0], 40 * d[1], 38 * d[2]], oval: d => [36 * d[0], 45 * d[1], 36 * d[2]], quadrado: d => { const k = sup(d, 3.6); return [38 * k * d[0], 38 * k * d[1], 34 * k * d[2]]; },
      queixudo: d => { const k = 1 + (sup(d, 3.2) - 1) * suave(-d[1] * 2), q = suave(-d[1] * 1.4); return [39 * k * d[0], (40 + 7 * q) * k * d[1], (37 + 3 * q) * k * d[2]]; },
      fino: d => { const q = suave(-d[1] * 1.1); return [40 * d[0] * (1 - .32 * q), (41 + 5 * q) * d[1], 38 * d[2] * (1 - .12 * q)]; },
      bochechudo: d => { const q = Math.exp(-(((d[1] + .4) / .55) ** 2)); return [d[0] * (37 + 10 * q), 40 * d[1], d[2] * (37 + 5 * q)]; }
    };
    const E = {
      et: d => { const q = suave(-d[1] * 1.2), c = suave(d[1] + .4); return [d[0] * (43 + 5 * c) * (1 - .5 * q), d[1] * 45, d[2] * (37 + 4 * c) * (1 - .25 * q)]; },
      robo: d => { const k = sup(d, 7); return [40 * k * d[0], 37 * k * d[1], 33 * k * d[2]]; },
      panetone: d => { const k = sup(d, 5), c = suave((d[1] - .12) * 5), b = 36 + 4 * d[1]; return [d[0] * (b * k * (1 - c) + 51 * c), d[1] * (38 * k * (1 - c) + 53 * c), d[2] * (b * k * (1 - c) + 50 * c)]; },
      biscoito: d => { const b = F[a.rosto](d); return [b[0] * 1.03, b[1] * 1.02, b[2] * .66]; }
    };
    const f = E[a.sp] || F[a.rosto], foc = { gato: [8, 16, 15, 10], cachorro: [17, 15, 18, 13], rena: [20, 17, 20, 14], resmungao: [9, 16, 20, 14] }[a.sp];
    return !foc ? f : d => { const p = f(d); if (d[2] > 0) p[2] += foc[0] * Math.exp(-((p[0] / foc[2]) ** 2) - ((p[1] + foc[1]) / foc[3]) ** 2) * suave(d[2] * 2); return p; };
  }

  /* ---------- cabeça ---------- */
  function cabeca(a, corpo) {
    const G = new T.Group(), cab = AV.CORES.cabelo[a.cCabelo], gente = a.sp === 'pessoa' || a.sp === 'noel', f = formato(a);
    const claro = tom(corpo, .62), esc = tom(corpo, -.3), temBarba = a.barba === 'cheia' || a.barba === 'longa';
    const elipse = (x, c, X, Y, rx, ry) => { x.fillStyle = c; x.beginPath(); x.ellipse(X, Y, rx, ry, 0, 0, 7); x.fill(); };
    const risco = (x, c, w, d) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.stroke(new Path2D(d)); };
    const mancha = (x, c, d) => { x.fillStyle = c; x.fill(new Path2D(d)); };
    const by = a.sp === 'pinguim' || a.sp === 'peru' ? 6 : ['cachorro', 'rena'].includes(a.sp) ? 3 : 0;

    const boca = x => {
      const L = '#5b1a2b', D = '#8a1a35', c = d => { x.save(); x.clip(new Path2D(d)); }; x.save(); x.translate(0, by);
      const aberta = 'M-16,15 Q0,19 16,15 Q15,35 0,35 Q-15,35 -16,15Z';
      ({
        sorriso() { risco(x, L, 3.4, 'M-13,18 Q0,30 13,18'); }, aberta() { mancha(x, D, aberta); c(aberta); elipse(x, '#ff7a90', 0, 34, 10, 7); x.fillStyle = '#fff'; x.fillRect(-16, 12, 32, 8.5); x.restore(); },
        lingua() { mancha(x, '#ff6b87', 'M0,23 L12,20 Q15,35 7,35 Q1,35 0,23Z'); risco(x, '#d9486a', 1.4, 'M6.5,24 L7,30'); risco(x, L, 3.4, 'M-13,18 Q0,28 13,18'); },
        dentao() { x.fillStyle = '#fff'; x.beginPath(); x.roundRect(-7, 21, 6.6, 9, 1.8); x.roundRect(.4, 21, 6.6, 9, 1.8); x.fill(); risco(x, L, 3.4, 'M-14,18 Q0,27 14,18'); },
        banguela() { mancha(x, D, aberta); c(aberta); x.fillStyle = '#fff'; x.fillRect(-11, 12, 7, 9); x.fillRect(4, 12, 7, 9); elipse(x, '#ff7a90', 0, 35, 9, 6); x.restore(); },
        malandro() { risco(x, L, 3.4, 'M-10,22 Q4,26 14,15'); risco(x, L, 2.4, 'M12,13 Q16,14 16,18'); }, serio() { risco(x, L, 3.4, 'M-10,22 L10,22'); }, triste() { risco(x, L, 3.4, 'M-12,28 Q0,16 12,28'); },
        oh() { elipse(x, D, 0, 24, 7, 9); elipse(x, '#ff7a90', 0, 29, 4.5, 3.5); }, beijo() { mancha(x, '#e8375c', 'M0,29 C-9,24 -9,15 -3.5,16 Q-1,16 0,19 Q1,16 3.5,16 C9,15 9,24 0,29Z'); }
      })[a.boca](); x.restore();
    };
    const base = x => {
      x.fillStyle = corpo; x.fillRect(-60, -60, 120, 120);
      ({
        gato() { elipse(x, claro, 0, 20, 21, 14); risco(x, esc, 4, 'M-9,-37 L-7,-27 M0,-38 L0,-25 M9,-37 L7,-27'); }, cachorro() { elipse(x, esc, 17, -5, 17, 18); elipse(x, claro, 0, 21, 25, 18); },
        rena() { elipse(x, '#ecd0a9', 0, 21, 27, 19); }, resmungao() { elipse(x, tom(corpo, .42), 0, 8, 32, 28); mancha(x, '#fff', 'M-14,24 L-10,14 L-6,24Z'); },
        pinguim() { mancha(x, '#fff', 'M0,-15 C10,-38 38,-26 34,4 C32,32 14,40 0,40 C-14,40 -32,32 -34,4 C-38,-26 -10,-38 0,-15Z'); },
        panetone() { x.fillStyle = '#fbe6bf'; x.fillRect(-60, -9, 120, 70); x.fillStyle = '#eccf9b'; for (let i = -56; i < 60; i += 9) x.fillRect(i, -9, 2, 70); x.fillStyle = '#b8712f'; x.fillRect(-60, -60, 120, 49); x.fillStyle = '#e6b878'; for (let i = -56; i < 60; i += 8) { x.beginPath(); x.arc(i, -10, 4, 0, 7); x.fill(); } },
        biscoito() { risco(x, '#fff', 3.6, 'M-33,-18 Q-25,-31 -16,-28 Q-8,-38 0,-31 Q8,-38 16,-28 Q25,-31 33,-18'); elipse(x, '#ff9fb2', -26, 12, 6, 5); elipse(x, '#ff9fb2', 26, 12, 6, 5); },
        robo() { x.fillStyle = tom(corpo, .5); x.beginPath(); x.roundRect(-32, -22, 64, 52, 10); x.fill(); }, neve() { elipse(x, '#ffd3dc', -25, 12, 7, 5); elipse(x, '#ffd3dc', 25, 12, 7, 5); }
      })[a.sp]?.();
    };
    const rosto = x => {
      x.setTransform(512 / 110, 0, 0, 512 / 110, 256, 256); base(x);
      if (gente) { x.globalAlpha = .16; elipse(x, '#ff4d5e', -25, 11, 9, 6); elipse(x, '#ff4d5e', 25, 11, 9, 6); x.globalAlpha = 1; }
      ({
        blush() { x.globalAlpha = .55; elipse(x, '#ff5f7e', -25, 11, 9, 6); elipse(x, '#ff5f7e', 25, 11, 9, 6); x.globalAlpha = 1; }, sardas() { [[-28, 7], [-22, 11], [-17, 6], [28, 7], [22, 11], [17, 6], [-24, 3], [24, 3]].forEach(q => elipse(x, tom(corpo, -.38), ...q, 1.6, 1.6)); },
        pinta() { elipse(x, PRETO, 19, 18, 2.4, 2.4); }, curativo() { x.save(); x.translate(25, 10); x.rotate(-.45); x.fillStyle = '#ffd9ae'; x.beginPath(); x.roundRect(-11, -4.5, 22, 9, 4); x.fill(); x.fillStyle = '#e9b27c'; x.fillRect(-4, -4.5, 8, 9); x.restore(); },
        farofa() { [[-15, 27], [-9, 32], [12, 29], [17, 24], [5, 35], [-20, 21], [21, 30], [-3, 37]].forEach((q, i) => elipse(x, i % 2 ? '#e8b23a' : '#c98a24', ...q, 2, 1.7)); }
      })[a.detalhe]?.();
      if (!temBarba) boca(x);
    };
    const liso = m => { if (a.sp === 'robo') { m.roughness = .4; m.metalness = .15; } return m; };
    const frente = casca(f, -PI / 2, PI / 2, 0, PI, 40, 44, liso(pintura(512, 512, rosto)), 1); G.add(frente);
    G.add(casca(f, PI / 2, PI * 1.5, 0, PI, 32, 36, a.sp === 'panetone' ? pintura(256, 256, x => { x.setTransform(256 / 110, 0, 0, 256 / 110, 128, 128); base(x); }) : liso(M(corpo, a.sp === 'robo' ? 'm' : '')), 1));

    // altura da superfície em (x, y), para apoiar olhos, nariz e óculos
    const raio = new T.Raycaster(); frente.updateMatrixWorld();
    const z = (x, y) => { raio.set(V([x, y, 200]), V([0, 0, -1])); return raio.intersectObject(frente)[0]?.point.z ?? 0; };
    const cola = (pts, fora) => pts.map(p => [p[0], p[1], z(p[0], p[1]) + fora]);

    // orelhas e partes de cada bicho
    const O = (...m) => G.add(...m), par = fn => [-1, 1].forEach(s => O(fn(s)));
    ({
      gato() { par(s => { const g = grupo(s * 25, 36, -2, cone(0, 9, 0, 15, 32, corpo), cone(0, 7, 4, 10, 24, '#ff9db0')); g.children.forEach(m => m.scale.z = .55); g.rotation.z = -s * .32; return g; }); par(s => tubo([[s * 15, -15, z(15, -15)], [s * 48, -9, 32]], .7, .4, BRANCO, 4)); par(s => tubo([[s * 15, -20, z(15, -20)], [s * 47, -23, 32]], .7, .4, BRANCO, 4)); },
      cachorro() { par(s => { const m = esf(s * 41, 2, -2, 10, 30, 17, esc); m.rotation.z = s * .22; return m; }); },
      rena() { par(s => tubo([[s * 15, 34, -2], [s * 25, 52, -4], [s * 41, 62, -2], [s * 40, 80, 0]], 4.6, 2.6, '#d8b07a')); par(s => tubo([[s * 28, 55, -4], [s * 22, 74, 0]], 3.4, 2.2, '#d8b07a', 8)); par(s => { const m = esf(s * 47, 14, -6, 18, 8, 7, corpo); m.rotation.z = s * .35; return m; }); par(s => { const m = esf(s * 48, 14, -1, 12, 4.5, 4, '#f2c6a4'); m.rotation.z = s * .35; return m; }); },
      resmungao() { par(s => tubo([[s * 18, 32, 0], [s * 28, 46, 0], [s * 25, 62, 4]], 7, 1.6, '#ffd98a')); for (let i = 0; i < 46; i++) { const y = 1 - 2 * (i + .5) / 46, q = i * 2.39996, r = Math.sqrt(1 - y * y), d = [r * Math.sin(q), y, r * Math.cos(q)]; if (d[2] > .5 && y < .62) continue; const p = V(f(d)), c = cone(0, 0, 0, 9, 21, i % 3 ? corpo : tom(corpo, .1)); c.position.copy(p).multiplyScalar(1.06); c.quaternion.setFromUnitVectors(V([0, 1, 0]), V(d).add(V([0, -.35, 0])).normalize()); O(c); } },
      pinguim() { O(esf(0, 41, -4, 4, 9, 4, corpo)); },
      peru() { O(tubo([[0, 36, 8], [3, 52, 10], [12, 53, 16]], 6, 3.5, '#e0314b')); O(tubo([[6, -10, 42], [10, -20, 44], [8, -32, 40]], 3.4, 5.4, '#e0314b')); },
      panetone() { [[-24, 34], [14, 44], [30, 26], [-6, 30], [-38, 20], [6, 22], [-14, 48], [36, 40]].forEach((q, i) => { const m = esf(...q, Math.sqrt(Math.max(0, 1 - (q[0] / 52) ** 2 - (q[1] / 54) ** 2)) * 50, 4.4, 4.4, 4.4, M([VERM, '#2f9e5f', '#4a2412'][i % 3], 'b'), 12); O(m); }); },
      et() { par(s => tubo([[s * 13, 38, 0], [s * 17, 54, 0], [s * 25, 64, 2]], 2.4, 1.8, corpo)); par(s => esf(s * 25, 67, 2, 7.5, 7.5, 7.5, M('#ffd23f', 'l'))); },
      robo() { O(cil(0, 45, 0, 2, 2, 18, '#7c8aa0'), esf(0, 57, 0, 7, 7, 7, M('#ff4d5e', 'l'))); par(s => pos(malha(new T.CylinderGeometry(11, 11, 10, 24), M('#7c8aa0', 'm')), s * 42, 0, 0, 0, 0, PI / 2)); }
    })[a.sp]?.();
    if (gente) par(s => { const x = f([s, 0, 0])[0]; return poe(new T.Group(), esf(x + s * 1.5, -2, -2, 6, 10, 7.5, corpo), esf(x + s * 4.5, -2, 1, 3, 6, 4.5, tom(corpo, -.14))); });

    // cabelo
    const cabelo = new T.Group(), H = (...m) => cabelo.add(...m), h = M(cab), h2 = M('#' + new T.Color(cab).offsetHSL(0, 0, cab === '#ffffff' ? -.05 : .035).getHexString());
    const fio = (tilt, ext, k = 1.1) => casca((d, v) => { const c = Math.cos(tilt), s = Math.sin(tilt), q = v > .9 ? k - (k - .97) * ((v - .9) / .1) ** 2 : k, y = d[1] * c + d[2] * s, w = d[2] * c - d[1] * s; return f([d[0], y, Math.min(w, 1)]).map(n => n * q); }, -PI, PI, 0, ext, 64, 24, h);
    const testa = p => .3 * Math.exp(-((p / .95) ** 2)), onda = (b, n, m) => p => b - testa(p) + m * Math.abs(Math.sin(p * n)) - m / 2;
    const padrao = () => H(fio(.55, onda(1.72, 5, .09)));
    const partido = () => H(fio(.55, p => 1.68 - .16 * Math.exp(-((p / .9) ** 2)) - .22 * Math.exp(-((p / .32) ** 2))));
    const tufo = (d, L, r, c = h) => { const p = V(f(d)), m = cone(0, 0, 0, r, L, c); m.position.copy(p).addScaledVector(V(d), L * .28); m.quaternion.setFromUnitVectors(V([0, 1, 0]), V(d).normalize()); return m; };
    const nuvem = (n, r, k, corte) => { for (let i = 0; i < n; i++) { const y = 1 - 1.75 * (i + .5) / n, q = i * 2.39996, s = Math.sqrt(1 - y * y), d = [s * Math.sin(q), y, s * Math.cos(q)]; if (!corte(d)) continue; const p = f(d); H(esf(p[0] * k, p[1] * k, p[2] * k, r, r, r, i % 3 ? h : h2, 12)); } };
    const topoCurvo = d => d[2] < .35 ? d[1] > -.55 : d[1] > .42;
    ({
      curto: padrao, franja() { H(fio(.22, p => 1.5 + .16 * suave((Math.abs(p) - .8) / .5) + .05 * Math.abs(Math.sin(p * 7)), 1.13)); },
      espetado() { padrao(); [[0, 1, .1], [-.5, .85, .25], [.5, .85, .25], [-.25, .9, .5], [.28, .9, .5], [-.85, .5, .1], [.85, .5, .1], [0, .9, -.45], [-.6, .7, -.4], [.6, .7, -.4], [0, .5, -.85], [-.6, .2, -.8], [.6, .2, -.8]].forEach((d, i) => H(tufo(d, 34, 13, i % 2 ? h : h2))); },
      topete() { padrao(); [[24, h], [12, h2], [-1, h], [-14, h2]].forEach(([q, c], i) => H(tubo([[-27, 25 + i * 2, q], [-16, 40 + i, q + 3], [6, 49 + i, q + 4], [27, 47, q + 1], [38, 34, q - 4]], 14, 6, c))); },
      cacheado() { padrao(); nuvem(74, 11.5, 1.12, topoCurvo); }, black() { H(esf(0, 24, -18, 55, 50, 46, h, 32)); nuvem(130, 12, 1.32, d => topoCurvo(d) && d[1] > -.35 && d[2] < .6); padrao(); },
      moicano() { for (let i = 0; i < 9; i++) { const t = -.75 + i * .3, d = [0, Math.cos(t), -Math.sin(t)], m = tufo(d, 40 - Math.abs(i - 3) * 2, 11, i % 2 ? h : h2); m.scale.x = .5; H(m); } },
      liso() { partido(); H(esf(0, -14, -22, 47, 56, 24, h, 28)); [-1, 1].forEach(s => H(tubo([[s * 36, 16, 0], [s * 40, -14, 0], [s * 38, -56, 2]], 12, 8, h))); },
      ondulado() { partido(); H(esf(0, -10, -22, 48, 50, 24, h, 28)); [-1, 1].forEach(s => [[40, 8, 6, 11], [48, -8, 4, 13], [44, -24, 4, 13], [51, -40, 2, 13], [42, -54, 0, 11], [24, -56, -16, 14], [6, -58, -20, 14]].forEach((q, i) => H(esf(s * q[0], q[1], q[2], q[3], q[3] * .95, q[3], i % 2 ? h : h2, 16)))); },
      chanel() { H(fio(.24, p => 1.44 + .52 * suave((Math.abs(p) - .8) / .5), 1.14), esf(0, -8, -14, 49, 28, 32, h, 28)); [-1, 1].forEach(s => H(esf(s * 42, -16, 6, 11, 22, 16, h))); },
      rabo() { partido(); H(toro(0, 28, -40, 8, 4, VERM, .9), tubo([[0, 28, -40], [22, 38, -56], [44, 14, -54], [46, -24, -44]], 9, 5, h), tubo([[2, 30, -42], [26, 32, -52], [38, 4, -52], [36, -28, -46]], 11, 4, h2)); },
      maria() { partido(); [-1, 1].forEach(s => H(toro(s * 42, 20, -8, 7, 3.5, VERM, 0), tubo([[s * 42, 20, -8], [s * 62, 26, -8], [s * 70, 0, -6], [s * 62, -28, -4]], 9, 4, h), esf(s * 63, 6, -7, 13, 20, 12, h2))); },
      coque() { partido(); H(esf(0, 56, -10, 20, 18, 20, h, 24), toro(0, 42, -9, 13, 4, OURO)); },
      trancas() { partido(); [-1, 1].forEach(s => { for (let i = 0; i < 6; i++) H(esf(s * (45 + i * .8), -4 - i * 11, 4, 9.5 - i * .5, 8, 9 - i * .5, i % 2 ? h : h2, 14)); H(toro(s * 49, -68, 4, 4.5, 3, VERM), cone(s * 49, -77, 4, 6, 14, h, PI)); }); },
      dreads() { padrao(); for (let i = 0; i < 17; i++) { const p = .95 + i * (2 * PI - 1.9) / 16, s = Math.sin(p), c = Math.cos(p); H(tubo([[s * 30, 30, c * 26], [s * 46, 8, c * 42], [s * 47, -20, c * 42], [s * 45, -46 - (i % 3) * 6, c * 40]], 5.2, 3.6, i % 2 ? h : h2, 10)); } },
      emo() { H(fio(.45, p => 1.62 + .62 * Math.exp(-(((p + .72) / .42) ** 2)) - .12 * Math.exp(-(((p - .5) / .4) ** 2)), 1.14)); },
      calvo() { H(casca((d, v) => f(d).map(n => n * (1.02 + .08 * Math.sin(v * PI))), PI * .4, PI * 1.6, 1.12, 2.05, 40, 14, h)); [-6, 0, 6].forEach(x => H(tubo([[x, 38, -4], [x + 3, 50, 4], [x + 12, 47, 12]], .9, .6, h, 8))); }
    })[a.cabelo]?.();
    if (['noel', 'elfo', 'touca', 'bone', 'cartola', 'chef', 'presente'].includes(a.chapeu)) { // chapéu fechado amassa o cabelo do topo
      cabelo.updateMatrixWorld(true); cabelo.traverse(m => { if (!m.isMesh) return; m.geometry.applyMatrix4(m.matrixWorld); const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < 14) continue; const q = suave((y - 14) / 12), x0 = p.getX(i), z0 = p.getZ(i), r = Math.hypot(x0, z0), lim = Math.sqrt(Math.max(0, 1 - Math.min(1, y / 46) ** 2)) * 42, k = r > lim ? 1 - q + q * lim / r : 1; p.setXYZ(i, x0 * k, Math.min(y, 38), z0 * k); } });
      cabelo.traverse(m => { if (m.isMesh) { m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); m.scale.set(1, 1, 1); } else m.position.set(0, 0, 0), m.rotation.set(0, 0, 0); });
    }
    G.add(cabelo);

    // sobrancelha, nariz e barba
    const pelo = gente ? tom(cab, cab === '#ffffff' ? -.05 : -.1) : PRETO, dy = a.sp === 'panetone' ? -6 : 0, ALTO = a.olhos === 'grande' || a.olhos === 'doido' ? 4 : 0;
    const sob = (pts, r) => O(tubo(cola(pts.map(p => [p[0], p[1] + dy + ALTO]), 1.6), r, r * .8, pelo, 10)), sobs = (pts, r) => [-1, 1].forEach(s => sob(pts.map(p => [p[0] * s, p[1]]), r));
    ({ fina: () => sobs([[9, 17], [15, 20], [23, 17]], 1.5), grossa: () => sobs([[8, 17], [15, 21], [24, 17]], 3.3), brava: () => sobs([[7, 13], [15, 17], [25, 21]], 2.7), surpresa: () => sobs([[9, 23], [16, 28], [23, 23]], 1.7), mono: () => sob([[-24, 17], [-14, 20], [0, 17], [14, 20], [24, 17]], 3) })[a.sobr]?.();
    const nz = z(0, -6), esfN = (r, c, y = -6) => O(esf(0, y, z(0, y) + r * .45, r, r * .92, r, c));
    const proprio = { gato: () => { const m = esf(0, -9, z(0, -9) + 1.5, 5.5, 4, 3.5, M('#ff7f96', 'b')); O(m); }, cachorro: () => O(esf(0, -7, z(0, -7) + 2, 9.5, 7, 6, M(PRETO, 'b'))), rena: () => O(esf(0, -8, z(0, -8) + 2, 9, 7, 6, M(PRETO, 'b'))), resmungao: () => O(esf(0, -7, z(0, -7) + 1, 7, 5, 5, '#ff9f5a')), pinguim: bico, peru: bico }[a.sp];
    function bico() { const m = cone(0, -11, nz + 7, 10, 22, '#ffa62b', PI / 2); m.scale.z = .62; O(m); }
    ({ botao() { if (proprio) proprio(); else if (gente) O(esf(0, -5, nz + 1, 5, 4.4, 5, tom(corpo, -.07))); }, redondo() { esfN(8, tom(corpo, -.1)); }, batata() { esfN(9.5, tom(corpo, -.1)); O(esf(-8, -8, nz - 1, 5.5, 5, 6, tom(corpo, -.1)), esf(8, -8, nz - 1, 5.5, 5, 6, tom(corpo, -.1))); }, pontudo() { O(tubo([[0, 3, nz - 5], [0, -4, nz + 5], [0, -8, nz + 15]], 4, 2.2, tom(corpo, -.08))); }, vermelho() { esfN(10, M('#ff2f45', 'b')); }, cenoura() { O(cone(0, -5, nz + 14, 6, 32, '#ff8a2b', PI / 2)); } })[a.nariz]();
    const b = M('#' + new T.Color(cab).offsetHSL(0, 0, cab === '#ffffff' ? 0 : .03).getHexString()), bz = z(0, -14);
    const bigode = (l, c) => [-1, 1].forEach(s => O(tubo(cola([[s * 2, -13], [s * l * .55, -14], [s * l, -14 + c]], 2.5), 5, 1.6, b, 14)));
    const manto = longa => { const mat = pintura(512, 512, x => { x.setTransform(512 / 110, 0, 0, 512 / 110, 256, 256); x.fillStyle = '#' + b.color.getHexString(); x.fillRect(-60, -60, 120, 120); x.strokeStyle = tom(cab, -.12); x.lineWidth = 1.1; for (let i = -48; i <= 48; i += 7) { x.beginPath(); x.moveTo(i, 8); x.quadraticCurveTo(i * .9 + 3, 30, i * .7, 54); x.stroke(); } elipse(x, corpo, 0, 23 + by, 18, 10); boca(x); });
      return casca((d, v) => { const p = f(d), q = 1.09 + .06 * Math.sin(v * PI) - .1 * (1 - suave(v * 8)); let y = p[1] * q; const k = longa ? suave((-y - 24) / 24) : suave((-y - 26) / 30); if (longa) y -= k * 34; return [p[0] * q * (longa ? 1 - .25 * k : 1), y - (longa ? 0 : 4 * k), p[2] * q + (longa ? 3 * k : 0)]; }, -1.75, 1.75, p => 1.88 - .5 * suave((Math.abs(p) - .75) / .9), PI, 44, 26, mat, 1); };
    ({ bigode: () => bigode(20, -3), bigodao() { bigode(32, 6); }, cavanha() { bigode(15, -7); O(esf(0, -37, z(0, -33) - 1, 10, 10, 7, b), cone(0, -47, z(0, -33) - 1, 7, 12, b, PI)); }, cheia: () => O(manto(false)), longa() { O(manto(true)); bigode(24, -4); } })[a.barba]?.();

    // olhos: ficam num grupo próprio para piscar
    const olhos = grupo(0, 3 + dy, 0), E = (...m) => olhos.add(...m), oz = (x, y = 0) => z(x, y + 3 + dy), ex = 15.5;
    const globo = (s, rx, ry, pr, dx = 0, dY = 0, iris = '#6b3f22', fundo = BRANCO) => { const x = s * ex, w = oz(x), g = grupo(x, 0, w - 2.5); g.rotation.y = s * .2; g.add(esf(0, 0, 0, rx, ry, 6, M(fundo, 'b'))); const zi = 6 * Math.sqrt(Math.max(0, 1 - (dx / rx) ** 2 - (dY / ry) ** 2)); g.add(esf(dx, dY, zi - .6, pr, pr * 1.08, 1.7, M(iris, 'b')), esf(dx, dY, zi + .2, pr * .62, pr * .68, 1.5, M('#170d18', 'b')), esf(dx + pr * .34, dY + pr * .42, zi + 1.1, pr * .28, pr * .28, .9, M(BRANCO, 'l'), 10)); E(g); return g; };
    const arco = (s, pts, r = 1.9) => E(tubo(pts.map(p => [p[0] * s, p[1], oz(p[0] * s, p[1]) + .8]), r, r, PRETO, 10)), dois = fn => [-1, 1].forEach(fn);
    const palp = (s, ang, c = corpo) => { const m = pos(malha(new T.SphereGeometry(1, 20, 12, 0, 2 * PI, 0, PI / 2), c), s * ex, 0, oz(s * ex) - 2.5, .35, s * .2, s * ang); m.scale.set(11.4, 12.4, 7.6); return m; };
    ({
      normal: () => dois(s => globo(s, 8.6, 10, 5.4, -s * .8)), grande: () => dois(s => globo(s, 12, 14, 7.8, -s * 1.2, 0, '#2f7fb8')),
      cilios: () => dois(s => { globo(s, 9, 10.5, 5.8, -s * .8, 0, '#3b8a5a'); [[20, 7, 26, 12], [23, 3.5, 29.5, 7], [15.5, 9.5, 18, 15.5]].forEach(q => E(tubo([[s * q[0], q[1], oz(s * q[0]) + 2], [s * q[2], q[3], oz(s * q[0]) + 4]], 1.2, .6, PRETO, 4))); }),
      feliz: () => dois(s => arco(s, [[8, -2], [15, 6], [22, -2]], 2.1)), sono: () => dois(s => { globo(s, 9.5, 10, 5.4, 0, -3); E(palp(s, 0, tom(corpo, -.1))); }),
      pisca: () => { globo(-1, 8.6, 10, 5.4, .8); arco(1, [[8, 5], [21, 0], [9, -4]], 2); }, bravo: () => dois(s => { globo(s, 9.5, 10, 4.6, -s * 2.4, -1.5, '#8e1f1f', '#fff6cf'); E(palp(s, .38, tom(corpo, -.16))); }),
      coracao: () => dois(s => { const m = extr(FC(10), 3, M('#ff3d63', 'b')); m.position.set(s * ex, 0, oz(s * ex) - 1); m.rotation.y = s * .25; E(m); }), estrela: () => dois(s => { const m = extr(FE(12), 3, M('#ffd23f', 'b')); m.position.set(s * ex, 0, oz(s * ex) - 1); m.rotation.y = s * .25; E(m); }),
      doido: () => { globo(-1, 13, 14, 4.6, 4, 5); globo(1, 8.5, 9, 3.6, -2.4, -3); }, tonto: () => dois(s => { arco(s, [[9.5, 6], [21.5, -6]], 1.9); arco(s, [[21.5, 6], [9.5, -6]], 1.9); })
    })[a.olhos]();

    // óculos
    const gz = Math.max(oz(-15), oz(15)) + 7, gy = 3 + dy, haste = c => dois(s => O(tubo([[s * 30, gy + 2, gz - 6], [s * 43, gy + 2, 4]], 1.3, 1.3, c, 4))), ponte = c => O(tubo([[-5, gy + 1, gz], [0, gy + 3, gz + 1.5], [5, gy + 1, gz]], 1.4, 1.4, c, 6));
    const lente = (s, S, c, x, aro) => { const g = grupo(s * 17, gy, gz - 1); g.rotation.y = s * .16; if (aro) { const p = S.getPoints(24).map(q => [q.x, q.y, .6]); g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(V), true, 'catmullrom', .2), 60, 1.7, 8, true), M(aro, 'b'))); } g.add(extr(S, .5, M(c, x), 0)); O(g); };
    const circ = r => forma2(Array.from({ length: 28 }, (_, i) => [r * Math.cos(i * PI / 14), r * Math.sin(i * PI / 14)])), quad = (w, q, p = 5) => forma2(Array.from({ length: 28 }, (_, i) => { const c = Math.cos(i * PI / 14), s = Math.sin(i * PI / 14), k = (Math.abs(c) ** p + Math.abs(s) ** p) ** (-1 / p); return [w * k * c, q * k * s]; }));
    ({
      redondo() { dois(s => lente(s, circ(13), '#cfeaff', 'v', '#8a5a2b')); ponte('#8a5a2b'); haste('#8a5a2b'); }, quadrado() { dois(s => lente(s, quad(13.5, 11), '#cfeaff', 'v', PRETO)); ponte(PRETO); haste(PRETO); },
      escuro() { dois(s => lente(s, quad(14, 10.5, 3.4), '#17121f', 'b', '#17121f')); ponte('#17121f'); haste('#17121f'); }, coracao() { dois(s => lente(s, FC(16), '#ff5f86', 'b', '#e01f50')); ponte('#e01f50'); haste('#e01f50'); }, estrela() { dois(s => lente(s, FE(18), '#ffd84f', 'b', '#e79a12')); ponte('#e79a12'); haste('#e79a12'); },
      esqui() { const arcoZ = (k, c, h0) => casca(d => [d[0] * k, gy + d[1] * h0 * 1.6, d[2] * (gz + k - 39)], -1.15, 1.15, .95, PI - .95, 30, 12, M(c, c === '#4fc3ff' ? 'b' : 'd')); O(arcoZ(45, '#ff8a2b', 17), arcoZ(46.5, '#4fc3ff', 12.5)); const f2 = toro(0, gy, 0, 43, 4, '#d65a12'); f2.scale.set(1, .93, 1.5); O(f2); },
      mono() { lente(1, circ(13), '#cfeaff', 'v', OURO); O(tubo([[29, gy - 6, gz - 3], [36, gy - 26, gz - 12], [33, gy - 44, gz - 14]], .9, .9, M(OURO, 'm'), 12)); }
    })[a.oculos]?.();

    // chapéu
    const k = AV.CORES.roupa[a.cChapeu], kd = tom(k, -.22), C = new T.Group(), Q = (...m) => C.add(...m), topo = f([0, 1, 0])[1], lado = Math.max(1, f([1, 0, 0])[0] / 41); C.position.y = topo - 40; C.scale.set(lado, 1, lado);
    const barra = (y, r, t, c) => { const m = toro(0, y, -3, r, t, c); m.rotation.x = PI / 2 - .14; m.scale.y = .97; return m; };
    ({
      noel() { Q(tubo([[0, 20, -4], [0, 38, -6], [12, 60, -8], [38, 66, -6], [56, 44, 0]], 40, 5, k, 28), barra(21, 39, 10, BRANCO), esf(58, 38, 1, 11, 11, 11, BRANCO)); },
      elfo() { Q(tubo([[0, 20, -4], [0, 40, -6], [4, 66, -8], [22, 92, -10]], 39, 3, k, 28), esf(23, 95, -10, 7, 7, 7, M(OURO, 'm'))); for (let i = 0; i < 12; i++) { const t = i * PI / 6, m = cone(Math.sin(t) * 41, 15, Math.cos(t) * 39 - 3, 11, 20, kd, PI); m.scale.z = .5; m.rotation.set(0, t, PI, 'YXZ'); Q(m); } Q(barra(24, 38, 5, kd)); },
      chifre() { const g = pos(malha(new T.TorusGeometry(43, 2.6, 10, 40, PI), k), 0, 2, -4); Q(g); dois(s => Q(tubo([[s * 16, 42, -4], [s * 24, 58, -4], [s * 38, 66, -2], [s * 38, 82, 0]], 4, 2.4, '#a8683a'), tubo([[s * 26, 60, -4], [s * 20, 76, 0]], 3, 2, '#a8683a', 8), esf(s * 21, 44, 0, 6, 6, 6, VERM), esf(s * 13, 44, 3, 5, 5, 5, VERDE))); },
      touca() { Q(casca(d => [d[0] * 45, d[1] * 52, d[2] * 43 - 3], -PI, PI, 0, 1.2, 48, 18, pintura(512, 64, x => { x.fillStyle = k; x.fillRect(0, 0, 512, 64); x.fillStyle = kd; for (let i = 0; i < 512; i += 32) x.fillRect(i, 0, 11, 64); })), barra(16, 41, 9, kd), esf(0, 57, -4, 13, 13, 13, BRANCO)); },
      bone() { Q(casca(d => [d[0] * 45, d[1] * 48, d[2] * 44 - 2], -PI, PI, 0, 1.12, 48, 18, k), esf(0, 47, -2, 4, 3, 4, kd)); const v = esf(0, 23, 40, 32, 3.6, 27, kd); v.rotation.x = .1; Q(v, barra(20, 40, 2.6, kd)); },
      cartola() { Q(cil(0, 28, -3, 56, 56, 4, k, 40), cil(0, 56, -3, 31, 36, 54, k, 40), cil(0, 37, -3, 33, 33.6, 13, VERM, 40)); },
      coroa() { const n = 7; Q(pos(malha(new T.CylinderGeometry(37, 34, 20, 40, 1, true), M('#ffbf2b', 'd')), 0, 38, -3), toro(0, 28, -3, 34.5, 3, M('#ffbf2b', 'm'))); for (let i = 0; i < n; i++) { const t = i * 2 * PI / n, X = Math.sin(t) * 36.5, Z = Math.cos(t) * 36.5 - 3, m = cone(X, 55, Z, 12, 22, '#ffbf2b'); m.scale.z = .3; m.rotation.y = t; Q(m, esf(X, 67, Z, 4, 4, 4, M('#ffe38a', 'b'), 12), esf(X * .98, 39, Z + .5 * Math.sign(Z), 4.6, 4.6, 4.6, M(i % 2 ? '#2f6fed' : VERM, 'b'), 12)); } },
      aureola() { const m = toro(0, 62, -4, 27, 4, M('#ffe27a', 'l')); m.rotation.x = PI / 2 - .25; Q(m); },
      estrela() { const m = extr(FE(27), 7, M('#ffcf3a', 'b'), 3); m.position.set(0, 62, -4); Q(m); dois(s => Q(esf(s * 6, 64, 7, 2.2, 3, 1.5, PRETO, 10))); Q(tubo([[-6, 57, 6.5], [0, 53, 7], [6, 57, 6.5]], 1.2, 1.2, PRETO, 8)); },
      laco() { dois(s => { const m = esf(s * 19, 48, 4, 18, 13, 7, k); m.rotation.z = s * .3; Q(m); const t = esf(s * 11, 35, 8, 6, 12, 4, kd); t.rotation.z = s * .5; Q(t); }); Q(esf(0, 46, 7, 7, 8, 7, kd)); },
      festa() { const m = pos(malha(new T.ConeGeometry(25, 58, 32, 1), pintura(256, 128, x => { x.fillStyle = k; x.fillRect(0, 0, 256, 128); LUZ.forEach((c, i) => { x.fillStyle = c; for (let j = 0; j < 7; j++) { x.beginPath(); x.ellipse((i * 51 + j * 83) % 256, 14 + j * 17, 7, 7, 0, 0, 7); x.fill(); } }); })), 4, 64, -3, 0, 0, -.1); Q(m, esf(7, 94, -3, 8, 8, 8, OURO)); },
      chef() { Q(cil(0, 34, -3, 37, 38, 26, BRANCO, 40), esf(0, 60, -3, 34, 24, 34, BRANCO)); for (let i = 0; i < 7; i++) { const t = i * 2 * PI / 7; Q(esf(Math.sin(t) * 30, 58, Math.cos(t) * 30 - 3, 20, 19, 20, i % 2 ? '#fbfbff' : BRANCO)); } },
      pisca() { for (let j = 0; j < 2; j++) { const P = Array.from({ length: 25 }, (_, i) => { const t = i * PI / 12; return [Math.sin(t) * 43, 24 + j * 13 + 5 * Math.sin(t * 3 + j * 2), Math.cos(t) * (42 - j * 6) - 2].map((v, q) => q === 1 ? v : v * (j ? .88 : 1)); }); Q(tubo(P, 1.4, 1.4, '#0f5a40', 90)); P.forEach((p, i) => { if (i % 2 === 0 && i < 24) Q(esf(p[0] * 1.05, p[1] - 3, p[2] * 1.05, 4.2, 5.8, 4.2, M(LUZ[(i / 2 + j) % 5], 'l'), 12)); }); } },
      presente() { Q(caixa(0, 58, -3, 58, 44, 56, 4, k), caixa(0, 58, -3, 13, 44.8, 57, 1, OURO), caixa(0, 58, -3, 59, 44.8, 13, 1, OURO), caixa(0, 76, -3, 64, 10, 62, 4, k)); dois(s => { const m = toro(s * 12, 88, -3, 9, 4, OURO, 0); m.scale.y = .75; m.rotation.z = s * .4; Q(m); }); },
      frango() { Q(cil(0, 42, -2, 34, 40, 4, '#eef2f8', 40), esf(0, 58, -2, 30, 19, 25, M('#c4742c', 'b'), 28), esf(0, 64, 10, 20, 13, 14, M('#d08438', 'b'))); dois(s => { Q(tubo([[s * 24, 56, 10], [s * 32, 66, 20], [s * 34, 76, 22]], 11, 4, M('#b9672a', 'b')), esf(s * 32, 80, 23, 4, 4, 4, BRANCO, 10), esf(s * 38, 79, 22, 4, 4, 4, BRANCO, 10)); }); [[-30, 14], [0, 30], [28, 16], [-16, 26], [16, 28]].forEach(q => Q(esf(q[0], 46, q[1], 8, 4, 7, '#3fae5a', 10))); }
    })[a.chapeu]?.(); G.add(C);
    funde(G); funde(olhos); G.add(olhos); return { G, olhos };
  }

  /* ---------- corpo inteiro ---------- */
  function monta(a) {
    const [sh, w, hip, bw, lw, th] = { magro: [25, 19, 20, 11, 12, 56], medio: [31, 28, 27, 13, 15, 58], forte: [46, 31, 28, 19, 17, 64], gordo: [37, 47, 40, 16, 19, 60], bolinha: [44, 60, 48, 17, 20, 66] }[a.fisico];
    const leg = { mini: 14, pequeno: 26, media: 44, alto: 64, gigante: 84 }[a.altura], HY = 10 + leg, TY = HY + th, CY = TY + 43, hx = Math.max(11, hip * .5), pz = a.fisico === 'bolinha' || a.fisico === 'gordo' ? .92 : .8;
    const corpo = a.sp in AV.BICHO ? (AV.BICHO[a.sp] || AV.CORES.pelo[a.cPelo]) : AV.CORES.pele[a.cPele], roupa = AV.CORES.roupa;
    const C = roupa[a.cTop], CD = tom(C, -.24), Q = roupa[a.cBaixo], K = roupa[a.cPe], X = roupa[a.cExtra], claro = C === '#ffffff' ? VERM : BRANCO;
    const raiz = new T.Group(), tronco = grupo(0, 0, 0), P = (...m) => tronco.add(...m), dois = fn => [-1, 1].forEach(fn);

    // tronco: perfil girado, com a roupa pintada em volta
    const perfil = new T.CatmullRomCurve3([[.01, HY - 9], [hip * .72, HY - 8], [hip * 1.02, HY + 2], [Math.max(w, hip * .96), HY + th * .34], [(w + sh) / 2, HY + th * .62], [sh * .98, TY - 13], [sh * .74, TY - 3], [11, TY + 3], [9, TY + 9]].map(p => V([...p, 0]))).getPoints(48);
    const raioEm = y => { for (let i = 1; i < perfil.length; i++) if (perfil[i].y >= y) { const p = perfil[i - 1], q = perfil[i], t = (y - p.y) / (q.y - p.y || 1); return p.x + (q.x - p.x) * t; } return 9; };
    const pele = (t, y, fora = 0) => { const r = raioEm(y) + fora; return [Math.sin(t) * r, y, Math.cos(t) * r * pz]; };
    const gira = (pts, cor, extra = 0) => { const m = malha(new T.LatheGeometry(pts.map(p => new T.Vector2(p.x ?? p[0], p.y ?? p[1])), 48, PI, 2 * PI), cor); m.scale.z = pz * (1 + extra); return m; };
    const faixa = (y, h, cor, fora = 1.5) => P(gira([[raioEm(y) - 1, y], [raioEm(y) + fora, y + .8], [raioEm(y + h / 2) + fora + .6, y + h / 2], [raioEm(y + h) + fora, y + h - .8], [raioEm(y + h) - 1, y + h]], cor));
    const y0 = HY - 9, alto = th + 18, RM = Math.max(w, sh) * .92, volta = 2 * PI * RM;
    const corBaixo = { jeans: '#3f64a8', cueca: BRANCO }[a.baixo] || Q;
    const pinta = x => { // desenha com x = 0 na frente e y descendo a partir do ombro
      const cx = 768 / volta, cy = 384 / alto; x.setTransform(cx, 0, 0, cy, 384, cy * 9);
      const L = volta, tudo = c => { x.fillStyle = c; x.fillRect(-L, -20, 2 * L, th + 60); }, fx = (y, h, c) => { x.fillStyle = c; x.fillRect(-L, y, 2 * L, h); }, cam = (c, d) => { x.fillStyle = c; x.fill(new Path2D(d)); }, bola = (X0, Y, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(X0, Y, r, 0, 7); x.fill(); };
      const zig = (y, c, am = 5) => { x.strokeStyle = c; x.lineWidth = 3.2; x.lineJoin = 'round'; x.beginPath(); const n = Math.round(L / 9), p = L / n; for (let i = -n; i <= n; i++) x.lineTo(i * p, y + (i % 2 ? am : 0)); x.stroke(); };
      const gola = (c, r = 13) => cam(c, `M${-r},-20 L${-r},0 Q0,${r * 1.5} ${r},0 L${r},-20Z`), cor2 = (X0, Y, s, c) => cam(c, `M${X0},${Y + s} C${X0 - s * 1.7},${Y - s * .1} ${X0 - s * .8},${Y - s * 1.3} ${X0},${Y - s * .35} C${X0 + s * .8},${Y - s * 1.3} ${X0 + s * 1.7},${Y - s * .1} ${X0},${Y + s}Z`);
      tudo(corpo);
      ({
        camiseta() { tudo(C); gola(corpo, 11); }, regata() { tudo(C); gola(corpo, 17); dois(s => cam(corpo, `M${s * RM * 1.15},-20 L${s * RM * 1.15},16 Q${s * RM * 1.55},26 ${s * RM * 1.95},16 L${s * RM * 1.95},-20Z`)); },
        moletom() { tudo(C); cam(CD, `M-17,${th - 4} L-12,${th - 22} L12,${th - 22} L17,${th - 4}Z`); }, sueter() { tudo(C); zig(9, claro); zig(th - 11, claro); const v = C === '#0f7a55' ? '#ffd23f' : '#138a5c'; cam(v, 'M0,18 L9,30 L5,30 L12,42 L-12,42 L-5,30 L-9,30Z'); x.fillStyle = '#6b3f22'; x.fillRect(-2, 42, 4, 4); bola(0, 18, 2.4, OURO); [-1, 1].forEach(s => [22, 36].forEach(y => bola(s * 24, y, 2, claro))); },
        noel() { tudo(C); x.fillStyle = BRANCO; x.fillRect(-6, -20, 12, th + 40); }, elfo() { tudo(C); cam(CD, `M${-L},-20 L${L},-20 L${L},4 ` + Array.from({ length: 25 }, (_, i) => `L${L - i * L / 12},${i % 2 ? 4 : 16}`).join(' ') + 'Z'); [24, 34].forEach(y => bola(0, y, 2.6, OURO)); },
        terno() { tudo(C); cam(BRANCO, 'M-14,-20 L0,38 L14,-20Z'); cam(VERM, 'M-3.5,2 L3.5,2 L5.5,24 L0,32 L-5.5,24Z M-4,-4 L4,-4 L2.6,3 L-2.6,3Z'); cam(CD, 'M-14,-20 L-19,-20 L-20,10 L0,40Z M14,-20 L19,-20 L20,10 L0,40Z'); bola(0, 45, 2, CD); bola(0, 53, 2, CD); },
        listrada() { tudo(BRANCO); for (let y = -18; y < th + 20; y += 16) fx(y + 4, 8, C === '#ffffff' ? VERM : C); gola(corpo, 11); }, havaiana() { tudo(C); for (let i = 0; i < 26; i++) { const X0 = ((i * .618) % 1 - .5) * L, Y = (i * 2.3) % (th + 4), c = [claro, OURO, '#ff8be0'][i % 3]; for (let j = 0; j < 5; j++) bola(X0 + 4 * Math.cos(j * 1.2566), Y + 4 * Math.sin(j * 1.2566), 3, c); bola(X0, Y, 2, '#ff7a2b'); } gola(corpo, 12); },
        xadrez() { tudo(C); x.globalAlpha = .42; x.fillStyle = claro; const n = Math.round(L / 20); for (let i = -n; i <= n; i++) x.fillRect(i * L / n + 5, -20, 8, th + 50); for (let y = -14; y < th + 20; y += 20) fx(y, 8, claro); x.globalAlpha = 1; [12, 28, 44].forEach(y => bola(0, y, 2.4, claro)); },
        heroi() { tudo(C); cam(OURO, 'M-19,10 L19,10 L15,28 L0,40 L-15,28Z'); x.fillStyle = C === '#ffc93c' ? VERM : C; x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 4.6 : 10, t = PI * i / 5 - PI / 2; x.lineTo(r * Math.cos(t), 23 + r * Math.sin(t)); } x.fill(); },
        vestido() { tudo(C); gola(corpo, 13); fx(th * .55, 6, claro); }, presente() { tudo(C); }, arvore() { tudo(VERDE); },
        avental() { if (a.sp !== 'peru') { tudo('#e9eef6'); gola(corpo, 11); } cam(C, `M-15,4 L15,4 L18,24 L36,30 L36,${th + 20} L-36,${th + 20} L-36,30 L-18,24Z`); x.strokeStyle = C; x.lineWidth = 3.4; x.beginPath(); x.moveTo(-14, 5); x.lineTo(-12, -14); x.moveTo(14, 5); x.lineTo(12, -14); x.stroke(); cor2(0, 40, 8, claro); },
        nada() {
          if (a.sp === 'pinguim') { x.fillStyle = BRANCO; x.beginPath(); x.ellipse(0, th * .6, RM * .95, th * .62, 0, 0, 7); x.fill(); } else if (a.sp === 'biscoito') { bola(0, 16, 4.6, VERM); bola(0, 34, 4.6, VERDE); zig(th - 6, BRANCO); }
          else if (a.sp === 'resmungao') { x.fillStyle = tom(corpo, .42); x.beginPath(); x.ellipse(0, th * .55, RM * .75, th * .44, 0, 0, 7); x.fill(); } else if (a.sp !== 'neve') { x.strokeStyle = tom(corpo, -.22); x.lineWidth = 2.2; x.lineCap = 'round'; x.stroke(new Path2D(a.fisico === 'forte' ? 'M-26,24 Q-13,33 0,24 Q13,33 26,24 M0,28 L0,50 M-9,38 L9,38 M-8,47 L8,47' : `M-17,20 Q-11,24 -5,20 M5,20 Q11,24 17,20`)); bola(0, th * .74, 2, tom(corpo, -.3)); }
        }
      })[a.top]();
      if (!['vestido', 'arvore', 'presente'].includes(a.top)) fx(th - 5, 40, corBaixo);
      if (a.baixo === 'cueca') { cor2(-12, th + 1, 4, '#ff3d63'); cor2(12, th + 1, 4, '#ff3d63'); }
    };
    const g = gira(perfil, pintura(768, 384, pinta)), up = g.geometry.attributes.position, uu = g.geometry.attributes.uv; for (let i = 0; i < up.count; i++) uu.setY(i, (up.getY(i) - y0) / alto); P(g);
    if (['noel', 'elfo', 'heroi'].includes(a.top)) { faixa(HY + 6, 9, a.top === 'heroi' ? OURO : '#2b1d33'); const b = pele(0, HY + 10, 2.4); P(caixa(b[0], b[1], b[2], 15, 13, 4, 2, M(OURO, 'm')), caixa(b[0], b[1], b[2] + 1, 8, 6, 4, 1, a.top === 'heroi' ? VERM : '#2b1d33')); }
    if (a.top === 'noel') faixa(HY - 3, 8, BRANCO, 3);
    if (a.top === 'moletom') { const t = toro(0, TY + 1, -5, 17, 6.5, CD); t.rotation.x = PI / 2 + .25; P(t); dois(s => P(tubo([pele(s * .28, TY - 6, 1.5), pele(s * .24, TY - 24, 1.5)], 1.1, 1.3, claro, 6))); }
    if (['camiseta', 'sueter', 'listrada', 'xadrez', 'terno'].includes(a.top)) { const t = toro(0, TY + 1, 0, 12.5, 3, a.top === 'terno' ? BRANCO : CD); P(t); }
    if (a.sp === 'neve' && a.top === 'nada') [14, 30, 46].forEach(y => P(esf(...pele(0, TY - y, 1), 3.8, 3.8, 3, '#2b2233', 10)));
    const mw = a.top === 'presente' ? w + 16 : a.top === 'arvore' ? Math.max(sh, w) + 14 : Math.max(sh, w);
    if (a.top === 'presente') { const l = (w + 15) * 2, d = (w * pz + 14) * 2, y = HY + th * .42; P(caixa(0, y, 0, l, th * .84, d, 4, C), caixa(0, y, 0, 15, th * .84 + .6, d + .8, 1, OURO), caixa(0, HY + th * .82, 0, l + 8, 12, d + 8, 4, CD), caixa(0, HY + th * .82, 0, 16, 12.6, d + 9, 1, OURO)); dois(s => { const m = toro(s * 11, HY + th * .82 + 2, d / 2 + 7, 8, 4, OURO, 0); m.scale.y = .72; m.rotation.z = s * .45; P(m); }); }
    if (a.top === 'arvore') { [[HY - 12, mw + 14, 34], [HY + 12, mw + 5, 32], [HY + 34, mw - 6, 30]].forEach(([y, r, h], j) => { const m = cil(0, y + h / 2, 0, r, r * .45, h, j % 2 ? '#148f62' : '#0f7a55', 40); m.scale.z = pz; P(m); for (let i = 0; i < 9; i++) { const t = i * PI / 4.5 + j * .4; P(esf(Math.sin(t) * r * .93, y + 5, Math.cos(t) * r * .93 * pz, 5, 5, 5, M(LUZ[(i + j) % 5], 'l'), 12)); } }); }
    const saia = (ini, r0, r1, y1, c) => P(gira(Array.from({ length: 9 }, (_, i) => { const t = i / 8; return [r1 + (r0 - r1) * t + Math.sin(t * PI) * 2, y1 + (ini - y1) * t]; }), M(c, 'd')));
    if (a.top === 'vestido') { saia(HY + th * .42, Math.max(w, hip) * 1.0, w + 22, HY - Math.min(34, leg * .6), C); } else if (a.baixo === 'saia') saia(HY + 5, hip + 1.5, hip + 15, HY - Math.min(30, leg * .55), Q);

    // rabo, costas e pescoço
    const tras = -raioEm(HY + 4) * pz;
    ({
      gato: () => P(tubo([[0, HY + 2, tras + 4], [12, HY - 2, tras - 20], [34, HY + 16, tras - 26], [40, HY + 44, tras - 18]], 5.5, 4.5, corpo)), cachorro: () => P(tubo([[0, HY + 4, tras + 4], [10, HY + 14, tras - 14], [22, HY + 34, tras - 14]], 5.5, 3, corpo)), rena: () => P(esf(0, HY + 6, tras - 3, 9, 8, 8, '#f0d9b5')),
      resmungao: () => P(tubo([[0, HY + 2, tras + 4], [24, HY - 4, tras - 16], [44, HY + 22, tras - 10]], 4.5, 3, corpo), esf(45, HY + 28, tras - 10, 9, 10, 9, '#ff9f5a')),
      peru() { [-78, -52, -26, 0, 26, 52, 78].forEach((q, i) => { const m = grupo(0, HY + 22, tras - 5, esf(0, 58, 0, 18, 50, 5, [VERM, '#ff8a2b', OURO][i % 3]), esf(0, 84, 3, 9, 16, 4, '#8f4f2c')); m.rotation.z = q * PI / 180; P(m); }); }
    })[a.sp]?.();
    const ombro = -raioEm(TY - 14) * pz, ny = TY + 1;
    ({
      capa() { P(casca(d => { const t = Math.atan2(d[0], d[2]), v = Math.acos(d[1]) / PI, r = sh * .9 + 6 + (mw * .35 + 12) * v; return [Math.sin(t) * r, TY + 2 - v * (TY - 14), Math.cos(t) * r * (pz + .1) - 2 + Math.sin(t * 7) * 2.5 * v]; }, PI * .55, PI * 1.45, .02, PI - .02, 40, 20, M(X, 'd'))); const t = toro(0, ny, 0, 17, 4, X); P(t, esf(0, ny - 2, 17, 5, 5, 4, M(OURO, 'm'))); },
      asas() { dois(s => [[34, 30, 32, .75], [44, 14, 28, 1.25], [36, -4, 22, 1.75], [26, -16, 15, 2.1]].forEach((q, i) => { const m = esf(s * q[0], TY - 8 + q[1], ombro - 12 + i * 1.5, 11, q[2], 5, i % 2 ? '#eef4ff' : BRANCO); m.rotation.z = -s * q[3]; P(m); })); },
      saco() { P(esf(-26, TY - 26, ombro - 26, 38, 40, 30, '#a8683a', 28), tubo([[-24, TY + 8, ombro - 20], [-20, TY + 22, ombro - 12]], 11, 14, '#96592f', 8), toro(-23, TY + 12, ombro - 18, 11, 3, OURO), caixa(-46, TY + 16, ombro - 22, 20, 20, 20, 2, VERDE), caixa(-46, TY + 16, ombro - 22, 5, 20.6, 20.6, 1, OURO)); },
      cachecol() { const t = toro(0, ny + 1, 1, 18, 8, X); t.scale.set(1.12, 1, 1); P(t); const c = X === '#ffffff' ? VERM : BRANCO, z0 = raioEm(TY - 18) * pz; P(caixa(13, TY - 22, Math.max(z0, 20) + 5, 15, 40, 6, 3, tom(X, -.1)), caixa(13, TY - 34, Math.max(z0, 20) + 5.4, 15.4, 5, 6.4, 1, c), caixa(13, TY - 26, Math.max(z0, 20) + 5.4, 15.4, 3, 6.4, 1, c)); },
      luzes() { const p = Array.from({ length: 21 }, (_, i) => { const t = i * PI / 10, d = (Math.cos(t) + 1) / 2; return pele(t, TY - 6 - 24 * d * d, 2.5); }); P(tubo(p, 1.3, 1.3, '#0f5a40', 60)); p.slice(0, 20).forEach((q, i) => P(esf(q[0] * 1.05, q[1] - 4, q[2] * 1.06, 4, 5.6, 4, M(LUZ[i % 5], 'l'), 12))); },
      borboleta() { const z0 = raioEm(TY - 5) * pz * .8 + 6; dois(s => { const m = cone(s * 10, TY - 4, z0, 10, 19, X, 0, s * PI / 2); m.scale.z = .5; P(m); }); P(esf(0, TY - 4, z0 + 1, 5, 5.5, 4.5, tom(X, -.2))); },
      sino() { P(toro(0, ny, 0, 17, 4.5, X), esf(0, ny - 9, 19, 8, 8, 8, M(OURO, 'm')), esf(0, ny - 14, 23, 2, 2, 2, PRETO, 8)); },
      flores() { for (let i = 0; i < 18; i++) { const t = i * PI / 9, d = (Math.cos(t) + 1) / 2, q = pele(t, TY - 4 - 22 * d * d, 4), c = ['#ff6b87', '#ffd23f', '#ff8be0', '#ffffff'][i % 4]; for (let j = 0; j < 5; j++) P(esf(q[0] + 4 * Math.cos(j * 1.2566) * Math.cos(t), q[1] + 4 * Math.sin(j * 1.2566), q[2] - 4 * Math.cos(j * 1.2566) * Math.sin(t), 3.6, 3.6, 3, c, 8)); P(esf(q[0] * 1.05, q[1], q[2] * 1.05, 2.8, 2.8, 2.8, '#ff9d2b', 8)); } }
    })[a.extra]?.();
    funde(tronco); raiz.add(tronco);

    // braços: ombro > cotovelo > mão
    const manga = { regata: 0, nada: 0, avental: a.sp === 'peru' ? 0 : 1, vestido: 1, camiseta: 1, havaiana: 1, presente: 0 }[a.top] ?? 2, galho = a.sp === 'neve' && !manga, rb = galho ? 2.4 : bw * .56, corM = a.top === 'arvore' ? VERDE : a.top === 'listrada' ? BRANCO : a.top === 'avental' ? '#e9eef6' : C, L1 = 23, L2 = 21;
    const cap = (r, L, cor) => pos(malha(new T.CapsuleGeometry(r, L, 6, 16), cor), 0, -L / 2, 0);
    const braco = s => {
      const o = grupo(s * (sh - 3), TY - 13, 0), c1 = grupo(0, 0, 0), cot = grupo(0, -L1, 0), c2 = grupo(0, 0, 0), mao = grupo(0, -L2 - 3, 0), cb = galho ? '#7a4a2a' : corpo;
      c1.add(cap(rb, L1, manga === 2 ? corM : cb)); if (manga) c1.add(cap(rb + 2, manga === 1 ? L1 * .72 : L1, corM)); c2.add(cap(manga === 2 ? rb + 1.6 : rb, L2 - (manga === 2 ? 3 : 0), manga === 2 ? corM : cb));
      if (a.top === 'listrada') [5, 15].forEach(y => c1.add(cil(0, -y, 0, rb + 2.5, rb + 2.5, 5, C === '#ffffff' ? VERM : C)));
      if (manga === 2) c2.add(toro(0, -L2 + 3, 0, rb + .6, 2.4, a.top === 'noel' ? BRANCO : a.top === 'terno' ? BRANCO : tom(corM, -.22)));
      const luva = ['noel', 'elfo'].includes(a.top) ? (a.top === 'noel' ? '#2b1d33' : BRANCO) : cb, rm = Math.max(6.6, bw * .56);
      if (galho) mao.add(tubo([[0, 0, 0], [-4, -8, 2]], 2, 1.2, cb, 4), tubo([[0, 0, 0], [4, -8, 2]], 2, 1.2, cb, 4), tubo([[0, 0, 0], [0, -9, -2]], 2, 1.2, cb, 4)); else mao.add(esf(0, -2, 0, rm * .92, rm * 1.08, rm, luva), esf(-s * rm * .55, -1, rm * .72, rm * .38, rm * .62, rm * .4, luva, 12));
      funde(c1); funde(c2); funde(mao); cot.add(c2, mao); o.add(c1, cot); raiz.add(o); return { o, cot, mao, s };
    };
    const bE = braco(-1), bD = braco(1), item = new T.Group(), I = (...m) => item.add(...m);
    ({
      bengala() { const p = [[0, -34, 0], [0, 0, 0], [0, 28, 0], [6, 42, 0], [18, 43, 0], [24, 30, 0]], g2 = tubo(p, 4.6, 4.6, pintura(256, 32, x => { x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 32); x.strokeStyle = '#e0213d'; x.lineWidth = 11; for (let i = -40; i < 300; i += 28) { x.beginPath(); x.moveTo(i, -4); x.lineTo(i + 28, 36); x.stroke(); } }), 40); g2.children[1].material = g2.children[2].material = M(BRANCO); I(g2); },
      caneca() { I(cil(0, 6, 4, 10, 11.5, 22, VERM), cil(0, 16.6, 4, 10, 10, 1.6, '#5a2c14')); const t = toro(13, 5, 4, 6.5, 2.2, VERM, 0); I(t); [[-3, 1], [4, 6], [1, 8]].forEach(q => I(caixa(q[0], 18.5, q[1], 5, 4, 5, 1.6, BRANCO))); },
      coxa() { I(tubo([[0, -10, 3], [0, 12, 3]], 3, 3, BRANCO, 4), esf(-3.4, -13, 3, 4.4, 4.4, 4.4, BRANCO, 12), esf(3.4, -13, 3, 4.4, 4.4, 4.4, BRANCO, 12), tubo([[0, 10, 3], [0, 22, 3], [0, 34, 3]], 7, 15, M('#b9672a', 'b'))); item.rotation.z = -.2; },
      presente() { I(caixa(0, 9, 7, 28, 25, 26, 2.5, '#2f6fed'), caixa(0, 9, 7, 7, 25.6, 26.6, 1, OURO), caixa(0, 9, 7, 28.6, 25.6, 7, 1, OURO)); dois(s => { const m = toro(s * 6, 25, 7, 5, 2.4, OURO, 0); m.rotation.z = s * .4; I(m); }); },
      vela() { I(cil(0, 12, 2, 1.1, 1.1, 42, '#6b6474', 8)); const s = extr(FE(13), 2.4, M('#ffe27a', 'l')); s.position.set(0, 40, 1); I(s); for (let i = 0; i < 9; i++) I(esf(18 * Math.cos(i * .7), 40 + 18 * Math.sin(i * .7), 3, 1.8, 1.8, 1.8, M('#ffd23f', 'l'), 8)); },
      celular() { I(caixa(0, 13, 6, 19, 34, 4, 3, '#241a2e'), caixa(0, 13.5, 7.4, 15.5, 27, 2, 1, M('#7ce0ff', 'l'))); }, colher() { I(cil(0, 8, 2, 2.3, 2.3, 46, '#c98544', 12), esf(0, 38, 2, 10, 13, 4.5, '#c98544')); }
    })[a.mao]?.(); funde(item); bD.mao.add(item);

    // pernas: quadril > joelho > pé
    const rl = lw * .56, meia = (HY - 9) / 2, cb = { calca: Q, jeans: '#3f64a8', noel: Q }[a.baixo], esc = lw / 15;
    const perna = s => {
      const q = grupo(s * hx, HY - 1, 0), c1 = grupo(0, 0, 0), j = grupo(0, -meia, 0), c2 = grupo(0, 0, 0), cor1 = cb || corpo;
      c1.add(cap(cb ? rl + 1.4 : rl, meia, cor1)); c2.add(cap(cb && a.pe !== 'bota' ? rl + 1.2 : rl - (cb ? 1.5 : 0), Math.max(1, meia - 3), cor1));
      if (['short', 'florida'].includes(a.baixo)) { c1.add(pos(malha(new T.CylinderGeometry(rl + 3, rl + 4, meia * .9, 20), Q), 0, -meia * .42, 0)); if (a.baixo === 'florida') for (let i = 0; i < 6; i++) c1.add(esf(Math.sin(i * 1.05) * (rl + 3), -meia * (.25 + .4 * (i % 2)), Math.cos(i * 1.05) * (rl + 3), 3.4, 3.4, 1.8, i % 2 ? OURO : BRANCO, 8)); }
      if (a.baixo === 'meia') [c1, c2].forEach((c, z) => { c.clear(); c.add(cap(rl, meia - z * 3, BRANCO)); for (let y = 3; y < meia; y += 10) c.add(cil(0, -y, 0, rl + .5, rl + .5, 5, Q)); });
      if (a.baixo === 'noel' && a.pe !== 'bota') c2.add(toro(0, -meia + 5, 0, rl + 1, 3, BRANCO));
      const p = grupo(0, -meia - 8, 0), Z = (...m) => p.add(...m); p.scale.setScalar(esc);
      ({
        nada() { Z(esf(0, 5, 5, 8, 5.4, 13, corpo)); [-5, -1.6, 1.8, 5].forEach((x, i) => Z(esf(x, 3.6, 16.5 - i * .6 * s, 2.4, 2.6, 3, corpo, 8))); }, tenis() { Z(esf(0, 7, 5, 9.6, 8, 15, K), caixa(0, 2, 5, 19, 4.6, 31, 2.2, K === '#ffffff' ? '#d8dfee' : BRANCO), esf(0, 6, 15, 7.6, 5, 5.5, BRANCO)); [8, 12].forEach((y, i) => Z(tubo([[-5, y + 2, 11 - i * 5], [5, y + 2, 11 - i * 5]], 1, 1, BRANCO, 3))); },
        bota() { Z(cil(0, 13, -1, 9.6, 10.5, 20, K), esf(0, 7, 6, 10, 8, 15, K), caixa(0, 1.8, 5, 20, 3.6, 31, 1.6, tom(K, -.35)), toro(0, 23, -1, 10, 4, BRANCO)); }, chinelo() { Z(esf(0, 6, 5, 7.6, 4.6, 12.5, corpo), caixa(0, 1.8, 5, 18, 3.6, 31, 1.8, K), tubo([[-8, 4, 3], [-4, 10, 8], [0, 9, 15]], 1.6, 1.6, K, 8), tubo([[8, 4, 3], [4, 10, 8], [0, 9, 15]], 1.6, 1.6, K, 8)); },
        elfo() { Z(esf(0, 6, 4, 9, 7.4, 14, K), tubo([[0, 6, 14], [0, 6, 24], [0, 14, 31], [0, 20, 25]], 6, 2.4, K), esf(0, 21, 24, 4, 4, 4, M(OURO, 'm'), 12)); const t = toro(0, 14, -1, 8.6, 3, tom(K, -.25)); Z(t); }, pantufa() { Z(esf(0, 8, 6, 12, 9, 16, '#ffc4da')); [-1, 1].forEach(x => { const m = esf(x * 5, 19, 5, 3.4, 11, 3, BRANCO, 12); m.rotation.x = -.5; Z(m, esf(x * 4.4, 11.5, 18, 1.5, 1.8, 1.3, PRETO, 8)); }); Z(esf(0, 9, 21.5, 2, 1.6, 1.5, '#ff6b87', 8)); },
        patins() { Z(cil(0, 18, -1, 9.4, 10, 18, K), esf(0, 12, 6, 9.6, 8, 14, K), caixa(0, 5.8, 5, 15, 3, 29, 1.2, BRANCO)); [-6, 15].forEach(z => [-1, 1].forEach(x => Z(pos(malha(new T.CylinderGeometry(4.6, 4.6, 5, 16), OURO), x * 5.5, 3, z, 0, 0, PI / 2)))); }
      })[a.pe]();
      funde(c1); funde(c2); funde(p); j.add(c2, p); q.add(c1, j); raiz.add(q); return { q, j, p, s };
    };
    const pE = perna(-1), pD = perna(1);
    const cab = cabeca(a, corpo), gc = grupo(0, CY, 0, cab.G); cab.G.scale.setScalar(1.14); raiz.add(gc);
    const chao = pos(new T.Mesh(new T.CircleGeometry(1, 40), sombra), 0, .4, 2, -PI / 2); chao.scale.set(mw + 24, (mw + 24) * .55, 1); raiz.add(chao);
    return { raiz, tronco, gc, olhos: cab.olhos, bE, bD, pE, pD, item, itemZ: item.rotation.z, chao, CY, TY, HY, th, leg, aberto: Math.max(.16, Math.asin(Math.min(.95, Math.max(0, mw + bw * .55 - sh + 3) / (L1 + L2)))), fecha: a.olhos !== 'feliz' && a.olhos !== 'tonto' };
  }
  const sombra = new T.MeshBasicMaterial({ transparent: true, depthWrite: false, map: (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 4, 32, 32, 32); g.addColorStop(0, 'rgba(20,10,40,.5)'); g.addColorStop(.6, 'rgba(20,10,40,.28)'); g.addColorStop(1, 'rgba(20,10,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })() }); sombra.fixo = true;

  /* ---------- poses e movimento ---------- */
  function posa(b, pose, t, vivo) { // t em segundos
    const s = vivo ? Math.sin(t * 2.4) : 0, braco = (m, z, x, cz, cx) => { m.o.rotation.set(x, 0, m.s * z); m.cot.rotation.set(cx, 0, m.s * cz); }, perna = (m, x, j, z = 0) => { m.q.rotation.set(x, 0, z); m.j.rotation.x = j; m.p.rotation.x = 0; };
    b.raiz.position.set(0, 0, 0); b.raiz.rotation.set(0, vivo ? .12 + .2 * Math.sin(t * .8) : .3, 0); b.raiz.scale.set(1 - s * .006, 1 + s * .012, 1 - s * .006); b.gc.rotation.set(0, vivo ? .12 * Math.sin(t * .55 + 1) : 0, s * .025); b.gc.position.y = b.CY; b.chao.position.y = .4; b.chao.visible = pose !== 'pula';
    braco(b.bE, b.aberto + .05 * s, -.1, -.1, -.35); braco(b.bD, b.aberto + .05 * s, -.2, -.08, -.75); perna(b.pE, 0, 0, -.03); perna(b.pD, 0, 0, .03);
    if (pose === 'festa') { const o = vivo ? Math.sin(t * 7) * .16 : 0; braco(b.bE, 2.45 + o, 0, .25, 0); braco(b.bD, 2.45 - o, 0, .25, 0); if (vivo) { b.raiz.position.y = Math.abs(Math.sin(t * 5)) * 5; b.chao.position.y = .4 - b.raiz.position.y; } b.gc.rotation.z = o * .4; }
    if (pose === 'anda') { const c = Math.sin(t * 7), d = Math.cos(t * 7); b.raiz.rotation.set(.03, 0, c * .03); b.raiz.position.y = Math.abs(d) * 3; b.chao.position.y = .4 - b.raiz.position.y; perna(b.pE, c * .5, .1 + .4 * Math.max(0, -d)); perna(b.pD, -c * .5, .1 + .4 * Math.max(0, d)); braco(b.bE, b.aberto, -c * .5, 0, -.35); braco(b.bD, b.aberto, c * .5, 0, -.35); }
    if (pose === 'corre') { const c = Math.sin(t * 15), d = Math.cos(t * 15); b.raiz.rotation.set(.1, 1.05, 0); b.raiz.position.y = Math.abs(d) * 5; b.chao.position.y = .4 - b.raiz.position.y; perna(b.pE, c * .85, .35 + .55 * Math.max(0, -d)); perna(b.pD, -c * .85, .35 + .55 * Math.max(0, d)); braco(b.bE, b.aberto * .8, -c * .9, 0, -1.2); braco(b.bD, b.aberto * .8, c * .9, 0, -1.2); }
    if (pose === 'lado') b.raiz.rotation.y = .8;
    if (pose === 'danca') { const c = Math.sin(t * 8), d = Math.sin(t * 16); b.raiz.rotation.set(0, c * .45, c * .07); b.raiz.position.set(c * 7, Math.abs(c) * 4, 0); b.chao.position.y = .4 - b.raiz.position.y; b.gc.rotation.z = -c * .2; braco(b.bE, 1.5 + c * .9, 0, .7, -.3); braco(b.bD, 1.5 - c * .9, 0, .7, -.3); perna(b.pE, Math.max(0, c) * -.5, Math.max(0, c) * .7, -.1); perna(b.pD, Math.max(0, -c) * -.5, Math.max(0, -c) * .7, .1); b.gc.position.y = b.CY + d * 1.2; }
    if (pose === 'gira') { const k = suave(Math.min(1, t / 1.4)); b.raiz.rotation.y = .12 + k * 4 * PI; braco(b.bE, 1.35, 0, 0, 0); braco(b.bD, 1.35, 0, 0, 0); if (k === 1) braco(b.bD, b.aberto, -.2, 0, -.7), braco(b.bE, b.aberto, -.1, 0, -.35); }
    if (pose === 'pula') { braco(b.bE, 2.5, 0, .2, 0); braco(b.bD, 2.5, 0, .2, 0); perna(b.pE, -.35, .6, -.1); perna(b.pD, -.35, .6, .1); if (t > 1.85) posa(b, '', t, vivo); }
    const pisca = vivo && b.fecha && (t + b.fase) % 3.7 < .13; b.olhos.scale.y = pisca ? .12 : 1;
    // o objeto da mão fica em pé, qualquer que seja a pose do braço
    b.item.quaternion.copy(b.bD.o.quaternion).multiply(b.bD.cot.quaternion).invert(); b.item.rotateZ(b.itemZ); 
  }

  /* ---------- desenho ---------- */
  const bonecos = new Map(), LIM = 28;
  function boneco(k) {
    let b = bonecos.get(k); if (b) { bonecos.delete(k); bonecos.set(k, b); return b; }
    b = monta(JSON.parse(k)); b.fase = Math.random() * 4; bonecos.set(k, b);
    if (bonecos.size > LIM) { const [k0, v] = bonecos.entries().next().value; bonecos.delete(k0); v.raiz.traverse(m => { if (m.isMesh) { m.geometry.dispose(); if (!m.material.fixo) { m.material.map?.dispose(); m.material.dispose(); } } }); }
    return b;
  }
  const quadro = (b, corte) => { // [centro y, largura, altura]
    if (corte === 'cabeca') return [b.CY + 12, 150, 166]; if (corte === 'tronco') return [(b.TY + b.HY) / 2, 160, 100]; if (corte === 'pernas') return [b.HY / 2 + 4, 140, 90]; if (corte === 'pes') return [18, 110, 68]; return [153, 206, 330];
  };
  const PROP = { cabeca: [150, 166], tronco: [160, 100], pernas: [140, 90], pes: [110, 68], '': [206, 330] };
  function desenha(k, corte, pose, h, t, vivo, giro) { // desenha no canto do canvas de trabalho e devolve [largura, altura]
    const b = boneco(k), [cy, w, a] = quadro(b, corte), W = Math.max(1, Math.min(LARG, Math.round(h * w / a))), H = Math.min(ALT, Math.round(h)), D = 1050;
    posa(b, pose, t, vivo); if (giro) b.raiz.rotation.y += giro;
    cam.fov = 2 * Math.atan(a / 2 / D) * 180 / PI; cam.aspect = w / a; cam.position.set(0, cy + (corte === 'pes' ? 260 : 70), D); cam.lookAt(0, cy, 0); cam.updateProjectionMatrix();
    cena.add(b.raiz); R.setViewport(0, 0, W, H); R.setScissor(0, 0, W, H); R.render(cena, cam); cena.remove(b.raiz); return [W, H];
  }
  function copia(c, W, H) { if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } const x = c.getContext('2d'); x.clearRect(0, 0, W, H); x.drawImage(R.domElement, 0, ALT - H, W, H, 0, 0, W, H); }

  const fotos = new Map(); let pontos = 0; const parado = matchMedia('(prefers-reduced-motion: reduce)');
  function foto(k, corte, pose, h) {
    const q = k + corte + pose + h; let f = fotos.get(q); if (f) { fotos.delete(q); fotos.set(q, f); return f; }
    const [W, H] = desenha(k, corte, pose === 'corre' ? 'lado' : pose, h, 0, false); f = document.createElement('canvas'); copia(f, W, H); fotos.set(q, f); pontos += W * H;
    while (pontos > 9e6 && fotos.size > 1) { const [q0, f0] = fotos.entries().next().value; fotos.delete(q0); pontos -= f0.width * f0.height; } return f;
  }
  const alturaDe = (c, corte) => { const [w, a] = PROP[corte], r = Math.min(2, devicePixelRatio || 1), h = Math.min(c.clientHeight || 100, (c.clientWidth || 100) * a / w) * r; return Math.min(ALT, Math.max(80, Math.ceil(h / 40) * 40)); };
  const fila = new Set(), vivos = new Map();
  function poeFoto(c) { const { av, corte, pose } = c.dataset, h = alturaDe(c, corte), f = foto(av, corte, pose, h); c.width = f.width; c.height = f.height; c.getContext('2d').drawImage(f, 0, 0); }
  function chegou(raiz) {
    const L = raiz.matches?.('canvas.av') ? [raiz] : raiz.querySelectorAll?.('canvas.av') || [];
    L.forEach(c => { if (c.dataset.vivo) vivos.set(c, { t0: 0, g: '', n: '' }); if (!c.dataset.vivo || parado.matches) { const { av, corte, pose } = c.dataset; if (fotos.has(av + corte + pose + alturaDe(c, corte))) poeFoto(c); else fila.add(c); } });
  }
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && chegou(n)))).observe(document.documentElement, { childList: true, subtree: true });
  let vez = 0;
  function quadroNovo(agora) {
    requestAnimationFrame(quadroNovo); const ini = performance.now(), t = agora / 1000;
    vivos.forEach((_, c) => { if (!c.isConnected) vivos.delete(c); }); const V2 = [...vivos.keys()];
    for (let i = 0; i < V2.length; i++) { // com muita gente, reveza para não travar
      if (i && performance.now() - ini > 11) break; const c = V2[vez++ % V2.length], v = vivos.get(c), caixa2 = c.closest('.pula, .danca, .gira'), g = caixa2 ? ['pula', 'danca', 'gira'].find(x => caixa2.classList.contains(x)) : c.closest('.anda') ? 'anda' : '';
      const n = caixa2?.dataset.gesto || '';
      if (g !== v.g || n !== v.n) { if (!g && parado.matches) fila.add(c); v.g = g; v.n = n; v.t0 = t; } // n muda a cada toque: repetir o gesto recomeça a animação
      if (!c.clientHeight || (parado.matches && !g)) continue; // com "reduzir movimento", só se mexe quando a pessoa pede
      const { av, corte } = c.dataset; let pose = c.dataset.pose; if (pose === 'corre' && !(+c.dataset.ate > agora)) pose = 'lado';
      const [W, H] = desenha(av, corte, g || pose, alturaDe(c, corte), g ? t - v.t0 : t, true, (+c.dataset.giro || 0) + (g === 'anda' ? .95 * (+c.closest('.anda').dataset.dir || 1) : 0)); copia(c, W, H);
    }
    const ini2 = performance.now(); for (const c of fila) { fila.delete(c); if (c.isConnected) poeFoto(c); if (performance.now() - ini2 > 9) break; } // sempre ao menos uma miniatura
  }
  requestAnimationFrame(quadroNovo);

  // arrastar o dedo gira o personagem na tela de criação
  let arrasta = null;
  addEventListener('pointerdown', e => { const c = e.target.closest?.('canvas.av[data-gira]'); if (c) arrasta = { x: e.clientX, g: +c.dataset.giro || 0 }; });
  addEventListener('pointermove', e => { const c = arrasta && document.querySelector('canvas.av[data-gira]'); if (c) c.dataset.giro = arrasta.g + (e.clientX - arrasta.x) * .013; });
  ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => { arrasta = null; }));

  AV.svg = (av, op = {}) => { const corte = op.corte || '', [w, h] = PROP[corte]; return `<canvas class="av" aria-hidden="true" width="${w}" height="${h}" data-av='${JSON.stringify(AV.limpar(av))}' data-corte="${corte}" data-pose="${op.pose || ''}"${op.vivo ? ' data-vivo="1"' : ''}${op.gira ? ` data-gira="1" data-giro="${op.giro || 0}"` : ''}></canvas>`; };
  AV.tres = true;
})();
