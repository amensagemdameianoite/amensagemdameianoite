/* Versão 2.0.0 - 2026-12-05 */
/* =====================================================================
   DADOS DO SITE (Fase 1 - dados fixos)
   Na Fase 2, estas listas virão do painel de administração.
   ===================================================================== */

const SITE = 'https://www.amensagemdameianoite.com.br/';

const CONFIG = {
  // Stream da rádio (se o primeiro falhar, o player tenta o segundo)
  radioUrl: 'https://servidor24-1.brlogic.com:7194/live?source=links_page',
  radioFallbackUrl: 'https://servidor24-1.brlogic.com:7194/live',
  radioName: 'Rádio A Voz do Cristianismo',
  // Menu "W.Branham" abre este endereço
  branhamUrl: 'https://branham.org/home',
  // WhatsApp usado pelo formulário de Contato (mesmo número da página de links da rádio)
  whatsapp: '5585996968525',
  // Pasta dos MP3 dos hinos (testado: responde por https)
  hymnBase: 'https://www.amensagemdameianoite.com/uploads/hinos/harpa/'
};

/* ---------- Pregações em destaque ---------- */
const SERMONS = [
  { title: 'Os 7 Trovões', date: '04.11.2017', img: 'imagens/home/destaque-pregacao-7-trovoes.jpg',
    text: 'Os 7 Trovões misteriosos, será revelado para Reunir a Noiva para a fé de Rapto.',
    href: 'pregacoes-assistir-culto-sete-trovoes' },
  { title: 'A Terceira Puxada', date: '04.11.2017', img: 'imagens/home/destaque-pregacao-terceira-puxada.jpg',
    text: 'A Terceira Puxada não será um espetáculo público.',
    href: 'pregacoes-assistir-culto-a-terceira-puxada-nao-sera-um-espetaculo-publico' },
  { title: 'Feridas', date: '23.06.2017', img: 'imagens/home/destaque-pregacao-feridas.jpg',
    text: 'Quem deu crédito à nossa pregação? E a quem se manifestou o braço do SENHOR',
    href: 'pregacoes-assistir-culto-feridas' },
  { title: 'Filho de Mulher', date: '01.07.2012', img: 'imagens/home/destaque-pregacao-filho-de-mulher2.jpg',
    text: 'E disse Deus: Façamos o homem à nossa imagem, conforme a nossa semelhança;',
    href: 'pregacoes-assistir-culto-filho-de-mulher' },
  { title: 'Amor Ágape', date: '04.11.2017', img: 'imagens/home/destaque-pregacao-amor-agape.jpg',
    text: 'Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que.',
    href: 'pregacao-assistir-culto-O-Amor-Agape-e-o-Amor-Fileo' },
  { title: 'Quem deve conduzir', date: '29.11.2015', img: 'imagens/home/destaque-pregacao-quem-deve-conduzir-a-arca.jpg',
    text: 'Pastor casado pela IIª vez, com sua Iª esposa ainda viva, pode continuar pregando?',
    href: 'culto-destaque-assistir-culto-quem-deve-conduzir-a-arca-parteII' },
  { title: 'José Branham é Profeta?', date: '', img: 'imagens/home/thumbdevemos.jpg',
    text: 'O que dizem as fitas sobre o Irmão José Branham e sua comissão...',
    href: 'pregacao-assistir-culto-devemos-crer-que-Jose-Branham-e-profeta' },
  { title: 'Casamento e Divórcio', date: '18.05.2017', img: 'imagens/home/thumb-seriecasamento-parteII.jpg',
    text: 'Série sobre Namoro, Casamento e Divórcio, Mensagem Casamento...',
    href: 'pregacoes-assistir-culto-serie-casamento-e-divorcio-mensagem-casamento-parte2de4' },
  { title: 'Assim como Moisés', date: '05.06.2015', img: 'imagens/home/destaque-ninguem-tem-direito080516.png',
    text: 'Nenhum homem tem direito de entrar no Sagrado Púlpito a pregar, até...',
    href: 'pregacao-assistir-culto-nenhum-homem-tem-direito-de-entrar-no-Sagrado-Pulpito-a-pregar-a-Palavra-ate-que-haja-feito-assim-como-Moises' }
];

/* ---------- Folhetos para evangelismo (themessage.com) ---------- */
const FOLHETOS = [
  { title: 'Em Nome', date: '03.11.2015', img: 'imagens/home/folheto-onome.jpg',
    text: 'Atos 2:38 E disse-lhes Pedro: Arrependei-vos, e cada um de vós seja batizado em nome de Jesus Cristo...',
    href: 'https://themessage.com/pt/inthename' },
  { title: 'Vida Após', date: '03.11.2015', img: 'imagens/home/folheto-vidaapos.jpg',
    text: 'Está chegando o dia em que cada um de nós, seja cristão ou não, vai descobrir exatamente o que está...',
    href: 'https://themessage.com/pt/lifeafter' },
  { title: 'O Julgamento', date: '03.11.2015', img: 'imagens/home/folheto-ojulgamento.jpg',
    text: 'Os católicos acreditam que Deus vai julgar o mundo de acordo com as doutrinas da sua igreja. Se Deus...',
    href: 'https://themessage.com/pt/judgment' }
];

