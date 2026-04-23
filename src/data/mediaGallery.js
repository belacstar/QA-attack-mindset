import cssCodeWikimedia from '../assets/images/external/css-code-wikimedia.jpg'
import serverArchivesWikimedia from '../assets/images/external/server-archives-wikimedia.jpg'
import aiNote from '../assets/images/local/ai-note.jpeg'
import codeCloseup from '../assets/images/local/code-closeup.jpeg'
import matrixLaptop from '../assets/images/local/matrix-laptop.jpeg'
import nightCoder from '../assets/images/local/night-coder.jpeg'
import officeTeam from '../assets/images/local/office-team.jpeg'
import padlock from '../assets/images/local/padlock.jpeg'
import serverRoom from '../assets/images/local/server-room.jpeg'

export const heroGallery = {
  ambient: {
    image: nightCoder,
    alt: 'Pessoa trabalhando em ambiente escuro com múltiplas telas e código.',
  },
  main: {
    image: codeCloseup,
    alt: 'Close de código colorido em tela desfocada.',
    label: 'Payloads e sinais',
    title: 'Veja além da interface',
    description:
      'IDs, tokens, responses e mensagens de erro dizem muito sobre o risco real.',
  },
  secondary: {
    image: serverRoom,
    alt: 'Sala de servidores com racks e luzes em ambiente escuro.',
    label: 'Infraestrutura',
    title: 'O contexto técnico importa',
    description:
      'Sistemas críticos vivem em ecossistemas que também expõem pistas e fragilidades.',
  },
  detail: {
    image: padlock,
    alt: 'Cadeado metálico sobre teclado iluminado em vermelho e verde.',
    label: 'Auth e dados',
    title: 'Proteção real',
    description:
      'Autenticação, autorização e dados sensíveis merecem o olhar mais rigoroso.',
  },
}

export const visualScenes = [
  {
    image: officeTeam,
    alt: 'Equipe trabalhando em laboratório moderno com notebooks.',
    label: 'Rotina de produto',
    title: 'QA testa no ritmo do ambiente real',
    description:
      'Sistemas financeiros mudam com frequência, e a pressão por entrega costuma esconder riscos que só aparecem fora do fluxo aprovado.',
  },
  {
    image: cssCodeWikimedia,
    alt: 'Linhas de código em tela escura com foco suave.',
    label: 'Superfície web',
    title: 'Código, payload e comportamento observável',
    description:
      'Boa parte do trabalho começa olhando requests, parâmetros, respostas e o que o front-end tenta abstrair.',
    sourceHref:
      'https://commons.wikimedia.org/wiki/File:CSS_code_on_a_screen_(Unsplash).jpg',
    sourceLabel: 'Wikimedia Commons',
  },
  {
    image: aiNote,
    alt: 'Post-it verde com a sigla A.I. em primeiro plano.',
    label: 'Discernimento',
    title: 'IA acelera, mas não substitui critério',
    description:
      'Ferramentas ajudam, mas a pergunta que muda o jogo continua humana: isso pode ser explorado?',
  },
  {
    image: serverArchivesWikimedia,
    alt: 'Corredor de sala de servidores com luzes verdes e azuis.',
    label: 'Ambiente crítico',
    title: 'Infraestrutura e exposição também contam história',
    description:
      'Logs, cabeçalhos, respostas anômalas e componentes expostos ajudam QA a entender impacto além da tela.',
    sourceHref:
      'https://commons.wikimedia.org/wiki/File:A_view_of_the_server_room_at_The_National_Archives.jpg',
    sourceLabel: 'Wikimedia Commons',
  },
]

export const practicalSpotlight = {
  main: {
    image: matrixLaptop,
    alt: 'Laptop em ambiente escuro exibindo colunas de código verde.',
    label: 'API e sessão',
    title: 'Inspecione o que a UI não mostra',
    description:
      'Headers, cookies, expiração, payloads e comportamento após logout merecem teste explícito.',
  },
  secondary: {
    image: nightCoder,
    alt: 'Pessoa diante de monitores exibindo código em ambiente escuro.',
    label: 'Abuso controlado',
    title: 'Forçar fluxos revela falhas silenciosas',
    description:
      'Repita requests, mude IDs, pule etapas e observe como o sistema reage fora do cenário ideal.',
  },
}

export const mediaCredits = [
  {
    title: 'CSS code on a screen (Unsplash)',
    href: 'https://commons.wikimedia.org/wiki/File:CSS_code_on_a_screen_(Unsplash).jpg',
    credit: 'Sai Kiran Anagani via Wikimedia Commons',
  },
  {
    title: 'A view of the server room at The National Archives',
    href: 'https://commons.wikimedia.org/wiki/File:A_view_of_the_server_room_at_The_National_Archives.jpg',
    credit: 'The National Archives (UK) via Wikimedia Commons',
  },
]
