/**
 * TODO O TEXTO DO SITE FICA AQUI.
 * Para trocar legendas, perguntas ou a carta, edite só este arquivo.
 */

// ---------- Fotos ----------
// As legendas abaixo são PROVISÓRIAS: troque pelas suas.
// As datas vêm do arquivo da câmera; confira se estão certas ou ponha SHOW_DATES = false.
export const SHOW_DATES = true;

export type Foto = { src: string; legenda: string; data: string };

export const FOTOS: Foto[] = [
  {
    src: "foto-01",
    data: "2026-04-03",
    legenda: "Do jeito que eu mais gosto: pertinho de você",
  },
  {
    src: "foto-02",
    data: "2026-04-05",
    legenda: "Cara de quem não resiste a uma selfie",
  },
  { src: "foto-03", data: "2026-05-09", legenda: "Nossa aventura de 'barco'" },
  {
    src: "foto-04",
    data: "2026-08-15",
    legenda: "Cinema, o nosso lugar favorito",
  },
  {
    src: "foto-05",
    data: "2026-08-15",
    legenda: "Sorrisos que não cabem na foto",
  },
  {
    src: "foto-06",
    data: "2026-08-15",
    legenda: "Minha foto favorita (você sabe)",
  },
  {
    src: "foto-07",
    data: "2026-08-15",
    legenda: "Você brava com minhas bobeiras",
  },
  { src: "foto-08", data: "2026-08-23", legenda: "Nossos piqueniques" },
  {
    src: "foto-09",
    data: "2026-08-23",
    legenda: "Minha princesa no seu trono",
  },
  {
    src: "foto-10",
    data: "2026-08-23",
    legenda: "Até a cadeira ficou pequena pra tanta beleza",
  },
  { src: "foto-11", data: "2026-08-23", legenda: "Eu ♥ você" },
  {
    src: "foto-12",
    data: "2026-08-23",
    legenda: "Eu ♥ Penedo, e você mais ainda",
  },
  {
    src: "foto-13",
    data: "2026-09-18",
    legenda: "Minha princesa no carrossel",
  },
  {
    src: "foto-14",
    data: "2026-09-19",
    legenda: "Amo quando você se apoia em mim",
  },
  {
    src: "foto-15",
    data: "2026-10-16",
    legenda: "Mais uma sessão de cinema, e eu sorrindo bobo",
  },
];

// ---------- Músicas (arquivos em private-media/) ----------
export const MUSICA_FOTOS = "photograph";
export const MUSICA_FINAL = "perfect";

// ---------- Senha (só a dica; a senha de verdade fica no servidor) ----------
export const DICA_SENHA = "Para abrir, digite a data em que tudo começou.";
export const DICA_ERRO =
  "Hmm, não foi essa… pense no dia do nosso primeiro encontro 💛";

// ---------- Abertura da carta ----------
export const SAUDACAO = "Minha gatinha,";
export const ABERTURA: string[] = [
  "Eu até tentei resumir tudo em uma simples carta, mas ela não coube. Então esta carta vem em pedaços, e cada um só se abre quando você acerta uma pergunta sobre nós dois.",
  "Pode ir sem pressa. Cada resposta guarda um pedacinho do que eu sinto por você.",
];

// ---------- Quiz (na ordem em que as coisas aconteceram) ----------
export type Pergunta = {
  pergunta: string;
  opcoes: string[];
  correta: number; // índice em "opcoes"
  titulo: string; // título do trecho que se abre
  texto: string[]; // parágrafos do trecho
  erro: string; // frase carinhosa quando erra
  revelaNoPrimeiroErro?: boolean; // se true, no primeiro erro mostra a resposta e abre o trecho
};

