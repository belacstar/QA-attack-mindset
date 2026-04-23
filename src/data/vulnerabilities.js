export const vulnerabilities = [
  {
    title: 'Falhas de autenticação',
    badge: 'Crítico',
    tone: 'danger',
    icon: 'lock',
    whatIs: 'Problemas na validação da identidade do usuário.',
    examples: [
      'token que não expira',
      'sessão reaproveitável após logout',
      'senha fraca aceita',
      'ausência de bloqueio após várias tentativas',
      'reset de senha inseguro',
    ],
    tests: [
      'validar expiração de token',
      'fazer logout e testar reutilização da sessão',
      'avaliar política de senha',
      'testar múltiplas tentativas de login',
    ],
  },
  {
    title: 'Falhas de autorização',
    badge: 'Alto risco',
    tone: 'warning',
    icon: 'shield',
    whatIs:
      'Problemas na validação do que o usuário pode acessar ou fazer após estar autenticado.',
    examples: [
      'troca de ID na URL',
      'acesso por URL direta',
      'usuário comum acessando recurso admin',
      'API retornando dados de outro cliente',
      'IDOR',
    ],
    tests: [
      'trocar IDs em parâmetros e rotas',
      'comparar acesso entre perfis',
      'chamar endpoints sem a interface visível',
      'validar regras no back-end',
    ],
  },
  {
    title: 'Exposição de dados sensíveis',
    badge: 'Comum em sistemas financeiros',
    tone: 'info',
    icon: 'database',
    whatIs:
      'Quando o sistema retorna, exibe ou registra mais informação do que deveria.',
    examples: [
      'CPF exposto sem necessidade',
      'token em resposta indevida',
      'logs com dados críticos',
      'stack trace com estrutura interna',
      'API devolvendo campos demais',
    ],
    tests: [
      'revisar responses no DevTools e Postman',
      'observar logs e mensagens de erro',
      'comparar o payload com a necessidade real da tela',
      'verificar mascaramento de dados',
    ],
  },
  {
    title: 'SQL Injection',
    badge: 'Alta criticidade',
    tone: 'danger',
    icon: 'bug',
    whatIs:
      'Quando o sistema trata entradas do usuário de forma insegura e permite interferência indevida em consultas ao banco.',
    examples: [
      'erro SQL aparente',
      'filtros e buscas vulneráveis',
      'validação fraca de input',
      'concatenação insegura no back-end',
    ],
    tests: [
      'inserir caracteres especiais em entradas',
      'observar erros anormais',
      'validar respostas inesperadas',
      'reportar sinais de risco para análise técnica',
    ],
  },
]
