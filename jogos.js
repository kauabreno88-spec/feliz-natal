// Mini jogos. Para mudar perguntas e desafios, edite as três listas abaixo.

// [pergunta, resposta certa, errada, errada, errada]
const PERGUNTAS = [
  ['Em que cidade Jesus nasceu, segundo a Bíblia?', 'Belém', 'Nazaré', 'Jerusalém', 'Roma'],
  ['De que país veio o panetone?', 'Itália', 'França', 'Portugal', 'Alemanha'],
  ['Em que país "Noite Feliz" foi cantada pela primeira vez?', 'Áustria', 'Brasil', 'Inglaterra', 'Estados Unidos'],
  ['Qual é a cor do nariz da rena Rudolph?', 'Vermelho', 'Preto', 'Verde', 'Dourado'],
  ['A cidade de Natal é capital de qual estado?', 'Rio Grande do Norte', 'Paraíba', 'Ceará', 'Pernambuco'],
  ['Como se chama a missa da noite de 24 de dezembro?', 'Missa do Galo', 'Missa do Peru', 'Missa da Estrela', 'Missa dos Reis'],
  ['O que os três reis magos levaram?', 'Ouro, incenso e mirra', 'Ouro, prata e bronze', 'Pão, vinho e mel', 'Seda, sal e ouro'],
  ['Qual destes NÃO é um dos reis magos?', 'Herodes', 'Gaspar', 'Baltazar', 'Melchior'],
  ['Qual é a base da rabanada?', 'Pão', 'Batata', 'Banana', 'Mandioca'],
  ['Em que dia se comemora o Dia de Reis?', '6 de janeiro', '1º de janeiro', '26 de dezembro', '31 de dezembro'],
  ['Quem criou o primeiro presépio, segundo a tradição?', 'São Francisco de Assis', 'São Nicolau', 'São José', 'Santo Antônio'],
  ['Na Austrália, o Natal cai em qual estação?', 'Verão', 'Inverno', 'Outono', 'Primavera'],
  ['Qual santo inspirou o Papai Noel?', 'São Nicolau', 'São Pedro', 'São João', 'São Valentim'],
  ['Embaixo de qual planta manda a tradição dar um beijo?', 'Visco', 'Samambaia', 'Cacto', 'Girassol'],
  ['Quem compôs o balé "O Quebra-Nozes"?', 'Tchaikovsky', 'Mozart', 'Beethoven', 'Villa-Lobos'],
  ['Como se deseja feliz Natal em espanhol?', 'Feliz Navidad', 'Buon Natale', 'Joyeux Noël', 'Feliz Pascua'],
  ['Qual comida virou tradição de Natal no Japão?', 'Frango frito', 'Sushi', 'Lámen', 'Pizza'],
  ['Quantas janelinhas costuma ter um calendário do Advento?', '24', '12', '31', '7'],
  ['Em que região da Finlândia fica a vila do Papai Noel?', 'Lapônia', 'Patagônia', 'Sibéria', 'Baviera'],
  ['Quem escreveu "Um Conto de Natal", com o avarento Scrooge?', 'Charles Dickens', 'Machado de Assis', 'William Shakespeare', 'Monteiro Lobato'],
  ['O que guiou os reis magos até o menino Jesus?', 'Uma estrela', 'Um mapa', 'Um anjo de trenó', 'Uma pomba'],
  ['Quantas renas puxam o trenó, contando com Rudolph?', '9', '6', '8', '12'],
  ['Qual fruta seca aparece no panetone tradicional?', 'Uva-passa', 'Tâmara', 'Ameixa', 'Damasco'],
  ['No Reino Unido, como se chama o dia 26 de dezembro?', 'Boxing Day', 'Black Friday', 'Gift Day', 'Snow Day']
];
const VOTOS = [
  'Quem vai repetir o prato mais vezes?', 'Quem vai dormir no sofá antes da meia-noite?', 'Quem compra os presentes na última hora?', 'Quem vai fazer a piada do pavê?', 'Quem finge que gostou do presente?',
  'Quem tira as uvas-passas do arroz?', 'Quem abriria o presente antes da hora?', 'Quem vai chorar no discurso?', 'Quem mais demora para se arrumar?', 'Quem sairia correndo se tivesse que lavar a louça?',
  'Quem seria o melhor Papai Noel?', 'Quem vai levar marmita para casa?', 'Quem mais tira foto da ceia?', 'Quem faria amizade com uma rena?', 'Quem sempre chega atrasado?', 'Quem dança melhor depois da ceia?'
];
const DESAFIOS = [
  'Imite o Papai Noel preso na chaminé.', 'Dance por 20 segundos sem música.', 'Fale uma qualidade de cada pessoa ao seu lado.', 'Imite alguém da família até adivinharem quem é.', 'Conte uma piada. Se ninguém rir, conte outra.',
  'Faça uma pose de enfeite de árvore por 30 segundos.', 'Fale "o rato roeu a roupa do rei" 3 vezes, bem rápido.', 'Dê um abraço em quem você menos conversou hoje.', 'Narre a ceia como se fosse final de campeonato.', 'Imite uma rena até a próxima rodada.',
  'Conte seu Natal mais inesquecível em 30 segundos.', 'Desfile pela sala mostrando seu look.', 'Faça uma mímica de "peru no forno".', 'Agradeça à família como se tivesse ganhado um Oscar.', 'Fique em um pé só até a próxima rodada.', 'Fale como um robô até a próxima rodada.',
  'Venda uma uva-passa como se fosse o melhor produto do mundo.', 'Sirva água para quem a família escolher.', 'Faça a melhor risada de Papai Noel.', 'Invente um verso rimando com "panetone".'
];

