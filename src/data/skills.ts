export interface SkillItem {
  name: string;
  highlight?: boolean;
  tag?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'purple' | 'amber' | 'emerald';
  skills: SkillItem[];
}

/**
 * Fuente de verdad: sección "Dominio técnico y habilidades" del CV (nov. 2026).
 * Se usan etiquetas verificables en lugar de porcentajes autodeclarados.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "sap-core",
    title: "SAP — Núcleo funcional y técnico",
    subtitle: "S/4HANA Cloud Public, Private y On-Premise",
    accent: "cyan",
    skills: [
      { name: "FI & CO", highlight: true },
      { name: "MM", highlight: true },
      { name: "PS", highlight: true },
      { name: "Migration Cockpit", highlight: true, tag: "4 M registros" },
      { name: "CBC (Central Business Configuration)" },
      { name: "Fiori" },
      { name: "Joule & Joule Studio", highlight: true },
      { name: "SAP Build Process Automation" },
      { name: "SAP Business Data Cloud" },
      { name: "Extensibilidad Key User" },
      { name: "ABAP Cloud" },
      { name: "ABAP" },
      { name: "CDS" },
      { name: "Roles y autorizaciones (GUI/Fiori)" }
    ]
  },
  {
    id: "sap-integration",
    title: "SAP — Integración y operación",
    subtitle: "Módulos adyacentes y Basis",
    accent: "amber",
    skills: [
      { name: "QM" },
      { name: "PP" },
      { name: "EWM" },
      { name: "SD (básico)" },
      { name: "Basis: transportes" },
      { name: "Basis: rendimiento" },
      { name: "Basis: jobs" },
      { name: "Basis: auditoría" },
      { name: "Basis: copia de mandante" }
    ]
  },
  {
    id: "delivery",
    title: "Gestión, pruebas y metodologías",
    subtitle: "Cómo se entrega un proyecto SAP",
    accent: "emerald",
    skills: [
      { name: "SAP Cloud ALM", highlight: true },
      { name: "Solution Manager" },
      { name: "Panaya" },
      { name: "Test Management" },
      { name: "MS Project" },
      { name: "Bizagi" },
      { name: "SAP Activate (Fit-to-Standard)", highlight: true },
      { name: "Best Practices" },
      { name: "Clean Core", highlight: true },
      { name: "Cutover" },
      { name: "UAT" },
      { name: "RICEF" },
      { name: "Scrum / Kanban" }
    ]
  },
  {
    id: "business",
    title: "Procesos de negocio",
    subtitle: "Dominio funcional y localización",
    accent: "purple",
    skills: [
      { name: "Record-to-Report", highlight: true },
      { name: "Procure-to-Pay", highlight: true },
      { name: "Control de costos de proyectos", highlight: true },
      { name: "Localización fiscal Perú" },
      { name: "Localización fiscal México" }
    ]
  },
  {
    id: "data-automation",
    title: "Datos y automatización",
    subtitle: "Del ETL a los agentes de IA",
    accent: "purple",
    skills: [
      { name: "Python", highlight: true, tag: "ETL -80 %" },
      { name: "SQL", highlight: true },
      { name: "ETL", highlight: true },
      { name: "Agentes de IA", highlight: true },
      { name: "JavaScript" },
      { name: "React" },
      { name: ".NET" },
      { name: "C#" },
      { name: "Java" }
    ]
  },
  {
    id: "ai-tooling",
    title: "Herramientas e IA",
    subtitle: "Flujo de trabajo asistido por IA",
    accent: "cyan",
    skills: [
      { name: "Codex" },
      { name: "Claude Code", highlight: true },
      { name: "Antigravity" },
      { name: "MCP (Model Context Protocol)", highlight: true },
      { name: "Google ADK (Agent Development Kit)", highlight: true },
      { name: "n8n Workflows" },
      { name: "Eclipse ADT" },
      { name: "Git / GitHub" },
      { name: "IntelliJ IDEA" }
    ]
  }
];
