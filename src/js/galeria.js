// Carrossel de fotos do detalhe do projeto: setas nas laterais, arrastar (mouse ou dedo),
// setas do teclado e ampliação em tela cheia com zoom por clique.
import { imgHtml } from './img.js';

const SETA = (dir) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${dir === 'esq' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
const LUPA = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

/** HTML do carrossel e da camada de ampliação. `slides` = [capa, ...galeria]. */
export function carrosselHtml(slides, nome) {
  const n = slides.length;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return `
    <section class="carrossel" style="--proporcao:${Math.max(0.8, slides[0].proporcao || 4 / 3).toFixed(4)}" aria-roledescription="carrossel" aria-label="Fotos do projeto ${esc(nome)}" data-carrossel>
      <div class="carrossel__janela">
        <div class="carrossel__trilho" tabindex="0" aria-label="Fotos: use as setas do teclado para trocar" data-trilho>
          ${slides.map((s, i) => `<figure class="carrossel__slide" role="group" aria-roledescription="foto" aria-label="${i + 1} de ${n}">${imgHtml(s, { sizes: '(min-width: 768px) 80vw, 100vw', prioridade: i === 0, larguraMax: 2200 })}</figure>`).join('')}
        </div>
        ${n > 1 ? `
        <button class="carrossel__seta carrossel__seta--esq" type="button" aria-label="Foto anterior" data-anterior>${SETA('esq')}</button>
        <button class="carrossel__seta carrossel__seta--dir" type="button" aria-label="Próxima foto" data-proxima>${SETA('dir')}</button>` : ''}
      </div>
      <div class="carrossel__controles">
        <p class="carrossel__contador" aria-live="polite"><span data-atual>1</span> / ${n}</p>
        <button class="carrossel__ampliar" type="button" data-ampliar>Ampliar foto ${LUPA}</button>
      </div>
    </section>
    <div class="ampliada" role="dialog" aria-modal="true" aria-label="Foto ampliada" hidden data-ampliada>
      <div class="ampliada__palco" data-ampliada-palco></div>
      <p class="ampliada__dica">Clique na foto para aproximar</p>
      <button class="ampliada__fechar" type="button" data-ampliada-fechar>Fechar<i aria-hidden="true"></i></button>
      ${n > 1 ? `
      <button class="carrossel__seta carrossel__seta--esq" type="button" aria-label="Foto anterior" data-anterior>${SETA('esq')}</button>
      <button class="carrossel__seta carrossel__seta--dir" type="button" aria-label="Próxima foto" data-proxima>${SETA('dir')}</button>` : ''}
    </div>`;
}

/** Liga o comportamento. Devolve uma função que desliga tudo. */
export function iniciarCarrossel(raiz, slides) {
  const trilho = raiz.querySelector('[data-trilho]');
  const atual = raiz.querySelector('[data-atual]');
  const amp = raiz.querySelector('[data-ampliada]');
  const palco = raiz.querySelector('[data-ampliada-palco]');
  if (!trilho) return () => {};
  const n = slides.length;
  let idx = 0;
  let quemAbriu = null;

  const largura = () => trilho.clientWidth || 1;
  const ir = (i, suave = true) => {
    idx = Math.max(0, Math.min(n - 1, i));
    trilho.scrollTo({ left: idx * largura(), behavior: suave ? 'smooth' : 'auto' });
    marcar();
    if (!amp.hidden) mostrarAmpliada();
  };
  const marcar = () => {
    atual.textContent = idx + 1;
    raiz.querySelectorAll('[data-anterior]').forEach((b) => { b.disabled = idx === 0; });
    raiz.querySelectorAll('[data-proxima]').forEach((b) => { b.disabled = idx === n - 1; });
  };

  // Rolagem nativa (dedo, trackpad) atualiza o contador
  let quadro = 0;
  const aoRolar = () => {
    cancelAnimationFrame(quadro);
    quadro = requestAnimationFrame(() => {
      const i = Math.round(trilho.scrollLeft / largura());
      if (i !== idx && !arrastando) { idx = i; marcar(); }
    });
  };
  trilho.addEventListener('scroll', aoRolar, { passive: true });

  // Arrastar com o mouse (no toque, a rolagem nativa já resolve)
  let arrastando = false;
  let moveu = false;
  let x0 = 0;
  let scroll0 = 0;
  trilho.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    arrastando = true; moveu = false;
    x0 = e.clientX; scroll0 = trilho.scrollLeft;
    trilho.classList.add('arrastando');
    trilho.setPointerCapture(e.pointerId);
  });
  trilho.addEventListener('pointermove', (e) => {
    if (!arrastando) return;
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 5) moveu = true;
    trilho.scrollLeft = scroll0 - dx;
  });
  const soltar = (e) => {
    if (!arrastando) return;
    arrastando = false;
    trilho.classList.remove('arrastando');
    const dx = e.clientX - x0;
    const limite = Math.min(80, largura() * 0.12);
    ir(dx < -limite ? idx + 1 : dx > limite ? idx - 1 : idx);
  };
  trilho.addEventListener('pointerup', soltar);
  trilho.addEventListener('pointercancel', soltar);
  trilho.addEventListener('dragstart', (e) => e.preventDefault());

  // Clique na foto (sem arrastar) amplia
  trilho.addEventListener('click', (e) => {
    if (moveu) { moveu = false; return; }
    if (e.target.closest('img')) abrirAmpliada();
  });

  trilho.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); ir(idx + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); ir(idx - 1); }
    if (e.key === 'Enter') { e.preventDefault(); abrirAmpliada(); }
  });

  raiz.addEventListener('click', (e) => {
    if (e.target.closest('[data-anterior]')) ir(idx - 1);
    if (e.target.closest('[data-proxima]')) ir(idx + 1);
    if (e.target.closest('[data-ampliar]')) abrirAmpliada();
    if (e.target.closest('[data-ampliada-fechar]')) fecharAmpliada();
  });

  // ——— Ampliação em tela cheia, com zoom por clique ———
  function mostrarAmpliada() {
    palco.innerHTML = imgHtml(slides[idx], { sizes: '100vw', prioridade: true, larguraMax: 2200, classe: 'ampliada__img' });
    palco.classList.remove('zoom');
  }
  function abrirAmpliada() {
    quemAbriu = document.activeElement;
    mostrarAmpliada();
    amp.hidden = false;
    document.documentElement.classList.add('foto-ampliada');
    amp.querySelector('[data-ampliada-fechar]').focus();
  }
  function fecharAmpliada() {
    amp.hidden = true;
    document.documentElement.classList.remove('foto-ampliada');
    palco.innerHTML = '';
    quemAbriu?.focus({ preventScroll: true });
  }
  const origem = (e) => {
    const img = palco.querySelector('img');
    if (!img) return;
    const r = img.getBoundingClientRect();
    const px = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
    const py = Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100));
    img.style.transformOrigin = `${px}% ${py}%`;
  };
  palco.addEventListener('click', (e) => {
    if (!e.target.closest('img')) { fecharAmpliada(); return; }
    origem(e);
    palco.classList.toggle('zoom');
  });
  palco.addEventListener('pointermove', (e) => { if (palco.classList.contains('zoom')) origem(e); });

  // Esc fecha só a ampliação (captura antes do Esc que fecha o projeto)
  const tecla = (e) => {
    if (amp.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); fecharAmpliada(); }
    if (e.key === 'ArrowRight') ir(idx + 1);
    if (e.key === 'ArrowLeft') ir(idx - 1);
  };
  window.addEventListener('keydown', tecla, true);

  // Mantém a foto certa no lugar quando a janela muda de tamanho
  const aoRedimensionar = () => trilho.scrollTo({ left: idx * largura(), behavior: 'auto' });
  window.addEventListener('resize', aoRedimensionar);

  marcar();
  return () => {
    document.documentElement.classList.remove('foto-ampliada');
    window.removeEventListener('keydown', tecla, true);
    window.removeEventListener('resize', aoRedimensionar);
  };
}
