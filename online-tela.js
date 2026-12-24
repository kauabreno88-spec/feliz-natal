// Versão online: a tela da festa recebe os celulares por conexão direta (WebRTC, via PeerJS), sem servidor próprio.
const REDE = { conns: new Map(), peer: null };
REDE.sala = (() => {
  let s = null; try { s = localStorage.getItem('festaSala'); } catch {}
  if (!/^[a-z0-9]{8}$/.test(s || '')) { s = [...crypto.getRandomValues(new Uint8Array(8))].map(b => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join(''); try { localStorage.setItem('festaSala', s); } catch {} }
  return s;
})();
window.fetch = async (u, o) => {
  if (u === '/save') {
    if (o) { try { localStorage.setItem('festaOnline', o.body); } catch {} return {}; }
    let t = null; try { t = JSON.parse(localStorage.getItem('festaOnline')); } catch {}
    return { json: async () => t };
  }
  if (u === '/info') return { json: async () => ({ url: new URL('jogador.html?s=' + REDE.sala, location.href).href }) };
  if (u === '/down') for (const l of o.body.split('\n')) { const e = l.indexOf(' '), c = REDE.conns.get(l.slice(0, e)); if (c && c.open) try { c.send(l.slice(e + 1)); } catch {} }
  return {};
};
window.EventSource = class {
  constructor() {
    this.falhas = 0; setTimeout(() => { this.onopen(); this.liga(); });
    setInterval(() => { // celular que sumiu sem avisar
      const t = Date.now();
      REDE.conns.forEach((c, i) => { if (t - c.visto > 15000) this.sai(i, c); else if (c.open) try { c.send('p'); } catch {} });
      const p = REDE.peer; if (p && p.disconnected && !p.destroyed) try { p.reconnect(); } catch {}
    }, 4000);
  }
  close() { REDE.peer?.destroy(); }
  sai(i, c) { try { c.close(); } catch {} if (REDE.conns.get(i) === c) { REDE.conns.delete(i); this.onmessage({ data: 'off ' + i }); } }
  liga() {
    if (!window.Peer) { avisa('Sem internet: não consegui carregar a conexão. Recarregue a página.'); return; }
    const p = REDE.peer = new Peer('festadenatal-' + REDE.sala);
    p.on('open', () => { this.falhas = 0; });
    p.on('connection', c => {
      const i = c.metadata && c.metadata.id;
      if (typeof i !== 'string' || !/^[a-z0-9]{16,32}$/.test(i) || REDE.conns.size >= 60) { c.close(); return; }
      c.on('open', () => { const v = REDE.conns.get(i); c.visto = Date.now(); REDE.conns.set(i, c); if (v && v !== c) try { v.close(); } catch {} this.onmessage({ data: 'on ' + i }); });
      c.on('data', d => { c.visto = Date.now(); if (typeof d === 'string' && d !== 'p' && d.length < 20000 && REDE.conns.get(i) === c) this.onmessage({ data: 'up ' + i + ' ' + d }); });
      c.on('close', () => this.sai(i, c)); c.on('error', () => this.sai(i, c));
    });
    p.on('error', e => {
      if (e.type === 'unavailable-id') { p.destroy(); if (++this.falhas > 8) return avisa('Esta festa já está aberta em outra aba.'); setTimeout(() => this.liga(), 3000); }
      else if (['network', 'server-error', 'socket-error', 'socket-closed'].includes(e.type)) { avisa('Sem internet. Tentando reconectar…'); if (p.destroyed) setTimeout(() => this.liga(), 4000); }
    });
  }
};
