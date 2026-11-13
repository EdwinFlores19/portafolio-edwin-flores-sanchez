export type Industry =
  | 'Salud'
  | 'Minería'
  | 'Financiero'
  | 'Consumo Masivo'
  | 'Aviación'
  | 'Agroindustria'
  | 'Servicios'
  | 'Sector Público'
  | 'Tecnología'
  | 'Educación';

export interface ClientProject {
  client: string;
  industry: Industry;
  period: string;
  role: string;
  impactHighlight?: string;
  description: string[];
  modules: string[];
  techStack: string[];
}

export interface CompanyExperience {
  company: string;
  roleTitle: string;
  period: string;
  location: string;
  summary: string;
  isCurrent: boolean;
  projects: ClientProject[];
}

/**
 * Fuente de verdad: CV actualizado (noviembre 2026).
 * Orden: del más reciente al más antiguo.
 */
export const experiences: CompanyExperience[] = [
  {
    company: "SEIDOR",
    roleTitle: "Consultor Funcional SAP S/4HANA (Proyectos en paralelo)",
    period: "Feb. 2024 – Actualidad",
    location: "Lima, Perú",
    summary:
      "17 intervenciones en implementaciones Greenfield, migraciones selectivas Bluefield, rollouts y upgrades sobre Cloud Public, Cloud Private y On-Premise, en proyectos GROW y RISE with SAP. Módulos FI/CO, MM y PS, con automatización de pruebas y del proceso ETL mediante Python e IA.",
    isCurrent: true,
    projects: [
      {
        client: "Universidad Andina del Cusco",
        industry: "Educación",
        period: "Nov. 2026 – Actualidad",
        role: "Consultor Funcional SAP PS — Pruebas integrales S/4HANA Public",
        impactHighlight: "Pruebas end-to-end de PS e integración con FI/CO y MM hasta el go-live",
        description: [
          "Ejecuto pruebas integrales end-to-end de SAP PS (estructuras WBS, actividades, presupuesto, ejecución de costos y liquidación) y su integración con FI/CO y MM, hasta el go-live.",
          "Gestiono incidencias, seguimiento de correcciones, pruebas de regresión y evidencias para la salida en vivo."
        ],
        modules: ["PS", "FI/CO", "MM"],
        techStack: ["SAP S/4HANA Cloud Public", "SAP PS", "Pruebas de Regresión"]
      },
      {
        client: "Ambipar",
        industry: "Servicios",
        period: "Jul. 2026 – Actualidad",
        role: "Consultor Funcional SAP PS & CO — Rollout SAP S/4HANA",
        impactHighlight: "Liderazgo del módulo PS e integración con FI/CO y MM",
        description: [
          "Lidero el módulo de PS utilizando estructuras WBS, actividades, hitos, planificación y control presupuestal de proyectos.",
          "Coordino la integración de PS con FI/CO y MM (imputación de costos, liquidación y compras por proyecto) y gestiono requerimientos, documentación, pruebas y soporte a usuarios clave."
        ],
        modules: ["PS", "CO", "FI/CO", "MM"],
        techStack: ["SAP S/4HANA", "SAP PS", "Estructuras WBS", "Integración Cross-Module"]
      },
      {
        client: "PRODAC",
        industry: "Tecnología",
        period: "Oct. 2026 – Nov. 2026",
        role: "Consultor SAP Cloud ALM — RISE with SAP: Configuración y Pruebas Integrales",
        impactHighlight: "Cloud ALM configurado para S/4HANA Cloud Private Edition 2025 FPS01",
        description: [
          "Configuré SAP Cloud ALM para la gestión del proyecto, estructurando fases, hitos, plazos y actividades de seguimiento.",
          "Preparé el entorno de pruebas integrales: validé las conexiones del landscape SAP y organicé el seguimiento de ejecuciones, resultados e incidencias de los scope items de SAP S/4HANA Cloud Private Edition 2025 FPS01."
        ],
        modules: ["Cloud ALM", "Test Management"],
        techStack: ["SAP Cloud ALM", "RISE with SAP", "S/4HANA Cloud Private 2025 FPS01"]
      },
      {
        client: "Clínica Internacional",
        industry: "Salud",
        period: "Jul. 2026 – Sep. 2026",
        role: "Líder de Migración de Datos — Upgrade SAP S/4HANA",
        impactHighlight: "4 millones de registros migrados · -80 % de tiempo en el proceso ETL con Python e IA",
        description: [
          "Lideré la migración de 4 millones de registros maestros y transaccionales de los módulos FI, CO, MM, SD, PM y HR con SAP Migration Cockpit, incluyendo mock loads, conciliaciones origen-destino, control de rechazos, reprocesos y cutover.",
          "Desarrollé un pipeline ETL con Python e IA que automatizó la extracción desde los sistemas de origen y la preparación de datos para SAP Migration Cockpit, reduciendo un 80 % el tiempo del proceso ETL.",
          "Desarrollé agentes de IA para SAP GUI y Fiori que automatizan pruebas y cargas de migración y documentan evidencias."
        ],
        modules: ["Migration Cockpit", "FI/CO", "MM", "SD", "PM", "HR"],
        techStack: ["Python", "Agentes de IA", "SAP Migration Cockpit", "SAP GUI", "Fiori"]
      },
      {
        client: "ECOSAC",
        industry: "Agroindustria",
        period: "Jun. 2026 – Jul. 2026",
        role: "Consultor Funcional MM & PP — Upgrade y ampliación del módulo QM",
        impactHighlight: "Integraciones QM–MM y QM–PP diseñadas y validadas",
        description: [
          "Gestioné los frentes funcionales MM y PP durante el upgrade y la ampliación del alcance de SAP QM.",
          "Diseñé y validé integraciones QM–MM (inspecciones en la entrada de mercancías, gestión de lotes y liberación de stock de calidad) y QM–PP (puntos de inspección y órdenes de producción)."
        ],
        modules: ["MM", "PP", "QM"],
        techStack: ["SAP S/4HANA", "Gestión de Lotes", "Inspección de Calidad"]
      },
      {
        client: "Talma",
        industry: "Aviación",
        period: "May. 2026 – Jul. 2026",
        role: "Consultor Funcional MM — Upgrade S/4HANA y remediación",
        impactHighlight: "Upgrade de SAP S/4HANA 1809 a SAP S/4HANA 2023",
        description: [
          "Participé en el upgrade de SAP S/4HANA 1809 a SAP S/4HANA 2023, analizando el impacto de Simplification Items y la remediación de diferencias funcionales y técnicas.",
          "Revisión de procesos y pruebas de regresión sobre procesos de MM/SD."
        ],
        modules: ["MM", "SD"],
        techStack: ["SAP S/4HANA 2023", "Simplification Items", "Pruebas de Regresión"]
      },
      {
        client: "SEIDOR (Formación interna)",
        industry: "Tecnología",
        period: "Abr. 2026 – Jul. 2026",
        role: "Formador en IA aplicada a SAP — SAP Joule, GROW & RISE with SAP",
        impactHighlight: "Programas de formación sobre GROW, RISE, SAP Joule y Clean Core",
        description: [
          "Dirigí programas de formación sobre GROW with SAP, RISE with SAP y la integración de inteligencia artificial mediante SAP Joule.",
          "Abordé principios de Clean Core y optimización de procesos mediante IA generativa."
        ],
        modules: ["SAP Joule", "Clean Core"],
        techStack: ["SAP Joule", "GROW with SAP", "RISE with SAP", "IA Generativa"]
      },
      {
        client: "Antamina",
        industry: "Minería",
        period: "May. 2026 – Jun. 2026",
        role: "Consultor QA & Integración PS — Upgrade S/4HANA RISE with SAP",
        impactHighlight: "Pruebas funcionales y de regresión de PS durante el upgrade (antes: pruebas unitarias PS, nov. 2024)",
        description: [
          "Realicé pruebas funcionales y de regresión de SAP PS durante el upgrade, validando procesos de planificación, presupuesto, ejecución y control de costos de proyectos.",
          "Validé integraciones entre SAP PS y otros módulos, y gestioné scripts de prueba, incidencias y evidencias, utilizando herramientas de IA para apoyar la documentación de resultados."
        ],
        modules: ["PS", "QA"],
        techStack: ["SAP S/4HANA", "RISE with SAP", "Scripts de Prueba", "IA para documentación"]
      },
      {
        client: "Grupo Rokys",
        industry: "Consumo Masivo",
        period: "Abr. 2026 – May. 2026",
        role: "Consultor Funcional FI & CO — Upgrade y Best Practices",
        impactHighlight: "Línea base de customizing con SAP Best Practices y BC Sets",
        description: [
          "Implementé y validé de forma individual SAP Best Practices para FI/CO y activé BC Sets para establecer la línea base de customizing en un entorno integrado con MM, SD, PP, QM y PM."
        ],
        modules: ["FI", "CO", "Best Practices"],
        techStack: ["SAP S/4HANA", "BC Sets", "SAP Best Practices"]
      },
      {
        client: "NUAM Exchange",
        industry: "Financiero",
        period: "Feb. 2026 – May. 2026",
        role: "Trainee Finance FI & CO — Greenfield Public Edition",
        impactHighlight: "Procesos de Perú, Chile y Colombia con alto volumen transaccional",
        description: [
          "Diseñé, ejecuté y documenté pruebas de Finance (FI y CO), con énfasis en centros de costo, órdenes internas, centros de beneficio e integración CO–FI, para procesos de Perú, Chile y Colombia con alto volumen transaccional."
        ],
        modules: ["FI", "CO"],
        techStack: ["SAP S/4HANA Cloud Public", "Greenfield", "Controlling"]
      },
      {
        client: "MINSUR",
        industry: "Minería",
        period: "Ene. 2025 – Ene. 2026",
        role: "Trainee MM & ALM Test Management — Migración Bluefield ECC → S/4HANA",
        impactHighlight: "Migración selectiva (Bluefield, SNP) a S/4HANA Cloud Private Edition",
        description: [
          "Participé en la migración selectiva de SAP ECC a SAP S/4HANA Cloud Private Edition (Bluefield, SNP): ejecuté todas las pruebas de compras y logística en flujos MM, apoyé en la gestión PMO del proyecto y el transporte de desarrollos Z (Basis).",
          "Instalé SAP Best Practices para los workshops (Explore); capacité al equipo en gestión de pruebas y defectos con SAP Cloud ALM y Panaya, y apoyé en SAP Solution Manager durante la migración."
        ],
        modules: ["MM", "Bluefield", "Test Management"],
        techStack: ["SNP", "SAP Cloud ALM", "Panaya", "Solution Manager", "S/4HANA Cloud Private"]
      },
      {
        client: "STRACON",
        industry: "Minería",
        period: "Jun. 2025",
        role: "Capacitación SAP PS — S/4HANA Cloud Private Edition",
        impactHighlight: "Formación a participantes en estructuras WBS, presupuestos y planificación",
        description: [
          "Capacité a los participantes en SAP PS sobre S/4HANA Cloud Private Edition, cubriendo estructuras WBS, carga de presupuestos, planificación e integración funcional."
        ],
        modules: ["PS"],
        techStack: ["SAP PS", "S/4HANA Cloud Private"]
      },
      {
        client: "Ecuajugos",
        industry: "Consumo Masivo",
        period: "May. 2025",
        role: "Best Practices & Localización México — S/4HANA Cloud Private Edition",
        impactHighlight: "Best Practices de Finanzas y Logística con localización fiscal de México",
        description: [
          "Activé SAP Best Practices de Finanzas y Logística en S/4HANA Cloud Private Edition con localización fiscal de México y configuré manualmente SAP Extended Warehouse Management."
        ],
        modules: ["FI", "MM", "EWM"],
        techStack: ["S/4HANA Cloud Private", "Localización México", "SAP EWM"]
      },
      {
        client: "Sierra Metals & ZINSA",
        industry: "Minería",
        period: "Oct. 2024 & Feb. 2025",
        role: "Habilitación de ambiente — Workshops Fit-to-Standard (Explore)",
        impactHighlight: "Ambiente con SAP Best Practices y orientación a consultores trainee",
        description: [
          "Lideré la habilitación del ambiente con SAP Best Practices para los workshops Fit-to-Standard (fase Explore): configuración base, estándares funcionales, plantillas de objetos técnicos y validaciones iniciales.",
          "Orienté a consultores trainee de distintos módulos."
        ],
        modules: ["Best Practices", "Fit-to-Standard"],
        techStack: ["SAP Best Practices", "SAP Activate"]
      },
      {
        client: "Industrias San Miguel",
        industry: "Consumo Masivo",
        period: "Nov. 2024 – Ene. 2025",
        role: "Rollout módulo MM",
        impactHighlight: "Datos maestros alineados a plantillas corporativas globales",
        description: [
          "Participé en el rollout del módulo MM, ejecutando localización, pruebas de usuario, soporte a go-live y alineación de datos maestros a plantillas corporativas globales."
        ],
        modules: ["MM"],
        techStack: ["SAP MM", "Rollout", "Datos Maestros"]
      },
      {
        client: "OSINERGMIN",
        industry: "Sector Público",
        period: "Ago. 2024",
        role: "Soporte productivo FI y MM — S/4HANA Cloud Private Edition",
        impactHighlight: "Soporte en cierres contables mensuales y resolución de incidencias",
        description: [
          "Brindé soporte productivo en entorno S/4HANA Cloud Private Edition para FI y MM, resolución de incidencias operativas y soporte en cierres contables mensuales."
        ],
        modules: ["FI", "MM"],
        techStack: ["S/4HANA Cloud Private", "Soporte Productivo"]
      },
      {
        client: "Zafranal",
        industry: "Minería",
        period: "Feb. 2024 – Jul. 2024",
        role: "Trainee FI — Greenfield S/4HANA Cloud Public Edition",
        impactHighlight: "Una de las primeras implementaciones Greenfield de S/4HANA Cloud Public Edition en Perú",
        description: [
          "Configuré la línea base de FI con SAP Central Business Configuration (CBC): estructura organizativa, plan de cuentas y scope items de FI.",
          "Diseñé y ejecuté pruebas de FI (contabilidad general, cuentas por pagar y por cobrar, activos fijos) con seguimiento en SAP Cloud ALM, y participé en validaciones y sustituciones con extensibilidad Key User y ABAP Cloud."
        ],
        modules: ["FI", "CBC", "Cloud ALM"],
        techStack: ["S/4HANA Cloud Public", "SAP CBC", "SAP Cloud ALM", "ABAP Cloud"]
      }
    ]
  },
  {
    company: "Universidad Nacional José Faustino Sánchez Carrión",
    roleTitle: "Practicante de Sistemas",
    period: "Ene. 2022 – Mar. 2022",
    location: "Perú",
    summary:
      "Soporte y optimización de la base de datos institucional en SQL Server y mantenimiento evolutivo de aplicaciones y del sistema de incidencias.",
    isCurrent: false,
    projects: [
      {
        client: "Base de datos institucional & sistema de incidencias",
        industry: "Sector Público",
        period: "Ene. 2022 – Mar. 2022",
        role: "Practicante de Sistemas",
        impactHighlight: "SQL Server (consultas y diccionario de datos) y mantenimiento evolutivo de aplicaciones",
        description: [
          "Soporte y optimización de la base de datos institucional en SQL Server (consultas y diccionario de datos).",
          "Mantenimiento evolutivo de aplicaciones y del sistema de incidencias en Java, C# y Visual Basic."
        ],
        modules: ["Base de Datos", "Desarrollo"],
        techStack: ["SQL Server", "Java", "C#", "Visual Basic"]
      }
    ]
  }
];
