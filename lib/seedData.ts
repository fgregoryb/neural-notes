export interface SeedCluster {
  key: string
  name: string
  color: string
}

export interface SeedNote {
  key: string
  cluster: string
  title: string
  content: string
  tags: [string, string]
  context: 'work' | 'personal' | 'reading'
  source: 'manual' | 'clip' | 'voice'
  daysAgo: number
}

export interface SeedConnection {
  a: string
  b: string
  strength: number
  kind: 'link' | 'tension'
  explanation: string
}

export const SEED_CLUSTERS: SeedCluster[] = [
  { key: 'c0', name: 'Código & Carreira Dev', color: '#7c83ff' },
  { key: 'c1', name: 'Inteligência Artificial', color: '#60a5fa' },
  { key: 'c2', name: 'Estoicismo & Filosofia', color: '#a78bfa' },
  { key: 'c3', name: 'Hábitos & Rotina', color: '#2dd4bf' },
  { key: 'c4', name: 'Aprendizado & Estudo', color: '#22d3ee' },
  { key: 'c5', name: 'Corpo & Energia', color: '#fbbf24' },
  { key: 'c6', name: 'Dúvidas & Sentido', color: '#f472b6' },
  { key: 'c7', name: 'Jesus Cristo & Evangelhos', color: '#f87171' },
  { key: 'c8', name: 'Sêneca & Cartas a Lucílio', color: '#c084fc' },
  { key: 'c9', name: 'Tecnologia & Sociedade', color: '#38bdf8' },
  { key: 'c10', name: 'Natureza Humana', color: '#fb923c' },
  { key: 'c11', name: 'Comunicação & Relações', color: '#34d399' },
]

