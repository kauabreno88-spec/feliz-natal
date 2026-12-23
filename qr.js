// Gerador de QR Code (modo byte, correção M, versões 1 a 5), sem internet.
function qrSvg(texto) {
  const data = [...new TextEncoder().encode(texto)];
  // [bytes de dados, bytes de correção por bloco, blocos]
  const V = [null, [16, 10, 1], [28, 16, 1], [44, 26, 1], [64, 18, 2], [86, 24, 2]];
  let v = 1;
  while (v <= 5 && data.length + 2 > V[v][0]) v++;
  if (v > 5) throw new Error('Endereço longo demais para o QR Code');
  const [cap, ecc, nb] = V[v], n = 17 + v * 4;

  const bits = [];
  const put = (x, len) => { for (let i = len - 1; i >= 0; i--) bits.push((x >> i) & 1); };
  put(4, 4); put(data.length, 8); data.forEach(b => put(b, 8));
  put(0, Math.min(4, cap * 8 - bits.length));
  while (bits.length % 8) bits.push(0);
  const cw = [];
  for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(''), 2));
  for (let p = 0xec; cw.length < cap; p ^= 0xfd) cw.push(p);

  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z; };
  const gen = Array(ecc).fill(0); gen[ecc - 1] = 1;
  for (let i = 0, r = 1; i < ecc; i++, r = mul(r, 2))
    for (let j = 0; j < ecc; j++) { gen[j] = mul(gen[j], r); if (j + 1 < ecc) gen[j] ^= gen[j + 1]; }
  const rs = d => {
    const r = Array(ecc).fill(0);
    for (const b of d) { const f = b ^ r.shift(); r.push(0); gen.forEach((g, i) => r[i] ^= mul(g, f)); }
    return r;
  };
  const len = cap / nb, blocos = Array.from({ length: nb }, (_, i) => cw.slice(i * len, (i + 1) * len));
  const ecs = blocos.map(rs), all = [];
  for (let i = 0; i < len; i++) blocos.forEach(b => all.push(b[i]));
  for (let i = 0; i < ecc; i++) ecs.forEach(b => all.push(b[i]));

  const m = Array.from({ length: n }, () => Array(n).fill(false)), f = m.map(l => l.slice());
  const set = (x, y, d) => { if (x >= 0 && y >= 0 && x < n && y < n) { m[y][x] = !!d; f[y][x] = true; } };
  for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]])
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.max(Math.abs(x), Math.abs(y)); set(cx + x, cy + y, d !== 2 && d !== 4); }
  if (v > 1) for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) set(n - 7 + x, n - 7 + y, Math.max(Math.abs(x), Math.abs(y)) !== 1);
  // formato: correção M (00), máscara 0
  let rem = 0; for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  const fmt = rem ^ 0x5412, fb = i => (fmt >>> i) & 1;
  for (let i = 0; i < 6; i++) set(8, i, fb(i));
  set(8, 7, fb(6)); set(8, 8, fb(7)); set(7, 8, fb(8));
  for (let i = 9; i < 15; i++) set(14 - i, 8, fb(i));
  for (let i = 0; i < 8; i++) set(n - 1 - i, 8, fb(i));
  for (let i = 8; i < 15; i++) set(8, n - 15 + i, fb(i));
  set(8, n - 8, true);

  let k = 0;
  for (let r = n - 1; r >= 1; r -= 2) {
    if (r === 6) r = 5;
    for (let t = 0; t < n; t++) for (let j = 0; j < 2; j++) {
      const x = r - j, y = ((r + 1) & 2) === 0 ? n - 1 - t : t;
      if (f[y][x]) continue;
      const b = k < all.length * 8 ? (all[k >> 3] >>> (7 - (k & 7))) & 1 : 0; k++;
      m[y][x] = !!(b ^ ((x + y) % 2 === 0 ? 1 : 0));
    }
  }
  let d = '';
  m.forEach((l, y) => l.forEach((c, x) => { if (c) d += `M${x + 4},${y + 4}h1v1h-1z`; }));
  return `<svg viewBox="0 0 ${n + 8} ${n + 8}" shape-rendering="crispEdges" role="img" aria-label="QR Code para entrar"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}
