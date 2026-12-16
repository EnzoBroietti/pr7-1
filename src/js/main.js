import { iniciarMovimento } from './movimento.js';
import { iniciarTopo } from './topo.js';
import { iniciarMenu } from './menu.js';
import { iniciarProjetos } from './projetos.js';
import { iniciarContato } from './contato.js';
import { montarLogoEmLinhas } from './logo.js';

const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// O logo em linhas é montado antes da animação (e aparece parado se o movimento estiver reduzido)
const svgLogo = document.querySelector('[data-logo-linhas]');
if (svgLogo) montarLogoEmLinhas(svgLogo);

const mov = iniciarMovimento({ reduzMovimento });
iniciarTopo();
iniciarMenu(mov);
iniciarProjetos(mov);
iniciarContato();

document.querySelectorAll('[data-ano]').forEach((el) => { el.textContent = new Date().getFullYear(); });
