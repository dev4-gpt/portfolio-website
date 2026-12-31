// Stage labels are claims: change one only when the work behind it has changed.
const repo = (name) => `https://github.com/dev4-gpt/${name}`;

export const hostCapabilities = [
  { title: 'Context compiler', text: 'Checks a versioned tenant contract, source hash, licence and provenance, then emits a restricted capability manifest that activates only after human review.' },
  { title: 'Adapter contract', text: 'One versioned contract for approvals, budgets, memory and deletion, so separate products can plug into one host.' },
  { title: 'Approvals and budgets', text: 'Provider gates and a managed-credit lifecycle covering approval, reservation, execution, settlement and recovery.' },
  { title: 'Base loop', text: 'Named loops with a judge and stop conditions. A loop can start one product task after the judge passes.' },
];

export const verticals = [
  {
    id: 'forge', name: 'Forge', stage: 'Prototypes',
    summary: 'Agent-built tools and optimizers that are scored by code, not by the agents that propose them.',
    working: [
      'TokenForge: six agents propose llama2.c kernels; an independent harness gave 7.82× geometric-mean throughput over stock -O3 on Apple M3 Pro, with identical text on tested prompts.',
      'DispatchIQ: across 50 held-out simulated days, 37.9% lower cost than a naive baseline and zero infeasible days.',
      'ProofMint: self-improving tools that need a held-out pass and human approval before adoption.',
    ],
    next: 'Connecting these to the host through the adapter contract.',
    stack: ['Python', 'C', 'LangGraph', 'MongoDB Atlas', 'Next.js'],
    links: [
      { label: 'TokenForge code', url: repo('tokenforge') },
      { label: 'TokenForge demo', url: 'https://www.youtube.com/watch?v=2ZHimN2vUzo' },
      { label: 'DispatchIQ code', url: repo('DispatchIQ') },
      { label: 'ProofMint code', url: repo('veloce-proofmint') },
    ],
  },
  {
    id: 'studio', name: 'Studio', stage: 'Staging',
    summary: 'Content drafting for creators, and the first product connected to the host.',
    working: ['Drafts proven on staging through the adapter contract.'],
    next: 'Broader publishing flows behind two-person approval.',
    stack: ['TypeScript', 'Next.js'],
    links: [],
  },
  {
    id: 'growth', name: 'Growth', stage: 'Demo and staging',
    summary: 'Voice and go-to-market agents for finding and qualifying leads.',
    working: [
      'StratosGTM: a real-time voice agent with AI disclosure, recording consent, audit records and live CRM updates.',
      'A go-to-market agent inside Studio, proven on staging.',
    ],
    next: 'Bringing the separate growth tools under one vertical.',
    stack: ['TypeScript', 'AssemblyAI', 'WebSocket'],
    links: [
      { label: 'StratosGTM live demo', url: 'https://stratosgtm.vercel.app' },
      { label: 'StratosGTM code', url: repo('VoiceAI') },
    ],
  },
  {
    id: 'govern', name: 'Govern', stage: 'Prototype',
    summary: 'Propose, review and monitor an organization’s AI use cases.',
    working: ['Intake, risk scoring, panel review and monitoring, running on sample data.'],
    next: 'Passing its release gate before any real data.',
    stack: ['Web app', 'Risk scoring'],
    links: [],
  },
  {
    id: 'research', name: 'Research', stage: 'Prototype',
    summary: 'Multi-agent research and analysis with claims traced to their source.',
    working: [
      'ResearchOS: literature discovery, drafting, simulated peer review and venue-specific LaTeX drafts, with claim provenance.',
      'MarketMind: five specialist financial signals run in parallel with LangGraph.',
    ],
    next: 'Connecting research tasks to the host.',
    stack: ['Python', 'FastAPI', 'LangGraph', 'RAG'],
    links: [
      { label: 'ResearchOS code', url: repo('ResearchOS') },
      { label: 'MarketMind code', url: repo('MultiAgent-stock-crypto-analyst') },
    ],
  },
  {
    id: 'atelier', name: 'Atelier', stage: 'Prototype',
    summary: 'AtelierOS, an AI workspace for architects.',
    working: ['CAD floorplan editing, floorplan-to-3D reconstruction, generative rendering, cost estimation and advisory compliance checks.'],
    next: 'Connecting design tasks to the host.',
    stack: ['Next.js', 'Three.js', 'Python', 'Supabase'],
    links: [{ label: 'AtelierOS code', url: repo('OpenArchai') }],
  },
  {
    id: 'aetheris', name: 'Aetheris', stage: 'Prototype',
    summary: 'A geospatial research viewer for spatial planning.',
    working: ['Public-source feed adapters, source and freshness labels, and replayable decision records.'],
    next: 'Noncommercial viewer direction; host connection later.',
    stack: ['Cesium', 'TypeScript'],
    links: [
      { label: 'Project demo', url: 'https://aetheris-spatial.vercel.app' },
      { label: 'Code', url: repo('aetheris') },
    ],
  },
  {
    id: 'games', name: 'Games', stage: 'Prototype',
    summary: 'Cooperative games built with AI assistance.',
    working: ['Our Block: a public prototype of an educational cooperative town game.'],
    next: 'Playtesting.',
    stack: ['JavaScript'],
    links: [
      { label: 'Play Our Block', url: 'https://our-block-1ooe.onrender.com' },
      { label: 'Code', url: repo('our-block') },
    ],
  },
  {
    id: 'web', name: 'Web', stage: 'Planned',
    summary: 'Analyzing a website and rebuilding it with your own assets.',
    working: [],
    next: 'Scoping the first tool.',
    stack: ['Next.js'],
    links: [],
  },
];
