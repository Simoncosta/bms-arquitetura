// Opção 5 · Antes e depois: os marcos da nova BMS, lado a lado. Um marco por entrada; cada um tem uma ou
// mais vistas (computador, telemóvel, página inteira) e a lista do que muda.
//
// As imagens vivem em public/ e escrevem-se aqui a partir da raiz (ex.: '/antes-depois/site-novo-pc.webp').
// Se uma imagem ainda não existir, aparece um ecrã de espera com o nome do ficheiro que falta.

export type Formato = 'pc' | 'tel' | 'pagina' | 'loja';

export type Vista = {
  id: string;
  nome: string;
  formato: Formato;
  antes: string;
  depois: string;
};

export type Marco = {
  id: string;
  kicker: string;
  titulo: string;
  resumo: string;
  estado: 'no-ar' | 'pronto' | 'a-caminho';
  vistas: Vista[];
  oQueMuda: string[];
  nota?: string;
};

export const MARCOS: Marco[] = [
  {
    id: 'site',
    kicker: 'O site',
    titulo: 'bmsnation.com',
    resumo: 'A mesma mensagem, agora com a cara da marca e a app nova à vista.',
    estado: 'pronto',
    vistas: [
      { id: 'pc', nome: 'Computador', formato: 'pc', antes: '/antes-depois/site-antigo-pc.webp', depois: '/antes-depois/site-novo-pc.webp' },
      { id: 'tel', nome: 'Telemóvel', formato: 'tel', antes: '/antes-depois/site-antigo-tel.webp', depois: '/antes-depois/site-novo-tel.webp' },
      { id: 'pagina', nome: 'Página inteira', formato: 'pagina', antes: '/antes-depois/site-antigo-inteira.webp', depois: '/antes-depois/site-novo-inteira.webp' },
    ],
    oQueMuda: [
      'Uma comunicação só: as cores da marca (lima, tinta e papel) e a letra Poppins, iguais na app e na loja.',
      'Logo no topo, o ecrã real da app nova, em vez de um telemóvel ilustrado.',
      '«+70 centros em Portugal, de Valença aos Açores»: a prova passa a ser os negócios que confiam em nós.',
      'Secções novas: as integrações («Liga-se ao que já usas»), o mapa dos centros com um testemunho e o tema do centro na app.',
      'Oito perguntas frequentes antes de mudar: débito direto, pacotes online, QR nos torniquetes, migração de dados, IA, filiais e suporte.',
      'Página própria para pedir demonstração e páginas legais com endereços em português.',
      'Cookies por categoria (estatística e marketing), com preferências que o visitante pode mudar.',
      'Vive à parte do sistema: quando entrar no ar, mudar o site deixa de obrigar a reiniciar a API.',
    ],
    nota: 'O site novo ainda está no endereço de pré-visualização (bms-websitev2.netlify.app).',
  },
  {
    id: 'loja',
    kicker: 'A loja',
    titulo: 'App Store e Google Play',
    resumo: 'Das capturas soltas da app antiga para imagens que falam com o cliente do centro.',
    estado: 'pronto',
    vistas: [
      // O antes é a faixa de imagens da ficha de hoje na App Store; o depois são as imagens novas (opção 4).
      { id: 'ficha', nome: 'Ficha da loja', formato: 'loja', antes: '/antes-depois/loja-antes.webp', depois: '' },
    ],
    oQueMuda: [
      'Antes: nove capturas soltas da app antiga, a começar pelo ecrã de entrada e pelo início de sessão.',
      'Depois: oito imagens, cada uma com uma frase e um benefício para quem descarrega, o cliente do centro.',
      'A app nova no lugar da antiga, numa moldura de telemóvel desenhada por nós.',
      'A mesma comunicação do site e da app: sai o vermelho, entram a lima, a tinta e o papel.',
      'Nos tamanhos atuais da Apple (6,9″ e 6,3″) e da Google (9:16), prontas a publicar.',
    ],
    nota: 'As imagens novas ainda não estão publicadas na loja; geram-se e descarregam-se na opção 4.',
  },
  {
    id: 'agenda',
    kicker: 'A app',
    titulo: 'Agenda',
    resumo: 'A agenda no layout novo, no computador e no telemóvel.',
    estado: 'no-ar',
    vistas: [
      { id: 'pc', nome: 'Computador', formato: 'pc', antes: '/obra/olhos/agenda-pc-antes.webp', depois: '/obra/olhos/agenda-pc-depois.webp' },
      { id: 'tel', nome: 'Telemóvel', formato: 'tel', antes: '/obra/olhos/agenda-tel-antes.webp', depois: '/obra/olhos/agenda-tel-depois.webp' },
    ],
    oQueMuda: [
      'O mesmo topo em todos os ecrãs: o centro, o período e as ações sempre no mesmo sítio.',
      'Marcações sobrepostas lado a lado, com «+N» quando não cabem.',
      'Os tipos de evento com tudo o que o antigo tinha e pré-visualização ao vivo.',
      'Lida pela nova base (v2), com volta atrás em segundos se for preciso.',
    ],
  },
  {
    id: 'financeiro',
    kicker: 'A app',
    titulo: 'Financeiro',
    resumo: 'O dinheiro do centro mais claro, no layout novo.',
    estado: 'no-ar',
    vistas: [
      { id: 'pc', nome: 'Computador', formato: 'pc', antes: '/obra/olhos/fin-pc-antes.webp', depois: '/obra/olhos/fin-pc-depois.webp' },
      { id: 'tel', nome: 'Telemóvel', formato: 'tel', antes: '/obra/olhos/fin-tel-antes.webp', depois: '/obra/olhos/fin-tel-depois.webp' },
    ],
    oQueMuda: [
      'O Financeiro e o SEPA no layout novo, mais claros e consistentes.',
      'Cada número com um «i» que explica de onde vem.',
      'Um pagamento repetido por engano (duplo clique) nunca é cobrado duas vezes.',
      'Lido pela nova base (v2): mapas de receitas, contratos e conta corrente mais rápidos.',
    ],
  },
];
