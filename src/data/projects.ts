import { Language } from '../i18n/LanguageContext';

export type ProjectVisualKind =
  | 'control-plane'
  | 'governed-context'
  | 'product-ecosystem'
  | 'offline-loop'
  | 'data-pipeline'
  | 'predictive-system';

interface LocalizedText {
  en: string;
  'pt-BR': string;
}

interface ProjectVisualDefinition {
  kind: ProjectVisualKind;
  label: LocalizedText;
  nodes: Record<Language, string[]>;
  tone: 'orange' | 'purple' | 'green' | 'blue' | 'cyan' | 'gray';
}

export interface ProjectVisual {
  kind: ProjectVisualKind;
  label: string;
  nodes: string[];
  tone: 'orange' | 'purple' | 'green' | 'blue' | 'cyan' | 'gray';
}

export interface Project {
  id: number;
  name: string;
  visual: ProjectVisual;
  eyebrow: string;
  githubUrl?: string;
  evidence?: { url: string; label: string; finding: string };
  resources?: { url: string; label: string }[];
  hashtags: string[];
  summary: string;
  description: string;
  highlights: string[];
  visibility: 'Public' | 'Private';
  status: string;
}

interface ProjectDefinition {
  id: number;
  name: string;
  eyebrow: LocalizedText;
  githubUrl?: string;
  evidence?: { url: string; label: LocalizedText; finding: LocalizedText };
  resources?: { url: string; label: LocalizedText }[];
  hashtags: string[];
  summary: LocalizedText;
  description: LocalizedText;
  highlights: Record<Language, string[]>;
  visibility: 'Public' | 'Private';
  status: LocalizedText;
}

const projectVisualDefinitions: Record<number, ProjectVisualDefinition> = {
  6: {
    kind: 'data-pipeline',
    label: { en: 'From repository sources to traceable evidence', 'pt-BR': 'De fontes do repositório a evidências rastreáveis' },
    nodes: {
      en: ['Repository', 'Knowledge', 'Projection', 'Retrieval', 'Evidence'],
      'pt-BR': ['Repositório', 'Conhecimento', 'Projeção', 'Retrieval', 'Evidência'],
    },
    tone: 'cyan',
  },
  0: {
    kind: 'governed-context',
    label: {
      en: 'Conceptual system view',
      'pt-BR': 'Visão conceitual do sistema',
    },
    nodes: {
      en: ['Request', 'Context', 'Evidence', 'Action'],
      'pt-BR': ['Demanda', 'Contexto', 'Evidência', 'Ação'],
    },
    tone: 'purple',
  },
  1: {
    kind: 'control-plane',
    label: {
      en: 'Conceptual control plane',
      'pt-BR': 'Control plane conceitual',
    },
    nodes: {
      en: ['CLI', 'Control', 'systemd', 'Runner A', 'Runner B'],
      'pt-BR': ['CLI', 'Controle', 'systemd', 'Runner A', 'Runner B'],
    },
    tone: 'green',
  },
  2: {
    kind: 'product-ecosystem',
    label: {
      en: 'Product ecosystem',
      'pt-BR': 'Ecossistema de produto',
    },
    nodes: {
      en: ['Web', 'Mobile', 'API', 'Domain', 'Integrations'],
      'pt-BR': ['Web', 'Mobile', 'API', 'Domínio', 'Integrações'],
    },
    tone: 'blue',
  },
  3: {
    kind: 'offline-loop',
    label: {
      en: 'Offline-first product loop',
      'pt-BR': 'Fluxo de produto offline-first',
    },
    nodes: {
      en: ['Profile', 'Equipment', 'Generator', 'Workout', 'Local history'],
      'pt-BR': ['Perfil', 'Equipamentos', 'Gerador', 'Treino', 'Histórico local'],
    },
    tone: 'orange',
  },
  4: {
    kind: 'data-pipeline',
    label: {
      en: 'Data-to-decision flow',
      'pt-BR': 'Fluxo de dados para decisão',
    },
    nodes: {
      en: ['Match data', 'Pipeline', 'Reports', 'Squad', 'History'],
      'pt-BR': ['Dados de jogo', 'Pipeline', 'Relatórios', 'Elenco', 'Histórico'],
    },
    tone: 'gray',
  },
  5: {
    kind: 'predictive-system',
    label: {
      en: 'Predictive system loop',
      'pt-BR': 'Fluxo de sistema preditivo',
    },
    nodes: {
      en: ['Sports data', 'Features', 'Model', 'Evaluation', 'Insights'],
      'pt-BR': ['Dados esportivos', 'Features', 'Modelo', 'Avaliação', 'Insights'],
    },
    tone: 'cyan',
  },
};