/* ---------- Documentos para download ---------- */
const DOCS = [
  // 33 Razões: ainda sem PDF. Na página Documentos do site atual o link também está vazio (#).
  // Quando enviarem o arquivo, é só preencher o href abaixo.
  { title: '33 Razões', date: '03.11.2015', img: 'imagens/home/doc-33razoes.jpg',
    text: 'Trinta e Três razões por que batizar em Nome do Senhor Jesus Cristo...',
    href: '' },
  { title: 'Semente da Serpente', date: '31.05.2016', img: 'imagens/home/doc-asementedaserpente.jpg',
    text: 'Por que Adão e Eva souberam que estavam nus quando comeram o fruto?...',
    href: 'https://branham.org/pt/biblestudy/TheSerpentSeed' },
  { title: 'A Trindade', date: '31.05.2016', img: 'imagens/home/doc-atrindade.jpg',
    text: 'Se for este o caso, então qual dos três nós adoramos e a quem nós oramos?...',
    href: 'https://branham.org/pt/biblestudy/thetrinity' },
  { title: 'O Sábado', date: '31.05.2016', img: 'imagens/home/doc-osabado.jpg',
    text: 'Porque, em certo lugar, disse assim do dia sétimo: E repousou Deus de todas as suas obras no sétimo dia...',
    href: 'https://branham.org/pt/biblestudy/thesabbath' }
];

/* ---------- Harpa Cristã: 52 hinos ----------
   n = número, t = título, f = arquivo MP3 (na pasta hymnBase)
   pending: true  -> precisa de conferência (ver "nota")                */
const HYMNS = [
  { n: '001', t: 'Chuva de Graça', f: 'hc001-CHUVA-DE-GRACA.mp3' },
  { n: '004', t: 'Deus proverá', f: 'hc004-DEUS-PROVERA.mp3' },
  { n: '005', t: 'Oh Desce Fogo Santo', f: 'hc005-OH-DESCE-FOGO-SANTO.mp3' },
  { n: '017', t: 'Pensando em Jesus', f: 'hc017-PENSANDO-EM-JESUS.mp3' },
  { n: '020', t: "Olhai pr'a Cordeiro de Deus", f: 'hc020-OLHAI-PRA-CORDEIRO-DE-DEUS.mp3' },
  { n: '025', t: 'Jesus tu és Bom', f: 'hc025-JESUS-TU-ES-BOM.mp3' },
  { n: '026', t: 'A Formosa Jerusalém', f: 'hc026-A-FORMOSA-JERUSALEM.mp3' },
  { n: '048', t: 'O Dia do Triunfo', f: 'hc048-O-DIA-DO-TRIUNFO.mp3' },
  { n: '077', t: 'Guarda o Contacto', f: 'hc077-GUARDA-O-CONTACTO.mp3' },

  { n: '104', t: 'Jesus procura a Ovelha', f: 'hc104-JESUS-PROCURA-A-OVELHA.mp3' },
  { n: '111', t: 'Que Mudança!', f: 'hc111-QUE-MUDANCA.mp3' },
  { n: '113', t: 'Celeste Diretor', f: 'hc113-CELESTE-DIRETOR.mp3' },
  { n: '121', t: 'Maravilhoso é Jesus', f: 'hc121-MARAVILHOSO-E-JESUS.mp3' },
  { n: '122', t: 'Fogo Divino', f: 'hc122-FOGO-DIVINO.mp3' },
  { n: '124', t: 'Adoração', f: 'hc124-ADORACAO.mp3' },
  { n: '151', t: 'Fala Jesus Querido', f: 'hc151-FALA-JESUS-QUERIDO.mp3' },
  { n: '155', t: 'Imploramos teu Poder', f: 'hc155-IMPLORAMOS-TEU-PODER.mp3' },
  { n: '169', t: 'Oh Jesus me ama', f: 'hc169-OH-JESUS-ME-AMA.mp3' },
  { n: '182', t: 'Jesus no Getsêmane', f: 'hc182-JESUS-NO-GETSEMANE.mp3' },
  { n: '188', t: 'O Gozo do Céu', f: 'hc188-O-GOZO-DO-CEU.mp3' },
  { n: '192', t: 'Pelo Sangue', f: 'hc192-PELO-SANGUE.mp3' },
  { n: '198', t: 'Jesus o Bom Amigo', f: 'hc198-JESUS-O-BOM-AMIGO.mp3' },

  { n: '201', t: 'A Decisão', f: 'hc201-A-DECISAO.mp3' },
  { n: '206', t: 'O Clarim nos Alerta', f: 'hc206-O-CLARIM-NOS-ALERTA.mp3' },
  { n: '214', t: 'Desejamos ir Lá', f: 'hc214-DESEJAMOS-IR-LA.mp3' },
  { n: '225', t: 'Sê Valente', f: 'hc225-SE-VALENTE.mp3' },
  { n: '235', t: 'Já sei, já sei', f: 'hc235-JA-SEI-JA-SEI.mp3' },
  { n: '239', t: 'Imploramos teu poder', f: 'hc239-IMPLORAMOS-O-CONSOLADOR.mp3' },
  { n: '291', t: 'A Mensagem da Cruz', f: 'hc291-A-MENSAGEM-DA-CRUZ.mp3' },
  { n: '299', t: 'Há um canto novo', f: 'hc299-HA-UM-CANTO-NOVO.mp3' },
  { n: '300', t: 'Nossa Esperança', f: 'hc300-NOSSA-ESPERANCA.mp3' },

  { n: '302', t: 'Não Murmures, Canta!', f: 'hc302-NAO-MURMURES-CANTA.mp3' },
  { n: '307', t: 'Teu Nome Precioso', f: 'hc307-TEU-NOME-PRECIOSO.mp3' },
  { n: '308', t: 'Só o Sangue de Jesus', f: 'hc308-SO-O-SANGUE-DE-JESUS.mp3' },
  { n: '312', t: 'A Vinda de Cristo', f: 'hc312-A-VINDA-DE-CRISTO.mp3' },
  { n: '317', t: 'Jesus vem triunfante', f: 'hc317-JESUS-VEM-TRIUNFANTE.mp3' },
  { n: '334', t: 'O Fim vem Cuidado!', f: 'hc334-O-FIM-VEM-CUIDADO.mp3' },
  { n: '340', t: 'Um dos tais', f: 'hc340-UM-DOS-TAIS.mp3' },
  { n: '344', t: 'Entre os Lírios', f: 'hc344-ENTRE-OS-LIRIOS.mp3' },
  { n: '348', t: 'Longe de Jesus', f: 'hc348-LONGE-DE-JESUS.mp3' },
  { n: '349', t: 'Os dons do céu', f: 'hc349-OS-DONS-DO-CEU.mp3' },
  { n: '356', t: 'Oração Dominical', f: 'hc356-ORACAO-DOMINICAL.mp3' },

  { n: '410', t: 'Jesus meu Rei Glorioso', f: 'hc410-JESUS-MEU-REI-GLORIOSO.mp3' },
  { n: '413', t: 'Meu Pastor', f: 'hc413-MEU-PASTOR.mp3' },
  { n: '441', t: 'A Chuva do Consolador', f: 'hc441-A-CHUVA-DO-CONSOLADOR.mp3' },
  { n: '445', t: 'Forasteiro aqui no mundo', f: 'hc445-FORASTEIRO-AQUI-NO-MUNDO.mp3' },
  { n: '451', t: 'Meu Jesus Vem', f: 'hc451-MEU-JESUS-VEM.mp3' },
  { n: '481', t: 'Jesus e sua humilhação', f: 'hc481-JESUS-E-SUA-HUMILHACAO.mp3' },
  // No site atual o 484 aponta para o arquivo do 481. Fica sem áudio até confirmarem o arquivo certo.
  { n: '484', t: 'Meus pecados Levou', f: '', pending: true, nota: 'áudio pendente' },

  { n: '503', t: 'Vidas consagradas ao Trabalho', f: 'hc503-VIDAS-CONSAGRADAS-AO-TRABALHO.mp3' },
  // No site atual o rótulo é 513, mas o arquivo é hc515. Confirmar o número.
  { n: '513', t: 'Se Cristo comigo vai', f: 'hc515-SE-CRISTO-COMIGO-VAI.mp3', pending: true, nota: 'confirmar número' },
  { n: '545', t: 'Porque Ele Vive', f: 'hc545-PORQUE-ELE-VIVE.mp3' }
];