const embaralha = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// tira itens sem repetir até a lista acabar
const usados = {};
const tira = (k, L, n) => { const r = []; while (r.length < n) { if (!usados[k]?.length) usados[k] = embaralha(L); r.push(usados[k].pop()); } return r; };

const JOGOS = {
  corrida: {
    nome: 'Corrida até a ceia', ico: '🏃', cor: '#c41f3a', desc: 'Alterne os dois botões e chegue primeiro na mesa.', como: 'No celular, toque pé esquerdo, pé direito, esquerdo, direito… Quem alternar mais rápido chega primeiro.',
    joga(G) {
      const META = 90, n = {}, cheg = [], tempo = {}; let acaba = null, t0 = 0;
      G.html(`${G.barra(45)}<div class="pistas">${G.P.map(i => `<div class="pista" data-c="${i}"><span class="nn">${esc(G.nome(i))}</span><div class="c">${AV.svg(G.av(i), { pose: 'corre', vivo: 1 })}</div></div>`).join('')}</div>`);
      const pista = i => $$('.pista').find(e => e.dataset.c === i);
      const vista = i => cheg.includes(i) ? { tipo: 'aviso', k: 'chegou', eu: 1, festa: 1, titulo: `Chegou em ${cheg.indexOf(i) + 1}º!`, texto: 'Agora torça pelos outros.' } : { tipo: 'corrida', k: 'corrida', meta: META, pos: `Você está em ${1 + G.P.filter(x => (n[x] || 0) > (n[i] || 0)).length}º de ${G.P.length}` };
      const fim = () => G.fim(new Map(G.P.map(i => { const c = cheg.indexOf(i); return [i, c >= 0 ? (G.turno ? { v: 1e6 - tempo[i], t: (tempo[i] / 1000).toFixed(1).replace('.', ',') + ' s' } : { v: 10000 - c, t: 'chegou!' }) : { v: n[i] || 0, t: Math.round(100 * (n[i] || 0) / META) + '% do caminho' }]; })));
      G.recebe = (i, m) => {
        if (!Number.isInteger(m.n) || cheg.includes(i)) return; n[i] = Math.max(n[i] || 0, Math.min(META, m.n)); const e = pista(i); $('.c', e).style.left = 100 * n[i] / META + '%'; const cv = $('canvas', e); if (cv) cv.dataset.ate = performance.now() + 450;
        if (n[i] >= META) { cheg.push(i); tempo[i] = performance.now() - t0; e.insertAdjacentHTML('beforeend', `<span class="lug">${cheg.length}º</span>`); $('.c', e).innerHTML = AV.svg(G.av(i), { pose: 'festa', vivo: 1 }); G.som('certo'); G.mostra(vista); if (cheg.length === G.P.length) G.depois(1.5, fim); else if (!acaba && cheg.length >= Math.min(3, G.P.length - 1)) acaba = G.depois(8, fim); }
      };
      t0 = performance.now(); G.som('vai'); G.mostra(vista); G.cada(.7, G.atualiza); G.depois(45, fim);
    }
  },
  quiz: {
    nome: 'Quiz de Natal', ico: '🎄', cor: '#0f6b4c', desc: '7 perguntas. Acertar rápido vale mais.', como: 'A pergunta e as respostas aparecem no seu celular. São 15 segundos cada, e quem acerta mais rápido ganha mais.',
    joga(G) {
      const Q = tira('q', PERGUNTAS, G.turno ? 3 : 7), pts = new Map(G.P.map(i => [i, 0])); let r = -1;
      const rodada = () => {
        if (++r >= Q.length) return G.fim(pts);
        const [q, certa, ...e] = Q[r], ops = embaralha([certa, ...e]), resp = {}, t0 = performance.now(); let aberta = true, t;
        G.html(`<p>Pergunta ${r + 1} de ${Q.length}</p><h2>${esc(q)}</h2>${G.barra(15)}<div class="ops">${ops.map((o, i) => `<div class="a${i}"><b>${'ABCD'[i]}</b>${esc(o)}</div>`).join('')}</div><div class="caras">${G.P.map(i => G.cara(i)).join('')}</div>`);
        const mostra = () => {
          aberta = false; G.cancela(t); const c = ops.indexOf(certa);
          $$('.ops div').forEach((d, i) => { d.classList.toggle('errada', i !== c); d.insertAdjacentHTML('beforeend', `<small>${Object.values(resp).filter(x => x.a === i).length} voto(s)</small>`); }); $('.barra').innerHTML = '';
          const ganho = {}; G.P.forEach(i => { ganho[i] = resp[i]?.a === c ? 500 + Math.round(500 * (1 - resp[i].t / 15)) : 0; pts.set(i, pts.get(i) + ganho[i]); });
          $$('.cara').forEach(x => { const g = ganho[x.dataset.c]; x.className = 'cara ' + (g ? 'foi' : 'fora'); $('small', x).textContent = g ? '+' + g : ''; }); G.som('certo');
          G.mostra(i => ({ tipo: 'aviso', k: 'qr' + r, titulo: ganho[i] ? 'Acertou!' : resp[i] ? 'Errou!' : 'Acabou o tempo!', texto: ganho[i] ? `+${ganho[i]} no quiz` : `A resposta era: ${certa}` })); G.depois(5, rodada);
        };
        G.recebe = (i, m) => { if (!aberta || m.r !== r || resp[i] || !(m.a >= 0 && m.a < 4)) return; resp[i] = { a: m.a, t: Math.min(15, (performance.now() - t0) / 1000) }; $$('.cara').find(x => x.dataset.c === i)?.classList.add('foi'); if (Object.keys(resp).length === G.P.length) G.depois(.4, mostra), aberta = false; };
        t = G.depois(15, () => { if (aberta) mostra(); }); G.mostra(() => ({ tipo: 'quiz', k: 'q' + r, r, q, ops, dur: 15, n: `Pergunta ${r + 1} de ${Q.length}` }));
      }; rodada();
    }
  },
  reflexo: {
    nome: 'Pega o presente', ico: '🎁', cor: '#7b3fd1', desc: 'Toque só quando aparecer PEGUE. Cuidado com o carvão!', como: 'Olhe para o celular. Quando ficar verde e escrito PEGUE, toque o mais rápido possível. Tocar antes ou no carvão queima a rodada. São 5 rodadas.',
    joga(G) {
      const tot = new Map(G.P.map(i => [i, 0])); let r = -1;
      const tela = (ico, t) => G.meio(`<p>Rodada ${r + 1} de ${G.turno ? 3 : 5}</p><div style="font-size:12rem;line-height:1">${ico}</div><h2>${t}</h2><div class="caras">${G.P.map(i => G.cara(i)).join('')}</div>`);
      const rodada = () => {
        if (++r >= (G.turno ? 3 : 5)) return G.fim(tot); const res = {}; let aberta = false;
        const fase = st => G.mostra(() => ({ tipo: 'reflexo', k: `r${r}${st}${fase.n = (fase.n || 0)}`, st, r }));
        const fim = () => {
          G.recebe = null; const g = {}; G.P.forEach(i => { const x = res[i]; g[i] = x > 0 ? Math.max(100, 1000 - Math.round(x * .6)) : 0; tot.set(i, tot.get(i) + g[i]); });
          const m = G.P.filter(i => res[i] > 0).sort((a, b) => res[a] - res[b]); $('.quadro h2').textContent = m.length ? `${G.nome(m[0])} foi o mais rápido!` : 'Ninguém pegou!';
          $$('.cara').forEach(x => { const v = res[x.dataset.c]; x.className = 'cara ' + (v > 0 ? 'foi' : 'fora'); $('small', x).textContent = v > 0 ? v + ' ms' : v === -1 ? 'queimou' : 'dormiu'; });
          G.mostra(i => ({ tipo: 'aviso', k: 'rr' + r, titulo: res[i] > 0 ? `${res[i]} ms: +${g[i]}` : res[i] === -1 ? 'Queimou a largada!' : 'Não deu tempo!', texto: m.length ? `Mais rápido: ${G.nome(m[0])}, com ${res[m[0]]} ms.` : 'Ninguém pegou!' })); G.depois(3.5, rodada);
        };
        let fimT; G.recebe = (i, m) => { if (m.r !== r || i in res) return; if (m.cedo) res[i] = -1; else if (aberta && m.ms > 0) res[i] = Math.max(80, Math.min(2500, Math.round(m.ms))); else return; $$('.cara').find(x => x.dataset.c === i)?.classList.add('foi'); if (aberta && Object.keys(res).length === G.P.length) { G.cancela(fimT); G.recebe = null; G.depois(.3, fim); } };
        const vai = () => { aberta = true; tela('🎁', 'PEGUE!'); G.som('vai'); fase('go'); fimT = G.depois(3, fim); };
        tela('🤫', 'Espere…'); fase('espera'); const s = 1.8 + Math.random() * 3;
        if (Math.random() < .55) G.depois(s, () => { tela('🪨', 'Carvão! Não toque!'); G.som('tique'); fase('falso'); G.depois(1.2 + Math.random() * 1.5, () => { fase.n = 1; tela('🤫', 'Espere…'); fase('espera'); G.depois(.8 + Math.random() * 2, vai); }); }); else G.depois(s, vai);
      }; rodada();
    }
  },
  memoria: {
    nome: 'Pisca-pisca maluco', ico: '💡', cor: '#b0520a', desc: 'Decore a sequência das luzes e repita no celular.', como: 'As luzes piscam no seu celular. Quando pararem, repita a ordem. A cada rodada a sequência cresce, e quem erra sai.',
    joga(G) {
      const C = ['#e0213d', '#ffc93c', '#1fae6d', '#2f7df0'], pts = new Map(G.P.map(i => [i, 0])), seq = []; let den = G.P.slice(), r = 0; for (let i = 0; i < 2; i++) seq.push(Math.floor(Math.random() * 4));
      const fora = () => ({ tipo: 'aviso', k: 'fora' + r, titulo: 'Você saiu', texto: `Rodada ${r}. Ainda jogando: ${den.map(G.nome).join(', ')}.` });
      const rodada = () => {
        r++; seq.push(Math.floor(Math.random() * 4)); const vel = Math.max(.32, .75 - r * .05), ok = new Set(), foi = new Set(), pos = [];
        G.meio(`<h2>Rodada ${r}: decore ${seq.length} luzes</h2><div class="luzes">${C.map(c => `<i style="background:${c};--g:${c}"></i>`).join('')}</div><div id="tb" style="width:60%"></div><div class="caras">${G.P.map(i => G.cara(i, '', den.includes(i) ? '' : 'fora')).join('')}</div>`);
        G.mostra(i => den.includes(i) ? { tipo: 'luzes', k: 'm' + r, r, seq: seq.slice(), vel } : fora());
        const L = $$('.luzes i'); seq.forEach((c, i) => { G.depois(1 + i * vel, () => { L[c].classList.add('on'); G.som('tique'); }); G.depois(1 + (i + .7) * vel, () => L[c].classList.remove('on')); });
        G.depois(1.6 + seq.length * vel, () => {
          const dur = 4 + seq.length * 1.1; let t; $('.quadro h2').textContent = 'Agora repita no celular!'; $('#tb').innerHTML = G.barra(dur); G.som('vai'); G.mostra(i => den.includes(i) ? { tipo: 'memoria', k: 'mr' + r, r, n: seq.length, dur } : fora());
          const fim = () => { G.recebe = null; den.forEach(i => { if (ok.has(i)) pts.set(i, r * 100 + Math.max(0, 40 - pos.indexOf(i))); }); $('.quadro h2').textContent = ok.size ? `${ok.size} acertou(aram)!` : 'Ninguém acertou!'; $$('.cara').forEach(x => { if (den.includes(x.dataset.c)) { x.className = 'cara ' + (ok.has(x.dataset.c) ? 'foi' : 'fora'); $('small', x).textContent = ok.has(x.dataset.c) ? 'acertou' : 'errou'; } }); const jogou = den; den = den.filter(i => ok.has(i)); G.mostra(i => jogou.includes(i) ? { tipo: 'aviso', k: 'mf' + r, titulo: ok.has(i) ? 'Acertou!' : 'Errou!', texto: ok.has(i) ? 'Você continua no jogo.' : `Você foi até a rodada ${r}.` } : fora()); G.depois(2.5, () => den.length && r < 10 && !(den.length === 1 && G.P.length > 1) ? rodada() : G.fim(new Map([...pts].map(([i, v]) => [i, { v, t: Math.floor(v / 100) + ' rodada(s)' }])))); };
          G.recebe = (i, m) => { if (m.r !== r || foi.has(i) || !den.includes(i) || !Array.isArray(m.seq)) return; foi.add(i); if (m.seq.length === seq.length && seq.every((c, k) => c === m.seq[k])) { ok.add(i); pos.push(i); } if (foi.size === den.length) { G.cancela(t); G.recebe = null; G.depois(.4, fim); } };
          t = G.depois(dur, fim);
        });
      }; rodada();
    }
  },
  chuva: {
    nome: 'Chuva de presentes', ico: '🧺', cor: '#1d5fd0', desc: 'Arraste a cesta, pegue presentes e fuja do carvão.', como: 'No celular, arraste o dedo para mover a cesta. Presente vale 1, estrela vale 3 e carvão tira 2. São 35 segundos.',
    joga(G) {
      const pts = new Map(G.P.map(i => [i, 0])); G.html(`<h2>Pegue tudo que cair!</h2>${G.barra(35)}<div class="rank"></div>`);
      const pinta = () => { $('.rank').innerHTML = G.P.slice().sort((a, b) => pts.get(b) - pts.get(a)).map((i, k) => `<div><b>${k + 1}º</b>${AV.svg(G.av(i), { corte: 'cabeca' })}<span>${esc(G.nome(i))}</span><small></small><em>${pts.get(i)}</em></div>`).join(''); };
      pinta(); G.cada(.6, () => { pinta(); G.atualiza(); }); G.recebe = (i, m) => { if (Number.isFinite(m.pts)) pts.set(i, Math.max(0, Math.min(300, Math.round(m.pts)))); }; G.som('vai'); G.mostra(i => ({ tipo: 'chuva', k: 'chuva', dur: 35, pos: `Você está em ${1 + G.P.filter(x => pts.get(x) > pts.get(i)).length}º de ${G.P.length}` })); G.depois(37, () => G.fim(pts));
    }
  },
  voto: {
    nome: 'Quem é mais provável?', ico: '👀', cor: '#8e1536', min: 3, desc: 'Vote em quem combina com a frase. Pontua quem vota com a maioria.', como: 'Leia a frase e vote em alguém da família pelo celular. Quem votou na pessoa mais votada ganha pontos. São 5 frases, voto secreto!',
    joga(G) {
      const Q = tira('v', VOTOS, 5), pts = new Map(G.P.map(i => [i, 0])); let r = -1;
      const rodada = () => {
        if (++r >= Q.length) return G.fim(pts, 'acerto(s)'); const v = {}; let t, aberta = true;
        G.meio(`<p>Frase ${r + 1} de ${Q.length}</p><h2>${esc(Q[r])}</h2>${G.barra(25)}<p id="qt">0 de ${G.P.length} votaram</p>`);
        const fim = () => {
          const c = G.P.map((_, k) => Object.values(v).filter(x => x === k).length), mx = Math.max(...c), top = c.map((x, k) => x === mx && mx > 0 ? k : -1).filter(k => k >= 0); G.P.forEach(i => { if (top.includes(v[i])) pts.set(i, pts.get(i) + 1); });
          G.meio(top.length ? `<p>${esc(Q[r])}</p><div class="linha">${top.slice(0, 4).map(k => `<div><div class="grande">${AV.svg(G.av(G.P[k]), { pose: 'festa', vivo: 1 })}</div><h2>${esc(G.nome(G.P[k]))}</h2></div>`).join('')}</div><p>${top.length > 1 ? 'Empate, com' : 'Com'} ${mx} voto(s)${top.length > 1 ? ' cada' : ''}!</p>` : '<h2>Ninguém votou!</h2>'); G.som('vitoria');
          G.mostra(i => ({ tipo: 'aviso', k: 'vr' + r, av: top.length ? G.av(G.P[top[0]]) : null, titulo: top.includes(G.P.indexOf(i)) ? 'A família escolheu você!' : top.includes(v[i]) ? 'Votou com a maioria!' : 'Você pensou diferente', texto: (top.length ? `Mais votado: ${top.slice(0, 4).map(k => G.nome(G.P[k])).join(', ')}. ` : 'Ninguém votou. ') + (top.includes(v[i]) ? '+1 acerto' : 'Sem ponto nesta rodada.') })); G.depois(6, rodada);
        };
        G.recebe = (i, m) => { if (!aberta || m.r !== r || i in v || !(Number.isInteger(m.a) && G.P[m.a])) return; v[i] = m.a; $('#qt').textContent = `${Object.keys(v).length} de ${G.P.length} votaram`; if (Object.keys(v).length === G.P.length) { aberta = false; G.cancela(t); G.depois(.6, fim); } };
        t = G.depois(25, () => { aberta = false; fim(); }); G.mostra(() => ({ tipo: 'voto', k: 'v' + r, r, q: Q[r], dur: 25, n: `Frase ${r + 1} de ${Q.length}`, ops: G.P.map(i => ({ nome: G.nome(i), av: G.av(i) })) }));
      }; rodada();
    }
  },
  roleta: {
    nome: 'Roleta de desafios', ico: '🎲', cor: '#59406a', semContagem: true, desc: 'O sorteado cumpre um desafio ao vivo, e vocês julgam.', como: 'A roleta sorteia uma pessoa e um desafio. Quem está no computador decide: cumpriu ganha 50 pontos, amarelou perde 20.',
    joga(G) {
      let ant = null;
      const gira = () => {
        const L = G.P.filter(i => S.j[i]), op = L.length > 1 ? L.filter(i => i !== ant) : L, eu = op[Math.floor(Math.random() * op.length)], d = tira('d', DESAFIOS, 1)[0]; if (!eu) return ir('menu'); ant = eu; let k = 0;
        G.aviso('gira' + Math.random(), 'Quem será?', 'A roleta está girando…'); const N = 16;
        const passo = () => { const i = k === N ? eu : L[k % L.length]; G.meio(`<div class="grande">${AV.svg(G.av(i), { pose: k === N ? 'festa' : '' })}</div><h2>${esc(G.nome(i))}</h2>${k === N ? `<p>${esc(d)}</p><div class="linha"><button class="bt verde" id="s">Cumpriu: +50</button><button class="bt" id="n">Amarelou: −20</button><button class="bt claro" id="p">Outro desafio</button></div>` : ''}`); G.som(k === N ? 'vitoria' : 'tique'); if (k++ < N) return G.depois(.07 + (k / N) ** 2 * .3, passo);
          G.fase = 'fim'; G.mostra(j => ({ tipo: 'aviso', k: 'd' + d, av: G.av(eu), festa: 1, vibra: j === eu, titulo: j === eu ? 'É você!' : `Vai, ${G.nome(eu)}!`, texto: d }));
          $('#s').onclick = () => { pontua(eu, 50); G.som('certo'); confete(); lista(); gira(); }; $('#n').onclick = () => { pontua(eu, -20); G.som('perde'); lista(); gira(); }; $('#p').onclick = gira; };
        passo();
      }; gira();
    }
  }
};
