/*
 * PROJETOS — textos e ficha técnica.
 * As fotos de cada projeto ficam em src/data/imagens.js → imagens.projetos[slug].
 *
 * Para adicionar um projeto: copie um bloco, troque o slug (sem espaços/acentos),
 * e crie a entrada com o mesmo slug em imagens.js.
 * "categoria" precisa ser uma das chaves de CATEGORIAS.
 * "destaque: true" deixa o projeto maior na grade.
 *
 * Tudo marcado [CONFIRMAR] é texto provisório.
 */

export const CATEGORIAS = {
  residencial: 'Residencial',
  interiores: 'Interiores',
  comercial: 'Comercial', // [CONFIRMAR se a PR7 faz comercial]
  modular: 'Modular',
};

export const projetos = [
  {
    slug: 'residencia-01',
    nome: 'Residência 01', // [CONFIRMAR nome]
    categoria: 'residencial',
    destaque: true,
    local: 'Schroeder/SC [CONFIRMAR]',
    ano: '[CONFIRMAR]',
    area: '[CONFIRMAR] m²',
    status: 'Construída [CONFIRMAR]',
    resumo: 'Casa térrea com volumes em balanço e grandes aberturas para o jardim. [CONFIRMAR descrição]',
  },
  {
    slug: 'interiores-02',
    nome: 'Interiores 02', // [CONFIRMAR nome]
    categoria: 'interiores',
    local: 'Jaraguá do Sul/SC [CONFIRMAR]',
    ano: '[CONFIRMAR]',
    area: '[CONFIRMAR] m²',
    status: 'Executado [CONFIRMAR]',
    resumo: 'Sala de jantar integrada, com marcenaria em madeira natural e luz do dia o tempo todo. [CONFIRMAR descrição]',
  },
  {
    slug: 'modular-03',
    nome: 'Módulo 03', // [CONFIRMAR nome]
    categoria: 'modular',
    local: '[CONFIRMAR]',
    ano: '[CONFIRMAR]',
    area: '[CONFIRMAR] m²',
    status: 'Em projeto [CONFIRMAR]',
    resumo: 'Unidade fabricada fora do canteiro e montada no terreno em poucos dias, com menos entulho e prazo previsível. [CONFIRMAR descrição]',
  },
  {
    slug: 'comercial-04',
    nome: 'Comercial 04', // [CONFIRMAR nome]
    categoria: 'comercial',
    local: '[CONFIRMAR]',
    ano: '[CONFIRMAR]',
    area: '[CONFIRMAR] m²',
    status: '[CONFIRMAR]',
    resumo: 'Salão de atendimento com janelas do piso ao teto e mobiliário sob medida. [CONFIRMAR descrição]',
  },
  {
    slug: 'residencia-05',
    nome: 'Residência 05', // [CONFIRMAR nome]
    categoria: 'residencial',
    local: '[CONFIRMAR]',
    ano: '[CONFIRMAR]',
    area: '[CONFIRMAR] m²',
    status: '[CONFIRMAR]',
    resumo: 'Fachada em tijolo claro e esquadrias de madeira, pensada para envelhecer bem. [CONFIRMAR descrição]',
  },
  {
    slug: 'interiores-06',
    nome: 'Interiores 06', // [CONFIRMAR nome]
    categoria: 'interiores',
    destaque: true,
    local: '[CONFIRMAR]',
    ano: '[CONFIRMAR]',
    area: '[CONFIRMAR] m²',
    status: '[CONFIRMAR]',
    resumo: 'Cozinha e estar em um só ambiente, com bancada comprida de madeira como ponto de encontro da casa. [CONFIRMAR descrição]',
  },
];
