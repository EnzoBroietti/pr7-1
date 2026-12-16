/*
 * TODAS AS IMAGENS DO SITE ESTÃO AQUI.
 *
 * Hoje são imagens provisórias tiradas do Instagram da PR7 (baixa resolução).
 * Para trocar pela foto oficial:
 *   1. Coloque o arquivo em  public/img/  (ex.: public/img/projetos/casa-01.webp)
 *   2. Troque o caminho abaixo:  local('img/projetos/casa-01.webp')   ← sem barra no começo
 *   3. Atualize "alt" (descrição da foto) e "proporcao" (largura / altura).
 *
 * Com a mesma foto em vários tamanhos (casa-01-800.webp, casa-01-1600.webp…):
 *   local('img/projetos/casa-01-{w}.webp', [800, 1600])  → o site monta o srcset sozinho.
 *
 * "proporcao" é fixa: o espaço da foto é reservado antes de ela carregar, e o layout não pula.
 * "foco" é o ponto da foto que nunca pode ser cortado (CSS object-position).
 */

/** Endereço do site publicado (usado na prévia do link no WhatsApp/Instagram). [CONFIRMAR domínio] */
export const SITE = 'https://enzobroietti.github.io/pr7-1/';

/** Foto guardada em public/img. {w} no nome = versões por largura. */
export const local = (caminho, larguras = []) => ({ tipo: 'local', caminho, larguras });

/** Foto de teste do picsum.photos (id fixo = sempre a mesma foto). */
export const picsum = (id) => ({ tipo: 'picsum', id });

/** Placeholder cinza (usado onde ainda não há foto nenhuma). */
export const vazio = (rotulo) => ({ tipo: 'vazio', rotulo });

