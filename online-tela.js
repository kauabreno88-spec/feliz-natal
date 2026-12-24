// Versão online: a tela da festa recebe os celulares por conexão direta (WebRTC, via PeerJS) ou pelo caminho reserva (rele.js).
const REDE = { conns: new Map(), peer: null, rele: null };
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
    this.inicio = Date.now(); setTimeout(() => { this.onopen(); this.liga(); this.reserva().catch(() => {}); });
    // Só uma aba pode ser a tela: a mais nova assume e as outras param.
    if (window.BroadcastChannel) { this.canal = new BroadcastChannel('festa-' + REDE.sala); this.canal.onmessage = () => this.onmessage({ data: 'bye' }); this.canal.postMessage('assumi'); }
    this.relogio = setInterval(() => { // celular que sumiu sem avisar
      const t = Date.now();
      REDE.conns.forEach((c, i) => { if (t - c.visto > 15000) this.sai(i, c); else if (c.open) try { c.send('p'); } catch {} });
      const p = REDE.peer; if (p && p.disconnected && !p.destroyed) try { p.reconnect(); } catch {}
      if (t - this.inicio > 10000 && !(p && p.open) && !REDE.rele?.lista.some(s => s.pronto)) avisa('Sem conexão: os celulares não conseguem entrar. Confira a internet do computador.');
    }, 4000);
  }
  close() { this.fim = true; clearInterval(this.relogio); this.canal?.close(); REDE.conns.forEach(c => { try { c.close(); } catch {} }); REDE.conns.clear(); REDE.peer?.destroy(); REDE.rele?.fecha(); }
  aceita(i) { return typeof i === 'string' && /^[a-z0-9]{16,32}$/.test(i) && (REDE.conns.has(i) || REDE.conns.size < 60); }
  entra(i, c) { const v = REDE.conns.get(i); c.visto = Date.now(); REDE.conns.set(i, c); if (v && v !== c) try { v.close(); } catch {} this.onmessage({ data: 'on ' + i }); }
  chega(i, c, d) { c.visto = Date.now(); if (typeof d === 'string' && d !== 'p' && d.length < 20000 && REDE.conns.get(i) === c) this.onmessage({ data: 'up ' + i + ' ' + d }); }
  sai(i, c) { try { c.close(); } catch {} if (REDE.conns.get(i) === c) { REDE.conns.delete(i); this.onmessage({ data: 'off ' + i }); } }
  liga() {
    if (this.fim || !window.Peer) return;
    const p = REDE.peer = new Peer('festadenatal-' + REDE.sala);
    p.on('connection', c => {
      const i = c.metadata && c.metadata.id;
      if (!this.aceita(i)) { c.close(); return; }
      c.on('open', () => this.entra(i, c)); c.on('data', d => this.chega(i, c, d));
      c.on('close', () => this.sai(i, c)); c.on('error', () => this.sai(i, c));
    });
    // O PeerJS avisa o erro antes de se destruir; por isso a nova tentativa fica no 'close'.
    p.on('error', e => { if (e.type === 'unavailable-id') p.destroy(); });
    p.on('close', () => { if (REDE.peer === p) setTimeout(() => this.liga(), 3000); });
  }
  async reserva() {
    if (!window.mqtt) return;
    const topicos = new Map(), topico = async i => { if (!topicos.has(i)) topicos.set(i, await RELE.topico(REDE.sala + ' ' + i)); return topicos.get(i); };
    const R = await RELE.abre(REDE.sala, REDE.sala + ' tela', async (o, serv) => {
      const { i, s, t } = o; if (typeof s !== 'string' || !this.aceita(i)) return;
      const para = topicos.get(i) || await topico(i), c = REDE.conns.get(i);
      if (t === 'o') return serv.manda(para, { s, t: 'o' });
      if (t === 'c') { if (c && c.sessao === s) return; // confirmação repetida
        const n = { open: true, sessao: s, send: d => serv.manda(para, { s, t: 'd', d }), close() { if (n.open) { n.open = false; serv.manda(para, { s, t: 'x' }); } } };
        return this.entra(i, n);
      }
      if (!c || c.sessao !== s) { if (t === 'd') serv.manda(para, { s, t: 'x' }); return; } // a tela recarregou: o celular entra de novo
      if (t === 'd') this.chega(i, c, o.d); else if (t === 'x') this.sai(i, c);
    });
    REDE.rele = R; if (this.fim) R.fecha();
  }
};