/* ---------- Igrejas (página Igrejas) ---------- */
const CHURCHES = [
 {
  "nome": "Tabernáculo Bom Jardim",
  "rua": "Travessa 10, 1560 - Esquina com rua 8",
  "bairro": "Alto Alegre II",
  "cidade": "Maracanaú / Ceará",
  "fones": [
   "Em breve"
  ],
  "dirigente": [],
  "fotos": "igreja-maracanau"
 },
 {
  "nome": "Tabernáculo Bom Jardim",
  "rua": "Av. Eugênio Simões Pires, 196",
  "bairro": "Cristo Rei",
  "cidade": "São Sepé / Rio Grande do Sul",
  "fones": [
   "55 99965751"
  ],
  "dirigente": [
   "Local: Ir. Clobes"
  ]
 },
 {
  "nome": "Tabernáculo Bom Jardim",
  "rua": "Ruta 2, KM 17",
  "bairro": "Alto da Laranjeira",
  "cidade": "El Soberbio / Misiones / Argentina",
  "fones": [
   "Em breve"
  ],
  "dirigente": []
 },
 {
  "nome": "Tabernáculo Bom Jardim",
  "rua": "Tivil Coy, s/nº",
  "bairro": "Hospital",
  "cidade": "El Soberbio / Misiones / Argentina",
  "fones": [
   "Pastor: 00543755 225266"
  ],
  "dirigente": [
   "Pastor: Francisco Demontiê Santos Oliveira",
   "Local: Evang. Pablo Carvallo"
  ]
 },
 {
  "nome": "Tabernáculo Bom Jardim",
  "rua": "Rua Mário Gilberto Ferreira Esperança, 274",
  "bairro": "Roselândia",
  "cidade": "Novo Hamburgo / RS",
  "fones": [
   "(51) 8155.8414 - Ir. Vitor",
   "(51) 8240.8363 - Ir. Mário"
  ],
  "email": "irvitor@amensagemdameianoite.com.br",
  "dirigente": [
   "Pastor: Francisco Demontiê Santos Oliveira"
  ]
 },
 {
  "nome": "Tabernáculo da Mensagem",
  "rua": "Rod. Estruturante CE 095, KM 23",
  "bairro": "Planalto Cauípe",
  "cidade": "Caucaia / CE",
  "fones": [
   "041 (88) 9945.2068"
  ],
  "dirigente": [
   "Pastor: Antônio Ferreira"
  ]
 },
 {
  "nome": "Tabernáculo Bom Jardim",
  "rua": "Rua Cel Sérgio Bezerra Lima, 104",
  "bairro": "Conj. Marrocos, Bom Jardim",
  "cidade": "Fortaleza / Ceará",
  "fones": [
   "(85) 3497.5747 / 98811.9792 / 99691.5035"
  ],
  "dirigente": [
   "Pastor: Francisco Demontiê Santos Oliveira"
  ]
 },
 {
  "nome": "Tabernáculo Bom Jardim",
  "rua": "Alto Santa Isabel",
  "bairro": "Riacho Verde",
  "cidade": "Várzea Alegre / Ceará",
  "fones": [],
  "dirigente": [
   "Pastor: Francisco Demontiê Santos Oliveira"
  ]
 },
 {
  "nome": "Tabernáculo Bom Jardim",
  "rua": "Rua João da Mata, 18 A",
  "bairro": "São Benedito",
  "cidade": "Acarape / Ceará",
  "fones": [],
  "dirigente": [
   "Pastor: Cícero Freitas"
  ]
 },
 {
  "nome": "Tabernáculo Bom Jardim",
  "rua": "Rua Júlio de Castilhos, 309",
  "bairro": "Centro",
  "cidade": "Dilermando de Aguiar / RS",
  "fones": [
   "(85) 3497.5747 / 98811.9792 / 99691.5035"
  ],
  "dirigente": [
   "Pastor: Francisco Demontiê Santos Oliveira"
  ],
  "conferir": true
 }
];

