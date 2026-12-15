/*
 * TODAS AS IMAGENS DO SITE ESTÃO AQUI.
 *
 * Para trocar uma foto de teste pela oficial:
 *   1. Coloque o arquivo em  public/img/  (ex.: public/img/hero.jpg)
 *   2. Troque  picsum(893)  por  local('/img/hero.jpg')
 *   3. Atualize o texto "alt" descrevendo a foto real.
 *
 * Se tiver a mesma foto em vários tamanhos (hero-800.jpg, hero-1600.jpg…),
 * use  local('/img/hero-{w}.jpg', [800, 1600])  e o site monta o srcset sozinho.
 *
 * "proporcao" é fixa (largura / altura): o layout não pula quando a foto real entra.
 * "foco" é o ponto da foto que nunca pode ser cortado (CSS object-position).
 */

/** Foto de teste do picsum.photos (id fixo = sempre a mesma foto). */
export const picsum = (id) => ({ tipo: 'picsum', id });

/** Foto oficial guardada em public/img. {w} no nome = versões por largura. */
export const local = (caminho, larguras = []) => ({ tipo: 'local', caminho, larguras });

/** Placeholder cinza (usado onde ainda não há foto nenhuma). */
export const vazio = (rotulo) => ({ tipo: 'vazio', rotulo });

export const imagens = {
  // ——— Abertura (tela cheia) ———
  hero: {
    ...picsum(893),
    alt: 'Fachada curva de concreto com ritmo de linhas horizontais', // [CONFIRMAR foto oficial]
    proporcao: 16 / 9,
    foco: '50% 50%',
    // Recorte vertical usado no celular (pode ser outra foto)
    celular: { ...picsum(893), proporcao: 9 / 16 },
  },

  // ——— 01 Estúdio ———
  paulo: {
    ...vazio('Foto do Paulo'),
    alt: 'Retrato do arquiteto Paulo R. Ribeiro', // [CONFIRMAR foto oficial]
    proporcao: 4 / 5,
    foco: '50% 30%',
  },
  estudioDetalhe: {
    ...picsum(954),
    alt: 'Escada branca vista através de um rasgo na parede',
    proporcao: 3 / 4,
    foco: '50% 50%',
  },

  // ——— Imagem usada quando o link é compartilhado (WhatsApp, Instagram…) ———
  compartilhamento: {
    ...picsum(893),
    alt: 'PR7 Arquitetura',
    proporcao: 1200 / 630,
    foco: '50% 50%',
  },

  // ——— 02 Projetos — uma entrada por projeto (o nome bate com "slug" em projetos.js) ———
  projetos: {
    'residencia-01': {
      capa: { ...picsum(1081), alt: 'Fachada branca em balanços escalonados contra o céu', proporcao: 4 / 5, foco: '50% 40%' },
      galeria: [
        { ...picsum(948), alt: 'Detalhe de fachada com brises verticais', proporcao: 3 / 4 },
        { ...picsum(887), alt: 'Fachada com janelas em fita', proporcao: 16 / 10 },
        { ...picsum(1076), alt: 'Encontro de duas fachadas em ângulo', proporcao: 4 / 5 },
      ],
    },
    'interiores-02': {
      capa: { ...picsum(625), alt: 'Sala de jantar com mesa de madeira e cadeiras brancas', proporcao: 16 / 10, foco: '50% 55%' },
      galeria: [
        { ...picsum(305), alt: 'Janela com vaso de vidro e plantas', proporcao: 4 / 5 },
        { ...picsum(834), alt: 'Parede com quadros e banco estofado', proporcao: 16 / 10 },
        { ...picsum(1068), alt: 'Mesa branca diante de parede azul', proporcao: 4 / 5 },
      ],
    },
    'modular-03': {
      capa: { ...picsum(949), alt: 'Interior branco de formas curvas com claraboia', proporcao: 1, foco: '50% 50%' },
      galeria: [
        { ...picsum(618), alt: 'Cobertura em malha de vidro e aço', proporcao: 16 / 10 },
        { ...picsum(954), alt: 'Escada branca vista através de um rasgo na parede', proporcao: 3 / 4 },
      ],
    },
    'comercial-04': {
      capa: { ...picsum(192), alt: 'Salão com grandes janelas e mesas de madeira', proporcao: 16 / 10, foco: '50% 50%' },
      galeria: [
        { ...picsum(513), alt: 'Balcão com luminárias pendentes', proporcao: 16 / 10 },
        { ...picsum(1059), alt: 'Parede de loja com quadros e cabideiro', proporcao: 4 / 5 },
      ],
    },
    'residencia-05': {
      capa: { ...picsum(946), alt: 'Fachada de tijolo claro com porta verde e janela de madeira', proporcao: 3 / 4, foco: '45% 50%' },
      galeria: [
        { ...picsum(1065), alt: 'Passagem estreita entre muros de pedra com vista para o mar', proporcao: 4 / 5 },
        { ...picsum(311), alt: 'Janela com caixilho de madeira ao entardecer', proporcao: 16 / 10 },
      ],
    },
    'interiores-06': {
      capa: { ...picsum(42), alt: 'Mesa comprida de madeira em ambiente com luz natural', proporcao: 4 / 5, foco: '50% 50%' },
      galeria: [
        { ...picsum(445), alt: 'Bancada de trabalho junto à janela', proporcao: 16 / 10 },
        { ...picsum(48), alt: 'Mesa de madeira com parede de azulejos brancos', proporcao: 4 / 5 },
      ],
    },
  },
};
