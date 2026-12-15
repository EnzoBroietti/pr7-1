import { iniciarMovimento } from './movimento.js';
import { iniciarTopo } from './topo.js';
import { iniciarMenu } from './menu.js';
import { iniciarProjetos } from './projetos.js';
import { iniciarContato } from './contato.js';

const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const mov = iniciarMovimento({ reduzMovimento });
iniciarTopo();
iniciarMenu(mov);
iniciarProjetos(mov);
iniciarContato();

document.querySelectorAll('[data-ano]').forEach((el) => { el.textContent = new Date().getFullYear(); });
