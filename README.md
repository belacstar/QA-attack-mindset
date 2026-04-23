# QA Attack Mindset

Site educativo, responsivo e em Português do Brasil sobre pentest aplicado ao QA em sistemas web com dados financeiros e sensíveis.

## Stack

- React + Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- Firebase Hosting

## Rodar localmente

Pré-requisitos:

- Node.js 20+
- npm

Comandos:

```bash
npm install
npm run dev
```

Abra o endereço exibido pelo Vite no navegador. Em geral será `http://localhost:5173`.

## Build de produção

```bash
npm run build
npm run preview
```

O build final é gerado em `dist/`.

## Deploy no Firebase Hosting

Se ainda não tiver o Firebase CLI:

```bash
npm install -g firebase-tools
firebase login
```

Inicialize o hosting apontando para `dist` e marcando a aplicação como SPA:

```bash
firebase init hosting
```

Depois publique:

```bash
npm run build
firebase deploy --only hosting
```

Também existe um atalho no projeto:

```bash
npm run deploy
```

## Estrutura

```text
src/
  assets/
  components/
  data/
  pages/
  App.jsx
  main.jsx
```

## Observações

- O projeto funciona somente no front-end nesta fase.
- A configuração de hosting já está pronta em `firebase.json`.
- O documento-base do projeto está em `AGENTS.md`.
