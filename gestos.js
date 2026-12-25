// Pulo bem alto, igual no computador e no celular. Feito por script para funcionar também com "reduzir movimento" ligado.
const TEMPO_PULO = 1900;
function pulo(bon) {
  const c = bon.querySelector('.av'); if (!c || !c.animate) return;
  const r = c.getBoundingClientRect(), k = c.clientHeight && r.height ? c.clientHeight / r.height : 1; // k desfaz a escala de quem está no fundo
  const alto = Math.max(r.height * .4, Math.min(r.height * 1.3, r.top - 8)) * k; // o mais alto que couber na tela
  const chao = { transform: 'translateY(0) scale(1)' }, baixa = { transform: 'translateY(3%) scale(1.1, .86)' }, sobe = { easing: 'cubic-bezier(.2,.7,.4,1)' }, desce = { easing: 'cubic-bezier(.6,0,.8,.3)' };
  const topo = { transform: `translateY(${-alto}px) scale(.96, 1.05)` };
  c.style.transformOrigin = '50% 96%';
  bon.pulando?.cancel();
  bon.pulando = c.animate([{ ...chao, offset: 0 }, { ...baixa, ...sobe, offset: .08 }, { ...topo, ...desce, offset: .28 }, { ...baixa, ...sobe, offset: .5 }, { ...topo, ...desce, offset: .7 }, { ...baixa, offset: .92 }, { ...chao, offset: 1 }], TEMPO_PULO);
}
