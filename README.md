# Projeto de Lista de Tarefas com Angular

Este projeto e uma aplicacao web de lista de tarefas desenvolvida com Angular 21. A proposta e oferecer uma interface moderna para cadastrar, acompanhar, concluir e remover atividades do dia a dia de forma simples e visualmente agradavel.

O app foi construido com componentes standalone, template HTML declarativo, estilizacao customizada em CSS e suporte a SSR (Server-Side Rendering) com Angular SSR e Express. Apesar de ser um projeto pequeno, ele ja demonstra uma base organizada para evoluir com novas funcionalidades.

## Visao Geral

A aplicacao permite que o usuario:

- adicione novas tarefas
- visualize o total de tarefas cadastradas
- acompanhe quantas tarefas estao pendentes
- acompanhe quantas tarefas foram concluidas
- marque tarefas como concluidas ou volte uma tarefa para o estado anterior
- remova tarefas da lista
- veja um estado vazio quando ainda nao houver itens cadastrados

O layout foi pensado para transmitir uma aparencia mais premium, com cards de estatistica, fundo com gradientes, blocos com efeito de profundidade e melhor responsividade para telas menores.

## Tecnologias Utilizadas

- Angular 21
- TypeScript
- HTML
- CSS
- Angular Forms com `ngModel`
- Angular SSR
- Express
- Vitest
- Node.js
- npm

## Objetivo do Projeto

O objetivo principal deste projeto e servir como uma aplicacao de organizacao pessoal simples, mas ao mesmo tempo funcionar como base de estudo para:

- estrutura de projetos Angular modernos
- uso de componentes standalone
- bindings de dados no template
- manipulacao de listas e estados em TypeScript
- estilizacao de interfaces com CSS puro
- preparacao de build com renderizacao no servidor

## Como a Aplicacao Funciona

Toda a logica principal da interface esta concentrada no componente raiz da aplicacao.

O usuario digita uma tarefa no campo de entrada e pode:

1. clicar no botao `Adicionar`
2. pressionar `Enter`

Quando isso acontece, o metodo `adicionarTarefa()` e executado. Esse metodo valida se o texto nao esta vazio. Se o campo estiver em branco, o sistema exibe um `alert` pedindo uma tarefa valida. Se houver conteudo, a nova tarefa e inserida no topo da lista com o estado inicial `concluida: false`.

Cada tarefa e representada por um objeto com a seguinte estrutura:

```ts
{
  nome: string;
  concluida: boolean;
}
```

Depois que a tarefa entra na lista, a interface mostra:

- o nome da tarefa
- o status visual dela
- um botao para concluir ou desfazer
- um botao para remover

Ao clicar em `Concluir`, o metodo `concluirTarefa(indice)` alterna o valor booleano de `concluida`. Isso atualiza automaticamente a interface, mudando o estilo do item e os contadores de resumo.

Ao clicar em `Remover`, o metodo `removerTarefa(indice)` exclui o item do array usando `splice`.

## Funcionalidades Implementadas

### 1. Cadastro de tarefas

O usuario pode criar novas tarefas usando um campo de texto e um botao de acao principal.

### 2. Validacao basica

O sistema impede o cadastro de tarefas vazias, evitando entradas invalidas.

### 3. Ordenacao com prioridade para itens novos

As tarefas novas sao inseridas no inicio da lista com `unshift`, fazendo com que os itens mais recentes aparecam primeiro.

### 4. Controle de status

Cada tarefa pode ser marcada como concluida ou reaberta. Isso ajuda no acompanhamento do progresso.

### 5. Resumo estatistico

O topo da pagina exibe tres indicadores:

- total de tarefas
- tarefas pendentes
- tarefas concluidas

Esses valores sao calculados dinamicamente por meio de getters no componente.

### 6. Estado vazio

Quando nao existem tarefas cadastradas, a interface exibe uma mensagem orientando o usuario a criar a primeira tarefa.

### 7. Estilizacao moderna e responsiva

O projeto recebeu uma camada visual personalizada, com foco em:

- boa hierarquia tipografica
- contraste adequado
- feedback visual em interacoes
- melhor apresentacao em desktop e mobile

## Arquitetura do Projeto

O projeto segue a estrutura basica gerada pelo Angular CLI, com adaptacoes para SSR.

### Arquivos principais

#### `src/main.ts`

Arquivo de entrada da aplicacao no navegador. Ele executa o bootstrap do componente principal usando a configuracao definida em `app.config.ts`.

#### `src/main.server.ts`

Arquivo de bootstrap do lado do servidor. Ele inicializa a aplicacao para renderizacao com Angular SSR.

#### `src/server.ts`

Servidor Express responsavel por:

- servir os arquivos estaticos gerados no build
- encaminhar as demais requisicoes para o Angular SSR

Esse arquivo tambem exporta um `reqHandler`, usado pelo Angular CLI e por cenarios de integracao com ambiente server-side.

#### `src/app/app.ts`

Componente raiz da aplicacao. Ele concentra:

- o estado do campo de entrada
- o array de tarefas
- os getters para contagem
- os metodos para adicionar, concluir e remover tarefas

#### `src/app/app.html`

Template principal da interface. Define:

