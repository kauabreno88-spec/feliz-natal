// A tela da festa (no computador) guarda o estado e manda para cada celular o que ele deve mostrar.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const palco = $('#palco');
const MAX = 20; // limite de pessoas na festa
let S = { j: {}, cen: 'vila', passo: 10, placar: true }, on = new Set(), url = location.origin + '/', tela = 'sala', jogo = null;
const X = { 'X-Festa': '1' };

/* ---------- estado ---------- */
let tSalva; const salva = () => { clearTimeout(tSalva); tSalva = setTimeout(() => fetch('/save', { method: 'POST', headers: X, body: JSON.stringify(S) }).catch(() => {}), 250); };
const ids = () => Object.keys(S.j), vivos = () => ids().filter(i => on.has(i));
const ordem = () => ids().sort((a, b) => S.j[b].pontos - S.j[a].pontos || S.j[a].n - S.j[b].n);
const lugar = i => 1 + ids().filter(k => S.j[k].pontos > S.j[i].pontos).length;
function pontua(i, d) { if (!S.j[i]) return; S.j[i].pontos += d; salva(); }

/* ---------- mensagens para os celulares (só a última de cada um importa) ---------- */
const pend = new Map(); let enviando = false;
function manda(quem) { for (const i of quem || on) pend.set(i, 1); escoa(); }
async function escoa() {
  if (enviando) return; enviando = true;
  while (pend.size) {
    const l = [...pend.keys()].map(i => i + ' ' + JSON.stringify(visao(i))); pend.clear();
    try { await fetch('/down', { method: 'POST', headers: X, body: l.join('\n') }); } catch { await new Promise(r => setTimeout(r, 500)); }
  }
  enviando = false;
}
function visao(i) {
  const p = S.j[i]; if (!p) return { s: ids().length >= MAX ? 'cheia' : 'novo' };
  const v = { s: 'sala', me: { nome: p.nome, pontos: p.pontos, lugar: lugar(i) } };
  if (jogo) { if (jogo.P.includes(i)) v.g = jogo.visao(i); else v.s = 'jogando'; }
  return v;
}

/* ---------- chegada de mensagens ---------- */
function recebe(d) {
  if (d === 'bye') { es.close(); $('#kick').hidden = false; return; }
  const [t, i] = d.split(' ', 2);
  if (t === 'on') { on.add(i); manda([i]); if (S.j[i]) mudou(); return; }
  if (t === 'off') { on.delete(i); if (S.j[i]) mudou(); return; }
  let m; try { m = JSON.parse(d.slice(4 + i.length)); } catch { return; }
  if (!m || typeof m !== 'object') return;
  if (m.t === 'entrar') {
    const nome = String(m.nome || '').replace(/\s+/g, ' ').trim().slice(0, 14); if (!nome) return;
    const novo = !S.j[i]; if (novo && ids().length >= MAX) return manda([i]);
    S.j[i] = { ...(S.j[i] || { pontos: 0, n: 1 + Math.max(0, ...Object.values(S.j).map(p => p.n)) }), nome, av: AV.limpar(m.av) };
    if (novo) { som('entra'); if (tela !== 'sala') avisa(nome + ' entrou na festa!'); }
    salva(); mudou(); manda(novo ? null : [i]); return;
  }
  if (!S.j[i]) return manda([i]);
  if (m.t === 'gesto' && ['pula', 'danca', 'gira'].includes(m.e)) return gesto(i, m.e);
  if (m.t === 'anda') return guia(i, +m.x, +m.y);
  if (m.t === 'fala' && typeof m.x === 'string') return comentario(i, m.x);
  if (m.t === 'fala' && FALAS[m.f]) return fala(i, FALAS[m.f]);
  if (m.t === 'jogo' && jogo && jogo.P.includes(i) && jogo.recebe) jogo.recebe(i, m);
}
const FALAS = ['Feliz Natal!', 'Cadê a ceia?', 'Vou ganhar!', 'Roubou!', 'É pavê?', 'Kkkkkk'];
const boneco = i => $$('[data-p]', palco).find(e => e.dataset.p === i);
let nGesto = 0;
function gesto(i, e) { const b = boneco(i)?.querySelector('.bon'); if (!b) return; clearTimeout(b.tGesto); b.dataset.gesto = ++nGesto; b.classList.remove('pula', 'danca', 'gira', 'parado'); void b.offsetWidth; b.classList.add(e); if (e === 'pula') pulo(b); b.tGesto = setTimeout(() => { b.classList.remove(e); b.classList.add('parado'); }, e === 'pula' ? TEMPO_PULO : 3000); }
function fala(i, t) {
  const b = boneco(i); if (!b) return; b.querySelector('.balao')?.remove();
  const s = document.createElement('div'); s.className = 'balao'; s.textContent = t; b.append(s);
  prende(b, s); setTimeout(() => s.remove(), 3000 + t.length * 70);
}
function prende(b, s) { // não deixa o balão sair da tela
  s.style.translate = ''; const r = s.getBoundingClientRect(), p = palco.getBoundingClientRect(), naSala = b.closest('.sala'), k = naSala ? 1 / (+b.style.scale || 1) : 1;
  const esq = naSala ? b.parentNode.getBoundingClientRect().left : p.left, f = r.left < esq ? esq - r.left : r.right > p.right - 8 ? p.right - 8 - r.right : 0;
  if (f) s.style.translate = f * k + 'px';
}
const ultFala = new Map();
function comentario(i, x) { // texto livre: uma linha, até 60 letras, no máximo um por segundo
  const t = x.replace(/\s+/g, ' ').trim().slice(0, 60), a = Date.now(); if (!t || a - (ultFala.get(i) || 0) < 1000) return; ultFala.set(i, a); fala(i, t);
}

