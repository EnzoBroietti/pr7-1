// Logo PR7 desenhado só com traços retos (redesenho provisório a partir do Instagram — [CONFIRMAR arquivo oficial]).
// viewBox 0 0 346 306, espessura do traço = 28.

export const VIEWBOX = '0 0 346 306';
const ESP = 28;

// Cada traço do logo: linha central (x1,y1) → (x2,y2)
export const TRACOS = [
  { nome: 'topo', x1: 0, y1: 14, x2: 345, y2: 14 },
  { nome: 'direita', x1: 331, y1: 0, x2: 331, y2: 192 },
  { nome: 'base', x1: 0, y1: 178, x2: 345, y2: 178 },
  { nome: 'haste', x1: 14, y1: 164, x2: 14, y2: 292 },
  { nome: 'diagonal', x1: 8, y1: 12, x2: 236, y2: 182 },
  { nome: 'perna', x1: 243, y1: 226, x2: 326, y2: 288, destaque: true },
];

/** Logo sólido (para topo, rodapé e favicon). */
export function logoSolidoSvg({ classe = '', titulo = '' } = {}) {
  const d = TRACOS.map((t) => `M${t.x1} ${t.y1}L${t.x2} ${t.y2}`).join('');
  return `<svg class="${classe}" viewBox="${VIEWBOX}" ${titulo ? `role="img" aria-label="${titulo}"` : 'aria-hidden="true" focusable="false"'}><path d="${d}" fill="none" stroke="currentColor" stroke-width="${ESP}" stroke-linecap="butt"/></svg>`;
}

/**
 * Preenche um <svg> com o logo feito de várias linhas finas paralelas
 * (cada traço vira um feixe de linhas), mais linhas-guia de desenho técnico.
 * Devolve { guias, linhas } para a animação.
 */
export function montarLogoEmLinhas(svg, { porTraco = 5, sobra = 10 } = {}) {
  const ns = 'http://www.w3.org/2000/svg';
  svg.setAttribute('viewBox', '-60 -60 466 426');
  svg.innerHTML = '';

  const gGuias = document.createElementNS(ns, 'g');
  gGuias.setAttribute('class', 'logo-linhas__guias');
  const guias = [
    [-60, 14, 406, 14], [-60, 178, 406, 178], [14, -60, 14, 366], [331, -60, 331, 366],
  ].map(([x1, y1, x2, y2]) => {
    const l = document.createElementNS(ns, 'line');
    Object.entries({ x1, y1, x2, y2 }).forEach(([k, v]) => l.setAttribute(k, v));
    gGuias.appendChild(l);
    return l;
  });

  const gLinhas = document.createElementNS(ns, 'g');
  gLinhas.setAttribute('class', 'logo-linhas__tracos');
  const linhas = [];
  TRACOS.forEach((t) => {
    const dx = t.x2 - t.x1;
    const dy = t.y2 - t.y1;
    const len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len;   // direção
    const nx = -uy, ny = ux;              // normal
    for (let k = 0; k < porTraco; k++) {
      const off = -ESP / 2 + (ESP * (k + 0.5)) / porTraco;
      const l = document.createElementNS(ns, 'line');
      l.setAttribute('x1', (t.x1 + nx * off - ux * sobra).toFixed(1));
      l.setAttribute('y1', (t.y1 + ny * off - uy * sobra).toFixed(1));
      l.setAttribute('x2', (t.x2 + nx * off + ux * sobra).toFixed(1));
      l.setAttribute('y2', (t.y2 + ny * off + uy * sobra).toFixed(1));
      if (t.destaque) l.setAttribute('class', 'destaque');
      gLinhas.appendChild(l);
      linhas.push(l);
    }
  });

  svg.append(gGuias, gLinhas);
  return { guias, linhas };
}
