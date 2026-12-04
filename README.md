# voltAqui

> Se é seu, merece voltar.

O voltAqui é um sistema de achados e perdidos para escolas. A ideia surgiu de uma coisa que todo mundo já viu acontecer: alguém esquece uma garrafa, um casaco ou um fone, o objeto vai parar numa caixa na secretaria e fica lá esquecido. Quem perdeu nem sabe que ele está lá, e quando alguém aparece para buscar, ninguém confere se é mesmo o dono.

Com o voltAqui, a secretaria cadastra o que foi encontrado, o aluno procura pelo celular e pede a devolução. Para provar que o objeto é dele, o aluno precisa descrever um detalhe que só o dono saberia.

Este é o nosso projeto final do 2º semestre do curso de Desenvolvimento de Sistemas do SENAI.

- **Site:** https://trabalho-final-voltaqui.vercel.app
- **Protótipo no Figma:** [Voltaqui: Design System e Telas](https://www.figma.com/design/9VvQYqwe6htzgoCILIAoR3/Voltaqui-%E2%80%94-Design-System-e-Telas)

## Para quem é

- **Secretaria da escola:** quem recebe os objetos perdidos e precisa organizar, devolver e saber o que está parado há muito tempo.
- **Alunos:** quem perdeu alguma coisa e quer saber se ela foi encontrada sem precisar ir até a secretaria toda hora.

## Como funciona

1. A secretaria cadastra o achado com categoria, local, data, uma descrição e um **detalhe oculto**, que o aluno não vê (por exemplo: "adesivo de banda na base").
2. O aluno encontra o objeto na lista e pede a devolução, contando um detalhe dele.
3. A secretaria compara o que o aluno escreveu com o detalhe oculto e aprova ou recusa o pedido.
4. O aluno busca o objeto na secretaria, e o achado é marcado como devolvido.

Cada achado ganha um número (tipo Nº 0158) e uma etiqueta para imprimir e prender no objeto.

## Funcionalidades

**Secretaria**
- Cadastrar, editar e excluir achados, com validação dos campos e foto opcional
- Analisar pedidos com uma pontuação de semelhança entre o que o aluno escreveu e o detalhe oculto
- Painel com os números gerais, pedidos esperando, lugares onde mais se perde coisa e itens parados há mais tempo
- Etiqueta do achado e comprovante de devolução para imprimir ou salvar em PDF

**Aluno**
- Buscar achados por texto (sem se preocupar com acento) e por categoria
- "Perdeu algo?": diz o que perdeu, onde e quando, e vê primeiro os achados mais parecidos
- Pedir a devolução e acompanhar o status dos pedidos
- Notificação quando a secretaria responde

**Geral**
- Login separado para aluno e secretaria, e cadastro de aluno com o código da escola
- Modo escuro, que fica salvo
- Funciona no computador, no tablet e no celular
- Os dados continuam lá mesmo depois de atualizar a página

## Tecnologias

- React 19 e JavaScript (ES6+)
- React Router para as páginas
- Vite
- HTML e CSS puro, sem framework de CSS
- localStorage para salvar os dados
- [BrasilAPI](https://brasilapi.com.br) (gratuita, sem chave) para os feriados nacionais, usados na contagem de dias letivos que um achado está na secretaria. Se a API não responder, o app conta só os fins de semana e continua funcionando.
- Matter.js para a etiqueta que balança na tela de login
- Motion para as animações da página inicial
- Vitest e Oxlint para testes e para conferir o código
- Figma, Git, GitHub e GitHub Projects

## Como rodar o projeto

Você vai precisar do [Node.js](https://nodejs.org) 22.12 ou mais novo.

```bash
git clone https://github.com/giovanniprando/trabalho-final-Voltaqui.git
cd trabalho-final-Voltaqui
npm install
npm run dev
```

Depois é só abrir http://localhost:5173 no navegador.

Outros comandos úteis:

```bash
npm run build     # gera a versão final na pasta dist/
npm run preview   # abre a versão final
npm run lint      # confere o código
npm test          # roda os testes
```

## Contas para testar

A senha de todas é `123456`. Na tela de login também tem um botão **"Contas de teste"** que entra direto.

| Perfil | E-mail |
|---|---|
| Secretaria | secretaria@senai.br |
| Aluno | ana@aluno.senai.br |
| Aluno | bruno@aluno.senai.br |

O sistema já começa com alguns achados e pedidos de exemplo. Se quiser voltar ao começo, use o botão **"Restaurar dados de exemplo"** no fim do painel da secretaria: ele volta tudo ao original (achados, pedidos, contas de aluno criadas, notificações e numeração).

Dica para apresentar: abra a secretaria numa aba e o aluno em outra. O que muda em uma aparece na outra.

## Organização das pastas

```
src/
├── components/   componentes reutilizáveis (botões, campos, modal, menu...)
├── context/      login, dados e avisos compartilhados entre as telas
├── data/         categorias, locais, escolas, contas e dados de exemplo
├── hooks/        hooks próprios
├── lib/          física da etiqueta (Matter.js)
├── pages/        telas públicas, do aluno e da secretaria
├── services/     storage.js (dados no navegador) e feriados.js (BrasilAPI)
├── styles/       CSS de cada tela e dos componentes
└── utils/        validações, datas, busca, semelhança e testes
public/           imagens e fontes
```

## Testes

Testamos o sistema no Chrome, no computador e no tamanho de celular: login, cadastro, busca, filtros, pedidos, aprovação, recusa, devolução, impressão da etiqueta e do comprovante, modo escuro e o que acontece quando a página é atualizada. Também rodamos o Lighthouse e o axe para conferir desempenho e acessibilidade.

Além disso, o `npm test` roda 17 testes automáticos das funções de datas, busca, semelhança, ordenação e validação.

## Limitações

Como o projeto não tem servidor, existem algumas limitações que a gente conhece:

- Os dados ficam só no navegador de quem está usando. O que a secretaria cadastra no computador dela não aparece no celular do aluno.
- As senhas ficam salvas sem criptografia.
- Quem souber usar o DevTools consegue ver e mudar os dados.

Para usar de verdade numa escola, o próximo passo seria criar um servidor com banco de dados e um login de verdade.

## Como a gente se organizou

- **Kanban** no GitHub Projects, com as colunas A fazer, Em andamento, Em revisão e Concluído.
- **Branches:** `main` com a versão estável, `develop` para juntar as funcionalidades e branches de trabalho para cada parte. Tudo entrou por Pull Request.
- **Caminho:** primeiro desenhamos as telas no Figma, depois montamos em HTML e CSS e, por fim, passamos tudo para React.

## Equipe

- [Giovanni Sacco Prando](https://github.com/giovanniprando)
- [Danilo Gomes Silva](https://github.com/DGSbr)
- [Renan Alves Ferreira Silva](https://github.com/RenanAlvesFS)

Orientação: prof. Johnny Braga de Oliveira, SENAI.
