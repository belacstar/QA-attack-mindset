# QA Attack Mindset

## Objetivo deste arquivo

Este arquivo é a fonte de verdade do projeto e deve ser consultado sempre que houver dúvida sobre escopo, identidade visual, arquitetura, conteúdo, UX, stack ou deploy.

## Resumo do projeto

- Nome da marca: `QA Attack Mindset`
- Tagline: `Segurança também é qualidade`
- Objetivo: criar um site educativo, moderno e responsivo sobre `Pentest aplicado ao QA em sistemas web`
- Público-alvo: profissionais de QA que trabalham com sistemas web que manipulam dados financeiros e sensíveis
- Conceito central: QA não precisa ser um atacante, mas precisa entender como um atacante pensa para testar melhor, identificar falhas exploráveis e proteger o negócio
- Hospedagem: `Firebase Hosting`
- Backend: não criar backend agora
- Escopo atual: tudo deve funcionar apenas no front-end
- Idioma: `Português do Brasil`

## Stack obrigatória

- `React + Vite`
- `Tailwind CSS`
- `Framer Motion` para animações leves
- `Lucide React` para ícones
- Página única com navegação por âncoras
- Scroll suave
- Layout totalmente responsivo
- Estrutura pronta para deploy no Firebase Hosting

## Diretrizes de implementação

- Priorizar código limpo, organizado e componentizado
- Separar conteúdo estático em `src/data`
- Estruturar componentes reutilizáveis em `src/components`
- Garantir excelente experiência em mobile, tablet e desktop
- Manter visual premium, limpo e profissional
- Não exagerar em efeitos visuais
- Não usar visual infantil
- Toda a aplicação deve funcionar apenas no cliente

## Identidade visual

### Paleta

- Background principal: `#061226`
- Background secundário: `#0B1B34`
- Card/background elevado: `#102443`
- Azul principal: `#2F80ED`
- Ciano destaque: `#00C2FF`
- Amarelo alerta: `#F2C94C`
- Vermelho risco: `#EB5757`
- Verde sucesso: `#27AE60`
- Texto principal: `#F5F7FA`
- Texto secundário: `#B8C5D6`
- Bordas: `#1F3B63`

### Tipografia

- Usar `Inter` ou `Manrope`
- Visual limpo, moderno e legível

## Requisitos de UX

- Totalmente responsivo
- Menu hambúrguer no mobile
- Cards com hover
- Scroll suave
- Animações suaves com `Framer Motion`
- Excelente legibilidade
- Layout premium, limpo e profissional
- Não exagerar em efeitos
- Não usar visual infantil

## Estrutura de projeto obrigatória

```text
src/
  assets/
    images/
    icons/
    logo/
  components/
    layout/
      Navbar.jsx
      Footer.jsx
      Container.jsx
      SectionTitle.jsx
    sections/
      Hero.jsx
      WhyItMatters.jsx
      WhatIsPentest.jsx
      AttackFlow.jsx
      Vulnerabilities.jsx
      PracticalQA.jsx
      ToolsSection.jsx
      ScenarioSection.jsx
      QuizSection.jsx
      CTASection.jsx
    ui/
      Button.jsx
      Card.jsx
      Badge.jsx
      SectionBadge.jsx
      FloatingLabel.jsx
      AccordionItem.jsx
      QuizOption.jsx
  data/
    attackFlow.js
    vulnerabilities.js
    tools.js
    quiz.js
    navLinks.js
  pages/
    Home.jsx
  App.jsx
  main.jsx
```

## Seções obrigatórias da página

### 1. Navbar fixa no topo

- Logo textual: `QA Attack Mindset`
- Links: `Início`, `Pentest`, `Ataque`, `Vulnerabilidades`, `Prática QA`, `Ferramentas`, `Quiz`
- Menu hambúrguer no mobile
- Fundo com leve blur e transparência

### 2. Hero Section

- Título: `Pentest aplicado ao QA em sistemas web`
- Subtítulo: `Desenvolva uma mentalidade de atacante para identificar falhas exploráveis, testar com mais profundidade e proteger sistemas que lidam com dados sensíveis e financeiros.`
- Frase de destaque: `Segurança também é qualidade`
- Botões: `Explorar conteúdo` e `Ver vulnerabilidades`
- Labels/cards visuais: `Auth`, `IDOR`, `JWT`, `API`, `SQLi`, `Access Control`, `Sensitive Data`

