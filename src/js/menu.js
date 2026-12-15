// Menu em tela cheia do celular, com foco preso dentro dele enquanto aberto.
export function iniciarMenu(mov) {
  const botao = document.querySelector('[data-menu-abrir]');
  const menu = document.querySelector('[data-menu]');
  if (!botao || !menu) return;
  const { gsap, reduzMovimento } = mov;
  const texto = botao.querySelector('.topo__menu-texto');
  let aberto = false;

  const focaveis = () => [botao, ...menu.querySelectorAll('a, button')];

  function abrir() {
    aberto = true;
    menu.hidden = false;
    document.documentElement.classList.add('menu-aberto');
    botao.setAttribute('aria-expanded', 'true');
    botao.setAttribute('aria-label', 'Fechar menu');
    texto.textContent = 'Fechar';
    mov.parar();
    if (!reduzMovimento) {
      gsap.fromTo(menu, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'expo.inOut' });
      gsap.from(menu.querySelectorAll('.menu-cheio__lista a'), { yPercent: 100, duration: 1, ease: 'expo.out', stagger: 0.06, delay: 0.35 });
      gsap.from(menu.querySelector('.menu-cheio__rodape'), { autoAlpha: 0, duration: 0.8, delay: 0.6 });
    }
    menu.querySelector('a')?.focus({ preventScroll: true });
  }

  function fechar({ devolverFoco = true } = {}) {
    if (!aberto) return Promise.resolve();
    aberto = false;
    botao.setAttribute('aria-expanded', 'false');
    botao.removeAttribute('aria-label');
    texto.textContent = 'Menu';
    const fim = () => {
      menu.hidden = true;
      document.documentElement.classList.remove('menu-aberto');
      mov.seguir();
      if (devolverFoco) botao.focus({ preventScroll: true });
    };
    if (reduzMovimento) { fim(); return Promise.resolve(); }
    return new Promise((ok) => {
      gsap.to(menu, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.6, ease: 'expo.inOut', onComplete: () => { fim(); ok(); } });
    });
  }

  botao.addEventListener('click', () => (aberto ? fechar() : abrir()));

  // Clicar num link: fecha o menu e só então rola até a seção
  menu.addEventListener('click', async (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    e.stopPropagation();
    await fechar({ devolverFoco: false });
    const alvo = document.querySelector(a.getAttribute('href'));
    if (alvo) mov.irPara(alvo);
  });

  document.addEventListener('keydown', (e) => {
    if (!aberto) return;
    if (e.key === 'Escape') fechar();
    if (e.key === 'Tab') {
      const lista = focaveis();
      const i = lista.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); lista[lista.length - 1].focus(); }
      else if (!e.shiftKey && i === lista.length - 1) { e.preventDefault(); lista[0].focus(); }
    }
  });

  window.matchMedia('(min-width: 960px)').addEventListener('change', (m) => { if (m.matches) fechar({ devolverFoco: false }); });
}