/* ---------- telas ---------- */
function ir(t) { if (jogo) { jogo.para(); jogo = null; } tela = t; palco.innerHTML = ''; desenha(); manda(); if (t === 'podio' && ids().length) { confete(); som('vitoria'); } }
function mudou() { lista(); if (tela === 'sala' || tela === 'podio') desenha(); else if (tela === 'menu') menu(); }
function desenha() {
  $$('[data-ir]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ir === tela));
  $('#placar').hidden = !S.placar; $('#bp').setAttribute('aria-pressed', S.placar);
  lista(); ({ sala, podio, menu })[tela]?.();
}
function sala() {
  if (!$('.turma.sala', palco)) palco.innerHTML = window.INICIO_SOLO || `<div class="convite"><h2>Entre na festa!</h2>${qrSvg(url)}<p>Aponte a câmera do celular<br>para este QR Code</p><p class="ou">ou mande o link:</p><div class="envia"><button class="bt ouro" id="copia">Copiar link</button><a class="bt verde" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('Entre na nossa Festa de Natal pelo celular: ' + url)}">WhatsApp</a></div><div class="patro"><h3>Patrocinadores</h3><img class="kwik" src="logo-kwik.png" alt="KWIK Contabilidade Inteligente"><img class="mrool" src="logo-mrool.webp" alt="MRool Digital"></div></div><div class="turma sala"></div>`;
  const T = $('.turma', palco), L = ids().sort((a, b) => S.j[a].n - S.j[b].n);
  $('.vaziao', palco)?.remove(); if (!L.length) palco.insertAdjacentHTML('beforeend', '<h2 class="vaziao">Quem vai ser o primeiro a chegar?</h2>');
  $$('.pes', T).forEach(e => { if (!S.j[e.dataset.p]) e.remove(); });
  L.forEach(i => {
    const p = S.j[i], k = JSON.stringify(p.av); let e = boneco(i);
    if (!e) { e = document.createElement('div'); e.dataset.p = i; e.className = 'pes entra'; e.innerHTML = '<div class="bon parado"></div><div class="no"></div>'; T.append(e); }
    if (e.dataset.k !== k) { e.dataset.k = k; $('.bon', e).innerHTML = AV.svg(p.av, { vivo: 1 }); }
    $('.no', e).textContent = p.nome; e.classList.toggle('off', !on.has(i));
  });
  arruma(T, L.length);
}
palco.addEventListener('click', async e => {
  if (!e.target.closest('#copia')) return;
  try { await navigator.clipboard.writeText(url); avisa('Link copiado! Agora é só colar na conversa.'); } catch { prompt('Copie o link da festa:', url); }
});
/* ---------- passeio: na sala, cada personagem anda sozinho pelo cenário ---------- */
const andar = new Map(); // pessoa -> { x, y (0 a 1; y maior é mais ao fundo), ax, ay (destino), ate (parado até) }
const area = { W: 0, H: 0, h: 0, w: 0 };
function arruma(T, n) {
  if (!n) return; const W = T.clientWidth, H = T.clientHeight, h = Math.min(H * Math.max(.25, Math.min(.55, .95 / Math.sqrt(n))), W / 1.3);
  Object.assign(area, { W, H, h, w: h * .62 });
  $$('.pes', T).forEach(e => {
    e.style.height = h + 'px'; e.style.width = area.w + 'px'; $('.no', e).style.fontSize = Math.max(12, Math.min(26, h * .075)) + 'px';
    const i = e.dataset.p; if (!andar.has(i)) { const [x, y] = destino(i); const [ax, ay] = destino(i); andar.set(i, { x, y, ax, ay, ate: performance.now() + 900 }); }
    poe(e, andar.get(i));
  });
  for (const i of andar.keys()) if (!S.j[i]) andar.delete(i);
}
function destino(i) { // de alguns lugares sorteados, o mais longe dos outros
  let m = null, md = -1; const o = [...andar].filter(([k]) => k !== i).map(([, a]) => a);
  for (let k = 0; k < 6; k++) { const x = Math.random(), y = Math.random(), d = Math.min(9, ...o.map(a => Math.hypot(a.ax - x, (a.ay - y) * .5))); if (d > md) { md = d; m = [x, y]; } }
  return m;
}
function poe(e, a) {
  e.style.translate = `${a.x * Math.max(0, area.W - area.w)}px ${-a.y * area.H * .27}px`; e.style.scale = 1 - a.y * .25;
  e.style.zIndex = $('.balao', e) ? 200 : 100 - Math.round(a.y * 90);
}
// O celular guia o personagem: x e y de -1 a 1 (y positivo vai para o fundo). Solto por 20 s, volta a passear sozinho.
function guia(i, x, y) {
  const a = andar.get(i); if (!a || !Number.isFinite(x) || !Number.isFinite(y)) return;
  const f = Math.max(1, Math.hypot(x, y)), t = performance.now(); a.vx = x / f; a.vy = y / f; a.vale = t + 1200; a.ate = t + 20000; a.guiado = true;
}
let antes = 0;
function passeia(t) {
  requestAnimationFrame(passeia); const dt = Math.min(.1, (t - antes) / 1000); antes = t; if (tela !== 'sala') return;
  $$('.turma.sala .pes', palco).forEach(e => {
    const i = e.dataset.p, a = andar.get(i), b = $('.bon', e); if (!a) return;
    if (a.guiado && t > a.ate) { a.guiado = false; [a.ax, a.ay] = destino(i); }
    if (a.guiado) { // a pessoa está no comando
      const vai = on.has(i) && t < a.vale && (a.vx || a.vy), v = area.h * .75 * dt, lim = n => Math.max(0, Math.min(1, n));
      if (vai) { a.x = lim(a.x + a.vx * v / Math.max(1, area.W - area.w)); a.y = lim(a.y + a.vy * v * .7 / (area.H * .27)); if (Math.abs(a.vx) > .1) b.dataset.dir = a.vx < 0 ? -1 : 1; }
      a.ax = a.x; a.ay = a.y; b.classList.toggle('anda', !!vai); poe(e, a); const s = $('.balao', e); if (vai && s) prende(e, s); return;
    }
    const dx = (a.ax - a.x) * Math.max(1, area.W - area.w), dy = (a.ay - a.y) * area.H * .27, d = Math.hypot(dx, dy);
    const ocupado = !on.has(i) || $('.balao', e) || b.matches('.pula, .danca, .gira'), anda = !ocupado && t > a.ate && d > 2;
    if (anda) { const p = Math.min(1, area.h * .3 * dt / d); a.x += (a.ax - a.x) * p; a.y += (a.ay - a.y) * p; b.dataset.dir = dx < 0 ? -1 : 1; }
    else if (!ocupado && t > a.ate) { [a.ax, a.ay] = destino(i); a.ate = t + 400 + Math.random() * 1200; } // chegou: descansa e escolhe outro lugar
    b.classList.toggle('anda', !!anda); poe(e, a);
  });
}
requestAnimationFrame(passeia);
addEventListener('resize', () => { if (tela === 'sala') sala(); });
function podio() {
  const O = ordem(), pes = i => `<div class="pes ${on.has(i) ? '' : 'off'}" data-p="${i}"><div class="bon parado">${AV.svg(S.j[i].av, { vivo: 1 })}</div><div class="no">${esc(S.j[i].nome)}</div></div>`;
  if (!O.length) { palco.innerHTML = '<div class="quadro meio"><h2>O pódio está vazio</h2><p>Volte para a Sala e peça para a família entrar pelo QR Code.</p></div>'; return; }
  const deg = n => { const i = O[n - 1]; return i ? `<div class="deg d${n}" data-p="${i}"><div class="bon parado">${AV.svg(S.j[i].av, { pose: 'festa', vivo: 1 })}</div><div class="bl"><b>${lugar(i)}º</b><span>${esc(S.j[i].nome)}</span><span>${S.j[i].pontos} pts</span></div></div>` : ''; };
  const R = O.slice(3);
  palco.innerHTML = `<div class="podio"><div class="fila">${R.filter((_, k) => k % 2 === 0).map(pes).join('')}</div>${deg(2)}${deg(1)}${deg(3)}<div class="fila">${R.filter((_, k) => k % 2).map(pes).join('')}</div></div>`;
}
function menu() {
  const n = vivos().length;
  palco.innerHTML = `<div class="menu">${Object.entries(JOGOS).map(([k, g]) => `<button data-j="${k}" style="background:${g.cor}" ${n < (g.min || 1) ? 'disabled' : ''}><i>${g.ico}</i><h3>${g.nome}</h3><p>${n < (g.min || 1) ? `Precisa de ${g.min || 1} ${g.min > 1 ? 'pessoas conectadas' : 'pessoa conectada'}.` : g.desc}</p></button>`).join('')}</div>`;
  $$('[data-j]').forEach(b => b.onclick = () => comeca(b.dataset.j));
}
function lista() {
  $('#lista').innerHTML = ordem().map(i => { const p = S.j[i]; return `<div class="lin ${on.has(i) ? '' : 'off'}" data-i="${i}"><b>${lugar(i)}</b><span class="cab">${AV.svg(p.av, { corte: 'cabeca' })}</span><span class="n">${esc(p.nome)}${on.has(i) ? '' : '<small>desconectado</small>'}</span><span class="p">${p.pontos}</span><button class="mm menos" data-d="-1" aria-label="Tirar pontos de ${esc(p.nome)}">−</button><button class="mm" data-d="1" aria-label="Dar pontos para ${esc(p.nome)}">+</button><button class="x" data-x aria-label="Remover ${esc(p.nome)}" title="Remover da festa">×</button></div>`; }).join('') || '<p class="vazio">Quem entrar pelo QR Code aparece aqui.</p>';
}
$('#lista').onclick = e => {
  const b = e.target.closest('button'), i = e.target.closest('.lin')?.dataset.i; if (!b || !S.j[i]) return;
  if ('x' in b.dataset) { if (confirm(`Remover ${S.j[i].nome} e os pontos dessa pessoa?`)) { delete S.j[i]; salva(); mudou(); manda(); } return; }
  pontua(i, b.dataset.d * S.passo); som(b.dataset.d > 0 ? 'ponto' : 'perde'); mudou(); manda();
};
function passos() {
  $('.passo').innerHTML = [1, 5, 10, 50, 100].map(n => `<button aria-pressed="${S.passo === n}">${n}</button>`).join('') + `<input type="number" min="1" max="9999" value="${S.passo}" aria-label="Pontos por clique">`;
  $$('.passo button').forEach(b => b.onclick = () => { S.passo = +b.textContent; salva(); passos(); });
  $('.passo input').onchange = e => { S.passo = Math.max(1, Math.min(9999, Math.round(+e.target.value) || 1)); salva(); passos(); };
}
$('#zera').onclick = () => { if (confirm('Zerar os pontos de todo mundo?')) { ids().forEach(i => S.j[i].pontos = 0); salva(); mudou(); manda(); } };
$('#nova').onclick = () => { if (confirm('Começar nova festa? Todos os personagens e pontos serão apagados.')) { S.j = {}; salva(); ir('sala'); } };
$$('[data-ir]').forEach(b => b.onclick = () => { if (jogo && jogo.fase !== 'fim' && !confirm('Sair do jogo no meio? Ninguém ganha pontos.')) return; ir(b.dataset.ir); });
$('#bp').onclick = () => { S.placar = !S.placar; salva(); $('#placar').hidden = !S.placar; $('#bp').setAttribute('aria-pressed', S.placar); if (tela === 'sala') sala(); };
$('#tc').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => avisa('Aperte F11 para tela cheia.'));
$('#cen').onclick = () => { const k = Object.keys(CENARIOS); S.cen = k[(k.indexOf(S.cen) + 1) % k.length]; salva(); cenario(); avisa(CENARIOS[S.cen].nome); };
function cenario() { const c = CENARIOS[S.cen] || CENARIOS.vila; $('#fundo').innerHTML = c.f(); $('#neve').innerHTML = c.cai ? Array.from({ length: 45 }, () => `<i style="left:${Math.random() * 100}%;opacity:${.4 + Math.random() * .6};scale:${.4 + Math.random()};animation-duration:${6 + Math.random() * 9}s;animation-delay:${-Math.random() * 15}s"></i>`).join('') : ''; }
let tAv; function avisa(t) { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(tAv); tAv = setTimeout(() => e.hidden = true, 2600); }
function confete() { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; for (let i = 0; i < 90; i++) { const c = document.createElement('i'); c.className = 'conf'; c.style.cssText = `left:${Math.random() * 100}%;background:${['#d6213d', '#ffc93c', '#0f7a55', '#fff', '#4db5ff'][i % 5]};--x:${Math.random() * 20 - 10}vw;animation-delay:${Math.random() * 1.2}s`; document.body.append(c); setTimeout(() => c.remove(), 4800); } }

