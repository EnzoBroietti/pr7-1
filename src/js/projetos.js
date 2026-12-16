// Grade de projetos, filtros e página de detalhe (#/projeto/slug).
// Os dados vêm de src/data/projetos.js e as fotos de src/data/imagens.js.
import { Flip } from 'gsap/Flip';
import { projetos, CATEGORIAS } from '../data/projetos.js';
import { imagens } from '../data/imagens.js';
import { imgHtml } from './img.js';
import { revelar } from './movimento.js';
import { logoSolidoSvg } from './logo.js';
import { carrosselHtml, iniciarCarrossel } from './galeria.js';

const POSICOES = ['a', 'b', 'c', 'd', 'e', 'f'];
const SIZES = {
  a: '(min-width: 768px) 58vw, 100vw',
  b: '(min-width: 768px) 33vw, 84vw',
  c: '(min-width: 768px) 42vw, 100vw',
  d: '(min-width: 768px) 42vw, 84vw',
  e: '(min-width: 768px) 33vw, 100vw',
  f: '(min-width: 768px) 58vw, 84vw',
};

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Escapa o texto e destaca os trechos [CONFIRMAR …]. */
const txt = (s) => esc(s).replace(/\[CONFIRMAR[^\]]*\]/g, (m) => `<span class="confirmar">${m}</span>`);
const fotos = (slug) => imagens.projetos[slug] || { capa: { tipo: 'vazio', rotulo: 'Foto do projeto', alt: '' }, galeria: [] };

