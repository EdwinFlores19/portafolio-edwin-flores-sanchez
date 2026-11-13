export interface Reference {
  name: string;
  role: string;
  company: string;
  projects: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  detail: string;
  badge?: string;
  status: 'completed' | 'in-progress';
}

export interface ProfileData {
  name: string;
  fullName: string;
  title: string;
  subtitle: string;
  pitch: string;
  status: string;
  availability: 'Available' | 'Consulting' | 'Immediate';
  location: string;
  timezone: string;
  email: string;
  phone: string;
  whatsappLink: string;
  linkedin: string;
  github: string;
  stats: {
    interventions: number;
    experience: string;
    etlReduction: string;
    recordsMigrated: string;
  };
  education: Education[];
  references: Reference[];
}

/**
 * Fuente de verdad: CV actualizado (noviembre 2026).
 * Las cifras publicadas aquí deben poder respaldarse en el CV.
 */
export const profile: ProfileData = {
  name: "Edwin Flores",
  fullName: "Edwin Junior Flores Sanchez",
  title: "Consultor Funcional SAP S/4HANA (FI/CO · MM · PS) & Automatización con IA",
  subtitle: "Construyendo el puente entre SAP S/4HANA e Inteligencia Artificial",
  pitch:
    "Consultor Funcional SAP S/4HANA (FI/CO, MM, PS) con 2 años y 9 meses de experiencia y 17 intervenciones en implementaciones Greenfield, migraciones selectivas Bluefield, rollouts y upgrades sobre Cloud Public, Cloud Private y On-Premise. Automaticé pruebas y el proceso ETL con Python e IA (-80 % de tiempo), lideré la migración de 4 millones de registros con Migration Cockpit y la habilitación de SAP Best Practices para workshops Fit-to-Standard.",
  status: "Disponible para proyectos SAP S/4HANA y automatización con IA",
  availability: "Available",
  location: "Lima, Perú",
  timezone: "PET (UTC-5)",
  email: "ejuniorfloress@gmail.com",
  phone: "(+51) 910 193 590",
  whatsappLink:
    "https://wa.me/51910193590?text=Hola%20Edwin,%20revis%C3%A9%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar%20sobre%20una%20oportunidad.",
  linkedin: "https://www.linkedin.com/in/edwin-junior-flores-sanchez",
  github: "https://github.com/EdwinFlores19",
  stats: {
    interventions: 17,
    experience: "2 años 9 meses",
    etlReduction: "80 %",
    recordsMigrated: "4 M"
  },
  education: [
    {
      degree: "Bachiller en Ingeniería de Sistemas de Información",
      institution: "Universidad San Ignacio de Loyola (USIL)",
      period: "2021 – 2026",
      detail: "Tercio Superior. Alumno de Excelencia USIL: desempeño académico destacado y liderazgo como delegado de todos los cursos.",
      badge: "Tercio Superior",
      status: "completed"
    },
    {
      degree: "Mención en Emprendimiento e Innovación Tecnológica",
      institution: "Universidad San Ignacio de Loyola (USIL)",
      period: "2024 – 2026",
      detail: "Desarrollo de productos tecnológicos, innovación y validación ágil de ideas.",
      badge: "Mención",
      status: "completed"
    },
    {
      degree: "Applied Business Management (Bachelor’s)",
      institution: "BYU-Idaho (EE. UU., en línea)",
      period: "2026 – Actualidad",
      detail: "Programa de grado en gestión de negocios aplicada, cursado en línea.",
      badge: "En curso",
      status: "in-progress"
    },
    {
      degree: "Inglés — Nivel Avanzado",
      institution: "Asociación Cultural Peruano Británica (Británico)",
      period: "2026",
      detail: "Comunicación técnica y colaboración en equipos multiculturales.",
      badge: "Avanzado",
      status: "completed"
    }
  ],
  references: [
    {
      name: "Roger Vargas",
      role: "Gerente de Proyectos",
      company: "Seidor Consulting",
      projects: "MINSUR"
    },
    {
      name: "Valeria Pérez",
      role: "Gerente de Proyectos",
      company: "Seidor Consulting",
      projects: "ISM, Talma, Antamina, ECOSAC"
    }
  ]
};
