// O CONTEÚDO das imagens da loja: uma entrada por imagem, pela ordem em que aparecem na loja.
// Qualquer pessoa da equipa muda aqui os textos, a captura, o fundo e a composição, sem tocar nos componentes.
//
//   textos     → a frase e o subtítulo em cada língua (pt, en, es):
//                frase     → a frase principal, curta. Uma palavra entre *asteriscos* fica em destaque.
//                subtitulo → uma linha que explica o benefício.
//   captura    → o nome do ficheiro em src/imagens-loja/capturas/ (ex.: 'aulas.png'). Se ainda não existir,
//                aparece um ecrã de espera com o nome que falta.
//   captura2   → só na composição 'dois': o segundo ecrã.
//   fundo      → 'escuro' | 'claro' | 'lima'
//   composicao → 'abertura' (com o logótipo) | 'centrado' | 'inclinado' | 'dois'
//
// Regras: tratamos o cliente por tu (you / tú); nunca «ginásio» nem «sócio» — é «centro» e «cliente»
// (em inglês «center», em espanhol «centro»); só funcionalidades que a app tem hoje.
// A App Store aceita até 10 imagens e a Google Play até 8.

import type { Composicao, Fundo } from './marca.ts';

export const LINGUAS = [
  { id: 'pt', nome: 'Português' },
  { id: 'en', nome: 'English' },
  { id: 'es', nome: 'Español' },
] as const;

export type Lingua = (typeof LINGUAS)[number]['id'];

export type Texto = { frase: string; subtitulo: string };

export type Entrada = {
  id: string;
  estado: 'rascunho' | 'validado';
  textos: Record<Lingua, Texto>;
  captura: string;
  captura2?: string;
  fundo: Fundo;
  composicao: Composicao;
};

// RASCUNHO A VALIDAR: as frases e a ordem ainda não foram aprovadas.
export const IMAGENS: Entrada[] = [
  {
    id: 'abertura',
    estado: 'rascunho',
    textos: {
      pt: { frase: 'O teu centro, na *palma* da mão', subtitulo: 'Aulas, treino, alimentação e a equipa do centro numa só app' },
      en: { frase: 'Your center in the *palm* of your hand', subtitulo: "Classes, training, nutrition and your center's team in one app" },
      es: { frase: 'Tu centro en la *palma* de tu mano', subtitulo: 'Clases, entrenamiento, nutrición y el equipo de tu centro en una sola app' },
    },
    captura: 'inicio.png',
    fundo: 'escuro',
    composicao: 'abertura',
  },
  {
    id: 'aulas',
    estado: 'rascunho',
    textos: {
      pt: { frase: 'Marca a tua aula em *segundos*', subtitulo: 'Vê os horários do centro e garante o teu lugar' },
      en: { frase: 'Book your class in *seconds*', subtitulo: "Check your center's schedule and save your spot" },
      es: { frase: 'Reserva tu clase en *segundos*', subtitulo: 'Consulta los horarios de tu centro y asegura tu plaza' },
    },
    captura: 'aulas.png',
    fundo: 'lima',
    composicao: 'centrado',
  },
  {
    id: 'treino',
    estado: 'rascunho',
    textos: {
      pt: { frase: 'O teu treino, *exercício* a exercício', subtitulo: 'Séries, repetições e vídeos sempre contigo' },
      en: { frase: 'Your workout, *exercise* by exercise', subtitulo: 'Sets, reps and videos always with you' },
      es: { frase: 'Tu entrenamiento, *ejercicio* a ejercicio', subtitulo: 'Series, repeticiones y vídeos siempre contigo' },
    },
    captura: 'treino.png',
    fundo: 'escuro',
    composicao: 'inclinado',
  },
  {
    id: 'alimentacao',
    estado: 'rascunho',
    textos: {
      pt: { frase: 'A tua alimentação, *planeada*', subtitulo: 'O plano que o teu centro preparou, refeição a refeição' },
      en: { frase: 'Your nutrition, *planned*', subtitulo: 'The plan your center prepared, meal by meal' },
      es: { frase: 'Tu alimentación, *planificada*', subtitulo: 'El plan que ha preparado tu centro, comida a comida' },
    },
    captura: 'alimentacao.png',
    fundo: 'claro',
    composicao: 'centrado',
  },
  {
    id: 'avaliacao',
    estado: 'rascunho',
    textos: {
      pt: { frase: 'Vê a tua *evolução*', subtitulo: 'As tuas avaliações físicas, umas ao lado das outras' },
      en: { frase: 'See your *progress*', subtitulo: 'Your body assessments, side by side' },
      es: { frase: 'Mira tu *evolución*', subtitulo: 'Tus evaluaciones físicas, una al lado de otra' },
    },
    captura: 'avaliacao.png',
    captura2: 'avaliacao-detalhe.png',
    fundo: 'escuro',
    composicao: 'dois',
  },
  {
    id: 'feed',
    estado: 'rascunho',
    textos: {
      pt: { frase: 'Tudo o que *acontece* no centro', subtitulo: 'Novidades, eventos e desafios no feed' },
      en: { frase: 'Everything that *happens* at your center', subtitulo: 'News, events and challenges in your feed' },
      es: { frase: 'Todo lo que *pasa* en tu centro', subtitulo: 'Novedades, eventos y retos en el feed' },
    },
    captura: 'feed.png',
    fundo: 'claro',
    composicao: 'inclinado',
  },
  {
    // Era «Fala com a equipa do centro»: as conversas da conta de teste mostram centros reais, por isso
    // usa-se o assistente (BMS.Ai), que responde sobre horários, aulas, treino e pagamentos.
    id: 'assistente',
    estado: 'rascunho',
    textos: {
      pt: { frase: 'Pergunta ao *assistente* do centro', subtitulo: 'Horários, aulas, treino e pagamentos, respondidos na hora' },
      en: { frase: "Ask your center's *assistant*", subtitulo: 'Schedules, classes, training and payments, answered instantly' },
      es: { frase: 'Pregunta al *asistente* de tu centro', subtitulo: 'Horarios, clases, entrenamiento y pagos, respondidos al momento' },
    },
    captura: 'assistente.png',
    fundo: 'lima',
    composicao: 'centrado',
  },
  {
    // A captura do QR foi composta: o quadro real sobre a página inicial do BMS DEMO, sem dados de outros centros.
    id: 'qr',
    estado: 'rascunho',
    textos: {
      pt: { frase: 'Lê o *QR* e entra', subtitulo: 'Aponta a câmara ao código do centro e está feito' },
      en: { frase: 'Scan the *QR* and walk in', subtitulo: "Point your camera at your center's code and you're in" },
      es: { frase: 'Escanea el *QR* y entra', subtitulo: 'Apunta la cámara al código de tu centro y listo' },
    },
    captura: 'qr.png',
    fundo: 'escuro',
    composicao: 'centrado',
  },
];