### 3. Seção "Por que segurança importa para QA?"

- Subtítulo: `Um sistema pode funcionar corretamente e ainda assim estar vulnerável. Em aplicações com dados financeiros e sensíveis, isso pode significar fraude, vazamento, acesso indevido e grande impacto para o negócio.`
- Cards:
  - `Dados financeiros em risco`
  - `Testes funcionais não bastam`
  - `Falhas de autorização são críticas`
  - `Segurança também é qualidade`
- Frase obrigatória: `Fluxo funcional aprovado não garante segurança.`

### 4. Seção "O que é Pentest?"

- Texto introdutório: `Pentest, ou teste de penetração, é uma simulação controlada e autorizada de ataque com o objetivo de encontrar vulnerabilidades antes que um agente malicioso explore essas falhas.`
- Estrutura em 2 colunas

Coluna 1 — `O que é`
- teste autorizado
- simulação controlada
- identificação de vulnerabilidades exploráveis
- relatório com riscos e recomendações
- apoio à prevenção

Coluna 2 — `O que não é`
- não é ataque criminoso
- não substitui testes funcionais
- não é execução sem escopo
- não garante segurança absoluta
- não depende apenas de ferramenta

### 5. Seção "Como um ataque acontece"

- Criar timeline visual
- Desktop: horizontal
- Mobile: vertical

Etapas e descrições:

- `Reconhecimento`: `O atacante coleta informações sobre o alvo, tecnologias, endpoints, páginas expostas, mensagens de erro e possíveis pontos de entrada.`
- `Entrega`: `O ataque chega ao alvo por algum meio, como exploração de sistema, link malicioso, input vulnerável ou abuso de funcionalidade exposta.`
- `Exploração`: `A vulnerabilidade é acionada. É aqui que uma falha de autenticação, autorização ou injeção começa a gerar impacto real.`
- `Instalação`: `O atacante tenta manter acesso ou criar persistência, garantindo que o sistema continue comprometido.`
- `Persistência`: `Mesmo após logout, mudança de sessão ou tentativa de bloqueio, o invasor busca continuar com acesso.`
- `Exfiltração`: `Os dados de interesse são coletados e extraídos sem chamar atenção.`

Frase final obrigatória:

`QA não precisa executar o ataque completo. Precisa saber testar as portas que um atacante tentaria abrir.`

### 6. Seção "Vulnerabilidades que QA deve observar"

Criar 4 cards:

#### A) Falhas de autenticação

- O que é: `Problemas na validação da identidade do usuário.`
- Exemplos:
  - token que não expira
  - sessão reaproveitável após logout
  - senha fraca aceita
  - ausência de bloqueio após várias tentativas
  - reset de senha inseguro
- Como QA testa:
  - validar expiração de token
  - fazer logout e testar reutilização da sessão
  - avaliar política de senha
  - testar múltiplas tentativas de login
- Badge: `Crítico`

#### B) Falhas de autorização

- O que é: `Problemas na validação do que o usuário pode acessar ou fazer após estar autenticado.`
- Exemplos:
  - troca de ID na URL
  - acesso por URL direta
  - usuário comum acessando recurso admin
  - API retornando dados de outro cliente
  - IDOR
- Como QA testa:
  - trocar IDs em parâmetros e rotas
  - comparar acesso entre perfis
  - chamar endpoints sem a interface visível
  - validar regras no back-end
- Badge: `Alto risco`

#### C) Exposição de dados sensíveis

- O que é: `Quando o sistema retorna, exibe ou registra mais informação do que deveria.`
- Exemplos:
  - CPF exposto sem necessidade
  - token em resposta indevida
  - logs com dados críticos
  - stack trace com estrutura interna
  - API devolvendo campos demais
- Como QA testa:
  - revisar responses no DevTools e Postman
  - observar logs e mensagens de erro
  - comparar o payload com a necessidade real da tela
  - verificar mascaramento de dados
- Badge: `Comum em sistemas financeiros`

#### D) SQL Injection

- O que é: `Quando o sistema trata entradas do usuário de forma insegura e permite interferência indevida em consultas ao banco.`
- Exemplos:
  - erro SQL aparente
  - filtros e buscas vulneráveis
  - validação fraca de input
  - concatenação insegura no back-end
- Como QA testa:
  - inserir caracteres especiais em entradas
  - observar erros anormais
  - validar respostas inesperadas
  - reportar sinais de risco para análise técnica
