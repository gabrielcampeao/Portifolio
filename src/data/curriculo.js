export const curriculo = {
  nome: 'Gabriel Bill Campeão',
  cargo: 'Desenvolvedor Backend | Node.js | TypeScript | IA aplicada',
  local: 'São José dos Pinhais, PR',
  email: 'gabrielcampeao0@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gabrielcampe%C3%A3o/',
  github: 'https://github.com/gabrielcampeao',
  site: 'https://gabrielcampeao.xyz',
  pdf: '/Gabriel_Campeao_Curriculo.pdf',
  resumo:
    'Sou desenvolvedor backend na EngagED. Entrei na empresa em 2026 pelo suporte técnico N1/N2, onde passava boa parte do dia reproduzindo erros, consultando o MongoDB e testando APIs no Postman, e em novembro fui para o time de desenvolvimento. Hoje trabalho principalmente com Node.js e TypeScript, criando APIs REST e GraphQL com PostgreSQL, MongoDB e Redis, e uso IA assistida com o Claude Code no meu fluxo de desenvolvimento. Nos projetos pessoais estudo segurança de agentes de IA, RAG e fine tuning, e acompanho tudo com testes automatizados, Docker, CI/CD e métricas no Prometheus e no Grafana. Curso Engenharia de Software na UNINTER.',
  habilidades: [
    { grupo: 'Linguagens', itens: 'TypeScript, JavaScript, Python, SQL' },
    {
      grupo: 'Backend',
      itens: 'Node.js, NestJS, Express, Fastify, APIs REST, GraphQL, OpenAPI (Swagger), JWT, OAuth 2.0, webhooks',
    },
    { grupo: 'Bancos de dados', itens: 'PostgreSQL, MongoDB, Redis, Prisma, Mongoose' },
    {
      grupo: 'Arquitetura',
      itens: 'idempotência, controle de concorrência, rate limiting, filas com BullMQ, logs estruturados',
    },
    { grupo: 'Testes', itens: 'Jest, Vitest, Supertest, pytest, testes unitários, de integração e E2E' },
    {
      grupo: 'DevOps e observabilidade',
      itens: 'Docker, Docker Compose, GitHub Actions, CI/CD, Vercel, Prometheus, Grafana',
    },
    {
      grupo: 'IA aplicada e segurança de IA',
      itens:
        'Claude Code, Claude API, orquestração de agentes, RAG, LoRA e QLoRA, red team de agentes, injeção de prompt, OWASP LLM Top 10, MITRE ATLAS',
    },
    { grupo: 'Frontend', itens: 'React, Next.js, Vue 3, HTML, CSS, Tailwind CSS' },
    { grupo: 'Ferramentas', itens: 'Git, GitHub, Postman, n8n, ClickUp, Notion, Slack' },
  ],
  experiencias: [
    {
      cargo: 'Desenvolvedor',
      empresa: 'EngagED S.A.',
      local: 'Curitiba, PR',
      periodo: '11/2026 a atual',
      inicio: '2026-11',
      itens: [
        'Desenvolvo o painel interno de relatórios da empresa, com uma API em Node.js, Express e TypeScript que consulta MongoDB e GraphQL e um frontend em Vue 3 com Quasar.',
        'Criei um sistema de migração de dados para a plataforma da empresa.',
        'Deixei as telas mais leves com paginação no servidor e carregando relatórios e gráficos só quando são abertos.',
        'Sigo um fluxo com Git, branches e pull requests, rodando typecheck e testes automatizados antes de cada merge.',
        'Uso desenvolvimento assistido por IA no dia a dia com o Claude Code: orquestro agentes, uso skills e trabalho com git worktree para tocar várias tarefas em paralelo.',
        'Também contribuo com a documentação pública dos webhooks da empresa.',
      ],
    },
    {
      cargo: 'Suporte Técnico N1/N2',
      empresa: 'EngagED S.A.',
      local: 'Curitiba, PR',
      periodo: '06/2026 a 10/2026',
      inicio: '2026-06',
      itens: [
        'Atendia chamados de clientes e investigava cada problema até entender a causa, reproduzindo erros no Postman, consultando o MongoDB e analisando integrações via API.',
        'Quando o problema estava no sistema, encaminhava ao time de desenvolvimento com os passos para reproduzir, os payloads e as evidências.',
        'Criei automações em Python e n8n para tirar tarefas repetitivas do dia a dia do suporte.',
        'Desenvolvi uma extensão para o Google Chrome que lê o ticket aberto na ferramenta de atendimento e sugere um rascunho de resposta usando a Claude API.',
        'Documentava problemas e soluções no Notion e organizava as informações técnicas dos chamados em relatórios.',
      ],
    },
    {
      cargo: 'Soldado, Furriel da Bateria',
      empresa: 'Exército Brasileiro',
      local: 'Curitiba, PR',
      periodo: '03/2025 a 01/2026',
      inicio: '2025-03',
      itens: [
        'Cuidei das rotinas administrativas da bateria, com controle de documentos, informações e demandas operacionais, sempre seguindo os procedimentos da unidade.',
      ],
    },
    {
      cargo: 'Auxiliar de Logística (Jovem Aprendiz)',
      empresa: 'Lopar',
      local: 'São José dos Pinhais, PR',
      periodo: '12/2022 a 03/2024',
      inicio: '2022-12',
      itens: [
        'Trabalhei no almoxarifado conferindo a entrada e a saída de materiais, organizando o estoque e registrando as movimentações no sistema.',
      ],
    },
  ],
  projetos: [
    {
      nome: 'Feint',
      stack: 'Python, httpx, llama.cpp, OWASP LLM Top 10, MITRE ATLAS',
      link: 'github.com/gabrielcampeao/feint',
      itens: [
        'Ferramenta de red team para agentes de IA que usam ferramentas: planta ataques nos dados que o agente lê e confere no sandbox o que ele fez de verdade, com oráculos determinísticos e intervalos de Wilson de 95%.',
        'Benchmark local com Qwen3 4B em cinco configurações de defesa, 37 probes mapeados no OWASP LLM Top 10 2025 e no MITRE ATLAS, e 198 testes com 94% de cobertura de branches.',
      ],
    },
    {
      nome: 'Guardrails',
      stack: 'Python, Spotlighting, CaMeL, MCP',
      link: 'github.com/gabrielcampeao/guardrails',
      itens: [
        'Biblioteca Python sem dependências de runtime com checagens na entrada, no contexto recuperado, na chamada de ferramenta e na saída de um agente, cada uma ligada ao paper que a inspirou.',
      ],
    },
    {
      nome: 'Raglab',
      stack: 'Python, BM25, HNSW, Qdrant, pgvector',
      link: 'github.com/gabrielcampeao/raglab',
      itens: [
        'Motor de RAG com busca híbrida, reranking, MMR e verificação de citações, que recusa perguntas fora do escopo; benchmark reproduzível no BEIR (SciFact e NFCorpus).',
      ],
    },
    {
      nome: 'Marketplace API',
      stack: 'Node.js, NestJS, TypeScript, PostgreSQL, Prisma, Redis, Stripe, GraphQL, Docker',
      link: 'github.com/gabrielcampeao/api-market',
      itens: [
        'Backend completo de marketplace, com usuários, catálogo, carrinho, checkout, pedidos e pagamentos. As APIs REST e GraphQL usam os mesmos serviços, então as regras de negócio ficam em um lugar só.',
        'Encontrei e corrigi condições de corrida no estoque, no pagamento e na troca de refresh token, levando a validação para dentro do próprio update no banco.',
        'Os pagamentos usam chave de idempotência, os webhooks duplicados do Stripe são descartados e uma rotina de reconciliação recupera pagamentos que ficaram presos.',
        'São 105 testes unitários e 60 testes E2E rodando contra um PostgreSQL real, além de métricas no Prometheus, alertas no Grafana e CI/CD com rollback automático.',
      ],
    },
    {
      nome: 'Conversor Online',
      stack: 'Next.js, React, TypeScript, Tailwind CSS, ffmpeg, Docker',
      link: 'github.com/gabrielcampeao/conversor',
      itens: [
        'Aplicação web que transforma vídeos do YouTube em MP4 ou MP3, com o áudio e o vídeo passando direto para o ffmpeg em streaming, sem salvar nada em disco, e validação de cada URL antes de qualquer chamada externa.',
      ],
    },
  ],
  formacao: [
    {
      curso: 'Bacharelado em Engenharia de Software',
      instituicao: 'UNINTER Centro Universitário Internacional',
      periodo: '04/2026 a 04/2029 (em andamento)',
    },
  ],
  certificacoes: [
    'Claude Academy: Claude Code 101 (Anthropic, 11/2026)',
    'Node.js, Express, MongoDB & More: The Complete Bootcamp (Udemy, 09/2026)',
    'MongoDB Overview: Core Concepts and Architecture (MongoDB, 07/2026)',
    'Claude Code in Action (Anthropic, 07/2026)',
    'Formação em Cibersegurança: Nivelamento/Básico (RNP, 07/2026)',
    'Algoritmos e Lógica de Programação (Udemy, 07/2026)',
    'JavaScript Essentials 1 (Cisco Networking Academy, 05/2026)',
    'Ciência de Dados: criando gráficos dinâmicos com JavaScript (Alura, 09/2024)',
  ],
  idiomas: 'Português nativo | Inglês intermediário',
}