/* ---------- Testemunhos (página Testemunhos) ---------- */
const TESTIMONIALS = [
 {
  "titulo": "Remédios como estes, nunca mais....",
  "quem": "Ir. Carlos",
  "texto": "Tomei também, carbonato de lítio, 300 mg, sertralina 50 mg e muitos outros que já nem lembro o nome, mas desde aquela noite de 2 de agosto de 2017 quando o nosso amado pastor pregava a mensagem, QUEM LHE TOCOU? Através da internet, Jesus Cristo me presenteou com o novo nascimento...",
  "img": "imagens/testemunhos-thumbs/thumb7.jpg",
  "href": "testemunho-irmao-carlos",
  "cta": "Continue lendo..."
 },
 {
  "titulo": "Posso correr novamente...",
  "quem": "Ir. Richard",
  "texto": "Pr. Demontiê Santos comentou conosco sobre o testemunho do Irmão Richard: Ele disse - Que tinha perdido a coordenação motora do corpo, depois do acidente. Ele disse ao Pastor que está muito feliz pois conseguiu correr novamente.",
  "img": "imagens/testemunhos-thumbs/thumb6.jpg",
  "href": "",
  "cta": "Vídeo indisponível"
 },
 {
  "titulo": "Os sinais seguem",
  "quem": "Ir. Isaías e seu testemunho",
  "texto": "A Testemunha - Meu filho Levi ele tem 7 anos, e alguns dias atrás ele chegou a tomar solvente pensando que era água... mas... Veja o que aconteceu...",
  "img": "imagens/testemunhos-thumbs/thumb1.jpg",
  "href": "https://www.amensagemdameianoite.com/wp_downloads_videos/galeria_dos_testemunhos/testemunho13.wmv",
  "cta": "Assistir vídeo"
 },
 {
  "titulo": "Cura de refluxo",
  "quem": "Irmã Camila e seu testemunho",
  "texto": "Era uma bactéria no estômago e a outra era refluxo, então o Doutor disse que eu tinha que fazer logo o tratamento do refluxo e da bactéria. Se você pode crer em seu pastor, então ele muito pode fazer por você. Veja o testemunho...",
  "img": "imagens/testemunhos-thumbs/thumb2.jpg",
  "href": "https://www.amensagemdameianoite.com/wp_downloads_videos/galeria_dos_testemunhos/testemunho12.wmv",
  "cta": "Assistir vídeo"
 },
 {
  "titulo": "O Deus que abre portas",
  "quem": "Irmão Tiago e seu testemunho",
  "texto": "Me disseram que com 15 dias iriam me dar a resposta e me mandaram um e-mail dizendo que eu não tinha passado nesta vaga... Me ajoelhei para que Deus revertesse a situação. Veja o que Deus fez, tudo depende de como você aceita...",
  "img": "imagens/testemunhos-thumbs/thumb3.jpg",
  "href": "https://www.amensagemdameianoite.com/wp_downloads_videos/galeria_dos_testemunhos/testemunho11.wmv",
  "cta": "Assistir vídeo"
 },
 {
  "titulo": "Pedra nos rins",
  "quem": "Irmã Márcia e seu testemunho",
  "texto": "Irmãos, a uns três meses atrás, eu vivia mendigando pão, eu não tinha como sustentar o meu lar, eu vivia lutando, tudo dava errado. Então uma noite eu fui dormir, entreguei meu lar ao Senhor Jesus Cristo, então eu senti uma presença...",
  "img": "imagens/testemunhos-thumbs/thumb4.jpg",
  "href": "https://www.amensagemdameianoite.com/wp_downloads_videos/galeria_dos_testemunhos/testemunho10.wmv",
  "cta": "Assistir vídeo"
 },
 {
  "titulo": "Cura de câncer",
  "quem": "Irmã Cleunice e seu testemunho",
  "texto": "Eu via que não era normal, aí eu fiquei sentindo aquelas dores e aquilo se agravando, se agravando. Assista e veja como Deus tem sua maneira singular de operar na vida de seus filhos...",
  "img": "imagens/testemunhos-thumbs/thumb5.jpg",
  "href": "https://www.amensagemdameianoite.com/wp_downloads_videos/galeria_dos_testemunhos/testemunho08.wmv",
  "cta": "Assistir vídeo"
 }
];