- Badge: `Alta criticidade`

### 7. Seção "Como QA testa na prática"

- Título: `Como QA testa isso na prática`
- Subtítulo: `Não é preciso ser especialista em segurança para começar. Basta incorporar mentalidade de risco e abuso aos testes do dia a dia.`
- Itens interativos:
  - `Inspecionar respostas da API`
  - `Trocar IDs em URL e body`
  - `Testar expiração de token`
  - `Validar logout real`
  - `Inserir caracteres especiais`
  - `Comparar perfis`
  - `Observar mensagens de erro`
  - `Testar abuso de fluxo`
- Cada item deve ter um texto curto explicativo
- Frase final obrigatória: `A melhor evolução para QA é sair do ‘funciona ou não funciona’ e entrar no ‘isso pode ser explorado?’`

### 8. Seção "Frameworks e ferramentas úteis"

- Subtítulo: `Esses recursos ajudam a entender comportamento de ataque, inteligência de ameaças e investigação de artefatos suspeitos.`

Cards obrigatórios:

- `MITRE ATT&CK`
  - Resumo: `Mapa público de táticas e técnicas observadas em ataques reais. Ajuda a transformar ameaças reais em cenários de teste mais inteligentes.`
  - Link: `https://attack.mitre.org`

- `MISP`
  - Resumo: `Plataforma open source para compartilhamento e correlação de inteligência de ameaças. Útil para entender indicadores e contexto de risco.`
  - Link: `https://www.misp-project.org`

- `VirusTotal`
  - Resumo: `Serviço para analisar arquivos, URLs, domínios e IPs suspeitos, reunindo múltiplos mecanismos de detecção.`
  - Link: `https://www.virustotal.com`

- `Cisco Talos`
  - Resumo: `Fonte de threat intelligence e reputação de ameaças, com análises, contexto e recursos úteis para investigação.`
  - Link: `https://talosintelligence.com`

Frase obrigatória:

`Essas ferramentas não substituem o teste de QA, mas ampliam o repertório e ajudam a interpretar riscos reais.`

### 9. Seção "Exemplo prático em sistema financeiro"

Cenário obrigatório:

`Um sistema financeiro exibe extrato bancário por meio do endpoint GET /api/v1/extrato?conta=10234`

Estrutura em 2 colunas:

Coluna 1 — `O que deu errado`
- a API não valida se a conta pertence ao usuário logado
- ao trocar o número da conta, qualquer usuário acessa dados de outro
- a resposta inclui CPF, saldo e histórico completo
- o token continua válido por tempo excessivo
- há falha clara de autorização

Coluna 2 — `Como QA detectaria`
- testar a mesma requisição com outro número de conta
- comparar o retorno entre usuários diferentes
- verificar se o payload traz dados excessivos
- testar se o token ainda funciona após logout
- reportar como falha de autorização / IDOR

Frase final obrigatória:

`Esse é o tipo de falha em que o sistema aparentemente funciona, mas a segurança falha de forma crítica.`

### 10. Seção "Quiz"

- Criar quiz interativo com 5 perguntas
- Mostrar resposta correta e score final

Pergunta 1:
- Enunciado: `O que é Pentest?`
- Opções:
  - `Um teste de performance`
  - `Um ataque criminoso`
  - `Uma simulação controlada e autorizada de ataque`
  - `Uma revisão de layout`
- Resposta correta: `Uma simulação controlada e autorizada de ataque`

Pergunta 2:
- Enunciado: `Esconder um botão no front-end é suficiente para proteger acesso?`
- Opções:
  - `Sim`
  - `Não`
- Resposta correta: `Não`

Pergunta 3:
- Enunciado: `Qual é um exemplo clássico de falha de autorização?`
- Opções:
  - `Campo obrigatório funcionando`
  - `Usuário vendo dados de outro usuário`
  - `Tela carregando lentamente`
  - `Senha com oito caracteres`
- Resposta correta: `Usuário vendo dados de outro usuário`

Pergunta 4:
- Enunciado: `O que o MITRE ATT&CK organiza?`
- Opções:
  - `Templates de UI`
  - `Táticas e técnicas de ataque`
  - `Regras de banco de dados`
  - `Casos de teste automatizados`
- Resposta correta: `Táticas e técnicas de ataque`