const projectOrder = [6, 1, 0, 5, 4, 2, 3];

export const featuredProjectIds = [6, 1] as const;

const projectDefinitions: ProjectDefinition[] = [
  {
    id: 6,
    name: 'FetchCore',
    eyebrow: { en: 'Code Intelligence / Repository Knowledge', 'pt-BR': 'Code Intelligence / Conhecimento de Repositórios' },
    githubUrl: 'https://github.com/oalangomes/fetchcore',
    evidence: {
      url: 'https://github.com/oalangomes/fetchcore/pull/295',
      label: { en: 'Read the cross-platform validation', 'pt-BR': 'Ver a validação multiplataforma' },
      finding: {
        en: 'The installed Python package was checked across SDK, CLI and MCP on Windows and WSL.',
        'pt-BR': 'O pacote Python instalado foi validado via SDK, CLI e MCP em Windows e WSL.',
      },
    },
    resources: [
      { url: 'https://github.com/oalangomes/fetchcore/releases/tag/v0.0.1', label: { en: 'Release v0.0.1', 'pt-BR': 'Release v0.0.1' } },
      { url: 'https://github.com/oalangomes/fetchcore/blob/master/docs/guides/public-demo-v0.0.1.md', label: { en: 'Run the public demo', 'pt-BR': 'Executar a demonstração pública' } },
      { url: 'https://github.com/oalangomes/fetchcore/tree/master/docs/guides', label: { en: 'Documentation', 'pt-BR': 'Documentação' } },
    ],
    hashtags: ['Code Intelligence', 'Repository Knowledge', 'Python', 'SQLite', 'MCP'],
    summary: {
      en: 'Code intelligence and repository knowledge infrastructure for AI-assisted software engineering.',
      'pt-BR': 'Infraestrutura de code intelligence e conhecimento de repositórios para engenharia de software assistida por IA.',
    },
    description: {
      en: 'FetchCore acquires repository sources and builds canonical Repository Knowledge with typed evidence, symbols and relationships where extractors are available. It preserves repository identity, revision, paths, spans and checksums. Lexical, vector and optional graph stores are rebuildable projections, not sources of truth. CLI, Python SDK and MCP expose backend-neutral retrieval to coding agents and developer tools.',
      'pt-BR': 'O FetchCore adquire fontes de repositórios e constrói Repository Knowledge canônico, com evidências tipadas, símbolos e relações onde há extratores disponíveis. Preserva identidade do repositório, revisão, caminhos, spans e checksums. Índices lexicais, vetoriais e de grafo são projeções reconstruíveis, não fontes de verdade. CLI, SDK Python e MCP expõem retrieval backend-neutral para coding agents e ferramentas de desenvolvimento.',
    },
    highlights: {
      en: [
        'Canonical Repository Knowledge stays independent from replaceable search projections.',
        'Typed evidence preserves repository identity, path, span, revision and checksum for source verification.',
        'Local SQLite supports lexical indexing and Python symbol/relation navigation; other backend capabilities are optional.',
        'Retrieval returns ranked candidates, not task satisfaction or semantic authority.',
      ],
      'pt-BR': [
        'Repository Knowledge canônico permanece independente das projeções de busca substituíveis.',
        'Evidências tipadas preservam identidade do repositório, caminho, span, revisão e checksum para verificação da fonte.',
        'SQLite local oferece indexação lexical e navegação por símbolos/relações em Python; outras capacidades dependem do backend.',
        'Retrieval retorna candidatos ordenados, não satisfação da tarefa nem autoridade semântica.',
      ],
    },
    visibility: 'Public',
    status: { en: 'Public technical preview · v0.0.1', 'pt-BR': 'Prévia técnica pública · v0.0.1' },
  },
  {
    id: 0,
    name: 'AgentsOrchNext',
    eyebrow: {
      en: 'AI Engineering / R&D',
      'pt-BR': 'Engenharia de IA / P&D',
    },
    hashtags: ['AI Agents', 'Context Engineering', 'Retrieval', 'Python'],
    summary: {
      en: 'A governed experimentation platform for coding agents, context engineering, retrieval and reusable software-development lifecycles.',
      'pt-BR':
        'Uma plataforma governada de experimentação para agentes de código, engenharia de contexto, retrieval e ciclos reutilizáveis de desenvolvimento de software.',
    },
    description: {
      en: 'AgentsOrchNext is my research and engineering playground for answering a difficult question: how do we make coding agents useful on real repositories without turning them into an opaque prompt-and-pray workflow? The project explores deterministic context planning, bounded retrieval, execution policies, provenance, lifecycle orchestration and benchmark-driven evolution.',
      'pt-BR':
        'AgentsOrchNext é meu laboratório de pesquisa e engenharia para responder a uma pergunta difícil: como tornar agentes de código úteis em repositórios reais sem transformá-los em um fluxo opaco de prompt e torcida? O projeto explora planejamento determinístico de contexto, retrieval limitado, políticas de execução, proveniência, orquestração de lifecycle e evolução orientada por benchmarks.',
    },
    highlights: {
      en: [
        'Benchmark-driven retrieval experiments instead of intuition-only architecture decisions.',
        'Governed context, provenance, budgets and execution boundaries.',
        'Backend-neutral retrieval experiments across lexical, structured and vector approaches.',
        'Lifecycle-oriented design focused on reusable technical handoffs and safe execution.',
      ],
      'pt-BR': [
        'Experimentos de retrieval orientados por benchmarks, em vez de decisões arquiteturais baseadas apenas em intuição.',
        'Contexto, proveniência, budgets e limites de execução governados.',
        'Experimentos de retrieval independentes de backend entre abordagens lexicais, estruturadas e vetoriais.',
        'Design orientado a lifecycle, com foco em handoffs técnicos reutilizáveis e execução segura.',
      ],
    },
    visibility: 'Private',
    status: {
      en: 'Active research',
      'pt-BR': 'Pesquisa ativa',
    },
  },
  {
    id: 1,
    name: 'RunnerOps',
    eyebrow: {
      en: 'Developer Tooling / Open Source',
      'pt-BR': 'Ferramentas para Desenvolvedores / Open Source',
    },
    githubUrl: 'https://github.com/oalangomes/RunnerOps',
    evidence: {
      url: 'https://github.com/oalangomes/RunnerOps/pull/161',
      label: { en: 'Inspect the policy diagnostic PR', 'pt-BR': 'Ver o PR do diagnóstico de política' },
      finding: {
        en: 'The policy diagnostic separates configured intent from what a scheduler run actually used.',
        'pt-BR': 'O diagnóstico de política separa o que foi configurado do que o agendador realmente usou.',
      },
    },
    hashtags: ['GitHub Actions', 'Linux', 'systemd', 'Automation'],
    summary: {
      en: 'A lightweight Linux control plane for operating multiple self-hosted GitHub Actions runners safely and on demand.',
      'pt-BR':
        'Um control plane leve em Linux para operar múltiplos runners self-hosted do GitHub Actions com segurança e sob demanda.',
    },
    description: {
      en: 'RunnerOps turns a collection of local self-hosted runners into a small operational platform. Its public CLI, `runnerctl`, provides systemd-based lifecycle management, machine-local configuration, health checks, diagnostics, package verification, CI feedback and portable Agent Skills for coding assistants.',
      'pt-BR':
        'RunnerOps transforma uma coleção de runners self-hosted locais em uma pequena plataforma operacional. Sua CLI pública, `runnerctl`, oferece gerenciamento de lifecycle com systemd, configuração local da máquina, health checks, diagnósticos, verificação de pacotes, feedback de CI e Agent Skills portáveis para assistentes de código.',
    },
    highlights: {
      en: [
        'On-demand lifecycle by default instead of permanently running every runner.',
        'Linux + systemd architecture with machine-local state kept outside Git.',
        'Health, doctor, logs, safe removal and repository-aware runner operations.',
        'Portable Agent Skills for Codex, GitHub Copilot CLI, Claude Code and compatible clients.',
      ],
      'pt-BR': [
        'Lifecycle sob demanda por padrão, em vez de manter todos os runners permanentemente ativos.',
        'Arquitetura Linux + systemd com estado local da máquina mantido fora do Git.',
        'Health, doctor, logs, remoção segura e operações de runner conscientes do repositório.',
        'Agent Skills portáveis para Codex, GitHub Copilot CLI, Claude Code e clientes compatíveis.',
      ],
    },
    visibility: 'Public',
    status: {
      en: 'Maintained',
      'pt-BR': 'Mantido',
    },
  },
  {
    id: 2,
    name: 'NeuroTrack',
    eyebrow: {
      en: 'Product Engineering',
      'pt-BR': 'Engenharia de Produto',
    },
    hashtags: ['Node.js', 'React', 'Mobile', 'Architecture'],
    summary: {
      en: 'A multi-client product ecosystem used to exercise backend, web, mobile, integrations and long-lived architecture decisions.',
      'pt-BR':
        'Um ecossistema de produto multi-cliente usado para exercitar backend, web, mobile, integrações e decisões arquiteturais de longo prazo.',
    },
    description: {
      en: 'NeuroTrack is a long-running personal product ecosystem that I use to practice product engineering beyond isolated demos. It spans service APIs, web and mobile clients, integrations, authorization boundaries, automated tests and continuous architectural evolution.',
      'pt-BR':
        'NeuroTrack é um ecossistema pessoal de produto de longa duração que uso para praticar engenharia de produto além de demos isoladas. Ele abrange APIs de serviço, clientes web e mobile, integrações, limites de autorização, testes automatizados e evolução arquitetural contínua.',
    },
    highlights: {
      en: [
        'Multiple clients and services evolving as one product ecosystem.',
        'Real authorization, integration and domain-boundary concerns.',
        'Used as a realistic corpus for repository-level coding-agent benchmarks.',
        'A place to validate architecture decisions under continuous change.',
      ],
      'pt-BR': [
        'Múltiplos clientes e serviços evoluindo como um único ecossistema de produto.',
        'Problemas reais de autorização, integração e limites de domínio.',
        'Usado como corpus realista para benchmarks de agentes de código em nível de repositório.',
        'Um espaço para validar decisões de arquitetura sob mudança contínua.',
      ],
    },
    visibility: 'Private',
    status: {
      en: 'Active product R&D',
      'pt-BR': 'P&D ativo de produto',
    },
  },
  {
    id: 5,
    name: 'Sports Intelligence Lab',
    eyebrow: {
      en: 'Predictive Analytics / AI Engineering',
      'pt-BR': 'Analytics Preditivo / Engenharia de IA',
    },
    hashtags: ['Predictive Analytics', 'Sports Data', 'Backtesting', 'AI Engineering'],
    summary: {
      en: 'An evolving sports-intelligence experiment exploring predictive modelling, backtesting and evidence-based decision support.',
      'pt-BR':
        'Um experimento em evolução de inteligência esportiva que explora modelagem preditiva, backtesting e suporte à decisão orientado por evidências.',
    },
    description: {
      en: 'Sports Intelligence Lab is the new direction of an earlier betting-automation experiment. The project is evolving toward a broader sports-intelligence system where structured data and predictive models produce measurable signals, evaluation and calibration come before interpretation, and an LLM can eventually act as an analytical layer for explanations, anomalies and scenarios rather than as the source of the prediction itself.',
      'pt-BR':
        'Sports Intelligence Lab é a nova direção de um experimento anterior de automação de apostas. O projeto está evoluindo para um sistema mais amplo de inteligência esportiva, no qual dados estruturados e modelos preditivos produzem sinais mensuráveis, avaliação e calibração vêm antes da interpretação, e uma LLM pode futuramente atuar como camada analítica para explicações, anomalias e cenários — não como fonte da previsão em si.',
    },
    highlights: {
      en: [
        'Reframes betting automation as a broader predictive-systems and sports-intelligence problem.',
        'Separates prediction from explanation: models produce signals; an LLM is reserved for analysis and interpretation.',
        'Prioritizes backtesting, calibration and benchmarkable evaluation before adding more automation.',
        'Creates a path for comparing baselines, features and model variants with reproducible evidence.',
      ],
      'pt-BR': [
        'Reposiciona a automação de apostas como um problema mais amplo de sistemas preditivos e inteligência esportiva.',
        'Separa previsão de explicação: modelos produzem sinais; a LLM fica reservada para análise e interpretação.',
        'Prioriza backtesting, calibração e avaliação mensurável antes de ampliar a automação.',
        'Cria um caminho para comparar baselines, features e variantes de modelo com evidências reproduzíveis.',
      ],
    },
    visibility: 'Private',
    status: {
      en: 'Active experiment',
      'pt-BR': 'Experimento ativo',
    },
  },
  {
    id: 4,
    name: 'EA FC MANAGER MODE HUB',
    eyebrow: {
      en: 'Personal Product / Data Automation',
      'pt-BR': 'Produto Pessoal / Automação de Dados',
    },
    hashtags: ['Python', 'GitHub Actions', 'Data', 'Automation'],
    summary: {
      en: 'A data-driven companion for EA FC Manager Mode that turns a long-running save into an auditable football-management system.',
      'pt-BR':
        'Um companion orientado a dados para o Modo Manager do EA FC que transforma um save de longa duração em um sistema auditável de gestão de futebol.',
    },
    description: {
      en: 'EA FC MANAGER MODE HUB evolved from a realistic Sheffield United save into a structured management workspace for seasons, matches, squads, player history, tactical decisions, youth development and transfer-market context. Python automations and GitHub Actions process imported match data, regenerate reports and dashboards, validate coverage and preserve an auditable history instead of relying on scattered notes.',
      'pt-BR':
        'EA FC MANAGER MODE HUB evoluiu de um save realista com o Sheffield United para um workspace estruturado de gestão de temporadas, partidas, elenco, histórico de jogadores, decisões táticas, desenvolvimento da base e contexto de mercado. Automações em Python e GitHub Actions processam dados importados das partidas, regeneram relatórios e painéis, validam cobertura e preservam um histórico auditável em vez de depender de anotações espalhadas.',
    },
    highlights: {
      en: [
        'Structured match, squad, youth, market and historical datasets around a long-running Manager Mode save.',
        'Automated ingestion and processing pipeline with Python and GitHub Actions.',
        'Generated decision dashboards for performance, tactics, minutes, roles and squad planning.',
        'Validation and auditability rules that keep derived reports aligned with canonical data.',
      ],
      'pt-BR': [
        'Dados estruturados de partidas, elenco, base, mercado e histórico em torno de um save de longa duração no Modo Manager.',
        'Pipeline automatizado de ingestão e processamento com Python e GitHub Actions.',
        'Painéis de decisão gerados para desempenho, tática, minutos, funções e planejamento de elenco.',
        'Regras de validação e auditabilidade que mantêm os relatórios derivados alinhados aos dados canônicos.',
      ],
    },
    visibility: 'Private',
    status: {
      en: 'Active',
      'pt-BR': 'Ativo',
    },
  },
  {
    id: 3,
    name: 'Caverna BJJ',
    eyebrow: {
      en: 'Personal Product / PWA',
      'pt-BR': 'Produto Pessoal / PWA',
    },
    githubUrl: 'https://github.com/oalangomes/cavernaBJJ',
    hashtags: ['PWA', 'JavaScript', 'Offline', 'Product'],
    summary: {
      en: 'An offline-first workout generator born from Brazilian Jiu-Jitsu training and expanded into a broader functional-training companion.',
      'pt-BR':
        'Um gerador de treinos offline-first nascido do Jiu-Jitsu Brasileiro e expandido para um companheiro mais amplo de treino funcional.',
    },
    description: {
      en: 'Caverna BJJ is a small browser-first product that generates functional workouts from profile, equipment, training history and recovery-oriented constraints. It intentionally stays lightweight: vanilla JavaScript, local persistence and PWA support.',
      'pt-BR':
        'Caverna BJJ é um pequeno produto browser-first que gera treinos funcionais a partir de perfil, equipamentos, histórico de treino e restrições orientadas à recuperação. Ele permanece intencionalmente leve: JavaScript puro, persistência local e suporte a PWA.',
    },
    highlights: {
      en: [
        'Works offline and can be installed as a PWA.',
        'Workout generation considers history, intensity, equipment and repetition.',
        'Local-first persistence keeps the product usable without a backend.',
        'Built from a personal need and evolved through actual use.',
      ],
      'pt-BR': [
        'Funciona offline e pode ser instalado como PWA.',
        'A geração de treinos considera histórico, intensidade, equipamentos e repetição.',
        'A persistência local-first mantém o produto utilizável sem backend.',
        'Construído a partir de uma necessidade pessoal e evoluído pelo uso real.',
      ],
    },
    visibility: 'Public',
    status: {
      en: 'Experimental',
      'pt-BR': 'Experimental',
    },
  },
];

export const getProjects = (language: Language): Project[] =>
  [...projectDefinitions]
    .sort(
      (a, b) =>
        projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id),
    )
    .map((project) => ({
      id: project.id,
      name: project.name,
      visual: {
        kind: projectVisualDefinitions[project.id].kind,
        label: projectVisualDefinitions[project.id].label[language],
        nodes: projectVisualDefinitions[project.id].nodes[language],
        tone: projectVisualDefinitions[project.id].tone,
      },
      eyebrow: project.eyebrow[language],
      githubUrl: project.githubUrl,
      evidence: project.evidence && {
        url: project.evidence.url,
        label: project.evidence.label[language],
        finding: project.evidence.finding[language],
      },
      resources: project.resources?.map((resource) => ({
        url: resource.url,
        label: resource.label[language],
      })),
      hashtags: project.hashtags,
      summary: project.summary[language],
      description: project.description[language],
      highlights: project.highlights[language],
      visibility: project.visibility,
      status: project.status[language],
    }));
