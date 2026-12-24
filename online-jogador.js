// Versão online: o celular se conecta direto à tela da festa.
const SALA = new URLSearchParams(location.search).get('s') || '';
let conexao = null; const esperando = [];
window.fetch = async (u, o) => { if (conexao && conexao.open) conexao.send(o.body); else if (esperando.length < 50) esperando.push(o.body); return {}; };
window.EventSource = class {
  constructor() {
    if (!/^[a-z0-9]{8}$/.test(SALA)) { setTimeout(() => { app.innerHTML = '<div class="tela"><h1>Falta o código da festa</h1><p>Aponte a câmera para o QR Code que aparece na tela da festa.</p></div>'; }); return; }
    this.visto = Date.now(); setTimeout(() => this.liga());
    setInterval(() => { if (Date.now() - this.visto > 14000) this.liga(); }, 3000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - this.visto > 6000) this.liga(); });
  }
  liga() {
    this.visto = Date.now(); const velho = this.peer; conexao = null; if (velho) { this.peer = null; velho.destroy(); this.onerror(); }
    if (!window.Peer) { this.onerror(); return; }
    const p = this.peer = new Peer('festaj-' + [...crypto.getRandomValues(new Uint8Array(12))].map(b => b.toString(16).padStart(2, '0')).join(''));
    p.on('open', () => {
      if (this.peer !== p) return;
      const c = p.connect('festadenatal-' + SALA, { reliable: true, metadata: { id } });
      c.on('open', () => { if (this.peer !== p) return; conexao = c; this.visto = Date.now(); this.onopen(); esperando.splice(0).forEach(m => c.send(m)); });
      c.on('data', d => { if (this.peer !== p) return; this.visto = Date.now(); if (d === 'p') { c.send('p'); return; } this.onmessage({ data: d }); });
      c.on('close', () => { if (this.peer === p) { conexao = null; this.onerror(); this.visto = Date.now() - 12000; } });
    });
    p.on('error', () => { if (this.peer === p && !conexao) { this.onerror(); this.visto = Date.now() - 11000; } });
  }
};
