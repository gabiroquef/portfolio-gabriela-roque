/* TEXTOS DOS PROJETOS: edite aqui.
   Cada projeto vira um quadradinho na página e uma aba quando alguém toca nele.
   - texto: um item por parágrafo
   - galerias: "filme" (vertical), "post" (artes em fila), "mural" (artes em grade) ou "foto" (fotografias)
   - uma galeria pode ter um texto curto próprio (texto)
   - imagens: [arquivo, descrição, link opcional]
   - videos: [arquivo, descrição]. Usa video/arquivo.mp4 com a capa img/arquivo.jpg */
const PROJETOS = [
  {
    id: "lohanna-franca", tipo: "Comunicação Política", nome: "Deputada Lohanna França",
    capa: "lohanna-capa", cor: "#dc2479", tinta: "#ffffff",
    texto: [
      "Minha primeira experiência profissional foi no gabinete da deputada estadual Lohanna França (PV), onde atuei na edição de vídeos e na criação de materiais gráficos para as redes sociais, traduzindo pautas políticas em conteúdos acessíveis e dinâmicos.",
      "Em 2026, também participei da campanha que a elegeu deputada federal, atuando na criação e produção de conteúdos com potencial de viralização, explorando tendências, humor e temas para além da política, com o objetivo de consolidar Lohanna como uma referência entre o público jovem."
    ],
    galerias: [
      { titulo: "Vídeos", formato: "filme", videos: [
        ["lohanna-seguranca", "Vídeo sobre segurança pública em Minas Gerais"], ["lohanna-1", "Vídeo com fala de Rick Azevedo"],
        ["lohanna-4", "Vídeo gravado no plenário"], ["lohanna-3", "Vídeo de evento com entrega de certificados"],
        ["lohanna-2", "Vídeo com fala em estúdio, ao microfone"], ["lohanna-6", "Vídeo gravado em uma horta"]] },
      { titulo: "Vídeos documentais", formato: "filme", texto: "Selecionei trechos de programas e entrevistas de terceiros, sempre com os devidos créditos, e os transformei em vídeos de até 1 minuto e meio, com alto potencial de viralização, sobre temas como assédio, sobrecarga feminina, autismo e memória da ditadura. Dois deles passaram de 100 mil curtidas.",
        imagens: [
        ["lohanna-doc-1", "Vídeo sobre assédio: quebre o silêncio", "https://www.instagram.com/reel/C4jJo8-Afbr/"],
        ["lohanna-doc-2", "Vídeo: quem cuida de quem cuida?", "https://www.instagram.com/reel/C4sgrjBADqw/"],
        ["lohanna-doc-3", "Vídeo sobre a dupla jornada: o que você faz quando chega em casa?", "https://www.instagram.com/reel/C4vJ1HagFkC/"],
        ["lohanna-doc-4", "Vídeo sobre mulheres chamadas de louca", "https://www.instagram.com/reel/C4xvTo9A-d2/"],
        ["lohanna-doc-5", "Vídeo sobre a memória da ditadura militar", "https://www.instagram.com/reel/C5PB99ZgIRY/"],
        ["lohanna-doc-6", "Vídeo com depoimento de Preta Gil", "https://www.instagram.com/reel/C5gKeAzAUni/"],
        ["lohanna-doc-7", "Vídeo com a história de Dalva e seu filho Ricardo, que é autista", "https://www.instagram.com/reel/C50paRpgqf4/"]] },
      { titulo: "Design", formato: "post", imagens: [
        ["lohanna-post-1", "Post: Se eu fosse sua irmã mais velha, estes seriam alguns conselhos que eu te daria", "https://www.instagram.com/p/DcD8THbEa3n/"],
        ["lohanna-post-2", "Post: Pedro e Camila estudam na mesma faculdade, mas não vivem o mesmo país", "https://www.instagram.com/p/DanJHXkD8-E/"],
        ["lohanna-post-3", "Post: Nos venderam a ideia de que bastava se esforçar que as coisas aconteceriam", "https://www.instagram.com/p/DY7H_RNEd6n/"],
        ["lohanna-post-5", "Post: Gracias a Dios nasci en un estado com cafezinho", "https://www.instagram.com/p/DC-KWL4v-ZL/"],
        ["lohanna-post-6", "Post: Mandato de resultados: antes e depois da Escola Estadual Rosa Vaz de Araújo", "https://www.instagram.com/p/DC4YzZhRcuh/"],
        ["lohanna-post-7", "Post: Ontem foi o Dia do Estudante, mas a oportunidade de aprender deve ser celebrada todos os dias", "https://www.instagram.com/p/C-lMqKsv4Mk/"],
        ["lohanna-halloween", "Post: Parece Halloween, mas é só assustador", "https://www.instagram.com/lohanna.franca/p/DB0-ABxxczO/?img_index=1"]] }
    ]
  },
  {
    id: "central-da-toca", tipo: "Jornalismo Esportivo", nome: "Central da Toca",
    capa: "toca-capa", cor: "#002993", tinta: "#ffffff",
    texto: [
      "Como estagiária de Mídias Digitais no Portal Central da Toca, atuei na produção e edição de vídeos, na criação de peças gráficas e na redação de matérias jornalísticas sobre o Cruzeiro.",
      "Acompanhei o dia a dia do clube, adaptando a linguagem e os formatos para diferentes plataformas, com foco no engajamento e na aproximação com o torcedor."
    ],
    galerias: [
      { titulo: "Vídeos", formato: "filme", imagens: [
        ["toca-reel-1", "Vídeo: A saída da torcida do Cruzeiro do Maracanã após empate com o Flamengo", "https://www.instagram.com/reel/DPVM1SkjK_f/"],
        ["toca-reel-2", "Vídeo: Torcida do Cruzeiro lota setor visitante do Maracanã em jogo contra o Flamengo", "https://www.instagram.com/reel/DPVGbsUEce3/"],
        ["toca-reel-3", "Vídeo: Monte seu time, com Fabrício Bruno", "https://www.instagram.com/reel/DO8TskIESd4/"],
        ["toca-reel-4", "Vídeo: Kaiki fala sobre condição física após vitória do Cruzeiro", "https://www.instagram.com/reel/DOpYN23kW7B/"],
        ["toca-reel-5", "Vídeo: Banco volta a decidir para o Cruzeiro no Brasileiro após quatro meses", "https://www.instagram.com/reel/DOpWRpXEX4g/"],
        ["toca-reel-6", "Vídeo: Assista aos gols do Cruzeiro contra o Atlético-MG na voz do Vibrante", "https://www.instagram.com/reel/DOgODlpkXZ9/"],
        ["toca-reel-7", "Vídeo: Mata-mata de ídolos com torcedores do Cruzeiro", "https://www.instagram.com/reel/DMAxEQzxQ3t/"],
        ["toca-reel-8", "Vídeo: Torcedores respondem se trocariam Kaio Jorge por outros atacantes", "https://www.instagram.com/reel/DLAEokwhOnU/"]] }
    ]
  },
  {
    id: "galvao-comunica", tipo: "Comunicação Política", nome: "Galvão Comunica",
    capa: "galvao-capa", cor: "#434cf4", tinta: "#ffffff",
    texto: [
      "Atualmente, sou Coordenadora de Comunicação na Galvão Comunica, empresa de marketing político, onde atuo no planejamento estratégico, na pesquisa de tendências e na criação, produção e edição de conteúdos digitais para a marca e seus clientes.",
      "Também realizo levantamentos e análises de repercussão de figuras políticas, contribuindo para a definição de estratégias de comunicação e posicionamento digital.",
      "Além disso, participei do desenvolvimento do curso Galvão Facilita e da diagramação do livro Manual do Assessor."
    ],
    galerias: [
      { titulo: "Design", formato: "mural", imagens: [
        ["galvao-carrossel-01", "Post: 2026 foi um ano gigante e os números não mentem", "https://www.instagram.com/p/DhgQcT9H3Q3/"],
        ["galvao-carrossel-02", "Post: O que acontece quando um governo trata informação como despesa?", "https://www.instagram.com/p/DhNuw6AFl3h/"],
        ["galvao-carrossel-03", "Post: Admiro muito seu trabalho (nunca me indicou para um possível cliente)", "https://www.instagram.com/p/DgqPyHPn8E-/"],
        ["galvao-carrossel-04", "Post: 7 coisas que eu consumi em 2026 que não eram sobre política", "https://www.instagram.com/p/DgihSFfn2sl/"],
        ["galvao-carrossel-05", "Post: A retrospectiva 2026 de todo assessor de comunicação chegou", "https://www.instagram.com/p/DgdCjUCFSOK/"],
        ["galvao-carrossel-06", "Post: Ideias não tão óbvias de conteúdo político para dezembro", "https://www.instagram.com/p/DgOEFsIn_-9/"],
        ["galvao-carrossel-07", "Post: 2020: em Divinópolis, vereadora eleita tem votação histórica", "https://www.instagram.com/p/DgIohkplYs3/"],
        ["galvao-carrossel-08", "Post: Perdeu a eleição, ficou sem mandato ou quer sair do gabinete?", "https://www.instagram.com/p/DgGM7GGnybP/"],
        ["galvao-carrossel-09", "Post: Você vai se sentir culpado", "https://www.instagram.com/p/Df2uwpBH6P3/"],
        ["galvao-carrossel-10", "Post: Virada de Lula nas eleições de 2026 expõe desafios da comunicação das esquerdas", "https://www.instagram.com/p/DffcbyiFWk1/"],
        ["galvao-carrossel-11", "Post: Flávio perdeu o segundo turno nas ruas", "https://www.instagram.com/p/De-Gnsan8Tc/"],
        ["galvao-carrossel-12", "Post: O exército do Lula tem mais Janones do que Lula", "https://www.instagram.com/p/DehjsGiFUee/"],
        ["galvao-carrossel-13", "Post: O que aconteceu com os oito ex-prefeitos que disputaram 2026?", "https://www.instagram.com/p/DefTL2vlWpF/"],
        ["galvao-carrossel-14", "Post: O Congresso mais online da história", "https://www.instagram.com/p/DeNbVQYH0qL/"],
        ["galvao-carrossel-15", "Post: Um dia de trabalho de quem trabalha com marketing político", "https://www.instagram.com/p/Dd4pHraHxlj/"],
        ["galvao-carrossel-16", "Post: Guia de voto", "https://www.instagram.com/p/Ddrs_hyH_xP/"],
        ["galvao-carrossel-17", "Post: Eleições 2026: Feitiço do Tempo", "https://www.instagram.com/p/Ddo4hNTlUBS/"],
        ["galvao-carrossel-18", "Post: Coisas que infelizmente são proibidas para quem trabalha com marketing político em período de eleição", "https://www.instagram.com/p/DdcWdUlH5aG/"],
        ["galvao-carrossel-19", "Post: Lembretes gentis para a campanha eleitoral", "https://www.instagram.com/p/DdXM4IdH8jv/"],
        ["galvao-carrossel-20", "Post: E se, ao invés de esperar a campanha política perfeita, você...", "https://www.instagram.com/p/DdUoJD_n-Cz/"],
        ["galvao-carrossel-21", "Post: Ranking das refeições de quem trabalha em campanha política", "https://www.instagram.com/p/DdSDSj0H7fb/"],
        ["galvao-carrossel-22", "Post: Estamos comemorando um ano de Galvão Comunica", "https://www.instagram.com/p/DczBxppH3nZ/"],
        ["galvao-post-2", "Post: Mentiras que a gente já acreditou trabalhando com comunicação política", "https://www.instagram.com/p/DWl8XL7DR9o/?img_index=1"],
        ["galvao-post-5", "Post: O BBB é mais que entretenimento", "https://www.instagram.com/p/DTgWhYEFULk/?img_index=1"],
        ["galvao-post-3", "Post: Não aguenta mais apagar incêndio", "https://www.instagram.com/p/DV83POODdVX/?img_index=1"],
        ["galvao-post-6", "Post: Retrospectiva 2025 de todo assessor de comunicação", "https://www.instagram.com/p/DR0Ayb7EZLZ/?img_index=1"],
        ["galvao-post-4", "Post: Você sabe qual é o seu arquétipo político?", "https://www.instagram.com/p/DVt-fQCFeKk/?img_index=1"],
        ["galvao-post-1", "Post: Petição para não normalizarmos essas coisas no marketing político", "https://www.instagram.com/p/DWzKlyZFdEk/?img_index=1"]] },
      { titulo: "Vídeos", formato: "filme", imagens: [
        ["galvao-reel-1", "Vídeo: POV: o som da cabeça de quem trabalha com política em ano eleitoral num mês de Copa e festa junina", "https://www.instagram.com/reel/DYhshiXTEj6/"],
        ["galvao-reel-2", "Vídeo: O assessor editando o vídeo do político comemorando o fim da escala 6x1, enquanto trabalha na escala 7x0", "https://www.instagram.com/reel/Def0twPtwkt/"],
        ["galvao-reel-3", "Vídeo: Estude, porque conhecimento ninguém tira de você. O político duvidando de tudo que eu falei", "https://www.instagram.com/reel/DaAff6KThHd/"],
        ["galvao-reel-4", "Vídeo: Quando tiver um tempinho me avisa: vivendo 24 horas de campanha eleitoral", "https://www.instagram.com/reel/Ddmpu5yhAKN/"],
        ["galvao-reel-5", "Vídeo: Ser assessor é fácil: o dia mais tranquilo do assessor", "https://www.instagram.com/reel/DY45eQFTXHU/"],
        ["galvao-reel-6", "Vídeo: Resumo do período eleitoral", "https://www.instagram.com/reel/DdgpJKhhgwl/"],
        ["galvao-reel-7", "Vídeo: A campanha eleitoral começa em um mês, né?", "https://www.instagram.com/reel/Da3ESggz8TU/"],
        ["galvao-reel-8", "Vídeo: Eu às 5 horas da manhã me convencendo de que gosto dessa vida de campanha eleitoral", "https://www.instagram.com/reel/DcGUvyezi6H/"]] }
    ]
  },
  {
    id: "marilia-campos", tipo: "Comunicação Política", nome: "Marília Campos",
    capa: "marilia-capa", cor: "#ec0033", tinta: "#ffffff",
    texto: [
      "Durante a pré-campanha e a campanha que elegeu Marília Campos senadora por Minas Gerais em 2026, participei ativamente da estratégia de comunicação digital da candidata.",
      "Atuei no monitoramento e na análise de repercussão na imprensa e nas redes sociais, identificando oportunidades de conteúdo e contribuindo para o direcionamento estratégico da campanha.",
      "Também fui responsável pela criação, produção e edição de conteúdos audiovisuais e materiais gráficos para as redes sociais, contribuindo para a construção da narrativa e para o fortalecimento da imagem da candidata.",
      "Marília foi eleita com 3.990.864 votos, tornando-se a primeira mulher eleita para o Senado por Minas Gerais em 36 anos."
    ],
    galerias: []
  },
  {
    id: "fotografia", tipo: "Fotografia", nome: "Esporte, viagens e música",
    capa: "fotografia-capa", cor: "#e6a208", tinta: "#1c1108",
    texto: [
      "Paralelamente à minha atuação na comunicação, trabalho como fotógrafa freelancer, desenvolvendo projetos nas áreas de fotografia esportiva, artística e de viagens.",
      "No esporte, realizo coberturas fotográficas de partidas, com foco no acompanhamento individual de atletas e na produção de registros dentro e fora dos momentos de ação.",
      "Na fotografia artística, meu trabalho inclui a produção de retratos e registros dos bastidores da criação musical.",
      "Também desenvolvo projetos autorais de fotografia de viagens, explorando paisagens naturais, arquitetura, cenas urbanas e aspectos do cotidiano dos lugares que visito.",
      "Em cada projeto, sou responsável pela captação, seleção, edição e tratamento das imagens, sempre priorizando minha linguagem artística, com flexibilidade para me adaptar às particularidades e à proposta de cada trabalho."
    ],
    galerias: [
      { titulo: "Esporte", formato: "foto", link: "https://drive.google.com/drive/folders/1C5fw4fK1q7jwrxIsa38v_rkhHIjNdBTk?usp=sharing", imagens: [
        ["esporte-chute", "Jogadora chutando a bola em quadra"], ["esporte-camisa", "Jogadora de costas com a camisa 28"],
        ["esporte-corrida", "Jogadora prestes a chutar a bola na quadra"],
        ["esporte-abraco", "Duas jogadoras se abraçando depois do gol"],
        ["esporte-maos-na-cabeca", "Jogadora 28 de costas com as mãos na cabeça"],
        ["esporte-drible", "Jogadora 11 finalizando diante da adversária"],
        ["esporte-dominio", "Jogadora dominando a bola na coxa"],
        ["esporte-vibracao", "Jogadora vibrando durante a partida"],
        ["esporte-olhar", "Jogadora 28 olhando para trás"],
        ["esporte-disputa", "Disputa de bola em frente ao gol"],
        ["esporte-torcida", "Pessoa do time batendo palmas na beira da quadra"]] },
      { titulo: "Viagens", formato: "foto", link: "https://drive.google.com/drive/folders/1FAK7QBJ3ggY9mvtSK8RNU3DJ0jhnh1bf?usp=sharing", imagens: [
        ["viagem-tubarao", "Tubarão nadando em água azul"], ["viagem-barcos", "Barcos vistos de cima no mar"], ["viagem-bondinho", "Bondinho entre nuvens sobre a baía"],
        ["viagem-retrato", "Mulher de óculos escuros olhando a paisagem"], ["viagem-por-do-sol", "Silhueta de boné diante do pôr do sol"],
        ["viagem-agua-viva", "Água-viva vermelha no escuro"],
        ["viagem-arquitetura", "Estrutura metálica vista de baixo ao anoitecer"],
        ["viagem-guarda-sois", "Guarda-sóis amarelos na areia da praia"],
        ["viagem-estrela-do-mar", "Estrela-do-mar sobre pedra no aquário"],
        ["viagem-lagoa", "Morros, lagoa e prédios do Rio ao entardecer"],
        ["viagem-copacabana", "Orla do Rio vista do alto entre a névoa"],
        ["viagem-globo", "Globo terrestre suspenso em um museu"],
        ["viagem-reflexo", "Reflexo do sol sobre o mar"],
        ["viagem-praia", "Praia com banhistas e morro ao fundo"],
        ["viagem-aquario", "Pessoa observando um tubarão no aquário"]] },
      { titulo: "Música", formato: "foto", link: "https://drive.google.com/drive/folders/1SJEW9bVmxLBqHDpGtAgPla34uAy671Ym?usp=sharing", imagens: [
        ["musica-guitarra", "Guitarrista em preto e branco"], ["musica-movimento", "Músico em longa exposição"], ["musica-voz", "Cantor gravando voz no microfone"],
        ["musica-pedais", "Mão ajustando pedais de efeito"], ["musica-estudio", "Produção em estúdio musical"],
        ["musica-retrato", "Guitarrista com guitarra vermelha no estúdio"],
        ["musica-fones", "Músico de fones tocando guitarra vermelha"],
        ["musica-maos", "Detalhe das mãos na guitarra vermelha"],
        ["musica-gesto", "Músico gesticulando durante a gravação"],
        ["musica-sentado", "Guitarrista sentado tocando"],
        ["musica-cortina", "Músico com guitarra apoiado na cortina"],
        ["musica-sorriso", "Músico sorrindo com fones no pescoço"],
        ["musica-perfil", "Guitarrista de perfil no estúdio"]] }
    ]
  },
  {
    id: "inconfidencias", tipo: "Projeto gráfico e produção editorial", nome: "(In)confidências",
    capa: "inconfidencias-capa", cor: "#0d412a", tinta: "#fef4d8",
    texto: [
      "Como parte do meu Trabalho de Conclusão de Curso em Jornalismo na PUC Minas, participei da produção da revista impressa (IN)CONFIDÊNCIAS, uma publicação de jornalismo cultural que retrata Tiradentes (MG) a partir das histórias, memórias, tradições e experiências de seus moradores.",
      "Fui responsável pelo desenvolvimento de todo o projeto gráfico da revista, desde a construção da identidade visual, a definição da paleta de cores e a escolha das tipografias até a diagramação das 116 páginas, a criação da capa e das orelhas e a preparação dos arquivos para impressão.",
      "A proposta gráfica buscou incorporar elementos da cultura e da identidade mineira, explorando diferentes composições visuais de acordo com as particularidades de cada reportagem e preservando a unidade estética da publicação.",
      "Também participei da produção jornalística, sendo autora de reportagens dentro da revista, além de assinar fotografias e ilustrações ao longo da publicação."
    ],
    galerias: [],
    /* leitor: folhas = quantos arquivos há na pasta revista; atalhos = [título, página impressa] */
    revista: { titulo: "Leia a revista", nome: "(In)confidências", folhas: 59, pdf: "https://drive.google.com/drive/folders/1T7We4O9hFh0xvb_N1AKE6dmwIUkFG0MO",
      nota: "Reportagens que escrevi:", atalhos: [["O autêntico doce tiradentino que atravessou gerações", 28], ["As lendas que sobrevivem em Tiradentes", 73]] }
  }
];
