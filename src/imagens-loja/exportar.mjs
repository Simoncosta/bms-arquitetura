// Exporta as imagens da loja em PNG, no tamanho exato de cada formato e em cada língua, todas de uma vez.
//
//   pnpm loja:exportar                    → todas as línguas e todos os formatos
//   pnpm loja:exportar en                 → só uma língua (pt, en, es)
//   pnpm loja:exportar android es         → só um formato numa língua (ids em marca.ts e conteudo.ts)
//   pnpm loja:exportar --zip              → no fim, junta tudo em exportadas/imagens-loja-bms.zip
//   pnpm loja:exportar --url=http://localhost:5174   → se o projeto correr noutra porta
//
// Saída: exportadas/<língua>/<formato>/01-abertura.png …
// Precisa do projeto a correr (pnpm dev) e do Google Chrome instalado. Usa o Chrome em modo sem janela para
// fotografar a página ?ver=loja&imagem=…&preset=…&lingua=…: o mesmo desenho e a mesma letra do ecrã.
// O Chrome grava PNG sem canal alfa, como a Apple e a Google exigem; no fim confirma-se cada ficheiro.

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { IMAGENS, LINGUAS } from './conteudo.ts';
import { PRESETS } from './marca.ts';
import { encontrarChrome, fotografar, lerPng } from './chrome.mjs';

const AQUI = dirname(fileURLToPath(import.meta.url));
const SAIDA = join(AQUI, 'exportadas');
const EM_SIMULTANEO = 3;

const args = process.argv.slice(2);
const base = (args.find((a) => a.startsWith('--url='))?.slice(6) ?? 'http://localhost:5173').replace(/\/$/, '');
const fazerZip = args.includes('--zip');
const pedidos = args.filter((a) => !a.startsWith('--'));
const desconhecidos = pedidos.filter((a) => !PRESETS.some((p) => p.id === a) && !LINGUAS.some((l) => l.id === a));
if (desconhecidos.length) {
  sair(`Não conheço: ${desconhecidos.join(', ')}. Formatos: ${PRESETS.map((p) => p.id).join(', ')}. Línguas: ${LINGUAS.map((l) => l.id).join(', ')}.`);
}
const presetsPedidos = PRESETS.filter((p) => pedidos.includes(p.id));
const linguasPedidas = LINGUAS.filter((l) => pedidos.includes(l.id));
const presets = presetsPedidos.length ? presetsPedidos : PRESETS;
const linguas = linguasPedidas.length ? linguasPedidas : LINGUAS;

function sair(msg) {
  console.error(`\n✖ ${msg}\n`);
  process.exit(1);
}

const chrome = encontrarChrome();
if (!chrome) sair('Não encontrei o Google Chrome. Instala-o ou indica o caminho em CHROME=/caminho/para/o/chrome.');

try {
  const r = await fetch(`${base}/?ver=loja`);
  if (!r.ok) throw new Error(String(r.status));
} catch {
  sair(`O projeto não está a responder em ${base}. Corre primeiro «pnpm dev» noutro terminal.`);
}

const problemas = [];
console.log(`\nA exportar ${IMAGENS.length} imagens × ${presets.length} formatos × ${linguas.length} línguas a partir de ${base}\n`);

for (const lingua of linguas) {
  for (const preset of presets) {
    const pasta = join(SAIDA, lingua.id, preset.id);
    // A pasta de cada língua e formato é só deste script: limpa-se para não ficarem imagens que saíram da série.
    if (existsSync(pasta)) for (const f of readdirSync(pasta)) if (f.endsWith('.png')) rmSync(join(pasta, f));
    mkdirSync(pasta, { recursive: true });

    console.log(`${lingua.nome} · ${preset.nome} · ${preset.loja} · ${preset.largura}×${preset.altura}`);
    const tarefas = IMAGENS.map((entrada, i) => ({ entrada, ficheiro: join(pasta, `${String(i + 1).padStart(2, '0')}-${entrada.id}.png`) }));
    for (let i = 0; i < tarefas.length; i += EM_SIMULTANEO) {
      await Promise.all(
        tarefas.slice(i, i + EM_SIMULTANEO).map(({ entrada, ficheiro }) =>
          fotografar(chrome, `${base}/?ver=loja&imagem=${encodeURIComponent(entrada.id)}&preset=${preset.id}&lingua=${lingua.id}`, preset.largura, preset.altura, ficheiro),
        ),
      );
    }
    for (const { entrada, ficheiro } of tarefas) {
      if (!existsSync(ficheiro)) {
        problemas.push(`${relative(AQUI, ficheiro)}: o Chrome não gravou o ficheiro`);
        console.log(`  ✖ ${entrada.id}`);
        continue;
      }
      const png = lerPng(ficheiro);
      const certo = png.largura === preset.largura && png.altura === preset.altura && !png.alfa;
      if (!certo) problemas.push(`${relative(AQUI, ficheiro)}: ${png.largura}×${png.altura}${png.alfa ? ', com alfa' : ''}`);
      console.log(`  ${certo ? '✓' : '✖'} ${relative(AQUI, ficheiro)}  ${png.largura}×${png.altura}${png.alfa ? ' (com alfa!)' : ''}`);
    }
    console.log('');
  }
}

if (problemas.length) sair(`Há ficheiros por corrigir:\n  ${problemas.join('\n  ')}`);

if (fazerZip) {
  const zip = join(SAIDA, 'imagens-loja-bms.zip');
  rmSync(zip, { force: true });
  const r = spawnSync('zip', ['-rq', 'imagens-loja-bms.zip', ...LINGUAS.map((l) => l.id).filter((id) => existsSync(join(SAIDA, id)))], { cwd: SAIDA });
  if (r.status !== 0) sair('Não consegui criar o zip (o comando «zip» existe neste computador?).');
  console.log(`✓ Zip: ${relative(process.cwd(), zip)}`);
}
console.log(`✓ Pronto. Os PNG estão em ${relative(process.cwd(), SAIDA)}/<língua>/<formato>/\n`);
