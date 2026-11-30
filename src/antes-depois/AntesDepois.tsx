// Opção 5 · Antes e depois. Os marcos da nova BMS (site, loja, app) com uma cortina para arrastar entre o
// antes e o depois, e a lista do que muda. O conteúdo está todo em marcos.ts.
//
//   ?ver=antes-depois            → o primeiro marco
//   ?ver=antes-depois&marco=site → um marco em particular
// Teclas: ← → mudam de marco · 1 2 3 mudam de vista.

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import { ChevronsLeftRight, ImageOff } from 'lucide-react';
import { MARCOS, type Marco, type Vista } from './marcos.ts';
import { IMAGENS } from '../imagens-loja/conteudo.ts';
import { PRESETS } from '../imagens-loja/marca.ts';
import { Imagem } from '../imagens-loja/Imagem.tsx';
import './antes-depois.css';

const ESTADOS: Record<Marco['estado'], string> = { 'no-ar': 'No ar', pronto: 'Pronto', 'a-caminho': 'A caminho' };

/** A imagem, ou um ecrã de espera com o nome do ficheiro que ainda falta. */
function ImagemOuEspera({ src, rotulo, onFalta }: { src: string; rotulo: string; onFalta?: () => void }) {
  const [falta, setFalta] = useState(false);
  useEffect(() => setFalta(false), [src]);
  if (falta)
    return (
      <div className="ad-espera">
        <ImageOff size={34} strokeWidth={1.6} />
        <strong>{rotulo} a chegar</strong>
        <code>public{src}</code>
      </div>
    );
  return (
    <img
      src={src}
      alt={rotulo}
      draggable={false}
      onError={() => {
        setFalta(true);
        onFalta?.();
      }}
    />
  );
}

/** A cortina: arrasta-se a pega (ou carrega-se em qualquer ponto) para ver mais do antes ou do depois. */
function Cortina({ vista }: { vista: Vista }) {
  const pos = useMotionValue(50);
  const recorte = useTransform(pos, (v) => `inset(0 0 0 ${v}%)`);
  const esquerda = useTransform(pos, (v) => `${v}%`);
  const caixa = useRef<HTMLDivElement>(null);

  // Ao abrir, a cortina mostra-se a mexer uma vez, para se perceber que se arrasta.
  useEffect(() => {
    pos.set(50);
    const c = animate(pos, [50, 22, 78, 50], { duration: 2.6, ease: 'easeInOut', delay: 0.3 });
    return () => c.stop();
  }, [vista, pos]);

  const mover = (x: number) => {
    const r = caixa.current?.getBoundingClientRect();
    if (r) pos.set(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={caixa}
      className={`ad-cortina ad-${vista.formato}`}
      onPointerDown={(e) => {
        pos.stop();
        e.currentTarget.setPointerCapture(e.pointerId);
        mover(e.clientX);
      }}
      onPointerMove={(e) => e.buttons && mover(e.clientX)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') e.stopPropagation();
        if (e.key === 'ArrowLeft') pos.set(Math.max(0, pos.get() - 5));
        if (e.key === 'ArrowRight') pos.set(Math.min(100, pos.get() + 5));
      }}
      tabIndex={0}
      role="slider"
      aria-label="Antes e depois"
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <ImagemOuEspera src={vista.antes} rotulo="O antes" />
      <motion.div className="ad-cortina-depois" style={{ clipPath: recorte }}>
        <ImagemOuEspera src={vista.depois} rotulo="O depois" />
      </motion.div>
      <motion.div className="ad-cortina-linha" style={{ left: esquerda }}>
        <span className="ad-cortina-pega">
          <ChevronsLeftRight size={22} strokeWidth={2.4} />
        </span>
      </motion.div>
      <span className="ad-chip antes">Antes</span>
      <span className="ad-chip depois">Depois</span>
    </div>
  );
}

/** A página inteira dos dois lados, a deslocar juntas na mesma proporção. */
function LadoALado({ vista, depois }: { vista: Vista; depois?: ReactNode }) {
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const aMexer = useRef<HTMLDivElement | null>(null);

  const sincronizar = (de: HTMLDivElement | null, para: HTMLDivElement | null) => {
    if (!de || !para || (aMexer.current && aMexer.current !== de)) return;
    aMexer.current = de;
    const fracao = de.scrollTop / Math.max(1, de.scrollHeight - de.clientHeight);
    para.scrollTop = fracao * (para.scrollHeight - para.clientHeight);
    requestAnimationFrame(() => (aMexer.current = null));
  };

  return (
    <div className={`ad-lado ad-${vista.formato}`}>
      <figure>
        <span className="ad-chip antes">Antes</span>
        <div ref={a} className="ad-rolo" onScroll={() => sincronizar(a.current, b.current)}>
          <ImagemOuEspera src={vista.antes} rotulo="O antes" />
        </div>
      </figure>
      <figure>
        <span className="ad-chip depois">Depois</span>
        <div ref={b} className="ad-rolo" onScroll={() => sincronizar(b.current, a.current)}>
          {depois ?? <ImagemOuEspera src={vista.depois} rotulo="O depois" />}
        </div>
      </figure>
    </div>
  );
}