- secao de destaque superior
- cards de estatisticas
- formulario de entrada
- lista de tarefas
- mensagem de estado vazio

#### `src/app/app.css`

Arquivo de estilos especificos do componente principal. Controla:

- layout geral da pagina
- aparencia dos cards
- botoes
- input
- lista de tarefas
- estados visuais de tarefas concluidas
- responsividade

#### `src/styles.css`

Arquivo de estilos globais. Define:

- configuracoes base do `body`
- variaveis CSS
- fundo principal da aplicacao
- comportamento global de box model

#### `src/app/app.config.ts`

Configuracao principal da aplicacao Angular. Neste projeto, ela fornece:

- roteamento com `provideRouter`
- hidratacao no cliente com `provideClientHydration`
- tratamento global de erros no browser

#### `src/app/app.config.server.ts`

Mescla a configuracao principal com os providers especificos de renderizacao no servidor.

#### `src/app/app.routes.ts`

Arquivo de rotas do cliente. No estado atual, a aplicacao nao possui rotas adicionais e utiliza apenas o componente principal.

#### `src/app/app.routes.server.ts`

Define as rotas do lado do servidor para prerenderizacao. No momento, qualquer caminho (`**`) e tratado com `RenderMode.Prerender`.

## Estrutura de Pastas

```bash
src/
  app/
    app.config.server.ts
    app.config.ts
    app.css
    app.html
    app.routes.server.ts
    app.routes.ts
    app.spec.ts
    app.ts
  index.html
  main.server.ts
  main.ts
  server.ts
  styles.css
```

## Logica de Estado

O estado atual da aplicacao e totalmente local e mantido em memoria. Isso significa que:

- as tarefas existem apenas durante a execucao atual da pagina
- ao recarregar o navegador, a lista e perdida
- nao existe persistencia com banco de dados nem `localStorage` neste momento

Essa abordagem e adequada para um projeto inicial e facilita a compreensao da logica basica antes de evoluir para armazenamento permanente.

## Estilo e Experiencia Visual

A parte visual foi pensada para ir alem de um CRUD simples. Alguns elementos adotados:

- fundo com gradientes e profundidade
- containers com efeito semelhante a glassmorphism
- cards de estatistica com destaque numerico
- botoes com gradiente e sombra
- estados visuais diferentes para tarefas ativas e concluidas
- layout adaptado para telas menores com media queries

Essas escolhas melhoram a experiencia do usuario e deixam a aplicacao mais apresentavel como projeto de portifolio ou estudo.

## Scripts Disponiveis

Os scripts configurados no `package.json` sao:

### `npm start`

Inicia o servidor de desenvolvimento Angular.

```bash
npm start
```

### `npm run build`

Gera a build da aplicacao.

```bash
npm run build
```

### `npm run watch`

Executa o build em modo de observacao para ambiente de desenvolvimento.

```bash
npm run watch
```

### `npm test`

Executa os testes configurados no projeto.

```bash
npm test
```

### `npm run serve:ssr:projeto`

Executa a versao compilada da aplicacao com SSR via Node.js.

```bash
npm run serve:ssr:projeto
```

## Como Executar o Projeto Localmente

### 1. Instale as dependencias

```bash
npm install
```

### 2. Rode o servidor de desenvolvimento

```bash
npm start
```

### 3. Acesse no navegador

```bash
http://localhost:4200/
```

## Build e Deploy

Quando o projeto e compilado com `npm run build`, os arquivos finais sao gerados na pasta `dist/projeto`.

Como o projeto possui suporte a SSR, ele pode ser usado em cenarios onde:

- a aplicacao precisa de renderizacao no servidor
- se deseja melhor indexacao inicial
- se quer entregar HTML pronto antes da hidratacao no cliente

## Pontos Fortes do Projeto

- estrutura simples e facil de entender
- base moderna com Angular 21
- suporte a SSR
- interface visualmente trabalhada
- organizacao adequada para evolucoes futuras
- bom projeto para estudo de fundamentos e portfolio

## Limitacoes Atuais

No estado atual, o projeto ainda possui algumas limitacoes naturais de uma primeira versao:

- nao ha persistencia de dados
- nao existe edicao de tarefas
- nao ha categorias, filtros ou busca
- nao existe autenticacao
- nao ha integracao com API externa ou banco de dados

## Possiveis Evolucoes Futuras

Este projeto pode crescer facilmente com melhorias como:

- salvar tarefas no `localStorage`
- criar filtros por status
- adicionar edicao de tarefas
- incluir datas e prioridades
- separar tarefas por categorias
- integrar com backend e banco de dados
- adicionar testes mais completos
- criar multiplas paginas com Angular Router
- implementar tema claro e escuro

## Conclusao

Este projeto representa uma aplicacao de lista de tarefas moderna, simples e bem estruturada, ideal para praticar fundamentos importantes do Angular e da construcao de interfaces web.

Mesmo sendo enxuto, ele ja demonstra conceitos relevantes como:

- componentizacao
- data binding
- manipulacao de estado
- renderizacao condicional
- renderizacao em lista
- SSR
- design responsivo

Com pequenas evolucoes, ele pode se transformar em uma aplicacao mais robusta para uso real ou em uma excelente peca de portfolio.
