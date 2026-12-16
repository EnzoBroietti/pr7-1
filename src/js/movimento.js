// Scroll suave (Lenis) + animações (GSAP/ScrollTrigger).
// Com "reduzir movimento" ligado no sistema, nada disso roda: o site aparece parado e completo.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const ALTURA_TOPO = 72;

export function iniciarMovimento({ reduzMovimento }) {
  let lenis = null;

  if (!reduzMovimento) {
    document.documentElement.classList.add('movimento');
    lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Links internos (#estudio etc.) rolam com o mesmo movimento suave
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (href.length < 2 || href.startsWith('#/')) return;
    const alvo = document.querySelector(href);
    if (!alvo) return;
    e.preventDefault();
    irPara(alvo);
    history.replaceState(null, '', href);
  });

  function irPara(alvo) {
    const offset = alvo.id === 'inicio' ? 0 : -ALTURA_TOPO + 1;
    if (lenis) lenis.scrollTo(alvo, { offset, duration: 1.4 });
    else window.scrollTo({ top: alvo.getBoundingClientRect().top + window.scrollY + offset, behavior: reduzMovimento ? 'auto' : 'smooth' });
    if (alvo.matches('section')) {
      const titulo = alvo.querySelector('h1, h2');
      if (titulo) { titulo.setAttribute('tabindex', '-1'); titulo.focus({ preventScroll: true }); }
    }
  }

  if (!reduzMovimento) animar();

  return {
    gsap,
    reduzMovimento,
    parar: () => lenis?.stop(),
    seguir: () => lenis?.start(),
    atualizar: () => ScrollTrigger.refresh(),
    irPara,
  };
}

function animar() {
  // ——— Abertura: linhas soltas chegam de vários lados e se alinham formando o logo PR7 ———
  const svgLogo = document.querySelector('[data-logo-linhas]');
  const linhas = svgLogo ? [...svgLogo.querySelectorAll('.logo-linhas__tracos line')] : [];
  const guias = svgLogo ? [...svgLogo.querySelectorAll('.logo-linhas__guias line')] : [];
  const r = gsap.utils.random;

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.abertura__img', { scale: 1.14, duration: 2.4, ease: 'power3.out' }, 0)
    .from(linhas, {
      x: () => r(-520, 520),
      y: () => r(-380, 380),
      rotation: () => r(-80, 80),
      scale: () => r(0.4, 1.6),
      opacity: 0,
      transformOrigin: '50% 50%',
      duration: 2.1,
      ease: 'expo.inOut',
      stagger: { each: 0.022, from: 'random' },
    }, 0.15)
    .fromTo(guias, { opacity: 0 }, { opacity: 0.22, duration: 1.4, stagger: 0.12, ease: 'power1.out' }, 1.6)
    .from('.abertura__titulo .linha > span', { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.7)
    .from('.abertura__sub', { autoAlpha: 0, y: 20, duration: 1.2 }, 1.1)
    .from('.abertura__rolar, .topo__barra', { autoAlpha: 0, duration: 1.2 }, 1.3);

  // Parallax leve na foto da abertura
  gsap.to('.abertura__img', {
    yPercent: 8,
    ease: 'none',
    scrollTrigger: { trigger: '.abertura', start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to('[data-parallax-leve]', {
    yPercent: -8,
    ease: 'none',
    scrollTrigger: { trigger: '.estudio', start: 'top bottom', end: 'bottom top', scrub: true },
  });

  revelar(document);

  // Linha do processo acompanha a rolagem
  const etapas = document.querySelector('[data-etapas]');
  if (etapas) {
    gsap.fromTo(etapas, { '--progresso': 0 }, {
      '--progresso': 1,
      ease: 'none',
      scrollTrigger: { trigger: etapas, start: 'top 80%', end: 'bottom 55%', scrub: true },
    });
  }
}

/** Revela textos e fotos ao entrar na tela (usado também nos projetos renderizados via JS). */
export function revelar(raiz) {
  if (!document.documentElement.classList.contains('movimento')) return;
  raiz.querySelectorAll('[data-revelar]').forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: 36 }, {
      opacity: 1, y: 0, duration: 1.2, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
  raiz.querySelectorAll('[data-revelar-img]').forEach((el) => {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' });
    if (img) tl.from(img, { scale: 1.2, duration: 1.8, ease: 'expo.out' }, 0.1);
  });
}
