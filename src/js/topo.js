// Topo fixo: transparente sobre a foto, sólido depois dela; some ao descer e volta ao subir.
// Também marca no menu a seção visível e carrega o mapa só quando ele se aproxima.
export function iniciarTopo() {
  const topo = document.querySelector('[data-topo]');
  const abertura = document.querySelector('.abertura');
  let ultimoY = window.scrollY;

  const atualizar = () => {
    const y = window.scrollY;
    const limite = (abertura?.offsetHeight || window.innerHeight) - 80;
    topo.classList.toggle('topo--solido', y > limite);
    const descendo = y > ultimoY + 4;
    const subindo = y < ultimoY - 4;
    if (y > limite + 200 && descendo) topo.classList.add('topo--oculto');
    else if (subindo || y <= limite) topo.classList.remove('topo--oculto');
    ultimoY = y;
  };
  window.addEventListener('scroll', atualizar, { passive: true });
  atualizar();

  // O topo nunca fica escondido quando algo dentro dele recebe foco pelo teclado
  topo.addEventListener('focusin', () => topo.classList.remove('topo--oculto'));

  // Item de menu da seção atual
  const links = new Map([...document.querySelectorAll('.topo__nav a')].map((a) => [a.getAttribute('href').slice(1), a]));
  const secoes = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      const a = links.get(e.target.id);
      if (e.isIntersecting) { links.forEach((l) => l.removeAttribute('aria-current')); a.setAttribute('aria-current', 'true'); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secoes.forEach((s) => obs.observe(s));

  // Mapa só carrega quando estiver chegando na tela (deixa a página leve)
  const iframe = document.querySelector('[data-mapa] iframe');
  if (iframe) {
    new IntersectionObserver(([e], o) => {
      if (e.isIntersecting) { iframe.src = iframe.dataset.src; o.disconnect(); }
    }, { rootMargin: '600px 0px' }).observe(iframe);
  }
}