/* ---------- Documentos (página Documentos) ---------- */
const DOCUMENTS = [
 {
  "title": "Funcionamento dos diversos cargos na Igreja",
  "date": "03.11.2013",
  "img": "imagens/home/doc-guia-para-funcionamento-dos-diversos-cargos.gif",
  "text": "Guia para funcionamento dos diversos cargos...",
  "href": "https://amensagemdameianoite.com.br/pdf/guia_para_funcionamento_dos_diversos_cargos.pdf",
  "cta": "Abrir PDF"
 },
 {
  "title": "33 Razões, o verdadeiro batismo bíblico",
  "date": "27.11.2013",
  "img": "imagens/home/doc-33razoes.jpg",
  "text": "Trinta e Três razões por que batizar em Nome do Senhor Jesus Cristo...",
  "href": ""
 },
 {
  "title": "Documento Aqui me encontro, Ir. José Branham",
  "date": "03.11.2013",
  "img": "imagens/home/thumb-TabernacleBranham.jpg",
  "text": "Com respeito à duplicação, venda, tradução e distribuição geral dos sermões gravados e impressos.",
  "href": "https://www.amensagemdameianoite.com.br/aqui_me_encontro/Aqui_me_enc.pdf",
  "cta": "Abrir PDF"
 },
 {
  "title": "Devemos crer que Ir. José Branham é profeta?",
  "date": "03.11.2013",
  "img": "imagens/home/thumb-VGR.jpg",
  "text": "O que dizem as fitas sobre o Irmão José Branham...?",
  "href": "https://www.amensagemdameianoite.com.br/se-devemos-crer-e-isso/devemoscrer.pdf",
  "cta": "Abrir PDF"
 }
];

/* ---------- Pregações para baixar ou assistir (página Vídeos) ----------
   m = mês, items: d = data, t = tema, h = página da mensagem no site atual */