/* ---------- som ---------- */
let AC, musica = null;
function nota(f, t, d, v = .12, tipo = 'triangle') { const o = AC.createOscillator(), g = AC.createGain(); o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d); }
addEventListener('pointerdown', () => { try { AC ??= new AudioContext(); AC.resume(); } catch {} });
function som(k) { if (!AC || AC.state !== 'running') return; const t = AC.currentTime; ({ entra: [523, 659, 784], ponto: [784, 1047], perde: [330, 247], tique: [660], vai: [1047], vitoria: [523, 659, 784, 1047, 784, 1047], certo: [659, 988] }[k] || []).forEach((f, i) => nota(f, t + i * .1, .28)); }
// "Jingle Bells" (J. Pierpont, 1857, domínio público): [semitons a partir de dó, tempos]
const JB = [[4, 1], [4, 1], [4, 2], [4, 1], [4, 1], [4, 2], [4, 1], [7, 1], [0, 1.5], [2, .5], [4, 4], [5, 1], [5, 1], [5, 1.5], [5, .5], [5, 1], [4, 1], [4, 1], [4, .5], [4, .5], [4, 1], [2, 1], [2, 1], [4, 1], [2, 2], [7, 2], [4, 1], [4, 1], [4, 2], [4, 1], [4, 1], [4, 2], [4, 1], [7, 1], [0, 1.5], [2, .5], [4, 4], [5, 1], [5, 1], [5, 1.5], [5, .5], [5, 1], [4, 1], [4, 1], [4, .5], [4, .5], [7, 1], [7, 1], [5, 1], [2, 1], [0, 4]];
$('#mus').onclick = () => {
  if (musica) { clearTimeout(musica.t); musica = null; } else { musica = { i: 0 }; AC ??= new AudioContext(); const toca = () => { if (!musica) return; const [n, d] = JB[musica.i++ % JB.length], b = .3; nota(523.25 * 2 ** (n / 12), AC.currentTime + .02, d * b + .25, .06, 'sine'); nota(1046.5 * 2 ** (n / 12), AC.currentTime + .02, .3, .02); musica.t = setTimeout(toca, d * b * 1000); }; toca(); }
  $('#mus').setAttribute('aria-pressed', !!musica);
};

