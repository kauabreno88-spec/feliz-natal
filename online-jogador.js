// Versão online: o celular se conecta direto à tela da festa (WebRTC). Se a rede não deixar, usa o caminho reserva (rele.js).
const SALA = new URLSearchParams(location.search).get('s') || '';
let conexao = null; const esperando = [];
window.fetch = async (u, o) => { if (conexao && conexao.open) conexao.send(o.body); else if (esperando.length < 50) esperando.push(o.body); return {}; };
window.EventSource = class {
  constructor() {
    if (!/^[a-z0-9]{8}$/.test(SALA)) { setTimeout(() => { app.innerHTML = '<div class="tela"><h1>Falta o código da festa</h1><p>Aponte a câmera para o QR Code que aparece na tela da festa.</p></div>'; }); return; }
    this.vez = 0; this.voltas = 0; this.fecha = () => {};
    try { if (sessionStorage.getItem('festaVia') === 'rele') this.vez = 1; } catch {}
    setTimeout(() => this.liga());
    setInterval(() => {
      if (Date.now() > this.limite) this.troca();
      else if (conexao && Date.now() - this.visto > 5000) try { conexao.send('p'); } catch {} // silêncio: se a tela recarregou, ela avisa e a gente entra de novo
    }, 1000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && conexao && Date.now() - this.visto > 6000) this.liga(); });
    addEventListener('online', () => { if (!conexao) this.liga(); });
  }
  // Tenta de novo pelo outro caminho
  troca() { if (!conexao) { this.vez = 1 - this.vez; this.voltas++; } this.liga(); }
  liga() {
    const tinha = conexao; conexao = null; this.fecha(); if (tinha || this.voltas > 1) this.onerror();
    if (this.voltas > 1) this.explica();
    const T = this.T = {}; // identifica esta tentativa; o que chegar de tentativas antigas é ignorado
    this.limite = Date.now() + (this.vez ? 14000 : this.voltas ? 12000 : 6000);
    this.fecha = () => {};
    if (this.vez) this.reserva(T).catch(() => this.falhou(T)); else this.direto(T);
  }
  falhou(T) { if (this.T === T) this.limite = Math.min(this.limite, Date.now() + (this.voltas ? 2000 : 0)); }
  abriu(T, c, via) {
    if (this.T !== T) return; conexao = c; this.voltas = 0; this.vivo(); try { sessionStorage.setItem('festaVia', via); } catch {}
    this.onopen(); esperando.splice(0).forEach(m => c.send(m));
  }
  vivo() { this.visto = Date.now(); this.limite = this.visto + 14000; }
  chegou(T, d) { if (this.T !== T || !conexao) return; this.vivo(); if (d === 'p') conexao.send('p'); else this.onmessage({ data: d }); }
  caiu(T) { if (this.T === T) this.liga(); }
  explica() {
    const h = document.querySelector('#app .tela'); if (visao || !h) return;
    h.innerHTML = '<h1>Ainda não conectou</h1><p>Confira se a página da festa está aberta no computador e leia de novo o QR Code que está na tela. Continuo tentando sozinho.</p><button class="bt ouro" onclick="location.reload()">Tentar agora</button>';
  }
  direto(T) {
    if (!window.Peer || !window.RTCPeerConnection) return this.falhou(T);
    const p = new Peer('festaj-' + RELE.hex(12)); this.fecha = () => p.destroy();
    p.on('open', () => {
      if (this.T !== T) return;
      const c = p.connect('festadenatal-' + SALA, { reliable: true, metadata: { id } });
      c.on('open', () => this.abriu(T, c, 'direto'));
      c.on('data', d => this.chegou(T, d));
      c.on('close', () => { if (conexao === c) this.caiu(T); });
      c.on('error', () => { if (conexao !== c) this.falhou(T); });
    });
    p.on('error', () => { if (!conexao) this.falhou(T); });
  }
  async reserva(T) {
    if (!window.mqtt) return this.falhou(T);
    const s = RELE.hex(8), tela = await RELE.topico(SALA + ' tela'); let meu = null, t;
    const R = await RELE.abre(SALA, SALA + ' ' + id, (o, serv) => {
      if (o.s !== s || this.T !== T) return;
      if (o.t === 'o' && !meu) { // primeiro servidor que trouxe resposta da festa
        meu = serv; clearInterval(t); R.lista.forEach(x => x !== serv && x.fecha());
        serv.manda(tela, { i: id, s, t: 'c' });
        this.abriu(T, { open: true, send: d => serv.manda(tela, { i: id, s, t: 'd', d }) }, 'rele');
      } else if (serv === meu && o.t === 'd') this.chegou(T, o.d);
      else if (serv === meu && o.t === 'x') this.caiu(T);
    });
    const fecha = () => { clearInterval(t); if (meu) meu.manda(tela, { i: id, s, t: 'x' }); R.fecha(); };
    if (this.T !== T) return fecha();
    this.fecha = fecha;
    const feitos = new Map(); // chama a festa em cada servidor assim que ele liga, e repete a cada 2 s
    t = setInterval(() => R.lista.forEach(x => { if (x.pronto && Date.now() - (feitos.get(x) || 0) > 2000) { feitos.set(x, Date.now()); x.manda(tela, { i: id, s, t: 'o' }); } }), 200);
  }
};