Pergunta 5:
- Enunciado: `O que QA pode fazer imediatamente para começar a testar segurança melhor?`
- Opções:
  - `Ignorar respostas da API`
  - `Testar apenas o fluxo feliz`
  - `Inspecionar payloads, trocar IDs e validar tokens`
  - `Deixar segurança só para infraestrutura`
- Resposta correta: `Inspecionar payloads, trocar IDs e validar tokens`

Mensagem final obrigatória:

`Quanto mais o QA entende risco e abuso, mais valor ele entrega ao produto e ao negócio.`

### 11. CTA final

- Título: `QA com visão de segurança entrega mais valor`
- Texto: `Testar somente o fluxo feliz não basta. Em sistemas web com dados sensíveis, qualidade também significa proteger autenticação, autorização, dados e comportamento do sistema diante de abuso.`
- Botões:
  - `Revisar vulnerabilidades`
  - `Voltar ao topo`
- Frase de apoio: `Pequenas mudanças na mentalidade de teste geram grande impacto na qualidade real do software.`

### 12. Footer

- Logo textual: `QA Attack Mindset`
- Frase: `Segurança também é qualidade`
- Links rápidos
- Crédito: `Desenvolvido por Isabela Camara Starling`

## Diretrizes de conteúdo e navegação

- A aplicação deve ser `single page`
- Navegação por âncoras entre seções
- Manter scroll suave
- Usar IDs consistentes para links do menu e CTAs
- Todos os textos devem ficar em `Português do Brasil`
- O conteúdo deve ser educativo, profissional e acessível

## Diretrizes técnicas

- Componentizar bem
- Criar dados estáticos em `src/data`
- Criar estrutura pronta para manutenção
- Preparar para deploy em `Firebase Hosting`
- Não implementar backend nesta fase
- Garantir que o site funcione somente com recursos de front-end

## Comportamento esperado dos dados estáticos

- `attackFlow.js`: etapas da timeline do ataque
- `vulnerabilities.js`: cards de vulnerabilidades, exemplos, badges e testes práticos
- `tools.js`: lista das ferramentas e links externos
- `quiz.js`: perguntas, opções e respostas corretas
- `navLinks.js`: links do menu com rótulos e âncoras

## Diretrizes de animação

- Usar `Framer Motion` com suavidade e intenção
- Preferir animações leves de entrada, hover e revelação por scroll
- Evitar exagero, excesso de movimento ou distrações

## Diretrizes de responsividade

- Mobile é prioridade real, não adaptação tardia
- Navbar precisa funcionar muito bem em telas pequenas
- Timeline do ataque deve alternar para vertical no mobile
- Cards devem manter boa leitura em qualquer largura
- Botões, paddings e áreas clicáveis devem ser confortáveis no toque

## Firebase Hosting

- O projeto deve ser preparado para deploy estático
- Saída de build esperada: `dist`
- Não criar Cloud Functions ou backend nesta fase
- Configuração de hosting deve servir a SPA com fallback para `index.html`

## Instruções para rodar localmente

Pré-requisitos sugeridos:

- `Node.js` 20 ou superior
- `npm` instalado

Comandos esperados:

```bash
npm install
npm run dev
```

Servidor de desenvolvimento esperado:

- Vite em ambiente local
- Acesso pelo navegador no endereço exibido pelo terminal, normalmente `http://localhost:5173`

## Instruções para build

Comandos esperados:

```bash
npm run build
npm run preview
```

Resultado esperado:

- Build de produção gerada em `dist/`
- Preview local da versão de produção para validação final

## Instruções para deploy no Firebase Hosting

Pré-requisitos sugeridos:

- Projeto Firebase criado
- `Firebase CLI` instalada globalmente
- Login realizado no Firebase

Comandos esperados:

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy --only hosting
```

Configurações esperadas no `firebase init hosting`:

- Selecionar o projeto Firebase correto
- Usar `dist` como pasta pública
- Configurar como SPA: `Yes`
- Não sobrescrever arquivos de build se já existirem arquivos configurados manualmente

## Resumo operacional

Sempre que surgir dúvida sobre implementação, priorizar estas respostas:

1. É uma SPA educativa em `React + Vite + Tailwind`
2. O tema central é `Pentest aplicado ao QA em sistemas web`
3. O foco é QA em sistemas com dados financeiros e sensíveis
4. Tudo funciona no front-end, sem backend nesta fase
5. O visual deve ser moderno, profissional, responsivo e sem exageros
6. A estrutura deve estar pronta para manutenção e deploy no Firebase Hosting
