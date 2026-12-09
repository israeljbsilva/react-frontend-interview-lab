# React Frontend Interview Lab

Laboratório executável para estudar as três vagas frontend da VAAS e revisar os conceitos do guia `guia-estudo-fullstack-python-react.pdf`.

O projeto mostra uma plataforma mínima de configuração e observação de agentes de IA. O objetivo não é reproduzir a plataforma real, e sim concentrar exemplos didáticos executáveis:

- DOM, HTML semântico, eventos e one-way binding;
- React + TypeScript/TSX, hooks, composição e roteamento;
- TanStack Query para estado de servidor/cache;
- React Hook Form + Zod para formulários e validação;
- Zustand para estado global pequeno de UI;
- REST, schemas em runtime, idempotency key;
- streaming de execução por SSE, estados parciais e cancelamento;
- timeline de tool calls, evidências e aprovação humana;
- design system didático, acessibilidade e responsividade;
- arquitetura de frontend e equivalentes Angular em comentários;
- FastAPI com mocks e rotas para simular backend.
- Vite/Rollup com tree shaking, minificação, manual chunks e lazy routes;
- página prática de Web Vitals, lista grande, imagem lazy e CDN/cache;
- configuração de publicação com Nginx e Docker multi-stage.
- guia de estudo interno em `/guide`, com explicação React/Angular e links contextuais.
- cada tópico possui conceitos detalhados, perguntas com respostas e um exercício integrado com arquivo/linhas.
- a seção React possui um Hooks Lab com exemplos independentes de useState, useEffect, useMemo, useCallback, useRef, useReducer, useContext, useId, useTransition/useDeferredValue e custom hook.

## Executar

### Frontend

```bash
npm install
npm run dev -- --port 5174
```

Acesse `http://localhost:5174` para abrir diretamente o guia interno. Os exemplos práticos ficam em `http://localhost:5174/examples`.

### Backend

Em outro terminal:

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
python -m uvicorn backend.main:app --reload --port 8000
```

O Vite faz proxy de `/api` para `http://localhost:8000`.

### Testes e build

```bash
npm test
npm run build
```

## Roteiro dentro da aplicação

Abra o guia inicial. À esquerda, os módulos seguem a sequência de fundamentos, navegação e dados, produto interativo, entrega e comparação com Angular. O índice “Aulas deste módulo” abre cada aula com um clique. No computador, fica à direita do conteúdo; no celular, aparece acima da aula. Em **Código**, o caminho e a linha vêm do arquivo executado.

Em **Rotas e navegação**, abra o laboratório de pedidos, selecione **Somente pagos**, abra o pedido 102 e recarregue a página. Voltar no navegador recupera o filtro. O laboratório usa TanStack Router sob `/routing`; a navegação geral usa React Router.

Os exemplos de estoque com TanStack Query e tRPC, Radix e Tailwind, React Flow, CodeMirror, Yjs e Lingui funcionam com dados locais. As aulas de agentes usam o FastAPI. A sala de colaboração simula duas réplicas na mesma aba.

Para rodar as jornadas de navegador com Google Chrome instalado, mantenha o FastAPI na porta 8000 e o frontend na porta 5174 e execute `npm run test:e2e`. Use `LAB_URL` se o servidor estiver em outra porta. Com Bun instalado, `bun test quality/layers.test.ts` executa o exercício de fronteiras de importação.

## Estudar o build e a publicação

```bash
npm run build
find dist/assets -maxdepth 1 -type f
```

Você verá chunks separados para React, dados, formulários e rotas lazy. O Vite/Rollup remove exports não utilizados (tree shaking), minifica JavaScript/CSS e cria nomes com hash. O `nginx.conf` aplica `Cache-Control` longo aos assets hashados e `no-cache` ao `index.html`, enquanto um CDN pode distribuir os arquivos geograficamente. O `Dockerfile` demonstra o build multi-stage.

## Limites didáticos

O backend usa memória para permanecer simples. Em produção, o estado de execução deveria estar em banco/Redis, eventos deveriam ser duráveis e o streaming teria cursor/replay. A implementação deliberadamente prioriza clareza para estudo, mas os comentários registram como evoluir para produção.
