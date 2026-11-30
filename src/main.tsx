import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionGlobalConfig } from 'motion/react';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@xyflow/react/dist/style.css';
import './styles.css';
import { Deck } from './Deck.tsx';
import { Apresentador } from './Apresentador.tsx';
import { Inicio } from './Inicio.tsx';
import { MenuLateral } from './MenuLateral.tsx';
import { Mapa } from './cerebro/Mapa.tsx';
import { ApresentadorDoCerebro } from './cerebro/Apresentador.tsx';
import { Obra, ApresentadorDaObra } from './obra/Obra.tsx';
import { ImagensLoja } from './imagens-loja/ImagensLoja.tsx';
import { AntesDepois } from './antes-depois/AntesDepois.tsx';

const params = new URLSearchParams(window.location.search);
const ver = params.get('ver');

// ?estatico=1 mostra cada slide já no estado final, sem animações (para rever ou imprimir).
if (params.has('estatico')) MotionGlobalConfig.skipAnimations = true;

// Três apresentações num só projeto:
//   ?ver=arquitetura → os slides da arquitetura (os endereços antigos, #5 e ?s=5, continuam a abri-los)
//   ?ver=cerebro     → o mapa do cérebro
//   ?ver=obra        → A Obra: onde estamos e para onde vamos
//   ?ver=loja        → as imagens da App Store e da Google Play (não é uma apresentação; ver src/imagens-loja)
//   ?ver=antes-depois → os marcos da nova BMS lado a lado: site, loja e app (ver src/antes-depois)
//   sem nada         → o ecrã de entrada, para escolher
// Com &apresentador=1, a janela do apresentador de cada uma (tecla P).
function escolher(): ReactNode {
  if (ver === 'antes-depois') {
    return (
      <>
        <AntesDepois />
        <MenuLateral atual="antes-depois" />
      </>
    );
  }
  if (ver === 'loja') {
    // No tamanho real (&imagem=) vai sem menu: é o que o exportar.mjs fotografa.
    if (params.has('imagem')) return <ImagensLoja />;
    return (
      <>
        <ImagensLoja />
        <MenuLateral atual="loja" />
      </>
    );
  }
  if (ver === 'obra') {
    if (params.has('apresentador')) return <ApresentadorDaObra />;
    return (
      <>
        <Obra />
        <MenuLateral atual="obra" />
      </>
    );
  }
  if (ver === 'cerebro') {
    if (params.has('apresentador')) return <ApresentadorDoCerebro />;
    return (
      <>
        <Mapa />
        <MenuLateral atual="cerebro" />
      </>
    );
  }
  const enderecoAntigo = params.has('s') || window.location.hash !== '';
  if (ver === 'arquitetura' || params.has('apresentador') || enderecoAntigo) {
    if (params.has('apresentador')) return <Apresentador />;
    return (
      <>
        <Deck />
        <MenuLateral atual="arquitetura" />
      </>
    );
  }
  return <Inicio />;
}

createRoot(document.getElementById('root')!).render(<StrictMode>{escolher()}</StrictMode>);
