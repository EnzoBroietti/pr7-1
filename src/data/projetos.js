/*
 * PROJETOS — textos e ficha técnica.
 * As fotos de cada projeto ficam em src/data/imagens.js → imagens.projetos[slug].
 *
 * Para adicionar um projeto: copie um bloco, troque o slug (sem espaços/acentos)
 * e crie a entrada com o mesmo slug em imagens.js.
 * "categoria" precisa ser uma das chaves de CATEGORIAS.
 *
 * Nomes e descrições abaixo só descrevem o que aparece nas imagens do Instagram.
 * Tudo marcado [CONFIRMAR] é provisório.
 */

export const CATEGORIAS = {
  residencial: 'Residencial',
  interiores: 'Interiores',
  comercial: 'Comercial',
  modular: 'Modular',
};

const FICHA_VAZIA = {
  local: '[CONFIRMAR]',
  ano: '[CONFIRMAR]',
  area: '[CONFIRMAR] m²',
  status: '[CONFIRMAR]',
};

export const projetos = [
  {
    slug: 'casa-dois-pavimentos',
    nome: 'Casa em dois pavimentos', // [CONFIRMAR nome]
    categoria: 'residencial',
    ...FICHA_VAZIA,
    resumo: 'Volume branco em balanço sobre a garagem, torre de tijolos e grandes panos de vidro voltados para a rua. [CONFIRMAR descrição]',
  },
  {
    slug: 'cozinha-gourmet',
    nome: 'Cozinha gourmet', // [CONFIRMAR nome]
    categoria: 'interiores',
    ...FICHA_VAZIA,
    resumo: 'Bancada escura com iluminação embutida, banquetas altas e marcenaria pensada para receber. [CONFIRMAR descrição]',
  },
  {
    slug: 'modulo-habitacional',
    nome: 'Módulo habitacional', // [CONFIRMAR nome]
    categoria: 'modular',
    ...FICHA_VAZIA,
    resumo: 'Unidade fabricada fora do terreno e posicionada por guindaste: obra mais rápida, limpa e com prazo previsível. [CONFIRMAR descrição]',
  },
  {
    slug: 'casa-terrea-patio',
    nome: 'Casa térrea com pátio', // [CONFIRMAR nome]
    categoria: 'residencial',
    ...FICHA_VAZIA,
    resumo: 'Planta em L com cobertura plana, porta pivotante de madeira e garagem integrada ao jardim. [CONFIRMAR descrição]',
  },
  {
    slug: 'fachada-comercial',
    nome: 'Fachada comercial', // [CONFIRMAR nome]
    categoria: 'comercial',
    ...FICHA_VAZIA,
    resumo: 'Brises de madeira que filtram o sol e dão identidade à loja sem esconder a vitrine. [CONFIRMAR descrição]',
  },
  {
    slug: 'casa-com-piscina',
    nome: 'Casa com piscina', // [CONFIRMAR nome]
    categoria: 'residencial',
    ...FICHA_VAZIA,
    resumo: 'Sala de jantar que se abre por inteiro para o deck e a piscina, com área gourmet e pergolado. [CONFIRMAR descrição]',
  },
  {
    slug: 'residencia-marquise',
    nome: 'Residência com marquise', // [CONFIRMAR nome]
    categoria: 'residencial',
    ...FICHA_VAZIA,
    resumo: 'Volume revestido em madeira flutuando sobre a garagem, em contraste com o concreto da base. [CONFIRMAR descrição]',
  },
  {
    slug: 'casa-telhado-aparente',
    nome: 'Casa de telhado aparente', // [CONFIRMAR nome]
    categoria: 'residencial',
    ...FICHA_VAZIA,
    resumo: 'Telhado cinza em várias águas, muro baixo e jardim na entrada: uma casa térrea pensada para a rotina da família. [CONFIRMAR descrição]',
  },
];