export const SEED_NOTES: SeedNote[] = [
  // ── c0 · Código & Carreira Dev (recente, daysAgo pequeno) ──────────────
  {
    key: 'n_portfolio',
    cluster: 'c0',
    title: 'O Neural Notes é meu projeto âncora',
    content:
      'Decidi que esse app vai ser a peça central do meu portfólio. Em vez de dez projetinhos de tutorial, quero **uma coisa só, profunda**, que eu consiga explicar em qualquer entrevista.',
    tags: ['portfolio', 'projetos'],
    context: 'work',
    source: 'manual',
    daysAgo: 3,
  },
  {
    key: 'n_typescript_strict',
    cluster: 'c0',
    title: 'Ligar o strict mode dói, mas vale',
    content:
      'Ativei `strict: true` no tsconfig e apareceram uns 40 erros. Doloroso, mas cada erro era um bug real esperando para acontecer. Prefiro brigar com o compilador agora do que com o usuário depois.',
    tags: ['typescript', 'qualidade'],
    context: 'work',
    source: 'manual',
    daysAgo: 6,
  },
  {
    key: 'n_commit_pequeno',
    cluster: 'c0',
    title: 'Commits pequenos me salvam',
    content:
      'Quando eu commito de pouco em pouco, consigo voltar atrás sem pânico. Commit gigante de fim de dia é uma armadilha — ninguém entende nada depois, nem eu.',
    tags: ['git', 'workflow'],
    context: 'work',
    source: 'manual',
    daysAgo: 9,
  },
  {
    key: 'n_ler_codigo',
    cluster: 'c0',
    title: 'Ler código é subestimado',
    content:
      'Passei a tarde lendo o código-fonte do Nuxt e aprendi mais do que em vários tutoriais. Ler código bom é como ler um autor que escreve melhor que você.',
    tags: ['leitura', 'nuxt'],
    context: 'work',
    source: 'manual',
    daysAgo: 14,
  },
  {
    key: 'n_impostor',
    cluster: 'c0',
    title: 'Síndrome do impostor no code review',
    content:
      'Toda vez que abro um PR sinto que vão descobrir que eu não sei nada. Mas reparei: quem realmente não sabe, não fica com medo de ser descoberto. O medo talvez seja sinal de que eu me importo.',
    tags: ['impostor', 'carreira'],
    context: 'work',
    source: 'voice',
    daysAgo: 11,
  },
  {
    key: 'n_refatorar',
    cluster: 'c0',
    title: 'Refatorar não é perder tempo',
    content:
      'Sempre senti culpa de gastar tempo "só" arrumando código que já funciona. Mas código que dá medo de mexer é código que vai te travar daqui a um mês.',
    tags: ['refatoracao', 'manutencao'],
    context: 'work',
    source: 'manual',
    daysAgo: 18,
  },

  // ── c1 · Inteligência Artificial (recente) ─────────────────────────────
  {
    key: 'n_ia_par',
    cluster: 'c1',
    title: 'IA como par de programação',
    content:
      'Uso a IA como um colega que nunca cansa de responder pergunta boba. Mas reparei que quando aceito a resposta sem pensar, aprendo zero. O truque é usar como espelho, não como muleta.',
    tags: ['ia', 'aprendizado'],
    context: 'work',
    source: 'manual',
    daysAgo: 4,
  },
  {
    key: 'n_ia_delegar',
    cluster: 'c1',
    title: 'Será que estou terceirizando meu pensar?',
    content:
      'Me peguei pedindo pra IA resolver uma coisa que eu deveria pensar sozinho. Tem horas que a velocidade me rouba o entendimento. Atalho demais vira buraco.',
    tags: ['ia', 'pensamento'],
    context: 'personal',
    source: 'voice',
    daysAgo: 7,
  },
  {
    key: 'n_ia_embeddings',
    cluster: 'c1',
    title: 'Embeddings finalmente fizeram sentido',
    content:
      'Demorou, mas entendi embeddings: transformar significado em coordenadas. Ideias parecidas ficam perto no espaço. É quase a mesma ideia do Neural Notes — notas próximas no sentido viram conexões.',
    tags: ['embeddings', 'ia'],
    context: 'work',
    source: 'manual',
    daysAgo: 12,
  },
  {
    key: 'n_ia_prompt',
    cluster: 'c1',
    title: 'Prompt bom é pensamento claro',
    content:
      'Escrever um bom prompt me obriga a saber exatamente o que eu quero. Metade das vezes o problema não era o modelo — era eu não saber formular a pergunta.',
    tags: ['prompt', 'clareza'],
    context: 'work',
    source: 'manual',
    daysAgo: 8,
  },
  {
    key: 'n_ia_medo',
    cluster: 'c1',
    title: 'A IA vai me substituir como júnior?',
    content:
      'Bate um medo de a IA fazer o trabalho de júnior melhor que eu. Mas talvez o valor nunca tenha sido digitar código — e sim entender o problema das pessoas. Isso ela ainda não faz.',
    tags: ['ia', 'carreira'],
    context: 'personal',
    source: 'voice',
    daysAgo: 5,
  },
  {
    key: 'n_ia_huberman_foco',
    cluster: 'c1',
    title: 'Huberman e o custo de trocar de contexto',
    content:
      'No podcast do Huberman ouvi sobre o custo neurológico de alternar tarefas. Conectei na hora com IA: usar a IA pra tudo me deixa pulando de contexto o tempo todo, e meu foco se esfarela.',
    tags: ['huberman', 'foco'],
    context: 'reading',
    source: 'clip',
    daysAgo: 16,
  },

  // ── c2 · Estoicismo & Filosofia (pode ser mais antigo) ─────────────────
  {
    key: 'n_seneca_tempo',
    cluster: 'c2',
    title: 'Sêneca: ninguém te devolve o tempo',
    content:
      'Em *Cartas de um Estoico*, Sêneca diz que protegemos dinheiro e bens, mas damos nosso tempo a qualquer um. Isso me bateu fundo. Tempo é a única coisa que eu não recupero.',
    tags: ['seneca', 'tempo'],
    context: 'reading',
    source: 'clip',
    daysAgo: 120,
  },
  {
    key: 'n_dicotomia',
    cluster: 'c2',
    title: 'A dicotomia do controle',
    content:
      'O que depende de mim e o que não depende. Quase toda ansiedade minha mora do lado que não depende de mim. Separar as duas colunas já acalma metade da angústia.',
    tags: ['controle', 'ansiedade'],
    context: 'reading',
    source: 'manual',
    daysAgo: 95,
  },
  {
    key: 'n_memento_mori',
    cluster: 'c2',
    title: 'Memento mori sem morbidez',
    content:
      'Lembrar que vou morrer não é mórbido — é o que dá peso às escolhas. Se eu tivesse mais mil anos, eu adiaria tudo. A finitude é o que me faz começar hoje.',
    tags: ['mortalidade', 'urgencia'],
    context: 'reading',
    source: 'manual',
    daysAgo: 140,
  },
  {
    key: 'n_premeditatio',
    cluster: 'c2',
    title: 'Premeditatio malorum antes de entrevistas',
    content:
      'Imaginar o pior antes acontecer tira o veneno do medo. Antes de entrevista de emprego, eu visualizo a recusa. Quando chega, já não me derruba — eu já tinha visitado aquilo.',
    tags: ['estoicismo', 'medo'],
    context: 'reading',
    source: 'manual',
    daysAgo: 70,
  },
  {
    key: 'n_amor_fati',
    cluster: 'c2',
    title: 'Amor fati: amar o que acontece',
    content:
      'Não só aceitar o destino, mas querer que tenha sido assim. Os anos que perdi "errados" me trouxeram aqui. Difícil de praticar, mas é a forma mais madura de paz que conheço.',
    tags: ['amor-fati', 'aceitacao'],
    context: 'reading',
    source: 'manual',
    daysAgo: 160,
  },
  {
    key: 'n_suficiente',
    cluster: 'c2',
    title: 'O quanto é o suficiente?',
    content:
      'Sêneca dizia que ser pobre não é ter pouco, é querer mais. Eu vivo querendo a próxima skill, o próximo cargo. Quando vou parar pra dizer "isso aqui já basta"?',
    tags: ['suficiencia', 'ambicao'],
    context: 'reading',
    source: 'voice',
    daysAgo: 55,
  },

  // ── c3 · Hábitos & Rotina ──────────────────────────────────────────────
  {
    key: 'n_acordar_cedo',
    cluster: 'c3',
    title: 'Acordar cedo mudou meu dia',
    content:
      'Acordando às 5h30 eu ganho duas horas que são só minhas, antes do mundo acordar. Não é sobre dormir pouco — é sobre ter um pedaço do dia que ninguém me toma.',
    tags: ['rotina', 'manha'],
    context: 'personal',
    source: 'manual',
    daysAgo: 22,
  },
  {
    key: 'n_journaling',
    cluster: 'c3',
    title: 'Journaling esvazia a cabeça',
    content:
      'Escrever de manhã é como passar um pano na mente embaçada. Pensamento que fica rodando na cabeça vira ruído; no papel, vira problema resolvível.',
    tags: ['journaling', 'clareza'],
    context: 'personal',
    source: 'manual',
    daysAgo: 28,
  },
  {
    key: 'n_academia',
    cluster: 'c3',
    title: 'Academia não é sobre estética',
    content:
      'Vou pra academia mais pela cabeça do que pelo corpo. Levantar peso me ensina que desconforto controlado constrói força — e isso vale pra código também.',
    tags: ['academia', 'disciplina'],
    context: 'personal',
    source: 'manual',
    daysAgo: 33,
  },
  {
    key: 'n_streak',
    cluster: 'c3',
    title: 'A tirania do streak',
    content:
      'Tenho 47 dias seguidos de estudo e começo a sentir medo de quebrar a sequência. Mas se o streak vira chefe, eu virei refém de um número em vez de dono do meu hábito.',
    tags: ['habitos', 'pressao'],
    context: 'personal',
    source: 'voice',
    daysAgo: 19,
  },
  {
    key: 'n_dois_minutos',
    cluster: 'c3',
    title: 'A regra dos dois minutos',
    content:
      'Quando não tô a fim de estudar, eu prometo só dois minutos. Quase sempre os dois minutos viram uma hora. O difícil nunca é continuar — é começar.',
    tags: ['habitos', 'inicio'],
    context: 'personal',
    source: 'manual',
    daysAgo: 40,
  },

  // ── c4 · Aprendizado & Estudo ──────────────────────────────────────────
  {
    key: 'n_duas_horas',
    cluster: 'c4',
    title: 'Duas horas por dia, todo dia',
    content:
      'Defini duas horas de estudo diário como inegociável. Duas horas parece pouco, mas multiplica: são mais de 700 horas por ano. Constância vence intensidade.',
    tags: ['estudo', 'constancia'],
    context: 'personal',
    source: 'manual',
    daysAgo: 25,
  },
  {
    key: 'n_think_again',
    cluster: 'c4',
    title: 'Think Again: a coragem de mudar de ideia',
    content:
      'Adam Grant fala em *Think Again* sobre pensar como cientista: tratar suas opiniões como hipóteses, não como identidade. Eu defendo opinião como se fosse time de futebol — preciso parar.',
    tags: ['adam-grant', 'mentalidade'],
    context: 'reading',
    source: 'clip',
    daysAgo: 60,
  },
  {
    key: 'n_feynman',
    cluster: 'c4',
    title: 'Técnica Feynman: ensinar pra entender',
    content:
      'Se eu não consigo explicar pra um leigo, eu não entendi de verdade. Comecei a "ensinar" o que estudo pro app, escrevendo notas como se fosse pra outra pessoa.',
    tags: ['feynman', 'metodo'],
    context: 'personal',
    source: 'manual',
    daysAgo: 45,
  },
  {
    key: 'n_repeticao',
    cluster: 'c4',
    title: 'Repetição espaçada funciona mesmo',
    content:
      'Revisar uma coisa no dia seguinte, depois em três dias, depois numa semana. Parece bobo, mas o que eu revisei assim eu não esqueci mais. O cérebro guarda o que ele acha que vai precisar de novo.',
    tags: ['memoria', 'revisao'],
    context: 'personal',
    source: 'manual',
    daysAgo: 50,
  },
  {
    key: 'n_profundidade',
    cluster: 'c4',
    title: 'Largura ou profundidade?',
    content:
      'Vivo dividido entre aprender um pouco de tudo ou muito de uma coisa. Acho que como júnior preciso de uma base larga, mas escolher uma coisa pra ir fundo é o que vai me diferenciar.',
    tags: ['estrategia', 'foco'],
    context: 'personal',
    source: 'voice',
    daysAgo: 38,
  },

  // ── c5 · Corpo & Energia ───────────────────────────────────────────────
  {
    key: 'n_luz_manha',
    cluster: 'c5',
    title: 'Luz do sol logo de manhã',
    content:
      'Huberman insiste em pegar luz natural nos primeiros minutos do dia para ancorar o ritmo circadiano. Comecei a tomar café na janela e juro que durmo melhor à noite.',
    tags: ['huberman', 'circadiano'],
    context: 'reading',
    source: 'clip',
    daysAgo: 30,
  },
  {
    key: 'n_sono',
    cluster: 'c5',
    title: 'Sono é a base de tudo',
    content:
      'Já tentei comprar produtividade cortando sono. Sempre saiu caro: código pior, humor pior, foco pior. Dormir não é preguiça, é manutenção da máquina.',
    tags: ['sono', 'energia'],
    context: 'personal',
    source: 'manual',
    daysAgo: 35,
  },
  {
    key: 'n_cafeina',
    cluster: 'c5',
    title: 'Cafeína: timing importa',
    content:
      'Aprendi a esperar 90 minutos depois de acordar pra tomar café. Tomar logo que acordo me dava aquele crash no meio da tarde. Pequeno ajuste, diferença grande na energia.',
    tags: ['cafeina', 'foco'],
    context: 'reading',
    source: 'clip',
    daysAgo: 42,
  },
  {
    key: 'n_caminhada',
    cluster: 'c5',
    title: 'Caminhar destrava problema',
    content:
      'Quando travo num bug, levanto e dou uma volta. A solução quase sempre aparece longe da tela. Parece que o corpo em movimento solta a mente presa.',
    tags: ['caminhada', 'criatividade'],
    context: 'personal',
    source: 'manual',
    daysAgo: 26,
  },
  {
    key: 'n_respiracao',
    cluster: 'c5',
    title: 'Respiração pra baixar a ansiedade',
    content:
      'Um suspiro fisiológico — duas inspirações pelo nariz e uma longa expiração — acalma na hora. Uso antes de reunião difícil. É o atalho mais barato que existe pra resetar o sistema.',
    tags: ['respiracao', 'ansiedade'],
    context: 'reading',
    source: 'clip',
    daysAgo: 48,
  },

  // ── c6 · Dúvidas & Sentido (inclui o hub) ──────────────────────────────
  {
    key: 'n_hub_vale_pena',
    cluster: 'c6',
    title: 'Vale a pena seguir como dev?',
    content:
      'Volta e meia me pego perguntando se escolhi o caminho certo. Tem dia que amo programar, tem dia que duvido de tudo. Acho que essa pergunta é menos sobre a área e mais sobre eu querer garantia onde não existe.',
    tags: ['carreira', 'duvida'],
    context: 'personal',
    source: 'voice',
    daysAgo: 2,
  },
  {
    key: 'n_proposito',
    cluster: 'c6',
    title: 'Propósito se constrói, não se encontra',
    content:
      'Vivia esperando "descobrir" minha vocação como quem acha uma carteira na rua. Hoje acho que propósito não se acha — se constrói, no caminho, fazendo. Espera passiva não revela nada.',
    tags: ['proposito', 'sentido'],
    context: 'personal',
    source: 'manual',
    daysAgo: 24,
  },
  {
    key: 'n_comparacao',
    cluster: 'c6',
    title: 'Parar de comparar minha timeline',
    content:
      'Vejo devs mais novos com mais experiência e me desespero. Mas a linha do tempo de cada um é diferente. Comparar meu capítulo 2 com o capítulo 10 de outro é injusto comigo.',
    tags: ['comparacao', 'ansiedade'],
    context: 'personal',
    source: 'voice',
    daysAgo: 17,
  },
  {
    key: 'n_medo_errar',
    cluster: 'c6',
    title: 'O medo de escolher errado',
    content:
      'Travo em decisões com medo de fechar portas. Mas reparei: não escolher também é uma escolha, e geralmente a pior. Estrada nenhuma é totalmente certa antes de ser percorrida.',
    tags: ['decisao', 'medo'],
    context: 'personal',
    source: 'manual',
    daysAgo: 20,
  },
  {
    key: 'n_quem_eu_quero',
    cluster: 'c6',
    title: 'Quem eu quero ser daqui a 5 anos?',
    content:
      'Pensei em vez de "o que eu quero ter", "quem eu quero ser". Mudou tudo. Não quero só um cargo — quero ser alguém que pensa claro, ajuda gente e dorme em paz.',
    tags: ['futuro', 'identidade'],
    context: 'personal',
    source: 'manual',
    daysAgo: 13,
  },
  {
    key: 'n_solidao_foco',
    cluster: 'c6',
    title: 'A solidão de quem foca',
    content:
      'Escolher estudar de manhã enquanto os amigos saem cobra um preço silencioso. Não me arrependo, mas seria desonesto dizer que não pesa. Todo foco tem um custo de ausência.',
    tags: ['solidao', 'escolha'],
    context: 'personal',
    source: 'voice',
    daysAgo: 31,
  },
  {
    key: 'n_legado',
    cluster: 'c6',
    title: 'O que eu deixo além do código?',
    content:
      'Código vira legado em poucos anos. Me pego pensando: o que sobra de mim que não é deletável? Talvez as pessoas que ajudei a aprender valham mais que qualquer commit.',
    tags: ['legado', 'sentido'],
    context: 'personal',
    source: 'manual',
    daysAgo: 75,
  },

  // ── c7 · Jesus Cristo & Evangelhos ──────────────────────────────────────
  {
    key: 'n_jc_sermao_montanha',
    cluster: 'c7',
    title: 'O Sermão da Montanha vira tudo ao contrário',
    content:
      'Bem-aventurados os pobres de espírito, os que choram, os mansos — tudo que o mundo despreza, Jesus chama de bendito. É uma régua de valor completamente invertida da que eu uso no dia a dia.',
    tags: ['jesus', 'sermao-da-montanha'],
    context: 'reading',
    source: 'clip',
    daysAgo: 5,
  },
  {
    key: 'n_jc_perdao_setenta',
    cluster: 'c7',
    title: 'Perdoar setenta vezes sete',
    content:
      'Pedro pergunta até quando deve perdoar e Jesus responde com um número absurdo de propósito. Perdão não é uma transação que se encerra — é uma prática que se repete sempre que for preciso.',
    tags: ['perdao', 'jesus'],
    context: 'reading',
    source: 'manual',
    daysAgo: 12,
  },
  {
    key: 'n_jc_filho_prodigo',
    cluster: 'c7',
    title: 'O pai que corre antes do pedido de perdão',
    content:
      'Na parábola do filho pródigo, o pai vê o filho de longe e corre ao encontro dele — antes de qualquer desculpa ser dita. A graça chega antes do arrependimento, não depois.',
    tags: ['parabola', 'graca'],
    context: 'reading',
    source: 'clip',
    daysAgo: 18,
  },
  {
    key: 'n_jc_jugo_leve',
    cluster: 'c7',
    title: 'Meu jugo é leve',
    content:
      '"Vinde a mim... porque o meu jugo é suave e o meu fardo é leve." Sempre associei fé a peso e obrigação. Esse convite é o oposto: descanso, não mais uma lista de tarefas espirituais.',
    tags: ['fe', 'descanso'],
    context: 'personal',
    source: 'voice',
    daysAgo: 3,
  },
  {
    key: 'n_jc_julgar',
    cluster: 'c7',
    title: 'Tira primeiro a trave do teu olho',
    content:
      'A crítica que faço dos outros costuma apontar exatamente pro que eu mais nego em mim mesmo. Antes de corrigir o cisco no outro, eu deveria olhar a trave que carrego.',
    tags: ['julgamento', 'autoconhecimento'],
    context: 'personal',
    source: 'manual',
    daysAgo: 9,
  },
  {
    key: 'n_jc_jovem_rico',
    cluster: 'c7',
    title: 'O jovem rico e o apego que eu não vejo',
    content:
      'Jesus pede pro jovem rico vender tudo — não porque riqueza é pecado, mas porque aquilo era especificamente o que ele não conseguia soltar. Fico pensando qual seria o meu "vende tudo".',
    tags: ['apego', 'riqueza'],
    context: 'reading',
    source: 'clip',
    daysAgo: 27,
  },
  {
    key: 'n_jc_lava_pes',
    cluster: 'c7',
    title: 'Lavar os pés é liderar',
    content:
      'Antes da última ceia, Jesus lava o pé dos discípulos — o trabalho mais humilde da casa. **Serviço como a forma mais alta de autoridade**, não a mais baixa. Penso nisso liderando qualquer projeto.',
    tags: ['servico', 'lideranca'],
    context: 'work',
    source: 'manual',
    daysAgo: 14,
  },
  {
    key: 'n_jc_amai_inimigos',
    cluster: 'c7',
    title: 'Amar quem te ofende não é fraqueza',
    content:
      '"Amai os vossos inimigos" não é sobre sentimento, é sobre decisão: não devolver o mal com mal. O oposto de amor ali não é odiar — é a indiferença que finge que a ofensa não te tocou.',
    tags: ['inimigos', 'perdao'],
    context: 'personal',
    source: 'voice',
    daysAgo: 21,
  },
  {
    key: 'n_jc_marginalizados',
    cluster: 'c7',
    title: 'Jesus comia com quem ninguém queria',
    content:
      'Publicanos, prostitutas, leprosos — Jesus escolhia companhia pela necessidade da pessoa, não pelo status dela. Isso incomodava os religiosos da época mais do que qualquer milagre.',
    tags: ['marginalizados', 'graca'],
    context: 'reading',
    source: 'clip',
    daysAgo: 35,
  },
  {
    key: 'n_jc_tome_duvida',
    cluster: 'c7',
    title: 'A dúvida de Tomé não foi punida',
    content:
      'Jesus volta especificamente pra mostrar as mãos a quem duvidou da ressurreição. Não há repreensão, só presença. Dúvida e fé parecem conviver melhor do que o discurso religioso costuma admitir.',
    tags: ['duvida', 'fe'],
    context: 'personal',
    source: 'manual',
    daysAgo: 8,
  },
  {
    key: 'n_jc_oracao_secreto',
    cluster: 'c7',
    title: 'Orar no quarto, não na praça',
    content:
      'Em Mateus 6, Jesus orienta orar no escondido, não nas esquinas pra ser visto. A oração não é performance — é conversa que não precisa de audiência pra ser real.',
    tags: ['oracao', 'intimidade'],
    context: 'personal',
    source: 'manual',
    daysAgo: 16,
  },
  {
    key: 'n_jc_silencio_deus',
    cluster: 'c7',
    title: 'O silêncio de Deus na cruz',
    content:
      '"Meu Deus, meu Deus, por que me abandonaste?" Até Jesus, no momento mais difícil, sentiu ausência. Isso me dá permissão pra não fingir uma fé sem dúvida quando a dor é real.',
    tags: ['sofrimento', 'fe'],
    context: 'reading',
    source: 'clip',
    daysAgo: 42,
  },
  {
    key: 'n_jc_mansidao_forca',
    cluster: 'c7',
    title: 'Mansidão não é passividade',
    content:
      'Manso é quem tem força e escolhe não usá-la pra esmagar. É o oposto de fraqueza — fraco é quem não tem opção, manso é quem tem e ainda assim escolhe a gentileza.',
    tags: ['mansidao', 'forca'],
    context: 'personal',
    source: 'voice',
    daysAgo: 24,
  },
  {
    key: 'n_jc_vocacao_seguir',
    cluster: 'c7',
    title: 'Deixar a rede de pesca pra seguir um chamado incerto',
    content:
      'Os primeiros discípulos largam um ofício certo por um convite sem garantias. Penso nisso toda vez que duvido da minha própria estrada — vocação raramente vem com mapa completo.',
    tags: ['vocacao', 'chamado'],
    context: 'personal',
    source: 'voice',
    daysAgo: 6,
  },
  {
    key: 'n_jc_ressurreicao_esperanca',
    cluster: 'c7',
    title: 'Ressurreição como gramática de esperança',
    content:
      'Não é só uma promessa sobre depois da morte — é um padrão que se repete: toda área da vida que parecia definitivamente acabada pode ter um terceiro dia.',
    tags: ['esperanca', 'ressurreicao'],
    context: 'reading',
    source: 'clip',
    daysAgo: 50,
  },
  {
    key: 'n_jc_servir_grandeza',
    cluster: 'c7',
    title: 'Quem quiser ser grande, sirva',
    content:
      'Jesus inverte a régua de status do mundo antigo — e do nosso. Grandeza não se mede por quantas pessoas te servem, mas por quantas você está disposto a servir.',
    tags: ['servico', 'grandeza'],
    context: 'work',
    source: 'manual',
    daysAgo: 30,
  },
  {
    key: 'n_jc_paradoxo_poder',
    cluster: 'c7',
    title: 'Um rei que nasce em estábulo',
    content:
      'Todo o poder de Jesus chega disfarçado de fraqueza: nascimento humilde, vida sem posses, morte de criminoso. Hoje desconfio de poder que não sabe ser pequeno quando precisa.',
    tags: ['poder', 'humildade'],
    context: 'reading',
    source: 'clip',
    daysAgo: 60,
  },

  // ── c8 · Sêneca & Cartas a Lucílio ───────────────────────────────────────
  {
    key: 'n_sen_brevidade_vida',
    cluster: 'c8',
    title: 'Não é a vida que é curta, é o desperdício que é longo',
    content:
      'Em *Da Brevidade da Vida*, Sêneca argumenta que temos tempo de sobra — só não sabemos usá-lo. Passamos a vida toda nos preparando pra viver e nunca chegamos a viver de fato.',
    tags: ['seneca', 'tempo'],
    context: 'reading',
    source: 'clip',
    daysAgo: 11,
  },
  {
    key: 'n_sen_ira',
    cluster: 'c8',
    title: 'A ira é a loucura mais cara que existe',
    content:
      'Em *Da Ira*, Sêneca chama a raiva de breve loucura. É a única paixão que sempre pede desculpas depois, mas que destrói tudo antes de pedir.',
    tags: ['ira', 'autocontrole'],
    context: 'reading',
    source: 'manual',
    daysAgo: 19,
  },
  {
    key: 'n_sen_exilio',
    cluster: 'c8',
    title: 'O exílio só tira o lugar, não o eu',
    content:
      'Na *Consolação a Hélvia*, Sêneca escreve que o sábio se sente em casa em qualquer território, porque carrega a própria identidade consigo — não depende do endereço.',
    tags: ['exilio', 'identidade'],
    context: 'reading',
    source: 'clip',
    daysAgo: 88,
  },
  {
    key: 'n_sen_riqueza_bem_usada',
    cluster: 'c8',
    title: 'Riqueza não é o problema, ser escravo dela é',
    content:
      'Sêneca era rico e estoico ao mesmo tempo — isso sempre me intrigou. O erro não é ter, é deixar a posse possuir você de volta.',
    tags: ['riqueza', 'desapego'],
    context: 'reading',
    source: 'manual',
    daysAgo: 33,
  },
  {
    key: 'n_sen_amizade',
    cluster: 'c8',
    title: 'Amigo é quem você pensa em voz alta',
    content:
      'Sêneca escreve cartas pra Lucílio como quem pensa junto, não como quem ensina de cima. Amizade de verdade talvez seja só isso: ter com quem pensar sem precisar editar o pensamento antes.',
    tags: ['amizade', 'cartas'],
    context: 'personal',
    source: 'voice',
    daysAgo: 4,
  },
  {
    key: 'n_sen_morte_natureza',
    cluster: 'c8',
    title: 'Morrer é tão natural quanto nascer',
    content:
      'Só tememos a morte porque a tratamos como exceção. Sêneca insiste: é a regra mais antiga e mais democrática da natureza — ninguém escapa, então por que viver como se fosse escapar?',
    tags: ['morte', 'natureza'],
    context: 'reading',
    source: 'clip',
    daysAgo: 100,
  },
  {
    key: 'n_sen_tranquilidade',
    cluster: 'c8',
    title: 'Tranquilidade não é ausência de tempestade',
    content:
      'Em *Da Tranquilidade da Alma*, a calma estoica não é um mar sem ondas — é o casco que aguenta a tempestade sem virar. A paz é construída, não encontrada num lugar sem problema.',
    tags: ['tranquilidade', 'estoicismo'],
    context: 'reading',
    source: 'manual',
    daysAgo: 47,
  },
  {
    key: 'n_sen_poucos_autores',
    cluster: 'c8',
    title: 'Ler poucos autores fundo, não muitos de raspão',
    content:
      'Sêneca recomenda voltar sempre aos mesmos mestres em vez de colecionar livros novos. É radicalmente contra meu hábito de abrir dez abas e dez livros ao mesmo tempo.',
    tags: ['leitura', 'profundidade'],
    context: 'reading',
    source: 'clip',
    daysAgo: 15,
  },
  {
    key: 'n_sen_viagem_alma',
    cluster: 'c8',
    title: 'Onde quer que vás, lá estarás',
    content:
      'Lucílio viaja tentando fugir da própria inquietação e Sêneca avisa: o problema viaja com ele. Trocar de cidade não troca quem senta dentro da cabeça.',
    tags: ['viagem', 'autoconhecimento'],
    context: 'reading',
    source: 'manual',
    daysAgo: 56,
  },
  {
    key: 'n_sen_adversidade_forja',
    cluster: 'c8',
    title: 'A adversidade é matéria-prima de virtude',
    content:
      'Sem obstáculo, a virtude fica adormecida — coragem sem perigo é só uma palavra. Sêneca quase deseja dificuldade pros bons, porque é ali que o caráter aparece de verdade.',
    tags: ['adversidade', 'virtude'],
    context: 'reading',
    source: 'clip',
    daysAgo: 70,
  },
  {
    key: 'n_sen_otium',
    cluster: 'c8',
    title: 'Ócio não é vadiagem, é estudo',
    content:
      '*Otium cum dignitate*: parar de produzir pra pensar também é trabalho, só que invisível pra quem mede valor só em entrega. Reservar tempo pra não fazer nada produtivo é, ironicamente, produtivo.',
    tags: ['otium', 'descanso'],
    context: 'personal',
    source: 'manual',
    daysAgo: 7,
  },
  {
    key: 'n_sen_repeticao_carater',
    cluster: 'c8',
    title: 'Repetir uma verdade até ela virar caráter',
    content:
      'Sêneca escreve sobre a mesma ideia em cartas diferentes, de propósito. Entender um conceito uma vez não basta — tem que digerir muitas vezes até ele deixar de ser teoria e virar comportamento.',
    tags: ['repeticao', 'carater'],
    context: 'reading',
    source: 'manual',
    daysAgo: 25,
  },
  {
    key: 'n_sen_escrever_pensar',
    cluster: 'c8',
    title: 'Escrever carta é pensar em voz alta organizada',
    content:
      'Toda carta de Sêneca parece menos uma mensagem e mais um pensamento sendo lapidado na hora de escrever. É exatamente pra isso que eu uso o journaling.',
    tags: ['escrita', 'pensamento'],
    context: 'personal',
    source: 'voice',
    daysAgo: 2,
  },
  {
    key: 'n_sen_fortuna_externa',
    cluster: 'c8',
    title: 'O que a fortuna deu, a fortuna pode tomar',
    content:
      'Tudo que veio de fora pode ir embora por fora — cargo, dinheiro, reputação. Só o caráter construído por dentro é realmente meu, porque ninguém pode confiscar isso.',
    tags: ['fortuna', 'controle'],
    context: 'reading',
    source: 'clip',
    daysAgo: 63,
  },
  {
    key: 'n_sen_luxo_autocontrole',
    cluster: 'c8',
    title: 'Treinar pobreza no meio da abundância',
    content:
      'Sêneca, mesmo rico, se exercitava dormindo em cama dura e comendo pouco de vez em quando — pra não se tornar hostage do próprio conforto. Disciplina como seguro contra a dependência do luxo.',
    tags: ['luxo', 'disciplina'],
    context: 'reading',
    source: 'manual',
    daysAgo: 39,
  },
  {
    key: 'n_sen_exemplo_grandes',
    cluster: 'c8',
    title: 'Escolher um exemplo e perguntar "o que ele faria"',
    content:
      'Sêneca sugere guardar a imagem de alguém admirável como bússola nas decisões difíceis. Nem sempre sei o que é certo, mas costumo saber o que essa pessoa faria.',
    tags: ['exemplo', 'carater'],
    context: 'personal',
    source: 'voice',
    daysAgo: 13,
  },
  {
    key: 'n_sen_presente_posse',
    cluster: 'c8',
    title: 'O presente é a única posse real',
    content:
      'O passado já foi, o futuro é só promessa — somente o agora pode de fato ser vivido ou desperdiçado. É por isso que Sêneca trata distração como um tipo de roubo contra si mesmo.',
    tags: ['presente', 'tempo'],
    context: 'reading',
    source: 'clip',
    daysAgo: 45,
  },

  // ── c9 · Tecnologia & Sociedade ───────────────────────────────────────────
  {
    key: 'n_tec_notificacoes',
    cluster: 'c9',
    title: 'Cada notificação é um pedido de atenção não convidado',
    content:
      'Desliguei quase todas as notificações do celular e senti um silêncio estranho, quase desconfortável, nos primeiros dias. Eu não sabia que vivia em alerta constante até parar de viver assim.',
    tags: ['notificacoes', 'atencao'],
    context: 'personal',
    source: 'manual',
    daysAgo: 1,
  },
  {
    key: 'n_tec_redes_comparacao',
    cluster: 'c9',
    title: 'Rede social é vitrine editada, não vida',
    content:
      'Comparo meu bastidor cru com o palco editado dos outros — é uma disputa injusta por design. Ninguém posta o dia ruim, e eu esqueço disso na hora de me comparar.',
    tags: ['redes-sociais', 'comparacao'],
    context: 'personal',
    source: 'voice',
    daysAgo: 10,
  },
  {
    key: 'n_tec_algoritmo_desejo',
    cluster: 'c9',
    title: 'O algoritmo não lê minha mente, treina ela',
    content:
      'Quanto mais eu assisto, mais ele aprende a me manter ali. Não é coincidência que eu "queira" o próximo vídeo — o desejo foi parcialmente fabricado por engenharia, não nasceu sozinho.',
    tags: ['algoritmo', 'atencao'],
    context: 'reading',
    source: 'clip',
    daysAgo: 17,
  },
  {
    key: 'n_tec_dono_ferramenta',
    cluster: 'c9',
    title: 'Ou eu uso a ferramenta, ou a ferramenta me usa',
    content:
      'Celular devia funcionar como martelo: pego, uso, guardo. Não devia me carregar o dia inteiro no bolso pedindo atenção. A diferença entre ferramenta e dono está em quem decide quando a interação acaba.',
    tags: ['ferramenta', 'controle'],
    context: 'personal',
    source: 'manual',
    daysAgo: 23,
  },
  {
    key: 'n_tec_privacidade_dados',
    cluster: 'c9',
    title: 'Se o produto é grátis, o produto é eu',
    content:
      'Meus dados pagam a conta de boa parte do que uso de graça. Não é teoria da conspiração, é o modelo de negócio declarado em letras pequenas que ninguém lê.',
    tags: ['privacidade', 'dados'],
    context: 'reading',
    source: 'clip',
    daysAgo: 31,
  },
  {
    key: 'n_tec_automacao_trabalho',
    cluster: 'c9',
    title: 'Automação não elimina trabalho, move o trabalho',
    content:
      'Historicamente toda automação destrói uma função e cria outra em algum lugar. A pergunta que importa é se estou aprendendo a função nova ou só lamentando a antiga.',
    tags: ['automacao', 'trabalho'],
    context: 'work',
    source: 'manual',
    daysAgo: 6,
  },
  {
    key: 'n_tec_ia_arte',
    cluster: 'c9',
    title: 'Se a IA gera, quem é o autor?',
    content:
      'Fico em dúvida se IA generativa é mais parecida com um pincel ou com um pintor substituto. Acho que a resposta depende de quanto de intenção e curadoria humana ainda entra no processo.',
    tags: ['ia', 'arte'],
    context: 'work',
    source: 'voice',
    daysAgo: 14,
  },
  {
    key: 'n_tec_codigo_aberto',
    cluster: 'c9',
    title: 'Código aberto é confiança em forma de prática',
    content:
      'Todo mundo pode auditar, ninguém precisa confiar só na palavra de quem escreveu. É a versão técnica de "mostra o trabalho" — e talvez devesse existir mais em outras áreas da vida.',
    tags: ['open-source', 'comunidade'],
    context: 'work',
    source: 'manual',
    daysAgo: 28,
  },
  {
    key: 'n_tec_scroll_infinito',
    cluster: 'c9',
    title: 'Scroll infinito não tem fim de propósito',
    content:
      'O design tira o ponto de parada natural que existia em livro, jornal, episódio. Sem fim, sou eu que tenho que inventar onde parar — e quase nunca invento a tempo.',
    tags: ['design', 'vicio'],
    context: 'personal',
    source: 'manual',
    daysAgo: 4,
  },
  {
    key: 'n_tec_aproxima_afasta',
    cluster: 'c9',
    title: 'A mesma tela que aproxima, afasta',
    content:
      'Falo com gente do outro lado do mundo e ignoro quem está sentado na mesma mesa. A tecnologia não escolhe por mim, mas ela facilita muito a escolha errada.',
    tags: ['conexao', 'presenca'],
    context: 'personal',
    source: 'voice',
    daysAgo: 19,
  },
  {
    key: 'n_tec_criptografia_confianca',
    cluster: 'c9',
    title: 'Criptografia é matemática fazendo o trabalho da confiança',
    content:
      'Não preciso confiar na pessoa do outro lado, só preciso confiar no protocolo. É uma troca estranha e interessante: tirar a confiança das pessoas e colocar nos números.',
    tags: ['criptografia', 'confianca'],
    context: 'work',
    source: 'clip',
    daysAgo: 52,
  },
  {
    key: 'n_tec_memoria_externa',
    cluster: 'c9',
    title: 'A internet é minha memória externa, não minha sabedoria externa',
    content:
      'Saber buscar não é saber entender. Ganhei o hábito de pesquisar rápido e, sem perceber, perdi um pouco do hábito mais lento de reter e digerir o que aprendo.',
    tags: ['memoria', 'aprendizado'],
    context: 'personal',
    source: 'manual',
    daysAgo: 9,
  },
  {
    key: 'n_tec_burnout_digital',
    cluster: 'c9',
    title: 'Burnout digital é cansaço sem esforço físico',
    content:
      'Fico exausto de um dia em que, fisicamente, não fiz quase nada. É a fadiga de decidir, clicar, alternar de aba — o corpo parado, a cabeça correndo o tempo todo.',
    tags: ['burnout', 'atencao'],
    context: 'work',
    source: 'voice',
    daysAgo: 26,
  },
  {
    key: 'n_tec_for_good_lucro',
    cluster: 'c9',
    title: '"Tech for good" às vezes é só marketing de lucro',
    content:
      'Toda empresa de tecnologia se descreve como missão antes de se descrever como negócio. Poucas resistem a vender mais atenção quando o investidor cobra crescimento.',
    tags: ['etica', 'negocio'],
    context: 'reading',
    source: 'clip',
    daysAgo: 40,
  },
  {
    key: 'n_tec_deepfake_verdade',
    cluster: 'c9',
    title: 'Quando ver não é mais crer',
    content:
      'Deepfakes erodem a prova mais antiga que tínhamos: os próprios olhos. Vamos precisar inventar novas formas de confiar no que vemos, porque a antiga já não basta.',
    tags: ['deepfake', 'verdade'],
    context: 'reading',
    source: 'clip',
    daysAgo: 58,
  },
  {
    key: 'n_tec_startup_pressao',
    cluster: 'c9',
    title: 'Crescer rápido ou morrer devagar',
    content:
      'A pressão de startup trata qualquer pausa como fracasso. Mas toda construção que dura teve fases lentas — fundação não aparece no gráfico de crescimento, e ainda assim sustenta tudo.',
    tags: ['startup', 'pressao'],
    context: 'work',
    source: 'manual',
    daysAgo: 35,
  },
  {
    key: 'n_tec_celular_noite',
    cluster: 'c9',
    title: 'Deixei o celular fora do quarto e ganhei trinta minutos de mim',
    content:
      'Antes de dormir era feed sem fim, agora é livro ou só silêncio. Pequena fronteira física, diferença grande na cabeça que eu levo pra cama.',
    tags: ['habito', 'sono'],
    context: 'personal',
    source: 'manual',
    daysAgo: 3,
  },

  // ── c2 · Estoicismo & Filosofia (mais notas) ────────────────────────────
  {
    key: 'n_epicteto_controle',
    cluster: 'c2',
    title: 'Epicteto: divida o mundo em duas colunas',
    content:
      'O que depende de mim — julgamento, desejo, ação — e o que não depende — corpo, posses, reputação. Confundir as duas colunas é, pra Epicteto, a raiz de quase toda angústia.',
    tags: ['epicteto', 'controle'],
    context: 'reading',
    source: 'clip',
    daysAgo: 20,
  },
  {
    key: 'n_marco_aurelio_meditacoes',
    cluster: 'c2',
    title: 'Marco Aurélio escrevia pra si, não pra publicar',
    content:
      '*Meditações* nunca foi pensado pra ser lido por outros — era um diário de autocorreção de um imperador cansado. Isso muda como eu leio: é confissão, não discurso de palco.',
    tags: ['marco-aurelio', 'escrita'],
    context: 'reading',
    source: 'manual',
    daysAgo: 65,
  },
  {
    key: 'n_virtude_unico_bem',
    cluster: 'c2',
    title: 'Só a virtude é genuinamente boa',
    content:
      'Saúde, riqueza, fama são "indiferentes" pros estoicos — bons se bem usados, mas nunca a fonte real da bondade. A fonte é o caráter, sempre.',
    tags: ['virtude', 'estoicismo'],
    context: 'reading',
    source: 'manual',
    daysAgo: 80,
  },
  {
    key: 'n_obstaculo_caminho',
    cluster: 'c2',
    title: 'O obstáculo é o caminho, não o desvio',
    content:
      'Todo empecilho carrega um exercício escondido de alguma virtude — coragem, paciência, criatividade. Parar de tratar obstáculo como interrupção da vida real ajuda a atravessar ele mais rápido.',
    tags: ['obstaculo', 'virtude'],
    context: 'personal',
    source: 'voice',
    daysAgo: 12,
  },
  {
    key: 'n_papeis_sociais_estoico',
    cluster: 'c2',
    title: 'O estoico joga bem o papel que recebeu',
    content:
      'Não escolhemos o roteiro inteiro da vida, mas escolhemos como representar o personagem que recebemos — filho, profissional, amigo. A qualidade da atuação é o que está nas nossas mãos.',
    tags: ['papel-social', 'dever'],
    context: 'personal',
    source: 'manual',
    daysAgo: 22,
  },
  {
    key: 'n_autoexame_noturno',
    cluster: 'c2',
    title: 'Revisar o dia antes de dormir',
    content:
      'Os estoicos faziam um exame de consciência noturno: o que fiz bem, o que faria diferente. Virou o fechamento natural do meu journaling — não pra me punir, só pra calibrar.',
    tags: ['autoexame', 'journaling'],
    context: 'personal',
    source: 'manual',
    daysAgo: 5,
  },
  {
    key: 'n_ira_escolha',
    cluster: 'c2',
    title: 'Raiva é interpretação, não fato',
    content:
      'Não é o evento que me enfurece, é o julgamento instantâneo que faço dele. Dá pra treinar uma pausa nesse meio — entre o que acontece e o que eu decido sentir sobre o que aconteceu.',
    tags: ['ira', 'interpretacao'],
    context: 'personal',
    source: 'voice',
    daysAgo: 15,
  },
  {
    key: 'n_indiferentes_estoico',
    cluster: 'c2',
    title: 'Riqueza e saúde são "indiferentes" — nem bons nem maus',
    content:
      'O que importa pros estoicos é o uso que faço delas, não a posse em si. Um rico generoso e um rico mesquinho têm a mesma coisa e valores opostos.',
    tags: ['indiferentes', 'virtude'],
    context: 'reading',
    source: 'clip',
    daysAgo: 73,
  },
  {
    key: 'n_cosmopolitismo_estoico',
    cluster: 'c2',
    title: 'Cidadão do mundo antes de cidadão de qualquer lugar',
    content:
      'Os estoicos pensavam a humanidade inteira como uma única cidade. Útil pra esfriar meu tribalismo de time, time de torcida e até de "lado" em discussão online.',
    tags: ['cosmopolitismo', 'humanidade'],
    context: 'reading',
    source: 'manual',
    daysAgo: 95,
  },
  {
    key: 'n_paciencia_forca',
    cluster: 'c2',
    title: 'Paciência é força disfarçada de espera',
    content:
      'Confundia paciência com passividade. Na verdade é manter o rumo certo sem gastar energia lutando contra o relógio — esperar com direção é diferente de só esperar.',
    tags: ['paciencia', 'forca'],
    context: 'personal',
    source: 'manual',
    daysAgo: 29,
  },
  {
    key: 'n_apatheia_mal_entendida',
    cluster: 'c2',
    title: 'Apatheia não é frieza, é liberdade da paixão destrutiva',
    content:
      'A tradução ruim virou preconceito comum sobre o estoicismo. Estoico sente — só não é escravo do que sente, e essa diferença muda tudo.',
    tags: ['apatheia', 'emocao'],
    context: 'reading',
    source: 'clip',
    daysAgo: 110,
  },
  {
    key: 'n_exercicio_morte_diaria',
    cluster: 'c2',
    title: 'Praticar a morte todo dia te ensina a viver',
    content:
      'Memento mori não é só lembrar que vou morrer um dia — é ensaiar pequenas mortes diárias: perder algo, mudar de fase, decepcionar alguém. Ensaiar perda diminui o pânico quando ela chega de verdade.',
    tags: ['morte', 'pratica'],
    context: 'personal',
    source: 'voice',
    daysAgo: 37,
  },
  {
    key: 'n_estoicismo_produtividade_moderna',
    cluster: 'c2',
    title: 'Estoicismo vendido como hack de produtividade',
    content:
      'Vejo o estoicismo virar life-hack de CEO no LinkedIn. Mas a filosofia original era sobre virtude e sentido, não sobre otimizar output — a embalagem moderna esvazia metade do conteúdo.',
    tags: ['estoicismo', 'critica'],
    context: 'reading',
    source: 'clip',
    daysAgo: 48,
  },
  {
    key: 'n_critica_frieza_emocional',
    cluster: 'c2',
    title: 'A crítica que o estoicismo merece: vira desculpa pra reprimir sentimento',
    content:
      'Já vi gente usar "racionalidade" estoica pra não processar dor nenhuma. Isso não é sabedoria, é evitação com roupa de filosofia — e eu preciso me vigiar pra não cair nisso também.',
    tags: ['critica', 'emocao'],
    context: 'personal',
    source: 'voice',
    daysAgo: 41,
  },
  {
    key: 'n_estoicismo_cristianismo_pontos',
    cluster: 'c2',
    title: 'Onde estoicismo e fé cristã se encontram',
    content:
      'Ambos pregam domínio próprio, aceitação do que não controlamos, e uma vida orientada por algo maior que o prazer imediato. Divergem profundamente no porquê final — mas a prática diária se parece bastante.',
    tags: ['estoicismo', 'fe'],
    context: 'reading',
    source: 'clip',
    daysAgo: 53,
  },
  {
    key: 'n_premeditatio_revisitada',
    cluster: 'c2',
    title: 'Premeditatio aplicada num pitch de projeto',
    content:
      'Visualizei a reunião dando errado antes de apresentar o Neural Notes pra um mentor. Quando ele fez a pergunta mais difícil, eu já tinha "estado" lá — a surpresa que mais desestabiliza já tinha sido desarmada antes.',
    tags: ['premeditatio', 'aplicacao'],
    context: 'work',
    source: 'voice',
    daysAgo: 8,
  },

  // ── c10 · Natureza Humana ────────────────────────────────────────────────
  {
    key: 'n_nat_habito_natureza',
    cluster: 'c10',
    title: 'Somos o que repetimos, não o que pretendemos',
    content:
      'Antes dos estoicos, Aristóteles já dizia: caráter é hábito acumulado, não intenção guardada. Boa intenção sem repetição não forma ninguém.',
    tags: ['habito', 'caracter'],
    context: 'reading',
    source: 'manual',
    daysAgo: 44,
  },
  {
    key: 'n_nat_autoengano',
    cluster: 'c10',
    title: 'Sou o melhor mentindo pra mim mesmo',
    content:
      'Autoengano não é falha rara, é o estado padrão da mente. Ela edita a própria história em tempo real pra eu continuar parecendo o herói razoável do meu próprio enredo.',
    tags: ['autoengano', 'mente'],
    context: 'personal',
    source: 'voice',
    daysAgo: 18,
  },
  {
    key: 'n_nat_pertencimento',
    cluster: 'c10',
    title: 'Pertencer é uma necessidade, não um luxo',
    content:
      'Ser excluído do grupo ativa no cérebro um circuito parecido com o de dor física. Entender isso me fez ser mais gentil com quem fica de fora — a dor é real, não é exagero.',
    tags: ['pertencimento', 'grupo'],
    context: 'reading',
    source: 'clip',
    daysAgo: 36,
  },
  {
    key: 'n_nat_medo_morte_motor',
    cluster: 'c10',
    title: 'Medo da morte dirige decisões que nem percebo',
    content:
      'Carreira, legado, até hábitos de saúde — boa parte é negociação silenciosa com a própria finitude. Quando vejo assim, várias ansiedades minhas ficam mais claras.',
    tags: ['morte', 'motivacao'],
    context: 'personal',
    source: 'manual',
    daysAgo: 67,
  },
  {
    key: 'n_nat_razao_emocao',
    cluster: 'c10',
    title: 'Não escolho entre razão e emoção, escolho com as duas',
    content:
      'A ideia de cérebro racional em guerra contra cérebro emocional é simplista demais. Decisão boa usa as duas como conselheiras, não trata uma como inimiga da outra.',
    tags: ['razao', 'emocao'],
    context: 'reading',
    source: 'clip',
    daysAgo: 49,
  },
  {
    key: 'n_nat_tribalismo',
    cluster: 'c10',
    title: 'Identidade de grupo liga antes de qualquer argumento',
    content:
      'Discordo de alguém do meu grupo? Eu defendo. Discordo de alguém de fora? Eu ataco. O conteúdo do argumento importa muito menos do que eu gostaria de admitir.',
    tags: ['tribalismo', 'identidade'],
    context: 'reading',
    source: 'manual',
    daysAgo: 57,
  },
  {
    key: 'n_nat_busca_sentido',
    cluster: 'c10',
    title: 'Sentido não é luxo filosófico, é necessidade básica',
    content:
      'Viktor Frankl atravessou um campo de concentração agarrado a isso — sem um porquê, qualquer como vira insuportável. Sentido sustenta gente em situações que nenhuma outra coisa sustentaria.',
    tags: ['sentido', 'frankl'],
    context: 'reading',
    source: 'clip',
    daysAgo: 71,
  },
  {
    key: 'n_nat_espelho_social',
    cluster: 'c10',
    title: 'Só me conheço de verdade através do olhar dos outros',
    content:
      'Sozinho numa ilha eu não saberia dizer se sou paciente ou ansioso. Caráter só aparece em contato — é o atrito com outra pessoa que revela quem eu realmente sou.',
    tags: ['autoconhecimento', 'social'],
    context: 'personal',
    source: 'voice',
    daysAgo: 32,
  },
  {
    key: 'n_nat_mudar_personalidade',
    cluster: 'c10',
    title: 'Personalidade muda mais do que a gente acredita',
    content:
      'Quem eu era aos vinte não é quem eu sou agora. Tratar personalidade como destino fixo é uma desculpa confortável pra não tentar mudar o que dá trabalho mudar.',
    tags: ['personalidade', 'mudanca'],
    context: 'personal',
    source: 'manual',
    daysAgo: 24,
  },
  {
    key: 'n_nat_limite_empatia',
    cluster: 'c10',
    title: 'Minha empatia tem raio de alcance',
    content:
      'Sinto mais a dor de quem está perto e se parece comigo. O círculo moral encolhe com a distância — expandir ele de propósito é trabalho deliberado, não vem de graça.',
    tags: ['empatia', 'moral'],
    context: 'reading',
    source: 'clip',
    daysAgo: 84,
  },
  {
    key: 'n_nat_animal_narrativo',
    cluster: 'c10',
    title: 'Somos o animal que precisa de história, não só de fato',
    content:
      'Dado sozinho convence pouca gente. Embrulhado numa narrativa, o mesmo dado muda mentes. Uso isso até pra entender minhas próprias escolhas — a história que conto pra mim define o que eu faço.',
    tags: ['narrativa', 'persuasao'],
    context: 'work',
    source: 'manual',
    daysAgo: 27,
  },
  {
    key: 'n_nat_vicio_validacao',
    cluster: 'c10',
    title: 'Curtida é açúcar social: rápido, vazio, repetido',
    content:
      'O cérebro não distingue muito bem aprovação real de aprovação digital — o corpo reage parecido. Isso devia me preocupar mais do que preocupa.',
    tags: ['validacao', 'redes-sociais'],
    context: 'personal',
    source: 'voice',
    daysAgo: 13,
  },
  {
    key: 'n_nat_valores_acoes',
    cluster: 'c10',
    title: 'O abismo entre o que eu defendo e o que eu faço',
    content:
      'Toda vez que ajo contrário ao que prego é um lembrete incômodo: convicção sem prática repetida é só opinião confortável, não é caráter de fato.',
    tags: ['valores', 'coerencia'],
    context: 'personal',
    source: 'manual',
    daysAgo: 21,
  },
  {
    key: 'n_nat_banalidade_mal',
    cluster: 'c10',
    title: 'O mal banal é mais comum que o mal monstruoso',
    content:
      'Hannah Arendt observou: a maioria do dano histórico não veio de monstros, veio de gente comum obedecendo sem questionar. Mais assustador do que um vilão é um sistema que dispensa a vilania.',
    tags: ['etica', 'obediencia'],
    context: 'reading',
    source: 'clip',
    daysAgo: 98,
  },
  {
    key: 'n_nat_resiliencia_trauma',
    cluster: 'c10',
    title: 'Depois da queda, alguns ficam mais fortes no ponto exato que quebrou',
    content:
      'Crescimento pós-traumático não é regra automática, mas é possível. Não desejo a dor a ninguém, mas também não quero desperdiçar o que ela ensinou quando ela já aconteceu.',
    tags: ['resiliencia', 'trauma'],
    context: 'reading',
    source: 'clip',
    daysAgo: 76,
  },
  {
    key: 'n_nat_curiosidade_infantil',
    cluster: 'c10',
    title: 'Criança pergunta "por quê" cem vezes; adulto para na primeira resposta',
    content:
      'Perdemos a curiosidade não por falta de inteligência, mas por medo de parecer ignorante. Fazer a segunda pergunta exige mais coragem do que inteligência.',
    tags: ['curiosidade', 'aprendizado'],
    context: 'personal',
    source: 'voice',
    daysAgo: 16,
  },
  {
    key: 'n_nat_esperanca_sobrevivencia',
    cluster: 'c10',
    title: 'Esperança não é ingenuidade, é mecanismo de sobrevivência',
    content:
      'Quem perde toda esperança para de agir. Mesmo a esperança mais frágil mantém o corpo se movendo em direção a alguma coisa — sem ela, nem o primeiro passo sai do lugar.',
    tags: ['esperanca', 'sobrevivencia'],
    context: 'reading',
    source: 'clip',
    daysAgo: 89,
  },

  // ── c11 · Comunicação & Relações ────────────────────────────────────────
  {
    key: 'n_com_ouvir_de_verdade',
    cluster: 'c11',
    title: 'Ouvir de verdade é calar o ensaio da resposta',
    content:
      'Passo metade da conversa preparando o que vou dizer em vez de escutar o que está sendo dito. Isso não é ouvir, é só esperar minha vez com a boca fechada.',
    tags: ['escuta', 'presenca'],
    context: 'personal',
    source: 'voice',
    daysAgo: 2,
  },
  {
    key: 'n_com_nao_violenta',
    cluster: 'c11',
    title: 'Comunicação não-violenta separa observação de julgamento',
    content:
      '"Você chegou atrasado" é fato. "Você não se importa" é interpretação. Confundir os dois transforma uma conversa simples numa briga que nem precisava existir.',
    tags: ['cnv', 'conflito'],
    context: 'work',
    source: 'manual',
    daysAgo: 11,
  },
  {
    key: 'n_com_feedback_dificil',
    cluster: 'c11',
    title: 'Feedback difícil dito com cuidado ainda é difícil, só não é cruel',
    content:
      'Adiar um feedback por medo de magoar é covardia disfarçada de gentileza. A pessoa quase sempre prefere saber, mesmo que doa um pouco na hora.',
    tags: ['feedback', 'lideranca'],
    context: 'work',
    source: 'voice',
    daysAgo: 7,
  },
  {
    key: 'n_com_corpo_trai_palavra',
    cluster: 'c11',
    title: 'O corpo fala antes e mais alto que a boca',
    content:
      'Braço cruzado, olho no celular, meio sorriso — minhas palavras de interesse não convencem ninguém se o corpo já contou outra história primeiro.',
    tags: ['linguagem-corporal', 'autenticidade'],
    context: 'personal',
    source: 'manual',
    daysAgo: 30,
  },
  {
    key: 'n_com_silencio_resposta',
    cluster: 'c11',
    title: 'Silêncio também é resposta — às vezes a mais honesta',
    content:
      'Nem toda pausa numa conversa precisa ser preenchida correndo. Algumas perguntas merecem ficar um pouco no ar antes da palavra certa chegar.',
    tags: ['silencio', 'escuta'],
    context: 'personal',
    source: 'voice',
    daysAgo: 17,
  },
  {
    key: 'n_com_perguntas_abertas',
    cluster: 'c11',
    title: 'Pergunta aberta convida; pergunta fechada interroga',
    content:
      '"Como você chegou nessa decisão?" abre porta. "Você tem certeza?" fecha. Escolher a pergunta certa já é metade da conversa difícil.',
    tags: ['perguntas', 'conversa'],
    context: 'work',
    source: 'manual',
    daysAgo: 25,
  },
  {
    key: 'n_com_historias_ensinar',
    cluster: 'c11',
    title: 'Ninguém lembra do dado, todo mundo lembra da história',
    content:
      'Quando quero ensinar algo técnico, embrulho num caso real. O conceito gruda na memória junto com o enredo — sozinho, o dado evapora em poucos dias.',
    tags: ['storytelling', 'ensino'],
    context: 'work',
    source: 'manual',
    daysAgo: 38,
  },
  {
    key: 'n_com_escrever_leitor',
    cluster: 'c11',
    title: 'Escrever pra um leitor específico, não pra "todo mundo"',
    content:
      'Texto vago tentando agradar todo mundo não conecta com ninguém. Quando escrevo pensando numa pessoa real, o texto fica mais vivo e mais honesto.',
    tags: ['escrita', 'clareza'],
    context: 'personal',
    source: 'manual',
    daysAgo: 6,
  },
  {
    key: 'n_com_conflito_evitado_apodrece',
    cluster: 'c11',
    title: 'Conflito evitado não desaparece, fermenta',
    content:
      'Engolir o desconforto de um atrito hoje cobra juros depois — maior, mais frio, e geralmente sobre outro assunto que nem é o real.',
    tags: ['conflito', 'evitacao'],
    context: 'personal',
    source: 'voice',
    daysAgo: 20,
  },
  {
    key: 'n_com_validar_antes_resolver',
    cluster: 'c11',
    title: 'Validar o sentimento antes de oferecer solução',
    content:
      'Quando alguém desabafa e eu já chego com solução pronta, a pessoa sente que não foi ouvida. Primeiro reconhecer o que ela sente, depois — só depois — resolver.',
    tags: ['validacao', 'empatia'],
    context: 'personal',
    source: 'manual',
    daysAgo: 9,
  },
  {
    key: 'n_com_assincrona_trabalho',
    cluster: 'c11',
    title: 'Comunicação assíncrona exige escrever melhor, não só escrever mais',
    content:
      'Sem o tom de voz e a reação ao vivo, a mensagem escrita precisa carregar mais clareza pra não virar mal-entendido. Texto ruim em call dá pra corrigir na hora; texto ruim em mensagem fica.',
    tags: ['assincrono', 'trabalho'],
    context: 'work',
    source: 'manual',
    daysAgo: 14,
  },
  {
    key: 'n_com_humor_conexao',
    cluster: 'c11',
    title: 'Humor bem usado encurta distância mais rápido que lógica',
    content:
      'Uma piada certeira numa reunião tensa destrava gente que nenhum argumento técnico destravaria. Rir junto é um atalho de confiança que a lógica sozinha não constrói.',
    tags: ['humor', 'conexao'],
    context: 'work',
    source: 'voice',
    daysAgo: 33,
  },
  {
    key: 'n_com_vulnerabilidade_confianca',
    cluster: 'c11',
    title: 'Mostrar vulnerabilidade é o que constrói confiança, não o que afasta',
    content:
      'Admitir que não sei algo na frente do time gerou mais respeito do que fingir certeza teria gerado. Fingir competência o tempo todo é cansativo e, no fim, menos convincente.',
    tags: ['vulnerabilidade', 'confianca'],
    context: 'work',
    source: 'manual',
    daysAgo: 23,
  },
  {
    key: 'n_com_escutar_discordancia',
    cluster: 'c11',
    title: 'Escutar discordância sem já estar montando a defesa',
    content:
      'Meu corpo se prepara pra rebater antes de eu realmente processar o que a pessoa disse. Treinar a pausa entre ouvir e responder é talvez a habilidade de comunicação mais difícil que existe.',
    tags: ['discordancia', 'escuta'],
    context: 'personal',
    source: 'voice',
    daysAgo: 28,
  },
  {
    key: 'n_com_intercultural',
    cluster: 'c11',
    title: 'O que é educado num lugar é frio em outro',
    content:
      'Aprendi que silêncio numa negociação pode significar respeito numa cultura e desinteresse em outra. Comunicação não é universal — é sempre contextual, mesmo quando parece instintiva.',
    tags: ['cultura', 'comunicacao'],
    context: 'reading',
    source: 'clip',
    daysAgo: 61,
  },
  {
    key: 'n_com_dizer_nao_clareza',
    cluster: 'c11',
    title: 'Dizer não com clareza é mais respeitoso que sim forçado',
    content:
      'Um sim que eu não queria dizer vira ressentimento guardado pra depois. Um não claro e educado poupa os dois lados de um desgaste maior no futuro.',
    tags: ['limites', 'clareza'],
    context: 'personal',
    source: 'manual',
    daysAgo: 19,
  },
]

