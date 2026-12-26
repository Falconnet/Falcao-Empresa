/* ==========================================================================
   FALCÃO NEXUS TECNOLOGIA — Interactive Experience Engine
   Zero-dependency Vanilla JavaScript
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Scroll Progress, Navbar State & Active Section Tracking
     ------------------------------------------------------------------------ */
  const scrollBar = document.getElementById('scroll-progress');
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link[data-nav-section]');
  const trackedSections = Array.from(navLinks)
    .map((link) => document.getElementById(link.dataset.navSection))
    .filter(Boolean);

  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (scrollBar) {
      scrollBar.style.width = `${progress}%`;
    }

    if (navbar) {
      navbar.classList.toggle('is-scrolled', scrollTop > 36);
    }

    let currentId = '';
    const offset = scrollTop + 180;
    for (const section of trackedSections) {
      if (offset >= section.offsetTop) {
        currentId = section.id;
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.navSection === currentId);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileIconOpen = document.getElementById('mobile-icon-open');
  const mobileIconClose = document.getElementById('mobile-icon-close');

  function setDrawerOpen(open) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileToggle.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    if (mobileIconOpen) mobileIconOpen.toggleAttribute('hidden', open);
    if (mobileIconClose) mobileIconClose.toggleAttribute('hidden', !open);
    document.body.classList.toggle('modal-open', open);
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('is-open');
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  /* ------------------------------------------------------------------------
     3. Accessible Hero Video Control
     ------------------------------------------------------------------------ */
  const heroVideo = document.getElementById('hero-video');
  const videoBtn = document.getElementById('video-control-btn');
  const pauseIcon = document.getElementById('video-icon-pause');
  const playIcon = document.getElementById('video-icon-play');
  const videoLabel = document.getElementById('video-control-label');

  function syncVideoControlUI(isPaused) {
    if (!videoBtn) return;
    if (pauseIcon) pauseIcon.toggleAttribute('hidden', isPaused);
    if (playIcon) playIcon.toggleAttribute('hidden', !isPaused);
    if (videoLabel) videoLabel.textContent = isPaused ? 'Reproduzir' : 'Pausar';
    videoBtn.setAttribute('aria-label', isPaused ? 'Reproduzir vídeo de fundo' : 'Pausar vídeo de fundo');
    videoBtn.setAttribute('aria-pressed', String(isPaused));
  }

  if (heroVideo && videoBtn) {
    if (prefersReducedMotion) {
      heroVideo.removeAttribute('autoplay');
      heroVideo.pause();
      syncVideoControlUI(true);
    }

    videoBtn.addEventListener('click', () => {
      if (heroVideo.paused) {
        heroVideo.play().catch(() => {});
        syncVideoControlUI(false);
      } else {
        heroVideo.pause();
        syncVideoControlUI(true);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Progressive Scroll Reveal (Safe Fallback)
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.08 }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     5. Portfolio Domain Filter
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      portfolioItems.forEach((item) => {
        const categories = (item.dataset.categories || '').split(' ');
        const matches = target === 'all' || categories.includes(target);
        item.classList.toggle('is-hidden', !matches);
        if (matches) {
          item.classList.add('is-visible');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Flagship Interactive Stage Tabs (Nexus ESG 360 & IA Gastronomia)
     ------------------------------------------------------------------------ */
  const stageTabs = document.querySelectorAll('.stage-tab[data-stage-group]');

  stageTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const group = tab.dataset.stageGroup;
      const targetId = tab.dataset.stageTarget;

      document.querySelectorAll(`.stage-tab[data-stage-group="${group}"]`).forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      document.querySelectorAll(`.stage-panel[data-stage-panel="${group}"]`).forEach((panel) => {
        panel.classList.toggle('is-active', panel.id === targetId);
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. Nexus ESG 360 — WACC Sensitivity Simulator
     ------------------------------------------------------------------------ */
  const waccBtns = document.querySelectorAll('[data-wacc]');
  const nexusVplVal = document.getElementById('nexus-vpl-val');
  const nexusVplDelta = document.getElementById('nexus-vpl-delta');
  const nexusEbitdaVal = document.getElementById('nexus-ebitda-val');
  const nexusStatus = document.getElementById('nexus-scenario-status');
  const nexusBar = document.getElementById('nexus-vpl-bar');

  const waccScenarios = {
    base: {
      vpl: 'R$ 23.442,52',
      delta: 'Cenário-base · 5 anos',
      ebitda: '117,72%',
      status: 'Viabilidade Preservada',
      width: '82%'
    },
    stress: {
      vpl: 'R$ 22.977,30',
      delta: 'Variação simulada: −R$ 465,22',
      ebitda: '117,87%',
      status: 'Sensibilidade +25 bps WACC',
      width: '74%'
    }
  };

  waccBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.wacc;
      const data = waccScenarios[key];
      if (!data) return;

      waccBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (nexusVplVal) nexusVplVal.textContent = data.vpl;
      if (nexusVplDelta) nexusVplDelta.textContent = data.delta;
      if (nexusEbitdaVal) nexusEbitdaVal.textContent = data.ebitda;
      if (nexusStatus) nexusStatus.textContent = data.status;
      if (nexusBar) nexusBar.style.width = data.width;
    });
  });

  /* ------------------------------------------------------------------------
     8. IA Gastronomia — Interactive Batch Cost Scaler
     ------------------------------------------------------------------------ */
  const portionBtns = document.querySelectorAll('[data-portions]');
  const qTomate = document.getElementById('gastro-q-tomate');
  const cTomate = document.getElementById('gastro-c-tomate');
  const qCebola = document.getElementById('gastro-q-cebola');
  const cCebola = document.getElementById('gastro-c-cebola');
  const qAzeite = document.getElementById('gastro-q-azeite');
  const cAzeite = document.getElementById('gastro-c-azeite');
  const gastroTotal = document.getElementById('gastro-total');
  const gastroNote = document.getElementById('gastro-portions-note');

  function formatBRL(val) {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  portionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const portions = Number(btn.dataset.portions) || 10;
      const factor = portions / 10;

      portionBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      const tomateKg = 1 * factor;
      const cebolaG = 200 * factor;
      const azeiteMl = 50 * factor;

      if (qTomate) qTomate.textContent = `${tomateKg.toLocaleString('pt-BR', { minimumFractionDigits: 1 })} kg`;
      if (cTomate) cTomate.textContent = formatBRL(8 * factor);
      if (qCebola) qCebola.textContent = cebolaG >= 1000 ? `${(cebolaG / 1000).toLocaleString('pt-BR', { minimumFractionDigits: 1 })} kg` : `${cebolaG} g`;
      if (cCebola) cCebola.textContent = formatBRL(1 * factor);
      if (qAzeite) qAzeite.textContent = `${azeiteMl} ml`;
      if (cAzeite) cAzeite.textContent = formatBRL(3 * factor);
      if (gastroTotal) gastroTotal.textContent = formatBRL(12 * factor);
      if (gastroNote) gastroNote.textContent = `${portions} porções`;
    });
  });

  /* ------------------------------------------------------------------------
     9. GastroData Brasil — Interactive PostGIS Layer Toggles
     ------------------------------------------------------------------------ */
  const geoLayerBtns = document.querySelectorAll('[data-geo-layer]');
  const geoReadout = document.getElementById('geo-status-readout');

  geoLayerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const layer = btn.dataset.geoLayer;
      const poly = document.getElementById(`geo-poly-${layer}`);
      const active = btn.classList.toggle('is-active');

      if (poly) {
        poly.style.opacity = active ? '1' : '0.12';
      }

      if (geoReadout) {
        const activeCount = document.querySelectorAll('[data-geo-layer].is-active').length;
        geoReadout.textContent = activeCount === 3
          ? 'Sobreposição TI: 0,0%'
          : `${activeCount}/3 camadas PostGIS ativas`;
      }
    });
  });

  /* ------------------------------------------------------------------------
     10. Nexus IoT Hub — Subtle Live Telemetry Pulse
     ------------------------------------------------------------------------ */
  const iotTemp = document.getElementById('iot-temp');
  const iotEnergy = document.getElementById('iot-energy');
  const iotRate = document.getElementById('iot-rate');

  if (!prefersReducedMotion && iotTemp && iotEnergy && iotRate) {
    const telemetryFrames = [
      { temp: '24.5°C', energy: '1.402 kW', rate: '1.204 msg/s' },
      { temp: '24.6°C', energy: '1.418 kW', rate: '1.248 msg/s' },
      { temp: '24.4°C', energy: '1.395 kW', rate: '1.189 msg/s' },
      { temp: '24.7°C', energy: '1.426 kW', rate: '1.276 msg/s' }
    ];
    let frameIdx = 0;

    setInterval(() => {
      frameIdx = (frameIdx + 1) % telemetryFrames.length;
      const frame = telemetryFrames[frameIdx];
      iotTemp.textContent = frame.temp;
      iotEnergy.textContent = frame.energy;
      iotRate.textContent = frame.rate;
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     11. Interactive Methodology Phase Explorer
     ------------------------------------------------------------------------ */
  const methodSteps = document.querySelectorAll('.method-step[data-method]');
  const methodPhase = document.getElementById('method-phase');
  const methodHeading = document.getElementById('method-heading');
  const methodCopy = document.getElementById('method-copy');
  const methodDeliverables = document.getElementById('method-deliverables');

  const methodologyData = [
    {
      phase: 'Etapa 01 · Fundação',
      heading: 'Realidade operacional antes da primeira linha de código.',
      copy: 'Investigamos os dados que a empresa já produz — notas fiscais, planilhas, ERPs, sensores ou fluxos regulatórios — para identificar gargalos concretos, dependências críticas e o retorno mensurável de cada frente antes de comprometer engenharia.',
      deliverables: [
        'Diagnóstico técnico e mapa de fluxos de dados',
        'Matriz de riscos, compliance e integrações',
        'Definição de escopo executivo e marcos de entrega',
        'Critérios claros de aceite e governança'
      ]
    },
    {
      phase: 'Etapa 02 · Blueprint',
      heading: 'Arquitetura orientada a domínio, segurança e auditabilidade.',
      copy: 'Desenhamos os motores de negócio, modelos relacionais e espaciais, isolamento multi-tenant, contratos de API e limites explícitos de automação com IA para que cada cálculo e decisão seja rastreável no futuro.',
      deliverables: [
        'RFC de arquitetura e modelagem de domínio',
        'Contratos de dados, permissões e LGPD',
        'Prototipação interativa da experiência de uso',
        'Estratégia de nuvem, containers e observabilidade'
      ]
    },
    {
      phase: 'Etapa 03 · Construção',
      heading: 'Código state-of-the-art validado por benchmarks reais.',
      copy: 'Desenvolvimento em ciclos curtos com entregas verificáveis em ambiente real, testes de performance de ingestão e validação contínua com os stakeholders técnicos e de negócio.',
      deliverables: [
        'Pipelines CI/CD e suíte de testes automatizados',
        'Benchmarks de latência e resiliência sob carga',
        'Rastreabilidade de evidências e logs estruturados',
        'Documentação técnica e handoff transparente'
      ]
    },
    {
      phase: 'Etapa 04 · Escala Contínua',
      heading: 'Operação monitorada preparada para crescer sem fricção.',
      copy: 'Implantação controlada com telemetria ativa, monitoramento de saúde da infraestrutura (Grafana/Prometheus ou observabilidade cloud) e roadmap evolutivo guiado pelo uso real.',
      deliverables: [
        'Deploy zero-downtime e backups verificados',
        'Painéis de observabilidade e alertas críticos',
        'Onboarding da equipe operacional e executiva',
        'Evolução contínua por métricas de adoção e ROI'
      ]
    }
  ];

  methodSteps.forEach((step) => {
    step.addEventListener('click', () => {
      const idx = Number(step.dataset.method);
      const item = methodologyData[idx];
      if (!item) return;

      methodSteps.forEach((s) => {
        const active = s === step;
        s.classList.toggle('is-active', active);
        s.setAttribute('aria-selected', String(active));
      });

      if (methodPhase) methodPhase.textContent = item.phase;
      if (methodHeading) methodHeading.textContent = item.heading;
      if (methodCopy) methodCopy.textContent = item.copy;
      if (methodDeliverables) {
        methodDeliverables.innerHTML = item.deliverables.map((d) => `<li>${d}</li>`).join('');
      }
    });
  });

  /* ------------------------------------------------------------------------
     12. Technical Dossier Modal (All 6 Portfolio Platforms)
     ------------------------------------------------------------------------ */
  const dossierModal = document.getElementById('dossier-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalStack = document.getElementById('modal-stack');
  const modalStatus = document.getElementById('modal-status');
  const modalLiveLink = document.getElementById('modal-live-link');
  const modalContactBtn = document.getElementById('modal-contact-btn');

  let lastFocusedTrigger = null;
  let currentDossierScope = 'Plataforma SaaS Sob Medida';

  const dossiers = {
    'nexus-esg': {
      category: 'FLAGSHIP · INFRAESTRUTURA FIDUCIÁRIA DIGITAL (IFD™)',
      title: 'Nexus ESG 360',
      status: 'Em produção · nexusesg360.app (Corporate, Enterprise & Lite)',
      liveUrl: 'https://nexusesg360.app',
      scopeChip: 'Nexus ESG 360 (Demo / Diagnóstico)',
      summary:
        'Infraestrutura de inteligência empresarial construída para conectar realidade operacional, risco climático, cadeia de valor, materialidade financeira e decisões de capital. Opera em 6 frentes integradas (Financial, Risk, Climate, Value Chain, Capital e Assurance) sob o princípio Trust by Design.',
      highlights: [
        ['Ingestão Automatizada de Alta Velocidade', 'Classificação de NF-e XML em 4–12 ms, leitura de planilhas GHG em 19,16 ms e extração assistida por IA de faturas de água e energia em PDF.'],
        ['Materialidade Financeira & Capital', 'Modelagem de VPL, WACC, MACC, precificação interna de carbono, covenants de dívida (SLL) e sensibilidade de carteira para CFOs e conselhos.'],
        ['Território & Cadeia de Valor', 'Base oficial AdaptaBrasil MCTI com 5.570 municípios integrada a fornecedores críticos, Scope 3 e portal dedicado Nexus Lite.'],
        ['Audit Vault & Defesa Institucional', '22 tipos de entregáveis mapeados (IFRS S1/S2, COSO® ERM 2017, ABNT PR 2030, SBCE 2027, CBAM) com memória de aprovação e verificação offline.']
      ],
      stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Domain Engines', 'PostgreSQL', 'Prisma', 'Contextual AI', 'Vercel']
    },
    'ia-gastronomia': {
      category: 'FOODTECH SAAS · B2C & B2B CULINÁRIO',
      title: 'IA Gastronomia',
      status: 'Em produção · iagastronomia.com.br',
      liveUrl: 'https://www.iagastronomia.com.br',
      scopeChip: 'Parceria IA Gastronomia',
      summary:
        'Plataforma de criação culinária e gestão operacional para chefs, nutricionistas e serviços de alimentação. Transforma ideias do chat com IA em fichas técnicas profissionais com controle de custos, escalonamento de lotes, consolidação de compras e composição nutricional rastreável pela base TACO.',
      highlights: [
        ['Caderno Profissional Versionado', 'Organize receitas próprias ou geradas por IA, ajuste embalagens, perdas e preços de compra com histórico completo de versões restauráveis.'],
        ['4 Tipos de Ficha Técnica', 'Geração imediata de fichas Gerencial, de Produção, Operacional e Nutricional prontas para impressão, PDF e download em Excel com foto.'],
        ['Base Oficial TACO (NEPA/UNICAMP)', '597 alimentos da 4ª edição com cálculo por porção e por 100g, sinalizando explicitamente qualquer dado ausente sem falsos zeros.'],
        ['Infraestrutura Observável em Produção', 'Backend assíncrono em Python/FastAPI integrado ao LLM do Google, containerizado em Docker com telemetria via Grafana e Prometheus.']
      ],
      stack: ['Python', 'FastAPI', 'Google LLM', 'Base TACO (UNICAMP)', 'Exportação XLSX/CSV', 'Docker', 'Grafana', 'Prometheus']
    },
    'gastrodata': {
      category: 'INTELIGÊNCIA GEOESPACIAL · AGRO & COMPLIANCE',
      title: 'GastroData Brasil',
      status: 'Plataforma B2B / B2G · EUDR & TRACES UE',
      liveUrl: '',
      scopeChip: 'Dados Geoespaciais / IoT',
      summary:
        'Sistema de comando para bancos, indústrias agroalimentares e órgãos governamentais auditarem fornecedores rurais e mitigarem riscos ambientais e regulatórios exigidos pela regulação europeia antidesmatamento (EUDR).',
      highlights: [
        ['Motor Espacial EUDR (PostGIS)', 'Cruzamento de geometrias reais de propriedades rurais contra polígonos oficiais de Unidades de Conservação e Terras Indígenas.'],
        ['Alta Performance Geoespacial', 'Consultas espaciais indexadas em PostgreSQL + PostGIS para validação rápida de grandes carteiras de fornecedores.'],
        ['Agente de IA (Google Gemini)', 'Enriquecimento automatizado de dados faltantes e redação assistida de pareceres técnicos de compliance ambiental.'],
        ['Exportação Internacional TRACES', 'Geração de declarações georreferenciadas compatíveis com o padrão TRACES da União Europeia.']
      ],
      stack: ['Python', 'FastAPI', 'PostgreSQL', 'PostGIS', 'Google GenAI (Gemini)', 'GeoJSON', 'TRACES EU']
    },
    'sentinel-esg': {
      category: 'DUE DILIGENCE AUTÔNOMA · RISCO CORPORATIVO',
      title: 'Sentinel ESG',
      status: 'Sistema B2B SaaS · Auditoria Contínua',
      liveUrl: '',
      scopeChip: 'Plataforma SaaS Sob Medida',
      summary:
        'Plataforma de due diligence e monitoramento contínuo de riscos socioambientais corporativos. Automatiza a coleta em fontes públicas críticas e gera dossiês auditáveis com integridade criptográfica.',
      highlights: [
        ['Coleta Autônoma Resiliente', 'Consultas e pipelines automatizados em bases complexas como Receita Federal, embargos do IBAMA e lista do MTE.'],
        ['Motor Dinâmico de Score ESG', 'Ponderação automática com penalidades severas para ocorrências críticas (trabalho análogo à escravidão, embargos ambientais).'],
        ['Relatórios PDF com Selo SHA-256', 'Geração corporativa via WeasyPrint com hash criptográfico de integridade para defesa em auditorias e comitês de crédito.'],
        ['Monitoramento Assíncrono Diário', 'Filas distribuídas em Celery + Redis disparando alertas imediatos sempre que o score de um CNPJ monitorado sofre alteração.']
      ],
      stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Celery', 'Redis', 'WeasyPrint', 'SHA-256', 'Docker', 'Caddy']
    },
    'nexus-iot': {
      category: 'INTERNET DAS COISAS · EDGE-TO-CLOUD',
      title: 'Nexus IoT Hub',
      status: 'Middleware API-First & Firmware ESP32',
      liveUrl: '',
      scopeChip: 'Dados Geoespaciais / IoT',
      summary:
        'Ponte inteligente entre sensores físicos industriais/ambientais e a tomada de decisão executiva. Combina broker MQTT de alta vazão, séries temporais em TimescaleDB e firmware seguro pronto para campo.',
      highlights: [
        ['Broker MQTT em Tempo Real', 'Ingestão escalável via Aedes processando milhares de eventos por segundo de clima, energia e resíduos.'],
        ['Séries Temporais (TimescaleDB)', 'Armazenamento otimizado sobre PostgreSQL para consultas analíticas históricas e dashboards multi-tenant isolados.'],
        ['Motor Dinâmico de Alertas', 'Regras configuráveis de telemetria com disparo instantâneo de notificações e automações via Webhooks.'],
        ['Firmware Plug & Play (ESP32)', 'Código embarcado em C++ com portal WiFiManager seguro para provisionamento rápido de dispositivos em campo.']
      ],
      stack: ['Node.js', 'Express', 'Aedes (MQTT)', 'PostgreSQL', 'TimescaleDB', 'Webhooks', 'C++ (ESP32)']
    },
    'jarvis': {
      category: 'AUTONOMOUS AI RUNTIME · MULTI-AGENT OS',
      title: 'J.A.R.V.I.S. Runtime',
      status: 'Sistema Operacional Autônomo · P&D Avançado',
      liveUrl: '',
      scopeChip: 'Inteligência Artificial & Agentes',
      summary:
        'Ambiente de execução contínua de inteligência artificial orientado a eventos (Event-Driven). Diferente de chatbots reativos, coordena agentes especializados em background com capacidade autônoma de auto-recuperação.',
      highlights: [
        ['Arquitetura Self-Healing', 'Avalia falhas semânticas ou de execução em tempo real e re-roteia dinamicamente estratégias de fallback (como OCR visual).'],
        ['Orquestração Multi-Agente', 'Barramento assíncrono coordenando agentes de Browser, Sistema Operacional, Extração de Dados e Pesquisa.'],
        ['Interação Multimodal em Tempo Real', 'Integração nativa de visão computacional e Speech-to-Text local/baixa latência via Vosk combinado a LLMs (Gemini).'],
        ['Persistência Concorrente & Streaming', 'Estado operacional em SQLite (WAL mode) e comunicação bidirecional de baixa latência via WebSockets.']
      ],
      stack: ['Python', 'FastAPI', 'Asyncio', 'Google Gemini', 'Vosk (STT)', 'Cognitive Routers', 'SQLite WAL', 'WebSockets']
    }
  };

  function openDossier(id, triggerEl) {
    const data = dossiers[id];
    if (!data || !dossierModal) return;

    lastFocusedTrigger = triggerEl || document.activeElement;
    currentDossierScope = data.scopeChip;

    if (modalCategory) modalCategory.textContent = data.category;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalSummary) modalSummary.textContent = data.summary;
    if (modalStatus) modalStatus.textContent = data.status;

    if (modalHighlights) {
      modalHighlights.innerHTML = data.highlights
        .map(([heading, body]) => `<li><strong>${heading}</strong>${body}</li>`)
        .join('');
    }

    if (modalStack) {
      modalStack.innerHTML = data.stack
        .map((tech) => `<span class="tech-chip">${tech}</span>`)
        .join('');
    }

    if (modalLiveLink) {
      if (data.liveUrl) {
        modalLiveLink.href = data.liveUrl;
        modalLiveLink.hidden = false;
      } else {
        modalLiveLink.hidden = true;
      }
    }

    dossierModal.classList.add('is-open');
    dossierModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeDossier() {
    if (!dossierModal) return;
    dossierModal.classList.remove('is-open');
    dossierModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('[data-dossier]').forEach((btn) => {
    btn.addEventListener('click', () => openDossier(btn.dataset.dossier, btn));
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeDossier);
  }

  if (dossierModal) {
    dossierModal.addEventListener('click', (e) => {
      if (e.target === dossierModal) closeDossier();
    });
  }

  if (modalContactBtn) {
    modalContactBtn.addEventListener('click', () => {
      closeDossier();
      const chips = document.querySelectorAll('.scope-chip');
      chips.forEach((chip) => {
        chip.classList.toggle('is-selected', chip.dataset.scope === currentDossierScope);
      });
      const contactSection = document.getElementById('contato');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
      const nameInput = document.getElementById('name');
      if (nameInput) setTimeout(() => nameInput.focus(), 450);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (dossierModal && dossierModal.classList.contains('is-open')) {
        closeDossier();
      }
      if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    }
  });

  /* ------------------------------------------------------------------------
     13. Guided Executive Briefing & WhatsApp Dispatch
     ------------------------------------------------------------------------ */
  const scopeChips = document.querySelectorAll('.scope-chip');
  const contactForm = document.getElementById('contactForm');
  const copyBriefBtn = document.getElementById('copy-brief-btn');

  scopeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('is-selected');
    });
  });

  function buildBriefingMessage() {
    const nameInput = document.getElementById('name');
    const messageInput = document.getElementById('message');
    const name = (nameInput?.value || '').trim() || 'Visitante do Site';
    const message = (messageInput?.value || '').trim();
    const selectedScopes = Array.from(document.querySelectorAll('.scope-chip.is-selected'))
      .map((c) => c.dataset.scope);

    const scopesText = selectedScopes.length > 0
      ? selectedScopes.join(', ')
      : 'Atendimento Executivo / Diagnóstico';

    let text = `Olá! Me chamo *${name}*.\n`;
    text += `Tenho interesse estratégico em: *${scopesText}*.\n`;
    if (message) {
      text += `\nContexto do desafio:\n${message}`;
    }
    return text;
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const phoneNumber = '5571991046882';
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(buildBriefingMessage())}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      const text = buildBriefingMessage();
      try {
        await navigator.clipboard.writeText(text);
        const original = copyBriefBtn.textContent;
        copyBriefBtn.textContent = 'Briefing copiado!';
        setTimeout(() => {
          copyBriefBtn.textContent = original;
        }, 2200);
      } catch {
        copyBriefBtn.textContent = 'Use o botão do WhatsApp acima';
      }
    });
  }
})();
