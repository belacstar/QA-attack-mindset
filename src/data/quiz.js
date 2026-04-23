export const quiz = [
  {
    question: 'O que é Pentest?',
    options: [
      'Um teste de performance',
      'Um ataque criminoso',
      'Uma simulação controlada e autorizada de ataque',
      'Uma revisão de layout',
    ],
    correctAnswer: 'Uma simulação controlada e autorizada de ataque',
    insight:
      'Pentest existe para encontrar vulnerabilidades antes do abuso real, dentro de um escopo autorizado e controlado.',
  },
  {
    question:
      'Esconder um botão no front-end é suficiente para proteger acesso?',
    options: ['Sim', 'Não'],
    correctAnswer: 'Não',
    insight:
      'Controle real de acesso precisa existir no back-end, porque qualquer request pode ser reproduzida sem a interface.',
  },
  {
    question: 'Qual é um exemplo clássico de falha de autorização?',
    options: [
      'Campo obrigatório funcionando',
      'Usuário vendo dados de outro usuário',
      'Tela carregando lentamente',
      'Senha com oito caracteres',
    ],
    correctAnswer: 'Usuário vendo dados de outro usuário',
    insight:
      'Quando um usuário acessa recurso de outro, o problema não é visual. É uma quebra real de autorização, muitas vezes associada a IDOR.',
  },
  {
    question: 'O que o MITRE ATT&CK organiza?',
    options: [
      'Templates de UI',
      'Táticas e técnicas de ataque',
      'Regras de banco de dados',
      'Casos de teste automatizados',
    ],
    correctAnswer: 'Táticas e técnicas de ataque',
    insight:
      'Essa referência ajuda a transformar comportamento real de ataque em cenários de teste mais inteligentes e mais próximos do risco.',
  },
  {
    question:
      'O que QA pode fazer imediatamente para começar a testar segurança melhor?',
    options: [
      'Ignorar respostas da API',
      'Validar apenas o fluxo aprovado',
      'Inspecionar payloads, trocar IDs e validar tokens',
      'Deixar segurança só para infraestrutura',
    ],
    correctAnswer: 'Inspecionar payloads, trocar IDs e validar tokens',
    insight:
      'Esse trio eleva rapidamente o nível do teste porque atua diretamente sobre autorização, sessão e exposição indevida de dados.',
  },
]
