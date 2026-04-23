export const attackFlow = [
  {
    step: 'Reconhecimento',
    description: 'Mapeia o alvo, tecnologias e possíveis pontos de entrada.',
    tone: 'default',
  },
  {
    step: 'Entrega',
    description:
      'O ataque chega por link, input, mídia ou abuso de funcionalidade exposta.',
    tone: 'default',
  },
  {
    step: 'Exploração',
    description: 'A falha é acionada e começa a gerar impacto real.',
    tone: 'danger',
  },
  {
    step: 'Instalação',
    description: 'O invasor tenta manter acesso no ambiente.',
    tone: 'default',
  },
  {
    step: 'Persistência',
    description: 'Busca continuar ativo mesmo após tentativa de bloqueio.',
    tone: 'default',
  },
  {
    step: 'Exfiltração',
    description: 'Dados são coletados e extraídos sem chamar atenção.',
    tone: 'accent',
  },
]

export const postExploitStages = [
  {
    title: 'Persistência',
    description: 'O atacante tenta manter acesso contínuo ao sistema.',
  },
  {
    title: 'Movimentação lateral',
    description:
      'Depois de entrar, ele busca outros sistemas, usuários ou servidores.',
  },
  {
    title: 'Coleta',
    description:
      'Tokens, arquivos, credenciais e informações úteis passam a ser reunidos.',
  },
  {
    title: 'Command & Control / Exfiltração',
    description:
      'O atacante controla o ambiente e tenta retirar os dados sem levantar suspeitas.',
  },
]

export const qaBridgeQuestions = [
  'O sistema expõe informações desnecessárias?',
  'O input aceita abuso ou manipulação?',
  'O acesso continua após logout?',
  'Um usuário alcança dados que não deveria?',
  'A resposta da API retorna mais do que o necessário?',
]
