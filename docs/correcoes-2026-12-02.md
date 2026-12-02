# Revisão técnica — 02/12/2026

Revisão da cópia ZIP fornecida. O projeto original e o repositório remoto não foram alterados.

## Correções

- `src/main.jsx`: removido import duplicado de `aplicarTema` e `temaInicial` e a segunda chamada de inicialização do tema.
- `src/utils/tema.js`: removida a segunda declaração de `temaInicial`, preservando a implementação que usa `sistemaEscuro`.
- `src/components/Icone.jsx`: removido bloco incompleto e duplicado de `sol`/`lua`, mantendo os dois ícones completos, `filtro` e `seta_baixo`.
- `src/App.jsx`, `src/components/TrocaTema.jsx` (removido) e `src/styles/app.css`: retirado o botão global redundante. Foi escolhido manter os botões `BotaoTema` existentes nas páginas e no layout, todos ligados ao `TemaProvider`.
- `src/services/storage.js`: retirada a segunda gravação do tema fora do try/catch; leitura de notificações tolera valor nulo; devolução repetida deixa de alterar o horário de entrega.
- `src/pages/secretaria/Comprovante.jsx`: exige pedido aprovado, além de achado devolvido, impedindo a emissão para um pedido recusado por acesso direto à rota.
- `src/pages/secretaria/FormularioAchado.jsx`: bloqueia envio e seleção de outra foto durante o processamento e atualiza campos usando o estado anterior, evitando perda de mudanças feitas enquanto a foto é processada. Foto continua opcional.
- `prototipo/html/*.html`: ajustados caminhos de CSS, imagens e JavaScript para `../`, preservando as duas cópias do protótipo.
- `scripts/testar-storage.mjs`: novos testes independentes das dependências npm, com armazenamento simulado em memória (Node 22.15+).

## Verificação

- Análise estática de 75 arquivos JS/JSX existentes (src, prototipo/js e vite.config.js), com parser TypeScript disponível no ambiente: zero erros de sintaxe e zero erros nas categorias selecionadas de declarações duplicadas/exportações. Não equivale ao build nem ao lint.
- `node --test scripts/testar-storage.mjs`: nove testes passaram. Testam dados de exemplo, duplicidade de pedido, concorrência sequencial de pedidos, recusa, devolução, exclusão, numeração, tema, leitura de notificações e sessão.
- `npm ci` falhou: dependências indisponíveis no cache e acesso ao registro npm bloqueado (EAI_AGAIN). Build, lint, suíte Vitest original e teste visual não foram executados. Nenhuma versão de dependência foi alterada.

## Validação na máquina do grupo

1. Extrair o ZIP em outra pasta; não sobrescrever o projeto de trabalho antes de revisar as diferenças.
2. Executar `npm ci`, `npm run build`, `npm run lint`, `npm test`, `npm run dev`.
3. Validar tema claro/escuro nas páginas, login do aluno e secretaria em abas diferentes, pesquisa e filtros, pedido e aprovação, recusa concorrente, retirada e comprovante. Abrir a URL do comprovante de pedido recusado para conferir o bloqueio.
4. Revisar os arquivos com a equipe e integrar pela branch de trabalho e PR para develop.

## Limitações mantidas

A aplicação é uma demonstração frontend: localStorage guarda contas, senhas em texto e detalhe oculto, e sessionStorage guarda sessão. Não há autenticação real ou sincronização entre dispositivos. Operações que escrevem em mais de uma chave do localStorage não são transações atômicas e podem falhar parcialmente, especialmente quando o armazenamento está cheio; abas simultâneas também podem disputar gravações. Essas limitações exigem revisão arquitetural para produção. Não foram introduzidos backend ou banco de dados, nem alterados os requisitos do projeto.
