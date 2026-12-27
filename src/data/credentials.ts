export type CredentialIssuer = 'SAP' | 'Anthropic' | 'Google' | 'PMI';

export type CredentialTrack =
  | 'sap-fico'
  | 'sap-ai'
  | 'sap-cloud-alm'
  | 'sap-mm-ps-qm'
  | 'anthropic-ai'
  | 'google-ai'
  | 'pmi';

export type CredentialKind = 'badge' | 'learning-journey' | 'course' | 'certificate';

export interface CredentialItem {
  id: string;
  title: string;
  issuer: CredentialIssuer;
  track: CredentialTrack;
  trackLabel: string;
  kind: CredentialKind;
  kindLabel: string;
  issueDate: string;
  level?: string;
  verificationUrl?: string;
  verificationCode?: string;
  summary?: string;
  skills?: string[];
  featured?: boolean;
}

export interface CredentialTrackMeta {
  id: CredentialTrack;
  label: string;
  shortLabel: string;
}

export const GOOGLE_SKILLS_PUBLIC_PROFILE =
  'https://www.skills.google/public_profiles/ef93df73-2513-4db1-8de0-03e22b109ca6';

export const credentialTracks: CredentialTrackMeta[] = [
  { id: 'sap-fico', label: 'SAP FI/CO & R2R', shortLabel: 'FI/CO' },
  { id: 'sap-ai', label: 'SAP Business AI & Joule', shortLabel: 'SAP AI' },
  { id: 'sap-cloud-alm', label: 'Clean Core, Cloud & ALM', shortLabel: 'Clean Core & ALM' },
  { id: 'sap-mm-ps-qm', label: 'SAP MM, PS & QM', shortLabel: 'MM · PS · QM' },
  { id: 'anthropic-ai', label: 'Anthropic Claude & MCP', shortLabel: 'Anthropic' },
  { id: 'google-ai', label: 'Google Cloud & ADK', shortLabel: 'Google AI' },
  { id: 'pmi', label: 'PMI Gestión de Proyectos', shortLabel: 'PMI' }
];

/**
 * Fuente de verdad: CV Maestro actualizado (23 dic. 2026) verificado en Google Drive.
 * Total: 70 credenciales culminadas (44 insignias SAP Badger + 3 Learning Journeys SAP +
 * 5 cursos SAP + 11 insignias Anthropic Academy + 6 insignias Google Skills + 1 certificado PMI).
 */