/* ---------- motor dos mini jogos ---------- */
const PREMIO = [100, 70, 50, 40, 30];
function comeca(k, P = vivos(), turno = null) { // turno: só na versão de um arquivo
  const J = JOGOS[k]; if (P.length < (J.min || 1)) return avisa('Falta gente conectada para esse jogo.');
  const ts = new Set(); let v = () => ({ tipo: 'aviso', k: 'intro' + k, titulo: J.nome, texto: J.como });
  tela = 'jogo'; $$('[data-ir]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ir === 'menu'));
  const G = jogo = {
    P, turno, fase: 'intro', recebe: null, visao: i => v(i), para: () => { ts.forEach(t => { clearTimeout(t); clearInterval(t); }); ts.clear(); },
    depois: (s, f) => { const t = setTimeout(() => { ts.delete(t); f(); }, s * 1000); ts.add(t); return t; }, cada: (s, f) => { const t = setInterval(f, s * 1000); ts.add(t); return t; }, cancela: t => { clearTimeout(t); clearInterval(t); ts.delete(t); },
    mostra: f => { v = f; manda(P); }, atualiza: () => manda(P), aviso: (k2, titulo, texto, x = {}) => G.mostra(() => ({ tipo: 'aviso', k: k2, titulo, texto, ...x })),
    html: h => { palco.innerHTML = `<div class="quadro">${h}</div>`; }, meio: h => { palco.innerHTML = `<div class="quadro meio">${h}</div>`; },
    barra: s => `<div class="barra"><i style="animation-duration:${s}s"></i></div>`, cara: (i, x = '', c = '') => `<div class="cara ${c}" data-c="${i}">${AV.svg(S.j[i]?.av, { corte: 'cabeca' })}${esc(S.j[i]?.nome || '')}<small>${x}</small></div>`,
    nome: i => S.j[i]?.nome || '', av: i => S.j[i]?.av, som,
    fim(res, sufixo = 'pts') { // res: Map pessoa -> resultado (maior é melhor), ou {v, t} com texto próprio
      G.para(); if (turno) return turno.fim(res); G.fase = 'fim'; G.recebe = null; $('#placar').hidden = !S.placar; const val = i => { const r = res.get(i); return r && typeof r === 'object' ? r.v : r || 0; }, txt = i => { const r = res.get(i); return r && typeof r === 'object' ? r.t : `${r || 0} ${sufixo}`; };
      const O = P.filter(i => S.j[i]).sort((a, b) => val(b) - val(a)), L = {}, g = {};
      O.forEach(i => { L[i] = O.findIndex(k3 => val(k3) === val(i)); g[i] = val(i) <= 0 ? 10 : PREMIO[L[i]] ?? 20; pontua(i, g[i]); });
      G.html(`<h2>${J.nome}: resultado</h2><div class="rank">${O.map(i => `<div><b>${L[i] + 1}º</b>${AV.svg(S.j[i].av, { corte: 'cabeca' })}<span>${esc(S.j[i].nome)}</span><small>${txt(i)}</small><em>+${g[i]}</em></div>`).join('')}</div><div class="linha"><button class="bt ouro" id="fp">Ver o pódio</button><button class="bt verde" id="fd">Jogar de novo</button><button class="bt claro" id="fm">Outro jogo</button></div>`);
      $('#fp').onclick = () => ir('podio'); $('#fd').onclick = () => { G.para(); comeca(k); }; $('#fm').onclick = () => ir('menu');
      G.mostra(i => ({ tipo: 'aviso', k: 'fim' + k + (S.j[i]?.pontos), eu: 1, festa: L[i] < 3, titulo: `${(L[i] ?? 0) + 1}º lugar!`, texto: `Você ganhou ${g[i] ?? 0} pontos.`, rank: O.slice(0, 5).map(x => `${L[x] + 1}º ${G.nome(x)}: +${g[x]}`) }));
      confete(); som('vitoria'); lista();
    }
  };
  G.meio(`<div style="font-size:6rem;line-height:1">${J.ico}</div><h2>${turno ? esc(turno.titulo) : J.nome}</h2><p>${J.como}</p><div class="caras">${P.map(i => G.cara(i)).join('')}</div><button class="bt verde" id="vai">Começar</button>`);
  $('#vai').onclick = () => {
    G.fase = 'jogando'; $('#placar').hidden = !J.semContagem || !S.placar; if (J.semContagem) return J.joga(G);
    let n = 3;
    const c = () => { if (!n) return J.joga(G); G.meio(`<div class="gig">${n}</div>`); G.aviso('conta' + k + n, String(n), 'Prepare-se!', { conta: 1, vibra: n === 3 }); som('tique'); n--; G.depois(1, c); }; c();
  };
  manda();
}

/* ---------- início ---------- */
let es;
(async () => {
  try { const s = await (await fetch('/save')).json(); if (s && s.j) { S = { ...S, ...s }; for (const i in S.j) S.j[i].av = AV.limpar(S.j[i].av); } } catch {}
  try { url = (await (await fetch('/info')).json()).url; } catch {}
  passos(); cenario(); desenha();
  es = new EventSource('/ev?tv=1'); es.onopen = () => { on.clear(); mudou(); }; es.onmessage = e => recebe(e.data);
  es.onerror = () => avisa('Sem conexão com o servidor. A internet está aberta?');
  document.fonts?.ready.then(() => tela === 'sala' && sala());
})();