const VIDEOS = [
 {
  "m": "Abril de 2018",
  "items": [
   {
    "d": "16.04.2018",
    "t": "Culto de Oração com William Branham",
    "h": "pregacoes-assistir-culto-de-oracao-com-William-Branham"
   },
   {
    "d": "14.04.2018",
    "t": "Filhos Ilegítimos",
    "h": "pregacoes-assistir-filhos-ilegitimos"
   }
  ]
 },
 {
  "m": "Março de 2018",
  "items": [
   {
    "d": "25.03.2018",
    "t": "Vida Eterna",
    "h": "pregacoes-assistir-vida-eterna"
   },
   {
    "d": "18.03.2018",
    "t": "Poder da Vida e Poder da Morte",
    "h": "pregacoes-assistir-poder-da-vida-e-poder-da-morte"
   }
  ]
 },
 {
  "m": "Fevereiro de 2018",
  "items": [
   {
    "d": "05.02.2018",
    "t": "Não Acrescentar, não retirar",
    "h": "pregacoes-assistir-nao-acrescentar-nao-retirar"
   }
  ]
 },
 {
  "m": "Janeiro de 2018",
  "items": [
   {
    "d": "28.01.2018",
    "t": "A Noiva está em Gósen",
    "h": "pregacoes-assistir-a-noiva-esta-em-Gosen"
   }
  ]
 },
 {
  "m": "Dezembro de 2017",
  "items": [
   {
    "d": "10.12.2017",
    "t": "Benção e Maldição",
    "h": "pregacoes-assistir-bencao-e-maldicao"
   },
   {
    "d": "03.12.2017",
    "t": "O Verdadeiro Cristão da Mensagem",
    "h": "pregacoes-assistir-o-verdadeiro-cristao-da-Mensagem"
   }
  ]
 },
 {
  "m": "Novembro de 2017",
  "items": [
   {
    "d": "29.11.2017",
    "t": "Deus ainda permanece no trono",
    "h": "pregacoes-assistir-Deus-ainda-permanece-no-trono"
   },
   {
    "d": "26.11.2017",
    "t": "Discernindo o Corpo de Cristo",
    "h": "pregacoes-assistir-Discernindo-o-Corpo-de-Cristo"
   }
  ]
 },
 {
  "m": "Outubro de 2017",
  "items": [
   {
    "d": "15.10.2017",
    "t": "Palestra sobre Matrimônio, Casamento",
    "h": "pregacoes-assistir-matrimonio"
   },
   {
    "d": "11.10.2017",
    "t": "Aviva, ó Senhor, a tua obra no meio dos anos",
    "h": "pregacoes-assistir-aviva-oh-Senhor-a-tua-obra-no-meio-dos-anos"
   },
   {
    "d": "04.10.2017",
    "t": "Não entraram por causa da sua incredulidade",
    "h": "pregacoes-assistir-culto-nao-entraram-por-causa-da-sua-incredulidade"
   }
  ]
 },
 {
  "m": "Setembro de 2017",
  "items": [
   {
    "d": "20.09.2017",
    "t": "O Sétimo Anjo é Profeta",
    "h": "pregacoes-assistir-culto-o-setimo-anjo-e-Profeta"
   },
   {
    "d": "17.09.2017",
    "t": "A Semente da Serpente, deste, nestes dias",
    "h": "pregacoes-assistir-culto-a-semente-da-serpente-deste-nestes-dias"
   },
   {
    "d": "03.09.2017",
    "t": "Achará fé na terra quando o filho do homem se Manifestar?",
    "h": "pregacoes-assistir-culto-achara-fe-na-terra-quando-o-filho-do-homem-se-manifestar"
   }
  ]
 },
 {
  "m": "Agosto de 2017",
  "items": [
   {
    "d": "20.08.2017",
    "t": "A Terceira Puxada não será um espetáculo público",
    "h": "pregacoes-assistir-culto-a-terceira-puxada-nao-sera-um-espetaculo-publico"
   },
   {
    "d": "13.08.2017",
    "t": "Almas que estão em prisão agora",
    "h": "pregacoes-assistir-culto-almas-que-estao-em-prisao-agora"
   },
   {
    "d": "06.08.2017",
    "t": "Os 7 Trovões",
    "h": "pregacoes-assistir-culto-sete-trovoes"
   }
  ]
 },
 {
  "m": "Junho de 2017",
  "items": [
   {
    "d": "18.06.2017",
    "t": "Veja quem era ele",
    "h": "pregacoes-assistir-culto-Veja-quem-era-ele"
   },
   {
    "d": "14.06.2017",
    "t": "O Prazer do Cristão",
    "h": "pregacoes-assistir-culto-o-prazer-do-cristao"
   },
   {
    "d": "11.06.2017",
    "t": "E Bem aventurado é aquele que não se escandalizar em mim",
    "h": "pregacoes-assistir-culto-e-bem-aventurado-e-aquele-que-nao-se-escandalizar-em-mim"
   },
   {
    "d": "04.06.2017",
    "t": "Gratidão em meio as Provas",
    "h": "pregacoes-assistir-culto-gratidao-em-meio-as-provas"
   }
  ]
 },
 {
  "m": "Maio de 2017",
  "items": [
   {
    "d": "28.05.2017",
    "t": "O Evangelho do Reino de Deus",
    "h": "pregacoes-assistir-culto-O-Evangelho-do-Reino-de-Deus"
   },
   {
    "d": "14.05.2017",
    "t": "Paradoxo",
    "h": "pregacoes-assistir-culto-paradoxo"
   },
   {
    "d": "07.05.2017",
    "t": "Série Namoro, Casamento e Divórcio - Divórcio Parte II",
    "h": "pregacoes-assistir-culto-serie-casamento-e-divorcio-mensagem-casamento-parte4de4"
   }
  ]
 },
 {
  "m": "Abril de 2017",
  "items": [
   {
    "d": "30.04.2017",
    "t": "Série Namoro, Casamento e Divórcio - Divórcio Parte I",
    "h": "pregacoes-assistir-culto-serie-casamento-e-divorcio-mensagem-casamento-parte3de4"
   },
   {
    "d": "23.04.2017",
    "t": "Série Namoro, Casamento e Divórcio - Casamento",
    "h": "pregacoes-assistir-culto-serie-casamento-e-divorcio-mensagem-casamento-parte2de4"
   },
   {
    "d": "19.04.2017",
    "t": "Palavras Ociosas",
    "h": "pregacoes-assistir-culto-palavras-ociosas"
   },
   {
    "d": "12.04.2017",
    "t": "Série Namoro, Casamento e Divórcio - Namoro Cristão",
    "h": "pregacoes-assistir-culto-serie-casamento-e-divorcio-mensagem-namoro-cristao-parte1de4"
   }
  ]
 },
 {
  "m": "Março de 2017",
  "items": [
   {
    "d": "26.03.2017",
    "t": "O Bloqueio de Deus",
    "h": "pregacoes-assistir-culto-o-bloqueio-de-Deus"
   }
  ]
 },
 {
  "m": "Fevereiro de 2017",
  "items": [
   {
    "d": "12.02.2017",
    "t": "Qual o Cristo que precisamos?",
    "h": "pregacao-assistir-culto-Qual-o-Cristo-que-precisamos"
   }
  ]
 },
 {
  "m": "Novembro de 2016",
  "items": [
   {
    "d": "13.11.2016",
    "t": "A Vinda do Senhor",
    "h": "pregacao-assistir-culto-a-Vinda-do-Senhor"
   },
   {
    "d": "06.11.2016",
    "t": "A Noiva sabe quando será a vinda do Noivo",
    "h": "pregacao-assistir-culto-A-Noiva-sabe-quando-sera-a-vinda-do-Noivo"
   }
  ]
 },
 {
  "m": "Outubro de 2016",
  "items": [
   {
    "d": "30.10.2016",
    "t": "O Amor Ágape e o Amor Fileo",
    "h": "pregacao-assistir-culto-O-Amor-Agape-e-o-Amor-Fileo"
   },
   {
    "d": "16.10.2016",
    "t": "A Igreja Eleita",
    "h": "pregacao-assistir-culto-A-Igreja-Eleita"
   },
   {
    "d": "09.10.2016",
    "t": "Se você fosse Pastor gostaria de ter uma pessoa igual a você como ovelha?",
    "h": "pregacao-assistir-culto-Ovelha-como-você"
   }
  ]
 },
 {
  "m": "Agosto de 2016",
  "items": [
   {
    "d": "21.08.2016",
    "t": "O Vèu de Deus",
    "h": "pregacao-assistir-culto-o-veu-de-Deus"
   },
   {
    "d": "14.08.2016",
    "t": "Rejeitar essa Mensagem fará você entrar na tribulação",
    "h": "pregacao-assistir-culto-rejeitar-essa-Mensagem-fara-voce-entrar-na-tribulacao"
   },
   {
    "d": "07.08.2016",
    "t": "Quando o ensino é prejudicial",
    "h": "pregacao-assistir-culto-quando-o-ensino-e-prejudicial"
   }
  ]
 },
 {
  "m": "Julho de 2016",
  "items": [
   {
    "d": "31.07.2016",
    "t": "Espada de Gideão",
    "h": "pregacao-assistir-culto-espada-de-gideao"
   }
  ]
 },
 {
  "m": "Junho de 2016",
  "items": [
   {
    "d": "21.06.2016",
    "t": "Sede Perfeitos",
    "h": "pregacao-assistir-culto-Sede-Perfeitos"
   },
   {
    "d": "12.06.2016",
    "t": "A Árvore da Ciência do Bem e do Mal está na nossa casa",
    "h": "pregacao-assistir-culto-A-arvore-da-ciencia-do-Bem-e-do-Mal-esta-na-nossa-casa"
   },
   {
    "d": "05.06.2016",
    "t": "A Dracma aponta a II Vinda de Cristo",
    "h": "pregacao-assistir-culto-A-Dracma-Aponta-a-II-Vinda-de-Jesus-Cristo"
   }
  ]
 },
 {
  "m": "Maio de 2016",
  "items": [
   {
    "d": "10.05.2016",
    "t": "As Duas Virgens - Duas Noivas",
    "h": "pregacao-assistir-culto-as-duas-virgens"
   },
   {
    "d": "08.05.2016",
    "t": "Nenhum homem tem direito de entrar no Sagrado Púlpito a pregar a Palavra até que haja feito assim como Moisés",
    "h": "pregacao-assistir-culto-nenhum-homem-tem-direito-de-entrar-no-Sagrado-Pulpito-a-pregar-a-Palavra-ate-que-haja-feito-assim-como-Moises"
   }
  ]
 },
 {
  "m": "Abril de 2016",
  "items": [
   {
    "d": "10.04.2016",
    "t": "Possessão, Espíritos Sedutores",
    "h": "pregacao-assistir-culto-possessao-espiritos-sedutores"
   }
  ]
 },
 {
  "m": "Janeiro de 2016",
  "items": [
   {
    "d": "17.01.2016",
    "t": "Será a noiva congregada em um lugar para o Rapto? Ou será em Tucson JeffersonVille? Ou Franca São Paulo?",
    "h": "pregacao-assistir-culto-sera-a-noiva-congregada-em-um-lugar-para-o-rapto"
   },
   {
    "d": "10.01.2016",
    "t": "Revelação da Revelação",
    "h": "pregacao-assistir-culto-revelacao-da-revelacao"
   },
   {
    "d": "03.01.2016",
    "t": "Verdadeiros Adoradores",
    "h": "pregacao-assistir-culto-verdadeiros-adoradores"
   }
  ]
 },
 {
  "m": "Dezembro de 2015",
  "items": [
   {
    "d": "29.12.2015",
    "t": "Crucificando os efeitos da Mensagem para o povo",
    "h": "pregacao-assistir-culto-crucificando-os-efeitos-da-mensagem-para-o-povo"
   },
   {
    "d": "22.12.2015",
    "t": "Tradições de Homens,Invalidando os efeitos da Mensagem",
    "h": "pregacao-assistir-culto-tradicoes-de-homens-invalidando-os-efeitos-da-mensagem"
   },
   {
    "d": "08.12.2015",
    "t": "Pai de Caim",
    "h": "pregacao-assistir-culto-pai-de-caim"
   },
   {
    "d": "06.12.2015",
    "t": "Existe no meio do Povo a Fé e a dúvida",
    "h": "pregacao-assistir-culto-existe-no-meio-do-povo-A-Fe-e-a-duvida"
   }
  ]
 },
 {
  "m": "Outubro de 2015",
  "items": [
   {
    "d": "06.10.2015",
    "t": "Quinta Dimensão",
    "h": "pregacao-assistir-culto-quinta-dimensao"
   }
  ]
 },
 {
  "m": "Setembro de 2015",
  "items": [
   {
    "d": "20.09.2015",
    "t": "Falsa Comunhão",
    "h": "pregacao-assistir-culto-falsa-comunhao"
   },
   {
    "d": "13.09.2015",
    "t": "Aquilo que o homem plantar, isto colherá",
    "h": "pregacao-assistir-culto-aquilo-que-o-homem-plantar-isto-colhera"
   },
   {
    "d": "06.09.2015",
    "t": "Ninguém pode chamar Jesus de Senhor",
    "h": "pregacao-assistir-culto-ninguem-pode-chamar-Jesus-de-Senhor"
   }
  ]
 },
 {
  "m": "Agosto de 2015",
  "items": [
   {
    "d": "30.08.2015",
    "t": "Anátema",
    "h": "pregacao-assistir-culto-apresentacao-anatema"
   },
   {
    "d": "30.08.2015",
    "t": "La Restauración de la Árbol Novia",
    "h": "pregacao-assistir-culto-apresentacao-la-restauracion-de-la-arbol-novia"
   },
   {
    "d": "29.08.2015",
    "t": "A Deidade",
    "h": "pregacao-assistir-culto-apresentacao-a-deidade"
   }
  ]
 },
 {
  "m": "Julho de 2015",
  "items": [
   {
    "d": "21.07.2015",
    "t": "Pecado para a Morte",
    "h": "pregacoes-assistir-culto-pecado-para-a-morte"
   },
   {
    "d": "19.07.2015",
    "t": "Não temos mais consciência de Pecado",
    "h": "pregacoes-assistir-culto-nao-temos-mais-consciencia-de-pecado"
   },
   {
    "d": "12.07.2015",
    "t": "A Noiva de Cristo teria um Ministério antes do Arrebatamento?",
    "h": "pregacoes-assistir-culto-ministerio-da-noiva"
   },
   {
    "d": "07.07.2015",
    "t": "A Paz de Cristo",
    "h": "pregacao-assistir-culto-a-paz-de-Cristo"
   },
   {
    "d": "05.07.2015",
    "t": "Você é responsável pelo Evangelho",
    "h": "pregacao-assistir-culto-voce-eh-responsavel-pelo-Evangelho"
   }
  ]
 },
 {
  "m": "Junho de 2015",
  "items": [
   {
    "d": "28.06.2015",
    "t": "Olhando para o Invisível",
    "h": "pregacao-assistir-culto-olhando-para-o-invisivel"
   },
   {
    "d": "14.06.2015",
    "t": "O Meu Absoluto",
    "h": "pregacao-assistir-culto-o-meu-absoluto"
   },
   {
    "d": "07.06.2015",
    "t": "Por quem você tem trocado Jesus?",
    "h": "pregacao-assistir-culto-por-quem-voce-tem-trocado-Jesus"
   },
   {
    "d": "02.06.2015",
    "t": "A Nova Ordem Mundial",
    "h": "pregacao-assistir-culto-a-nova-ordem-mundial"
   }
  ]
 },
 {
  "m": "Maio de 2015",
  "items": [
   {
    "d": "31.05.2015",
    "t": "Não, você não o tinha",
    "h": "pregacao-assistir-culto-nao-voce-nao-o-tinha"
   },
   {
    "d": "24.05.2015",
    "t": "Fé compartilhada",
    "h": "pregacao-assistir-culto-fe-compartilhada"
   },
   {
    "d": "19.05.2015",
    "t": "A Igreja tem Espírito",
    "h": "pregacao-assistir-culto-a-igreja-tem-espirito"
   },
   {
    "d": "12.05.2015",
    "t": "As profundezas de Satanás",
    "h": "pregacao-assistir-culto-as-profundezas-de-satanas"
   },
   {
    "d": "10.05.2015",
    "t": "Humanizando a Mensagem, Humanizando a Salvação",
    "h": "pregacao-assistir-culto-humanizando-a-mensagem-humanizando-a-salvacao"
   }
  ]
 },
 {
  "m": "Março de 2015",
  "items": [
   {
    "d": "08.03.2015",
    "t": "Inspiração",
    "h": "pregacao-assistir-culto-inspiracao"
   },
   {
    "d": "01.03.2015",
    "t": "Reprovação",
    "h": "pregacao-assistir-culto-reprovacao"
   }
  ]
 },
 {
  "m": "Fevereiro de 2015",
  "items": [
   {
    "d": "08.02.2015",
    "t": "A Marca da Besta",
    "h": "pregacao-assistir-culto-a-marca-da-besta"
   },
   {
    "d": "01.02.2015",
    "t": "Semana solene de Jejum e Oração.",
    "h": "pregacao-assistir-culto-encerramento-semana-solene-jejum-e-oracao"
   }
  ]
 },
 {
  "m": "Janeiro de 2015",
  "items": [
   {
    "d": "27.01.2015",
    "t": "O Caminho do Homem é sempre errado",
    "h": "pregacao-assistir-culto-o-caminho-do-homem-eh-sempre-errado"
   },
   {
    "d": "04.01.2015",
    "t": "Irá a Igreja antes da Tribulação",
    "h": "pregacao-assistir-culto-ira-a-igreja-antes-da-tribulacao"
   }
  ]
 }
];

