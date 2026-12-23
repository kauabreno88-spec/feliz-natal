// Personagens desenhados em SVG. Um personagem é um objeto só com chaves das listas abaixo.
const AV = (() => {
  const INK = '#2b1633';
  const CORES = {
    pele: ['#ffe0cc', '#f9cba7', '#edb084', '#d99565', '#bd7648', '#965632', '#6e3c24', '#4a281a'],
    pelo: ['#f2a03d', '#8d8f9c', '#fff4e6', '#3b3340', '#a8683a', '#e8c48b', '#7fd3a8', '#ff9ecb', '#7ab8ff'],
    cabelo: ['#241a1c', '#4b2c20', '#7a4526', '#b9743a', '#ecc25c', '#f6e7b4', '#c9402c', '#9a9aa5', '#ffffff', '#ff6fae', '#4b7bff', '#35b57a', '#8f4fe0'],
    roupa: ['#d6213d', '#0f7a55', '#ffc93c', '#ffffff', '#2b2f45', '#2f6fed', '#ff7fb0', '#7b3fd1', '#ff8a2b', '#28b8c7', '#8a5a3b', '#9aa3b5']
  };
  // [chave, nome]
  const L = {
    sp: [['pessoa', 'Pessoa'], ['noel', 'Papai Noel'], ['resmungao', 'Resmungão'], ['gato', 'Gato'], ['cachorro', 'Cachorro'], ['rena', 'Rena'], ['neve', 'Boneco de neve'], ['pinguim', 'Pinguim'], ['peru', 'Peru de Natal'], ['panetone', 'Panetone'], ['biscoito', 'Biscoito'], ['et', 'ET'], ['robo', 'Robô']],
    fisico: [['magro', 'Magro'], ['medio', 'Médio'], ['forte', 'Forte'], ['gordo', 'Gordo'], ['bolinha', 'Bolinha']],
    altura: [['mini', 'Miniatura'], ['pequeno', 'Pequeno'], ['media', 'Médio'], ['alto', 'Alto'], ['gigante', 'Gigante']],
    rosto: [['redondo', 'Redondo'], ['oval', 'Oval'], ['quadrado', 'Quadrado'], ['queixudo', 'Queixudo'], ['fino', 'Fino'], ['bochechudo', 'Bochechudo']],
    cabelo: [['nenhum', 'Careca'], ['curto', 'Curto'], ['franja', 'Tigela'], ['espetado', 'Espetado'], ['topete', 'Topete'], ['cacheado', 'Cacheado'], ['black', 'Black power'], ['moicano', 'Moicano'], ['liso', 'Liso longo'], ['ondulado', 'Ondulado'], ['chanel', 'Chanel'], ['rabo', 'Rabo de cavalo'], ['maria', 'Maria-chiquinha'], ['coque', 'Coque'], ['trancas', 'Tranças'], ['dreads', 'Dreads'], ['emo', 'Franjão'], ['calvo', 'Calvo do tio']],
    olhos: [['normal', 'Normal'], ['grande', 'Grandes'], ['cilios', 'Com cílios'], ['feliz', 'Felizes'], ['sono', 'Com sono'], ['pisca', 'Piscadinha'], ['bravo', 'Bravos'], ['coracao', 'Corações'], ['estrela', 'Estrelas'], ['doido', 'Doidos'], ['tonto', 'Tontos']],
    sobr: [['fina', 'Fina'], ['grossa', 'Grossa'], ['brava', 'Brava'], ['surpresa', 'Surpresa'], ['mono', 'Monocelha'], ['nenhuma', 'Sem']],
    nariz: [['botao', 'Botão'], ['redondo', 'Redondo'], ['batata', 'Batata'], ['pontudo', 'Pontudo'], ['vermelho', 'De rena'], ['cenoura', 'Cenoura']],
    boca: [['sorriso', 'Sorriso'], ['aberta', 'Gargalhada'], ['lingua', 'Língua'], ['dentao', 'Dentão'], ['banguela', 'Banguela'], ['malandro', 'Malandro'], ['serio', 'Sério'], ['triste', 'Bico'], ['oh', 'Oh!'], ['beijo', 'Beijinho']],
    barba: [['nenhuma', 'Sem barba'], ['bigode', 'Bigode'], ['bigodao', 'Bigodão'], ['cavanha', 'Cavanhaque'], ['cheia', 'Barba cheia'], ['longa', 'Barbona']],
    detalhe: [['nenhum', 'Nada'], ['blush', 'Bochecha rosa'], ['sardas', 'Sardas'], ['pinta', 'Pinta'], ['curativo', 'Curativo'], ['farofa', 'Sujo de farofa']],
    top: [['camiseta', 'Camiseta'], ['regata', 'Regata'], ['moletom', 'Moletom'], ['sueter', 'Suéter de Natal'], ['noel', 'Papai Noel'], ['elfo', 'Elfo'], ['terno', 'Terno'], ['listrada', 'Listrada'], ['havaiana', 'Havaiana'], ['xadrez', 'Pijama xadrez'], ['heroi', 'Super-herói'], ['vestido', 'Vestido'], ['presente', 'Caixa de presente'], ['arvore', 'Árvore de Natal'], ['avental', 'Avental da ceia'], ['nada', 'Sem camisa']],
    baixo: [['calca', 'Calça'], ['jeans', 'Jeans'], ['short', 'Short'], ['florida', 'Bermuda florida'], ['saia', 'Saia'], ['meia', 'Meia listrada'], ['noel', 'Calça do Noel'], ['cueca', 'Cueca de coração']],
    pe: [['tenis', 'Tênis'], ['bota', 'Bota'], ['chinelo', 'Chinelo'], ['elfo', 'Sapato de elfo'], ['pantufa', 'Pantufa de coelho'], ['patins', 'Patins'], ['nada', 'Descalço']],
    chapeu: [['nenhum', 'Sem chapéu'], ['noel', 'Gorro do Noel'], ['elfo', 'Gorro de elfo'], ['chifre', 'Tiara de rena'], ['touca', 'Touca'], ['bone', 'Boné'], ['cartola', 'Cartola'], ['coroa', 'Coroa'], ['aureola', 'Auréola'], ['estrela', 'Estrela da árvore'], ['laco', 'Laço'], ['festa', 'Chapéu de festa'], ['chef', 'Chef da ceia'], ['pisca', 'Pisca-pisca'], ['presente', 'Presente'], ['frango', 'Assado na cabeça']],
    oculos: [['nenhum', 'Sem óculos'], ['redondo', 'Redondo'], ['quadrado', 'Quadrado'], ['escuro', 'Escuro'], ['coracao', 'Coração'], ['estrela', 'Estrela'], ['esqui', 'Esqui'], ['mono', 'Monóculo']],
    extra: [['nenhum', 'Nada'], ['cachecol', 'Cachecol'], ['luzes', 'Colar de luzes'], ['borboleta', 'Gravata borboleta'], ['sino', 'Coleira de sino'], ['flores', 'Colar de flores'], ['capa', 'Capa'], ['asas', 'Asas de anjo'], ['saco', 'Saco de presentes']],
    mao: [['nada', 'Nada'], ['bengala', 'Bengala doce'], ['caneca', 'Chocolate quente'], ['coxa', 'Coxa de peru'], ['presente', 'Presente'], ['vela', 'Estrelinha'], ['celular', 'Celular'], ['colher', 'Colher de pau']]
  };
  const CAMPO_COR = { cPele: 'pele', cPelo: 'pelo', cCabelo: 'cabelo', cTop: 'roupa', cBaixo: 'roupa', cPe: 'roupa', cChapeu: 'roupa', cExtra: 'roupa' };
  const BICHO = { // corpo fixo, ou null = escolhe a cor do pelo
    resmungao: '#7d5ba6', gato: null, cachorro: null, rena: '#a8683a', neve: '#f7fbff', pinguim: '#33405e', peru: '#8f4f2c', panetone: '#d9954f', biscoito: '#c98544', et: null, robo: '#b4c0d0'
  };
  const PADRAO = {
    sp: 'pessoa', fisico: 'medio', altura: 'media', rosto: 'redondo', cabelo: 'curto', olhos: 'normal', sobr: 'fina', nariz: 'botao', boca: 'sorriso', barba: 'nenhuma', detalhe: 'nenhum',
    top: 'sueter', baixo: 'jeans', pe: 'tenis', chapeu: 'nenhum', oculos: 'nenhum', extra: 'nenhum', mao: 'nada',
    cPele: 2, cPelo: 0, cCabelo: 1, cTop: 0, cBaixo: 5, cPe: 3, cChapeu: 0, cExtra: 1
  };
  // O que muda ao escolher cada personagem pronto
  const PRONTO = {
    pessoa: { cabelo: 'curto' },
    noel: { fisico: 'gordo', cabelo: 'curto', cCabelo: 8, barba: 'longa', top: 'noel', cTop: 0, baixo: 'noel', cBaixo: 0, pe: 'bota', cPe: 4, chapeu: 'noel', cChapeu: 0, oculos: 'redondo', extra: 'saco', detalhe: 'blush', boca: 'aberta', sobr: 'grossa', mao: 'nada' },
    resmungao: { boca: 'triste', olhos: 'bravo', sobr: 'brava', top: 'nada', baixo: 'cueca', pe: 'nada', extra: 'cachecol', cExtra: 2 },
    gato: { cPelo: 0, top: 'sueter' }, cachorro: { cPelo: 4, boca: 'lingua', extra: 'sino' },
    rena: { nariz: 'vermelho', extra: 'sino' }, neve: { nariz: 'cenoura', top: 'nada', extra: 'cachecol', cExtra: 0, chapeu: 'cartola', cChapeu: 4, fisico: 'bolinha', altura: 'pequeno' },
    pinguim: { altura: 'pequeno', fisico: 'gordo', top: 'nada', extra: 'borboleta', cExtra: 0 }, peru: { fisico: 'gordo', top: 'avental', olhos: 'doido', chapeu: 'chef' },
    panetone: { top: 'presente', cTop: 1 }, biscoito: { top: 'nada', extra: 'borboleta', cExtra: 1 }, et: { cPelo: 6, olhos: 'grande' }, robo: { olhos: 'grande', top: 'heroi' }
  };

  const limpar = a => {
    const r = {}; a = a && typeof a === 'object' ? a : {};
    for (const k in L) r[k] = L[k].some(o => o[0] === a[k]) ? a[k] : PADRAO[k];
    for (const k in CAMPO_COR) r[k] = Number.isInteger(a[k]) && a[k] >= 0 && a[k] < CORES[CAMPO_COR[k]].length ? a[k] : PADRAO[k];
    return r;
  };
  const vestir = (a, sp) => {
    const zero = { cabelo: 'nenhum', barba: 'nenhuma', nariz: 'botao', boca: 'sorriso', olhos: 'normal', sobr: sp === 'pessoa' ? 'fina' : 'nenhuma', chapeu: 'nenhum', extra: 'nenhum', oculos: 'nenhum', detalhe: 'nenhum', top: 'sueter', baixo: 'jeans', pe: 'tenis' };
    return limpar({ ...a, ...zero, ...PRONTO[sp], sp });
  };
  const sorteia = v => v[Math.floor(Math.random() * v.length)];
  const sortear = () => {
    const a = {};
    for (const k in L) a[k] = sorteia(L[k])[0];
    for (const k in CAMPO_COR) a[k] = Math.floor(Math.random() * CORES[CAMPO_COR[k]].length);
    if (Math.random() < .45) a.sp = 'pessoa';
    if (a.sp !== 'pessoa') { a.cabelo = Math.random() < .3 ? a.cabelo : 'nenhum'; a.barba = 'nenhuma'; }
    if (a.sp === 'noel') return limpar({ ...a, ...PRONTO.noel });
    if (Math.random() < .5) a.barba = 'nenhuma';
    if (Math.random() < .5) a.oculos = 'nenhum';
    return limpar(a);
  };

  const tom = (h, k) => { // k<0 escurece, k>0 clareia
    const n = parseInt(h.slice(1), 16), al = k < 0 ? 0 : 255; k = Math.abs(k);
    return '#' + [16, 8, 0].map(s => { const c = (n >> s) & 255; return Math.round(c + (al - c) * k).toString(16).padStart(2, '0'); }).join('');
  };
  const NS = 'stroke="none"';
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const c = (x, y, r, f, z = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${z}/>`;
  const e = (x, y, a, b, f, z = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${z}/>`;
  const r = (x, y, w, h, q, f, z = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${z}/>`;
  const ln = (d, cor = INK, w = 3) => `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${w}"/>`;
  const membro = (d, w, cor) => ln(d, INK, w + 6) + ln(d, cor, w);
  const estrela = (x, y, R, f, z = '') => { let d = ''; for (let i = 0; i < 10; i++) { const q = i % 2 ? R * .45 : R, t = Math.PI * i / 5 - Math.PI / 2; d += (i ? 'L' : 'M') + (x + q * Math.cos(t)).toFixed(1) + ',' + (y + q * Math.sin(t)).toFixed(1); } return p(d + 'Z', f, z); };
  const coracao = (x, y, s, f, z = '') => p(`M${x},${y + s} C${x - s * 1.7},${y - s * .1} ${x - s * .8},${y - s * 1.3} ${x},${y - s * .35} C${x + s * .8},${y - s * 1.3} ${x + s * 1.7},${y - s * .1} ${x},${y + s}Z`, f, z);
  const LUZ = ['#ff4d5e', '#ffd23f', '#3ddc97', '#4db5ff', '#ff8be0'];
  let seq = 0;

  function cabeca(a, corpo, id) {
    const h = CORES.cabelo[a.cCabelo], bicho = a.sp !== 'pessoa' && a.sp !== 'noel';
    const FORMA = {
      redondo: 'M0,-40 C25,-40 41,-23 41,0 C41,24 24,39 0,39 C-24,39 -41,24 -41,0 C-41,-23 -25,-40 0,-40Z',
      oval: 'M0,-42 C22,-42 35,-24 35,-2 C35,24 18,43 0,43 C-18,43 -35,24 -35,-2 C-35,-24 -22,-42 0,-42Z',
      quadrado: 'M-20,-40 L20,-40 Q39,-40 39,-20 L39,20 Q39,39 20,39 L-20,39 Q-39,39 -39,20 L-39,-20 Q-39,-40 -20,-40Z',
      queixudo: 'M0,-40 C24,-40 38,-24 38,-4 L36,24 Q33,46 14,46 L-14,46 Q-33,46 -36,24 L-38,-4 C-38,-24 -24,-40 0,-40Z',
      fino: 'M0,-41 C24,-41 38,-25 38,-6 C38,14 14,43 0,43 C-14,43 -38,14 -38,-6 C-38,-25 -24,-41 0,-41Z',
      bochechudo: 'M0,-40 C22,-40 35,-26 36,-8 C52,6 46,38 0,39 C-46,38 -52,6 -36,-8 C-35,-26 -22,-40 0,-40Z'
    };
    let tras = '', base = '', focinho = false, face = '';
    const esc = tom(corpo, -.18), cla = tom(corpo, .55);
    const orelhas = c(-40, 2, 8, corpo) + c(40, 2, 8, corpo);
    const cab = p(FORMA[a.rosto], corpo);
    switch (a.sp) {
      case 'gato':
        base = p('M-38,-12 L-40,-58 L-10,-37Z M38,-12 L40,-58 L10,-37Z', corpo) + p('M-33,-24 L-34,-46 L-19,-36Z M33,-24 L34,-46 L19,-36Z', '#ff9db0', NS) + cab
          + ln('M-6,-38 L-5,-28 M0,-39 L0,-26 M6,-38 L5,-28', esc, 4) + e(0, 18, 18, 12, cla, NS) + ln('M-24,14 L-52,8 M-24,20 L-52,22 M24,14 L52,8 M24,20 L52,22', INK, 2);
        focinho = p('M-6,6 L6,6 L0,13Z', '#ff7f96', 'stroke-width="2"'); break;
      case 'cachorro':
        base = cab + e(17, -4, 15, 17, esc, NS) + e(0, 18, 21, 15, cla, NS) + p('M-26,-34 C-52,-44 -62,-8 -50,18 C-38,22 -34,-4 -30,-20Z M26,-34 C52,-44 62,-8 50,18 C38,22 34,-4 30,-20Z', esc);
        focinho = e(0, 8, 9, 6.5, INK, NS) + e(-3, 6, 2.5, 1.5, '#fff', NS); break;
      case 'rena':
        base = ln('M-18,-34 C-26,-56 -46,-56 -44,-74 M-31,-54 L-28,-72 M18,-34 C26,-56 46,-56 44,-74 M31,-54 L28,-72', INK, 11) + ln('M-18,-34 C-26,-56 -46,-56 -44,-74 M-31,-54 L-28,-72 M18,-34 C26,-56 46,-56 44,-74 M31,-54 L28,-72', '#e2bb83', 5)
          + p('M-34,-16 C-56,-34 -66,-18 -58,-10 C-50,-2 -40,-4 -36,-6Z M34,-16 C56,-34 66,-18 58,-10 C50,-2 40,-4 36,-6Z', corpo) + cab + e(0, 18, 24, 17, '#e8c79c', NS);
        focinho = e(0, 8, 8, 6, INK, NS); break;
      case 'resmungao':
        base = p('M-24,-30 Q-40,-42 -34,-62 Q-20,-54 -10,-38Z M24,-30 Q40,-42 34,-62 Q20,-54 10,-38Z', '#ffd98a')
          + p('M0,-42 L10,-50 L14,-38 L28,-42 L28,-28 L42,-26 L36,-12 L50,-4 L40,6 L50,18 L38,22 L42,36 L26,34 L20,46 L8,39 L0,48 L-8,39 L-20,46 L-26,34 L-42,36 L-38,22 L-50,18 L-40,6 L-50,-4 L-36,-12 L-42,-26 L-28,-28 L-28,-42 L-14,-38 L-10,-50Z', corpo)
          + e(0, 6, 31, 26, tom(corpo, .35), NS);
        focinho = e(0, 8, 7, 5, '#ff9f5a'); face = p('M-13,27 L-9,16 L-5,25Z', '#fff', 'stroke-width="2"'); break;
      case 'neve': base = cab + e(-14, -22, 10, 6, '#fff', NS); break;
      case 'pinguim':
        base = cab + p('M0,-14 C10,-34 34,-22 30,4 C28,28 12,34 0,34 C-12,34 -28,28 -30,4 C-34,-22 -10,-34 0,-14Z', '#fff', NS);
        focinho = p('M-9,7 L9,7 L0,17Z', '#ffa62b', 'stroke-width="2"'); break;
      case 'peru':
        base = cab + p('M-4,-38 C-16,-60 2,-62 0,-50 C8,-64 20,-50 6,-38Z', '#e0314b');
        focinho = p('M-9,6 L9,6 L0,17Z', '#ffb52e', 'stroke-width="2"') + p('M5,14 C16,18 14,38 7,38 C0,38 2,22 3,16Z', '#e0314b', 'stroke-width="2"'); break;
      case 'panetone':
        base = p('M-44,2 C-62,-22 -40,-56 0,-56 C40,-56 62,-22 44,2Z', '#c07a35') + p('M-20,-52 C-34,-46 -44,-34 -46,-22 C-30,-40 30,-40 46,-22 C44,-34 34,-46 20,-52Z', tom('#c07a35', .25), NS)
          + c(-24, -32, 4, '#d6213d', NS) + c(12, -44, 4, '#2f9e5f', NS) + c(28, -28, 4, '#d6213d', NS) + c(-6, -36, 3, '#5a2c14', NS) + c(-38, -14, 3, '#2f9e5f', NS)
          + p('M-46,-12 L-40,-6 L-32,-13 L-24,-6 L-16,-13 L-8,-6 L0,-13 L8,-6 L16,-13 L24,-6 L32,-13 L40,-6 L46,-12 L40,42 L-40,42Z', '#fbe3b8'); break;
      case 'biscoito': base = cab + ln('M-30,-22 Q-22,-32 -14,-31 Q-7,-38 0,-33 Q7,-38 14,-31 Q22,-32 30,-22', '#fff', 4); break;
      case 'et':
        base = ln('M-14,-36 L-22,-62 M14,-36 L22,-62') + c(-22, -64, 7, '#ffd23f') + c(22, -64, 7, '#ffd23f') + p('M0,-44 C34,-44 50,-20 42,4 C36,24 14,42 0,42 C-14,42 -36,24 -42,4 C-50,-20 -34,-44 0,-44Z', corpo) + e(-20, -26, 5, 3.5, cla, NS) + e(24, -22, 4, 3, cla, NS); break;
      case 'robo':
        base = ln('M0,-40 L0,-58') + c(0, -61, 7, '#ff4d5e') + r(-49, -10, 12, 22, 4, '#7c8aa0') + r(37, -10, 12, 22, 4, '#7c8aa0') + r(-41, -40, 82, 80, 14, corpo) + r(-32, -24, 64, 34, 10, '#e9f1fb', NS); break;
      default: base = orelhas + cab;
    }

    // cabelo
    const risca = p('M-42,4 C-52,-40 -22,-52 0,-52 C22,-52 52,-40 42,4 C38,-14 20,-26 0,-40 C-20,-26 -38,-14 -42,4Z', h);
    const curto = p('M-41,-2 C-47,-36 -22,-51 0,-50 C24,-51 47,-36 41,-2 C37,-13 32,-20 26,-24 C8,-16 -14,-18 -27,-24 C-33,-18 -37,-12 -41,-2Z', h);
    let f = '';
    const bolas = (lista, R) => lista.map(q => c(q[0], q[1], R, h)).join('');
    switch (a.cabelo) {
      case 'curto': f = curto; break;
      case 'franja': f = p('M-43,8 C-51,-38 -24,-53 0,-53 C24,-53 51,-38 43,8 L36,-13 L-36,-13Z', h) + ln('M-14,-14 L-15,-26 M8,-14 L8,-28', tom(h, h === '#ffffff' ? -.2 : -.3), 2); break;
      case 'espetado': f = p('M-41,-4 L-52,-26 L-37,-29 L-39,-52 L-18,-44 L-8,-64 L6,-46 L25,-60 L28,-40 L47,-42 L41,-21 L43,-4 L30,-20 L10,-16 L-8,-22 L-28,-16Z', h); break;
      case 'topete': f = p('M-41,-4 C-46,-30 -36,-42 -30,-43 C-26,-68 22,-76 44,-54 C32,-53 36,-44 41,-34 C45,-24 42,-12 41,-4 C36,-18 30,-24 20,-26 C0,-20 -24,-22 -32,-22Z', h); break;
      case 'cacheado': f = bolas([[-40, -8], [40, -8], [-38, -24], [38, -24], [-28, -40], [28, -40], [0, -48], [-14, -46], [14, -46]], 12) + `<g stroke="none">${bolas([[-22, -30], [0, -34], [22, -30]], 13)}</g>`; break;
      case 'black': tras = c(0, -18, 60, h); f = p('M-40,-2 C-46,-40 46,-40 40,-2 C34,-22 18,-28 0,-28 C-18,-28 -34,-22 -40,-2Z', h, NS); break;
      case 'moicano': f = p('M-11,-32 L-20,-58 L-9,-57 L-6,-80 L4,-62 L16,-74 L12,-32 Q0,-26 -11,-32Z', h); break;
      case 'liso': tras = p('M-45,-8 C-52,-62 52,-62 45,-8 L52,60 Q26,68 0,62 Q-26,68 -52,60Z', h); f = risca; break;
      case 'ondulado': tras = p('M-45,-8 C-52,-62 52,-62 45,-8 C62,4 44,20 56,32 C66,46 52,66 38,60 L-38,60 C-52,66 -66,46 -56,32 C-44,20 -62,4 -45,-8Z', h); f = risca; break;
      case 'chanel': tras = p('M-45,-8 C-52,-62 52,-62 45,-8 L54,34 Q30,42 0,38 Q-30,42 -54,34Z', h); f = p('M-43,6 C-52,-40 -24,-53 0,-53 C24,-53 52,-40 43,6 L37,-14 Q0,-24 -37,-14Z', h); break;
      case 'rabo': tras = p('M22,-36 C64,-62 82,-16 60,34 C58,8 46,-8 28,-18Z', h); f = p('M-42,2 C-50,-40 -22,-52 0,-52 C22,-52 50,-40 42,2 C38,-22 14,-34 -14,-32 C-30,-28 -38,-14 -42,2Z', h) + c(35, -34, 6, '#d6213d'); break;
      case 'maria': tras = p('M-36,-24 C-72,-46 -86,0 -62,26 C-58,6 -50,-4 -36,-10Z M36,-24 C72,-46 86,0 62,26 C58,6 50,-4 36,-10Z', h); f = risca + c(-41, -20, 6, '#ffd23f') + c(41, -20, 6, '#ffd23f'); break;
      case 'coque': tras = c(0, -58, 18, h); f = risca; break;
      case 'trancas': tras = [0, 1, 2, 3, 4].map(i => e(-46 - i, 4 + i * 14, 10, 9, h) + e(46 + i, 4 + i * 14, 10, 9, h)).join('') + c(-51, 72, 5, '#d6213d') + c(51, 72, 5, '#d6213d'); f = risca; break;
      case 'dreads': tras = [-48, -36, -24, 24, 36, 48].map(x => membro(`M${x * .7},-30 Q${x * 1.25},0 ${x * 1.1},50`, 8, h)).join(''); f = risca; break;
      case 'emo': f = p('M42,2 C52,-40 22,-54 -4,-52 C-40,-50 -52,-24 -44,22 C-36,16 -30,8 -26,0 C4,0 22,-14 30,-30 C36,-20 40,-10 42,2Z', h); break;
      case 'calvo': f = p('M-41,8 C-54,2 -50,-24 -38,-24 C-34,-12 -36,0 -41,8Z M41,8 C54,2 50,-24 38,-24 C34,-12 36,0 41,8Z', h) + ln('M-6,-40 Q-2,-52 8,-46 M2,-40 Q6,-50 14,-42', h === '#ffffff' ? '#cfd3dc' : h, 2.5); break;
    }
    const cobre = ['noel', 'elfo', 'touca', 'bone', 'cartola', 'chef', 'presente'].includes(a.chapeu);
    const corte = s => cobre && s ? `<g clip-path="url(#${id}h)">${s}</g>` : s;

    // rosto
    const ey = -3, ex = 15, bicoloi = a.sp === 'panetone' ? 8 : 0;
    const O = {
      normal: () => [-ex, ex].map(x => e(x, ey, 5, 6.5, INK, NS) + c(x + 1.8, ey - 2.5, 1.9, '#fff', NS)).join(''),
      grande: () => [-ex, ex].map(x => e(x, ey, 11, 12.5, '#fff', 'stroke-width="2.5"') + c(x + 1, ey + 1, 6.5, INK, NS) + c(x + 3.5, ey - 2, 2.4, '#fff', NS)).join(''),
      cilios: () => O.normal() + ln('M-20,-8 L-26,-12 M-17,-10 L-20,-16 M20,-8 L26,-12 M17,-10 L20,-16', INK, 2.5),
      feliz: () => ln('M-22,0 Q-15,-11 -8,0 M8,0 Q15,-11 22,0', INK, 4),
      sono: () => [-ex, ex].map(x => e(x, ey, 10, 9, '#fff', 'stroke-width="2.5"') + c(x, ey + 3, 4.5, INK, NS) + p(`M${x - 10},${ey} C${x - 9},${ey - 12} ${x + 9},${ey - 12} ${x + 10},${ey}Z`, esc, 'stroke-width="2.5"')).join(''),
      pisca: () => e(-ex, ey, 5, 6.5, INK, NS) + c(-13, -5.5, 1.9, '#fff', NS) + ln('M8,-5 L20,-2 L8,2', INK, 3.5),
      bravo: () => [-ex, ex].map(x => e(x, ey + 1, 10, 9, '#fff4b8', 'stroke-width="2.5"') + c(x * .8, ey + 2, 4, INK, NS)).join('') + ln('M-27,-12 L-6,-5 M27,-12 L6,-5', INK, 5),
      coracao: () => coracao(-ex, ey, 9, '#ff3d63', 'stroke-width="2"') + coracao(ex, ey, 9, '#ff3d63', 'stroke-width="2"'),
      estrela: () => estrela(-ex, ey, 11, '#ffd23f', 'stroke-width="2"') + estrela(ex, ey, 11, '#ffd23f', 'stroke-width="2"'),
      doido: () => c(-ex, ey, 13, '#fff', 'stroke-width="2.5"') + c(ex, ey, 8.5, '#fff', 'stroke-width="2.5"') + c(-11, -7, 4, INK, NS) + c(13, 0, 3.5, INK, NS),
      tonto: () => ln('M-20,-8 L-10,2 M-10,-8 L-20,2 M20,-8 L10,2 M10,-8 L20,2', INK, 3.5)
    };
    const S = {
      nenhuma: '', fina: ln('M-22,-17 Q-15,-21 -9,-17 M22,-17 Q15,-21 9,-17', INK, 3), grossa: ln('M-23,-17 Q-15,-22 -8,-17 M23,-17 Q15,-22 8,-17', h === '#ffffff' ? '#e3e6ee' : tom(h, -.25), 6.5),
      brava: ln('M-24,-20 L-7,-13 M24,-20 L7,-13', INK, 5), surpresa: ln('M-22,-22 Q-15,-30 -9,-22 M22,-22 Q15,-30 9,-22', INK, 3), mono: ln('M-23,-15 Q-12,-21 0,-16 Q12,-21 23,-15', INK, 6)
    };
    const N = {
      botao: focinho || (['neve', 'biscoito', 'robo', 'et', 'panetone'].includes(a.sp) ? '' : ln('M-3,8 Q0,11 3,8', tom(corpo, -.4), 3)), redondo: c(0, 7, 6, esc, 'stroke-width="2"'), batata: e(0, 7, 11, 8, esc, 'stroke-width="2"') + ln('M-4,10 L-4,10 M4,10 L4,10', INK, 3),
      pontudo: p('M-2,-4 L11,10 L-3,11Z', esc, 'stroke-width="2"'), vermelho: c(0, 7, 9, '#ff2f45', 'stroke-width="2.5"') + c(-3, 4, 2.5, '#fff', NS), cenoura: p('M-4,2 L32,9 L-4,14 Q-9,8 -4,2Z', '#ff8a2b', 'stroke-width="2.5"')
    };
    const by = a.sp === 'pinguim' || a.sp === 'peru' ? 4 : 0;
    const B = {
      sorriso: ln('M-12,18 Q0,30 12,18', INK, 3.5), aberta: p('M-15,16 L15,16 Q13,34 0,34 Q-13,34 -15,16Z', '#7a1230') + p('M-8,30 Q0,23 8,30 Q0,36 -8,30Z', '#ff7f96', NS) + p('M-12,17.5 L12,17.5 L10,21 L-10,21Z', '#fff', NS),
      lingua: ln('M-12,18 Q0,27 12,18', INK, 3.5) + p('M0,23 L11,20 L11,31 Q6,38 1,31Z', '#ff6b87', 'stroke-width="2.5"'), dentao: ln('M-13,18 Q0,27 13,18', INK, 3.5) + r(-6, 22, 12, 10, 2, '#fff', 'stroke-width="2.5"') + ln('M0,23 L0,31', INK, 2),
      banguela: p('M-15,16 L15,16 Q13,33 0,33 Q-13,33 -15,16Z', '#7a1230') + r(-10, 16, 7, 6, 1, '#fff', NS) + r(4, 16, 7, 6, 1, '#fff', NS), malandro: ln('M-13,22 Q4,27 16,14 M13,12 L19,16', INK, 3.5),
      serio: ln('M-9,22 L9,22', INK, 3.5), triste: ln('M-12,27 Q0,16 12,27', INK, 3.5), oh: e(0, 23, 6, 8, '#7a1230'), beijo: coracao(0, 21, 6, '#e8375a', 'stroke-width="2"')
    };
    const bb = tom(h, h === '#ffffff' ? 0 : .08);
    const bigode = 'M0,12 C-8,8 -20,12 -24,20 C-14,22 -6,21 0,17 C6,21 14,22 24,20 C20,12 8,8 0,12Z';
    const BA = {
      nenhuma: '', bigode: p(bigode, bb, 'stroke-width="2.5"'), bigodao: p('M0,11 C-12,6 -22,24 -38,8 C-38,28 -12,28 0,18 C12,28 38,28 38,8 C22,24 12,6 0,11Z', bb, 'stroke-width="2.5"'), cavanha: p('M-10,31 Q0,26 10,31 Q8,50 0,52 Q-8,50 -10,31Z', bb, 'stroke-width="2.5"'),
      cheia: p('M-41,2 C-36,14 -26,12 -14,11 Q0,8 14,11 C26,12 36,14 41,2 C42,34 24,52 0,52 C-24,52 -42,34 -41,2Z', bb), longa: p('M-41,0 C-36,14 -26,12 -14,11 Q0,8 14,11 C26,12 36,14 41,0 C50,30 40,52 24,64 Q18,62 14,70 Q6,68 0,80 Q-6,68 -14,70 Q-18,62 -24,64 C-40,52 -50,30 -41,0Z', bb)
    };
    const temBarba = a.barba === 'cheia' || a.barba === 'longa';
    const D = {
      nenhum: '', blush: e(-26, 11, 8, 5, '#ff6b87', NS + ' opacity=".55"') + e(26, 11, 8, 5, '#ff6b87', NS + ' opacity=".55"'), sardas: [[-27, 8], [-21, 11], [-29, 14], [27, 8], [21, 11], [29, 14]].map(q => c(q[0], q[1], 1.8, tom(corpo, -.4), NS)).join(''),
      pinta: c(19, 20, 2.6, INK, NS), curativo: `<g transform="translate(25,10) rotate(-25)">${r(-10, -4, 20, 8, 4, '#ffd7a8', 'stroke-width="2"')}${r(-3, -3, 6, 6, 0, '#eab27a', NS)}</g>`, farofa: [[-18, 20], [-14, 27], [-22, 26], [16, 25], [20, 19], [6, 34], [-6, 34]].map(q => c(q[0], q[1], 2.2, '#e9b949', 'stroke-width="1"')).join('')
    };
    const lente = (d, cor, op = 1) => p(d, cor, `fill-opacity="${op}" stroke-width="3.5"`);
    const G = {
      nenhum: '', redondo: c(-16, -2, 13, '#dff3ff', 'fill-opacity=".35"') + c(16, -2, 13, '#dff3ff', 'fill-opacity=".35"') + ln('M-3,-3 L3,-3'), quadrado: lente('M-30,-13 h26 v21 h-26Z M4,-13 h26 v21 h-26Z', '#dff3ff', .35) + ln('M-4,-5 L4,-5'),
      escuro: lente('M-31,-12 L-3,-12 Q-3,11 -17,11 Q-31,11 -31,-12Z M31,-12 L3,-12 Q3,11 17,11 Q31,11 31,-12Z', '#1d1726') + ln('M-40,-10 L40,-10') + ln('M-25,-7 L-18,-7 M9,-7 L16,-7', '#fff', 2.5), coracao: coracao(-16, -1, 14, '#ff5d86') + coracao(16, -1, 14, '#ff5d86'),
      estrela: estrela(-17, -2, 18, '#ffc93c') + estrela(17, -2, 18, '#ffc93c'), esqui: r(-42, -17, 84, 30, 14, '#ff8a2b') + r(-35, -12, 70, 20, 10, '#55c4ff') + ln('M-26,-6 L-14,-6', '#fff', 4), mono: c(16, -2, 14, '#dff3ff', 'fill-opacity=".4" stroke="#c99a1f"') + ln('M29,4 Q38,22 30,44', '#c99a1f', 2.5)
    };

    // chapéu
    const k = CORES.roupa[a.cChapeu], kd = tom(k, -.2);
    const W = {
      nenhum: '', noel: p('M-41,-26 C-36,-66 8,-84 44,-64 C62,-52 64,-34 58,-18 C48,-36 42,-32 40,-26Z', k) + r(-47, -38, 94, 17, 8.5, '#fff') + c(58, -16, 10, '#fff'),
      elfo: p('M-41,-26 C-30,-60 -10,-70 18,-92 C14,-70 34,-54 41,-26Z', k) + p('M-46,-34 L46,-34 L38,-18 L28,-30 L18,-18 L8,-30 L-2,-18 L-12,-30 L-22,-18 L-32,-30 L-40,-18Z', '#ffc93c') + c(18, -93, 7, '#ffc93c'),
      chifre: ln('M-41,-12 C-40,-52 40,-52 41,-12', INK, 9) + ln('M-41,-12 C-40,-52 40,-52 41,-12', k, 4) + ['-', ''].map(s => { const d = `M${s}20,-42 L${s}32,-80 M${s}26,-60 L${s}44,-68 M${s}24,-54 L${s}12,-68`; return ln(d, INK, 11) + ln(d, '#b87b45', 5); }).join(''),
      touca: p('M-43,-22 C-46,-74 46,-74 43,-22Z', k) + ln('M-20,-28 L-14,-58 M0,-28 L0,-61 M20,-28 L14,-58', kd, 4) + r(-47, -34, 94, 16, 7, kd) + c(0, -66, 12, '#fff'), bone: p('M-41,-20 C-44,-66 44,-66 41,-20Z', k) + p('M-2,-24 C30,-32 66,-26 68,-14 C44,-16 20,-14 -4,-18Z', kd) + c(0, -56, 4, kd),
      cartola: p('M-29,-30 L-33,-88 L33,-88 L29,-30Z', k) + p('M-30,-46 L30,-46 L29,-32 L-29,-32Z', '#d6213d') + e(0, -29, 54, 9, k), coroa: p('M-34,-28 L-40,-68 L-18,-48 L0,-76 L18,-48 L40,-68 L34,-28Z', '#ffc93c') + c(0, -40, 5, '#d6213d') + c(-20, -38, 4, '#2f6fed') + c(20, -38, 4, '#0f7a55'),
      aureola: ln('M-26,-60 a26,8 0 1,0 52,0 a26,8 0 1,0 -52,0', INK, 10) + ln('M-26,-60 a26,8 0 1,0 52,0 a26,8 0 1,0 -52,0', '#ffe27a', 5), estrela: estrela(0, -64, 27, '#ffc93c') + c(-6, -64, 2.5, INK, NS) + c(6, -64, 2.5, INK, NS) + ln('M-5,-58 Q0,-54 5,-58', INK, 2),
      laco: p('M0,-46 C-14,-68 -40,-62 -34,-44 C-40,-30 -14,-28 0,-46 C14,-68 40,-62 34,-44 C40,-30 14,-28 0,-46Z', k) + c(0, -46, 7, kd), festa: p('M-26,-32 L4,-92 L28,-32 Q0,-22 -26,-32Z', k) + ln('M-14,-52 L19,-46 M-5,-70 L12,-66', '#fff', 5) + c(4, -92, 8, '#ffc93c'),
      chef: p('M-32,-28 L-34,-52 C-58,-58 -44,-88 -24,-80 C-16,-100 18,-100 24,-80 C46,-88 58,-58 34,-52 L32,-28Z', '#fff') + ln('M-30,-38 L30,-38', '#cdd5e2', 3),
      pisca: ln('M-42,-8 Q-34,-36 -16,-34 Q0,-46 16,-34 Q34,-36 42,-8', '#0f7a55', 4) + [[-41, -6], [-31, -27], [-14, -33], [2, -39], [18, -32], [32, -25], [41, -5]].map((q, i) => e(q[0], q[1], 5.5, 7.5, LUZ[i % 5], `stroke-width="2" class="lz lz${i % 3}"`)).join(''),
      presente: r(-30, -78, 60, 48, 4, k) + r(-7, -78, 14, 48, 0, '#ffc93c') + p('M0,-78 C-12,-100 -34,-88 0,-78 C12,-100 34,-88 0,-78Z', '#ffc93c'), frango: e(0, -32, 44, 8, '#e9eef6') + p('M-30,-36 C-36,-70 30,-74 32,-36Z', '#c97b32') + ln('M-18,-40 Q-28,-60 -10,-62 M18,-40 Q30,-56 14,-62', '#8a4d18', 3) + c(-38, -62, 5, '#fff') + membro('M-26,-50 L-35,-59', 4, '#fff') + membro('M26,-50 L35,-59', 4, '#fff')
    };
    const costas = corte(tras);
    return {
      tras: costas,
      frente: base + D[a.detalhe] + (temBarba ? BA[a.barba] : '') + `<g transform="translate(0,${bicoloi})">` + O[a.olhos]() + S[a.sobr] + '</g>' + face + `<g transform="translate(0,${by})">${B[a.boca]}</g>` + (temBarba ? '' : BA[a.barba]) + (temBarba ? p(bigode, tom(bb, h === '#ffffff' ? -.06 : -.12), 'stroke-width="2"') + (a.boca === 'sorriso' ? '' : '') : '') + N[a.nariz] + corte(f) + G[a.oculos] + W[a.chapeu]
    };
  }

  function svg(av, op = {}) {
    const a = limpar(av), id = 'v' + (++seq), pose = op.pose || 'parado';
    const X = 100, G = 308;
    const F = { magro: [25, 18, 20, 10, 11, 60], medio: [31, 27, 27, 13, 15, 62], forte: [47, 29, 27, 20, 17, 68], gordo: [37, 47, 40, 16, 19, 64], bolinha: [44, 60, 48, 17, 20, 70] }[a.fisico];
    const [sh, w, hip, bw, lw, th] = F, leg = { mini: 12, pequeno: 26, media: 46, alto: 68, gigante: 88 }[a.altura];
    const HY = G - 10 - leg, TY = HY - th, CY = TY - 30, hx = Math.max(10, hip * .5);
    const corpo = a.sp in BICHO ? (BICHO[a.sp] || CORES.pelo[a.cPelo]) : CORES.pele[a.cPele];
    const T = CORES.roupa[a.cTop], TD = tom(T, -.22), Q = CORES.roupa[a.cBaixo], K = CORES.roupa[a.cPe], E = CORES.roupa[a.cExtra];
    const cb = cabeca(a, corpo, id);

    // braços
    const mw = Math.max(sh, w);
    const br = s => {
      const p0 = [X + s * (sh - 5), TY + 13];
      const [p1, p2] = pose === 'festa' ? [[X + s * (sh + 26), TY + 14], [X + s * Math.max(sh + 24, 60), TY - 30]] : [[X + s * (mw + 12), TY + 26], [X + s * (mw + 13), TY + 54]];
      const t = .5, l = (u, v) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t], m0 = l(p0, p1), m = l(m0, l(p1, p2));
      return { d: `M${p0} Q${p1} ${p2}`, meio: `M${p0} Q${m0} ${m}`, mao: p2 };
    };
    const BE = br(-1), BD = br(1), manga = { regata: 0, nada: 0, avental: 0, vestido: 1, camiseta: 1, havaiana: 1, presente: 0, heroi: 2 }[a.top] ?? 2;
    const galho = a.sp === 'neve' && !manga;
    const corManga = a.top === 'arvore' ? '#0f7a55' : a.top === 'terno' ? T : T;
    const braco = B => membro(B.d, galho ? 5 : bw, galho ? '#7a4a2a' : corpo) + (manga ? membro(manga === 1 ? B.meio : B.d, bw + 3, corManga) : '')
      + (manga === 2 && a.top === 'noel' ? c(...B.mao, bw * .8, '#fff') : '') + (galho ? '' : c(...B.mao, bw * .62 + (manga === 2 ? 1 : 2), a.top === 'noel' ? '#2b2f45' : corpo));

    // pernas
    const perna = s => {
      const x = X + s * hx, full = `M${x},${HY - 4} L${x},${G - 12}`, meio = `M${x},${HY - 4} L${x},${HY + Math.max(4, leg * .42)}`;
      let o = membro(full, lw, corpo);
      if (['calca', 'jeans', 'noel'].includes(a.baixo)) o = membro(full, lw + 2, a.baixo === 'jeans' ? '#3f64a8' : Q) + (a.baixo === 'noel' ? r(x - lw / 2 - 5, G - 24, lw + 10, 9, 4, '#fff') : '');
      if (a.baixo === 'meia') { o = membro(full, lw, '#fff'); for (let y = HY + 6; y < G - 12; y += 12) o += ln(`M${x - lw / 2},${y} L${x + lw / 2},${y}`, Q, 6); }
      if (['short', 'florida'].includes(a.baixo)) o += membro(meio, lw + 4, Q);
      return o;
    };
    const pe = s => {
      const g = z => `<g transform="translate(${X + s * hx},${G}) scale(${s},1)">${z}</g>`;
      return g({
        nada: p('M-10,-10 Q-12,0 -8,0 L14,0 Q22,-2 16,-8 Q8,-12 8,-14 L-9,-14Z', corpo), tenis: p('M-12,-14 L6,-14 Q10,-8 18,-7 Q24,-4 22,1 L-12,1Z', K) + ln('M-12,-1 L22,-1', '#fff', 4) + ln('M-12,2 L22,2', INK, 3),
        bota: p('M-13,-28 L10,-28 L10,-12 Q22,-11 22,1 L-13,1Z', K) + r(-15, -31, 28, 8, 4, '#fff'), chinelo: r(-13, -4, 34, 6, 3, K) + p('M-9,-4 Q-10,-12 -4,-14 L6,-14 Q18,-10 18,-4Z', corpo) + ln('M2,-14 Q14,-12 14,-5', K, 4),
        elfo: p('M-12,-16 L8,-16 Q12,-8 22,-8 Q34,-10 30,-22 Q42,-10 32,-1 Q26,2 -12,1Z', K) + c(30, -23, 4.5, '#ffc93c'), pantufa: e(-2, -15, 4, 11, '#fff') + e(8, -15, 4, 11, '#fff') + e(4, -5, 18, 9, '#ffc4da') + c(12, -6, 1.8, INK, NS) + c(19, -3, 2.2, '#ff5d86', NS),
        patins: p('M-13,-26 L9,-26 L9,-14 Q20,-13 20,-6 L-13,-6Z', K) + c(-8, -1, 4.5, '#ffc93c') + c(4, -1, 4.5, '#ffc93c') + c(16, -1, 4.5, '#ffc93c')
      }[a.pe]);
    };

    // tronco
    const tor = `M${X - sh * .5},${TY} Q${X - sh},${TY} ${X - sh},${TY + 14} C${X - sh},${TY + 28} ${X - w},${TY + 26} ${X - w},${TY + th * .58} Q${X - w},${HY + 2} ${X - hip * .85},${HY + 6} L${X + hip * .85},${HY + 6} Q${X + w},${HY + 2} ${X + w},${TY + th * .58} C${X + w},${TY + 26} ${X + sh},${TY + 28} ${X + sh},${TY + 14} Q${X + sh},${TY} ${X + sh * .5},${TY}Z`;
    const tudo = f => r(X - 90, TY - 5, 180, th + 20, 0, f, NS), faixa = (y, hh, f) => r(X - 90, y, 180, hh, 0, f, NS);
    const cinto = f => faixa(HY - 13, 10, f) + r(X - 8, HY - 16, 16, 16, 3, '#ffc93c', 'stroke-width="2"');
    const zig = (y, f, am = 6) => { let d = `M${X - 84},${y}`; for (let i = 1; i <= 21; i++) d += `L${X - 84 + i * 8},${y + (i % 2 ? am : 0)}`; return ln(d, f, 3.5); };
    const semCamisa = () => {
      if (a.sp === 'pinguim') return e(X, TY + th * .6, w * .72, th * .56, '#fff', NS);
      if (a.sp === 'neve') return [14, 30, 46].map(y => c(X, TY + y, 4, INK, NS)).join('');
      if (a.sp === 'biscoito') return c(X, TY + 18, 5, '#d6213d', 'stroke-width="2"') + c(X, TY + 38, 5, '#0f7a55', 'stroke-width="2"') + zig(HY - 6, '#fff', 5);
      if (a.sp === 'resmungao') return e(X, TY + th * .55, w * .62, th * .42, tom(corpo, .35), NS);
      const s = tom(corpo, -.25);
      return (a.fisico === 'forte' ? ln(`M${X - 26},${TY + 26} Q${X - 12},${TY + 33} ${X},${TY + 25} Q${X + 12},${TY + 33} ${X + 26},${TY + 26} M${X},${TY + 28} L${X},${TY + 56} M${X - 12},${TY + 41} L${X + 12},${TY + 41} M${X - 11},${TY + 51} L${X + 11},${TY + 51}`, s, 3) : ln(`M${X - 14},${TY + 22} L${X - 14},${TY + 22} M${X + 14},${TY + 22} L${X + 14},${TY + 22}`, s, 5)) + ln(`M${X},${HY - 14} L${X},${HY - 12}`, s, 4);
    };
    const claro = T === '#ffffff' ? '#d6213d' : '#ffffff';
    const TOPO = {
      camiseta: () => tudo(T) + p(`M${X - 12},${TY - 4} Q${X},${TY + 14} ${X + 12},${TY - 4}Z`, corpo, 'stroke-width="2.5"'), regata: () => tudo(T) + p(`M${X - 14},${TY - 4} Q${X},${TY + 30} ${X + 14},${TY - 4}Z`, corpo, 'stroke-width="2.5"') + p(`M${X - sh - 6},${TY - 4} L${X - sh + 9},${TY - 4} Q${X - sh + 10},${TY + 24} ${X - sh - 6},${TY + 28}Z M${X + sh + 6},${TY - 4} L${X + sh - 9},${TY - 4} Q${X + sh - 10},${TY + 24} ${X + sh + 6},${TY + 28}Z`, corpo, 'stroke-width="2.5"'),
      moletom: () => tudo(T) + p(`M${X - 17},${HY - 6} L${X - 12},${HY - 24} L${X + 12},${HY - 24} L${X + 17},${HY - 6}Z`, TD, 'stroke-width="2.5"') + ln(`M${X - 7},${TY + 8} L${X - 8},${TY + 24} M${X + 7},${TY + 8} L${X + 8},${TY + 24}`, claro, 3),
      sueter: () => tudo(T) + zig(TY + 12, claro) + zig(HY - 10, claro) + p(`M${X},${TY + 21} l9,13 h-5 l7,11 h-22 l7,-11 h-5Z`, T === '#0f7a55' ? '#ffc93c' : '#0f7a55', 'stroke-width="2"') + c(X, TY + 21, 3, '#ffc93c', NS),
      noel: () => tudo(T) + r(X - 6, TY - 4, 12, th + 12, 0, '#fff', NS) + cinto('#241a2e') + faixa(HY + 1, 9, '#fff'), elfo: () => tudo(T) + p(`M${X - 50},${TY - 4} L${X + 50},${TY - 4} L${X + 36},${TY + 20} L${X + 24},${TY + 9} L${X + 12},${TY + 24} L${X},${TY + 10} L${X - 12},${TY + 24} L${X - 24},${TY + 9} L${X - 36},${TY + 20}Z`, '#ffc93c', 'stroke-width="2.5"') + cinto('#5a3320'),
      terno: () => tudo(T) + p(`M${X - 15},${TY - 4} L${X},${TY + 38} L${X + 15},${TY - 4}Z`, '#fff', 'stroke-width="2.5"') + p(`M${X - 5},${TY + 2} L${X + 5},${TY + 2} L${X + 3},${TY + 9} L${X + 6},${TY + 26} L${X},${TY + 34} L${X - 6},${TY + 26} L${X - 3},${TY + 9}Z`, T === '#d6213d' ? '#0f7a55' : '#d6213d', 'stroke-width="2"') + ln(`M${X},${TY + 38} L${X},${HY + 8}`) + c(X + 7, TY + 48, 2.4, '#ffc93c', NS),
      listrada: () => tudo('#fff') + [0, 1, 2, 3, 4].map(i => faixa(TY + 4 + i * 16, 8, T === '#ffffff' ? '#d6213d' : T)).join(''), havaiana: () => tudo(T) + [[-22, 14], [20, 20], [-8, 34], [26, 46], [-30, 48], [6, 58], [-44, 34], [46, 34]].map((q, i) => [0, 1, 2, 3, 4].map(j => c(X + q[0] + 5 * Math.cos(j * 1.257), TY + q[1] + 5 * Math.sin(j * 1.257), 3.4, i % 2 ? '#ffd23f' : claro, NS)).join('') + c(X + q[0], TY + q[1], 2.4, '#ff6b87', NS)).join('') + p(`M${X - 11},${TY - 4} L${X},${TY + 16} L${X + 11},${TY - 4}Z`, corpo, 'stroke-width="2.5"'),
      xadrez: () => tudo(T) + [-60, -36, -12, 12, 36, 60].map(x => r(X + x - 4, TY - 4, 8, th + 14, 0, claro, NS + ' opacity=".45"')).join('') + [6, 28, 50].map(y => r(X - 90, TY + y, 180, 8, 0, claro, NS + ' opacity=".45"')).join('') + [16, 36, 54].map(y => c(X, TY + y, 2.6, INK, NS)).join(''),
      heroi: () => tudo(T) + p(`M${X - 18},${TY + 14} L${X + 18},${TY + 14} L${X + 14},${TY + 32} L${X},${TY + 44} L${X - 14},${TY + 32}Z`, '#ffc93c', 'stroke-width="2.5"') + estrela(X, TY + 27, 10, T === '#ffc93c' ? '#d6213d' : T, NS) + cinto(TD), vestido: () => tudo(T) + p(`M${X - 12},${TY - 4} Q${X},${TY + 18} ${X + 12},${TY - 4}Z`, corpo, 'stroke-width="2.5"') + faixa(TY + th * .55, 6, claro),
      presente: () => '', arvore: () => tudo('#0f7a55'), avental: () => (a.sp === 'peru' ? '' : tudo('#e9eef6')) + p(`M${X - 15},${TY + 6} L${X + 15},${TY + 6} L${X + 18},${TY + 28} L${X + 34},${TY + 32} L${X + 34},${HY + 10} L${X - 34},${HY + 10} L${X - 34},${TY + 32} L${X - 18},${TY + 28}Z`, T, 'stroke-width="2.5"') + coracao(X, HY - 16, 9, claro, NS), nada: semCamisa
    }[a.top]();
    const tem = w + 14;
    const porcima = a.top === 'presente' ? r(X - tem, TY + 14, tem * 2, th + 6, 4, T) + r(X - 8, TY + 14, 16, th + 6, 0, '#ffc93c') + r(X - tem - 4, TY + 8, tem * 2 + 8, 14, 4, TD) + p(`M${X},${TY + 14} c-14,-18 -36,-6 0,0 c14,-18 36,-6 0,0Z`, '#ffc93c')
      : a.top === 'arvore' ? p(`M${X - 20},${TY + 2} L${X + 20},${TY + 2} L${X + mw + 4},${TY + 28} L${X + mw - 8},${TY + 28} L${X + mw + 14},${TY + 52} L${X + mw},${TY + 52} L${X + mw + 22},${HY + 16} L${X - mw - 22},${HY + 16} L${X - mw},${TY + 52} L${X - mw - 14},${TY + 52} L${X - mw + 8},${TY + 28} L${X - mw - 4},${TY + 28}Z`, '#128a5f') + [[-14, 20], [12, 26], [-26, 42], [4, 46], [28, 50], [-12, 64], [18, 68], [-34, 68]].map((q, i) => c(X + q[0], TY + q[1], 4.5, LUZ[i % 5], `stroke-width="2" class="lz lz${i % 3}"`)).join('')
        : '';
    const saiaH = Math.min(36, Math.max(12, leg * .62));
    const saia = a.top === 'vestido' ? p(`M${X - w * .95},${TY + th * .6} L${X + w * .95},${TY + th * .6} L${X + w + 18},${HY + saiaH} Q${X},${HY + saiaH + 8} ${X - w - 18},${HY + saiaH}Z`, T) : a.baixo === 'saia' ? p(`M${X - hip},${HY - 6} L${X + hip},${HY - 6} L${X + hip + 12},${HY + saiaH - 4} Q${X},${HY + saiaH + 4} ${X - hip - 12},${HY + saiaH - 4}Z`, Q) : '';
    const quadrilCor = { calca: Q, jeans: '#3f64a8', noel: Q, meia: Q, short: Q, florida: Q, cueca: '#fff', saia: Q }[a.baixo];
    const quadril = p(`M${X - hip * .95},${HY - 8} L${X + hip * .95},${HY - 8} L${X + hx + lw / 2 + 2},${HY + 9} L${X - hx - lw / 2 - 2},${HY + 9}Z`, quadrilCor) + (a.baixo === 'cueca' ? coracao(X - 12, HY + 2, 4, '#ff3d63', NS) + coracao(X + 12, HY + 2, 4, '#ff3d63', NS) : '') + (a.baixo === 'florida' ? [-1, 1].map(s => c(X + s * hx, HY + 6, 4, claro, NS) + c(X + s * hx, HY + 6, 1.8, '#ffc93c', NS)).join('') : '');

    // costas: rabo, asas, capa, saco
    const rabo = {
      gato: membro(`M${X + hip},${HY} C${X + hip + 36},${HY + 4} ${X + hip + 14},${HY - 40} ${X + hip + 36},${HY - 48}`, 9, corpo), cachorro: membro(`M${X + hip},${HY} Q${X + hip + 26},${HY - 4} ${X + hip + 28},${HY - 28}`, 9, corpo), rena: e(X + hip + 5, HY - 4, 11, 8, '#e8c79c'),
      resmungao: membro(`M${X + hip},${HY} Q${X + hip + 34},${HY + 10} ${X + hip + 30},${HY - 26}`, 7, corpo) + c(X + hip + 30, HY - 32, 9, '#ff9f5a'), peru: [-72, -48, -24, 0, 24, 48, 72].map((g, i) => `<g transform="rotate(${g} ${X} ${TY + 34})">${e(X, TY - 28, 15, 44, ['#d6213d', '#ff8a2b', '#ffc93c'][i % 3])}${e(X, TY - 50, 6, 13, '#8f4f2c', NS)}</g>`).join('')
    }[a.sp] || '';
    const costas = {
      capa: p(`M${X - sh * .8},${TY + 4} L${X + sh * .8},${TY + 4} L${X + mw + 24},${G - 24} Q${X},${G - 8} ${X - mw - 24},${G - 24}Z`, E), asas: [-1, 1].map(s => `<g transform="translate(${X},${TY}) scale(${s},1)">${p('M14,22 C30,-20 74,-30 88,-14 C82,-6 84,2 78,8 C76,18 70,24 62,26 C58,38 36,46 14,38Z', '#fff')}${ln('M36,8 Q56,-4 72,-2 M36,20 Q52,12 64,14', '#c9d6ea', 3)}</g>`).join(''),
      saco: p(`M${X - 20},${TY + 6} C${X - 60},${TY - 34} ${X - 96},${TY + 6} ${X - 92},${TY + 44} C${X - 90},${TY + 76} ${X - 30},${TY + 76} ${X - 20},${TY + 40}Z`, '#a8683a') + r(X - 78, TY - 24, 20, 18, 2, '#0f7a55') + ln(`M${X - 68},${TY - 24} L${X - 68},${TY - 7}`, '#ffc93c', 4)
    }[a.extra] || '';
    const ny = TY + 3, nl = Math.min(sh, 34);
    const pesc = {
      cachecol: p(`M${X + 6},${ny} L${X + 28},${ny} L${X + 30},${ny + 42} L${X + 12},${ny + 42}Z`, tom(E, -.12)) + r(X - nl + 2, ny - 7, nl * 2 - 4, 16, 8, E) + ln(`M${X - 14},${ny - 5} L${X - 14},${ny + 7} M${X + 2},${ny - 5} L${X + 2},${ny + 7} M${X + 14},${ny + 30} L${X + 28},${ny + 30}`, E === '#ffffff' ? '#d6213d' : '#fff', 4),
      luzes: ln(`M${X - nl},${ny} Q${X},${ny + 50} ${X + nl},${ny}`, '#0f5a40', 3) + [.08, .25, .42, .58, .75, .92].map((t, i) => e(X - nl + 2 * nl * t, ny + 2 * t * (1 - t) * 50 + 3, 5, 7, LUZ[i % 5], `stroke-width="2" class="lz lz${i % 3}"`)).join(''),
      borboleta: p(`M${X},${ny + 5} L${X - 18},${ny - 5} L${X - 18},${ny + 16}Z M${X},${ny + 5} L${X + 18},${ny - 5} L${X + 18},${ny + 16}Z`, E) + c(X, ny + 5, 5, tom(E, -.2)), sino: r(X - nl + 6, ny - 3, nl * 2 - 12, 9, 4, E) + c(X, ny + 11, 8, '#ffc93c') + ln(`M${X - 4},${ny + 13} L${X + 4},${ny + 13}`, INK, 2),
      flores: [0, .14, .29, .43, .57, .71, .86, 1].map((t, i) => c(X - nl + 2 * nl * t, ny + 2 * t * (1 - t) * 44, 7, ['#ff6b87', '#ffd23f', '#ff8be0', '#fff'][i % 4], 'stroke-width="2"')).join(''), capa: r(X - nl + 6, ny - 3, nl * 2 - 12, 9, 4, E) + c(X, ny + 2, 6, '#ffc93c')
    }[a.extra] || '';
    const [mx, my] = BD.mao;
    const mao = {
      nada: '', bengala: ln(`M${mx},${my + 34} L${mx},${my - 26} Q${mx},${my - 42} ${mx + 14},${my - 42} Q${mx + 26},${my - 42} ${mx + 26},${my - 28}`, INK, 13) + ln(`M${mx},${my + 34} L${mx},${my - 26} Q${mx},${my - 42} ${mx + 14},${my - 42} Q${mx + 26},${my - 42} ${mx + 26},${my - 28}`, '#fff', 7) + `<path d="M${mx},${my + 34} L${mx},${my - 26} Q${mx},${my - 42} ${mx + 14},${my - 42} Q${mx + 26},${my - 42} ${mx + 26},${my - 28}" fill="none" stroke="#e0213d" stroke-width="7" stroke-dasharray="8 9" stroke-linecap="butt"/>`,
      caneca: ln(`M${mx + 12},${my - 8} q14,0 0,14`, INK, 4) + r(mx - 11, my - 16, 23, 24, 4, '#d6213d') + e(mx, my - 16, 11, 4, '#5a2c14') + c(mx - 3, my - 18, 3.5, '#fff', NS) + c(mx + 4, my - 17, 3, '#fff', NS), coxa: `<g transform="translate(${mx},${my}) rotate(20)">${membro('M0,8 L0,-14', 6, '#fff')}${c(-4, 12, 5, '#fff')}${c(4, 12, 5, '#fff')}${p('M0,-10 C-20,-16 -18,-46 0,-48 C18,-46 20,-16 0,-10Z', '#b9672a')}${ln('M-7,-36 Q-10,-28 -6,-22', '#e09a5a', 3)}</g>`,
      presente: r(mx - 15, my - 24, 30, 26, 3, '#2f6fed') + r(mx - 4, my - 24, 8, 26, 0, '#ffc93c') + p(`M${mx},${my - 24} c-10,-14 -24,-4 0,0 c10,-14 24,-4 0,0Z`, '#ffc93c'), vela: ln(`M${mx},${my + 6} L${mx + 4},${my - 28}`, INK, 3) + estrela(mx + 5, my - 36, 16, '#ffe27a', 'stroke-width="2" class="lz lz1"') + estrela(mx + 5, my - 36, 7, '#fff', NS), celular: r(mx - 8, my - 24, 18, 30, 4, '#241a2e') + r(mx - 5, my - 20, 12, 20, 1, '#7ce0ff', NS), colher: membro(`M${mx},${my + 16} L${mx + 3},${my - 24}`, 4, '#c98544') + e(mx + 4, my - 34, 9, 12, '#c98544')
    }[a.mao];

    const g = (cls, s) => `<g class="${cls}">${s}</g>`;
    const vb = op.corte === 'cabeca' ? `${X - 66} ${CY - 92} 132 146` : op.corte === 'tronco' ? `${X - 80} ${TY - 14} 160 ${th + 40}` : op.corte === 'pes' ? `${X - 60} ${G - 62} 120 74` : op.corte === 'pernas' ? `${X - 70} ${HY - 22} 140 ${leg + 40}` : '0 0 200 320';
    const sombra = op.corte ? '' : e(X, G + 2, mw + 26, 7, '#000', NS + ' opacity=".22"');
    return `<svg class="av" viewBox="${vb}" aria-hidden="true"><defs><clipPath id="${id}t"><path d="${tor}"/></clipPath><clipPath id="${id}h"><rect x="-100" y="-30" width="200" height="160"/></clipPath></defs>${sombra}<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">`
      + g('corpo', rabo + costas + `<g transform="translate(${X},${CY})">${cb.tras}</g>` + perna(-1) + perna(1) + pe(-1) + pe(1) + quadril + g('be', braco(BE)) + g('bd', braco(BD))
        + `<path d="${tor}" fill="${corpo}"/><g clip-path="url(#${id}t)">${TOPO}</g><path d="${tor}" fill="none"/>` + saia + porcima
        + (a.barba === 'longa' ? pesc : '') + g('cabeca', `<g transform="translate(${X},${CY})">${cb.frente}</g>`) + (a.barba === 'longa' ? '' : pesc) + mao) + '</g></svg>';
  }
  return { svg, limpar, vestir, sortear, L, CORES, BICHO, PADRAO, CAMPO_COR };
})();
const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