export const imagens = {
  // ——— Abertura (tela cheia) ——— [CONFIRMAR foto oficial em alta]
  hero: {
    ...local('img/hero.webp'),
    alt: 'Fachada de residência ao entardecer, com volumes em concreto, madeira e iluminação embutida',
    proporcao: 1080 / 721,
    foco: '55% 60%',
  },

  // ——— 01 Estúdio ———
  paulo: {
    ...local('img/paulo.webp'),
    alt: 'Paulo R. Ribeiro em quadra de futsal', // foto provisória [CONFIRMAR foto profissional]
    proporcao: 4 / 5,
    foco: '50% 35%',
  },
  estudioDetalhe: {
    ...local('img/estudio-escritorio.webp'),
    alt: 'Entrada com a placa da PR7 iluminada à noite',
    proporcao: 1,
    foco: '50% 50%',
  },

  // ——— Prévia do link compartilhado (WhatsApp, Instagram…) ———
  compartilhamento: {
    ...local('img/hero.webp'),
    alt: 'PR7 Arquitetura',
    proporcao: 1080 / 721,
  },

  // ——— 02 Projetos — uma entrada por projeto (mesmo "slug" de projetos.js) ———
  // [CONFIRMAR] as fotos foram agrupadas por semelhança; o Paulo vai indicar quais são de cada projeto.
  projetos: {
    'casa-dois-pavimentos': {
      capa: { ...local('img/projetos/casa-concreto-capa.webp'), alt: 'Casa de dois pavimentos com volume branco em balanço e torre de tijolos', proporcao: 1080 / 566, foco: '50% 50%' },
      galeria: [
        { ...local('img/projetos/casa-concreto-2.webp'), alt: 'Fachada de dois pavimentos com sacada de vidro', proporcao: 1 },
        { ...local('img/projetos/casa-concreto-3.webp'), alt: 'Fachada em cinza e grafite com garagem e janelas em fita', proporcao: 1 },
      ],
    },
    'casa-terrea-patio': {
      capa: { ...local('img/projetos/casa-terrea-capa.webp'), alt: 'Casa térrea com porta de madeira, pedra e garagem coberta', proporcao: 1080 / 566, foco: '40% 50%' },
      galeria: [
        { ...local('img/projetos/casa-terrea-2.webp'), alt: 'Vista aérea de casa térrea em L com cobertura plana', proporcao: 1080 / 566 },
        { ...local('img/projetos/casa-terrea-3.webp'), alt: 'Garagem para dois carros e deck de madeira com cadeiras vermelhas', proporcao: 1080 / 608 },
      ],
    },
    'cozinha-gourmet': {
      capa: { ...local('img/projetos/interiores-cozinha-capa.webp'), alt: 'Cozinha gourmet com bancada escura, banquetas e pendentes', proporcao: 1080 / 566, foco: '45% 50%' },
      galeria: [
        { ...local('img/projetos/interiores-cozinha-2.webp'), alt: 'Ambiente integrado com ripado de madeira e mesas brancas', proporcao: 1080 / 607 },
        { ...local('img/projetos/interiores-cozinha-3.webp'), alt: 'Canto alemão com ripado, mesa redonda e pendente', proporcao: 724 / 1080 },
        { ...local('img/projetos/interiores-cozinha-4.webp'), alt: 'Cozinha integrada à sala de jantar com grandes janelas', proporcao: 1080 / 696 },
      ],
    },
    'modulo-habitacional': {
      capa: { ...local('img/projetos/modular-capa.webp'), alt: 'Módulo habitacional escuro com fachada de vidro em meio ao campo', proporcao: 1080 / 728, foco: '60% 55%' },
      galeria: [
        { ...local('img/projetos/modular-2.webp'), alt: 'Corte de módulo mostrando cozinha e área de estar', proporcao: 804 / 682 },
        { ...local('img/projetos/modular-3.webp'), alt: 'Módulo sendo posicionado no terreno por guindaste', proporcao: 1080 / 728 },
      ],
    },
    'fachada-comercial': {
      capa: { ...local('img/projetos/comercial-capa.webp'), alt: 'Fachada comercial com brises de madeira e letreiro circular', proporcao: 1080 / 566, foco: '50% 50%' },
      galeria: [
        { ...local('img/projetos/comercial-2.webp'), alt: 'Edifício comercial com telhado de duas águas e painel de madeira', proporcao: 1080 / 607 },
      ],
    },
    'casa-com-piscina': {
      capa: { ...local('img/projetos/casa-piscina-capa.webp'), alt: 'Casa com piscina, deck de madeira e sala de jantar aberta para o jardim', proporcao: 1, foco: '50% 50%' },
      galeria: [
        { ...local('img/projetos/casa-piscina-2.webp'), alt: 'Área gourmet com telhado aparente e piscina', proporcao: 1 },
        { ...local('img/projetos/casa-piscina-3.webp'), alt: 'Piscina com jardim vertical ao fundo', proporcao: 1080 / 720 },
        { ...local('img/projetos/casa-piscina-4.webp'), alt: 'Pergolado de madeira com espreguiçadeiras', proporcao: 1 },
      ],
    },
    'residencia-marquise': {
      capa: { ...local('img/projetos/casa-noturna-capa.webp'), alt: 'Residência com volume revestido em madeira sobre a garagem', proporcao: 1080 / 566, foco: '50% 50%' },
      galeria: [
        { ...local('img/projetos/casa-noturna-2.webp'), alt: 'Fachada de dois pavimentos em tons terrosos com marquise', proporcao: 1080 / 566 },
      ],
    },
    'casa-telhado-aparente': {
      capa: { ...local('img/projetos/casa-telhado-capa.webp'), alt: 'Casa com telhado cinza, muro baixo e jardim de entrada', proporcao: 1, foco: '50% 45%' },
      galeria: [
        { ...local('img/projetos/casa-telhado-2.webp'), alt: 'Casa com pedra na fachada e terraço com pergolado', proporcao: 1080 / 566 },
        { ...local('img/projetos/casa-telhado-3.webp'), alt: 'Casa térrea com telhado de uma água e garagem aberta', proporcao: 1080 / 566 },
        { ...local('img/projetos/casa-telhado-4.webp'), alt: 'Detalhe de fachada com telha cerâmica e pilar de madeira', proporcao: 1 },
      ],
    },
  },
};