export function iniciarProjetos(mov) {
  const { gsap, reduzMovimento } = mov;
  gsap.registerPlugin(Flip);

  const grade = document.querySelector('[data-grade-projetos]');
  const filtros = document.querySelector('[data-filtros]');
  const aviso = document.querySelector('[data-filtros-aviso]');
  const detalhe = document.querySelector('[data-detalhe]');
  const conteudo = document.querySelector('[data-detalhe-conteudo]');
  if (!grade) return;

  // ——— Grade ———
  grade.innerHTML = projetos.map((p) => {
    const f = fotos(p.slug);
    return `<li data-cat="${esc(p.categoria)}">
      <a class="cartao" href="#/projeto/${esc(p.slug)}" data-revelar-img>
        <figure class="cartao__foto">${imgHtml(f.capa, { sizes: '(min-width: 768px) 50vw, 100vw' })}<span class="cartao__ver" aria-hidden="true">Ver projeto</span></figure>
        <div class="cartao__meta"><h3 class="cartao__nome">${esc(p.nome)}</h3><span class="cartao__tipo">${esc(CATEGORIAS[p.categoria] || '')}</span></div>
      </a>
    </li>`;
  }).join('');
  const itens = [...grade.children];

  function posicionar() {
    let i = 0;
    itens.forEach((li) => {
      if (li.hidden) return;
      const pos = POSICOES[i % POSICOES.length];
      li.dataset.pos = pos;
      li.toggleAttribute('data-par', i % 2 === 1);
      li.querySelector('img')?.setAttribute('sizes', SIZES[pos]);
      i++;
    });
  }
  posicionar();
  revelar(grade);

  // ——— Filtros ———
  const usadas = Object.keys(CATEGORIAS).filter((c) => projetos.some((p) => p.categoria === c));
  const opcoes = [['todos', 'Todos', projetos.length], ...usadas.map((c) => [c, CATEGORIAS[c], projetos.filter((p) => p.categoria === c).length])];
  filtros.innerHTML = opcoes.map(([v, nome, n], i) =>
    `<button class="filtro" type="button" data-filtro="${v}" aria-pressed="${i === 0}">${esc(nome)}<sup aria-hidden="true">${n}</sup></button>`).join('');

  filtros.addEventListener('click', (e) => {
    const b = e.target.closest('[data-filtro]');
    if (!b || b.getAttribute('aria-pressed') === 'true') return;
    filtros.querySelectorAll('[data-filtro]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const cat = b.dataset.filtro;
    const estado = reduzMovimento ? null : Flip.getState(itens);
    itens.forEach((li) => { li.hidden = cat !== 'todos' && li.dataset.cat !== cat; });
    posicionar();
    // Itens que estavam esperando a animação de entrada aparecem já prontos
    itens.forEach((li) => gsap.set(li.querySelector('[data-revelar-img]'), { clipPath: 'inset(0% 0% 0% 0%)' }));
    if (estado) {
      Flip.from(estado, {
        duration: 0.9,
        ease: 'expo.inOut',
        absolute: true,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8, delay: 0.2 }),
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, duration: 0.3 }),
        onComplete: mov.atualizar,
      });
    } else mov.atualizar();
    const n = itens.filter((li) => !li.hidden).length;
    aviso.textContent = `${n} ${n === 1 ? 'projeto' : 'projetos'}${cat === 'todos' ? '' : ` em ${CATEGORIAS[cat]}`}`;
  });

  // ——— Detalhe ———
  const TITULO = document.title;
  let aberto = false;
  let voltarPara = null;
  let abertoPelaGrade = false;
  let desligarCarrossel = () => {};

  grade.addEventListener('click', (e) => {
    if (e.target.closest('a.cartao')) { voltarPara = e.target.closest('a.cartao'); abertoPelaGrade = true; }
  });

  function montar(p) {
    const f = fotos(p.slug);
    const slides = [f.capa, ...f.galeria];
    const idx = projetos.indexOf(p);
    const prox = projetos[(idx + 1) % projetos.length];
    const ficha = [
      ['Categoria', CATEGORIAS[p.categoria]],
      ['Local', p.local],
      ['Ano', p.ano],
      ['Área', p.area],
      ['Status', p.status],
    ];
    conteudo.innerHTML = `
      <div class="detalhe__barra">
        <span class="marca">${logoSolidoSvg({ classe: 'marca__simbolo' })}<span class="marca__sigla">PR7</span><span class="marca__nome">Arquitetura</span></span>
        <button class="detalhe__fechar" type="button" data-fechar>Fechar<i aria-hidden="true"></i></button>
      </div>
      <article>
        <div class="detalhe__primeira">
          <header class="moldura detalhe__topo">
            <p class="detalhe__categoria">${esc(CATEGORIAS[p.categoria])}</p>
            <h2 class="detalhe__titulo" id="detalhe-titulo">${esc(p.nome)}</h2>
          </header>
          <div class="moldura detalhe__palco">${carrosselHtml(slides, p.nome)}</div>
        </div>
        <section class="moldura detalhe__sobre" aria-labelledby="detalhe-sobre">
          <h3 class="detalhe__continua">
            <button type="button" id="detalhe-sobre" data-continua>Sobre o projeto<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 4v15M6 13l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>
          </h3>
          <div class="detalhe__info">
            <dl class="ficha">${ficha.map(([k, v]) => `<div><dt>${k}</dt><dd>${txt(v)}</dd></div>`).join('')}</dl>
            <p class="detalhe__resumo">${txt(p.resumo)}</p>
          </div>
        </section>
        <div class="moldura">
          <a class="detalhe__proximo" href="#/projeto/${esc(prox.slug)}"><span>Próximo projeto</span><strong>${esc(prox.nome)}</strong></a>
        </div>
      </article>`;
    detalhe.scrollTop = 0;
    desligarCarrossel();
    desligarCarrossel = iniciarCarrossel(conteudo, slides);
  }

  function abrir(slug) {
    const p = projetos.find((x) => x.slug === slug);
    if (!p) { history.replaceState(null, '', location.pathname + location.search); return; }
    montar(p);
    document.title = `${p.nome} | PR7`;
    if (!aberto) {
      aberto = true;
      detalhe.hidden = false;
      detalhe.setAttribute('data-lenis-prevent', '');
      document.documentElement.style.overflow = 'hidden';
      mov.parar();
      if (!reduzMovimento) {
        gsap.fromTo(detalhe, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' });
        gsap.from(conteudo.querySelectorAll('.detalhe__topo > *'), { yPercent: 60, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: 0.45 });
      }
    }
    conteudo.focus({ preventScroll: true });
  }

  function fechar() {
    if (!aberto) return;
    aberto = false;
    document.title = TITULO;
    const fim = () => {
      detalhe.hidden = true;
      desligarCarrossel();
      desligarCarrossel = () => {};
      conteudo.innerHTML = '';
      document.documentElement.style.overflow = '';
      mov.seguir();
      voltarPara?.focus({ preventScroll: true });
    };
    if (reduzMovimento) fim();
    else gsap.to(detalhe, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.7, ease: 'expo.inOut', onComplete: fim });
  }

  // Voltar com o botão do navegador também fecha (o hashchange chama fechar)
  function pedirFechar() {
    if (abertoPelaGrade) {
      abertoPelaGrade = false;
      history.back();
    } else {
      history.pushState(null, '', location.pathname + location.search + '#projetos');
      fechar();
    }
  }

  const rota = () => {
    const m = location.hash.match(/^#\/projeto\/([\w-]+)/);
    if (m) abrir(m[1]);
    else fechar();
  };
  window.addEventListener('hashchange', rota);
  rota();

  detalhe.addEventListener('click', (e) => {
    if (e.target.closest('[data-fechar]')) pedirFechar();
    if (e.target.closest('.detalhe__proximo')) abertoPelaGrade = false;
    const continua = e.target.closest('[data-continua]');
    if (continua) {
      const alvo = continua.closest('.detalhe__sobre');
      detalhe.scrollTo({ top: alvo.offsetTop - detalhe.querySelector('.detalhe__barra').offsetHeight, behavior: reduzMovimento ? 'auto' : 'smooth' });
    }
  });
  document.addEventListener('keydown', (e) => {
    if (!aberto) return;
    if (e.key === 'Escape') pedirFechar();
    if (e.key === 'Tab') {
      // Com a foto ampliada aberta, o foco fica preso nela
      const ampliada = detalhe.querySelector('[data-ampliada]:not([hidden])');
      const lista = [...(ampliada || detalhe).querySelectorAll('a, button, [tabindex="0"]')].filter((el) => !el.disabled && el.getClientRects().length);
      const i = lista.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); lista[lista.length - 1].focus(); }
      else if (!e.shiftKey && i === lista.length - 1) { e.preventDefault(); lista[0].focus(); }
    }
  });
}
