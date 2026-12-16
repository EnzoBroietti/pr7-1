// Monta src/srcset de uma entrada de src/data/imagens.js.
// Arquivo puro (sem DOM): usado no navegador e no build (vite.config.js).

const LARGURAS = [480, 800, 1200, 1600, 2200];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function placeholderSvg(rotulo, proporcao) {
  const w = 800;
  const h = Math.round(w / proporcao);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="#D8D5CF"/><text x="50%" y="50%" fill="#57595D" font-family="sans-serif" font-size="40" text-anchor="middle">${esc(rotulo)} [CONFIRMAR]</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function fontes(img, larguraMax = 1600) {
  const p = img.proporcao || 4 / 3;
  if (img.tipo === 'picsum') {
    const url = (w) => `https://picsum.photos/id/${img.id}/${w}/${Math.round(w / p)}.webp`;
    const ws = LARGURAS.filter((w) => w <= larguraMax);
    return { src: url(ws[Math.min(1, ws.length - 1)]), srcset: ws.map((w) => `${url(w)} ${w}w`).join(', ') };
  }
  if (img.tipo === 'local') {
    if (img.larguras?.length) {
      const url = (w) => img.caminho.replace('{w}', w);
      return { src: url(img.larguras[0]), srcset: img.larguras.map((w) => `${url(w)} ${w}w`).join(', ') };
    }
    return { src: img.caminho, srcset: '' };
  }
  return { src: placeholderSvg(img.rotulo || 'Imagem', p), srcset: '' };
}

/** HTML de um <img> pronto, com proporção fixa e lazy-load. */
export function imgHtml(img, { sizes = '100vw', classe = '', prioridade = false, larguraMax } = {}) {
  const { src, srcset } = fontes(img, larguraMax);
  const p = img.proporcao || 4 / 3;
  const w = 1200;
  const h = Math.round(w / p);
  const attrs = [
    `src="${esc(src)}"`,
    srcset ? `srcset="${esc(srcset)}" sizes="${esc(sizes)}"` : '',
    `alt="${esc(img.alt || '')}"`,
    `width="${w}" height="${h}"`,
    classe ? `class="${esc(classe)}"` : '',
    `style="aspect-ratio:${p.toFixed(4)};object-position:${esc(img.foco || '50% 50%')}"`,
    prioridade ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"',
    'decoding="async"',
  ];
  const tag = `<img ${attrs.filter(Boolean).join(' ')}>`;

  // Versão vertical para celular (opcional): entrada "celular" em imagens.js
  if (img.celular) {
    const m = fontes({ ...img.celular, proporcao: img.celular.proporcao || 9 / 16 }, 1200);
    const srcsetCel = m.srcset || m.src;
    return `<picture><source media="(max-width: 767px)" srcset="${esc(srcsetCel)}" sizes="100vw">${tag}</picture>`;
  }
  return tag;
}

/** URL absoluta para Open Graph. */
export function urlCompartilhamento(img, site = '') {
  if (img.tipo === 'picsum') return `https://picsum.photos/id/${img.id}/1200/630.jpg`;
  return new URL(fontes(img).src, site).href;
}
