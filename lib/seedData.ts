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
]