export const QUIZ: Pergunta[] = [
  {
    pergunta: "Quando foi que conversamos pela primeira vez?",
    opcoes: ["06/12/2023", "07/12/2023", "15/12/2023", "02/01/2024"],
    correta: 1,
    titulo: "Onde tudo começou",
    texto: [
      "A gente sempre se via na igreja, mas quase nunca conversava. Foi no evento do Global Awekening, em que eu era um dos tradutores que as palavras, enfim, começaram a aparecer. Antes disso, quem me mandou mensagem foi a sua irmã (e graças a Deus pela vida dela kkkkk), contando que você gostava de mim e me achava bonito. Eu, bem despretensioso (vai dizer que não? kkkkkk), mandei uma mensagem.",
      "Quem diria que esse “oi” seria o começo da melhor história da minha vida.",
    ],
    erro: "Essa era difícil, eu sei! Foi no dia 07/12/2023.",
    revelaNoPrimeiroErro: true,
  },
  {
    pergunta:
      "Quanto tempo depois de começarmos a conversar saímos pela primeira vez?",
    opcoes: ["1 semana", "2 semanas", "1 mês", "3 meses"],
    correta: 2,
    titulo: "O convite",
    texto: [
      "Depois daquela primeira conversa, passamos um mês inteiro só conversando até sairmos pela primeira vez. Nesse meio-tempo, você me chamou para passar o Natal e o Ano Novo na sua casa. Eu fiquei super sem graça. Morri de medo de alguém perguntar “quem é esse aí, Bia?” e de você não saber o que responder.",
      "Hoje eu rio dessa insegurança, e agradeço por você ter tido tanta paciência comigo desde o começo.",
    ],
    erro: "Não foi tanto assim, nem tão pouco! Tente de novo.",
  },
  {
    pergunta: "Qual foi o lugar em que saímos pela primeira vez?",
    opcoes: [
      "Zoológico",
      "Restaurante Matos",
      "Penedo",
      "Cinema (Park Sul)",
    ],
    correta: 3,
    titulo: "07/01/2024",
    texto: [
      "Cinema, no Shopping Park Sul, nosso primeiro encontro. Eu estava nervosíssimo: suando, com um frio enorme na barriga e sem saber o que falar, porque você é linda, perfeita, e maravilhosa demais. Tinha medo de você não gostar de mim ou de não querer ser minha namorada.",
      "Mas Deus foi muito bom e me honrou. Aleluia!",
    ],
    erro: "Quase! Esse lugar também é nosso. Mas procure o do frio na barriga.",
  },
  {
    pergunta: "Quando eu te dei as alianças?",
    opcoes: [
      "2 meses de namoro",
      "3 meses de namoro",
      "4 meses de namoro",
      "6 meses de namoro",
    ],
    correta: 2,
    titulo: "As alianças",
    texto: [
      "Eu queria ter dado antes, mas só pude no quarto mês de namoro. Estávamos no Matos, e pedi ao garçom que trouxesse as alianças quando terminássemos a pizza. Ele errou a mesa e deixou o pessoal ao lado sem graça e sem entender nada.",
      "Foi a nossa cara: cheio de amor e muitas risadas.",
    ],
    erro: "Quase! Eu queria ter dado antes, mas contei os meses direitinho. Tente de novo.",
  },
  {
    pergunta: "Qual lugar eu digo que quero muito conhecer com você?",
    opcoes: ["Paris", "Japão", "Disney", "O mundo inteiro"],
    correta: 3,
    titulo: "O mundo inteiro",
    texto: [
      "Sei que um dos nossos sonhos é ter um mapa-múndi de quebra-cabeça, com uma foto nossa em cada país que visitarmos. E eu quero conhecer o mundo inteiro, mas só se for com você ao meu lado.",
      "Qualquer lugar fica o mais bonito do mundo com você.",
    ],
    erro: "Também quero! Mas eu falo de um sonho maior do que um lugar só.",
  },
  {
    pergunta: "O que eu digo que acho mais lindo e apaixonante em você?",
    opcoes: ["Os olhos", "O cabelo", "O sorriso", "O jeito de ser"],
    correta: 2,
    titulo: "O seu sorriso",
    texto: [
      "Eu sou completamente apaixonado pelo seu sorriso. O som da sua risada é o meu som favorito (sempre te falo isso, eu sei). Se eu pudesse, passaria todos os dias ouvindo você falar e rir.",
    ],
    erro: "Eu amo tudo em você, mas tem uma coisa que me desmonta. Tente de novo.",
  },
  {
    pergunta: "Qual é o dia mais especial para mim?",
    opcoes: [
      "O dia em que nos conhecemos",
      "O dia das alianças",
      "Hoje",
      "Todos ao seu lado",
    ],
    correta: 3,
    titulo: "Todos os dias ao seu lado",
    texto: [
      "Desde que você chegou, o meu mundo ganhou cor e ficou mais alegre. Sei que errei bastante no nosso relacionamento, mas sou grato por você não ter desistido de mim e por ter insistido em ficar ao meu lado. Você foi a única pessoa que viu além dos meus defeitos e das muralhas que levantei por medo de deixar alguém se aproximar demais e ver as minhas inseguranças, os meus medos e as minhas fraquezas. Mas você viu, decidiu ficar e amou cada parte de mim.",
      "Por isso todos os dias ao seu lado são tão especiais: você não é só a minha namorada. É como se Deus estivesse dizendo para mim: “Para que você saiba como eu te amei e o quanto eu te amo.” Eu aprendo todos os dias olhando para você, no trabalho, na faculdade, na igreja, servindo ao Senhor, na família, cuidando das pessoas ao seu redor.",
      "Eu sei que era para ser uma mensagem curta, mas não dá para resumir em uma frase quando até o “eu te amo” fica pequeno perto do que eu sinto por vocÊ. Eu te amo muito, e isso não é nem 1% do que consigo expressar. Por isso eu tento fazer de tudo, aprender de tudo, ser tudo: para que você veja, em cada ato meu, o tamanho do meu amor e da minha gratidão por estar ao seu lado. O mundo diz que a mulher anda ao lado do homem, mas quando olho para você percebo que sou eu quem está ao seu lado, tentando, aprendendo e melhorando todos os dias, para ser um homem bom e digno de estar com você.",
      "Deixa eu parar por aqui, porque já estou quase chorando.",
    ],
    erro: "Todas essas datas são especiais, mas tem uma resposta que diz tudo.",
  },
];

// ---------- Fechamento ----------
export const FECHAMENTO: string[] = [
  "Feliz 3 anos de namoro, minha vida.",
  "Obrigado por cada dia, por cada risada e por ter ficado.",
];
export const DESPEDIDA = "Te amo, meu rubi.";
export const ASSINATURA = "Gabriel";
