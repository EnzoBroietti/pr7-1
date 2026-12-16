import { defineConfig } from 'vite';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

const raiz = dirname(fileURLToPath(import.meta.url));

// Lê src/data/imagens.js e troca, no index.html, cada
//   <img data-img="chave" data-sizes="…">  pelo <img> completo (src, srcset, alt, proporção).
// Assim a foto da abertura já vem no HTML (carrega rápido) e continua vindo do arquivo único.
function imagensNoHtml() {
  return {
    name: 'pr7-imagens-no-html',
    async transformIndexHtml(html) {
      const v = Date.now();
      const { imagens, SITE } = await import(pathToFileURL(resolve(raiz, 'src/data/imagens.js')).href + `?v=${v}`);
      const { imgHtml, urlCompartilhamento } = await import(pathToFileURL(resolve(raiz, 'src/js/img.js')).href + `?v=${v}`);
      return html
        .replace(/<img\s+data-img="([\w-]+)"([^>]*)>/g, (_, chave, resto) => {
          const img = imagens[chave];
          if (!img) throw new Error(`imagens.js: chave "${chave}" não existe`);
          const sizes = /data-sizes="([^"]+)"/.exec(resto)?.[1] || '100vw';
          const classe = /class="([^"]+)"/.exec(resto)?.[1] || '';
          const prioridade = /data-prioridade/.test(resto);
          return imgHtml(img, { sizes, classe, prioridade, larguraMax: 2200 });
        })
        .replace(/%OG_IMAGE%/g, urlCompartilhamento(imagens.compartilhamento, SITE));
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [imagensNoHtml()],
  build: {
    outDir: 'docs', // GitHub Pages publica a pasta /docs; a Vercel usa o vercel.json
    emptyOutDir: true,
    assetsInlineLimit: 0,
  },
});