export const credentials: CredentialItem[] = [
  // ============================================================================
  // TOP 12 EXECUTIVE SPOTLIGHT (featured: true)
  // ============================================================================
  {
    id: 'sap-business-ai-platform-arch',
    title: 'Exploring SAP Business AI Platform Architecture',
    issuer: 'SAP',
    track: 'sap-ai',
    trackLabel: 'SAP Business AI & Joule',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '23 dic. 2026',
    level: 'Nivel Avanzado',
    verificationUrl: 'https://badger.learning.sap.com/verify/xuhyb-fyvol-matam-tusid-fyhap',
    verificationCode: 'xuhyb-fyvol-matam-tusid-fyhap',
    summary: 'Arquitectura empresarial avanzada de SAP Business AI, SAP AI Core, AI Launchpad, Generative AI Hub e integración segura con procesos S/4HANA.',
    skills: ['SAP AI Core', 'Generative AI Hub', 'SAP BTP', 'Enterprise AI'],
    featured: true
  },
  {
    id: 'sap-ai-transformation-architect',
    title: 'Guiding AI Driven Transformation as an SAP Enterprise Architect',
    issuer: 'SAP',
    track: 'sap-ai',
    trackLabel: 'SAP Business AI & Joule',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '23 dic. 2026',
    level: 'Nivel Intermedio',
    verificationUrl: 'https://badger.learning.sap.com/verify/xepop-tugun-kegug-ponil-merol',
    verificationCode: 'xepop-tugun-kegug-ponil-merol',
    summary: 'Gobierno arquitectónico para liderar transformaciones empresariales impulsadas por IA sobre paisajes SAP S/4HANA y BTP.',
    skills: ['Enterprise Architecture', 'AI Governance', 'Clean Core', 'SAP BTP'],
    featured: true
  },
  {
    id: 'sap-finance-ai-agents-joule-studio',
    title: 'Building Finance AI Agents with Joule Studio',
    issuer: 'SAP',
    track: 'sap-ai',
    trackLabel: 'SAP Business AI & Joule',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xidyk-dabov-tyfof-rapiv-totad',
    verificationCode: 'xidyk-dabov-tyfof-rapiv-totad',
    summary: 'Diseño y construcción de agentes inteligentes financieros en SAP Joule Studio integrados con flujos contables y de cierre.',
    skills: ['Joule Studio', 'Finance AI Agents', 'SAP FI/CO', 'Autonomous ERP'],
    featured: true
  },
  {
    id: 'sap-practicing-clean-core-ext',
    title: 'Practicing Clean Core Extensibility for SAP S/4HANA Cloud',
    issuer: 'SAP',
    track: 'sap-cloud-alm',
    trackLabel: 'Clean Core, Cloud & ALM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '21 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xafih-bebov-bipal-likyp-tacyh',
    verificationCode: 'xafih-bebov-bipal-likyp-tacyh',
    summary: 'Aplicación práctica del modelo de extensibilidad Clean Core de 3 niveles (Key User, Developer On-Stack ABAP Cloud y Side-by-Side en BTP).',
    skills: ['Clean Core', 'ABAP Cloud', 'Key User Extensibility', 'S/4HANA Cloud'],
    featured: true
  },
  {
    id: 'sap-managing-clean-core-erp',
    title: 'Managing Clean Core for SAP Cloud ERP',
    issuer: 'SAP',
    track: 'sap-cloud-alm',
    trackLabel: 'Clean Core, Cloud & ALM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '20 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xybav-pipyv-bohap-geluf-gudot',
    verificationCode: 'xybav-pipyv-bohap-geluf-gudot',
    summary: 'Gobernanza de estándares Clean Core en procesos, datos, integraciones, operaciones y extensiones para proteger upgrades continuos.',
    skills: ['Clean Core Governance', 'Cloud ERP', 'Upgrade Readiness', 'Zero Tech Debt'],
    featured: true
  },
  {
    id: 'sap-dtv-data-transition-validation',
    title: 'Mastering the Data Transition Validation Tool for SAP S/4HANA Transition',
    issuer: 'SAP',
    track: 'sap-cloud-alm',
    trackLabel: 'Clean Core, Cloud & ALM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '20 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xefoh-lomob-ricot-symop-modeb',
    verificationCode: 'xefoh-lomob-ricot-symop-modeb',
    summary: 'Conciliación automatizada y validación de calidad de datos de negocio antes y después de conversiones y upgrades a SAP S/4HANA.',
    skills: ['Data Transition Validation', 'Reconciliación Datos', 'Cutover QA', 'S/4HANA Upgrade'],
    featured: true
  },
  {
    id: 'sap-project-control-public-cloud',
    title: 'Implementing Project Control in SAP S/4HANA Cloud Public Edition',
    issuer: 'SAP',
    track: 'sap-mm-ps-qm',
    trackLabel: 'SAP MM, PS & QM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '20 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xohed-nacyp-nyfep-rumic-bupyn',
    verificationCode: 'xohed-nacyp-nyfep-rumic-bupyn',
    summary: 'Implementación extremo a extremo del control de proyectos (estructuras WBS, presupuestos, costos, compras y liquidación) en Cloud Public Edition.',
    skills: ['SAP PS', 'WBS / PEP', 'Control Presupuestal', 'Public Cloud'],
    featured: true
  },
  {
    id: 'sap-implementing-cloud-alm',
    title: 'Implementing with SAP Cloud ALM',
    issuer: 'SAP',
    track: 'sap-cloud-alm',
    trackLabel: 'Clean Core, Cloud & ALM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xehyg-safer-sibef-kuvas-byseg',
    verificationCode: 'xehyg-safer-sibef-kuvas-byseg',
    summary: 'Gestión integral de proyectos SAP Activate en Cloud ALM: alcance, procesos Fit-to-Standard, gestión de pruebas, defectos y despliegues.',
    skills: ['SAP Cloud ALM', 'SAP Activate', 'Test Management', 'RISE & GROW'],
    featured: true
  },
  {
    id: 'anthropic-mcp-advanced',
    title: 'Model Context Protocol: Advanced topics',
    issuer: 'Anthropic',
    track: 'anthropic-ai',
    trackLabel: 'Anthropic Claude & MCP',
    kind: 'badge',
    kindLabel: 'Completion Badge',
    issueDate: '20 dic. 2026',
    verificationUrl: 'https://academy.claude.com/badges/4205b6c1-9522-4cc6-8822-0908e2e889bd',
    verificationCode: '4205b6c1-9522-4cc6',
    summary: 'Arquitecturas avanzadas con Model Context Protocol (MCP): transporte seguro, muestreo, orquestación multi-servidor e integración empresarial.',
    skills: ['MCP Advanced', 'Agent Tooling', 'Context Architecture', 'Anthropic'],
    featured: true
  },
  {
    id: 'anthropic-building-claude-api',
    title: 'Building with the Claude API',
    issuer: 'Anthropic',
    track: 'anthropic-ai',
    trackLabel: 'Anthropic Claude & MCP',
    kind: 'badge',
    kindLabel: 'Completion Badge',
    issueDate: '23 dic. 2026',
    verificationUrl: 'https://academy.claude.com/badges/1e9a476d-fb21-4400-a08b-306b10d48baf',
    verificationCode: '1e9a476d-fb21-4400',
    summary: 'Ingeniería de aplicaciones y agentes en producción con Claude API, uso estructurado de herramientas, manejo de contexto y evaluación.',
    skills: ['Claude API', 'Tool Use', 'Prompt Engineering', 'Agentic Workflows'],
    featured: true
  },
  {
    id: 'google-build-agent-adk',
    title: 'Build Your First Agent with Agent Development Kit (ADK)',
    issuer: 'Google',
    track: 'google-ai',
    trackLabel: 'Google Cloud & ADK',
    kind: 'badge',
    kindLabel: 'Google Skills Badge',
    issueDate: '13 dic. 2026',
    verificationUrl: 'https://www.skills.google/public_profiles/ef93df73-2513-4db1-8de0-03e22b109ca6/badges/30307756',
    verificationCode: 'Badge #30307756',
    summary: 'Construcción de agentes autónomos modulares utilizando Google Agent Development Kit (ADK), herramientas conectadas y modelos Gemini.',
    skills: ['Google ADK', 'Gemini Agents', 'Multi-Agent Systems', 'Google Cloud'],
    featured: true
  },
  {
    id: 'pmi-more-essentials',
    title: 'M.O.R.E. Essentials: Maximizing Project Success',
    issuer: 'PMI',
    track: 'pmi',
    trackLabel: 'PMI Gestión de Proyectos',
    kind: 'certificate',
    kindLabel: 'Certificado PMI · 93,33 %',
    issueDate: 'dic. 2026',
    level: 'Evaluación 93,33 %',
    verificationCode: 'PMI-MORE-93.33%',
    summary: 'Certificado oficial del Project Management Institute enfocado en maximizar la entrega de valor al negocio, gobernanza y éxito de proyectos complejos.',
    skills: ['PMI Framework', 'Value Delivery', 'Project Governance', 'PMO'],
    featured: true
  },

  // ============================================================================
  // SAP FI/CO, RECORD-TO-REPORT & AUTONOMOUS FINANCE (18 items)
  // ============================================================================
  {
    id: 'sap-exploring-autonomous-finance',
    title: 'Exploring Autonomous Finance',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia de finalización',
    issueDate: '14 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xebam-renur-rudoc-gekod-bivut',
    verificationCode: 'xebam-renur-rudoc-gekod-bivut'
  },
  {
    id: 'sap-accounting-financial-close',
    title: 'Applying Business Processes in Accounting and Financial Close',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia de finalización',
    issueDate: '14 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xafup-verep-relyr-segov-capof',
    verificationCode: 'xafup-verep-relyr-segov-capof'
  },
  {
    id: 'sap-outlining-r2r',
    title: 'Outlining Processes in Record to Report',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia de finalización',
    issueDate: '14 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xeceh-pydys-lypom-pufep-dadaf',
    verificationCode: 'xeceh-pydys-lypom-pufep-dadaf'
  },
  {
    id: 'sap-accruals-management',
    title: 'Detailing Accruals Management',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia de finalización',
    issueDate: '13 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xabiv-tocak-rudys-gamov-syval',
    verificationCode: 'xabiv-tocak-rudys-gamov-syval'
  },
  {
    id: 'sap-financial-statement-reporting',
    title: 'Detailing Financial Statement Reporting',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia de finalización',
    issueDate: '13 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xecas-cevyl-bamin-lofeb-patuh',
    verificationCode: 'xecas-cevyl-bamin-lofeb-patuh'
  },
  {
    id: 'sap-config-r2r-posting',
    title: 'Detailing Configuration of R2R Posting Processes',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '21 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xamyk-lanub-fedur-cosek-tyhin',
    verificationCode: 'xamyk-lanub-fedur-cosek-tyhin'
  },
  {
    id: 'sap-down-payments-execution',
    title: 'Detailing Down Payments Execution',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '21 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xofyh-tanug-bumom-giguh-figyf',
    verificationCode: 'xofyh-tanug-bumom-giguh-figyf'
  },
  {
    id: 'sap-config-payment-run',
    title: 'Detailing the Configuration for the Payment Run',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '21 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xihyn-lasas-vypep-fyfek-cynol',
    verificationCode: 'xihyn-lasas-vypep-fyfek-cynol'
  },
  {
    id: 'sap-ap-process-automation',
    title: 'Detailing Process Automation in Accounts Payable',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '21 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xumam-pyryv-rares-cyfoc-cavil',
    verificationCode: 'xumam-pyryv-rares-cyfoc-cavil'
  },
  {
    id: 'sap-special-gl-ar',
    title: 'Detailing Special G/L Transactions in Accounts Receivable',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '21 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xymyt-kegar-lybum-molaf-tyhyt',
    verificationCode: 'xymyt-kegar-lybum-molaf-tyhyt'
  },
  {
    id: 'sap-cash-app-bank-statements',
    title: 'Detailing SAP Cash Application and Processing Rules For Bank Statements',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '21 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xaden-dulal-synev-vomor-lylug',
    verificationCode: 'xaden-dulal-synev-vomor-lylug'
  },
  {
    id: 'sap-dispute-collections',
    title: 'Detailing Dispute and Collections Management',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xobor-dydul-lolul-cuhuk-sinyr',
    verificationCode: 'xobor-dydul-lolul-cuhuk-sinyr'
  },
  {
    id: 'sap-credit-management-ar',
    title: 'Detailing Credit Management Processes in Accounts Receivable',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xilop-vamep-lolah-gagyc-mudyp',
    verificationCode: 'xilop-vamep-lolah-gagyc-mudyp'
  },
  {
    id: 'sap-dunning-run',
    title: 'Detailing the Dunning Run',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xagol-nites-hybat-hosym-senis',
    verificationCode: 'xagol-nites-hybat-hosym-senis'
  },
  {
    id: 'sap-asset-accounting-settings',
    title: 'Detailing Settings for Asset Accounting',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xidyp-cuhed-kudyk-pacaf-cufok',
    verificationCode: 'xidyp-cuhed-kudyk-pacaf-cufok'
  },
  {
    id: 'sap-asset-accounting-integration',
    title: 'Detailing Asset Accounting Integration Aspects',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xupet-dinap-dihad-huhap-dacol',
    verificationCode: 'xupet-dinap-dihad-huhap-dacol'
  },
  {
    id: 'sap-asset-accounting-yearend',
    title: 'Detailing Asset Accounting Year-end closing activities',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xasur-rovac-hicoc-meryb-teves',
    verificationCode: 'xasur-rovac-hicoc-meryb-teves'
  },
  {
    id: 'sap-outlining-asset-accounting',
    title: 'Outlining Processes in Asset Accounting',
    issuer: 'SAP',
    track: 'sap-fico',
    trackLabel: 'SAP FI/CO & R2R',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '23 dic. 2026',
    level: 'Nivel Inicial',
    verificationUrl: 'https://badger.learning.sap.com/verify/xuped-fevaf-gyfib-masos-bagec',
    verificationCode: 'xuped-fevaf-gyfib-masos-bagec'
  },

  // ============================================================================
  // REMAINING SAP BUSINESS AI & JOULE (6 additional -> 9 total)
  // ============================================================================
  {
    id: 'sap-introducing-joule-studio',
    title: 'Introducing Joule Studio',
    issuer: 'SAP',
    track: 'sap-ai',
    trackLabel: 'SAP Business AI & Joule',
    kind: 'badge',
    kindLabel: 'Insignia de finalización',
    issueDate: '2 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xesas-hokag-sotek-kaheg-dydic',
    verificationCode: 'xesas-hokag-sotek-kaheg-dydic'
  },
  {
    id: 'sap-n8n-workflows-joule-studio',
    title: 'n8n Workflows in Joule Studio',
    issuer: 'SAP',
    track: 'sap-ai',
    trackLabel: 'SAP Business AI & Joule',
    kind: 'course',
    kindLabel: 'Curso completado (1/1)',
    issueDate: '13 dic. 2026',
    verificationUrl: 'https://learning.sap.com/courses/introducing-joule-studio/n8n-workflows-in-joule-studio_d5fb0b67-ae5d-45fb-b6cb-95d9d79009aa',
    verificationCode: 'SAP-COURSE'
  },
  {
    id: 'sap-demonstrating-joule-finance',
    title: 'Demonstrating SAP Joule in Finance',
    issuer: 'SAP',
    track: 'sap-ai',
    trackLabel: 'SAP Business AI & Joule',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xivop-girit-vomim-mogas-kysud',
    verificationCode: 'xivop-girit-vomim-mogas-kysud'
  },
  {
    id: 'sap-boosting-transformation-joule-agents',
    title: 'Boosting AI-driven Business Transformation with Joule Agents',
    issuer: 'SAP',
    track: 'sap-ai',
    trackLabel: 'SAP Business AI & Joule',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xahyv-culef-ginyt-tydig-hugih',
    verificationCode: 'xahyv-culef-ginyt-tydig-hugih'
  },
  {
    id: 'sap-experiencing-sap-ai',
    title: 'Experiencing SAP AI',
    issuer: 'SAP',
    track: 'sap-ai',
    trackLabel: 'SAP Business AI & Joule',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xelum-salyt-gacyf-lufyg-rabym',
    verificationCode: 'xelum-salyt-gacyf-lufyg-rabym'
  },
  {
    id: 'sap-lj-experiencing-business-ai',
    title: 'Experiencing SAP Business AI',
    issuer: 'SAP',
    track: 'sap-ai',
    trackLabel: 'SAP Business AI & Joule',
    kind: 'learning-journey',
    kindLabel: 'Learning Journey',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://learning.sap.com/learning-journeys/experiencing-sap-business-ai',
    verificationCode: 'SAP-JOURNEY'
  },

  // ============================================================================
  // REMAINING SAP CLOUD, CLEAN CORE, MIGRATION & CLOUD ALM (10 additional -> 14 total)
  // ============================================================================
  {
    id: 'sap-lj-implementing-public-cloud',
    title: 'Implementing SAP S/4HANA Cloud Public Edition (Ruta Oficial)',
    issuer: 'SAP',
    track: 'sap-cloud-alm',
    trackLabel: 'Clean Core, Cloud & ALM',
    kind: 'learning-journey',
    kindLabel: 'Learning Journey',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://learning.sap.com/learning-journeys/implementing-sap-s-4hana-cloud-public-edition',
    verificationCode: 'SAP-JOURNEY'
  },
  {
    id: 'sap-course-implementing-public-cloud',
    title: 'Implementing SAP S/4HANA Cloud Public Edition',
    issuer: 'SAP',
    track: 'sap-cloud-alm',
    trackLabel: 'Clean Core, Cloud & ALM',
    kind: 'course',
    kindLabel: 'Curso completado',
    issueDate: '20 dic. 2026',
    verificationUrl: 'https://learning.sap.com/courses/implementing-sap-s-4hana-cloud-public-edition',
    verificationCode: 'SAP-COURSE'
  },
  {
    id: 'sap-course-migration-cockpit',
    title: 'Migrating Data to SAP S/4HANA Using the Migration Cockpit',
    issuer: 'SAP',
    track: 'sap-cloud-alm',
    trackLabel: 'Clean Core, Cloud & ALM',
    kind: 'course',
    kindLabel: 'Curso completado',
    issueDate: '21 dic. 2026',
    verificationUrl: 'https://learning.sap.com/courses/migrating-data-to-sap-s-4hana-using-the-migration-cockpit',
    verificationCode: 'SAP-COURSE'
  },
  {
    id: 'sap-exploring-cloud-erp',
    title: 'Exploring SAP Cloud ERP',
    issuer: 'SAP',
    track: 'sap-cloud-alm',
    trackLabel: 'Clean Core, Cloud & ALM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xeryh-sunis-nagop-dutos-pegun',
    verificationCode: 'xeryh-sunis-nagop-dutos-pegun'
  },
  {
    id: 'sap-build-process-automation',
    title: 'Developing with SAP Build Process Automation',
    issuer: 'SAP',
    track: 'sap-cloud-alm',
    trackLabel: 'Clean Core, Cloud & ALM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '21 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xahun-rykuf-gycif-rucak-nubab',
    verificationCode: 'xahun-rykuf-gycif-rucak-nubab'
  },
  {
    id: 'sap-business-data-cloud',
    title: 'Introducing SAP Business Data Cloud',
    issuer: 'SAP',
    track: 'sap-cloud-alm',
    trackLabel: 'Clean Core, Cloud & ALM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '21 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xusot-sysin-mybon-celec-kulur',
    verificationCode: 'xusot-sysin-mybon-celec-kulur'
  },
  {
    id: 'sap-introducing-cloud-alm',
    title: 'Introducing SAP Cloud ALM',
    issuer: 'SAP',
    track: 'sap-cloud-alm',
    trackLabel: 'Clean Core, Cloud & ALM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '21 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xesuk-gikud-gepig-cerin-fusip',
    verificationCode: 'xesuk-gikud-gepig-cerin-fusip'
  },
  {
    id: 'sap-onboarding-admin-cloud-alm',
    title: 'Onboarding, Setting Up, and Administering SAP Cloud ALM',
    issuer: 'SAP',
    track: 'sap-cloud-alm',
    trackLabel: 'Clean Core, Cloud & ALM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xinaf-posyp-mimom-myvup-fonop',
    verificationCode: 'xinaf-posyp-mimom-myvup-fonop'
  },
  {
    id: 'sap-lj-transforming-cloud-alm',
    title: 'Transforming for Success with SAP Cloud ALM',
    issuer: 'SAP',
    track: 'sap-cloud-alm',
    trackLabel: 'Clean Core, Cloud & ALM',
    kind: 'learning-journey',
    kindLabel: 'Learning Journey',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://learning.sap.com/learning-journeys/transforming-for-success-with-sap-cloud-alm',
    verificationCode: 'SAP-JOURNEY'
  },
  {
    id: 'sap-support-accreditation',
    title: 'Getting Started with Support from SAP (Support Accreditation)',
    issuer: 'SAP',
    track: 'sap-cloud-alm',
    trackLabel: 'Clean Core, Cloud & ALM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xecik-cunil-sylug-gosir-tehib',
    verificationCode: 'xecik-cunil-sylug-gosir-tehib'
  },

  // ============================================================================
  // REMAINING SAP MM, PS & QM (10 additional -> 11 total)
  // ============================================================================
  {
    id: 'sap-sourcing-procurement-processes',
    title: 'Business Processes in SAP S/4HANA Sourcing & Procurement',
    issuer: 'SAP',
    track: 'sap-mm-ps-qm',
    trackLabel: 'SAP MM, PS & QM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '20 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xifec-rufit-kanug-totyg-fybuc',
    verificationCode: 'xifec-rufit-kanug-totyg-fybuc'
  },
  {
    id: 'sap-accessing-procurement-data',
    title: 'Accessing Sourcing and Procurement Data',
    issuer: 'SAP',
    track: 'sap-mm-ps-qm',
    trackLabel: 'SAP MM, PS & QM',
    kind: 'badge',
    kindLabel: 'Insignia de finalización',
    issueDate: '2 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xukal-gedug-vumyr-sumel-cypyb',
    verificationCode: 'xukal-gedug-vumyr-sumel-cypyb'
  },
  {
    id: 'sap-automating-procurement',
    title: 'Automating Procurement Processes',
    issuer: 'SAP',
    track: 'sap-mm-ps-qm',
    trackLabel: 'SAP MM, PS & QM',
    kind: 'badge',
    kindLabel: 'Insignia de finalización',
    issueDate: '2 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xonok-turil-donen-naput-bacyp',
    verificationCode: 'xonok-turil-donen-naput-bacyp'
  },
  {
    id: 'sap-intelligent-procurement',
    title: 'Detailing Intelligent Procurement',
    issuer: 'SAP',
    track: 'sap-mm-ps-qm',
    trackLabel: 'SAP MM, PS & QM',
    kind: 'badge',
    kindLabel: 'Insignia de finalización',
    issueDate: '13 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xynec-notor-hyvob-mivit-fobih',
    verificationCode: 'xynec-notor-hyvob-mivit-fobih'
  },
  {
    id: 'sap-autonomous-spend',
    title: 'Discovering Autonomous Spend',
    issuer: 'SAP',
    track: 'sap-mm-ps-qm',
    trackLabel: 'SAP MM, PS & QM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: 'dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xyreg-vucem-ripek-gykyv-cuhol',
    verificationCode: 'xyreg-vucem-ripek-gykyv-cuhol'
  },
  {
    id: 'sap-flexible-workflows-procurement',
    title: 'Using Flexible Workflows for Sourcing and Procurement',
    issuer: 'SAP',
    track: 'sap-mm-ps-qm',
    trackLabel: 'SAP MM, PS & QM',
    kind: 'course',
    kindLabel: 'Curso completado (2/2)',
    issueDate: '13 dic. 2026',
    verificationUrl: 'https://learning.sap.com/courses/detailing-intelligent-procurement/using-flexible-workflows-for-sourcing-and-procurement_c3377e1d-09cd-4a1f-9299-583d23fbde5c',
    verificationCode: 'SAP-COURSE'
  },
  {
    id: 'sap-project-financials-control',
    title: 'Project Financials Control in SAP S/4HANA',
    issuer: 'SAP',
    track: 'sap-mm-ps-qm',
    trackLabel: 'SAP MM, PS & QM',
    kind: 'course',
    kindLabel: 'Curso SAP Learning',
    issueDate: 'dic. 2026',
    level: 'Nivel Intermedio',
    verificationUrl: 'https://learning.sap.com/courses/project-financials-control-in-sap-s-4hana',
    verificationCode: 'SAP-COURSE'
  },
  {
    id: 'sap-basics-project-system',
    title: 'Discovering the Basics of SAP S/4HANA Project System',
    issuer: 'SAP',
    track: 'sap-mm-ps-qm',
    trackLabel: 'SAP MM, PS & QM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '23 dic. 2026',
    level: 'Nivel Inicial',
    verificationUrl: 'https://badger.learning.sap.com/verify/xyvab-refap-gasyc-sikip-cemah',
    verificationCode: 'xyvab-refap-gasyc-sikip-cemah'
  },
  {
    id: 'sap-basics-ppm',
    title: 'Discovering the Basics of SAP S/4HANA Portfolio and Project Management',
    issuer: 'SAP',
    track: 'sap-mm-ps-qm',
    trackLabel: 'SAP MM, PS & QM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '23 dic. 2026',
    level: 'Nivel Inicial',
    verificationUrl: 'https://badger.learning.sap.com/verify/xemon-sicyt-tupep-betih-fafys',
    verificationCode: 'xemon-sicyt-tupep-betih-fafys'
  },
  {
    id: 'sap-applying-quality-management',
    title: 'Applying SAP S/4HANA Quality Management',
    issuer: 'SAP',
    track: 'sap-mm-ps-qm',
    trackLabel: 'SAP MM, PS & QM',
    kind: 'badge',
    kindLabel: 'Insignia SAP Learning',
    issueDate: '21 dic. 2026',
    verificationUrl: 'https://badger.learning.sap.com/verify/xodov-hypeg-fifub-lybah-hodiv',
    verificationCode: 'xodov-hypeg-fifub-lybah-hodiv'
  },

  // ============================================================================
  // REMAINING ANTHROPIC ACADEMY (9 additional -> 11 total)
  // ============================================================================
  {
    id: 'anthropic-human-agent-teams',
    title: 'Building effective human-agent teams (beta)',
    issuer: 'Anthropic',
    track: 'anthropic-ai',
    trackLabel: 'Anthropic Claude & MCP',
    kind: 'badge',
    kindLabel: 'Completion Badge',
    issueDate: '23 dic. 2026',
    verificationUrl: 'https://academy.claude.com/badges/d45f775c-7a8b-4906-956a-da6f5b19c8ef',
    verificationCode: 'd45f775c-7a8b-4906'
  },
  {
    id: 'anthropic-tool-use-messages-api',
    title: 'Tool use with the Messages API',
    issuer: 'Anthropic',
    track: 'anthropic-ai',
    trackLabel: 'Anthropic Claude & MCP',
    kind: 'badge',
    kindLabel: 'Completion Badge',
    issueDate: '20 dic. 2026',
    verificationUrl: 'https://academy.claude.com/badges/18eb58ab-4bff-4df5-954d-5e8c84f4c337',
    verificationCode: '18eb58ab-4bff-4df5'
  },
  {
    id: 'anthropic-claude-platform-101',
    title: 'Claude Platform 101',
    issuer: 'Anthropic',
    track: 'anthropic-ai',
    trackLabel: 'Anthropic Claude & MCP',
    kind: 'badge',
    kindLabel: 'Completion Badge',
    issueDate: '20 dic. 2026',
    verificationUrl: 'https://academy.claude.com/badges/0a7c4968-7dc1-47d0-949d-7fc328930070',
    verificationCode: '0a7c4968-7dc1-47d0'
  },
  {
    id: 'anthropic-intro-evals',
    title: 'Introduction to evals',
    issuer: 'Anthropic',
    track: 'anthropic-ai',
    trackLabel: 'Anthropic Claude & MCP',
    kind: 'badge',
    kindLabel: 'Completion Badge',
    issueDate: '20 dic. 2026',
    verificationUrl: 'https://academy.claude.com/badges/2f8d2bd0-371e-4225-9b6a-586b98ccee29',
    verificationCode: '2f8d2bd0-371e-4225'
  },
  {
    id: 'anthropic-intro-mcp',
    title: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic',
    track: 'anthropic-ai',
    trackLabel: 'Anthropic Claude & MCP',
    kind: 'badge',
    kindLabel: 'Completion Badge',
    issueDate: '19 dic. 2026',
    verificationUrl: 'https://academy.claude.com/badges/433416b0-1afb-4c62-b989-fab8a9ff89c3',
    verificationCode: '433416b0-1afb-4c62'
  },
  {
    id: 'anthropic-claude-code-in-action',
    title: 'Claude Code in action',
    issuer: 'Anthropic',
    track: 'anthropic-ai',
    trackLabel: 'Anthropic Claude & MCP',
    kind: 'badge',
    kindLabel: 'Completion Badge',
    issueDate: '13 dic. 2026',
    verificationUrl: 'https://academy.claude.com/verify/714e46738c0c65b18271389555788517',
    verificationCode: '714e46738c0c65b1'
  },
  {
    id: 'anthropic-claude-code-101',
    title: 'Claude Code 101',
    issuer: 'Anthropic',
    track: 'anthropic-ai',
    trackLabel: 'Anthropic Claude & MCP',
    kind: 'badge',
    kindLabel: 'Completion Badge',
    issueDate: '13 dic. 2026',
    verificationUrl: 'https://academy.claude.com/verify/dcdfb7083b3836f16b7c923042c0e239',
    verificationCode: 'dcdfb7083b3836f1'
  },
  {
    id: 'anthropic-ai-fluency',
    title: 'AI Fluency: Framework and foundations',
    issuer: 'Anthropic',
    track: 'anthropic-ai',
    trackLabel: 'Anthropic Claude & MCP',
    kind: 'badge',
    kindLabel: 'Completion Badge',
    issueDate: '13 dic. 2026',
    verificationUrl: 'https://academy.claude.com/verify/0b4534b70832a1eb84184d6f923be503',
    verificationCode: '0b4534b70832a1eb'
  },
  {
    id: 'anthropic-ai-capabilities-limitations',
    title: 'AI capabilities and limitations',
    issuer: 'Anthropic',
    track: 'anthropic-ai',
    trackLabel: 'Anthropic Claude & MCP',
    kind: 'badge',
    kindLabel: 'Completion Badge',
    issueDate: '13 dic. 2026',
    verificationUrl: 'https://academy.claude.com/verify/d8caa00512c5243ea18597fdbd2185a3',
    verificationCode: 'd8caa00512c5243e'
  },

  // ============================================================================
  // REMAINING GOOGLE SKILLS / GOOGLE CLOUD (5 additional -> 6 total)
  // ============================================================================
  {
    id: 'google-manage-agent-memory-state',
    title: 'Manage Agent Memory and State',
    issuer: 'Google',
    track: 'google-ai',
    trackLabel: 'Google Cloud & ADK',
    kind: 'badge',
    kindLabel: 'Google Skills Badge',
    issueDate: '14 dic. 2026',
    verificationUrl: 'https://www.skills.google/public_profiles/ef93df73-2513-4db1-8de0-03e22b109ca6/badges/30310320',
    verificationCode: 'Badge #30310320'
  },
  {
    id: 'google-optimize-agent-behavior',
    title: 'Optimize Agent Behavior',
    issuer: 'Google',
    track: 'google-ai',
    trackLabel: 'Google Cloud & ADK',
    kind: 'badge',
    kindLabel: 'Google Skills Badge',
    issueDate: '14 dic. 2026',
    verificationUrl: 'https://www.skills.google/public_profiles/ef93df73-2513-4db1-8de0-03e22b109ca6/badges/30310176',
    verificationCode: 'Badge #30310176'
  },
  {
    id: 'google-responsible-ai-principles',
    title: 'Responsible AI: Applying AI Principles with Google Cloud',
    issuer: 'Google',
    track: 'google-ai',
    trackLabel: 'Google Cloud & ADK',
    kind: 'badge',
    kindLabel: 'Google Skills Badge',
    issueDate: '13 dic. 2026',
    verificationUrl: 'https://www.skills.google/public_profiles/ef93df73-2513-4db1-8de0-03e22b109ca6/badges/30307886',
    verificationCode: 'Badge #30307886'
  },
  {
    id: 'google-intro-llms',
    title: 'Introduction to Large Language Models',
    issuer: 'Google',
    track: 'google-ai',
    trackLabel: 'Google Cloud & ADK',
    kind: 'badge',
    kindLabel: 'Google Skills Badge',
    issueDate: '20 sep. 2026',
    verificationUrl: 'https://www.skills.google/public_profiles/ef93df73-2513-4db1-8de0-03e22b109ca6/badges/28130002',
    verificationCode: 'Badge #28130002'
  },
  {
    id: 'google-intro-genai',
    title: 'Introduction to Generative AI',
    issuer: 'Google',
    track: 'google-ai',
    trackLabel: 'Google Cloud & ADK',
    kind: 'badge',
    kindLabel: 'Google Skills Badge',
    issueDate: '19 sep. 2026',
    verificationUrl: 'https://www.skills.google/public_profiles/ef93df73-2513-4db1-8de0-03e22b109ca6/badges/28122807',
    verificationCode: 'Badge #28122807'
  }
];

export const credentialStats = {
  total: credentials.length,
  featured: credentials.filter(c => c.featured).length,
  sapTotal: credentials.filter(c => c.issuer === 'SAP').length,
  sapBadges: credentials.filter(c => c.issuer === 'SAP' && c.kind === 'badge').length,
  sapCoursesAndJourneys: credentials.filter(c => c.issuer === 'SAP' && c.kind !== 'badge').length,
  anthropic: credentials.filter(c => c.issuer === 'Anthropic').length,
  google: credentials.filter(c => c.issuer === 'Google').length,
  pmi: credentials.filter(c => c.issuer === 'PMI').length
};