/** Enquanto a foto da loja nova não chega: as imagens novas, reduzidas, uma ao lado da outra. */
function SerieDaLoja() {
  const preset = PRESETS[0];
  const altura = 280;
  const escala = altura / preset.altura;
  return (
    <div className="ad-serie">
      {IMAGENS.map((entrada) => (
        <div key={entrada.id} className="ad-serie-item" style={{ width: preset.largura * escala, height: altura }}>
          <div style={{ transform: `scale(${escala})`, transformOrigin: '0 0' }}>
            <Imagem entrada={entrada} preset={preset} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** A loja: o antes é uma foto da ficha; o depois é a foto da ficha nova ou, até lá, a série nova. */
function VistaDaLoja({ vista }: { vista: Vista }) {
  const [semDepois, setSemDepois] = useState(false);
  return (
    <div className="ad-loja">
      <figure className="ad-loja-antes">
        <span className="ad-chip antes">Antes</span>
        <div className="ad-loja-foto">
          <ImagemOuEspera src={vista.antes} rotulo="A loja de hoje" />
        </div>
      </figure>
      <figure className="ad-loja-depois">
        <span className="ad-chip depois">Depois{semDepois ? ' · as imagens novas' : ''}</span>
        {semDepois ? (
          <SerieDaLoja />
        ) : (
          <div className="ad-loja-foto">
            <ImagemOuEspera src={vista.depois} rotulo="A loja nova" onFalta={() => setSemDepois(true)} />
          </div>
        )}
      </figure>
    </div>
  );
}

function Visor({ vista }: { vista: Vista }) {
  if (vista.depoisProvisorio === 'serie-da-loja') return <VistaDaLoja vista={vista} />;
  if (vista.formato === 'pagina') return <LadoALado vista={vista} />;
  return <Cortina vista={vista} />;
}

function marcoDoEndereco(): number {
  const id = new URLSearchParams(window.location.search).get('marco');
  return Math.max(0, MARCOS.findIndex((m) => m.id === id));
}

export function AntesDepois() {
  const [indice, setIndice] = useState(marcoDoEndereco);
  const [vistaId, setVistaId] = useState(MARCOS[indice].vistas[0].id);
  const marco = MARCOS[indice];
  const vista = marco.vistas.find((v) => v.id === vistaId) ?? marco.vistas[0];

  const irPara = (i: number) => {
    const n = (i + MARCOS.length) % MARCOS.length;
    setIndice(n);
    setVistaId(MARCOS[n].vistas[0].id);
  };

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('marco', marco.id);
    window.history.replaceState(null, '', url);
  }, [marco.id]);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight') irPara(indice + 1);
      if (e.key === 'ArrowLeft') irPara(indice - 1);
      const n = Number(e.key);
      if (n >= 1 && n <= marco.vistas.length) setVistaId(marco.vistas[n - 1].id);
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  });

  return (
    <div className="ad-pagina">
      <header className="ad-topo">
        <img src="/logos/Logotipo_BMS_Branco.svg" alt="BMS" className="ad-logo" />
        <div>
          <h1>Antes e depois</h1>
          <p>Os marcos da nova BMS, lado a lado.</p>
        </div>
      </header>

      <div className="ad-corpo">
        <nav className="ad-marcos" aria-label="Marcos">
          {MARCOS.map((m, i) => (
            <button key={m.id} className={i === indice ? 'ativo' : ''} onClick={() => irPara(i)}>
              <span className="ad-marco-kicker">{m.kicker}</span>
              <strong>{m.titulo}</strong>
              <span className={`ad-estado ${m.estado}`}>{ESTADOS[m.estado]}</span>
            </button>
          ))}
          <span className="ad-dica">← → muda de marco</span>
        </nav>

        <main className="ad-centro">
          <div className="ad-centro-topo">
            <div>
              <span className="ad-kicker">{marco.kicker}</span>
              <h2>{marco.titulo}</h2>
              <p>{marco.resumo}</p>
            </div>
            {marco.vistas.length > 1 && (
              <div className="ad-vistas" role="tablist">
                {marco.vistas.map((v) => (
                  <button key={v.id} role="tab" aria-selected={v.id === vista.id} className={v.id === vista.id ? 'ativo' : ''} onClick={() => setVistaId(v.id)}>
                    {v.nome}
                  </button>
                ))}
              </div>
            )}
          </div>
          <motion.div key={`${marco.id}-${vista.id}`} className="ad-visor" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <Visor vista={vista} />
          </motion.div>
        </main>

        <aside className="ad-muda">
          <h3>O que muda</h3>
          <ul>
            {marco.oQueMuda.map((t, i) => (
              <motion.li key={`${marco.id}-${i}`} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.06 }}>
                {t}
              </motion.li>
            ))}
          </ul>
          {marco.nota && <p className="ad-nota">{marco.nota}</p>}
        </aside>
      </div>
    </div>
  );
}
