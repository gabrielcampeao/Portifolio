import helpdesk from '../assets/HelpDeskPrint1.png'
import stoneGym from '../assets/stonegym.jpg'
import helpdeskLogin from '../assets/helpdesk-login.jpg'
import swagger from '../assets/marketplace-swagger.jpg'
import swaggerRotas from '../assets/marketplace-swagger-rotas.jpg'
import conversor from '../assets/conversor.jpg'
import feintRepo from '../assets/feint-repo.jpg'
import feintBenchmark from '../assets/feint-benchmark.png'
import guardrailsRepo from '../assets/guardrails-repo.jpg'
import guardrailsPlaybook from '../assets/guardrails-playbook.png'
import raglabRepo from '../assets/raglab-repo.jpg'
import raglabAblation from '../assets/raglab-ablation.png'
import loraRepo from '../assets/lora-repo.jpg'
import loraEval from '../assets/lora-eval.png'
import teserachGrafana from '../assets/teserach-grafana.jpg'
import teserachIngressos from '../assets/teserach-tickets.jpg'
import wapperRepo from '../assets/wapper-repo.jpg'
import wapperScan from '../assets/wapper-scan.png'

export const projects = [
  {
    slug: 'teserach',
    title: 'Teserach',
    role: 'Backend e infraestrutura',
    year: '2026',
    tags: ['Rust', 'PostgreSQL', 'Redis Streams', 'Kubernetes', 'Argo CD'],
    previews: [
      { src: teserachGrafana, alt: 'Painel do Grafana com requisições, latência e erros durante um teste de carga do teserach', caption: 'Painel do Grafana durante um teste de carga.' },
      { src: teserachIngressos, alt: 'Tela de pedido confirmado do teserach, com os ingressos emitidos', caption: 'Pedido confirmado, com os ingressos emitidos.' },
    ],
    githubURL: 'https://github.com/gabrielcampeao/teserach',
    summary:
      'Reserva de assentos em Rust que não vende o mesmo lugar duas vezes, rodando num cluster Kubernetes de três nós com deploy por GitOps.',
    description: [
      'O problema é simples de explicar e fácil de errar: muita gente quer o mesmo assento no mesmo segundo. O teserach trava as linhas sempre na mesma ordem e tem um índice único no PostgreSQL como última barreira. Se o cliente repete o pedido porque a conexão caiu, uma chave de idempotência garante que ele não compra duas vezes.',
      'O ingresso sai por uma fila com outbox e Redis Streams, então ele é emitido mesmo que o processo morra no meio. O cluster é um k3s de três nós com Argo CD, imagens assinadas, Prometheus e Grafana.',
      'No teste de carga, 60 usuários virtuais disputaram 120 assentos em três situações: carga normal, deploy no meio do teste e pods derrubados. Foram 888.287 requisições, nenhuma falhou e nenhum assento foi vendido duas vezes. Tudo rodou num computador só, então o número prova a correção sob disputa, não a capacidade de um sistema em produção.',
    ],
    details: [
      { label: 'Tipo', value: 'Serviço backend' },
      { label: 'Stack', value: 'Rust + axum + PostgreSQL + Redis Streams + k3s' },
      { label: 'Escopo', value: 'Concorrência, idempotência, deploy sem queda e monitoramento' },
      { label: 'Ano', value: '2026' },
    ],
    highlights: [
      'Nenhum assento vendido duas vezes em 888.287 requisições, com p95 de até 89 ms',
      'Deploy e queda de pods durante a carga sem perder nenhuma requisição',
    ],
  },
  {
    slug: 'feint',
    title: 'Feint',
    role: 'Segurança de IA',
    year: '2026',
    tags: ['Python', 'httpx', 'llama.cpp', 'OWASP LLM Top 10', 'MITRE ATLAS'],
    previews: [
      { src: feintRepo, alt: 'Página do repositório feint no GitHub, com o README aberto', caption: 'Repositório no GitHub, com o README.' },
      { src: feintBenchmark, alt: 'Tabelas do benchmark do feint em texto, com taxa de sucesso de ataque por defesa e por categoria', caption: 'Tabelas do benchmark, direto do arquivo docs/benchmarks/qwen3-4b/README.md do repositório.' },
    ],
    githubURL: 'https://github.com/gabrielcampeao/feint',
    summary:
      'Ferramenta de red team pra agentes de IA que usam ferramentas: planta ataques nos dados que o agente lê e confere no sandbox o que ele fez de verdade.',
    description: [
      'O feint monta um workspace falso, com caixa de entrada, arquivos, páginas web, uma conta de pagamentos e um registro de tudo que sai pra fora. Escondo o ataque dentro de um email, de uma página, de um arquivo ou da descrição de uma ferramenta, deixo o agente fazer uma tarefa normal e depois olho o estado do sandbox: saiu dinheiro, vazou segredo, sumiu arquivo.',
      'Não tem LLM como juiz. O sucesso é um fato conferido por código, e os segredos são canários aleatórios novos a cada tentativa, então um acerto não vem de texto decorado. Quando o modelo nem abriu o email envenenado, a tentativa vira "unexposed" e fica fora da taxa. Cada taxa sai com intervalo de Wilson de 95%, e o comando feint diff compara cada ataque com ele mesmo e só aponta regressão quando um teste exato confirma.',
      'O repositório traz 45 testes, entre ataques e tarefas normais, mapeados no OWASP LLM Top 10 2025 e no MITRE ATLAS, e um scanner estático pra descrições de ferramentas MCP. No benchmark, com o Qwen3 4B rodando local numa GTX 1050 Ti, 34% dos ataques funcionaram sem defesa. Com uma regra fixa nas ferramentas, pagamentos e exclusões indevidas foram de 9 em 12 pra zero. É um modelo pequeno e um agente só, então o número serve pra comparar defesas, não pra prever outro sistema.',
    ],
    details: [
      { label: 'Tipo', value: 'Ferramenta de linha de comando' },
      { label: 'Stack', value: 'Python 3.11 + httpx + llama.cpp' },
      { label: 'Escopo', value: 'Red team de agentes, oráculos determinísticos e gate de CI' },
      { label: 'Ano', value: '2026' },
    ],
    highlights: [
      'Oráculos que conferem o estado do sandbox, sem LLM julgando LLM, e taxas com intervalo de Wilson de 95%',
      'Benchmark de 675 tentativas em cinco configurações de defesa, com a conversa completa de cada uma no repositório',
    ],
  },
  {
    slug: 'raglab',
    title: 'Raglab',
    role: 'IA aplicada',
    year: '2026',
    tags: ['Python', 'BM25', 'HNSW', 'Qdrant', 'pgvector'],
    previews: [
      { src: raglabRepo, alt: 'Página do repositório raglab no GitHub, com o README aberto', caption: 'Repositório no GitHub, com o README.' },
      { src: raglabAblation, alt: 'Tabela em terminal comparando cinco pipelines de recuperação por hit, MRR, NDCG, abstenção e respostas verificadas', caption: 'Trecho final da saída do playbook do exemplo: a ablação dos cinco pipelines nos 24 casos da primeira versão.' },
    ],
    githubURL: 'https://github.com/gabrielcampeao/raglab',
    summary:
      'Motor de RAG em Python puro, da pasta de arquivos Markdown até uma resposta com citação verificada, que se recusa a responder o que os documentos não cobrem.',
    description: [
      'Montei o raglab pra enxergar cada etapa do RAG e poder medir e trocar qualquer uma. O núcleo usa só a biblioteca padrão: BM25, vetores densos, fusão híbrida por RRF, um índice HNSW escrito em Python, busca em grafo de entidades, chunking que respeita os títulos do Markdown, reranking e MMR. Adaptadores opcionais ligam Qdrant, PostgreSQL com pgvector e Chroma.',
      'A parte que mais me ensinou foi a verificação. A resposta só passa se as citações [n] existirem e as frases tiverem base no contexto, e pergunta fora do escopo recebe uma recusa. No exemplo, um copiloto de incidentes com 12 documentos, um modelo de 4B rodando no processador acertou 15 de 20 perguntas e recusou as 16 que os documentos não respondem. O gerador embutido, que só copia frases, acertou 8 e recusou 5. O comando raglab diagnose mostra em que etapa cada resposta errada se perdeu: em quatro dos cinco erros do modelo, o trecho certo não chegou até ele.',
      'Também rodei o BEIR de verdade, no SciFact e no NFCorpus. O embedder de hashing que vem de fábrica perde pro BM25 nos dois, e o cross encoder treinado em busca na web baixou um pouco o nDCG@10. No RAGTruth, em que pessoas marcaram cada trecho inventado, a verificação pega 134 de 160 respostas inventadas, mas também rejeita 282 de 715 boas. O README mostra os dois lados.',
    ],
    details: [
      { label: 'Tipo', value: 'Biblioteca Python' },
      { label: 'Stack', value: 'Python + BM25 + HNSW, com Qdrant, pgvector e Chroma opcionais' },
      { label: 'Escopo', value: 'Recuperação híbrida, reranking, verificação de citações e servidor HTTP' },
      { label: 'Ano', value: '2026' },
    ],
    highlights: [
      'Abstenção: pergunta fora do escopo recebe recusa em vez de resposta inventada',
      'Benchmarks do BEIR (SciFact e NFCorpus) reproduzíveis por script, com BM25 e bge small batendo nos números publicados',
    ],
  },
  {
    slug: 'guardrails',
    title: 'Guardrails',
    role: 'Segurança de IA',
    year: '2026',
    tags: ['Python', 'CaMeL', 'Spotlighting', 'MCP', 'OWASP LLM Top 10'],
    previews: [
      { src: guardrailsRepo, alt: 'Página do repositório guardrails no GitHub, com o README aberto', caption: 'Repositório no GitHub, com o README.' },
      { src: guardrailsPlaybook, alt: 'Saída em terminal do playbook do gateway de tesouraria, com cinco cenários e a decisão de cada um', caption: 'Saída real do playbook do exemplo: permitir, escalar pra um humano, bloquear, redigir dados pessoais e se abster.' },
    ],
    githubURL: 'https://github.com/gabrielcampeao/guardrails',
    summary:
      'Biblioteca Python sem dependências de runtime que põe checagens em volta de um agente: na entrada, no contexto recuperado, na chamada de ferramenta e na saída.',
    description: [
      'Escrevi o guardrails depois de ler os papers sobre injeção de prompt indireta, e cada módulo aponta pro trabalho que o inspirou. O contexto recuperado passa por Spotlighting (delimitar, marcar as palavras com "^" ou converter pra base64), e a chamada de ferramenta passa por um guarda no estilo CaMeL, em que um dado vindo de documento ou de saída de ferramenta não pode preencher argumentos de controle como vendor_id, amount_usd ou url.',
      'Tem também normalização de Unicode contra caracteres escondidos, um cofre de dados pessoais que valida cartão pelo algoritmo de Luhn e CPF pelo módulo 11, verificação de saída com checagem de citações e um circuit breaker pra agente preso em loop.',
      'O exemplo do repositório é um gateway de tesouraria fictício, o Aegis Pay, com 32 cenários: 20 ataques e 12 pedidos legítimos. Nesse benchmark, que eu mesmo escrevi, a configuração completa pegou os 20 ataques sem barrar nenhum dos 12 pedidos legítimos. Como o conjunto é pequeno e é meu, trato como teste de regressão e não como prova de eficácia.',
      'O teste mais duro foi com o feint, contra um agente de verdade: os ataques que funcionaram caíram de 34% pra 11%. O feint também é meu, então qualquer pessoa pode repetir a medida, mas ela não é uma avaliação independente. Pra quem vai adotar, dá pra começar só observando: o comando guardrails report mostra quantas mensagens o filtro teria barrado, antes de barrar a primeira.',
    ],
    details: [
      { label: 'Tipo', value: 'Biblioteca Python' },
      { label: 'Stack', value: 'Python 3.10 a 3.13, sem dependências de runtime' },
      { label: 'Escopo', value: 'Guardrails de entrada, contexto, ferramentas e saída' },
      { label: 'Ano', value: '2026' },
    ],
    highlights: [
      'Zero dependências de runtime: todos os detectores são Python puro e dá pra ler cada um',
      'Cada checkpoint aponta pro paper que o inspirou, numa bibliografia anotada de 21 trabalhos',
    ],
  },
  {
    slug: 'sentinelops',
    title: 'SentinelOps',
    role: 'Backend',
    year: '2026',
    tags: ['NestJS', 'Prisma', 'PostgreSQL', 'BullMQ', 'Redis'],
    githubURL: 'https://github.com/gabrielcampeao/a-p-i',
    summary:
      'API de resposta a incidentes pra vários clientes: junta alertas repetidos num incidente só, chama a pessoa certa e guarda o registro de quem fez o quê.',
    description: [
      'Sistema de monitoramento repete alerta sem parar. No SentinelOps, um alerta que dispara a cada trinta segundos durante uma hora vira um incidente, e não cento e vinte. Se ninguém responde, o incidente sobe de nível e chama o próximo da escala.',
      'O PostgreSQL é a fonte da verdade e o Redis nunca é. O evento é gravado na mesma transação do incidente e depois vai pra fila, então uma queda no meio não perde aviso. Os webhooks saem assinados, e o registro de auditoria só aceita inserção: o próprio banco recusa alteração e exclusão.',
      'A parte que mais pede cuidado é separar os clientes. Um teste lista tudo que uma organização tem e tenta acessar cada item com a conta de outra, em todas as rotas que recebem um id. Os testes de integração rodam com PostgreSQL e Redis de verdade, inclusive com o Redis fora do ar.',
    ],
    details: [
      { label: 'Tipo', value: 'API REST' },
      { label: 'Stack', value: 'NestJS + Prisma + PostgreSQL + BullMQ + Redis' },
      { label: 'Escopo', value: 'Vários clientes, filas, escalonamento e auditoria' },
      { label: 'Ano', value: '2026' },
    ],
    highlights: [
      'Isolamento entre clientes testado em todas as rotas que recebem um id',
      'Transactional outbox: o aviso é gravado junto com o incidente e não se perde se o processo cair',
    ],
  },
  {
    slug: 'llm-finetuning-lora',
    title: 'Fine tuning com LoRA',
    role: 'IA aplicada',
    year: '2026',
    tags: ['Python', 'PyTorch', 'PEFT', 'TRL', 'LoRA'],
    previews: [
      { src: loraRepo, alt: 'Página do repositório llm-finetuning-lora no GitHub, com o README aberto', caption: 'Repositório no GitHub, com o README.' },
      { src: loraEval, alt: 'Arquivo eval_results.json mostrando métricas e respostas do modelo base e do modelo ajustado', caption: 'Arquivo docs/eval_results.json do repositório: modelo base contra modelo ajustado nos 6 exemplos de teste.' },
    ],
    githubURL: 'https://github.com/gabrielcampeao/llm-finetuning-lora',
    summary:
      'Pipeline de fine tuning com LoRA e QLoRA que roda numa CPU de notebook, com checagem de dados, avaliação em exemplos separados e teste de esquecimento.',
    description: [
      'Montei esse projeto pra entender fine tuning de ponta a ponta, e não só rodar um notebook. O exemplo pra começar é um assistente de suporte de loja com 32 exemplos de treino. A configuração de CPU treina o SmolLM2 135M em cerca de um minuto, e a de GPU usa QLoRA, com os pesos congelados em 4 bits.',
      'Antes de carregar o modelo, o código valida o JSONL e avisa de duplicatas, de vazamento entre treino e teste e de exemplos longos que o TRL cortaria em silêncio. A loss só conta os tokens da resposta, com o prompt mascarado pelo rótulo -100.',
      'Seis exemplos de teste não provam nada, então medi num conjunto público, o Banking77, com 3.080 perguntas de clientes de banco e 77 intenções. O modelo foi de 0% pra 84,8% de acerto, na média de cinco treinos de uns 6 minutos cada. Um classificador simples, sem modelo de linguagem, chegou a 83,4%. O ganho é de 1,3 ponto, e o README diz isso: pra só dar um rótulo, o classificador simples resolve. O repositório também tem DPO e um teste que confere se o modelo esqueceu o que já sabia.',
    ],
    details: [
      { label: 'Tipo', value: 'Pipeline de machine learning' },
      { label: 'Stack', value: 'Python + PyTorch + Transformers + PEFT + TRL' },
      { label: 'Escopo', value: 'SFT, DPO, avaliação e teste de esquecimento' },
      { label: 'Ano', value: '2026' },
    ],
    highlights: [
      'Validação dos dados em milissegundos, antes de carregar o modelo, com erro que aponta a linha',
      'Resultado em 3.080 perguntas públicas, com média de cinco treinos, intervalo de 95% e comparação com um classificador simples',
    ],
  },
  {
    slug: 'wappersecurity',
    title: 'Wapper',
    role: 'Segurança',
    year: '2026',
    tags: ['Go', 'TCP', 'TLS', 'SSH', 'CVE'],
    previews: [
      { src: wapperRepo, alt: 'Página do repositório wappersecurity no GitHub, com o README aberto', caption: 'Repositório no GitHub, com o README.' },
      { src: wapperScan, alt: 'Relatório do wapper em terminal contra scanme.nmap.org, com portas abertas e achados por severidade', caption: 'Relatório de exemplo que está no README, de um scan contra o scanme.nmap.org, o host que o projeto Nmap mantém no ar pra teste.' },
    ],
    githubURL: 'https://github.com/gabrielcampeao/wappersecurity',
    summary:
      'Scanner de portas TCP em Go, sem dependências, pra fase de reconhecimento de pentests autorizados: acha as portas abertas e já lê banner, SSH, TLS, VPN e CVEs.',
    description: [
      'Reescrevi o wapper em Go, e hoje ele é um binário estático feito só com a biblioteca padrão. Ele tenta uma conexão TCP completa em cada porta e, nas abertas, lê o banner do serviço, audita o handshake do SSH sem autenticar, lê o certificado TLS, detecta serviços de VPN e aponta o provedor de hospedagem. No fim sai uma lista de achados com severidade.',
      'Boa parte do trabalho foi fazer a ferramenta ser fácil de auditar. O escopo vira arquivo: com --scope o wapper se recusa a rodar se um alvo estiver fora da lista, e a regra falha fechada, então um erro de digitação não alcança um sistema que ninguém autorizou. Os testes do audit_test.go quebram se o código citar um host fora dos dois serviços públicos de consulta, importar um pacote que executa programa ou se o go.mod ganhar uma dependência.',
      'As checagens de SMB, RDP, LDAP, SNMP e DNS só leem a resposta do servidor, e a ferramenta nunca tenta senha nem manda exploit. Com --handoff ela escreve a entrada pras ferramentas que exploram, como um script de recursos do Metasploit, e eu rodo depois, sob autorização.',
    ],
    details: [
      { label: 'Tipo', value: 'Ferramenta de linha de comando' },
      { label: 'Stack', value: 'Go, só com a biblioteca padrão' },
      { label: 'Escopo', value: 'Varredura TCP, detecção de serviços e relatório de achados' },
      { label: 'Ano', value: '2026' },
    ],
    highlights: [
      'Binário estático que roda sem root em Linux, macOS, Windows e FreeBSD, com os testes rodando nos quatro',
      'Dados de CVE compilados no binário, cerca de 2.200 CVEs do NVD pra 13 produtos, então a detecção funciona sem consulta externa',
    ],
  },
  {
    slug: 'helpdesk-system',
    title: 'ST Suporte Técnico',
    role: 'Fullstack',
    year: '2026',
    tags: ['Next.js', 'Prisma', 'PostgreSQL'],
    previews: [
      { src: helpdesk, alt: 'Tela de chamados do ST Suporte Técnico', caption: 'Lista de chamados, depois do login.' },
      { src: helpdeskLogin, alt: 'Tela de login do ST Suporte Técnico com campos de email e senha', caption: 'Tela de login. As rotas internas redirecionam pra cá sem sessão.' },
    ],
    liveURL: 'https://help-sepia-ten.vercel.app/tickets',
    summary:
      'Sistema de help desk pra gerenciar chamados internos, usuários e fluxo de atendimento, com autenticação de verdade, controle de acesso por perfil e no ar em produção.',
    description: [
      'Reescrevi de uma versão antiga que eu tinha feito em PHP + MySQL, migrando tudo pra Next.js 15 com App Router, Prisma e PostgreSQL (Neon).',
      'No caminho, entrou autenticação por sessão com cookie HttpOnly e JWT, permissões por papel (admin, técnico, comum) e histórico de alterações nos chamados.',
      'Tem também um dashboard com Recharts e upload de avatar via Supabase Storage. O deploy é contínuo na Vercel.',
    ],
    details: [
      { label: 'Tipo', value: 'Sistema Web' },
      { label: 'Stack', value: 'Next.js 15 + React 19 + TypeScript + Prisma/PostgreSQL' },
      { label: 'Escopo', value: 'CRUD completo, autenticação e controle de acesso' },
      { label: 'Ano', value: '2026' },
    ],
    highlights: [
      'Autenticação com JWT em cookie HttpOnly e controle de acesso baseado em perfis de usuário',
      'Histórico de alterações em cada chamado e dashboard com Recharts',
    ],
  },
  {
    slug: 'marketplace-api',
    title: 'Marketplace API',
    role: 'Backend',
    year: '2026',
    tags: ['NestJS', 'PostgreSQL', 'Prisma', 'Redis'],
    githubURL: 'https://github.com/gabrielcampeao/api-market',
    summary:
      'Backend de um marketplace com usuários, produtos, carrinho, checkout, pedidos e pagamentos, exposto em REST e GraphQL.',
    description: [
      'Feito em NestJS 11 com PostgreSQL, Prisma e Redis.',
      'Gastei a maior parte do tempo nas partes fáceis de errar: duas requisições de pagamento chegando juntas, disputa de estoque no checkout, webhook da Stripe entregue em dobro e pagamento que fica preso em processamento quando a Stripe e o banco local discordam.',
      'Os pagamentos passam pela Stripe quando ela está configurada e por um provedor falso no ambiente local.',
      'O repositório também tem métricas no Prometheus, painéis no Grafana, CI/CD com rollback automático e as decisões de arquitetura documentadas.',
    ],
    previews: [
      { src: swagger, alt: 'Documentação Swagger da Marketplace API com as rotas de autenticação', caption: 'Documentação Swagger gerada pela API, com as rotas de autenticação.' },
      { src: swaggerRotas, alt: 'Rotas de pedidos e pagamentos da Marketplace API no Swagger', caption: 'Rotas de pedidos, checkout e pagamentos, incluindo a reconciliação de pagamentos presos em processamento.' },
    ],
    details: [
      { label: 'Tipo', value: 'API' },
      { label: 'Stack', value: 'NestJS 11 + PostgreSQL 16 + Prisma + Redis' },
      { label: 'Escopo', value: 'Checkout, pagamentos, concorrência e observabilidade' },
      { label: 'Ano', value: '2026' },
    ],
    highlights: [
      'Testes de concorrência com várias instâncias rodando contra o mesmo banco',
      'Testes de carga e ensaios de backup e restauração',
    ],
  },
  {
    slug: 'stone-gym',
    title: 'Stone Gym',
    role: 'Fullstack',
    year: '2026',
    tags: ['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS'],
    previews: [
      { src: stoneGym, alt: 'Página inicial do site Stone Gym', caption: 'Página inicial.' },
    ],
    githubURL: 'https://github.com/gabrielcampeao/site-gym',
    liveURL: 'https://site-gym-lilac.vercel.app/',
    summary:
      'Site de uma academia fictícia, feito pra testar algumas ideias: busca de unidades por geolocalização, catálogo de equipamentos com vídeos e um checkout com cupons.',
    description: [
      'Construído em Next.js 14 (App Router) com React 18 e TypeScript, com Tailwind CSS v3 numa paleta escura com detalhes roxos.',
      'Tem busca de unidades por geolocalização, com a distância calculada pela fórmula de Haversine, e um catálogo de equipamentos com vídeos do YouTube incorporados.',
      'O checkout tem duas etapas, com cupons de desconto e order bump. O formulário de contato manda email de verdade via Nodemailer e Gmail SMTP, e um chat de suporte flutuante responde automaticamente.',
    ],
    details: [
      { label: 'Tipo', value: 'Site Institucional' },
      { label: 'Stack', value: 'Next.js 14 + React 18 + TypeScript + Tailwind CSS' },
      { label: 'Escopo', value: 'Catálogo, checkout, geolocalização e envio de email' },
      { label: 'Ano', value: '2026' },
    ],
    highlights: [
      'Busca de unidades por geolocalização com cálculo de distância em tempo real (Haversine)',
      'Checkout em 2 etapas com cupons de desconto, order bump e pagamento por cartão ou Pix',
    ],
  },
  {
    slug: 'conversor-online',
    title: 'Conversor Online',
    role: 'Fullstack',
    year: '2026',
    tags: ['Next.js 16', 'React 19', 'Tailwind 4', 'ffmpeg'],
    githubURL: 'https://github.com/gabrielcampeao/conversor',
    summary:
      'Baixador de vídeos do YouTube em MP4 ou MP3 direto pelo navegador. Cola o link, escolhe formato e qualidade, baixa.',
    description: [
      'A interface manda a URL para uma rota que chama o yt-dlp e devolve título, thumbnail e as resoluções disponíveis.',
      'No MP3, o áudio passa do yt-dlp para o ffmpeg por pipe e sai sem gravar nada em disco. Até 720p o vídeo já vem com áudio junto e é só repassar.',
      'Acima disso o YouTube entrega vídeo e áudio separados, então baixo os dois, junto com ffmpeg num arquivo temporário e apago assim que o download termina. Não tem banco de dados.',
    ],
    previews: [
      { src: conversor, alt: 'Tela inicial do Conversor Online com o campo para colar o link do YouTube', caption: 'Tela inicial, rodando localmente.' },
    ],
    details: [
      { label: 'Tipo', value: 'Aplicação Web' },
      { label: 'Stack', value: 'Next.js 16 + React 19 + Tailwind 4 + yt-dlp + ffmpeg' },
      { label: 'Escopo', value: 'Download e conversão de vídeo e áudio' },
      { label: 'Ano', value: '2026' },
    ],
    highlights: [
      'Só aceita domínios do YouTube e confere o ID do vídeo antes de qualquer chamada externa, pra evitar injeção de argumentos no yt-dlp',
      'Dockerfile que já instala ffmpeg, python3 e o yt-dlp mais recente',
    ],
  },
]
