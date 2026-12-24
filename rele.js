// Caminho reserva: quando a rede não deixa o celular falar direto com o computador (comum no 4G),
// as mensagens passam por servidores MQTT públicos. Vão cifradas com uma chave tirada do código da festa.
const RELE = {
  servidores: ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'],
  hex: n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, '0')).join(''),
  async sha(t) { return new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t))); },
  async topico(t) { return 'festadenatal/' + [...(await this.sha('topico ' + t)).slice(0, 16)].map(b => b.toString(16).padStart(2, '0')).join(''); },
  // Liga em todos os servidores, escutando em "ouve". recebe(mensagem, servidor)
  async abre(sala, ouve, recebe) {
    const chave = await crypto.subtle.importKey('raw', await this.sha('chave ' + sala), 'AES-GCM', false, ['encrypt', 'decrypt']);
    const topico = await this.topico(ouve);
    let fim = false;
    const lista = this.servidores.map(u => {
      const m = mqtt.connect(u, { clientId: 'festa' + this.hex(8), reconnectPeriod: 3000, connectTimeout: 8000, keepalive: 30 });
      let ida = Promise.resolve(), volta = Promise.resolve(); // filas: cifrar é assíncrono e a ordem importa
      const s = {
        pronto: false,
        manda: (para, o) => { ida = ida.then(async () => {
          if (fim || !m.connected) return;
          const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, chave, new TextEncoder().encode(JSON.stringify(o))));
          const b = new Uint8Array(12 + c.length); b.set(iv); b.set(c, 12); m.publish(para, b);
        }).catch(() => {}); return ida; },
        fecha: () => { s.pronto = false; ida.then(() => m.end()); }
      };
      m.on('connect', () => m.subscribe(topico, e => { s.pronto = !e; }));
      m.on('close', () => { s.pronto = false; });
      m.on('error', () => {});
      m.on('message', (_, b) => { if (b.length > 80000) return; volta = volta.then(async () => {
        const o = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, chave, b.slice(12))));
        if (!fim && o && typeof o === 'object') recebe(o, s);
      }).catch(() => {}); });
      return s;
    });
    return { lista, fecha() { lista.forEach(s => s.fecha()); setTimeout(() => { fim = true; }, 500); } };
  }
};