export const SEED_CONNECTIONS: SeedConnection[] = [
  // ── Hub: n_hub_vale_pena (precisa do estrito-mais; aqui = 11) ──────────
  {
    a: 'n_hub_vale_pena',
    b: 'n_proposito',
    strength: 88,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque ambas tratam a dúvida de carreira não como um beco sem saída, mas como algo que se resolve construindo no caminho, não esperando uma resposta pronta.',
  },
  {
    a: 'n_hub_vale_pena',
    b: 'n_comparacao',
    strength: 80,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque boa parte da minha dúvida sobre ser dev nasce de comparar minha timeline com a dos outros, em vez de olhar pro meu próprio progresso.',
  },
  {
    a: 'n_hub_vale_pena',
    b: 'n_medo_errar',
    strength: 82,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque a pergunta "vale a pena seguir?" é o mesmo medo de escolher errado disfarçado — em ambas eu busco uma garantia que não existe.',
  },
  {
    a: 'n_hub_vale_pena',
    b: 'n_dicotomia',
    strength: 78,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque a dicotomia do controle ajuda a desarmar a dúvida de carreira: o resultado não depende só de mim, mas o esforço de hoje depende.',
  },
  {
    a: 'n_hub_vale_pena',
    b: 'n_impostor',
    strength: 84,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque a síndrome do impostor e a dúvida de seguir como dev se alimentam: ambas confundem insegurança momentânea com falta de competência real.',
  },
  {
    a: 'n_hub_vale_pena',
    b: 'n_ia_medo',
    strength: 76,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque o medo de a IA me substituir como júnior reacende a dúvida maior sobre se vale a pena seguir nessa carreira.',
  },
  {
    a: 'n_hub_vale_pena',
    b: 'n_journaling',
    strength: 72,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque é justamente no journaling da manhã que essa dúvida de carreira deixa de rodar solta na cabeça e vira um problema que dá pra olhar de frente.',
  },
  {
    a: 'n_hub_vale_pena',
    b: 'n_quem_eu_quero',
    strength: 81,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque trocar "vale a pena ser dev?" por "quem eu quero ser?" dissolve a pergunta: o cargo importa menos que a pessoa que estou virando.',
  },
  {
    a: 'n_hub_vale_pena',
    b: 'n_portfolio',
    strength: 70,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque construir o projeto âncora é minha forma concreta de responder à dúvida — agir contra a paralisia em vez de só ruminar.',
  },
  {
    a: 'n_hub_vale_pena',
    b: 'n_premeditatio',
    strength: 68,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque a premeditatio malorum é o antídoto estoico pra dúvida: imaginar o pior cenário da carreira tira parte do medo que me trava.',
  },
  {
    a: 'n_hub_vale_pena',
    b: 'n_legado',
    strength: 66,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque perguntar o que deixo além do código é a versão mais profunda da dúvida sobre seguir como dev.',
  },

  // ── c0 internas e cruzadas ─────────────────────────────────────────────
  {
    a: 'n_portfolio',
    b: 'n_typescript_strict',
    strength: 74,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque ligar o strict mode foi uma decisão de qualidade exatamente por causa do peso que dei ao projeto âncora do portfólio.',
  },
  {
    a: 'n_typescript_strict',
    b: 'n_refatorar',
    strength: 71,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque tanto o strict mode quanto refatorar são investimentos chatos no presente que evitam dor futura no código.',
  },
  {
    a: 'n_ler_codigo',
    b: 'n_feynman',
    strength: 69,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque ler código bom e ensinar pelo método Feynman são as duas faces de aprender de verdade: absorver e devolver.',
  },
  {
    a: 'n_ler_codigo',
    b: 'n_profundidade',
    strength: 60,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque mergulhar no código-fonte do Nuxt é exatamente a profundidade que escolho cultivar em vez de só largura superficial.',
  },
  {
    a: 'n_impostor',
    b: 'n_comparacao',
    strength: 77,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque a síndrome do impostor se alimenta da comparação: me sinto fraude justamente quando comparo meu começo com o auge dos outros.',
  },
  {
    a: 'n_refatorar',
    b: 'n_suficiente',
    strength: 55,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque saber a hora de parar de refatorar é a mesma sabedoria de saber quando algo já é suficiente.',
  },

  // ── c1 internas e cruzadas ─────────────────────────────────────────────
  {
    a: 'n_ia_par',
    b: 'n_ia_delegar',
    strength: 73,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque usar a IA como par é saudável, mas vira terceirização do pensamento quando aceito respostas sem entender — é o mesmo cuidado em dois ângulos.',
  },
  {
    a: 'n_ia_par',
    b: 'n_ia_prompt',
    strength: 67,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque usar a IA como espelho exige escrever bons prompts, e bom prompt é pensamento claro posto em palavras.',
  },
  {
    a: 'n_ia_embeddings',
    b: 'n_portfolio',
    strength: 70,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque entender embeddings é o coração técnico do projeto âncora: notas próximas no significado viram conexões no grafo.',
  },
  {
    a: 'n_ia_prompt',
    b: 'n_journaling',
    strength: 58,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque tanto escrever um prompt quanto fazer journaling me obrigam a transformar névoa mental em palavras precisas.',
  },
  {
    a: 'n_ia_huberman_foco',
    b: 'n_luz_manha',
    strength: 62,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque vieram do mesmo Huberman: uma sobre o custo de trocar de contexto, outra sobre ancorar o dia com luz — ambas tratam de proteger o foco.',
  },
  {
    a: 'n_ia_huberman_foco',
    b: 'n_profundidade',
    strength: 65,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque o custo de pular de contexto é o inimigo direto da profundidade que quero cultivar nos estudos.',
  },
  {
    a: 'n_ia_medo',
    b: 'n_proposito',
    strength: 63,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque o medo de ser substituído pela IA me empurra pra ideia de que meu valor está em entender pessoas, não em digitar código.',
  },
  {
    a: 'n_ia_embeddings',
    b: 'n_repeticao',
    strength: 52,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque entender embeddings só grudou na minha cabeça depois de revisar o conceito com repetição espaçada.',
  },

  // ── c2 internas e cruzadas ─────────────────────────────────────────────
  {
    a: 'n_seneca_tempo',
    b: 'n_duas_horas',
    strength: 86,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque Sêneca dizendo que o tempo é o que não recuperamos é exatamente o que sustenta meu compromisso de proteger duas horas de estudo por dia.',
  },
  {
    a: 'n_dicotomia',
    b: 'n_comparacao',
    strength: 72,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque a comparação me corrói justamente sobre o que não depende de mim — a dicotomia do controle é o antídoto direto.',
  },
  {
    a: 'n_dicotomia',
    b: 'n_respiracao',
    strength: 59,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque separar o que controlo acalma a mente, e a respiração acalma o corpo — duas portas pra mesma ansiedade.',
  },
  {
    a: 'n_premeditatio',
    b: 'n_medo_errar',
    strength: 74,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque a premeditatio malorum é exatamente o remédio estoico pro meu medo de escolher errado: visitar o pior antes desarma o pavor.',
  },
  {
    a: 'n_amor_fati',
    b: 'n_proposito',
    strength: 68,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque amar o destino que me trouxe até aqui é o mesmo que aceitar que o propósito se construiu nos caminhos tortos, não numa revelação.',
  },
  {
    a: 'n_amor_fati',
    b: 'n_comparacao',
    strength: 61,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque o amor fati cura a comparação: se eu quero que minha história tenha sido assim, a timeline dos outros para de me ferir.',
  },
  {
    a: 'n_premeditatio',
    b: 'n_respiracao',
    strength: 50,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque ambas são preparos pra momentos tensos como entrevistas: uma prepara a mente, a outra reseta o corpo.',
  },

  // ── c3 internas e cruzadas ─────────────────────────────────────────────
  {
    a: 'n_acordar_cedo',
    b: 'n_luz_manha',
    strength: 85,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque acordar cedo só rende de verdade quando eu pego a luz natural logo cedo, como o Huberman recomenda pra ancorar o dia.',
  },
  {
    a: 'n_acordar_cedo',
    b: 'n_journaling',
    strength: 76,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque as duas horas só minhas que ganho acordando cedo começam quase sempre com o journaling que limpa a cabeça.',
  },
  {
    a: 'n_acordar_cedo',
    b: 'n_solidao_foco',
    strength: 64,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque acordar cedo enquanto o mundo dorme tem o lado bonito do silêncio e o lado pesado da solidão de quem foca.',
  },
  {
    a: 'n_dois_minutos',
    b: 'n_duas_horas',
    strength: 70,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque a regra dos dois minutos é o gatilho que destrava as minhas duas horas de estudo: o difícil é só começar.',
  },
  {
    a: 'n_journaling',
    b: 'n_quem_eu_quero',
    strength: 67,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque é escrevendo no journaling que a pergunta "quem eu quero ser?" sai da nuvem e ganha forma.',
  },
  {
    a: 'n_streak',
    b: 'n_dois_minutos',
    strength: 58,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque a regra dos dois minutos é o que mantém o streak vivo nos dias ruins, mesmo quando a motivação some.',
  },

  // ── c4 internas e cruzadas ─────────────────────────────────────────────
  {
    a: 'n_duas_horas',
    b: 'n_repeticao',
    strength: 69,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque as duas horas diárias rendem muito mais quando uso parte delas pra revisão espaçada do que já estudei.',
  },
  {
    a: 'n_think_again',
    b: 'n_ia_delegar',
    strength: 62,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque pensar como cientista, como o Adam Grant prega, é o oposto de terceirizar o raciocínio pra IA sem questionar.',
  },
  {
    a: 'n_think_again',
    b: 'n_impostor',
    strength: 56,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque tratar opiniões como hipóteses e não como identidade ajuda a aliviar o impostor: errar deixa de ser ameaça e vira aprendizado.',
  },
  {
    a: 'n_feynman',
    b: 'n_portfolio',
    strength: 63,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque uso o próprio app como aluno: escrever notas como se ensinasse alguém é Feynman aplicado ao projeto âncora.',
  },
  {
    a: 'n_repeticao',
    b: 'n_sono',
    strength: 54,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque a consolidação da memória que a repetição espaçada usa acontece principalmente durante o sono.',
  },
  {
    a: 'n_profundidade',
    b: 'n_suficiente',
    strength: 53,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque escolher profundidade em vez de largura é uma forma de dizer "isso basta" pra ânsia de aprender tudo de uma vez.',
  },
  {
    a: 'n_think_again',
    b: 'n_quem_eu_quero',
    strength: 57,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque repensar quem eu quero ser exige a mesma flexibilidade do Think Again: soltar a identidade antiga pra construir outra.',
  },

  // ── c5 internas e cruzadas ─────────────────────────────────────────────
  {
    a: 'n_luz_manha',
    b: 'n_sono',
    strength: 75,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque pegar luz de manhã é o que regula o relógio que faz eu dormir bem à noite — uma é causa da outra.',
  },
  {
    a: 'n_caminhada',
    b: 'n_refatorar',
    strength: 51,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque é caminhando longe da tela que muita ideia de refatoração aparece — o corpo em movimento destrava o código travado.',
  },
  {
    a: 'n_respiracao',
    b: 'n_solidao_foco',
    strength: 49,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque a respiração é o que me ajuda a aguentar o peso silencioso da solidão de quem escolhe focar.',
  },
  {
    a: 'n_caminhada',
    b: 'n_ia_huberman_foco',
    strength: 55,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque caminhar é a pausa que recupera o foco gasto pelas trocas constantes de contexto que o Huberman alerta.',
  },

  // ── c6 internas extras ─────────────────────────────────────────────────
  {
    a: 'n_comparacao',
    b: 'n_solidao_foco',
    strength: 60,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque tanto a comparação quanto a solidão de focar são os preços emocionais de seguir um caminho próprio.',
  },
  {
    a: 'n_legado',
    b: 'n_proposito',
    strength: 65,
    kind: 'link',
    explanation:
      'Estas duas notas se conectam porque pensar no que deixo além do código é a forma mais longa de construir o propósito que não vem de revelação.',
  },

  // ── 3 TENSÕES (contradições reais minhas) ──────────────────────────────
  {
    a: 'n_ia_delegar',
    b: 'n_duas_horas',
    strength: 78,
    kind: 'tension',
    explanation:
      'Estas duas notas se contradizem porque uma defende delegar à IA pra ir mais rápido, enquanto a outra trata minhas duas horas de estudo como sagradas — e a velocidade da IA muitas vezes rouba justamente o entendimento que essas horas existem pra construir.',
  },
  {
    a: 'n_portfolio',
    b: 'n_suficiente',
    strength: 73,
    kind: 'tension',
    explanation:
      'Estas duas notas se contradizem porque uma me empurra a sempre construir mais pro portfólio, enquanto a outra, citando Sêneca, pergunta quando vou aceitar que o que tenho já basta — ambição contra suficiência.',
  },
  {
    a: 'n_streak',
    b: 'n_amor_fati',
    strength: 69,
    kind: 'tension',
    explanation:
      'Estas duas notas se contradizem porque a tirania do streak me prende ao medo de quebrar a sequência, enquanto o amor fati pede que eu aceite e até ame um dia falho — disciplina rígida contra autocompaixão.',
  },

  // ── c7 internas · Jesus Cristo & Evangelhos ─────────────────────────────
  { a: 'n_jc_sermao_montanha', b: 'n_jc_mansidao_forca', strength: 75, kind: 'link', explanation: 'Estas duas notas se conectam porque a mansidão é literalmente uma das bem-aventuranças do Sermão da Montanha — a régua invertida de valor que ele propõe.' },
  { a: 'n_jc_perdao_setenta', b: 'n_jc_amai_inimigos', strength: 82, kind: 'link', explanation: 'Estas duas notas se conectam porque perdoar sem limite de contagem e amar quem te ofende são a mesma prática vista de dois ângulos.' },
  { a: 'n_jc_perdao_setenta', b: 'n_jc_filho_prodigo', strength: 78, kind: 'link', explanation: 'Estas duas notas se conectam porque o perdão sem limite que Jesus ensina é exatamente o que o pai do filho pródigo encena antes de qualquer pedido de desculpas.' },
  { a: 'n_jc_filho_prodigo', b: 'n_jc_marginalizados', strength: 73, kind: 'link', explanation: 'Estas duas notas se conectam porque a graça que recebe o filho pródigo de volta é a mesma graça que faz Jesus escolher companhia de quem ninguém queria.' },
  { a: 'n_jc_jugo_leve', b: 'n_jc_oracao_secreto', strength: 66, kind: 'link', explanation: 'Estas duas notas se conectam porque tratar a fé como descanso íntimo, e não como performance, é o que liga o jugo leve à oração feita no escondido.' },
  { a: 'n_jc_julgar', b: 'n_jc_amai_inimigos', strength: 70, kind: 'link', explanation: 'Estas duas notas se conectam porque parar de julgar e amar quem te ofende exigem o mesmo movimento: olhar o outro com mais generosidade do que o instinto pede.' },
  { a: 'n_jc_jovem_rico', b: 'n_jc_vocacao_seguir', strength: 68, kind: 'link', explanation: 'Estas duas notas se conectam porque largar o que é certo e seguro por um chamado maior é o fio que une o jovem rico e os primeiros discípulos.' },
  { a: 'n_jc_lava_pes', b: 'n_jc_servir_grandeza', strength: 80, kind: 'link', explanation: 'Estas duas notas se conectam porque lavar os pés dos discípulos é a cena concreta do princípio "quem quiser ser grande, sirva".' },
  { a: 'n_jc_lava_pes', b: 'n_jc_paradoxo_poder', strength: 64, kind: 'link', explanation: 'Estas duas notas se conectam porque o gesto de lavar pés é o mesmo padrão do rei que nasce em estábulo: poder que escolhe se disfarçar de pequenez.' },
  { a: 'n_jc_marginalizados', b: 'n_jc_mansidao_forca', strength: 60, kind: 'link', explanation: 'Estas duas notas se conectam porque acolher quem ninguém queria exige a força mansa de quem poderia julgar e escolhe não julgar.' },
  { a: 'n_jc_tome_duvida', b: 'n_jc_silencio_deus', strength: 71, kind: 'link', explanation: 'Estas duas notas se conectam porque ambas mostram dúvida e silêncio convivendo com fé real, sem serem punidas ou escondidas.' },
  { a: 'n_jc_vocacao_seguir', b: 'n_jc_ressurreicao_esperanca', strength: 62, kind: 'link', explanation: 'Estas duas notas se conectam porque seguir um chamado incerto só sustenta no tempo se houver esperança de que o que parece acabado pode recomeçar.' },
  { a: 'n_jc_silencio_deus', b: 'n_jc_ressurreicao_esperanca', strength: 67, kind: 'link', explanation: 'Estas duas notas se conectam porque o abandono sentido na cruz só faz sentido completo à luz da esperança que vem depois dele.' },

  // ── c8 internas · Sêneca & Cartas a Lucílio ──────────────────────────────
  { a: 'n_sen_brevidade_vida', b: 'n_sen_presente_posse', strength: 79, kind: 'link', explanation: 'Estas duas notas se conectam porque o alerta sobre desperdiçar a vida só faz sentido junto da ideia de que o presente é a única posse de fato real.' },
  { a: 'n_sen_ira', b: 'n_sen_tranquilidade', strength: 72, kind: 'link', explanation: 'Estas duas notas se conectam porque a ira é exatamente a tempestade que a tranquilidade estoica precisa aprender a atravessar sem virar o casco.' },
  { a: 'n_sen_exilio', b: 'n_sen_viagem_alma', strength: 76, kind: 'link', explanation: 'Estas duas notas se conectam porque ambas chegam à mesma conclusão: o lugar não cura nem destrói o que a pessoa carrega por dentro.' },
  { a: 'n_sen_riqueza_bem_usada', b: 'n_sen_luxo_autocontrole', strength: 74, kind: 'link', explanation: 'Estas duas notas se conectam porque usar bem a riqueza e treinar autocontrole no meio do luxo são a mesma disciplina praticada em momentos diferentes.' },
  { a: 'n_sen_riqueza_bem_usada', b: 'n_sen_fortuna_externa', strength: 65, kind: 'link', explanation: 'Estas duas notas se conectam porque a riqueza bem usada só permanece saudável se eu lembrar que ela é fortuna externa, e pode ir embora como veio.' },
  { a: 'n_sen_amizade', b: 'n_sen_escrever_pensar', strength: 69, kind: 'link', explanation: 'Estas duas notas se conectam porque a amizade de Sêneca com Lucílio se constrói justamente através do hábito de escrever pensamento em voz alta nas cartas.' },
  { a: 'n_sen_morte_natureza', b: 'n_sen_presente_posse', strength: 70, kind: 'link', explanation: 'Estas duas notas se conectam porque aceitar a morte como parte da natureza é o que dá peso real a tratar o presente como a única posse que conta.' },
  { a: 'n_sen_adversidade_forja', b: 'n_sen_exemplo_grandes', strength: 61, kind: 'link', explanation: 'Estas duas notas se conectam porque os grandes exemplos que escolho como bússola quase sempre foram forjados pela adversidade que atravessaram.' },
  { a: 'n_sen_otium', b: 'n_sen_escrever_pensar', strength: 63, kind: 'link', explanation: 'Estas duas notas se conectam porque o ócio com propósito é justamente o espaço onde escrever para pensar consegue acontecer sem pressa.' },
  { a: 'n_sen_repeticao_carater', b: 'n_sen_poucos_autores', strength: 67, kind: 'link', explanation: 'Estas duas notas se conectam porque voltar sempre aos mesmos poucos autores é o que permite repetir uma verdade até ela virar caráter de fato.' },
  { a: 'n_sen_viagem_alma', b: 'n_sen_fortuna_externa', strength: 58, kind: 'link', explanation: 'Estas duas notas se conectam porque trocar de lugar não resolve nada de dentro, do mesmo jeito que ganhar fortuna externa não resolve nada que dependa de caráter.' },
  { a: 'n_sen_luxo_autocontrole', b: 'n_sen_otium', strength: 55, kind: 'link', explanation: 'Estas duas notas se conectam porque disciplina no luxo e ócio com propósito são duas formas do mesmo cuidado: não deixar o conforto decidir por mim.' },
  { a: 'n_sen_exemplo_grandes', b: 'n_sen_brevidade_vida', strength: 57, kind: 'link', explanation: 'Estas duas notas se conectam porque os exemplos que admiro são quase sempre de quem usou bem o tempo curto que teve, não de quem teve mais tempo que os outros.' },

  // ── c9 internas · Tecnologia & Sociedade ─────────────────────────────────
  { a: 'n_tec_notificacoes', b: 'n_tec_dono_ferramenta', strength: 77, kind: 'link', explanation: 'Estas duas notas se conectam porque desligar notificações foi o primeiro passo concreto pra parar de ser usado pela ferramenta e voltar a ser quem decide.' },
  { a: 'n_tec_notificacoes', b: 'n_tec_celular_noite', strength: 71, kind: 'link', explanation: 'Estas duas notas se conectam porque ambas são parte da mesma luta de fronteira: decidir quando o celular tem permissão de pedir minha atenção.' },
  { a: 'n_tec_redes_comparacao', b: 'n_tec_algoritmo_desejo', strength: 73, kind: 'link', explanation: 'Estas duas notas se conectam porque o algoritmo intensifica de propósito a comparação que a vitrine editada das redes já provoca.' },
  { a: 'n_tec_algoritmo_desejo', b: 'n_tec_scroll_infinito', strength: 75, kind: 'link', explanation: 'Estas duas notas se conectam porque o algoritmo treinando meu desejo e o design sem fim do scroll trabalham juntos pra me manter ali mais tempo do que eu escolheria.' },
  { a: 'n_tec_scroll_infinito', b: 'n_tec_burnout_digital', strength: 62, kind: 'link', explanation: 'Estas duas notas se conectam porque consumir conteúdo sem fim natural é uma fonte direta do cansaço sem esforço físico do burnout digital.' },
  { a: 'n_tec_privacidade_dados', b: 'n_tec_for_good_lucro', strength: 64, kind: 'link', explanation: 'Estas duas notas se conectam porque entender que meus dados pagam a conta explica por que o discurso de "tech for good" raramente resiste à pressão do investidor.' },
  { a: 'n_tec_automacao_trabalho', b: 'n_tec_startup_pressao', strength: 56, kind: 'link', explanation: 'Estas duas notas se conectam porque tanto a automação quanto a pressão de crescimento de startup mudam rápido demais a régua do que é esperado de mim no trabalho.' },
  { a: 'n_tec_ia_arte', b: 'n_tec_codigo_aberto', strength: 54, kind: 'link', explanation: 'Estas duas notas se conectam porque ambas levantam a mesma pergunta sobre criação coletiva: quem é o autor quando o trabalho é compartilhado ou gerado em conjunto.' },
  { a: 'n_tec_criptografia_confianca', b: 'n_tec_deepfake_verdade', strength: 59, kind: 'link', explanation: 'Estas duas notas se conectam porque uma constrói confiança técnica nova exatamente no momento em que a outra mostra a prova mais antiga, ver pra crer, se erodindo.' },
  { a: 'n_tec_aproxima_afasta', b: 'n_tec_celular_noite', strength: 60, kind: 'link', explanation: 'Estas duas notas se conectam porque recuperar presença real, seja com quem está na mesa ou antes de dormir, é a mesma escolha de desligar a tela.' },
  { a: 'n_tec_memoria_externa', b: 'n_tec_dono_ferramenta', strength: 58, kind: 'link', explanation: 'Estas duas notas se conectam porque usar a internet como memória sem virar dependente dela é só mais um caso de quem manda na ferramenta.' },
  { a: 'n_tec_burnout_digital', b: 'n_tec_startup_pressao', strength: 61, kind: 'link', explanation: 'Estas duas notas se conectam porque a pressão constante de crescimento de uma startup é terreno fértil pro burnout digital se instalar.' },
  { a: 'n_tec_for_good_lucro', b: 'n_tec_deepfake_verdade', strength: 50, kind: 'link', explanation: 'Estas duas notas se conectam porque ambas tratam de tecnologia que promete uma coisa boa na superfície enquanto esconde um efeito bem menos confiável por dentro.' },

  // ── c2 mais conexões · Estoicismo & Filosofia ────────────────────────────
  { a: 'n_epicteto_controle', b: 'n_dicotomia', strength: 85, kind: 'link', explanation: 'Estas duas notas se conectam porque são a mesma dicotomia do controle, uma vinda direto de Epicteto e outra já digerida na minha prática diária.' },
  { a: 'n_virtude_unico_bem', b: 'n_indiferentes_estoico', strength: 80, kind: 'link', explanation: 'Estas duas notas se conectam porque só dá pra entender por que riqueza e saúde são indiferentes depois de aceitar que a virtude é o único bem genuíno.' },
  { a: 'n_obstaculo_caminho', b: 'n_premeditatio', strength: 66, kind: 'link', explanation: 'Estas duas notas se conectam porque a premeditatio prepara a mente pro obstáculo, e o obstáculo é onde a virtude ensaiada finalmente é exercitada de verdade.' },
  { a: 'n_papeis_sociais_estoico', b: 'n_dicotomia', strength: 63, kind: 'link', explanation: 'Estas duas notas se conectam porque representar bem o papel que recebi é exatamente a parte da vida que depende de mim, segundo a dicotomia do controle.' },
  { a: 'n_ira_escolha', b: 'n_apatheia_mal_entendida', strength: 68, kind: 'link', explanation: 'Estas duas notas se conectam porque a raiva tratada como interpretação treinável é o exemplo mais claro do que a apatheia estoica realmente propõe: liberdade da paixão destrutiva, não ausência de sentimento.' },
  { a: 'n_cosmopolitismo_estoico', b: 'n_amor_fati', strength: 57, kind: 'link', explanation: 'Estas duas notas se conectam porque aceitar fazer parte de uma humanidade só e amar o destino que me trouxe até aqui nascem da mesma aceitação estoica do que é maior que eu.' },
  { a: 'n_paciencia_forca', b: 'n_premeditatio', strength: 60, kind: 'link', explanation: 'Estas duas notas se conectam porque esperar com direção, sem lutar contra o relógio, é o estado mental que a premeditatio malorum ajuda a treinar com antecedência.' },
  { a: 'n_apatheia_mal_entendida', b: 'n_critica_frieza_emocional', strength: 71, kind: 'link', explanation: 'Estas duas notas se conectam porque ambas corrigem o mesmo mal-entendido: confundir a liberdade estoica da paixão destrutiva com frieza ou repressão emocional.' },
  { a: 'n_exercicio_morte_diaria', b: 'n_memento_mori', strength: 78, kind: 'link', explanation: 'Estas duas notas se conectam porque são a mesma prática de lembrar a finitude, uma como ensaio diário de pequenas perdas e outra como princípio geral.' },
  { a: 'n_estoicismo_produtividade_moderna', b: 'n_critica_frieza_emocional', strength: 64, kind: 'link', explanation: 'Estas duas notas se conectam porque são as duas formas mais comuns de o estoicismo ser mal-aplicado hoje: virar hack de produtividade ou desculpa pra reprimir sentimento.' },
  { a: 'n_estoicismo_cristianismo_pontos', b: 'n_suficiente', strength: 55, kind: 'link', explanation: 'Estas duas notas se conectam porque tanto o estoicismo quanto a fé cristã, do jeito que entendo, questionam a mesma ânsia: quando vou aceitar que o que tenho já basta.' },
  { a: 'n_premeditatio_revisitada', b: 'n_premeditatio', strength: 73, kind: 'link', explanation: 'Estas duas notas se conectam porque são a mesma prática estoica, uma como princípio geral e outra como aplicação concreta num pitch de trabalho real.' },
  { a: 'n_marco_aurelio_meditacoes', b: 'n_autoexame_noturno', strength: 69, kind: 'link', explanation: 'Estas duas notas se conectam porque o diário de autocorreção de Marco Aurélio é praticamente o mesmo gênero de escrita que meu autoexame noturno tenta imitar.' },

  // ── c10 internas · Natureza Humana ───────────────────────────────────────
  { a: 'n_nat_habito_natureza', b: 'n_nat_mudar_personalidade', strength: 70, kind: 'link', explanation: 'Estas duas notas se conectam porque é o hábito repetido, não a intenção pontual, que de fato muda quem eu sou ao longo do tempo.' },
  { a: 'n_nat_autoengano', b: 'n_nat_valores_acoes', strength: 76, kind: 'link', explanation: 'Estas duas notas se conectam porque é o autoengano que sustenta confortavelmente o abismo entre o que eu defendo e o que eu realmente faço.' },
  { a: 'n_nat_pertencimento', b: 'n_nat_tribalismo', strength: 74, kind: 'link', explanation: 'Estas duas notas se conectam porque a necessidade real de pertencer é o combustível que alimenta o tribalismo de grupo.' },
  { a: 'n_nat_medo_morte_motor', b: 'n_nat_busca_sentido', strength: 72, kind: 'link', explanation: 'Estas duas notas se conectam porque a consciência da própria finitude é um dos motores mais fortes que empurram a busca por sentido.' },
  { a: 'n_nat_razao_emocao', b: 'n_nat_autoengano', strength: 58, kind: 'link', explanation: 'Estas duas notas se conectam porque boa parte do autoengano é a razão trabalhando de propósito pra justificar o que a emoção já tinha decidido antes.' },
  { a: 'n_nat_tribalismo', b: 'n_nat_limite_empatia', strength: 67, kind: 'link', explanation: 'Estas duas notas se conectam porque o círculo de empatia encolhe exatamente nas linhas que o tribalismo desenha entre "meu grupo" e "o resto".' },
  { a: 'n_nat_busca_sentido', b: 'n_nat_esperanca_sobrevivencia', strength: 75, kind: 'link', explanation: 'Estas duas notas se conectam porque sentido e esperança são as duas pernas que sustentam alguém atravessando uma situação que pareceria insuportável sem elas.' },
  { a: 'n_nat_espelho_social', b: 'n_nat_autoengano', strength: 63, kind: 'link', explanation: 'Estas duas notas se conectam porque é o espelho social, o atrito com outra pessoa, que costuma corrigir o que o autoengano sozinho conseguiria esconder de mim por muito tempo.' },
  { a: 'n_nat_animal_narrativo', b: 'n_nat_autoengano', strength: 60, kind: 'link', explanation: 'Estas duas notas se conectam porque a narrativa que conto pra mim mesmo, e não o fato puro, é justamente onde o autoengano mora e se disfarça.' },
  { a: 'n_nat_vicio_validacao', b: 'n_nat_espelho_social', strength: 59, kind: 'link', explanation: 'Estas duas notas se conectam porque o espelho social que antes vinha de pessoas reais virou tela, e a versão em tela desse espelho é o que mais vicia.' },
  { a: 'n_nat_banalidade_mal', b: 'n_nat_valores_acoes', strength: 65, kind: 'link', explanation: 'Estas duas notas se conectam porque obedecer sem questionar é a forma mais comum e mais perigosa do abismo entre valores defendidos e ações praticadas.' },
  { a: 'n_nat_resiliencia_trauma', b: 'n_nat_esperanca_sobrevivencia', strength: 68, kind: 'link', explanation: 'Estas duas notas se conectam porque a esperança, mesmo frágil, é o que mantém alguém em movimento até que a resiliência pós-trauma tenha chance de aparecer.' },
  { a: 'n_nat_curiosidade_infantil', b: 'n_nat_mudar_personalidade', strength: 54, kind: 'link', explanation: 'Estas duas notas se conectam porque é a curiosidade aberta, sem medo de parecer ignorante, que mantém a personalidade flexível o bastante pra continuar mudando.' },

  // ── c11 internas · Comunicação & Relações ────────────────────────────────
  { a: 'n_com_ouvir_de_verdade', b: 'n_com_escutar_discordancia', strength: 79, kind: 'link', explanation: 'Estas duas notas se conectam porque calar o ensaio da resposta e escutar discordância sem montar defesa são exatamente a mesma habilidade praticada em situações diferentes.' },
  { a: 'n_com_nao_violenta', b: 'n_com_feedback_dificil', strength: 70, kind: 'link', explanation: 'Estas duas notas se conectam porque separar observação de julgamento é o que torna um feedback difícil possível de dizer sem virar ataque.' },
  { a: 'n_com_nao_violenta', b: 'n_com_conflito_evitado_apodrece', strength: 66, kind: 'link', explanation: 'Estas duas notas se conectam porque a comunicação não-violenta existe justamente pra encarar o conflito a tempo, antes que evitá-lo o deixe fermentar.' },
  { a: 'n_com_corpo_trai_palavra', b: 'n_com_vulnerabilidade_confianca', strength: 61, kind: 'link', explanation: 'Estas duas notas se conectam porque a coerência entre corpo e palavra é o mesmo tipo de autenticidade que torna a vulnerabilidade capaz de gerar confiança.' },
  { a: 'n_com_silencio_resposta', b: 'n_com_validar_antes_resolver', strength: 58, kind: 'link', explanation: 'Estas duas notas se conectam porque dar espaço antes de falar e validar antes de resolver são duas formas da mesma paciência na escuta.' },
  { a: 'n_com_perguntas_abertas', b: 'n_com_feedback_dificil', strength: 64, kind: 'link', explanation: 'Estas duas notas se conectam porque uma pergunta aberta bem colocada costuma suavizar a entrega de um feedback difícil sem perder a clareza dele.' },
  { a: 'n_com_historias_ensinar', b: 'n_com_escrever_leitor', strength: 67, kind: 'link', explanation: 'Estas duas notas se conectam porque contar histórias pra ensinar e escrever pensando num leitor específico são a mesma prática de comunicar pensando em quem recebe, não só no que se quer dizer.' },
  { a: 'n_com_conflito_evitado_apodrece', b: 'n_com_dizer_nao_clareza', strength: 69, kind: 'link', explanation: 'Estas duas notas se conectam porque dizer não com clareza na hora certa é exatamente o que evita que o conflito engolido vá apodrecer mais tarde.' },
  { a: 'n_com_assincrona_trabalho', b: 'n_com_escrever_leitor', strength: 56, kind: 'link', explanation: 'Estas duas notas se conectam porque a clareza que a escrita assíncrona exige sem tom de voz é a mesma clareza que pensar num leitor específico ajuda a produzir.' },
  { a: 'n_com_humor_conexao', b: 'n_com_vulnerabilidade_confianca', strength: 53, kind: 'link', explanation: 'Estas duas notas se conectam porque humor bem usado e vulnerabilidade são dois atalhos emocionais diferentes que chegam no mesmo lugar: confiança mais rápida entre as pessoas.' },
  { a: 'n_com_escutar_discordancia', b: 'n_com_validar_antes_resolver', strength: 60, kind: 'link', explanation: 'Estas duas notas se conectam porque escutar sem já estar montando defesa é, na prática, uma forma de validar o outro antes de qualquer tentativa de resolver.' },
  { a: 'n_com_intercultural', b: 'n_com_corpo_trai_palavra', strength: 50, kind: 'link', explanation: 'Estas duas notas se conectam porque a linguagem do corpo, assim como o silêncio numa negociação, também muda de significado dependendo da cultura de quem está lendo.' },

  // ── cruzadas entre clusters novos ────────────────────────────────────────
  { a: 'n_jc_amai_inimigos', b: 'n_com_nao_violenta', strength: 72, kind: 'link', explanation: 'Estas duas notas se conectam porque amar quem te ofende só se torna prática viável com a ferramenta concreta da comunicação não-violenta, e não só com boa intenção.' },
  { a: 'n_jc_perdao_setenta', b: 'n_com_conflito_evitado_apodrece', strength: 58, kind: 'link', explanation: 'Estas duas notas se conectam porque perdoar repetidamente, sem guardar a conta, é o que impede que um conflito mal resolvido fique fermentando por anos.' },
  { a: 'n_jc_julgar', b: 'n_nat_autoengano', strength: 65, kind: 'link', explanation: 'Estas duas notas se conectam porque a trave que não vejo no próprio olho é a versão religiosa exata do autoengano que a mente pratica todo dia.' },
  { a: 'n_jc_servir_grandeza', b: 'n_com_vulnerabilidade_confianca', strength: 56, kind: 'link', explanation: 'Estas duas notas se conectam porque liderar servindo, em vez de impondo, é o mesmo gesto que admitir vulnerabilidade na frente de quem se lidera.' },
  { a: 'n_jc_mansidao_forca', b: 'n_nat_limite_empatia', strength: 54, kind: 'link', explanation: 'Estas duas notas se conectam porque a mansidão de quem poderia retaliar e não retalia exige expandir o círculo de empatia justamente para quem feriu primeiro.' },
  { a: 'n_jc_vocacao_seguir', b: 'n_nat_busca_sentido', strength: 71, kind: 'link', explanation: 'Estas duas notas se conectam porque seguir um chamado incerto e buscar sentido na própria existência são a mesma jornada, só que contada com vocabulários diferentes.' },
  { a: 'n_jc_tome_duvida', b: 'n_nat_valores_acoes', strength: 52, kind: 'link', explanation: 'Estas duas notas se conectam porque admitir a dúvida em vez de fingir certeza é mais coerente entre o que penso e o que demonstro do que esconder a dúvida atrás de uma fé performada.' },
  { a: 'n_sen_ira', b: 'n_ira_escolha', strength: 81, kind: 'link', explanation: 'Estas duas notas se conectam porque tratam exatamente da mesma ideia, uma vinda direto de Sêneca e outra já traduzida pra minha prática estoica do dia a dia.' },
  { a: 'n_sen_tranquilidade', b: 'n_nat_razao_emocao', strength: 60, kind: 'link', explanation: 'Estas duas notas se conectam porque a tranquilidade estoica nunca propôs eliminar a emoção, só equilibrá-la com a razão — o mesmo equilíbrio que tento entender na natureza humana.' },
  { a: 'n_sen_amizade', b: 'n_com_vulnerabilidade_confianca', strength: 62, kind: 'link', explanation: 'Estas duas notas se conectam porque a amizade que Sêneca descreve nas cartas só existe porque ele se permite ser vulnerável com Lucílio sem editar o pensamento.' },
  { a: 'n_sen_viagem_alma', b: 'n_nat_autoengano', strength: 57, kind: 'link', explanation: 'Estas duas notas se conectam porque fugir de cidade em cidade não resolve nada se o autoengano que causa a inquietação continuar viajando junto.' },
  { a: 'n_sen_adversidade_forja', b: 'n_nat_resiliencia_trauma', strength: 66, kind: 'link', explanation: 'Estas duas notas se conectam porque a ideia estoica de que a adversidade forja virtude é praticamente a mesma lógica por trás do crescimento que aparece depois de um trauma.' },
  { a: 'n_sen_otium', b: 'n_tec_burnout_digital', strength: 59, kind: 'link', explanation: 'Estas duas notas se conectam porque o ócio com propósito que Sêneca defende é o antídoto direto pro tipo de cansaço sem esforço físico que o burnout digital causa.' },
  { a: 'n_tec_algoritmo_desejo', b: 'n_nat_vicio_validacao', strength: 78, kind: 'link', explanation: 'Estas duas notas se conectam porque o algoritmo que treina meu desejo explora justamente o vício de validação que já existia em mim antes de qualquer tela.' },
  { a: 'n_tec_notificacoes', b: 'n_com_ouvir_de_verdade', strength: 55, kind: 'link', explanation: 'Estas duas notas se conectam porque uma cabeça interrompida por notificação constante dificilmente consegue calar o próprio ruído interno pra ouvir alguém de verdade.' },
  { a: 'n_tec_redes_comparacao', b: 'n_nat_tribalismo', strength: 63, kind: 'link', explanation: 'Estas duas notas se conectam porque as redes sociais reforçam comparação e tribalismo ao mesmo tempo, recompensando quem grita mais alto pelo próprio grupo.' },
  { a: 'n_tec_deepfake_verdade', b: 'n_com_corpo_trai_palavra', strength: 48, kind: 'link', explanation: 'Estas duas notas se conectam porque quando a imagem pode mentir, sobra confiar ainda mais na coerência entre o que o corpo real mostra e o que a palavra real diz.' },
  { a: 'n_estoicismo_cristianismo_pontos', b: 'n_jc_amai_inimigos', strength: 64, kind: 'link', explanation: 'Estas duas notas se conectam porque amar quem te ofende é um dos pontos de contato mais concretos entre o ensino de Jesus e a prática estoica de dominar a própria reação.' },
  { a: 'n_obstaculo_caminho', b: 'n_jc_paradoxo_poder', strength: 51, kind: 'link', explanation: 'Estas duas notas se conectam porque um poder que se revela através da pequenez é, no fundo, um obstáculo às expectativas comuns sendo vencido pelo avesso.' },
  { a: 'n_cosmopolitismo_estoico', b: 'n_jc_marginalizados', strength: 58, kind: 'link', explanation: 'Estas duas notas se conectam porque tratar a humanidade como uma cidade só e escolher companhia pela necessidade, não pelo status, dissolvem a mesma fronteira de quem "merece" pertencer.' },

  // ── cruzadas com notas antigas (c0-c6) ───────────────────────────────────
  { a: 'n_seneca_tempo', b: 'n_sen_brevidade_vida', strength: 83, kind: 'link', explanation: 'Estas duas notas se conectam porque são o mesmo alerta de Sêneca sobre o tempo, uma focada em proteger as horas e a outra em não desperdiçar a vida toda esperando viver.' },
  { a: 'n_suficiente', b: 'n_sen_riqueza_bem_usada', strength: 65, kind: 'link', explanation: 'Estas duas notas se conectam porque perguntar quanto é suficiente e saber usar bem a riqueza são as duas faces da mesma maturidade financeira que estou tentando construir.' },
  { a: 'n_dicotomia', b: 'n_nat_medo_morte_motor', strength: 60, kind: 'link', explanation: 'Estas duas notas se conectam porque a própria finitude está claramente do lado da dicotomia do controle que não depende de mim, e ainda assim motiva quase tudo que eu decido.' },
  { a: 'n_premeditatio', b: 'n_jc_vocacao_seguir', strength: 56, kind: 'link', explanation: 'Estas duas notas se conectam porque imaginar o pior antes de acontecer é o que ajuda a sustentar um chamado incerto sem que o medo do fracasso paralise antes de começar.' },
  { a: 'n_amor_fati', b: 'n_nat_resiliencia_trauma', strength: 64, kind: 'link', explanation: 'Estas duas notas se conectam porque amar o que aconteceu, mesmo o que doeu, é a versão estoica do mesmo crescimento que aparece depois de atravessar um trauma.' },
  { a: 'n_memento_mori', b: 'n_sen_morte_natureza', strength: 77, kind: 'link', explanation: 'Estas duas notas se conectam porque são a mesma reflexão sobre finitude, uma vinda da minha prática pessoal e outra direto da filosofia de Sêneca que a inspirou.' },
  { a: 'n_journaling', b: 'n_autoexame_noturno', strength: 70, kind: 'link', explanation: 'Estas duas notas se conectam porque o autoexame noturno dos estoicos virou, sem que eu planejasse, o fechamento natural do meu journaling de cada dia.' },
  { a: 'n_ia_delegar', b: 'n_tec_dono_ferramenta', strength: 68, kind: 'link', explanation: 'Estas duas notas se conectam porque terceirizar o pensamento pra IA sem questionar é exatamente o mesmo risco de deixar a ferramenta decidir por mim em vez do contrário.' },
  { a: 'n_ia_huberman_foco', b: 'n_tec_notificacoes', strength: 66, kind: 'link', explanation: 'Estas duas notas se conectam porque o custo neurológico de trocar de contexto, que o Huberman descreve, é exatamente o que cada notificação cobra de mim sem eu perceber.' },
  { a: 'n_impostor', b: 'n_com_vulnerabilidade_confianca', strength: 59, kind: 'link', explanation: 'Estas duas notas se conectam porque o medo de ser "descoberto" no code review se resolve mais admitindo vulnerabilidade na frente do time do que escondendo a insegurança.' },
  { a: 'n_proposito', b: 'n_nat_busca_sentido', strength: 73, kind: 'link', explanation: 'Estas duas notas se conectam porque o propósito que se constrói no caminho, em vez de se encontrar pronto, é a versão pessoal da mesma busca de sentido que sustenta qualquer um.' },
  { a: 'n_comparacao', b: 'n_tec_redes_comparacao', strength: 75, kind: 'link', explanation: 'Estas duas notas se conectam porque a comparação da minha timeline com a dos outros é literalmente alimentada e amplificada pelo design das redes sociais.' },
  { a: 'n_feynman', b: 'n_com_historias_ensinar', strength: 61, kind: 'link', explanation: 'Estas duas notas se conectam porque ensinar pra entender, como propõe a técnica Feynman, e contar histórias pra ensinar usam exatamente o mesmo músculo de tradução.' },
  { a: 'n_solidao_foco', b: 'n_sen_otium', strength: 53, kind: 'link', explanation: 'Estas duas notas se conectam porque o ócio com propósito de Sêneca e a solidão de quem escolhe focar cobram o mesmo preço silencioso: ausência que ninguém vê de fora.' },
  { a: 'n_hub_vale_pena', b: 'n_jc_vocacao_seguir', strength: 79, kind: 'link', explanation: 'Estas duas notas se conectam porque a dúvida sobre seguir como dev encontra eco direto no chamado incerto que os primeiros discípulos seguiram sem garantia nenhuma.' },
  { a: 'n_hub_vale_pena', b: 'n_nat_busca_sentido', strength: 74, kind: 'link', explanation: 'Estas duas notas se conectam porque a dúvida de carreira é, no fundo, uma pergunta sobre sentido disfarçada de pergunta sobre profissão.' },
  { a: 'n_hub_vale_pena', b: 'n_com_dizer_nao_clareza', strength: 65, kind: 'link', explanation: 'Estas duas notas se conectam porque parte da minha dúvida de carreira é não saber dizer não com clareza pros caminhos que não quero seguir, e sim forçado vira ressentimento depois.' },

  // ── tensões adicionais (contradições reais minhas) ───────────────────────
  {
    a: 'n_tec_dono_ferramenta',
    b: 'n_nat_vicio_validacao',
    strength: 75,
    kind: 'tension',
    explanation:
      'Estas duas notas se contradizem porque defendo ser dono da ferramenta e não escravo dela, mas continuo viciado na validação que a mesma ferramenta entrega — controle teórico contra dependência prática.',
  },
  {
    a: 'n_sen_riqueza_bem_usada',
    b: 'n_jc_jovem_rico',
    strength: 70,
    kind: 'tension',
    explanation:
      'Estas duas notas se contradizem porque o estoicismo de Sêneca aceita riqueza bem administrada como neutra, enquanto o chamado de Jesus ao jovem rico pede desapego total — duas éticas de posse que não se conciliam fácil.',
  },
  {
    a: 'n_com_dizer_nao_clareza',
    b: 'n_jc_servir_grandeza',
    strength: 62,
    kind: 'tension',
    explanation:
      'Estas duas notas se contradizem porque quero dizer não com clareza pros meus limites, mas o chamado a servir sempre quem precisa me deixa em dúvida sobre quando o não é saudável e quando é só egoísmo disfarçado de limite.',
  },
  {
    a: 'n_estoicismo_produtividade_moderna',
    b: 'n_premeditatio_revisitada',
    strength: 67,
    kind: 'tension',
    explanation:
      'Estas duas notas se contradizem porque critico o estoicismo virado hack de produtividade, mas uso a premeditatio exatamente como ferramenta de performance no meu próprio pitch de trabalho.',
  },
  {
    a: 'n_nat_limite_empatia',
    b: 'n_cosmopolitismo_estoico',
    strength: 69,
    kind: 'tension',
    explanation:
      'Estas duas notas se contradizem porque acredito intelectualmente no cosmopolitismo estoico, todos como uma cidade só, mas minha empatia de fato encolhe com a distância — o ideal e a prática não se encontram.',
  },
  {
    a: 'n_tec_for_good_lucro',
    b: 'n_tec_codigo_aberto',
    strength: 58,
    kind: 'tension',
    explanation:
      'Estas duas notas se contradizem porque desconfio do discurso de "tech for good" como cortina de fumaça pro lucro, mas defendo o código aberto como prova de boa-fé tecnológica — duas posturas que competem ao avaliar qualquer empresa nova.',
  },
]
