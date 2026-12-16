// Logo PR7: 6 traços retos, medidos sobre o logo do Instagram (provisório até chegar o vetor oficial — [CONFIRMAR]).
// Cada traço é uma forma; na abertura, cada uma chega de um lado e se encaixa no lugar.
// viewBox 0 0 345 291 (traços horizontais com 28 de espessura, verticais com 36).

export const VIEWBOX = '0 0 345 291';

export const TRACOS = [
  { nome: 'topo', pontos: '0,0 345,0 345,28 0,28' },
  { nome: 'direita', pontos: '309,0 345,0 345,193 309,193' },
  { nome: 'base', pontos: '0,166 345,166 345,193 0,193' },
  { nome: 'haste', pontos: '0,166 36,166 36,290 0,290' },
  { nome: 'diagonal', pontos: '0,0 21,0 221,166 162,166 0,32' },
  { nome: 'perna', pontos: '232,225 291,225 345,270 345,291 312,291' },
];

const poligonos = () => TRACOS.map((t) => `<polygon points="${t.pontos}"/>`).join('');

/** Logo sólido (topo, rodapé, detalhe do projeto). */
export function logoSolidoSvg({ classe = '' } = {}) {
  return `<svg class="${classe}" viewBox="${VIEWBOX}" aria-hidden="true" focusable="false" fill="currentColor">${poligonos()}</svg>`;
}

/** Monta o logo da abertura: uma forma por traço. Devolve as formas para a animação. */
export function montarLogoEmLinhas(svg) {
  svg.setAttribute('viewBox', VIEWBOX);
  svg.innerHTML = `<g class="logo-linhas__tracos">${poligonos()}</g>`;
  return [...svg.querySelectorAll('polygon')];
}
