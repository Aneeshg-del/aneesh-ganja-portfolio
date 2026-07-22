export type CaseStudy = {
  id: string
  code: string
  title: string
  org: string
  summary: string
  metrics: { label: string; value: string }[]
  badges: string[]
  accent: 'cyan' | 'emerald'
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'uber-sandbox',
    code: 'CASE_01',
    title: 'Uber Project Sandbox',
    org: 'Uber',
    summary:
      'Re-engineered a global proof-of-concept operations loop, compressing a 30-day cycle into an 11-day governed pipeline with a codified 72-point playbook.',
    metrics: [
      { label: 'Processing Velocity Surge', value: '+84%' },
      { label: 'Loop Compression', value: '30d → 11d' },
      { label: 'Yield (#1 POC globally)', value: '19.02%' },
      { label: 'SLA Compliance', value: '95.8%' },
    ],
    badges: ['Advanced Excel', 'BPR', 'Jira Governance', 'Jotform'],
    accent: 'cyan',
  },
  {
    id: 'global-mobility',
    code: 'CASE_02',
    title: 'Global Mobility Engine',
    org: 'Vialto Partners',
    summary:
      'Owned cross-border data auditing and transition tracking for a portfolio of corporate assets, maintaining full audit integrity across jurisdictions.',
    metrics: [
      { label: 'Data Audit Accuracy', value: '100%' },
      { label: 'Corporate Assets Tracked', value: '50+' },
    ],
    badges: ['Compliance', 'Transitions', 'Cross-Border'],
    accent: 'emerald',
  },
  {
    id: 'gcc-integration',
    code: 'CASE_03',
    title: 'GCC Process Integration',
    org: 'ANSR',
    summary:
      'Scaled Global Capability Center onboarding by integrating standardized processes, reducing cycle time while ramping strategic resource capacity.',
    metrics: [
      { label: 'Cycle Time Reduction', value: '-25%' },
      { label: 'Strategic Resources Onboarded', value: '100+' },
    ],
    badges: ['GCC Scaling', 'Process Integration'],
    accent: 'cyan',
  },
]

export type TimelineEntry = {
  company: string
  role: string
  period: string
  location: string
  detail: string
  badges: string[]
}

export const timeline: TimelineEntry[] = [
  {
    company: 'Uber',
    role: 'Lead Process Specialist',
    period: '2023 — Present',
    location: 'Hyderabad',
    detail:
      'Lead process design and governance for global operations sandboxes. Delivered the #1 proof-of-concept yield worldwide and authored the 72-point operating playbook now used across teams.',
    badges: ['BPR', 'SLA Governance', 'Playbook Design'],
  },
  {
    company: 'Meedad IMC',
    role: 'Process Consultant',
    period: '2022 — 2023',
    location: 'Remote',
    detail:
      'Advised on process instrumentation and reporting frameworks, standardizing operational telemetry for cross-functional delivery teams.',
    badges: ['Consulting', 'Reporting', 'Ops Telemetry'],
  },
  {
    company: 'Vialto Partners',
    role: 'Mobility Operations Analyst',
    period: '2021 — 2022',
    location: 'Hyderabad',
    detail:
      'Managed cross-border mobility data audits with 100% accuracy across 50+ corporate assets during a global carve-out transition.',
    badges: ['Compliance', 'Data Audit', 'Transitions'],
  },
  {
    company: 'LeafFilter',
    role: 'Operations Coordinator',
    period: '2020 — 2021',
    location: 'Remote',
    detail:
      'Coordinated high-volume operational scheduling and quality tracking, tightening throughput across regional service pipelines.',
    badges: ['Scheduling', 'Quality Tracking'],
  },
  {
    company: 'ANSR',
    role: 'Process Integration Specialist',
    period: '2019 — 2020',
    location: 'Bengaluru',
    detail:
      'Integrated standardized GCC processes, cutting cycle time by 25% and onboarding 100+ strategic resources.',
    badges: ['GCC Scaling', 'Onboarding'],
  },
  {
    company: 'Global Visas',
    role: 'Case Operations Associate',
    period: '2018 — 2019',
    location: 'Hyderabad',
    detail:
      'Handled end-to-end case operations with strict documentation and compliance standards across international caseloads.',
    badges: ['Case Ops', 'Documentation'],
  },
]

export const tools = [
  'trace_experience',
  'list_capabilities',
  'get_uber_metrics',
  'open_contact_channel',
]

export const systemLog = [
  { tag: 'BOOT', text: 'Persona kernel initialized. Loading operator profile...' },
  { tag: 'AUTH', text: 'Operator verified: Aneesh Ganja / Lead Process Specialist.' },
  { tag: 'MODEL', text: 'LLM runtime bound → Gemini 1.5 Flash. Context window nominal.' },
  { tag: 'READY', text: 'Tool registry mounted. Awaiting operator or visitor commands.' },
]
