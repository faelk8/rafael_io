// Edite este arquivo para personalizar o site. Não coloque senhas ou tokens aqui.
window.PROFILE = {
  name: 'Rafael Batista',
  intro: 'Projetos, ideias e um pouco sobre mim. Bem-vindo ao meu canto da internet.',
  aboutLead: "Sou engenheiro de dados e gosto de entender como as coisas funcionam — do problema de negócio à arquitetura que ajuda a resolvê-lo.",
  bio: "Minha trajetória com dados começou perto das áreas comerciais, analisando vendas, estoque, produtos e rentabilidade. Antes de construir pipelines, eu usava as informações para entender o que estava acontecendo no negócio e apoiar decisões. Essa experiência continua orientando meu trabalho: procuro entender quem vai usar os dados, qual problema precisa ser resolvido e que impacto a solução pode trazer.\n\nA curiosidade sobre como os dados eram produzidos, integrados e disponibilizados me levou da análise à engenharia de dados. Na Magazord, projetei e implementei uma arquitetura de integração em tempo real com Kafka, Debezium e AWS que chegou a conectar mais de 1.800 bases. Também trabalhei com plataformas analíticas, soluções antifraude e sistemas de recomendação.\n\nParticipei da modernização de uma plataforma de dados, incluindo a migração de 264 pipelines legados para Python, dbt, Airflow e Kubernetes. Em alguns dos fluxos otimizados, o tempo de execução caiu em até 90%. Gosto desse trabalho de combinar arquitetura, desempenho e manutenção, considerando também o custo operacional e as necessidades de quem depende dos dados.\n\nFora do trabalho, continuo aprendendo com projetos que fazem parte da minha vida. Uso todos os meses o sistema que desenvolvi para acompanhar minha carteira de investimentos e construo um ambiente de IA local com agentes que me ajudam a programar, documentar e analisar meus projetos. Meu interesse por finanças também me levou a experimentar redes LSTM e GRU e a desenvolver um robô para operar na bolsa.\n\nSou formado em Análise e Desenvolvimento de Sistemas, com pós-graduação em Ciência de Dados e Big Data Analytics. Gosto de estudar, testar ideias e observar o que funciona na prática, inclusive quando o resultado mostra os limites de uma abordagem. Este espaço reúne um pouco desse percurso: os projetos que construo, os problemas que me despertam curiosidade e o que aprendo pelo caminho.",
  interests: [],
  github: 'faelk8', // Somente o usuário, sem https://github.com/
  email: 'rbtista@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/rbtista/', // URL completa do seu perfil
  // Habilidades técnicas, agrupadas por categoria. Categorias sem nome ou sem ferramentas não aparecem.
  skills: [
    {
      category: 'Linguagens e engenharia',
      tools: ['Python', 'SQL', 'R', 'Pydantic', 'SQLAlchemy', 'FastAPI', 'Flask'],
    },
    {
      category: 'Processamento de dados',
      tools: ['Apache Spark', 'Hadoop', 'dbt', 'Pandas', 'Alteryx'],
    },
    {
      category: 'Streaming e mensageria',
      tools: ['Apache Kafka', 'Debezium', 'KSQL', 'Avro', 'RabbitMQ'],
    },
    {
      category: 'Orquestração e plataforma',
      tools: ['Apache Airflow', 'Docker', 'Kubernetes', 'GitHub Actions', 'Amazon EC2'],
    },
    {
      category: 'Bancos de dados e armazenamento',
      tools: ['PostgreSQL', 'MySQL', 'SQL Server', 'ClickHouse', 'Amazon Redshift', 'MongoDB', 'Elasticsearch', 'Redis', 'Amazon S3', 'MinIO', 'Parquet'],
    },
    {
      category: 'Observabilidade',
      tools: ['Grafana', 'Loki', 'Promtail'],
    },
    {
      category: 'Análise e visualização',
      tools: ['Dremio', 'Apache Superset', 'Power BI', 'Looker Studio'],
    },
    {
      category: 'Machine learning e IA',
      tools: ['Scikit-learn', 'PyTorch', 'Keras', 'Ollama', 'pgvector'],
    },
    {
      category: 'Integrações',
      tools: ['MetaTrader 5 com Python', 'MCP'],
    },
  ],
  // Formação e cursos relevantes. Duplique o exemplo e preencha com seus dados reais.
  // category: 'Formação acadêmica', 'Curso' ou 'Certificação'.
  // period: ano, intervalo de anos ou previsão de conclusão; status: 'Concluído' ou 'Em andamento'.
  // description e certificateUrl são opcionais. Itens sem name não aparecem.
  education: [
    {
      name: 'Pós-Graduação em Ciência de Dados e Big Data',
      institution: 'Estácio de Sá',
      category: 'Formação acadêmica',
      period: '2020',
    },
    {
      name: 'Graduação em Análise e Desenvolvimento de Sistemas',
      institution: 'UNINTER',
      category: 'Formação acadêmica',
      period: '2019',
    },
    {
      name: 'Formação Cientista de Dados',
      institution: 'Data Science Academy - DSA',
      category: 'Especialização',
      courses: [
        'Python Fundamentos para Análise de Dados',
        'Big Data 2.0',
        'Introdução a Ciências de Dado 2.0',
        'Big Data Analytics com R e Microsoft Azure Machine Learning',
        'Big Data Real-Time Analytics com Python e Spark',
        'Engenharia de Dados com Hadoop e Spark_',
        'Machine Learning',
        'Business Analytics',
        'Visualização de Dados e Design de Dashboards',
      ],
    },
    {
      name: 'Formação Inteligência Artificial',
      institution: 'Data Science Academy - DSA',
      category: 'Especialização',
      courses: [
        'Introdução Inteligencia Artifical',
        'Deep Learning Frameworks',
        'Programação Paralela em GPU',
        'Deep Learning I',
        'Deep Learning II',
        'Visão Computacional e Reconhecimento de Imagem',
        'Processamento de Linguagem Natural e Reconhecimento de Voz',
        'Análise em Grafos',
        'Sistemas Cognitivos',
        'Deep Learning',
      ],
    },
    {
      name: 'Formação Microsoft para Data Science, Inteligência Artificial e Big Data Analytics',
      institution: 'Data Science Academy - DSA',
      category: 'Especialização',
      courses: [
        'Programação e Machine Learning com C# e .NET Core',
        'Programação C# - Introdução',
        'Programação C# - Orientação a Objetos',
        'Programação C# - Coleções, Consultas Linqe Lambda Expressions',
        'Consultas SQL com Microsoft SQL Server',
        'Programação Visual com Window Form',
        'Machine Learning Classificação com ML.NET',
        'Machine Learning Regressão com ML.NET',
        'Machine Learning Clusterização e Sistemas de Recomendação com ML.NET',
      ],
    },
    {
      name: 'Containerização com Docker e Kubernetes',
      institution: '4Linux',
      category: 'Especialização',
      courses: [
        {
          name: 'Containerização com Docker e Kubernetes',
          courses: [
            'Container Fundamentals',
            'Docker:Admistração de Containers',
            'Kubernets: Orquestração de Ambientes Escaláveis',
            'Gerenciamento de Cluster Kubernetes com Rancher',
            'EKS E GKE: Kubernetes Gerenciado em Cloud',
            'Segurança em Cluster Kubernetes',
            'IA no Universo Kubernetes',
          ],
        },
      ],
    },
    ,
    {
      name: 'Administração de Banco de Dados',
      institution: '4Linux',
      category: 'Especialização',
      courses: [
        {
          name: 'DBA',
          courses: [
            'Administração PostgreSQL com Alta Disponibilidade',
            'Administração MySql com Alata Performace e Alta Disponibilidade',
            'Especialista Elastic Stack - Elasticsearch, Logstash, Kibana e Beats',
          ],
        },
      ],
    },
    {
      name: 'Cloud: Administração de Ambientes em Nuvem',
      institution: '4Linux',
      category: 'Especialização',
      courses: [
        'Cloud Services Administrator: AWS, GCP, Azure',
        'Curso AWS Certified SysOps Administrator',
        'GCP Cloud Engineer',
      ],
    },
    {
      name: 'Infraestrutura',
      institution: '4Linux',
      category: 'Especialização',
      courses: [
        'Terraform na Prática - Especialista em Provisionamento Cloud na GCP',
        'Terraform na Prática - Especialista em Provisionamento Cloud na AWS',
      ],
    },
    {
      name: 'Inteligência Artificial',
      institution: '4Linux',
      category: 'Especialização',
      courses: [
        'LLMs Open Source: Do Zero ao Seu Primeiro Modelo Corporativo',
        'SLM: IA Local com Qwen - Reduzindo Custos e Protegendo Dados',
      ],
    },
  ],
  // Experiências em empresas: não precisam de repositório ou link.
  // Use crases (`) nos textos para escrever vários parágrafos, separados por uma linha vazia.
  // Campos vazios não aparecem no site. Duplique um objeto para adicionar outro projeto.
  personalProjects: [
    {
      "slug": "agente-pessoal-ia-local",
      "name": "Agente Pessoal Com IA Local - IA Simbólica",
      "description": "O Jota roda no meu computador e orquestra agentes de memória e pesquisa, com modelos locais e um grafo de conhecimento que cresce com o uso.",
      "page": "projetos/pessoais/agente-pessoal-ia-local.html",
      "tags": [
        "Ollama",
        "IA simbólica",
        "Modelos de linguagem",
        "Agentes de IA",
        "Grafos",
        "GPU",
        "IA local",
        "Memória compartilhada",
        "Agent harnesses"
      ]
    },
    {
      "slug": "memoria-tecnica",
      "name": "Memória Técnica",
      "description": "O sistema que criei para estudar: flashcards com repetição espaçada, mapas mentais, trilhas e lições de inglês, com um histórico que mostra o que ainda preciso revisar.",
      "page": "projetos/pessoais/memoria-tecnica.html",
      "tags": [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Repetição espaçada",
        "Flashcards",
        "Mapas mentais"
      ]
    },
    {
      "slug": "carteira-investimentos",
      "name": "Acompanhamento de carteira de investimentos",
      "description": "Sistema que utilizo todos os meses para gerir minha carteira, acompanhar sua evolução e analisar novos aportes com dados de mercado, relatórios e dashboards.",
      "page": "projetos/pessoais/carteira-investimentos.html",
      "tags": [
        "Gestão de investimentos",
        "Coleta de dados",
        "Análise de dados",
        "Relatórios e dashboards"
      ]
    },
    {
      "slug": "previsao-cotacao-empresa",
      "name": "Previsão de cotação de empresas",
      "description": "Projeto pessoal voltado à previsão de cotações de ações de empresas.",
      "page": "projetos/pessoais/previsao-cotacao-empresa.html",
      "tags": [
        "Python",
        "LSTM",
        "GRU",
        "Redes neurais",
        "Séries temporais"
      ]
    },
    {
      "slug": "robo-trader",
      "name": "Robô trader",
      "description": "Projeto pessoal voltado à automação de operações no mercado financeiro.",
      "page": "projetos/pessoais/robo-trader.html",
      "tags": [
        "Python",
        "MetaTrader 5",
        "Indicadores técnicos",
        "Automação"
      ]
    }
  ],

  laboratoryProjects: [
    {
        "slug": "racestream-lab",
        "name": "RaceStream Lab",
        "description": "Laboratório local de streaming e engenharia de dados, usando uma corrida simulada para estudar Kafka, contratos Avro, projeções em PostgreSQL e processamento com Spark.",
        "page": "projetos/laboratorio/racestream-lab.html",
        "tags": [
            "Python",
            "Apache Kafka",
            "Avro",
            "PostgreSQL",
            "Apache Spark",
            "MinIO",
            "FastAPI",
            "WebSocket",
            "React",
            "TypeScript",
            "Docker Compose"
        ]
    },
    {
      slug: 'climatewatch',
      name: 'ClimateWatch',
      description: 'Laboratório local que coleta dados climáticos históricos e os transforma, com Spark, em indicadores diários e móveis de temperatura e precipitação.',
      page: 'projetos/laboratorio/climatewatch.html',
      tags: ['Python', 'Apache Spark', 'Spark Declarative Pipelines', 'SQL', 'Docker Compose', 'Open-Meteo'],
    },
    {
      slug: 'pixguard-ai',
      name: 'PixGuard AI',
      description: 'Laboratório de engenharia de dados com pagamentos fictícios, do Kafka ao dashboard, em que cada resultado pode ser reproduzido e conferido.',
      page: 'projetos/laboratorio/pixguard-ai.html',
      tags: ['Python', 'Apache Kafka', 'Apache Spark', 'Spark Declarative Pipelines', 'Parquet', 'Streamlit', 'Redpanda Console', 'Docker Compose'],
    },
    {
      slug: 'cdc-kafka-debezium',
      name: 'CDC com Kafka e Debezium',
      description: 'Laboratório que captura as mudanças de um PostgreSQL com Debezium e as distribui, pelo Kafka, para Parquet, Apache Iceberg e outro PostgreSQL.',
      page: 'projetos/laboratorio/cdc-kafka-debezium.html',
      tags: ['Apache Kafka', 'Debezium', 'Kafka Connect', 'PostgreSQL', 'Apache Iceberg', 'Parquet', 'MinIO', 'Java', 'Python', 'Docker Compose'],
    },
    {
      slug: 'fuel-intelligence',
      name: 'Fuel Intelligence',
      description: 'Laboratório que transforma a pesquisa de preços de combustíveis da ANP em indicadores semanais e mensais por município, estado e produto.',
      page: 'projetos/laboratorio/fuel-intelligence.html',
      tags: ['Python', 'PySpark', 'Spark Declarative Pipelines', 'SQL', 'Parquet', 'Streamlit', 'Docker'],
    },
  ],

  professionalProjects: [
    {
      page: 'projetos/profissionais/alerta-monitoramento-unico.html',
      slug: 'alerta-monitoramento-unico',
      name: 'Alerta de Monitoramento Único',
      description: 'Sistema que reúne em um único e-mail os alertas que cada usuário escolhe receber, com valores e condições definidos por ele, e apresenta os dados do Amazon Redshift em dashboards.',
      tags: ['Python', 'Flask', 'Amazon Redshift', 'Redis', 'JavaScript', 'Dashboards', 'Alertas por e-mail'],
      // Edite o relato diretamente em projetos/profissionais/alerta-monitoramento-unico.html.
    },
    {
      "page": "projetos/profissionais/modernizacao-pipelines.html",
      "slug": "modernizacao-pipelines",
      "name": "Modernização de pipelines de dados",
      "description": "Participação na migração de pipelines legados em Alteryx para Python, dbt, Airflow e Kubernetes, com redução de até 90% no tempo de execução de determinados fluxos.",
      "tags": [
        "Python",
        "dbt",
        "Apache Airflow",
        "Kubernetes",
        "GitHub Actions",
        "Amazon Redshift",
        "Alteryx"
      ]
    },
    {
      page: 'projetos/profissionais/kafka.html',
      slug: 'kafka',
      name: 'Centralização de dados com Apache Kafka',
      description: 'Integração de ~1800 tabelas por base de cliente, com Kafka, Debezium e rotinas de manutenção automatizadas no Airflow.',
      tags: ['Apache Kafka', 'Debezium', 'Amazon EC2', 'Apache Airflow', 'Python', 'KSQL', 'Grafana', 'Loki', 'Promtail'],
      // O relato completo é editado diretamente em projetos/profissionais/kafka.html.
    },
    {
      page: 'projetos/profissionais/anti-fraude.html',
      slug: 'anti-fraude',
      name: 'Sistema de detecção de fraude com estatística',
      description: 'Sistema de detecção de fraude em transações financeiras, com análise estatística e alertas em tempo real.',
      tags: ['Detecção de Fraude', 'Estatística', 'ClickHouse', 'PostgreSQL', 'MongoDB', 'Python', 'RabbitMQ', 'Airflow'],
      // O relato completo é editado diretamente em projetos/profissionais/anti-fraude.html.
    },
    {
      page: 'projetos/profissionais/sistema-de-recomendacao.html',
      slug: 'sistema-de-recomendacao', // Identificador da página; mantenha estável ao alterar o título.
      name: 'Sistema de recomendação',
      description: 'Atuação em um sistema de recomendação desenvolvido em uma empresa.',
      tags: ['Sistema de recomendação', 'Redis', 'Estatística', 'TF-IDF', 'SQL'],
      // Edite o relato diretamente em projetos/profissionais/sistema-de-recomendacao.html.
    },
    {
      page: 'projetos/profissionais/arquitetura-medalhao.html',
      slug: 'arquitetura-medalhao', // Identificador da página; mantenha estável ao alterar o título.
      name: 'Arquitetura medalhão com Dremio e S3',
      description: 'Atuação em um projeto de arquitetura medalhão com Dremio e S3, coletando dados do PostgreSQL.',
      tags: ['Dremio', 'S3', 'PostgreSQL', 'Arquitetura medalhão'],
      // Edite o relato diretamente em projetos/profissionais/arquitetura-medalhao.html.
    },
  ],
  // Projetos preenchidos aqui têm prioridade sobre os repositórios do GitHub.
  projects: [],
};
